# API Security, Authentication, and Authorization

This document is a reference for API security, authentication, authorization, identity platforms, security protocols, and related implementation topics. The approximate read time is 1 hour.

## Table of Contents

- [Most Critical Interview Sections](#most-critical-interview-sections)
- [Recommended Interview Reading Order](#recommended-interview-reading-order)
- [Microsoft Entra ID and OIDC](#microsoft-entra-id-and-oidc)
  - [Typical Multi-Tenant Angular Flow](#typical-multi-tenant-angular-flow)
  - [What Does a Session Mean?](#what-does-a-session-mean)
- [Choosing Between Direct SPA and BFF](#choosing-between-direct-spa-and-bff)
- [API Security Foundations](#api-security-foundations)
- [HTTPS](#https)
  - [How a Page Loads](#how-a-page-loads)
  - [What Happens When the User Clicks Login](#what-happens-when-the-user-clicks-login)
- [Authentication](#authentication)
- [Microsoft Identity Platform](#microsoft-identity-platform)
- [Microsoft Entra ID](#microsoft-entra-id)
  - [Microsoft Entra External ID and Workforce Entra ID](#microsoft-entra-external-id-and-workforce-entra-id)
- [MSAL](#msal)
- [Microsoft Identity Architecture](#microsoft-identity-architecture)
- [Authorization](#authorization)
- [RBAC](#rbac)
- [Multi-Tenant Security](#multi-tenant-security)
  - [Tenant Domain Registry](#tenant-domain-registry)
  - [Tenant-Specific Domains and Custom Domains](#tenant-specific-domains-and-custom-domains)
- [OAuth 2.0](#oauth-20)
- [OpenID Connect](#openid-connect)
- [Single Sign-On](#single-sign-on)
  - [SSO in Angular Frontend Applications with a .NET Core Backend](#sso-in-angular-frontend-applications-with-a-net-core-backend)
- [PKCE Authorization Flow](#pkce-authorization-flow)
- [Tokens and Token Security](#tokens-and-token-security)
- [JWT-Based Authentication](#jwt-based-authentication)
  - [JWT Format](#jwt-format)
  - [Practical Angular Usage](#practical-angular-usage)
- [Bearer Token and Cookie-Based Approaches](#bearer-token-and-cookie-based-approaches)
  - [Backend-for-Frontend and Browser Token Theft Protection](#backend-for-frontend-and-browser-token-theft-protection)
  - [Cookie Security Flags](#cookie-security-flags)
- [Session Storage](#session-storage)
  - [Why Is It Used?](#why-is-it-used)
  - [Where Is It Used?](#where-is-it-used)
  - [When Not to Use It](#when-not-to-use-it)
  - [Quick Comparison](#quick-comparison)
- [Security Protocols and Standards](#security-protocols-and-standards)
- [API Security Patterns](#api-security-patterns)
  - [Gateway and .NET Backend Access-Token Processing](#gateway-and-net-backend-access-token-processing)
- [Microservice Authentication and Authorization](#microservice-authentication-and-authorization)
- [Asynchronous Microservice Security](#asynchronous-microservice-security)
  - [REST Read API Process](#rest-read-api-process)
  - [Azure Service Bus Process](#azure-service-bus-process)
  - [Message Authentication and Authorization](#message-authentication-and-authorization)
  - [Caller Identity and Trusted Message Context](#caller-identity-and-trusted-message-context)
  - [DDD and Event-Sourcing Flow](#ddd-and-event-sourcing-flow)
  - [Azure Service Fabric Considerations](#azure-service-fabric-considerations)
  - [Security Recommendations](#security-recommendations)
- [Multi-Tenant Angular and .NET Microservices](#multi-tenant-angular-and-net-microservices)
  - [Problem Statement](#problem-statement)
  - [Simplified Request Flow](#simplified-request-flow)
  - [High-Level Request Flow](#high-level-request-flow)
  - [Component Responsibilities and Data Flow](#component-responsibilities-and-data-flow)
  - [Tenant Domains and Identity](#tenant-domains-and-identity)
  - [Authentication and Authorization](#authentication-and-authorization)
  - [Tenant Isolation and Operations](#tenant-isolation-and-operations)
  - [Interview Summary](#interview-summary)
- [Web Security Threats](#web-security-threats)
  - [CSRF](#csrf)
  - [XSS Vulnerability](#xss-vulnerability)
- [Implementation Guidelines](#implementation-guidelines)
- [Security Testing and Operations](#security-testing-and-operations)

## Most Critical Interview Sections

- **Core concepts:** [Authentication](#authentication) establishes who the caller is; [Authorization](#authorization) determines what the caller can do.
- **Delegated access and sign-in:** [OAuth 2.0](#oauth-20) enables API access, while [OpenID Connect](#openid-connect) adds sign-in and identity claims.
- **Browser flows:** [PKCE Authorization Flow](#pkce-authorization-flow) protects Authorization Code flows, and [Bearer Token and Cookie-Based Approaches](#bearer-token-and-cookie-based-approaches) compares common browser security patterns.
- **Token validation:** [JWT-Based Authentication](#jwt-based-authentication) explains the token format, while [Gateway and .NET Backend Access-Token Processing](#gateway-and-net-backend-access-token-processing) covers validation in an API architecture.
- **Architecture and operations:** [Multi-Tenant Angular and .NET Microservices](#multi-tenant-angular-and-net-microservices) covers tenant isolation, and [Security Testing and Operations](#security-testing-and-operations) covers verification and ongoing controls.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Recommended Interview Reading Order

1. [API Security Foundations](#api-security-foundations)
2. [Authentication](#authentication)
3. [Authorization](#authorization)
4. [OAuth 2.0](#oauth-20)
5. [OpenID Connect](#openid-connect)
6. [PKCE Authorization Flow](#pkce-authorization-flow)
7. [JWT-Based Authentication](#jwt-based-authentication)
8. [Gateway and .NET Backend Access-Token Processing](#gateway-and-net-backend-access-token-processing)
9. [Multi-Tenant Angular and .NET Microservices](#multi-tenant-angular-and-net-microservices)
10. [Interview Summary](#interview-summary)

For a basic HTTPS understanding, also review [HTTPS](#https).

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Microsoft Entra ID and OIDC

### What Is the Difference Between Microsoft Entra ID and OIDC?

- **Microsoft Entra ID** is a **cloud Identity and Access Management (IAM) service**. It manages users, groups, applications, authentication, and permissions.
- **OIDC (OpenID Connect)** is an **authentication protocol** built on OAuth 2.0. It defines how an application verifies a user's identity and receives basic profile information.

**In short:** Entra ID is the **identity provider/service**, while OIDC is the **standard protocol** it can use to authenticate users. An application can use Entra ID through OIDC to sign users in.

**Many common enterprise applications use Microsoft Entra ID through OIDC** for user sign-in.

Typical flow:

- The app redirects the user to Entra ID.
- The user authenticates.
- Entra ID returns an **ID token** using OIDC.
- The app verifies the token and establishes the user's session.

This is common for:

- Modern web applications
- SPAs and mobile apps
- SaaS applications
- Internal enterprise portals

For API access, applications often use **OAuth 2.0** alongside OIDC. Older or some enterprise applications may instead use **SAML**, while legacy systems may use other authentication methods.

### Typical Multi-Tenant Angular Flow

This flow uses a shared Angular application, tenant subdomains, Microsoft Entra ID, an API gateway, backend APIs, and Azure Service Bus.

**Main components**

- **Browser and Angular:** Runs the frontend and receives the sign-in tokens.
- **DNS and web server:** Routes the tenant domain to the shared web host.
- **Tenant domain registry:** Maps a verified tenant domain to an application tenant ID and public frontend configuration.
- **Microsoft Entra ID:** Authenticates the user and issues the ID token and access token.
- **API gateway:** Resolves the tenant, validates the access token, and routes API requests.
- **Backend API and downstream services:** Apply authorization and tenant isolation.
- **Azure Service Bus:** Carries asynchronous messages between services.

**Typical flow**

```text
1. Browser -> DNS: Open https://acme.example.com
2. DNS -> Web server: Resolve acme.example.com to the shared web host
3. Web server -> Tenant registry: Resolve the hostname
4. Tenant registry -> Web server: Return tenant ID, branding, theme, assets,
   Entra authority, public client ID, and redirect URI
5. Web server -> Browser: Serve the shared Angular application
6. Browser -> Angular: Bootstrap the app and load tenant-specific configuration
7. Angular -> Entra ID: Redirect to sign-in using Authorization Code + PKCE
8. User -> Entra ID: Authenticate
9. Entra ID -> Angular: Return authorization code
10. Angular -> Entra ID: Exchange the code with PKCE verifier
11. Entra ID -> Angular: Return ID token and access token
12. Angular -> API gateway: Call the API with the access token in Authorization: Bearer
13. API gateway -> Tenant registry: Resolve the hostname to the canonical tenant ID
14. API gateway -> API gateway: Validate token, audience, issuer, expiry, scope,
    tenant membership, and permissions
15. API gateway -> Backend API: Forward request with trusted tenant context
16. Backend API -> Backend API: Validate authorization and tenant boundary again
17. Backend API -> Browser: Return tenant-specific data
```

**Sequence diagram**

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Browser
    participant DNS
    participant WebServer as Web server
    participant Registry as Tenant registry
    participant Angular
    participant Entra as Microsoft Entra ID
    participant Gateway as API gateway
    participant API as Backend API

    User->>Browser: Open https://acme.example.com
    Browser->>DNS: Resolve tenant domain
    DNS-->>Browser: Return shared web host
    Browser->>WebServer: Request application
    WebServer->>Registry: Resolve hostname
    Registry-->>WebServer: Return tenant ID and public configuration
    WebServer-->>Browser: Serve shared Angular app and tenant configuration
    Browser->>Angular: Bootstrap app and apply tenant theme
    Angular->>Entra: Redirect for Authorization Code + PKCE sign-in
    User->>Entra: Authenticate
    Entra-->>Angular: Return authorization code
    Angular->>Entra: Exchange code with PKCE verifier
    Entra-->>Angular: Return ID token and access token
    Angular->>Gateway: Call API with bearer access token
    Gateway->>Registry: Resolve hostname to canonical tenant ID
    Registry-->>Gateway: Return tenant mapping
    Gateway->>Gateway: Validate token and required scope
    Gateway->>API: Forward request with trusted tenant context
    API->>API: Validate authorization and tenant boundary
    API-->>Browser: Return tenant-specific data
```

The **ID token** identifies the signed-in user to Angular. The **access token** authorizes Angular to call the API. Angular should not use the ID token to call APIs.

The tenant registry controls the tenant-specific frontend configuration, but it does not prove that the user is authorized. The backend still validates the access token, tenant membership, and permissions.

**Service-to-service authorization example**

For a synchronous HTTP call:

```text
Backend API A -> Entra ID: Request an app-only access token for Backend API B
Entra ID -> Backend API A: Return a token for API B's audience
Backend API A -> Backend API B: HTTP request with Authorization: Bearer <token>
Backend API B -> Backend API B: Validate audience, issuer, expiry, and app role/scope
Backend API B -> Backend API A: Return the response
```

**Sequence diagram**

```mermaid
sequenceDiagram
    autonumber
    participant APIA as Backend API A
    participant Entra as Microsoft Entra ID
    participant APIB as Backend API B

    APIA->>Entra: Request app-only token for API B
    Entra-->>APIA: Return token for API B audience
    APIA->>APIB: HTTP request with bearer token
    APIB->>APIB: Validate audience, issuer, expiry, and app role/scope
    APIB-->>APIA: Return response
```

This uses a workload identity or managed identity and the OAuth 2.0 client credentials flow. API B should validate the token and authorize the calling application, not trust a client-supplied identity.

An **app-only token** is an OAuth access token issued to an application—not to a human user.

In the service-to-service example:

- **Backend API A** authenticates using its managed identity or workload identity.
- Microsoft Entra ID issues an access token for **Backend API B’s audience**.
- API A sends this token in the HTTP `Authorization: Bearer` header.
- API B validates the token and checks the application permission or app role.

Because no user is involved, the token contains application identity and application permissions, not user claims. This is the **OAuth 2.0 client credentials flow**.

> App-only token = “Which application is calling?”  
> Delegated token = “Which user is calling, on whose behalf?”

For asynchronous communication through Azure Service Bus:

```text
Backend API A -> Entra ID: Request a Service Bus token using its managed identity
Entra ID -> Backend API A: Return a Service Bus authorization token
Backend API A -> Azure Service Bus: Send a tenant-scoped message
Azure Service Bus -> Backend API B: Deliver the message
Backend API B -> Entra ID: Request a Service Bus token using its managed identity
Entra ID -> Backend API B: Return a Service Bus authorization token
Backend API B -> Azure Service Bus: Receive the message
Backend API B -> Backend API B: Validate producer, message schema, tenant, and authorization
```

**Sequence diagram**

```mermaid
sequenceDiagram
    autonumber
    participant APIA as Backend API A
    participant Entra as Microsoft Entra ID
    participant ServiceBus as Azure Service Bus
    participant APIB as Backend API B

    APIA->>Entra: Request Service Bus token using managed identity
    Entra-->>APIA: Return Service Bus authorization token
    APIA->>ServiceBus: Send tenant-scoped message
    ServiceBus-->>APIB: Deliver message
    APIB->>Entra: Request Service Bus token using managed identity
    Entra-->>APIB: Return Service Bus authorization token
    APIB->>ServiceBus: Receive message
    APIB->>APIB: Validate message schema, tenant, and authorization
```

Azure Service Bus uses Entra ID and Azure RBAC to authorize the sending and receiving identities. The message should include trusted tenant context and any required caller context, while the consumer still validates the message contract and tenant boundary.

### What Does a Session Mean?

A **session** is simply the period during which an application considers a user signed in.

The phrase is a little ambiguous because it can mean either:

1. **A browser-side login state**
2. **A server-side session**

The selected sentence is general and does not specify which one.

#### Direct Angular + ASP.NET Core flow

In the recommended Angular flow described in this document, the flow is:

```text
Angular
  ├── receives ID token
  ├── receives access token
  └── sends access token to ASP.NET Core API
```

Here:

- **Angular holds the tokens** in an MSAL/OIDC cache or memory.
- The **ID token** tells Angular who the user is.
- The **access token** proves that Angular may call the API.
- Angular sends the access token in the request:

```http
Authorization: Bearer <access-token>
```

The ASP.NET Core API:

- Validates the access token for every request.
- Builds an in-memory `ClaimsPrincipal`.
- Does **not normally store a server-side session** for the user.

So, in this design, the client has a login/session state, but the API is mostly stateless. The access token is the credential that accompanies each request.

#### What does “session” mean here?

For a direct Angular application, “session” may mean:

> Angular remembers that the user has signed in and retains the tokens needed to call the API.

It does **not necessarily** mean a server-side session.

Angular may keep the tokens in:

- In-memory storage
- An authentication-library cache
- Browser storage, depending on the configuration

The browser does not need a separate session ID in this design. The access token itself acts as the credential.

#### Server-side session with a BFF

A different design is the Backend-for-Frontend, or **BFF**, described in this document.

In this design:

```text
Angular
  └── browser holds a session cookie
          │
          ▼
        BFF server
          ├── stores the session
          ├── stores access and refresh tokens
          └── calls downstream APIs
```

The browser receives a cookie containing a **session ID**:

```text
Session cookie: random-session-id
```

The BFF server stores something like:

```text
random-session-id
  ├── User: Alice
  ├── Access token
  └── Refresh token
```

When Angular sends a request, the browser automatically sends the session cookie. The BFF looks up the session ID in its server-side store and retrieves the user and tokens.

This is a true server-side session.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Choosing Between Direct SPA and BFF

| Criterion | Direct Angular SPA | BFF + server-side session |
|---|---|---|
| Security requirement | Standard browser security is acceptable | Strong protection from browser token theft is required |
| Token exposure | Angular/browser holds access and refresh tokens | Browser holds only a session cookie |
| Complexity | Lower; Angular calls APIs directly | Higher; requires a dedicated backend and session storage |
| Request protection | Bearer tokens; strong XSS defenses are important | Cookie-based; CSRF protection is required |
| Session control | Provider-driven token expiry and revocation | Server can centrally revoke or invalidate sessions |

Choose a **direct Angular SPA** for simpler applications where browser-held tokens are acceptable, such as a project-management dashboard, reporting portal, or customer-facing SaaS application calling its own API.

Choose a **BFF + server-side session** when OAuth tokens must not be exposed to browser JavaScript or when centralized session control is important, such as in banking, healthcare, or high-security administrative applications.

In short: choose the direct SPA for simplicity; choose the BFF when stronger token protection and centralized session control justify the added complexity.

## Simple Comparison

| Design | What the browser holds | Where login state is maintained |
|---|---|---|
| Direct Angular SPA | Access/ID tokens, or a token cache | Mainly in Angular/browser |
| BFF + secure cookie | A session cookie containing a session ID | On the BFF server |
| Traditional server-rendered app | A session cookie | On the server |

So the selected sentence can be interpreted in two ways:

- **Direct SPA:** “The app verifies the token and remembers the signed-in state.”
- **Server-side session:** “The app verifies the token and creates a server-side session.”

The article’s Angular example uses the first approach, while the BFF section describes the second.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## API Security Foundations

API security protects the confidentiality, integrity, and availability of an API and the data and services it exposes. It is not limited to putting a login screen in front of endpoints: each request must be authenticated when required, authorized for the requested action and resource, and handled safely.

Treat requests and values controlled by a client—including query parameters, request bodies, and headers—as untrusted. A valid identity proves who or what is making a request; it does not prove that caller may access every endpoint or record. For each protected request:

1. **Establish the caller:** Validate the credential, token, or session before relying on its identity or claims. Reject requests without valid authentication when authentication is required.
2. **Authorize the action and resource:** Check that the caller may perform the requested operation on the specific resource. Apply ownership and tenant boundaries on the server rather than trusting identifiers supplied by the client.
3. **Validate and limit data:** Validate input against the operation's expected format and constraints, and return only information the caller is allowed to see.
4. **Protect the service:** Use HTTPS, protect secrets, and apply appropriate traffic limits so exposed endpoints and downstream dependencies are not needlessly vulnerable to interception, misuse, or overload.
5. **Observe safely:** Record relevant security events for investigation and auditing, while avoiding credentials, access tokens, and unnecessary sensitive data in logs.

Use layered controls rather than relying on a single gateway or security check. A gateway can help validate requests, route traffic, and enforce shared limits, but services should still apply the authorization and data-access rules that protect their own resources. An unauthenticated or invalidly authenticated request is commonly rejected with **401 Unauthorized**; an authenticated caller that lacks permission is commonly rejected with **403 Forbidden**.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## HTTPS

**HTTPS** is a secure way for a browser to communicate with a website. It combines HTTP, which carries web requests and responses, with TLS, which encrypts and protects that communication.

HTTPS provides:

- **Encryption:** Other people cannot easily read the information being sent.
- **Integrity:** Information cannot be changed unnoticed during transfer.
- **Authentication:** The browser checks that it is talking to the real website, not an impersonator.

HTTPS protects communication between the browser and the server. It does not by itself prove that the website is trustworthy or that its application code is free from vulnerabilities.

### How a Page Loads

Suppose the user enters `https://shop.example.com`. The browser performs the following steps:

1. **Read the URL:** The browser sees that the address uses HTTPS and identifies `shop.example.com` as the website.
2. **Find the server:** DNS converts the website name into an IP address.
3. **Open a connection:** The browser connects to the server over HTTPS port `443`.
4. **Start the TLS handshake:** The server sends a certificate. The browser checks that the certificate belongs to the website and was issued by a trusted certificate authority.
5. **Create secure keys:** The browser and server agree on temporary secret keys for this connection.
6. **Send the page request:** The browser sends an encrypted HTTP request such as `GET /`.
7. **Process the request:** The server application may read data from a database and create the HTML response.
8. **Return the page:** The server sends the encrypted response to the browser.
9. **Display the page:** The browser decrypts the response, loads CSS, JavaScript, and images, builds the page, and draws it on the screen.

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant DNS
    participant Server
    participant App
    participant Database

    User->>Browser: Enter https://shop.example.com
    Browser->>DNS: Find the server's IP address
    DNS-->>Browser: Return IP address

    Browser->>Server: Connect to HTTPS port 443
    Server-->>Browser: Send website certificate
    Browser->>Browser: Verify certificate and create secure keys
    Browser-->>Server: Secure connection established

    Browser->>Server: Send encrypted GET / request
    Server->>App: Process the page request
    App->>Database: Get required data
    Database-->>App: Return data
    App-->>Server: Create HTML page
    Server-->>Browser: Send encrypted HTML response

    Browser->>Browser: Load CSS, JavaScript, and images
    Browser->>Browser: Build the page and display it
    Browser-->>User: Show the website
```

The browser and server encrypt the HTTP request and response with TLS. A network observer may see that a connection exists, but cannot normally read the page request or response.

### What Happens When the User Clicks Login

When the user enters a username and password and clicks **Login**, the browser sends a login request over the same secure HTTPS connection.

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant Server
    participant App
    participant Database

    User->>Browser: Enter credentials and click Login
    Browser->>Browser: Check that required fields are filled
    Browser->>Server: Send encrypted login request
    Server->>App: Process login
    App->>Database: Find the user
    Database-->>App: Return stored password hash
    App->>App: Check password against the hash

    alt Login succeeds
        App-->>Server: Create login session
        Server-->>Browser: Send secure session cookie
        Browser-->>User: Redirect to dashboard
    else Login fails
        App-->>Server: Invalid credentials
        Server-->>Browser: Send login error
        Browser-->>User: Show "Login failed"
    end
```

The server should store a password hash, not the original password. When login succeeds, the server commonly creates a session and gives the browser a secure session cookie. The browser sends that cookie with later requests so the server knows the user is logged in.

HTTPS protects the credentials while they travel. The application is still responsible for checking the password, creating a secure session, and deciding which pages or actions the logged-in user may access.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Authentication

**Authentication** verifies the identity of a user, application, or other caller. A successful check establishes a **principal**—the identity the system will use for subsequent decisions. Authentication is distinct from **authorization**: authentication answers “who is making this request?”, while authorization decides “what may this caller do?” A signed-in user can still lack permission to use a particular feature or access a particular record.

Authentication can be based on different kinds of evidence:

- **Something the caller knows:** such as a password or PIN.
- **Something the caller has:** such as a registered security key or authenticator device.
- **Something the caller is:** such as a biometric characteristic.

**Multi-factor authentication (MFA)** requires evidence from at least two different categories. Asking for two items from the same category does not, by itself, make the sign-in multi-factor.

In a typical sign-in flow, the caller presents proof to an authentication service, which checks the credential and account status and may require additional verification. A successful sign-in establishes a session or results in a token for a particular audience; later requests use that session or token rather than sending the user's password to each API. In federated sign-in, a trusted identity provider verifies the user and supplies a signed authentication result. For service-to-service calls, credentials such as certificates or managed identities authenticate the workload rather than a human user.

The receiving application or API must validate the session or token before trusting the identity it represents. A successful authentication alone does not grant access: authorization policies must still check the caller's permissions for the requested action and resource.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Microsoft Identity Platform

The **Microsoft identity platform** provides Identity and Access Management (IAM) for applications and APIs. It supports sign-in for users and workloads, delegated access to APIs, and single sign-on through standards such as OAuth 2.0 and OpenID Connect (OIDC). It is a platform and set of services and libraries, not a single protocol.

The main parts of an application integration are:

- **Microsoft Entra ID:** The identity provider and directory that authenticates accounts and issues tokens.
- **App registrations:** Configuration that identifies a client application or protected API, including redirect URIs, exposed scopes, and permitted access.
- **Protected APIs:** Resource servers that accept access tokens issued for their audience and enforce authorization.
- **Microsoft Authentication Library (MSAL):** Client libraries applications use to sign users in and acquire tokens.

An application requests only the permissions it needs. The identity provider authenticates the user or workload and issues tokens for the intended client or API; the API remains responsible for validating its access tokens and authorizing each operation.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Microsoft Entra ID

**Microsoft Entra ID** is Microsoft's cloud Identity and Access Management (IAM) service. Workforce identities and customer/external identities have different directory and onboarding needs; the following comparison explains how External ID fits alongside the workforce directory.

### Microsoft Entra External ID and Workforce Entra ID

**Microsoft Entra External ID** supports people outside an organization, including customers, consumers, partners, and vendors. It covers external collaboration and customer identity scenarios, but the account model depends on the scenario:

- **Customer-facing applications:** Customers can sign up themselves and sign in to a portal, mobile app, or SaaS product. Sign-in options can include social identity providers or email one-time passcodes.
- **Partner collaboration:** Suppliers, consultants, and other business guests can be granted access to shared resources, such as files, applications, or Teams channels, without receiving a full employee account.

The key distinction is the intended users and the directory in which their accounts are represented:

| Feature | Microsoft Entra ID (workforce) | Microsoft Entra External ID |
|---|---|---|
| **Primary users** | Employees and internal staff | Customers, consumers, partners, and business guests |
| **Where accounts live** | The organization's workforce directory | Customer accounts can live in a dedicated external tenant; B2B guests are represented in the workforce tenant |
| **Sign-up and onboarding** | Accounts are generally provisioned or invited by IT or HR | Customer apps can support self-service sign-up, branding, and social or email sign-in; partners are invited or onboarded for collaboration |
| **Typical use** | Company email, HR tools, internal applications, and managed devices | Customer portals and mobile apps, or collaboration with external organizations |

Microsoft Entra ID is primarily designed for employees and access to internal company resources. IT teams typically manage employee accounts, devices, and access policies. For customer-facing applications, a separate external tenant keeps customer accounts isolated from the employee directory and supports a branded, self-service experience. In workforce B2B collaboration, external guests instead participate through the workforce tenant.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## MSAL

**Microsoft Authentication Library (MSAL)** is Microsoft's set of client libraries for signing users in and acquiring tokens from the Microsoft identity platform. It supports interactive sign-in and, when permitted by the provider's session and policy, silent token acquisition from a cache or renewal flow.

MSAL is available for different application types, including browser applications and .NET clients. **MSAL Angular** integrates MSAL Browser with Angular applications. The client library helps manage sign-in redirects and token caching; it does not replace API-side token validation or authorization. Browser storage choices have different persistence and exposure trade-offs, and browser code cannot safely protect a client secret.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Microsoft Identity Architecture

An identity integration separates the client that requests access, the identity provider that authenticates and issues tokens, and the API that consumes access tokens:

1. The client application is registered with the identity provider and requests sign-in and the permissions it needs.
2. The identity provider authenticates the user or workload and applies account, consent, and access policies.
3. The provider issues a token for a specific purpose and audience. An ID token is for the client to learn about the sign-in; an access token is for the API named as its audience.
4. The client presents the access token to the API. The API validates the token using trusted provider metadata and applies its own authorization rules.

The provider's signing private key must remain protected by the provider. APIs use the corresponding published public keys to validate signatures; they should also validate relevant claims such as issuer, audience, and expiry. A successful sign-in at the identity provider does not by itself authorize an API operation.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Authorization

**Authorization** determines whether an authenticated principal may perform a particular action on a particular resource. A policy can consider the caller, the requested operation, the target resource, and relevant context such as tenant membership or resource ownership.

Common inputs to authorization decisions include:

- **Scopes:** Delegated permissions representing what a client has been allowed to do on behalf of a user.
- **Roles:** Application or user roles that group permissions.
- **Claims and policy context:** Attributes about the principal or request that a policy evaluates.
- **Resource-level rules:** Ownership, tenant association, status, or other constraints on the specific record being accessed.

Use explicit policies and deny access when a required permission cannot be established. Check authorization at the API or service that owns the resource, not only in the user interface or at an upstream gateway. Validating that a token is genuine is necessary, but it does not replace checking whether its principal may perform the requested action.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## RBAC

**Role-based access control (RBAC)** grants permissions through roles. Administrators assign users or groups to roles such as `Reader`, `Member`, or `Administrator`; the application maps each role to the operations it permits. This reduces the need to assign every permission to every user individually.

Keep roles aligned with job responsibilities and grant only the permissions needed. Avoid treating a role name supplied in a request as trustworthy; roles must come from a validated identity or authorization source. RBAC may not express every record-specific rule, so combine it with resource-level checks—for example, a `Member` role may permit editing only records belonging to that member's tenant. More dynamic policies can also evaluate attributes such as resource ownership or risk context.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Multi-Tenant Security

In a multi-tenant application, every authenticated request must be associated with the correct application tenant, and every operation must remain within that tenant's boundary. A tenant identifier is context for routing and data isolation, not proof of identity or permission. Resolve it from a trusted source, check the user's membership and permissions, and enforce it consistently in APIs, storage, caches, and asynchronous work.

### Tenant Domain Registry

Maintain a server-controlled **tenant domain registry** that maps verified hostnames to canonical application tenant IDs and approved public sign-in configuration. Use the same trusted mapping when serving the application and when processing API requests.

Verify custom-domain ownership before adding a mapping, reject unknown or disabled hostnames, and avoid using a tenant ID copied from a client-controlled header or request body as the authority for access. The registry identifies the tenant context; authentication and authorization checks are still required.

### Tenant-Specific Domains and Custom Domains

Applications commonly identify tenants through either a subdomain under a domain they control, such as `acme.example.com`, or a customer-owned custom domain, such as `portal.customer.org`. Both approaches require a unique, verified hostname-to-tenant mapping.

For custom domains, verify ownership before activation, configure and renew HTTPS certificates, and remove or disable mappings when a domain is no longer authorized. Validate incoming hostnames against the registry rather than trusting arbitrary `Host` or forwarding headers. Keep tenant selection separate from authorization: access to a tenant's hostname must not grant access to that tenant's data.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## OAuth 2.0

**OAuth 2.0** is an authorization framework that lets a client obtain limited access to a protected resource. It defines roles commonly described as the **resource owner** (often the user), **client** (the application requesting access), **authorization server** (which grants access and issues tokens), and **resource server** (the API that accepts access tokens).

In delegated access, a user can authorize a client to request specified permissions, commonly represented by scopes. In service-to-service access, a workload can authenticate as itself using a flow such as the client credentials grant; this represents the application, not a signed-in human. OAuth 2.0 does not require access tokens to use a particular format—an API must follow the issuer's validation rules for the token it receives.

For browser-based applications, use the Authorization Code flow with PKCE. The API should accept only tokens intended for it, validate them, and enforce its own authorization policy. OAuth access tokens provide API access; use OIDC when the client also needs a standardized sign-in identity layer.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## OpenID Connect

**OpenID Connect (OIDC)** is an identity layer built on OAuth 2.0. It defines how a client can authenticate a user and receive an **ID token** containing claims about that authentication. The `openid` scope signals an OIDC request; optional scopes can request additional profile information subject to provider policy and user consent.

The ID token is intended for the client application to validate and use as sign-in information. It is not a substitute for an API access token. The API should validate an access token whose audience identifies that API, while the client validates the ID token's signature and relevant claims, including issuer, audience, expiry, and nonce when used.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Single Sign-On

### Single Sign-On (SSO)

**Single Sign-On (SSO)** lets a user authenticate once and then access multiple applications without signing in again.

For example, after signing in to your company account, you can open:

- Email
- Payroll
- Internal dashboards
- Project-management tools

without entering your password for each application.

#### How SSO works

1. The user opens an application, called the **service provider**.
2. The application redirects the user to a central **identity provider**.
3. The identity provider authenticates the user, typically with a password, MFA, or biometric verification.
4. The identity provider creates a signed authentication assertion or token.
5. The application validates the token and establishes a local session.

```text
User
  │
  ▼
Application ──redirect──► Identity Provider
  │                            │
  │◄── authentication token ──┘
  ▼
Application grants access
```

#### Common SSO protocols

- **SAML 2.0**: Common in enterprise applications.
- **OAuth 2.0**: An authorization framework used to grant delegated access.
- **OpenID Connect (OIDC)**: Built on OAuth 2.0 and commonly used for authentication.
- **Kerberos**: Often used in internal Windows-domain environments.

OIDC and SAML are especially common for web-based SSO.

#### Benefits

- Users remember fewer passwords.
- Organizations can centrally manage access.
- MFA can be enforced at the identity provider.
- User provisioning and deprovisioning become easier.
- Authentication policies can be applied consistently.

#### Risks and considerations

- The identity provider becomes a critical dependency.
- A compromised identity-provider account may expose multiple applications.
- MFA, secure session management, and strong recovery procedures are important.
- Applications must validate tokens, signatures, issuers, audiences, and expiration times.
- Logout behavior can be complex because multiple applications may have separate sessions.

#### SSO vs. social login

**SSO** means one authentication system serves multiple applications, often within an organization.

**Social login** is a specific SSO-style use case where users authenticate through a provider such as Google or Microsoft.

#### Simple example

A company uses Microsoft Entra ID as its identity provider:

```text
Employee signs in to Entra ID
        │
        ├──► Outlook
        ├──► SharePoint
        ├──► Internal HR portal
        └──► Project-management application
```

The employee authenticates once, while the identity provider supplies signed identity information to each application.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

### SSO in Angular Frontend Applications with a .NET Core Backend

#### Recommended architecture

For an Angular frontend with a .NET Core backend, use **OpenID Connect (OIDC)** with **OAuth 2.0 Authorization Code + PKCE**.

```text
Angular SPA ──► Identity Provider ──► Angular SPA
     │                                     │
     └──────── Access token ──────────────┘
                       │
                       ▼
                ASP.NET Core API
```

The identity provider may be Microsoft Entra ID, Auth0, Okta, Keycloak, or another OIDC server.

#### Authentication flow

1. The user opens the Angular application.
2. Angular redirects the browser to the identity provider.
3. The user signs in and possibly completes MFA.
4. The identity provider redirects back to Angular with an authorization code.
5. Angular exchanges the code for:
   - An **ID token** containing user identity
   - An **access token** for calling the backend
   - Optionally, a refresh token
6. Angular sends the access token to the ASP.NET Core API:

```http
Authorization: Bearer <access-token>
```

7. ASP.NET Core validates the token and authorizes the request.

PKCE protects the authorization-code exchange because an Angular SPA cannot safely store a client secret.

#### Angular implementation

Use an OIDC library such as `angular-auth-oidc-client` or `oidc-client-ts`.

Typical configuration:

```typescript
export const oidcConfig = {
  authority: 'https://identity.example.com',
  clientId: 'angular-client',
  redirectUri: 'https://app.example.com/callback',
  postLogoutRedirectUri: 'https://app.example.com',
  responseType: 'code',
  scope: 'openid profile email api.access',
  usePkce: true
};
```

The application should:

- Initiate login through the OIDC library.
- Handle the callback route.
- Store tokens in memory or use a secure backend-managed session.
- Attach the access token to API requests.
- Use the ID token only for identity information, not API authorization.
- Send the access token to the API, not the ID token.

A simple API request:

```typescript
this.http.get('/api/orders', {
  headers: {
    Authorization: `Bearer ${accessToken}`
  }
});
```

For production applications, an HTTP interceptor is preferable:

```typescript
export class AuthInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<unknown>, next: HttpHandler) {
    const token = this.authService.getAccessToken();

    if (!token) {
      return next.handle(request);
    }

    return next.handle(
      request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      })
    );
  }
}
```

#### ASP.NET Core API implementation

Use JWT bearer authentication:

```csharp
builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority = "https://identity.example.com";
        options.Audience = "api";
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true
        };
    });

builder.Services.AddAuthorization();

var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers()
   .RequireAuthorization();
```

Protect controllers or actions:

```csharp
[Authorize]
[ApiController]
[Route("api/orders")]
public class OrdersController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        var userId = User.FindFirst("sub")?.Value;
        return Ok(new { userId });
    }
}
```

For role or permission checks:

```csharp
[Authorize(Roles = "Admin")]
public IActionResult GetAdminData()
{
    return Ok();
}
```

The API must validate:

- Token signature
- Issuer
- Audience
- Expiration
- Required scopes or permissions

#### Scope example

The identity provider should issue an access token for an API scope:

```text
scope=openid profile email api.access
```

The API can enforce that scope:

```csharp
[Authorize(Policy = "ApiAccess")]
public IActionResult Get()
{
    return Ok();
}
```

```csharp
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("ApiAccess", policy =>
        policy.RequireClaim("scope", "api.access"));
});
```

#### Secure backend-for-frontend alternative

A more secure pattern is a **Backend-for-Frontend (BFF)**:

```text
Angular ──► ASP.NET Core BFF ──► Identity Provider
   │                │
   │◄── secure HTTP-only cookie ──┘
   │
   └──────── API requests ─────────►
```

In this pattern:

- Angular does not handle access or refresh tokens directly.
- ASP.NET Core performs the OIDC authorization-code flow.
- The backend stores tokens securely.
- Angular receives an HTTP-only, Secure, SameSite cookie.
- The backend attaches the access token when calling downstream APIs.

This is generally safer for sensitive applications but requires more backend code.

#### Direct SPA versus BFF

| Pattern | Angular handles tokens | Backend handles tokens | Recommended for |
|---|---:|---:|---|
| Direct SPA + JWT | Yes | No | Common public SPA/API applications |
| BFF + secure cookie | No | Yes | Higher-security applications |

#### Important considerations

- Configure the exact Angular callback URL in the identity provider.
- Enable CORS only for the Angular origin.
- Use HTTPS in production.
- Configure the API audience correctly.
- Use short-lived access tokens.
- Do not put a client secret in Angular source code.
- Avoid storing tokens in `localStorage`; an HTTP-only cookie or in-memory storage is safer.
- Implement centralized logout through the identity provider.
- Protect against CSRF when using cookie authentication.
- Configure authorization using scopes and application permissions, not only user identity.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## PKCE Authorization Flow

**Proof Key for Code Exchange (PKCE)** protects the OAuth 2.0 Authorization Code flow when a client cannot safely keep a client secret, such as a browser application. The client creates a high-entropy `code_verifier` and sends a derived `code_challenge` with the authorization request. With the `S256` method, the challenge is a SHA-256 digest of the verifier.

The flow is:

1. The client creates and temporarily retains the verifier, and sends the challenge with the authorization request. It also uses `state` to correlate and protect the redirect flow; OIDC clients use a `nonce` to bind the ID token to the sign-in request.
2. After authenticating the user and obtaining consent when required, the identity provider redirects back with a short-lived authorization code and the original state.
3. The client verifies the returned state and sends the code and original verifier to the token endpoint.
4. The provider checks that the verifier matches the earlier challenge and, if valid, redeems the code and issues tokens.

PKCE helps prevent an intercepted authorization code from being redeemed without the verifier. It does not replace HTTPS, exact redirect-URI validation, state checks, or token validation.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Tokens and Token Security

Tokens carry information or authority between an identity provider, client, and API. Their purpose matters:

- An **ID token** communicates authentication information to the client.
- An **access token** grants access to the API identified by its audience, subject to its scopes, roles, and the API's own policy.
- A **refresh token**, when issued, can be presented to the authorization server to obtain replacement tokens and therefore needs especially careful protection.

Treat tokens as credentials: use HTTPS, request only necessary permissions, keep token lifetimes and storage appropriate to the application, and never put tokens in URLs or logs. Store them only in approved, access-controlled locations; rotate or revoke them when supported and respond to account or credential changes. APIs must validate tokens rather than merely decode them, and must reject tokens that are expired, incorrectly issued, intended for another audience, or missing required permissions.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## JWT-Based Authentication

**JSON Web Token (JWT)** is a compact token format; it is not itself an authentication protocol. A signed JWT commonly contains a header, claims payload, and signature. The header and payload are encoded, not encrypted by default, so anyone holding the token may be able to read its claims.

### JWT Format

A JWT consists of three Base64URL-encoded segments separated by periods:

```text
base64url(header).base64url(payload).signature
```

- The **header** identifies the signing algorithm and token type.
- The **payload** contains claims such as the issuer (`iss`), subject (`sub`), audience (`aud`), and expiration (`exp`).
- The **signature** proves that the token was issued by a trusted party and has not been modified.

The header and payload are encoded, not encrypted. Base64URL encoding is reversible and does not require a secret key, so anyone who obtains a signed JWT can decode its header and payload. Decoding a JWT is therefore not the same as validating it. The signature must be verified with keys from a trusted issuer, and the required claims must be checked before the token is trusted.

An ordinary signed JWT is a **JSON Web Signature (JWS)** and provides integrity and authenticity, not confidentiality. A JWT is confidential only when it uses encryption, such as the **JSON Web Encryption (JWE)** format. Keep sensitive data out of ordinary JWT claims.

| Token | Typical format | Main purpose | Typical lifetime |
|---|---|---|---|
| ID token | JWT | Communicates authentication and identity claims to the client | Minutes |
| Access token | JWT or opaque | Authorizes access to the API identified by its audience | Minutes |
| Refresh token | Usually opaque | Obtains replacement access or other tokens from the authorization server | Days or months |

An API must validate the signature using keys from a trusted issuer and check claims required by its policy, including issuer (`iss`), audience (`aud`), expiration (`exp`), and, where applicable, not-before (`nbf`), scopes, or roles. Use the provider's supported algorithms and key-rotation metadata; do not accept a token merely because it can be decoded or because it contains a familiar-looking claim. Keep sensitive data out of JWT claims unless the token is encrypted and all parties support that design.

### Practical Angular Usage

An Angular application normally uses the **header and payload** of a JWT for informational or usability purposes. It should not use the **signature** to make authorization decisions in the browser.

#### Header

The JWT header is Base64URL-encoded JSON and commonly identifies the signing algorithm and key:

```json
{
  "alg": "RS256",
  "typ": "JWT",
  "kid": "key-1"
}
```

Angular can inspect the header for diagnostics or to identify the signing algorithm and key identifier. It normally should not attempt to validate the JWT itself. API-side validation is the trusted security boundary.

#### Payload

The payload contains claims such as:

```json
{
  "sub": "user-123",
  "aud": "https://api.example.com",
  "exp": 1780000000,
  "scope": "read:orders write:orders",
  "roles": ["Editor"]
}
```

Angular may decode the payload to:

- Display the user's name or email.
- Determine which menu items or buttons to show.
- Decide which routes or features to expose.
- Inspect the token's expiration for UI behavior.

Decoded payload claims are untrusted browser input. A user can modify browser code, call APIs directly, or send crafted requests. The API must independently validate the token and enforce authorization.

#### Signature

The signature is the third JWT segment:

```text
base64url(header).base64url(payload).signature
```

Angular generally sends the complete token to the API without interpreting or verifying the signature. The API verifies the signature using trusted issuer keys and then validates the issuer (`iss`), audience (`aud`), expiration (`exp`), not-before (`nbf`), required scopes or roles, and other application-specific authorization rules.

| JWT component | Angular usage | Security decision? |
|---|---|---|
| Header | Usually ignored; optionally inspected for diagnostics | No |
| Payload | Read claims for display, navigation, and UI features | No |
| Signature | Sent with the complete token to the API; not verified by Angular | No |

The client-side flow is:

```text
JWT received
  -> Angular decodes payload
  -> Angular displays appropriate UI
  -> Angular sends full JWT to API
  -> API verifies signature and claims
  -> API authorizes the operation
```

Angular should generally let an authentication library such as MSAL manage token acquisition and caching rather than manually decoding or manipulating tokens. A useful rule is:

> Angular may use decoded JWT claims to decide what to display. The API must verify the signature and make the authorization decision.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Bearer Token and Cookie-Based Approaches

APIs commonly receive bearer access tokens, while browser applications may also use cookie-backed sessions. These approaches place credentials in different parts of the system and have different exposure and request-forgery trade-offs.

### Backend-for-Frontend and Browser Token Theft Protection

In a typical browser single-page application (SPA), the frontend receives OAuth or OpenID Connect (OIDC) tokens. These may be held in browser storage or client memory. If an attacker exploits **cross-site scripting (XSS)** to run malicious JavaScript in the page, the script can read tokens available to the page and replay them against APIs. Refresh tokens are particularly valuable because they can be used to obtain new access tokens.

A **Backend-for-Frontend (BFF)** is a server-side component dedicated to serving a frontend application. It handles the OAuth/OIDC sign-in exchange and keeps access and refresh tokens on the server, for example in an encrypted session store or server-side cache. The BFF attaches the appropriate access token when it calls downstream APIs. The browser instead holds a session identifier in a cookie configured with `Secure`, `HttpOnly`, and an appropriate `SameSite` value.

An `HttpOnly` cookie prevents JavaScript from reading the cookie value directly, so an XSS flaw cannot use `document.cookie` to extract the session identifier or underlying OAuth tokens. However, an active XSS vulnerability can still cause requests from the user's browser; the BFF does not replace XSS prevention. It reduces browser exposure to OAuth tokens and centralizes token lifecycle management, such as renewal, rotation, and revocation.

A BFF adds a server hop and requires server-side session and token storage. Because browsers automatically attach cookies in some request contexts, cookie-based authentication must also be protected against **cross-site request forgery (CSRF)**.

### Cookie Security Flags

- **`Secure`:** The browser sends the cookie only over HTTPS, preventing transmission over unencrypted HTTP.
- **`HttpOnly`:** Client-side scripts cannot read or modify the cookie through APIs such as `document.cookie`. This helps prevent direct cookie theft through XSS but does not stop malicious scripts from making requests as the signed-in user.
- **`SameSite`:** Controls whether the browser sends the cookie with cross-site requests and can reduce CSRF risk:
  - **`Strict`:** The cookie is not sent with cross-site requests. For example, following an external link to the site may omit the cookie from the initial navigation.
  - **`Lax`:** The cookie is sent on top-level navigations using safe HTTP methods, but generally withheld on cross-site subrequests such as form `POST`s and background `fetch` or `XMLHttpRequest` calls. This is a common default for session cookies.
  - **`None`:** The cookie is sent with cross-site requests. Modern browsers require `Secure` when `SameSite=None`; use this only when cross-site requests or embedding are needed and explicit CSRF defenses are in place.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Session Storage

**Session storage** (`window.sessionStorage` in browsers) is a client-side key-value storage API that persists data for the **lifetime of a single browser tab or window**.

Unlike `localStorage`, data in `sessionStorage` is cleared automatically when the tab or browser window is closed—and it is **not** shared across tabs, even for the same origin. On the server side, people also loosely refer to server-side user sessions such as ASP.NET Core `ISession`, which is a different mechanism tied to a session cookie and server or distributed cache.

### Why Is It Used?

- **Tab-isolated state:** Each browser tab gets its own isolated storage bucket, so working on two records or workflows in two tabs won't overwrite each other.
- **Survives reloads and navigation:** Data stays intact across page refreshes (`F5` / reload), same-tab redirects, and full-page navigations within that tab.
- **Automatic cleanup:** When the user closes the tab, temporary state disappears without requiring manual expiration or cleanup code.
- **No automatic network overhead:** Unlike cookies, `sessionStorage` values are not sent automatically with every HTTP request.

### Where Is It Used?

- **Multi-step forms and wizards:** Holding draft inputs across steps so a user doesn't lose progress on accidental refresh.
- **Per-tab UI or filter state:** Keeping active filters, sort keys, scroll positions, or selected view modes isolated to a single tab.
- **OAuth / SSO or redirect handoffs:** Temporarily storing state or return URLs during a single-tab authentication or payment redirect flow.
- **Short-lived client caches:** Caching non-sensitive view or lookup data for the duration of an active tab session.

### When Not to Use It

- **Sensitive data (tokens, secrets, PII):** Anything in `sessionStorage` is accessible via JavaScript on the page, making it vulnerable to **XSS** (cross-site scripting). Prefer `HttpOnly`, `Secure` cookies for auth tokens or sensitive state.
- **Cross-tab shared state:** If two tabs must immediately share changes—for example, a theme preference, cart badge, or logout broadcast—use `localStorage` (with `storage` events), `BroadcastChannel`, or server/state management.
- **Long-term persistence:** Data needed tomorrow or after closing the browser belongs in `localStorage`, `IndexedDB`, or a backend database.
- **Large or structured/indexed datasets:** Storage limits are typically around **5 MB per origin**. The synchronous string-only API can block the main thread on large reads or writes. Use `IndexedDB` for larger client-side data.
- **Server-side rendering (SSR) without guards:** `window.sessionStorage` does not exist on the server; accessing it unconditionally during SSR throws a `ReferenceError`.

### Quick Comparison

| Feature | `sessionStorage` | `localStorage` | Cookies |
|---|---|---|---|
| **Lifetime** | Until tab/window closes | Until explicitly cleared | Expires by `Max-Age`/`Expires` or session |
| **Tab sharing** | **No** (per tab; duplicated only on `window.open`/clone) | Yes (across tabs/windows on same origin) | Yes (across tabs/windows matching domain/path) |
| **Sent with HTTP requests** | No | No | Yes (unless restricted/not applicable) |
| **Typical capacity** | ~5 MB per origin | ~5–10 MB per origin | ~4 KB per cookie |

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Security Protocols and Standards

These technologies serve related but different purposes:

| Technology | Purpose |
|---|---|
| **OAuth 2.0** | Delegated authorization for clients accessing protected resources |
| **OpenID Connect (OIDC)** | Authentication and identity claims layered on OAuth 2.0 |
| **PKCE** | Binds an authorization-code exchange to the client that initiated it |
| **JWT** | A format for representing signed or encrypted claims |
| **SAML 2.0** | An XML-based protocol commonly used for enterprise single sign-on and identity federation |
| **TLS / HTTPS** | Protects data in transit and authenticates the server endpoint |

Choose a supported protocol and flow for the client type, and use maintained identity libraries rather than implementing protocol cryptography or token parsing yourself. A token format does not determine the token's purpose: validate each token according to its issuer, audience, and intended use.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## API Security Patterns

Use a combination of controls appropriate to the API:

- **Central entry controls:** An API gateway can provide routing, request-size limits, rate limits, and an initial token check.
- **Service-level enforcement:** The service owning a resource validates its expected audience and applies authorization, including object ownership and tenant boundaries.
- **Least-privilege access:** Use narrow scopes or roles and separate identities for users, clients, and workloads.
- **Abuse resistance:** Apply quotas and throttling, validate input, and avoid exposing stack traces or internal details in error responses.
- **Browser-specific protections:** Configure CORS only for intended browser origins; CORS is not authorization. For cookie-based browser sessions, use CSRF defenses. A BFF can keep OAuth tokens server-side.

Treat gateway checks as an additional layer, not a reason for downstream services to trust every forwarded request or client-supplied identity and tenant header.

### Gateway and .NET Backend Access-Token Processing

**Problem statement:** Explain what happens when an API gateway or .NET backend receives an access token, how the application verifies or processes the token, and whether the token is stored on the server side.

The client normally sends an access token to the API gateway in the `Authorization` header:

```http
Authorization: Bearer <access-token>
```

The gateway extracts the token and processes it before routing the request:

1. It determines whether the token is a signed JWT or an opaque token.
2. For a JWT, it obtains the identity provider's published public signing keys, normally through JWKS metadata, and validates the signature and signing algorithm.
3. It checks claims required by its policy, including issuer (`iss`), audience (`aud`), expiration (`exp`), and, when applicable, not-before (`nbf`), scopes, and roles.
4. If the token is opaque, it uses the provider's supported introspection endpoint rather than attempting to decode it.
5. It rejects an invalid, expired, incorrectly issued, or insufficiently privileged token with **401 Unauthorized** or the appropriate authorization error.

The gateway can cache the provider's public signing keys and metadata, but it does not need to store the user's access token as a server-side session. If the gateway forwards the token, the downstream service should validate it again for its own expected audience and apply its own authorization policies. If downstream services expect different audiences, use an appropriate delegated-token exchange or another authenticated internal identity design instead of forwarding a token intended for a different API.

In ASP.NET Core, JWT bearer authentication is typically configured with `AddAuthentication(...).AddJwtBearer(...)`. The bearer handler reads the token from the `Authorization` header, verifies it using trusted issuer metadata and public keys, and creates a `ClaimsPrincipal` for the request. `UseAuthentication()` performs this authentication step, while `UseAuthorization()` evaluates endpoint policies and required scopes or roles. The authenticated claims are available through `HttpContext.User`; authentication establishes the caller's identity, but authorization still decides whether that caller may perform the requested operation.

A **ClaimsPrincipal** represents the authenticated caller in .NET.

It contains one or more **ClaimsIdentity** objects, and each identity contains **claims**—key/value facts about the caller.

Example claims:

```text
sub: user-123
tenant_id: tenant-456
name: Alice
roles: Admin
scope: api.read
```

When an API validates an access token, .NET creates a `ClaimsPrincipal` from the token’s claims. The API then uses it for authorization:

```csharp
if (User.IsInRole("Admin"))
{
    // Allow administrator action
}
```

In short:

> `ClaimsPrincipal` is the .NET representation of “who is calling” and the claims that describe that caller.

It is not the token itself. It is the validated identity and claims created after the token has been verified.

The .NET backend normally does **not** store the access token as a server-side session. It validates the token for each request, builds the request's in-memory principal, and uses that principal to authorize the operation. The backend generally caches only provider metadata and signing keys, not the user's access token.

This is different from a **Backend-for-Frontend (BFF)** design. A BFF can keep OAuth tokens on the server and give the browser a secure, `HttpOnly`, `Secure` session cookie. In a direct SPA flow, the browser instead keeps the access token in its configured MSAL cache and sends it with each API request. A BFF requires CSRF protection, while a direct SPA flow requires strong XSS defenses because browser code can access its token cache.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Microservice Authentication and Authorization

Microservices should authenticate both the end user (when the operation is user-delegated) and the calling workload. The API gateway can validate incoming tokens and route requests, but each service should validate the identity and permissions it relies on rather than trusting a request solely because it came through the gateway.

Use workload identities, managed identities, certificates, or mutual TLS for service-to-service authentication instead of shared, hard-coded credentials. When a downstream API has a different audience, obtain an appropriate delegated token (for example, through an on-behalf-of flow) or use a workload identity with explicitly granted permissions; do not forward a token to a service for which it was not issued. Each service should apply least-privilege policy and enforce tenant and resource boundaries for its own data.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Asynchronous Microservice Security

In a domain-driven design (DDD) architecture, a service can have separate processes for synchronous REST access and asynchronous Azure Service Bus communication. The two processes should use separate authentication and authorization boundaries.

For example, a party service, product service, address service, sales service, and inventory service may each expose a REST API for the read model and run a separate Service Bus process. The REST process serves queries, while the Service Bus process receives commands and reacts to application or system events. Event sourcing can keep the write model and read model separate, with projections updating the read model from domain events.

The security model should distinguish the following:

- **REST authentication:** Verifies the caller accessing the read API.
- **Service Bus authentication:** Verifies the application identity accessing the broker.
- **Service Bus authorization:** Determines whether that identity can send or receive messages.
- **Application authorization:** Determines whether the message's actor or service may perform the domain operation.

These controls are related but not interchangeable.

### REST Read API Process

The REST API process should authenticate and authorize each request independently. It should validate the caller's token or API key, check the requested operation and resource, and enforce tenant boundaries.

A static API key can authenticate a calling service, but it does not provide a useful caller identity or permissions. A shared key has several limitations:

- Every caller using the key is effectively the same identity.
- Anyone who obtains the key receives the same access.
- Revoking one service requires changing the key for every service that uses it.
- The key does not contain user, tenant, role, or scope information.

A static API key is more acceptable when it is unique per calling service, stored in Azure Key Vault, transmitted only over HTTPS, rotated periodically, and mapped by the receiving API to a specific service identity and allowed operations.

A static API key is not suitable for user authentication. For browser or user-delegated access, use Microsoft Entra ID/OIDC access tokens with scopes and roles. For service-to-service REST calls, OAuth 2.0 client credentials with Entra ID is preferable to a static API key.

The read API should authorize:

- Whether the caller may read the requested resource.
- Whether the caller belongs to the requested tenant.
- Whether the caller has the required role or scope.
- Whether the caller may see the requested fields or projections.

An API key alone cannot make these decisions. The API must map the key to a service identity and apply the service's own authorization policy.

### Azure Service Bus Process

The Service Bus process should authenticate to Azure Service Bus independently of the REST API process. The preferred approach is a managed identity:

- A producer identity receives **Azure Service Bus Data Sender** permission.
- A consumer identity receives **Azure Service Bus Data Receiver** permission.
- A service that both sends and receives may require both roles.
- A service that only consumes should not receive sender permission.

Assign the roles at the narrowest practical scope: namespace, topic, queue, or subscription. For topics, sending requires permission on the topic, while receiving requires permission on the subscription.

If managed identity cannot be used:

- Use an SAS policy scoped to the required queue, topic, or subscription.
- Store the SAS secret or connection string in Azure Key Vault.
- Prefer separate sender and receiver policies.
- Avoid namespace-wide shared keys.

Do not use the REST API's static API key as a Service Bus credential. The producer authenticates when sending a message, and the consumer authenticates separately when receiving it. The consumer does not inherit the producer's HTTP authentication context.

### Message Authentication and Authorization

Azure Service Bus authentication proves that an application identity is allowed to interact with the broker. Service Bus authorization determines whether that identity can send or receive. It does not determine whether the message's business operation is authorized.

The consumer should therefore validate messages and authorize domain operations:

- Verify that the message came from a trusted producer.
- Validate the message schema and version.
- Validate tenant and aggregate identifiers.
- Check that the actor or service is authorized to perform the operation.
- Check that the command is valid for the aggregate's current state.
- Detect duplicate or replayed messages.

For commands, the domain command handler should perform business authorization. This is normally an aggregate or domain-policy decision, not a Service Bus decision.

For events, authorization is generally different:

- An event represents something that has already happened.
- The consumer normally uses its own service identity to react.
- The consumer validates the event contract and tenant.
- It does not usually re-authorize the original user unless the consumer must make a new business decision.

For example, an `OrderApproved` event may update the Inventory read model. Inventory does not need to know whether the original user could approve the order; the event is a trusted domain fact. It still needs to verify that the event came from a trusted producer and belongs to the correct tenant.

### Caller Identity and Trusted Message Context

When a command originates from a user request, the command may need to preserve trusted caller context. The producer should add caller claims only after authenticating and authorizing the original caller.

```json
{
  "messageType": "ApproveOrder",
  "tenantId": "tenant-123",
  "actorId": "user-456",
  "actorRoles": ["order-manager"],
  "aggregateId": "order-789",
  "correlationId": "request-123"
}
```

The consumer should not trust arbitrary claims supplied by an untrusted caller. The command should pass through a trusted write API or command gateway, and the message envelope should identify the authenticated producer.

For stronger guarantees, sign the message payload or use a trusted service-specific envelope. Broker authentication alone does not prove the payload's integrity if a message can be modified between the producer and consumer.

There are two common identity patterns:

| Pattern | Use |
|---|---|
| **Service identity propagation** | The message contains an event or command, while each service uses its own managed identity for Service Bus access. The consuming service's permissions determine its access. |
| **Caller or tenant identity propagation** | The message includes trusted caller or tenant context for commands that preserve who initiated the action. The producer adds these claims only after authenticating and authorizing the original caller. |

### DDD and Event-Sourcing Flow

In a DDD architecture with separate read and write models, a secure flow can be:

```text
User
  -> Entra ID authentication
  -> Write gateway or command API
  -> Authorization of the requested command
  -> Service Bus command message
  -> Service Bus process
  -> Command authorization and aggregate validation
  -> Event store
  -> Domain event published to Service Bus
  -> Other services consume the event
  -> Read-model projection updated
  -> REST read API queries the projection
```

The REST API process is not necessarily the command producer. If it is strictly a read-model API, it should remain read-only and should not issue domain commands.

The write model should validate the command against the aggregate and domain policies before recording events. Published domain events should be treated as facts. Consumers should validate event schema, producer, tenant, and message version before updating their projections or triggering further work.

### Azure Service Fabric Considerations

Service Fabric cluster certificates authenticate cluster nodes and secure the Fabric infrastructure. They do not authenticate REST callers or Service Bus clients.

Application processes still need application-level authentication:

- Entra ID/OIDC or per-service OAuth credentials for REST APIs.
- Managed identity or Key Vault-backed SAS credentials for Service Bus.
- TLS for application endpoints.

If the Service Fabric application supports application-managed identities, assign separate identities to the REST and Service Bus workloads. If the cluster exposes only a VM-scale-set identity, all processes on that scale set may share it, which provides less isolation.

### Security Recommendations

1. Replace a shared static API key with per-service credentials or Entra ID/OIDC.
2. Store secrets in Key Vault and rotate them.
3. Use managed identity for Service Bus access.
4. Assign separate sender and receiver permissions at the narrowest scope.
5. Keep REST API authentication separate from Service Bus authentication.
6. Perform command authorization in the domain command handler.
7. Validate event schema, producer, tenant, and message version.
8. Preserve trusted caller context only when the command needs user-level authorization.
9. Treat domain events as facts and use the consumer's own identity for event reactions.
10. Do not rely on Service Fabric cluster certificates for application authentication.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Multi-Tenant Angular and .NET Microservices

The following example applies the identity, authorization, and tenant-isolation principles to a shared Angular frontend and .NET microservices architecture.

### Problem Statement

Design a secure, multi-tenant web application with an Angular frontend, a .NET microservices backend, and an API gateway. Each tenant accesses the application through its own subdomain or verified custom domain. The system must authenticate users, ensure they belong to the tenant they are accessing, authorize their actions, and prevent access to another tenant's data across APIs, services, and storage.

The design should separate **tenant identification**, **authentication**, **authorization**, and **data isolation**. A tenant's domain helps identify the tenant, but does not prove who the user is or what they are allowed to do.

### Simplified Request Flow

This view shows the main path. It omits details such as DNS, token caching, and the authorization-code exchange.

```mermaid
sequenceDiagram
    actor User
    participant App as Browser and Angular app
    participant Registry as Shared tenant domain registry
    participant IdP as Identity provider
    participant Gateway as API gateway
    participant Service as .NET microservice
    participant Database as Shared tenant database

    User->>App: Open tenant domain
    App->>Registry: Resolve verified hostname
    Registry-->>App: Return tenant ID and public configuration
    User->>App: Sign in
    App->>IdP: Start sign-in using OIDC and PKCE
    User->>IdP: Enter credentials
    IdP->>IdP: Verify credentials and authorize requested API access
    IdP-->>App: Return access token after PKCE code exchange
    Note over User,IdP: The identity provider verifies credentials and issues the access token.

    App->>Gateway: Call API with bearer access token
    Gateway->>Registry: Resolve hostname to tenant ID
    Registry-->>Gateway: Return canonical tenant ID
    Gateway->>Gateway: Validate access token
    Gateway->>Service: Forward request and trusted tenant context
    Service->>Service: Check membership, permissions, and tenant scope
    Service->>Database: Query data for this tenant only
    Database-->>Service: Return tenant-scoped result
    Service-->>Gateway: Return API response
    Gateway-->>App: Return response
    App-->>User: Display result
```

### High-Level Request Flow

```mermaid
%%{init: {"theme": "base", "themeVariables": {"sequenceNumberColor": "#808080"}}}%%
sequenceDiagram
    autonumber
    actor User
    participant Browser as Browser
    participant DNS
    participant WebHost as Tenant-aware web host
    participant Registry as Tenant domain registry
    participant Angular as Angular SPA and MSAL
    participant IdP as OIDC identity provider and authorization server
    participant Directory as Identity directory and credential store
    participant SigningKey as IdP protected signing key
    participant TokenCache as MSAL token cache in browser
    participant JWKS as IdP metadata and public signing keys
    participant Gateway as API gateway
    participant Service as .NET microservice
    participant Membership as Tenant membership store
    participant Data as Tenant data store

    User->>Browser: Open https://tenant-domain/
    Browser->>DNS: Resolve tenant-domain
    DNS-->>Browser: Return web host address
    Browser->>WebHost: Request login page over HTTPS
    WebHost->>Registry: Resolve and verify request hostname
    Registry-->>WebHost: Return tenant ID and public sign-in configuration
    WebHost-->>Browser: Return Angular app and public configuration
    Browser->>Angular: Load app for resolved tenant

    User->>Browser: Choose Sign in
    Angular->>Angular: Create state, nonce, and PKCE verifier/challenge
    Angular-->>Browser: Redirect to provider with client ID, redirect URI, scopes, state, nonce, and challenge
    Browser->>IdP: Send OIDC authorization request over HTTPS
    IdP-->>Browser: Display provider sign-in page
    User->>Browser: Enter credentials and complete MFA if required
    Browser->>IdP: Submit credentials directly to identity provider over HTTPS
    IdP->>Directory: Verify credential and account status
    Directory-->>IdP: Return verification result
    Note over IdP,Directory: For password-based accounts, the provider stores a protected verifier (typically a salted hash), not a readable password. A federated setup delegates verification to another identity provider.
    Note over Browser,Angular: The application never receives or stores the user's password.
    IdP->>IdP: Check requested scopes, consent, and exact redirect URI
    IdP-->>Browser: Redirect to Angular callback with one-time authorization code and state
    Browser->>Angular: Deliver code and state to callback
    Angular->>Angular: MSAL checks state and prepares the saved PKCE verifier
    Angular->>IdP: Exchange code and PKCE verifier at token endpoint over HTTPS
    IdP->>IdP: Validate code, client, redirect URI, PKCE, and requested API scopes
    IdP->>IdP: Create access token for the API with identity, audience, scopes, and expiry claims
    IdP->>SigningKey: Sign access token (and ID token) with protected private key
    SigningKey-->>IdP: Return token signature
    IdP-->>Angular: Return signed access token (and ID token) in token response
    Angular->>Angular: MSAL validates ID-token nonce and issuer
    Angular->>TokenCache: Cache tokens using configured MSAL browser storage
    Note over Angular,TokenCache: The access token is returned to Angular, not in the redirect URL. Browser storage is accessible to app JavaScript, so XSS defenses matter.

    Angular->>TokenCache: Request an unexpired access token for the API
    alt Valid access token is cached
        TokenCache-->>Angular: Return cached access token
    else Token is missing or expired
        Angular->>IdP: MSAL requests a replacement silently when the provider session or refresh flow permits
        IdP->>IdP: Validate session or refresh grant and requested API scopes
        IdP->>SigningKey: Sign replacement access token
        SigningKey-->>IdP: Return token signature
        IdP-->>Angular: Return replacement access token, or require interactive sign-in
        Angular->>TokenCache: Update token cache
    end
    Angular->>Gateway: Call API over HTTPS with Authorization: Bearer access-token
    Gateway->>Registry: Resolve request hostname to canonical tenant ID
    Registry-->>Gateway: Return verified tenant mapping
    opt Gateway needs a current public signing key
        Gateway->>JWKS: Retrieve provider's published public signing keys
        JWKS-->>Gateway: Return public keys (JWKS)
    end
    Gateway->>Gateway: Validate token signature, issuer, audience, expiry, and required scope
    Gateway->>Service: Forward request, access token, and trusted tenant context over authenticated channel
    Service->>Service: Validate token for its audience and enforce service policy
    Service->>Service: Apply endpoint policy and check requested resource belongs to tenant
    Service->>Membership: Check user's membership and role in application tenant
    Membership-->>Service: Return membership and permissions
    Service->>Data: Read or change data with tenant ID enforced in the query
    Data-->>Service: Return tenant-scoped result
    Service-->>Gateway: Return authorized API response
    Gateway-->>Angular: Return response over HTTPS
    Angular-->>Browser: Render result
    Browser-->>User: Show tenant data or action result
```

The **identity provider** (for example, Microsoft Entra ID) verifies credentials and issues the tokens; Angular does not generate them. In this direct SPA flow, the identity provider signs the access token with a protected private key. The gateway and services verify that signature using the provider's published public keys; they do not need to ask the identity provider to validate every request.

The identity provider manages the user's credentials in its directory (or delegates verification to a federated provider). The application never stores or receives the user's password. The access token identifies its subject and intended API (**audience**), and usually carries an expiry plus granted scopes or roles. The backend must validate the token and its claims, not merely decode it.

A **federated provider** is an external identity service trusted to authenticate a user, such as Google or the user's organization's Microsoft Entra account. The user signs in with that provider, which verifies their identity and returns a signed token or assertion. The relying application validates the trusted response and uses it to establish the user's session; it does not receive the user's password.

MSAL keeps tokens in its browser cache for later API calls. MSAL Browser uses `sessionStorage` by default; the cache location can be configured. Angular asks MSAL for a valid token before each call. If the access token has expired, MSAL may obtain a replacement silently using the provider's session or refresh flow; if that is not possible, the user must sign in again. The browser sends the access token to the API in the `Authorization: Bearer` header. The gateway and services validate each request and generally cache the provider's public signing keys—not the user's access token as a session. Browser token storage is accessible to JavaScript, so XSS prevention is essential. With a BFF, the server instead keeps API tokens and the browser holds a secure session cookie.

The gateway should pass only a canonical tenant context derived from the verified hostname—not a tenant ID copied from an untrusted client header. The service must still enforce authorization and tenant-scoped data access. If services use separate token audiences, the gateway should obtain a service-specific token through an appropriate delegated-token flow, such as OAuth on-behalf-of, rather than forwarding a token intended for a different API.

If sign-in fails, the identity provider does not return an authorization code or access token. Invalid or expired access tokens should be rejected (typically **401 Unauthorized**); a signed-in user without the required tenant membership or permission should be denied (typically **403 Forbidden**). A **BFF** design is an alternative: the server keeps API tokens and the browser receives a secure session cookie instead of an access token.

### Component Responsibilities and Data Flow

This flow assumes **shared infrastructure**: tenants use the same web host, Angular application, API gateway, microservices, identity provider, and data services. The registry, membership store, and database are shared services; the application keeps each tenant's data separate logically by tenant ID rather than deploying a separate stack for each tenant.

1. **User, browser, DNS, and web host:** The user opens their tenant subdomain or custom domain. DNS directs that hostname to the shared web host. HTTPS protects the browser-to-host connection. The host checks the hostname against the registry before serving the Angular app; the hostname selects tenant configuration but is not proof of identity. The **tenant-aware web host** serves the Angular files; Angular itself runs in the browser. The host is distinct from the **API gateway**, which handles API calls later, though a deployment's reverse proxy or ingress could perform both roles.
2. **Tenant domain registry:** This shared lookup maps a verified hostname to the application's canonical tenant ID and public configuration, such as branding, the identity provider/authority, the public client ID, and the allowed redirect URI. These settings help the app show the right tenant experience and start sign-in; they are not secrets or proof of permission. The registry rejects unknown or disabled domains. The same mapping is checked again for API requests so a client cannot switch tenants by changing a request header. The backend still validates the signed token, tenant membership, and permissions.
3. **Angular and MSAL:** Angular loads the tenant's public configuration and starts sign-in. MSAL creates `state`, `nonce`, and a PKCE verifier/challenge. `state` helps protect the redirect flow, `nonce` ties the identity token to this sign-in, and PKCE ensures that only the app holding the verifier can redeem the authorization code. The browser redirects to the identity provider; Angular does not handle the user's password. After sign-in, MSAL caches the tokens in browser storage (by default, `sessionStorage`) and supplies a valid access token to Angular when it needs to call an API.
4. **Identity provider and directory:** The identity provider displays its own sign-in page and verifies the submitted credentials against its directory, or delegates verification to a federated provider. For password-based accounts, the provider stores a protected verifier (typically a salted hash), not a readable password. Credentials are managed by the provider—not stored in the Angular app or application database—and raw passwords are not returned to the application. After successful authentication, the identity provider checks the client, redirect URI, requested scopes, and consent, then sends a short-lived, single-use authorization code back through the browser. MSAL sends that code and the PKCE verifier to the provider's token endpoint. The **identity provider**, not Angular, creates and signs the access token (and ID token) using its protected private signing key, then returns the token response to Angular over HTTPS. The access token is returned in this response, not in the redirect URL.
5. **Browser and API gateway:** Angular asks MSAL for a token before each API call. MSAL reuses a cached, unexpired access token; when needed and permitted, it requests a replacement silently. If silent renewal fails, the user must sign in interactively. Angular sends the access token as a bearer token over HTTPS. The gateway resolves the hostname to the canonical tenant again and validates the token's signature, issuer, audience, expiry, and required scope. It gets public signing keys from the provider's published metadata (JWKS) and can cache those keys. It validates each request locally; the access token is not a server-side login session.
6. **.NET microservice and membership store:** The gateway forwards the request, token, and trusted tenant context over an authenticated internal connection. The service validates the token for its expected audience and applies its own authorization policy. It checks that the authenticated identity is an active member of this application tenant and has permission for the requested action. The membership store provides that user-to-tenant relationship and role; it is shared, not a separate service per tenant.
7. **Tenant data store and response:** The service constrains its database operation by the validated tenant ID, as well as by the requested resource and permission. In a shared database, tenant-owned rows carry a `tenant_id`; the service must apply that filter consistently. The result returns through the service and gateway to Angular, which displays it to the user. Caches, messages, files, and background jobs need the same tenant scoping.

If each microservice has a distinct token audience, the gateway cannot simply forward a token meant only for the gateway. It must use an appropriate delegated-token exchange for the downstream service, or use another authenticated internal identity design. In either case, a service must not trust a tenant ID or identity claim supplied directly by the browser.

### Tenant Domains and Identity

Maintain a trusted **tenant domain registry**, mapping verified hostnames to application tenant IDs, for example:

| Hostname | Application tenant |
|---|---|
| `acme.example.com` | `tenant-123` |
| `portal.customer.org` | `tenant-456` |

Verify ownership of custom domains and configure HTTPS certificates. Reject unknown domains and guard against host-header spoofing. Treat the hostname as a tenant lookup hint—not as authorization. Do not trust a tenant ID sent by the browser in a URL, request body, or header.

The identity provider may be Microsoft Entra ID or another OIDC-compatible provider. A provider's own tenant or directory ID is not necessarily the same as the application's tenant ID. After sign-in, verify that the authenticated user is a member of the application tenant resolved from the domain. If tenants use different identity providers, keep each provider's configuration and allowed redirect URIs associated with the verified tenant.

### Authentication and Authorization

For an Angular single-page app, use **OpenID Connect (OIDC)** with the **OAuth 2.0 Authorization Code flow with PKCE**. PKCE protects the authorization flow for browser apps, which cannot safely keep a client secret. **MSAL Angular** is one option when using Entra ID.

For a direct SPA flow, the Angular application's web server serves the application files, but it does not handle the user's sign-in or token exchange. The browser runs MSAL and connects directly to Microsoft Entra ID:

1. MSAL redirects the browser to Microsoft Entra ID.
2. Entra authenticates the user and returns a short-lived authorization code to the SPA's registered redirect URI.
3. MSAL exchanges that authorization code, together with the PKCE verifier, at Entra's token endpoint and receives the tokens.
4. Angular sends the access token to the API, usually in the `Authorization: Bearer` header.

The **ID token** tells Angular that the user signed in and contains identity claims for the client. The **access token** is intended for the API and carries the API audience plus delegated scopes or application roles. The API validates the access token's signature, issuer, audience, expiry, and required permissions, and then enforces authorization; Angular should not use an ID token as API authorization.

Microsoft Entra access tokens used for APIs are commonly JWTs, but the token format depends on the issuer and API configuration. Angular should treat a token as a credential, not decode it to make security decisions. A **Backend-for-Frontend (BFF)** architecture changes this flow by keeping OAuth tokens on the server and giving the browser a secure session cookie instead.

The gateway can validate tokens, route requests, and apply rate limits. Each microservice must also enforce authorization because services may be reached through other paths. Check the required **scope** or **role** and whether the user may access the specific resource in that tenant. **Role-based access control (RBAC)** can grant permissions through roles such as Admin and Member; finer-grained policies can consider the action and resource. In .NET, authorization policies are a common way to express these checks.

For browser sessions, a **Backend for Frontend (BFF)** can keep tokens on the server and use a `Secure`, `HttpOnly` cookie. If Angular calls APIs directly, use PKCE and handle tokens carefully to limit exposure to cross-site scripting (XSS). Cookie-based sessions also need **cross-site request forgery (CSRF)** protection. Configure **CORS** with allowed origins; CORS controls browser requests and is not authentication or authorization.

### Tenant Isolation and Operations

Pass tenant context to services only from a trusted, validated source. If the gateway forwards a tenant header, it must replace any client-supplied value, and services should accept it only over authenticated internal communication.

Scope every data operation to the validated tenant. A shared database can use a `tenant_id` on tenant-owned records and enforce tenant filters; separate schemas or databases offer stronger isolation. Apply tenant scoping to caches, messages, background jobs, files, and search indexes as well as databases.

Use HTTPS, least-privilege permissions, secure secret storage (such as Azure Key Vault), and authenticated service-to-service calls (such as managed identities or mutual TLS). Log tenant identifiers and security events for auditing, but never log access tokens or unnecessary sensitive data. Add rate limits and monitor suspicious access patterns.

### Interview Summary

> “I would map each verified tenant domain to an internal tenant ID, but I would not treat the domain as proof of identity or permission. I would use OIDC with Authorization Code and PKCE for Angular sign-in, validate access tokens at the gateway and in each .NET service, and check tenant membership plus role- and resource-level permissions. Every data operation and background process would be tenant-scoped. I would also secure service-to-service calls, store secrets safely, use HTTPS, and monitor for suspicious activity. The key principle is that tenant context and permissions must come from trusted, validated sources—not values the browser can freely choose.”

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Web Security Threats

Browser-based authentication must account for threats that can misuse a user's browser or session. CSRF and XSS affect cookie- and token-based designs differently, so both need explicit defenses.

### CSRF

**Cross-site request forgery (CSRF)** abuses a browser's automatic inclusion of a user's cookies to trigger an unwanted action on a site where that user is authenticated. `SameSite` cookie settings can reduce this risk, but cookie-based BFF sessions still need appropriate CSRF defenses, especially when cross-site requests are intentionally allowed.

### XSS Vulnerability

**Cross-site scripting (XSS)** occurs when untrusted input is rendered or otherwise handled in a way that lets it execute as JavaScript in a user's browser. In a direct SPA token model, malicious script may steal tokens accessible to the page and replay them. An `HttpOnly` session cookie keeps its value out of JavaScript, but does not prevent injected script from making authenticated requests. BFF architecture therefore reduces token theft exposure but does not replace XSS prevention.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Implementation Guidelines

Use these checks when designing or reviewing an authentication and authorization implementation:

1. Choose a trusted identity provider and a protocol appropriate to the client; use OIDC for sign-in and OAuth 2.0 for API access.
2. Use Authorization Code with PKCE for browser and native public clients. Keep confidential-client credentials only in a protected server-side environment.
3. Register exact redirect URIs and request only the scopes or application permissions the client needs.
4. Validate tokens at each API boundary, including signature, issuer, audience, lifetime, and the required scopes or roles.
5. Apply authorization to each operation and target resource; do not rely on UI hiding, gateway-only checks, or untrusted request fields.
6. Enforce tenant membership and data boundaries consistently across APIs, databases, caches, messages, and background processing.
7. Use HTTPS, secure session and cookie settings, protect secrets, and avoid exposing credentials or tokens in logs, URLs, or error messages.
8. Use consistent 401 and 403 responses, while avoiding error details that disclose sensitive account or resource information.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

## Security Testing and Operations

Test the security boundaries as behavior, not just the successful sign-in path. Include cases for:

- Missing, malformed, expired, wrongly signed, or wrong-audience tokens.
- Validly authenticated users with missing scopes, roles, membership, or resource ownership.
- Attempts to access another tenant's records through IDs, headers, hostnames, search, or background jobs.
- Session expiration, sign-out, token renewal, account disablement, and key rotation.
- Rate limits, oversized or malformed requests, and safe handling of authentication and authorization errors.

In operation, monitor authentication failures, denied access, unusual request volume, and suspicious cross-tenant access patterns. Keep identity libraries and dependencies updated, rotate and protect credentials, and maintain an incident response path for compromised accounts or tokens. Log enough context to investigate while excluding passwords, raw tokens, and unnecessary personal data.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>
