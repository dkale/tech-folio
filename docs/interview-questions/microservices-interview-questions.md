# Microservices Interview Questions
*Tricky | Scenario-Based | 2–7 Years*

Source: https://www.youtube.com/watch/xH9bB7oluKc

## Table of Contents

- [1. What happens if payment succeeds but the inventory service fails?](#1-what-happens-if-payment-succeeds-but-the-inventory-service-fails)
- [2. How does the Saga pattern automatically undo previous steps?](#2-how-does-the-saga-pattern-automatically-undo-previous-steps)
- [3. Could you explain the choreography and orchestration styles of the Saga pattern?](#3-could-you-explain-the-choreography-and-orchestration-styles-of-the-saga-pattern)
- [4. Each microservice has its own database, but sometimes you need data from another service. Will you call another service every time or duplicate the data?](#4-each-microservice-has-its-own-database-but-sometimes-you-need-data-from-another-service-will-you-call-another-service-every-time-or-duplicate-the-data)
- [5. Why should each microservice have its own database?](#5-why-should-each-microservice-have-its-own-database)
- [6. Your system has an API gateway and traffic suddenly increases heavily. What would you do?](#6-your-system-has-an-api-gateway-and-traffic-suddenly-increases-heavily-what-would-you-do)
- [7. Why should we use an API gateway instead of calling services directly?](#7-why-should-we-use-an-api-gateway-instead-of-calling-services-directly)
- [8. In microservice architecture, in which scenarios would you choose synchronous and asynchronous communication?](#8-in-microservice-architecture-in-which-scenarios-would-you-choose-synchronous-and-asynchronous-communication)
- [9. One of your services is down, but your application keeps calling it repeatedly. How would you handle this?](#9-one-of-your-services-is-down-but-your-application-keeps-calling-it-repeatedly-how-would-you-handle-this)
- [10. A request fails somewhere across five microservices. How would you debug it?](#10-a-request-fails-somewhere-across-five-microservices-how-would-you-debug-it)
- [11. You want to deploy a new version without downtime. How would you do it?](#11-you-want-to-deploy-a-new-version-without-downtime-how-would-you-do-it)
- [12. A service fails due to a temporary issue. How will you handle this situation?](#12-a-service-fails-due-to-a-temporary-issue-how-will-you-handle-this-situation)
- [13. A payment API is accidentally called twice. How will you ensure that a duplicate payment does not happen?](#13-a-payment-api-is-accidentally-called-twice-how-will-you-ensure-that-a-duplicate-payment-does-not-happen)
- [14. In microservices, how would you handle transactions across multiple services?](#14-in-microservices-how-would-you-handle-transactions-across-multiple-services)
- [15. If one service is getting a heavy load, how will you scale it?](#15-if-one-service-is-getting-a-heavy-load-how-will-you-scale-it)
- [16. You have 10 microservices with environment configurations. How will you manage these configurations across those microservices?](#16-you-have-10-microservices-with-environment-configurations-how-will-you-manage-these-configurations-across-those-microservices)
- [17. Your service works fine in a lower environment but fails in production. How would you debug it?](#17-your-service-works-fine-in-a-lower-environment-but-fails-in-production-how-would-you-debug-it)
- [18. Service A calls Service B. Service B is down. What would happen?](#18-service-a-calls-service-b-service-b-is-down-what-would-happen)
- [19. One microservice is slow and impacting the system. What would you do?](#19-one-microservice-is-slow-and-impacting-the-system-what-would-you-do)
- [20. How would you handle security in microservices?](#20-how-would-you-handle-security-in-microservices)
- [21. When should we not use microservice architecture?](#21-when-should-we-not-use-microservice-architecture)

## Questions and Answers

### 1. What happens if payment succeeds but the inventory service fails?

You have three microservices: order service, payment service, and inventory service. The order service calls payment, and then payment calls inventory. What happens if payment succeeds but the inventory service fails?

If payment succeeds but inventory fails, we get an inconsistent state. Money is deducted, but the item is not reserved. So, the order cannot be completed.

To fix this, we should use:
- **Rollback/refund mechanism:** Reverse the payment.
- **Retry mechanism:** Try the inventory operation again.
- **Saga pattern:** Automatically undo previous steps.

[↑ Back to Top](#table-of-contents)

### 2. How does the Saga pattern automatically undo previous steps?

The Saga pattern works like a step-by-step transaction with a backup plan. A big process is broken into smaller steps—for example, order, payment, and inventory.

Each step completes its own work and saves it. If all steps succeed, the process is done. If any step fails, the system runs a compensating action, which means undoing the previous steps.

For example, if payment succeeds but inventory fails, the Saga triggers a refund to undo the payment.

[↑ Back to Top](#table-of-contents)

### 3. Could you explain the choreography and orchestration styles of the Saga pattern?

**Choreography:** There is no central controller. Each service works independently and reacts to events. For example, when the order service creates an order, it sends an event. The payment service listens to it, processes the payment, and then sends another event. The inventory service listens and continues the process. Basically, services communicate through events and decide themselves what to do next.

**Orchestration:** There is a central coordinator called an orchestrator that controls everything. It tells each service what to do step by step. For example, the orchestrator tells the payment service to process the payment, then tells the inventory service to update the stock. If something fails in between, it also tells the services how to undo their actions. One central service manages the whole flow.

[↑ Back to Top](#table-of-contents)

### 4. Each microservice has its own database, but sometimes you need data from another service. Will you call another service every time or duplicate the data?

In microservices, we should not call another service every time because it can slow things down and create dependencies between services. Instead, a common approach is to duplicate only the required data, called **data replication**.

Services share the required data through events, so each service keeps a small copy of the data it needs. This makes the system faster and more reliable.

[↑ Back to Top](#table-of-contents)

### 5. Why should each microservice have its own database?

Each microservice should have its own database to stay independent. This means one service can change, scale, or even fail without affecting others.

If multiple services share the same database, they become tightly connected. A small change in one service can break others and make the system hard to manage.

[↑ Back to Top](#table-of-contents)

### 6. Your system has an API gateway and traffic suddenly increases heavily. What would you do?

First, I would check dashboards for request rate, p95/p99 latency, gateway CPU and memory, error rates, and downstream service and database health. Scaling the gateway will not fix a database or downstream service that is already saturated.

#### Scale out the gateway

Run multiple identical gateway instances behind one stable entry point. Keep the gateway stateless (or keep session state in a shared store), so any instance can handle a request. Configure an autoscaler with a minimum and maximum instance count and a sustained load target. For example, on Kubernetes, a Horizontal Pod Autoscaler (HPA) can adjust a gateway `Deployment` based on average CPU utilization:

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api-gateway
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api-gateway
  minReplicas: 3
  maxReplicas: 20
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 60
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300
```

The HPA periodically compares observed utilization with the target and changes the desired replica count. Kubernetes schedules the new pods; a cluster autoscaler can add worker nodes if the cluster has no capacity. CPU requests must be set on the gateway containers for this utilization target to be meaningful, and a metrics server must provide CPU measurements. In production, tune the target and replica limits using load tests; request rate per instance or latency can be better signals when CPU does not track saturation. Custom metrics require a metrics adapter. Keep spare capacity because new instances take time to start.

[↑ Back to Top](#table-of-contents)

#### Distribute traffic to healthy instances

The request path is typically:

```text
Client -> external load balancer / ingress -> gateway Service -> ready gateway instances
```

The external load balancer sends traffic to the ingress or service endpoint. The Kubernetes Service then distributes connections to the gateway pods in its ready endpoint list. In other platforms, the load balancer can target registered instances directly. A layer-4 balancer typically distributes connections; a layer-7 balancer can distribute HTTP requests. Round robin is a common default, while least-connections can help when requests take different amounts of time. Health and readiness checks keep unhealthy or not-yet-started instances out of rotation. During scale-in, stop assigning new requests to the instance and allow in-flight requests to finish (connection draining) before it exits. Stateless gateways avoid relying on sticky sessions.

[↑ Back to Top](#table-of-contents)

#### Enforce rate limits

Define a policy for each API or route: the identity to limit (prefer an authenticated user, API key, or tenant; use client IP as a fallback), the allowed rate, and the burst size. For example, allow a tenant to make 10 requests per second with a burst of 20.

A common implementation is a **token bucket**. Keep a bucket with capacity 20 for each tenant and route. Refill it at 10 tokens per second, up to 20. For every incoming request, the gateway atomically refills the bucket and consumes one token. If a token is available, forward the request; otherwise, reject it with **HTTP 429 Too Many Requests** and, where possible, a `Retry-After` header.

Because requests can hit different gateway instances, the limiter needs shared, atomic state (for example, a gateway's distributed rate-limiting feature backed by a shared store). A counter kept only in each instance's memory can let a user exceed the intended limit by spreading requests across instances. Trust forwarded client-IP headers only when they are set by a trusted proxy. Apply limits at the gateway and, for important or costly operations, enforce suitable safeguards in the service as well.

Caching can reduce repeated work when responses are safe to reuse and the cache key correctly separates users or tenants. For long-running work that does not need an immediate result, accept it into a bounded queue (for example, RabbitMQ or Kafka) and return an acknowledgement (often `202 Accepted`); queues smooth bursts but do not increase the downstream system's processing capacity. Monitor queue depth and age, and apply backpressure or reject work when the queue is full.

[↑ Back to Top](#table-of-contents)

### 7. Why should we use an API gateway instead of calling services directly?

We use an API gateway to simplify and secure communication between clients and microservices.

If a client calls services directly, it needs to know multiple service URLs, handle different responses, and manage the complexity. With an API gateway, the client calls one single entry point, and the gateway routes the request to the right service.

It also handles common tasks like authentication, logging, rate limiting, and caching, so each service does not have to do them.

[↑ Back to Top](#table-of-contents)

### 8. In microservice architecture, in which scenarios would you choose synchronous and asynchronous communication?

We should use **synchronous communication** when we need an instant response. For example: login, payment confirmation, and user validation.

We should use **asynchronous communication** when work can happen in the background. For example: sending emails, notifications, updating reports, analytics, long-running tasks, and reducing load during high traffic.

[↑ Back to Top](#table-of-contents)

### 9. One of your services is down, but your application keeps calling it repeatedly. How would you handle this?

If one service is down and our application keeps calling it again and again, it can overload the system and make things worse.

To handle this, we use a few techniques:

1. **Circuit breaker:** Stop calling the failed service for some time after repeated failures and let it recover.
2. **Retry with delay:** Instead of calling immediately again, wait a few seconds before retrying.
3. **Fallback:** Show a default response like “Service unavailable” or “Try again later” instead of failing completely.
4. **Timeout:** Do not wait forever for a response. Wait only for a fixed time, say two seconds, then stop and move on.

[↑ Back to Top](#table-of-contents)

### 10. A request fails somewhere across five microservices. How would you debug it?

First, we should start by tracking the request end to end. Then use a request ID so we can follow the same request across all microservices in the logs.

Check the logs step by step to see where it fails. Then check each service one by one. Look at the logs, errors, and response codes. Verify whether any service is slowing down or returning the wrong data.

Check dependencies like databases, API calls, or queues.

Finally, use tools like distributed tracing—for example, Zipkin or another tool—and monitoring dashboards to quickly spot the failing service. Once found, fix the issue and add alerts to catch it earlier next time.

[↑ Back to Top](#table-of-contents)

### 11. You want to deploy a new version without downtime. How would you do it?

We should use zero-downtime deployment techniques:

1. **Blue/green deployment:** Run the old and new versions side by side. Switch the traffic to the new version once it is ready.
2. **Rolling deployment:** Update servers one by one so the application stays live.
3. **Canary deployment:** Release to a small group first, then gradually release to all users.

This way, users do not face downtime during updates.

[↑ Back to Top](#table-of-contents)

### 12. A service fails due to a temporary issue. How will you handle this situation?

In this situation, we should use a retry-and-delay mechanism. If the service fails, wait for a few seconds and try again. Limit retries—for example, to three times—to avoid overload.

We could use a circuit breaker here as well. If it keeps failing, stop calling it for some time.

We could also add a fallback, like showing “Try again later” or using cached data.

[↑ Back to Top](#table-of-contents)

### 13. A payment API is accidentally called twice. How will you ensure that a duplicate payment does not happen?

We should use **idempotency**. Basically, send a unique transaction ID with each payment request. If the same request comes again, the system checks the ID and ignores duplicates.

Store the request status to prevent double processing.

[↑ Back to Top](#table-of-contents)

### 14. In microservices, how would you handle transactions across multiple services?

In microservices, we do not use one database transaction across services like in a monolith because each service has its own database.

Instead, we use the Saga pattern, as covered in an earlier question. The transaction is broken into small steps, and each service completes its part.

If all steps succeed, the transaction is complete. If something fails in between, we do not roll back like a database. Instead, we run a compensating action, which means undoing the steps.

For example, if payment is done but inventory fails, we trigger a refund.

[↑ Back to Top](#table-of-contents)

### 15. If one service is getting a heavy load, how will you scale it?

We can scale horizontally by adding more instances of the service and use a load balancer to distribute traffic.

We can also enable auto-scaling so instances can increase or decrease based on the traffic. If needed, we can also optimize the code or add caching to reduce the load.

[↑ Back to Top](#table-of-contents)

### 16. You have 10 microservices with environment configurations. How will you manage these configurations across those microservices?

We will use a centralized configuration management system where all configurations are stored in one place. Each service will fetch configurations from there.

This helps with easy updates and consistency, and avoids hardcoding configuration in services.

[↑ Back to Top](#table-of-contents)

### 17. Your service works fine in a lower environment but fails in production. How would you debug it?

First, we will check the logs to find the errors, compare configurations between environments, and verify environment variables.

We will also check the data differences and external dependencies. If needed, we could also try to reproduce the issue in a staging environment.

[↑ Back to Top](#table-of-contents)

### 18. Service A calls Service B. Service B is down. What would happen?

In this case, Service A's request will fail or get delayed.

To handle this, we can use retries with limits, timeouts, and the circuit breaker pattern to stop repeated calls. We can also return a fallback response so the system does not completely fail.

[↑ Back to Top](#table-of-contents)

### 19. One microservice is slow and impacting the system. What would you do?

First, we will find the cause using logs and monitoring. Then we can optimize the code, improve the database queries, or add caching.

We could also scale the service by adding more instances. We could use timeouts or asynchronous calls to reduce the impact on other services.

[↑ Back to Top](#table-of-contents)

### 20. How would you handle security in microservices?

First, we will secure APIs using authentication and authorization, like JWT or OAuth, and use HTTPS for all communication.

Then we will validate inputs, avoid exposing sensitive data, and use an API gateway for centralized security.

Each service should have proper access control, and secrets should be stored securely.

[↑ Back to Top](#table-of-contents)

### 21. When should we not use microservice architecture?

We should not use microservices for a small or simple application. If the team is small or not experienced, microservices add unnecessary complexity.

Also, if strong coordination and fast deployment are needed, a monolith is better.

Microservices are useful only when the system is large and needs scalability.

[↑ Back to Top](#table-of-contents)