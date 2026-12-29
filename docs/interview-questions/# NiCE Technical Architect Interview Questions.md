# Technical Interview Questions — System Architecture and .NET
## With Interview Soundbites

Prepared from **Technical Interview on System Architecture and Dotnet.doc**.

**Important:** These answers are independently prepared technical responses. They do not use, adapt, or rely on the interviewee’s answers in the transcript. The original questions and categories are preserved. Answers are concise interview soundbites, with explanations or examples where they add value.

---

## 1. System Architecture and File Processing

### 1. Can you give me a brief overview of your architecture?

**Interview soundbite:**

“I would explain the architecture from the outside in: the user-facing application, API or gateway layer, business capabilities implemented by services, data stores, and integration or messaging layer. I would then describe the main business flow and how components communicate. For a distributed system, I would also cover service boundaries, data ownership, consistency, failure handling, security, and observability. The important thing is to explain not just the components, but why they are separated and how an end-to-end transaction moves through the system.”

**Explanation:** Connect business capabilities to components and interactions. Avoid listing technologies without explaining responsibilities and data flow.

### 2. What type of files are being submitted through the Angular frontend?

**Interview soundbite:**

“That depends on the business contract and ingestion requirements. Common formats include CSV and Excel for structured tabular data, JSON or XML for structured interchange, and PDF or other documents where document processing is required. I would validate file type, size, encoding, schema, and content on the server rather than trusting the file extension or frontend validation alone.”

### 3. What architectural pattern is used to support file-upload submission?

**Interview soundbite:**

“For large or asynchronous file processing, I would use an asynchronous ingestion pipeline, often combined with the Claim Check pattern. The frontend uploads the file to durable storage, and the application publishes a small message containing a reference and metadata rather than putting the entire file on the message broker. Downstream services retrieve the file when needed and process it asynchronously.”

**Explanation:** This avoids oversized messages and reduces pressure on the message broker. The file reference should be secured, traceable, and valid for the required processing period.

### 4. What type of architectural pattern is used in the file-upload functionality?

**Interview soundbite:**

“I would describe it as an event-driven, asynchronous processing pipeline, potentially using the Claim Check pattern for the file payload. The upload initiates a workflow; subsequent processing stages are triggered through messages or events. Each stage can validate, transform, enrich, or persist the data independently, with retries and failure handling built into the workflow.”

### 5. You mentioned the workflow service and processing logic. How does the data flow in? What is the medium of communication between the services, and how does the data reach the next service?

**Interview soundbite:**

“I would typically use a message broker such as Azure Service Bus for communication between independently deployed services. A service completes its responsibility and publishes a message or event. The broker routes it to the appropriate queue or topic subscription, and the next service consumes it. The message should carry the identifiers and metadata needed to continue processing, while larger payloads can remain in object storage. I would also include correlation IDs, idempotent processing, retries, dead-letter handling, and message versioning.”

---

## 2. Azure Service Bus — Queues, Topics, and Message Processing

### 6. Are events published on Azure Service Bus added to queues or to topics and subscriptions?

**Interview soundbite:**

“Both are supported, but they serve different communication needs. A queue is generally used for point-to-point delivery, where competing consumers process messages from the same queue and each message is handled by one consumer. A topic supports publish-subscribe: a publisher sends a message once, and multiple subscriptions can independently receive a copy, subject to their filters and rules.”

### 7. When a requirement comes in, what design criteria would you use to decide whether to use a queue or a topic?

**Interview soundbite:**

“My primary criterion is the intended delivery model. If one logical consumer should handle a command or work item, I would use a queue. If multiple independent consumers need to react to the same event, I would use a topic with separate subscriptions. I would also consider independent retry and dead-letter handling, filtering, ordering, throughput, and how easily new subscribers may be added.”

**Explanation:** A command expresses an intention for a particular handler to perform work. An event announces something that has already happened and may be relevant to several subscribers.

Queues are intended for commands or work items that are ACTED upon by a single logical consumer, while topics and subscriptions are intended for events that are REACTED to by multiple independent consumers.

Conceptually, a queue represents work to be processed, whereas a topic represents an event that may trigger reactions from several systems.

### 8. Can we add multiple consumers to a queue?

**Interview soundbite:**

“Yes. A queue can have multiple competing consumer instances. Azure Service Bus distributes messages among them so that a message is normally locked and processed by one consumer at a time. This is a common way to scale processing horizontally. I would make the consumer idempotent because a message can be delivered again if processing or message completion fails.”

**Explanation:** Multiple consumer instances do not mean every consumer receives every message. If every independent consumer needs a copy, use a topic with separate subscriptions.

### 9. When writing a service that receives messages from a subscription, how do you control message processing?

**Interview soundbite:**

“I would control it through the receiver configuration and the consumer’s processing model. Important settings include maximum concurrent calls, prefetch count, lock duration, and settlement mode. I would complete a message after successful processing, allow retry for recoverable failures, and dead-letter messages that cannot be processed. The concurrency level should be calibrated against downstream capacity and resource limits.”

### 10. If ten messages arrive at the same time, are all ten processed at once or one at a time? How does that work?

**Interview soundbite:**

“That depends on the consumer configuration, not simply on how many messages arrive. With a concurrency limit of one, the consumer processes messages sequentially. With a higher limit, it can process multiple messages concurrently, subject to available resources and message-lock constraints. I would choose the limit based on processing cost, ordering requirements, and the capacity of downstream dependencies such as databases and APIs.”

### 11. For a topic subscription, if a producer publishes ten events, can the consumer process those events in parallel, or will it consume them one after another? How would you decide?

**Interview soundbite:**

“A topic subscription can also process messages concurrently. The subscription receives its own copy of matching messages, and the consumer’s maximum concurrency setting determines how many can be processed in parallel. I would use parallel processing when events are independent and ordering is not essential. If events for the same business entity must be processed in order, I would consider sessions or another partitioning strategy and ensure concurrency does not violate that ordering.”

**Explanation:** Parallelism is a consumer-side processing choice. Azure Service Bus sessions can provide ordered processing for related messages when configured and used appropriately.

---

## 3. REST APIs and Authentication

### 12. Suppose you are building a RESTful API. What criteria would you consider when designing it?

**Interview soundbite:**

“I would start with resource-oriented design: identify the resources and represent them through consistent URIs. I would use HTTP methods according to their semantics—GET to retrieve, POST to create or initiate processing, PUT to replace, PATCH to partially update, and DELETE to remove. I would also define appropriate status codes, request and response models, validation, and consistent error responses. Beyond that, I would consider statelessness, idempotency, pagination, filtering, versioning, authentication, authorization, rate limiting, and API documentation.”

**Explanation:** REST is an architectural style, not just an API that uses HTTP. The design should make resource semantics and the contract predictable for consumers.

### 13. If an API needs to support different authentication types, such as certificate-based authentication and OAuth-based authentication, how would you design it? *(The interviewer asked for the design approach, not implementation-level details.)*

**Interview soundbite:**

“I would separate authentication mechanisms from the API’s authorization and business logic. First, I would identify the client types and trust requirements. For certificate-based authentication, mutual TLS can authenticate the calling client at the transport layer. For OAuth-based access, the API can validate an access token issued by a trusted authorization server. Both mechanisms should establish a trusted caller identity, which is then mapped to permissions and policies. I would enforce HTTPS, certificate validation and rotation, token issuer and audience validation, and consistent authorization policies.”

**Explanation:** OAuth 2.0 is an authorization framework. OpenID Connect adds an identity layer for user authentication. The appropriate flow depends on whether the caller is a user-facing application, a service, or another type of client.

### 14. What authentication/authorization flow would you use for a user logging in through the UI?

**Interview soundbite:**

“For a modern web application, I would normally use OpenID Connect on top of OAuth 2.0 with a trusted identity provider. The user is redirected to the identity provider and authenticates there. The application completes the configured flow and obtains the appropriate tokens. The access token is presented to the backend API, which validates it and applies authorization based on the user’s claims and the application’s permissions.”

**Explanation:** For browser-based applications, the Authorization Code flow with PKCE is generally preferred. Token handling should follow security guidance for the application type; a backend-for-frontend can be appropriate where tokens should not be exposed to browser JavaScript.

### 15. What is the difference between the authentication flow used for UI user interaction and OAuth flows used for API services? Which flow should be used in each case?

**Interview soundbite:**

“For a user signing in interactively, I would use OpenID Connect so the application can authenticate the user and obtain identity information, typically through the Authorization Code flow with PKCE. For service-to-service communication where there is no user present, I would generally use the OAuth 2.0 Client Credentials flow. The key distinction is whether the application is acting on behalf of a user or acting as itself. I would select the flow based on the client type and required trust boundary.”

**Explanation:** OAuth 2.0 is primarily about delegated or application authorization; OpenID Connect provides standardized user authentication and identity claims.

### 16. Suppose you receive a valid JWT. After establishing that the token is valid, how do you determine which user the token belongs to—for example, whether it belongs to Sunil or Diana?

**Interview soundbite:**

“After validating the token’s signature and standard claims, I would identify the principal using its subject or user identifier claim. Depending on the identity provider, this could be `sub`, or a provider-specific stable identifier such as `oid`. I would map that trusted identifier to the corresponding user record in our application. I would not identify a user based on an unverified display name or email address alone.”

**Explanation:** A valid signature establishes that the token was issued by a trusted issuer and has not been altered; identity claims establish the subject represented by the token.

### 17. What do you use to validate or correlate the user represented by a token with a user in the system?

**Interview soundbite:**

“I would use a stable, issuer-scoped identifier from a validated token, commonly the `sub` claim or the identity provider’s immutable user/object ID. The application would maintain a mapping between that external identity and its internal user record. I would also validate issuer and audience, and avoid relying on mutable attributes such as display name. If the application supports multiple identity providers or tenants, the issuer and tenant context should be part of the identity mapping.”

### 18. What claims are present in the token?

**Interview soundbite:**

“Common JWT claims include `iss` for issuer, `sub` for subject, `aud` for audience, `exp` for expiry, `nbf` for not-before time, `iat` for issue time, and `jti` for token identifier. Depending on the identity provider and token purpose, there may also be claims such as tenant ID, client ID, scopes, roles, and user-specific identifiers. I would inspect the token contract rather than assume every provider emits the same claims.”

**Explanation:** Exact claims vary by provider and by whether the token is an ID token or an access token. An API should validate access tokens intended for that API, not treat an ID token as an API access token.

---

## 4. Security

### 19. How do you ensure that data is stored securely at rest?

**Interview soundbite:**

“I would apply encryption at rest using the capabilities of the storage platform—for example, database encryption, encrypted disks, or storage-service encryption. For sensitive fields that require an additional protection layer, I would use application-level or field-level encryption. Encryption keys should be stored and managed separately using a key-management service or HSM, with strict access control, rotation, and auditing. I would also enforce least-privilege access, secure backups, and appropriate data-retention policies.”

**Explanation:** Encryption at rest protects stored data, but it should be combined with access controls, key protection, auditing, and secure backup practices.

### 20. Once data arrives in the system, how do you save it securely, regardless of whether it is stored in a database, a file, or another type of storage?

**Interview soundbite:**

“I would classify the data first and identify what needs protection. Data should be encrypted in transit using TLS and encrypted at rest using the storage platform or application-level encryption where appropriate. Secrets and encryption keys must not be stored alongside the protected data; they should be held in a managed secret or key vault. I would also apply least-privilege permissions, avoid logging sensitive values, audit access, and ensure temporary files and backups receive the same protection.”

**Explanation:** Hashing and encryption are different. Hashing is generally one-way and is suitable for integrity checks or password verification with an appropriate password-hashing algorithm; encryption is reversible when the key is available and is used when the original value must be recovered.

---

## 5. Performance Diagnosis and Troubleshooting

### 21. In a production web application or API with multiple service calls—UI, APIs, and backend microservices—some users report that certain functionality takes a long time to process or respond. What would your approach be to diagnose the performance issue?

**Interview soundbite:**

“I would first establish the scope and impact: which operations are slow, when the issue started, and whether it affects all users or only a subset. Then I would use observability data—distributed traces, application logs, metrics, and dependency telemetry—to follow a request end to end. I would identify the slowest span or dependency and investigate likely causes such as database queries, network calls, resource saturation, lock contention, inefficient code, or recent deployments. Once the root cause is established, I would validate the fix with measurements and monitor the result.”

**Explanation:** Distributed tracing helps identify where time is spent across service boundaries. Metrics such as throughput, error rate, and latency percentiles (P50, P95, and P99) help quantify the problem.

### 22. If only a limited set of users is experiencing the performance problem, what would you investigate?

**Interview soundbite:**

“I would compare affected and unaffected users to identify what is different. I would look at tenant, roles and permissions, data volume, geographic location, client or browser, feature usage, and the specific records or operations involved. I would correlate their requests using trace and user or tenant context, while ensuring sensitive information is not exposed in telemetry. This helps determine whether the issue is data-specific, configuration-specific, authorization-related, or caused by a particular execution path.”

---

## 6. .NET and C# Fundamentals

### 23. In .NET Framework, what is the responsibility or functionality of JIT?

**Interview soundbite:**

“JIT stands for Just-In-Time compilation. .NET languages are generally compiled into Intermediate Language, or IL, which is stored in assemblies. At runtime, the JIT compiler compiles the required IL methods into native machine code for the target environment. The resulting native code can then be executed by the processor. JIT compilation allows the runtime to generate machine code suited to the execution environment and apply runtime optimizations.”

**Explanation:** JIT compilation is distinct from the earlier compilation of source code into IL. Modern .NET also supports options such as ReadyToRun and Native AOT, which can change how much compilation happens at runtime.

### 24. What are delegates, and where can they be used effectively?

**Interview soundbite:**

“A delegate is a type-safe reference to a method. It allows a method to be passed as a parameter, stored, or invoked later. Delegates are useful for callbacks, event handling, and defining pluggable behavior. .NET provides common generic delegate types: `Action` for methods that do not return a value, `Func` for methods that return a value, and `Predicate<T>` for methods that return a Boolean.”

**Explanation:** Delegates are the foundation for events and are also used extensively by LINQ and callback-based APIs.

### 25. What is the difference between `IEnumerable` and `IQueryable`?

**Interview soundbite:**

“`IEnumerable<T>` represents a sequence that can be enumerated, with operations generally executed in the application process. `IQueryable<T>` extends that idea with an expression tree and a query provider, allowing query operations to be translated for an underlying data source, such as SQL. With an ORM, an `IQueryable` can translate filters and projections into a database query, whereas materializing the results or switching to `IEnumerable` generally means subsequent operations run in memory.”

**Explanation:** Both can use deferred execution. The important distinction is that `IQueryable` can allow the provider to translate the expression, while `IEnumerable` represents in-process enumeration. Calling `ToList()` materializes the query.

---

## 7. Asynchronous Programming

### 26. Consider an `async` method that calls two other asynchronous methods, Method A and Method B, using `await` on each. Will Method A and Method B execute synchronously or asynchronously? What is their execution pattern?

**Interview soundbite:**

“If the code is `await MethodAAsync(); await MethodBAsync();`, the calls are awaited sequentially. Method A is invoked first. If it has not completed, the current async method yields control to its caller while the operation continues. Once Method A completes, execution resumes and Method B is invoked and awaited. They are asynchronous operations, but they are not running concurrently in this code. If they are independent and I want concurrency, I can start both tasks first and then await `Task.WhenAll`.”

**Example:**

```csharp
// Sequential
var a = await MethodAAsync();
var b = await MethodBAsync();

// Concurrent, when the operations are independent
var taskA = MethodAAsync();
var taskB = MethodBAsync();

await Task.WhenAll(taskA, taskB);
var a = await taskA;
var b = await taskB;
```

### 27. What happens if `await` is not used when calling an asynchronous method?

**Interview soundbite:**

“The asynchronous method is still invoked and returns a `Task` or `Task<T>`, but the caller does not wait for its completion. Execution continues to the next statement. If the task is not retained or observed, exceptions may go unobserved by that caller, and the caller may finish before the operation completes. I would avoid treating this as a general fire-and-forget technique. If background execution is required, I would use a managed background-processing mechanism with proper lifetime, logging, retry, and failure handling.”

**Explanation:** Omitting `await` does not make an operation faster or guarantee that it will complete. In ASP.NET Core, do not start untracked background work that depends on request-scoped services.

### 28. What advantage do we get by using `await`?

**Interview soundbite:**

“`await` allows asynchronous code to be written in a sequential, readable style without blocking the current thread while an awaited operation is incomplete. For I/O-bound work, such as database or HTTP calls, the thread can return to the thread pool and serve other work. When the operation completes, the method resumes. This improves scalability because threads are not unnecessarily occupied while waiting for I/O.”

**Explanation:** `async` and `await` do not automatically make CPU-bound work faster or create a new thread. Their main benefit is efficient handling of asynchronous operations, especially I/O-bound work.

---

## 8. Design Patterns

### 29. What design patterns have you used? Can you explain any one of them?

**Interview soundbite:**

“One pattern I can explain is the Strategy pattern. It defines a family of interchangeable algorithms or behaviors behind a common interface. The client or context uses the abstraction rather than being tightly coupled to a specific implementation. At runtime, the appropriate strategy can be selected based on the business context. This is useful when behavior varies by type, status, configuration, or business rule, and it avoids large conditional blocks while keeping each behavior independently testable.”

**Explanation:** Other commonly used patterns include Factory, Adapter, Decorator, Mediator, and Singleton. When discussing a pattern, explain the problem it solves, its main participants, and why it is preferable to a simpler alternative.

### 30. What are the components involved in the Strategy pattern?

**Interview soundbite:**

“The main components are the Strategy interface, concrete strategy implementations, and the Context. The interface defines the common operation; each concrete strategy implements a different algorithm or behavior; and the Context delegates the work to the selected strategy. The strategy can be supplied through dependency injection or selected at runtime using a factory or resolver. This keeps the Context independent of the concrete implementations.”

**Explanation:**

- **Strategy interface:** Defines the common contract.
- **Concrete strategies:** Implement different variations of the behavior.
- **Context:** Uses the selected strategy without depending on its concrete type.
- **Selection or composition mechanism:** Chooses and supplies the appropriate strategy, often through dependency injection or a factory.

---

## Quick Revision Notes

| Topic | Key points to remember |
|---|---|
| File ingestion | Asynchronous pipeline, Claim Check, durable object storage |
| Messaging | Queue = competing consumers; topic = publish-subscribe |
| Message processing | Concurrency, prefetch, settlement, retries, dead-lettering, idempotency |
| REST API | Resources, HTTP semantics, status codes, statelessness, idempotency |
| Authentication | OIDC for user authentication; OAuth access tokens for API authorization |
| JWT | Validate signature, issuer, audience, expiry; use stable identity claims |
| Security at rest | Encryption, key vault, least privilege, auditing, secure backups |
| Performance | End-to-end tracing, metrics, logs, dependency analysis, latency percentiles |
| JIT | IL is compiled into native machine code at runtime |
| Delegates | Type-safe method references; `Action`, `Func`, `Predicate<T>` |
| LINQ | `IEnumerable` for in-process enumeration; `IQueryable` for provider-translated queries |
| Async/await | Await sequentially; use `Task.WhenAll` for independent concurrent tasks |
| Strategy | Common interface, concrete strategies, context, runtime selection |

---

*Source questions: User-provided interview transcript, “Technical Interview on System Architecture and Dotnet.doc”.*
*Answer preparation: Independent technical explanations based on general .NET, distributed-systems, API, and security concepts. The interviewee’s transcript answers were not used.*
