# System Design & Architecture Interview — Technical Questions and Model Answers

This guide distils the technical questions asked by Speaker 2 in the interview transcript into focused interview questions, followed by concise but substantial answers suitable for a Senior Technical Lead / Solution Architect discussion.

The conversational exchanges, personal questions, timestamps, and non-technical discussion have been removed. Related follow-up prompts have been consolidated where they test the same concept. The answers are model responses: they explain the concepts clearly and use examples aligned with the experience described in the interview, without presenting unverified implementation details as facts.


<a id="table-of-contents"></a>

## Table of Contents

1. [How would you process a 16 GB file when the application server has only 8 GB of memory?](#1-how-would-you-process-a-16-gb-file-when-the-application-server-has-only-8-gb-of-memory)
1. [How would you migrate a monolith to microservices? What strategy and patterns would you use?](#2-how-would-you-migrate-a-monolith-to-microservices-what-strategy-and-patterns-would-you-use)
1. [Should every microservice have its own database?](#3-should-every-microservice-have-its-own-database)
1. [How do you decide between SQL and NoSQL?](#4-how-do-you-decide-between-sql-and-nosql)
1. [What are the different types of NoSQL databases, and how do you choose among them?](#5-what-are-the-different-types-of-nosql-databases-and-how-do-you-choose-among-them)
1. [If some properties are fixed and others are flexible, should you use a document database?](#6-if-some-properties-are-fixed-and-others-are-flexible-should-you-use-a-document-database)
1. [How do you identify subdomains within a large business domain?](#7-how-do-you-identify-subdomains-within-a-large-business-domain)
1. [What is a bounded context?](#8-what-is-a-bounded-context)
1. [How would you implement Domain-Driven Design in a .NET solution?](#9-how-would-you-implement-domain-driven-design-in-a-net-solution)
1. [Explain the request flow from an API endpoint to the database in Clean Architecture.](#10-explain-the-request-flow-from-an-api-endpoint-to-the-database-in-clean-architecture)
1. [Where should repository interfaces and implementations live?](#11-where-should-repository-interfaces-and-implementations-live)
1. [In MediatR/CQRS, how would you add logic between an API endpoint and a command handler?](#12-in-mediatr-cqrs-how-would-you-add-logic-between-an-api-endpoint-and-a-command-handler)
1. [What is the difference between Event Sourcing and Event-Driven Architecture?](#13-what-is-the-difference-between-event-sourcing-and-event-driven-architecture)
1. [Why use Event Sourcing instead of simple Pub/Sub or event-driven messaging?](#14-why-use-event-sourcing-instead-of-simple-pub-sub-or-event-driven-messaging)
1. [When and why do you replay events?](#15-when-and-why-do-you-replay-events)
1. [What is the Transactional Outbox pattern, and what problem does it solve?](#16-what-is-the-transactional-outbox-pattern-and-what-problem-does-it-solve)
1. [How do you maintain state when several events are involved in a business process?](#17-how-do-you-maintain-state-when-several-events-are-involved-in-a-business-process)
1. [What is the difference between Saga orchestration and choreography?](#18-what-is-the-difference-between-saga-orchestration-and-choreography)
1. [Is Event Sourcing orchestration or choreography?](#19-is-event-sourcing-orchestration-or-choreography)
1. [How would you handle a large message, such as a 10 MB payload, in asynchronous microservice communication?](#20-how-would-you-handle-a-large-message-such-as-a-10-mb-payload-in-asynchronous-microservice-communication)
1. [How would you implement the Circuit Breaker pattern for an external service integration?](#21-how-would-you-implement-the-circuit-breaker-pattern-for-an-external-service-integration)
1. [Which design patterns have you used? Explain the Strategy pattern with an example.](#22-which-design-patterns-have-you-used-explain-the-strategy-pattern-with-an-example)
1. [What is the Facade pattern?](#23-what-is-the-facade-pattern)
1. [How do you make a cloud-based system highly available?](#24-how-do-you-make-a-cloud-based-system-highly-available)
1. [Which Azure services have you used, and how would you describe their roles?](#25-which-azure-services-have-you-used-and-how-would-you-describe-their-roles)
1. [What kinds of triggers are available in Azure Functions, and what are Durable Functions?](#26-what-kinds-of-triggers-are-available-in-azure-functions-and-what-are-durable-functions)
1. [When would you use Azure Container Apps instead of Azure App Service?](#27-when-would-you-use-azure-container-apps-instead-of-azure-app-service)
1. [How do you monitor and investigate application logs in Azure Application Insights?](#28-how-do-you-monitor-and-investigate-application-logs-in-azure-application-insights)
1. [In C#, how do you call a synchronous method from an asynchronous method?](#29-in-c-how-do-you-call-a-synchronous-method-from-an-asynchronous-method)
1. [How do you register two implementations of the same interface in .NET dependency injection?](#30-how-do-you-register-two-implementations-of-the-same-interface-in-net-dependency-injection)
1. [Explain association, aggregation, and composition in object-oriented programming.](#31-explain-association-aggregation-and-composition-in-object-oriented-programming)
1. [What is the difference between `Action`, `Func`, and `Predicate` in C#?](#32-what-is-the-difference-between-action-func-and-predicate-in-c)
1. [What are generic constraints in C#?](#33-what-are-generic-constraints-in-c)
1. [What is Intelligent Query Processing (IQP) in SQL Server?](#34-what-is-intelligent-query-processing-iqp-in-sql-server)
1. [What is the difference between rowstore and columnstore indexes?](#35-what-is-the-difference-between-rowstore-and-columnstore-indexes)
1. [What are the types of indexes in SQL Server, and how do you decide which indexes to create?](#36-what-are-the-types-of-indexes-in-sql-server-and-how-do-you-decide-which-indexes-to-create)
1. [What is the difference between eager loading and lazy loading in Entity Framework?](#37-what-is-the-difference-between-eager-loading-and-lazy-loading-in-entity-framework)
1. [How do you implement eager loading in Entity Framework?](#38-how-do-you-implement-eager-loading-in-entity-framework)
1. [How do you run Entity Framework Core migrations?](#39-how-do-you-run-entity-framework-core-migrations)
1. [What is the difference between an audit log and Event Sourcing?](#40-what-is-the-difference-between-an-audit-log-and-event-sourcing)
1. [What is the relationship between Pub/Sub, the Outbox pattern, and Event Sourcing?](#41-what-is-the-relationship-between-pub-sub-the-outbox-pattern-and-event-sourcing)
1. [What should you consider when designing a resilient integration with a rate-limited third-party API?](#42-what-should-you-consider-when-designing-a-resilient-integration-with-a-rate-limited-third-party-api)
1. [How does dependency injection resolve a single interface when multiple implementations are registered?](#43-how-does-dependency-injection-resolve-a-single-interface-when-multiple-implementations-are-registered)
1. [Why is Azure Key Vault considered safer than Azure App Configuration?](#44-why-is-azure-key-vault-considered-safer-than-azure-app-configuration)
1. [Final preparation guidance](#final-preparation-guidance)



<a id="1-how-would-you-process-a-16-gb-file-when-the-application-server-has-only-8-gb-of-memory"></a>
## 1. How would you process a 16 GB file when the application server has only 8 GB of memory?

**Interview soundbite**

“I would use streaming or chunk-based processing rather than loading the entire file into memory. I would read a bounded chunk, process it, persist the result or aggregation, and then move to the next chunk. Memory usage would therefore remain predictable and independent of the total file size.”

**How I would design it**

- Use streaming APIs such as `FileStream` and `StreamReader` where appropriate, or the storage SDK's streaming download APIs for Azure Blob Storage.
- Choose a chunk size based on record boundaries, memory limits, throughput, and downstream processing costs. For text files, avoid splitting a logical record across chunks.
- Maintain a durable checkpoint: file identifier, byte offset or record position, and processing status.
- Persist intermediate aggregation state if it can grow beyond a safe in-memory limit.
- Make each chunk idempotent, or record completed chunks transactionally, so a retry does not double-count data.
- On restart, validate the source file/version and resume from the last committed checkpoint.
- Apply backpressure and bounded concurrency if chunks are processed in parallel.

**.NET angle:** Use asynchronous streaming I/O (`ReadAsync` / `ReadLineAsync` or equivalent APIs) and avoid APIs such as `ReadToEnd()` for a file of this size. For large binary files, use a stream and a reusable buffer. A checkpoint should advance only after the corresponding chunk's output has been durably committed.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="2-how-would-you-migrate-a-monolith-to-microservices-what-strategy-and-patterns-would-you-use"></a>
## 2. How would you migrate a monolith to microservices? What strategy and patterns would you use?

**Interview soundbite**

“I would avoid a big-bang rewrite. I would first understand the business capabilities and identify cohesive boundaries, then extract one capability at a time using the Strangler Fig approach. Each extraction needs a clear data ownership model, API or messaging contract, deployment strategy, observability, and a safe migration path that preserves business continuity.”

**A practical approach**

1. Understand the existing system: business capabilities, dependencies, data ownership, traffic, release bottlenecks, and operational pain points.
2. Identify candidate boundaries using domain analysis and bounded contexts—not simply existing technical layers or database tables.
3. Prioritise a capability that has a clear boundary and a meaningful reason to extract, such as independent scaling, release cadence, or ownership.
4. Define the service contract and decide how data ownership will move. Avoid allowing the new service and monolith to become competing writers for the same data.
5. Introduce an anti-corruption layer or façade where needed to isolate the new service from legacy models.
6. Route a controlled part of functionality or traffic to the new service. Keep rollback and reconciliation strategies.
7. Gradually migrate consumers and retire the corresponding monolith functionality.

**Patterns worth mentioning:** Strangler Fig, Anti-Corruption Layer, API Gateway, Outbox, Saga, and incremental data migration. Use them only where the problem requires them; they are not a checklist to apply universally.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="3-should-every-microservice-have-its-own-database"></a>
## 3. Should every microservice have its own database?

**Interview soundbite**

“Database per service is an important microservices principle, but it does not necessarily mean a separate database server or physical cluster for every service. The key requirement is logical ownership: a service should own its data and other services should not directly depend on its internal schema.”

A database instance can host multiple logically isolated databases, schemas, or collections, especially when cost and operational simplicity matter. However, services should not become tightly coupled through shared tables or unrestricted cross-service queries.

I would evaluate the trade-off between isolation and operational overhead. Separate storage is more valuable when services have different scaling, availability, security, lifecycle, or technology requirements. A shared database may be a pragmatic transitional choice, but it needs explicit ownership boundaries and a plan to prevent schema coupling.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="4-how-do-you-decide-between-sql-and-nosql"></a>
## 4. How do you decide between SQL and NoSQL?

**Interview soundbite**

“I start with the access patterns and consistency requirements, not with a preference for a database technology. I look at the data model, relationships, transaction boundaries, query patterns, scale, consistency, operational requirements, and the team's ability to operate the technology.”

**Relational databases are a strong fit when:**
- Data has well-defined relationships and constraints.
- Multi-record ACID transactions are important.
- Joins, reporting, and ad hoc querying are significant requirements.
- Referential integrity and a mature SQL ecosystem are valuable.

**NoSQL is a strong fit when:**
- The access pattern benefits from a specific non-relational model.
- Data shape or schema evolves frequently.
- Horizontal scale or workload characteristics justify the trade-offs.
- The application can work with the consistency and query limitations of the chosen store.

A fixed schema does not automatically imply SQL, and a flexible schema does not automatically imply NoSQL. The workload and required guarantees should drive the decision.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="5-what-are-the-different-types-of-nosql-databases-and-how-do-you-choose-among-them"></a>
## 5. What are the different types of NoSQL databases, and how do you choose among them?

**Interview soundbite**

“NoSQL is not one database model. The main categories are key-value, document, wide-column, and graph databases. I select one based on the dominant access pattern and the relationships or operations the application needs.”

| Type | Best suited to | Example use case |
|---|---|---|
| Key-value | Simple lookup by key, very high throughput | Cache, session store |
| Document | Aggregate-shaped, semi-structured records | Product catalogue, customer profile |
| Wide-column | Large distributed datasets with known query patterns | Time-series or event-oriented workloads |
| Graph | Traversal of highly connected relationships | Fraud networks, recommendations |

A document database such as RavenDB is useful when the application commonly reads and writes a business aggregate as a document. It is not automatically the right choice for every semi-structured dataset.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="6-if-some-properties-are-fixed-and-others-are-flexible-should-you-use-a-document-database"></a>
## 6. If some properties are fixed and others are flexible, should you use a document database?

**Interview soundbite**

“Not necessarily. Semi-structured data can be represented in a relational database as well. For example, SQL Server supports JSON storage and querying. I would keep strongly relational and constrained data in relational columns and use JSON for genuinely variable attributes, provided the query and indexing requirements are supported.”

I would compare:
- How frequently the flexible properties change.
- Whether queries need to filter or sort on those properties.
- Indexing and validation requirements.
- Transactional relationships with the rest of the data.
- Whether the document is naturally read and updated as one aggregate.

If most access is aggregate-oriented and the document shape evolves significantly, a document database may be a better fit. If the data has strong relational requirements and only a few flexible attributes, a relational database with JSON support may be simpler.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="7-how-do-you-identify-subdomains-within-a-large-business-domain"></a>
## 7. How do you identify subdomains within a large business domain?

**Interview soundbite**

“I would use Domain-Driven Design techniques, particularly **domain analysis** and **bounded contexts**. I would work with domain experts to identify business capabilities, distinct business rules, language, workflows, and ownership boundaries. The goal is to find cohesive areas that can evolve independently—not to split a domain based only on technical components.”

Useful techniques include:
- Event storming and domain workshops.
- Identifying core, supporting, and generic subdomains.
- Mapping business processes and decisions.
- Looking for different meanings of the same business term across teams.
- Identifying aggregate boundaries and consistency requirements.
- Creating a context map to understand relationships between bounded contexts.

A **bounded context** is an explicit boundary within which a particular domain model and its terminology are consistent. It can be a strong candidate boundary for a service, but a bounded context and a deployable microservice are not automatically the same thing.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="8-what-is-a-bounded-context"></a>
## 8. What is a bounded context?

**Interview soundbite**

“A bounded context is a **boundary** within which a domain model, its terminology, and its business rules have a specific and consistent meaning. The same business term can mean different things in different contexts, and each context should model it according to its own needs.”

### Why is it named **bounded context**?

The name describes the two ideas that make it work:

- **Context** means the place where a word or concept has a clear meaning.
- **Bounded** means the boundary around that place.

In other words, a bounded context is:

> An area where everyone agrees on what the business words mean and follows the same related business rules.

The boundary matters because the same word can have different meanings in different contexts. For example, a **student** is a **learner in the Classroom context**, but a **lunch customer in the Cafeteria context** or a **passenger in the School Bus** context.

### Layman's explanation: the Student analogy

Imagine a school. The word **student** is used in several departments, but each department cares about different information.

| School context | What “student” means |
|---|---|
| Classroom | A learner with grades and assignments |
| Cafeteria | A lunch customer with a meal balance and food restrictions |
| School bus | A passenger with pickup and drop-off details |

Each department can work with the same real person without needing every piece of information owned by the other departments:

- The classroom does not need the student's bus route.
- The cafeteria does not need every assignment grade.
- The bus operator does not need the student's meal balance.

Each department is a **bounded context**. Everyone inside that department uses the same language and understands terms consistently.

### Why it matters in software

In software, forcing every context to use one giant model can create confusion and unnecessary coupling. For example, a **Customer** in a Sales context may include purchasing preferences and account status, while a **Customer** in Billing may focus on invoicing details and payment terms. They are related concepts, but they do not need identical properties or the same rules.

Within a bounded context:

- A domain term has one clear meaning.
- Domain models and business rules are consistent.
- Teams can agree on common language and ownership.
- Integration between contexts happens through explicit contracts.
- Changes are less likely to affect unrelated parts of the system.

A bounded context can help define model boundaries, team ownership, integration contracts, and potential service boundaries. It is not automatically the same thing as a microservice: a single service may contain several bounded contexts, or a bounded context may be split across services if that matches the business and operational needs.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="9-how-would-you-implement-domain-driven-design-in-a-net-solution"></a>
## 9. How would you implement Domain-Driven Design in a .NET solution?

**Interview soundbite**

“I would separate the domain model from application orchestration and infrastructure concerns. The domain should express business rules and invariants; the application layer should coordinate use cases; infrastructure should implement technical concerns such as persistence and messaging; and the presentation layer should expose the application to clients.”

A possible Clean Architecture solution structure:

```text
src/
  MyProduct.Api/              # Presentation / HTTP endpoints
  MyProduct.Application/      # Use cases, commands, queries, handlers
  MyProduct.Domain/           # Entities, value objects, aggregates, domain events
  MyProduct.Infrastructure/   # Database, repositories, messaging, external systems
  MyProduct.Contracts/        # Public integration contracts, if needed
```

The exact project count is not the goal. The dependency direction is what matters:
- Domain should not depend on infrastructure or presentation.
- Application depends on the domain abstractions and coordinates use cases.
- Infrastructure implements interfaces required by the inner layers.
- Presentation invokes application use cases and translates HTTP concerns.

I would avoid creating abstractions or projects without a clear reason.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="10-explain-the-request-flow-from-an-api-endpoint-to-the-database-in-clean-architecture"></a>
## 10. Explain the request flow from an API endpoint to the database in Clean Architecture.

**Interview soundbite**

“The API endpoint receives and validates the transport-level request, maps it to an application command or query, and dispatches it through a mediator or application service. The handler executes the use case, applies domain behaviour, and uses repository or other ports defined by the inner layer. Infrastructure provides the concrete repository implementation that accesses the database.”

A typical flow:

```text
HTTP Request
    |
    v
Presentation / API Endpoint
    |
    v
Application Command or Query
    |
    v
Handler / Use Case
    |
    +----> Domain model / business rules
    |
    +----> Repository interface (port)
                  |
                  v
          Infrastructure implementation
                  |
                  v
               Database
```

The important distinction is that the application layer depends on an abstraction, not on a concrete database implementation. Dependency injection wires the implementation at runtime.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="11-where-should-repository-interfaces-and-implementations-live"></a>
## 11. Where should repository interfaces and implementations live?

**Interview soundbite**

“I generally place repository interfaces in the layer that needs the capability—often the domain layer for aggregate persistence contracts, or the application layer for use-case-specific data access. The concrete implementations belong in infrastructure. The choice depends on the design, but the dependency must point inward.”

For example:
- `IProductRepository` may be defined in Domain if it represents aggregate persistence.
- A query-specific abstraction may live in Application if it is tailored to a use case.
- `RavenProductRepository` or `SqlProductRepository` belongs in Infrastructure.

The repository interface should express business-relevant operations, not leak database-specific details. I would also avoid introducing repositories mechanically for every table or entity.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="12-in-mediatr-cqrs-how-would-you-add-logic-between-an-api-endpoint-and-a-command-handler"></a>
## 12. In MediatR/CQRS, how would you add logic between an API endpoint and a command handler?

**Interview soundbite**

“I would use a MediatR pipeline behaviour for cross-cutting concerns that should execute consistently around requests. Examples include validation, logging, metrics, tracing, authorization checks, and transaction boundaries. The endpoint sends the command through the mediator, and the pipeline behaviours execute before and/or after the handler.”

A simplified flow:

```text
API Endpoint
    |
    v
Mediator.Send(command)
    |
    v
Pipeline Behaviours
    |-- Validation
    |-- Authorization
    |-- Logging / telemetry
    |-- Transaction behaviour (where appropriate)
    |
    v
Command Handler
    |
    v
Domain / Repository
```

I would keep use-case-specific business logic in the handler or domain model rather than hiding it in a generic pipeline behaviour. Pipeline behaviours are for reusable concerns around request execution.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="13-what-is-the-difference-between-event-sourcing-and-event-driven-architecture"></a>
## 13. What is the difference between Event Sourcing and Event-Driven Architecture?

**Interview soundbite**

“They solve different problems and can be used together. Event-Driven Architecture describes how components communicate through events. Event Sourcing describes how the application persists state changes—as an append-only sequence of domain events from which the current state can be reconstructed.”

**Event-Driven Architecture (EDA):**
- Producers publish events when something happens.
- Consumers react asynchronously.
- Events support loose coupling and integration between components.
- A consumer may maintain its own state without storing the full event history.

**Event Sourcing:**
- The event stream is the source of truth for an aggregate's state.
- State changes are appended as events rather than simply overwriting the current state.
- Current state can be rebuilt by replaying events.
- It supports temporal history and alternative projections, but introduces complexity around event versioning, replay, concurrency, and projections.

Publishing an event after updating a conventional database does not, by itself, make a system event-sourced.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="14-why-use-event-sourcing-instead-of-simple-pub-sub-or-event-driven-messaging"></a>
## 14. Why use Event Sourcing instead of simple Pub/Sub or event-driven messaging?

**Interview soundbite**

“I would choose Event Sourcing when the event history itself is a business requirement or when reconstructing state and building multiple historical projections are important. I would choose ordinary event-driven messaging when the requirement is simply to notify other components that something has happened.”

Event Sourcing can provide:
- A complete, ordered history of aggregate changes.
- The ability to rebuild state and projections by replaying events.
- Temporal queries and auditability when the event model is designed for them.
- New projections from the same event history.

**Why not use auditing instead?**

Auditing and Event Sourcing both preserve history, but that history serves a different purpose:

| Concern | Audit trail | Event Sourcing |
| --- | --- | --- |
| Primary purpose | Record who changed what and when, often for compliance or investigation. | Persist the business facts that are the authoritative source of application state. |
| Current state | Usually stored separately and updated in place; audit records are supplementary. | Reconstructed by applying the aggregate's events in order. |
| History's role | Helps explain or verify changes. | Drives state reconstruction and can drive read-model projections. |
| Typical record | Actor, timestamp, entity, and before/after values or a change summary. | A meaningful domain fact, such as `AddressChanged` or `OrderCancelled`, with the data needed to apply that change. |

If the requirement is to answer “who changed this value, and when?”, a well-designed audit trail is usually simpler. Event Sourcing becomes useful when the business needs the history to do more: rebuild current or past state, answer questions about state at a point in time, or create and rebuild projections from the same sequence of domain facts.

The distinction is about the role and guarantees of the records, not just their format. An audit log could be made complete and replayable, but if the application relies on that log as its authoritative state history and uses it to reconstruct state, it is serving the role of an event store. Conversely, an event stream is not automatically a compliant audit trail; actor identity, retention, access controls, and other audit requirements still need to be addressed.

Event Sourcing does not mean every database write or technical change must become an event. Record the domain state transitions whose history the system needs to preserve. If no business behavior depends on replaying that history, adding Event Sourcing just to keep a record of changes is usually unnecessary.

However, it also introduces:
- Event schema evolution and versioning.
- Replay and projection management.
- Eventual consistency between write and read models.
- Concurrency and optimistic locking considerations.
- More complex debugging and operational procedures.

If the only requirement is audit logging, a dedicated audit trail may be simpler. If the only requirement is asynchronous notification, conventional messaging plus an Outbox may be sufficient. Event Sourcing should be justified by the business and technical requirements, not adopted merely because a system uses Pub/Sub.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="15-when-and-why-do-you-replay-events"></a>
## 15. When and why do you replay events?

**Interview soundbite**

“Replay is useful when reconstructing an aggregate's current state from its event stream, rebuilding a read-model projection, recovering a corrupted projection, or creating a new projection from historical events.”

For example, if a Product aggregate has events such as `ProductCreated`, `DescriptionChanged`, and `ProductMerged`, the system can replay those events in order to rebuild the current product state.

I would distinguish two operations:
- **Aggregate rehydration:** replay the aggregate's events to reconstruct its state before applying a new command.
- **Projection rebuilding:** replay events through a projection handler to recreate a read model.

Replay must be deterministic and safe. External side effects should not be triggered again simply because historical events are being replayed. For large streams, snapshots can reduce the amount of history that must be rehydrated.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="16-what-is-the-transactional-outbox-pattern-and-what-problem-does-it-solve"></a>
## 16. What is the Transactional Outbox pattern, and what problem does it solve?

**Interview soundbite**

“The Outbox pattern solves the dual-write problem. If a service updates its database and separately publishes a message, one operation can succeed while the other fails. I write the business change and an outgoing message record in the same local database transaction. A background publisher then delivers the outbox message to the broker.”

**Flow:**
1. Begin a database transaction.
2. Persist the business change.
3. Persist an outbox record in the same transaction.
4. Commit.
5. A background worker reads unpublished outbox records and publishes them.
6. Mark records as published or retry them according to a safe delivery strategy.

The pattern avoids losing the intent to publish when the database commit succeeds but broker publishing fails. It generally provides at-least-once delivery, so consumers must be idempotent. The Outbox does not create a distributed ACID transaction across the database and broker.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="17-how-do-you-maintain-state-when-several-events-are-involved-in-a-business-process"></a>
## 17. How do you maintain state when several events are involved in a business process?

**Interview soundbite**

“I first distinguish aggregate state management from distributed workflow state. Within an event-sourced aggregate, replaying its event stream reconstructs aggregate state. Across multiple services, a Saga or process manager tracks the progress of a long-running business transaction and decides which action or compensating action comes next.”

A state machine can model explicit states and valid transitions, for example:

```text
Created -> Submitted -> Approved -> Completed
                    \-> Rejected
```

For a distributed workflow, the process manager should persist its state, handle duplicate and out-of-order messages safely, apply timeouts, and support retries and compensations. An Outbox can reliably publish the messages generated by each local transaction, but it is not itself the state machine.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="18-what-is-the-difference-between-saga-orchestration-and-choreography"></a>
## 18. What is the difference between Saga orchestration and choreography?

**Interview soundbite**

“Both are ways to coordinate a distributed business transaction across services. In orchestration, a central orchestrator or process manager directs the steps. In choreography, each service reacts to events from the previous step and publishes events that trigger the next service.”

| Aspect | Orchestration | Choreography |
|---|---|---|
| Coordination | Central process manager | Distributed reactions |
| Visibility | Workflow is explicit in one place | Flow is spread across consumers |
| Coupling | Services depend on orchestrated commands/contracts | Services depend on event contracts |
| Best fit | Complex workflows with branching, timeouts, and compensation | Simpler event-driven flows with limited coordination |
| Main risk | Orchestrator can become too central or complex | Harder to understand and trace the overall flow |

A Saga is not the same as Event Sourcing. Event Sourcing is a persistence model; Saga is a pattern for managing distributed transactions. Either Saga style can use event-driven messaging, and a service participating in a Saga may or may not use Event Sourcing internally.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="19-is-event-sourcing-orchestration-or-choreography"></a>
## 19. Is Event Sourcing orchestration or choreography?

**Interview soundbite**

“Neither. Event Sourcing is independent of Saga coordination style. It determines how a service stores and reconstructs its state. Orchestration and choreography determine how multiple services coordinate a business process.”

A system could use:
- Event Sourcing inside one service to persist aggregate history.
- Choreography to notify other services of domain events.
- Orchestration for a separate multi-step business workflow.

The architecture should name each pattern according to the problem it solves rather than treating all event-related concepts as interchangeable.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="20-how-would-you-handle-a-large-message-such-as-a-10-mb-payload-in-asynchronous-microservice-communication"></a>
## 20. How would you handle a large message, such as a 10 MB payload, in asynchronous microservice communication?

**Interview soundbite**

“I would avoid putting a large payload directly on the message broker unless the broker and workload explicitly support it. I would use the Claim Check pattern: store the payload in durable object storage and publish a small message containing a reference, metadata, and correlation information. The consumer retrieves the payload when it processes the message.”

**Design considerations**
- Use a secure, durable location such as Azure Blob Storage.
- Put an object identifier or time-limited access reference in the message.
- Include correlation ID, content type, size, checksum, and schema/version metadata where useful.
- Define retention and cleanup policies for stored payloads.
- Secure access with managed identity or appropriately scoped, short-lived access tokens.
- Handle missing, expired, or inaccessible objects with retries and dead-letter handling.
- Consider encryption, data classification, and audit requirements.

The Claim Check pattern reduces broker payload size and avoids unnecessary copying of large data through multiple services.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="21-how-would-you-implement-the-circuit-breaker-pattern-for-an-external-service-integration"></a>
## 21. How would you implement the Circuit Breaker pattern for an external service integration?

**Interview soundbite**

“I would place a circuit breaker around calls to the remote dependency. If failures cross a configured threshold, the breaker opens and temporarily stops calls, preventing repeated requests from consuming resources or worsening an outage. After a cool-down period, it allows limited calls in a half-open state to check whether the dependency has recovered.”

**States**
- **Closed:** Calls flow normally; failures are monitored.
- **Open:** Calls are rejected or handled through a fallback without contacting the dependency.
- **Half-open:** A limited number of trial calls determine whether the dependency has recovered.

For an external provider with strict rate limits, I would combine:
- Circuit breaker for sustained failures.
- Retry with exponential backoff and jitter for transient errors.
- Rate limiting and concurrency control to respect provider quotas.
- Timeouts to prevent calls from hanging.
- Bulkheads to isolate resources.
- Idempotency and durable checkpoints for safe retries.

Retries and circuit breakers solve different problems. Retrying every failure without limits can amplify an outage.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="22-which-design-patterns-have-you-used-explain-the-strategy-pattern-with-an-example"></a>
## 22. Which design patterns have you used? Explain the Strategy pattern with an example.

**Interview answer**

“I have used several GoF and architectural patterns, including **Strategy**, **Factory**, **Adapter**, **Repository**, **Decorator**, **Observer**, and **Mediator**.

The **Strategy pattern** selects an algorithm or behavior at runtime. It separates the behavior from the class that uses it, allowing implementations to be added or changed without modifying the caller.

For example, an order-processing application may support different discount calculations:

- Percentage discount
- Fixed-amount discount
- No discount

```csharp
public interface IDiscountStrategy
{
    string Name { get; }
    decimal Calculate(decimal orderTotal);
}

public sealed class PercentageDiscount(decimal percentage) : IDiscountStrategy
{
    public string Name => "Percentage";

    public decimal Calculate(decimal orderTotal)
        => orderTotal * (1 - percentage / 100);
}

public sealed class FixedDiscount(decimal amount) : IDiscountStrategy
{
    public string Name => "Fixed";

    public decimal Calculate(decimal orderTotal)
        => Math.Max(0, orderTotal - amount);
}

public sealed class NoDiscount : IDiscountStrategy
{
    public string Name => "None";

    public decimal Calculate(decimal orderTotal) => orderTotal;
}
```

The `OrderService` depends on the selected strategy rather than containing conditional discount logic:

```csharp
public sealed class OrderService(IDiscountStrategy discountStrategy)
{
    public decimal CalculateFinalTotal(decimal orderTotal)
        => discountStrategy.Calculate(orderTotal);
}
```

The strategy can be selected by configuration or an enum:

```csharp
IDiscountStrategy strategy = discountType switch
{
    DiscountType.Percentage => new PercentageDiscount(10),
    DiscountType.Fixed => new FixedDiscount(50),
    _ => new NoDiscount()
};

var orderService = new OrderService(strategy);
```

In ASP.NET Core, strategies can also be registered with dependency injection and resolved through factories or keyed services.

Strategy is useful when behavior varies independently and must be selected at runtime. It reduces large `if`/`switch` blocks and makes new implementations easier to add. It may be unnecessary for a small number of behaviors that will never change.”



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="23-what-is-the-facade-pattern"></a>
## 23. What is the Facade pattern?

**Interview soundbite**

“Facade provides a simple, cohesive interface over a subsystem that may contain several complex components or APIs. It hides the internal coordination from the consumer and gives the consumer a simpler entry point.”

For example, an `OrderCheckoutFacade` could coordinate inventory validation, pricing, payment initiation, and order creation. The caller interacts with one clear operation instead of knowing how each subsystem works.

A Facade is useful for simplifying usage and reducing coupling. It should not become a service that accumulates unrelated business responsibilities.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="24-how-do-you-make-a-cloud-based-system-highly-available"></a>
## 24. How do you make a cloud-based system highly available?

## Simple explanation

Imagine a cloud application is a **shop**. High availability means the shop should keep serving customers even if a machine, building, or network fails.

The goal is:

1. **Set clear targets**
   - **Availability target:** How much uptime the system needs, such as 99.9%.
   - **Recovery Time Objective (RTO):** How quickly it must recover.
   - **Recovery Point Objective (RPO):** How much recent data can be lost.

2. **Avoid single points of failure**
   If only one server exists, the whole application stops when that server fails. Instead, run several copies across different locations.

   **Availability Zones** are separate areas inside an Azure region, with independent power and networks. This is like having several shops on different streets rather than one shop in one building.

3. **Route traffic safely**
   A **load balancer** acts like a receptionist. It sends customers to a healthy server and stops using a broken one.

4. **Make servers interchangeable**
   **Stateless instances** do not keep important data locally. One server can therefore replace another easily.

5. **Protect the data**
   Data should be copied across zones or regions. If one copy fails, another copy remains available.

6. **Prepare for failures**
   Monitoring warns the team, health checks detect problems, and automated recovery replaces or restarts failed components.

7. **Protect against external dependencies**
   If a database or payment service stops responding, the application should wait only briefly, retry carefully, and avoid affecting everything else.

8. **Test recovery**
   Failure procedures must be tested. A backup or failover plan is only useful if it actually works.

**In short:** Keep multiple copies of everything, spread them across safe locations, route users only to healthy copies, protect the data, and test the recovery process.

**Interview soundbite**

“I start by defining the availability target, recovery time objective, and recovery point objective. Then I remove single points of failure across compute, networking, data, and dependencies. For Azure, that usually means zone-resilient deployment within a region and, where the business requirement justifies it, a multi-region strategy.”

**Key considerations**
- Deploy multiple instances across Availability Zones where the service supports it.
- Use a load balancer or ingress layer to distribute traffic and detect unhealthy instances.
- Make application instances stateless where practical.
- Use zone-redundant or appropriately replicated data services.
- Define backup, restore, and disaster-recovery procedures.
- Use health probes, monitoring, alerting, and automated recovery.
- Design for dependency failure with timeouts, retries, circuit breakers, and bulkheads.
- Test failover and recovery rather than assuming the configuration works.

High availability is an end-to-end property. Running multiple application instances in one zone does not protect the system against a zone-level failure. Multi-region architecture also introduces data replication, consistency, failover, and cost trade-offs.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="25-which-azure-services-have-you-used-and-how-would-you-describe-their-roles"></a>
## 25. Which Azure services have you used, and how would you describe their roles?

**Interview soundbite**

“I have worked with Azure services across storage, compute, messaging, secrets, and serverless execution. I choose the service based on the workload rather than treating the services as interchangeable.”

Examples relevant to the interview:
- **Azure Blob Storage:** Durable object storage for files and large payloads.
  - **Use case:** Store uploaded product images, invoices, backups, documents, exports, and application logs.
- **Azure Queue Storage:** Simple queue-based messaging.
  - **Use case:** Place order-processing or image-resizing requests in a queue so a worker processes them asynchronously without blocking the customer-facing application.
- **Azure Functions:** Event-driven serverless compute.
  - **Use case:** Run an HTTP API, process a queue message, resize an uploaded image when a Blob Storage event occurs, or execute a scheduled report.
- **Azure Container Apps / Jobs:** Containerised applications and jobs without managing the underlying Kubernetes infrastructure directly.
  - **Use case:** Deploy a .NET or Node.js API as a container and scale it based on traffic. Use Container Apps Jobs for one-time tasks such as nightly data imports or database cleanup.
- **Azure Key Vault:** Secure storage and management of secrets, keys, and certificates.
  - **Use case:** Store database connection secrets, API keys, signing certificates, and encryption keys without placing them in application configuration or source control.
- **Application Insights / Azure Monitor:** Application telemetry, diagnostics, metrics, and distributed tracing.
  - **Use case:** Monitor API response times, detect failed requests, trace a slow request across multiple services, and alert the team when error rates or resource usage exceed thresholds.

For a real interview, distinguish services you have used hands-on from those you know conceptually. Be ready to explain one actual workload, its deployment model, scaling behaviour, monitoring, and failure handling.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="26-what-kinds-of-triggers-are-available-in-azure-functions-and-what-are-durable-functions"></a>
## 26. What kinds of triggers are available in Azure Functions, and what are Durable Functions?

**Interview soundbite**

“An Azure Function is invoked by a trigger. Common triggers include HTTP, Timer, Queue Storage, Blob Storage, Event Grid, and Service Bus. The trigger determines what event or schedule starts the function.”

**Durable Functions** extend Azure Functions with stateful orchestration. They support long-running workflows using orchestrator functions, activity functions, and entities. The runtime manages checkpoints and replays orchestration code to recover workflow state.

Typical use cases include:
- Sequential or parallel workflows.
- Fan-out/fan-in processing.
- Human approval workflows.
- Long-running processes with delays or timers.
- Stateful coordination across multiple activities.

A trigger is not a separate kind of function application; it is the mechanism that invokes a function. Durable Functions add workflow and state-management capabilities on top of the Functions programming model.

### What are Durable Functions?

Azure Durable Functions are a way to run **long-running workflows** using normal serverless functions.

A regular Azure Function runs briefly and exits. A Durable Function remembers where it stopped, so it can continue later—even after restarts, failures, or waiting.

Think of it like a **checklist that remembers its progress**.

#### Simple example

Imagine an order process:

1. Validate the order
2. Charge the customer
3. Reserve the item
4. Send a confirmation email

Each step can be a separate function. Durable Functions manage:

- The order of execution
- Waiting between steps
- Retrying failed steps
- Saving progress
- Starting again after a failure

If the payment succeeds but shipping fails, the workflow resumes from that point instead of starting over.

#### Common Durable Function patterns

- **Function chaining:** Run steps one after another.
- **Fan-out/fan-in:** Run many operations in parallel, then collect the results.
- **Async HTTP:** Start a long-running process and let a client check its status.
- **Human interaction:** Wait for approval from a person.
- **Monitoring:** Repeat an operation until a condition is met.
- **Orchestrators:** Coordinate the workflow.
- **Activities:** Perform the actual work.

#### Why use Durable Functions?

- Automatic progress tracking
- Built-in retries
- Support for parallel work
- Workflows survive process restarts
- Easier management of long-running tasks
- Lower infrastructure cost because they run on demand

In short:

> A Durable Function is a workflow that can pause, remember progress, survive failures, and continue at the right step.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="27-when-would-you-use-azure-container-apps-instead-of-azure-app-service"></a>
## 27. When would you use Azure Container Apps instead of Azure App Service?

**Interview soundbite**

“I would choose based on the workload and hosting requirements. App Service is a managed platform for hosting web applications and APIs. Azure Container Apps is useful when I want to run containerised workloads with managed ingress, scaling, revisions, and integration with the container ecosystem. Container Apps Jobs are particularly useful for finite jobs that start, perform work, and exit.”

| Consideration | Azure App Service | Azure Container Apps |
|---|---|---|
| Typical workload | Web apps and APIs | Containerised APIs, workers, and jobs |
| Packaging | Platform-supported application runtimes or containers | Containers |
| Scaling | App Service plan scaling and autoscale | Replica scaling, including event-driven options |
| Jobs | Background processing can be hosted separately or alongside an app | Container Apps Jobs for finite executions |
| Operational model | Managed web-app platform | Managed container application platform |

I would not describe all Container Apps workloads as short-lived: Container Apps can host long-running services too. The distinction is workload shape, deployment needs, scaling behaviour, and operational model—not simply duration.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="28-how-do-you-monitor-and-investigate-application-logs-in-azure-application-insights"></a>
## 28. How do you monitor and investigate application logs in Azure Application Insights?

**Interview soundbite**

“I would use structured logs, metrics, and distributed traces together. Application Insights gives application-level telemetry, while Azure Monitor provides a broader monitoring and alerting platform. I would correlate requests, dependencies, exceptions, and custom events using operation and correlation identifiers.”

A practical investigation:
1. Confirm telemetry is being emitted and the correct connection/configuration is in place.
2. Inspect failed requests, exceptions, and dependency calls.
3. Use transaction search or the end-to-end transaction view to follow a request across components.
4. Query logs with Kusto Query Language (KQL).
5. Compare failure rates, latency percentiles, and dependency performance over the affected time window.
6. Use alerts and dashboards to detect recurring issues.

Example KQL:

```kusto
requests
| where success == false
| summarize failures = count() by name, resultCode
| order by failures desc
```

For distributed applications, I would instrument services consistently and propagate trace context. OpenTelemetry is a common instrumentation approach; the Azure Monitor OpenTelemetry distribution can export telemetry to Application Insights.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="29-in-c-how-do-you-call-a-synchronous-method-from-an-asynchronous-method"></a>
## 29. In C#, how do you call a synchronous method from an asynchronous method?

**Interview soundbite**

“If the underlying operation is synchronous, calling it from an async method does not make the operation asynchronous. I would first check whether a true asynchronous API exists. If it does, I would use and await that API. If it does not, I would normally keep the synchronous call synchronous unless there is a specific reason to offload CPU-bound or blocking work.”

Example when a true asynchronous API exists:

```csharp
public async Task<string> GetValueAsync(CancellationToken ct)
{
    return await service.GetValueAsync(ct);
}
```

If only a synchronous method exists:

```csharp
public Task<string> GetValueAsync()
{
    return Task.FromResult(service.GetValue());
}
```

This wraps an already-completed synchronous result in a `Task`; it does not make the operation non-blocking.

`Task.Run` can offload CPU-bound work in some application types, but it is not a general solution for blocking I/O in server applications. Avoid `.Result` and `.Wait()` in asynchronous call paths because they block threads and can contribute to thread-pool starvation or deadlocks.

**Important interview distinction:** If the interviewer asks to convert a synchronous method to asynchronous, clarify whether the underlying operation can itself be made asynchronous. A method cannot become genuinely non-blocking merely by changing its return type to `Task`.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="30-how-do-you-register-two-implementations-of-the-same-interface-in-net-dependency-injection"></a>
## 30. How do you register two implementations of the same interface in .NET dependency injection?

**Interview soundbite**

“Registering multiple implementations of an interface is supported. Resolving a single unqualified interface normally returns the last registered implementation, while resolving `IEnumerable<T>` returns all registrations. If the consumer needs a specific implementation, I can use keyed services in modern .NET or inject all implementations and select by an explicit discriminator.”

Example using keyed services:

```csharp
services.AddKeyedScoped<INotificationSender, EmailSender>("email");
services.AddKeyedScoped<INotificationSender, SmsSender>("sms");

public sealed class AlertService(
    [FromKeyedServices("email")] INotificationSender sender)
{
}
```

Alternatively, inject all implementations:

```csharp
public sealed class NotificationRouter(
    IEnumerable<INotificationSender> senders)
{
}
```

I would choose keyed services when the consumer knows which implementation it requires. I would use a strategy registry or resolver when selection is based on runtime business data. Avoid relying on registration order as an implicit business rule.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="31-explain-association-aggregation-and-composition-in-object-oriented-programming"></a>
## 31. Explain association, aggregation, and composition in object-oriented programming.

**Interview soundbite**

“**Association** is a **general relationship** between objects.

**Aggregation** is a **weaker whole-part relationship** where the part can exist independently of the whole.

**Composition** is a **stronger ownership relationship** where the part's lifecycle is controlled by the whole.”

| Relationship | Meaning | Example |
|---|---|---|
| Association | Objects know about or collaborate with each other | Doctor and Patient |
| Aggregation | Whole-part relationship; parts can exist independently | Department and Employees |
| Composition | Strong ownership; part lifecycle is tied to the whole | Order and Order Lines |

The important distinction is lifecycle and ownership, not merely whether one class contains a reference to another. In implementation discussions, I would explain who creates, owns, and deletes the related object.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="32-what-is-the-difference-between-action-func-and-predicate-in-c"></a>
## 32. What is the difference between `Action`, `Func`, and `Predicate` in C#?

**Interview soundbite**

“They are built-in generic delegate types. `Action` represents a method that returns no value, `Func` represents a method that returns a value, and `Predicate<T>` represents a method that takes a `T` and returns a Boolean.”

```csharp
Action<string> log = message => Console.WriteLine(message);

Func<int, int, int> add = (a, b) => a + b;

Predicate<int> isEven = value => value % 2 == 0;
```

- `Action<T...>`: zero or more input parameters; return type is `void`.
- `Func<T... TResult>`: input parameters followed by a return type.
- `Predicate<T>`: accepts one `T` and returns `bool`.

They are useful for callbacks, LINQ operations, filtering, and passing behaviour as a parameter.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="33-what-are-generic-constraints-in-c"></a>
## 33. What are generic constraints in C#?

**Interview soundbite**

“Generic constraints restrict the types that can be supplied to a generic type or method. They let the compiler guarantee that the type argument supports the operations or contracts required by the implementation.”

Example:

```csharp
public interface IRepository<T> where T : class
{
    Task<T?> GetAsync(Guid id);
}
```

Common constraints include:
- `where T : class` — reference type.
- `where T : struct` — non-nullable value type.
- `where T : notnull` — non-nullable type.
- `where T : new()` — public parameterless constructor.
- `where T : SomeBaseClass` — derives from a base class.
- `where T : ISomeInterface` — implements an interface.

Multiple constraints can be combined, subject to C# constraint ordering rules. Constraints improve compile-time safety and make generic APIs more expressive.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="34-what-is-intelligent-query-processing-iqp-in-sql-server"></a>
## 34. What is Intelligent Query Processing (IQP) in SQL Server?

**Interview soundbite**

“Intelligent Query Processing is a family of SQL Server engine improvements that help queries perform better with less manual tuning. It improves how the optimizer and execution engine handle common query patterns using runtime information and smarter plan choices.”

Depending on SQL Server version and compatibility level, features include:
- Batch mode on rowstore.
- Adaptive joins.
- Memory grant feedback.
- Table variable deferred compilation.
- Scalar UDF inlining.
- Parameter Sensitive Plan optimization in supported versions.

The exact feature set depends on SQL Server version and database compatibility level. I would identify the version first, then verify which IQP features are available and whether the workload benefits from them.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="35-what-is-the-difference-between-rowstore-and-columnstore-indexes"></a>
## 35. What is the difference between rowstore and columnstore indexes?

**Interview soundbite**

“Rowstore stores data row by row and is generally suited to transactional workloads that retrieve or modify individual records. Columnstore stores data by column and is designed to scan and aggregate large volumes of data efficiently, making it useful for analytics and data warehousing.”

| Aspect | Rowstore | Columnstore |
|---|---|---|
| Storage organisation | Rows | Columns |
| Typical workload | OLTP | OLAP / analytics |
| Strength | Point lookups and selective modifications | Large scans, compression, aggregations |
| Common index forms | Clustered and nonclustered rowstore | Clustered and nonclustered columnstore |

The choice depends on workload, not simply table size. Some systems benefit from using both approaches for different access patterns.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="36-what-are-the-types-of-indexes-in-sql-server-and-how-do-you-decide-which-indexes-to-create"></a>
## 36. What are the types of indexes in SQL Server, and how do you decide which indexes to create?

**Interview soundbite**

“The main index types I consider are clustered, nonclustered, filtered, and columnstore indexes. I choose them based on the actual query workload—predicates, joins, sorting, grouping, selectivity, and write overhead—not just because a column looks important.”

**Key points**
- A table can have only one clustered index because it defines the rowstore's logical ordering.
- A nonclustered index provides an additional access path and can include columns to cover a query.
- A filtered index is useful when queries repeatedly target a well-defined subset of rows.
- Columnstore indexes are useful for analytical scans and aggregations.

**Selection process**
1. Capture representative queries and execution plans.
2. Identify expensive scans, lookups, sorts, and joins.
3. Review predicate selectivity and column cardinality.
4. Consider composite index key order based on common filters and ordering.
5. Use included columns when they help cover queries without unnecessarily widening keys.
6. Measure read improvements against insert/update/delete overhead and storage.
7. Reassess using production-like data and workload statistics.

A clustered index does not have to be based on an identity column. A stable, narrow, frequently used key is often beneficial, but the best choice depends on the workload.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="37-what-is-the-difference-between-eager-loading-and-lazy-loading-in-entity-framework"></a>
## 37. What is the difference between eager loading and lazy loading in Entity Framework?

**Interview soundbite**

“Eager loading retrieves related data as part of the initial query, typically using `Include`. Lazy loading retrieves related data only when the navigation property is accessed, if lazy loading is configured. Eager loading makes data requirements explicit; lazy loading can be convenient but may cause unexpected extra queries.”

Eager loading example:

```csharp
var orders = await dbContext.Orders
    .Include(o => o.Customer)
    .Include(o => o.Lines)
    .ToListAsync();
```

Lazy loading commonly uses proxies or another configured mechanism to load navigation properties on access.

I would be cautious with lazy loading in APIs because it can create the N+1 query problem and make database access less predictable. Projection with `Select` is often preferable when an endpoint needs a specific response shape.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="38-how-do-you-implement-eager-loading-in-entity-framework"></a>
## 38. How do you implement eager loading in Entity Framework?

**Interview soundbite**

“I use `Include` for related entities and `ThenInclude` for deeper navigation paths. If I need only a subset of fields for an API response, I prefer projecting directly into a DTO rather than materialising a large entity graph.”

Example:

```csharp
var order = await dbContext.Orders
    .Include(o => o.Customer)
    .Include(o => o.Lines)
        .ThenInclude(line => line.Product)
    .FirstOrDefaultAsync(o => o.Id == orderId);
```

For read-only use cases, I would also consider `AsNoTracking()`. I would inspect generated SQL and watch for duplicate row expansion when including multiple collections; split queries may be appropriate in some cases.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="39-how-do-you-run-entity-framework-core-migrations"></a>
## 39. How do you run Entity Framework Core migrations?

**Interview soundbite**

“I use the EF Core CLI or Package Manager Console to create and apply migrations. Migrations should be reviewed and applied through a controlled deployment process, especially in production.”

Typical EF Core CLI commands:

```bash
# Create a migration
dotnet ef migrations add AddCustomerStatus

# Apply migrations to the configured database
dotnet ef database update

# List migrations
dotnet ef migrations list

# Generate an idempotent SQL script
dotnet ef migrations script --idempotent
```

In a production pipeline, I generally prefer generating and reviewing a SQL migration script rather than allowing every application instance to modify the schema automatically at startup. The deployment process should account for backward compatibility between application versions and database changes.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="40-what-is-the-difference-between-an-audit-log-and-event-sourcing"></a>
## 40. What is the difference between an audit log and Event Sourcing?

**Interview soundbite**

“An audit log records who changed what and when, primarily for traceability and compliance. Event Sourcing uses the event stream as the source of truth for application state. An event-sourced system can provide an audit history, but an audit log alone does not make a system event-sourced.”

I would use an audit log when the requirement is to retain a record of changes. I would consider Event Sourcing when the business needs state reconstruction, historical projections, temporal behaviour, or domain events as the authoritative record of state transitions.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="41-what-is-the-relationship-between-pub-sub-the-outbox-pattern-and-event-sourcing"></a>
## 41. What is the relationship between Pub/Sub, the Outbox pattern, and Event Sourcing?

**Interview soundbite**

“They address different concerns. Pub/Sub is a messaging communication model. The Outbox pattern makes publishing reliably consistent with a local database transaction. Event Sourcing is a way to persist an aggregate's state as an event stream.”

A system can use all three:
- Event Sourcing stores domain events as the source of truth.
- An Outbox reliably records messages that must be published.
- Pub/Sub distributes those messages to interested consumers.

But they are not prerequisites for one another. A conventional relational application can use Pub/Sub and Outbox without Event Sourcing. An event-sourced application can use different mechanisms to distribute events and build projections.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="42-what-should-you-consider-when-designing-a-resilient-integration-with-a-rate-limited-third-party-api"></a>
## 42. What should you consider when designing a resilient integration with a rate-limited third-party API?

**Interview soundbite**

“I would treat the provider as an unreliable external dependency with explicit quotas. I would control concurrency and request rate, set timeouts, retry only transient failures with backoff and jitter, and use a circuit breaker for sustained failures. I would also make processing resumable and idempotent so that interruptions do not cause duplicate business updates.”

I would additionally:
- Understand per-second, concurrent, and daily quotas.
- Use a queue to smooth bursts.
- Apply per-provider or per-tenant throttling.
- Respect `Retry-After` when supplied.
- Persist progress and failed work for later retry.
- Monitor latency, throttling responses, and error rates.
- Avoid retry storms and coordinate limits across multiple application instances.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="43-how-does-dependency-injection-resolve-a-single-interface-when-multiple-implementations-are-registered"></a>
## 43. How does dependency injection resolve a single interface when multiple implementations are registered?

With the built-in .NET dependency-injection container, resolving `IEnumerable<IDiscountStrategy>` provides all registered implementations. Resolving a single, unkeyed `IDiscountStrategy` returns the last registered implementation; it does not report an ambiguity error. Relying on registration order for business selection is fragile.

For example, after these registrations:

```csharp
services.AddScoped<IDiscountStrategy, PercentageDiscount>();
services.AddScoped<IDiscountStrategy, FixedDiscount>();
services.AddScoped<IDiscountStrategy, NoDiscount>();
```

a constructor that accepts only `IDiscountStrategy` receives `NoDiscount`. A consumer that must choose among strategies based on runtime input should instead accept `IEnumerable<IDiscountStrategy>` and select by an explicit discriminator:

```csharp
public interface IDiscountStrategy
{
    string Name { get; }
    decimal Calculate(decimal orderTotal);
}

public sealed class OrderService(IEnumerable<IDiscountStrategy> strategies)
{
    private readonly IReadOnlyDictionary<string, IDiscountStrategy> _strategies =
        strategies.ToDictionary(
            strategy => strategy.Name,
            StringComparer.OrdinalIgnoreCase);

    public decimal CalculateFinalTotal(decimal orderTotal, string discountName)
    {
        if (!_strategies.TryGetValue(discountName, out var strategy))
            throw new ArgumentException(
                $"Unknown discount strategy: {discountName}",
                nameof(discountName));

        return strategy.Calculate(orderTotal);
    }
}
```

If a consumer always needs one specific implementation, use keyed services (available in .NET 8 and later) or register a separate abstraction for that role. For example:

```csharp
services.AddKeyedScoped<IDiscountStrategy, PercentageDiscount>("percentage");
services.AddKeyedScoped<IDiscountStrategy, FixedDiscount>("fixed");

public sealed class FixedPriceOrderService(
    [FromKeyedServices("fixed")] IDiscountStrategy discountStrategy)
{
}
```

Another option is an explicit factory. The factory receives all registered strategies and selects one by its discriminator:

```csharp
public interface IDiscountStrategyFactory
{
    IDiscountStrategy Get(string name);
}

public sealed class DiscountStrategyFactory(
    IEnumerable<IDiscountStrategy> strategies) : IDiscountStrategyFactory
{
    private readonly IReadOnlyDictionary<string, IDiscountStrategy> _strategies =
        strategies.ToDictionary(
            strategy => strategy.Name,
            StringComparer.OrdinalIgnoreCase);

    public IDiscountStrategy Get(string name)
    {
        if (!_strategies.TryGetValue(name, out var strategy))
            throw new ArgumentException(
                $"Unknown discount strategy: {name}",
                nameof(name));

        return strategy;
    }
}

public sealed class OrderService(IDiscountStrategyFactory strategyFactory)
{
    public decimal CalculateFinalTotal(decimal orderTotal, string discountName)
        => strategyFactory.Get(discountName).Calculate(orderTotal);
}
```

Register the strategies and factory with compatible lifetimes:

```csharp
services.AddScoped<IDiscountStrategy, PercentageDiscount>();
services.AddScoped<IDiscountStrategy, FixedDiscount>();
services.AddScoped<IDiscountStrategy, NoDiscount>();
services.AddScoped<IDiscountStrategyFactory, DiscountStrategyFactory>();
```

This keeps strategy selection out of the consumer. Use an appropriate factory lifetime if the strategies have different lifetimes; in particular, avoid having a singleton factory capture scoped strategies.

Choose a service lifetime that matches the strategy's dependencies; do not use a singleton strategy if it depends on scoped services.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="44-why-is-azure-key-vault-considered-safer-than-azure-app-configuration"></a>
## 44. Why is Azure Key Vault considered safer than Azure App Configuration?

Azure Key Vault is generally safer for secrets because it is purpose-built for protecting highly sensitive values.

| Azure App Configuration | Azure Key Vault |
|---|---|
| Stores application settings and feature flags | Stores secrets, keys, and certificates |
| Designed for frequently changing configuration | Designed for secret lifecycle and security |
| Access controlled through Azure RBAC and identity | RBAC plus additional secret permissions and isolation |
| Versioning and environment separation | Secret versioning, expiry, and rotation support |
| Configuration values can include secrets, but this is not ideal | Dedicated auditing and secret-management controls |

For example:

```text
Database password = Not stored in source code or environment configuration
Secret             = Stored in Key Vault
Application        = Gets it using its managed identity
```

Key Vault provides:

- **Fine-grained access control:** Only approved identities can read a secret.
- **Managed identity integration:** Applications authenticate without storing a username and password.
- **Audit logging:** Azure Monitor can record access to secrets.
- **Secret rotation:** Applications can retrieve the latest secret version.
- **Encryption and optional hardware-backed protection:** Secrets can be protected using managed keys or hardware security modules.

Azure App Configuration is not necessarily insecure. It is simply better suited to settings such as:

```text
API endpoint
Logging level
Feature flag
Maximum retry count
Cache duration
```

The best pattern is often to use both:

- Store normal settings in **Azure App Configuration**
- Store passwords, connection-string secrets, API keys, and certificates in **Azure Key Vault**
- Reference the Key Vault secret from **Azure App Configuration** where convenient

One important detail: App Configuration and Key Vault are two different tools. A configuration setting can contain a secret, but Azure does not automatically make that secret equally protected unless the setting is securely retrieved and access is tightly controlled.



<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="final-preparation-guidance"></a>
## Final preparation guidance

For this interview, the strongest improvement is to answer architecture questions in a consistent sequence:

1. **State the concept clearly.** Define the pattern in one or two sentences.
2. **Explain the problem it solves.** Make the trade-off explicit.
3. **Describe the design or flow.** Use a small diagram or concrete example.
4. **Explain failure handling.** Cover retries, idempotency, consistency, observability, and recovery where relevant.
5. **Relate it to actual experience honestly.** Separate what you implemented hands-on from what you understand conceptually.

Avoid using Event Sourcing, Event-Driven Architecture, Pub/Sub, Outbox, and Saga as interchangeable terms. They operate at different architectural levels. Being precise about those boundaries will make system-design answers much stronger.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>
