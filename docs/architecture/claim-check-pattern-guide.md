# Claim Check Pattern Guide

The **Claim Check pattern** is a cloud and distributed systems design pattern used to split a large message into two parts: the **payload** (stored in an external data store) and a lightweight **claim check** (a reference/token sent through the messaging system).

Just like checking a coat at a restaurant—you hand over your bulky coat and get a small numbered ticket in return—the producer stores the heavy data externally and only sends the lightweight ticket over the message bus.

<a id="table-of-contents"></a>
## Table of Contents

- [How It Works](#how-it-works)
- [Why Use It?](#why-use-it)
- [Common Trade-offs & Considerations](#common-trade-offs-considerations)
- [Practical C# Example](#practical-csharp-example)
    - [Packages & Auth](#packages-auth)
    - [1. Claim Check Contract](#1-claim-check-contract)
    - [2. Publisher (Upload Payload → Send Token)](#2-publisher-upload-payload-send-token)
    - [3. Consumer (Download Payload → Process → Delete)](#3-consumer-download-payload-process-delete)
    - [4. Lifecycle Cleanup (Orphaned, Retried, & DLQ Blobs)](#4-lifecycle-cleanup-orphaned-retried-dlq-blobs)

<a id="how-it-works"></a>
## How It Works

1. **Store the payload:** The sending application writes the large message payload (e.g., an image, PDF, large JSON, or binary file) to an external storage service (like Azure Blob Storage, Amazon S3, or a database).
2. **Generate a claim check:** The external store returns a unique reference token, such as a URI, Blob URL, or key.
3. **Send the reference:** The sender puts this small claim check token into a lightweight message and sends it through the messaging platform (e.g., Azure Service Bus, Kafka, RabbitMQ, or SQS).
4. **Retrieve the payload:** The receiving application reads the message, extracts the claim check token, and fetches the actual data from the external store to process it.
5. **Clean up (optional):** Once processed, the consumer or a lifecycle policy deletes the stored payload if it is no longer needed.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="why-use-it"></a>
## Why Use It?

* **Bypass size limits:** Most message brokers enforce strict payload size limits (e.g., 256 KB on standard Azure Service Bus or Amazon SQS queues).
* **Protect broker performance:** Large messages consume excessive memory, bandwidth, and storage on the message bus, slowing down throughput for all other smaller messages sharing the same infrastructure.
* **Lower costs:** Storing large files in blob/object storage is significantly cheaper than paying for high-throughput message broker tiers or large message units.
* **Security & auditing:** You can keep sensitive payload data inside encrypted storage with strict access controls (like Managed Identities or short-lived SAS tokens) while keeping the message bus traffic minimal.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="common-trade-offs-considerations"></a>
## Common Trade-offs & Considerations

* **Added latency & complexity:** Both producer and consumer now need network calls to both the broker and the storage layer, plus error handling if the storage upload succeeds but the message publish fails.
* **Orphaned data:** If a message fails permanently (ends up in a Dead-Letter Queue) or is never consumed, the blob stays in storage unless you configure **TTL / lifecycle management rules** to auto-delete old payloads.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="practical-csharp-example"></a>
## Practical C# Example

Here is a practical, production-minded C# walkthrough of the **Claim Check pattern** using **Azure Service Bus** (`Azure.Messaging.ServiceBus`) and **Azure Blob Storage** (`Azure.Storage.Blobs`), including both **consumer-side cleanup** and **storage lifecycle management** (for orphaned/DLQ blobs).

<a id="packages-auth"></a>
### Packages & Auth

* `Azure.Messaging.ServiceBus`
* `Azure.Storage.Blobs`
* `Azure.Identity` (use `DefaultAzureCredential` + Managed Identity in Azure rather than connection strings/SAS tokens when possible)

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="1-claim-check-contract"></a>
### 1. Claim Check Contract

Keep the Service Bus message tiny and explicit about **where** the payload lives, **what** it is, and **whether** it has a correlation ID:

```csharp
public sealed record ClaimCheckMessage(
    string ContainerName,
    string BlobName,
    string ContentType,
    long SizeBytes,
    string CorrelationId);
```

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="2-publisher-upload-payload-send-token"></a>
### 2. Publisher (Upload Payload → Send Token)

A key subtlety in Claim Check is **partial failure**: if the blob uploads but `SendMessageAsync` fails, you either retry with idempotent blob names or delete the newly uploaded blob in a `catch` block so you don't leak garbage immediately.

```csharp
using System.Text.Json;
using Azure.Messaging.ServiceBus;
using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Models;

public sealed class ClaimCheckPublisher(
    BlobServiceClient blobServiceClient,
    ServiceBusSender sender,
    string containerName)
{
    public async Task PublishAsync(
        Stream payload,
        string contentType,
        string correlationId,
        CancellationToken cancellationToken = default)
    {
        var containerClient = blobServiceClient.GetBlobContainerClient(containerName);
        var blobName = $"claims/{DateTime.UtcNow:yyyy/MM/dd}/{Guid.NewGuid():N}";
        var blobClient = containerClient.GetBlobClient(blobName);

        var uploadOptions = new BlobUploadOptions
        {
            HttpHeaders = new BlobHttpHeaders { ContentType = contentType },
            // Optional: tags make lifecycle rules and auditing cleaner
            Tags = new Dictionary<string, string>
            {
                ["claim-check"] = "true",
                ["correlation-id"] = correlationId
            }
        };

        var uploadResult = await blobClient.UploadAsync(payload, uploadOptions, cancellationToken);
        var sizeBytes = payload.CanSeek ? payload.Length : -1;

        var claim = new ClaimCheckMessage(
            ContainerName: containerName,
            BlobName: blobName,
            ContentType: contentType,
            SizeBytes: sizeBytes,
            CorrelationId: correlationId);

        var message = new ServiceBusMessage(JsonSerializer.SerializeToUtf8Bytes(claim))
        {
            ContentType = "application/json",
            CorrelationId = correlationId,
            MessageId = Guid.NewGuid().ToString("N")
        };

        try
        {
            await sender.SendMessageAsync(message, cancellationToken);
        }
        catch
        {
            // Best-effort rollback so failed publishes don't immediately strand blobs
            await blobClient.DeleteIfExistsAsync(DeleteSnapshotsOption.IncludeSnapshots, cancellationToken: CancellationToken.None);
            throw;
        }
    }
}
```

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="3-consumer-download-payload-process-delete"></a>
### 3. Consumer (Download Payload → Process → Delete)

Notice two details:

1. **Stream, don't buffer:** Use `OpenReadAsync()` / `DownloadStreamingAsync()` for large files so worker memory stays flat.
2. **Idempotent cleanup:** Delete the blob only **after** downstream processing succeeds, and use `DeleteIfExistsAsync` so retries never fail on a missing blob. If multiple consumers can read the same claim (e.g., pub/sub topics), **skip explicit deletion** and rely on TTL/lifecycle policies instead.

```csharp
using System.Text.Json;
using Azure.Messaging.ServiceBus;
using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Models;

public sealed class ClaimCheckConsumer(
    BlobServiceClient blobServiceClient,
    Func<Stream, string, CancellationToken, Task> processPayloadAsync,
    bool deleteAfterProcessing = true)
{
    public async Task HandleMessageAsync(
        ProcessMessageEventArgs args,
        CancellationToken cancellationToken = default)
    {
        var claim = args.Message.Body.ToObjectFromJson<ClaimCheckMessage>()
            ?? throw new InvalidOperationException("Invalid claim-check message payload.");

        var blobClient = blobServiceClient
            .GetBlobContainerClient(claim.ContainerName)
            .GetBlobClient(claim.BlobName);

        await using var response = await blobClient.DownloadStreamingAsync(cancellationToken: cancellationToken);
        await processPayloadAsync(response.Value.Content, claim.ContentType, cancellationToken);

        if (deleteAfterProcessing)
        {
            await blobClient.DeleteIfExistsAsync(
                DeleteSnapshotsOption.IncludeSnapshots,
                cancellationToken: cancellationToken);
        }

        await args.CompleteMessageAsync(args.Message, cancellationToken);
    }
}
```

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="4-lifecycle-cleanup-orphaned-retried-dlq-blobs"></a>
### 4. Lifecycle Cleanup (Orphaned, Retried, & DLQ Blobs)

Explicit deletion in the consumer is only the **happy path**. Messages that sit in Service Bus, exhaust retries into the Dead-Letter Queue (DLQ), or belong to a Topic with multiple subscribers need **Azure Blob Storage Lifecycle Management**:

```json
{
  "rules": [
    {
      "name": "delete-expired-claim-check-blobs",
      "enabled": true,
      "type": "Lifecycle",
      "definition": {
        "filters": {
          "blobTypes": [ "blockBlob" ],
          "prefixMatch": [ "claims/" ]
        },
        "actions": {
          "baseBlob": {
            "delete": { "daysAfterCreationGreaterThan": 7 }
          }
        }
      }
    }
  ]
}
```

A few operational caveats to keep in mind:

* **TTL alignment:** Set your blob retention window longer than `ServiceBusMessage.TimeToLive` plus expected DLQ investigation time—otherwise a valid delayed message can expire before a worker reads it.
* **Soft delete / immutability:** Lifecycle delete rules interact with soft-delete retention and cannot purge blobs locked by immutability policies.
* **DLQ triage:** If you inspect DLQ messages manually, copy the blob to an investigation container (or archive tier) before the lifecycle policy reaps it.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>