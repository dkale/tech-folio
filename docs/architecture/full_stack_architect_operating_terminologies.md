# Operating Terminologies Every Full-Stack Software Engineer Should Know

For a Full-Stack Software Engineer, particularly at Senior Developer,
Technical Lead, or Solution Architect level, understanding how software
operates in a production environment is just as important as knowing how
to develop it.

There is a broad set of terminologies covering **application runtime,
infrastructure, deployment, DevOps, monitoring, performance,
reliability, scalability, security, and incident management.**

I would divide these into 12 categories.

I'll also distinguish between: - **Essential for interviews:** You
should be able to explain the concept, its purpose, and give a practical
example. - **Important:** You should understand the concept and know
when it applies. - **Advanced:** Particularly useful for senior
engineers, technical leads, and architects.

<a id="table-of-contents"></a>
## Table of Contents

- [Application Runtime & Execution](#application-runtime-execution)
- [Application Availability & Reliability](#application-availability-reliability)
- [Performance & Scalability](#performance-scalability)
- [Deployment & Release Management](#deployment-release-management)
- [Monitoring, Logging & Observability](#monitoring-logging-observability)
    - [Logs](#logs)
    - [Metrics](#metrics)
    - [Traces](#traces)
- [Incident & Problem Management](#incident-problem-management)
- [Networking & Communication](#networking-communication)
- [Distributed Systems & Microservices Operations](#distributed-systems-microservices-operations)
- [Database & Storage Operations](#database-storage-operations)
- [Security & Access Management](#security-access-management)
- [Infrastructure, Containers & Cloud Operations](#infrastructure-containers-cloud-operations)
- [Frontend & User Experience Operations](#frontend-user-experience-operations)
- [The most important terminologies for interviews](#important-terminologies-for-interviews)
    - [PRIORITY 1 - MUST KNOW](#priority-1-must-know)
    - [PRIORITY 2 - SHOULD KNOW](#priority-2-should-know)
    - [PRIORITY 3 - ADVANCED / ARCHITECT LEVEL](#priority-3-advanced-architect-level)
- [Important interview comparisons](#important-interview-comparisons)
- [A practical production scenario to connect everything](#practical-production-scenario)
    - [Example: Production request lifecycle](#production-request-lifecycle)
- [My recommendation: How to study these](#study-recommendation)
    - [Production Engineering Learning Roadmap](#production-engineering-learning-roadmap)

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="application-runtime-execution"></a>
# 1. Application Runtime & Execution

These terminologies describe how an application executes and operates.

| Terminology | Explanation |
|---|---|
| Runtime | Environment in which an application executes, e.g., .NET Runtime, Node.js Runtime. |
| Process | An instance of a running application with its own memory space. |
| Thread | Unit of execution within a process. |
| Multithreading | Running multiple threads concurrently within a process. |
| Concurrency | Handling multiple operations during overlapping periods. |
| Parallelism | Executing multiple operations simultaneously. |
| Asynchronous Processing | Executing operations without blocking the calling thread while waiting. |
| Blocking vs Non-blocking | Whether an operation prevents the current execution thread from doing other work. |
| Thread Pool | Collection of reusable threads for executing work. |
| Garbage Collection (GC) | Automatic memory management and reclamation of unused objects. |
| Memory Leak | Memory allocated but not released or made available for reuse when no longer needed. |
| Resource Management | Managing resources such as memory, connections, file handles and threads. |
| Graceful Shutdown | Allowing an application to finish ongoing operations before terminating. |
| Cold Start | Delay caused by initializing an application or service from an inactive state. |
| Warm-up | Pre-initializing application resources to reduce initial request latency. |

**Essential for interviews:** Concurrency vs Parallelism, Process vs
Thread, Async vs Multithreading, Thread Pool, Garbage Collection.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="application-availability-reliability"></a>
# 2. Application Availability & Reliability

These concepts describe whether an application is operational and
dependable.

| Terminology | Explanation |
|---|---|
| Availability | Percentage of time a system is operational and accessible. |
| Reliability | Ability of a system to operate correctly over a period of time. |
| Fault Tolerance | Ability to continue operating despite component failures. |
| Resilience | Ability to withstand failures and recover from them. |
| High Availability (HA) | Architecture designed to minimize downtime. |
| Single Point of Failure (SPOF) | A component whose failure can bring down the entire system. |
| Redundancy | Having duplicate components to avoid service interruption. |
| Failover | Switching to a backup component when the primary fails. |
| Failback | Returning operations to the original primary component. |
| Disaster Recovery (DR) | Processes and infrastructure to recover from major failures. |
| Business Continuity | Ensuring critical business operations continue during disruptions. |
| Graceful Degradation | Maintaining essential functionality when some components fail. |
| Self-healing | Automatically detecting and recovering from certain failures. |
| Health Check | Endpoint or mechanism that reports application health. |
| Liveness Probe | Determines whether an application is alive and should continue running. |
| Readiness Probe | Determines whether an application is ready to receive traffic. |

**Essential for interviews:** High Availability, Fault Tolerance,
Resilience, Failover, SPOF, Health Checks, Graceful Degradation.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="performance-scalability"></a>
# 3. Performance & Scalability

These are particularly important for backend, frontend, APIs, databases
and distributed systems.

| Terminology | Explanation |
|---|---|
| Scalability | Ability to handle increasing workloads by adding resources. |
| Vertical Scaling (Scale Up) | Increasing resources of an existing machine, such as CPU and RAM. |
| Horizontal Scaling (Scale Out) | Adding more machines or instances to handle workloads. |
| Elasticity | Automatically adjusting resources based on workload demand. |
| Throughput | Number of operations or requests processed per unit of time. |
| Latency | Time taken to complete an operation or respond to a request. |
| Response Time | Total time experienced by a client waiting for a response. |
| Bottleneck | Component limiting the overall system performance. |
| Load | Amount of work being handled by a system. |
| Load Testing | Testing system performance under expected workload. |
| Stress Testing | Testing system beyond its expected capacity. |
| Spike Testing | Testing sudden and extreme increases in workload. |
| Soak Testing | Testing sustained workloads over an extended period. |
| Capacity Planning | Estimating resources needed to handle future workloads. |
| Caching | Storing frequently accessed data for faster retrieval. |
| Connection Pooling | Reusing established connections rather than creating new ones for every operation. |
| Rate Limiting | Restricting the number of requests a client can make within a specified period. |
| Throttling | Controlling or slowing down incoming requests or processing rates. |
| Backpressure | Mechanism to prevent downstream consumers from being overwhelmed. |
| Load Balancing | Distributing incoming requests across multiple instances. |

**Essential for interviews:** Horizontal vs Vertical Scaling, Throughput
vs Latency, Load Balancing, Caching, Rate Limiting, Backpressure,
Capacity Planning.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="deployment-release-management"></a>
# 4. Deployment & Release Management

These concepts describe how software moves from development into
production.

| Terminology | Explanation |
|---|---|
| Build | Converting source code into deployable artifacts. |
| Artifact | Output of a build, such as a DLL, executable, container image or package. |
| Deployment | Installing or releasing application components into an environment. |
| Release | Making a software version or functionality available to users. |
| CI (Continuous Integration) | Frequently integrating code changes with automated builds and tests. |
| CD (Continuous Delivery) | Keeping software ready for release through automated pipelines. |
| Continuous Deployment | Automatically deploying qualifying changes to production. |
| Deployment Pipeline | Automated sequence of build, test and deployment activities. |
| Blue-Green Deployment | Maintaining two environments and switching traffic from one to the other. |
| Canary Deployment | Gradually releasing changes to a small percentage of users. |
| Rolling Deployment | Gradually replacing old instances with new instances. |
| Recreate Deployment | Stopping existing instances before deploying new ones. |
| Rollback | Reverting to a previous application version. |
| Roll-forward | Fixing an issue by deploying a newer version rather than reverting. |
| Feature Flag | Enabling or disabling functionality without deploying new code. |
| Infrastructure as Code (IaC) | Managing infrastructure through version-controlled configuration. |
| Configuration Management | Managing environment-specific application configurations. |
| Environment Promotion | Moving an artifact through Dev, QA, Staging and Production. |
| Immutable Infrastructure | Replacing infrastructure instances rather than modifying them in place. |

**Essential for interviews:** CI/CD, Blue-Green Deployment, Canary
Deployment, Rolling Deployment, Rollback, Feature Flags, IaC.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="monitoring-logging-observability"></a>
# 5. Monitoring, Logging & Observability

These are essential for diagnosing issues in production.

| Terminology | Explanation |
|---|---|
| Logging | Recording application events and messages. |
| Monitoring | Continuously checking application and infrastructure health. |
| Observability | Ability to understand internal system behavior through its outputs. |
| Metrics | Numerical measurements such as CPU usage, memory, request count and latency. |
| Tracing | Tracking an individual request across multiple services. |
| Distributed Tracing | Tracing requests across distributed microservices. |
| Structured Logging | Logging data in a machine-readable format, typically JSON. |
| Correlation ID | Identifier used to associate related operations across components. |
| Trace ID | Identifier representing an end-to-end distributed trace. |
| Span | Individual operation within a distributed trace. |
| Dashboard | Visual representation of system metrics and health. |
| Alerting | Notifying relevant people or systems when predefined conditions occur. |
| Telemetry | Data collected from an application about its behavior and performance. |
| Log Aggregation | Centralizing logs from multiple application instances. |
| APM | Application Performance Monitoring. |
| Profiling | Analyzing resource consumption and execution behavior. |

**Three pillars of observability:**

<a id="logs"></a>
### Logs

**What happened?**

Example: Payment processing failed due to a timeout.

<a id="metrics"></a>
### Metrics

**How is the system performing?**

Example: API P95 latency increased to 2 seconds.

<a id="traces"></a>
### Traces

**Where did the request spend its time?**

Example: API → Service A → Service B → Database.

**Essential for interviews:** Logging vs Monitoring vs Observability,
Metrics, Distributed Tracing, Correlation ID, APM, P95/P99 Latency.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="incident-problem-management"></a>
# 6. Incident & Problem Management

These concepts are frequently discussed in production-support and DevOps
interviews.

| Terminology | Explanation |
|---|---|
| Incident | Unexpected disruption or degradation of a service. |
| Problem | Underlying cause of one or more incidents. |
| Root Cause Analysis (RCA) | Identifying the fundamental reason behind a failure. |
| Postmortem | Documented analysis of an incident, its impact and corrective actions. |
| MTTR | Mean Time to Recovery/Repair/Resolve, depending on organizational definition. |
| MTTD | Mean Time to Detect an incident. |
| MTBF | Mean Time Between Failures. |
| Runbook | Documented operational procedures for handling known scenarios. |
| Playbook | Prescribed steps for handling an incident or operational situation. |
| Escalation | Transferring an issue to a higher level of support or authority. |
| On-call | Engineer responsible for responding to incidents during assigned periods. |
| Severity (SEV) | Classification of incident impact and urgency. |
| SLA | Service Level Agreement. |
| SLO | Service Level Objective. |
| SLI | Service Level Indicator. |
| Error Budget | Acceptable amount of unreliability within an SLO. |
| Blameless Postmortem | Incident analysis focused on system improvements rather than individual blame. |

**Essential for interviews:** Incident vs Problem, RCA, MTTR, MTTD, SLA
vs SLO vs SLI, Error Budget.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="networking-communication"></a>
# 7. Networking & Communication

A full-stack developer should understand how requests travel from the
browser to backend services and external systems.

| Terminology | Explanation |
|---|---|
| DNS | Resolves domain names to IP addresses. |
| TCP | Reliable, connection-oriented transport protocol. |
| UDP | Connectionless transport protocol. |
| HTTP | Application-layer protocol for web communication. |
| HTTPS | HTTP secured using TLS. |
| TLS/SSL | Protocols used to encrypt communication. |
| Reverse Proxy | Receives client requests and forwards them to backend servers. |
| Forward Proxy | Acts on behalf of clients when accessing external services. |
| API Gateway | Central entry point for API requests, often handling routing, authentication and rate limiting. |
| Load Balancer | Distributes traffic across multiple backend instances. |
| CDN | Content Delivery Network that serves content from geographically distributed locations. |
| WebSocket | Persistent, bidirectional communication channel. |
| CORS | Browser security mechanism controlling cross-origin requests. |
| NAT | Network Address Translation. |
| Firewall | Controls network traffic based on security rules. |
| Port | Logical communication endpoint on a machine. |
| Ingress | Entry point for external traffic into a network or cluster. |
| Egress | Outbound traffic leaving a network or environment. |
| Service Discovery | Mechanism for services to locate other services dynamically. |

**Essential for interviews:** DNS, TCP vs UDP, HTTP vs HTTPS, Reverse
Proxy vs API Gateway vs Load Balancer, CDN, CORS, TLS.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="distributed-systems-microservices-operations"></a>
# 8. Distributed Systems & Microservices Operations

Especially important for enterprise-level full-stack applications.

| Terminology | Explanation |
|---|---|
| Distributed System | System whose components run across multiple machines or processes. |
| Microservices | Architecture consisting of independently deployable services. |
| Service Discovery | Finding service instances dynamically. |
| Message Broker | Infrastructure facilitating asynchronous communication. |
| Message Queue | Communication mechanism for storing and delivering messages. |
| Pub/Sub | Publishers send messages to topics consumed by subscribers. |
| Eventual Consistency | Data becomes consistent across distributed components over time. |
| Idempotency | Repeated execution of an operation produces the same intended result. |
| Retry Mechanism | Re-executing failed operations. |
| Exponential Backoff | Increasing retry intervals after successive failures. |
| Circuit Breaker | Preventing repeated calls to an unhealthy dependency. |
| Bulkhead Pattern | Isolating resources to prevent one failure from affecting the entire system. |
| Dead Letter Queue (DLQ) | Stores messages that cannot be successfully processed. |
| Saga Pattern | Managing distributed transactions through a sequence of local transactions and compensating actions. |
| Transactional Outbox | Reliably publishing events alongside database transactions. |
| Eventual Delivery | Ensuring messages are eventually delivered, subject to system guarantees and recovery. |
| At-least-once Delivery | Messages may be delivered more than once. |
| At-most-once Delivery | Messages are delivered zero or one time. |
| Exactly-once Semantics | Guaranteeing a defined processing effect exactly once, often through transactional or deduplication mechanisms. |

**Essential for interviews:** Circuit Breaker, Retry with Exponential
Backoff, Idempotency, DLQ, Eventual Consistency, Saga, Transactional
Outbox.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="database-storage-operations"></a>
# 9. Database & Storage Operations

| Terminology | Explanation |
|---|---|
| Connection Pooling | Reusing database connections. |
| Connection Timeout | Maximum time allowed to establish a connection. |
| Query Timeout | Maximum time allowed for a query to execute. |
| Indexing | Improving query performance through data structures. |
| Replication | Maintaining copies of data across database instances. |
| Sharding | Distributing data across multiple database nodes. |
| Partitioning | Dividing a dataset into smaller logical or physical sections. |
| Read Replica | Database replica primarily used for read operations. |
| Backup | Copy of data maintained for recovery. |
| Point-in-Time Recovery (PITR) | Restoring a database to a specific historical point. |
| Data Retention | Rules governing how long data is stored. |
| Data Archival | Moving older or infrequently accessed data to long-term storage. |
| Cache Invalidation | Removing or updating stale cached data. |
| Write-through Cache | Writes are propagated to the underlying storage as part of the write operation. |
| Write-back Cache | Writes are initially stored in cache and propagated to persistent storage later. |

**Essential for interviews:** Connection Pooling, Replication, Sharding,
Partitioning, Read Replicas, Backup vs PITR, Cache Invalidation.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="security-access-management"></a>
# 10. Security & Access Management

| Terminology | Explanation |
|---|---|
| Authentication | Establishing who a user or system is. |
| Authorization | Determining what an authenticated identity can access. |
| RBAC | Role-Based Access Control. |
| ABAC | Attribute-Based Access Control. |
| OAuth 2.0 | Authorization framework for delegated access. |
| OpenID Connect (OIDC) | Identity layer built on OAuth 2.0. |
| JWT | JSON Web Token used to represent claims. |
| Secret Management | Securely storing API keys, passwords and credentials. |
| Encryption at Rest | Encrypting stored data. |
| Encryption in Transit | Encrypting data while being transmitted. |
| Least Privilege | Giving identities only the permissions they require. |
| Zero Trust | Security approach that does not automatically trust users or systems based on network location. |
| WAF | Web Application Firewall. |
| CSRF | Cross-Site Request Forgery. |
| XSS | Cross-Site Scripting. |
| SQL Injection | Exploiting unsafe SQL query construction. |
| Security Patch | Update addressing known security vulnerabilities. |

**Essential for interviews:** Authentication vs Authorization, OAuth vs
OIDC, JWT, RBAC, Least Privilege, Encryption at Rest vs Transit, XSS,
CSRF, SQL Injection.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="infrastructure-containers-cloud-operations"></a>
# 11. Infrastructure, Containers & Cloud Operations

| Terminology | Explanation |
|---|---|
| Virtual Machine (VM) | Virtualized computer running its own operating system. |
| Container | Isolated application execution environment sharing the host OS kernel. |
| Docker | Platform for building and running containers. |
| Kubernetes | Container orchestration platform. |
| Container Orchestration | Managing container deployment, scaling, networking and lifecycle. |
| Pod | Smallest deployable unit in Kubernetes. |
| Cluster | Collection of machines or nodes working together. |
| Node | Machine participating in a cluster. |
| Auto Scaling | Automatically adjusting compute capacity. |
| Serverless | Cloud execution model where infrastructure management is abstracted from developers. |
| FaaS | Function as a Service. |
| PaaS | Platform as a Service. |
| IaaS | Infrastructure as a Service. |
| SaaS | Software as a Service. |
| Multi-tenancy | Multiple customers sharing an application or infrastructure. |
| Resource Quotas | Limits on resource consumption. |
| Secrets and ConfigMaps | Kubernetes mechanisms for managing sensitive and non-sensitive configuration. |
| Service Mesh | Infrastructure layer managing service-to-service communication. |
| Sidecar | Auxiliary container running alongside an application container. |

**Essential for interviews:** VM vs Container, Docker, Kubernetes, Auto
Scaling, IaaS vs PaaS vs SaaS, Serverless, Multi-tenancy.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="frontend-user-experience-operations"></a>
# 12. Frontend & User Experience Operations

Operational knowledge is not restricted to backend services. Frontend
applications also have production-related concerns.

| Terminology | Explanation |
|---|---|
| SSR | Server-Side Rendering. |
| CSR | Client-Side Rendering. |
| SSG | Static Site Generation. |
| Hydration | Attaching client-side behavior to server-rendered HTML. |
| Lazy Loading | Loading resources only when needed. |
| Code Splitting | Dividing application bundles into smaller chunks. |
| Tree Shaking | Removing unused code during bundling. |
| Minification | Reducing file size by removing unnecessary characters. |
| Bundling | Combining application resources into deployable files. |
| CDN Caching | Serving cached frontend assets from distributed locations. |
| Cache Busting | Changing asset identifiers to prevent stale cached resources from being used. |
| Service Worker | Browser script enabling background capabilities and offline support. |
| PWA | Progressive Web Application. |
| Core Web Vitals | Google's metrics for measuring user experience and web performance. |
| FCP | First Contentful Paint. |
| LCP | Largest Contentful Paint. |
| CLS | Cumulative Layout Shift. |
| INP | Interaction to Next Paint. |
| RUM | Real User Monitoring. |
| Synthetic Monitoring | Automated testing of user journeys from simulated environments. |

**Essential for interviews:** SSR vs CSR, Lazy Loading, Code Splitting,
CDN, Core Web Vitals, RUM.

------------------------------------------------------------------------

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="important-terminologies-for-interviews"></a>
# 13. The most important terminologies for interviews

Although all the above are useful, I would not recommend trying to
memorize everything equally.

For a Senior Full-Stack Engineer / Technical Lead interview, these are
the concepts I would prioritize.

<a id="priority-1-must-know"></a>
## PRIORITY 1 --- MUST KNOW

These are concepts you should be able to explain confidently, with
practical examples and architectural implications.

| Concept | What you should be able to explain |
|---|---|
| Scalability | Horizontal vs vertical scaling |
| Availability | HA, fault tolerance, SPOF, failover |
| Performance | Throughput, latency, P95/P99 |
| Load Balancing | Algorithms and distribution strategies |
| Caching | Cache strategies and invalidation |
| CI/CD | Build, test, deploy, release |
| Deployment | Blue-green, canary, rolling |
| Observability | Logs, metrics, traces |
| Reliability | Retry, circuit breaker, bulkhead |
| Distributed Systems | Idempotency, eventual consistency, DLQ |
| Networking | DNS, TCP, HTTP, TLS, reverse proxy |
| Security | Authentication, authorization, OAuth, JWT |
| Database | Replication, indexing, connection pooling |
| Incident Management | RCA, MTTR, SLA/SLO/SLI |
| Containers | Docker, Kubernetes, orchestration |

<a id="priority-2-should-know"></a>
## PRIORITY 2 --- SHOULD KNOW

-   Graceful Shutdown
-   Graceful Degradation
-   Backpressure
-   Rate Limiting vs Throttling
-   Service Discovery
-   Transactional Outbox
-   Saga Pattern
-   Disaster Recovery
-   RTO and RPO
-   Infrastructure as Code
-   Feature Flags
-   Auto Scaling
-   Secrets Management
-   Distributed Tracing
-   Error Budgets

<a id="priority-3-advanced-architect-level"></a>
## PRIORITY 3 --- ADVANCED / ARCHITECT LEVEL

-   Service Mesh
-   Chaos Engineering
-   CAP Theorem
-   Eventual Consistency
-   CQRS
-   Event Sourcing
-   Multi-region Deployment
-   Active-Active vs Active-Passive Architecture
-   Immutable Infrastructure
-   Zero Trust Architecture
-   SRE (Site Reliability Engineering)
-   FinOps
-   Platform Engineering

------------------------------------------------------------------------

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="important-interview-comparisons"></a>
# 14. Important interview comparisons

Interviewers frequently ask candidates to differentiate between concepts
that sound similar.

I would particularly prepare these comparisons:

| Comparison | Why it matters |
|---|---|
| Concurrency vs Parallelism | Application execution |
| Process vs Thread | Runtime fundamentals |
| Async vs Multithreading | .NET and Node.js |
| Throughput vs Latency | Performance |
| Horizontal vs Vertical Scaling | Scalability |
| Availability vs Reliability | System design |
| Fault Tolerance vs Resilience | Architecture |
| Load Balancer vs Reverse Proxy vs API Gateway | Networking |
| Monitoring vs Observability | Production diagnostics |
| Logs vs Metrics vs Traces | Troubleshooting |
| SLA vs SLO vs SLI | Reliability engineering |
| MTTR vs MTTD vs MTBF | Incident management |
| Retry vs Circuit Breaker | Distributed systems |
| Rate Limiting vs Throttling | API protection |
| Authentication vs Authorization | Security |
| OAuth vs OIDC | Identity management |
| Replication vs Sharding | Database architecture |
| CI vs CD | DevOps |
| Blue-Green vs Canary | Deployment |
| Docker vs Kubernetes | Containerization |
| SSR vs CSR | Frontend architecture |

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="practical-production-scenario"></a>
# 15. A practical production scenario to connect everything

One of the best ways to prepare for interviews is to understand how
these terminologies work together rather than learning them
individually.

Consider a production application built using Angular, .NET Web APIs,
Azure Service Bus and RavenDB.

<a id="production-request-lifecycle"></a>
## Example: Production request lifecycle

``` text
                    Angular Frontend
          CSR · Lazy Loading · CDN · Core Web Vitals
                            |
                            v
              API Gateway / Load Balancer
             TLS · Authentication · Rate Limiting
                            |
                            v
                   .NET API Instances
          Horizontal Scaling · Async · Health Checks
                            |
                 +----------+----------+
                 |                     |
                 v                     v
              RavenDB             Azure Service Bus
       Indexing · Replication       Pub/Sub · Retry
       Connection Pooling             DLQ · Backpressure

       Cross-cutting operational capabilities
       ----------------------------------------
       CI/CD          - Automated releases
       Observability  - Logs, metrics, traces
       Resilience     - Failover, retries
       Security       - RBAC, secrets
       Monitoring     - Alerts, dashboards
       DR             - Backup, recovery
```

Now imagine the application suddenly starts responding slowly.

An experienced engineer should be able to reason through the following:

1.  **Monitoring:** Has CPU, memory or database utilization increased?
2.  **Observability:** Which service or operation is responsible for the
    latency?
3.  **Performance:** Has P95/P99 latency increased?
4.  **Database:** Are queries slow? Are indexes being used?
5.  **Scalability:** Should additional API instances be provisioned?
6.  **Resilience:** Is a downstream dependency failing and triggering
    retries?
7.  **Incident Management:** What is the impact, severity and
    mitigation?
8.  **RCA:** What caused the problem, and how do we prevent recurrence?

This is the difference between someone who can develop software and
someone who can **build, operate, troubleshoot and maintain
production-grade software systems.**

------------------------------------------------------------------------

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="study-recommendation"></a>
# My recommendation: How to study these

Given your .NET, Angular, microservices and Azure Service Bus
background, I would follow this learning sequence:

<a id="production-engineering-learning-roadmap"></a>
## Production Engineering Learning Roadmap

1.  **Phase 1 -- Runtime Fundamentals**

    Processes, threads, concurrency, async execution, memory management.

    **Interview priority: Very high**

2.  **Phase 2 -- Performance & Scalability**

    Latency, throughput, load balancing, caching, horizontal scaling,
    rate limiting.

    **Interview priority: Very high**

3.  **Phase 3 -- Distributed Systems Reliability**

    Circuit breakers, retries, idempotency, backpressure, eventual
    consistency, DLQ.

    **Interview priority: Very high**

4.  **Phase 4 -- DevOps & Deployment**

    CI/CD, Docker, Kubernetes, deployment strategies, IaC.

    **Interview priority: High**

5.  **Phase 5 -- Monitoring & Observability**

    OpenTelemetry, Grafana, Prometheus, Application Insights,
    distributed tracing.

    **Interview priority: Very high**

6.  **Phase 6 -- Production Operations**

    Incident management, RCA, SLO, SLA, MTTR, disaster recovery.

    **Interview priority: High**

7.  **Phase 7 -- Security & Cloud Infrastructure**

    OAuth, OIDC, RBAC, secrets, networking, cloud architecture.

    **Interview priority: High**

**One final suggestion:** Don't just learn definitions. For each
essential terminology, prepare three things:

1.  What does it mean?
2.  Why is it needed, and what problem does it solve?
3.  How would you implement it in a real-world .NET + Angular + Azure
    application?

That third question is particularly important for Senior Engineer and
Technical Lead interviews.

You can use this terminology catalogue as a foundation for building your
production engineering and system design interview preparation.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>