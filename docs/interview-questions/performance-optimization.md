# Performance Optimization for .NET Technical Architect Interviews

Absolutely. For the **Taazaa Technical Architect – .NET Core** role, performance is a particularly important topic because the JD explicitly calls for designing **scalable, reliable and high-performance architectures**, understanding **databases, caching and deployment**, and having 10+ years of .NET/SQL/Web application experience. KALE, Dayanand Ranjan - H-1B Support Letter and Itinerary - Synechron.docx

For an architect interview, I would prepare you to answer performance questions at **three levels**:

1. **Developer:** How do I optimize this code/query/API?
2. **Senior engineer:** How do I systematically diagnose the bottleneck?
3. **Architect:** How do I design the system so this class of bottleneck doesn't occur again?

---


## Table of Contents

- [1. The most important answer to learn](#1-the-most-important-answer-to-learn)
- [2. Start with the symptom](#2-start-with-the-symptom)
  - [What exactly is happening?](#what-exactly-is-happening)
  - [Performance metrics](#performance-metrics)
- [3. Trace the complete request](#3-trace-the-complete-request)
- [4. Observability is the architect's first weapon](#4-observability-is-the-architects-first-weapon)
  - [Logs](#logs)
  - [Metrics](#metrics)
  - [Distributed tracing](#distributed-tracing)
- [5. .NET-specific performance investigation](#5-net-specific-performance-investigation)
- [6. CPU problems](#6-cpu-problems)
- [7. Memory and GC](#7-memory-and-gc)
- [8. async/await performance](#8-asyncawait-performance)
  - [Bad:](#bad)
- [9. Thread pool starvation](#9-thread-pool-starvation)
- [10. ASP.NET Core performance](#10-aspnet-core-performance)
  - [Middleware](#middleware)
  - [Authentication](#authentication)
  - [Serialization](#serialization)
  - [API design](#api-design)
  - [N+1 queries](#n1-queries)
- [11. EF Core performance](#11-ef-core-performance)
  - [Projection](#projection)
  - [AsNoTracking](#asnotracking)
  - [Pagination](#pagination)
  - [N+1](#n1)
  - [Query generation](#query-generation)
- [12. SQL Server investigation](#12-sql-server-investigation)
- [13. Indexes](#13-indexes)
- [14. SQL execution plan](#14-sql-execution-plan)
- [15. Database blocking](#15-database-blocking)
- [16. Microservices-specific performance](#16-microservices-specific-performance)
- [17. The distributed "N+1" problem](#17-the-distributed-n1-problem)
- [18. Caching](#18-caching)
- [19. HTTP connection management](#19-http-connection-management)
- [20. Don't forget retries](#20-dont-forget-retries)
- [21. Message queues and performance](#21-message-queues-and-performance)
- [22. The bottleneck moves](#22-the-bottleneck-moves)
- [23. A complete architect investigation](#23-a-complete-architect-investigation)
  - [Step 1 — Establish scope](#step-1-establish-scope)
  - [Step 2 — Compare baseline](#step-2-compare-baseline)
  - [Step 3 — Distributed trace](#step-3-distributed-trace)
  - [Step 4 — Identify the dominant latency](#step-4-identify-the-dominant-latency)
  - [Step 5 — SQL](#step-5-sql)
  - [Step 6 — Validate](#step-6-validate)
  - [Step 7 — Prevent recurrence](#step-7-prevent-recurrence)
- [24. The performance hierarchy you should memorize](#24-the-performance-hierarchy-you-should-memorize)
- [25. Interview questions you should master](#25-interview-questions-you-should-master)
  - [.NET](#net)
  - [ASP.NET Core](#aspnet-core)
  - [EF Core](#ef-core)
  - [SQL Server](#sql-server)
  - [Microservices](#microservices)
- [26. The architect-level question](#26-the-architect-level-question)
  - [Scalability](#scalability)
  - [Performance](#performance)
  - [Resilience](#resilience)
  - [Observability](#observability)
  - [Data](#data)
  - [Architecture](#architecture)
- [27. Your personal interview advantage](#27-your-personal-interview-advantage)
- [28. How I suggest we prepare this topic](#28-how-i-suggest-we-prepare-this-topic)
  - [Part 1 — Performance fundamentals](#part-1-performance-fundamentals)
  - [Part 2 — .NET performance](#part-2-net-performance)
  - [Part 3 — ASP.NET Core](#part-3-aspnet-core)
  - [Part 4 — SQL performance](#part-4-sql-performance)
  - [Part 5 — Microservices](#part-5-microservices)
  - [Part 6 — Production incident simulations](#part-6-production-incident-simulations)

## 1. The most important answer to learn

If the interviewer asks:

> **"How would you investigate a performance issue in a .NET microservices application?"**

Don't immediately start talking about async, caching, indexes, etc.

A strong architect answer begins with:

> **"First, I would establish exactly what is slow and quantify the problem before making any optimization changes."**

Then:

```text
                    PERFORMANCE PROBLEM
                           │
                           ▼
                  1. Define the symptom
                           │
                 ┌─────────┴─────────┐
                 │                   │
             Latency              Throughput
             increase             decrease
                 │                   │
                 └─────────┬─────────┘
                           ▼
                  2. Establish baseline
                           │
                           ▼
                  3. Trace the request
                           │
                           ▼
                4. Identify bottleneck
                           │
          ┌────────────────┼────────────────┐
          ▼                ▼                ▼
       Application       Database       Infrastructure
          │                │                │
       CPU/GC           SQL plan        CPU/Memory
       threads          locks           network
       allocations      indexes         containers
       I/O              waits           connections
          │                │                │
          └────────────────┼────────────────┘
                           ▼
                   5. Form hypothesis
                           │
                           ▼
                    6. Measure/test
                           │
                           ▼
                   7. Fix bottleneck
                           │
                           ▼
                8. Load/regression test
                           │
                           ▼
                   9. Monitor production
```

That distinction is extremely important.

**Performance tuning is not:**

> "I see a slow API → add caching."

It is:

> **Measure → isolate → hypothesize → validate → optimize → measure again.**

That is the architect mindset.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 2. Start with the symptom

Before touching code, I'd ask:

### What exactly is happening?

For example:

- API latency increased from 300 ms → 3 seconds.
- Only some requests are slow.
- All requests are slow.
- Performance deteriorates as traffic increases.
- CPU is high.
- Memory keeps increasing.
- Database CPU is high.
- Requests are timing out.
- Queue processing is falling behind.
- Throughput has decreased.
- One microservice is slow while others are healthy.

Then establish:

### Performance metrics

| Metric | Question |
|---|---|
| Latency | How long does a request take? |
| Throughput | How many requests/sec? |
| Error rate | Are failures increasing? |
| CPU | Is application CPU saturated? |
| Memory | Is memory growing? |
| GC | Are GC pauses/frequency excessive? |
| DB CPU | Is SQL consuming resources? |
| DB waits | What is SQL waiting for? |
| Network | Is communication slow? |
| Thread pool | Are requests waiting for threads? |
| Connections | Are DB/HTTP connections exhausted? |
| Queue depth | Are asynchronous operations backing up? |

For a senior/architect answer, mention **p50, p95, p99 latency**, not just average latency.

For example:

> "Average latency might still look healthy while p99 latency has deteriorated significantly."

That's a very good interview observation.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 3. Trace the complete request

In a microservices architecture, don't look at one service in isolation.

Imagine:

```text
Client
  │
  ▼
API Gateway
  │
  ▼
Order Service
  │
  ├──────────────► Customer Service
  │
  ├──────────────► Inventory Service
  │
  ├──────────────► SQL Server
  │
  ├──────────────► Redis
  │
  └──────────────► Message Broker
```

The user sees:

```text
GET /orders/123
        │
        └── 4 seconds
```

But internally:

```text
Gateway                 50 ms
Order Service           200 ms
Customer Service        100 ms
Inventory Service       150 ms
SQL Server             3,200 ms  ← ?
Redis                    20 ms
Serialization            50 ms
Network                 100 ms
```

The API isn't necessarily the problem.

**SQL may be the bottleneck.**

Or:

```text
Order Service
    │
    ├── Customer API ── 2 sec
    │
    ├── Inventory API ── 2 sec
    │
    └── Payment API ── 2 sec
```

If these are sequential, you may have:

```text
2 + 2 + 2 = 6 seconds
```

Whereas parallelizing independent operations might produce:

```text
max(2,2,2) = 2 seconds
```

But you don't make that change until you establish that those calls are independent and safe to execute concurrently.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 4. Observability is the architect's first weapon

For modern .NET systems, I'd expect:

```text
Logs
  +
Metrics
  +
Distributed Tracing
  +
Profiling
```

### Logs

Useful for:

- exceptions
- slow operations
- dependency failures
- retries
- timeouts

But logs alone aren't sufficient for performance investigation.

### Metrics

For example:

```text
HTTP request duration
Requests/sec
CPU
Memory
GC
Thread pool
DB connections
SQL duration
Queue depth
Cache hit ratio
```

### Distributed tracing

This becomes extremely important with microservices.

Conceptually:

```text
Trace ID: abc123

API Gateway
 └── 100ms
      │
      └── Order Service
            ├── 200ms
            │
            ├── Customer Service
            │     └── 800ms
            │
            └── SQL
                  └── 2,500ms
```

Now you know where the time went.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 5. .NET-specific performance investigation

This is where interviewers can go deep.

I'd divide .NET performance into:

```text
.NET Application
│
├── CPU
├── Memory
├── GC
├── Thread Pool
├── Async/await
├── I/O
├── Serialization
├── HTTP clients
├── Database access
├── LINQ
├── EF Core
└── Caching
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 6. CPU problems

Suppose CPU is 95%.

I would investigate:

- expensive algorithms
- unnecessary loops
- excessive LINQ operations
- serialization/deserialization
- regex
- JSON processing
- encryption/compression
- excessive object creation
- synchronous blocking
- excessive parallelism
- hot code paths

For example:

```csharp
var result = customers
    .Where(x => orders.Any(o => o.CustomerId == x.Id))
    .ToList();
```

This can become expensive because you're repeatedly scanning `orders`.

A better approach may be:

```csharp
var orderCustomerIds = orders
    .Select(x => x.CustomerId)
    .ToHashSet();

var result = customers
    .Where(x => orderCustomerIds.Contains(x.Id))
    .ToList();
```

Now you're thinking about algorithmic complexity rather than merely "optimizing C#."


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 7. Memory and GC

Very common architect interview topic.

If memory usage keeps increasing:

```text
Request
  ↓
Allocate objects
  ↓
Allocate objects
  ↓
Allocate objects
  ↓
GC
  ↓
Memory drops
```

But if objects remain referenced:

```text
Request
  ↓
Objects
  ↓
Cache/static collection/event handlers
  ↓
Objects remain reachable
  ↓
GC cannot reclaim them
  ↓
Memory grows
```

Potential causes:

- unbounded caches
- static collections
- event subscription leaks
- retaining large object graphs
- excessive allocations
- large strings
- large JSON payloads
- buffering instead of streaming
- incorrect object lifetime

You should know:

**Gen 0 → Gen 1 → Gen 2**

and understand that excessive allocations can create GC pressure.

A good interview response:

> "I wouldn't assume a memory problem is a memory leak. I'd first inspect allocation rate, GC frequency, heap size and object retention using profiling tools. Then I'd determine whether the problem is excessive allocation, long-lived objects, or actual retention."

That's a strong answer.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 8. async/await performance

This is another likely question.

### Bad:

```csharp
var customer = GetCustomerAsync(id).Result;
```

or:

```csharp
GetCustomerAsync(id).Wait();
```

You're synchronously blocking while waiting for asynchronous I/O.

Prefer:

```csharp
var customer = await GetCustomerAsync(id);
```

But there's an important architect-level nuance:

> **async does not make CPU-bound work faster.**

It primarily allows threads to be released while waiting for asynchronous I/O.

So:

```text
SQL query
HTTP call
File I/O
```

are good candidates.

But:

```text
CPU-intensive calculation
```

doesn't magically become faster because you use `async`.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 9. Thread pool starvation

A very good interview scenario:

> "Your ASP.NET Core API suddenly becomes extremely slow, but CPU is only 30%. What could be happening?"

One possibility:

**Thread pool starvation.**

For example:

```csharp
public IActionResult Get()
{
    var result = SomeAsyncOperation().Result;
    return Ok(result);
}
```

Lots of requests can consume worker threads while waiting.

Symptoms can include:

```text
Low CPU
+
High request latency
+
Requests queueing
+
Thread pool exhaustion
```

I'd investigate:

- synchronous blocking
- `.Result`
- `.Wait()`
- synchronous I/O
- excessive locks
- thread pool metrics
- long-running work executed inside request threads


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 10. ASP.NET Core performance

I'd investigate the request pipeline:

```text
Request
  ↓
Middleware
  ↓
Authentication
  ↓
Authorization
  ↓
Routing
  ↓
Controller
  ↓
Business logic
  ↓
Database
  ↓
Serialization
  ↓
Response
```

Potential bottlenecks:

### Middleware

Unnecessary expensive middleware executed on every request.

### Authentication

Expensive token validation or external identity provider calls.

### Serialization

Huge response objects.

### API design

Returning:

```json
{
   "everything": "the client could possibly need"
}
```

instead of an appropriately sized DTO.

### N+1 queries

Especially with EF Core.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 11. EF Core performance

This is very interviewable for a .NET architect.

Bad:

```csharp
var customers = await db.Customers
    .ToListAsync();

var result = customers
    .Where(...)
    .Select(...);
```

You're potentially pulling a large dataset into memory.

Prefer pushing filtering to SQL:

```csharp
var result = await db.Customers
    .Where(...)
    .Select(...)
    .ToListAsync();
```

Also discuss:

### Projection

Instead of:

```csharp
db.Customers.ToListAsync()
```

use:

```csharp
db.Customers
  .Select(c => new CustomerDto
  {
      Id = c.Id,
      Name = c.Name
  })
```

### AsNoTracking

For read-only queries:

```csharp
.AsNoTracking()
```

### Pagination

Don't return 500,000 records.

### N+1

Watch for:

```text
1 query for customers
+
1 query per customer
```

### Query generation

Inspect the actual SQL generated by EF Core.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 12. SQL Server investigation

This is one of the most important areas for this role.

The JD specifically calls out SQL Server/database expertise and performance-oriented architecture. KALE, Dayanand Ranjan - H-1B Support Letter and Itinerary - Synechron.docx

If an API is slow and SQL is suspected:

```text
Application
     │
     ▼
Which SQL query?
     │
     ▼
How long?
     │
     ▼
Execution plan
     │
     ├── Index seek?
     ├── Index scan?
     ├── Table scan?
     ├── Expensive join?
     ├── Sort?
     ├── Key lookup?
     └── Wrong cardinality estimate?
```

Then investigate:

- indexes
- execution plans
- statistics
- joins
- scans
- blocking
- deadlocks
- locks
- CPU
- I/O
- parameter sniffing
- excessive result sets
- missing indexes
- over-indexing
- poorly written predicates


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 13. Indexes

A classic interview question:

> **"A query is slow. Should you add an index?"**

Answer:

> "Not automatically."

Indexes improve reads but introduce:

```text
Write cost
Storage cost
Maintenance cost
Insert/update/delete overhead
```

I'd first inspect the execution plan.

Suppose:

```sql
SELECT *
FROM Orders
WHERE CustomerId = @CustomerId
AND OrderDate >= @Date;
```

A potentially useful composite index might be:

```sql
CREATE INDEX IX_Orders_CustomerId_OrderDate
ON Orders(CustomerId, OrderDate);
```

But the actual choice depends on:

- selectivity
- query patterns
- cardinality
- ordering
- included columns
- write frequency

This is much better than saying:

> "Indexes make queries faster."


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 14. SQL execution plan

If asked:

> **"How do you troubleshoot a slow SQL query?"**

A strong answer:

> "First I reproduce the query with representative parameters and capture its actual execution plan. I look for scans, expensive joins, key lookups, sorts, spills, poor cardinality estimates and excessive logical reads. Then I inspect indexes and statistics, check blocking/waits and compare the estimated versus actual row counts. I make one targeted change at a time and compare execution time, CPU and logical reads."

Excellent architect answer.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 15. Database blocking

Imagine:

```text
Transaction A
    │
    └── holds lock
          │
          ▼
Transaction B
    │
    └── waiting
          │
          ▼
Transaction C
    │
    └── waiting
```

The application may appear slow even though SQL CPU is low.

Therefore:

> **High latency does not necessarily mean high CPU.**

You should investigate:

- locks
- blocking sessions
- long-running transactions
- deadlocks
- isolation level
- transaction scope


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 16. Microservices-specific performance

This is where you can distinguish yourself from a normal senior developer.

Microservices introduce performance costs:

```text
Monolith:

Service
  │
  ├── Method call
  ├── Method call
  └── DB

Microservices:

Service A
   │
   ├── HTTP
   │
   ▼
Service B
   │
   ├── HTTP
   │
   ▼
Service C
```

Now you have:

- serialization
- network latency
- retries
- connection management
- distributed tracing
- failure propagation


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 17. The distributed "N+1" problem

Suppose:

```text
Order API
   │
   ├── Customer API
   ├── Product API
   ├── Inventory API
   ├── Pricing API
   └── Shipping API
```

And there are 50 orders.

You could accidentally create:

```text
50 × 5 = 250 network calls
```

That's a serious architectural performance problem.

Possible solutions:

- aggregation
- batching
- bulk APIs
- caching
- denormalized read models
- asynchronous processing
- carefully controlled parallelism


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 18. Caching

Caching is another likely architect question.

I'd distinguish:

```text
Browser cache
CDN cache
API response cache
Distributed cache
Application memory cache
Database cache
```

For distributed .NET systems:

```text
Service A ─┐
Service B ─┼──► Redis
Service C ─┘
```

But caching introduces problems:

- stale data
- invalidation
- cache stampede
- memory consumption
- consistency
- cache availability

The classic statement is:

> **"Caching is easy; cache invalidation is hard."**

Architect-level answer:

> "I use caching only after identifying a read-heavy workload and understanding its consistency requirements."


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 19. HTTP connection management

A surprisingly good interview question:

> "How do you make outbound HTTP calls efficiently from .NET?"

Discuss:

**HttpClient reuse / IHttpClientFactory**

Avoid creating a new client for every request.

```text
Request
 ↓
new HttpClient()
 ↓
HTTP call
 ↓
dispose
```

repeated excessively can create connection-management problems.

With `IHttpClientFactory`:

```text
ASP.NET Core
     │
     ▼
IHttpClientFactory
     │
     ▼
managed HttpClient handlers/connections
```

Also discuss:

- timeouts
- retries
- exponential backoff
- circuit breakers
- connection limits
- cancellation tokens


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 20. Don't forget retries

A particularly important distributed-systems trap:

```text
Service A
   │
   └── request → Service B
                    │
                    └── slow
```

A timeout occurs.

A blindly configured retry does:

```text
Request 1
Request 2
Request 3
Request 4
```

Now one request has multiplied load on an already unhealthy service.

This can create a **retry storm**.

So architect-level performance includes:

```text
Timeout
Retry
Backoff
Circuit breaker
Bulkhead
Rate limiting
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 21. Message queues and performance

Given your experience with Azure Service Bus/event-driven systems, this is an area you should leverage strongly in the interview.

Suppose:

```text
Producer
   │
   ▼
Service Bus
   │
   ▼
Consumer
```

Performance problem:

```text
Incoming = 1,000 msg/sec
Processing = 500 msg/sec
```

Queue depth grows.

You need to determine:

```text
Is consumer CPU-bound?
Is DB slow?
Is downstream service slow?
Is concurrency too low?
Is lock duration too high?
Are messages being retried?
```

Then potentially scale consumers:

```text
             Queue
               │
      ┌────────┼────────┐
      ▼        ▼        ▼
 Consumer   Consumer   Consumer
    1          2          3
```

But again, scaling consumers may simply move the bottleneck to SQL.

That's an excellent architect observation.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 22. The bottleneck moves

This is a concept I strongly recommend you remember.

Suppose:

```text
Before:

API
 │
 ▼
SQL  ← bottleneck
```

You optimize SQL.

Now:

```text
API
 │
 ▼
SQL
 │
 ▼
External API ← bottleneck
```

You optimize external calls.

Now:

```text
API
 │
 ▼
Redis
 │
 ▼
CPU ← bottleneck
```

Performance optimization is therefore a **systems problem**, not a single-component problem.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 23. A complete architect investigation

Imagine the interviewer says:

> **"Our ASP.NET Core API has become slow in production. It used to respond in 300 ms but now takes 5 seconds. How would you troubleshoot it?"**

I would answer:

### Step 1 — Establish scope

> "I'd determine whether the degradation affects all endpoints or a specific endpoint, all users or a subset, and whether it correlates with traffic, deployment, data growth or a particular dependency."

### Step 2 — Compare baseline

```text
Before:
p95 = 300ms

Now:
p95 = 5s
```

### Step 3 — Distributed trace

Trace:

```text
Client
 → Gateway
 → Service A
 → Service B
 → SQL
 → Redis
 → external API
```

### Step 4 — Identify the dominant latency

Suppose:

```text
Service A = 200ms
Service B = 300ms
SQL = 4.2 sec
```

Now investigate SQL.

### Step 5 — SQL

Inspect:

- execution plan
- logical reads
- CPU
- blocking
- indexes
- statistics
- query changes

Suppose deployment introduced:

```sql
WHERE CAST(OrderDate AS DATE) = @date
```

instead of a sargable predicate.

That could prevent effective index usage.

Change to something like:

```sql
WHERE OrderDate >= @startDate
AND OrderDate < @endDate
```

Then benchmark.

### Step 6 — Validate

Compare:

```text
Before:
5 seconds

After:
350 ms
```

### Step 7 — Prevent recurrence

Add:

- performance regression test
- monitoring
- query-duration alert
- execution-plan review
- appropriate index
- capacity monitoring

**That's an architect answer.**


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 24. The performance hierarchy you should memorize

When investigating performance, think:

```text
                    USER
                     │
                     ▼
                  API
                     │
          ┌──────────┼──────────┐
          ▼          ▼          ▼
       CPU/GC      Network     I/O
          │          │          │
          ▼          ▼          ▼
       Threads    Services    Database
                                  │
                    ┌─────────────┼─────────────┐
                    ▼             ▼             ▼
                 Query         Indexes        Locks
```

And across everything:

```text
              OBSERVABILITY
        ┌────────┼────────┐
       Logs    Metrics   Traces
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 25. Interview questions you should master

For this role, I'd put these in your **high-priority list**.

### .NET

1. How do you investigate high CPU in a .NET application?
2. How do you investigate high memory usage?
3. What causes excessive GC?
4. What is LOH?
5. What causes thread pool starvation?
6. Why should we avoid `.Result` and `.Wait()`?
7. Does async improve performance?
8. How do you optimize LINQ?
9. How do you diagnose excessive object allocations?
10. How do you profile a .NET application?

### ASP.NET Core

11. How do you investigate a slow API?
12. What can cause ASP.NET Core request latency?
13. How would you optimize middleware?
14. How do you handle large API responses?
15. How do you implement caching?
16. How do you optimize serialization?
17. How do you diagnose API timeouts?
18. How do you optimize outbound HTTP calls?
19. What is `IHttpClientFactory`?
20. How do retries affect performance?

### EF Core

21. What is the N+1 problem?
22. When would you use `AsNoTracking()`?
23. How do you optimize EF Core queries?
24. How do you prevent loading unnecessary data?
25. How do you inspect SQL generated by EF Core?
26. How do you implement pagination efficiently?

### SQL Server

27. How do you troubleshoot a slow query?
28. What is an execution plan?
29. Index seek vs index scan?
30. Clustered vs non-clustered index?
31. Composite indexes?
32. What is a covering index?
33. What is parameter sniffing?
34. How do statistics affect query performance?
35. How do you diagnose blocking?
36. How do you diagnose deadlocks?
37. What are SQL waits?
38. How can a query suddenly become slow without code changes?

### Microservices

39. How do you troubleshoot latency across multiple microservices?
40. What is distributed tracing?
41. How do you reduce inter-service communication?
42. How do you handle cascading failures?
43. What is a retry storm?
44. How do you scale consumers?
45. How do you prevent a database from becoming the bottleneck?
46. When should you use asynchronous messaging?
47. When would you introduce caching?
48. How do you design a high-performance microservice architecture?


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 26. The architect-level question

One question I expect could separate a **Senior Developer** from a **Technical Architect**:

> **"How would you design a high-performance .NET microservices platform?"**

Don't answer:

> "I'd use Redis, async/await and SQL indexes."

Instead:

```text
                  Load Balancer
                       │
                       ▼
                  API Gateway
                       │
          ┌────────────┼────────────┐
          ▼            ▼            ▼
       Service A    Service B    Service C
          │            │            │
       Cache         Cache        Cache
          │            │            │
          └────────────┼────────────┘
                       │
                 Data Stores
                       │
              ┌────────┴────────┐
              ▼                 ▼
             SQL              NoSQL
              │
              ▼
         Read Replicas

       Async operations
              │
              ▼
        Message Broker
              │
              ▼
          Consumers

       ─────────────────
       Observability
       Logs / Metrics
       Distributed Traces
       ─────────────────
```

Then discuss:

### Scalability

- stateless services
- horizontal scaling
- appropriate partitioning
- asynchronous processing

### Performance

- caching
- efficient database queries
- pagination
- batching
- connection pooling
- asynchronous I/O

### Resilience

- timeouts
- retries with backoff
- circuit breakers
- bulkheads
- rate limiting

### Observability

- metrics
- structured logging
- distributed tracing
- performance dashboards
- alerts

### Data

- proper indexes
- read/write separation where justified
- appropriate database choice
- caching
- data partitioning when required

### Architecture

And importantly:

> **Don't optimize everything up front. Design for measurement and scalability, then optimize the actual bottlenecks.**


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 27. Your personal interview advantage

You actually have several experiences that can make these answers much more convincing.

Your background includes:

```text
.NET / ASP.NET Core
        │
Microservices
        │
CQRS / Event Sourcing
        │
Azure Service Bus
        │
Service Fabric
        │
RavenDB
        │
Redis
        │
Angular
```

So rather than giving textbook answers, we should turn your **real production experiences** into interview stories.

For example:

> "We had a RavenDB query/index performance issue..."

> "We had an Azure Service Bus consumer throughput issue..."

> "We encountered Redis connection problems..."

> "We had an API performance issue caused by an inefficient query..."

Those are much stronger than hypothetical answers.

Your interview preparation handbook also explicitly identifies **SQL performance tuning/indexes**, **.NET performance optimization**, **caching**, and **Web API best practices** as preparation areas. Senior_Software_Engineer_Interview_Preparation_Handbook_Plan.md


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---
## 28. How I suggest we prepare this topic

Rather than simply memorizing 50 answers, I recommend we do this as an **Architect Performance Masterclass**:

### Part 1 — Performance fundamentals
- latency
- throughput
- concurrency
- scalability
- bottlenecks
- p95/p99
- Little's Law
- capacity planning

### Part 2 — .NET performance
- CLR
- GC
- allocations
- CPU
- thread pool
- async/await
- synchronization
- LINQ
- serialization
- HTTP

### Part 3 — ASP.NET Core
- request pipeline
- middleware
- Web API
- EF Core
- caching
- connection pooling
- API design

### Part 4 — SQL performance
- execution plans
- indexes
- statistics
- joins
- locking
- blocking
- deadlocks
- waits
- parameter sniffing

### Part 5 — Microservices
- distributed tracing
- network latency
- service-to-service calls
- retries
- circuit breakers
- messaging
- consumer scaling
- cache
- resilience

### Part 6 — Production incident simulations

I'll give you scenarios such as:

> **"Production API latency increased from 500 ms to 8 seconds immediately after a deployment. CPU is only 25%. What do you do?"**

You answer as if you're in the interview.

I'll then evaluate your response on:

```text
Technical depth       /10
Diagnostic approach   /10
.NET knowledge        /10
SQL knowledge         /10
Architecture          /10
Communication         /10
Senior/Architect      /10
```

And I'll progressively push you with follow-up questions.

**That last part is particularly valuable for this Taazaa role**, because the JD emphasizes architecture design, scalability, high performance, databases/caching/deployment, architectural standards, technical discussions, and leadership/mentoring—not merely implementation.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>
