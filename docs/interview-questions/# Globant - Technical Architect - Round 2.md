# Interviewer Questions – Full Stack .NET Architect (Round 2)

**Source:** `Standard recording 5 (1).doc`  
**Scope:** Interviewer questions, prompts, probes, and follow-ups, grouped by subject.

> **Transcript attribution note:** The recording's automatic speaker labels are inconsistent: the interviewer appears as Speaker 1 at the beginning and later often as Speaker 2 or Speaker 3, while some candidate answers are labelled Speaker 1. To avoid omitting questions, this extraction follows the conversational roles and turn context, not the speaker label alone. Wording has been lightly cleaned for readability; unclear or incomplete phrases are marked **[unclear in transcript]**.

<a id="table-of-contents"></a>

## Table of Contents

- [1. Opening, experience and role expectations](#opening-experience-and-role-expectations)
- [2. AI, agentic development and developer productivity](#ai-agentic-development-and-developer-productivity)
    - [Agent ecosystem and implementation](#agent-ecosystem-and-implementation)
    - [MCP versus REST APIs](#mcp-versus-rest-apis)
    - [Copilot, Claude and working with files](#copilot-claude-and-working-with-files)
    - [RAG and AI workflow setup](#rag-and-ai-workflow-setup)
- [3. System design: high-scale BookMyShow-style application](#system-design-bookmyshow-style)
    - [Requirements and scope](#requirements-and-scope)
    - [Architecture and tenancy](#architecture-and-tenancy)
    - [Synchronous and asynchronous communication](#synchronous-and-asynchronous-communication)
    - [Availability, resilience and transactional outbox](#availability-resilience-and-transactional-outbox)
    - [Cross-cutting concerns and service-to-service communication](#cross-cutting-concerns-and-service-communication)
    - [Saga pattern](#saga-pattern)
- [4. API gateway, identity, authentication and security](#api-gateway-identity-authentication-and-security)
- [5. Data access, ORM and Azure Functions](#data-access-orm-and-azure-functions)
    - [Entity Framework versus other data-access approaches](#entity-framework-versus-other-data-access)
    - [Async/await code-reading exercise](#async-await-code-reading-exercise)
- [6. Database performance and scaling](#database-performance-and-scaling)
- [7. Redis caching and cache-stampede handling](#redis-caching-and-cache-stampede)
- [8. Performance metrics and .NET platform knowledge](#performance-metrics-and-dotnet-platform)
- [9. Observability and monitoring](#observability-and-monitoring)
- [10. Angular and frontend state management](#angular-and-frontend-state-management)
- [11. Candidate questions / discussion about the company](#candidate-questions-and-company-discussion)
- [12. Coverage and extraction notes](#coverage-and-extraction-notes)

<a id="opening-experience-and-role-expectations"></a>

## 1. Opening, experience and role expectations

**Before we start the interview, is it okay if we record this session?**

---

**Can you rate yourself out of five on the areas/technologies listed, and tell me how comfortable you are? We will proceed based on those ratings.**

---

**Do you know about the requirement for which you are giving this interview?**

---

**How would you rate your knowledge/comfort with NFRs?**

---

**So, you would grade yourself a three?**

---

**Have you worked on any proposals in your previous experience?**

---

**You haven't worked on proposals directly; what about [the next area is unclear in the transcript]?**

---

**How comfortable are you with communicating with clients and management, including higher leadership?**

---

**You rated yourself five, which suggests you are very comfortable with design patterns. On what basis did you give yourself that rating?**

---

**So perhaps you have used the concept but don't know its name. Is that what happened?**

---

**You rated yourself around three in AI. Can you elaborate on your experience/contributions?**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="ai-agentic-development-and-developer-productivity"></a>

## 2. AI, agentic development and developer productivity

<a id="agent-ecosystem-and-implementation"></a>

### Agent ecosystem and implementation
**Which technology stack did you use to create this agent ecosystem?**

---

**Are you saying you created an instruction file containing all the instructions?**

---

**So, were you using something else [in addition to the tools already mentioned]? [Follow-up; wording unclear]**

---

**Did all these agents have [their own instructions/skills]? [Wording unclear; asked while clarifying the agent setup]**

---

**How were you integrating these agents with GitHub Copilot?**

---

**In that agent ecosystem, were you consuming any MCP servers and tools?**

---

**How can these MCP servers be hosted? You consume an MCP server; have you created your own MCP server?**

---

**Even if you haven't created one, have you tried hosting an MCP server created by your team?**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="mcp-versus-rest-apis"></a>

### MCP versus REST APIs
**What is the difference between MCP and REST APIs, and when should I use each approach?**

  **Answer:** REST is a general API style for applications to exchange data over HTTP, while MCP is an AI-oriented protocol that gives an AI host _(an application or runtime that connects an AI model to tools and context—managing prompts, tool discovery and invocation, authentication, permissions, and returning tool results to the model.)_ a standard way to discover and invoke tools, plus optional resources and prompts. MCP typically wraps or calls REST APIs rather than replacing them.

  The **AI tool contract** means MCP exposes a machine-readable description of a capability, including its name, purpose, input schema, required fields, output format, invocation details, authentication or permission context, and optional metadata. For example, an MCP tool can describe `getJiraIssue`, a description for retrieving an issue, and an `issueKey` string parameter. The MCP server then translates the call into the underlying REST request.

  OpenAPI or Swagger documentation can provide nearly the same operation details: name, description, endpoint, HTTP method, parameters, request and response schemas, authentication, and errors. An agent can read OpenAPI, select an operation, construct an HTTP request, invoke it, and interpret the response if it has an HTTP client and appropriate authentication and guardrails.

  MCP becomes useful as a **standardization and discovery layer**, not as a prerequisite:

  - It gives hosts a consistent protocol for tools, resources, and prompts.
  - It separates tool discovery and invocation from one-off OpenAPI adapters.
  - It allows one MCP host to consume many MCP servers without embedding each API’s HTTP details.
  - It can expose capabilities and permissions using a common lifecycle and transport.

  OpenAPI remains more natural for existing REST APIs. MCP is not inherently more intelligent or necessary.

  So an interview-ready correction is:

  > MCP is not required for AI agents to use REST APIs. An agent can consume OpenAPI/Swagger and invoke endpoints autonomously. MCP mainly provides a standardized protocol for exposing tools and context to AI hosts, while REST/OpenAPI provides the underlying API contract.

  The strongest architecture is often to keep REST/OpenAPI as the API contract and expose selected operations through MCP when agent interoperability and dynamic discovery provide enough value to justify the additional layer.

  REST exposes resource and operation endpoints that application code must understand and call explicitly. MCP exposes discoverable capabilities through a structured protocol for AI clients, including tool names, schemas, results, and optional resources or prompts. The fundamental difference is the intended consumer and integration contract, although HTTP and REST remain possible underneath MCP.

  For a fresher, MCP can be explained as a **standard adapter between an AI assistant and external systems**: it tells the assistant what tools are available, how to call them, and what data or results to expect. Use REST for normal applications, services, mobile apps, and fixed workflows. Use MCP when an AI agent must dynamically discover and call tools such as Jira, Azure DevOps, databases, or file systems.

  Neither approach is universally better. REST has mature tooling, predictable control flow, lower integration complexity for applications, fine-grained API governance, and often fewer protocol or token costs. MCP improves AI agent discovery, standardization, and composability, but adds another layer and may increase context or token usage, security boundaries, lifecycle management, and operational complexity.

  Direct REST consumption is appropriate when business logic is deterministic or the caller is a normal application. MCP is justified when an AI agent gains value from tool discovery and interoperability across many systems. MCP does not replace the REST API and should not be used merely to spend more tokens.

  Besides tools, which are essentially functions/APIs, MCP servers can also expose resources and prompts:

  - **Tools:** Callable operations or functions, such as `createJiraIssue(issueDetails)` or `getCustomer(id)`. MCP invokes these to perform actions.
  - **Resources:** Read-only contextual data exposed by a server, identified by a URI. Examples include `file:///docs/design.md`, database record URIs, Jira issue content, or API documentation. The host or user can read these and attach them to the model’s context.
  - **Prompts:** Reusable, named instruction templates exposed by the server. For example, a `code_review` prompt might accept a file path and predefined standards, then guide the model through a consistent review.

  The key difference:

  | MCP capability | Purpose | Typical behavior |
  |---|---|---|
  | Tool | Perform an operation | Changes or retrieves something |
  | Resource | Provide contextual data | Read-only data for the model |
  | Prompt | Provide reusable instructions | Tells the model how to perform a task |

  MCP prompts are **server-provided templates**, not individual chat messages sent only by the user. A host may list and execute them, but MCP does not automatically execute or submit them as a tool call.

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="copilot-claude-and-working-with-files"></a>

### Copilot, Claude and working with files
**Given a set of Excel files, how would you use Copilot or another AI assistant to summarise them and extract relevant data? What steps would you follow?**

  **Answer:** I would first check whether the data is permitted to be uploaded or processed under the organisation's data-handling policy. For smaller files, I could use Copilot in Excel or an approved AI chat workspace, add the relevant workbook(s), and ask it to describe the sheets, identify headers and data types, and return a summary. I would then give a precise extraction request, for example: “Combine these files by the `CustomerId` column, remove duplicates, filter records after 1 January 2026, and return the aggregated revenue by region.”

---

**Do you need to use VS Code for AI-assisted file work, and what differences do you observe between Copilot, Claude, and working with VS Code and Claude?**

  **Answer:** No. VS Code is not required; the appropriate interface depends on the task and the organisation's approved tools. Copilot is available in IDEs, terminals, Microsoft 365 applications, and other integrated experiences. Claude is available through its chat/application interfaces and, where supported, through coding-agent integrations or third-party extensions. VS Code is mainly useful when work requires code changes, local file access, terminal automation, an agent workflow, or tight integration with the repository.

  | Interface/workflow | Typical strength | Use it when |
  |---|---|---|
  | Copilot in VS Code | Repository context, code editing, test execution, workspace instructions, and IDE tool integration | Implementing or reviewing changes across the source tree |
  | Copilot in Microsoft 365 | Content and document/workbook interaction within Microsoft 365 | The work is inside an approved Office application |
  | Claude chat/application | Long-context analysis and drafting, with web or application integrations as available | Reviewing, summarising, or discussing supplied documents without a repository workflow |
  | Claude within VS Code or as a coding agent | File-aware coding-agent behaviour and terminal-style workflows, depending on the integration | You use Claude through an approved extension or agent and need repository operations |

  The practical difference is often the host and available tools, not merely the model. A VS Code agent can read local files, edit code, run commands, and use MCP tools according to its permissions; a separate chat may only accept uploaded documents or have access to a connected workspace. Claude in VS Code should produce a similar repository-oriented workflow where it has comparable context and tools, although the exact commands, prompts, and permission model differ.

  I would choose the tool based on the task: VS Code and a coding agent for repository changes and repeatable automation, Copilot or Excel for a workbook workflow inside Microsoft 365, and Claude or another approved assistant for independent document analysis. The model should not receive more access than necessary, and sensitive files should remain within approved environments.

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="rag-and-ai-workflow-setup"></a>

### RAG and AI workflow setup
**Have you set up any RAG pipeline?**

  **Answer:** Yes, I would describe a RAG pipeline by separating it into ingestion, retrieval, and generation. During ingestion, documents are validated, cleaned, chunked, enriched with metadata, and converted into embeddings stored in a vector database or search index; at query time, the system retrieves relevant chunks using semantic or hybrid search, applies filtering and reranking, adds the best evidence to a grounded prompt, and sends it to the model with citation-ready source references. The implementation should include access control, chunk traceability, prompt and retrieval configuration, evaluation datasets, quality metrics, caching, monitoring, and fallback behaviour rather than relying only on a successful demo.

---

**You mentioned [Azure AI/Foundry — wording unclear]. Have you worked on that or anything similar?**

  **Answer:** Azure AI Foundry or a similar managed AI platform can be used to manage model deployments, prompts, evaluation, and application tooling, but the exact experience should be stated accurately. I have worked with the underlying concepts and Azure services used for AI applications, including hosted models, embedding and vector search, Azure data sources, managed identities, monitoring, and secure application integration; if Azure AI Foundry itself was not used, I would say that directly and explain the equivalent platform or framework used instead.

---

**What were you using for code review?**

  **Answer:** I would use GitHub Copilot or an equivalent AI-assisted review tool to prepare a first-pass review for correctness, security, performance, tests, and coding conventions, while a human reviewer makes the final decision. The AI can summarise diffs, identify suspicious patterns, explain unfamiliar code, suggest fixes, and generate test ideas, but it should not approve changes or replace engineering judgment. Repository instructions, quality gates, static analysis, automated tests, dependency checks, and branch policies provide the deterministic checks around the AI workflow.

---

**What is the difference between Ask mode and Plan/Agent mode? [The recording wording is fragmented; the interviewer appears to ask for a distinction between the modes.]**

  **Answer:**
  
  **Ask mode** is primarily conversational: the assistant answers questions and explains code or options using the available context without independently changing the workspace.
  
  **Plan mode** produces a structured implementation approach, but it is usually separate from execution.
  
  **Agent mode** can act as an implementation loop, gathering context, editing files, running commands or tests, and iterating toward a goal within granted permissions.
  
  The choice depends on whether the need is understanding, design, or end-to-end implementation, and any agent must remain constrained by approvals, repository instructions, and review before deployment.

---

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="system-design-bookmyshow-style"></a>

## 3. System design: high-scale BookMyShow-style application

<a id="requirements-and-scope"></a>

### Requirements and scope

**Design a BookMyShow-like system for India that is heavily used. It should achieve a 99th-percentile response time within about a second (the exact millisecond target is unclear) and handle [transcribed as “five concurrent users”; likely a scale figure, but unclear].**

---

**Should the system cover only movie bookings, or bookings for anything?**

---

**The system should be end-to-end, including payments. How would you account for that?**

---

**What about the front end? [Brief/interrupted prompt]**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="architecture-and-tenancy"></a>

### Architecture and tenancy
**You mentioned a tenant-based approach. On what basis would you create a tenant?**

---

**What is multi-tenancy architecture?**

---

**In this movie-booking case, I don't understand on what basis you would create a tenant. Can you explain it?**

---

**You have selected different databases for different services. How would the microservices communicate with each other?**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="synchronous-and-asynchronous-communication"></a>

### Synchronous and asynchronous communication
**For synchronous communication, what options/approaches are available?**

---

**For asynchronous communication, which would you use: event-driven communication or a service bus?**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="availability-resilience-and-transactional-outbox"></a>

### Availability, resilience and transactional outbox
**I want to make the application highly available—not in terms of disaster recovery. Suppose the Service Bus goes down. What options do you have? How would you prevent the entire application from going down because one component or Azure service is unavailable?**

---

**Focusing specifically on the transactional outbox: you are writing to two places—the queue and the database. How would you handle this dual-write problem?**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="cross-cutting-concerns-and-service-communication"></a>

### Cross-cutting concerns and service-to-service communication
**Each service has metadata and cross-cutting concerns such as logging and rate limiting. These need to be handled at the microservice level. How do you handle them?**

---

**Rate limiting solves one problem. There are other concerns/metadata that each service needs to handle. How would you handle those?**

---

**Can you explain this in more detail? Have you worked on anything else in inter-service communication to handle such metadata and cross-cutting concerns?**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="saga-pattern"></a>

### Saga pattern
**In the Saga pattern, there are two approaches: orchestration and choreography. What is the difference between them?**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="api-gateway-identity-authentication-and-security"></a>

## 4. API gateway, identity, authentication and security

**Have you heard about a zero-trust network?**

---

**What are the benefits of an API gateway?**

---

**In which cases do we use OAuth?**

---

**What is the difference between an authorization code and an access token in OAuth?**

---

**What is the difference between an access token and an ID token?**

---

**Is an ID token a type of access token?**

---

**Do you know what an anti-forgery token is, and how to implement it?**

---

**What are the types of encryption? [The interviewer repeats/corrects the wording in the recording.]**

---

**Can you explain the difference? Imagine you are teaching me, a fresher: what is the difference between threading and async/await? Are they the same thing?**

---

**What is the difference between PUT and POST?**

---

**Can you state the key difference in one word? [Follow-up to PUT versus POST; exact wording is unclear.]**

---

**HTTP 429 error. [The interviewer appears to prompt the candidate to identify/explain the status code; the transcript does not preserve a complete question.]**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="data-access-orm-and-azure-functions"></a>

## 5. Data access, ORM and Azure Functions

<a id="entity-framework-versus-other-data-access"></a>

### Entity Framework versus other data-access approaches
**What about [the next topic is cut off/unclear]?**

---

**Which is faster: [the alternative discussed in the interview, apparently Dapper] or Entity Framework?**

---

**If the alternative is faster, why do most people use Entity Framework nowadays?**

---

**I will give you a query. Can you tell me whether it will produce a warning, an error, or whether everything will be fine?**

---

**Meanwhile, can you tell me any limitations of Azure Functions?**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="async-await-code-reading-exercise"></a>

### Async/await code-reading exercise
**Can you explain this code? How will it flow, and what will happen when it runs?**

---

**But that method is also async, isn't it? [Follow-up checking the candidate's interpretation of the code.]**

---

**Let's assume `Dashboard` is an async type. Does that change your answer?**

---

**Apart from the issue you identified, do you see any other issue with the dashboard code?**

---

**How much time will this process take? There are one-second delays in the calls, aren't there?**

---

**Now let's remove `.Result`. Is there any issue with the return statement?**

---

**I want to understand whether this code will produce a compile/runtime error or whether it will run.**

---

**You are trying to consume the order, which is not available, right?**

---

**Could the order become available because the alert call is waiting anyway? If the order call takes one second, might its result be available by the time the alert response comes back?**

---

**Is there a more efficient way to get this done?**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="database-performance-and-scaling"></a>

## 6. Database performance and scaling

**Let's talk more about performance. A table that previously returned data in roughly 200–300 milliseconds (the transcript is garbled here) now contains millions of records. How can you improve its performance?**

---

**Indexing and sharding are options. Before sharding, what else could you do?**

---

**Here's a hint: the data is segregated by state—some records belong to Uttar Pradesh, some to another state, and some to Maharashtra. Given that regional segregation, what could you do?**

---

**Have you worked with Redis? Have you ever encountered any issues with Redis?**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="redis-caching-and-cache-stampede"></a>

## 7. Redis caching and cache-stampede handling

**Suppose a cache is used by millions of users and contains a very important key. When that key is about to expire, how would you handle the scenario?**

---

**The key is about to expire while millions of users are hitting it. What would you do?**

---

**You mentioned cache invalidation, but that does not address this situation. The data is still valid and heavily used. How would you handle it?**

---

**Consider two scenarios: the key is about to expire, or the underlying data has changed. In either case, millions of users may need the data and the database could be hit. How would you avoid that or handle it?**

---

**Are we talking about the cache-invalidation scenario?**

---

**When the item is not in the in-memory cache, the lookup goes to Redis and then to the database if it is invalidated/missing. How would you hold or coordinate simultaneous requests for the same key? How would you ensure only one request goes to the backend and the remaining requests use the cache once it has been repopulated?**

---

**Do you know the name of the pattern/technique? [The recording is fragmented; the interviewer says they cannot recall the exact name.]**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="performance-metrics-and-dotnet-platform"></a>

## 8. Performance metrics and .NET platform knowledge

**What does the 99th percentile mean in terms of performance?**

---

**From your perspective, can you point out three key differences between .NET Core and ASP.NET/.NET Framework 4.7 or 4.8? [The interviewer clarifies the comparison in the recording.]**

---

**When we say platform independence, where can we deploy the service?**

---

**Suppose I want to deploy it somewhere else. What does that mean for deployment?**

---

**For .NET Framework, is there anything comparable for Unix or other operating systems?**

---

**So far, we have platform independence and open source. Apart from performance, can you think of any other key technical feature?**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="observability-and-monitoring"></a>

## 9. Observability and monitoring

**Have you worked on microservices? Suppose management wants a dashboard showing how the microservices are performing and how many issues they have. How would you present that data?**

---

**What is the difference between Grafana and Prometheus?**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="angular-and-frontend-state-management"></a>

## 10. Angular and frontend state management

**You are very comfortable with Angular, right?**

---

**Is there something called Material in Angular? [The interviewer is trying to recall/confirm Angular Material; the wording is fragmented.]**

---

**How do you manage state in Angular? [The transcript wording is garbled around “state management”; this is the apparent topic of the prompt.]**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="candidate-questions-and-company-discussion"></a>

## 11. Candidate questions / discussion about the company (not interviewer technical questions)

The following are interviewer-side discussion prompts or conversational questions near the end. They are retained separately because they are not part of the technical assessment.

**Are you based in Pune or somewhere else?**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="coverage-and-extraction-notes"></a>

## 12. Coverage and extraction notes

**Questions are grouped by topic rather than presented as one flat chronological list.**

---

**Follow-up probes are included under the relevant topic, including repeated clarification questions and code-walkthrough prompts.**

---

**Some transcript turns have incomplete or inaccurate automatic speech recognition. Where the precise wording could not be recovered, the entry is labelled [unclear in transcript] rather than silently inventing missing wording.**

---

**The recording contains a few interviewer statements that set requirements rather than form grammatical questions (for example, the BookMyShow system-design scenario). These are included because they establish the task the candidate was asked to solve.**

---

**A few speaker labels appear to switch mid-recording. The extraction therefore uses the conversational role and surrounding exchange to identify interviewer prompts, rather than mechanically selecting every line tagged “Speaker 1”.**

---


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>
