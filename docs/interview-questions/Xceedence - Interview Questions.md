# Xceedence Interview Questions

## Table of Contents

- [IAM (Identity and Access Management)](#iam-identity-and-access-management)
    - [1. Explain IAM in simple language](#1-explain-iam-in-simple-language)
    - [2. What are the main components of IAM?](#2-what-are-the-main-components-of-iam)
    - [3. How do we implement IAM in a .NET application?](#3-how-do-we-implement-iam-in-a-net-application)
    - [4. What is the difference between IAM, RBAC, OAuth and JWT?](#4-what-is-the-difference-between-iam-rbac-oauth-and-jwt)
    - [5. How to answer this in your Technical Architect interview](#5-how-to-answer-this-in-your-technical-architect-interview)
- [What is Microsoft Entra ID?](#what-is-microsoft-entra-id)
    - [1. Simple example](#1-simple-example)
    - [2. What does Microsoft Entra ID manage?](#2-what-does-microsoft-entra-id-manage)
    - [3. How does a .NET Technical Architect use it?](#3-how-does-a-net-technical-architect-use-it)
    - [4. Is Microsoft Entra ID the same as Active Directory?](#4-is-microsoft-entra-id-the-same-as-active-directory)
    - [5. Interview-ready answer](#5-interview-ready-answer)
- [Interview Question: As a Technical Architect, how do you ensure coding and architecture standards are followed across teams and projects?](#interview-question-as-a-technical-architect-how-do-you-ensure-coding-and-architecture-standards-are-followed-across-teams-and-projects)
    - [1. Establish clear, documented standards](#1-establish-clear-documented-standards)
    - [2. Make standards enforceable through automation](#2-make-standards-enforceable-through-automation)
    - [3. Enforce architecture standards, not just coding standards](#3-enforce-architecture-standards-not-just-coding-standards)
    - [4. Establish a governance and review process](#4-establish-a-governance-and-review-process)
    - [5. Ensure consistency across multiple projects and teams](#5-ensure-consistency-across-multiple-projects-and-teams)
    - [6. Measure compliance and effectiveness](#6-measure-compliance-and-effectiveness)
    - [7. How would I implement this in practice?](#7-how-would-i-implement-this-in-practice)
    - [8. Interview-ready answer](#8-interview-ready-answer)
    - [9. Likely follow-up questions](#9-likely-follow-up-questions)
- [HTTP 502 vs 503 — Interview Explanation](#http-502-vs-503--interview-explanation)
    - [1. What is 502 Bad Gateway?](#1-what-is-502-bad-gateway)
    - [2. What is 503 Service Unavailable?](#2-what-is-503-service-unavailable)
    - [3. Key differences](#3-key-differences)
    - [4. What about 504 Gateway Timeout?](#4-what-about-504-gateway-timeout)
    - [5. As a Technical Architect, how would you troubleshoot these errors?](#5-as-a-technical-architect-how-would-you-troubleshoot-these-errors)
- [503 means service unavailable. Then does that mean that the server itself is down? If that's the case, who is sending the 503 service unavailable error code?](#503-means-service-unavailable-then-does-that-mean-that-the-server-itself-is-down-if-thats-the-case-who-is-sending-the-503-service-unavailable-error-code)
    - [1. Scenario A: The application server is running, but the application is overloaded](#1-scenario-a-the-application-server-is-running-but-the-application-is-overloaded)
    - [2. Scenario B: The application server is completely down](#2-scenario-b-the-application-server-is-completely-down)
    - [3. What if the entire server is down?](#3-what-if-the-entire-server-is-down)
    - [4. The architectural principle to remember](#4-the-architectural-principle-to-remember)
- [What is a Reverse Proxy? What is Nginx?](#what-is-a-reverse-proxy-what-is-nginx)
    - [1. How does it work?](#1-how-does-it-work)
    - [2. What purpose does a reverse proxy serve?](#2-what-purpose-does-a-reverse-proxy-serve)
    - [3. What if we don't use a reverse proxy?](#3-what-if-we-dont-use-a-reverse-proxy)
- [Constructor vs builder vs factory](#constructor-vs-builder-vs-factory)
    - [1. Constructor vs Factory vs Builder](#1-constructor-vs-factory-vs-builder)
    - [2. Why isn't a constructor enough?](#2-why-isnt-a-constructor-enough)
    - [3. Why do we need a Builder if we have a constructor?](#3-why-do-we-need-a-builder-if-we-have-a-constructor)
    - [4. How do I decide which one to use?](#4-how-do-i-decide-which-one-to-use)
    - [5. What should you know as a .NET Technical Architect?](#5-what-should-you-know-as-a-net-technical-architect)
- [Does Azure Service Bus use a pull or push architecture?](#does-azure-service-bus-use-a-pull-or-push-architecture)
    - [1. How does it work?](#1-how-does-it-work-1)
    - [2. Why does it sometimes look like push?](#2-why-does-it-sometimes-look-like-push)
    - [3. Interview-ready answer](#3-interview-ready-answer)
- [How does Microservice A communicate with Microservice B?](#how-does-microservice-a-communicate-with-microservice-b)
    - [1. Synchronous communication — HTTP / REST](#1-synchronous-communication--http--rest)
    - [2. Asynchronous communication — Message broker](#2-asynchronous-communication--message-broker)
    - [3. Which approach should an architect choose?](#3-which-approach-should-an-architect-choose)
    - [4. How does Service A know where Service B is?](#4-how-does-service-a-know-where-service-b-is)
    - [5. What about authentication between services?](#5-what-about-authentication-between-services)
    - [Interview-ready answer](#interview-ready-answer)
- [Interview Question: How do you prevent accidental upgrades to paid or commercially licensed NuGet packages?](#interview-question-how-do-you-prevent-accidental-upgrades-to-paid-or-commercially-licensed-nuget-packages)
    - [1. Pin approved package versions](#1-pin-approved-package-versions)
    - [2. Add automated license-compliance checks to CI/CD](#2-add-automated-license-compliance-checks-to-cicd)
    - [3. Enforce an approved package allowlist](#3-enforce-an-approved-package-allowlist)
    - [4. Protect the deployment pipeline](#4-protect-the-deployment-pipeline)
    - [5. How do you handle transitive dependencies?](#5-how-do-you-handle-transitive-dependencies)
    - [6. What if the package has a license change but the version is still allowed?](#6-what-if-the-package-has-a-license-change-but-the-version-is-still-allowed)
    - [Interview-ready answer](#interview-ready-answer-1)
- [Session Storage vs Local Storage vs Cookies](#session-storage-vs-local-storage-vs-cookies)
    - [1. Quick comparison](#1-quick-comparison)
    - [2. Simple examples](#2-simple-examples)
    - [3. What is a server-side session?](#3-what-is-a-server-side-session)
    - [4. Which should you use in an Angular + .NET application?](#4-which-should-you-use-in-an-angular--net-application)
- [What protocol does Azure Service Bus use? Explain AMQP in simple language. How does AMQP compare against HTTP protocol?](#what-protocol-does-azure-service-bus-use-explain-amqp-in-simple-language-how-does-amqp-compare-against-http-protocol)
- [Azure Service Bus: AMQP vs HTTP](#azure-service-bus-amqp-vs-http)
    - [1. What is AMQP in simple language?](#1-what-is-amqp-in-simple-language)
    - [2. How does AMQP compare with HTTP?](#2-how-does-amqp-compare-with-http)
    - [3. AMQP vs HTTP: Key differences](#3-amqp-vs-http-key-differences)
    - [4. What does HTTP communication look like?](#4-what-does-http-communication-look-like)
    - [5. Can Azure Service Bus use HTTP instead of AMQP?](#5-can-azure-service-bus-use-http-instead-of-amqp)
    - [6. Interview-ready answer](#6-interview-ready-answer)
- [What is the difference between a browser's session storage, local storage, and cookies?](#what-is-the-difference-between-a-browsers-session-storage-local-storage-and-cookies)
    - [1. Quick comparison](#1-quick-comparison-1)
    - [2. Simple examples](#2-simple-examples-1)
    - [3. How does authentication work with cookies?](#3-how-does-authentication-work-with-cookies)
    - [4. Which should you use in an Angular application?](#4-which-should-you-use-in-an-angular-application)
    - [1. How does HTTPS prevent interception?](#1-how-does-https-prevent-interception)
    - [2. What other protections are used?](#2-what-other-protections-are-used)
    - [3. What if the attacker still steals the cookie?](#3-what-if-the-attacker-still-steals-the-cookie)
    - [4. Architect's takeaway](#4-architects-takeaway)
- [What is a session? why or how do some apps maintain a session, while others don't? why do we need a session?](#what-is-a-session-why-or-how-do-some-apps-maintain-a-session-while-others-dont-why-do-we-need-a-session)
- [1. What is a session?](#1-what-is-a-session)
    - [2. How does a session work?](#2-how-does-a-session-work)
    - [3. Why do we need sessions?](#3-why-do-we-need-sessions)
    - [4. Why do some applications maintain sessions while others don't?](#4-why-do-some-applications-maintain-sessions-while-others-dont)
    - [5. Does every logged-in application have a session?](#5-does-every-logged-in-application-have-a-session)
    - [Interview-ready answer](#interview-ready-answer-2)
- [Application Security Summary](#application-security-summary)
    - [1. Tree of application authentication and session approaches](#1-tree-of-application-authentication-and-session-approaches)
    - [2. Detailed tree: where do cookies, sessions, JWTs, and OAuth fit?](#2-detailed-tree-where-do-cookies-sessions-jwts-and-oauth-fit)
    - [3. How do real-world applications combine these approaches?](#3-how-do-real-world-applications-combine-these-approaches)
    - [4. The mental model to remember](#4-the-mental-model-to-remember)
- [Running an asp.net web application opens a black console window? does that mean it is a console application? how does it then behave as a web server and accepts http requests without being deployed?](#running-an-aspnet-web-application-opens-a-black-console-window-does-that-mean-it-is-a-console-application-how-does-it-then-behave-as-a-web-server-and-accepts-http-requests-without-being-deployed)
    - [1. Why does a black console window appear?](#1-why-does-a-black-console-window-appear)
    - [2. How does it accept HTTP requests without being deployed?](#2-how-does-it-accept-http-requests-without-being-deployed)
    - [3. Why does an ASP.NET Core project look like a console application?](#3-why-does-an-aspnet-core-project-look-like-a-console-application)
    - [4. What happens in production?](#4-what-happens-in-production)
- [Explain in short and simple language why do I see a console window while running or debugging the ASP.NET Core application locally](#explain-in-short-and-simple-language-why-do-i-see-a-console-window-while-running-or-debugging-the-aspnet-core-application-locally)
- [So is it kestrel the build and web server that is causing the console window to open? And if the same application is deployed in production using Kestrel, will the console window also show up on the production machine?](#so-is-it-kestrel-the-build-and-web-server-that-is-causing-the-console-window-to-open-and-if-the-same-application-is-deployed-in-production-using-kestrel-will-the-console-window-also-show-up-on-the-production-machine)
- [If we are calling  a third party API which has a rate limiting implemented(eg. 500 requests/second), how will you prevent violating this rate-limit so that our requests don't fail. As a third party API provider, what response will you send when the rate limit exceeds and how will you implement this rate limit?](#if-we-are-calling-a-third-party-api-which-has-a-rate-limiting-implementedeg-500-requestssecond-how-will-you-prevent-violating-this-rate-limit-so-that-our-requests-dont-fail-as-a-third-party-api-provider-what-response-will-you-send-when-the-rate-limit-exceeds-and-how-will-you-implement-this-rate-limit)
    - [1. As an API consumer: Prevent exceeding 500 requests/second](#1-as-an-api-consumer-prevent-exceeding-500-requestssecond)
    - [2. As an API provider: Enforce the rate limit](#2-as-an-api-provider-enforce-the-rate-limit)
    - [3. Important architect-level considerations](#3-important-architect-level-considerations)
    - [Interview-ready answer](#interview-ready-answer-3)
- [Explain with example how we can implement a centralized outbound integration layer with a rate limiter to protect the third-party API](#explain-with-example-how-we-can-implement-a-centralized-outbound-integration-layer-with-a-rate-limiter-to-protect-the-third-party-api)
    - [1. Architecture](#1-architecture)
    - [2. Implement it in .NET](#2-implement-it-in-net)
    - [3. What happens when 1,000 requests arrive at once?](#3-what-happens-when-1000-requests-arrive-at-once)
    - [4. What if we have multiple microservices or instances?](#4-what-if-we-have-multiple-microservices-or-instances)
    - [5. What about a `429` returned by the third-party API?](#5-what-about-a-429-returned-by-the-third-party-api)
    - [The architectural takeaway](#the-architectural-takeaway)
- [I'm keen to see an example for production system with multiple microservices.](#im-keen-to-see-an-example-for-production-system-with-multiple-microservices)
    - [1. Production architecture](#1-production-architecture)
    - [2. Example: How the requests flow](#2-example-how-the-requests-flow)
    - [3. Implement the distributed limiter with Redis](#3-implement-the-distributed-limiter-with-redis)
    - [4. Important production safeguards](#4-important-production-safeguards)
    - [5. What if the caller needs an immediate response?](#5-what-if-the-caller-needs-an-immediate-response)
- [How will you decide between various azure compute services? what will be the requirements criteria while choosing a compute service?](#how-will-you-decide-between-various-azure-compute-services-what-will-be-the-requirements-criteria-while-choosing-a-compute-service)
    - [1. Azure compute services and when to choose them](#1-azure-compute-services-and-when-to-choose-them)
    - [2. What requirements criteria should I evaluate?](#2-what-requirements-criteria-should-i-evaluate)
    - [3. A quick decision tree](#3-a-quick-decision-tree)
    - [4. Example: Choosing compute for an enterprise .NET system](#4-example-choosing-compute-for-an-enterprise-net-system)
    - [5. How I would make the final decision](#5-how-i-would-make-the-final-decision)
- [If a microservice has pulled a message from ASB, and half way in the processing the node/instance crashes? How should such a scenario be handled? What will happen of that message from ASB? What will happen of the incomplete committed data to the database? How will you deal with this scenario?](#if-a-microservice-has-pulled-a-message-from-asb-and-half-way-in-the-processing-the-nodeinstance-crashes-how-should-such-a-scenario-be-handled-what-will-happen-of-that-message-from-asb-what-will-happen-of-the-incomplete-committed-data-to-the-database-how-will-you-deal-with-this-scenario)
    - [1. What happens to the message in Azure Service Bus?](#1-what-happens-to-the-message-in-azure-service-bus)
    - [2. What happens to partially committed database data?](#2-what-happens-to-partially-committed-database-data)
    - [3. How I would design the solution](#3-how-i-would-design-the-solution)
    - [4. .NET implementation example](#4-net-implementation-example)
    - [5. What if processing involves multiple systems?](#5-what-if-processing-involves-multiple-systems)
    - [6. Other production considerations](#6-other-production-considerations)
    - [Interview-ready answer](#interview-ready-answer-4)
- [Explain me what happens in this scenario: If the lock expires while the original consumer is still running, another consumer may receive the message too. Wouldn't this result into multiple processing of the same message. Explain in short.](#explain-me-what-happens-in-this-scenario-if-the-lock-expires-while-the-original-consumer-is-still-running-another-consumer-may-receive-the-message-too-wouldnt-this-result-into-multiple-processing-of-the-same-message-explain-in-short)
- [What does it mean when we say a user is logged in? How will you implement a logout API? What will you do in the API?](#what-does-it-mean-when-we-say-a-user-is-logged-in-how-will-you-implement-a-logout-api-what-will-you-do-in-the-api)
    - [1. What does it mean when we say a user is logged in?](#1-what-does-it-mean-when-we-say-a-user-is-logged-in)
    - [2. How would you implement a logout API?](#2-how-would-you-implement-a-logout-api)
    - [3. What should happen on logout?](#3-what-should-happen-on-logout)
- [What does the line WebApplication.CreateBuilder(args) do?](#what-does-the-line-webapplicationcreatebuilderargs-do)

## IAM (Identity and Access Management)

**IAM stands for Identity and Access Management.** It is a framework that ensures the right people and applications get the right access to the right resources at the right time.

### 1. Explain IAM in simple language

Imagine an office building.

- **Identity:** Who are you? — Your employee ID.
- **Authentication:** Can you prove who you are? — Showing your ID card or entering a PIN.
- **Authorization:** What are you allowed to do? — Whether you can enter the server room or only the reception area.
- **Access management:** Which doors, systems, and resources can you access, and under what conditions?

IAM applies the same principles to software applications.

For example, consider an enterprise application with three types of users:

| User          | Permissions                                     |
| ------------- | ----------------------------------------------- |
| Administrator | Create users, manage settings, view all records |
| Manager       | View team records, approve requests             |
| Employee      | View and update their own records               |

IAM makes sure that an employee cannot perform an administrator's actions simply by changing a URL or calling an API directly.

### 2. What are the main components of IAM?

**1. Identity Management**

Creates and manages user identities, profiles, groups, and accounts throughout their lifecycle.

**2. Authentication (AuthN)**

Verifies identity using passwords, OTPs, passkeys, MFA, or external identity providers.

**3. Authorization (AuthZ)**

Determines what an authenticated user or application is allowed to do, using roles, permissions, policies, and resource ownership.

**4. Auditing and Governance**

Records access and administrative actions, reviews permissions, and helps enforce security policies.

### 3. How do we implement IAM in a .NET application?

As a .NET Technical Architect, you should understand both the architecture and the implementation.

A common enterprise approach is to use a dedicated **Identity Provider (IdP)** rather than building authentication from scratch.

Examples include:

- Microsoft Entra ID
- Keycloak
- Auth0
- Duende IdentityServer

#### Typical architecture

![Typical architecture](data:image/png;base64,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TvnE7ofuqeqi602dOtVk3rFjR3+uyipj1VlrN4WX051qr732mq+LztXaN3LUNCyVVfvmz59vqrdGhuVkYW6dP336dJ+nXrXek64T2nR9rZ+j66pdqA1oW7BggV9PSmsAKa3S6ZpvvPGGn4YVbqCpYpqWGDK47rrr/BQyLRQdWoj52GOPtcmTJ/tyyF6Lsz/44IO+vapen3/+uS6TuqluOrddu3ame6Z2rXSy++WXX6xNmzZ+zZ8g2Ll2VehEfYeUTtMj9T3X91ffY9VJZda51157rak+oXN4RQABBBBAINoECPhE2x2jvAgUGwEqikDBC6iT+tFHH9mdd97pF6pNSkryI2jUidQCtnoqVhDs7ChqoVg97UudaHVK1WnVKJsgCEzr6zzxxBOmznpGHUTld8MNN/gniWnx2SAIfPAmpzW87LLLTIEplU+dZgV9cnquAiXqzCsoow6uAhrqpKvDq+lhOq5AhMqYWZ46dscdd5g2pVc61VNBmeeee84vBq19oe3888+33r17+zWHNDopJSXFFAzRdWRYpUqVUNICfT377LNNAYILLrjAKleubPLbsWOHL4tMXn31Vbv88sszvBeq34svvmha+6hUqVJ+zSPty6rAp512mn311Vc+UKggnXzDr6cgiK6XUR66P/fcc49pU1mDIPDBBrXBZ5991po3b57RaX7fXnvtZa+//rqdfPLJqXVRgE/3QQGaI444wqfL6w8FDVu2bGlff/21D9jpuxAEgQ866pgsmzRp4rPXPVY61VP1CDfQ903mV199tU+rY9u3bzcZqY1oZ2hf+v06ln4LgsBOOeUU++KLL+yBBx6whg0b+vrrPute1a9f338n9Z098sgj05+e+lnTGh9//HGTo3bqXujcRx991BTk03dd+9kQQAABBBCINgECPtF2x4pzeak7AgggkM8C999/vx144IGmzubQoUPtiiuusIsvvtguvPBC00KxGi1h7p86gOr43XbbbX6RY/31X5818qJ169amUQLq+GrEgva5U9L8pyCPRpNo5EqrVq2sV69eOX7CloIN6rjrVaMPFFBIk3k2H44++mj/xKUgCGzOnDl+0ykKHG3YsMGP8tHIkrp162p3hps67urUK4jTrFkze+ihh/yICyXWukIKqCgopM8aGaLglwJUctXIFdVZpu+8846flqaAgdIW9CYzlUv39tZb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IiDBJyVCui8CIiACIpD1CaiGIiACIiACIiACIiACIiACiQhI8EmEQyciIAI5hYDaIQIiIAIiIAIiIAIiIAIiIAK5mYAEn9zc+7mr7WqtCIiACIiACIiACIiACIiACIiACOQaArlY8Mk1fayGioAIiIAIiIAIiIAIiIAIiIAIiEAuJpA7my7BJ3f2u1otAiIgAiIgAiIgAiIgAiIgArmXgFouArmAgASfXNDJaqIIiIAIiIAIiIAIiIAIiEDyBHRXBERABHIaAQk+Oa1H1R4REAEREAERyCIEgiCwggUL+hAXp39ypEe35M2b1woVKmR8294/HEdf23tLX/+NQIqpgyCw/Pnz+z7JkydPivEVQQREQAREQAQyk0BcZhamskRABERABDKPQHx8vB1zzDF2/vnn28EHH5xkwYceeqiPc/TRRycZRzdEIC0ESpYsaS1btrTWrVvbEUcckZYssliaA1udIAjswgsvtE6dOtnVV1+dUJnLLrvMOnbsaBdccIHpT+YSKFKkiD355JO+T0466aT9KhyR7tRTT/XP30MOOSTJtOEzmmd5ZDjzzDPtyCOPtGgxlWc58SpVqpRknrohAiIgAiKQOwhI8Mkd/axWioAI5EIC/Np8+umn27333uuFn6QQHHvssXbPPffYKaecklQUXU+KgK6LgAiIQBoJIPLceeeddt9999kll1xi+fLli5lTtWrV/HOceJHhgQce8GLTVVddZQUKFEhIy7Oc537NmjUTrulABERABEQgdxKQ4JM7+12tFgERyCACylYEsjsBjM5LL73Ue4zgJZDd25Nc/fGAa9y4sTemk4une+lHoHz58vb0009bgwYNrEKFCumXcRI5Va9e3ejjW2+9NYkYB+7yySef7Jfmbdy40XvqlClTJtnKTJgwwbOrVauWde3a1aZMmWJFixa1yy+/3GrUqJFsWt0UAREQARHInQQk+OTOflerM4+AShIBERCBbEWA/WBYElKiRAkLgiBb1X1/K8tSx8MOO8xY/ri/aRU/bQRKly5tVatW9fs6pS2H/UtVqVIlq1ixouHxuH8pMzY2S8Hwrvzzzz/t119/NbhQ1yBIec5t3brVpk2bZn369LFRo0Z5zyC8OTO2xspdBERABEQgOxKQ4JPpvaYCRUAEREAEREAEREAEcjMBllvh0TN37lz7+eefvbh6/PHH75f4uHv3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e1JlhTqpDiIgAiIgArmXALYy+yxiO+deChnb8swXfDK2PVkmdzbB4+0OxYsXNzaiyjIVU0VEQAREQAREQAREQAREQAREQAREIDMIJFEGNnKxYsUMmznyxQxJRNflNBKQ4JNGcCkl440IvPkjCAIrXLhwStF1XwREQAREQAREQAREQAREQARyPAE1UAQggI3Mhs3YzNjOXFNIfwISfNKfaUKOuE7zas0iRYpYvnz5Eq7rQAREQAREQAREQAREQAREwBPQhwiIQC4jgG2MjTx//nzTcq6M7XwJPhnL1xYvXuzd1LS0K4NBK3sREAEREAEREIEcQkDNEAEREAERyKkEWMqFbcxSLmzlnNrOrNIuCT4Z3BM7duyw2bNnG+sSS5YsabitZXCRyl4EREAEREAEchYBtUYEREAEREAERCDbE8AWxiZmv9tZs2bZzp07s32bsnoDJPhkQg+xtAvRh7WJpUqVsrx582ZCqSpCBERABHIuAbVMBERABERABERABEQg+xDIkyePYQtjE2MbaylX5vSdBJ/M4eyXdU2aNMmvUWSg58+fP5NKVjEikCsIqJEiIAIiIAIiIAIiIAIiIAJZkAC2b+nSpW3z5s2GTbxq1aosWMucWSUJPpnYr2vXrrUpU6Z48ads2bJe4UTpzMQq5KKi1FQREAEREAEREAEREAEREAEREIEDRQBbF2cHbN+//vrLJk+ebNjEB6o+ubHc3CP4ZJHeZb0iquYvv/xi27dv96JPiRIlrECBAsaECIIgi9RU1RABERABERABERABERABERABERCB1BEIgsDbtNi22LiIPdi8EydO9I4P2MKpyykdYikLT0CCj8eQ+R9//PGHjRs3zm/ovG7dOmOncpRPXN2YGEyQokWLmoIYaAxoDGgMaAxoDGgMaAxoDGgMaAxoDPy3MSB+GccP2xUbFlsWm7ZIkSK2Zs0aY2NmbN4///wz8w1ulegJSPDxGA7MB2rn8uXLbfr06TZ69GjD62flypX+jV758uXzIhBCkEJxsSguBpoHGgMaAxoDGgMaAxoDGgPpOAb070v9+1JjII1jgDdthaFYsWL+pURbtmwxbNsJEybYmDFjbMaMGbZixQq/quXAWNsqFQISfKBwgAOvo9u6dav9/fff3uPnp59+sq+++so++eQTBTHQGNAY0BjQGNAY0BjQGMiUMaB/d+nfnhoDGgMaA6kZAx9//LGF4dNPP7VRo0bZzz//bHPnzjU2ZMa23bVr1wG2slU8BCT4QEFBBERABERABERABKIJ6FwEREAEREAEREAEsjEBCT7ZuPNUdREQAREQgcwloNJEQAREQAREQAREQAREILsQkOCTXXpK9RQBEciKBFQnERABERABERABERABERABEciSBCT4ZMluUaWyLwHVXAREQAREQAREQAREQAREQAREQAQOPAEJPhndB8pfBERABERABERABERABERABERABEQg5xPIYi2U4JPFOkTVEQEREAEREAEREAEREAEREAERyBkE1AoROJAEJPgcSPoqWwREQAREQAREQAREQAREIDcRUFtFQAREINMISPDJNNQqSAREQAREQAREQAREQASiCehcBERABERABDKGgASfjOGqXEVABERABERABEQgbQSUSgREQAREQAREQATSgYAEn3SAqCxEQAREQAREICMJKG8REAEREAEREAEREAER2F8CEnz2l5jii4AIiMCBJ6AaiIAI7CeBPHny2MUXX2wXXnihxcfH72dqRRcBERABERABERCB7EdAgk/26zPVWARiENAlERABERCB5Agcc8wxVr9+fWvQoIEdffTRyUXVPREQAREQAREQARHIEQQk+OSIbozRCF0SAREQAREQARFIIFC4cGHDy4fAccINHYiACIiACIiACIhAdieQRP0l+CQBRpdFQAREQAREQAREQAREQAREQAREIDsSUJ1FAAISfKCgIAIiIAIiIAIiIAIiIAIiIAI5l4BaJgIikAsJSPDJhZ2uJouACIiACIiACIiACOR2Amq/CIiACIhATicgwSen97DaJwIiIAIiIAIiIAKpIaA4IiACIiACIiACOYqABJ8c1Z1qjAiIgAiIgAikH4HsnFOBAgViVn/37t37XE8q7j4RdUEEREAEREAEREAEshEBCT7ZqLNUVREQARE4wARUvAhkCwJXXXWVtWzZ0qpUqZJQ30ihJ/L42GOPtRYtWthJJ52UEFcHIiACIiACIiACIpATCEjwyQm9qDaIwAEjoIJFQAREIGsRiI+Pt9tuu80uueQSa968uVWoUCHJCnKvWbNmdumll9rjjz+eZDzdEAEREAEREAEREIHsSECCT3bstaxcZ9VNBERABERABA4ggZ07d1qPHj3sjz/+8B4+7du3N7x4giBIqFUQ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gAiIQNoJKKUIiIAIiMABIyDB54ChV8EiIAIiIAIiIAIikPsIqMUiIAIiIAIiIAKZQ0CCT+ZwVikiIAIiIAIiIAKxCeiqCIiACIiACIiACIhABhCQ4JMBUJWlCIiACIjAfyGgtCIgAiIgAiIgAiIgAiIgAv+VgASf/0pQ6UVABDKegEoQAREQAREQAREQAREQAREQARHYLwISfPYLlyJnFQKqhwiIgAiIgAiIgAiIgAiIgAiIgAiIQNIEcorgk3QLdUcEREAEREAEREAEREAEREAEREAERCCnEFA7UklAgk8qQSmaCIiACIiACIiACIiACIiACIhAViSgOomACMQiIMEnFhVdEwEREAEREAEREAEREAERyL4EVHMREAEREAGT4KNBIAIiIAIiIAIiIAIikOMJqIEiIAIiIAIikNsISPDJbT2u9oqACIiACIiACEBAQQREQAREQAREQARyNAEJPjm6e9U4ERABERCB1BNQTBEQAREQAREQAREQARHIOQQk+OScvlRLREAE0puA8hMBERABERABERABERABERCBbEpAgk827ThV+8AQUKkiIAIiIAIiIAIiIAIiIAIiIAIikB0ISPD5b72k1CIgAiIgAiIgAiIgAiIgAiIgAiIgAjmfQLZroQSfbNdlqrAIiIAIiIAIiIAIiIAIiIAIiMCBJ6AaiEDWJiDBJ2v3j2onAiIgAiIgAiIgAiIgAiKQXQioniIgAiKQhQhI8MlCnaGqiIAIiIAIiIAIiIAI5CwCao0IiIAIiIAIHCgCEnwOFHmVKwIiIAIiIAIikBsJqM0iIAIiIAIiIAIikCkEJPhkCmYVIgIiIAIiIAJJEdB1ERABERABERABERABEUh/AhJ80p+pchQBERCB/0ZAqUVABEQggwkcevChdukFF9vlF11qJxxXw/LkyZPBJSp7ERABERABERCBzCYgwSezias8EUgDASURARHIfAKlSpay55981np17OpDixeaWHxcfIoVCYLAG9ItGjS1rq908mnJo0vbV61lw6Z24bnnJ+RRtXIV69ymY0Ic4oWB+C/WaWBnnHxaQvzogxLFS9hLjZonpG9ar5FxLTpeeH7FxZdZt3av+fjP16ptJUuU9LeKFCliTz74mPXssKetYR0iv3t26GJPPPioFwYaP9/A5xF5P7lj4lcof5AvK7Ufhxx8iD109wP2SrPW1qN9Z18e3x1atfV1PfLwI1Kb1QGPlz9/fmvTuKVvA5wuPv/CmHU64rBK1rpxCx/vtTYd7LSTTo0Z78arr/dxyOvpR56MGSelixeec77179rHBvboZ+RRuFChlJKk6X6Tug0T6tqozgt2UDLjoPJRx1jHVq8kxKd9Yejy8qvWsHY9x+SUfepR5ejK9treedShZVs7+sij9omjCyIgAiIgAiKQGwlI8Mmeva5ai4AIiIAIZDCBg51hesdNt9nN197owz233WUXnXdBsqVWOfoY+/LdkTao5xtOlHjU7rjxVp+WPO50eT1238P+PMykfJlydv1V1/prxIkMxK/9+FM2YsAQe6V5a8uXL1+YLOG7YIEChogTpnvk3ofsXlfPhAhRB1WPqWKIBcQ//6xzrVDBgj5G/nz57azTznD1uMGFPe0lTmS46Zob7KxTz3CiV5xdfN5FScaLTBMeX3L+RVasaDFfVkof8fHx9uBd99nnQz+0l5u2dKLP/Xbr9Tf78vi+//Z7DGHr6UeftKJFiqaUXZa4v3XrVqtR/XjfBphccNZ5Met1xOGVEsbMbTfcbFc6gS46Im2++rIrfF7XX3mtE1DKR0fJMufnnnG23ef6izYTGNNHujYmVcGyZcrYtZdf7dtG/Mhw5823WR0nwH4waLghIhUpXDghG9LdsHcekb5MqdIJ93QgAiIgAiIgAjmAQJqbIMEnzeiUUAREQAREICcTuOi8C+ygcuVt566dtmPHDicuFLHbnPAQHxf7r07Enk6t21vN408wRIst//5rc3+dZxOnTLJfpk62OfPn2uq1a2zXrl0xsW3bts1+njjOPv3qcxs7YZwtX7nClb3LCz333HqnNXi2boJAEzMDdxEBCLHk2MpV3Fna/qd+lD1t5nSbGhGmzZpui5Yutl27d9u8BfMS3aNtMKLE7Y7V7HlzEt2ft2C+bfl3C7eTDeXKlLX2LV72nlB4gsQFcfav47jyj99t5pxZtvi3JbZx00YLgsDiXD+4L8suf6Y7ftt3bPfVPb5adat4yKH+OPwIgsAJaRdawb0iXJ74PFat6rHh7YRvPKWOOGyPdxMsGCsJN7PQAf2DuFi8WDFjTDCuSpUoaRede4GfHylVlfH088Txfj6MmzTBGAPkkTdvXnvkngft0fseSikL3RcBERCBHExATROB1BGI/a/W1KVVLBEQAREQARHIsQTOPfMcYynOqtWrnbG50osMLLE55qhjYrYZb4sa1Y739xBMmr/Syh6u/YQ99Ozj9rAPT9hjdWrZG28N8HGiPzY4IePl19rbg8885tI8Zo8//5SN/PJTZyxvt3x583nPB0SQ6HTh+W4nxBAOqXCwvfBMXUM8Ce/tz/eOnTu8kU1d99R7T/0fqf2kdevb04tfLdq13tumPfeo96bNm30xmzZvso7dX0t0v/krLzmGv/v7SX2ULFHCe3DgVVUgfwHbuXOn/Th+rNV+sa5RNiwfefYJe/S5Wjbsg3dt/YYNSWWVJa//OP5n27yXEX1UumSpRPUMgsCOd0IQQg83giCwoyod6fqxHKcJAW+WcmXK+HPG5oJFC/1xVvuodNjhdvopp/p5s3TZUmN8INacccppFrYxuTr/u3WrvdKlg58PDz/zuNWq96x9/f23PkmhQoXsthtuscMrHubP9SECImBmgiACIiACMQhI8IkBRZdEQAREQARyN4Hzzz7Xah53gjdWZ86eab9MnWJ4FxxUvrydddqZMeFUPrqyYdAiuoz+6Qcb8fH79uvCBfbnX3/a73/+YQsWL7SfnNGP50zMDCIurl6zxnsG9X9roP3551/+TrkyZe3s08/yx7E+8IhYu26trzP1ZzlNrHgpXttttmXrv7b895W2bMXyRAGBgfb9+fdfia6vWbvGdrv/fN5OeFq/cUOi+8Snfv5+jI/AXTv79DPtlututLx58ti27dvtrXffsZvvv8M++PRjx3+SLV66xGbMmWXf/PCdPde4vjVr2zJbiT5Ll/1mf//zj2up+b2TovdaQtw50gk8QRDYH27MELGs6/PzzjqbQx+CILAK5StY0aLFjH5YsmyprVu/zt/Lah+nn3SqHXZIRS8Q/jhurOu/xX5sst/OOWectV/V/XvVPzZ24jgbMGSwISiSGNEsuf2tiJPbg9ovAiIgAiIgAhJ8NAZEQAREQAREIIrA1ZdeZUWLFLF/nfDx3U9jbPSP3ztDc7M3WM8982yLtUfIrl07fS5BEFiJ4sWtYIGC/vy/fKxZu9rWbVzvs0BMilWuv+k+WEI27pcJtnHTJitcqLA9ev9DdsRhh7s7Wf//PHnz2q3X3eyYF/VCxg9jx9irPbr44/2pfdEiRe30k0+zqy69wq6/8hq77opr7MpLLrdTap7s8i6yT1YnVD/exbnax615XA07+KAKfsPt66642uVzqt+gOkyEx8rF513oPa3ImzJOP/lUzzqMk9z3P060WLhkkY9SoEABYxz5k70fl55/kZUoVtzY72fCpIm2Y+dOy58vn+FVtjeKr89Zp53hl/khQE6fNdPWrF0b3vbflY8+JqEN1zkGtP+kE060Avnz+/tJfbAMsUa14z0v0l1z+VV25qmnp7iMMFZ+LOM609WTMYtAQ39+M2a099qij264+rpYyVK8xrKuDRs3+nh4CR0atSzO39CHCIiACIiACIhAAgEJPgkodCACIiACIiACZkdWOsLOP+scv0fMn3/9ZR9/MdJmzJ5pf/29x9PmuKrVrOKhFfdBtWDxIu+Zwo1zTj/LHnvgkRSNbOImF4IgzuKcgEQcDPzkvGTwsPnWGdXjJ02wIAisuqvnfXfcQ9IkQta5fHD5CnZ8teOMfV+2btvml5ThFbQ/NcSjibd4vdGll/Xr3Mv6utBv7zHfvCWrQvnEbwpjI+4+nXr4uGwI3PrFFj7t66/1tOeeeMaLdiwvu/X6m6xPp+7+Xt/OPX18yujXpbe1a97a2Gw5pbquXrPaps+e4UWsvHny2rGVqyZKcq4bc/mcwLNm3Vp7690htmHjBs/jBCdEFS+6Z8Pr+Lh4O/qIIy0+Ls4LQ7Pnz3FjbpvPB5Hl8fsftjdotwt9XfB1dN8waVy3oSW1JDBPfLw9eu9DBqfIdKSHW9m9S8h8Qan4KFemnJ1Uo6avP95ti5YusX2kcgcAABAASURBVFHffW20jT5mfhyTxNLI5LIP4gI/tomDh9PWbVs5VBABERABERABEUiCgASfJMDosgiIgAjkOgJqsCdw8gkn2sEVKvglXDPnzvbLcBAf5i2c7xctlStb1tiHxEeO+GC/nUVLF/krLNd57vGnbdJ34+yBO++1cCNef3M/PsqXLWel9u71grcRm0Anl5x69uzfx/D6yJ8vv917291+I+Dk0sS6F+cEo/i4OIt3QkBCiItPMLZjpfkv10496RRjQ1/yWL9+vbEJNAY956kJZ5xyunVu29GuuPgyK+eYxcXvEUS2bd/mvWLw3GFvoP5d+1jhQoViZskbzC6/+FJj3ybKDoLAzP1/0Xnn20uNmtuJx9c0PHP++udvv1yNzbzpH/aSYUNtvLosmT947CxcvNi2b99uQRBYZSd4BIErwKXhOBSA2O+GpX9/ObHR3bLDDz3Mqlbeswl3fJ54O7zi4T79P05AYskgceLj4+2um2+3RnVesCrHVLE8efPY8t9XJOybdEiFQ+yhu+534T4nQhYgSaJQo/rxVuvhx+0wJ2Tiqcb+SUEQWNkyZe2uW+6whrXre6+iRImSOaE/Dz7oYB9j2ozp9uvCX+2XqZNt7vy5/hrC23lnnO2P9+fjqMOPsJAzm4DPnT9vf5IrrgiIgAiIgAjkOgISfHJdl6vBIpB6AoopArmNAEtqzj/7PL9J8r9bt/q3Zu3audP+Wb3Kxo4fZxzj8XH+med4ozuSz5x5c61x6+Y2ftJEIy33ypYuY22bvmQfDn7Xrrn8SgvFG+4lFxCM2NPmiQcf9cvHECDmLfjVZjkBKrl03Bvz8082YMgg4+1WxYoWNbw+Dip3ELdSFfAyefaxp+y36Qvs99lLEsKCSbPt6suuTFUe+xupXJkyXqQg3cbNm4w9gDhOTaCNtR9/yg5xAgNCxQ9jf7TbH77HKtY42mqce4q92LqZrfh9pc/qhONr2NOP1rI4J2b5CxEfhx58iH035nu76f7b7YzLz7OBQ9/y7Bs+W9/3G/vvsIH0qZecbSdfdKbd+eh9vj/oG7yLEIQisot5OG3WdC8gcpNNqq+85DIOreoxla10qVJ+g272eNq1e5fNmjfHv6WtSOHCdmSlI328G6+6zooXK+6PFy5a6IUUTqocfYw9fM+DVqhgIWOvo/trPWKnX3qunXLRWfZ0gzq+/SyvYpnWIRUOJklCgAUCzJTp0zy3I0861s507WcMbd6yxY/zS86/yE4/6dSENCkdXH3pFV5YwyNtysxprl07fBI2rmZuUOYZp56WIN74m8l8lCxR0i4+/0J75N6HDCET5njdfb13E+dkkuqWCIiACIiACORqAhJ8cnX373fjlUAEREAEcjSBsmXLWo1qx3kjd9Xqf2zK9Km2a/du32aW47BBbhAEdnz14439X/yNiA88M2rVf9badGprS5f/5u/gfXHi8SdY17adrFHtelbWiUD+RtRH0SJFrEndhjao5xs2oHtf69mhq1107gXeywYBZOgHwxPEgqik+5y+M2KYTXZ1xzA+9cRT/GbI+fLm3SdeVrlQqmRpiwvi0lQdloLVPO4EQ0Rgj5dOvboaog+ZrV6zxngrGuINQgP7vlxw1nkWep8QJwy8Wa3r6z1s7IRxtnTZb/b5118aewAdfeRRhnDxwWcf2XsjP/RLqUiDsPfND6Pd+NjlRZhTTzzZ9xX3kgqIMbPmzfa3CxcqbKeeuEdEqVq5qhcyNm3ebIgiLN8bO+FnX1aePHms6tGV/f0TjjveCuTP7+szYfLEBCHlnlvvMoQcvIfeeW+osbSPOu/YucO++PYrmzpjmi8TYYd6+pOIDwSxFu1b2/djx/i8l7j2d+7d3RCfGEMIoYdXPMzPi4hkMQ+Pr1bdalQ/zsfFGwqeYUQ2b169ZrU/rXlcjQQhy1+I+sCb6sU6DRLmQ+c2HYw9k4j2x19/2uuD+nOoIAIiIAIiIAIikAyBtP3rKiFDHYiACIiACIhAziFw5qlnWMW9G8EuXb7MeDsQHi8EBJT5i371jS1VoqTddO2N/jj6gzdb9Rnwhp171UWG0bzKGbgYzUUKF7E7b7nDaj/+dHQSf54vbz5n0J7mlyWxMS/GuQVmpG/e9iV7a/gQZ+Bv93FT+ljqxKb+bw/w+8AULlzY7rz5NitdqnRKyfx9RINhH7xrCFdP1nvGwoB3y+RpU3yc9P5YvHSR7di5Z9PrfPnyelEjtWUgAuDlQ3yWgiGUwJvzMPDGNAQ8zsuXL+cEn4M4TBTm/DrPpuwVRsIb7EOD4EJ47L6HvbfTX/OWGWHFzEX27GO1LD4u3uLj4/3yJ0SnMG2s71DIYakZcU8/+RSrcFAFO6nGicafNWvX2IrfV/h9fhYuXmQbN220IC7OqlU91vdfjWrHe2Fr3Yb1Nmb8WJL4cErNk3wd8OJp/HxD+2POUl9H6rl06vwEz6y8boxF7+Oza/cuY6ng0mVLfV7hx3pXBtd37trlva/YDDp/vnzh7SS/b7rmBmMPHyJMnzXDFi1d7JeD5XNp/171d4IQytI7RJ8gCIi6T2BfodNPPtXPBzaPLl+2vI/DfGjZvrUX5PwFfYiACIiACGQiARWV3QjEZbcKq74iIAIiIAIikFEELjrn/IT9dthYdsKoH235jIUJ4YyTT/dFY+BfdsHFViYJbx0i4VHy8mvt7Lq7brbPv/nKMPbxsmFZzZGHH0GURIENaPHMGP7he0Zg495XOne0q2673vDaSBQ5FSdjxv1kX43+xpdb6bBK1qB2PYuPS/mvfcSS3//60z76/BPv0YJXC+Fjd44HTSqK3u8oC5csNvZkIWHJ4iWS9fwgTmQoWaKUF0G4tmHDBr72CbRpx449glKeuHhDGImO9Pc/f/v9dSKvI9JxTnrEFzy8kgpbtmwxp9QQPdkw6vtvbfWaNT4O/cJyqcMrVvTnS35bav+sWuWP8Y75/Y/f0fzs0AqH2MXnXWCHVTzM30Oc4U1e/sR9FClS1H1S/G5b7xgkVcf169fZ1q3/+rgJH7vNGKuMz4RraTwoX7acnX36WRYEgc+BPZWWR8yf8V+NsTNP2TOHWBpJ2+OdWOYjR33s2LHDvvvxez8X/HxwgmebTq/YlbddZ+9/8lFUbJ2KgAgcMAIqWAREIEsTSPlfflm6+qqcCIiACIiACKQPgeOOrW4nnXCipXZpEZ5AF55zXoqF/7pogb0+sJ+tW7/exy1dqpRdECPdxk2b7LVeXe3pBs/58HyTF6xz7262+LclPt3+fqxZu9Y69exii5yYkjdPHrv28quNpUP7m09mxJ8+e6at3LvPTsECBb1XR6m9m1WnVP62bVudzuJUCxcxlpDjLnsBIhQWtjshYevWrVxOMezYucPHQXx4e8Qwu/fJh2KGB5561N4cMijBS8knSuKDjZbpE26zVAovlrJOOERUwiMGrzLuLVuxzO/jw3Hp0qXt1JNOseJFi/lXm8+et2fzY+4RduzY4/mF51Cv/q/HrCN1f/CZx+zjLz4lSYohLi7e6AukG+q2ceNGv6dQcglPc3U8qtK+YmasNEEQGHOuetVqsW57EaqzG/8J86HpC9atby9DFIuZQBezDAFVRAREQAREIOsQkOCTdfpCNREBERABETiABNivBcObKrAhbLkqFS1W+OSrz73XDOLCuWeeY0ULFyGJX7bC0h9/EvXB3iyheBAEgcXHZ85fvwsWLbS+g/vbps2brGiRInbB2efZ7l27LKv9QYBhs+lt27d7b52rLrnC7r7lDkuKJwIW/IMgsDnz53lxgDbxNis2MOY4Mpx9+pkWvt2JN5mxB0zk/aSOQxGKepR2AtSEyb/YuF8m7BsmTfCbJSOMJJVX5HX2xkF4It9TTjjJb7a83Yk2tAVxibh43cyeN4dDK1ywkJ124imeB55Q1MPf2PuxYuWeTalZFkg/cz9WPdl3iP169ibzX0EQGBteI+74C3s/ihUtarCMi4vznk8szWK5397b+3yR/vRTTvNtwVvo489H2mE1jmEOJQrVzzrRCVl79jFivt18zQ375KULIiACIiACIiAC6UMgc/7FmT51VS4iIAIiIAIikCEEypcrZxefd6ETYuINQ3zU6G+SLGf0j98nLD9i4+ZDDznUe5D0frW7dWjZ1q68+DI7/tjqTmAoYWyki9fDo/c+ZAgGZLpmzVonGEzkMNWhbJkyfgPhO2681U498WQviqQ28Ueff2Kjf/zBe2cUL1bMeO14smkDs0IFChqb9B5x2OEWGfBqCgIXIdkMUrq5733erjXk/WE2a84sf7NQwYJW7+k61r3da97b5wQ2+D38CO/lcu0VV1v39l2sWf0XvYj1zQ/f2aIliwyxhSVSj9//iLHfDBkVLlTIzjrtTGP/ncKFCnvh4oexY2z5yhXcTjF89d3XfolUEAR2+UWXGHmXLV0mIR150r/nnH6W94ZJuJHCwfjJE23Tpo0+Fm8Hi4+Pt7Xr1tn8BfP9tfBjnjtfv2G9F3qIx/VVq1cbnkAch+Gzr7+wzVs2+3F407U32O033OLYFA1vWzHX73A4qUZNQyxLuOEOgiCwqpUr2323320HlSvvrphVqni435/o2CrH+jzhNW/Bnv2rfIQYH+XKlrUzTj7NzyFEqTHjf7Zt27ftExMPpj3jcaePi7dbJNN9EuiCCIiACIiACIhAmglI8EkzOiUUAREQARFIFwJZIJNTTzzFjji8kq/J6jWr7YNPP/LHsT7Y2BcvEe5hhNc8vgaHTuApbnfdfLv16NDF+nXtbW/3GeDfMPT6az3tpmuu9yINniwffPaR4UHkE6XyA8Go2yudrEvbV619i5etWuWqqUxptnbdWnvnvWHGHjWpSZQ3T1677spr7I0uvW1Aj36JQuc2HY29V1KTz/7G+XXRQmvd6RUn3iz2SQsWKGA3Xn299XDiTr8uvVw9+lpfxxIR6Lorr04QNBBE3hwy2Akz6y1f3rx2mxM7+nftY2/1ftMG9+pvfTp190uHEIS+GTPaeGuXLyAVH6N/+sEQU7bv2OHLq/9MHVePfjawxxs2sOcbroz+Rv/WevhxQ0xLRZY+ypJlS+3vf/7xx2xmHASBzZ0/1+YvWuCvhR+Tpk42lnYFQeA9yGjDb8uX+T4N4/D92ddf+reLscFyeSfatGjQxI29fr6uvPUNFr06drU7brrVCX4FSJIQyJM+f/Khx/e26U17s/vrbizf4fp6zxvBEA2jxaiEDPYe1Dz+BDvs0MP82T+rV3nxDk8ffyHqY+QXn7k2rPNX2c/q/LPP88f6EAEREAEREAERSF8CcembnXITAREQgf9OQDmIQGYSKFSwkJ192pmGVwnG77wF823Jb78lWQU20p07f56/j4fH+Weda7Z7t23cuNF7kJAfHhJ44hxf7TirUP4g7yWxafMmG/7Re9ald3efdn8+ypQq4w3+IAi8sMSbt1KbHqN71Ohv7INPPvRL0VJKFwRYvrRBAAAQAElEQVSB9/Q41olK0eGYo452wlWQUhZpus9SJpZ1XXXH9Tbq+29s85YtDutuJ7QUscOdkFD1mCqeJQLJv//+awhzO3bu9HvavP3uEGvX9VUnIqz1XiOVjzrGLrvwEjvnjLOtXJmyhtD2lWNQp3F9w8PEUvlniyunVYeX7dOvPrd/t/5r9Df9euUll3lPLt7qVqZUaWPDZryUUpmtrV692gk5yxOi0/aff5lg27ZtS7jGAfs6TZwyOaHfwvHJ/kzcD8MqJ7Dw5qrxkybYju3b3RgpYWyefNUll9sVF1/ml4MVL1rMtvzLfkeJl/SR54QpvxhCUo3qx3lu7KsDZ8bsG28PtI7dX7OtUXULyw6/r7joMitWtKg/nferm0NO1PInMT4mT59is+fO9v1LOaedeLIX62JE1SUREAEREAEREIH/QECCz3+Ap6SZRkAFiYAIiECGEWAvmKXLfzPeijVw6Fv2zoihFm6CG6tQvBfeeW+oDRr2tr3t4i5YvMjYMviZhs9brfrP2mu9ull/ZyRzf7CLg0fJK1062m0P3WN1mzawVWtWJ2T7+5+/25D3htng4e/Y8A/fM97MlHAz4qB7v57WvV8vG/DOIGv96is2adoUfxdRBG8k0g97/91EIoKPEPHRZ1B/69m/jy+L+F9+N8rYW4goW52YwRuRuJ5cGPHxB37JG2kiA95Dwz4Y4fMe9uEI+/3PPyJv79fx6jVr7JHaT9pDzzxmnft0tzddm+EIT1h26NbJ7n7sAXv5tfa2efPmhLz7DX7Tbrj3Nnu5c3vPn3bQnz3e6G21Xqhtteo9YwgjCQncAQIJ/U7c8U5wcZf2+f+fVf9Y7UbP2zMN6liPN/oYeRKfetEnT73wnD37Yt39EpLo56EfDPe8yGvAkMGGKLdP4e4Ce0aFZcLgs1FfOOFmi7uT+P95C361ex5/wOo1b2S9B/T14xNujMUufXrYI8/VsraOTdjnvy761Y9f2v/hZyPtibpPW4durxl1oZye/V+3x59/2l7q0CZxQUmcLVyyyOdHe95xY/qfvW8bSyJ6wnwj/rKVK5ywV9TYW2m4Gz9cG/r+cAs96ZLKI7xOuv/PoxFJzqMwvr5FQAREQAREILcQyKaCT27pHrVTBERABEQgowmsW7/Oer/Z1+o1a2gvtHjR3v/kI7/fTXLlfvXdNz4+Ag7eD8Qln4+/+NTade1ojV5quue+y/PF1s2sixMuJk75hWiJwvyFC4z75NP8lVZ+499EEfaeLFq6xNp0amcvtGxs74380AlSO/wdykT4IH2Tl1vYrLmz/fVYH2xA3KrDy150In5PJ16w3Iu4eJIgDMCAe0mFVs74j/ZCIf3i35ZaU1c+6Zq+3NJ4ExXX0xrwmPl2zGh7pXMHa+DaXNdxpG6w6tSzq42dOC6BQWQZbHLc7fWe1rBVE9/O+k78oM2ffPmZ0cbIuBwjYBGHeo8Y+QGXYoYt//5rLGui/WF86oX49tHnI23Tpk0x0yV1Ea8rRBbKJdCu6H15wrTsOURZxGN8/jh+bHhrn2/aiPDR/JWXEsYfLBB6vv7+G8MzKkzEps7cgyvC0Jz5c/1b3SiDa3gMffXd17Zt+/YwSbLfzAPqSECUSjayu/nBpx8bZRG/W9+ehhC60ImnTdu29H0Hk0VLFruYKf/P5uTEJ69mbh6lNl3KOSuGCIiACIhA1iCgWqSVgASftJJTOhEQAREQAREQAREQAREQAREQgcwnoBJFQARSRUCCT6owKZIIiIAIiIAIiIAIiIAIiEBWJaB6iYAIiIAI7EtAgs++THRFBERABERABERABEQgexNQ7UVABERABEQg1xOQ4JPrh4AAiIAIiIAIiEBuIKA2ioAIiIAIiIAIiEDuIiDBJ3f1t1orAiIgAiIQEtC3CIiACIiACIiACIiACORgAhJ8cnDnqmkiIAL7R0CxRUAEREAEREAEREAEREAERCCnEJDgk1N6Uu3ICALKUwREQAREQAREQAREQAREQAREQASyJQEJPvvVbYosAiIgAiIgAiIgAiIgAiIgAiIgAiKQ8wlk/xZK8Mn+fagWiIAIiIAIiIAIiIAIiIAIiIAIZDQB5S8C2YyABJ9s1mGqrgiIgAiIgAiIgAiIgAiIQNYgoFqIgAiIQFYmIMEnK/eO6iYCIiACIiACIiACIpCdCKiuIiACIiACIpBlCEjwyTJdoYqIgAiIgAiIgAjkPAJqkQiIgAiIgAiIgAgcGAISfA4Md5UqAiIgAiKQWwmo3SIgAiIgAiIgAiIgAiKQCQQk+GQCZBUhAiIgAskR0D0REAEREAEREAEREAEREAERSG8CEnzSm6jyE4H/TkA5iIAIiIAIiIAIiIAIiIAIiIAIiMB/IiDB5z/hy6zEKkcEROBAEwiCwA6pcLAdcXglK1igQEJ1ypct768VL1Ys4VpyByWKFbejKh1pFcoflFy0XHPvkAqH2JGHH2HFiqaOX64B4xoaBIGVLlXaj5fy5cq7K5n/f768ee2wQyv6PipYsGDmVyCblFikcBE74rBKdvBBFdK9xqVLlfL8S7uxkO6ZK0MREAEREAEREIEsSCD9qhSXflkpJxEQARE4sASqHF3Znnm0lj1238NWqmSpJCtTuFBhe+DO+6z240/ZySeclGS8yBt58+Sxnh272ufDP7aax5+QcKv3q91s9Mej7KmHn0i4ltzBbTfeYt+PHGWvNG+TXLRccw9+33z4uV1/5TW5ps2pbWheJ7Y89fDj9v0nX1urBk1Tmyxd4x1e8XAb0neQffPhF3bqiSena945KbM7brrVM3q7zwArW6ZsujatVaPm9sOnX1uLF5qka77KTAREQAREIBsRUFVFII0EJPikEZySiYAIZD0CBfLnt/vvvMdefP4FO/2kU5Ks4PHVjrNGz9WzR+59yAoV+m9eC+vWr7cdO3bY2nVrkyxPN0RABHI2gfUbeA5stw0bNxrH6dlani07duxM93zTs47KSwREIPMJqEQREAERSA0BCT6poaQ4IiAC2YLA73/9YfN+nW8FCxS0004+1fLkybNPvePi4uzEGidY8WLFbdGSRbZ02W/7xNmfCw88/YgddfKx1rP/6/uTLM1xq1U91ob2G2xjPv3GTk1G1EpzAalI+MBd99ov34y1xs83SEVsRRGBnE9g+IfvWeXTjrfr7r7Ztm7dmq4Nbty6uVWqWdkat2mervkqs6xD4OpLr7RvP/zS+nbuZfny5UtrxZQuDQRuue4m++GTr61L21fTkFpJREAERCDrE5Dgk/X7SDUUARFIJYF//vnHfhj7o/e4Of3k0/zeI9FJS5csZWeccpoFQWDjJk20P/78MzpKlj4vW7qs1ah2nBUqWMgC99+BqOwxRx5jFQ851OLi4g9E8SpTBEQgVQQUKbsQOPqoo6zyUUdbfok9md5lVY+p4vfIypsnb6aXrQJFQAREIDMIxGVGISpDBERABDKDwK7du23qzGm2dt06q1TxcKt48KH7FHtwhYOtepVqfunF2PE/27bt2/aJowsikCMJqFEiIAIiIAIiIAIiIAK5ioAEn1zV3WqsCOR8AlOmT7WZc2dZ8WLF7OLzL7L4+MReKOeccZaVLV3G5syfY9+PHWMlihe3x+9/xH767DtbMWux/Tn3N1s8Za7169IrVW/c6dGhiy2ZOs8euuf+BLhxcXHGr4YDe/S1RZPn+jyJM7DHG1a0SNGEeOFB/vz57fKLLrWP3hphS6fN9/GXz1xkX434xC4+/0Jj817ifvnuJ/Zu/7etjKt/xUMOtU+GvG9/zVtmvV/tzm0feItYu+Zt7NeJs3w+K2YtsjGffGNXXXqFFchfwMehfrx5qUOLtjZn3DT7Y85SH3faDxPtzptusyAIfLzoj9tuuNl+m77AHr33QR/nmUef9OUvmTLP5098liNceM759v7AoQlt+X32Epv83Tir/3QdOyiFt03RX6effKqxZIx+aNWoGdn6ULxYcXvwrvtt/FdjjDyp97QfJtjTjzzp+rGEj8NHnSefsRWOX9/OPe2Gq66zHz/91sdf6erxzQef2/lnnWswIG56hcKFCsfs2+Typ1/5Vb97u842b8L0hH6YPXaKPffEM4mSEveuW263CV//6PuK9v/8xfd29WVXJloCEgSB8Uavlxo1tzk/T/V5Eve7j76yKy6+zApGvGEOBuXLlrMGz9a1qaMneEbh+KdOBQvE3t+KdDddfb3NHjvVj7P777jH8rh5VrJESXvmsVo28euffLn0z6LJc6x9i5cTtSX6hGWK08f8YjNcYB6wtGL+hBm+nfTjiDeH7LNhdBAExlh/tVU7WzRpzp64bqx/++EXdtUllyfMGebJZ8M+tKVT51uz+i/a230G2ko3zyeM+tG/de/Zx54y5lr/bn3s4Xse8HWHwRIXv1fHrnbowYdYzeNq2HA375bPWOjLmeX658U6LyTq71NqnuRYzLSPBr+b0Lz8+fL7unw5YqQvk3x/c/Nn5Dvv+7KJWMoxq/3E0368w4uw0LXn5aatuO1D47oN7bdpv1oT9+0v7P1gc2g2ix8/akxC3xHv8+EfGfM9X958e2OaXXzeBe65Ns9Gjxzl740YMMTnSZ1m/jTZ4FC4UKGE+MXd8/PBu++3Hz/bM3eIt9jN8+7tOyfESY+Dwm7e8Azen7yYC5e4Z/tX733i2w2zBb/Mss5tOljFQw7xc7tMqdJ+mQ51vufWO/3zijLy5ctnLRs2dc+xX22Qex6Xcvy5ztvVGB+zf57q+3jl7MXG/Lr5mhusUAQX4uIl+hBsPv02Ub9+6PqeHxpqVD/eJn03zsjrgrPPI0miMOnbn23Gj5Pc31HF7fhjq9s099xtXKeBn8fMUcbZYvd30JVuHJMwX968dvbpZxr5M37oi2UzFtiA7n3tOJeeOIQg2DMneO7Bg3jhWD/vzLOJkmR46pEnfLtZLsxS3fkTZhr1eL7Wsz5NAffcuOSCi+2Ld0f66+S9yM3tzi939PPQR9r7wd9xPBN+/vL7hP6ZOXayveSe5Z8N/dCnv/f2u/fGNj/2GYPRb6E75sij7afPv/Pj9ryzzkmIT/+fddoZ9sGgYa4fF/h6w2Ngj37e+zWMiMcOfN9+faDPgzqvcHOflyxUPuoYo2/mjpvuxn4tz/6W6270f5/9OnGmMZ/DfPQtAiIgAtmdgASf7N6Dqr8IpB+BHJHTtu3b7fOvv7QdO3fYqc4IwxCNbNg5p59lu92FDz792H2asXdCiwZNbOu2rdb7zdet9auv2Ox5c+3Kiy+3nh26WjlnENt+/jn3jLNtcK/+dp4TFsZO+NnadHrF3hkx1KpXPdbuvPm2fUQo/mGLSHNIhYNtxEfv28uvtbOvR39jVStXtdYvtrATnMFJFd4cMsiGvDfMNm/ebOvWr7NBw962lzu1sw8/29OWalWOdUZPR7vjplttxuyZvtyh77/r2/BKs9ZOHLjCG0MVyh9kHZwRftett9vU4RNSKwAAEABJREFUGdOsfbdO1r1vL1u8dEki4YQyI8OM2bOsfddXbeKUSf7yzxPH+/I7dH/N5i341e+Z9Oi9DxlGYbUq1WzkF596nv3fGWjbXb8gBrRs2CzJN6gFQWAn1ahpsMCYHTzsHevQ7TVfFsJE8/qNraXrqx07dljnPt3ttV5dvTfXC06waFi7rjOgivm44ceRhx9hGObTZ8+wtp07+OV+x7h/6Hdq3T7Vb2cL80rp+zxnkNR/po4X41KKy31EE8bYAGek3HDVtTZt5gzr6Di2c3znL/zViY0HES0hVD66sj310BOGVxpxfp44zhDtXnLCzmknnpIQjzfV9XLj9sG77rP5CxdY+26v2sChbznmJfweFbdcd3NC3GMrV7Ee7btY7cefttVrV1uv/q/7MfP9T2Nc/JIWFx/7nwjXXn6VN5p37dplzV5paW+7sY1B2LJBU6tb6zn7Z/Uqe/m19tbJ9c+kaVOMvksoNJkD8mjxQhOjPUPeG+7rMu6X8Xb6KadZ11des1Mj3hJ2rJsbndt0tFudCDl11nR7pUsHY6wfUuEQa9OklV1y3kWJSoqLj7erLrnCMTvUXh/0hvVyc339hg0JcTAAH7nnQRv1/TfW9fUe9tvyZXbtFdf4vF5zQkJJJwzQnsHD3zbbvduefOhxu9sJcAkZxDi4/cZbDIO4RPES1mdAP1fHjvbFN19aYScgFClSxIoULmIvNW5hdZ541v765y/HrJ0b091syoypVr5MuRg5/v8SzwwEDsY+ewZ179fLjfH2Nmr011bl6CrW3om+tzk2/0+x5wiBg+ddfFycdevb04Z+8K4hOCOa3nTNDT4SQl+dJ2sbfbF9+w7fj8z7n8aPtRLFSvg46fVxoROHWzduaQe5Z1Jq83z47gesa9tOVqF8Bf8MfLVnZ5s1d47dfuOt9rLre0TlNWvX2oAhg23Hju326H0P2dFHHOWz5/lyzWVX2dLffrO2bsysXrvG9rDs6AS/B23RksV+3A0c8pYVLlzYXm72kt3h8kV0IYNKhx1uHVq1dc+hphbnGPZ/e6Drt/b2yZefGmxLlChOtFSHP/7+y7q93tNG//SD7dy5083ZX61dl47+uTffPVPJ6Bo33xjrvB2Scvj75Lsfv7fznZjEc/zwiocRzU6oXsOG9h3shYxR7u+Pl15t6xms27DeSpYo5eOk9HH0kUfZzdfeYD+O+8l4zvw0/mej7Xffcod1cfPtiMMq2bAPR3hGzG0E9Q4t29rBFSr4rBFjENybuWc1PzAMHDrYt2fqtKl22w232FFHHOnj/ZcP/s6Gx4k1TrRPv/rc1+XbMaPtPPf3bXv39xpCMPmfc8ZZfr+7k44/wT76fKTBY+j7w+3ff/813uK5aOliN9+62lj3LIX9zDmzjL9PX+3ZxVb8vpIsFERABEQgRxCI/a+5HNE0NeK/E1AOIpA9CQz7YIQtX7nC/ePyKDvT/RIYtuKkE070vwD++defNvzD9/zlrdu22VvvDrHbH77H2r7WwTCCWnZoY0udwVej+nFW0/1a6yOm8qPiIRW9AX2IE2/e/eg9q9PkBWdA9rQW7dvY488/ZahNeLFEZofh8PMv4+zh2k/4jVm7OgPg+aYv2MTJv9ghBx1sVZxIQXz+sfq+E6o2b9lsGKu0AeHji2++8v8of/axWnayE7k++vwTe6Lu075cNnzt3KebFStS1G51xn6+vPmswkEVDONh+cqVPh7Cycud29tDzzzmWezevZvi9glz5s81DMupM6c7m3e3/TJ1slF+jzd628LFCw3j7bknn3Ft3G31mjWw+i1e3MOzXRu749F77deFC52Qdpndcu2N++TNhYNdvVo5AQPjG+GrXdeOtmHjBotzQtAFZ59r1195jS1budwz7eBEKoSm5u1a2z+r/rErnTHP29fIJwzHHHW0vTViiKtLI8eihzV6qYlNmDzR6JvrrrgqjJYu31v+3WLXXHalNaxdL1X5YWQ/8cAjToCoaP3eGmCPPlfLG9b0xYOuH15xRl9kRhXKlbe+g990bWjqjZQGLZvYtFkznJhX1gsiGFp4ItznfjnHQ+qbMd/Zo3WedHG7OVGmlXXs3sX4xRuRIjSIHrvvYTvz1NPt+7E/2m1u/DMGGHvPNKxjtRvVtS1OWIysA8fXXnG1tW36khcJMDwZgwhw9NmlF1zsBLi11taNpa5ONEHAerT2k45/Q5KmGIoVLWbrN663ux67zwuF1OWJus/Yx248I249+9hTCXngXXaym8+Mk4eeedw69+5ujPWOPV7zwh+CV0Jkd4DRiuhYq96zPu833xnkx5a75f8/2M2znv37WAs3nmD/fJP69rcTYWhTnjx5renLLR3LrtasbSsvcMXHxdkl51/sRIeDLKk/CBD58uVz7DtbGyfidu7dzeo0fsG1734vLFQ9prJddsEltsaJba1fbefGaE/r0L2TPeKeAw1aNk4qWy+s3nv7XXbRuRd4wfZJ1ybq3KVPD6v9Yj2jXwoWLGi1Hn7Cj/XIjPB8meJEXphh2DZ042iQEwQLFijgBKw7fNTDKlZ0bbvItrlnY9fXu9urPTr7sVmr/rP2XOPUjW+fUSo+MLQvdRyb1m3kPS9TSoJgj6Cwfcc219a6vj9e7dHFPcee8vPhjFPOsHPOONt27tppI7/8zH52ojRiz43XXO/HBV6GRd2zkGcWz7O8efLYA3fd69KcZYgoT71Q2/dD83YvWQcnwPK8vOnq662EE/yYs4gW9PuvixYY84S/K7q6sV6vWSM3h+62OfPmptSERPf//udvN//ftJ/cDwOwQHDq5sQ7xuLCJYuskOvHJx98zPB+adG+tdVr3sjX76n6z9mnoz636sdWtwfuvNfneeG55xuC1LhfJthLHdt6EZ80dz16n33thExL4U8QBFa6ZGl7+92h9qyb//xdOH7SRCtfrpw9dNf9fs6/2KaZn2fMzTqN6xuCEPvl3XjV9T73ay6/0vDuWb1mteuTp92z5yXj74hajmuvN/u6PAokeFv5BPv5AY9aDz1mZcqUsVbu72n+nqEuT79Qx4tu1apWswfu2MPj3DPPtrJlyvpx0KhVE8+jcetmdu+TD9qUGVO9qNtnYD/7ZcpkL7bN/XW+Udferp6///nHftZM0UVABEQg6xLYP8En67ZDNRMBERCBBAIY3xOcWMI/Dq++9P+G/bXul9JixYq5X/R+ts2bN/n4Iz5+3+q7f0Sz/8+hhxxiGGHFihZ1vwJucf/YLmRl99PD53BnLPGL8R9//WHvvDfcGY1/G38wnvhFdKT7JXjHjh1cSgjTneFeq15tW/LbEuMfqAgViB948uRxBsmxVaomWoqTkDDioOZxJ9hZp51pq1evsmHuV/u/nCHB7X+3/mu9+r9uK//83Y6tUsWKFi3i/3G73dWhQP58Vq3KsT5vjI3V7tfuDU5gId3+hvi4eMMYQ1j61v36PMb9Qrxlyxafzbbt2/w/rt//5EP0Lrvq0su9C72/ufeDJSRd3K/2x1auakPff9cav9zcNu0VHIo4A+2yiy4zjFi8mRBt8C4hjHZl4aVUskQJ/yt+EAR7czTjjW2vD+hnCGRcxIOJ+KQrW6acIZJwPanAxtjwOcGJfimFNWvWOAPsC7vuimsMQQTvjaTy5Tq/jNOvjNMWzrjEY4t6IbbhnbDa5Ue8MMz5dZ599vUXtsX9Ok0cDM4p06ca3A89+GBj+RCCyVlO4Nzi+nzQ0Lftr7//9sIcYw9mK//43Q6reJix7KTqMVXsovMuNK7Vb97QEM3Ccblh40b724lozImwfL7xNHvhmeetQIGC1uONPvaBEx8ZN9yjXoy1/E7gKFu6rDOuixvtWbt+nc+LOCkFxgt9v/i3pbZ9x3YfnXognK5dt9aN36p+CcspTtTEu+EPJ9z2HtDXuAcTyqdOiL3Vqh5rNVy/+UzcB/X8/ucxtmDxIgvb6S4n/D/P8R08/B0vchCXPJYuW+b4xtm3P3xneBpRxmY3pmfNne3jlXBjrnChwgl5RB/wjIkL4uzoI4/0BnsQBG5MbzLqjfjkmbn+zJcvv5VzBixzwDNbt857SUXnF54j2J3t5jrzCo8j6kOdqd/GTZu8B8aU6dPssEMP9SJkmI5veHZzwtAax5OyeFbiCUM/lXH9xpjftnWbf/7lyRPvRZgSxYr7cYTIzDghn+QCTKo7wzulOcP9lX+stOEfjbBLnVj43BPP+DmeVN4I4xecc77hMTV2wnibPG2q98ykHb//+ad95gSQ/O6ZdvbpZ/gsEFNeH/iGrVm3xnN4sU4D/2bDb1x/fjX6ax8HofK8M8/1z4gRTqBfuvetjcyZwcPeds+t3+zISkdYmVKlrLgTJBHZdjkxCTGE5zn9CPfNToSnX/kBwWecTh83X3Oj4d03efoUoz78nUDWPKeHuefkv05oZmlSPjfvtrg6UBf+jitftrx/vtEO+jx8lpI2ubBsxTI3rz+yjZs2JkS76eob3FiqaGPc/Hnv4w+MecZN5sinX33m5/kZp5zmn+nnO5YFnHj46agvvABH+dSJsfPeyA9s6bKlJE1zuNGJb1Xcs4tnPvM1bBc8hrw/3GBwvvtxAB7/bt3qxy2CFT/EMH64Bg+84tJcCSUUgdxGQO3N9gTisn0L1AAREAERiEHgy29H2Qb3j9ZzzzzL/8pd3gk3eKBs2fKvff/TjxYas0e5f8zXefJZ69Wxq3eH//jt92xAt75eCImRbYqXSpUo5ZcCLFuxwgsO0Ql+d78cYqBEXmfpAL/S4qb+dp8B9tHgEfbZsI+N/Xsi4yV3XM79ClukcBH/j/xbr7vJ71fSrP6LCd/FndFW0BnqGGIsV/l69DeGgdezQ1e/DOK2G25xRmfZ5IpI9l7x4sXt8MMOM9o2Y/ZMW7d+vUX+wSDlF3UMllLuV2S8bML7efPktXtvv9vOOOVU++izj72HCG734X3+8X5w+YOcWLTbjqtaPaFNYfuOPvIoZ5jHG2IGccN0GG/8Az8855v+37V7l2t7aStTqjSXkgyIIsPeeMtGvf9ZqgJ7QbEfCUtjWDqSZMbuBvcR8zBc3GmK/6/8faX99fdfieJhyAZBYEULF7X4+Hjv5YUngANlGIEhH74fu+8hK1mihBOG8lnRIkXslBNPdqJMMVu8dPE+fWUx/lBXlnUcVO4ge61XF+v/9oAEw4/ovy781TDAiNemcQu/fOzBu+4zPA64n5qwcfMmmzZz+j5RWZKy0YlQRQoV9sIJeRYtXMS3l+U6tC8MdWvVtlIlSnqxlqU9YWaIPHPnz3OC2ZbwUqLvlW5eRl5ATEFIIt1vzgiOvLfZiT4Y+gXzF0hWoMCj4c+///R7hPV9rafhoYSXYZgXItOg4W+7duSzts1aG8u/eA4c7kS5ME6sb5ZVlXRtRCTEIyQ6DnVjWWDgxKbyrr8i79MmeEZe27lzlzHfChYsYFUrVzbaO9QZz1ud8FP/mbrWo0MXe7TEZBQAABAASURBVOz+h63K0ZUNozkybazj446tZiMGDEnVnGFuhfPmqkuvsCMOOzxWlv5a8WLFrJJ7xnDC8+PZx2olehYgguVxz5IypcoQxYcfx4+13k70reCeH7dcd6P97kTPfm+9aaGgWqpkKWPOIsyxZ044jsJvOOfPn9+qOJEBIePggyoYYjpecb6ADP6ofExlNz7y+jHdpG7DRO29+9Y73XzObzx7Dzukoo0a/a2NnzzR8Hzr3u41a/5CY6NNRQonLUpaxB+EGf5+2rRXaA9vHX3U0d6rDJE85BJ+s4cYy6ZLly7tfiypYpUOr+TF0JlzZvoxFebBN+OSvxcoh/O0hMpHH+N5lCxewtj3KKwH3/fedrfRV8Xd33WHH3qYXz45e94cQ6Tr06m7vfjcC/6YH4LSUrbS/J+AjkRABLIXgbjsVV3VVgREQARSR2Degvm2bPkyO7TCIXb26We5X3ZPdcZEJeMXTP4RSC4YDS0aNjO8FvDKGTvxZ2v9aju787H7jOUyxNnfwK/i8XFxtnrtmiSNy8g88TKp91QdvyfEWe5Xewy4Ts6gvv6eW7zHSGTc5I7zxOex+Lg4bxDfdcsdfiNj9uUIQ9nSZSwI4rwgtGr1Kmvyckur16yhrd+w3u+t0KHly/ZG195pFrry5Mnj/iGez/+i+u/Wfy3WH4zonTt3mNMoXAgSomAA8I/0+Lh4V798hvdRwk13EASB5cmb1xCGMGDCNoXfCDMWmMEg4MCl4f9dSSxN415qwsy5s+zyW66xky48I8Vw8oVneq+XVWtWG0sCMLySKwOjg+rhzZNcvPAejMLjpL6DILB4J/wUK1rUHn/gkURjAEFtzxgIDKMdIxBW6zdu8CKdpfBntxPJihct5vp4Tz/gBRSZZMfOndajX2+/HGmWM7Iuv/ASa9Woub3TZ6Bd7Qz5yLhJHe/etcuPn1j3d6NiufYF7hujjjaw7wvLR8JxwDcbL7PvFvfj4+MSsmIsIN4kXIg6oH1Rl/wpAiZeCv4k6iM+T7wx7qMuJ5yyROi+Wg/bJ19+Ziccd7x/zgzq+YY12LvsD2YsB3qszpM299f5dsVFl9lLLzpmrw90hvplCflEH9CueNfP27bvsH+3bo2+bbt37fbPnt1ugAVBkOg+19zlRNeiT3a6vhw07B276/H7bNykCd5zj/2zBvfub7ffeEt09H3OETEvvuGKFOdMOK96vtHHCzCDh7/jPbD2yXDvBeZ3vrz5LAgCJw6flmh80/cXnnuBewbE+zlgEX8+/vwT71lVtEhR9/xfbrPnzk64C0dCkSJF7Nbrb94nT0TDIAjcsyePL5f+xvtltZvnCZlk4AEec9TvuGOr21MPP5Gofjddc70XHBGr4t1YXLhkkT3w1KPGfkuIU34/NSf8sP8Vz5vUVBNRhuVwkXHDOpx20imJyoc5nll58+Y1nt3F3HMHEXTHjp22adPmyCzS7ThfvnwGD364qPXw44nqw95DeKjFxcUZfw/PmD3LbnnwTuvVv6+VcX//Pf3ok9b71W5OXH3J9EcEREAEchOBuNzUWLVVBEQg9xDAG2LS9CnuH3557OzTzrBTap7of/37ZdoUW75yuQdx2KEV7ZQTTvJGwC0P3GnPN2lgg4a95c93OmHCR9rPD/6xi5FYoXwFQ8SITo6nEf8gDa8jVlxx0aV+SQF7Qjzw9KPWd1B/w2jaFsOYC9NFf+PazzKYWXPn2LlXX2TlqlTcJxxzanUb9d03PunGTRv9BtCX3nS1Ueac+fPcL8MnWYNnn/eCgI+0Hx94CCAeBe4f2weVPchzj0weBIH3ICpYsKBt3LzJIgWDHY71W87YYynPVZdcbvWefs4wwML0u3bt9K76m9wvzw89+/g+7aKth1Q/0pq1bekM4NhiU5jX/nxj6K/843c3XlakGFiGd92VV9vwD9+z13p3tZSWDOBlERcXGB4D+1On5OIy7hgzLJs44sQqMTkdedKx9uFnIw1Pj11OxMEQwjhKLl/u7dy5y+/vtHb9Onvmsaf8m9rYlJV7YWDjczwfbr7/Drvslqv9EptDDj7Y2jRtZRhoYbykvuPi4v0ctag/GJJFChexjRs32l///GPr1693ouB2+2XqJC8q0P/RoVLNyvb5119F5ZS5p4grzKunG9QxBMHeA/pZvGsj+w/hbUJtGCff/fiD3XjvrXb5rdfaF9+MsooHH+qEnxZ+CRtxogPjctu2rVa0cGEn8JaKvm3xzvhHzEbq2bAxsafdPpGTuIA4y5Kpe5940C656Sq/TAyPuBefb+CepSclkWrP5a3btvmlgstXrkhx3px4/Al296132MdffGIDhwz23iF7ctn3E3ELgRKubTt3sPJVD4s5xu945N6ExDyD2bAeIYCNePFsu+2GWwzhhkiMWXhSV/hHjyPOmTPMaz+/HHe8OCuUP4jkMQP12+1Et8DdDQI+3cHe/xnL8U6s23ua4hfPVOrHsruDjj08Zntrnn9agjfpGvdDA3vanHXF+fZc43q2zPXBlRdf5sdTioUlEWH9hg3uubrV2JMLHrECwjibTLOkLV/evH6Pnbi4uEQ5xrsfJeiHRBfdCbwCCwxhyZ0m/E/6aFbMfXgMGva2HVytUkweJ5x3qjHvyHfV6tX28mvt7OwrL/A/cvD8uuXamyy1e60lVEYHIiACIpCNCcRl47qr6iIgAiKQJAHEgXETx7t/qP5rZ556ht8jAuNqzM8/OnFlz7KOvHnzWb58ef3+Jfw6GmZ2zJFH+Y2Nw/P9+f7rn79s7fq1xtKE8886x+Ii/sFf6bDD7eLzL0owNsgXT4uCBQq4X6A32z+r/+GSD2w0WqVyZX+cmo9fFy803PEPKlfOqlU5NtWiDYbdV999bc3btjKMqSMOO8KCIEhNkYnirN+w3hngk233rl12yfkX2lGVjkx0H6+My52wlc/9Qjve9Qv7a0RGYPnVC80bOQNlufEa5QbP1DUMTOKwhGam+1U+b548dv5Z51rhQoW4nKVCXjeOhr7/rnXu3S1V9fph7I++z1lucGKNmqlKk1KkLVu2GKIZIs4NV1+XbPQfx4114+VPq1a5quuvi5ONG95EYGHTbgzfpx+t5b09MMrC+5Hf/LrOZroLFy+yMiVLu/FwROTtmMfFihV1dbko0T084GDEPjIz584y9mHiLXEIcYc6YaSaG+uJEmTRk39Wr/IbmLO3Vb68+dzzodI+NWUvr049u7g+XGJlS5Ux3jK3TyR3gSWZc3+dZ+zZdOXFl7vvou7q//+nTxlTePLxtqb/30nbEd6SvDkKr8eSxUo4IerYtGUUI9W27du9mMQm7HjHxYiScGnDxg0GI8YfSyLLli6TcC/WAc9VlvyxtxhLfNt3e9UQJO67/R5jHyTSLFux3ODJEqGax9VI9GzmfmTgObRw8WKjXJahsUl65P3weO26dbZuwzrDy4ZnfqRocdctdxjLyMK4KX1/P3aMbXQCeU0njPFjQUrxw/u0k+cRXnfs04SHUHhvf79/Gj/Wcdvq94grXXJfgTHM769//raZc2a5v1Pz2SXnXejGZbHwlv9myS4/sgRB4r9fVq1ZZYUKFzKWXPuIez9OPelkx7rs3rM9X8yfjZs2GX1Vvlz5PRdT8bneiVZvvPWmvTV8iN/Qu0b141ORSlFEQAQyn8DuzC8yF5QYlwvaeACaqMF6AKCrSBHYhwCG4W/Ll9uhBx9i/MN7ybKlxiunw4j8Urh16zbDaGRpSIH8+Q1Bhs09y5VO/A/NME1K3+ydwYap7AvB/hfsSxEEgf9VvNsrr1nFCof4TZPDfPiH6CZnqJcrU9ZuvvZG79lS5ejK1rJhM78JcRgv/GbfDjZ7LV6suLt/pIXGBIbwx198akWLFrUm9RrZEw8+arSHdBhHHVu9Yix3IX51ZyR3aNnW2ISX+8WLFbPLL77UcPtfhvdTCms+NjhxJwgCnx625EFgA+wp06cab8vq9konO++sc7hsVY4+xrq8/KphnC5YtMi6v9HbX4/+GDthnLXq8LKtW7/e6I9nnKjA/kZ4D2G4smcNnhEvvdgi4e1IlP/Cs3Wta9tOaRbpouuRlvPvxnxvXdkM1/3Cnpr0PzjB57sxo+3QQw613h272W033GwYqAhj9Z953i//SU0+kXHWrFtrn3z5qQXuv0a169tzTzzt+rSQF/9qVD/OXmvTweo99ZxPgkfDYPcreV4nPrRt2srqP1PHQmPuzptus3bN2/i0PvLeD8bdwKFv2Ws9u3rvtYaujDtcXG7XcAbUm91f95vjYuhy7dQTT/ZeXRjqGNVcSy7gdcEeNuwBVNYZ8yVLlLBm9V403jy2cdNGG/DOYMN4ZXNcNgAv7uYA9cT4LlqkiM8aD45Ordvbvbff5c8P5Ec3N9+ZhzwLqEcVNw/Yb4plM8tWrLCax51gLPG66pIr/FwNgsBghmCH+LrMiRGkiw6IR+9+9L4XruHfqmFzv9k7gui1V1xl3dp1toPLVzCeBzPnzI5OnuI5y1vZA+a262924mphHx+uFd1zdNPmzbZg0UJ/LT0+WPbWumNbYyPd1OQ3yonTi5YsNjZvZs+jk07YI5Yi2Nx7293Wo33nBDGH5xtjGW+6YR+OMJh98sVn/nn0rHu2UB7C4SejPjcEW/ZyY87ghci96sdWM/ZWqvPkM8Y1NmZ/572hjvtmP74Ym+XLlvUi0WUXXmpvdnvdqlc91lb8vsImT5tsBQsUtIfuvt/OPeNs178F/Dh+6uHH/bIz8o8M7NG104nlCFEVyv3fe+hn90z8+ZfxPl+W1LFUkj1zSMtbC/t27mWnnnQKp3bvbXdZx1Ztffu4wJw494yzvACzYNECLqUp4LU3Y/ZMX06/rr3dDyin+2cKf7+wr9fAHv38M5/MR4z8wP1wscpYXsdzhecz3nks/2rxQlPvxYPnDXHDwN/TeAU998QzdtF5F/j6MufrPV3H4B7G45u3ro2dOM6JjlVtYM837IqLL/P8uXftFVcbe2XxlkLOH7vvYWvVqJl/xnJ+ULnyfn6xBA4PIK4RVqxcYbvc33mVjzraP6+4piACIiACOYmABJ+M6M3dGZGp8hSBHEsgwxrGP+a/H/uDBQEmcGBfffeNYXyGBS5asshd+9r9Y2+XN3AXTZ5rA9w/2jdv2WxL976tJYyb2u/Va9ZYu66v2k/jf7ZDKlSwN7r2seUzFtr7g4YZ/wAf/O6QRILPrLmzbeh7wwyjBONg3vjp9u2HX9jBBx3kfs2euU+xs9wvqF9//40XejBsl06b74ycLsav3h26dbKBQ96yAvnyW9O6jWzJ1Pm2cvZi+2TIB3bJ+f/3nMhfoIBd7gyUL98daX/MWWpzfp5mj9z7oM2eO8fwUMHw2KfgiAs//Pyj8UYxlspN+PpHWzhptv+HN79s136xriFkHFnpCBve/21bOWuxjf54lPew4q02jV5qYv+sWhWR2/8Pd+3eZQg7Hbu/5r1f7rk0QiSYAAAQAElEQVTtLnvqoSeMX9K/c4JK+66v2d///GMYolO/n2ArZi6yiV//ZI/f/7Dlz5/Pdu7Y8f/MMvnIi4fbtqa6VMZYx+6dDQO2VMmSXrBaOGmOLZkyz5544FErVHiPoZ3qDF3EnTt3GgbXoOFvmxv0TjSqa4smz7FlMxbYF8NHGnvEME5s75+33n3HBgwZZP9u3Wp1nnjWZo2dYr/PXmLtnRh4iDPuLdgbMeKLdnZ/o5e98fYAy+eYt2zY1DCqEQtPqF7DMEBpw/KZC/2c2uTmUpvX2tvUmdMjcol9iEE9beYMJ37dYtN+mOjHJXPiz7//sle6vGqjf/ohIWGPfn3snRFDLX++fNbC1WH+xJl+rH/01gi/MSssEiIfoAOWVTEP542fYfB4f+AwK++EXd6g9v6nH7o5HOdFnzecEb3EzVX6qU2TVrZh4wZr27mDm/8zkqw5Ys5LHV+2lX+sdELxDTbzx0m2dNqv1ufVHlbMiV+8sYilhdHGdZIZRtzAa6tq5arWue2rfm6vcPPs9U49LIiLs859utnPzuCOiP6fDhlPjL/UZoIHW50mL9iM2TPs7NPOtM+HfeyfMbN/nmqtGze3g8ofZLt37fZL3RCMy5Yp48cJHm073POhffdXDVH+msuvNkRlc4b+6wP6+X1eOH6+Vm1j/PLcGvXep3bdFVdbEMS5W7uN59PHn39iXfp0tzVr13pPxOlj4D7f+nfrY0cdcZTt2LHTmGP93x5ov0ydZIcdepix8ftC94xsVr+xjR0/zv5w4zm6vezzNMnFP+KwSjZ+1BibN2GGXeHEjB1uTr/U/mX7wQnER1U60oscv01fYDy3uzlhD2/UrXv3TMMLjuVqP3zyja2YtcjnwabKY93fRa+48RRdZmrPV69ZbW1ebWdTpk+1k46vaR8OfteWuTowZl924xXmLDEkv8nTphjeYIhe111xjf3yzVhXj+n23BNP27RZ0232/LlESxT6DupvEyf/YggyQ14f5Pm3bNDUFi1ebCucGBMZmXndqkMb+/7HMXbU4UfYgO597Tc37uHRo30XO8aJqizTI02pUqXswbvut0muDvTn5NHj/N5PX3zzlXXs3okoPnzw6Uc2Y9YMLyJNGzPRZrvn4MknnOTv6UMERCATCWA/EzKxyNxSlASfjOrpHbsyKudckK+aKALpRwAB5MXWzazRS03treHvJMoYF/RWzmiq07i+NW7T3Jq1bWX1mjeyF1o09gZX4zYt7Jcpk3wa/uHNP0zbvPqKYXT4i+7j3Y/esxbtWtu4iRPc2Z7/WQLxdMM69pzL98WXmlnzdi9ZA5fn488/bSM+fs+avdIqUV16DehrT9Z7xhq2amrNX3FxWza2ZxvVNcSXpi+3tE+/+ty2b9/hM2dD4/bdXrPnm+ypM/GHvD/M3+OjtatfrRdqu7yaGGmbvdzKGvj8nrfh7lfunc6AWOR+IW/cpplnQpwmL7ewuk0b2tMNnjNEGfJJLuCJ82T92tagVRPPrLlr/0wnRJFmweJF9nTD5612o3rm2+7a09ixhTH5j/tlAtESwusD37CW7dsYv/KGFzFWn230vOuD9rZ0+W+GmMC9wU7IeKT2E1bf9RF5wpV+pSzyoD+Jx54oTdu2tKEfDOc0UeDXcvoZg2z9hvWJ7mX2yYLFC+35pg3sWcerISzduGjixly9Zg1swDuDnIC10zBOmrm2DHN9F12/b38YbfQdvNjDifvr1q/3XlJP1nvWjwHuM0ZecGOgVv1nre/gN4nmA3HbO5GQsUdfEhdu8O3gREs8q/5e9bcfhy3bt7aFrm99QveBN1M9N2Yw7tY5jnij0Be0g3yYE+TzWJ2nEo11lzTJ/xmb3fr1smfd2CcPAvV+su4zzmgfkigdnj5tOrVzY7aONXLsGMd+rLd40V17zt4f+ZGPj9dT7zf7+Tk6efpUfy3y4/uxY9wYbmlD3ks8Vnib3NtOUIJd5NgkLfP7pVfbWqeeXW05HnHu4m8rlttLHdsm4tu+26vuWfKi8fxp2a6Nny/0S/N2rfxeNSzDfKHliwn99H9mtVx7h7pc9/z/1bdfW3P3DPnyu6/3XNj7ibcVfHlmMR94rtCPT7p+5rm2avXqvTHNiRwL3Dxr7ZeVrV23NuE6B+vWr7OOPTpbWyfMLV+xwrVphbV27Wvoxgx9QNk8E59wzy+egaQ5kGHC5In2hBsTzB3Y0m7aX9fNpUbuGYqXYn4nejN3OI8c86tWrbYWbizTPoRERCzawkbHT/AMbtnEmIM8Ixq6Y+YmzwrmAvF4/nbv19sefe5Jq9+ikf97gzHSwPVjA8drofsRgXh4kDzj5jV1aty6uRtjrYxnIP1DWa84ASacs8THe66BK488Yd7ajaVZ7scA7i1autiedyJXncYv+LFEebSXTfcpY/qsmUSzT0d94Z/jzMMWr7T2z9/nXqxvtV+sZ8uihBOfIOJjzM8/+bawN86mTZsi7uw5nDRtsj3l/l6Buc/fPfNhzzmM5i34dU9E9zn0g3d9/7zgeNCWJm1aur8P6lqb19q5v8e2uxiJ/+fZ8XyTBv7vXljxDKrj2tvAMWUORT97lvy21J5v+oLVcX8HUodIHtRl6ozpvoAPPvnI/10RxuHvI3g1cPWCt4/kPnh+UVf+juY5wnPlN/f3jrul/0VABDKTwM5dmVlariorewg+2bBLdm/bmQ1rrSqLQM4jsMAZ1W++M8gwjhAPolvIr5cfuV9t33hrgPV7600b5v6xyj+0R375qb3hzuctmO+T8Kstv8IOdqLRH3/+4a/xMfrHH2zAkME2e94cThMCLvr8GownRD9nZGOUk9fMObMNA2LU6G8S4u5wvzzzD242LSXuW+8O8b/ufztmtJH+54njbcfOHQnx2Zvjg08/NupM4Nfr8CaGMMvWaG/fwf19m6jzD+4X4g0bN/poGHwjv/zM4EIc6oNwhVhDO32kFD4mTZ1sg4a+Zb6+jsnyCIMCpp+O+ty3M8z/o89HGpumRmcLZ/ixJ0l4Dx7wIW/6A6+e8N702TMNltwjkPaTrz6zlX/8HkYxNrymTQgiCRf3HtBP3PvMGUcsT9l7+YB9wepz94sz7aA99Dd9i1Gzc9dOm+B++aa+jIXoSk6ePtXz/+aH72zrtm0Jt+E35ucfDeONPAmInSyf2bBxQ0I8DrZs2eK90VjeRTzC0PeHu1/jZ3hPhbXr1vmlMNQvsv8QCfhlnPiw5N6X347y84xrBPpp2szpFJPqsM6JEZ9//aUfO+TxtpsLU2ZMM/Z6ic5k46aNBhfqRlzmL3OH+fDvXq8HNnr++ItP3Bwd5ESP/xulYV7TXP3gC8PwGt//bt3qvc36vzPQIscm935bvsyzHe5EuHBsskk8vBmLxCEgbiIaMUeZBzDGOy5sCxvQIkowV3393XMC9qEBTx6EiVN+8XMVLwjOw4D3DuOZORKmp4wxznin3WE8vjGq4fTeyA8NblwLw6bNm/xzD3Z//fO3cc5zjfaE+b49YogXZRlbYboD+U0fvDfyA/8MpI704YiPP/B9jHDI84DnHvz/WfX/vdF4jvIspE9gT1zawYb3CNm0mb5iLHHMuFjrxiRxIgNjEpGQsglvvzvUez5F8mGZ7YiP3/fPYOY1zzryoo+pV+ScJe9fFy3wwiP5UXf6jOuE393fOR9+9rGfF9SP+jP+ZrjnIfcJCEM8x2FBnDffGWSUSVruJxfYG4lyv3KiYqQYEpkGr1eYh/nzzTl/r0XGgwHzirlLnm+6OYQYhQdfZLzwmHFM3f04dn/n0jba+uuihTGfPaRjWeeHn43chwft4D6BesGa/EIe9Hn0XlGUz9/5jH/qS9+kdokh5SiIgAikD4F9bOf0yVa5OAISfByEjPh/tzx8MgKr8hQBERABERABERABERABEchlBNTcnE1AtnPG9a8Enwxiu3vnbjNCBuWvbEVABERABERABERABEQglxJQs0VABHIKAWcze9s5p7Qni7VDgk9GdciuXbZ7x86Myl35ioAIiIAIiIAIiIAIJBDQgQiIgAiIQHYksHu7s5l3ag+fjOo7CT4ZRXa32e6tbvC674wqQvmKgAiIgAiIQHYnwNvhapx7ih3vAnujpFt7lJEIiECWIcC+O9fdfbMdevxRxl5TWaZiqogIiMCBJeBsZW8zH9ha5OjSJfhkYPey+dTubTsysARlLQIiIAIikFoCiicCIiACIiACIiACIpB1CGArew+frFOlHFcTCT4Z3KW7Nm4z2+2kywwuR9mLgAjsNwElEAEREAEREAEREAEREAEROBAEnI3sbeUDUXYuKlOCT0Z3ttN6dm1wos8ud5DRZSn//0hAyUVABERABERABERABERABERABDKUgLONvY0sEzlDMZO5BB8oJBXS6Tpuars2bzfTgE4nospGBERABERABERABERABERABEQg2xFwNjG28e5tO7Ne1XNgjST4ZEanukG9+98dtmvTtswoTWWIgAiIgAiIgAiIgAiIgAiIgAj8RwJKnv4EWMaFbZz+OSvHWAQk+MSikkHXGNi71m812+UUoAwqQ9mKgAiIgAiIgAiIgAiIgAhkCAFlKgIikEYCu3fuNmzh3Vv1UqM0IkxTMgk+acKW9kS4rvmBvkUDPe0UlVIEREAEREAEREAEsgIB1UEEREAERCAlAru3bLddG7YatnBKcXU/fQlI8ElfnqnKbfeOXX551841W2z39l2pSqNIIiACIiACIiAC2YCAqigCIiACIiACIuAJsJftztVbnO273czZwP6iPjKVgASfTMUdVRhubev+tV1r/jWWezEhEIP8ki+t+oqCpVMREAERyJ4EVGsREAEREAEREAERyNEEsF137TZsWbx4vEfPGif0rNN2Jge63yX4HOgecOXv3rnL2LyKpV64uils9S5/4iAOOXQMaHxv0NjW2NYY0BjQGNAY0BjQGNAYyL5jYJv792wY9vbjevdN4N95m7bb7p2oQM7Y1f8HlIAEnwOKP6pw5oSbGCzz8sro1p22WyEXMFA/a5xrDGgMaAxoDGgMaAxoDGgMaAxoDGSXMbDD2WhhcHXe5gJLtnY5g9b9H2Xl6vQAEpDgcwDhJ1m0boiACIiACIiACIiACIiACIiACIiACOR8AhnYQgk+GQhXWYuACIiACIiACIiACIiACIiACIjA/hBQXBFILwISfNKLpPIRAREQAREQAREQAREQAREQgfQnoBxFQAREIE0EJPikCZsSiYAIiIAIiIAIiIAIiMCBIqByRUAEREAERCBlAhJ8UmakGCIgAiIgAiIgAiKQtQmodiIgAiIgAiIgAiIQRUCCTxQQnYqACIiACIhATiCgNoiACIiACIiACIiACORuAhJ8cnf/q/UiIAK5h4BaKgIiIAIiIAIiIAIiIAIikIsISPDJRZ2tpopAYgI6EwEREAEREAEREAEREAEREAERyKkEJPjk1J5NS7uURgREQAREQAREZ1ctbwAAEABJREFUQAREQAREQAREQAREIEcQSFbwyREtVCNEQAREQAREQAREwBEoXbq0lSpVyh3pfxEQAREQAREQgWgCOs95BCT45Lw+VYtEQAREQAREQASiCJQvX96aNm1qTZo0sXLlykXd1akIiIAIiEAMArokAiKQzQlI8MnmHajqi4AIiIAIiIAIpEygYsWKdtxxx1mNGjXs0EMPTTmBYoiACMQgoEsiIAIiIALZiYAEn+zUW6qrCIiACIiACIiACGQlAqqLCIiACIiACIhAliUgwSfLdo0qJgIiIAIiIALZj4BqLAIiIAIiIAIiIAIikDUISPDJGv2gWoiACIhATiWgdomACIiACIiACIiACIiACBwAAhJ8DgB0FSkCuZuAWi8CIiACIiACIiACIiACIiACIpDRBCT4ZDRh5Z8yAcUQAREQAREQAREQAREQAREQAREQARFIVwJZUvBJ1xYqMxEQAREQAREQgVxFoGDBglalShXLnz9/Qrt3797tj/km+BP3QZzKlStbvnz53Jn+FwEREAEREAERyGwCKi/jCEjwyTi2ylkEREAEREAERCCTCQRBYC+++KINHDjQ6tata8WLF0+yBiVKlLD69evb4MGD7bHHHksynm6IgAiIgAhkKgEVJgIikE4EJPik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)

#### Step 1: Configure authentication

The Angular application redirects the user to the Identity Provider using **OpenID Connect (OIDC)**. After successful authentication, the application obtains tokens according to the configured flow.

The two important protocols are:

- **OIDC:** Used to authenticate users and communicate identity information.
- **OAuth 2.0:** Used to obtain delegated authorization to access protected APIs.

The API receives an access token and validates its signature, issuer, audience, expiry, and other required claims.

#### Step 2: Configure authentication in ASP.NET Core

For example, when using Microsoft Entra ID, you can use the `Microsoft.Identity.Web` NuGet package.

```csharp
using Microsoft.AspNetCore.Authorization;
using Microsoft.Identity.Web;

var builder = WebApplication.CreateBuilder(args);

builder.Services
    .AddAuthentication(
        MicrosoftIdentityWebApiDefaults.AuthenticationScheme)
    .AddMicrosoftIdentityWebApi(
        builder.Configuration.GetSection("AzureAd"));

builder.Services.AddAuthorization();

var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/api/profile", [Authorize] () =>
    Results.Ok(new { Message = "Authenticated user" }));

app.Run();
```

The configuration section identifies your Entra tenant, client/application ID, and other required settings. The API's application registration must be configured correctly, including its expected audience.

The `[Authorize]` attribute ensures that only authenticated requests can access this endpoint.

#### Step 3: Implement authorization using roles and policies

Authentication alone is not sufficient. An authenticated employee should not automatically be allowed to delete users or approve financial transactions.

**Role-based authorization (RBAC)** is a common starting point.

```csharp
[Authorize(Roles = "Administrator")]
[HttpDelete("{id}")]
public IActionResult DeleteUser(int id)
{
    // Delete user
    return NoContent();
}
```

Only users whose authenticated identity contains the expected `Administrator` role can access this endpoint, assuming role claims are mapped correctly.

For more flexible enterprise rules, use policy-based authorization:

```csharp
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("CanApprovePayments", policy =>
        policy.RequireClaim("permission", "payments.approve"));
});
```

Then apply the policy:

```csharp
[Authorize(Policy = "CanApprovePayments")]
[HttpPost("approve")]
public IActionResult ApprovePayment()
{
    return Ok();
}
```

Policies can enforce claims, permissions, custom requirements, and other business-specific rules.

#### Step 4: Implement resource-level authorization

Roles and permissions are not always enough.

Suppose two employees have the `Employee` role. Employee A must not be allowed to access Employee B's salary details.

You must verify resource ownership or access rights in the business/API layer.

```csharp
var employee = await repository.GetByIdAsync(id);

if (employee is null)
    return NotFound();

if (employee.UserId != currentUserId)
    return Forbid();

return Ok(employee);
```

This is a simplified example. In production, use a trusted user identity from the validated authentication context and consider ASP.NET Core's resource-based authorization facilities.

#### Step 5: Handle service-to-service authentication

In a microservices architecture, services also need identities.

For example, an Order Service calls a Payment Service. Instead of sharing a user's password or using an unrestricted static API key, the calling service can obtain an access token using the OAuth 2.0 **client credentials flow**.

The receiving service validates the token and checks the calling application's permissions.

#### Step 6: Apply enterprise security practices

An architect should ensure that the IAM implementation includes:

- Multi-factor authentication (MFA) for appropriate users and operations.
- Least-privilege access: grant only the permissions required.
- Short-lived access tokens and appropriate refresh-token handling.
- Secure token storage and transport.
- Account provisioning, deprovisioning, and timely revocation of access.
- Audit logs for sensitive operations and permission changes.
- Tenant isolation in multi-tenant applications.
- Periodic access reviews and appropriate separation of duties.

### 4. What is the difference between IAM, RBAC, OAuth and JWT?

| Term              | Meaning                                                         |
| ----------------- | --------------------------------------------------------------- |
| IAM               | The overall system for managing identities and access           |
| RBAC              | An authorization model based on roles                           |
| OAuth 2.0         | A framework for delegated authorization                         |
| OpenID Connect    | An authentication and identity layer built on OAuth 2.0         |
| JWT               | A token format that can carry identity and authorization claims |
| Identity Provider | A system that authenticates identities and issues tokens        |

These terms are related but are not interchangeable. For example, JWT is a token format, not an authentication protocol, and using JWT alone does not implement IAM.

### 5. How to answer this in your Technical Architect interview

A strong concise answer would be:

> IAM is a framework for managing digital identities and controlling access to application resources. It covers identity lifecycle management, authentication, authorization, and auditing.
>
> In a .NET enterprise application, I would typically integrate with an Identity Provider such as Microsoft Entra ID or Keycloak using OpenID Connect and OAuth 2.0 rather than implementing authentication from scratch.
>
> The ASP.NET Core API would validate access tokens through authentication middleware. I would implement authorization using roles, claims, policies, and resource-based checks, depending on the business requirements.
>
> For microservices, I would also establish service identities and use appropriate service-to-service authentication. Finally, I would enforce least privilege, tenant isolation, secure token handling, auditing, and periodic access reviews.

**Architect's key takeaway:** IAM is not just a login mechanism. It is the complete strategy for deciding *who or what can access which resources, under what conditions, and how that access is managed over time.*

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## What is Microsoft Entra ID?

**Microsoft Entra ID is Microsoft's cloud-based identity and access management (IAM) service.** It helps organizations manage user identities, authenticate users, and control access to applications, APIs, and other resources.

It was previously called **Azure Active Directory (Azure AD)**. Microsoft renamed it to Microsoft Entra ID in 2023.

Think of it as a central security office for an organization. Instead of every application maintaining its own user accounts and passwords, applications can delegate authentication to Entra ID.

### 1. Simple example

Imagine your company has these applications:

- An Angular-based HR application
- A .NET Web API
- Microsoft Teams
- An internal reporting application

Without centralized identity management, each application might manage its own users and passwords.

With Microsoft Entra ID:

![Microsoft Entra ID single sign-on](data:image/png;base64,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AAIIIIAAAggggAACkStAzxBAAAEE8kWAYDFfWKkUAQQQQAABBBBAIKcCrIcAAggggAACCCAQHgIEi+Gxn2glAgggEKoCtAsBBCJIoGzZsvbQQw9Z37593XTzzTdHUO/oCgIIIIAAAggggEBeCxAs5rVoSNdH4xBAAAEEEEAgLwTq1KljPXr0sKlTp9rXX3+d4aTlvXr1srp16+bFZvO9jqJFi9opp5xirVq1clOzZs3yfZtsAAEEEEAAAQTyQ4A6ESgYAYLFgnFmKwgggAACCCAQQQKJiYlWo0YNq1+/vjVo0CDDSctVTuUjqPt0BQEE8lqA+hBAAAEEEAhTAYLFMN1xNBsBBBBAAAEECkcgva1u3brVli1bZn/++Weq6a+//rIVK1bYjh070luNeQgggAACCCCAAAIIhLUAwWJY7z4ajwACBxBgMQIIIJDvAnv27LFffvnFHn30Ubv11ltTTbfddpt16tTJFDDme0PYAAIIIIAAAggggAACBSwQQsFiAfeczSGAAAIIIIAAAnkksH37dlu4cKHNmDFjv0mho0Y05tGmqAYBBBBAAIEIEKALCCAQKQIEi5GyJ+kHAggggAACCCCAAAL5IUCdCCCAAAIIIIBABgIEixnAMBsBBBBAAIFwFKDNoS1w3HHH2ddff+1Onf7uu+/s+uuvt5NOOskGDRpks2bNsvnz55vmv/TSS1aiRAnXmYMOOsgefPBBmzp1qls+b948+/jjj+3qq6+2okWLujKBh+OPP96++eYbV/8PP/xgF1xwgR188MHWvXt3N5JS9c+dO9c++OADu+qqqywhISGwaraf77zzTpswYYL9+OOPrl2q+/vvv7f+/fvbqaeeanFxcSl1XnLJJa5fGr35008/2UMPPZSyLPhF48aNbcqUKa79M2fOdKeVJyUluSIxMTF25JFH2htvvJHSF23z22+/df3TuirjCqd5kNMjjzxin3/+uan/asecOXPso48+co7cXCcNGG8RQAABBBBAAIEsChAsZhGKYgjkgwBVIoAAAghEmYCCPAWF5cuXN03NmjVzQdn5559vNWrUsAoVKrgg8JZbbrGhQ4faoYceat26dXNBXMOGDd3yihUr2tFHH23PPfec3XTTTVasWLEURdVfrlw5V7fqr1Wrlg0fPtxat25tderUcetXrlzZFHD+73//s8cff9zKli2bsv6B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cEOG07333mu//fabrVy50jQCVOuq/f37989wHdWnm7l89NFHKetoPSYEEEAAAQQQQACBzAViMl8csktpGAIIIIAAAggggEAmAgr4TjrpJNMpx8HFNDKwefPmLshTWKdRgH///Xdwkf1eK3zUaMPAtR1LlChh55xzjukahsGFNRLy6KOPNp127HmeaT1dLzG4jK7vqFOiNU/Xhzz11FNNpyRrXd3gZdy4cVrkJoWD2q7aqaBUp0vrNObg05ddwTQPCih///13F2BqUaC9up6k3jMhgAACCISVAI1FAIEQFiBYDOGdQ9MQQAABBBBAIDwEdOdh3aTk5JNPtrTTcccdZwrQCronCuJatGhhummJbmai7euU4w4dOpjCP8/zbMuWLaYRghldi1HrBKb58+fb7Nmz3Yg+1a1g8eGHHzZd41DvFWDefPPNbnsKLxUG/vTTT+4O1IE69LxixQr75ptvXD0a+agbsmj0o0511o1udDqyygUmncKs9nmeZ+rHnXfeaVdddVXKzVpUTtdYvPrqq+2ZZ55JOUVbYalOq9YoS4WW5557rj3yyCMmA60TmE444QR79NFH7bTTTgvM4jlXAqyMAAIIIIAAAtEkQLAYTXubviKAAAIIIBAswOs8EfA8z3TzEd205e2337a0U/fu3e3www/Pk21lpxKdBhwXF2c6xffDDz+0GTNm2HvvvWdXXnmlKdBTkKfgTct0M5YD1a3RhO+8845phKPK6qYqCvNGjx5tCgR1ivMTTzxhGlWooHHx4sX20ksvWXo3edE2FfypfQcddJAVLVrUjS4MHq2obWj69NNPbeTIkS6IVPmmTZva888/bxr5qJu8aNufffaZ29Z5552nVdz0559/2rvvvuvaq5BT7W3Tpo0F2qt1v//+exs0aJDdeOONVqtWLbceDwgggAACCCCAAAJZFyBYzLoVJREoVAE2jgACCCAQugI6NVcj9hRepZ00X8sLuvUKFnVdQY32q1SpktWpU8eduqxwTqcKz5kzx4VxOlVZwduB2qcgUjdO0ag/XetQdaiu8uXLu2slVqlSxQWEmj9v3jx79tlnXeCYXt26BuKkSZPcNRg9z3OjDDW6cerUqfs1Q/U9/vjj9tZbb7nwUfUVK1bMBYH16tVzp1FXrlzZjWDctGlTyvq6CYtuyqJwUyGnPHR6uCx06rXWVZio06S1bNu2bSnr8gIBBBBAAAEEEChMgXDaNsFiOO0t2ooAAggggAACISGgEX66TqBO6T3QpJGCgWsTrlu3zo0c1Doaabd8+XIXrgV3SiMCNZpOZX744QdTMBi8XAGf7qys5Rq1p1OHFbYFlwm81unLOhVao/Q0olCnPeuuyRpFeeutt9qXX34ZKOqedZOT4H4tWLDAzQ9++OKLL+yiiy6y5557zt1lWfWqLQoFNRKxU6dOdt1119n777/vRhkGrxv8Wm0J3JhFnqpHpy0Hlwm8Vp8VVN5xxx02dOhQmzx5sjuFW3XotUY6annr1q0trYVGaV511VXWtWtXd0dptVPt1fY0GlLhqyw0ujGwPZ4RQACBbAhQFAEEEIhqAYLFqN79dB4BBBBAAAEEciKguyhrFN3FF19sF154YabTNddcY999953bjEYJKnTTOgq7xo8fb2nDtMGDB9ull17q6tRpzDpd2a2870Ej69q3b++Wt2zZ0l5//fX96thX1IWWCs9uv/12U1kFgjoV+sUXXzQFkoFygWfdLOWxxx5zdauNr776amBRqufVq1dbr169rG3btq5elZWF+qYAb8mSJanKp/emfv367gYyWqbTljWCUSMH9T69Sf1WX9T3yy67zIWb6o+sdG3H3r1727///pveqq6vL7/8sl199dWmdqq98lAQqf2ogDLtfki3ImYigAACCCCAAAIIpBIgWEzFwRsEEEAAgZARoCEIIBCxAgoVzz//fNNNbxQm6qYwuqlLxHaYjiGAAAIIIIAAAhEqQLAYoTu2oLvF9hBAAAEEEEAAgawINGvWzJ588kl3kxedtrxs2TLTKdSrVq3KyuqUQQABBBBAAIFCFmDzCAQLECwGa/AaAQQQQAABBBBAIM8FdOfnESNGmEJEnf59zjnnmG78otObP/74Y9M1D3WzlTzfMBUigAACCCCAAAII5KsAwWK+8lI5AggggAACCCCQVYHILed5nsXHx7trKiYkJLhrP2qE4sCBA61z5862Zs2ayO08PUMAAQQQQAABBCJYgGAxgncuXUMAgXwUoGoEEEAgBAV085VPPvnE3n//fZs4caIbIRgKzdTIxKlTp5pGK44bN86GDh1qjz76qHXs2NEUMIZCG2kDAggggAACCCCAQPYFoiJYzD4LayCAAAIIIIAAAuEnMG/ePLv77rutTZs2dtttt9n06dNDohMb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XKxTp7Y9+9TDpnoHv9XTLm15gen6fLp781Q/5NP1FP/8c1nKJuLj4uy0U090bRk9/G17b8Tb1r3LS6aRiAoVFyz83T746FPTCE6t9Pagd+ydkWNs9Zq1bnv16h5sLzzzmNvewH49XShZvFgxN/pRgWLPN/vbX/vuSK31szopNF3ob1uj8xT4NTuqqfV+vZO973vd2+62rFaTUk4jRK/yw7gH/FAs7aRw9bxzznQ3tUlZIRcvFAjO/2WBC9c8z7NDG9Z34e1o31ZtL1umdJZq/2vZ3/b9rDm2ZfMWV17XvOzh75tx7w62/734tJUpXcpmz/nZLcvPB4WyF11wtguhZXefH862uvh8q1G9qhvBqGNr1uyf7JWuPf1g8R13U5n8bA91I4AAAggggAACAQGCxYAEzwgggAACCOSVAPVkW2DTps3udOiN/rOCLI1U/NEPbHTaabYry2CFL6dOs+defM0GDR1pCxcttm3btruS8fFxlpy825b9vdwmT/nanZLtFmTxQTda6d67n73SuYdN/eZbF+poZKTq1emym/w+abRk9979rePznVy4Gaj6twWLTDevUUhotscFkAoFdycnm66xOO79D+3FTl1du3bs2OFW27hpkymcfLVLT/tm+ne2bv16v/3Jtnd7nml7s+fMtW49+9qzL75qP82d79bL7oNC3S7d37DpfsC7ZctWN5pUAaNGA2oUX3brK8jy6zdstGEjRtuXU6ebQmqdFq19kbw72d+/W0y+WWnPqlVrbNCQkTbqvfHu1GIFvTLwMWz+/F/tVT+sXrL0z6xUladl9BnR8at99PGnX9hTHV+2J595yUaNHm/rc3npgDxtKJUhgAACCCCAQMQLECxG/C6mgwcSYDkCCCCAQP4LrFm71to/9KS1urKNXXXtLTb+g4/32+ikyV/ZdW3vtEuvamvt7nvUZs76MVUZBWZ93hpsV1xzs6unXftHUy3/fNKXdsNNd7ll1914l336+ZRUyxUKffvdTHutay+79a4H7Ipr99ajNl1+9U3W9tZ7rFPnHu60ZgWDn3z2hV17452uvhtuudt++CF1e4IrX7N2nY14d6w99FhHu7bNHa4PqreV35fW199m7do/Zr37DDCdyhy83s9+ONXh2U6u35f5bXDrXNnG1B5t81k/CP3CDzsVjgWvp9GRGrX44KNP2zX7be9Wu9vf3pv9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UEABBRRQQIFmCmRZFptttlkcdthhceihh0afPn3mWtJ8882XtmWfjTbaaK7bu0ENCdgUBRRQQAEFFFCgjoCJxTogfquAAgoooEAtCNgGBRorsPzyy8dKK60UP/3pT+Pggw+OXr16pV2zLEuvfMmyGe979+6dttl0003TPiussAKrXRRQQAEFFFBAAQXaqYCJxXZ64m12RQlYGQUUUEABBdpEgCHOd911VwwcODA6duwY66+/fuyzzz4puci6QqV4T1Jxv/32i/XWWy9tyz533313YRNfFVBAAQUUUEABBeYuUHNbmFisuVNqgxRQQAEFFFBAgcYLvPXWW3H44YfHJ598kuZM3GSTTWK33XaLvn37ziykX79+6TOGPpOAHDBgQBoO/d57783cxjcKKKBA7QnYIgUUUECBuQmYWJybkOsVUEABBRRQQIEaF3jjjTfSPIuvvfZaeojLL37xi9h4442DB7uwMPR5yy23TN+/+uqrKan49ttvV5aKtVFAAQUUUEABBRRodQETi61O7gEVUEABBRRQQIHKE6Dn4tlnnx0vvPBCSi4y92KnTp1SL0bed+3aNZ5//vk466yz4t133628BlgjBRRQQAEFFFBAgVYXMLHY6uRVd0ArrIACCiiggALtROD111+Piy66KF555ZVZWswciy+99FJceOGFQQJylpV+o4ACCiiggAK1ImA7FGiygInFJpO5gwIKKKCAAgooUJsCU6dODYY603Px/fffn9lI5lKkpyJDptlm5grfKKBAGwp4aAUUUEABBdpewMRi258Da6CAAgoooIACtS5QRe2bNm1a0HPx+OOPj48//jgtvKenIuuqqClWVQEFFFBAAQUUUKDMAiYWywxs8QooUH0C1lgBBRRQIFJycY899ojdd9893nzzTUkUUEABBRRQQAEFFJhNoNoTi7M1yA8UUEABBRRQQAEFSiMwePDgGDJkSGkKsxQFFFBAAQVaJuDeCihQgQImFivwpFglBRRQQAEFFFBAAQWqW8DaK6CAAgoooEB7EDCx2B7Osm1UQAEFFFBgTgKuU0ABBRRQQAEFFFBAAQWaIWBisRlo7qJAWwp4bAUUUEABBRRQQAEFFFBAAQUUqH2BamihicVqOEvWUQEFFFBAAQUUUEABBRRQoJIFrJsCCijQLgVMLLbL026jFVBAAQUUUECB9ixg2xVQQAEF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aHYB7qiAAgoooIACCihQVgGGQ3OAQq6O96VcypJYLGUFq6Msa6mAAgoooIACCiiggAIKKKCAArUvYAsVUKBYwMRisYbvFVBAAQUUUEABBRRQoHYEbIkCuQC9dL7xjW9E//79S7osueSS0aVLl/wI/q+AAgq0XwETi+333NtyBRRQQAEFKkrAyiiggAIKKFBqgfXWWy+uuuqquPrqq+PKK68s6UK5V1xxRayzzjqlrrblKaCAAlUjYGKxak6VFVWgogSsjAIKKKCAAgoooIACFS3wk5/8JC666KLYdNNNY+WVV47vfOc7JV1WWmml2HjjjeOUU06JH/3oRxVtYeUUUECBFgjMcVcTi3PkcaUCCtS6QOfOnWOBBRaI1VZbLbbYYosWLz//+c/j+9//fiqzXE/dqvVzYvsUUEABBRRQQIGWCnTt2jV23nnnFJNNmDAhHn/88bjzzjtLujzwwANB2SussEL88pe/jL59+7a02iXY3yIUUECB1hXo0LqH82gKKKBA5Qh069Yttt5667jrrrviwQcfjL///e8tXhgO889//jNuuumm2GyzzSLLmv+01cqRsiYKKKCAAmURsFAFFCibwFJLLRWLLLJIisVIKm655Zax0047lXTZbrvt4uabb05tWHbZZaN3797pvV8UUECB9iRgYrE9nW3bqoACswistdZaccghh8Ryyy0X48aNi88++6zFy+eff57uXDPc5tRTT41vf/vbsxzTb6pXwJoroIACCiigQPUIMCqFh7ZQ40GDBvGSlu7du8dCCy2U3rf0y7Rp0+KLL75IxfAQF0erJAq/KKBAOxPo0M7aa3Pbh4CtVGCuAp06dYoNN9ww3cmePHlyHH744bHnnnuWZDn33HNjyJAhseCCC6ZhMXOtjBsooIACCiiggAIKlF1g3nnnjT322CMuuOCCNLKk7Af0AAoo0BoCHqONBUwstvEJ8PAKKNA2Atyt7tevX5BgHDhwYFx//fXx2GOPtXh59NFH4/bbbw/KpGX0huTVRQEFFFBAAQUUUKBtBZgDcZ111on1118/PdClbWvj0RVQQIHaEDCxWBvn0VYooEATBUgosrDb+PHjg16LvC/FQnlTpkxJRZHATG/8ooACClSbgPVVQAEFakxgwIAB6Wby3XffHRdddFGNtc7mKKCAAm0jYGKxbdw9qgIKVJBAlpX2ASvTp08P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FirQJAETi03icmMFFFBAAQUUUEABBRRQoFIErIcCCiiggAJtK2BisW39PboCCiiggAIKtBcB26mAAgoooIACCiigQI0JmFissRNqcxRQoDQClqKAAgoooIACCiiggAIKKKCAAnMWqIXE4pxb6FoFFFBAAQUUUEABBRRQQAEFFKgFAduggAIVJmBiscJOiNVRQAEFFFBAAQUUUKA2BGyFAgoooIACCtS6gInFWj/Dtk8BBRRQQIHGCLiNAgoooIACCiiggAIKKNBEAROLTQRzcwUqQcA6KKCAAgoooIACCiiggAIKKKBA7QtUegtNLFb6GbJ+CiiggAIKKKCAAgoooIAC1SBgHRVQQIF2J2Bisd2dchusgAIKKKCAAgooEKGBAgoooIACCiigQEsFTCy2VND9FVBAAQXKL+ARFFBAAQUUUEABBRRQQAEFKk7AxGLFnZLqr5AtUEABBRRQQAEFFFBAAQUUUECB2hewhQqYWPQaUEABBRRQQAEFFFBAAQVqX8AWKqCAAgooUHIBE4slJ7VABRRQQAEFFFCgpQLur4ACCiiggAIKKKBA5QuYWKz8c2QNFVCg0gWsnwIKKKCAAgqh0nwRAAAQAElEQVQooIACCiiggALtUKDdJRbb4Tm2yQoooIACCiiggAIKKKCAAgq0OwEbrIAC5RcwsVh+Y4+ggAIKKKCAAgoooIACcxZwrQIKKKCAAgpUoYCJxSo8aVZZAQUUUECBthXw6AoooIACCiiggAIKKKBAhIlFrwIFal3A9imggAIKKKCAAgoooIACCiigQO0LtEELTSy2AbqHVEABBRRQQAEFFFBAAQUUaN8Ctl4BBRSoBQETi7VwFm2DAgqUTGDzzTePhx56KJ588snYZJNNSlauBSmggAIKVLWAlVdAAQUUUEABBRSoR8DEYj0ofqSAArMKHHzwwTF48OAYNGhQXHLJJbHYYovNukENfdezZ89YfPHFY4kllgje11DT2lFTbKoCCiiggAIKVJrAbrvtFh9//HEMGzYs3nzzzdhggw3mWsXDDz88bf/uu+/Gb37zm1m2X3DBBeOVV15J6ymzoeXZZ5+Nrl27BmV98cUXc92+uJynn346lltuuVmO29hvVlhhhbj33nvjyy+/jPfffz822mijue669957zzQqrgdlfP755/Hf//43/vjHP0avXr2iQ4dZ/5Rfc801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KqCAAgoooIACCiiggAKVJmB9WkuA+RbvvPPOGDBgQFo+/PDDOPnkk+sdRt1adfI4CiigQFsLmFhs6zPg8RVQoCYEFl544dh///3j9NNPT8uRRx4ZW221VSywwALOy1MTZ9hGKFAiAYtRQAEFFKhKgb59+8axxx4ba6+9dvDwPpbevXvH73//+9hll11mzt9dlY2z0goooEALBEwstgDPXRVQoLYFGmpdr1690qopU6bEtGnT0vvtttsuDjvssNhpp53Sss8++8Sll16akoxLLrlk2sYvCiiggAIKKKCAAq0vsOqqq8YWW2wxc/nRj34UPXv2bFJFevToEausssps+/D58ssvn5KNs630AwUUUKAdCNRKYrEdnCqbqIAC5RbgrvPqq68eP/7xjxtcdt5551hhhRXSBN9ffvlljBo1KlXrySefjLvvvjsee+yxtDA0hqTjxhtvHDvuuKN3sZOSXxRQQAEFFFBAgdYVWGutteLss8+OSy65JC6++OK0nH/++bHbbrs1qSI83IWbyk3ayY3LJWC5CihQQQImFivoZFgVBRRoO4F+/frFcccdF+ecc07qZVgY0lz8esYZZ8Thhx+e7kgPHDgw/vvf/8b48eNTpZ966qm07oADDgiW3XffPUgudunSJb7//e8Hw2fShn5RQAEFFFCgXQnYWAXaVmDPPfeMlVdeOTp16hSdO3dOy+KLLx58zpQ1bVs7j66AAgpUv4CJxeo/h7ZAAQVaKECgeeaZZ8Y222yTeiMus8wyUd+y9NJLB70ax40bF5dffnk88MADqecih6d34ueffx4ffPBBWl544YV4+eWXWZWG2phYTBR+qXQB66eAAgoooECNCRC71dckPu/WrVt9q/xMAQUUUKAJAiYWm4DlpgpUkoB1KY0A8+JceeWVsfnmm6fhyk888UR6uh+9F+tb9tprr9hggw1Sz8ZCb8WGajJ58uS0KsuyVHb4nwIKKKCAAgoooECrCjCEuVUP6MEUUECBMghUcpEmFiv57Fg3BRQouwBP8dtwww2DJOA999wT++67bzDk+dxzz436lmuvvTbefffdstfLAyiggAIKKKCAAgpUpYCVVkABBdqVgInFdnW6bawCCtQV4AnPWZalB6+ccMIJaV7E4m26d+8eSyyxRDhUpljF9woooECtCNgOBRRQQAEFFFBAgZYImFhsiZ77KqBATQjccMMN6cEtPGyluEEdO3aMX//618H8izzdmQm/i9f7vpUFPJwCCiiggAIKKKCAAgoooEBFCZhYrKjTUTuVsSUKVLLAhAkTYsSIEamK1113XUoqfvrpp+n74i8kFjfbbLNYf/31Y+21104PYSle73sFFFBAAQUUUEABBRRQoL0L2P72LWBisX2ff1uvQLsUIInI/IlHHXVUSioOHjy4QYcOHWb8muzZs2fYY7FBJlcooIACCiigQHUIWEsFFFBAAQVKKjDjL+aSFmlhCiigQGULTJs2LR555JG48MILY+jQoQ1Wlu3eeeedtH611VaLtdZaK5ZZZplYeuml612WWmqp6N27d2RZlvYpfgph8fu00i8KKKDAXAXcQAEFFFBAAQUUUECByhYwsVjZ58faKaBAGwpMnTo1HnzwwRg0aFAst9xy8fe//z2effbZeO6552Zf8s8ef/zxOPbYY1PyMctmJBfbsPoeWgEFFFBAAQUUUEABBRRQQIGyCrTLxGJZRS1cAQVqRoBehs8//3x6eMsrr7wS48ePn2PbevToEb/61a/ioIMOiv79+8/suTjHnVypgAIKKKCAAgooUDYB5tZuqPApU6akVd26dYtOnTql9w19IS6cNGlSvasZ5cJS70o/bHMBK6CAAuUVMLFYXl9LV0CBKhcYPXp03HDDDbHPPvvETjvtFNttt129y/bbbx9XXHFFmoeRB74ceeSR0a9fvypvvdVXQAEFFFCgVQU8mAIlF7jrrrvqLfPee++N4cOHp3VffvlljB07Nr2v+2XkyJHpozFjxsSTTz6Z3hd/4YGAzzzzTIwbN674Y98roIAC7UbAxGK7OdU2VAEFmitAoPjqq6/GAw88EASh9S333HNPnH766XHVVVel5OKmm24a66yzTnMP6X4KVIGAVVRAAQUUUKDyBW688cbYcccd4+qrr565HH300emm8cSJE1MDbr311jjllFNSHFe8HaNQXnrppaC34qhRo+K0004L9i1sc+WVV6aRKtddd10whU4qzC8KKKBAOxMwsdjOTrjNbacCNrtVBAYPHpySi7fccksaBs2wmsKBs8w5FwsWviqggAIKKKCAAq0lwFBoei3uu+++UVguuOCCmb0VqQe9FS+77LLYb7/9Zm7DtpdffnkUeiySXPzkk0+CfVnHsv/++8dtt91mb0UQXRRQoHIEWrkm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xx9/HMRQHPuLL74I4ijq1KdPnyAuyneZ+T8x0qOPPpraceqppwZlMCUO9SH+ox0DBgxI8RyxH23//e9/n+I0yn/99dfje9/7XiqPz997771gv1/84hfpM77wFO277747xZK33HJLLL300in+4gnc1JNYjriPOS379+9f7xO3iUs32WSTNHcj7uxDHYnt9t9///jlL38ZhWMfcMAB0bNnTw7dqKV3797pnD3yyCPJjrJZOA7nZP31158tgbzlllvG+++/H8TFm266afzwhz9MQ+exZ1/iWtrHPOe4Z9n/zjmVIq6lfNr961//On784x8Hc6BjV9ifth155JHpoUHBTi4KKFDTAiYWa/r02jgF2p8Aibb99tsvLr300lhzzTVj5MiRQRLuww8/DIb+/OY3v0nr1l133VmSiwTTf/vb3+JXv/pVEAB+9NFH8cYbbwRBLYE0CUHm3SHAqk+VYPXkk09OQe2oUaNSwMZDZpZbbrk0Z89OO+0UBFhMHk5g/M477wRBGQnHn/3sZ3HGGWcEcx4Vl73GGmvEnXfeGX/84x/TkwoLdSJIp44rrbRS9OrVq3gX3yuggAIKKNBsAXesTYEsy4Ik4MYbb5ySVsOHD48XX3xxlsaSQCM5R6zDjVRiFOIgYg5unB5xxBFxzDHHpJuss+z49TfMXcgNz0JijMQVyTLmxP7BD34QlL3ddtul43+9S0oULr/88nHSSSfFWWedFauttlqMHTs2iJHefvvtGDFiRDBk+9hjj41LLrkkVl555Vlu8BbKybIsqD9xFom2Z555JkgoEgNSB9rB/NvTpk1LSUviQj4jsTZmzJhCMXN97devX1CX3/72t8FDcqgnCUI+33HHHePAAw8M4tDigki27rXXXunG9f/93/+l/agTC7EjXjvssEOyKN6vse9J/nFeSJzSXtqGPW3F/bTTTguSh5yfumVmWRabbbZZnH322UHdSCbjTsKU2JeELg+0oey6+/I9SWHK5hicO66Vwv4LL7xw0G4ehsP1w/YuCihQuwImFmv33NoyBdqdAHe8t9122yBAI9i5/fbb47DDDkuBDcnG008/PQWaK664YhDc1g10CMh4KiBB2r777ht77rlnSgbyEJnp06enXpA/+tGP6nUlMUkSkQCKfVk4Hnd9Ca5ITP785z9PvSEJzin7kEMOiXvuuScFmauvvnpsv/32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)

This enables **Single Sign-On (SSO)**: an employee can access multiple authorized applications without signing in separately to each one.

SSO does not mean every application is automatically accessible. Each application can still enforce its own authorization rules.

### 2. What does Microsoft Entra ID manage?

Its key capabilities include:

| Capability                | What it does                                                                       |
| ------------------------- | ---------------------------------------------------------------------------------- |
| User and group management | Manages employee accounts and groups                                               |
| SSO                       | Provides a unified sign-in experience across applications                          |
| MFA                       | Adds an extra verification step                                                    |
| Conditional Access        | Applies access rules based on conditions such as device compliance or sign-in risk |
| Application registration  | Establishes how applications integrate with Entra ID                               |
| Identity governance       | Helps review and manage access over time                                           |

These capabilities can depend on the licensing tier and configuration. 


### 3. How does a .NET Technical Architect use it?

For an Angular + ASP.NET Core application, the typical implementation is:

1. **Register the Angular application** in the Entra admin center.
2. **Register the .NET Web API** and configure its exposed permissions or scopes.
3. Configure Angular authentication using the Microsoft Authentication Library (MSAL).
4. Configure the .NET API using `Microsoft.Identity.Web` to validate access tokens.
5. Implement business authorization using roles, claims, policies, and resource-level checks.

Microsoft's official developer documentation provides implementation guides for both Angular-style single-page applications and ASP.NET Core applications. 


### 4. Is Microsoft Entra ID the same as Active Directory?

No. This is an important interview distinction.

| Traditional Active Directory (AD DS)                           | Microsoft Entra ID                                                        |
| -------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Primarily designed for traditional Windows domain environments | Designed for cloud identity and modern application access                 |
| Uses domain controllers                                        | Operates as a cloud identity service                                      |
| Commonly uses Kerberos and LDAP                                | Commonly uses OAuth 2.0, OIDC and SAML                                    |
| Manages domain users, computers, and Group Policy              | Manages identities, application access, and cloud authentication policies |

Organizations can use both together in a hybrid identity setup.

### 5. Interview-ready answer

> Microsoft Entra ID, formerly Azure Active Directory, is Microsoft's cloud-based IAM service. It centrally manages identities and provides authentication, single sign-on, MFA, and access policies for enterprise applications.
>
> As a .NET Technical Architect, I would integrate our Angular applications and ASP.NET Core APIs with Entra ID using MSAL, OAuth 2.0, and OpenID Connect. Entra ID would handle identity verification and token issuance, while our APIs would validate access tokens and enforce application-specific authorization policies.

Official reference: [Microsoft Entra ID overview](https://learn.microsoft.com/en-us/entra/fundamentals/whatis?utm_source=chatgpt.com)


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Interview Question: As a Technical Architect, how do you ensure coding and architecture standards are followed across teams and projects?

As a .NET Technical Architect, the key is to **make standards easy to follow, enforce them wherever possible through automation, and verify compliance through reviews and governance**.

I would not rely solely on developers remembering guidelines or on manual code reviews. I would establish a combination of documented standards, reusable architecture, automated quality gates, and periodic reviews.

### 1. Establish clear, documented standards

First, I would define or adopt organization-wide standards covering several areas.

| Area             | Examples of standards                                                                         |
| ---------------- | --------------------------------------------------------------------------------------------- |
| Coding standards | Naming conventions, SOLID principles, exception handling, async/await, logging                |
| .NET standards   | Dependency injection, configuration, API conventions, nullable reference types, secure coding |
| Architecture     | Layering, module boundaries, dependency rules, microservice boundaries, CQRS where justified  |
| API design       | REST conventions, HTTP status codes, versioning, OpenAPI documentation                        |
| Data access      | Transaction boundaries, query efficiency, migrations, caching, data ownership                 |
| Security         | Authentication, authorization, secrets management, input validation, OWASP practices          |
| Testing          | Unit tests, integration tests, contract tests, coverage expectations                          |
| DevOps           | CI/CD, code analysis, dependency scanning, deployment and rollback strategies                 |

I would distinguish **mandatory standards** from **recommended guidelines** so developers understand what is non-negotiable and where they have flexibility.

### 2. Make standards enforceable through automation

This is the most important practical step. Standards that can be enforced automatically should not depend on human memory.

**.NET coding standards**

Use `.editorconfig`, Roslyn analyzers, compiler warnings, code-style rules, and shared analyzer configurations. Treat selected violations as build errors.

**Code quality and security**

Use tools such as SonarQube, GitHub code scanning, and dependency vulnerability scanning to detect maintainability issues and security risks.

**Pull request controls**

Require successful builds, tests, quality checks, and designated reviewers before merging code into protected branches.

**CI/CD quality gates**

Prevent deployments when mandatory checks fail, while allowing controlled exceptions through an explicit approval process.

For example, if the organization requires consistent formatting, nullable reference types, secure dependency versions, and passing unit tests, these requirements should be represented in shared configuration and pipelines instead of being checked manually in every project.

### 3. Enforce architecture standards, not just coding standards

Passing a code-quality scan does not guarantee that a project follows the intended architecture. A solution can contain clean code and still have poor separation of concerns, circular dependencies, or incorrect service boundaries.

I would use the following mechanisms.

#### A. Standard project templates and reference architectures

Create approved starter templates for common application types, such as:

- ASP.NET Core Web API
- Background worker
- Microservice
- Event-driven service
- Angular frontend

Each template should contain the approved project structure, dependency injection setup, logging, exception handling, health checks, authentication, testing, and CI/CD configuration.

For example, a standard .NET solution might follow this dependency structure:

![Illustrative Clean Architecture](data:image/png;base64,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gjCUY9j23HPPmGWWWYoPqfF9griDDz449emQQw6JOeaYo1rh7eabb57OoT1j2+gX23777RcE0zVupCdOVoF11103DjvssNhhhx3iyCOPjK222mqytsfKFVBAAQUUqIaAhyhQ8gKGtyV/ie2gAgoooIACClRXgNmpiy++eLRs2bLilObNm8f8888fc889d8W+mtzJsiwoa9ppp41VVlklDjzwwDTDl6+o16S8CTmHWcHMjGUWb5Zl8cUXX0TPnj1j5MiRE1JMlccyW7h9+/axyCKLxF577RUExHhVebA7/yOAX/fu3WOfffYJQn3uxyT4Z+qppw7CWeo46qijYqaZZvpPLexr3bp12t+iRYtam/WdCmwQf2ykAgoooIACCihQ/wTK6l+TbJECCiiggAINXMDmN1iBBRZYIOaaa65g3c8hQ4bEgAEDoqysLIVYzFQlaKtu57766qs0i3bttdeO7bffPi677LL44IMPYvjw4RVlsiwCyxcQ6la33JocN8MMM6RlDaaccsoYPHhwvPzyy9GnT58JLqp///5x8cUXB31iVubpp5+eyvr7779TWa1atYqVVlop6Fe7du3SPv+MW4BZruecc07su+++adkNAtRxnzHhz3bt2jXNJj/++ONjp512CmaXV3V9Xn311fj+++9TqP/LL7/EM888M+GVeYYCCiiggAIKKKBArQoY3tYqZ+0XZokKKKCACp6SMgAAEABJREFUAgooUHcCLC3ATNgsy4LwigCW2pmNyMxSQlAeV2cbOHBgvP3220Eg9uijjwZBJzNTH3nkkRg2bFhasoCZsARphJ7VKbMmxxAME0jPOuusKTTu169fPPXUUzFo0KAJLo52Y0KfnnzyyRTkEgZee+21KRSmQPqy1FJLpdnKPHYbtwBjimvTtm3b9CNhWZaN+4QaPDvFFFMEdVAXAX6WVV3Hww8/HKyLzBrPjMs77rijBrV5igIKKKBATQU8TwEFFKhKwPC2KhX3KaCAAgoooECjEyDgJHQk6KLzH374Ybz++utppixr0fJ8TWdFMtv2zz//jPfeey8IOn/44QeqSDN8Z5999uAr6mnHJPjD1+WZ3cvSBiNGjIjevXvH119/HdyfmOo4n4D6559/jquvvjq+/PLLVBwzlVnLd8YZZ0yP/TNZBGpUKTOof/zxxzQ+mIHL9a1RQZ6kgAIKKKCAAgoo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ts7JrVABBRRQQAEFFFBAAQUUUEABBRRQQAEFSl9g4ntoeDvxhpaggAIKKKCAAgoooIACCiigwKQVsHQFFFBAgUYpYHjbKC+7nVZAAQUUUECBxixg3xVQQAEFFFBAAQUUUKBhCBjeNozrZCsVqK8CtksBBRRQQAEFFFBAAQUUUEABBUpfwB5OJgHD28kEb7UKKKCAAgoooIACCiigQOMUsNcKKKCAAgooUF0Bw9vqSnmcAgoooIACCtQ/AVukgAIKKKCAAgoooIACCpSwgOFtCV9cuzZhAh6tgAIKKKCAAgoooIACCiiggAKlL2APFWhIAoa3Delq2VYFFFBAAQUUqFJgl112iQsuuCC23377iudbtmwZa621Vpx11lmx6667Rvv27Sue807tCKy77rrJ98gjj4ymTZvWTqE1LKVDhw6x3XbbxRlnnBE9evSIqaaaqoYleVpVAvjusMMOcf7556fX2RRTTFHVYQ1iX8eOHePAAw+M8847L71HTGSja/X0KaecMvbZZ58499xzY6ONNqrVsi1MAQUUUEABBRqmgOFtw7xutloBBRRQoOQEqu5QkyZNYt55540DDjggrrjiirj11lvj9ttvT9uNN94Yl156aey8887RkIOUqns+YXvnmGOOWHLJJWP22WevOBG7GWaYIRZffPGYc845o3nz5hXPead2BGacccbo3r17LLTQQlFWNnn/tXLqqaeOlVZaKVZcccVYfvnlo127drXTSUtJArx+eH0tscQS0a1btygvL0/7G+KfueaaK1ZeeeVYZpllYpVVVqlXXejatWusttpqqW20cZpppqlX7bMxCiiggAIKKFD3ApP337Lrvr+No0Z7qYACCihQEgKtWrWKQw89NM1023TTTWPhhRdO4eRss80WbAQQiy66aAqsnFVaEpfcTkyEwIABA+KHH36IgQMHxnfffZduJ6I4Ty1hAcbHr7/+GiNGjIjPP/+8XvW0T58+0bdv39S2b775JmhnvWqgjVFAgfonYIsUUKDkBQxvS/4S20EFFFBAgYYowGwrZtVusMEGwddoCRuuu+669PX/VVddNbbeeus47bTT4pVXXqkXIdU888wTJ598cpoRvPTSSzfoWXkNcbzY5kjB7RFHHBErrLBCnHPOObUSerH0wuabbx633XZbHHPMMem1WMrWa6+9dlx77bVxww03NPhu7rHHHun96LDDDvtPX7788svYZptt0qzxSy655D/PT8odWZbFtttuGzfffHMce+yxwYzx4vp+++239G0KZjiffvrpMXLkyOKnva+AAgoooIACjVDA8LYRXnS7rIACCkxiAYufSIFOnTqlIJSZtfyHPGEKSyNcdNFF8dZbbwX7Pvroo7jrrrvS2ois9/r9999PZK0TdzrLEyy44IJpXdnJ/fX5ieuJZyvwr0Dr1q3TkhAzzzxzNGvW7N8nSvTeAgsskJYYKYW+LrfccsGyHvVteYcsy1JoPMssszSKMVWiLxW7pYACCiigQJ0K1PPwtk4trEwBBRRQQIHJLsC6kptsskkwk3XQoEFpxt+VV14Zf/zxx2Rvmw1QQAEFFFBAAQUmnYAlK6CAAgpUJWB4W5WK+xRQQAEFFJhMAvwg0FJLLRVNmzaNN954I4W3NfnabOHHuiiLH+ThB3DY+CGnueeeu8qvf/MjRBzDsgesoTv99NOnH81hmQb2M5NtpplmqpBhhu10002XfiBq/vnnjxYtWqSZZKzNyzlszC5j5hszc/kxKcpmZjE/MMZjyuUH2SoKze+wTASzjmkrZXAMt/SF+qk3P6xW/kebqYsfuaIethVWWCGtKZxl2Rh1dOzYMZZddtnU32mnnTaYjcmxnMPaw5TFCXzVnj4Vl0lf+VGvli1bcshEbzhwPaibjfLnm2++//xwHR8G8INt/PAR5vyIF23jeM7DdbHFFhvnj3ux9jJtLz6Ha4FBVdeCWZvM4KRs6mrTpk36gSuuJ3WycZ91mzl2bBi0dZFFFkk/LMU5bLSB8cVzWTbm9cGWcUhfZ5999jQWC2XTftrDuZXbw376w7gsHM8YpG6uN/vpJ/2lbNrEcbFDAAAQAElEQVTBj+NRH8fzWuN1wL7Ca40yuT6Me46ZmA0jrh1mlEv91MOYq+zAa43ryfN8AMS5letm7PA8P9bF8iyMW64TZfOap6+MYeph4zVb+av9lEldvHa4JhzH+Th26dJlrD9ex3jkPa7wuuE87rOPeim3sHXo0CGom9cRvjymb9TDedTLmGd8Fs5hpjTn8Dx9oEz6xGM2xiU/7si1Y1kC9s0666yF08e4pT7GQOGacyx1MsYou3Aw79WUwfUutA1fymfsZNnocUq9jBHKoWzaxpii/+xjbHIM5fKapSx8eVx547pzfHHbuM+Y4Fpl2eg6C+dRF8/RLszatm0blI0tdVMX7eXcwjneKqCAAgoooED9ESirP02xJQoooED9E7BFCtS1AP9h3blz5xg8eHA8/vjjwezbCW0D4RRBz5577pnWVGQt2hNPPDEtxXDCCSfEQQcdFD169AjqKS6b/4g/5ZRT0vP8R/1uu+2Wzj/ppJMqzt17772D8JfzCC0IBI4++ujYbLPNgkCAIIX1HKmTjWCC4wgGOG6//faLjTfeOPbdd9+gTaeeemrwY2yUl2VZENJsuOGGqQ3HH398qpf6addxxx0X9IlwphBycF5NN9q73nrrpbpwoR7azP0DDjgghbSETYXy6Td2Rx55ZKy77rrBmpr0gXNYuoLyCGPoHz80x3OUSds5BjuCrUJ5NbklKMSUsvChfMqmLurskV9XgvcsGx3eEDL973//C47dcsstgzWUDznkkKCPtIvtqKOOSteAIK9ym7p27Rqcx1qy1MNGXaz/usMOOwTBWOVzqHOrrbYK2sbazOuss05w3WkD+6iT+hkD9IWgtLiMLMtiwQUXTOt+Ys05bNTN7eGHHx7bbbddEJhl2eh+cj6BFmOJetZcc80xPqAojEnGNOO80B7KpD2sPbrTTjtV9IcQa/vtt4+DDz44eE0SftEmjmPM7rXXXkEARwjYvXv32H333dOauLSvUCbjdY011qBpNd7oE9eMcYc7ZbNRDzasx1scEBLWssQKvryOeD1WrpyAlbIOPPDAmHPOOdPrltn+lElfGGOd8/cg+onNfvlrlg92isvBg7Cw0C6Oo1347LjjjunacEzxObRlrbXWCuqlfdTHOYW2ECC2yD8AKpzD9eV1yPsG57FGLX3meOrjfK4P5xHach7jcf/99w+epw/0hSCUvnD8Fltska4brxGuIfvpB+cWNgwJebfPrz/1cR7tZOM+r3s+eOB46l199dXT+xnjjmMKG+1mnPIBFhbUyeuW5/GkbdTDeKYd1MeYolzGKcfx/sTjwkZgTihPubwmaQ/HcctGe3ldEszyvlt8HuMbO+rhNcl1KLQZL17TvF5xK5znrQIKKKCAAo1NoL72t6y+Nsx2KaCAAgoo0NgE+I9twgcCw99//z2tbzuhBoQJhBn8xz+zBvv06RNXX311nHfeecEPoL333ntpFiRBCMFAISwo1JNlWVAG4RfrRT700ENxwQUXBLdDhw5NM08JKgm3hg8fHu+//34q99FHH42//vorhc33339/nH/++Wl7/fXXC0WnW4I6whIC5ttvvz3OPffcFFLzJCEUoR/BRNeuXePVV18NfkyIY2666aa0dASz23bdddcgDMaL82qyERIRshI0MYOWH36jLoxYT5hZbYQ7BD+VyydAWWGFFZLjww8/nGxZf5j9/OATfSB0www7LJ588skYNmxYcG0rlzchj7m2++23X5qR+NVXXwVLalx44YXx3HPPBaELdoRJBEPF5dK2wuzKvn37xlVXXRWsofzOO++k8wgIKbvYlKCZvjBWuDbPPPNMuqaXXXZZvPvuu2ndTma0EnYV11W4n2VZmsG8/vrrp5nkt9xySzAOWcP5119/DWxpL7Mbs+zfEJb92HN9aA/jifNo77PPPhuMHcJGrh3tKtQ3vtssy4I+EbwTptEe7F544YU0Y5lAizCUa8Tr7957741rrrkmPv300/SjUR9//HFcfPHFaczyY1N//vlnCinpA+Py22+/Ta81xivnffHFF6nc8bVrXM/TXgI1AsAXX3wx1Y9Dz549kwNGK6644kSNK163fFDEOO3du3eMGDEi+vXrl/p5Xv6+wY+XffPNN2M0k9m7jAveExiDuDz//PNBmE04Ttjatm3binPwJkzmvYNZxG+++WZ63+A1R50E5FxzguWKk/65wxjg9cb7GefRTur8+uuvg7IYCwTrjPGffvoprr/++jTO6AN94T2Pa8J5vF779+//T8n/veF1w3jk/ZP2UibjgPMZK0888UTy4X2Ms3kf5LVD+99+++3Up0I9tJv3g4IFS98wbjDFk7Yxpq644opkfd9998W42pZlWfoggfc/rjsfYBXaxpjgGjJ2eb0R4PIeijvtLGw8Jnjm/X3AgAHJinN5nyZc7tGjR/D/F8b2mi6U4221BDxIAQUUUECBWhMwvK01SgtSQAEFFFBg4gSYmUbgQWBAeETANSElZlmWwiT+45vQhzCFwIEw49Zbb02/IE/IQoDBf/gT1jHzjvqK6yGY4D/yCX0JoQi5CDWfeuqpILBlti0b4QMB1Z133hkESwMHDkwzhgnYCCnYCHeLyybU5DgCPMonlH3ppZdS6ENAQ/BDHbSXUOHGG28M7nMsAQrBKjPyCCiZpVtc9oTcJ6AhnCGsITTBibYQVFEP7SZIJ9BjJmlx2dixD1eCF/pJOEtwRajcokWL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iy22GEXcFFBAAQUUUEABBRSoCQHD25q4TDZSgRoQsIkKKKCAAgr0gMCjjz4aH330UUw00USx+uqrx+677x5TTDFFi2cmuOV5yk044YT5uMcff7zFsu5UQAEFFFBAAQUUaKeAxXpUwPC2R7k9mQIKKKCAAgoooEBnBVgO4cEHH4yzzz47Pv300yCQXWmllXKAW8zApW7KEejuueeewWxbyn3yySdx1llnxSOPPEIRNwUUqBIBm6GAAgoooIACbQsY3rbt47MKKKCAAgooUBsCtrJBBL755pu47bbb4phjjonhw4fnLy4joN11111j0kknzQoEt7vttlssv/zy0bdv3xg2bFgcddRRcccddwTH50L+o4ACCiiggAIKKKBADQgY3tbARbKJPS3g+RRQQAEFFFCgmgUIYwlw99133xgxYkQOcBdYYIGYf/75c7N55Pd+/frlgJcZuHfddVf+ORfwHwUUUEABBRRQIAv4jwLVL2B4W/3XyBYqoIACCiiggAIKtCBwzz33xAEHHBCfffZZC89GDB06NPbbb79gqYUWC7hTge4UsC4FFFBAAQUUUKACAoa3FUC1SgUUUEABBboi4LEKKNB+gbvvvjtOOOGEeO+998Y46N13343jjjsu7r///jH2+4sCCiiggAIKKKCAArUkYHhbS1er4231CAUUUEABBRRQoK4FWPf2zjvvjHPPPTfeeuut4MvK3nzzzfylZvfee69LJdT11bdzCiiggAIlAv6ogAJ1KmB4W6cX1m4poIACCiiggAKNIsCXkPFlZBdccEHcdNNNcf755wczctnfKAbd209rU0ABBRRQQAEFFKgWAcPbarkStkMBBRSoRwH7pIACCvSQwJdffhm33nprnHTSSXH77bcHv/fQqT2NAgoooIACCiiggAIVE6iZ8LZiAlasgAIKKKCAAgooUBcC3333Xf6SMh7rokN2QgEFFGhQAbutgAIKKPCDgOHtDxb+pIACCiiggAIKKFBfAvZGAQUUUEABBRRQQIGaFjC8renLZ+MVUKDnBDyTAgoooIACCiiggAIKKKCAAgrUv0B19dDwtrquh61RQAEFFFBAAQUUUEABBRSoFwH7oYACCiigQBcFDG+7COjhCiiggAIKKKBATwh4DgUUUEABBRRQQAEFFGg8AcPbxrvm9lgBBRRQQAEFFFBAAQUUUEABBRRQoP4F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KKCAAgoooIACCiigwFgChrdjkbhDgVoXsP0KKKCAAgoooIACCiiggAIKKFD/AvawEQQMbxvhKttHBRRQQAEFFFBAAQUUUKAtAZ9TQAEFFFBAgaoUMLytystioxRQQAEFFKhdAVuugAIKKKCAAgoooIACCijQPQKGt93jaC2VEbBWBRRQQAEFFFBAAQUUUEABBRSofwF7qIACrQgY3rYC424FFFBAAQUUUEABBRSoRQHbrIACCiiggAIK1I+A4W39XEt7ooACCijQ3QLWp4ACCiiggAIKKKCAAgoooEAvChje9hC+p1FAAQUUUEABBRRQQAEFFFBAgfoXsIcKKKBAdwoY3nanpnUpoIACCiiggAIKKNB9AtakgAIKKKCAAgoo0OAChrcNPgDsvgIKNIqA/VRAAQUUUEABBRRQQAEFFFBAgVoT6Hh4W2s9tL0KKKCAAgoooIACClRYYIoppogBAwbEhBNOWOEzWb0CCijQgwKeSgEFFFCg1wUMb3v9EtgABRRQQAEFFFCg9wVmnXXWOPzww+PPf/5zq9vll18e55xzTgwePDiWW265mGyyydrd8HouuNhii8Vxxx0X5557bpx22mmxyCKL1HN37ZsCCiiggAIKKKBADwoY3vYgtqdSQIFuEbASBRRQQIEKCEw66aSx4IILxgorrNDqtvLKK8c666wTO+64Y5x66qlx0UUXxdprrx19+/atQItqo8qZZpop1ltvvVhttdVi4YUXzh4Y1UbrbaUCCiiggAIKKFDVAjauScDwtgnB/1NAAQUUUEABBRQYt0CfPn1iggkmCILemWeeOQYNGhTHH3987L///nl/NOB/LJPADGRc6P74448f/fr1C/9TQIFqE7A9CiiggAIK1KaA4W1tXjdbrYACCiiggAK9JdAg533hhRdyKLvddtsF284775yXTHj88cfj888/j5EjR8Z4440XU089dX7+kEMOyb83CE9zN1999dW49tpr47nnnosvvvginnzyyfjDH/7Q/Lw/KKCAAgoooIACCijQFQHD267oeawCXRTwcAUUUEABBapVYNiwYXHbbbfFNddck7crr7wyDjrooFh11VVj4403jrvuuiu++uqr3Hxmn2622WbBlnc02D8333xzLL/88vHjH/84VlpppXjmmWcaTMDuKqCAAgoooMC4BHxegc4KGN52Vs7jFFBAAQUUUECBBhQYMWJEPPjgg3HkkUfGvffeG99++21WYOkA1r/t379//t1/FFCgYgJWrIACCiiggAINJGB420AX264qoIACCigwpoC/KdB5AWaXMiv3nXfeiVGjRuWK5phjjlhuueXyz+X//OhHP4rFF188Vl999fylZ3ypFxu/L7bYYjHddNMFa+qWHzfllFPm2b6UXWuttWKeeeaJaaedNhZYYIHmugiNV1xxxZh99tmDNWepgzC5tAzHM2t47rnnjoknnpgiY22c/2c/+1meRbvGGms0t5P6OZZzF/WXHvzTn/40fv3rX+fya665ZgwYMKD56UkmmSQWXXTRoA7awBfCTT755DHjjDMGawbTJ/bzyOzdWWedtSGXn2gG8wcFFFBAAQUUUECBMQT6jPGbvyjQWQGPU0ABBRRQQIGGE3j44YfzWq/Dhw/PfScwJcDNv3z/D0HlMsssE3vttVeceOKJce6558YFF1wQF154YX4855xz8v4999wzllhiiZhooom+P3L0A0HoCSeckMtTdvPNN48tttgijjnmmOa6qO/MM8+M/fbbLwels802W17a4dhjjx2jzNlnnx2HHXZYDoNp1+gzjP6X0JS6ef7000+P8847L7ePdp5//vnBsUcddVRssMEGUT67+Fe/+lWcccYZuY1nnXVW0N/RtUZMM800seOOOwZ1UBf1r7baakF/TzvttOb99IHz4jTvvPM27BfAFW4+KqCAAgpUsYBNU0CBHhUwvO1Rbk+mgAIKKKCAAgrUjwCzbl9//fUowlu+wIxZsUUPmeG68sorx4EHHpjXwx04cGDzrFeOSSkFM1MJfAlk999//zxzl3qKOkofU0rBzFlCVmbVEvSmlPKMXUJSQlG+XG2nnXYKtqJMNP2XUgoC2yWXXDK22WabmGuuuZr2/vB/zKrl/LR3+umnz3V+9913wdq/zMjlWMLlAw44IIe/PxzZsZ/69esX2267bWy44YZ59m1xNH2eYYYZ8uzdTTbZJM9ELp6r50f7poACCiiggAIKKNC2gOFt2z4+q4ACCihQGwK2UgEFekngo48+ag5vU0pjzEolPN1qq62CmaR8qdk333wTfNHZ3nvvHTvssEOeBfvPf/4zCEl5fqGFFsrB5iyzzNJib1iyoAhdmcFLUMts3A8//DCXJxhl1ivLEDAL+Lrrroudd945jjvuuHjttdfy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W4BgkyUQnnvuubjwwgvz8gkHHHBA3HvvvfHVV1+12Dz28/w+++wTp5xySjBL9+uvv85lWZaBMPTdd9/Ns3Z32223OPvss4Pfe3qG6yuvvBK08S9/+UvwZWmcn/V3+fKyO+64Iw499NB46aWXgv258f6jgAIKKKCAAgoooEAPCRje9hB0FZ3GpiiggAIKKKCAAmMJMLN00003zV8qxheLlW98qdhCCy0Ua6yxRl764L777ot33nlnnLNkv/322+DLzE4//fRYc8018xIJrKNL/XPPPXcss8wysfvuu8edd94ZfFkYIXFp4/jisEGDBuV2zTfffHmpBcqVlnnjjTdinXXWyWVYm3fnnXeO1157rbRInim800475TKcm9m/zzzzTC7DOZ9//vkc4C611FL5C9RoIzOPt99++7j//vvzOr/zzjtvPn6JJZaIP//5z/lY/mHGMGWpd4EFFoirr76a3Xl76623gmCadvE8BnjkJ0v+YZby6quvnuvHhTCZpSdKivijAgoooIACHRWwvAIK1IGA4W0dXES7oIACCiiggAIKdFVg+PDh8cknn8T777/f6sasVMowo5ZZs+09JzNWv/nmm1w/dZSegyUJPv/881aXJGC9XELM4hhm/xK2lp6bthDoFmU+/fTTserjGJZ6KMpQnrqLemgjdZeei7Z+9tlnuS7aWBzL/mIGMcfjwT6e57H0OdpGe3iOjfNizXGlG23BgjJsnJc2l5bp3Z89uwIKKKCAAgoooEBvCBje9oa651RAAQUaWcC+K6CAAgoooIACCiiggAIKKKBAuwRqOrxtVw8tpIACCiiggAIKKKCAAgoooIACNS1g4xVQQIFGFTC8bdQrb78VUEABBRRQQIHGFLDXCiiggAIKKKCAAgrUjIDhbc1cKhuqgALVJ2CLFFBAAQUUUEABBRRQQAEFFFCg/gV6r4eGt71n75kVUEABBRRQQAEFFFBAAQUaTcD+KqCAAgoo0AEBw9sOYFlUAQUUUEABBRSoJgHbooACCiiggAIKKKCAAvUtYHhb39fX3inQXgHLKaCAAgoooIACCiiggAIKKKBA/QvYwxoTMLytsQtmcxVQQAEFFFBAAQUUUECB6hCwFQoooIACCihQaQHD20oLW78CCiiggAIKjFvAEgoooIACCiiggAIKKKCAAmMJGN6OReKOWhew/QoooIACCiiggAIKKKCAAgooUP8C9lCBRhAwvG2Eq2wfFVBAAQUUUEABBRRQoC0Bn1NAAQUUUEABBapSwPC2Ki+LjVJAAQUUqF0BW66AAgoooIACCiiggAIKKKBA9wgY3naPY2VqsVYFFFBAAQUUUEABBRRQQAEFFKh/AXuogAIKtCJgeNsKjLsVUEABBRRQQAEFFKhFAdusgAIKKKCAAgooUD8Chrf1cy3tiQIKKNDdAtangAIKKKCAAgoooIACCiiggAK9KNBD4W0v9tBTK6CAAgoooIACCiiggAIKKKBADwl4GgUUUECB7hQwvO1OTetSQAEFFFBAAQUU6D4Ba1JAAQUUUEABBRRQoMEFDG8bfADYfQUaRcB+KqCAAgoooIACCiiggAIKKKBA/QvUWw8Nb+vtitofBRRQQAEFakBgww03jNtuuy3++te/xoABA2qgxdXfxEUXXTT+9Kc/xd133x3LLbdc9Te4F1rIWLvkkkuy0bbbbhuTTjppt7RinnnmiQsvvDAeeOCB2GmnnWKCCSbolnqroRL6suKKK8b1118fl19+ecw999zV0Kyqa8P666+fr//f/va3WHbZZbvcviuuuCLuueee2GGHHbpclxV0ScCDFVBAAQUU6HUBw9tevwQ2QAEFFFBAge4X+MlPfhLnnntuPPbYY/H444+PsT300ENBMEDYMOWUU0ZKqfsbMI4aaR/B2Y9+9KMg+Iq6/69nOphSij59+vTKNY0a+C+llH262yilytQbVfBfv379YrbZZoupp546pp9++uDenWiiiaqgZdXVhJRSt44txihbSj3/+hz+p4ACCiiggAJVJdCnqlpjYxRQYNwCllBAAQU6KPDJJ5/Ec889F88//3y8+uqr8fnnn8fss88ev//972PjjTeO/v37d7DGrhcnUH766afj4Ycfjn/+859dr9AaFFCgIgJfffVVPPPMM/k+feSRR+LZZ5+Nb7/9tiLnslIFFFBAAQUUKBPwVwWaBAxvmxD8PwUUUEABBepZ4M4774xNN900Nttss9h1113j7LPPjqeeeiomnHDCWG211WKOOeaI8cYbr0cJbrnllvxx4L322iveeeed8D8FFKhOgeHDh+c3WXbbbbc48MAD4+WXX67OhtqqcQpYQAEFFFBAAQVqU8Dwtjavm61WQAEFFFCgwwIjR47MQekNN9wQf/7zn+O9996LqaaaKi9b0Ldv3/bWZzkFFFBAAQUUUEABBRRQQIEeEjC87SFoT9OSgPsUUEABBXpDYMSIEfHRRx/FZ599ltdoZO3Znp552xv99pwKKKCAAgoooIACvSXgeRVQoLMChredlfM4BRRQQAEFalhgggkmCLZhw4bF+++/HzzSnfHHHz8vr3DAAQfEmmuuGZNMMgm7x9gWWWSR4Plddtklfv7zn4/xHF+A9utf/zpYDuHggw8Otv322y823HDDmGmmmZrLLrzwwrHvvvsGH8WeZppp8n6WcVhsscXy/u233z6Xn3/++WPnnXfO9VAX5ZdZZpmYeOKJ8zHl/xBCL7HEErnegw46KB+3zz77xBprrBFTTDFFefFswLIRW221Vey///65PMftscceseSSS45RHgv20R4+Pn7IIYdkhx122CEGDhw4RtmWfqFtnAsb7Ojb0ksvHZyLvm2wwQa5PSxvge+4/FmzuNy/pfMW+5hdzbXbaaed8sffaf/gwYPztSmuQVG2eKR+bGgP5bHhGiy77LKtXoPi2OKRMTXnnHMG9XC+cdUzyyyzZBPOtdRSSwVfarfRRhsFx+LEePrNb37T4vXknPST8cV1Ka4Tx/AFfS2NAY5pz5ZSigUXXDCPR9pGWxjD66yzTkw33XRtVoEBllxb2sKxbBzPvTHzzDOPdTzjg7FCedao5ov9dtxxx+Dc9GvbbbeNn/70p3nJE77Yavnll2++7yjDdaa9LX25GO3hOe4zri1toU6OmW+++fKbOqUN+tnPfpavCaZcn+I5vryM9tFO6pttttliiy22yPcFddI/7j3u7eKYcT1yjbbeeut8vVdYYYX8GsPa3MX9uffee8egQYPyl/LRj4FN994222wzxjl5DWrtnHgsvvji+TrS52I8sqTMiiuuGLyGtdZG2sZSM3vuuWfzawX3A/cV16C149g/2WST5ddUTLDhGnHsoEGDWnyd5ZiWtpRSzD333PG73/2u+T6mH7weLLroooFJS8e5TwEFFFBAAQVqV8DwtnavnS1XQAEFFOiiQKMeTghJkDTttNPGu+++G//617+av4CIgJGAksCF8IggrNyJwIbnCTqmn3765qcJUQhACJgIylZfffUcVhC0UX7WWWdtLkvIQwiy0korBaEGTxA6EFKxf7nllsuhIuHGhk3BL3WtvfbaQcBJgESoUx7OEMoQRhEkUY7wk/Out956QZsIN0rb269fv1h55ZVzWEzgRP2U5/G3v/1tcA7axUY4R/C2++675y95K+omuKMsYQrl2tpSSjHjjDPGqquuGvSbdtFejuecBEqFP+ET/vSpvE6MaGe5f3m50t9ZHoNrQlBMELbWWmsF51h33XWD4Atnrl9xTEop2xB8b7755kE/i2tAuwnQi+tWHNPSI8ach3owZixQD+fnGhEW8jOzv4vjaSvXBWNMMCfMoxz7qGO77bbL7WbMFMfxSPBG++jnJptsErhyvqKfrP3MmxaU7chGP6iP4JAgmXrpF/XSFq5paR9K62Y/ZQk5t9pqq6D9tKnoC/7US19Lj/vxj3+cxwplBw0aFBgW147rwXhkTDP28OHeo++ci/ZRlnG/0EILjRXo0Q7aQ58oy3jikWNoC+crbQsBOtdkuab7kutTPMd9QfvoP+Ex44jrTN/Y6Ctt2HLLLccKhIs6yh95Y4Y3NaiX1wJ8aS/tY2Mc8wYK903xRg0WjA+24pyM2/JAlZCc+hgfxXXkHBzH6wyePI99ebt482n3pvu/ODdmbIxjwlzuy/Jjit8J2TmW1y7ax3H4cCzn5Ny8HhflW3vk9YAxxzUq+owT44F6GUP4tXa8+xVQQAEFFFCgNgUMb7vnulmLAgoooIACVS9AkMGsOYIUQgPWwP3b3/4WL730UvBzVzpAaEaIQIAzatSoOP7444NgiIDhxBNP7PCXHBEKEXB++eWXwYxL6mKGHGEzQQghzi9/+csxmkwwQgjCsbfddlv+QjT6+n//9385OFpllVWCcCullGftEdAQVlHfo48+GoQrBDqETTfffHN89913uX4CbEIRAp7+/fvHlVdemYNDzsVswMcffzzocy7czn8I9Oabb74cmh9xxBHBeY877rh2Ht2xYpyLgApDwqu77rorh9mc87TTTsuVDWoKBwl/imCOWZ6EYwSD//nPf4KQGSuCrWuuuSY+/fTTbJgPbuMfwibeKOC8jzzySJ4RTT0EYM8++2wMGDAguC6/+MUvxqqF8Uo4x/W5/PLL88xdQreHHnooJp988vzGACFYcSChFeEiY5t6uS5cU/rN+V588cVghmTpmwjFsW09ppTyF/txvQnonrGtxSMAABAASURBVHvuuTxWqJc3Cv7973/HvPPOG9xbKaUxqmLsEHoyS5ZZ13zZFzMuuS84/sILL8xjZ7HFFgvCRtzHqKDpF8JmwrlPPvkkv9FAUPuHP/whvv7662CmJeEffeaaMKuT8PTUU0+NoUOHBvfIr371qygNBlNKeebm1FNPHdwnzAJnLBx55JF5TWyuF21j3DSdvl3/xxtCzJLmdeCss87KfSEcxopzE7jy2tCuyr4vxJsz3CPMCj/zzDNzncwS5gsOub4E8cw+JVjGg3udc77wwgt5JjThaKnnDDPMkL+4kfCTn7kPsKSvvHbwJYrFzFrGPu3+vin5yx25B3hN4nqwZjj3Am0444wzguuMc/mbCRzPeCN85ljeBOCa483xf//73/O14foyBrhfOKa1jRnlvIYxE/qBBx7Ir0O0nzFw0003Ba+XKY05Blury/0KKNAlAQ9WQAEFelTA8LZHuT2ZAgoooIACPS9AwHXnnXfG7bffHpdddlmeOUowSXD3l7/8Jf/B39VWMaOUAI7AhXMRfv73v/+N559/Pq699to49thj47HHHmv3aZjVSdh2wgknBGEdddF+go/PP/88h34EGAQpVErwQUDJ+QkXjznmmHjyySeD8Ojiiy8OQmrW+iVgIbghZCFMI3D73//+F9dff30QLnIeQj+CVHyom7YQYhLcPvPMM/GPf/wjCB4pSwBEqMzxlG3vRjD24Ycfxtlnnx2ERvSVdrT3+I6Uo7/MjOScXAuCsCeeeCJoPyHU+eefnwPEBRZYIId61E1gSuDKusiXXHJJtqQ8puecc05wDMttULatjVD7rbfeCjyPOuqoePjhh/N5//nPf8bpp5+el+ygfYyf8npSSjkUu/TSS+OKK67IY+nBBx8MridtITAsnR3NzEjGAKEbwRahGmOHwJRrSkiONbOby8/V1u8EoKs0Bf+8KYAbsyxpB/VS/8knn5xDUN4ASWnM4Iwwk2COoPT+++8PxvMdd9yR3zDhml9yySVBaErwyngkrC4P8BjTBLGMacYoYfGf/vSnuPXWW4MxTXBMsDtkyJCg39xzN954Yx6nPD/XXHMFAWjRR67Ja6+9FlwP2sN9iSfHXHfddfn1gJnx3F/FMeN65H4iTCZE5V6jb/fcc09wvzLOuXeY0T+uekqfp84vvvgiCO655whleQ0gmCakZNxwra+++uq46qqr8r1+9913B+OF1wiuF2E9daaUcsDOjF7qpcxJJ50UWNJ3riv3Ba6UZ2Y5QT1vIPA71583OL799tvgfNwDTz/9dL6OvIayDAJtTWnM659SCl6bCF15zT366KOD+4lzcjztYDwwTjhn6XXivOUb14VPD3DvMb5pP+OQN594vaI+7tny4/xdAQUUUEABBWpbwPC2tq+frVdAAQVGC/ivAm0IEFYx44uNYIjwglmnzNLjY87MXGvj8HY9NXz48GBLKQXnIfRIaXSQwXq6BDs8367KmgoRZjEr7e23326eFUxwQljx5ptv5plwzBJlxltT8WDGJQEIs/IIj7755pscSBJU8TNh4QcffJBnuTFbkWNoF4EbATABWUqj28s+jqHNlON3ylJX4ZfS6LKEY5QjmKFsezfqJ8hk1jN1tPe4jpbDh/CI6/3GG2/EfffdF++99162oS76xYw9AlYCRpbEYD/Xin4zVpjRyvVkPwZcB9rP8+xra+M6ErwSuhFuUQ/e1PvVV1/l2aGMF4JiQvLSuqj/qaeeCkJF2slz7CNAJsjDjTanlPJawQRb9JPZ2YTUBGSU5zjazfUn2Kf/7GvvRohH++jLRRddFASDRb08ErrjyljlPEW93HeMNdpEGZzLrzfjhvCU0BUHZorSj6IOHrkW+FEH5+MchLX0D1McCAC5vjzPMTzPvUJbCbkZt+wvNgJn3mTh/MU14ZGglfFMWwjwi/LjemRMMJ5xoL2Up10E1q+++mqepc39mdLo+4bnx7VRD30gjC6uP3VixbWkrxhwXs5PfTzPGyv0g/7wGsF+Ql7enOD3YkwRiGPJ8zzyJY7UzTUiRGW2PW948DyhOvcSdfO6hBHH8BxtY+kZZjEX+9jPxptDBLfMFOc6E/pjznOU5b5jH4Er3pTjudY2+ke/uYe4X+gjZdmHARv1ss9NAQUUUEABBepHYKzwtn66Zk8UUEABBRRQAAFm0xFEEEAwM5GPHjNrjxBh7bXXzh+hJ6ygbGc3giuCFmbEseYmswmZ9UZoQujR0XoJUgg2CEZKj+V3ginCC8Ig6ibEYNZlSimKYwjbSjfKEXBwHLM8qYdZtIQ/zODj4/V8hJrZhnx0ughFODcBGIEhgRHrh7JUAo6ck2CMMh3dcCLUIrTp6LEdKU8oTRhIkEhoiUGpCz8XHtgwDvAkwHrllVfyl5LxMX+WHaAeZlASvLa3DSml/GVMBKB83HvIkCHBMhYEsswCZ7Zpa3URQnF9aHN5GYI3gizaSjhKOEn7CJoZA4R35cfwO+EWISw/t2ejr7y5wXVmjDOjtKXjCFHZaHPxfEopf6EYrrypQLhaPFf6SEjJWOR+ZEwz/kqfZz/Xo3QfP3MfMI4IEpl9WXpunidgJyCnDzjxyH42QkJmyvORe2b0ci0Ilw8//PC85ABlOrJxLvrX0rXiXqYu+sZY4+f2bNyjzDDl/istz3VnP24E9dyXpc8TchfHEELzHKacm/YRBnOt2F++US+zktnPDFeuHWOL8Ut7uCeon+fLN9pCm0r3cz8xA5g2c7/zM/dc6ca14XnGGOcsvU6ldfEz44A3r6iXAJ4lMqiL/nGPU8ZNgY4KWF4BBRRQoPoFDG+r/xrZQgUUUEABBbpFgHCHwIdZeixjwEfmCXcIdQcOHJjXhe3siQhDCIlZPoCQi9lmfCyejfUuWfexrVCi/Ly0tXxfa78TfhDSpJSCj2Yz87Z846PWzGwj4CCMoS5CGD7+z0eO2ccXR/FxaGYk037qpRzhGR9X5+PbzPhkvU0+Jn3uuecGa5kSghGSUra9G3Wytbd8Z8sRQhNo0j4+lk1/y234qDgfrU8p5RnNBFasc0ugx6xAAinW9mS5AoJc6iGIK2tTi78yM5aAieUhmOVN+I01YSZBKOOmxQObdjIGCLWafhzn/9FmZlWmlPLMWALNcR7UjgKMAepl3BD6Ev6147BcJKXRwTW/ECa21lfq5L4kAE0p5VmqHFNs43IgVKRuyhXHlD5y35WGewSIvFlxwQUX5LWM55xzznzvE74SXHZmXHLu9l6r0ra19TN1YsNjS+V4jn6ztfR8Sj/4Y8AbOLTx448/DsxaOoZrwHVmzHPvpJSCN3e4hzgfz7V0XGv7uO8Y75ybNW5ZYqH8/uOe4hyMMcqmlFqrLvgEAUsjsAwIdbM+N7/zBWbM8uY6t3qwTyiggAIKKKBAzQr0qdmW23AFFKhTAbulgAI9IUCYxAw0ggw+GszMMsKKrpybQI6QjvVNWReSgIGZt3wZEF80xRchdaX+1o4lkCFY4XkCWWYVt7URwFKWAIdQllnCBLF87BkPvliJ9UDXXnvtvOYqZQlt/vrXv+Z1QglL+Dg4XoSaHM/SBCm1HrpQR29thQ/X5957781rpbbkw0fzCW2L8I6Po9M3Am1myhLK08/BgwcHX+hEqNlWnwisWGOYL3ojgGPdUtYVJfjeddddg0cCw7bqaO9z1M9GeR7Z+LmljevW0v6W9lEPG88VY4yfy7eUUg5Ao+w/7NlFeMjGz+VbSikI7QjvOBdbeZnu+j2lFITprIHM7GXGNG9sHHjggcHs6vPOOy8IkrvrfNVSD6Zcv5RGL7HR2hjgGhCK8jzlOa50Y19rfeL6pjTmawDl2QiDWXKB15iW7j32sX42s3cp39o5aAvLXTBDmvCdNZyZ2cx9xicq+NQDbzi0drz7FVBAAQUUqD4BW9QegT7tKWQZBRRQQAEFFKg/gZRS8yw/goeihwQN/EyQQYjBz6UbH51vaT9lCERZ25FAiC/nIegkDFpwwQXzurQExZTrzo0gmuUHCDb4WDEhBksbtLYRRBbn5xg+Ks0aqcxGPuWUU/KXahGAbLjhhlEaOBPEMVuUL2Xio+ZnnXVW8FFoZuKyJMC4wszinON65DwppRwGtuTcln+U/ce1xJ/rwpe3cV1ac+GL13AonclImM1MQb7si49pE/AyC3HFFVcMvsir7HRj/MqsW8pwzZnBS0DOeqG8aUAYzvhixuwYB3XyF8yKMcAyBxiVV4UlbWLJgPLnWvudmZiML+rnY/etHcv5GDMppeaqGFsEazzyMXfeyGh+suQHHFjygbAbe5ZCKHm6W39kZiYzNGkTYSFjmECR+4ZZ+EWI3K0nrYLKuI6MD17n+BQA1i01i+vILNiUUjD2ue6MVWwYqyxR0NqxPMe1LK2X47im3H/cO4ceemi0dv/xRgnr8XLO0jpa+pmQl09OHHbYYcEXlXF/8fqz8sorB58EaOmYhthnJxVQQAEFFKhTAcPbOr2wdksBBRRQQIG2BAjUmG1LmMNHzF9//fUg0GFjvVCCLkKw8sCJ8Isv/ikPKVo6F2uPEvyxFi7BB+s5EnC1VLYr+whICAQJSPjCLQLDztRHaPbQQw8Fs9mok6COLxxqqS6MmElKaIIZH0Uvt2rpuHHtY9Yda3gW/tRbegwhYHv9OY5ZtMympT+EzGztuXYcW7rRLmZSM1OTQJJxw1ZapvxnZjAS9LKfAJkgmZ/ZGA/zzjtv/gI5fu/qRjjHjGqCMkI0xgBriJbWy9IaSy21VDCGS/e39TP1ssYoAS7jlyUjysuzhARfNMb1T+mH8JYQjo+503cCQ0JTwsHy4wmFeY7yvDnAfVNeprt+5/yEj1xPZt6yBnBRN+OdJRTK3Yrna/mR+5U3L+gv9w/LhBDklvaJ4JrlY1hehev99NNPB/cNToTb3DcEo4yt0uP4mdcdlgThvuX3YuOTALy28jtvYGHMz9218ZrHaxavs7x+MRa5xt1Vv/UooIACCiigQHUIGN5Wx3WwFfUpYK8UUECBqhMgwJp//vmDj06vvvrqQYhLuEr4SaBDgMTsL0IrQoxVVlklCJdSSkHYy7qwzEYlsCztHF/exTIDrDlbBHYppeDLpAggCe4IUAjXSo/rrp/vueee4CP4BGx8/JuZoUVQQkhDuLLxxhsHHxdPKQVBDOEh6/HSL36Ppv8IPgg4OYYwhKUGCJz5WDLHlgZ09LkIdwnoCDWbqujS/+FPaIQ/X57GTLpiJiDtbM2/tZMS7hBasXEdN9poo2xQ2HAc/VhnnXWC61fsZ4z85je/CdpQBFKEflx7xhDXkYCL41vbCMoox/EEV3w5Ga6EZHzh2wYbbJDHX2vHd2Q//WQWNOEnoTJLNay00krN9fNGxGabbRYsiVE+dsd1HsJvvqiKdjNe1l133fwlbCmlfG/QD0Jd+lZaNz/TngceeCAvv8H4YTY33imlPLOawI9lRXAlJObNAGZ6RoX+Y4x3cFFeAAAQAElEQVQSSBKec26CyJRScN9wvZdeeum8hEOFTt9r1TIO+UQA14O+brnllsEY5JrSKF4Hec3g+hLuP/HEE8HrIm9+8Dyzkxnvs802W/A6QgCMIdec4J3XHN5Y4f6lfLER/PKmB6998803X16aAnfuCcpwfoJ/vjiO/bzhwf7WNtbi5l7ldaeog9dbxg/HMruYrbXj3a+AAgooUFEBK1egYgKGtxWjtWIFFFBAAQWqQ2DZZZeNCy+8MG+sSctao4QUBAAEUyxtwMdwCZsIH5gt+K9//SsILVlD8fjjjw8+8s46sAQczzzzTFCutHfM+CLg3GeffYJzUJ71MzkXASChCSEWgWjpcd31M+EaX8ZFiEqwwhcy8WVptIONJRwIPglsOSfBB4EuIQ7P0VbK8RFkQiyeZ3kFQs++ffvGIosskoMXllWgHOVxYT/nZDkAPmZN3V3ZCNDxJzjCf4011ogTTjih2R9jwt1y/9bOyTVlJidrEBNuFwHSGWecEaxly7qZ1P+73/0u95EwibqwIejlmuPKNeUj9ltvvXUQWnEtWcOTsq1tzCB+8skngwCLGYv77bdfUAd18eVNnItx19rxHd1PP1n2gZmOBN2cg35yvVjygdDrvffeCwL5jtSNG/USrjKrl7CVtXupFzuuEeEc9eJdWjeB3zXXXJOX4uBNDNYK5hjsGUOsNUvwy/FXXXVVEBqW11FaX1d/JsTkjQ7OwVgYMmRI0A7axGsC14pwt6vnqcbjmZnNtWB88EbCTjvtlO8BrgXjhN8Zp9xf3C+lY5Pgl2NxW3zxxYMvGeM4NpZBoD5cy+9LfudeYZY+b2DxhgLXHHOOZWMpBUJ97rniTaSIlgVpH2+88dpDHdxLtJ1xRdB89913B6/pLR/tXgUUUEABBRSoVQHD21q9crZbAQUUUECBcQl8/zwzwphJycYsL2b+MTvrj3/8Y/4CLmbaEix8XzyHW6eeemoQSBJWEBhwLCHm//3f/wXhIvuL8jwSXL722mt51h5BBrPICEoJIFmGgLCBUIRwkvLdvdH+++67L/giLL6Ui9lozCqkHXxEmnYQbLBOJG2nHXwBF+vdMiOVtjI7lNCP0IbQkr4yA5ZlJQiHmUnK85TDg+OwY41d1rMkqOlqv2gb7cKf8Jjf2+Pf1nmZlcqXj7FOL9eCgIiPxzOLj/HA+KAf2HAdqYs2YMOMVUI+QmrawaxQwlzW/WUWJ2Vb2zgvX8REYPvyyy8HMx6xY5Ygbw4QPBFutnZ8R/cTXvFFcgS1jIW+TaH73HPPHYT5zKZkyQfCMq5pR+qmH9RLyF9aLy7MVOY+oe6W+sI44yP3J554Yg4KCWmZvcm4ZMwx45NrwhjikbHWkbZ1tCzj6ZJLLgne2CBcZ2Y8Y5kZ5cwuZRzXa3jL/ctrAGs733DDDXm9b8YH9wHLJfDGEvc8r1W8QcVrSuHLc1dccUUwtpjhzVjm+nMfcc9wb3Gdi/Klj4wLXmspwyccsGZMMga4p7gm3OuEvOMam7xBQMDOG29cN+5LPiHB/cobT1deeWUQ0Jee358VUEABBRRQoPYFDG9r/xr2SA88iQIKKKBAbQkQMOyyyy7BMgbMFCvd+Gg0s0sJ1QglS0MKekng9N///jcIq/ioN3WwVigz8wgHCCKYzcuXdBFqcQxrOzIrlY+rU/8SSywRPK655ppBaMHMW0IwyrIxi41ZaMyGJPRlH6ER9bOfj7i3NIOMYJXZvcxWZLYgYRjHslE/52EmHMsN0G7aQVnOQ39woSxBKyE0szNXWGGF7ER5PlbP7NKbb765OQQhDGEmHrPj6Dd14sE59thjjzxbkmCIetvacOZLovi4NnYESS2Vx5+wkwC5LX+uR+FPPcwOxI3ZueV1E2wym5cvHmM2NX2lH1wjfifQIlzHhboeffTR2G233YKZ1pRjW2655WLzzTcPZogSWBE6UbatjWvKrENMCzu8mbmIBfv5nUCYkIu6CM4YN7SNWeHsK98IfmkPSxgwk7J4nn7S9sGDBwfXh3ZzraiP2efMBOacGBFAc22LY9t6pF4CbmYPcyz10j7OT9sJPRlL9JEZuYzFoj5MuT+4b/h4PGU4nnaxdAlfVMUM7/LgjoCRscL56FNRX/HItWdMcv249uXXg/HN8yx9cv3110cxRukz9xnjhzYwFvAh0GX/2muvHbSRQLo4F8s5UGbTTTcNrk+xn3bRPvpBe4v9pY+HHXZY0N9tt902vzFU+lxLP3OPY8m44DrzRlNpOfrJzHruVWadlj5X/MzsaPrFOCj28YgB9xZfTsiMacrQNvrLcgiEt8y05l6lfOlGaMrasltuuWUMGjQo94kxuP322wfXgvuCenht5Q2k0mMJf++8886gLO3m9Zhzczwz3JkBTzBL34rjuJcxYHwV+7ivmSVPHbSbjZ/x4j4r7qGivI8KKKBAZwU8TgEFqkvA8La6roetUUABBRRQoFsECAEIkAidWtp4jlCJci2dkP0EGKXHcgzBIscV+/md4ylfur94nkf28zzlio19PMdW+lyxn3OV7i+OY1/RLh75vXiueGQ/9ZZv1F1anrZznvJy7OO5oj4eOZb95WU5V2mdlG1ro96iDn5urSx1UndRlkfOzzG0hd/Z+L2og58pU76/eL6lOinLxrl4vihbWhfPFxv181xRrj2PlOe4og4eOV/pfvpU1EU7KMNWur94nkf28zwb5dlXbPxO/TxXunEMzxVt4ffimPY8cmx5vdRFPa31pbTe0jKl7aJO6i4ty8/UW5TjWPaVbuzj/JTh59Ln+Jl9rT1f+hzHs3E+Nn5m42fqYaM8+6ivtK3Ffp7jZ8qWbUH/eL782PJyxe/UT1mOKW1D8TyPxfPUze/lW1vPUz/1Un/pxjHsL6+r9Hf6SLny48rrpFzpcfzMvvJjqYd9nJc6KFds7Od5niv2tVUHzxXlfFRAAQUUUECB+hIwvK2v62lvFFBAgToVsFsKKKCAAgoooIACCiiggAIKNJ5A44W3jXeN7bECCiiggAIKKKCAAgoooIACjSdgjxVQQIE6EDC8rYOLaBcUUEABBRRQQAEFKitg7QoooIACCiiggAIK9IaA4W1vqHtOBRRoZAH7roACCiiggAIKKKCAAgoooIAC9S/QLT00vO0WRitRQAEFFFBAAQUUUEABBRRQoFIC1quAAgoo0KgChreNeuXttwIKKKCAAgo0poC9VkABBRRQQAEFFFBAgZoRMLytmUtlQxWoPgFbpIACCiiggAIKKKCAAgoooIAC9S9gD3tPwPC29+w9swIKKKCAAgoooIACCijQaAL2VwEFFFBAAQU6IGB42wEsiyqggAIKKKBANQnYFgUUUEABBRRQQAEFFFCgvgUMb+v7+tq79gpYTgEFFFBAAQUUUEABBRRQQAEF6l/AHipQYwKGtzV2wWyuAgoooIACCiiggAIKVIeArVBAAQUUUEABBSotYHhbaWHrV0ABBRRQYNwCllBAAQUUUEABBRRQQAEFFFBgLAHD27FIan2H7VdAAQUUUEABBRRQQAEFFFBAgfoXsIcKKNAIAoa3jXCV7aMCCiiggAIKKKCAAm0J+JwCCiiggAIKKKBAVQoY3lblZbFRCiigQO0K2HIFFFBAAQUUUEABBRRQQAEFFOgegWoOb7unh9aigAIKKKCAAgoooIACCiiggALVLGDbFFBAAQVaETC8bQXG3QoooIACCiiggAK1KGCbFVBAAQUUUEABBRSoHwHD2/q5lvZEAQW6W8D6FFBAAQUUUEABBRRQQAEFFFCg/gWquIeGt1V8cWyaAgoooIACCiiggAIKKKBAbQnYWgUUUEABBbpTwPC2OzWtSwEFFFBAAQUU6D4Ba1JAAQUUUEABBRRQQIEGFzC8bfABYPcbRcB+KqCAAgoooIACCiiggAIKKKBA/QvYw3oTMLyttytqfxRQQAEFFFBAAQUUUECB7hCwDgUUUEABBRTodQHD216/BDZAAQUUUECB+hewhwoooIACCiiggAIKKKCAAh0XMLztuJlH9K6AZ1dAAQUUUEABBRRQQAEFFFBAgfoXsIcKKNAkYHjbhOD/KaCAAgoooIACCiigQD0L2DcFFFBAAQUUUKA2BQxva/O62WoFFFBAgd4S8LwKKKCAAgoooIACCiiggAIK9JCA4W0PQbd0GvcpoIACCiiggAIKKKCAAgoooED9C9hDBRRQoLMChredlfM4BRRQQAEFFFBAAQV6XsAzKqCAAgoooIACCjSQgOFtA11su6qAAgqMKeBvCiiggAIKKKCAAgoooIACCihQzQLdE95Wcw9tmwIKKKCAAgoooIACCiiggAIKdI+AtSiggAIK9KhAVYW3KaUYb7zxYoIJJogJJ5zQTQPHgGPAMeAYcAw4BhwDdTwG/P/3/P93HQOOAceAY8Ax4BhwDDgGqmUMkEeSS6aUopr+69XwNqWU/yCbeOKJY/LJJ48pp5wypp566ph22mndNHAMOAY6MgYs63hxDDgGHAOOAceAY8Ax4BhwDDgGHAOOAcdA/Y+Bil5jcknySXLKfv365QmmKfVumNunt5JkUvUpppiiGRwYQtzxxx8/Ro4cGcOHD3fTwDHgGHAMOAYcA44Bx4BjwDHgGHAMOAYqNAb8m9O/ux0DjgHHgGPghzFAHkkuST5JTllMLiW/JMfsrQy1V8LbySabLKabbrro379/pJTi888/jw8//DA++OCDvPGz24fZRAcdHAOOAceAY8AxUANjoOn/j/E6eZ0cA44Bx4BjwDHgGHAMOAYcA7U9BkqzyS+++CL69OmT80tyTGbj9kaA26PhbUoppppqqphmmmny2raffvppvP/++zF06ND48ssv49tvv41hw4bld1VHjBgRbho04hiwz457x4BjwDHgGHAMOAYcA44Bx4BjwDHgGHAM1P8Y8BpX1zVmFjK5JPkkOSV5Jbkl+SVr4bKkApkmgW5Phrg9Gt7OOOOMObwF4b333gs6/9133+VlEnqy055LAQUUUEABBRRQQAEFFKgjAbuigAIKKKCAAt0swDIK5Jbkl+SY33zzTfTv3z9mmGGGbj5T29X1WHjL+hB9+/bNyyS8++67QYdBaLt5PquAAgoooIACPSvg2RRQQAEFFFBAAQUUUEABBQoB8ktyTALclFKQb5JzFs9X+rFHwttioV+mHL/88svOtK30Va2W+m2HAgoooIACCiiggAIKKKCAAgrUv4A9VKABBAhxyTXJN/lCM/LOnuh2xcNb1oTgC8pYM4JFf0eNGtUT/fIcCiiggAIKKKCAAgooUIMCNlkBBRRQQAEFFKhWAXJN8k1yTvJOcs9Kt7Wi4W1KKSaZZJLo169f8A1tJNSV7pD1K6CAAgoo8L2ADwoooIACCiiggAIKKKCAAgp0qwD5JjkneSe5Z0qpW+svr6yi4e34448fk046afBtbV999VWQTpc3oDZ+t5UKKKCAAgoooIACCiiggAIKaxoh8AAAEABJREFUKFD/AvZQAQUUaFuAfJOck7yT3JP8s+0juvZsn64d3vbRE0wwQbDRoREjRrRd2GcVUEABBRRQQAEFFKgnAfuigAIKKKCAAgooUJcCzL7lS8zIPdkq2cmKhrcTTjhhbjudoVP5F/9RQAEFFOiwgAcooIACCiiggAIKKKCAAgoooEB1CJBzfvvtt8Gat0X+2V0tK6+nYuFtSil3gCnEbOF/CiiggAIKKKCAAgoooIACCijQUwKeRwEFFFCgQgIsnUDeyUoDBLgpVW7d24qGt3369AmSaDpUISurVUABBRRQQAEFFKi4gCdQQAEFFFBAAQUUUECBUgGCWwJc8s+UajS8TSkFHSHALe2cPyugQAML2HUFFFBAAQUUUEABBRRQQAEFFKh/gTrvIZnnsGHDIqWUt0p1t2IzbyvVYOtVQAEFFFBAAQUUUEABBRRoLAF7q4ACCiigQKMKGN426pW33woooIACCjSmgL1WQAEFFFBAAQUUUEABBWpGwPC2Zi6VDa0+AVukgAIKKKCAAgoooIACCiiggAL1L2APFeg9AcPb3rP3zAoooIACCiiggAIKKNBoAvZXAQUUUEABBRTogIDhbQewLKqAAgoooEA1CdgWBRRQQAEFFFBAAQUUUECB+hYwvK3v69ve3llOAQUUUEABBRRQQAEFFFBAAQXqX8AeKqBAjQkY3tbYBbO5CiiggAIKKKCAAgpUh4CtUEABBRRQQAEFFKi0gOFtpYWtXwEFFFBg3AKWUEABBRRQQAEFFFBAAQUUUECBsQTqLrwdq4fuUEABBRRQQAEFFFBAAQUUUECBuhOwQwoooEAjCBjeNsJVto8KKKCAAgoooIACbQn4nAIKKKCAAgoooIACVSlgeFuVl8VGKaBA7QrYcgUUUEABBRRQQAEFFFBAAQUUqH+Bnumh4W3POHsWBRRQQAEFFFBAAQUUUEABBVoWcK8CCiiggAKtCBjetgLjbgUUUEABBRRQoBYFbLMCCiiggAIKKKCAAgrUj4Dhbf1cS3uiQHcLWJ8CCiiggAIKKKCAAgoooIACCtS/gD2sYgHD2yq+ODZNAQUUUEABBRRQQAEFFKgtAVurgAIKKKCAAt0pYHjbnZrWpYACCiiggALdJ2BNCiiggAIKKKCAAgoooECDCxjeNvgAaJTu208FFFBAAQUUUEABBRRQQAEFFKh/AXuoQL0JGN7W2xW1PwoooIACCiiggAIKKNAdAtahgAIKKKCAAgr0uoDhba9fAhuggAIKKFD/AvZQAQUUUEABBRRQQAEFFFBAgY4LGN523Kx3j/DsCiiggAIKKKCAAgoooIACCihQ/wL2UAEFFGgSMLxtQvD/FFBAAQUUUEABBRSoZwH7poACCiiggAIKKFCbAoa3tXndbLUCCijQWwKeVwEFFFBAAQUUUEABBRRQQAEFekigF8PbHuqhp1FAAQUUUEABBRRQQAEFFFBAgV4U8NQKKKCAAp0VMLztrJzHKaCAAgoooIACCvS8gGdUQAEFFFBAAQUUUKCBBAxvG+hi21UFFBhTwN8UUEABBRRQQAEFFFBAAQUUUKD+BWq5h4a3tXz1bLsCCiiggAIKKKCAAgoooEBPCnguBRRQQAEFelTA8LZHuT2ZAgoooIACCihQCPiogAIKKKCAAgoooIACCrQtYHjbto/PKlAbArZSAQUUUEABBRRQQAEFFFBAAQXqX8AeNpyA4W3DXXI7rIACCiiggAIKKKCAAgpEaKCAAgoooIAC1S9geFv918gWKqCAAgooUO0Ctk8BBRRQQAEFFFBAAQUUUKACAoa3FUC1yq4IeKwCCiiggAIKKKCAAgoooIACCtS/gD1UQIH2CBjetkfJMgoooIACCiiggAIKKFC9ArZMAQUUUEABBRSoUwHD2zq9sHZLAQUUUKBzAh6lgAIKKKCAAgoooIACCiigQLUIGN5W7kpYswIKKKCAAgoo0OsCKaWYZpppYtlll42NN944ttxyy7ytt956McMMM/R6+2yAAgoooIACdSBgFxRQQIGKCRjeVozWihVQQAEFFFBAgbEFJp988lh99dVj3333jf333z923333+OUvfxkppbELd3HPeOONFz//+c9jxx13jKOPPjpOOOGEOPHEE+Okk06KQw89ND/XxVN4eLcLWKECCiiggAIKKKCAAj8IGN7+YOFPCiigQH0J2BsFFKhKAcLblVdeOfbYY4/Ye++9Y6eddoo55pgj+vTp/v+3bLLJJoutt946ttpqqxg4cGD07ds3mwwfPjzGH3/8ipwzn8B/FFBAAQUUUEABBRRQoFsE2vVXQrecyUoUUEABBRRQQAEFekyAMHiRRRaJVVZZJaaYYooYOXJk/Oc//4mDDz44L5/wu9/9Lp5++ukea09nTkTAzKzknXfeOU4++eTYaKONcl86U1c1HNO/f/9YccUVY8iQIXH66afHPPPMUw3Nsg0KKKDAGAL+ooACCihQXQKGt9V1PWyNAgoooIACCijQLQKEtwsssEBe75YKhw4dGldeeWVcfvnlcccdd8T9998fH3/8MU9VautSvbR/ueWWizPPPDP22muvWGutteJnP/tZTDDBBF2qt7cO/tGPfhS77LJLHHvssbHNNtvECiusEFNNNVVvNcfzKqCAAgoooIACCtSIgOFtjVwom6lAYwvYewUUUECBzggw05N1bzn2q6++ijfffDM+//xzfq2JjSUmZppppjzbltA2pe5fF7inIGj/dNNNF9NPP31MPPHELlnRU/CeRwEFFFBAAQVqTMDmlgsY3paL+LsCCiiggAIKKFCnAqNGjarTntktBRRQoAUBdymggAIKKFAHAoa3dXAR7YICCiiggAIKVFagJ2tPKQUzTmedddYYMGBA8MiatRNNNFFeAoHf2c82yyyzxNRTT52/fKxoI7M62c/z1JPS6NmqrB/LzE/2sxUf2Z922mnzedjHLNdJJ500n3/mmWfO+znfJJNMUlSfz8WxlP3xj3+cy3AsP3MMbU1p9DmbD/r+B2afTjPNNFG0j+PYOHbGGWcMzp1SiqKdtK2YOZxSyjNwaQ/HcK6UUp7BWpRnP/VgwKzj4jwcQx/Yx7koxz7KRdl/nI8lDijDNsMMM8SEE05YVmr0r5SlzpYs2Ic/x/IzbSn6x9EcyyxczkGbuI7spwxl2c+GNftLN64ljhxHGcr369evuUjfvn2bjSlDHfS1OB/HYNt8QNMPKaXgC+7w4xjKsOGEB/Wn1PJ1bTrc/1NAAQUUUEABBRSokIDhbYVgrVaBVgTcrYACCiigQJsChGQbbLBB3HXXXfH444/HPffcE3y5GGu+nnHGGXHffffFP//5z7xR5sQTT4wlllgiOI6Kl1566bjtttvikUceCeoh6GM/wd3xxx+f63z44Ydjn332CQLEI444Iu/jXH/9619j0003jb333jtuvvnmeOyxx/L5V1555RySUgc/n3DCCXHTTTfFQw89lNvBsZzvH//4RwwePDjmmGOOsQJPAla+PI0+3H777bl9HEdfHnjggfjLX/4S6667bu4HX07GuY866qggHKX9hI9bbLFF7hvHXXvttbn97MeAfWx//OMfY/31149DDjkkr+1L/ZyPc2+33Xbx4IMP5v7eeuutsdRSS1H1GBuhJm2kLrY//OEP8Ytf/GKMMiml3C6s+fKxG264YQwLfP/+97/HjjvuGD//+c/jz3/+c/D7mmuuGYTwVEZYe9ZZZ+W24Igb+3/9619ne85NPbvvvju7x9gIUw866KDAjXJcb8ZAUWjeeedtroO6WTN44403jj/96U/x6KOP5rYefvjhRfFsPuecc8Yee+wRjAGOoV7sGG+XXXZZbLbZZkEIzZhpPtAfFFBAAQUUUKAtAZ9ToFsE+nRLLVaigAIKKKCAAgooUBGBlFLMP//8se+++8avfvWrHLRxopRSTDnllLHqqqvGnnvuGYRvKaVgaYThw4cH24gRIyiaN/bzO/vZ+Dk/UfIPs0QJDzfZZJNgxilfGkZYx0boSLh62mmnxdprrx3M0GQ/9bAxq5Zwb8stt4xDDz00t6eomrBxp512ilNOOSVWWmmlPIM4pRTffPNNfPfddznQZLYnszwJm6mvaCPtLuop9vMcW7G/9JFZpxtttFH85je/ybOSU0p5tjBtLS3XlZ8JeLfeeus49dRTAyvajg91jhw5MgfXzAzmC+PYR1vZeI7f2egX+4qt9Dme787tJz/5SeA/99xz58Cb64oz5yD8Xn755eO4447LYTNfCsdzX3zxRQwbNiyYsbzgggvGfvvtF7///e+DfqXkDFzsenbzbAoooIACCijQqAKGt4165e23AgoooEBjCtjrmhMgFFxyySVziMZs2DPPPDPPoHz77beDAJDQlFCOMnzs/dVXX42LLroomNX59NNPRxEK8kVlzIxlVinP3Xvvvc3PFSjMBmXWLKHdnXfeGVdddVU899xzOcRLKeU2EOxxDmZonn322UF95557brz44ou5PQTAhJaEtCwBQN2EgwS+zKKlzS+88EJceOGFQRB8+umnx6WXXppn8H766ae5Dmap0k/6+/XXX1NFDnmZDcpxnJPZoEXfcoHv/2F2MDNlCR9vueWWuPLKK+Pll1/OYfb3Rbr0gDezWHfYYYe8NEFKKT766KM8Q5m20W5m2uLx7bffxgcffBBXXHFFXHzxxfGf//ynuR18gdx1112X/XC8++67u9Su1g4mtF544YWDwPnZZ5+NSy65JJiJ/Mknn+TZ1IydbbfdNhZaaKEccr/00kv52hC00y7GyZdffhlcO2Z/82ZBcV1bO6f7FVBAAQUUUEABBbpPwPC2+ywbriY7rIACCiiggAKVFyAMJUwlGGQpAD7uzsxWAlMCOFpAaLvIIovkGa2EbwRvRx99dP5IPrNVKfPZZ5/FNddcE0ceeWQcc8wxwbIBBKk8V2zMwiQsJWjkXAcffHCwrAIhMGUJKf/2t78FbRgyZEh+jvoowyzU0vbMNddcQZBK3SwdwLqrKaUg0CRQ5RiWcTj22GPjsMMOyxuhIrNxr7766mDJBM5Fe6gDA5YRoG+ck2CxpfAWi6FDh8Y555yTl06gD1gQnFJPV7dFF100Nt988zyrl/O/8cYbOSzHi+tCX4qfCZjfe++9OO+883JI+8wzzzSHtwSiLGNAXzBgGYqutq2l4wnbmT3LchGY0zauHQEzYT1hLGE75f773/8G14RyXE/addJJJzWPI9bZZdkMHls6l/sUUEABBepXwJ4poEDvCRje9p69Z1ZAAQUUUEABBcYpQPjK2qPMdGXGKwd8/PHHOXwtfmd2JUsTEL7yfGc3gtX7778/r9HKjFvCWn7nPCxvQOBLmMfM2Hfeead55i7B6o033hgEmZybj+UTohIa8jvBL49stJX1b5nByu9sBMtPPPFE8yxf9nV2I+xlDViCambcYsWs1jfffLOzVY5xHEtHsHQAOwmJOT3GekcAABAASURBVA8znf/973/nYJr9zLYliKYd/N7bG30n7GeNZGYkE/AzpugH6/5ynQjNaTMzrjGkzVxXQm9Cc2YKc11ZguGnP/1pnqVLmU5sHqKAAgoooIACCijQAQHD2w5gWVQBBRRQoJoEbIsCjSFAqMbM12JWa9FrwjQCVMJd9hHcMnuSnzu7sbQCXxRG2FdeB+d56623ckDLR/BZBoF1eJkJe/nll+elD2afffZ8WEop+Gg9AS47mNFZLIlAaPvb3/42z0ZlDdXZZpuNIt22Eagyy5QAtdsq/b6ivn37BrNUCaCLWbcsK/Dhhx9+X6L6HrhuLOHAxs9FC5nRPWDAgLx2cUopr9O7+uqr5yU5COKLjdnBfPFd8YV4jDPeKMCgqMtHBRRQQAEFFFBAgcoJ9Klc1TVUs01VQAEFFFBAAQWqVIDAjY/Y81jaRGazMjOSR/anlCKlxI+d3ghv33333bzGbXklKaUgnD355JPj+uuvjxNOOCF/gRXBHuvbLrPMMlGEtRxLuMfGz6zteu211waBM7/zcf0VVlgh9t577xwW8vF8ZnPyXFc3ZtoS3PJFYF2tq/x41gNm+Qf2cz3ef//9YFkEfq/WDYfXX389itm0RTsJb/lSOgJp9nGt+MI4lt9YbLHFothYL5cvZCveGEgp5S89C/9TQAEFalXAdiuggAI1JmB4W2MXzOYqoIACCiiggAKVEmA2KVtL9RNasmTCJptsEgSt/M6XqbGcAuEgM3ZfeeWVlg4NwmfWyd19993jX//6VxB8EhYS9v7sZz+LrbfeOi644IIgOOSj+S1W0s6dtJ+tncU7VIzAs7R9nIetQ5X0QmEC3CLkL06fUsohbEqjA3/eCOA6slwGSyW0tjGDl4C8vL7wPwUUUEABBRRQQIGKCBjeVoTVShVQQIEOCVhYAQUUqGoBAsttttkmmIXJDEyWcLj44ovz7Ew+es9+vviqrVmoBIis2zto0KBYY4014qqrrgqWfWA/QS5fcLbHHnsE6+FWCoPAka2on/OmNDq8LPallIL+Rgv/sYRFEdamlIKlBIqZqy0U79Qu2sdWHNxSW1JKeZZ1Sqko1uFHAnRmWuPPwczMZe1evpBs6aWXjta21VZbLW644YYgtOc4NwUUUEABBRRQQIEOCXS4sOFth8k8QAEFFFBAAQUUaDyBeeaZJwgqCf34ci7WueWLzAqJ/v37B8shFL+XPk4++eTBWqkpjQ4bH3nkkbzkwuabbx6sT0udhJQDBw7MgWjpsaU/Uyal0XWU7m/Pz5yD5RT4UjbK054FF1wwmEHM72wppWA9X5YJ4PfyjbWHWfeX/QS/BNe4MCOXfR3ZUkothsQEqsXyEqwPTFtK608pBWvOsp/no5P/cQ5m0fJlcVSBx3zzzRdTTDEFv7opoEBNCNhIBRRQQIFGEDC8bYSrbB8VUEABBRRQQIG2BMbxXEopCGCLYsy+JezjkX2snbrbbrvFLLPMwq9jbb/5zW9iww03zGvmFk8yg5WZui+//HKrszgJWotZqJyLYJWlFlLqeIDLDFPOR2hJG5g1yzINBMbUzT6WcNhuu+1ipplm4tcWtzvuuCOvH5tSyl/2xZevrbjiijn0JdDlINrITGI2fmcjPGZpgqI/BOEEsMUxlGFjiYkvvvgiinJzzz13LL/88jn8puzMM8+cf2f9XX7nmM5ufNHaCy+8kJexwIDZtmuttVbQrtI6WR6DffPPP39MOeWUpU/5swIKKKCAAgoooECFBQxvKwxs9Qo0moD9VUABBRSoPwGCRGacErgSGBIcbrHFFrHpppvmUHbw4MH5Z55vqfc///nP85eTDRkyJDbaaKNYd911Y/3118/HLrHEEkE4yLF8WVrxcXzO+cYbbwQzUamT2aeLL754bLbZZrmONddcMy8dwHPt2QhvmWnKbGHOxSxeZt7uueeeQV9o1yGHHJKXdOD51uq85ppr4qGHHspf6sbMV9rEcfvss09z23beeec45ZRTcp+Lej799NP85WZF/yaZZJLcD2YfEwATJFOW9hGoElzzO0HygQceGITK9B3rLbfcMn85XFvt5Nhxbf/73//izjvvDB7xJhznS+QOPvjgfG34MjpCd9YkPuyww4Ivq2Om8bjq9XkFFFBAAQUUaAwBe9kzAoa3PePsWRRQQAEFFFBAgZoVINi79dZbgwCXn1kiYZ111oljjz02Tj311BxCvv322/Haa6+12kc+js+6uJQnBCTcHNwU+jLzlYMILa+88spgPV1+5zysicsSDcxYTSnFrLPOGrvssksORg866KD8hVuUbe/2/vvvx9///vfmsJLZr4MGDYpjjjkm94P1Xj/66KOgLa3VSR9PP/30HOASsDJjlS9wY03g448/PtdDkDvffPONsQQEM375MjBm/xK6FuExx5x44ok5zOacON52223Zsig355xzBv097rjjgqCXAJgvF8OFYzq7EYzfdNNNcfXVV2cTzldc29NOOy335dRTTw2+bI51ilmPOKWOz3rubPs8rqEE7KwCCiiggAIKtCJgeNsKjLsVUEABBRRQoBYFbHMlBAhSWS6AQO+JJ54IPtqfUsrhKV90dddddwUzM5ldGi38xzHPPPNMsL4qoSXLChCcMhuWsJIvwCKYvO6664KQs6iC8pdcckmeHUrdhIspjQ4Pea4o195Hwkq+NO2cc84JQmHaTt9SSnkpBGahElYSsLZVJzNvjz766Dj77LODdXCpl7YxK5n+sewB/cWstJ6HH344WCu4dGYt5XHAlLIsr4AndT/66KPZmjbyHGEx+zB59tlng3Oyvysb/n/4wx+CAPnuu++Ojz/+uHkZBWY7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Knmm8z/yms2nDKaccsro169f5yuqgSNL/zeipcD8ySefzPfmc889F/xcA12qkibaDAUUUEABBapLoE91NcfWKKCAAgooUJ0C7777bmy99dax0korxeqrrx6bb755DBkyJP785z/H008/HV999VUsvPDCcdxxxwUfBe6OAJd6TjnllDjzzDNz3dUpY6taFWiAJ9577718H6yxxhpx9tlnN0CPO97FiSaaKJZbbrmug0MeAAAQAElEQVT85s6RRx4ZzFbueC31eQSfaNhuu+1i/fXXjwceeKBbOjnjjDPGQQcdFFdeeWWut1sqrdJKmE178skn52URFl100bFaicFaa60VGL/99ttjPe8OBRRQQAEFFKgNAcPb2rhOtrLBBey+AgpUl8CwYcOCP4TvuuuuIFzdb7/9cojLrNyZZ545tt1225h11lm73Oif/vSnMeecc8bEE08cKaUu12cFCijQ8wLMiCSw5X7u27ev93KFLwHLNrBcAEvEpFTfr5uzzz57/PKXvwxmGqdU332t8LCxegUUUKCqBGyMAuUChrflIv6ugAIKKKBABwU+/PDD+L//+7+48cYbg2CX9RtXWGGFvOxBB6uyuAIKKKCAAt0lYD0KKKCAAgooUAcChrd1cBHtggIKKKBA7wt8/fXXcdVVV8Wbb74ZzK5jNtRUU03V3DCWUeCLedZbb738EdYdd9wxtt9++9h4443zl53x0eqi8JJLLpnL8O3rHMeXi7FUA8ewXEPprF7WdFxqqaViiy22yPVRhpm/v/71r2O66aZrc5Yfx7I0w6abbho77LBD3rbccstYfPHF82zfoj0RP/zEFxKtssoqeQmJ4pitttoqfyycdv5QcvRPtH+22WaLddZZJ373u98F7aPfm222We53SmPOFpt00knz+elnaf1LL710/kKk0bV2/l9m5NEG+owjXzS3ySab5L7TvjXXXDN/4VJKKa9Nuswyy8RWTf2jLXz0+De/+U3QH/oVZf+llGKmmWYKPqZMXZyHY/hI+I9//OOy0qN/ZQ1UrnfRX47h+rEMAR//Hl1q9L/UQd3USbnCcZFFFhlrbU+u/WqrrRbbbLNN7hvtpx/0h7VXR9c45r/MEGWm9wYbbJDHH8dw/K9+9as8HthP2xgfxZFcL9Z8pi2Mw2I/Y4ExS1sZx3xJ3vLLL5/bQ9vZT1+YqV4cU/5IHyjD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t73j7lkVUEABBWpQgHBkvfXWi/nmm68bWt89VRBmHXXUUbHpppt2T4UNWMs000wTK6ywQqy11loxYMCAGG+88apeYfzxx49FFlkk9t577zjssMPioIMOinXXXTemmGKKqm97Zxs411xzxX777Re77rprTDfddJ2tJh+70UYbxaGHHpo3DAnBGQPrr79+Dsg6XXk3Hsj1pY177rlnu2r9/e9/H4cffngssMAC7Spf6UIrrrhiHHHEEbHOOutU+lTN9RPq80YG13GeeeZp3l8PP/BG3fbbbx+DBw+Oagno68HVPiiggAIKKFALAoa3tXCVxtVGn1dAAQUU6BGBlVdeOf6fvfuA06Qo8wdehYcsCrqCAQRxzenviXoKnnoCemYRM6IoGDjUUzEhBnQ5M4qAObuoiFkwYgZzDpgVdU0kySCKBP/77bHY3pd3Zt6JOzP728/W9NvdFZ761VNPPfXr6uqnPe1p3Wq9eSkwhayDgJWmVpkiKa9//euvc28mJ1Y4PuIRjyhPfOITy81vfvNpk7ebbLJJQTA+6EEPKre61a0KeWci10Rply9fXnbfffey3XbblS9+8Yvlda97Xfn85z9fzj///ImSbfD3Nt1002717t3vfvdy0kknlXe84x1dOP3008vDHvawgijdZZddNnicRgXAalB2UZ+0MnrUdHMVz8ML/eIZz3hGt2p5rspJvkEgCASBIBAEgkAQmE8EQt7OJ9rrlpWzIBAEgkAQCAJBYAoIXOlKVypI1oc+9KEdaTmFpBNG/eMf/1je+ta3loMPPrj86Ec/KhdffPGE8ce7ichCCj760Y/utrGwOna8uDO9jry+8Y1v3BGQxxxzTPnoRz9avvWtb5W//vWvM816SafffPPNi5XziPYvfelL5f3vf3/5+Mc/XlavXt2RuFYxf/rTn17SGMxm5a573euWxz/+8WW33XYrW2655WxmPa28zjrrrPLOd76zW43uYca0MkmiIBAEgsDcIJBcg0AQCALTRiDk7bShS8IgEASCQBAIAkFgPhGwnYHX5RFvtdZZKxrh841vfKN84QvSkHfDAAAQAElEQVRfKH/+85/LpZdeOq28kbVbbLFFtx9lrbMn3zBhli9fXuDwt7/9LatthwE0zjVthMD95z//Wc4555xy4YUXdjEvuuii8s1vfrMce+yx5Wc/+1l3beH+WTiS2abAilu4LgSp9AftiID/5S9/uRBEigxBIAgEgSAQBIJAEJgxAiFvZwxhMggCQSAILFIEInYQCAJBYANEoNa5JdY3QEhT5SAQBIJAEAgCQSAIBIE5RGBWyNs5lC9ZB4EgEASCQBBY0Ah4ff31r399+fCHP1x80OzFL35x+exnP1uOO+64csQRR3QfwrL3qX0h3/3ud3fX3Xvb295Wbnvb265TN/tGfuxjHyvPe97zyi1ucYvymte8plsN+uUvf7l7tXu//fYr22yzzTppxjvZaKONurLf/va3F6+Hf+UrXyny9lGjq13tapclm035W6bbb799twercsn+qU99qjz3uc8t17ve9VqU7vjyl7+826fVR+B8cA2GsPnc5z5XXvWqV5Ub3vCGpdYxos3epLYH8NEewUfa1OmVr3xlcS7DG9zgBuW1r31tkV65VtK++c1vvhzO4vYDDGyZ8IEPfKDbs7bde8UrXlGs4Ntrr726D8J98IMfLMcff3wn86tf/eqyYsWKLqr29SGho446qvhIk+0T7J/7mc98ptvOoH04qdbaYaDedISM4vio09Zbb93l5Y/02lp9bcEg+O01cB8rItPKlSuLVY906F3veldXzp3udCfJuw9WHXLIId0qUmXA9Mgjjyz24pWmi9T7o1186Eq+6if++973vuJVeHvEilpr7fK1vYQ9dsVr+jT4urzVxz4C9olPfKLDS34f+tCHyv3ud7+R9gG2ktMH2Jo86n344Yd35ZNlWPDRuf3337988pOfLOosjf5zy1vesugLgvva2Ef+li9f3ukkHTrooIOKcxjQGR8za2Xc9773LUcffXR51rOeVXbdddeiP6mP8N73vre7Ju8y8K/povzIoy4HHnhg1/4DUQu8XvCCF3S6Blf6S6+1y2DcUc5tL+KDXdpQfvqh/nPHO96xtBWy9u6GkQ+iDbafMp785CcXdaRnw+pnb2j50zM6daMb3ajDhm7AWRvKp4UddtihrFq1qsvzuOOOK+95z3vKve9979L0q8WrtXb9mR3VN2Cnr7z0pS/ttkqpdcwetPjDjmwDDOmv+/qTrR30IX1J+2o7cgja9A53uIOolwW2nLxstrYkDznIQ+/hc61rXeuy+O0H26otreAWlxwwutnNbtbpoXi11rL33nsXdtHevPoFvaQrT3rSk7qV++KNGpTJ3uhj2lq5+h6dbW1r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)

The exact architecture should depend on the problem. I would not force every application into microservices or Clean Architecture if a simpler modular monolith is more appropriate.

#### B. Architecture fitness functions

An architecture fitness function is an automated check that verifies an architectural rule remains true as the codebase evolves.

Examples include:

- The Domain project must not reference Infrastructure.
- Controllers must not directly access the database.
- No circular dependencies between modules.
- All public APIs must have appropriate authorization.
- New services must expose health checks and structured logs.
- Prohibited libraries or vulnerable package versions must not be introduced.

These can be implemented using architecture tests, custom Roslyn analyzers, dependency validation tools, and CI pipeline rules.

For example, using a .NET architecture testing library such as NetArchTest:

```csharp
[Fact]
public void Domain_Should_Not_Depend_On_Infrastructure()
{
    var result = Types
        .InAssembly(typeof(DomainAssemblyMarker).Assembly)
        .ShouldNot()
        .HaveDependencyOn("MyApp.Infrastructure")
        .GetResult();

    Assert.True(result.IsSuccessful);
}
```

This example illustrates the principle; the exact rule and namespace configuration depend on the solution structure.

The benefit is that the architecture is not merely documented. **The build can detect when developers unintentionally violate it.**

#### C. Architecture Decision Records (ADRs)

For significant architectural decisions, I would maintain lightweight ADRs documenting:

- The problem and context
- The options considered
- The chosen approach and rationale
- The trade-offs and consequences
- The date and decision status

For example, a decision to use Azure Service Bus instead of synchronous HTTP communication for a particular workflow should explain why asynchronous messaging is needed, along with its implications for eventual consistency, retries, and observability.

ADRs prevent teams from repeatedly debating settled decisions and help new developers understand why the architecture exists.

### 4. Establish a governance and review process

Automation handles many repeatable checks, but architectural judgment still requires people.

I would introduce a lightweight governance process that scales with the risk and complexity of the change.

| Mechanism                       | Purpose                                                                   |
| ------------------------------- | ------------------------------------------------------------------------- |
| Pull request reviews            | Verify implementation quality and adherence to standards                  |
| Design reviews                  | Evaluate significant changes before implementation                        |
| Architecture Review Board (ARB) | Review cross-team or high-impact architectural decisions                  |
| Definition of Done              | Ensure testing, security, documentation, and quality requirements are met |
| Periodic architecture reviews   | Identify architectural drift, technical debt, and outdated patterns       |

Not every pull request needs an architect's approval. Routine changes can be reviewed by designated senior developers, while changes affecting shared platforms, security boundaries, data ownership, or cross-service contracts may require architectural review.

I would also establish a clear exception process. If a team cannot follow a standard for a valid reason, the exception should document its justification, risks, compensating controls, approver, and expiry or review date.

### 5. Ensure consistency across multiple projects and teams

In a multi-team organization, merely publishing guidelines is insufficient. I would establish shared engineering practices and make compliance visible.

- **Shared engineering assets:** Maintain reusable NuGet packages, project templates, CI/CD pipeline templates, and analyzer configurations.
- **Architecture community of practice:** Conduct regular discussions among architects, technical leads, and senior developers to align approaches and share lessons.
- **Developer enablement:** Provide documentation, sample implementations, workshops, and mentoring.
- **Architecture documentation:** Maintain system context diagrams, dependency diagrams, API contracts, and ownership information.
- **Continuous improvement:** Review recurring defects, security findings, production incidents, and code-quality trends to improve the standards.

For example, if multiple teams independently implement exception handling differently, I would create an approved reusable implementation or package and a reference example, rather than repeatedly correcting the same issue in individual pull requests.

### 6. Measure compliance and effectiveness

I would track a small set of meaningful engineering metrics.

| Metric                                     | What it tells us                                                       |
| ------------------------------------------ | ---------------------------------------------------------------------- |
| Build and quality-gate failure rate        | Whether changes frequently violate automated standards                 |
| Critical security findings                 | Whether significant security risks remain unresolved                   |
| Architecture-rule violations               | Whether projects are drifting from approved designs                    |
| Production defect and change-failure rates | Whether engineering practices are producing reliable software          |
| Technical debt trends                      | Whether maintainability is improving or deteriorating                  |
| Exception count and age                    | Whether standards need improvement or exceptions have become permanent |

I would avoid using code coverage or code-quality scores as the sole measure of engineering quality. Metrics should help teams improve, not encourage them to optimize numbers at the expense of maintainability.

### 7. How would I implement this in practice?

I would roll it out in phases rather than introduce every control at once.

1. **Assess the current state**

   Review existing codebases, architecture diagrams, build pipelines, recurring defects, and security gaps.
2. **Define the engineering standards**

   Agree on mandatory rules, recommended practices, approved technology choices, and exception criteria.
3. **Build the golden path**

   Provide standard templates, shared libraries, analyzer configurations, and reusable pipeline components.
4. **Automate enforcement**

   Integrate code analysis, tests, dependency checks, architecture tests, and branch protection into CI/CD.
5. **Pilot with selected teams**

   Validate the standards on a representative project, measure developer friction, and refine the controls.
6. **Roll out and continuously improve**

   Extend the approach across projects, monitor compliance, address exceptions, and review standards as technologies and business needs evolve.

### 8. Interview-ready answer

Here is how I would answer this in a .NET Technical Architect interview.

As a Technical Architect, I would ensure coding and architecture standards are followed through a combination of **standardization, automation, governance, and continuous improvement**.

First, I would establish clear engineering standards covering .NET coding conventions, SOLID principles, API design, security, testing, error handling, logging, and architectural patterns. I would distinguish mandatory rules from recommended practices.

Second, I would automate compliance wherever possible. For .NET projects, I would use shared `.editorconfig` files, Roslyn analyzers, code-quality tools such as SonarQube, dependency vulnerability scanning, and CI/CD quality gates. I would also configure branch protection and mandatory pull request reviews.

Third, I would enforce architectural boundaries through standard project templates, reusable libraries, reference architectures, and automated architecture tests. For example, I could enforce that the Domain layer must not depend on Infrastructure, or that modules must not have circular dependencies.

Fourth, I would establish an architecture review process for significant design changes. I would use Architecture Decision Records to document important decisions and maintain an explicit exception process for cases where a standard cannot reasonably be followed.

Finally, I would measure compliance through architecture violations, security findings, production defects, and technical debt trends. I would also conduct periodic architecture reviews and mentor technical leads to ensure consistency across teams.

My objective would be to make the compliant approach the easiest approach for developers, while maintaining enough flexibility to accommodate legitimate project-specific requirements.

### 9. Likely follow-up questions

Prepare for these questions as well:

- How would you enforce coding standards automatically in an Azure DevOps pipeline?
- What is the difference between a coding standard and an architectural principle?
- How would you detect architectural violations in a large .NET solution?
- What would you do if a senior developer disagreed with your architectural decision?
- How would you manage technical debt across several projects?
- How would you ensure standards are followed in legacy applications?
- How would you prevent teams from introducing unapproved NuGet packages?

**Architect's key message:** Don't depend on documentation and discipline alone. Define standards, encode enforceable rules into tooling and pipelines, use human reviews for decisions that require judgment, and continuously measure and improve the results.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="http-502-vs-503--interview-explanation"></a>

## HTTP 502 vs 503 — Interview Explanation

Both **502 Bad Gateway** and **503 Service Unavailable** are HTTP 5xx status codes, meaning the server encountered a problem while trying to fulfil a request. However, they indicate different problems.

### 1. What is 502 Bad Gateway?

**502 means a server acting as a gateway or proxy received an invalid response from an upstream server.**

In simple terms, your request reaches an intermediary server, but the response it receives from the next server is invalid or unusable.

#### Example in a .NET microservices architecture

Imagine this request flow:

![Angular client request through an API gateway to an ASP.NET Core API with a malformed response](../assets/images/xceedence-angular-api-gateway-malformed-response.png)

Possible causes include:

- The upstream server returns an invalid HTTP response.
- A proxy cannot establish a valid connection to the upstream server.
- A TLS handshake or protocol mismatch prevents a valid upstream response.
- An upstream server or connection is terminated unexpectedly.

**Architect's perspective:** Investigate the gateway or reverse-proxy logs, upstream health, connection failures, TLS configuration, and application logs.

### 2. What is 503 Service Unavailable?

**503 means the server is currently unable to handle the request.** This is often temporary, for example because of overload or maintenance.

#### Example

Your ASP.NET Core API is deployed behind a load balancer. During a traffic spike, all API instances become overloaded or unhealthy. The load balancer or server may return `503 Service Unavailable`.

Possible causes include:

- The server is overloaded and cannot accept more requests.
- The application is undergoing maintenance.
- All backend instances are unhealthy or unavailable.
- An application or hosting platform deliberately rejects requests because a dependency or capacity limit prevents it from serving them.

A `503` response may include a `Retry-After` header indicating when the client should try again.

### 3. Key differences

| Aspect              | 502 Bad Gateway                                 | 503 Service Unavailable                              |
| ------------------- | ----------------------------------------------- | ---------------------------------------------------- |
| Meaning             | Gateway received an invalid upstream response   | Server is currently unable to handle the request     |
| Typical issue       | Upstream communication or response failure      | Overload, maintenance, or unavailable capacity       |
| Example             | Proxy receives a malformed response from an API | All API instances are overloaded                     |
| First investigation | Proxy logs, upstream responses, connections     | Server health, capacity, deployment and dependencies |
| Retry               | May succeed after an upstream issue clears      | May succeed after capacity or availability recovers  |

One important nuance: the status code alone does not establish the root cause. For example, an unavailable upstream can lead a proxy to return `502` or `503`, depending on the failure and the proxy's behavior.

### 4. What about 504 Gateway Timeout?

This is a common follow-up interview question.

- **502:** The gateway received an invalid response or encountered an upstream communication failure.
- **503:** The server cannot currently handle the request.
- **504:** The gateway did not receive a timely response from the upstream server.

For example, if an API gateway calls a .NET service and the service takes longer than the configured upstream timeout, the gateway may return `504 Gateway Timeout`.

### 5. As a Technical Architect, how would you troubleshoot these errors?

I would follow a systematic approach:

1. **Identify where the response originated:** CDN, load balancer, API gateway, reverse proxy, or ASP.NET Core application.
2. **Correlate logs:** Use a correlation or trace ID to follow the request across services.
3. **Check service health:** Review instance health, restarts, resource consumption, and deployment status.
4. **Investigate dependencies:** Check database connections, downstream APIs, messaging systems, and connection pools.
5. **Review timeouts and capacity:** Examine proxy timeouts, thread-pool starvation, request queues, and resource limits.
6. **Apply the appropriate fix:** Restore unhealthy instances, resolve connectivity issues, scale capacity, or correct timeout configuration.

Retries should be bounded, use backoff and jitter, and be limited to appropriate operations. Blindly retrying every failed request can amplify an outage.

**Interview takeaway:** A `502` generally points you toward an upstream communication or response problem; a `503` points you toward temporary unavailability. A `504` indicates that the gateway timed out waiting for its upstream.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## 503 means service unavailable. Then does that mean that the server itself is down? If that's the case, who is sending the 503 service unavailable error code?

Excellent question. This is exactly the kind of distinction a Technical Architect should understand.

**No, a **`503 Service Unavailable`** does not necessarily mean the server itself is down.** It means the component that returned the HTTP response is unable or unwilling to handle the request at that moment.

The key question is: **Which component is returning the 503?**

### 1. Scenario A: The application server is running, but the application is overloaded

Suppose your .NET application is hosted on a server.

![HTTP 503 Service Unavailable returned by a running ASP.NET Core server](../assets/images/xceedence-http-503-service-unavailable.png)

The server is running, but perhaps the application is undergoing maintenance, has reached a capacity limit, or deliberately rejects requests.

In this case, the **web server or application itself sends the 503 response**.

For example, an ASP.NET Core application can explicitly return a 503:

```csharp
return StatusCode(StatusCodes.Status503ServiceUnavailable);
```

This is just an illustrative example; applications should return 503 only when the service genuinely cannot handle the request.

### 2. Scenario B: The application server is completely down

Now suppose your .NET application has crashed, and the server hosting it is still running.

A reverse proxy such as Nginx or a load balancer might sit in front of it.

![Load balancer returns HTTP 503 when the .NET application server is unavailable](../assets/images/xceedence-load-balancer-503.png)

Here, the .NET application cannot send anything because it is down. The **load balancer or reverse proxy sends the 503** because it has no available backend to serve the request.

Notice the distinction: the application server is down, but the load balancer is still alive and able to return an HTTP response.

### 3. What if the entire server is down?

Suppose both the application and the web server are unreachable, and there is no functioning proxy or load balancer available to respond.

In that case, the client typically receives a connection error or timeout, **not an HTTP 503**, because no HTTP response was received.

| Situation                                          | What the client typically observes |
| -------------------------------------------------- | ---------------------------------- |
| Application deliberately returns 503               | HTTP 503                           |
| Proxy has no healthy backend servers               | HTTP 503 is common                 |
| Proxy receives an invalid upstream response        | HTTP 502 is common                 |
| Proxy waits too long for an upstream response      | HTTP 504 is common                 |
| Server is unreachable and no intermediary responds | Connection failure or timeout      |

These are typical outcomes, not absolute rules; infrastructure configuration determines the exact response.

### 4. The architectural principle to remember

In a distributed system, the component returning the HTTP status code does not necessarily have to be the component experiencing the failure.

For example, in a typical enterprise architecture:

`Angular → API Gateway → Load Balancer → .NET API → Database`

A `503` could originate from the API gateway, load balancer, web server, or .NET API itself, depending on where the request fails and how the infrastructure is configured.

**Interview-ready answer:**

> A 503 does not necessarily mean that the server is down. It means the component returning the HTTP response cannot currently handle the request. If the application is overloaded, the application or web server may return 503. If the application server is down but the load balancer is healthy, the load balancer may return 503 because no healthy backend instances are available. If no component capable of returning an HTTP response is reachable, the client generally experiences a connection failure or timeout instead.

\- **Application server:** The process/runtime that executes your application code and business logic. For example, your ASP.NET Core application running on the .NET runtime.

\- **Web server:** The component that accepts HTTP requests and sends HTTP responses. Examples include **IIS** and **Nginx**.

**In a .NET application:**

- IIS can act as the web server and forward requests to your ASP.NET Core application.
- ASP.NET Core can also host its own web server, **Kestrel**, without IIS.

So, these are logical roles, not necessarily separate physical machines. IIS and your .NET application might run on the same server, and Kestrel can handle HTTP requests directly.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## What is a Reverse Proxy? What is Nginx?

A **reverse proxy** is a server that sits between clients and your backend servers. It receives incoming requests and forwards them to the appropriate backend.

**Nginx** (pronounced *Engine-X*) is a web server that can also act as a reverse proxy, load balancer, and HTTP cache.

### 1. How does it work?

Imagine you have an Angular application and a .NET Web API.

![Nginx reverse proxy routing an HTTP request between a browser, Angular frontend, and .NET Web API](../assets/images/xceedence-nginx-angular-dotnet-request-flow.png)

For example:

- `https://myapp.com/` → Nginx serves the Angular application.
- `https://myapp.com/api/orders` → Nginx forwards the request to the .NET API.

The browser communicates with Nginx, while Nginx communicates with the backend on the browser's behalf.

### 2. What purpose does a reverse proxy serve?

| Purpose              | Explanation                                                                                    |
| -------------------- | ---------------------------------------------------------------------------------------------- |
| Load balancing       | Distributes requests across multiple .NET API instances                                        |
| Security             | Hides backend addresses and can restrict direct access to them                                 |
| HTTPS termination    | Handles TLS certificates and HTTPS connections                                                 |
| Routing              | Routes requests to different applications or services                                          |
| Performance          | Can cache suitable responses and serve static files efficiently                                |
| Resilience           | Can stop routing traffic to unhealthy instances when configured with appropriate health checks |
| Centralized controls | Can apply request-size limits, rate limits, and other gateway controls                         |

A reverse proxy is especially useful when you have multiple backend services or need centralized traffic management.

### 3. What if we don't use a reverse proxy?

You can absolutely run an application without one.

![Browser directly accessing a .NET API through Kestrel without a reverse proxy](../assets/images/xceedence-without-reverse-proxy.png)

This works well for development, small applications, or deployments where another infrastructure component already handles traffic management.

However, you may need to implement or configure elsewhere the capabilities that a reverse proxy would otherwise provide, such as load balancing, TLS termination, centralized routing, and traffic filtering.

**Important for your .NET Architect interview:** IIS can act as a reverse proxy in front of Kestrel, so Nginx is not mandatory. Similarly, a cloud load balancer or API gateway may already provide the required capabilities.

The architectural decision is not simply *“Should we use Nginx?”* but rather *“Which component should own traffic routing, TLS termination, load balancing, and edge security in our deployment?”*

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Constructor vs builder vs factory
Constructor creates an object, then why do we need factory or builder?

The key distinction is this: **a constructor creates an object, a factory decides how to create an object, and a builder helps construct a complex object step by step.**

You're right to question why we need the other two if a constructor already creates objects. The answer is that constructors work very well for simple object creation, but creation can become complicated as an application grows.

### 1. Constructor vs Factory vs Builder

Imagine you're developing an e-commerce application.

**Constructor — create an object**

You know the exact type and the required values.

```csharp
var product = new Product("Laptop", 50000);
```

Best for straightforward object creation.

**Factory — decide what to create**

The creation logic chooses the appropriate concrete type or encapsulates complicated creation.

```csharp
var payment = PaymentFactory.Create("UPI");
```

Useful when the type or creation process varies.

**Builder — assemble a complex object**

Configure multiple optional properties and components in stages.

```csharp
var order = new OrderBuilder()
    .WithCustomer(customer)
    .AddItem(product, 2)
    .WithCoupon("SAVE10")
    .Build();
```

Useful when an object has many optional settings or construction steps.

### 2. Why isn't a constructor enough?

Consider payment processing. Your application supports UPI, credit cards, and bank transfers.

You could write:

```csharp
var payment = new Payment("UPI");
```

But suppose each payment type requires a different implementation, dependencies, and validation rules.

You might end up writing:

```csharp
IPayment payment;

if (paymentType == "UPI")
{
    payment = new UpiPayment(/* dependencies */);
}
else if (paymentType == "Card")
{
    payment = new CardPayment(/* dependencies */);
}
else
{
    payment = new BankTransferPayment(/* dependencies */);
}

Now imagine this selection logic is repeated across ten services. Adding a new payment method means changing multiple places.

A factory centralizes the decision:

```
```csharp
public interface IPayment
{
    Task ProcessAsync();
}

public class PaymentFactory
{
    public IPayment Create(string type)
    {
        return type switch
        {
            "UPI" => new UpiPayment(),
            "Card" => new CardPayment(),
            "Bank" => new BankTransferPayment(),
            _ => throw new ArgumentException(
                "Unsupported payment type")
        };
    }
}
```

Consumers simply request an `IPayment` from the factory instead of knowing which concrete class to instantiate.

The important point is that **the factory doesn't replace constructors; it uses constructors internally while hiding the creation decision from the consumer.**

### 3. Why do we need a Builder if we have a constructor?

Consider creating a report with many configuration options.

A constructor might become:

```csharp
var report = new Report(
    title, format, includeCharts,
    includeSummary, pageSize,
    orientation, watermark, footer);
```

This is difficult to read. You might not even know what each Boolean represents.

With a builder:

```csharp
var report = new ReportBuilder()
    .WithTitle("Sales Report")
    .WithFormat("PDF")
    .IncludeCharts()
    .IncludeSummary()
    .WithOrientation("Landscape")
    .Build();
```

The builder makes the configuration readable and can validate the complete configuration before creating the report.

#### What happens internally?

The builder collects the configuration and eventually invokes the constructor:

```csharp
public Report Build()
{
    Validate();

    return new Report(
        _title,
        _format,
        _includeCharts,
        _includeSummary,
        _orientation);
}
```

Again, **the builder doesn't eliminate the constructor. It provides a better way to prepare the data before calling it.**

### 4. How do I decide which one to use?

| Situation                                                                  | Preferred approach                                               |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Simple object with a few required values                                   | Constructor                                                      |
| Creation depends on runtime conditions or concrete type selection          | Factory                                                          |
| Complex object with many optional settings or construction steps           | Builder                                                          |
| Object creation requires external services such as repositories or clients | Usually dependency injection, optionally combined with a factory |
| Complex creation requires both choosing a type and configuring it          | Factory and builder can be combined                              |

### 5. What should you know as a .NET Technical Architect?

There is one important distinction: these are not competing alternatives.

- A **constructor** is a language feature that initializes an instance.
- A **factory** is a design pattern that encapsulates object creation.
- A **builder** is a design pattern that manages complex object construction.
- **Dependency injection (DI)** manages how dependencies are supplied and, through its container, how registered services are created and their lifetimes managed.

For example, in ASP.NET Core, you generally shouldn't create a database repository manually inside a factory if DI can supply it appropriately. Instead, register the dependencies and let DI manage them.

**Interview-ready summary:**

> I use constructors for simple, predictable object creation. I introduce factories when creation logic or concrete type selection needs to be centralized, and builders when constructing a complex object involves multiple configuration steps or optional parameters. All three approaches ultimately work with constructors; they solve different problems and should be introduced only when they improve clarity, maintainability, or flexibility.


<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Does Azure Service Bus use a pull or push architecture?

**Azure Service Bus primarily uses a pull-based consumption model, but it can appear push-based when you use Azure Functions or other event-driven integrations.**

The important distinction is between how messages are stored in Service Bus and how consumers receive them.

<a id="1-how-does-it-work-1"></a>
### 1. How does it work?

Imagine a .NET Order Service publishes an order-created message to an Azure Service Bus queue.

![Azure Service Bus queue flow from an Order Service producer to a .NET background worker consumer](../assets/images/xceedence-service-bus-queue-flow.png)

A .NET consumer can use `ServiceBusProcessor` from the Azure.Messaging.ServiceBus SDK. The processor invokes a message handler when messages are received.

Although your application code looks event-driven, the underlying consumer uses an AMQP connection and the Service Bus messaging protocol to receive messages. This is not the same as a server making an arbitrary HTTP callback to your application for every message.

### 2. Why does it sometimes look like push?

With Azure Functions, you can write:

```csharp
[Function("ProcessOrder")]
public async Task Run(
    [ServiceBusTrigger("orders", Connection = "ServiceBusConnection")]
    ServiceBusReceivedMessage message)
{
    // Process the order
}
```

You don't explicitly call `ReceiveMessageAsync()`. Azure Functions manages the listener and invokes your function when a message is available.

So, from the developer's perspective, it looks like push. Internally, the trigger uses a message receiver to consume messages from Service Bus.

### 3. Interview-ready answer

> Azure Service Bus is a broker-based messaging system. Consumers receive messages from the broker using pull or receive-based consumption mechanisms. With the .NET SDK's `ServiceBusProcessor` or an Azure Functions trigger, message handling is event-driven, so it can appear push-based at the application-code level. However, Service Bus is not simply an HTTP push service that calls a consumer endpoint for each message.

**Architect's tip:** Distinguish the broker's delivery mechanism from the programming model exposed by the SDK.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## How does Microservice A communicate with Microservice B?

In a microservices architecture, one service communicates with another primarily in **two ways: synchronous communication and asynchronous messaging**.

The choice depends on whether Service A needs an immediate response from Service B or can continue processing independently.

<a id="1-synchronous-communication--http--rest"></a>

### 1. Synchronous communication — HTTP / REST

Service A directly calls Service B's API and waits for a response.

Example: an Order Service calls a Payment Service to process a payment.

![Synchronous HTTP flow between an Order Service and a Payment Service](../assets/images/xceedence-sync-http-microservice-flow.png)

In .NET, Service A might call Service B using `HttpClient`:

```csharp
var response = await httpClient.PostAsJsonAsync(
    "https://payment-service/api/payments",
    paymentRequest);

response.EnsureSuccessStatusCode();
```

In production, use a configured `HttpClient` via `IHttpClientFactory`, with appropriate timeouts, authentication, and resilience policies.

**Advantages:** Immediate response, straightforward request-response flow.

**Disadvantages:** Service A depends on Service B being reachable and responding within an acceptable time.

<a id="2-asynchronous-communication--message-broker"></a>

### 2. Asynchronous communication — Message broker

Instead of calling Service B directly, Service A publishes a message to a broker such as Azure Service Bus. Service B consumes that message and processes it independently.

Example: an Order Service publishes `OrderCreated`, and an Inventory Service consumes it to reserve stock.

![Asynchronous Azure Service Bus flow from an Order Service to an Inventory Service](../assets/images/xceedence-async-service-bus-microservice-flow.png)

Service A doesn't need to wait for Service B to finish. The broker stores the message until a consumer receives it, subject to the configured delivery and retention policies.

**Advantages:** Loose coupling, buffering during traffic spikes, and improved resilience to temporary consumer outages.

**Disadvantages:** Processing may happen later, failures require retry and dead-letter handling, and the system must account for eventual consistency.

### 3. Which approach should an architect choose?

| Requirement                                          | Recommended approach                                     |
| ---------------------------------------------------- | -------------------------------------------------------- |
| Service A needs an immediate result from B           | Synchronous HTTP/REST                                    |
| Service A needs to notify B about an event           | Asynchronous messaging                                   |
| Multiple services need to react to the same event    | Publish/subscribe using a Service Bus topic              |
| Service B may be temporarily unavailable             | Messaging with durable queues and retries                |
| A long-running operation should not block the caller | Asynchronous messaging with status tracking or callbacks |

### 4. How does Service A know where Service B is?

In enterprise environments, Service A should not necessarily hardcode Service B's IP address.

Common options include:

- **Service discovery:** Resolve service instances dynamically.
- **DNS and internal service URLs:** For example, `http://payment-service`.
- **API gateway:** Route external client requests to appropriate services.
- **Configuration and platform networking:** Use configured endpoints, internal DNS, and platform-managed routing.

For example, in Azure, services might be addressed through internal DNS, Container Apps, Kubernetes services, or other platform-specific networking mechanisms.

### 5. What about authentication between services?

Service A must not automatically be trusted just because it is another microservice.

For synchronous calls, it can use OAuth 2.0 access tokens or managed identities where supported. For asynchronous messaging, the services authenticate to Azure Service Bus and receive appropriate queue/topic permissions.

### Interview-ready answer

> Microservices communicate through synchronous protocols such as HTTP/REST or through asynchronous messaging using a broker such as Azure Service Bus.
>
> I choose synchronous communication when the caller requires an immediate response, and asynchronous messaging when I want loose coupling, independent processing, and better tolerance of temporary service outages.
>
> As an architect, I also consider service discovery, authentication, timeouts, retries, idempotency, observability, and failure handling. I avoid unnecessary synchronous service chains because they increase latency and propagate failures across the system.

**Key principle:** Use synchronous calls for request-response needs and asynchronous messaging for decoupled workflows and event-driven communication.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Interview Question: How do you prevent accidental upgrades to paid or commercially licensed NuGet packages?

As a .NET Technical Architect, I would implement **preventive controls at the package-management, code-review, and CI/CD levels**, rather than relying on developers to remember licensing restrictions.

Suppose a third-party NuGet package is free through version 12, but version 13 requires a commercial license. A developer accidentally upgrades to version 13, and the change gets merged.

I would protect against this using multiple layers.

### 1. Pin approved package versions

Use centrally managed package versions through `Directory.Packages.props` so that package versions are controlled consistently across projects.

```xml
<Project>
  <ItemGroup>
    <PackageVersion Include="Contoso.Library"
                    Version="12.4.0" />
  </ItemGroup>
</Project>
```

Projects then reference the package without independently specifying its version:

```xml
<PackageReference Include="Contoso.Library" />
```

This makes version management centralized and easier to review.

**Important:** Central Package Management alone does not prevent a developer from changing the central version to 13.0.0. Additional controls are needed.

### 2. Add automated license-compliance checks to CI/CD

I would integrate a software composition analysis (SCA) or license-compliance tool into the build pipeline.

The pipeline should:

- Identify all direct and transitive NuGet dependencies.
- Check their licenses against the organization's approved-license policy.
- Fail the build if a package introduces a prohibited license or an unapproved commercial dependency.
- Generate a dependency and license report for auditing.

Tools such as Mend, Black Duck, FOSSA, and other SCA solutions can support these controls. The exact license-detection capabilities depend on the tool and package metadata.

For this example, if version 13 introduces a prohibited commercial license, the pipeline must fail before the release can proceed.

### 3. Enforce an approved package allowlist

For critical dependencies, maintain a centrally approved list of packages and versions.

For example:

| Package            | Approved version              | License status         |
| ------------------ | ----------------------------- | ---------------------- |
| Contoso.Library    | 12.4.0                        | Approved               |
| Newtonsoft.Json    | Organization-approved version | Approved               |
| Unreviewed package | Any                           | Blocked pending review |

The pipeline or dependency governance tool should compare the resolved dependency graph against the approved policy.

For packages with strict version restrictions, I would also implement an explicit rule that blocks versions greater than 12 until the newer versions are reviewed and approved.

This is stronger than merely pinning a version because it also prevents an accidental change to the centrally managed version.

### 4. Protect the deployment pipeline

Even if a developer bypasses local checks, the production deployment pipeline should independently enforce compliance.

![License validation flow from a developer package change through pull request checks to production deployment](../assets/images/xceedence-license-validation-flow.png)

I would also ensure that production deployment consumes the **same validated build artifact**, rather than rebuilding from potentially different dependencies.

### 5. How do you handle transitive dependencies?

A developer might not explicitly upgrade the package. Another package could introduce version 13 as a transitive dependency.

Therefore, I would inspect the resolved dependency graph, not just the direct `PackageReference` entries.

For NuGet, I would use:

- `Directory.Packages.props` for centralized version management.
- `packages.lock.json` and locked restore mode to control dependency resolution.
- SCA scanning to inspect direct and transitive dependencies.
- Protected pipeline policies to reject unapproved versions and licenses.

Lock files improve reproducibility, but they do not independently establish that a package is legally approved.

### 6. What if the package has a license change but the version is still allowed?

This is an important edge case. A package's license terms can change between releases, and package metadata may not always accurately reflect the applicable license.

I would therefore use **both version policies and license policies**. For high-risk dependencies, I would maintain an approved package/version/license record and require review when the package's license metadata, licensing terms, or commercial requirements change.

I would also generate a Software Bill of Materials (SBOM) for released artifacts to support traceability and compliance audits.

<a id="interview-ready-answer-1"></a>
### Interview-ready answer

> I would use a defense-in-depth approach. First, I would centrally manage NuGet versions using `Directory.Packages.props` and use lock files for reproducible restores. Second, I would enforce an approved package and version policy, including restrictions on versions that require commercial licenses.
>
> Third, I would integrate software composition analysis and license compliance checks into pull request validation and CI/CD. These checks would inspect both direct and transitive dependencies and fail the build if an unapproved package or license is detected.
>
> Finally, I would protect production deployment so that only validated artifacts can be released, maintain an SBOM, and establish an exception process for licensing approval.
>
> My objective is to make it technically impossible for an unapproved dependency to reach production through the normal deployment process, rather than relying solely on developer awareness or code reviews.

**Architect's key takeaway:** Version pinning prevents accidental version drift; license scanning detects licensing risks; protected pipelines prevent non-compliant artifacts from reaching production. You need all three because none is sufficient on its own.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Session Storage vs Local Storage vs Cookies

All three are ways to store data in a browser, but they differ in **lifetime, accessibility, and how data is sent to the server**.

### 1. Quick comparison

| Feature                                | `sessionStorage`                          | `localStorage`                            | Cookies                                            |
| -------------------------------------- | ----------------------------------------- | ----------------------------------------- | -------------------------------------------------- |
| Lifetime                               | Until the browser tab's page session ends | Until explicitly removed or cleared       | Configurable expiry; can also be session cookies   |
| Scope                                  | Origin + individual tab session           | Origin, shared across tabs                | Domain/path-based scope                            |
| Capacity                               | Typically around 5 MB                     | Typically around 5 MB                     | Usually around 4 KB per cookie                     |
| Sent automatically with HTTP requests? | No                                        | No                                        | Yes, when domain/path and other cookie rules match |
| JavaScript access                      | Yes                                       | Yes                                       | Usually yes, unless `HttpOnly`                     |
| Common use                             | Temporary tab-specific state              | Persistent preferences or cached UI state | Server-managed sessions and authentication cookies |

Limits vary by browser, and storage can be cleared or evicted.

### 2. Simple examples

Imagine your Angular application has a login page and a dashboard.

**Session Storage**

Store a multi-step form's temporary state. If the user closes that tab, the state normally disappears.

```javascript
sessionStorage.setItem("step", "2");
```

**Local Storage**

Store the user's theme preference so it remains available across browser sessions.

```javascript
localStorage.setItem("theme", "dark");
```

**Cookies**

Store a server-managed session identifier that the browser automatically sends with matching HTTP requests.

```http
Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Lax
```

### 3. What is a server-side session?

A **session** often means data stored on the server that is associated with a user through a session ID.

For example:

1. User logs in.
2. Server creates a session and stores the user's session data.
3. Server sends a session ID to the browser in a cookie.
4. The browser sends that cookie with subsequent requests.
5. The server uses the ID to find the associated session.

![Browser stores a session ID cookie and the web server retrieves server-side session data](../assets/images/xceedence-browser-server-session-flow.png)

The cookie contains the identifier, not necessarily the actual session data.

In ASP.NET Core, session state can be configured using `AddSession()` and `UseSession()`, with a backing store such as distributed cache for multi-instance deployments.

<a id="4-which-should-you-use-in-an-angular--net-application"></a>

### 4. Which should you use in an Angular + .NET application?

| Requirement                           | Recommended approach                                                             |
| ------------------------------------- | -------------------------------------------------------------------------------- |
| Theme, language, UI preferences       | `localStorage`                                                                   |
| Temporary form state for one tab      | `sessionStorage`                                                                 |
| Server-managed login session          | Secure, `HttpOnly` cookie                                                        |
| Authentication using an OIDC provider | Follow the provider's recommended token/session architecture                     |
| Sensitive business data               | Keep authoritative data on the server; expose only authorized data to the client |

#### Important security consideration

Never assume that browser storage is secure simply because it is not sent automatically to the server.

- **Local storage and session storage:** JavaScript can read them, so an XSS vulnerability can expose their contents.
- **Cookies:** `HttpOnly` prevents JavaScript from reading the cookie, while `Secure` restricts transmission to HTTPS. `SameSite` helps mitigate certain CSRF attacks, but cookie-based authentication still requires appropriate CSRF protection.

For an Angular application using a .NET API, I would avoid storing long-lived sensitive authentication tokens in `localStorage` unless the security architecture explicitly justifies it.

**Interview takeaway:** `localStorage` persists browser-side data, `sessionStorage` keeps tab-specific data for a page session, cookies are useful for browser-server communication, and server-side sessions keep session data on the server.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## What protocol does Azure Service Bus use? Explain AMQP in simple language. How does AMQP compare against HTTP protocol?

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Azure Service Bus: AMQP vs HTTP

**Azure Service Bus primarily uses AMQP 1.0 for messaging, and it also supports HTTP-based access through its REST API.** The Azure SDK for .NET commonly uses AMQP over TCP for sending and receiving messages.

### 1. What is AMQP in simple language?

AMQP stands for **Advanced Message Queuing Protocol**. It is a network protocol specifically designed for reliable communication between messaging clients and message brokers.

Imagine a courier service:

- Your application is the sender.
- Azure Service Bus is the courier hub.
- Another application is the recipient.
- AMQP defines how the sender and broker communicate to submit, receive, settle, and manage messages.

Instead of implementing messaging mechanics yourself, AMQP provides a standardized way for clients to communicate with a message broker.

![Order Service sending an OrderCreated message over AMQP 1.0 to Azure Service Bus](../assets/images/xceedence-amqp-service-bus-flow.png)

AMQP isn't the queue itself, nor is it the message broker. It is the **protocol that defines how the client communicates with the broker**.

### 2. How does AMQP compare with HTTP?

Think of HTTP as a general-purpose protocol for web communication, while AMQP is designed around messaging operations and broker interactions.

### 3. AMQP vs HTTP: Key differences

| Feature                | AMQP 1.0                                                                      | HTTP                                                                 |
| ---------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Primary purpose        | Messaging between clients and brokers                                         | General-purpose web communication                                    |
| Communication model    | Supports messaging transfers, acknowledgements, and flow control              | Typically request-response                                           |
| Connection             | Maintains a connection for ongoing messaging                                  | HTTP can also reuse persistent connections                           |
| Protocol format        | Binary framing                                                                | Text-based HTTP/1.1 headers; HTTP/2 and HTTP/3 use binary framing    |
| Messaging features     | Supports sender/receiver links, message settlement, and delivery flow control | Messaging semantics must be implemented at the application/API level |
| Efficiency             | Well-suited to sustained messaging workloads                                  | Well-suited to web APIs and occasional requests                      |
| Firewall compatibility | Native AMQP commonly uses TCP port 5671                                       | HTTPS commonly uses TCP port 443                                     |
| Azure Service Bus      | Primary messaging protocol                                                    | Supported through the Service Bus REST API                           |


One important nuance: HTTP is not inherently inefficient. HTTP/2 and HTTP/3 support efficient connections too. AMQP's main advantage for Service Bus is that its protocol is designed around messaging operations rather than requiring each operation to be modeled as a separate web API request.

### 4. What does HTTP communication look like?

For a normal HTTP API call, the client sends a request and receives a response.

Request

Client sends GET request

Give feedback

For messaging over AMQP, the client establishes a connection, creates a sender or receiver link, and exchanges messages using AMQP's messaging operations. The connection can remain open for continued communication instead of setting up a new connection for each message.

AMQP also supports message settlement, which lets the receiver communicate whether a delivery was accepted or rejected. In Azure Service Bus, this integrates with broker behavior such as removing an accepted message or making an abandoned message available for redelivery.

### 5. Can Azure Service Bus use HTTP instead of AMQP?

Yes. Azure Service Bus supports both AMQP 1.0 and HTTP/REST. Microsoft's supported .NET SDK uses AMQP for messaging by default, while HTTP is also used for REST operations and certain management operations. 


If the network firewall blocks native AMQP ports, you can use **AMQP over WebSockets**, which tunnels AMQP through TCP port 443. It retains AMQP messaging semantics while improving compatibility with networks that permit HTTPS traffic. 


### 6. Interview-ready answer

> Azure Service Bus primarily uses AMQP 1.0, a standardized binary protocol designed for reliable messaging between clients and brokers.
>
> Unlike HTTP, which is commonly used for request-response APIs, AMQP provides messaging-specific capabilities such as sender and receiver links, flow control, message settlement, and efficient communication over persistent connections.
>
> Azure Service Bus also supports HTTP/REST. However, for continuous messaging workloads in .NET applications, I would generally use the supported Azure Service Bus SDK with AMQP. If the environment blocks native AMQP ports, I would consider AMQP over WebSockets on port 443.

**Remember:** HTTP is primarily a general-purpose web communication protocol; AMQP is a messaging protocol. Both can carry data, but AMQP provides messaging-specific semantics that make it particularly suitable for broker-based communication.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## What is the difference between a browser's session storage, local storage, and cookies?

The main difference is **how long the data persists, who can access it, and whether it is automatically sent to the server**.

<a id="1-quick-comparison-1"></a>
### 1. Quick comparison

| Feature                       | Session Storage                   | Local Storage                          | Cookies                                       |
| ----------------------------- | --------------------------------- | -------------------------------------- | --------------------------------------------- |
| Lifetime                      | Until the tab's page session ends | Until cleared or removed               | Configurable expiry                           |
| Scope                         | Specific origin and tab session   | Shared across tabs for the same origin | Domain and path-based                         |
| Typical capacity              | Around 5 MB                       | Around 5 MB                            | Around 4 KB per cookie                        |
| Automatically sent to server? | No                                | No                                     | Yes, when applicable                          |
| Accessible by JavaScript?     | Yes                               | Yes                                    | Usually, unless `HttpOnly`                    |
| Common use                    | Temporary form state              | UI preferences                         | Authentication sessions, server communication |

Actual storage limits vary by browser.

<a id="2-simple-examples-1"></a>
### 2. Simple examples

**Session Storage**

Stores temporary data for a particular tab session, such as progress in a multi-step form.

```javascript
sessionStorage.setItem("step", "2");
```

**Local Storage**

Stores data across browser sessions, such as a user's preferred theme.

```javascript
localStorage.setItem("theme", "dark");
```

**Cookies**

Stores small pieces of data that the browser can automatically attach to matching HTTP requests.

```http
Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Lax
```

### 3. How does authentication work with cookies?

For example, in an Angular application backed by ASP.NET Core:

1. The user logs in.
2. The server creates a session and sends a cookie containing a session identifier.
3. The browser automatically sends that cookie with subsequent matching requests.
4. The server uses the identifier to recognize the user.

The session data can remain on the server; the cookie doesn't have to contain the actual user information.

### 4. Which should you use in an Angular application?

- **Session storage:** Temporary, tab-specific state.
- **Local storage:** Non-sensitive preferences, such as theme and language.
- **Cookies:** Server-managed sessions and cookie-based authentication.

**Security rule:** JavaScript can read local and session storage, making stored tokens vulnerable to theft through cross-site scripting (XSS). An `HttpOnly` cookie cannot be read by JavaScript, although cookie-based authentication still requires appropriate CSRF protection.

**Interview takeaway:** Session storage is temporary and tab-specific, local storage persists across sessions, and cookies are particularly useful for browser-server communication because they can be sent automatically with HTTP requests.

**If an attacker steals a valid session cookie, they may be able to impersonate the user.** This is called *session hijacking* or *session theft*.

The solution isn't to stop using cookies, but to protect them and the communication channel.

### 1. How does HTTPS prevent interception?

Without HTTPS, traffic can be transmitted in a way that allows someone monitoring the network to read the session cookie.

With HTTPS, TLS encrypts the communication between the browser and the server.

![HTTPS protects a session cookie from network interception by encrypting browser-to-server traffic](../assets/images/xceedence-https-cookie-protection.png)

HTTPS protects against ordinary network interception, assuming TLS is correctly configured and the attacker cannot compromise either endpoint or the trusted connection.

### 2. What other protections are used?

A secure session cookie typically uses these attributes:

```http
Set-Cookie: sessionId=abc123; Secure; HttpOnly; SameSite=Lax; Path=/
```

| Attribute      | Protection                                                                     |
| -------------- | ------------------------------------------------------------------------------ |
| `Secure`       | Sends the cookie only over HTTPS                                               |
| `HttpOnly`     | Prevents JavaScript from reading the cookie, reducing cookie theft through XSS |
| `SameSite=Lax` | Restricts cookie sending in many cross-site contexts, helping mitigate CSRF    |
| Expiration     | Limits how long the session remains valid                                      |

These attributes address different threats. For example, `HttpOnly` doesn't stop an attacker from using a cookie they have already stolen.

### 3. What if the attacker still steals the cookie?

A stolen, valid session cookie can still be replayed. Additional protections include:

- Short session lifetimes and server-side session revocation.
- Regenerating the session ID after login and privilege changes.
- MFA for authentication and sensitive operations.
- Detecting suspicious activity and requiring reauthentication when appropriate.
- Preventing XSS and CSRF vulnerabilities.

Binding a session rigidly to an IP address is generally not a universal solution because legitimate users' IP addresses can change.

### 4. Architect's takeaway

**A session cookie is effectively a bearer credential: whoever possesses it may be able to use it.** HTTPS protects it in transit, cookie attributes reduce exposure, and session management limits the impact if it is stolen.

No single measure is sufficient; secure session handling requires multiple layers of protection.

------

Banks use multiple layers of security because **a stolen, valid session cookie can allow an attacker to impersonate a user**. No single mechanism eliminates every risk.

1\. **HTTPS/TLS:** Encrypts traffic between the browser and bank, preventing ordinary network observers from reading session cookies. HSTS helps ensure browsers use HTTPS.

2\. **Secure cookies:** Session cookies use `Secure` and `HttpOnly`, often with `SameSite`, to reduce exposure and certain attacks.

3\. **Short-lived sessions:** Sessions expire after inactivity or a maximum duration. The bank can revoke sessions when suspicious activity is detected.

4\. **MFA and transaction verification:** Sensitive actions, such as adding a beneficiary or transferring large sums, may require additional authentication or transaction approval.

5\. **Risk-based monitoring:** The bank can detect unusual devices, locations, behavior, or transaction patterns and require reauthentication or block activity.

6\. **Browser and server security:** Measures against XSS, CSRF, phishing, and session fixation help prevent session theft or misuse.

**Important distinction:** HTTPS prevents an ordinary man-in-the-middle attacker from reading or modifying traffic when TLS is correctly implemented and trusted. However, if malware steals a session cookie from the user's device, or the user is tricked into trusting a malicious certificate, HTTPS alone cannot prevent session hijacking.

**Architect's takeaway:** Banks protect sessions through encrypted transport, secure cookie handling, session lifecycle controls, additional verification for sensitive transactions, and fraud detection.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## What is a session? why or how do some apps maintain a session, while others don't? why do we need a session?

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## 1. What is a session?

A **session is a way for an application to maintain continuity across multiple requests from the same user or client.**

The problem is that HTTP is fundamentally stateless. Each request is independent; the server doesn't automatically remember what happened in previous requests.

Imagine you log in to your banking website. You enter your username, password, and OTP. The server verifies them.

When you subsequently request your account balance, how does the server know that you've already logged in?

A session is one way to maintain that information.

### 2. How does a session work?

![Five-step session authentication flow from login through account balance authorization](../assets/images/xceedence-session-authentication-flow.png)

The session ID acts as a reference to the session maintained by the server. The server can then associate subsequent requests with the authenticated user.

A session may contain information such as the user's identity, authentication status, and session expiry. Authorization should still be checked for each protected operation.

### 3. Why do we need sessions?

Sessions solve several practical problems:

- **Remember authentication:** Users don't have to enter their password for every request.
- **Maintain application state:** Remember a shopping cart, a multi-step form, or a workflow in progress.
- **Manage security:** Expire or revoke a user's session after logout, inactivity, or suspicious activity.
- **Personalize requests:** Associate requests with the correct user and their preferences.

Without some mechanism for maintaining authentication state, a traditional web application would otherwise need the user to prove their identity repeatedly.

### 4. Why do some applications maintain sessions while others don't?

The key distinction is **how the application remembers the user's identity and state**.

| Application type                            | Typical approach                             | How continuity works                                    |
| ------------------------------------------- | -------------------------------------------- | ------------------------------------------------------- |
| Traditional banking website                 | Server-side session + secure cookie          | Server looks up the session                             |
| Traditional server-rendered web application | Session cookie                               | Server maintains user state                             |
| Angular/React + .NET API                    | Cookie session or token-based authentication | Cookie or access token accompanies requests             |
| Public weather/news API                     | Often no user session                        | Each request can be processed independently             |
| Machine-to-machine API                      | Access tokens or other service credentials   | The caller authenticates each request using credentials |

An application doesn't necessarily need a server-side session just because it has users or requires login.

#### Approach A: Server-side session

The server stores the session state and sends the browser an identifier in a cookie.

```text
Browser → Session ID → Server
                         ↓
                   Session store
                         ↓
                   User identity
```

This is useful when the server needs explicit control over session state, expiration, and revocation.

#### Approach B: Token-based authentication

Instead of looking up a server-side session for every request, the client sends an access token, often a signed JWT.

```text
Browser → Access token → API
                           ↓
                    Validate token
                           ↓
                    Identify caller
```

The API validates the token and its claims. This can avoid a central session lookup for authentication, although revocation, authorization, and other application requirements may still need server-side state.

**Important:** A token is not automatically more secure than a session cookie. Both require secure storage, transmission, expiry, and appropriate protection against theft.

### 5. Does every logged-in application have a session?

No. This is an important distinction.

There are three different concepts:

- **Login:** The user has authenticated.
- **Session:** The application maintains state or continuity across requests.
- **Authentication token:** A credential used to establish or prove identity on a request.

A logged-in user might be represented by a server-side session, an access token, or a combination of mechanisms. A stateless API can validate an access token independently on each request without maintaining a traditional server-side session.

<a id="interview-ready-answer-2"></a>
### Interview-ready answer

> A session is a mechanism for maintaining continuity across HTTP requests. Since HTTP is stateless, the server does not automatically remember that a user authenticated in an earlier request.
>
> In a traditional session-based application, the server creates a session after login, stores its state, and sends a session identifier in a secure cookie. The browser sends that cookie on subsequent requests, allowing the server to identify the session.
>
> Some modern applications instead use token-based authentication, where the client sends an access token with each API request. The server validates the token rather than necessarily looking up a traditional session.
>
> As an architect, I choose between these approaches based on security requirements, client type, scalability, revocation needs, and application state—not simply because one approach is newer than the other.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Application Security Summary

The easiest way to understand application security is to separate **how a user proves their identity, how the application remembers that identity, and how access is authorized**. These are related, but they are not the same thing.

For example, cookies and JWTs are not direct alternatives at the same level: a cookie is a browser storage and transport mechanism, whereas a JWT is a token format. A cookie can even carry a JWT.

### 1. Tree of application authentication and session approaches

![Application security authentication categories: session-based, token-based, federated, and machine/service authentication](../assets/images/xceedence-application-security-authentication-tree.png)

These are **architectural categories, not mutually exclusive choices**. A banking application might use federated authentication for sign-in, a server-side session for the browser, and separate service identities for backend calls.

### 2. Detailed tree: where do cookies, sessions, JWTs, and OAuth fit?

This is the hierarchy I would use to organize the concepts for an architecture interview.

**A. How is identity authenticated?**

├── Username/password, passkeys, MFA

├── Federated sign-in

├── OpenID Connect (OIDC)

└── SAML

└── Machine identity

├── Managed identity

├── Client credentials

└── Certificates / workload credentials

**B. How is authentication maintained across requests?**

├── Server-side session

└── Session state stored on server

    └── Session ID commonly carried in a cookie

├── Token-based approach

├── OAuth 2.0 access token

├── JWT access token (one possible format)

└── Opaque access token

└── No persistent user session

└── Public or stateless request processing

**C. Where are credentials stored or transported?**

├── Browser cookies

├── Browser sessionStorage / localStorage

├── In-memory client storage

└── Native app secure storage

**D. How is access controlled?**

├── Role-based access control (RBAC)

├── Claims- or policy-based authorization

├── Attribute-based access control (ABAC)

└── Resource-level authorization / ownership

One critical distinction: OAuth 2.0 is an authorization framework, OIDC adds an identity layer, JWT is a token format, and cookies are a mechanism for storing and transmitting browser data. They occupy different branches because they solve different problems.

### 3. How do real-world applications combine these approaches?

| Application                               | Typical architecture                                                                            |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Traditional server-rendered website       | Form login → server-side session → session cookie                                               |
| Banking website                           | Strong authentication → secure browser session → risk-based checks and transaction verification |
| Angular + ASP.NET Core enterprise app     | OIDC sign-in → cookie/BFF or token-based API access → backend authorization                     |
| Mobile banking app                        | OIDC/OAuth sign-in → access token → secure device storage and API authorization                 |
| Public REST API                           | No user session, or API authentication depending on the endpoint                                |
| Microservice calling another microservice | Workload identity or client credentials → access token → API authorization                      |

These are common patterns, not universal prescriptions. For example, an Angular application can use a Backend-for-Frontend (BFF) architecture where the browser holds a secure session cookie and the BFF manages access tokens server-side.

### 4. The mental model to remember

When evaluating the security architecture of any application, ask these four questions in order:

1. **Authentication:** How does the application establish who the user or service is?
2. **Session and credentials:** How does it maintain or prove that identity on subsequent requests?
3. **Transport and storage:** How are credentials protected in transit and at rest?
4. **Authorization:** What is that identity allowed to do?

This model prevents a common architectural mistake: treating cookies, sessions, JWTs, OAuth, and authorization as competing alternatives when they are actually complementary components of an application's security design.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Running an asp.net web application opens a black console window? does that mean it is a console application? how does it then behave as a web server and accepts http requests without being deployed?

No. **Seeing a black console window does not mean your ASP.NET Core application is a console application in the architectural sense.** It means the application is running as a process attached to a console.

Let's break it down.

### 1. Why does a black console window appear?

When you run an ASP.NET Core application from Visual Studio or the command line, it starts a normal operating-system process.

For example:

```text
dotnet MyWebApp.dll
```

The .NET runtime executes your application inside that process. If the process is attached to a console, you see its logs and diagnostic messages in the black window.

An ASP.NET Core application can be hosted as a console-attached process, a Windows service, a container, or behind IIS.

### 2. How does it accept HTTP requests without being deployed?

**Deployment is not a prerequisite for running a web server.** Deployment means placing an application into an environment for use; the application can run locally during development.

ASP.NET Core commonly uses a built-in web server called **Kestrel**.

When you run your application, the flow looks like this:

![ASP.NET Core application flow through Kestrel to a browser or HTTP client](../assets/images/xceedence-aspnet-kestrel-request-flow.png)

For example, your application might display:

```text
Now listening on: http://localhost:5000
```

This means Kestrel has started listening on that local address and port. Your browser can send requests to it immediately.

No deployment is needed because both the application and web server are running on your development machine.

### 3. Why does an ASP.NET Core project look like a console application?

Consider this code:

```csharp
var builder = WebApplication.CreateBuilder(args);

var app = builder.Build();

app.MapGet("/", () => "Hello World!");

app.Run();
```

It may look like a console program because it starts from `Main` (implicitly generated by top-level statements). But `app.Run()` starts the web application's hosting lifecycle and blocks while the host runs.

Behind the scenes, ASP.NET Core configures Kestrel and the HTTP request pipeline. The application can then receive and process HTTP requests.

### 4. What happens in production?

The same application can be deployed in several ways:

- **Directly using Kestrel:** The application process listens for HTTP requests.
- **Behind IIS:** IIS can act as a reverse proxy and forward requests to Kestrel, or host ASP.NET Core in-process.
- **Inside a container:** Kestrel listens on a container port, which can be exposed through container networking or an ingress/load balancer.

The hosting arrangement changes, but your controllers, endpoints, and business logic can remain largely the same.

**Interview takeaway:** An ASP.NET Core application is an executable process that can host a web server. The console window is just one way to run and observe that process; Kestrel is what enables it to accept HTTP requests.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Explain in short and simple language why do I see a console window while running or debugging the ASP.NET Core application locally

You see the black console window because **your ASP.NET Core application is running as a process, and the console displays its logs and diagnostic messages**.

- When you run the application locally, .NET starts the application process.
- Kestrel, the built-in web server, starts listening for HTTP requests.
- The console displays messages such as the listening URL, errors, and application logs.

**Think of it this way:** The console is the application's dashboard for developers; Kestrel is the web server handling HTTP requests.

You can also run the application without a visible console window, for example through IIS or as a Windows service. The console window is not what makes it a web application.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## So is it kestrel the build and web server that is causing the console window to open? And if the same application is deployed in production using Kestrel, will the console window also show up on the production machine?

**Not exactly. Kestrel is the web server, but it is not what opens the console window.** The console appears because of how the ASP.NET Core application is launched.

#### Locally vs. production

- **Locally (Visual Studio):** Visual Studio launches your .NET application as a process, often with a console window or terminal to display logs. Kestrel starts inside that process and listens for HTTP requests.
- **In production:** If the application runs on Kestrel, a .NET process still runs, but **a visible console window is not necessarily present**. It depends on how the process is hosted.

| Hosting method                       | Visible console window?                                                 |
| ------------------------------------ | ----------------------------------------------------------------------- |
| Run `dotnet MyApp.dll` in a terminal | Yes, in that terminal                                                   |
| Windows Service                      | No                                                                      |
| Linux systemd service                | No interactive console; logs go to the configured logging destination   |
| Docker container                     | Usually no desktop window; logs can be viewed through container tooling |
| IIS with ASP.NET Core Module         | Typically no visible console window                                     |

#### Remember this distinction

- **.NET process:** Runs your application.
- **Kestrel:** Receives and processes HTTP requests.
- **Console/terminal:** One possible place to display logs.

So, **Kestrel can run perfectly well without a visible console window**. The console is a hosting and logging detail, not a requirement for an ASP.NET Core web application.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## If we are calling  a third party API which has a rate limiting implemented(eg. 500 requests/second), how will you prevent violating this rate-limit so that our requests don't fail. As a third party API provider, what response will you send when the rate limit exceeds and how will you implement this rate limit?

This is a common **.NET Technical Architect interview question** because it tests API integration, resilience, distributed systems, and rate-limiting design.

There are two sides to consider:

1. **As an API consumer:** How do we ensure our application never exceeds the third-party API's limit of 500 requests per second?
2. **As an API provider:** How do we enforce that limit and respond when a client exceeds it?

### 1. As an API consumer: Prevent exceeding 500 requests/second

The key principle is: **don't let every part of your application call the third-party API independently without a shared rate limiter.**

![Application services using a shared rate limiter to respect a third-party API limit of 500 requests per second](../assets/images/xceedence-shared-rate-limiter-flow.png)

#### How I would implement it

**1. Centralize outbound API calls.** Use a typed `HttpClient` registered through `IHttpClientFactory` so all calls pass through a common integration component.

**2. Apply rate limiting before sending requests.** Configure a token-bucket or sliding-window limiter. If 500 requests/second is a strict limit, I would start below it—for example, 450 requests/second—to leave headroom for timing differences and other consumers sharing our API credentials.

**3. Handle concurrency separately.** Rate limiting controls how many requests start over time; a concurrency limit controls how many requests are in flight simultaneously. Depending on the provider's rules, both may be needed.

**4. Handle **`429 Too Many Requests`**.** Respect the provider's `Retry-After` header, use bounded retries with exponential backoff and jitter, and queue requests that can wait.

**5. Account for multiple application instances.** This is especially important in a microservices architecture. If five instances each allow 450 requests/second, the aggregate could reach 2,250 requests/second. A per-process limiter is not enough when the provider applies a shared API-key or account-level quota.

Use a **distributed rate limiter or centralized outbound API gateway/service** to coordinate the total rate across instances.

### 2. As an API provider: Enforce the rate limit

If I own the API and allow 500 requests per second, I need to count incoming requests and reject requests that exceed the configured limit.

#### What HTTP response should I return?

Return `429 Too Many Requests`, not `503 Service Unavailable`.

Example response:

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

`Retry-After` tells the client when it can retry. It may be expressed as a number of seconds or an HTTP date. I would also consider returning rate-limit metadata headers, such as the configured limit and remaining quota, where appropriate.

#### How would I implement it?

**1. Identify the caller**

Use the API key, authenticated client, tenant, or another appropriate identity to determine whose quota to enforce. IP-based limits can supplement this but are often insufficient on their own.

**2. Count requests**

Choose an algorithm such as token bucket, sliding window, or fixed window. For example, token bucket allows a configured sustained rate and, if desired, a controlled burst.

**3. Allow or reject**

If quota is available, forward the request to the application. Otherwise, reject it immediately with `429`, ideally before expensive business processing begins.

**4. Enforce the limit across instances**

If the API is deployed across multiple servers, coordinate counters atomically using a distributed mechanism such as Redis, or enforce quotas at an API gateway that supports shared quotas. A separate in-memory counter on each server can accidentally multiply the permitted rate.

#### Example in ASP.NET Core

For a single application instance, ASP.NET Core provides built-in rate-limiting middleware.

```csharp
using System.Threading.RateLimiting;

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode =
        StatusCodes.Status429TooManyRequests;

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

app.MapGet("/api/orders", () => Results.Ok())
   .RequireRateLimiting("api");

app.Run();
```

This illustrates the basic mechanism, but a fixed-window limiter can allow boundary bursts—for example, requests near the end of one second and the beginning of the next. Also, this configuration applies per process, not globally across multiple instances. For a strict shared quota, I would use a suitable distributed limiter or gateway-level enforcement.

### 3. Important architect-level considerations

| Concern                            | Design decision                                                       |
| ---------------------------------- | --------------------------------------------------------------------- |
| What is limited?                   | Per API key, tenant, user, endpoint, or globally                      |
| What does 500/second mean?         | Sustained throughput, burst allowance, or both                        |
| Too many requests                  | Return `429` with useful retry metadata                               |
| Requests can wait                  | Queue with bounded capacity and backpressure                          |
| Requests cannot wait               | Reject quickly rather than letting queues grow indefinitely           |
| Provider is temporarily overloaded | `503` may be appropriate, potentially with `Retry-After`              |
| Multiple app instances             | Coordinate the quota across instances                                 |
| Retries                            | Respect `Retry-After`, use backoff and jitter, and avoid retry storms |

One subtle but important point: **500 requests per second is not necessarily the same as 500 concurrent requests.** If the provider's responses take a long time, many requests can be in flight even when the request rate stays below 500 per second.

<a id="interview-ready-answer-3"></a>
### Interview-ready answer

“I would implement a centralized outbound integration layer with a rate limiter to protect the third-party API. I'd configure the limit slightly below its published quota, respect `429` responses and `Retry-After`, and use bounded retries and queues where appropriate. In a distributed system, I would ensure the rate limit is coordinated across application instances rather than enforced independently on each instance.

“As an API provider, I would enforce quotas using rate-limiting middleware or an API gateway. I would identify the caller, atomically track its request rate, allow requests within the quota, and return `429 Too Many Requests` with retry information when the quota is exceeded. For a multi-instance deployment, I would use shared quota state or a gateway with distributed quota enforcement.”

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Explain with example how we can implement a centralized outbound integration layer with a rate limiter to protect the third-party API

In a .NET microservices application, I would implement this using a **centralized third-party API client + rate limiter**. All application components that call the third-party API must go through this client, rather than creating their own unrestricted `HttpClient` calls.

Let's use an example: a third-party provider allows **500 requests per second**, and our application has multiple services that need to call its Orders API.

### 1. Architecture

![Centralized third-party integration client routing calls from multiple application services to the Orders API](../assets/images/xceedence-third-party-integration-client.png)

The important distinction is that **centralized means all outbound calls use the same controlled integration component**. If your application runs across several processes or microservices, a shared library alone does not create a globally centralized limit. We'll address that distinction below.

### 2. Implement it in .NET

For the first version, assume:

- The application is a single .NET process.
- The provider allows at most 500 requests per second.
- We target 450 requests per second to leave some headroom.
- Requests exceeding the local limit wait in a bounded queue, rather than immediately being sent.

We'll use the built-in `System.Threading.RateLimiting` APIs and `IHttpClientFactory`.

#### Step 1: Register the rate limiter and HTTP client

In `Program.cs`:


```csharp
using System.Threading.RateLimiting;

var builder = WebApplication.CreateBuilder(args);

// Shared by all outbound calls in this process.
builder.Services.AddSingleton<RateLimiter>(_ =>
    new FixedWindowRateLimiter(
        new FixedWindowRateLimiterOptions
        {
            PermitLimit = 450,
            Window = TimeSpan.FromSeconds(1),
            QueueLimit = 100,
            QueueProcessingOrder = QueueProcessingOrder.OldestFirst,
            AutoReplenishment = true
        }));

builder.Services.AddTransient<RateLimitHandler>();

builder.Services.AddHttpClient<IOrdersApiClient, OrdersApiClient>(client =>
{
    client.BaseAddress = new Uri("https://api.vendor.example/");
    client.Timeout = TimeSpan.FromSeconds(10);
})
.AddHttpMessageHandler<RateLimitHandler>();

var app = builder.Build();
app.Run();


```
What this configuration does:

- `PermitLimit = 450`: allows up to 450 requests in each one-second window.
- `QueueLimit = 100`: allows up to 100 requests to wait for a permit.
- `OldestFirst`: serves queued requests in arrival order.
- `AddSingleton<RateLimiter>`: ensures all callers in this process share the same limiter.
- `AddHttpClient`: manages the HTTP client and handler lifecycle.

**Important:** a fixed window can allow bursts across window boundaries. If the provider uses a strict rolling one-second limit, choose a sliding-window limiter or token bucket with suitable burst settings instead.

#### Step 2: Create the rate-limiting handler

This handler runs before every HTTP request leaves the application. It obtains a permit before forwarding the request.


```csharp
using System.Net;
using System.Threading.RateLimiting;

public sealed class RateLimitHandler : DelegatingHandler
{
    private readonly RateLimiter _rateLimiter;

    public RateLimitHandler(RateLimiter rateLimiter)
    {
        _rateLimiter = rateLimiter;
    }

    protected override async Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage request,
        CancellationToken cancellationToken)
    {
        using RateLimitLease lease =
            await _rateLimiter.AcquireAsync(
                permitCount: 1,
                cancellationToken);

        if (!lease.IsAcquired)
        {
            // The local queue is full or no permit is available.
            return new HttpResponseMessage(
                HttpStatusCode.TooManyRequests)
            {
                RequestMessage = request,
                ReasonPhrase = "Outbound rate limit exceeded"
            };
        }

        // A permit was acquired: the request can proceed.
        return await base.SendAsync(request, cancellationToken);
    }
}


```
If no permit is immediately available, the limiter may queue the request. If the queue is full, the handler returns `429` locally and **does not send the request to the provider**.

In production, I would also distinguish this locally generated `429` from a `429` returned by the provider, for example through structured logging or a custom exception/result type.

#### Step 3: Create a typed API client

Application services should depend on this interface rather than constructing their own HTTP requests.


```csharp
public interface IOrdersApiClient
{
    Task<string> GetOrderAsync(
        string orderId,
        CancellationToken cancellationToken);
}

public sealed class OrdersApiClient : IOrdersApiClient
{
    private readonly HttpClient _httpClient;

    public OrdersApiClient(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<string> GetOrderAsync(
        string orderId,
        CancellationToken cancellationToken)
    {
        using var response = await _httpClient.GetAsync(
            $"orders/{Uri.EscapeDataString(orderId)}",
            cancellationToken);

        response.EnsureSuccessStatusCode();

        return await response.Content.ReadAsStringAsync(
            cancellationToken);
    }
}


```
An application service uses it like this:


```csharp
public sealed class OrderService
{
    private readonly IOrdersApiClient _ordersApi;

    public OrderService(IOrdersApiClient ordersApi)
    {
        _ordersApi = ordersApi;
    }

    public Task<string> GetExternalOrderAsync(
        string orderId,
        CancellationToken cancellationToken)
    {
        return _ordersApi.GetOrderAsync(
            orderId, cancellationToken);
    }
}


```
The service doesn't need to know about rate limiting. The shared outbound handler enforces it automatically.

### 3. What happens when 1,000 requests arrive at once?

With the example configuration:

- Up to 450 requests can acquire permits during the current window.
- Up to 100 additional requests can wait in the limiter's queue.
- Requests that cannot obtain a permit and cannot enter the queue are rejected locally.
- As permits become available in subsequent windows, queued requests proceed.

The queue is bounded deliberately. An unlimited queue could consume memory, increase latency, and cause a backlog that takes too long to clear.

### 4. What if we have multiple microservices or instances?

This is the most important architectural consideration.

Suppose three microservices each have their own limiter configured for 450 requests per second.

![Three services with separate 450 requests-per-second limits producing a 1,350 requests-per-second aggregate that exceeds the provider quota](../assets/images/xceedence-multi-service-rate-limit-aggregate.png)

A singleton limiter is shared only within its own application process. It doesn't coordinate with other services or replicas.

For a larger system, I would choose one of these designs:

- **Centralized integration service:** All microservices call one internal service that owns the third-party integration and its rate limiter. This is straightforward, but requires scaling and availability planning.
- **API gateway:** Route outbound calls through a gateway that supports shared outbound quota enforcement.
- **Distributed rate limiter:** Coordinate permits across instances using a shared mechanism such as Redis, with atomic operations and careful handling of failures.

A distributed limiter must account for latency and atomicity; simply storing a counter in Redis without an atomic algorithm is not sufficient.

### 5. What about a `429` returned by the third-party API?

Our limiter reduces the chance of exceeding the quota, but the provider may still return `429` if it applies additional quotas or has other clients using the same API key.

In that case, I would:

1. Read and respect `Retry-After`.
2. Retry with exponential backoff and jitter, subject to a bounded retry policy.
3. Avoid retrying non-idempotent operations unless they can be made safe, for example using an idempotency key.
4. Monitor outbound request rate, queue depth, rejection count, latency, and provider-side `429` responses.

I would not immediately retry every `429`, because that can create a retry storm and worsen the problem.

### The architectural takeaway

The code above is a useful **single-process implementation**. For a production system with multiple microservices, I would centralize the integration boundary and enforce the quota at the scope the provider actually limits—typically the API key or account—not merely per application instance.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## I'm keen to see an example for production system with multiple microservices.

For a production system with multiple microservices, I would use a **dedicated Third-Party Integration Service backed by Azure Service Bus and a shared rate limiter** when the business workflow can tolerate asynchronous processing.

The key problem is that the third-party provider limits the **combined traffic from all our services** to 500 requests/second. Each microservice must not independently assume it owns that quota.

### 1. Production architecture

Let's assume Order Service, Payment Service, and Customer Service all call the same vendor API using the same API key.

![Queue-based third-party integration architecture with Azure Service Bus, shared rate limiting, retry handling, and a vendor API limit](../assets/images/xceedence-queue-based-third-party-integration.png)

The important design choices are:

- All outbound vendor calls go through one integration boundary.
- Service Bus absorbs bursts instead of allowing every service to overwhelm the vendor.
- The integration service controls the aggregate request rate.
- Failed requests are retried safely or moved to a dead-letter queue for investigation.

This design is appropriate for work that can be queued. If a user must receive the vendor's response immediately, I would use a synchronous integration API with distributed rate limiting instead.

### 2. Example: How the requests flow

Suppose all three microservices collectively generate 1,200 vendor requests per second.

1. Each service publishes a command to Service Bus.
2. Integration workers receive those commands.
3. Before each outbound HTTP call, a shared limiter checks whether a permit is available.
4. If a permit is available, the worker calls the vendor.
5. If not, it waits before trying again; the Service Bus queue holds work during traffic spikes.
6. On success, the worker records the result and completes the message. Transient failures are retried safely; poison messages eventually go to a dead-letter queue.

For a 500 requests/second provider limit, I would configure a conservative target such as 450 requests/second, provided the provider's quota definition allows that approach.

### 3. Implement the distributed limiter with Redis

A practical design is to use Redis as shared, atomic coordination state. All integration-service replicas use the same Redis key for the vendor account's quota.

For example:

![Three integration workers using Redis shared rate-limit state for one atomic decision](../assets/images/xceedence-distributed-rate-limit-workers.png)

The limiter must make its decision atomically. Otherwise, two workers could both read the same remaining capacity and exceed the limit.

For a strict rolling-window policy, a Redis Lua script can atomically:

- Remove request timestamps older than one second.
- Count the remaining requests.
- Allow a new request only if the count is below the configured limit.
- Record the permitted request's timestamp.
- Otherwise, return how long the worker should wait before trying again.

All replicas use the same quota key, for example `vendor:account-123:requests`. In a real implementation, use Redis server time to avoid relying on potentially skewed worker clocks, and give the key an appropriate expiry.

#### Redis Lua script

This is the core of the rolling-window limiter:


```lua
-- KEYS[1] = shared quota key
-- ARGV[1] = window in milliseconds
-- ARGV[2] = maximum requests in the window
-- ARGV[3] = unique request ID

local window = tonumber(ARGV[1])
local limit = tonumber(ARGV[2])
local member = ARGV[3]

local t = redis.call('TIME')
local now = tonumber(t[1]) * 1000
           + math.floor(tonumber(t[2]) / 1000)

redis.call(
    'ZREMRANGEBYSCORE',
    KEYS[1], '-inf', now - window
)

local count = redis.call('ZCARD', KEYS[1])

if count < limit then
    redis.call('ZADD', KEYS[1], now, member)
    redis.call('PEXPIRE', KEYS[1], window * 2)
    return {1, 0}
end

local oldest = redis.call(
    'ZRANGE', KEYS[1], 0, 0, 'WITHSCORES'
)

local waitMs = tonumber(oldest[2]) + window - now

if waitMs < 1 then
    waitMs = 1
end

return {0, waitMs}


```
The script runs atomically in Redis. If the configured limit is 450, no more than 450 permits are granted within any rolling one-second window, assuming every outbound call uses this limiter and the Redis state remains authoritative.

#### C# wrapper using StackExchange.Redis

The integration service calls this wrapper immediately before sending a vendor request.


```csharp
using StackExchange.Redis;

public sealed class DistributedVendorRateLimiter
{
    private readonly IDatabase _database;

    private const int Limit = 450;
    private const int WindowMs = 1000;

    public DistributedVendorRateLimiter(
        IConnectionMultiplexer redis)
    {
        _database = redis.GetDatabase();
    }

    public async Task WaitForPermitAsync(
        CancellationToken cancellationToken)
    {
        while (true)
        {
            cancellationToken.ThrowIfCancellationRequested();

            RedisResult result =
                await _database.ScriptEvaluateAsync(
                    LuaScript,
                    new RedisKey[]
                    {
                        "vendor:account-123:requests"
                    },
                    new RedisValue[]
                    {
                        WindowMs,
                        Limit,
                        Guid.NewGuid().ToString("N")
                    });

            RedisResult[] values = (RedisResult[])result;

            long granted = (long)values[0];
            long waitMs = (long)values[1];

            if (granted == 1)
                return;

            await Task.Delay(
                TimeSpan.FromMilliseconds(waitMs),
                cancellationToken);
        }
    }

    private const string LuaScript = """
        local window = tonumber(ARGV[1])
        local limit = tonumber(ARGV[2])
        local member = ARGV[3]

        local t = redis.call('TIME')
        local now = tonumber(t[1]) * 1000
                   + math.floor(tonumber(t[2]) / 1000)

        redis.call('ZREMRANGEBYSCORE',
                   KEYS[1], '-inf', now - window)

        local count = redis.call('ZCARD', KEYS[1])

        if count < limit then
            redis.call('ZADD', KEYS[1], now, member)
            redis.call('PEXPIRE', KEYS[1], window * 2)
            return {1, 0}
        end

        local oldest = redis.call(
            'ZRANGE', KEYS[1], 0, 0, 'WITHSCORES')

        local waitMs = tonumber(oldest[2]) + window - now

        if waitMs < 1 then waitMs = 1 end

        return {0, waitMs}
        """;
}


```
The worker then uses it like this:

```csharp
await _rateLimiter.WaitForPermitAsync(cancellationToken);

using var response = await _httpClient.SendAsync(
    request, cancellationToken);
```

This is an illustrative core implementation, not a complete production package. Production code also needs cancellation, Redis failure handling, metrics, request deadlines, and careful integration with Service Bus message-lock renewal.

### 4. Important production safeguards

Before deploying this design, I would address these points:

- **Redis failure:** If exceeding the vendor limit is unacceptable, fail closed—pause outbound calls and leave messages queued if the limiter is unavailable. Don't silently bypass the limiter.
- **Retries:** Do not blindly requeue and retry failed requests. Respect the vendor's `Retry-After` header and use bounded backoff with jitter.
- **Duplicate delivery:** Service Bus uses at-least-once delivery in common configurations. Use idempotency keys or deduplication where appropriate, because a worker might execute an operation more than once.
- **Worker scaling:** Scale workers based on queue depth and processing latency, but keep the shared limiter authoritative. More workers should increase parallelism, not the permitted request rate.
- **Monitoring:** Track queue depth, oldest-message age, permitted requests per second, limiter wait time, vendor latency, and `429` responses.
- **Quota scope:** If the provider limits the API key across several endpoints, they must all use the same quota key. If it has separate quotas per endpoint, model those separately.

### 5. What if the caller needs an immediate response?

If Order Service must return the vendor's result during the same HTTP request, I would instead expose an internal integration API:

`Order Service → Integration API → Distributed limiter → Vendor API`

The integration API waits for a permit and then makes the outbound request. If the caller cannot wait within its request deadline, return an appropriate overload response or use an asynchronous workflow.

**My recommendation:** For background or high-volume integrations, use Service Bus plus a dedicated integration service and a shared rate limiter. For synchronous integrations, use the dedicated integration API and shared limiter. In both cases, the quota must be enforced across every instance using that vendor account.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## How will you decide between various azure compute services? what will be the requirements criteria while choosing a compute service?

For a .NET Technical Architect interview, I would answer this as a **workload-first decision**, rather than choosing an Azure compute service simply because it is popular.

The key question is: **What is the nature of the workload, how must it run, and what operational control does the organization need?**

### 1. Azure compute services and when to choose them

A practical selection guide for common enterprise workloads

[Architetture comuni delle applicazioni Web - .NET | Microsoft Learn](https://images.openai.com/static-rsc-4/5oQ-PSNwa6_75KNnJMaptTXiC23S71sP4a4y-LLtkhIPL2ROjN1MKk53qd_Y4d4FOlSAhWC2Y73h9Zgda4O3m_3gJopBkVp-e_c8V-rorhOVxtJyrfu7BdmCtxEhkZpm7jbMZm5Yjgpe_8Xa6TQ3AJ_GsPmRXCw6kjZ518XXyWM?purpose=inline)

**Azure App Service**

Best for conventional ASP.NET Core web apps, REST APIs, and web backends when you want managed hosting without managing servers or container orchestration.

Example: An ASP.NET Core customer portal API.

[Event-driven Scaling in Azure Functions](https://images.openai.com/static-rsc-4/9OMae5HYggxqo5EPGzO4OVlakXFnf-J8dfOgxsrcomhvlflsEyZAVoLKT6uv9BGU2GqwMqEr-54a6VgvWesZNfPI5DdK2hFKI6tsk6fv71PfWjViV8w_nmkUpgB-opJGSV_et6Pg7W23dOyWWWfvcfY3P_-Y7Ry8hT8sfVJK33U?purpose=inline)

**Azure Functions**

Best for event-driven functions, scheduled jobs, queue processing, and lightweight background tasks where server management should be minimal.

Example: Processing an uploaded document or a scheduled report.

[Azure Container Apps | Microsoft Azure](https://images.openai.com/static-rsc-4/vQM2BDiuV-xbwwZzhR-QXLYSAUIQIDh07vtlHTG8LM7Z4wbmMG2pRp0GUIR-wjLdnB9NX67UqLLHErP6U4gwGRy2YXfMzajtRg6hFnaWoG7Q1Iu6u5FwYhDZ_Cl-S4KkN_ANF_dQAkK6QiQGM7nqmN7ulq-yihGEMYnfFASo9HM?purpose=inline)

**Azure Container Apps**

Best for containerized APIs, microservices, and background workers when you want container flexibility, managed scaling, and less Kubernetes administration.

Example: A .NET worker consuming Azure Service Bus messages.

[Deploying ASP.NET Core Apps To Azure Kubernetes Service](https://images.openai.com/static-rsc-4/DAbOm9oRvelp9xCeQfpgb9SWb3kKTLIPHhd-AQ5IiH_N3n9nzZZ3o5YH1aZYotoE-IJVIOVPwt5nxewubxspH7QUJhHekxasG9GupRmPuz4qDWe3VXoxtSfm5m4gMwTwO09v86Jx5MfYj0HHJ--NORo9X7WiYD-YOGAX62xPMKs?purpose=inline)

**Azure Kubernetes Service (AKS)**

Best for complex container platforms requiring Kubernetes capabilities, extensive orchestration, advanced deployment patterns, or an established Kubernetes operating model.

Example: A large microservices platform with platform engineering and Kubernetes expertise.

[Run a Windows VM on Azure - Azure Architecture Center | Microsoft Learn](https://images.openai.com/static-rsc-4/2xpNoFWvMqwPeL2Kz60Dc7wBL_YukNWa1dK8Gxe9GJj_lbnGFn4kCk-jyHwoF9iO_f3n8O0rOeHdrD22qiBIwvkh-iPAXgn4em1D0LxGL4gPPgKxysrhvORsCd6NdIWrC-JaWU4JqFPry9dZstT_BZgVfYaUd1PJXLY4we0Y7yU?purpose=inline)

**Azure Virtual Machines**

Best when you need OS-level control, custom system dependencies, legacy software, or a specific server configuration.

Example: A legacy application that requires Windows services or custom OS configuration.

[Azure Batch for Large-scale Parallel Computing - GeeksforGeeks](https://images.openai.com/static-rsc-4/MP4CHrLMLPvaB00sQ1HWHRj1f0xCKahN6yZP_uoE8tTETm4TCV4E7r_7imzFXrPL5cwH4Z3LdNw6JLLtGCzZdRWV4c_9bP_u5TLdEyUfwy7qyNdD9CROT_Wg904QKte03HKbRj2_1IKrR2tkjaNHSoQHWXdy2GmvAen_8_9PVMc?purpose=inline)

**Azure Batch**

Best for large-scale parallel jobs, simulations, rendering, and workloads that can be divided into many independent tasks.

Example: Processing thousands of independent actuarial or data-analysis jobs.

These services overlap. For example, both Functions and Container Apps can process queue messages, and both App Service and Container Apps can host APIs. The differentiator is the workload's execution model, operational requirements, and scaling behavior.

### 2. What requirements criteria should I evaluate?

As an architect, I would gather requirements across these dimensions before selecting a service.

| Criterion                     | Questions to ask                                                                                               |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Workload type**             | Is it a web app, API, event-driven function, background worker, batch job, or legacy application?              |
| **Execution duration**        | Does it run for milliseconds, minutes, or hours? Must it run continuously?                                     |
| **Traffic pattern**           | Is traffic steady, seasonal, bursty, or unpredictable?                                                         |
| **Scaling**                   | Do we scale by HTTP requests, CPU, queue depth, scheduled demand, or number of events?                         |
| **Availability**              | What are the uptime requirements, SLA, RTO and RPO?                                                            |
| **Performance**               | What are the latency, throughput, CPU, memory and network requirements?                                        |
| **Operational control**       | Do we need OS access, container control, custom networking, or Kubernetes APIs?                                |
| **Integration**               | Does it need to integrate with Service Bus, Event Hubs, databases, private endpoints, or other services?       |
| **Security and compliance**   | Are managed identities, private networking, data residency, and regulatory controls required?                  |
| **Cost**                      | Is usage predictable? Can it scale to zero? What are the costs of compute, networking, storage and operations? |
| **Resilience**                | What happens when a dependency fails, a zone goes down, or messages accumulate?                                |
| **Team capability**           | Can the team operate Kubernetes, manage VMs, or maintain container infrastructure effectively?                 |
| **Deployment and operations** | Do we need blue-green deployments, canary releases, custom agents, or specialized monitoring?                  |

One important principle: **evaluate total cost of ownership, not just the compute price.** A cheaper VM can cost more overall when patching, monitoring, scaling, high availability, and on-call support are included.

### 3. A quick decision tree

![Azure compute decision tree for web applications, event-triggered execution, containers, legacy software, and batch jobs](../assets/images/xceedence-azure-compute-decision-tree.png)

This is a starting point, not a substitute for checking networking, availability, runtime limits, scaling behavior, and cost.

### 4. Example: Choosing compute for an enterprise .NET system

Suppose you are designing an enterprise platform with Angular, .NET microservices, Azure Service Bus, and a database.

| Component                         | Likely choice                                          | Reason                                                                                                    |
| --------------------------------- | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Angular frontend                  | Static Web Apps or static hosting through a CDN        | Static assets do not need a .NET compute process.                                                         |
| Public .NET REST API              | App Service or Container Apps                          | Managed HTTP hosting; selection depends on container and scaling needs.                                   |
| Service Bus consumer              | Functions or Container Apps                            | Functions suit event-driven execution; Container Apps suit continuously running or containerized workers. |
| Long-running scheduled processing | Container Apps Jobs, Functions, or another job service | Depends on duration, scheduling, runtime constraints and execution model.                                 |
| Complex microservices platform    | AKS, if justified                                      | Kubernetes control and ecosystem may be necessary.                                                        |
| Legacy Windows application        | Virtual Machines                                       | Needed when the application requires OS-level control or unsupported hosting patterns.                    |

Notice that I would not automatically choose AKS simply because the system uses microservices. Microservices are an architectural style, not a requirement to use Kubernetes.

### 5. How I would make the final decision

I would use a simple scoring matrix after identifying any non-negotiable requirements.

For example, score each candidate from 1 to 5 for operational simplicity, scaling, performance, security fit, and cost. Assign higher weights to the requirements that matter most, then validate the leading candidate with a proof of concept and realistic load testing.

Do not let a weighted score override a hard constraint: if a service cannot meet a required runtime, networking, compliance, or availability requirement, eliminate it.

#### Interview-ready answer

“As a Technical Architect, I select Azure compute based on workload characteristics and non-functional requirements rather than choosing a service first. I assess execution model, runtime duration, traffic patterns, scalability, availability, latency, security, networking, cost, operational complexity, and team expertise.

“For example, I would generally consider App Service for conventional web applications and APIs, Functions for event-driven workloads, Container Apps for containerized microservices and workers, AKS when Kubernetes-level capabilities are genuinely required, and VMs for OS-level control or legacy dependencies.

“I would compare the shortlisted options against measurable requirements, calculate total cost of ownership, validate the design through load and failure testing, and document the trade-offs. My objective is to choose the simplest service that satisfies the functional and non-functional requirements without creating unnecessary operational burden.”

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## If a microservice has pulled a message from ASB, and half way in the processing the node/instance crashes? How should such a scenario be handled? What will happen of that message from ASB? What will happen of the incomplete committed data to the database? How will you deal with this scenario?

This is a very important distributed-systems interview question. It tests **message delivery guarantees, database transaction boundaries, idempotency, and recovery from partial failures**.

Let's use an example: an Order Processing microservice receives an `OrderCreated` message from Azure Service Bus (ASB). It updates the database, but the instance crashes halfway through processing.

### 1. What happens to the message in Azure Service Bus?

The answer depends on the message-receive mode. In the usual enterprise setup, we use **Peek-Lock mode**.

![Azure Service Bus Peek-Lock flow from queue availability through consumer lock, crash, and lock expiry](../assets/images/xceedence-service-bus-lock-expiry-flow.png)

With Peek-Lock:

- ASB gives the consumer a temporary lock on the message.
- The consumer processes the message.
- After successful processing, the consumer calls `CompleteMessageAsync`.
- If the consumer crashes before completing it, the lock eventually expires, and the message can be delivered again.
- If the lock expires while the original consumer is still running, another consumer may receive the message too.

This provides **at-least-once delivery**, meaning a message can be delivered more than once. It does not guarantee that application code runs exactly once.

If the message is repeatedly abandoned, expires, or fails processing, its delivery count increases. Once it exceeds the queue's configured `MaxDeliveryCount` (commonly 10 by default), Service Bus moves it to the dead-letter queue.

With **Receive-and-Delete** mode, the message is removed as soon as it is received. A crash can therefore cause message loss. For important business processing, Peek-Lock is generally the safer choice.

### 2. What happens to partially committed database data?

Azure Service Bus and your application database are two separate systems. Unless you implement a specific distributed transaction mechanism, **ASB does not automatically roll back database changes when a consumer crashes**.

Consider this processing sequence:

1. Receive `OrderCreated` from ASB.
2. Insert the order into the database — committed.
3. Deduct inventory — committed.
4. Crash before recording that processing is complete or completing the ASB message.

When the message is redelivered, the consumer may perform steps 2 and 3 again.

| Database operation                                      | What happens after the crash?                                                                                              |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Not yet committed                                       | The database transaction rolls it back when the connection/transaction terminates, assuming normal transactional behavior. |
| Already committed                                       | The data remains committed. ASB cannot automatically undo it.                                                              |
| Multiple independent commits                            | Earlier commits remain even if later operations fail.                                                                      |
| One database transaction containing all related changes | Either all changes commit, or none do, assuming the transaction is correctly managed.                                      |

For example, if inventory was already deducted by 10 units, a retry must not deduct another 10 units for the same logical operation.

This is why **message redelivery plus database transactions alone is not sufficient**. We also need idempotent processing.

### 3. How I would design the solution

I would combine three core mechanisms:

**A. Database transaction**

Keep all related database changes in one local transaction wherever possible. If processing fails before commit, roll back the transaction.

**B. Idempotency / inbox**

Store the message ID or business operation ID in an inbox table with a unique constraint, in the same transaction as the business updates. If the same message is redelivered, detect that it was already processed and avoid repeating the changes.

**C. Complete the ASB message after the database commit**

Commit the business transaction first, then complete the Service Bus message. Never acknowledge successful processing before the durable business changes are committed.

#### The processing sequence

```mermaid
sequenceDiagram
    participant ASB as Azure Service Bus
    participant W as Consumer Worker
    participant DB as Application Database

    ASB->>W: Deliver message (Peek-Lock)
    W->>DB: Begin transaction
    W->>DB: Check inbox / message ID
    alt Already processed
        W->>DB: No business changes needed
    else New message
        W->>DB: Apply business updates
        W->>DB: Insert inbox record
    end
    W->>DB: Commit transaction
    W->>ASB: Complete message
```

The crucial ordering is **database commit first, ASB completion second**.

What if the worker crashes between these two operations? The database changes and inbox record are committed, but the ASB message is not completed. ASB redelivers it. The inbox check identifies the duplicate, skips the business updates, and the worker completes the message.

That is how we close the dangerous gap between the database commit and the message acknowledgement.

### 4. .NET implementation example

Suppose we use SQL Server, Entity Framework Core, and Azure Service Bus.

A simplified inbox table might look like this:

```sql
CREATE TABLE ProcessedMessages
(
    MessageId NVARCHAR(200) NOT NULL PRIMARY KEY,
    ProcessedAtUtc DATETIME2 NOT NULL
);
```

The primary key prevents the same message ID from being recorded twice.

The consumer's core logic could look like this:


```csharp
public async Task ProcessOrderAsync(
    OrderCreated message,
    CancellationToken cancellationToken)
{
    await using var transaction =
        await _db.Database.BeginTransactionAsync(
            cancellationToken);

    bool alreadyProcessed =
        await _db.ProcessedMessages
            .AnyAsync(
                x => x.MessageId == message.MessageId,
                cancellationToken);

    if (!alreadyProcessed)
    {
        var order = await _db.Orders.FindAsync(
            [message.OrderId],
            cancellationToken);

        if (order is null)
            throw new InvalidOperationException(
                "Order not found.");

        order.Status = "Processed";

        _db.ProcessedMessages.Add(new ProcessedMessage
        {
            MessageId = message.MessageId,
            ProcessedAtUtc = DateTime.UtcNow
        });

        await _db.SaveChangesAsync(cancellationToken);
    }

    await transaction.CommitAsync(cancellationToken);
}


The Service Bus handler then follows this pattern:

```
```csharp
await ProcessOrderAsync(message, cancellationToken);

// Only acknowledge after the DB transaction commits.
await args.CompleteMessageAsync(
    args.Message, cancellationToken);
```

This is illustrative code; production code must also handle concurrent duplicate deliveries. The unique constraint is the final safeguard, and duplicate-key conflicts should be handled by rolling back and verifying whether another worker already committed the operation.

Also, the inbox record and business changes must be in the **same database transaction**. Otherwise, a crash could leave one committed without the other.

### 5. What if processing involves multiple systems?

A database transaction only protects changes within its own transactional boundary. Suppose processing an order involves:

- Updating the Order database.
- Calling a Payment API.
- Publishing an `OrderProcessed` event.

You cannot safely wrap all these operations in an ordinary SQL transaction.

I would use the following patterns:

| Problem                                         | Solution                                                 |
| ----------------------------------------------- | -------------------------------------------------------- |
| Multiple database updates in one database       | Local database transaction                               |
| Duplicate message delivery                      | Inbox pattern and idempotent business operations         |
| Database update plus event publication          | Transactional outbox                                     |
| Multi-service business workflow                 | Saga pattern with compensating actions where appropriate |
| External API may execute the same request twice | Provider-supported idempotency key                       |
| Repeated poison-message failures                | Dead-letter queue and operational replay process         |

For the outbox pattern, the business update and outgoing event are saved in the same database transaction. A separate publisher sends the event to Service Bus and marks it as published. The publisher itself may send the event more than once, so consumers still need idempotency.

### 6. Other production considerations

- **Lock renewal:** If processing can take longer than the message lock duration, configure automatic lock renewal or renew the lock manually. Lock renewal reduces premature redelivery but cannot eliminate duplicate processing.
- **Graceful shutdown:** Stop accepting new work, cancel or finish in-flight processing where possible, and avoid completing messages whose business transactions have not committed.
- **Dead-letter handling:** Alert on DLQ growth, inspect failure reasons, and replay only after correcting the underlying issue.
- **Observability:** Correlate the ASB message ID, business entity ID, processing attempt, transaction outcome, and trace ID.
- **Idempotency semantics:** A message ID identifies a message; a business operation ID may be needed to prevent duplicate effects when logically identical operations arrive with different message IDs.

<a id="interview-ready-answer-4"></a>
### Interview-ready answer

“If a Service Bus consumer crashes while processing a message, Peek-Lock ensures the message becomes available again after the lock expires, provided it hasn't been completed or otherwise settled. That means we must design for duplicate delivery.

“I would keep related database changes in a single transaction and use an inbox table with a unique message ID to make processing idempotent. I would commit the database transaction before completing the Service Bus message. If the instance crashes after the commit but before acknowledgement, the message is redelivered, the inbox detects the duplicate, and the consumer safely completes it without repeating the business changes.

“For workflows involving multiple services, I would use the transactional outbox, idempotent consumers, and potentially a saga. Repeated failures would go to the dead-letter queue for investigation and controlled replay.”

**The central principle:** Service Bus handles message delivery and redelivery; your application must handle database consistency, duplicate processing, and recovery from partial failures.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Explain me what happens in this scenario: If the lock expires while the original consumer is still running, another consumer may receive the message too. Wouldn't this result into multiple processing of the same message. Explain in short.

Yes, **it can result in the same message being processed concurrently by two consumers.**

Example:

1. **Consumer A** receives message `Order123`. ASB locks it for 30 seconds.
2. Consumer A takes longer than 30 seconds to process it.
3. The lock expires, so ASB makes the message available again.
4. **Consumer B** receives the same message and starts processing it while Consumer A is still running.
5. Both consumers may now update the database or perform the same business operation.

#### How do we prevent problems?

- **Auto-renew the lock:** Extend the lock while processing, within the configured limits.
- **Idempotency:** Ensure processing the same message twice doesn't duplicate business effects.
- **Concurrency control:** Use database transactions, unique constraints, or optimistic concurrency where appropriate.
- **Complete only after success:** Complete the message after the business transaction commits.

**Architect-level takeaway:** Lock renewal reduces concurrent redelivery, but it cannot guarantee exactly-once processing. Design consumers to be idempotent because duplicate processing can still happen.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## What does it mean when we say a user is logged in? How will you implement a logout API? What will you do in the API?

### 1. What does it mean when we say a user is logged in?

It means the application has successfully authenticated the user and can recognize them on subsequent requests.

For example, when a user logs in:

1. The user provides credentials.
2. The server or Identity Provider verifies them.
3. The system establishes an authenticated session or issues tokens.
4. On subsequent requests, the client presents the session cookie or access token.
5. The server validates it and identifies the user.

**Important:** Being logged in doesn't mean the server necessarily stores a session. With cookie-based authentication, it may maintain a server-side session. With JWT access tokens, the API may validate the token on each request without storing a traditional session.

### 2. How would you implement a logout API?

It depends on the authentication mechanism.

#### Scenario A: Server-side session with a cookie

For example, a traditional ASP.NET Core application.

When the client calls `POST /api/logout`, I would:

1. Identify the current session using the session cookie.
2. Invalidate the session on the server.
3. Expire the session cookie in the browser.
4. Return a success response.

Example:

```csharp
[HttpPost("logout")]
public async Task<IActionResult> Logout()
{
    await HttpContext.SignOutAsync();
    return NoContent();
}
```

This assumes ASP.NET Core cookie authentication is configured. `SignOutAsync()` removes the authentication cookie; if you use a separate server-side session store, you must invalidate that session there too.

#### Scenario B: JWT access token

With JWT authentication, the API often validates the token locally and does not maintain a session. Therefore, simply calling a logout endpoint **does not automatically invalidate an already-issued JWT**.

Options include:

- **Short-lived access tokens:** Let the access token expire soon.
- **Revoke refresh tokens:** Prevent the client from obtaining new access tokens.
- **Token denylist:** Track revoked access tokens until their expiry, if immediate revocation is required.
- **Identity Provider logout:** End the user's SSO session where applicable.

A logout endpoint might revoke the refresh token associated with the user's session and clear the browser's token/session cookie. The exact implementation depends on where tokens are stored and who issues them.

### 3. What should happen on logout?

| Action                                       | Server-side session             | JWT-based authentication                |
| -------------------------------------------- | ------------------------------- | --------------------------------------- |
| Invalidate current session                   | Yes                             | Only if a session exists                |
| Clear browser cookie or client token         | Yes                             | Yes, as applicable                      |
| Revoke refresh token                         | If used                         | Usually important                       |
| Invalidate existing access token immediately | Session invalidation handles it | Requires additional revocation strategy |
| Redirect to identity provider logout         | If federated login is used      | If federated login is used              |

#### Interview-ready answer

“When implementing logout, I first identify the authentication mechanism. For cookie-based authentication, I invalidate the server-side session, if present, and expire the authentication cookie. For JWT-based authentication, logout alone cannot invalidate a self-contained access token that is already issued. I revoke the refresh token or session and clear the client credentials. If immediate access-token revocation is required, I use a denylist or another revocation mechanism. I also consider SSO logout and CSRF protection for cookie-authenticated endpoints.”

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## What does the line WebApplication.CreateBuilder(args) do?

`WebApplication.CreateBuilder(args)` **sets up the foundation of your ASP.NET Core application**. It prepares configuration, logging, dependency injection, and web-hosting infrastructure.

```csharp
var builder = WebApplication.CreateBuilder(args);
```

Think of it as preparing a construction site before building a house. It brings together the tools and resources your application needs.

#### What does it do?

1. **Configuration:** Loads settings from `appsettings.json`, environment variables, command-line arguments, and other configured sources.
2. **Dependency injection (DI):** Creates the service container where you register services such as repositories and business services.
3. **Logging:** Configures the default logging infrastructure.
4. **Web hosting:** Sets up the host and web server infrastructure, including Kestrel by default.
5. **Environment:** Detects the environment, such as Development or Production.

#### What does `args` mean?

`args` contains command-line arguments passed to your application. The builder can use them for configuration and other host settings.

#### What happens next?

```csharp
var builder = WebApplication.CreateBuilder(args);

// Register application services
builder.Services.AddControllers();

var app = builder.Build();

// Configure the HTTP request pipeline
app.MapControllers();

app.Run();
```

| Code                   | Purpose                                                  |
| ---------------------- | -------------------------------------------------------- |
| `CreateBuilder(args)`  | Prepares application configuration and infrastructure    |
| `builder.Services...`  | Registers dependencies                                   |
| `builder.Build()`      | Creates the configured `WebApplication`                  |
| `app.MapControllers()` | Maps controller endpoints                                |
| `app.Run()`            | Starts the application and begins listening for requests |

**Interview-ready answer:** "`WebApplication.CreateBuilder(args)` initializes the ASP.NET Core application's hosting environment, configuration, logging, and dependency injection setup. It returns a `WebApplicationBuilder`, which we use to register services and configure the application before calling `Build()`."

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>