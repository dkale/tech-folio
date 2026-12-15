# Cordance Interview Questions
Interview questions from Cordance company

<a id="table-of-contents"></a>
## Table of Contents

- [How Will You Prevent a Single Product from Being Ordered by More Than One User on the Amazon Website? Treat this for a distributed microservice-based architecture where there is a separate order service and a separate inventory service.](#amazon-inventory-reservation-question)
- [How can you be confident about AI-generated code when AI also implements unit test cases and says that the feature is working? How can you guarantee that AI will produce code business logic that is fully compliant with the business requirements and satisfies the acceptance criteria undisputedly, and also leaves no edge case scenarios out?](#ai-generated-code-confidence)

<a id="amazon-inventory-reservation-question"></a>

## How Will You Prevent a Single Product from Being Ordered by More Than One User on the Amazon Website? Treat this for a distributed microservice-based architecture where there is a separate order service and a separate inventory service.

<a id="amazon-question-table-of-contents"></a>
### Table of Contents

- [30-Second Spoken Summary](#30-second-spoken-summary)
- [Structured 90-Second Spoken Walkthrough](#structured-90-second-spoken-walkthrough)
    - [Sequence Diagram](#sequence-diagram)
- [Top 3 Follow-Up Questions and Spoken Answers](#top-3-follow-up-questions-and-spoken-answers)
    - [Prime Day flash sale](#prime-day-flash-sale)
    - [Three-item order with one out-of-stock item](#three-item-order-with-one-out-of-stock-item)
    - [Late payment and TTL expiry race condition](#late-payment-and-ttl-expiry-race-condition)

<a id="30-second-spoken-summary"></a>
### 30-Second Spoken Summary

"To guarantee we never oversell the last unit across separate **Order** and **Inventory** services, I use a **Saga** with **short-lived inventory reservations** rather than **distributed locks**. When an order is placed, the **Order Service** saves it as **PENDING** and uses the **Transactional Outbox pattern** to reliably emit a **ReserveInventory** command. Inside the **Inventory Service**, I check a **reservation ledger** by `order_id` for **idempotency**, then run a single **atomic conditional update**—`SET available = available - 1, reserved = reserved + 1 WHERE sku_id = ? AND available >= 1`. Only one concurrent request can match that condition; the winner gets a **5-to-10-minute TTL hold** while payment runs, and the loser gets an immediate **out-of-stock failure**. Depending on payment or **TTL expiry**, the hold **atomically transitions** to either **COMMITTED** or **RELEASED** back to available stock."

```text
**SKU** stands for **Stock Keeping Unit**. An SKU ID identifies a **product variant**, not an individual physical unit.

For example, two iPhones of the same model, storage capacity, color, and condition normally have the same SKU ID. Each physical phone would instead have its own serial number or IMEI. If the iPhones differ by storage, color, or another sellable attribute, they typically have different SKU IDs.
```

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="structured-90-second-spoken-walkthrough"></a>
### Structured 90-Second Spoken Walkthrough

```text
"To guarantee that two users can never order the last unit of a product in a distributed microservices setup, I would avoid distributed locks across services and instead combine **atomic reservations in the Inventory Service** with an **idempotent Saga and Transactional Outbox** between the Order and Inventory services.
```

Here is how the flow works end-to-end:

<a id="sequence-diagram"></a>
#### Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Client
    participant Order as Order Service
    participant OrderDB as Order Database
    participant Outbox as Transactional Outbox
    participant Publisher as Outbox Publisher
    participant Broker as Message Broker
    participant Inventory as Inventory Service
    participant InventoryDB as Inventory Database
    participant Payment as Payment Service
    participant Sweeper as TTL Sweeper

    Client->>Order: Checkout with idempotency key
    Order->>OrderDB: Create order in PENDING state
    Order->>OrderDB: Write ReserveInventory event to outbox
    Publisher->>Outbox: Poll for unpublished events
    Outbox-->>Publisher: Return ReserveInventory event
    Publisher->>Broker: Publish ReserveInventory command
    Broker-->>Inventory: Deliver ReserveInventory command
    Inventory->>InventoryDB: Check reservation ledger by order_id
    Inventory->>InventoryDB: Atomic conditional stock update

    alt Stock is available
        InventoryDB-->>Inventory: One row updated
        Inventory->>InventoryDB: Save RESERVED entry with TTL
        Inventory-->>Order: InventoryReserved
        Order->>Payment: Process payment

        alt Payment succeeds
            Payment-->>Order: Payment succeeded
            Order->>Inventory: ConfirmInventory
            Inventory->>InventoryDB: RESERVED to COMMITTED
        else Payment fails or checkout is abandoned
            Payment-->>Order: Payment failed
            Order->>Inventory: ReleaseInventory
            Inventory->>InventoryDB: RESERVED to RELEASED
            InventoryDB-->>Inventory: Restore available stock
        end
    else Stock is unavailable
        InventoryDB-->>Inventory: Zero rows updated
        Inventory-->>Order: OutOfStock
    end

    opt TTL expires before payment confirmation
        Sweeper->>InventoryDB: RESERVED to EXPIRED
        InventoryDB-->>Sweeper: Restore available stock
    end
```

**First, when the user clicks Buy Now or Checkout:**
The client sends an order request with an **idempotency key** to the **Order Service**. The Order Service creates the order in a `PENDING` state and, in the exact same local database transaction, writes a `ReserveInventory` event to an **Outbox table**. Using the Outbox pattern guarantees we never lose the event if the service crashes right after writing the order.

> **Outbox dispatch:** The Order Service does not dispatch the `ReserveInventory` command directly during the checkout request. A background outbox publisher or relay polls the outbox table, publishes the event to a message broker, and retries if delivery fails. The Inventory Service consumes that event asynchronously.

> **TTL sweeper:** A TTL sweeper is a background process that finds reservations whose time-to-live has expired. It changes the reservation from `RESERVED` to `EXPIRED` and returns the reserved stock to the available inventory count, preventing inventory from remaining held indefinitely when payment is not completed.

**Second, inside the Inventory Service:**
When the Inventory Service consumes that command, it first checks a **Reservation Ledger table** using the `order_id` to ensure idempotency—so if the message is retried, we don't reserve stock twice.
To prevent race conditions when two users hit the service at the same millisecond for the last item, I wouldn't lock the row across network calls. Instead, I'd execute a **single atomic conditional update** in the database:
`UPDATE inventory SET available = available - 1, reserved = reserved + 1 WHERE sku_id = ? AND available >= 1`.
Because the database serializes writes on that row and checks `available >= 1` atomically, only one request gets a row-affected count of 1. The second user immediately gets an `OutOfStock` event and a clean error message. The winning reservation is saved in the ledger with a short **TTL, say 5 to 10 minutes**.

**Third, handling payment and finalization:**
Once the Order Service receives `InventoryReserved`, it processes payment.

- If **payment succeeds**, it sends a `ConfirmInventory` event, and the Inventory Service atomically flips the reservation status from `RESERVED` to `COMMITTED` and deducts from `reserved` stock.
- If **payment fails, the user abandons checkout, or the TTL expires**, either a `ReleaseInventory` event or a background sweeper transitions the reservation from `RESERVED` to `RELEASED` and adds that 1 unit back to `available` stock.

**Finally, for scale and reliability:**
I would partition the Inventory database by `sku_id` so high-demand items don't create cross-shard contention, and guard every state transition—`RESERVED` to `COMMITTED` or `RELEASED`—with conditional checks so out-of-order or duplicate messages can never corrupt the inventory count."

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="top-3-follow-up-questions-and-spoken-answers"></a>
### Top 3 Follow-Up Questions and Spoken Answers

<a id="prime-day-flash-sale"></a>
#### 1. "What happens during a Prime Day flash sale when 100,000 users hit that same SKU at once?"

**Spoken answer:**

"If 100,000 requests hit a single database row simultaneously, row-level lock contention in the relational database becomes a bottleneck. For ultra-hot SKUs, I would put an **in-memory Redis gatekeeper** in front of the Inventory Service. We load the hot SKU's available count into Redis and run an atomic **Lua script** that checks `stock >= 1` and decrements it in sub-millisecond time. The 99,999 losing requests get rejected immediately at the cache layer without touching the database, and only the winning requests flow through to create durable reservations in the Inventory DB."

<a id="three-item-order-with-one-out-of-stock-item"></a>
#### 2. "What if an order has 3 items, and items 1 and 2 succeed, but item 3 is out of stock?"

**Spoken answer:**

"I handle that as a **all-or-nothing batch reservation** inside the Inventory Service using a compensating Saga action. If all items live on the same shard, we wrap all three conditional updates in a single local ACID transaction so it rolls back automatically if item 3 fails. If the items live on different database shards, the Order Service orchestrates parallel reservations; as soon as item 3 returns `OutOfStock`, the Order Service emits `ReleaseInventory` commands for items 1 and 2, transitioning their ledger entries from `RESERVED` to `RELEASED` and restoring their available stock."

<a id="late-payment-and-ttl-expiry-race-condition"></a>
#### 3. "How do you prevent a race condition between a late payment arriving right as the 10-minute TTL expires?"

**Spoken answer:**

"That comes down to **strict state-machine transitions guarded by conditional writes** on the reservation ledger. Both the payment confirmation worker and the TTL expiry sweeper execute conditional updates:

- The payment path runs `UPDATE reservations SET status = 'COMMITTED' WHERE order_id = ? AND status = 'RESERVED'`.
- The expiry sweeper runs `UPDATE reservations SET status = 'EXPIRED' WHERE order_id = ? AND status = 'RESERVED'`.

Because both require `status = 'RESERVED'`, the database guarantees only one wins. If the TTL sweeper already expired the reservation and returned the unit to available stock, the late payment's conditional update affects zero rows—so we immediately trigger a **payment refund** instead of shipping an unreserved item."

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="ai-generated-code-confidence"></a>
## How can you be confident about AI-generated code when AI also implements unit test cases and says that the feature is working? How can you guarantee that AI will produce code business logic that is fully compliant with the business requirements and satisfies the acceptance criteria undisputedly, and also leaves no edge case scenarios out?

<a id="ai-question-table-of-contents"></a>
### Table of Contents

- [Don't let AI become the authority on its own correctness](#dont-let-ai-become-the-authority)
- [Establish traceability between requirements, implementation and tests](#requirements-implementation-test-traceability)
- [Use independent verification mechanisms](#independent-verification-mechanisms)
- [How do you ensure edge cases are not missed?](#ensure-edge-cases-are-not-missed)
- [Introduce measurable quality gates](#measurable-quality-gates)
- [Can we guarantee that no edge case is missed?](#guarantee-no-edge-cases-missed)
- [Interview-ready answer](#interview-ready-answer)
- [An additional point that can distinguish you as an architect](#architect-distinguishing-point)

This is an excellent question, particularly for someone interviewing for a Technical Architect or Lead Engineer position. The interviewer is testing whether you understand the **limitations of AI-assisted software development, software quality assurance, and engineering accountability**.

The most important point to communicate is:

**You cannot guarantee correctness simply because AI-generated code passes AI-generated unit tests. You need independent verification mechanisms, traceability to business requirements, and human accountability.**

In fact, I would challenge one assumption in the question: AI cannot independently certify that its own implementation is correct. The same misunderstanding of a business requirement can influence both the implementation and the tests it generates.

Let's break down how I would approach this.

<a id="dont-let-ai-become-the-authority"></a>
### **1. Don't let AI become the authority on its own correctness**

Consider this scenario:

A business requirement says:

"When a customer places an order, a discount of 10% should be applied if the order value exceeds ₹10,000, except for promotional products."

AI might interpret this incorrectly and implement:

```
if (order.Total >= 10000)
{
    order.ApplyDiscount(10);
}
```

It might also generate a unit test:

```
[Fact]
public void Should_Apply_Discount_When_Order_Exceeds_10000()
{
    // Arrange
    var order = CreateOrder(15000);

    // Act
    order.ApplyDiscount();

    // Assert
    Assert.Equal(13500, order.Total);
}
```

The test passes. But the implementation completely ignores promotional products.

This is a classic example of **correlated errors**: the implementation and the test share the same incorrect interpretation.

Therefore, I would never treat AI-generated unit tests as independent proof of correctness.

<a id="requirements-implementation-test-traceability"></a>
### **2. Establish traceability between requirements, implementation and tests**

Before asking AI to implement a feature, I would ensure that the business requirements are sufficiently clear and unambiguous.

I would break the requirements into:

- Business rules and constraints.
- Acceptance criteria.
- Positive scenarios.
- Negative scenarios.
- Boundary conditions.
- Exception and failure scenarios.
- Dependencies on other systems.

I would then establish a traceability matrix.

For our discount example:

| Scenario                               | Expected behaviour                                 |
| -------------------------------------- | -------------------------------------------------- |
| Order value ₹15,000                    | Apply 10% discount                                 |
| Order value ₹9,000                     | No discount                                        |
| Order value exactly ₹10,000            | Clarify threshold interpretation                   |
| Promotional product                    | No discount                                        |
| Mixed promotional and regular products | Apply discount only as permitted by business rules |
| Discount already applied               | Prevent duplicate discount                         |

Every business rule should have corresponding test coverage.

This gives us a way to verify that every acceptance criterion has been addressed, rather than relying on AI's assertion that the feature is complete.

**My principle: Requirements drive test cases; test cases should not be derived exclusively from the implementation.**

<a id="independent-verification-mechanisms"></a>
### **3. Use independent verification mechanisms**

I would introduce multiple layers of verification.

**AI-assisted development quality gates**

1. **Requirement validation**

   Human reviews business rules, ambiguities, assumptions and acceptance criteria.
2. **Implementation review**

   AI generates code, but a developer reviews the implementation against the approved requirements and architectural standards.
3. **Independent test design**

   Tests are designed from requirements, preferably by a separate reviewer or testing process, not simply copied from the implementation.
4. **Automated quality checks**

   Run unit tests, integration tests, static analysis, security scans and code coverage checks.
5. **Mutation testing**

   Intentionally introduce defects into the implementation and verify whether the test suite detects them.
6. **Business acceptance testing**

   Validate actual business scenarios with the product owner or business stakeholder.
7. **Production validation**

   Use monitoring, logging, metrics and alerts to identify unexpected behaviour after deployment.

One particularly interesting technique I would mention in an interview is **mutation testing**.

For example, suppose the discount condition is:

```
order.Total > 10000
```

Mutation testing might change it to:

```
order.Total >= 10000
```

If all our tests still pass, it indicates that our test suite may not adequately cover the boundary condition.

This is a useful way to assess the effectiveness of tests rather than merely measuring how many lines of code they execute.

<a id="ensure-edge-cases-are-not-missed"></a>
### **4. How do you ensure edge cases are not missed?**

I would not depend on AI to enumerate every possible edge case. I would use established testing techniques and ask AI to help explore additional scenarios.

Some useful techniques include:

| Technique                | What it helps identify                           |
| ------------------------ | ------------------------------------------------ |
| Boundary value analysis  | Values at, below and above thresholds            |
| Equivalence partitioning | Different categories of valid and invalid inputs |
| Decision table testing   | Combinations of business rules                   |
| State transition testing | Invalid or unexpected state changes              |
| Property-based testing   | Unexpected inputs and invariant violations       |
| Negative testing         | Invalid inputs, failures and exceptions          |
| Concurrency testing      | Race conditions and simultaneous operations      |
| Chaos/fault injection    | Dependency failures and recovery behaviour       |

For instance, in an order-processing microservice, I would specifically test:

- Duplicate order submissions.
- Simultaneous requests for the last available inventory item.
- Payment succeeding while order confirmation fails.
- Message delivery more than once.
- Events arriving out of sequence.
- Service or database unavailability.
- Retrying an operation after a timeout.

These are particularly important in distributed systems because many defects don't appear in isolated unit tests.

For an architecture involving event sourcing, CQRS and Azure Service Bus, I would pay particular attention to idempotency, eventual consistency, message redelivery and failure recovery.

<a id="measurable-quality-gates"></a>
### **5. Introduce measurable quality gates**

I would not allow AI-generated code to move directly into production just because it reports successful tests.

I would establish objective quality gates in the CI/CD pipeline.

For example:

| Quality gate        | Expected outcome                       |
| ------------------- | -------------------------------------- |
| Unit tests          | All pass                               |
| Integration tests   | All pass                               |
| Acceptance criteria | 100% mapped to verification            |
| Code coverage       | Meets agreed thresholds                |
| Static analysis     | No unacceptable critical issues        |
| Security scanning   | No unresolved critical vulnerabilities |
| Architecture review | Complies with architectural standards  |
| Code review         | Approved by responsible engineer       |

One important distinction: 100% code coverage does not mean 100% correctness. Coverage measures execution, not whether the assertions validate the right business behaviour.

<a id="guarantee-no-edge-cases-missed"></a>
### **6. Can we guarantee that no edge case is missed?**

This is where I would give the interviewer a particularly important answer.

**No, we cannot mathematically guarantee that a non-trivial software feature has no undiscovered edge cases simply through testing.**

There are too many possible combinations of inputs, states, dependencies and environmental conditions.

Instead, we should aim for a defensible level of confidence through:

1. Complete and reviewed business requirements.
2. Traceability between requirements and test scenarios.
3. Independent verification of AI-generated implementation.
4. Risk-based testing, prioritising business-critical scenarios.
5. Automated quality gates.
6. Human approval and accountability.
7. Production monitoring and continuous feedback.

For critical business logic, we can also use formal methods, invariants and property-based testing to strengthen confidence beyond conventional example-based unit testing.

The objective is not to trust AI. It is to establish an engineering process in which incorrect AI output is likely to be detected before it causes business impact.

<a id="interview-ready-answer"></a>
### **7. Interview-ready answer**

Here is how I would articulate this as a Technical Architect:

"I think this is one of the most important challenges with AI-assisted software development.

My first principle is that I would never allow AI to become the authority on its own correctness.

If AI generates an implementation and subsequently generates unit tests based on the same interpretation of requirements, both could be wrong in exactly the same way, while all tests still pass.

So, I would approach this through a few engineering practices.

**First, requirement traceability.** Before implementation, I would ensure that business requirements are decomposed into explicit business rules, acceptance criteria, positive scenarios, negative scenarios and boundary conditions. Every acceptance criterion should have a corresponding verification scenario.

**Second, independent verification.** I would not rely exclusively on AI-generated tests. I would have tests independently designed or reviewed against the original business requirements. This could involve a developer, QA engineer or a separate AI review process, with human oversight.

**Third, comprehensive testing.** Apart from unit tests, I would use integration testing, contract testing, boundary value analysis, decision tables, property-based testing and mutation testing. For distributed systems, I would specifically consider concurrency, duplicate messages, retries, idempotency and partial failures.

**Fourth, automated quality gates.** I would enforce static analysis, security scanning, test execution, code review and architectural compliance through CI/CD pipelines.

Finally, I would retain human accountability for business-critical decisions and production releases.

Now, regarding guaranteeing that no edge case is missed, I don't think that's a realistic promise, whether the code is written by AI or a human developer.

What we can do is systematically reduce the probability of defects through requirement traceability, independent validation, risk-based testing and production observability.

**Ultimately, AI can accelerate implementation and testing, but correctness must be established through independent evidence, not AI's confidence in its own output.**"

<a id="architect-distinguishing-point"></a>
### **8. An additional point that can distinguish you as an architect**

I would go one step further and introduce the concept of **Specification-Driven Development**.

Instead of asking AI:

"Implement an order discount feature."

I would provide it with an approved specification containing:

- Business rules.
- Domain constraints and invariants.
- Acceptance criteria.
- API contracts.
- Expected state transitions.
- Failure-handling requirements.
- Test scenarios.

AI would then generate implementation and tests against this specification.

The specification becomes the common reference point for developers, testers, AI agents and business stakeholders.

This also makes future changes safer because we can evaluate whether a code change violates existing business rules.

#### **One final distinction worth remembering**

**AI-generated code passing AI-generated tests**

Evidence that the implementation satisfies the assumptions shared by the code and tests.

**AI-generated code passing independently validated tests derived from approved requirements**

Much stronger evidence of correctness.

My recommendation: In an architect interview, emphasise three phrases:

1. **Separation of implementation and verification.**
2. **Requirements-to-tests traceability.**
3. **Human accountability with automated quality gates.**

These demonstrate that you understand AI not just as a coding productivity tool, but as something that must operate within a disciplined software engineering governance framework.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>