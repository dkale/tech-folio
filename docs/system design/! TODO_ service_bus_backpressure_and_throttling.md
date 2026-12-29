# Backpressure and Throttling When a Microservice Sends Messages to Service Bus

<a id="table-of-contents"></a>
## Table of Contents

- [Question](#question)
- [1. The basic situation](#1-the-basic-situation)
- [2. Service Bus doesn't normally automatically tell the producer that the consumer is overloaded](#2-service-bus-doesnt-normally-automatically-tell-the-producer-that-the-consumer-is-overloaded)
- [3. Approach 1 — Producer checks queue depth](#3-approach-1-producer-checks-queue-depth)
- [4. Approach 2 — Limit producer concurrency](#4-approach-2-limit-producer-concurrency)
- [5. Approach 3 — Use a bounded internal queue](#5-approach-3-use-a-bounded-internal-queue)
    - [Important caveat](#important-caveat)
- [6. But should the producer always slow down when the queue grows?](#6-but-should-the-producer-always-slow-down-when-the-queue-grows)
- [7. Approach 4 — Autoscale consumers](#7-approach-4-autoscale-consumers)
- [8. What if the producer itself cannot slow down?](#8-what-if-the-producer-itself-cannot-slow-down)
    - [Option A — Block](#option-a-block)
    - [Option B — Buffer](#option-b-buffer)
    - [Option C — Reject or defer](#option-c-reject-or-defer)
    - [Option D — Persist locally](#option-d-persist-locally)
- [9. Service Bus throttling is another form of backpressure](#9-service-bus-throttling-is-another-form-of-backpressure)
- [10. A production-grade architecture](#10-a-production-grade-architecture)
    - [Producer side](#producer-side)
    - [Service Bus](#service-bus)
    - [Consumer side](#consumer-side)
- [11. The complete backpressure feedback loop](#11-the-complete-backpressure-feedback-loop)
- [12. The architectural principle to remember](#12-the-architectural-principle-to-remember)

<a id="question"></a>
## Question

How can a microservice sending messages to a Service Bus throttle the dispatch?

If the messages in the queue are piling up, shouldn't we lower the rate of these messages from the producer? But how will the producer handle the backpressure?

---

<a id="1-the-basic-situation"></a>
## 1. The basic situation

Imagine:

```text
Producer
   │
   │  1,000 msg/sec
   ▼
Service Bus Queue
   │
   │  200 msg/sec
   ▼
Consumer
```

The queue will grow by roughly:

```text
1,000 - 200 = 800 messages/sec
```

Eventually you need one or more of:

- producer throttling
- more consumers
- faster consumers
- batching
- load shedding
- a larger queue
- some combination of these

The key question is: **how does the producer know that it should slow down?**

This is essentially **backpressure**.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="2-service-bus-doesnt-normally-automatically-tell-the-producer-that-the-consumer-is-overloaded"></a>
## 2. Service Bus doesn't normally automatically tell the producer that the consumer is overloaded

This is where messaging systems differ from synchronous HTTP.

The producer typically does:

```text
SendMessageAsync(message)
```

and Service Bus accepts the message.

The producer doesn't automatically receive a message such as:

> "The consumer is overloaded. Please slow down."

Instead, the producer needs a **feedback mechanism**.

There are several ways to implement this.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="3-approach-1-producer-checks-queue-depth"></a>
## 3. Approach 1 — Producer checks queue depth

The producer can periodically check queue metrics:

```text
Queue depth < 10,000
       ↓
Produce normally

Queue depth 10,000–50,000
       ↓
Reduce production rate

Queue depth > 50,000
       ↓
Throttle heavily / stop temporarily
```

For example:

```text
Normal    → 1,000 msg/sec
Warning   →   500 msg/sec
Critical  →   100 msg/sec
Emergency →   pause
```

Azure Service Bus exposes metrics such as active message count, which can be used for this type of control.

However, it is generally undesirable to make every producer message depend on a queue-depth query. That adds latency and unnecessary load.

A better approach is usually to use metrics periodically and maintain a local throttling state.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="4-approach-2-limit-producer-concurrency"></a>
## 4. Approach 2 — Limit producer concurrency

This is often more useful.

Suppose your application receives 10,000 events.

A naive implementation might effectively do:

```text
for each event
    SendMessageAsync()
```

If all sends are fired concurrently, you can overwhelm the Service Bus client or downstream systems.

Instead, allow only a fixed number of concurrent sends:

```text
             ┌── Send ──┐
             ├── Send ──┤
Producer ────┼── Send ──┼── Service Bus
             ├── Send ──┤
             └── Send ──┘
                max 20
```

When all 20 slots are occupied, new work has to wait.

For example:

```csharp
await semaphore.WaitAsync();

try
{
    await serviceBusSender.SendMessageAsync(message);
}
finally
{
    semaphore.Release();
}
```

This doesn't directly look at queue depth. It controls how aggressively your service sends.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="5-approach-3-use-a-bounded-internal-queue"></a>
## 5. Approach 3 — Use a bounded internal queue

One of the strongest patterns for a high-throughput producer is:

```text
Application
    ↓
Bounded in-memory queue
    ↓
Producer workers
    ↓
Service Bus
```

For example:

```text
             ┌─────────────┐
             │ Application │
             └──────┬──────┘
                    │
                    ▼
          ┌───────────────────┐
          │ Bounded Queue     │
          │ capacity = 10,000 │
          └─────────┬─────────┘
                    │
          ┌─────────┼─────────┐
          ▼         ▼         ▼
       Worker 1  Worker 2  Worker 3
          │         │         │
          └─────────┼─────────┘
                    ▼
              Service Bus
```

The bounded queue is normally an **in-process component owned by the producer application**, often implemented with a bounded `Channel<T>`. The application code that accepts or creates work writes to the channel; producer workers read from it and send messages to Service Bus.

When the internal queue reaches 10,000:

```text
Application caller
     ↓
await enqueue operation
     ↓
Bounded queue FULL — enqueue waits
```

For example, the producer must await an enqueue operation that waits for capacity (such as `ChannelWriter.WriteAsync` with a bounded channel in wait mode). When workers remove items, the write can complete. **If the caller is an HTTP request handler and it awaits that write, the delay propagates to the request and limits how quickly the application accepts more work.**

**If the caller does not await the enqueue operation—for example, it starts fire-and-forget work or creates unbounded tasks—the pressure does **not** propagate upstream.** In that case, the application needs another explicit policy, such as rejecting or deferring work and asking the caller to retry, or storing it in a durable mechanism. The queue being bounded alone does not guarantee end-to-end backpressure.

This is **real backpressure only when each layer handles the full-queue condition and passes the wait or rejection back to its caller**.

When the caller honors that wait or rejection, pressure can propagate all the way back to the source.

<a id="important-caveat"></a>
### Important caveat

An in-memory queue is not durable. If losing buffered messages during a process crash is unacceptable, use a durable mechanism instead of relying only on in-memory buffering.

**Azure Storage Queues** can act as a durable staging queue:

1. The producer writes messages to the storage queue.
2. A worker retrieves a message, forwards it to Service Bus, and deletes it from Storage Queue only after Service Bus confirms receipt.
3. If forwarding fails, the message becomes visible again after its visibility timeout and can be retried.

This provides **at-least-once delivery**. If the worker crashes after Service Bus accepts a message but before it deletes the Storage Queue message, it may forward that message again after retry. Make downstream processing idempotent to handle duplicates. Monitor queue depth and message age as well: Storage Queue can absorb bursts, but persistent growth still requires scaling workers or applying backpressure upstream.

If a message must be persisted atomically with a business-data change in a database, use a **transactional outbox** instead. It records the message in the same database transaction as that change, then a background worker forwards it to Service Bus.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="6-but-should-the-producer-always-slow-down-when-the-queue-grows"></a>
## 6. But should the producer always slow down when the queue grows?

Not necessarily.

A queue is specifically designed to absorb temporary differences between production and consumption.

For example:

```text
Production: 1,000/sec
Consumption: 800/sec
```

This may be perfectly fine for a few minutes.

The queue is acting as a **buffer**.

The real problem occurs when:

```text
Production > Consumption
```

persistently.

Then the queue becomes unbounded and message latency keeps increasing.

So queue depth alone is not enough. **Queue growth rate and message age are also important signals.**

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="7-approach-4-autoscale-consumers"></a>
## 7. Approach 4 — Autoscale consumers

Instead of immediately throttling the producer, increase consumer capacity.

For example:

```text
                  Service Bus
                      │
              1,000 msg/sec
                      │
       ┌──────────────┼──────────────┐
       ▼              ▼              ▼
   Consumer 1     Consumer 2     Consumer 3
    200/sec        200/sec        200/sec
```

Total consumption:

```text
600 msg/sec
```

The queue still grows.

Scale to six consumers:

```text
6 × 200 = 1,200 msg/sec
```

Now:

```text
Production = 1,000/sec
Consumption = 1,200/sec
```

The queue drains.

This is why **queue depth and message age are often used as autoscaling signals**.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="8-what-if-the-producer-itself-cannot-slow-down"></a>
## 8. What if the producer itself cannot slow down?

Suppose:

```text
Kafka → Your Microservice → Service Bus → Consumer
```

If Service Bus becomes overloaded, your microservice needs somewhere to put incoming work.

There are several choices.

<a id="option-a-block"></a>
### Option A — Block

```text
Incoming event
      ↓
Producer busy
      ↓
WAIT
```

This works when the upstream system supports backpressure.

<a id="option-b-buffer"></a>
### Option B — Buffer

```text
Upstream
   ↓
Your service
   ↓
Bounded queue
   ↓
Service Bus
```

This works well when short bursts are expected.

<a id="option-c-reject-or-defer"></a>
### Option C — Reject or defer

For an HTTP upstream, for example:

```text
HTTP 429
Retry-After
```

This requires the upstream system to support retries.

<a id="option-d-persist-locally"></a>
### Option D — Persist locally

For stronger durability:

```text
Incoming request
       ↓
Durable DB / local durable queue
       ↓
Background publisher
       ↓
Service Bus
```

Now temporary Service Bus problems do not necessarily result in lost work.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="9-service-bus-throttling-is-another-form-of-backpressure"></a>
## 9. Service Bus throttling is another form of backpressure

Azure Service Bus can itself throttle clients when service limits are exceeded.

The producer may encounter transient failures such as `ServerBusyException`.

The producer should use:

```text
Retry
+
Exponential backoff
+
Jitter
```

For example:

```text
failure
  ↓
wait 100ms
  ↓
failure
  ↓
wait 250ms
  ↓
failure
  ↓
wait 700ms
  ↓
success
```

This is **reactive backpressure**.

It is different from queue-depth-based throttling.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="10-a-production-grade-architecture"></a>
## 10. A production-grade architecture

For a serious microservice architecture, combine several mechanisms:

```text
                    ┌──────────────────┐
                    │   Upstream       │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │ Producer Service │
                    │                  │
                    │ Rate limiter     │
                    │ Concurrency      │
                    │ Bounded buffer   │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │   Azure Service  │
                    │      Bus         │
                    └────────┬─────────┘
                             │
                     queue depth / age
                             │
                             ▼
                    ┌──────────────────┐
                    │ Autoscaler       │
                    └────────┬─────────┘
                             │
                  ┌──────────┼──────────┐
                  ▼          ▼          ▼
              Consumer    Consumer    Consumer
```

<a id="producer-side"></a>
### Producer side

Use:

- bounded concurrency
- rate limiting where necessary
- bounded buffering
- retry with exponential backoff + jitter
- circuit breaker for prolonged failures

<a id="service-bus"></a>
### Service Bus

Monitor:

- active message count
- oldest message age
- dead-letter count
- incoming/outgoing message rates
- throttling/errors

<a id="consumer-side"></a>
### Consumer side

Use:

- controlled concurrency
- autoscaling based on queue depth and/or message age
- idempotent processing
- dead-letter handling

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="11-the-complete-backpressure-feedback-loop"></a>
## 11. The complete backpressure feedback loop

The most important principle is:

> Don't think of backpressure as simply "the queue is full, so Service Bus tells the producer to slow down."

Instead, think of it as a **chain of pressure**:

```text
Consumer slows
      ↓
Queue grows
      ↓
Queue-depth / message-age metric increases
      ↓
Autoscaler adds consumers
      ↓
If consumer capacity cannot increase enough
      ↓
Producer throttling kicks in
      ↓
Producer's bounded buffer fills
      ↓
Upstream producer is eventually slowed/rejected
```

That's the complete feedback loop.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="12-the-architectural-principle-to-remember"></a>
## 12. The architectural principle to remember

The critical question is:

> **Where should the backpressure ultimately stop?**

A well-designed distributed system should avoid uncontrolled growth at every layer.

You generally want:

```text
        ┌───────────────┐
        │    Upstream   │
        └───────┬───────┘
                │
          backpressure
                ↓
        ┌───────────────┐
        │    Producer   │
        │ bounded work  │
        └───────┬───────┘
                │
                ▼
        ┌───────────────┐
        │ Service Bus   │
        │ durable buffer│
        └───────┬───────┘
                │
                ▼
        ┌───────────────┐
        │   Consumers   │
        │ autoscaling   │
        └───────────────┘
```

The queue should absorb **temporary bursts**, while autoscaling and throttling handle **sustained imbalance**.

The producer should have a deliberate policy for what happens when the entire pipeline is saturated: wait, buffer, retry, reject, or persist durably.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

