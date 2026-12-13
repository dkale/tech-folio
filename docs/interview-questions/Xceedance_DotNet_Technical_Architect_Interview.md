# Exceedance – .NET Technical Architect Interview Preparation

> **Transcript fidelity note:** This document consolidates the interview-preparation requests and answers available in the conversation context. The complete verbatim message history was not available to the document-generation step, so the wording below is a careful reconstruction of the captured questions and answers—not a byte-for-byte transcript. The technical topics, examples, caveats, and interview points present in the available context have been retained. Where the original wording could not be recovered, the content is organized as faithful interview notes rather than presented as an exact quotation.

---

## Table of Contents

- [1. IAM, authentication, authorization, and Microsoft Entra ID](#1-iam-authentication-authorization-and-microsoft-entra-id)
  - [User request](#user-request)
  - [Consolidated answer](#consolidated-answer)
  - [What is Microsoft Entra ID?](#what-is-microsoft-entra-id)
- [2. Establishing architecture and coding standards across teams](#2-establishing-architecture-and-coding-standards-across-teams)
  - [User request](#user-request-1)
  - [Consolidated answer](#consolidated-answer-1)
- [3. HTTP 502, 503, and 504 status codes](#3-http-502-503-and-504-status-codes)
  - [User request](#user-request-2)
  - [Consolidated answer](#consolidated-answer-2)
- [4. Web server, application server, Kestrel, and Nginx](#4-web-server-application-server-kestrel-and-nginx)
  - [User request](#user-request-3)
  - [Consolidated answer](#consolidated-answer-3)
  - [What happens when `WebApplication.CreateBuilder(args)` is called?](#what-happens-when-webapplicationcreatebuilderargs-is-called)
  - [Why does a console window appear when debugging locally?](#why-does-a-console-window-appear-when-debugging-locally)
- [5. Constructors, factories, and builders](#5-constructors-factories-and-builders)
  - [User request](#user-request-4)
  - [Consolidated answer](#consolidated-answer-4)
- [6. Azure Service Bus: receiving messages, AMQP, and HTTP](#6-azure-service-bus-receiving-messages-amqp-and-http)
  - [User request](#user-request-5)
  - [Consolidated answer](#consolidated-answer-5)
- [7. Service-to-service communication in microservices](#7-service-to-service-communication-in-microservices)
  - [User request](#user-request-6)
  - [Consolidated answer](#consolidated-answer-6)
  - [Azure Service Fabric service discovery](#azure-service-fabric-service-discovery)
- [8. Choosing an Azure compute service](#8-choosing-an-azure-compute-service)
  - [User request](#user-request-7)
  - [Consolidated answer](#consolidated-answer-7)
  - [Common options](#common-options)
  - [Selection criteria](#selection-criteria)
  - [Quick guide](#quick-guide)
  - [Interview-ready answer](#interview-ready-answer)
- [9. Enforcing a third-party API limit of 500 requests per second](#9-enforcing-a-third-party-api-limit-of-500-requests-per-second)
  - [User request](#user-request-8)
  - [Consolidated answer](#consolidated-answer-8)
  - [Consumer side: stay within the provider's quota](#consumer-side-stay-within-the-providers-quota)
  - [What should the provider return?](#what-should-the-provider-return)
  - [Implementing rate limiting on the provider side](#implementing-rate-limiting-on-the-provider-side)
  - [ASP.NET Core built-in limiter example](#aspnet-core-built-in-limiter-example)
  - [Centralized outbound HTTP client example](#centralized-outbound-http-client-example)
  - [Distributed limiter using Redis](#distributed-limiter-using-redis)
  - [Multi-microservice architecture](#multi-microservice-architecture)
- [10. Azure Service Bus message processing when a consumer crashes](#10-azure-service-bus-message-processing-when-a-consumer-crashes)
  - [User request](#user-request-9)
  - [Consolidated answer](#consolidated-answer-9)
  - [Message lock and redelivery](#message-lock-and-redelivery)
  - [What happens to database changes?](#what-happens-to-database-changes)
  - [The idempotency problem](#the-idempotency-problem)
  - [What if the lock expires while the original consumer is still running?](#what-if-the-lock-expires-while-the-original-consumer-is-still-running)
  - [Multi-service workflows](#multi-service-workflows)
- [11. What does it mean for a user to be logged in? How does logout work?](#11-what-does-it-mean-for-a-user-to-be-logged-in-how-does-logout-work)
  - [User request](#user-request-10)
  - [Consolidated answer](#consolidated-answer-10)
  - [Cookie / server-side session logout](#cookie--server-side-session-logout)
  - [JWT-based logout](#jwt-based-logout)
  - [Interview-ready answer](#interview-ready-answer-1)
  - [Session, token, and cookie distinctions](#session-token-and-cookie-distinctions)
- [12. Multi-factor authentication (MFA)](#12-multi-factor-authentication-mfa)
  - [User request](#user-request-11)
  - [Consolidated answer](#consolidated-answer-11)
- [13. Why service-to-service authentication is needed when the user is already authenticated at the API Gateway](#13-why-service-to-service-authentication-is-needed-when-the-user-is-already-authenticated-at-the-api-gateway)
  - [User request](#user-request-12)
  - [Consolidated answer](#consolidated-answer-12)
  - [Interview-ready answer](#interview-ready-answer-2)
- [14. Overall interview themes and recurring design principles](#14-overall-interview-themes-and-recurring-design-principles)
- [15. Coverage note](#15-coverage-note)

## 1. IAM, authentication, authorization, and Microsoft Entra ID

### User request
Explain IAM and Microsoft Entra ID, including how authentication and authorization should be implemented in an Angular and .NET application.

### Consolidated answer

**IAM (Identity and Access Management)** is the set of processes and technologies used to manage digital identities and control who can access which applications, APIs, and resources.

There are two distinct concepts:

- **Authentication (AuthN):** verifies who a user or service is.
- **Authorization (AuthZ):** determines what that authenticated identity is allowed to do.

Rather than implementing authentication from scratch, use an established Identity Provider (IdP), such as Microsoft Entra ID, Keycloak, Auth0, or Duende IdentityServer.

A typical Angular + .NET approach:

1. The Angular single-page application uses OpenID Connect (OIDC), commonly through MSAL when using Microsoft Entra ID.
2. The user signs in through the identity provider.
3. The SPA obtains an access token for the target API.
4. The SPA sends the access token in the `Authorization: Bearer` header.
5. The .NET API validates the token—signature, issuer, audience, expiry, and other relevant claims.
6. The API uses `[Authorize]`, roles, claims, policies, and resource-level checks to enforce authorization.

For service-to-service communication, use workload identity and OAuth client credentials, managed identities, certificates, or another suitable machine-identity mechanism.

Important security principles:

- Least privilege.
- MFA for appropriate accounts and operations.
- Secure token handling.
- Tenant isolation.
- Auditing and monitoring.
- Avoid trusting client-side authorization checks; enforce authorization on the server.

### What is Microsoft Entra ID?

Microsoft Entra ID, formerly Azure Active Directory (Azure AD), is Microsoft's cloud identity and access management service. It provides user and group management, single sign-on (SSO), MFA, Conditional Access, application registrations, and identity governance.

**Active Directory Domain Services (AD DS) vs. Microsoft Entra ID:**

- AD DS is traditionally used for on-premises Windows domains. It commonly uses LDAP, Kerberos, domain controllers, and Group Policy.
- Entra ID is a cloud identity platform built around modern identity protocols such as OAuth 2.0, OpenID Connect, and SAML.
- Organizations can use hybrid identity arrangements.

Official Microsoft overview: <https://learn.microsoft.com/en-us/entra/fundamentals/whatis>

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

## 2. Establishing architecture and coding standards across teams

### User request
<a id="user-request-1"></a>
How would you establish and enforce common coding and architecture standards across multiple development teams?

### Consolidated answer
<a id="consolidated-answer-1"></a>

Establish standards in two complementary ways: **make expectations clear** and **automate enforcement wherever possible**.

Define standards for:

- Coding conventions and naming.
- .NET project structure and dependency management.
- API design, versioning, error handling, and documentation.
- Architecture boundaries and dependency direction.
- Data access and transaction handling.
- Security and secrets management.
- Logging, metrics, and distributed tracing.
- Unit, integration, contract, and end-to-end testing.
- CI/CD, branching, code review, and release practices.

Distinguish mandatory standards from recommendations. A standard should explain the reason behind it and provide examples or starter templates.

Automate enforcement using:

- `.editorconfig`.
- Roslyn analyzers and compiler warnings.
- SonarQube or equivalent static-analysis tools.
- Dependency, vulnerability, and license scanning.
- CI quality gates.
- Branch protection and required pull-request reviews.
- Reusable repository templates and pipeline templates.

For architecture governance:

- Publish reference architectures and approved patterns.
- Provide reusable libraries and platform components.
- Use architecture decision records (ADRs) to document important decisions.
- Add architecture fitness functions and automated tests where feasible.
- Conduct lightweight design reviews for significant changes.
- Use an exception process that records the reason, risk, approver, and expiry/review date.
- Establish communities of practice, mentoring, and periodic standards reviews.

Do not rely only on code coverage or manual reviews. Make the compliant approach the easiest approach, automate objective checks, and reserve human review for design judgment and trade-offs.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

## 3. HTTP 502, 503, and 504 status codes

### User request
<a id="user-request-2"></a>
Explain the differences between HTTP 502, 503, and 504 errors, including how to troubleshoot them.

### Consolidated answer
<a id="consolidated-answer-2"></a>

| Status | Meaning | Typical cause |
|---|---|---|
| **502 Bad Gateway** | A gateway or proxy received an invalid response from an upstream server, or could not communicate with it correctly. | Upstream crash, connection reset, invalid response, DNS/network issue. |
| **503 Service Unavailable** | The server or service is temporarily unable to handle the request. | Overload, maintenance, no healthy backend instances, temporary unavailability. |
| **504 Gateway Timeout** | A gateway did not receive a response from the upstream service within the allowed time. | Slow or stuck upstream request, dependency delay, timeout mismatch. |

Troubleshooting approach:

1. Identify which component generated the status: client, gateway, reverse proxy, load balancer, application, or downstream service.
2. Follow the request through distributed traces and correlation IDs.
3. Inspect application and proxy logs.
4. Check backend health, resource utilization, connection pools, and dependency availability.
5. Review timeout settings across the request path.
6. Check whether retries are amplifying load.

Use bounded retries with exponential backoff and jitter only where retrying is safe. For operations that may have side effects, use idempotency protection.

If no HTTP component can be reached at all, the client may see a connection failure or timeout rather than an HTTP status.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

## 4. Web server, application server, Kestrel, and Nginx

### User request
<a id="user-request-3"></a>
Explain the difference between a web server and an application server, where Kestrel fits, and why Nginx or IIS might be used in front of it.

### Consolidated answer
<a id="consolidated-answer-3"></a>

A **web server** accepts HTTP requests and sends HTTP responses. An **application server** runs the application's business logic.

In ASP.NET Core:

- The application is a running process containing your application code.
- **Kestrel** is the built-in cross-platform web server that listens for HTTP requests and passes them into the ASP.NET Core pipeline.
- **IIS** or **Nginx** can sit in front of Kestrel as a reverse proxy.
- IIS can also host ASP.NET Core in-process, depending on the hosting model.

A reverse proxy receives client requests and forwards them to one or more backend applications. It can provide:

- TLS termination.
- Routing.
- Load balancing.
- Backend address hiding.
- Request-size and rate limits.
- Static-file serving and caching.
- Health-aware routing and other edge concerns.

A reverse proxy is not mandatory in every deployment. Kestrel can be exposed directly where the hosting environment and security requirements make that appropriate. A managed platform, ingress controller, gateway, or load balancer may already provide the required edge capabilities.

### What happens when `WebApplication.CreateBuilder(args)` is called?

It initializes the ASP.NET Core hosting and application-building infrastructure, including configuration, logging, dependency injection, and web-host setup. It returns a `WebApplicationBuilder`.

A typical flow:

```csharp
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddScoped<IMyService, MyService>();

var app = builder.Build();

app.MapControllers();

app.Run();
```

- `builder.Services` registers dependencies.
- `Build()` creates the application.
- `MapControllers()` maps controller endpoints.
- `Run()` starts the application and begins listening.

### Why does a console window appear when debugging locally?

The console is the developer-facing process/terminal used to show application logs and diagnostics. Kestrel itself does not open a console window.

In production, the process can run without a visible console—for example, as a Windows Service, under Linux `systemd`, in a Docker container, or behind IIS. Logs are then sent to the configured logging destination.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

## 5. Constructors, factories, and builders

### User request
<a id="user-request-4"></a>
Explain the difference between constructors, factory patterns, and builder patterns.

### Consolidated answer
<a id="consolidated-answer-4"></a>

- **Constructor:** initializes an object with the values it needs.
- **Factory:** encapsulates object-creation decisions, especially when the concrete type depends on runtime conditions.
- **Builder:** assembles a complex object step by step, often when there are many optional settings.

Examples:

- Use a constructor for a simple object with a small set of required dependencies or values.
- Use a factory when runtime logic determines which implementation to create—for example, a payment processor for UPI, card, or bank transfer.
- Use a builder when an object has many optional configuration choices and stepwise construction improves readability.
- Use a dependency injection container to manage application dependencies and their lifetimes.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

## 6. Azure Service Bus: receiving messages, AMQP, and HTTP

### User request
<a id="user-request-5"></a>
Does Azure Service Bus push messages to consumers or do consumers pull them? What protocol does it use, and how does AMQP relate to TCP and HTTP?

### Consolidated answer
<a id="consolidated-answer-5"></a>

Azure Service Bus is a broker-based messaging service. A consumer generally receives messages from the broker using a receive operation over AMQP. The application may use abstractions that look push-based—such as `ServiceBusProcessor` or an Azure Functions Service Bus trigger—but the underlying model is broker-mediated message delivery, not an arbitrary HTTP callback to the consumer.

Example using the .NET SDK:

```csharp
var processor = client.CreateProcessor("orders", new ServiceBusProcessorOptions());

processor.ProcessMessageAsync += async args =>
{
    var body = args.Message.Body.ToString();
    // Process the message.
    await args.CompleteMessageAsync(args.Message);
};

processor.ProcessErrorAsync += args =>
{
    // Log and handle the error.
    return Task.CompletedTask;
};

await processor.StartProcessingAsync();
```

Example using Azure Functions:

```csharp
[Function("ProcessOrder")]
public Task Run(
    [ServiceBusTrigger("orders", Connection = "ServiceBusConnection")]
    string message)
{
    // Process message.
    return Task.CompletedTask;
}
```

Azure Service Bus primarily supports **AMQP 1.0**. It also supports HTTP/REST operations. The Azure .NET SDK commonly uses AMQP over TCP with TLS (typically port 5671), and AMQP over WebSockets on port 443 can be used where firewalls block native AMQP traffic.

Understand the layers:

- **AMQP** defines messaging semantics and protocol behavior.
- **TCP** provides a reliable transport connection.
- **IP** routes packets between hosts.
- **HTTP** is a different application-level protocol, often used for request-response communication.

AMQP provides messaging-specific capabilities such as links, settlement, flow control, and broker-oriented delivery semantics. Do not claim that HTTP is inherently inefficient: HTTP can use persistent connections too. The distinction is primarily protocol semantics and the messaging model.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

## 7. Service-to-service communication in microservices

### User request
<a id="user-request-6"></a>
How should one microservice call another? How are service addresses discovered, and how should service-to-service authentication be handled?

### Consolidated answer
<a id="consolidated-answer-6"></a>

Choose communication based on the interaction:

- Use synchronous HTTP/REST when the caller needs an immediate response.
- Use asynchronous messaging, such as Azure Service Bus, when the work can be decoupled or processed later.

For synchronous communication in .NET, use `HttpClient` through `IHttpClientFactory`, with suitable timeouts, authentication, and resilience policies.

Do not hardcode instance IP addresses. Use the platform's service discovery and naming capabilities—for example, Azure platform DNS, Container Apps, Kubernetes service discovery, or Azure Service Fabric Naming Service.

Use service-to-service identity, such as OAuth client credentials, managed identities, certificates, or workload identity. The receiving service should authorize the calling workload and enforce least privilege.

Avoid long synchronous chains across many microservices. They increase latency and make failures propagate. Use bounded retries, timeouts, circuit breaking where appropriate, idempotency, and observability.

### Azure Service Fabric service discovery

Service Fabric services are addressed logically rather than by fixed instance IPs. A logical service URI can look like:

```text
fabric:/MyApplication/PaymentService
```

Service Fabric's Naming Service resolves the logical name to the current service endpoint. This allows the service to move or fail over without callers needing to know its current IP and port.

Common approaches include:

- Service Fabric service-resolution APIs.
- Service Fabric Reverse Proxy.
- Service Fabric DNS Service.

An illustrative Reverse Proxy URL may look like:

```text
http://<reverse-proxy-host>:19081/Commerce/PaymentService/api/payments
```

The exact URL depends on the application, service name, endpoint configuration, and Reverse Proxy configuration.

If an endpoint changes during failover, a client may temporarily have a stale address. It should re-resolve and retry appropriately.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

## 8. Choosing an Azure compute service

### User request
<a id="user-request-7"></a>
How would you decide between Azure compute services? What requirements and criteria would you consider when selecting a compute service?

### Consolidated answer
<a id="consolidated-answer-7"></a>

Start with the **workload and its non-functional requirements**, not with a preferred Azure product. Shortlist services that can run the workload, then compare operational complexity, performance, reliability, security, and total cost.

### Common options

| Azure service | Suitable workloads |
|---|---|
| **Azure App Service** | Conventional ASP.NET Core web applications and APIs where managed web hosting is desired. |
| **Azure Functions** | Event-driven functions, scheduled jobs, queue processing, and smaller background tasks. |
| **Azure Container Apps** | Containerized APIs, microservices, and background workers with managed scaling and less Kubernetes operational overhead. |
| **Azure Kubernetes Service (AKS)** | Container platforms that genuinely need Kubernetes APIs, ecosystem, control, or an established Kubernetes operating model. |
| **Azure Virtual Machines** | Legacy applications, custom OS-level requirements, or workloads needing greater infrastructure control. |
| **Azure Batch** | Large-scale parallel jobs, simulations, and batch-processing workloads. |
| **Azure Static Web Apps / static hosting and CDN** | Angular or other static front-end applications. |

### Selection criteria

1. **Workload type:** web application, API, event-driven task, long-running worker, batch job, or legacy application.
2. **Execution model:** request-response, event-driven, scheduled, continuous, or batch.
3. **Execution duration:** short-lived tasks versus long-running processes.
4. **Traffic pattern:** steady, bursty, seasonal, or unpredictable.
5. **Scaling:** CPU, memory, queue depth, request count, or custom scaling signals.
6. **Availability and recovery:** SLA, availability zones, RTO, RPO, and disaster recovery.
7. **Performance:** latency, throughput, CPU, memory, disk, and network needs.
8. **Operations:** how much infrastructure and orchestration the team wants to manage.
9. **Integration:** networking, identity, storage, databases, messaging, and other Azure services.
10. **Security and compliance:** private networking, isolation, secrets, identity, data residency, and regulatory requirements.
11. **Cost:** compute, networking, storage, monitoring, licensing, idle capacity, and operational effort.
12. **Team capability:** skills and experience operating the selected platform.
13. **Deployment and observability:** release strategy, rollbacks, health probes, logs, metrics, and traces.

### Quick guide

- Web application or API → App Service or Container Apps.
- Event-driven work → Functions.
- Containerized microservices or workers → Container Apps or AKS.
- Kubernetes-specific requirements → AKS.
- Legacy or OS-level control → VMs.
- Large parallel processing → Azure Batch.

Microservices do **not** automatically require Kubernetes. Do not choose AKS just because the solution is made of microservices.

### Interview-ready answer

“I would start by understanding the workload and its non-functional requirements—scaling, availability, latency, security, networking, operational control, and cost. I would shortlist the Azure services that satisfy those requirements and compare their total cost of ownership and operational complexity. I would validate the choice through load and failure testing, document the trade-offs, and choose the simplest service that meets the requirements. For example, I would normally consider App Service for a conventional web API, Functions for event-driven processing, Container Apps for containerized microservices without a need to manage Kubernetes, and AKS only when Kubernetes capabilities or control are genuinely required.”

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

## 9. Enforcing a third-party API limit of 500 requests per second

### User request
<a id="user-request-8"></a>
Suppose a third-party provider allows only 500 requests per second. How would you prevent your application from exceeding that limit? What response does the provider return, and how would you implement rate limiting on the provider side?

### Consolidated answer
<a id="consolidated-answer-8"></a>

### Consumer side: stay within the provider's quota

- Centralize outbound calls through a dedicated integration client or service.
- Set an internal limit below the published quota—for example, 450 requests/second—to leave headroom.
- Control concurrency separately from request rate.
- Queue work and apply backpressure if requests can wait.
- Handle HTTP `429 Too Many Requests`.
- Respect the provider's `Retry-After` header.
- Use bounded exponential backoff with jitter.
- Retry only operations that are safe to retry or protected by idempotency.

A key distributed-systems issue: a limiter in each process is not a global limiter. If five application instances each allow 450 requests/second, the system could send 2,250 requests/second. For a shared provider quota, use a distributed limiter or centralize the outbound integration traffic.

The quota might be scoped by API key, account, tenant, endpoint, or another provider-defined dimension. The limiter must use the same scope as the provider's quota.

### What should the provider return?

The standard response is:

```http
HTTP/1.1 429 Too Many Requests
Content-Type: application/json
Retry-After: 1

{
  "error": "rate_limit_exceeded",
  "message": "Maximum 500 requests per second exceeded.",
  "retryAfterSeconds": 1
}
```

`Retry-After` may be expressed as a number of seconds or an HTTP date. A provider may also return rate-limit headers. A quota breach is normally represented by 429, not 503.

### Implementing rate limiting on the provider side

Identify the caller (for example, API key, client identity, or tenant), then apply a suitable algorithm before expensive request processing.

Common algorithms:

- **Fixed window:** simple counter per time window; can allow bursts at window boundaries.
- **Sliding window:** smoother enforcement over a rolling period.
- **Token bucket:** controls average rate while permitting a configured burst.
- **Leaky bucket:** smooths incoming traffic to a controlled processing rate.

For a distributed provider deployment, the quota state must be shared across application instances—for example, through Redis or an API gateway with shared quota enforcement. A per-process limiter does not enforce a global 500 requests/second quota.

### ASP.NET Core built-in limiter example

An illustrative fixed-window limiter:

```csharp
builder.Services.AddRateLimiter(options =>
{
    options.AddFixedWindowLimiter("api", limiter =>
    {
        limiter.PermitLimit = 500;
        limiter.Window = TimeSpan.FromSeconds(1);
        limiter.QueueLimit = 0;
        limiter.AutoReplenishment = true;
    });
});

var app = builder.Build();

app.UseRateLimiter();

app.MapControllers()
   .RequireRateLimiting("api");
```

This example is **per application process**. It does not enforce a global quota across multiple replicas. Fixed windows can also permit bursts at the boundary between windows.

### Centralized outbound HTTP client example

A common .NET design is a typed client created through `IHttpClientFactory`, with a `DelegatingHandler` that acquires a permit before sending the request.

Illustrative configuration:

```csharp
var limiter = new SlidingWindowRateLimiter(
    new SlidingWindowRateLimiterOptions
    {
        PermitLimit = 450,
        Window = TimeSpan.FromSeconds(1),
        SegmentsPerWindow = 10,
        QueueLimit = 100,
        QueueProcessingOrder = QueueProcessingOrder.OldestFirst,
        AutoReplenishment = true
    });
```

The handler obtains a permit before calling `base.SendAsync`. If the queue is full or a permit cannot be obtained within the request deadline, the application should apply an explicit backpressure or failure policy.

A singleton limiter is shared by requests within one process, but it is still not global across multiple microservices or replicas.

### Distributed limiter using Redis

For a strict rolling-window limit, a shared Redis key can coordinate all callers. An illustrative design uses a sorted set:

- Redis key: `vendor:account-123:requests`.
- Each request is represented by a unique sorted-set member with its timestamp as the score.
- A Lua script uses Redis `TIME`, removes entries older than one second, checks the set count, and grants a permit only if the count is below the internal limit (for example, 450).
- If the limit is reached, the script calculates the wait time from the oldest entry.
- Set an expiry on the key so old state is cleaned up.

The Lua script makes the check-and-add operation atomic. A .NET `DistributedVendorRateLimiter` can execute the script through `IConnectionMultiplexer`; workers call `WaitForPermitAsync` before sending the outbound HTTP request.

This is an illustrative implementation pattern, not a complete production package. Production considerations include:

- Cancellation and request deadlines.
- Redis availability and failure policy.
- Metrics for permits, wait time, rejections, and provider 429s.
- Correct key scoping.
- Redis Cluster key-slot behavior.
- Unique request identifiers.
- Memory and script cost at high volume.
- Whether a token bucket would be more efficient than a sorted-set rolling window.

If exceeding the provider quota is unacceptable, consider failing closed when the authoritative distributed limiter is unavailable. That decision must be balanced against availability requirements.

### Multi-microservice architecture

If calls can be asynchronous, a useful design is a dedicated third-party integration service:

1. Services such as Order, Payment, and Customer publish work to Azure Service Bus.
2. Integration workers consume the commands.
3. A shared/distributed limiter controls calls across all worker replicas.
4. Workers call the third-party provider.
5. Successful work is completed; retryable failures are retried according to policy; poison messages go to the dead-letter queue.
6. Use idempotency keys and observability to prevent duplicate side effects and diagnose failures.

If an immediate synchronous response is required, expose an internal integration API and apply a distributed limiter there.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

## 10. Azure Service Bus message processing when a consumer crashes

### User request
<a id="user-request-9"></a>
If a microservice receives a Service Bus message and crashes halfway through processing, what happens to the message? What happens to partially committed database data?

### Consolidated answer
<a id="consolidated-answer-9"></a>

### Message lock and redelivery

Azure Service Bus commonly uses **Peek-Lock** mode for reliable processing:

1. The consumer receives the message and obtains a temporary lock.
2. The consumer processes the message.
3. On success, it calls `CompleteMessageAsync`.
4. If the consumer crashes before completing the message, the lock eventually expires and the message becomes available for delivery again.
5. The delivery count increases. After the configured `MaxDeliveryCount` is exceeded (commonly 10 by default, depending on entity configuration), the message is moved to the dead-letter queue.

With **Receive-and-Delete**, the message is removed when received. If the consumer crashes after receipt, the message can be lost. For important business processing, Peek-Lock is generally the appropriate mode.

### What happens to database changes?

Azure Service Bus does not automatically roll back database changes.

- If the database transaction has not committed, it will normally roll back when the transaction/connection is terminated.
- If a database change was already committed, it remains committed.
- If processing performs several separate commits, earlier commits remain even if a later step fails.
- Put related database changes in one local transaction when they must succeed or fail together.

### The idempotency problem

A message can be delivered more than once. A particularly important failure sequence is:

1. Consumer receives message.
2. Consumer updates the database and commits.
3. Consumer crashes before calling `CompleteMessageAsync`.
4. Service Bus redelivers the message.
5. The consumer sees the same logical operation again.

Use the **Inbox pattern**: store the message ID (or operation ID) in the same database transaction as the business changes. A unique constraint protects against duplicate processing.

Example table:

```sql
CREATE TABLE ProcessedMessages
(
    MessageId NVARCHAR(200) NOT NULL PRIMARY KEY,
    ProcessedAtUtc DATETIME2 NOT NULL
);
```

Illustrative EF Core processing:

```csharp
public async Task ProcessOrderAsync(
    OrderCreated message,
    CancellationToken ct)
{
    await using var transaction =
        await _db.Database.BeginTransactionAsync(ct);

    bool alreadyProcessed = await _db.ProcessedMessages
        .AnyAsync(x => x.MessageId == message.MessageId, ct);

    if (!alreadyProcessed)
    {
        var order = await _db.Orders
            .FindAsync([message.OrderId], ct);

        if (order is null)
            throw new InvalidOperationException("Order not found.");

        order.Status = "Processed";

        _db.ProcessedMessages.Add(new ProcessedMessage
        {
            MessageId = message.MessageId,
            ProcessedAtUtc = DateTime.UtcNow
        });

        await _db.SaveChangesAsync(ct);
    }

    await transaction.CommitAsync(ct);
}
```

Then complete the Service Bus message only after the database transaction succeeds:

```csharp
await ProcessOrderAsync(message, ct);
await args.CompleteMessageAsync(args.Message, ct);
```

The inbox record and business changes must be committed in the same database transaction. The unique key is the final safeguard against concurrent duplicate deliveries. If a uniqueness conflict occurs, handle it by rolling back and verifying that the message has already been committed as processed.

### What if the lock expires while the original consumer is still running?

Another consumer can receive the same message while the original consumer is still processing it. For example:

- Consumer A receives a message with a 30-second lock.
- A takes longer than 30 seconds.
- The lock expires.
- Consumer B receives the same message.
- A and B may now be processing concurrently.

Mitigations:

- Enable automatic lock renewal for processing that may exceed the initial lock duration, with a bounded maximum.
- Keep processing time bounded.
- Use idempotency and database concurrency controls.
- Use unique constraints and optimistic concurrency where appropriate.
- Complete only after successful processing.

Lock renewal reduces the likelihood of concurrent processing, but it does not guarantee exactly-once execution. Idempotency is still required.

### Multi-service workflows

A local database transaction only protects that service's own database. For reliable database-update-plus-event-publish behavior, use the **Transactional Outbox pattern**. For workflows spanning multiple services, consider a saga with explicit steps and compensating actions. For third-party API calls, use provider-supported idempotency keys where available.

Also plan for dead-letter inspection and replay, graceful shutdown, automatic lock renewal, and correlation/observability.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

## 11. What does it mean for a user to be logged in? How does logout work?

### User request
<a id="user-request-10"></a>
What does it mean when we say a user is logged in? How would you implement a logout API, and what should the API do?

### Consolidated answer
<a id="consolidated-answer-10"></a>

A user is considered logged in when the application has successfully authenticated them and can recognize their identity on subsequent requests.

The authentication mechanism may use:

- A server-side session identified by a cookie.
- A signed access token such as a JWT.
- An opaque access token.
- A backend-for-frontend (BFF) session.

The browser sends the relevant cookie or token with requests. The server validates it and establishes the authenticated identity for that request.

### Cookie / server-side session logout
<a id="cookie--server-side-session-logout"></a>

A logout endpoint can:

1. Identify the current session from the authentication cookie.
2. Invalidate the server-side session if one is stored.
3. Expire the authentication cookie.
4. Return a successful response.

Illustrative ASP.NET Core cookie-authentication example:

```csharp
[HttpPost("logout")]
public async Task<IActionResult> Logout()
{
    await HttpContext.SignOutAsync();
    return NoContent();
}
```

If the application maintains a separate server-side session store, it must invalidate that session as well.

### JWT-based logout

A self-contained JWT access token is normally validated locally by APIs. Calling logout does not automatically invalidate an already-issued JWT.

Common approaches:

- Revoke the refresh token or server-side session.
- Clear the client's stored credentials.
- Use short-lived access tokens.
- Use a denylist/revocation check until token expiry if immediate access-token revocation is required.
- Invoke identity-provider SSO logout when appropriate.

Use secure token-handling practices. For browser cookies, consider `HttpOnly`, `Secure`, and appropriate `SameSite` settings. A BFF pattern keeps OAuth tokens server-side and gives the browser a secure session cookie.

### Interview-ready answer
<a id="interview-ready-answer-1"></a>

“I would first identify whether the application uses cookie-based sessions or bearer tokens. With cookie authentication, the logout API invalidates the server-side session if present and expires the authentication cookie. With JWT-based authentication, simply logging out on the client does not revoke an already-issued self-contained access token. I would revoke the refresh token or session, clear the client credentials, use short-lived access tokens, and introduce a denylist or revocation mechanism if immediate access-token invalidation is required.”

### Session, token, and cookie distinctions

- A **session** is application state associated with a user across requests.
- A **token** is a credential or proof presented to establish identity/permissions.
- A **cookie** is a browser storage and transport mechanism; it can carry a session ID or a token.
- `sessionStorage` is generally scoped to a browser tab/session.
- `localStorage` persists until cleared.
- Both web storage APIs are readable by JavaScript and therefore exposed if an XSS vulnerability exists.
- Cookies can be configured with `HttpOnly`, `Secure`, and `SameSite` attributes; cookies are automatically sent by the browser according to their scope and policy.

A session, token, and cookie are related concepts, but they are not interchangeable.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

## 12. Multi-factor authentication (MFA)

### User request
<a id="user-request-11"></a>
What is MFA, and where or why is it needed?

### Consolidated answer
<a id="consolidated-answer-11"></a>

**Multi-factor authentication (MFA)** requires two or more independent types of proof to verify a user's identity.

The factors are commonly grouped as:

1. **Something you know:** password or PIN.
2. **Something you have:** phone, authenticator app, hardware security key.
3. **Something you are:** fingerprint or face recognition.

Example: a user enters a password and then approves a sign-in through Microsoft Authenticator.

MFA is especially valuable for:

- Banking and financial applications.
- Corporate applications and VPN access.
- Cloud administration and privileged accounts.
- Applications containing sensitive data.
- Remote access and high-risk transactions.

It reduces the risk of account takeover when a password is stolen, leaked, or guessed. For sensitive environments, phishing-resistant methods such as security keys or passkeys are generally preferable to SMS OTP.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

## 13. Why service-to-service authentication is needed when the user is already authenticated at the API Gateway

### User request
<a id="user-request-12"></a>
Explain briefly and simply why service-to-service authentication and authorization are needed when a user has already been authenticated and authorized at the API Gateway.

### Consolidated answer
<a id="consolidated-answer-12"></a>

User authentication and service authentication answer different questions.

1. **User authentication:** Who is the end user?
2. **User authorization:** Is that user allowed to perform this operation?
3. **Service-to-service authentication:** Which application/service is making this internal call?
4. **Service-to-service authorization:** Is that calling service allowed to invoke this operation?

The API Gateway authenticating a user does not prove that every internal service calling another service is trustworthy or authorized.

For example, if Microservice A is compromised, it should not automatically be able to call every operation on Microservice B. Each service should enforce least privilege and validate the caller's identity and permissions.

**Analogy:** A guard at the building entrance checks your identity, but that does not mean you are automatically allowed into every secure room inside the building.

There is an additional nuance: the downstream service may need to know both the calling workload and the end user. The application can propagate user identity/claims or use an on-behalf-of/delegation flow for user-context authorization. That does not replace workload identity.

A receiving service may therefore enforce both:

- The workload/service is authenticated and allowed to call it.
- The end user (and tenant) is authorized to perform the requested business operation.

### Interview-ready answer
<a id="interview-ready-answer-2"></a>

“User authentication at the gateway establishes who the user is, while service-to-service authentication establishes which workload is calling another service. They are separate trust boundaries. Internal services can be called directly, the gateway can be bypassed or misconfigured, and a compromised service could otherwise move laterally. I would authenticate each workload and authorize it with least privilege. Where downstream business rules depend on the end user, I would also propagate or delegate the user context and validate the user's permissions.”

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

## 14. Overall interview themes and recurring design principles

The following principles recur across the topics above and are useful to emphasize in architect-level answers:

- Begin with business requirements and non-functional requirements, not a technology preference.
- Use established identity providers and standard protocols instead of inventing authentication.
- Enforce authorization at the resource/service that owns the data or operation; do not rely solely on the gateway or UI.
- Treat internal service calls as a security boundary; use workload identity and least privilege.
- Prefer managed Azure services when they meet the requirements and reduce operational burden.
- Do not adopt Kubernetes or other infrastructure simply because an architecture uses microservices.
- Distinguish synchronous request-response interactions from asynchronous event/message workflows.
- Design message consumers to tolerate at-least-once delivery through idempotency.
- Understand that a message broker does not automatically create a distributed transaction with an application's database.
- Use transactional outbox/inbox patterns where database state and messaging must remain consistent.
- Apply rate limits at the correct quota scope; a per-process limiter is not a distributed/global limiter.
- Use retries carefully, with timeouts, backoff, jitter, and idempotency.
- Build observability into distributed systems using correlation IDs, logs, metrics, and traces.
- Document important trade-offs through ADRs and validate architecture through testing and operational evidence.
- Prefer the simplest architecture that satisfies functional, security, reliability, performance, and cost requirements.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

## 15. Coverage note

The available conversation context captured the questions and answers listed in this document, including IAM/Entra ID, architecture standards, HTTP status codes, Kestrel and reverse proxies, object-creation patterns, Azure Service Bus and AMQP, microservice communication and Service Fabric discovery, Azure compute selection, third-party API rate limiting, Service Bus crash/retry/idempotency behavior, logout/session design, MFA, and service-to-service identity.

The original full message-by-message transcript was not present in the available context. Accordingly, this file should be treated as a consolidated reconstruction of the available material, not as proof that every original sentence or turn has been reproduced verbatim.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>
