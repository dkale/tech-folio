# Senior .NET Architect Interview Questions and Model Answers

**Target profile:** 15+ years of full-stack engineering experience across Angular, .NET, SQL, NoSQL, Azure, microservices, Azure Service Bus, and event-driven architecture.

**How to use this guide:** The sample answers are intentionally specific enough to demonstrate senior-level judgment, but they should be adapted to the candidate's real projects, constraints, and measurable outcomes. Avoid presenting invented metrics or technologies as personal experience.

## Table of Contents

- [What Interviewers Are Assessing](#what-interviewers-are-assessing)
- [1. When Microservices Were the Wrong Choice](#1-when-microservices-were-the-wrong-choice)
  - [Model Answer](#model-answer)
  - [What This Demonstrates](#what-this-demonstrates)
  - [Useful Follow-Ups](#useful-follow-ups)
- [2. A Production Issue Personally Solved](#2-a-production-issue-personally-solved)
  - [Model Answer](#model-answer-1)
  - [What This Demonstrates](#what-this-demonstrates-1)
  - [Useful Follow-Ups](#useful-follow-ups-1)
- [3. Communication When a Microservice Is Unavailable](#3-communication-when-a-microservice-is-unavailable)
  - [Recommended Design](#recommended-design)
  - [Model Answer](#model-answer-2)
  - [Failure and Recovery Considerations](#failure-and-recovery-considerations)
- [4. CQRS and Event Sourcing in a Real Project](#4-cqrs-and-event-sourcing-in-a-real-project)
  - [Model Answer](#model-answer-3)
  - [Managing Eventual Consistency and Read-Model Recovery](#managing-eventual-consistency-and-read-model-recovery)
  - [Disadvantages and Boundaries](#disadvantages-and-boundaries)
  - [Useful Follow-Ups](#useful-follow-ups-2)
- [5. Reviewing Architecture Proposed by Another Senior Developer](#5-reviewing-architecture-proposed-by-another-senior-developer)
  - [Model Answer](#model-answer-4)
  - [Architecture Review Checklist](#architecture-review-checklist)
  - [Useful Follow-Ups](#useful-follow-ups-3)
- [Top 10 Taazaa Interview Questions for Dayanand](#top-10-taazaa-interview-questions-for-dayanand)
  - [1. Architecture of a Complex .NET Application](#1-architecture-of-a-complex-net-application)
  - [2. Dependency Injection in ASP.NET Core](#2-dependency-injection-in-aspnet-core)
  - [3. Designing a Scalable REST API](#3-designing-a-scalable-rest-api)
  - [4. When to Use CQRS](#4-when-to-use-cqrs)
  - [5. Clean Architecture and SOLID](#5-clean-architecture-and-solid)
  - [6. Troubleshooting a Slow .NET Application](#6-troubleshooting-a-slow-net-application)
  - [7. Redis Experience and Use Cases](#7-redis-experience-and-use-cases)
  - [8. Choosing Angular or React](#8-choosing-angular-or-react)
  - [9. Coding and Data-Structure Problem](#9-coding-and-data-structure-problem)
  - [10. Designing a Scalable Notification System](#10-designing-a-scalable-notification-system)
- [Cross-Question Signals of Architect-Level Maturity](#cross-question-signals-of-architect-level-maturity)

## What Interviewers Are Assessing

These questions are less about naming patterns and more about whether the candidate can:

- Choose the simplest architecture that satisfies current and foreseeable business needs.
- Explain tradeoffs in terms of business impact, operational cost, team topology, and failure modes.
- Distinguish personal ownership from team activity.
- Design for observability, retries, idempotency, security, and operability from the beginning.
- Learn from production incidents without blaming individuals.
- Influence experienced engineers through evidence and clear decision records.

### Technology Lens

The answers should connect architecture decisions to the actual platform rather than treating technology names as interchangeable:

| Technology | Senior-level discussion points |
|---|---|
| Angular | Route and component boundaries, resilient handling of loading and eventual-consistency states, API contracts, accessibility, and performance for data-heavy views. |
| .NET | Dependency boundaries, async cancellation, background workers, middleware, resilience policies, versioned APIs, and testable application services. |
| SQL | Transactions, constraints, indexes, isolation levels, migrations, query plans, and when relational consistency is essential. |
| NoSQL | Access-pattern-driven modeling, partition keys, consistency choices, denormalization, TTL, and the operational cost of handling relationships in application code. |
| Azure | Managed identity, Key Vault, App Service or containers, Application Insights, networking, deployment strategy, scaling, disaster recovery, and cost controls. |
| Azure Service Bus | Topics versus queues, sessions, duplicate detection, delivery count, dead-lettering, scheduled delivery, and message tracing. |
| Event-driven architecture | Event contracts, ownership, outbox/inbox processing, idempotency, ordering, replay, back pressure, and eventual consistency. |

## 1. When Microservices Were the Wrong Choice

**Question:** "You have worked with both Monolith and Microservices. Tell me a situation where Microservices was the wrong choice."

### Simple Explanation

Microservices are not always the best solution.

Imagine a small order system with these activities:

1. Validate the customer.
2. Calculate the price.
3. Create the order.
4. Send a notification.

We could create four separate microservices. However, the order still has to call all four services one after another. This creates extra problems:

- More network calls and possible timeouts.
- More deployments and infrastructure to manage.
- Difficult troubleshooting across multiple services.
- Data consistency problems if one service succeeds and another fails.
- No real benefit if all services are changed and deployed together.
- More operational work without independent scaling or ownership.

In this situation, a **modular monolith** may be better. The code can still be separated into clear modules, but everything runs as one application and can use a simpler transaction.

Later, if pricing needs to scale independently, has a separate team, or changes at a different release schedule, it can be extracted into its own microservice.

### Interview Takeaway

A strong answer is:

> "I would not choose microservices just because the system is large or microservices are popular. I would use them when there is a clear business, team, scaling, security, or deployment reason. Otherwise, a well-structured modular monolith is simpler and often more reliable."

### Model Answer

"In one case, we considered splitting a relatively small business workflow into several microservices even though the domain boundaries were still changing. The proposed split created separate services for customer validation, pricing, order creation, and notification. On paper, each service looked cohesive, but the workflow still required a synchronous chain across all of them and shared most of the same transaction and release cadence.

The result would have been distributed transactions, more network failure modes, duplicated data, and a large operational burden without meaningful independent scaling or team ownership. A defect in one service could have caused a partial order, and diagnosing a request would have required tracing through several services for a workflow that was simple inside a modular monolith.

I recommended keeping the capability in a modular monolith with explicit domain modules and stable interfaces. We separated the modules in code, kept data ownership clear, and published integration events for genuinely asynchronous side effects such as notifications. We also documented extraction criteria: independent scaling, independent deployment, a stable bounded context, a separate ownership team, or a materially different availability or security requirement.

That decision reduced deployment and troubleshooting overhead while preserving a path to extract a service later. My general rule is that microservices are justified by an organizational or runtime boundary, not merely because the codebase is large or the architecture diagram looks more modern." 

### What This Demonstrates

- The candidate understands that service boundaries should follow stable bounded contexts and ownership boundaries.
- The candidate can identify distributed transaction and operational complexity before implementation.
- The candidate knows a modular monolith is a deliberate architecture, not a failure state.
- The candidate can preserve future options without prematurely paying the cost of distribution.

### Useful Follow-Ups

1. What evidence would convince you to extract one module later?
2. How would you prevent a modular monolith from becoming tightly coupled?
3. Which workloads or teams would make microservices the better choice?
4. How would you handle the database during an incremental extraction?

## 2. A Production Issue Personally Solved

**Question:** "Explain one production issue you personally solved. What was the root cause and how did you prevent recurrence?"

### Model Answer

"A production issue I personally led involved duplicate processing of payment-related messages. The symptom was that a small percentage of transactions were applied twice after a downstream timeout. The first attempt had completed at the provider, but the response was lost, so the consumer retried the message. Our handler treated the retry as a new command.

I first established the timeline using correlation IDs, message IDs, consumer logs, provider logs, and SQL database records. That showed the root cause was not Azure Service Bus delivering an invalid message; it was an at-least-once delivery model combined with a non-idempotent handler and an acknowledgement occurring after an external side effect.

We corrected the flow by introducing an idempotency record keyed by the business operation ID, with a unique SQL constraint. The handler recorded and checked the operation state transactionally with the local business update, and the external call used the provider's idempotency key where supported. Because the SQL transaction cannot atomically include the provider, we also added a reconciliation worker that compared pending local operations with provider status and safely completed or compensated them. We added bounded retries with exponential backoff, dead-letter handling, and alerts for repeated delivery and processing latency. We did not use an unlimited retry loop because that would have hidden poison messages and increased pressure on the dependency.

To prevent recurrence, I added a failure-injection test for a lost response, a dashboard in Azure Application Insights showing duplicate attempts, dependency failures, reconciliation age, and dead-letter counts, and a runbook for replaying messages safely. We reviewed other consumers against the same idempotency checklist. The important lesson was that retry behavior is part of the business design: whenever a side effect can be repeated, the operation must have a stable identity and a defined replay policy."

### What This Demonstrates

- Clear separation between symptom, investigation, root cause, fix, and prevention.
- Practical understanding of at-least-once delivery and Azure Service Bus behavior.
- Safe retry design rather than assuming retries make a system reliable.
- Ownership of observability, testing, runbooks, and cross-system learning.

### Useful Follow-Ups

1. What would you do if the idempotency table were temporarily unavailable?
2. How would you distinguish a duplicate from a legitimate second attempt?
3. When would you abandon a message to the dead-letter queue?
4. What metrics and alerts would you put on the consumer?

## 3. Communication When a Microservice Is Unavailable

**Question:** "How would you design communication between two microservices when one service is temporarily unavailable?"

### Recommended Design

Use communication based on the business interaction rather than applying one protocol everywhere:

| Interaction | Preferred approach | Reason |
|---|---|---|
| The caller needs an immediate decision | Synchronous HTTP or gRPC with a strict timeout | The dependency is part of the request's critical path. |
| The work can complete later | Asynchronous messaging through Azure Service Bus | The producer can remain available while the consumer recovers. |
| The event is a fact for multiple consumers | Integration event or topic | Consumers can evolve independently and subscribe selectively. |
| The dependency is unavailable | Retry, circuit breaker, fallback, or defer | The response must be explicit about whether work was completed, accepted, or unavailable. |

### Model Answer

"I would start by clarifying the business contract. If the caller needs an immediate authoritative answer, I would use a synchronous API with a short timeout, cancellation propagation, bounded retries only for transient failures, and a circuit breaker. The caller should return a meaningful response such as 'temporarily unavailable' rather than hold threads while the dependency is failing. A fallback is appropriate only when it is semantically safe, such as returning cached reference data; it is not appropriate for an authorization or payment decision unless the business explicitly allows that behavior.

If the operation does not require an immediate answer, I would use Azure Service Bus. The producer would publish a versioned command or event with a stable message ID and business correlation ID. The consumer would process it idempotently, complete the message only after durable processing, and use dead-lettering for poison messages or exhausted retries. I would configure a retry strategy with a bounded delivery count and backoff, and use a scheduled retry or a separate retry workflow when the dependency is expected to be unavailable for longer.

The API contract must distinguish 'completed', 'accepted for processing', and 'not accepted'. For an accepted asynchronous request, I would return a tracking ID and expose status through an API or notification. I would also make the system observable with distributed tracing, dependency health metrics, queue age, active message count, dead-letter count, and alerts on circuit state and processing latency.

Finally, I would avoid pretending that a distributed system has one atomic transaction. If the workflow spans services, I would model compensation or reconciliation explicitly and document which state is authoritative."

### Failure and Recovery Considerations

- **Timeouts:** Set them from the business latency budget; never allow an unbounded call.
- **Retries:** Retry only transient failures, with exponential backoff and jitter.
- **Circuit breaker:** Stop flooding a failing dependency and allow controlled recovery probes.
- **Idempotency:** Assume messages and requests can be delivered more than once.
- **Ordering:** Use sessions or partitioning only when ordering is a real business requirement.
- **Dead letters:** Include the failure reason, correlation ID, and enough metadata to replay safely.
- **Back pressure:** Limit consumer concurrency and protect databases and downstream APIs.
- **Reconciliation:** Provide a way to detect and repair incomplete workflows.

## 4. CQRS and Event Sourcing in a Real Project

**Question:** "How have you used CQRS/Event Sourcing in a real project? What were the disadvantages?"

### Model Answer

"I have used CQRS where the write model and read model had different needs, rather than applying it to every endpoint. The command side validated business rules and persisted changes for the aggregate. It then published domain or integration events through an outbox so that events were not lost between the database transaction and message publication. The query side consumed those events and built denormalized read models suited to the screens and reports, including a projection exposed through a versioned .NET API to an Angular application. The Angular experience represented loading, stale, and processing states explicitly rather than implying that a command had completed just because the HTTP request returned.

For a workflow with a genuine audit and replay requirement, we used an event-oriented history as the source for the business state. Commands produced immutable events such as submitted, approved, allocated, and cancelled. Projections could be rebuilt from the event stream, and we versioned event contracts so older events remained readable. For simpler entities, we retained a conventional current-state table and an audit history instead of forcing full event sourcing.

The main benefit was that the read model could be optimized independently and the business history was explicit. It also made asynchronous integration and audit questions easier to answer. However, it introduced eventual consistency, projection lag, replay complexity, event schema evolution, and more difficult debugging. A query immediately after a command could legitimately return the previous state. Operational teams needed tooling for projection health, rebuilds, poison events, and replay checkpoints.

It also increased storage and development cost. Events are facts, so correcting a mistake requires a compensating event rather than editing history. My conclusion is that CQRS can be valuable without event sourcing, and event sourcing should be reserved for domains where the history itself is a core business asset or where replay and temporal analysis justify the complexity."

### Managing Eventual Consistency and Read-Model Recovery

In CQRS and event-driven systems, the write model is the source of truth and the read model is an asynchronously updated projection. Some delay is expected, but the system must make the delay visible, bounded, and recoverable.

#### Handling Normal Replication Lag

##### 1. Optimistic UI Updates

For user interfaces such as Angular order or confirmation screens, the client can temporarily display the result of a successful command while the projection catches up. The UI should clearly represent that the operation is processing and then refresh or receive a WebSocket or SignalR notification when the read model is current. It should not silently present unconfirmed data as permanent fact.

##### 2. Read-Your-Own-Writes with Version Tokens

The write model can return a monotonically increasing aggregate version, sequence number, or transaction ID with the command response. The client then sends that value when querying the read model, for example:

```text
X-Expected-Version: 42
```

If the read model is still below version 42, the query service can:

- Wait briefly for the projection to reach that version.
- Poll or subscribe until the required version is available.
- Read the specific aggregate directly from the write model as a fallback.
- Return an explicit `processing` or `projection_pending` status.

This gives the user read-your-own-writes behavior without requiring every query to be strongly consistent.

##### 3. Hybrid Read Routing

Not every read needs the projection. Critical operations such as payment validation, account-balance checks before withdrawal, or authorization decisions should read from the authoritative write store. Search, dashboards, reports, and other high-volume views can use the eventually consistent read model.

#### Recovering an Out-of-Sync or Corrupted Read Model

##### 1. Rebuild or Re-project from the Source of Truth

If the system uses event sourcing, the immutable event stream can be replayed to rebuild the projection:

1. Stop or isolate reads from the corrupted projection.
2. Deploy the corrected projection handler.
3. Replay events from the beginning or from a verified snapshot/checkpoint.
4. Validate record counts, versions, totals, and key business invariants.
5. Make the rebuilt projection available only after it has caught up with live events.

For zero-downtime recovery, use a blue-green projection approach. Build `orders_read_v2` while `orders_read_v1` continues serving traffic, replay historical events into v2, process new events, validate v2, and then switch the query service to v2.

##### 2. Checkpointing and Idempotent Projection Workers

Projection workers should persist their checkpoint, such as an event ID or broker offset, together with the read-model update whenever possible. After a crash, the worker resumes from the last durable checkpoint.

Because delivery is normally at least once, projection updates must be idempotent. Prefer an upsert based on aggregate ID and event version instead of unsafe relative operations such as `balance = balance + 10`. The projector should ignore an event that has already been applied or reject an older version, preventing duplicate delivery from corrupting the projection.

##### 3. Anti-Entropy Reconciliation

A scheduled reconciliation job can compare the write model and read model for selected records or ranges. It can compare versions, timestamps, record counts, totals, or deterministic hashes. When it finds a missing or inconsistent record, it should generate a targeted rebuild/reconciliation event or safely refresh that record from the source of truth.

Reconciliation is especially valuable when a projection bug affected only a subset of records and a complete replay would be unnecessarily expensive.

##### 4. Dead-Letter Queues for Poison Events

If a malformed or incompatible event repeatedly causes the projector to fail, bounded retries should move it to an Azure Service Bus dead-letter queue after the configured delivery limit. The system should alert the owning team and retain the event, exception, correlation ID, and delivery metadata.

After the defect is fixed, the event can be corrected or re-driven from the dead-letter queue. The projection pipeline should continue processing independent events rather than allowing one poison message to block the entire stream.

#### Summary Matrix

| Problem | Primary mitigation | Operational complexity |
|---|---|---|
| User sees stale data immediately after a write | Version token, short wait, optimistic UI, or direct write-model fallback | Low to medium |
| Read-model schema or projection logic must change | Blue-green projection and event replay | Medium |
| Projection worker crashes during processing | Durable checkpointing and idempotent upserts | Low to medium |
| Individual records are missing or corrupted | Anti-entropy reconciliation job | Medium |
| Malformed event repeatedly crashes the projector | Bounded retries, dead-letter queue, alerting, and safe re-drive | Low to medium |

### Disadvantages and Boundaries

| Concern | Practical impact | Mitigation |
|---|---|---|
| Eventual consistency | Users may not see a command's result immediately in a read model. | Return command status, expose processing state, and define freshness expectations. |
| Event versioning | Old events must remain interpretable after the domain evolves. | Version contracts, upcast old events, and test replay from historical data. |
| Projection failure | A consumer outage can make a read model stale. | Track lag, checkpoint progress, quarantine poison events, and support rebuilds. |
| Debugging | A current value may require tracing commands, events, and projections. | Correlation IDs, event inspection tools, and clear ownership of projections. |
| Data correction | Historical events should not be edited to hide mistakes. | Use compensating events and documented correction workflows. |
| Cost and complexity | More infrastructure, storage, code paths, and operational skills are needed. | Apply CQRS selectively and keep conventional CRUD for simple capabilities. |

### Useful Follow-Ups

1. How would you guarantee that a database update and event publication are not split?
2. How do you rebuild a projection without disrupting production traffic?
3. When is CQRS useful without event sourcing?
4. How would you expose eventual consistency to an Angular user experience?

## 5. Reviewing Architecture Proposed by Another Senior Developer

**Question:** "As a 15+ year engineer, how do you review architecture proposed by another senior developer?"

### Model Answer

"I review the proposal against the problem and its constraints, not against my preferred technology. I start by asking the author to make the decision explicit: what problem are we solving, what are the quality attributes, what assumptions are we making, and what is out of scope? I look for measurable targets such as throughput, latency, availability, recovery point and recovery time objectives, data retention, security classification, and expected team ownership.

I then trace the important scenarios end to end, including the happy path, dependency failure, duplicate delivery, partial completion, deployment rollback, data migration, and regional or service recovery. For each boundary I ask who owns the data, how consistency works, how the system is observed, and how an operator will diagnose and repair it at 2 a.m. I check whether the design fits the team's operational maturity and Azure platform standards, not just whether the components are technically available.

I record feedback as specific risks or questions. For example, instead of saying 'microservices are too complex,' I would say, 'This workflow requires four synchronous calls and no team owns the second service's on-call path; what failure behavior and ownership model make that acceptable?' I separate blocking risks from preferences and suggest alternatives when I can explain the tradeoff.

I prefer a lightweight architecture decision record and, for high-risk decisions, a spike or proof of concept that tests the uncertain assumption. I invite the author to challenge my feedback, because the goal is to improve the decision rather than win an argument. Once a decision is made, I support it consistently, document the remaining risks, and define review triggers such as traffic growth, a new regulatory requirement, or repeated operational incidents."

### Architecture Review Checklist

| Area | Review questions |
|---|---|
| Business fit | Does the design solve the actual business problem and support the required user journeys? |
| Boundaries | Are service, module, data, and team ownership boundaries explicit and stable? |
| Quality attributes | Are availability, latency, throughput, scalability, security, and recoverability measurable? |
| Data | Who owns each datum? What consistency model, retention policy, migration path, and backup strategy apply? |
| Communication | Are sync versus async choices intentional? Are timeout, retry, idempotency, ordering, and compensation defined? |
| Operations | Can the team deploy, observe, alert on, troubleshoot, replay, roll back, and recover the system? |
| Security | Are identity, authorization, secrets, network boundaries, audit, and data protection addressed? |
| Delivery | Can the design be introduced incrementally with feature flags, compatibility, and rollback? |
| Cost | Are Azure, licensing, storage, traffic, and support costs proportionate to the value? |
| Evolution | Which assumptions are most likely to change, and what signals should trigger a review? |

### Useful Follow-Ups

1. What makes you reject an architecture proposal immediately?
2. How do you resolve disagreement between two experienced architects?
3. How do you prevent architecture review from becoming a bottleneck?
4. How do you distinguish a genuine risk from a personal preference?

## Top 10 Taazaa Interview Questions for Dayanand

**Preparation note:** These are model answers for interview practice. Dayanand should replace generic examples with genuine project names, decisions, constraints, and measurable outcomes. The strongest answers explain not only what was built, but why the design was chosen, what failed, and what was learned.

### 1. Architecture of a Complex .NET Application

**Question:** "Explain the architecture of your most complex .NET application."

#### Model Answer

"The most complex application I worked on was a distributed business platform with an Angular front end, .NET APIs, multiple domain services, SQL for transactional data, NoSQL for high-volume or access-pattern-specific data, and Azure messaging for asynchronous workflows.

I separated the system into business capabilities rather than technical layers alone. Each capability had clear ownership of its data and exposed APIs or events through explicit contracts. The .NET services followed Clean Architecture principles: the domain contained business rules, the application layer coordinated use cases, and infrastructure implemented persistence, messaging, and external integrations. We used synchronous APIs where the caller needed an immediate decision and Azure Service Bus events or commands where work could be completed asynchronously.

CQRS was applied selectively. Transactional commands used the write model and business rules, while read-heavy screens used projections optimized for their query patterns. We used an outbox pattern to avoid losing events between a database transaction and message publication, and consumers were idempotent because delivery was at least once.

The most important design concerns were failure isolation, observability, security, and operability. We used correlation IDs and distributed tracing, bounded retries and circuit breakers for transient dependencies, dead-letter handling for poison messages, managed identity and Key Vault for secrets, and dashboards for API latency, dependency failures, queue age, and projection lag. We scaled stateless API instances horizontally and moved long-running work to background consumers. I would explain the exact service boundaries and technologies from my real project rather than presenting this as a generic microservices diagram."

#### Likely Follow-Ups

- **Why Microservices instead of a monolith?** Choose microservices only where independent deployment, scaling, team ownership, availability, or security boundaries justified the operational cost. Use a modular monolith when those drivers are absent.
- **How did services communicate?** Use synchronous HTTP or gRPC for immediate decisions and Azure Service Bus queues or topics for asynchronous commands and integration events. Define timeouts, retries, idempotency, ordering, and versioned contracts.
- **Where did you use CQRS?** Use it where write-side business rules and read-side query or scaling needs were materially different, not for simple CRUD.
- **How did you handle failure between services?** Use bounded retries, circuit breakers, timeouts, dead letters, idempotency, compensation or reconciliation, and explicit `completed`, `accepted`, and `failed` states.
- **How did you scale the system?** Scale stateless APIs horizontally, partition or index data according to access patterns, cache safe reference data, and scale consumers independently using queue depth and processing latency.

### 2. Dependency Injection in ASP.NET Core

**Question:** "What is Dependency Injection in ASP.NET Core? Explain Singleton, Scoped, and Transient."

#### Model Answer

"Dependency Injection means a class receives the services it depends on from outside instead of constructing them directly. In ASP.NET Core, the built-in container registers services and creates the object graph. This reduces coupling, makes implementations replaceable, and makes unit testing easier.

- **Transient:** A new instance is created each time the service is requested. Use it for lightweight, stateless services.
- **Scoped:** One instance is created per request scope. In a typical web API, that means one instance per HTTP request. Entity Framework `DbContext` is commonly scoped.
- **Singleton:** One instance is created for the application lifetime. It must be thread-safe and must not hold request-specific or user-specific state.

The lifetime should match the state and dependencies of the service. A singleton should not directly depend on a scoped service because the scoped object would be captured outside its request scope. This can cause a runtime resolution error, stale request data, incorrect data sharing between users, disposed-object exceptions, or a memory leak. If a singleton background service needs scoped work, it should inject `IServiceScopeFactory`, create a scope for each unit of work, resolve the scoped dependency inside that scope, and dispose the scope correctly."

#### Likely Follow-Ups

- Do not register every service as a singleton to reduce allocations; correctness and thread safety matter more than avoiding object creation.
- Avoid injecting `IHttpContextAccessor` or request-specific state into long-lived objects unless the access pattern is deliberately designed and safe.
- Validate service registrations at startup where appropriate so lifetime and missing-registration errors are found before production traffic.

### 3. Designing a Scalable REST API

**Question:** "If you had to design an Order Management API handling millions of requests, how would you design it?"

#### Model Answer

"I would begin with business use cases, traffic patterns, latency targets, consistency requirements, security classification, and availability objectives. I would expose resource-oriented endpoints with correct HTTP semantics: `POST` to create an order, `GET` to retrieve it, `PUT` or `PATCH` for supported updates, and `DELETE` only where deletion is meaningful. Responses would use appropriate status codes such as `201 Created`, `202 Accepted` for asynchronous processing, `400` for validation errors, `401` or `403` for authentication and authorization failures, `404` for missing resources, `409` for a business conflict, `429` for throttling, and `5xx` for server or dependency failures.

The API would use OAuth 2.0/OIDC with Azure AD or Microsoft Entra ID, policy-based authorization, input validation, consistent problem-details responses, and centralized exception handling. I would version breaking contracts, paginate collection endpoints, support filtering and sorting through bounded parameters, and use optimistic concurrency with ETags or version fields where simultaneous updates are possible.

For scale, I would keep API instances stateless, optimize SQL queries and indexes, cache safe read-heavy data, use asynchronous processing for long-running operations, and protect dependencies with rate limits, timeouts, circuit breakers, and back pressure. I would add structured logs, correlation IDs, distributed tracing, Application Insights metrics, health checks, and alerts based on latency, error rate, saturation, and dependency health.

For order creation, I would require an idempotency key. The API would persist the key and resulting order or command status under a unique constraint before returning the result. A retry with the same key would return the original outcome rather than create a second order. The exact transaction and message-publishing design would use an outbox if order creation also needs to publish an event."

#### Senior Follow-Up: Preventing Duplicate Orders

Use a client-provided idempotency key scoped to the authenticated client and operation. Store it with a unique constraint, request fingerprint, status, and response or order ID. On a repeat request, return the original result; if the same key is reused with a different payload, return a conflict. Combine this with a database uniqueness rule for any business-level uniqueness requirement because application checks alone are vulnerable to races.

### 4. When to Use CQRS

**Question:** "Explain CQRS. When would you use it and when would you not use it?"

#### Model Answer

"In a traditional design, commands and queries usually use the same domain model and database. CQRS separates the model used to change state from the model used to read state.

```text
Traditional: Command + Query -> Same model and database

CQRS:        Command -> Write model -> Events -> Read model
     Query   -> Read model
```

I would use CQRS when the write side has complex business rules, the read side needs substantially different denormalization or scaling, different teams own the workflows, or the domain needs explicit asynchronous integration and audit history. The read model can be optimized for Angular screens, search, or reporting without weakening write-side invariants.

I would not use CQRS for a simple CRUD application where reads and writes have the same shape, the team does not need independent scaling, and eventual consistency would add more complexity than value. CQRS introduces projection lag, event versioning, replay, monitoring, operational tooling, and more difficult debugging. Event sourcing is an additional choice, not a requirement for CQRS; it should be used only when immutable history, replay, or temporal analysis justifies its cost.

To maintain consistency, I would use a transactional outbox on the write side, durable checkpoints and idempotent consumers on the projection side, version tokens for read-your-own-writes behavior, and reconciliation or replay when a projection is stale or corrupted."

#### Likely Follow-Up: Keeping Read and Write Models Consistent

The write model remains authoritative. The read model records the last applied event or aggregate version. Queries can wait for a required version, read the write model for critical decisions, or return an explicit processing state. If a projection falls behind, monitor lag and restart from its checkpoint. If it is corrupted, rebuild it from the event stream or source tables, preferably using a blue-green projection and validating counts, versions, totals, and business invariants before switching traffic.

### 5. Clean Architecture and SOLID

**Question:** "How do you structure a large .NET application using Clean Architecture, and how do you apply SOLID?"

#### Model Answer

"I treat Clean Architecture as a dependency-direction rule rather than a fixed number of projects. A common structure is:

```text
Presentation -> Application -> Domain
          ^
        Infrastructure
```

The domain contains entities, value objects, domain services, and business rules with no dependency on ASP.NET Core, EF Core, or external systems. The application layer contains use cases, commands, queries, DTOs, validation, and interfaces for capabilities it needs. Infrastructure implements those interfaces for SQL, NoSQL, messaging, file storage, and external providers. Presentation maps HTTP or messaging contracts to application requests and returns stable API responses.

Dependency Inversion means the core defines abstractions and infrastructure depends on those abstractions. A repository or Unit of Work is useful when it protects a meaningful domain boundary or transaction; I avoid creating generic repositories that merely duplicate ORM methods. DTOs prevent persistence entities from becoming public API contracts, and application services coordinate use cases without becoming a second domain model.

In practice, SOLID means keeping responsibilities focused, extending behavior through stable policies where appropriate, substituting implementations without changing correctness, keeping interfaces small, and ensuring high-level business rules do not depend on infrastructure details. I apply these principles pragmatically and verify that the resulting boundaries improve testing, change safety, and ownership rather than creating unnecessary indirection."

### 6. Troubleshooting a Slow .NET Application

**Question:** "The API response time suddenly increased from 200 ms to 5 seconds. How would you troubleshoot it?"

#### Model Answer

"I would first establish the scope and timeline: which endpoints, tenants, regions, versions, and dependency calls are affected, and whether the increase is in average or tail latency. I would use Application Insights, distributed traces, structured logs, infrastructure metrics, deployment history, and database telemetry rather than guessing from source code.

I would isolate the time by layer: request queueing, application CPU, garbage collection, lock contention, outbound HTTP, Azure Service Bus, SQL queries, NoSQL calls, cache misses, and serialization. For the database I would inspect execution plans, missing or ineffective indexes, blocking, connection pool exhaustion, parameter sensitivity, N+1 queries, and changes in data volume. For .NET I would look for synchronous blocking, thread-pool starvation, unnecessary allocations, excessive serialization, missing cancellation, and incorrect `async` usage.

I would compare a known-good deployment with the affected version, reproduce with production-like data where safe, and use a profiler or targeted metrics for confirmation. The fix might be a query or index change, connection-pool correction, cache repair, removal of an accidental sequential call, or moving long work to an asynchronous queue. I would then load-test the change, monitor p95 and p99 latency, and add a regression alert or test. Caching, Redis, horizontal scaling, and microservices are options only after the bottleneck and consistency requirements are understood."

### 7. Redis Experience and Use Cases

**Question:** "Explain your experience with Redis. When would you use it?"

#### Model Answer

"I use Redis when low-latency access, shared state, or coordination is valuable and the system can define what happens when the cache is unavailable. A common pattern is cache-aside: read from Redis, load from the database on a miss, and populate Redis with a suitable TTL. The application remains correct because the database is authoritative.

For a product catalog receiving 50,000 requests per minute, I would cache immutable or slowly changing product data using keys that include the product and version or tenant. I would use TTLs, bounded object sizes, serialization compatible with rolling deployments, and explicit invalidation when catalog changes are published. I would avoid caching authorization decisions or rapidly changing financial balances unless the consistency and expiry rules are explicit.

I would distinguish cache-aside from write-through or write-behind and choose based on durability and consistency needs. I would protect against cache stampedes with request coalescing or short-lived locks, use a distributed lock only when its failure semantics are acceptable, and monitor hit ratio, memory, evictions, latency, connection errors, and stale-read incidents. Redis should not become a hidden system of record. If Redis goes down, the application should fail open only for safe cached data, degrade with rate limits or a fallback, or fail closed for security and financial decisions."

#### Likely Follow-Ups

- **Cache invalidation:** Use event-driven invalidation, versioned keys, short TTLs, or a combination; never assume deletion is perfectly synchronized across every consumer.
- **Session store:** Use Redis only when sessions must be shared across instances and session loss behavior is understood. Prefer stateless tokens where appropriate.
- **Stale data:** Define freshness by business capability and expose version or last-updated metadata when users need to understand it.

### 8. Choosing Angular or React

**Question:** "If you were designing a new enterprise application today, how would you choose between Angular and React?"

#### Model Answer

"I would not choose based on which technology is universally better. Angular is a full, opinionated framework with TypeScript, dependency injection, routing, forms, HTTP tooling, and RxJS patterns integrated into the platform. React is a UI library with a flexible ecosystem, so teams choose additional libraries and conventions for routing, state, forms, and data access.

For a large enterprise application with multiple teams, long-term maintenance, complex forms, strong conventions, and an existing Angular capability, Angular can reduce architectural variation and onboarding cost. React may be a better fit when the organization already has strong React expertise, needs to integrate incrementally into an existing application, or benefits from choosing its own rendering and state-management ecosystem.

I would evaluate team skills, existing components and design systems, hiring, accessibility, testing, SSR or rendering requirements, performance, product roadmap, integration constraints, and expected lifetime. In either choice, I would define component boundaries, API contracts, loading and error states, authorization behavior, observability, and performance budgets. The framework does not solve poor domain boundaries or unreliable APIs; the decision should optimize total ownership cost and delivery risk."

### 9. Coding and Data-Structure Problem

**Question:** "Solve a coding problem such as finding duplicate elements or validating parentheses."

#### Model Answer

"I would first clarify the input size, whether order matters, whether the input can be modified, expected behavior for null or empty input, and whether memory is constrained. I would state the approach before coding, identify the invariant, implement in small steps, and test normal, boundary, and failure cases.

For finding duplicates in an array, a hash set gives expected $O(n)$ time and $O(n)$ additional space. If the values are constrained to a known range, a frequency array may be more efficient. If the array is sorted or can be sorted, sorting gives $O(n \log n)$ time and may reduce additional memory. I would choose based on the actual contract rather than presenting one algorithm as universally correct.

At this level, I would also discuss production quality: clear names, input validation, cancellation for large workloads, deterministic tests, logging only where useful, and avoiding premature optimization. Useful patterns to practice include valid parentheses, Two Sum, duplicate detection, first non-repeating character, reverse linked list, merging sorted arrays, longest substring without repetition, LRU cache, binary-tree traversal, and producer-consumer coordination."

### 10. Designing a Scalable Notification System

**Question:** "Design a notification system that can send millions of email, SMS, and push notifications reliably."

#### Model Answer

"I would separate request acceptance from notification delivery:

```text
Client -> API Gateway -> Notification API -> Message Broker
              -> Email/SMS/Push Workers
              -> Provider Adapters
              -> Status and Audit Store
```

The API authenticates the caller, validates the request, applies tenant and provider rate limits, stores the notification intent or outbox record, and returns a tracking ID. It should return `202 Accepted` when delivery is asynchronous rather than pretending the provider has already delivered the message.

The broker could be Azure Service Bus for durable commands, retries, scheduled delivery, and dead-letter queues; Kafka could be appropriate when high-throughput event streaming and independent replaying consumers are the dominant requirements. I would partition work by tenant or notification type where ordering or fairness requires it. Workers would use provider adapters, bounded concurrency, timeout and retry policies, provider-specific throttling, and idempotency keys to prevent duplicate sends where the provider supports them.

The system would track states such as accepted, queued, sending, sent, delivered, failed, and permanently abandoned. Provider callbacks would update delivery status, while an outbox and reconciliation process would handle ambiguous failures. Dead-lettered messages would retain the failure context and have a controlled re-drive process. Redis could support short-lived rate-limit counters or deduplication, but durable audit state would remain in a database.

I would monitor queue depth and age, worker throughput, provider latency and error rates, retry counts, dead letters, delivery success by channel, and per-tenant quotas. Security would include managed identity, Key Vault, encrypted sensitive content, access control, consent and opt-out rules, and data-retention policies. Horizontal worker scaling, back pressure, provider failover where contractually possible, and load testing would be designed before the expected peak rather than after an outage."

#### Key Design Decisions to Explain

| Concern | Design response |
|---|---|
| Reliability | Durable broker, outbox, bounded retries, dead letters, reconciliation, and provider callbacks. |
| Duplicate sends | Stable notification ID, idempotent workers, provider idempotency keys, and a delivery-state store. |
| Scale | Stateless APIs, horizontally scaled workers, partitioning, batching where providers support it, and back pressure. |
| Provider failure | Circuit breakers, scheduled retry, provider-specific throttling, and explicit failed or deferred states. |
| Observability | Correlation IDs, distributed traces, queue age, throughput, delivery status, and actionable alerts. |
| Compliance | Consent, opt-out handling, encryption, managed identity, Key Vault, access control, and retention policies. |

## Cross-Question Signals of Architect-Level Maturity

A strong candidate consistently:

- Starts with business constraints and makes tradeoffs explicit.
- Uses modular monoliths, CQRS, event sourcing, messaging, and microservices selectively.
- Treats retries, idempotency, observability, dead letters, and reconciliation as first-class design concerns.
- Explains how a system behaves during dependency failure, deployment, recovery, and data repair.
- Connects technical decisions to team ownership, supportability, cost, and delivery speed.
- Describes personal contribution accurately while giving credit to the wider team.
- Uses experiments and production evidence to resolve uncertainty.
- Leaves behind decision records, operational runbooks, tests, dashboards, and clear review triggers.