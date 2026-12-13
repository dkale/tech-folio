# Interview Preparation: Handling Production Issues and Troubleshooting Microservices

This interview guide explains how to answer questions about handling production issues, troubleshooting failing microservices, and diagnosing performance bottlenecks from an architecture perspective.

## Table of Contents

- [Problem Statement](#problem-statement)
- [Answer Framework](#answer-framework)
- [How to Handle Production Issues](#how-to-handle-production-issues)
  - [What Makes This an Architect-Level Answer](#what-makes-this-an-architect-level-answer)
- [How to Troubleshoot a Failing Microservice](#how-to-troubleshoot-a-failing-microservice)
  - [Step 1: Establish the Failure Pattern](#step-1-establish-the-failure-pattern)
  - [Step 2: Trace the Request Across Services](#step-2-trace-the-request-across-services)
  - [Step 3: Investigate the Relevant Failure Domain](#step-3-investigate-the-relevant-failure-domain)
  - [Step 4: Contain the Failure](#step-4-contain-the-failure)
  - [Step 5: Verify Recovery and Close the Loop](#step-5-verify-recovery-and-close-the-loop)
- [How to Identify and Resolve Performance Bottlenecks](#how-to-identify-and-resolve-performance-bottlenecks)
  - [Layer 1: Establish the Performance Objective](#layer-1-establish-the-performance-objective)
  - [Layer 2: Locate the Bottleneck](#layer-2-locate-the-bottleneck)
  - [Layer 3: Evaluate Architectural Bottlenecks](#layer-3-evaluate-architectural-bottlenecks)
  - [Layer 4: Choose the Right Optimization](#layer-4-choose-the-right-optimization)
  - [Layer 5: Validate the Improvement](#layer-5-validate-the-improvement)
- [How to Answer Questions About Event-Driven Microservices](#how-to-answer-questions-about-event-driven-microservices)
- [How to Connect These Answers to Your Experience](#how-to-connect-these-answers-to-your-experience)
- [Five Follow-Up Questions to Prepare For](#five-follow-up-questions-to-prepare-for)
  - [Why Not Retry Every Failed Request](#1-why-not-retry-every-failed-request)
  - [How Do You Distinguish a Memory Leak from High Memory Usage](#2-how-do-you-distinguish-a-memory-leak-from-high-memory-usage)
  - [When Would You Use Caching Instead of Database Optimization](#3-when-would-you-use-caching-instead-of-database-optimization)
  - [How Do You Prevent Cascading Failures](#4-how-do-you-prevent-cascading-failures)
  - [What Do You Do If the Root Cause Is Unknown During an Outage](#5-what-do-you-do-if-the-root-cause-is-unknown-during-an-outage)
- [Final Interview Strategy](#final-interview-strategy)

## Problem Statement

Explain how you would respond to questions about handling production issues, troubleshooting failing microservices, or diagnosing performance bottlenecks in microservices from an architecture point of view.

For your Taazaa **Technical Architect - .NET Core** interview, answer these questions from the perspective of someone who is responsible not only for fixing a defect, but also for ensuring that the entire system is reliable, observable, scalable, and resilient.

The job description explicitly emphasizes scalable and resilient architecture, high-performance web applications, infrastructure and database design, caching, deployment, enterprise patterns, and technical leadership.

Given your experience with .NET microservices, event sourcing, CQRS, Azure Service Bus, Service Fabric, RavenDB, Redis, and FusionCache, you have a useful architectural foundation to draw from.

<div align="right">[↑ Back to Top](#table-of-contents)</div>

## Answer Framework

When an interviewer asks, "How do you handle production issues?" or "How would you troubleshoot a failing microservice?", structure your answer around these six stages.

1. **Detect and assess**

   Establish what is failing, its severity, the number of affected users, and whether the issue is ongoing.

2. **Trace dependencies**

   Identify the failing service, upstream callers, downstream dependencies, and the end-to-end request or event flow.

3. **Form and test hypotheses**

   Correlate metrics, distributed traces, structured logs, deployment history, database behavior, and messaging health.

4. **Mitigate the incident**

   Restore service safely using rollback, traffic reduction, scaling, feature flags, or dependency isolation as appropriate.

5. **Fix the root cause**

   Correct the underlying defect or architectural weakness and verify that the solution works under realistic load.

6. **Prevent recurrence**

   Conduct a blameless post-incident review, add automated tests, improve observability, and update architecture or operational safeguards.

The important distinction is that **mitigation and root-cause correction are separate activities**. During a production outage, restoring service safely comes first. A permanent fix follows once you have enough evidence to implement it confidently.

<div align="right">[↑ Back to Top](#table-of-contents)</div>

## How to Handle Production Issues

Here is a polished answer you can practise and adapt to your actual experience.

> My approach to production issues is systematic and evidence-driven. As an architect, I look beyond the immediate exception to understand the impact on the overall system, identify the root cause, and determine whether there is an underlying architectural weakness.
>
> First, I assess the severity and business impact. I determine whether the issue affects a single endpoint, an entire microservice, a critical business workflow, or multiple dependent services. I also check whether the problem is intermittent or persistent and whether it started after a recent deployment or configuration change.
>
> Second, I use observability data to narrow down the problem. I correlate application logs, metrics, distributed traces, infrastructure health, and dependency behavior. In a microservices architecture, correlation IDs and trace IDs are particularly useful for following a request across service boundaries.
>
> Third, I investigate the relevant architectural layers: API and application logic, database queries and indexes, cache behavior, messaging infrastructure, network connectivity, and resource utilization. I avoid assuming that the service reporting an error is necessarily the source of the problem; it could be failing because a downstream dependency is slow or unavailable.
>
> Once I have identified a likely cause, I prioritize mitigation. Depending on the incident, this could involve rolling back a deployment, scaling a constrained service, reducing load, disabling a problematic feature, or isolating a failing dependency. I take care to preserve data consistency and avoid creating duplicate transactions or message processing.
>
> After service is restored, I address the root cause, validate the fix, and review what would prevent recurrence. That might involve improving timeouts, retries, circuit breakers, database indexing, resource limits, health checks, or automated tests.
>
> Finally, I document the incident, communicate the impact and recovery status to stakeholders, and use a blameless post-incident review to improve the system rather than simply treating the immediate symptom.

### What Makes This an Architect-Level Answer

A developer might say, "I check the logs and debug the exception."

An architect should demonstrate that they also consider:

- **Blast radius:** How many services, workflows, tenants, and users are affected?
- **Dependency behavior:** Is the failure local, or is it propagating from another service?
- **Data integrity:** Could retries, timeouts, or partial failures create inconsistent state?
- **Recovery strategy:** What is the safest way to restore service?
- **Systemic prevention:** What architectural change would reduce the probability or impact of another incident?

These considerations demonstrate ownership of the complete system rather than only the code within one service.

<div align="right">[↑ Back to Top](#table-of-contents)</div>

## How to Troubleshoot a Failing Microservice

Imagine an interviewer gives you this scenario:

> Our order-processing API has suddenly started returning HTTP 500 errors. Some requests time out, and other microservices are also showing elevated latency. How would you investigate?

Do not immediately jump to a particular technology or solution. Walk the interviewer through your diagnostic process.

### Step 1: Establish the Failure Pattern

I would start by determining:

- Is the service completely unavailable or only partially failing?
- Are all endpoints affected, or only specific operations?
- Did the failure start after a deployment, configuration change, traffic increase, or infrastructure event?
- Are the failures limited to one instance, one node, or all instances?
- Are dependent services experiencing the same symptoms?

I would examine the error rate, request rate, latency percentiles, especially p95 and p99, CPU, memory, thread-pool behavior, connection pools, and restarts.

For example, if the API is failing only on one instance, I would investigate instance-specific resource exhaustion, configuration drift, or an unhealthy node before assuming a system-wide defect.

### Step 2: Trace the Request Across Services

Consider this simplified architecture:

```text
             Client / API Gateway
          (Request entry, authentication,
              rate limiting)
                     |
                     v
                Order Service
          (Validation, business logic,
                 orchestration)
                 /       \
                v         v
           Database   Payment Service
          (Queries,    (Downstream API,
           indexes,      latency,
          connection    failures)
             pool)
```

Trace the same request across these boundaries using a trace ID, then identify where latency or errors first appear.

I would inspect distributed traces to determine whether the delay originates in the Order Service itself or in a downstream dependency.

For instance, the Order Service may be healthy in isolation but blocked while waiting for the Payment Service. The Order Service could then exhaust its available request-handling capacity, causing its own requests to time out and potentially affecting other callers.

That is a classic example of **failure propagation in a distributed system**.

### Step 3: Investigate the Relevant Failure Domain

| Evidence | Potential causes to investigate |
| --- | --- |
| High CPU | Expensive computation, serialization, inefficient loops, excessive concurrency |
| High memory or frequent restarts | Memory leaks, large allocations, unbounded buffering, GC pressure |
| Rising request latency | Slow dependencies, contention, lock waits, synchronous blocking |
| Database latency | Missing indexes, inefficient queries, locks, connection-pool exhaustion |
| Increased HTTP 5xx errors | Unhandled exceptions, dependency failures, bad deployments, invalid configuration |
| Timeouts across multiple services | Slow shared dependency, network problems, cascading failures |
| Growing message backlog | Slow consumers, processing failures, insufficient consumer capacity |
| One unhealthy instance | Instance-specific resource pressure, bad configuration, node or network problems |

These are hypotheses, not conclusions. I would validate each using traces, metrics, logs, and targeted tests rather than changing several things at once.

### Step 4: Contain the Failure

If the Payment Service is slow, I would assess whether the Order Service has bounded timeouts, whether concurrency is controlled, and whether a circuit breaker or bulkhead is appropriate.

Depending on the business operation, I might:

- Return a controlled failure instead of allowing requests to hang indefinitely.
- Reject or defer excess load using admission control or rate limiting.
- Temporarily disable a noncritical feature.
- Roll back a recent deployment if evidence points to a regression.
- Scale service instances if the service is genuinely resource-constrained and scaling will help.

I would not blindly increase timeouts or retries. Longer timeouts can keep requests consuming resources, and aggressive retries can amplify an existing overload.

### Step 5: Verify Recovery and Close the Loop

I would confirm that error rates and latency have returned to acceptable levels, check for lingering queue backlogs or failed transactions, and validate the relevant business workflow end to end.

I would then capture the root cause, corrective action, preventive work, and any required updates to monitoring, testing, or architectural standards.

<div align="right">[↑ Back to Top](#table-of-contents)</div>

## How to Identify and Resolve Performance Bottlenecks

This is especially important for a Technical Architect role. The key is to show that you understand performance as an end-to-end system property, not simply a matter of optimizing C# code.

I would break performance investigation into five layers.

### Layer 1: Establish the Performance Objective

Before optimizing anything, I would establish the expected service-level objectives (SLOs).

For example:

- p95 response time below 300 ms for a particular read API.
- Error rate below an agreed threshold.
- Throughput sufficient for expected peak traffic.
- Acceptable resource utilization and recovery behavior.

These are illustrative targets, not universal standards. The actual values depend on business requirements.

I would then compare normal and peak traffic, baseline latency against current latency, and the latency of individual operations against the end-to-end request duration.

### Layer 2: Locate the Bottleneck

Suppose a request takes 1.8 seconds to complete. Distributed tracing shows the following timings.

#### Illustrative Latency Breakdown

| Component | Duration |
| --- | ---: |
| Order Service processing | 100 ms |
| Customer Service call | 150 ms |
| Database query | 1,250 ms |
| Serialization and other work | 300 ms |
| **Total request duration** | **1,800 ms** |

Here, the database query consumes the largest portion of the request duration. Optimizing serialization or shaving a few milliseconds off the Order Service code would have limited impact until the database bottleneck is addressed.

I would examine query plans, index usage, query frequency, result-set sizes, lock contention, database CPU, and connection-pool saturation. I would also investigate whether repeated database calls could be consolidated or whether a read-optimized data model would be more appropriate.

The general principle is: **measure first, identify the dominant cost, and optimize the highest-impact bottleneck.**

### Layer 3: Evaluate Architectural Bottlenecks

#### A. Database and Data Access

Look for N+1 queries, inefficient joins or document queries, missing indexes, large payloads, lock contention, and connection-pool exhaustion.

**Possible remedies:** Better indexing, query optimization, pagination, projection of only required fields, batching, and read-model optimization.

#### B. Synchronous Service-to-Service Calls

A request that waits for five downstream services can accumulate their latency and become sensitive to the slowest dependency.

**Possible remedies:** Remove unnecessary dependencies, reduce sequential calls, execute independent work concurrently where safe, cache suitable data, and use asynchronous workflows when the business process permits.

#### C. Application and Runtime

Investigate CPU-heavy logic, excessive allocations, garbage collection, thread-pool starvation, synchronous blocking, contention, serialization, and inefficient algorithms.

**Possible remedies:** Profiling, asynchronous I/O, reduced allocations, more efficient algorithms, bounded concurrency, and optimized serialization.

#### D. Messaging and Background Processing

In event-driven systems, API latency may be healthy while processing falls behind because of slow consumers, poison messages, excessive retries, or insufficient consumer capacity.

**Possible remedies:** Measure queue age and backlog, inspect processing duration, tune consumer concurrency, isolate poison messages, and make handlers idempotent.

#### E. Infrastructure and Scaling

Check CPU and memory limits, replica counts, network latency, load balancing, autoscaling signals, and resource contention.

**Possible remedies:** Right-size resources, scale horizontally where effective, improve autoscaling, and eliminate shared resource bottlenecks.

### Layer 4: Choose the Right Optimization

An architect should explain the trade-offs, not merely name patterns.

| Technique | Best suited for | Main consideration |
| --- | --- | --- |
| Caching | Repeated reads of relatively stable data | Staleness and invalidation |
| Database/index optimization | Expensive queries or data access | Write cost and index maintenance |
| Async messaging | Work that need not finish within the initiating request | Eventual consistency and operational complexity |
| Horizontal scaling | Independently scalable, stateless workloads | Database and other shared bottlenecks may remain |
| Circuit breaker | Repeated failures in a remote dependency | Fallback behavior and recovery |
| Bulkhead and concurrency limits | Preventing one workload from exhausting all resources | Capacity allocation and queueing |
| Batching | Excessive round trips or per-item overhead | Batch size, latency, and partial failures |
| Read-model optimization | Read-heavy CQRS workloads | Projection lag and consistency requirements |

### Layer 5: Validate the Improvement

I would run representative load tests and compare before-and-after measurements for throughput, p50/p95/p99 latency, error rates, resource utilization, and database or messaging pressure.

I would also test behavior under dependency degradation and peak load. An optimization is not successful merely because it makes a benchmark faster; it must preserve correctness and remain reliable under realistic conditions.

<div align="right">[↑ Back to Top](#table-of-contents)</div>

## How to Answer Questions About Event-Driven Microservices

This is an area where you can distinguish yourself because your background includes event sourcing, CQRS, and Azure Service Bus.

Suppose the interviewer asks:

> Our API is responding normally, but business data is taking several minutes to appear in the read model. What would you do?

I would explain that I would investigate the asynchronous processing pipeline rather than focus exclusively on API response time.

```text
          Command / Write Service
       (Validates and persists change)
                    |
                    v
        Event publication / Service Bus
       (Backlog, oldest message age,
        retries and dead-letter messages)
                    |
                    v
       Consumer / Projection Handler
       (Throughput, processing duration,
          failures and concurrency)
                    |
                    v
             CQRS Read Model
       (Projection lag, indexing and
              query performance)
```

My investigation would cover:

1. **Message publication:** Are events being persisted and published reliably? If database updates and message publication must be atomic, is an outbox or equivalent reliable publication mechanism needed?
2. **Broker health:** Is the backlog increasing? Are messages repeatedly failing, being retried, or ending up in a dead-letter queue?
3. **Consumer throughput:** Is the consumer processing slowly, blocked on database calls, or limited by concurrency?
4. **Delivery semantics:** Are duplicate deliveries handled safely? Is processing idempotent?
5. **Read-model performance:** Is projection processing complete but index updates or queries slow?
6. **Consistency expectations:** Is the observed delay an expected eventual-consistency window or an actual violation of the business SLA?

For recovery, I would consider correcting the consumer defect, replaying eligible failed messages, scaling consumers when safe, or rebuilding a projection if necessary. I would preserve ordering and idempotency guarantees and avoid indiscriminately replaying all events.

This answer demonstrates that you understand the difference between an API outage and a delayed business workflow.

<div align="right">[↑ Back to Top](#table-of-contents)</div>

## How to Connect These Answers to Your Experience

For your interview, make the answers concrete by connecting them to the technologies you have worked with.

| Your experience | How to use it in an interview |
| --- | --- |
| .NET Core microservices | Explain dependency failures, request pipelines, asynchronous I/O, exception handling, and resource management. |
| Azure Service Bus | Discuss message backlog, retries, dead-letter queues, idempotency, and consumer throughput. |
| Service Fabric | Discuss service-instance health, placement, resource utilization, restarts, and deployment-related failures. |
| RavenDB and indexes | Discuss slow queries, index design, indexing lag, query plans, and read-model performance. |
| Redis and FusionCache | Discuss cache hit ratios, expiration, invalidation, cache stampedes, and degraded behavior when the cache is unavailable. |
| Event sourcing and CQRS | Discuss eventual consistency, event replay, projection lag, and reliable event processing. |

The key is to use examples you can genuinely explain in depth. If asked about an incident you personally handled, describe the actual symptoms, investigation, evidence, corrective action, and result. Do not claim a particular production incident or improvement unless it happened.

<div align="right">[↑ Back to Top](#table-of-contents)</div>

## Five Follow-Up Questions to Prepare For

Interviewers often use the initial answer to probe architectural depth.

### 1. Why Not Retry Every Failed Request

Retries can amplify overload, increase latency, and duplicate side effects. I use bounded retries with backoff and jitter for transient failures, respect idempotency, and apply an overall deadline.

### 2. How Do You Distinguish a Memory Leak from High Memory Usage

I correlate memory trends with traffic and garbage collection, inspect heap dumps and allocation profiles, and look for objects retained over time. High memory usage alone does not prove a leak.

### 3. When Would You Use Caching Instead of Database Optimization

I first understand the query cost, access pattern, freshness requirements, and source of contention. Caching helps repeated reads, but it does not fix an inefficient query or an overloaded database by itself.

### 4. How Do You Prevent Cascading Failures

Use bounded timeouts, carefully scoped retries, circuit breakers where appropriate, bulkheads, concurrency limits, load shedding, and meaningful fallback behavior. Monitor dependencies and avoid unbounded queues.

### 5. What Do You Do If the Root Cause Is Unknown During an Outage

I prioritize mitigation based on observed evidence and risk, assign focused investigations, preserve diagnostic data, and communicate status. I avoid speculative production changes and continue root-cause analysis after stabilization.

<div align="right">[↑ Back to Top](#table-of-contents)</div>

## Final Interview Strategy

Remember these three principles:

1. **Diagnose systematically, not by guesswork.** Start with impact and evidence, then narrow down the failure domain.
2. **Restore service before pursuing perfection.** Mitigate safely, then correct the underlying defect and prevent recurrence.
3. **Think in systems, not individual services.** Consider dependencies, shared resources, consistency, capacity, resilience, and operational ownership.

For a Technical Architect interview, the strongest response is not the one that lists the most patterns. It is the one that explains **why you would investigate a particular layer, what evidence you would expect to find, which trade-offs you would consider, and how you would prove the system has recovered.**

**Suggested practice:** Rehearse the production-incident answer in two minutes, then practise the failing-service and performance-bottleneck scenarios in five minutes each. Be ready for the interviewer to challenge every assumption you make.

<div align="right">[↑ Back to Top](#table-of-contents)</div>
