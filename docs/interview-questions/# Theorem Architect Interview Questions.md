# Theorem Interview Questions

A structured collection of interview questions, technical understanding, suggested answers, and preparation guidance for a Technical Architect interview.

<a id="table-of-contents"></a>
## Table of Contents

- [Part 1 – Experience, System Design and Multi-Tenancy](#part-1-experience-system-design-and-multi-tenancy)
    - [1. Tell me about your current role and responsibilities.](#1-tell-me-about-your-current-role-and-responsibilities)
    - [2. Do you have experience designing systems?](#2-do-you-have-experience-designing-systems)
    - [3. Have you worked with multi-tenant applications?](#3-have-you-worked-with-multi-tenant-applications)
    - [4. Design a multi-tenant React application supporting 1,000+ subdomains and custom domains, using a single Microsoft Entra ID.](#4-design-a-multi-tenant-react-application-supporting-1000-subdomains-and-custom-domains-using-a-single-microsoft-entra-id)
    - [5. What questions would you ask before designing the authentication architecture?](#5-what-questions-would-you-ask-before-designing-the-authentication-architecture)
    - [6. Would you expose a static API key in the frontend? How would services communicate?](#6-would-you-expose-a-static-api-key-in-the-frontend-how-would-services-communicate)
    - [7. Cookies or bearer tokens: how does the frontend communicate with backend APIs?](#7-cookies-or-bearer-tokens-how-does-the-frontend-communicate-with-backend-apis)
    - [8. Have you integrated Microsoft Entra ID or worked with MSAL?](#8-have-you-integrated-microsoft-entra-id-or-worked-with-msal)
    - [9. Which areas are you comfortable with: frontend, backend, database, or infrastructure?](#9-which-areas-are-you-comfortable-with-frontend-backend-database-or-infrastructure)
    - [10. How do you design REST APIs, and what tools do you use?](#10-how-do-you-design-rest-apis-and-what-tools-do-you-use)
    - [11. How do you handle two users updating the same resource simultaneously?](#11-how-do-you-handle-two-users-updating-the-same-resource-simultaneously)
    - [12. How would you return a concurrency failure? Exception or HTTP status code?](#12-how-would-you-return-a-concurrency-failure-exception-or-http-status-code)
    - [13. Where would you maintain the version number: request payload or HTTP headers?](#13-where-would-you-maintain-the-version-number-request-payload-or-http-headers)
- [Part 2 – C#, Clean Architecture and Testing](#part-2-c-clean-architecture-and-testing)
    - [14. Why do we need interfaces in C#?](#14-why-do-we-need-interfaces-in-c)
    - [15. Give an example of how you used interfaces in your projects.](#15-give-an-example-of-how-you-used-interfaces-in-your-projects)
    - [16. Do you use interfaces for repositories, or do you use concrete classes?](#16-do-you-use-interfaces-for-repositories-or-do-you-use-concrete-classes)
    - [17. How do you write unit tests? What do you test for?](#17-how-do-you-write-unit-tests-what-do-you-test-for)
    - [18. What is an example of an architectural test?](#18-what-is-an-example-of-an-architectural-test)
    - [19. In Clean Architecture, where should abstractions or interfaces be defined?](#19-in-clean-architecture-where-should-abstractions-or-interfaces-be-defined)
    - [20. Should application or domain services depend on infrastructure models?](#20-should-application-or-domain-services-depend-on-infrastructure-models)
    - [21. How do infrastructure models get translated into service models and API responses?](#21-how-do-infrastructure-models-get-translated-into-service-models-and-api-responses)
    - [22. What is the difference between mocking and architectural testing?](#22-what-is-the-difference-between-mocking-and-architectural-testing)
- [Part 3 – Azure, Data Engineering and Distributed Systems](#part-3-azure-data-engineering-and-distributed-systems)
    - [23. Which Azure services have you worked with?](#23-which-azure-services-have-you-worked-with)
    - [24. Have you worked with Azure Function Apps? What did you use them for?](#24-have-you-worked-with-azure-function-apps-what-did-you-use-them-for)
    - [25. Have you worked with ETL pipelines?](#25-have-you-worked-with-etl-pipelines)
    - [26. How do you solve the dual-write problem when updating a database and publishing an event?](#26-how-do-you-solve-the-dual-write-problem-when-updating-a-database-and-publishing-an-event)
    - [27. What is the difference between an entity and an aggregate in DDD?](#27-what-is-the-difference-between-an-entity-and-an-aggregate-in-ddd)
    - [28. What are value objects? Why do we use them?](#28-what-are-value-objects-why-do-we-use-them)
    - [29. Is an integer a value object? What is a value type in C#?](#29-is-an-integer-a-value-object-what-is-a-value-type-in-c)
    - [30. How do you decide where to draw microservice boundaries?](#30-how-do-you-decide-where-to-draw-microservice-boundaries)
    - [31. What is the difference between loose coupling and temporal coupling?](#31-what-is-the-difference-between-loose-coupling-and-temporal-coupling)
    - [32. Have you worked with functional programming or functional design patterns?](#32-have-you-worked-with-functional-programming-or-functional-design-patterns)
- [Part 4 – Technical Leadership, AI and Career Questions](#part-4-technical-leadership-ai-and-career-questions)
    - [33. How would you handle a junior developer disagreeing with your pull request?](#33-how-would-you-handle-a-junior-developer-disagreeing-with-your-pull-request)
    - [34. Why are you looking for a change?](#34-why-are-you-looking-for-a-change)
    - [35. Have you used AI tools or AI agents in actual projects?](#35-have-you-used-ai-tools-or-ai-agents-in-actual-projects)
    - [36. How did you review AI-generated code?](#36-how-did-you-review-ai-generated-code)
    - [37. How many lines of code did the agents generate? Was manual QA feasible?](#37-how-many-lines-of-code-did-the-agents-generate-was-manual-qa-feasible)
    - [38. Was human review only high-level, or did developers deeply inspect every generated line?](#38-was-human-review-only-high-level-or-did-developers-deeply-inspect-every-generated-line)
    - [39. What was your individual contribution to the AI agent initiative?](#39-what-was-your-individual-contribution-to-the-ai-agent-initiative)
    - [40. How do you create or improve skills for AI agents?](#40-how-do-you-create-or-improve-skills-for-ai-agents)
    - [41. Who designed and configured the AI agents?](#41-who-designed-and-configured-the-ai-agents)
    - [42. Are you comfortable relocating to Mysore and working in a hybrid model?](#42-are-you-comfortable-relocating-to-mysore-and-working-in-a-hybrid-model)
    - [43. What is your current compensation and expected compensation?](#43-what-is-your-current-compensation-and-expected-compensation)
    - [44. What questions would you ask the interviewers about the company and role?](#44-what-questions-would-you-ask-the-interviewers-about-the-company-and-role)
- [What I would particularly focus on before your next Technical Architect interview](#what-i-would-particularly-focus-on-before-your-next-technical-architect-interview)
    - [1. Domain-Driven Design](#1-domain-driven-design)
    - [2. Clean Architecture](#2-clean-architecture)
    - [3. Distributed Systems](#3-distributed-systems)
    - [4. Identity and Security](#4-identity-and-security)
    - [5. Architecture and Technical Leadership](#5-architecture-and-technical-leadership)
- [My assessment of your interview](#my-assessment-of-your-interview)
- [Recommendation](#recommendation)

<a id="part-1-experience-system-design-and-multi-tenancy"></a>
## Part 1 – Experience, System Design and Multi-Tenancy

<a id="1-tell-me-about-your-current-role-and-responsibilities"></a>
### 1. Tell me about your current role and responsibilities.

**How to approach it**

Position yourself as a senior hands-on engineer who already performs several technical leadership responsibilities.

Explain that your work goes beyond implementing assigned stories. You participate in requirement analysis, solution design, technical breakdown, mentoring, code reviews, and delivery.

At AgData, you were part of the Data Platform team, consisting of approximately six to seven developers and two QA engineers. You worked closely with the in-house architect and technical program manager.

A good example is your involvement in translating product-owner requirements into technical implementation details, preparing low-level design diagrams, helping developers understand business requirements, and reviewing their implementations.

You should also make it clear that you remain hands-on. You estimated that five to six hours of your working day could go into coding.

**Exact concise answer to give:**

```text
"My role has been a combination of hands-on development and technical leadership. At AgData, I worked as a Senior Specialist Software Engineer in the Data Platform team. Apart from implementing features, I was involved in requirement analysis, translating business requirements into technical designs, preparing low-level design diagrams, breaking stories into development tasks, mentoring developers, and performing code reviews. I remained hands-on while also helping the team maintain technical consistency and delivery quality."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="2-do-you-have-experience-designing-systems"></a>
### 2. Do you have experience designing systems?

**Technical understanding**

There is a difference between designing an entire enterprise architecture from scratch and owning the end-to-end design of a particular solution or subsystem.

Don't overstate your experience by claiming that you architected the entire microservices platform at AgData. Explain that the broader platform architecture was already established, but you independently designed and implemented specific solutions within it.

Your strongest example is the cloud-native solution you developed using Azure Container App Jobs and Azure Function Apps.

The solution integrated with an external third-party system, retrieved retailer location information, validated or enriched that information against an internal source of truth, and created mastered location identities in your golden database.

When describing your design, cover:

1. The business problem and functional requirements.
2. The external and internal systems involved.
3. The processing workflow.
4. Why you selected the Azure services.
5. How failures, retries, and observability were handled.
6. How the solution could scale and be maintained.

Be prepared to explain the actual retry, monitoring, and failure-handling mechanisms you implemented rather than assuming they existed.

**Exact concise answer to give:**

```text
"Yes. Although the overall microservices platform at AgData was already established, I independently owned the end-to-end design and implementation of specific solutions. One example was a cloud-native data integration solution using Azure Container App Jobs and Azure Function Apps. I was involved in understanding the requirements, defining the processing workflow, selecting the Azure services, designing the components, and implementing the solution."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="3-have-you-worked-with-multi-tenant-applications"></a>
### 3. Have you worked with multi-tenant applications?

**Technical understanding**

A multi-tenant application serves multiple customers using a shared application infrastructure while maintaining **logical isolation** between their **data, users, configurations, and permissions**.

There are different approaches:

- **Shared database, shared schema:** Tenant identification is maintained through a tenant ID in records.
- **Shared database, separate schemas:** Tenants have separate database schemas.
- **Separate database per tenant:** Stronger isolation, but higher operational overhead.
- **Hybrid model:** Different isolation models for different customer requirements.

At AgData, the Data Hub Portal was multi-tenant. Agricultural manufacturers were customers, and the platform processed data on their behalf.

From an architect's perspective, explain that multi-tenancy is not just about adding a `TenantId` column. It affects authentication, authorization, data isolation, logging, configuration, resource limits, and operational support.

For example, every request should establish a trusted tenant context. That context should be propagated to application services and data-access components, and the system must prevent a user from accessing another tenant's resources even if they manipulate request parameters.

**Exact concise answer to give:**

```text
"Yes. At AgData, our Data Hub Portal was a multi-tenant platform serving agricultural manufacturers. We processed data on behalf of different customers. From an architectural perspective, I understand that multi-tenancy requires tenant isolation across data access, authorization, configuration, and operational concerns, not just identifying the tenant at the UI level."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="4-design-a-multi-tenant-react-application-supporting-1000-subdomains-and-custom-domains-using-a-single-microsoft-entra-id"></a>
### 4. Design a multi-tenant React application supporting 1,000+ subdomains and custom domains, using a single Microsoft Entra ID.

**Technical understanding**

This is an architecture-design question. Start by clarifying requirements rather than immediately drawing components.

Important questions include:

- Are tenants logically isolated or do they need dedicated infrastructure?
- Are users allowed to belong to multiple tenants?
- Can a tenant have multiple custom domains?
- Are all tenants managed by one Entra tenant, or are external identity providers also required?
- Are permissions tenant-specific?
- Do the microservices need user-level authorization or service-to-service authorization?
- Are there regulatory requirements around data residency or tenant isolation?

A reasonable architecture would look like this:

**1. Tenant resolution**

The React application is accessed through a tenant-specific subdomain, such as:

`tenant-a.example.com`

or a custom domain such as:

`portal.customer.com`

At the edge or application entry point, resolve the hostname against a tenant-domain registry.

That registry maps verified domains to tenant IDs and configuration. Do not trust a tenant ID supplied by the browser without validating it.

**2. Authentication**

Use Microsoft Entra External ID for customer identity management, assuming that is the identity product selected by the organization.

For a React SPA, use MSAL React/MSAL Browser and the OAuth 2.0 Authorization Code flow with PKCE.

The high-level flow is:

1. User opens a tenant-specific URL.
2. The application resolves the tenant and its configuration.
3. The user is redirected to the identity provider when not authenticated.
4. Entra authenticates the user.
5. The application receives an authorization code and exchanges it through the MSAL-managed flow.
6. The application obtains an access token for the required API.
7. The access token is sent to the backend using the `Authorization: Bearer` header.

**3. API gateway and microservices**

The React application should not directly manage connections to every microservice.

Instead, use an API gateway or backend-for-frontend (BFF) to provide a controlled entry point.

The gateway validates the token, checks relevant claims, establishes the tenant context, and forwards authorized requests.

Each microservice should also validate its own authorization requirements rather than blindly trusting that the gateway has done everything.

**4. Authorization**

Authentication answers: "Who are you?"

Authorization answers: "What are you allowed to do?"

Use role-based access control or a combination of roles and permissions.

For example:

- Tenant administrator
- Tenant user
- Read-only user

The authorization model should consider both the user's permissions and the tenant associated with the requested resource.

**5. Token management**

Use short-lived access tokens and allow MSAL to manage token acquisition and renewal.

Avoid storing access tokens in local storage if a more secure architecture is available. For a browser-based SPA, MSAL's supported cache mechanisms should be configured appropriately.

For stronger protection against browser token theft, consider a BFF architecture where tokens are held server-side and the browser uses a secure, HTTP-only, SameSite cookie.

**6. Security and domain management**

- Use HTTPS everywhere.
- Validate custom domain ownership before mapping it to a tenant.
- Prevent tenant spoofing.
- Apply CORS restrictions.
- Use secure cookie settings if using a BFF.
- Apply rate limiting and monitoring.
- Ensure tenant context is enforced at the data-access boundary.
- Use managed identities or equivalent credentials for backend service authentication where supported.

**Architectural trade-off:** A direct SPA-to-API architecture is simpler, but a BFF can reduce token exposure to browser JavaScript. The correct choice depends on the application's security requirements and operational complexity.

**How to connect it to your background**

You have real multi-tenant experience at AgData, and you have worked with an Angular portal, backend APIs, microservices, and Azure. However, you explicitly did not implement the MSAL/Entra External ID integration yourself. Be transparent about that.

**Exact concise answer to give:**

```text
"I would start by resolving the tenant from the incoming hostname through a trusted tenant-domain registry. For authentication, I would use Microsoft Entra External ID with MSAL and the Authorization Code flow with PKCE. The React application would obtain an access token for the backend API, and I would place an API gateway or BFF between the frontend and the microservices. The gateway and services would validate tokens and enforce tenant-specific authorization. I would also ensure that tenant context is propagated securely and enforced at the data-access layer. At AgData, I worked with a multi-tenant portal and the surrounding backend architecture, although I haven't personally implemented the MSAL integration."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="5-what-questions-would-you-ask-before-designing-the-authentication-architecture"></a>
### 5. What questions would you ask before designing the authentication architecture?

**Technical understanding**

An architect should clarify the requirements before selecting an authentication mechanism.

I would ask:

- Is this a single identity tenant or a multi-tenant identity configuration?
- Are users internal employees, external customers, or both?
- Can one user access multiple application tenants?
- How are tenant roles and permissions managed?
- Are custom domains supported for authentication redirects?
- Do APIs need delegated user permissions, application permissions, or both?
- Do microservices communicate synchronously, asynchronously, or both?
- Are there requirements for MFA, conditional access, or single sign-on?
- What are the token lifetime and session-management requirements?
- What level of tenant data isolation is expected?

This demonstrates that you think about security, usability, scalability, and operational complexity together.

**Exact concise answer to give:**

```text
"Before designing the flow, I would clarify the user types, tenant-user relationships, authorization model, identity-provider configuration, custom-domain requirements, API permission boundaries, and whether backend services need delegated or application-level access. I would also clarify MFA, session lifetime, and tenant-isolation requirements. These decisions influence the authentication flow and the token-management strategy."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="6-would-you-expose-a-static-api-key-in-the-frontend-how-would-services-communicate"></a>
### 6. Would you expose a static API key in the frontend? How would services communicate?

**Technical understanding**

Never embed a secret API key in a browser application. Anything shipped to the browser can be inspected by users.

At AgData, the frontend communicated with the portal backend, which acted as an API gateway. The portal backend then communicated with individual microservices using their client packages and configured API keys.

That is materially different from exposing a key to the frontend.

For a modern architecture, distinguish three communication boundaries:

- **Browser to backend:** User authentication using an access token or a secure BFF session.
- **Backend to backend:** Service identity using managed identity, OAuth client credentials, workload identity, or another supported service-to-service mechanism.
- **Asynchronous communication:** Message broker authentication and authorization, with access controlled through identities, credentials, and broker-level permissions.

API keys can still be useful for identifying or restricting clients in some scenarios, but they are not a substitute for robust identity and authorization. They should be kept server-side, rotated, scoped, and stored securely.

**Exact concise answer to give:**

```text
"No, I would never expose a static API key in the browser. At AgData, the frontend communicated with our portal backend, which acted as the gateway to the microservices. The backend held the required service credentials. In a new Azure architecture, I would prefer managed identities or OAuth-based service authentication for backend-to-backend communication, with secrets stored securely in Key Vault where required."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="7-cookies-or-bearer-tokens-how-does-the-frontend-communicate-with-backend-apis"></a>
### 7. Cookies or bearer tokens: how does the frontend communicate with backend APIs?

**Technical understanding**

Both approaches are valid, but they have different security characteristics.

**Bearer-token approach**

The frontend obtains an access token from the identity provider and sends it in the HTTP Authorization header:

`Authorization: Bearer <access-token>`

The API validates the token's signature, issuer, audience, expiry, and relevant claims.

Because browsers do not automatically attach an Authorization header to arbitrary requests, this approach can reduce certain CSRF risks. However, if a token is accessible to malicious JavaScript, an XSS vulnerability can expose it.

**Cookie-based approach**

A browser automatically sends matching cookies with requests.

Use `Secure`, `HttpOnly`, and appropriate `SameSite` settings. Because cookies are automatically attached, CSRF protection is important.

**BFF approach**

The browser maintains a secure session cookie, while the backend-for-frontend manages access tokens server-side. This can reduce direct token exposure to JavaScript.

**Connection to your background**

Your Data Hub Portal used JWT-based authentication. Explain the flow you actually worked with: Angular frontend → portal backend → microservices. Avoid claiming that you personally implemented MSAL if you did not.

**Exact concise answer to give:**

```text
"In our Data Hub Portal, we used JWT-based authentication. The Angular application communicated with the portal backend, which validated the incoming request and then called the appropriate microservice. In a new application, I would choose between bearer tokens and a BFF-based secure cookie session based on the security requirements. For a browser SPA, I would pay particular attention to XSS, token storage, CSRF, and session management."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="8-have-you-integrated-microsoft-entra-id-or-worked-with-msal"></a>
### 8. Have you integrated Microsoft Entra ID or worked with MSAL?

**Technical understanding**

MSAL is Microsoft's authentication library. It helps applications integrate with Microsoft identity platforms and obtain tokens without implementing OAuth and OpenID Connect protocol handling manually.

For a React SPA, the typical approach is:

- Register the application in Entra.
- Configure the redirect URI and API permissions.
- Integrate MSAL React.
- Use the Authorization Code flow with PKCE.
- Request an access token for the backend API.
- Send the token to the API.
- Validate the token and enforce authorization in the backend.

Remember the distinction:

- **ID token:** Establishes the authenticated user's identity for the client.
- **Access token:** Authorizes access to a protected resource/API.
- **Refresh token:** Used by supported OAuth flows and libraries to obtain new tokens; in a SPA, MSAL manages token renewal and cache behaviour.

**Exact concise answer to give:**

```text
"I understand the Microsoft identity architecture and how MSAL fits into an OAuth 2.0 and OpenID Connect-based authentication flow. I haven't had the opportunity to implement an MSAL integration hands-on in my previous project. However, I understand the application registration, PKCE-based authorization flow, access-token acquisition, API validation, and authorization aspects, and I would be comfortable implementing it."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="9-which-areas-are-you-comfortable-with-frontend-backend-database-or-infrastructure"></a>
### 9. Which areas are you comfortable with: frontend, backend, database, or infrastructure?

**Technical understanding**

Avoid saying that you are equally expert in every area. Explain where you have depth and where your exposure is more limited.

Your strongest areas are:

- .NET backend development and API design.
- Angular and React frontend development.
- SQL and NoSQL databases, particularly RavenDB.
- Microservices, event-driven systems, CQRS, and integration patterns.
- Azure application services.

Your infrastructure exposure includes Azure Container App Jobs, Function Apps, Key Vault, Blob Storage, Storage Queues, and some Bicep-based resource provisioning.

You also had a dedicated DevOps team, so be transparent that you were not the primary owner of all infrastructure provisioning and CI/CD operations.

**Exact concise answer to give:**

```text
"My strongest areas are backend development using .NET, frontend development using Angular and React, and application-level architecture. I've also worked extensively with RavenDB, including document modelling and indexing. On Azure, I've worked with Container App Jobs, Function Apps, Key Vault, Blob Storage, and Storage Queues. I have contributed to infrastructure provisioning using Bicep, although the primary infrastructure ownership was with our DevOps team."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="10-how-do-you-design-rest-apis-and-what-tools-do-you-use"></a>
### 10. How do you design REST APIs, and what tools do you use?

**Technical understanding**

API design should begin with the domain and the consumer's needs, not with the database structure.

Important design principles include:

- Resource-oriented URLs.
- Appropriate HTTP methods.
- Consistent request and response contracts.
- Correct status codes.
- Input validation.
- Pagination, filtering, and sorting.
- Versioning and backward compatibility.
- Authentication and authorization.
- Error contracts and observability.
- Idempotency for operations where retries are possible.

For example:

- `GET /products` – retrieve products.
- `GET /products/{id}` – retrieve a product.
- `POST /products` – create a product.
- `PUT /products/{id}` – replace/update a resource.
- `PATCH /products/{id}` – partially update a resource.
- `DELETE /products/{id}` – delete a resource.

At AgData, individual microservices exposed REST APIs and generated NuGet client packages. The portal backend referenced those packages and exposed its own endpoints to the Angular frontend.

You also used NSwag to generate Angular client services from the API contracts.

This is a good example of reducing manual client-server contract duplication.

**Exact concise answer to give:**

```text
"I generally design APIs around business resources and use consistent REST conventions, HTTP methods, status codes, validation, pagination, and clear request and response contracts. At AgData, our microservices exposed REST APIs and generated NuGet client packages, which were consumed by the portal backend. We used NSwag to generate Angular client services from the API definitions, which helped maintain consistency between the backend and frontend contracts."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="11-how-do-you-handle-two-users-updating-the-same-resource-simultaneously"></a>
### 11. How do you handle two users updating the same resource simultaneously?

**Technical understanding**

This is a concurrency-control problem.

There are two common strategies:

- **Pessimistic concurrency:** Lock the resource so that other updates must wait.
- **Optimistic concurrency:** Allow concurrent reads, but check whether the resource has changed before committing an update.

Optimistic concurrency is generally appropriate for web applications where conflicts are relatively infrequent.

For example, two users load Product 123 at version 5.

1. User A updates the product using version 5.
2. User B also submits an update using version 5.
3. User A's update succeeds and the version becomes 6.
4. User B's update fails because version 5 is no longer current.

At AgData, you worked with version-controlled resources and optimistic concurrency.

A strong architectural answer also mentions that the comparison and update must happen atomically at the persistence layer. Checking the version in application code and then performing an unprotected update can introduce another race condition.

**Exact concise answer to give:**

```text
"I would generally use optimistic concurrency for this scenario. Each resource carries a version or concurrency token. When the client submits an update, the backend checks that the submitted version matches the current version. Only one concurrent update succeeds; subsequent updates using the stale version are rejected. We used this approach at AgData to prevent one user's changes from silently overwriting another user's changes."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="12-how-would-you-return-a-concurrency-failure-exception-or-http-status-code"></a>
### 12. How would you return a concurrency failure? Exception or HTTP status code?

**Technical understanding**

A concurrency conflict is not a server failure.

The two most relevant HTTP status codes are:

- **409 Conflict:** The request conflicts with the current state of the resource.
- **412 Precondition Failed:** The request included a condition such as `If-Match`, and that condition was not satisfied.

For REST APIs using ETags, a common design is:

1. Return the resource with an ETag.
2. Client sends the ETag in `If-Match` when updating.
3. Server compares it with the current version.
4. If they differ, return `412 Precondition Failed`.

If your API uses a version field in the request body rather than an HTTP precondition, `409 Conflict` is a clear and reasonable response.

Do not return `500 Internal Server Error`, because the server is behaving correctly: it is rejecting a stale update.

An exception may be used internally to propagate the conflict through the application pipeline, but it should be translated into an appropriate HTTP response at the API boundary. Avoid treating an expected concurrency conflict as an unexpected system exception in your logging.

**Exact concise answer to give:**

```text
"I would not return HTTP 500 because a concurrency conflict is an expected business-level conflict, not a server failure. I would return 409 Conflict when using an application-level version check, or 412 Precondition Failed when using an HTTP conditional request such as If-Match with ETags. The frontend can then reload the latest resource and let the user reconcile their changes."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="13-where-would-you-maintain-the-version-number-request-payload-or-http-headers"></a>
### 13. Where would you maintain the version number: request payload or HTTP headers?

**Technical understanding**

Both approaches are valid.

**Version in payload**

The resource contains a version property, for example:

`{ "id": "123", "name": "Product A", "version": 5 }`

The update request includes the version the client originally retrieved.

**ETag and If-Match**

The server returns an ETag header, and the client submits that value in the `If-Match` header during an update.

The HTTP approach is more aligned with HTTP conditional requests and allows the server to manage the concurrency token without treating it as an ordinary business property.

At AgData, you used a version number associated with the resource and sent it along with the update request.

**Exact concise answer to give:**

```text
"We maintained the version with the resource and sent it back during updates. Another approach I would consider for a REST API is using ETags and the If-Match header. Both approaches allow the backend to verify that the client is updating the latest version, with ETags providing a more HTTP-native mechanism."
```

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="part-2-c-clean-architecture-and-testing"></a>
## Part 2 – C#, Clean Architecture and Testing

<a id="14-why-do-we-need-interfaces-in-c"></a>
### 14. Why do we need interfaces in C#?

**Technical understanding**

An interface defines a contract without dictating how that contract must be implemented.

It helps achieve:

- Abstraction.
- Loose coupling.
- Polymorphism.
- Dependency inversion.
- Testability.
- Replaceable implementations.

For example:

```csharp
public interface INotificationService
{
    Task SendAsync(string message);
}
```

Different implementations can provide email, SMS, or push notifications.

The consuming service depends on `INotificationService`, not on a specific implementation.

This allows implementations to change without changing the consuming business logic.

However, do not introduce interfaces mechanically for every class. An interface is most useful when it represents a meaningful abstraction, a replaceable dependency, or a boundary between components.

**Exact concise answer to give:**

```text
"An interface defines a contract and separates what a component does from how it does it. It helps achieve abstraction, loose coupling, polymorphism, and dependency inversion. In our .NET projects, we used interfaces for repositories and services so that application logic depended on abstractions rather than concrete implementations."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="15-give-an-example-of-how-you-used-interfaces-in-your-projects"></a>
### 15. Give an example of how you used interfaces in your projects.

**Technical understanding**

Your strongest example is the adapter pattern used for fetching data from multiple sources.

The design involved:

1. Defining a common interface for data retrieval.
2. Implementing that interface for different data sources.
3. Selecting the appropriate implementation based on configuration.
4. Passing the selected implementation to a common data-fetching engine.

This is a good example of polymorphism: the engine works against a common contract without needing to know which implementation it receives.

You can also mention dependency injection in your .NET services, where interfaces for repositories or application services are registered with the dependency-injection container.

**Exact concise answer to give:**

```text
"One example was an adapter-based implementation where we had to fetch data from multiple sources. We defined a common interface and implemented it for each source. Based on configuration, the appropriate implementation was instantiated and passed to the common data-fetching engine. This allowed the engine to work against the abstraction without being tightly coupled to individual data sources."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="16-do-you-use-interfaces-for-repositories-or-do-you-use-concrete-classes"></a>
### 16. Do you use interfaces for repositories, or do you use concrete classes?

**Technical understanding**

In Clean Architecture, repository abstractions are generally owned by the inner layer that needs the persistence capability, typically the application or domain boundary depending on the design.

The infrastructure layer implements those abstractions.

For example:

- Application layer: `IProductRepository`
- Infrastructure layer: `RavenDbProductRepository`

The application layer should not need to know that RavenDB is being used.

Dependency injection wires the implementation at runtime.

Be aware that not every application needs a repository abstraction. If the abstraction adds no meaningful value, introducing one can become unnecessary indirection. The choice depends on the architecture and the complexity of persistence requirements.

**Exact concise answer to give:**

```text
"We generally used interfaces for repositories and services. The application layer depended on repository abstractions, while the infrastructure layer provided the concrete implementations. Dependency injection connected the two at runtime. This helped keep business logic independent of the persistence technology."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="17-how-do-you-write-unit-tests-what-do-you-test-for"></a>
### 17. How do you write unit tests? What do you test for?

**Technical understanding**

Unit tests should validate the behaviour of a small unit of functionality in isolation.

A good unit test verifies:

- Expected business behaviour.
- Boundary conditions.
- Invalid inputs.
- Different data combinations.
- Error handling.
- Important decision branches.
- Interactions with external dependencies where relevant.

Use the Arrange–Act–Assert pattern:

1. Arrange the test data and dependencies.
2. Act by invoking the method.
3. Assert the expected outcome.

For example, if you have a product-pricing service, test normal pricing, zero quantity, invalid discounts, and boundary values.

At AgData, unit tests were written against acceptance criteria and different input combinations. You also had architectural tests to protect Clean Architecture boundaries.

A useful distinction: unit tests verify behaviour, integration tests verify that components work together, and architectural tests verify structural rules.

**Exact concise answer to give:**

```text
"I write unit tests around the expected behaviour and acceptance criteria. I cover positive scenarios, negative scenarios, boundary conditions, and different input combinations. I generally follow Arrange–Act–Assert and isolate external dependencies using mocks or fakes where appropriate. Apart from functional tests, we also used architectural tests to ensure that important dependency rules were not violated."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="18-what-is-an-example-of-an-architectural-test"></a>
### 18. What is an example of an architectural test?

**Technical understanding**

An architectural test checks structural rules in the codebase rather than business functionality.

For example, in Clean Architecture:

- Domain must not depend on Application.
- Domain must not depend on Infrastructure.
- Application must not depend on Infrastructure implementations.
- Infrastructure can implement interfaces defined by inner layers.

A library such as ArchUnitNET or NetArchTest can help enforce these rules.

Example using NetArchTest:

```csharp
var result = Types
    .InAssembly(domainAssembly)
    .Should()
    .NotHaveDependencyOn("MyApp.Infrastructure")
    .GetResult();

Assert.True(result.IsSuccessful);
```

This test prevents someone from accidentally introducing a reference from the domain project to the infrastructure project.

Do not confuse this with mocking. Mocking replaces dependencies during behavioural testing; architectural testing validates the dependency structure itself.

**Exact concise answer to give:**

```text
"One example is enforcing Clean Architecture dependency rules. We can write an architectural test to ensure that the Domain assembly does not reference the Infrastructure assembly. Libraries such as NetArchTest or ArchUnitNET can validate these rules automatically in the test pipeline, preventing architectural boundaries from being broken unintentionally."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="19-in-clean-architecture-where-should-abstractions-or-interfaces-be-defined"></a>
### 19. In Clean Architecture, where should abstractions or interfaces be defined?

**Technical understanding**

This was one of the important questions in your interview.

```text
The guiding principle is the Dependency Inversion Principle: high-level business policies should not depend directly on low-level implementation details.

The layer that needs a capability should generally own the abstraction.
```

For example:

```text
Domain
  └── Core business rules

Application
  ├── Use cases
  ├── Application services
  └── IProductRepository

Infrastructure
  └── RavenDbProductRepository implements IProductRepository

API / Presentation
  └── Controllers and request handling
```

Here, the Application layer defines `IProductRepository` because application use cases need to retrieve and persist products.

The Infrastructure layer implements it using RavenDB.

The API layer invokes application use cases.

At runtime, dependency injection wires the concrete implementation.

One nuance: interfaces representing domain capabilities or domain services may belong in the Domain layer. Interfaces needed by application use cases generally belong in Application. The key is ownership by the policy that needs the abstraction, not automatically putting every interface into a separate shared project.

**Exact concise answer to give:**

```text
"I follow the Dependency Inversion Principle. The abstraction should generally be owned by the inner layer that needs the capability. For example, if an application use case needs product persistence, I would define IProductRepository in the Application layer and implement it in Infrastructure using RavenDB or SQL Server. The dependency-injection container wires the implementation at runtime."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="20-should-application-or-domain-services-depend-on-infrastructure-models"></a>
### 20. Should application or domain services depend on infrastructure models?

**Technical understanding**

Generally, no.

Infrastructure models represent how data is persisted. Domain models represent business concepts and rules. API models represent the contract exposed to consumers.

These models may look similar, but they have different responsibilities and should not automatically become the same type.

For example:

```text
Infrastructure:
RavenDbProductDocument

Application / Domain:
Product

Presentation:
ProductResponseDto
```

The infrastructure repository maps the persisted document into the domain or application representation.

The application layer performs the relevant business operations and returns an appropriate result.

The API layer maps that result to the response DTO.

This separation prevents database-specific concerns from leaking into the business model and API contracts.

**Exact concise answer to give:**

```text
"No. Application and domain logic should not depend directly on infrastructure persistence models. The infrastructure layer should translate database-specific documents or entities into the models expected by the application or domain. The API layer should then expose its own response contracts. This keeps persistence, business logic, and presentation concerns independently changeable."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="21-how-do-infrastructure-models-get-translated-into-service-models-and-api-responses"></a>
### 21. How do infrastructure models get translated into service models and API responses?

**Technical understanding**

Think of this as a mapping pipeline.

```text
Database document
       ↓
Repository / Infrastructure mapping
       ↓
Application or domain model
       ↓
Application use case
       ↓
Response DTO
       ↓
Web API
```

For example, your RavenDB document may contain:

- Product information.
- Internal metadata.
- Audit fields.
- Classification details.
- Related identifiers.

But the API might need only:

- Product ID.
- Product name.
- Product category.
- Status.

The application should not expose the entire persistence document simply because it is convenient.

At AgData, you worked with CQRS and event sourcing, where read and write models were separated. RavenDB was used for read models, and the structure of the stored document did not necessarily need to match the API response.

AutoMapper or explicit mapping functions can help with this translation, depending on complexity.

**Exact concise answer to give:**

```text
"We should not assume that the persistence model, application model, and API response model must be identical. In our CQRS-based platform, we used separate read models in RavenDB. Depending on the use case, we mapped the required data into the appropriate response model rather than exposing the entire stored document. This keeps the API contract independent of the database schema."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="22-what-is-the-difference-between-mocking-and-architectural-testing"></a>
### 22. What is the difference between mocking and architectural testing?

**Technical understanding**

Mocking is used to isolate a unit of code from its dependencies.

For example, while testing `ProductService`, you can mock `IProductRepository` to control what it returns.

Architectural tests validate structural rules such as:

- Domain cannot reference Infrastructure.
- Controllers cannot directly access database implementations.
- Certain modules cannot depend on unrelated modules.

These tests solve different problems and are complementary.

**Exact concise answer to give:**

```text
"Mocking is a unit-testing technique used to isolate a component from its dependencies. Architectural testing validates the structural rules of the solution, such as ensuring that Domain does not reference Infrastructure. One validates behaviour; the other validates architecture."
```

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="part-3-azure-data-engineering-and-distributed-systems"></a>
## Part 3 – Azure, Data Engineering and Distributed Systems

<a id="23-which-azure-services-have-you-worked-with"></a>
### 23. Which Azure services have you worked with?

**Technical understanding**

Answer based on actual exposure rather than trying to list every Azure service.

Your experience includes:

- Azure Container App Jobs.
- Azure Function Apps.
- Azure Key Vault.
- Azure Blob Storage.
- Azure Storage Queues.
- Bicep for some resource provisioning.

You can explain the role of each:

| Service | Typical purpose |
|---|---|
| Container App Jobs | Run containerized jobs that execute to completion |
| Azure Functions | Execute event-driven or scheduled serverless code |
| Key Vault | Securely store secrets, keys, and certificates |
| Blob Storage | Store files and unstructured objects |
| Storage Queues | Asynchronous message-based processing |
| Bicep | Define and provision Azure resources as infrastructure as code |

An architect should also understand how services fit together, including identity, networking, monitoring, security, cost, and deployment.

**Exact concise answer to give:**

```text
"I've worked with Azure Container App Jobs, Azure Function Apps, Key Vault, Blob Storage, and Storage Queues. I also had some exposure to Bicep for infrastructure provisioning. My work has primarily been at the application and solution-design level, with our dedicated DevOps team owning most of the infrastructure setup."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="24-have-you-worked-with-azure-function-apps-what-did-you-use-them-for"></a>
### 24. Have you worked with Azure Function Apps? What did you use them for?

**Technical understanding**

Azure Functions is a serverless compute service used to execute code in response to events or schedules.

Common triggers include:

- HTTP requests.
- Timer schedules.
- Queue messages.
- Blob creation.
- Event Grid events.
- Service Bus messages.

Your example is particularly useful.

You developed a cloud-native solution that retrieved retailer location information from a third-party API. The incoming data contained details such as name, address, and GLN identity.

You also had an internal source of truth containing mastered location information.

The Function App periodically retrieved the latest source-of-truth information and helped create the corresponding master identity in the golden database.

When explaining the design, focus on why the function was suitable: it allowed you to execute a focused, scheduled integration workload without maintaining a continuously running application process.

A useful architectural consideration is whether a workload is truly event-driven or scheduled, how retries work, and how duplicate processing is prevented.

**Exact concise answer to give:**

```text
"Yes. In one of our cloud-native integration solutions, we used Azure Function Apps to periodically retrieve updated retailer location information from an internal source-of-truth system. The data was then used to create or enrich the mastered location records in our golden database. Functions were suitable because this was a focused, scheduled integration workload rather than a continuously running application."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="25-have-you-worked-with-etl-pipelines"></a>
### 25. Have you worked with ETL pipelines?

**Technical understanding**

ETL stands for Extract, Transform, Load.

- **Extract:** Obtain data from source systems.
- **Transform:** Cleanse, validate, enrich, standardize, or combine it.
- **Load:** Persist the processed data into the target system.

Your AgData Data Platform work is a strong example.

The platform received sales and inventory transaction files, cleansed and mastered the data, generated golden copies of master data such as products, addresses, and locations, and enriched downstream transactions with the corresponding golden identities.

For example, a sales transaction may arrive with a source-system product identifier. The platform resolves that identifier to a mastered product identity and enriches the transaction before forwarding it downstream.

An architect should additionally think about:

- Data quality and validation.
- Idempotency.
- Reprocessing and recovery.
- Schema evolution.
- Data lineage.
- Monitoring and failure handling.
- Batch versus streaming processing.

**Exact concise answer to give:**

```text
"Yes. Our Data Platform at AgData was essentially an ETL and master-data-processing platform. We extracted sales and inventory data from source files, cleansed and mastered the information, generated golden identities for products, addresses, and locations, and enriched transactional data with those identities before sending it downstream."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="26-how-do-you-solve-the-dual-write-problem-when-updating-a-database-and-publishing-an-event"></a>
### 26. How do you solve the dual-write problem when updating a database and publishing an event?

**Technical understanding**

This is one of the most important distributed-systems questions.

Imagine a service needs to:

1. Update a product in its database.
2. Publish a `ProductUpdated` event to Azure Service Bus.

These are two independent operations. Without additional safeguards, the following can happen:

- Database update succeeds.
- Event publishing fails.
- The database and downstream consumers become inconsistent.

Or:

- Event publishes successfully.
- Database update fails.
- Consumers receive an event describing a change that never committed.

A common solution is the **Transactional Outbox Pattern**.

The process is:

1. Start a database transaction.
2. Update the product.
3. Insert an event record into an outbox table or collection in the same transaction.
4. Commit the transaction.
5. A background publisher reads unpublished outbox records.
6. Publish the events to Service Bus.
7. Mark them as published or record delivery progress.

The database update and outbox insertion are atomic because they happen within the same local database transaction.

The publisher may publish the same event more than once if it crashes after publishing but before recording successful delivery. Therefore, consumers should be idempotent.

Other considerations include:

- Retry with backoff.
- Dead-letter handling.
- Event ordering where required.
- Monitoring outbox backlog.
- Event IDs for deduplication.

At AgData, you described a command-processing pipeline with a post-processor that published events after successful database processing. That is a useful example of your existing event-publishing workflow, but it is not necessarily the same as a transactional outbox.

Don't claim it guarantees atomicity unless the database update and event record were committed transactionally.

**Exact concise answer to give:**

```text
"The dual-write problem occurs because the database update and message publication are two independent transactions. I would generally use the Transactional Outbox Pattern. The service updates the business data and inserts an event into an outbox within the same database transaction. A background publisher then sends the event to Service Bus with retries. Since delivery can happen more than once, consumers should be idempotent. At AgData, we had a post-processing pipeline that published events after successful command processing; for stronger atomicity, I would use an outbox."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="27-what-is-the-difference-between-an-entity-and-an-aggregate-in-ddd"></a>
### 27. What is the difference between an entity and an aggregate in DDD?

**Technical understanding**

This was another important gap in the original interview.

An **entity** is a domain object with a distinct identity that persists through changes in its attributes.

For example, a Party may have:

- Party ID.
- Name.
- Address.
- Status.

Its identity remains the same even if the name or address changes.

An **aggregate** is a consistency boundary around one or more domain objects. It has an aggregate root through which external objects interact with the aggregate.

A **consistency boundary** is a group of related objects that must remain valid together. Changes inside the boundary should happen together so the group never ends up in an invalid state.

For example, a bank account's balance and transaction history are related. When money is deposited, both should update consistently through the account aggregate root. Objects outside the boundary can be updated separately.

Simple analogy: A classroom is one consistency boundary. A teacher updates the student list and attendance together. Another classroom is separate and does not need to change at the same time.

For example:

```text
Party (Aggregate Root)
   |
   |-- Party Address
   |-- Party Status
   |-- Party Identifiers
```

The Party aggregate root controls changes to its internal objects and ensures that business invariants are maintained.

The important distinction is that an aggregate is not simply a collection of fields or objects.

It defines:

- A transactional consistency boundary.
- The entry point for modifying related objects.
- The invariants that must remain valid.
- A boundary for repository access.

For example, if a Party must always have a valid primary identifier, the Party aggregate root should enforce that rule.

**Exact concise answer to give:**

```text
"An entity is an object with a distinct identity that remains consistent even when its attributes change. An aggregate is a consistency boundary containing one or more related entities and value objects, with an aggregate root controlling access to them. For example, Party could be an aggregate root that manages its addresses and identifiers while enforcing the relevant business invariants."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="28-what-are-value-objects-why-do-we-use-them"></a>
### 28. What are value objects? Why do we use them?

**Technical understanding**

A value object is a domain concept whose identity is determined by its values rather than by a unique identifier.

Two value objects with the same relevant values are considered equivalent.

Examples include:

- Address.
- Money.
- Date range.
- Dimensions.
- Coordinates.
- Email address.

Consider an Address:

```text
Street: Main Road
City: Pune
PostalCode: 411016
Country: India
```

The address is generally identified by its contents, not by a unique business identity.

Value objects are useful because they:

- Encapsulate related attributes.
- Keep validation close to the concept.
- Prevent invalid combinations of data.
- Express domain meaning more clearly.
- Encourage immutability.

For example, a `Money` value object can contain an amount and currency. It can prevent invalid operations such as adding INR directly to USD without an explicit conversion.

In C#, value objects are often implemented as immutable classes or records. They are not necessarily C# `struct` value types.

**Exact concise answer to give:**

```text
"A value object represents a domain concept identified by its attributes rather than by a unique identity. We use it to encapsulate related values, enforce validation, and model domain rules clearly. Address and Money are good examples. I would generally make value objects immutable so that their values cannot change unexpectedly."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="29-is-an-integer-a-value-object-what-is-a-value-type-in-c"></a>
### 29. Is an integer a value object? What is a value type in C#?

**Technical understanding**

The interviewer moved between two related but different concepts.

A C# `int` is a value type. When you assign it to another variable, the value is copied.

```csharp
int a = 10;
int b = a;

b = 20;

// a remains 10
```

C# value types include:

- Numeric types such as `int`, `decimal`, and `double`.
- `bool`.
- `char`.
- Structs.
- Enums.

Reference types include:

- Classes.
- Arrays.
- Delegates.
- Strings.

However, a DDD value object is a domain-modelling concept. It does not mean that the object must be implemented as a C# value type.

For example, an immutable `Address` class can be a DDD value object even though it is a C# reference type.

Also, avoid saying that all value types are always stored on the stack. The runtime's storage behaviour depends on context. A value type can be a field inside an object allocated on the heap, for example.

**Exact concise answer to give:**

```text
"In C#, an integer is a value type, meaning assignment copies its value rather than copying an object reference. But a DDD value object is a different concept: it represents something identified by its values rather than by identity. A DDD value object can be implemented using either a class or a struct. Also, I wouldn't say value types are always stored on the stack; their actual storage depends on their context."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="30-how-do-you-decide-where-to-draw-microservice-boundaries"></a>
### 30. How do you decide where to draw microservice boundaries?

**Technical understanding**

Microservices should be divided around business capabilities and bounded contexts, not merely around technical layers or database tables.

A good candidate for a microservice has:

- A clear business responsibility.
- A well-defined boundary.
- Independent business rules.
- A meaningful reason for independent deployment or scaling.
- A reasonable degree of autonomy.
- Clear ownership of its data.

At AgData, services were organized around Master Data Management (MDM) and Transactional Data Management (TDM).

MDM included areas such as:

- Products.
- Addresses.
- Parties.

TDM included:

- Sales.
- Inventory.

This is a good example of separating business capabilities.

However, microservices introduce costs:

- Network communication.
- Distributed transactions.
- Operational complexity.
- Monitoring and tracing requirements.
- Data consistency challenges.
- More complex testing and deployment.

A business capability does not automatically need a separate microservice. Sometimes a modular monolith is a better starting point.

**Exact concise answer to give:**

```text
"I would identify service boundaries around business capabilities and bounded contexts rather than technical layers. I would look for independent business rules, data ownership, deployment needs, scalability requirements, and clear service responsibilities. At AgData, we had MDM services such as Product, Party, and Address, and TDM services such as Sales and Inventory. I would also consider whether the benefits of independent deployment and scaling justify the operational complexity of a separate microservice."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="31-what-is-the-difference-between-loose-coupling-and-temporal-coupling"></a>
### 31. What is the difference between loose coupling and temporal coupling?

**Technical understanding**

Loose coupling means components have minimal knowledge of one another's internal implementation.

Temporal coupling means two components must be available and participate at the same time for an operation to complete.

For example:

**Synchronous communication**

Service A calls Service B over HTTP. Service B must be reachable for Service A to receive a successful response.

This creates runtime availability dependency.

**Asynchronous communication**

Service A publishes an event to a message broker. Service B processes the event later.

Service A does not need Service B to be running at that exact moment, provided the message broker accepts and retains the message.

This reduces temporal coupling, although it introduces eventual consistency and asynchronous error-handling considerations.

**Exact concise answer to give:**

```text
"Loose coupling means components are independent of each other's internal implementation. Temporal coupling means components need to be available at the same time to complete an operation. Asynchronous messaging through Azure Service Bus can reduce temporal coupling because the producer and consumer don't need to execute simultaneously, although it introduces eventual consistency and retry-handling requirements."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="32-have-you-worked-with-functional-programming-or-functional-design-patterns"></a>
### 32. Have you worked with functional programming or functional design patterns?

**Technical understanding**

Be honest that your experience has primarily been object-oriented programming.

However, you should understand the core concepts:

- Pure functions.
- Immutability.
- First-class functions.
- Higher-order functions.
- Function composition.
- Avoiding shared mutable state.
- Declarative transformations.

For example, LINQ in C# encourages a declarative style:

```csharp
var activeProducts = products
    .Where(p => p.IsActive)
    .Select(p => p.Name)
    .ToList();
```

The code describes the transformation rather than manually managing iteration and intermediate state.

Functional programming can make business logic easier to test because pure functions produce the same output for the same input and have no side effects.

You can also use immutable records and pattern matching in C#.

Do not claim extensive functional-programming experience if you haven't applied it systematically.

**Exact concise answer to give:**

```text
"My primary experience has been with object-oriented programming in C#. However, I'm familiar with functional programming concepts such as immutability, pure functions, higher-order functions, and function composition. I also use declarative LINQ transformations in C#. I understand the benefits of functional approaches, particularly predictable behaviour, testability, and reduced side effects."
```

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="part-4-technical-leadership-ai-and-career-questions"></a>
## Part 4 – Technical Leadership, AI and Career Questions

<a id="33-how-would-you-handle-a-junior-developer-disagreeing-with-your-pull-request"></a>
### 33. How would you handle a junior developer disagreeing with your pull request?

**Technical understanding**

This is a leadership question, not simply a question about code reviews.

A technical architect should encourage constructive disagreement, regardless of seniority.

Your response should demonstrate:

1. Respect for the reviewer's perspective.
2. Willingness to understand the reasoning.
3. Evaluation based on technical merit.
4. Ability to explain architectural decisions.
5. Focus on business requirements and maintainability.
6. A willingness to change your implementation when a better approach exists.

For example, a junior developer might suggest moving duplicate logic into a shared component or identify a performance issue you overlooked.

You should assess the suggestion objectively.

If your original implementation is still preferable because of a business constraint or architectural consideration, explain the reasoning rather than dismissing the comment.

If the disagreement is significant, discuss it directly and document the decision.

**Exact concise answer to give:**

```text
"I would evaluate the feedback based on its technical merit, not the reviewer's seniority. I would first understand why the reviewer is suggesting the change, whether it improves maintainability, performance, or consistency with our architecture. If it is a better approach, I would happily incorporate it. If I have a valid reason for my implementation, I would explain the business or technical constraints and work towards a mutually agreed solution. I see code reviews as a collaborative learning process."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="34-why-are-you-looking-for-a-change"></a>
### 34. Why are you looking for a change?

**Technical understanding**

Your original answer was reasonable, but it could be stronger.

Avoid making it sound as though you are leaving because the work has become boring or because the company has fewer challenging tasks.

Instead, position your decision as a natural next step in your career.

You helped take the AgData Data Platform from an MVP to a production-ready platform. You gained valuable experience in data engineering, microservices, Azure, event-driven architecture, and technical leadership.

Now you want to work on broader architectural responsibilities and more challenging solutions.

**Exact concise answer to give:**

```text
"I've spent close to three years at AgData, where I had the opportunity to contribute to the evolution of the Data Platform from an MVP into a production-ready system. It was a valuable experience, particularly in microservices, event-driven architecture, data processing, and Azure. Having reached a relatively mature stage of that product, I'm now looking for an opportunity where I can take on broader technical ownership, contribute more to solution architecture, and work on challenging systems while continuing to remain hands-on."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="35-have-you-used-ai-tools-or-ai-agents-in-actual-projects"></a>
### 35. Have you used AI tools or AI agents in actual projects?

**Technical understanding**

Your GitHub Copilot agent workflow is a strong example. Explain the workflow rather than merely saying you used Copilot.

Your organization developed a suite of agents, called a Super Agent, that was deployed as a VS Code extension.

The workflow involved:

1. Taking a story or development task.
2. Understanding the requirements.
3. Assessing complexity.
4. Preparing an implementation plan.
5. Generating code using a TDD-oriented workflow.
6. Generating unit tests.
7. Running a review agent.
8. Supporting human review through pull requests.

You also contributed to the repository that maintained the agent and helped improve its skills.

This shows that you understand AI-assisted development as an engineering workflow, not merely code completion.

**Exact concise answer to give:**

```text
"Yes. At AgData, we used GitHub Copilot and developed a suite of agents that we referred to as our Super Agent. It was designed to assist developers across the development lifecycle. Given a story, it analysed the requirements, prepared an implementation plan, followed a TDD-oriented approach to generate code and tests, and then used a reviewer agent to inspect the output. I also contributed to maintaining the agent repository and improving its skills."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="36-how-did-you-review-ai-generated-code"></a>
### 36. How did you review AI-generated code?

**Technical understanding**

This is where you should sound particularly mature as an architect.

AI-generated code should be treated like code written by another developer. Passing tests does not automatically mean that the implementation is correct.

Review it at multiple levels:

**Functional correctness**

- Does it satisfy the acceptance criteria?
- Are the business rules implemented correctly?
- Are edge cases covered?

**Architectural correctness**

- Does it follow the existing project structure?
- Does it respect dependency boundaries?
- Is it using the correct abstractions?
- Does it introduce unnecessary coupling?

**Code quality**

- Is the implementation maintainable?
- Is there duplicated logic?
- Are naming and conventions consistent?
- Is the complexity reasonable?

**Security and reliability**

- Is input validated?
- Are authorization rules correct?
- Are secrets handled securely?
- Are errors and retries handled appropriately?

**Testing**

- Are the generated tests meaningful?
- Do they test actual behaviour?
- Are important failure scenarios covered?

Your agent workflow had a reviewer agent and CI/CD review support, but human review remained necessary.

**Exact concise answer to give:**

```text
"We treated AI-generated code as code that still required engineering validation. Our agents generated implementation code and unit tests, and a separate reviewer agent checked the output against our guidelines. Human reviewers still reviewed the pull requests, particularly for business correctness, architectural alignment, security, and maintainability. AI-assisted review reduced repetitive effort, but it did not replace engineering accountability."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="37-how-many-lines-of-code-did-the-agents-generate-was-manual-qa-feasible"></a>
### 37. How many lines of code did the agents generate? Was manual QA feasible?

**Technical understanding**

Avoid quoting a number unless you have a reliable measurement.

The volume of generated code depends on task complexity and the number of files affected. Lines of code are not a good measure of quality or productivity.

A better approach is to assess:

- Scope of the change.
- Number of affected modules.
- Complexity of business logic.
- Test coverage and quality.
- Risk of the change.
- Security impact.
- Architectural impact.

For a small isolated change, a focused review may be sufficient. For a major cross-cutting change, deeper human review is necessary.

You should never suggest that the reviewer can skip important code simply because an AI agent has already reviewed it.

**Exact concise answer to give:**

```text
"The amount of generated code varied significantly depending on the complexity of the task, so I wouldn't quote a fixed LOC figure. I don't believe LOC is a meaningful measure of the review effort. We evaluated the scope and risk of the changes. AI-assisted review helped reduce repetitive review work, but human reviewers were still responsible for validating business logic, architectural decisions, and critical changes."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="38-was-human-review-only-high-level-or-did-developers-deeply-inspect-every-generated-line"></a>
### 38. Was human review only high-level, or did developers deeply inspect every generated line?

**Technical understanding**

A good architect balances review depth against risk.

Not every change needs the same review intensity.

For example:

| Change | Review depth |
|---|---|
| Simple mapping or boilerplate | Focused review |
| Business-rule modification | Detailed review |
| Authentication or authorization | Deep security review |
| Database migration | Detailed data-integrity review |
| Cross-service architectural change | Deep architectural review |
| Critical financial or transactional logic | Rigorous review |

AI can help identify potential issues, but it can also miss incorrect assumptions, subtle business rules, and architectural consequences.

The correct message is that review should be risk-based, not blindly reduced.

**Exact concise answer to give:**

```text
"We adopted a more efficient, risk-based review approach. The agents helped identify common issues and verify adherence to coding guidelines, which reduced repetitive review effort. However, changes involving business logic, security, persistence, or cross-service interactions still required deeper human review. I would never treat AI-generated code as automatically trustworthy."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="39-what-was-your-individual-contribution-to-the-ai-agent-initiative"></a>
### 39. What was your individual contribution to the AI agent initiative?

**Technical understanding**

Be clear about the distinction between the architect who conceptualized the system and your own contribution.

From your transcript:

- The overall Super Agent was conceptualized by your architect.
- It was maintained in a separate repository.
- It was deployed as a VS Code extension.
- You contributed to the repository.
- You helped evolve and improve its skills.
- You used it as part of your development workflow.
- You also contributed to low-level design and helped team members understand requirements.

Do not claim that you designed the entire agent architecture if that was not your role.

**Exact concise answer to give:**

```text
"The overall concept and initial architecture of the Super Agent came from our architect. My contribution was primarily in using it in the development workflow, contributing to its separate repository, and helping evolve its skills and guidelines based on practical development requirements. Apart from that, I continued contributing to low-level designs, implementation, mentoring, and helping developers understand business requirements."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="40-how-do-you-create-or-improve-skills-for-ai-agents"></a>
### 40. How do you create or improve skills for AI agents?

**Technical understanding**

This is an opportunity to demonstrate your understanding of agent engineering.

An agent skill should capture repeatable instructions and domain-specific knowledge that help an agent perform a task consistently.

For a software-development agent, skills might define:

- Repository conventions.
- Architectural boundaries.
- Coding standards.
- Testing expectations.
- API-generation procedures.
- Database modelling rules.
- Pull-request expectations.

A good skill should be specific, actionable, and verifiable.

For example, instead of saying:

"Write clean code."

A more useful instruction would be:

"When implementing an application use case, depend on interfaces defined in the Application layer. Do not reference Infrastructure implementations from Application or Domain projects."

Skills should be tested against real tasks. If an agent repeatedly makes the same mistake, update the relevant skill and verify that the change improves its output.

**Exact concise answer to give:**

```text
"I see agent skills as reusable instructions and domain knowledge that guide an agent towards consistent outcomes. For development agents, I would define repository conventions, architectural rules, coding standards, testing expectations, and specific workflows. I would keep the instructions actionable and validate them against real development tasks, continuously refining them based on recurring mistakes or gaps."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="41-who-designed-and-configured-the-ai-agents"></a>
### 41. Who designed and configured the AI agents?

**Technical understanding**

This is primarily a question about ownership and transparency.

You should clearly acknowledge the architect's contribution while highlighting your own involvement.

**Exact concise answer to give:**

```text
"The overall Super Agent initiative was conceptualized by our architect, who established its initial structure and workflow. It was maintained in a separate repository, and I contributed to that repository, particularly by helping improve its skills and guidelines based on our team's development experience."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="42-are-you-comfortable-relocating-to-mysore-and-working-in-a-hybrid-model"></a>
### 42. Are you comfortable relocating to Mysore and working in a hybrid model?

**Technical understanding**

This is a personal decision rather than a technical question.

Don't give a commitment you cannot honour. The original response was sensible in that you expressed openness but asked about the working model and relocation conditions.

Keep the response positive and professional.

**Exact concise answer to give:**

```text
"I'm open to considering relocation to Mysore. However, I would like to understand the working arrangement, the number of office days, relocation support, and the overall compensation structure before making a final commitment. If these aspects are mutually aligned, I would be happy to consider it."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="43-what-is-your-current-compensation-and-expected-compensation"></a>
### 43. What is your current compensation and expected compensation?

**Technical understanding**

This is a negotiation question. State your current compensation clearly and avoid sounding uncertain about your expectations.

Your transcript recorded:

- Current compensation: approximately ₹47.17 lakh.
- Initial expectation: ₹50 lakh.
- Revised expectation considering relocation: approximately ₹55 lakh.

If these figures are still current, explain the relocation consideration separately rather than making it appear that your expectations are arbitrary.

**Exact concise answer to give:**

```text
"My current annual compensation is approximately ₹47.17 lakh. Initially, I was considering around ₹50 lakh, but considering the relocation requirement and the overall opportunity, my expectation would be in the range of ₹55 lakh. I'm open to discussing the complete compensation structure and role expectations."
```


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="44-what-questions-would-you-ask-the-interviewers-about-the-company-and-role"></a>
### 44. What questions would you ask the interviewers about the company and role?

**Technical understanding**

A prospective architect should evaluate the technical environment and the opportunity to contribute, not just the salary.

Good questions include:

1. "Could you explain the current state of the product or platform? Are we building something from scratch or modernizing an existing solution?"
2. "What are the major architectural challenges the team is currently trying to solve?"
3. "How much ownership would this role have over solution architecture and technical decisions?"
4. "What is the expected balance between hands-on development, technical leadership, and architecture?"
5. "What does the current engineering team structure look like?"
6. "What are the expectations from this role in the first six months?"
7. "How do you approach technical debt, architecture reviews, and engineering standards?"

These questions demonstrate that you are evaluating the role as a long-term technical opportunity.

**Exact concise answer to give:**

```text
"I'd like to understand the current state of the platform, whether the team is building new solutions or modernizing existing systems, and what the major architectural challenges are. I'd also be interested in understanding the ownership expected from this role, particularly around solution design, technical decisions, mentoring, and hands-on development."
```

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="what-i-would-particularly-focus-on-before-your-next-technical-architect-interview"></a>
## What I would particularly focus on before your next Technical Architect interview

Looking at the questions in this interview, five areas where strengthening your conceptual understanding will make a noticeable difference are:

<a id="1-domain-driven-design"></a>
### 1. Domain-Driven Design

**High priority**

Focus on entities, aggregates, aggregate roots, value objects, bounded contexts, and domain invariants.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="2-clean-architecture"></a>
### 2. Clean Architecture

**High priority**

Understand dependency inversion, ownership of abstractions, persistence models versus domain models, and architectural testing.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="3-distributed-systems"></a>
### 3. Distributed Systems

**High priority**

Understand the transactional outbox, idempotency, eventual consistency, retries, optimistic concurrency, and message delivery guarantees.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="4-identity-and-security"></a>
### 4. Identity and Security

**Important**

Study OAuth 2.0, OpenID Connect, Entra External ID, MSAL, PKCE, JWT validation, BFF, and tenant-level authorization.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="5-architecture-and-technical-leadership"></a>
### 5. Architecture and Technical Leadership

**Important**

Practise requirement clarification, architectural trade-offs, design reviews, technical decision records, and risk-based code reviews.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="my-assessment-of-your-interview"></a>
## My assessment of your interview

Your experience is already relevant to a Technical Architect position. You have several strong real-world examples:

- Taking a data platform from MVP to production.
- Working with MDM/TDM microservice boundaries.
- Designing cloud-native Azure workloads.
- Implementing CQRS and event-driven processing.
- Working with RavenDB read models and indexing.
- Leading developers technically and conducting design and code reviews.
- Contributing to an AI-assisted development workflow.

The main improvement is not necessarily acquiring more technologies. It is learning to articulate the **why behind your existing technical decisions**.

For example, instead of just saying, "We used CQRS and RavenDB," explain why the read and write models were separated, what problem that solved, and what consistency trade-offs it introduced.

Similarly, instead of just saying, "We used microservices," explain how the business boundaries were identified, why MDM and TDM were separated, and how you managed communication and consistency.

That is the difference between presenting yourself as an experienced senior developer and presenting yourself as someone ready to take architectural ownership.

> **Important note:** The concise answers above are suggested interview responses, not claims that you implemented every technology discussed. In particular, keep your distinction between your actual MSAL experience and your architectural understanding clear.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="recommendation"></a>
## Recommendation

Use these answers as a study guide first, not as scripts to memorize. Practise explaining each technical concept in your own words, using your AgData examples. That will help you handle follow-up questions rather than just the original question.

The source transcript for these questions is your uploaded interview recording, **Standard recording 2 - Transcription.txt**.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

