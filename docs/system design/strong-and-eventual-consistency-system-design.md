# Strong Consistency and Eventual Consistency in System Design

<a id="table-of-contents"></a>
## Table of Contents

- [Problem statement](#problem-statement)
- [Use case: E-commerce order placement and fulfilment](#use-case-ecommerce-order-placement-and-fulfilment)
- [1. Where strong consistency is required](#where-strong-consistency-is-required)
    - [A. Inventory reservation](#inventory-reservation)
    - [B. Payment processing](#payment-processing)
    - [C. Order acceptance](#order-acceptance)
- [2. Where eventual consistency is acceptable](#where-eventual-consistency-is-acceptable)
    - [A. Customer notifications](#customer-notifications)
    - [B. Analytics and reporting](#analytics-and-reporting)
    - [C. Search index updates](#search-index-updates)
    - [D. Shipping and fulfilment](#shipping-and-fulfilment)
- [3. Putting everything together: System architecture](#system-architecture)
- [4. How a Saga handles the distributed transaction](#how-a-saga-handles-the-distributed-transaction)
- [5. A more important system design insight: Consistency is a business decision](#consistency-is-a-business-decision)
- [6. How I would explain this in a technical interview](#interview-explanation)
- [7. One more interesting use case worth exploring](#other-use-case)

<a id="problem-statement"></a>
## Problem statement

Help me identify a business use case where system design needs to incorporate both strong consistency as well as eventual consistency.

A very good business use case to understand the coexistence of **strong consistency and eventual consistency** is an **e-commerce order management and payment processing system**.

This is particularly interesting from a system design perspective because a single business transaction involves multiple services, databases, and downstream processes, each with different consistency requirements.

Let's use a realistic example and examine where each consistency model fits.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="use-case-ecommerce-order-placement-and-fulfilment"></a>
## Use case: E-commerce order placement and fulfilment

Imagine a customer purchasing a laptop from an e-commerce platform.

The system comprises several microservices:

- Order Service
- Inventory Service
- Payment Service
- Pricing and Discount Service
- Notification Service
- Shipping and Fulfilment Service
- Customer Account Service

![E-commerce order processing overview](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjUyMCIgdmlld0JveD0iMCAwIDEyMDAgNTIwIj4KPGRlZnM+PHN0eWxlPgoudHtmb250OiBib2xkIDI1cHggQXJpYWw7ZmlsbDojMTczMjRkfS5ze2ZvbnQ6MThweCBBcmlhbDtmaWxsOiMyOTQ2NWZ9LmJveHtmaWxsOiNmM2Y3ZmI7c3Ryb2tlOiM1MjcxOGU7c3Ryb2tlLXdpZHRoOjI7cng6MTZ9LmNvcmV7ZmlsbDojZTdmMmZmO3N0cm9rZTojMzk3N2I4O3N0cm9rZS13aWR0aDozO3J4OjE2fS5hc3luY3tmaWxsOiNlZWY4ZjE7c3Ryb2tlOiM0Mzg2NWI7c3Ryb2tlLXdpZHRoOjI7cng6MTZ9LmFycntzdHJva2U6IzUzNmY4NztzdHJva2Utd2lkdGg6MztmaWxsOm5vbmU7bWFya2VyLWVuZDp1cmwoI2EpfQo8L3N0eWxlPjxtYXJrZXIgaWQ9ImEiIG1hcmtlcldpZHRoPSIxMCIgbWFya2VySGVpZ2h0PSIxMCIgcmVmWD0iOCIgcmVmWT0iMyIgb3JpZW50PSJhdXRvIj48cGF0aCBkPSJNMCwwIEwwLDYgTDksMyB6IiBmaWxsPSIjNTM2Zjg3Ii8+PC9tYXJrZXI+PC9kZWZzPgo8cmVjdCB3aWR0aD0iMTIwMCIgaGVpZ2h0PSI1MjAiIGZpbGw9IiNmZmYiLz4KPHRleHQgeD0iNjAwIiB5PSI0NSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgY2xhc3M9InQiPkUtY29tbWVyY2Ugb3JkZXIgcHJvY2Vzc2luZzogY29yZSB0cmFuc2FjdGlvbiBhbmQgZG93bnN0cmVhbSBzZXJ2aWNlczwvdGV4dD4KPHJlY3QgeD0iNDcwIiB5PSI4MCIgd2lkdGg9IjI2MCIgaGVpZ2h0PSI3MCIgY2xhc3M9ImJveCIvPjx0ZXh0IHg9IjYwMCIgeT0iMTIzIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBjbGFzcz0idCI+Q3VzdG9tZXIgLyBBUEkgR2F0ZXdheTwvdGV4dD4KPHBhdGggZD0iTTYwMCAxNTAgVjE5MCIgY2xhc3M9ImFyciIvPgo8cmVjdCB4PSI0NzAiIHk9IjE5MCIgd2lkdGg9IjI2MCIgaGVpZ2h0PSI3NSIgY2xhc3M9ImNvcmUiLz48dGV4dCB4PSI2MDAiIHk9IjIzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgY2xhc3M9InQiPk9yZGVyIFNlcnZpY2U8L3RleHQ+CjxwYXRoIGQ9Ik01MzUgMjY1IEwzMDAgMzMwIE02MDAgMjY1IFYzMzAgTTY2NSAyNjUgTDkwMCAzMzAiIGNsYXNzPSJhcnIiLz4KPHJlY3QgeD0iMTcwIiB5PSIzMzAiIHdpZHRoPSIyNjAiIGhlaWdodD0iOTAiIGNsYXNzPSJjb3JlIi8+PHRleHQgeD0iMzAwIiB5PSIzNjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGNsYXNzPSJ0Ij5JbnZlbnRvcnkgU2VydmljZTwvdGV4dD48dGV4dCB4PSIzMDAiIHk9IjM5NSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgY2xhc3M9InMiPkF0b21pYyByZXNlcnZhdGlvbjwvdGV4dD4KPHJlY3QgeD0iNDcwIiB5PSIzMzAiIHdpZHRoPSIyNjAiIGhlaWdodD0iOTAiIGNsYXNzPSJjb3JlIi8+PHRleHQgeD0iNjAwIiB5PSIzNjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGNsYXNzPSJ0Ij5QYXltZW50IFNlcnZpY2U8L3RleHQ+PHRleHQgeD0iNjAwIiB5PSIzOTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGNsYXNzPSJzIj5JZGVtcG90ZW50IHByb2Nlc3Npbmc8L3RleHQ+CjxyZWN0IHg9Ijc3MCIgeT0iMzMwIiB3aWR0aD0iMjYwIiBoZWlnaHQ9IjkwIiBjbGFzcz0iY29yZSIvPjx0ZXh0IHg9IjkwMCIgeT0iMzY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBjbGFzcz0idCI+T3JkZXIgREIgKyBPdXRib3g8L3RleHQ+PHRleHQgeD0iOTAwIiB5PSIzOTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGNsYXNzPSJzIj5QZXJzaXN0IHN0YXRlIGFuZCBldmVudHM8L3RleHQ+CjxwYXRoIGQ9Ik05MDAgNDIwIFY0NTUgSDYwMCBWNDc1IiBjbGFzcz0iYXJyIi8+CjxyZWN0IHg9IjExMCIgeT0iNDY1IiB3aWR0aD0iOTgwIiBoZWlnaHQ9IjQ1IiBjbGFzcz0iYXN5bmMiLz48dGV4dCB4PSI2MDAiIHk9IjQ5NSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgY2xhc3M9InQiPk1lc3NhZ2UgYnJva2VyIOKGkiBOb3RpZmljYXRpb25zIMK3IEFuYWx5dGljcyDCtyBTZWFyY2ggaW5kZXggwrcgRnVsZmlsbWVudDwvdGV4dD4KPC9zdmc+)

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="where-strong-consistency-is-required"></a>
## 1. Where strong consistency is required

Strong consistency is required when allowing temporarily inconsistent data could lead to an incorrect business outcome, financial loss, or violation of a business invariant.

Consider three scenarios.

<a id="inventory-reservation"></a>
### A. Inventory reservation

Suppose there is only one laptop remaining in stock.

Two customers simultaneously attempt to purchase it.

**Initial inventory**

**1 unit**

Available inventory

| Customer A | Customer B |
|---|---|
| Purchase request: 1 laptop | Purchase request: 1 laptop |

**Expected outcome: Only one succeeds.**

Customer A gets the laptop. Customer B gets an out-of-stock response.

If inventory updates use eventual consistency without coordination, both requests might read the available quantity as 1 and successfully reserve it.

This results in overselling.

**Strong consistency requirement:**

- Inventory reservation must be atomic.
- Concurrent requests must be serialized or coordinated.
- Only one request can successfully reserve the last unit.
- The inventory invariant must never be violated.

Possible implementations:
- Database transactions with appropriate isolation.
- Optimistic concurrency using a version or row-version field.
- Atomic conditional updates.
- Distributed locking, where justified.

For example:

```sql
UPDATE Inventory
SET AvailableQuantity = AvailableQuantity - 1
WHERE ProductId = @productId
AND AvailableQuantity >= 1;
```

The application checks the affected row count. Only one competing request can successfully decrement the last unit.

<a id="payment-processing"></a>
### B. Payment processing

Suppose the customer is charged ₹80,000.

You cannot afford to have:
- The customer charged twice.
- An order marked as paid when payment failed.
- Two payment attempts independently settling the same order.

**Strong consistency requirements:**

- Payment ledger entries must be atomic and durable.
- Payment operations must be idempotent.
- Financial balances must maintain their accounting invariants.
- A payment must not be settled twice.

An important distinction: payment gateways are external systems, so you cannot generally guarantee one globally atomic transaction across your database and the payment provider.

Instead, you use idempotency keys, transaction records, reconciliation, and explicit payment states to achieve reliable business outcomes.

<a id="order-acceptance"></a>
### C. Order acceptance

An order should not be confirmed unless the required business conditions are satisfied.

For example:

```text
Order Status:
    Pending
      |
      v
Inventory Reserved?
      |
      v
Payment Authorized?
      |
      v
Order Confirmed
```

The transition from Pending to Confirmed must enforce the necessary business invariants.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="where-eventual-consistency-is-acceptable"></a>
## 2. Where eventual consistency is acceptable

Now consider what happens after the order is confirmed.

Several other business processes need to react to this event.

They don't necessarily need to happen synchronously or immediately.

<a id="customer-notifications"></a>
### A. Customer notifications

Once the order is confirmed:
- Send an order confirmation email.
- Send an SMS.
- Trigger a mobile push notification.

A delay of a few seconds is perfectly acceptable.

The notification service can consume an `OrderConfirmed` event asynchronously.

<a id="analytics-and-reporting"></a>
### B. Analytics and reporting

The business wants to track:
- Daily sales.
- Revenue by product.
- Regional sales performance.
- Customer purchasing patterns.

These reports don't need to reflect every transaction instantaneously.

An analytics database can receive events asynchronously and update its projections eventually.

<a id="search-index-updates"></a>
### C. Search index updates

Suppose the customer purchases the last laptop.

The product search index should eventually reflect that the product is out of stock.

There might be a short period when the search page still displays the product as available.

However, when the customer actually attempts to purchase it, the Inventory Service must validate availability against the authoritative inventory data.

This is a classic example of eventual consistency being acceptable in a read-optimized projection, but not in the transactional decision.

<a id="shipping-and-fulfilment"></a>
### D. Shipping and fulfilment

Once the order is confirmed, the fulfilment service can asynchronously:
- Create a shipment.
- Generate a shipping label.
- Notify the warehouse.
- Schedule pickup.

These activities don't need to participate in the same database transaction as order placement.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="system-architecture"></a>
## 3. Putting everything together: System architecture

Here is how I would design the system using a combination of consistency models.

![Microservices architecture with strong and eventual consistency](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjYxMCIgdmlld0JveD0iMCAwIDEyMDAgNjEwIj4KPGRlZnM+PHN0eWxlPgouaHtmb250OmJvbGQgMjVweCBBcmlhbDtmaWxsOiMxNzMyNGR9LnR7Zm9udDpib2xkIDIwcHggQXJpYWw7ZmlsbDojMTczMjRkfS5ze2ZvbnQ6MTZweCBBcmlhbDtmaWxsOiMyOTQ2NWZ9LmJ7ZmlsbDojZjNmN2ZiO3N0cm9rZTojNTI3MThlO3N0cm9rZS13aWR0aDoyO3J4OjEzfS5je2ZpbGw6I2U3ZjJmZjtzdHJva2U6IzM5NzdiODtzdHJva2Utd2lkdGg6MjtyeDoxM30uZ3tmaWxsOiNlZWY4ZjE7c3Ryb2tlOiM0Mzg2NWI7c3Ryb2tlLXdpZHRoOjI7cng6MTN9LmF7c3Ryb2tlOiM1MzZmODc7c3Ryb2tlLXdpZHRoOjM7ZmlsbDpub25lO21hcmtlci1lbmQ6dXJsKCNtKX0KPC9zdHlsZT48bWFya2VyIGlkPSJtIiBtYXJrZXJXaWR0aD0iMTAiIG1hcmtlckhlaWdodD0iMTAiIHJlZlg9IjgiIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBhdGggZD0iTTAsMCBMMCw2IEw5LDMgeiIgZmlsbD0iIzUzNmY4NyIvPjwvbWFya2VyPjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjEwIiBmaWxsPSIjZmZmIi8+Cjx0ZXh0IHg9IjYwMCIgeT0iNDIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGNsYXNzPSJoIj5NaWNyb3NlcnZpY2VzIGFyY2hpdGVjdHVyZSB3aXRoIHN0cm9uZyBhbmQgZXZlbnR1YWwgY29uc2lzdGVuY3k8L3RleHQ+CjxyZWN0IHg9IjQ4MCIgeT0iNzAiIHdpZHRoPSIyNDAiIGhlaWdodD0iNTUiIGNsYXNzPSJiIi8+PHRleHQgeD0iNjAwIiB5PSIxMDUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGNsYXNzPSJ0Ij5DdXN0b21lciAvIEFQSSBHYXRld2F5PC90ZXh0Pgo8cGF0aCBkPSJNNjAwIDEyNSBWMTYwIiBjbGFzcz0iYSIvPgo8cmVjdCB4PSI0NjUiIHk9IjE2MCIgd2lkdGg9IjI3MCIgaGVpZ2h0PSI2NSIgY2xhc3M9ImMiLz48dGV4dCB4PSI2MDAiIHk9IjIwMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgY2xhc3M9InQiPk9yZGVyIFNlcnZpY2U8L3RleHQ+CjxwYXRoIGQ9Ik01MjAgMjI1IEwyNTAgMjc1IE02MDAgMjI1IFYyNzUgTTY4MCAyMjUgTDk1MCAyNzUiIGNsYXNzPSJhIi8+CjxyZWN0IHg9IjEwMCIgeT0iMjc1IiB3aWR0aD0iMzAwIiBoZWlnaHQ9Ijg1IiBjbGFzcz0iYyIvPjx0ZXh0IHg9IjI1MCIgeT0iMzEwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBjbGFzcz0idCI+SW52ZW50b3J5IFNlcnZpY2U8L3RleHQ+PHRleHQgeD0iMjUwIiB5PSIzMzgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGNsYXNzPSJzIj5JbnZlbnRvcnkgREIgwrcgYXRvbWljIHJlc2VydmF0aW9uPC90ZXh0Pgo8cmVjdCB4PSI0NTAiIHk9IjI3NSIgd2lkdGg9IjMwMCIgaGVpZ2h0PSI4NSIgY2xhc3M9ImMiLz48dGV4dCB4PSI2MDAiIHk9IjMxMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgY2xhc3M9InQiPlBheW1lbnQgU2VydmljZTwvdGV4dD48dGV4dCB4PSI2MDAiIHk9IjMzOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgY2xhc3M9InMiPlBheW1lbnQgREIgwrcgaWRlbXBvdGVuY3k8L3RleHQ+CjxyZWN0IHg9IjgwMCIgeT0iMjc1IiB3aWR0aD0iMzAwIiBoZWlnaHQ9Ijg1IiBjbGFzcz0iYyIvPjx0ZXh0IHg9Ijk1MCIgeT0iMzEwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBjbGFzcz0idCI+T3JkZXIgZGF0YWJhc2U8L3RleHQ+PHRleHQgeD0iOTUwIiB5PSIzMzgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGNsYXNzPSJzIj5Mb2NhbCB0cmFuc2FjdGlvbiArIG91dGJveDwvdGV4dD4KPHBhdGggZD0iTTk1MCAzNjAgVjQwMCIgY2xhc3M9ImEiLz4KPHJlY3QgeD0iNDI1IiB5PSI0MDAiIHdpZHRoPSIzNTAiIGhlaWdodD0iNjUiIGNsYXNzPSJnIi8+PHRleHQgeD0iNjAwIiB5PSI0NDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGNsYXNzPSJ0Ij5NZXNzYWdlIEJyb2tlciAvIEV2ZW50IEJ1czwvdGV4dD4KPHBhdGggZD0iTTUwMCA0NjUgTDE3MCA1MTAgTTU3MCA0NjUgTDQ1MCA1MTAgTTYzMCA0NjUgTDc1MCA1MTAgTTcwMCA0NjUgTDEwMzAgNTEwIiBjbGFzcz0iYSIvPgo8cmVjdCB4PSI2MCIgeT0iNTEwIiB3aWR0aD0iMjIwIiBoZWlnaHQ9Ijc1IiBjbGFzcz0iZyIvPjx0ZXh0IHg9IjE3MCIgeT0iNTQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBjbGFzcz0idCI+Tm90aWZpY2F0aW9uczwvdGV4dD48dGV4dCB4PSIxNzAiIHk9IjU2NSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgY2xhc3M9InMiPkVtYWlsIC8gU01TPC90ZXh0Pgo8cmVjdCB4PSIzNDAiIHk9IjUxMCIgd2lkdGg9IjIyMCIgaGVpZ2h0PSI3NSIgY2xhc3M9ImciLz48dGV4dCB4PSI0NTAiIHk9IjU0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgY2xhc3M9InQiPkFuYWx5dGljczwvdGV4dD48dGV4dCB4PSI0NTAiIHk9IjU2NSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgY2xhc3M9InMiPlJlcG9ydGluZyBwcm9qZWN0aW9uczwvdGV4dD4KPHJlY3QgeD0iNjQwIiB5PSI1MTAiIHdpZHRoPSIyMjAiIGhlaWdodD0iNzUiIGNsYXNzPSJnIi8+PHRleHQgeD0iNzUwIiB5PSI1NDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGNsYXNzPSJ0Ij5TZWFyY2g8L3RleHQ+PHRleHQgeD0iNzUwIiB5PSI1NjUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGNsYXNzPSJzIj5BdmFpbGFiaWxpdHkgcHJvamVjdGlvbjwvdGV4dD4KPHJlY3QgeD0iOTIwIiB5PSI1MTAiIHdpZHRoPSIyMjAiIGhlaWdodD0iNzUiIGNsYXNzPSJnIi8+PHRleHQgeD0iMTAzMCIgeT0iNTQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBjbGFzcz0idCI+RnVsZmlsbWVudDwvdGV4dD48dGV4dCB4PSIxMDMwIiB5PSI1NjUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGNsYXNzPSJzIj5TaGlwcGluZyB3b3JrZmxvdzwvdGV4dD4KPC9zdmc+)

A simplified architecture:

```text
                 Customer
                    |
                    v
              API Gateway
                    |
                    v
              Order Service
                    |
          +---------+---------+
          |                   |
          v                   v
    Inventory Service   Payment Service
          |                   |
          v                   v
    Inventory DB         Payment DB
          |                   |
          +---------+---------+
                    |
                    v
             Order Confirmed
                    |
                    v
             Transactional
                Outbox
                    |
                    v
              Message Broker
                    |
       +------------+------------+
       |            |            |
       v            v            v
 Notification   Analytics    Fulfilment
   Service       Service      Service
       |            |            |
       v            v            v
    Email/SMS    Reporting    Shipping
```

There is an important architectural consideration here.

The diagram is conceptual. The Order, Inventory, and Payment services each own their data. You should not assume that a single ACID database transaction can span all three services.

Instead, use a combination of:

1. Local ACID transactions for operations within individual services.
2. Saga orchestration or choreography for the distributed business transaction.
3. Transactional Outbox to reliably publish events.
4. Idempotent consumers to safely handle duplicate message delivery.
5. CQRS to maintain asynchronously updated read models.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="how-a-saga-handles-the-distributed-transaction"></a>
## 4. How a Saga handles the distributed transaction

Consider this sequence:

| Step | Operation | Consistency |
|---|---|---|
| 1 | Create pending order | Strong within Order DB |
| 2 | Reserve inventory | Strong within Inventory DB |
| 3 | Authorize payment | Strong within Payment provider's transaction boundary |
| 4 | Confirm order | Strong within Order DB |
| 5 | Send confirmation email | Eventual |
| 6 | Update analytics | Eventual |
| 7 | Update search index | Eventual |
| 8 | Initiate fulfilment | Eventual |

What happens if payment authorization fails after inventory reservation?

The Saga initiates a compensating transaction:

```text
Order Created
     |
     v
Inventory Reserved
     |
     v
Payment Failed
     |
     v
Release Inventory
     |
     v
Mark Order Failed
```

Notice that we aren't rolling back one global database transaction.

We're coordinating multiple local transactions and compensating for completed operations when subsequent operations fail.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="consistency-is-a-business-decision"></a>
## 5. A more important system design insight: Consistency is a business decision

One thing worth understanding for architecture interviews is that **strong consistency and eventual consistency aren't necessarily mutually exclusive at the system level.**

The same business entity can have different consistency requirements depending on how it is accessed.

Consider an inventory record:

| Use case | Consistency requirement | Reason |
|---|---|---|
| Reserve inventory | Strong | Prevent overselling |
| Display stock on product page | Eventual | Minor display delay is acceptable |
| Inventory dashboard | Eventual | Reporting can lag |
| Inventory reconciliation | Strong/authoritative validation | Ensure stock accuracy |
| Product availability search | Eventual | Search index is a projection |

The distinction is not necessarily between services or databases. It can exist between different operations on the same underlying business data.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="interview-explanation"></a>
## 6. How I would explain this in a technical interview

Here is an interview-ready soundbite:

> I would take an e-commerce order management system as an example where both strong consistency and eventual consistency are necessary.
>
> For business-critical operations such as inventory reservation, payment processing, and enforcing order invariants, I would require strong consistency. We cannot afford overselling inventory or processing duplicate financial transactions.
>
> However, once the core transaction is completed, several downstream processes such as notifications, analytics, search indexing, and shipping fulfilment can operate asynchronously.
>
> I would use a Saga pattern to coordinate the distributed transaction across independently owned microservices, with compensating transactions for failures. I would use the Transactional Outbox pattern to reliably publish domain events and CQRS to maintain eventually consistent read models.
>
> The key architectural decision is to identify business invariants and determine where immediate consistency is essential versus where temporary inconsistency is acceptable.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

---

<a id="other-use-case"></a>
## 7. One more interesting use case worth exploring

Given your experience with financial portfolio applications and payment integration, another particularly compelling example is a **banking system with account transfers**.

Imagine transferring ₹10,000 from Account A to Account B.

- Debiting and crediting accounts must preserve financial invariants.
- The ledger must be consistent and auditable.
- Account balances displayed in dashboards may be projections.
- Transaction notifications can be asynchronous.
- Spending analytics can be eventually consistent.
- Monthly statements can be generated asynchronously.

![Bank transfer: authoritative ledger and asynchronous projections](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjM5MCIgdmlld0JveD0iMCAwIDEyMDAgMzkwIj4KPGRlZnM+PHN0eWxlPi5oe2ZvbnQ6Ym9sZCAyNnB4IEFyaWFsO2ZpbGw6IzE3MzI0ZH0udHtmb250OmJvbGQgMjNweCBBcmlhbDtmaWxsOiMxNzMyNGR9LnN7Zm9udDoxOHB4IEFyaWFsO2ZpbGw6IzI5NDY1Zn0uYntmaWxsOiNmM2Y3ZmI7c3Ryb2tlOiM1MjcxOGU7c3Ryb2tlLXdpZHRoOjI7cng6MTZ9Lmd7ZmlsbDojZWVmOGYxO3N0cm9rZTojNDM4NjViO3N0cm9rZS13aWR0aDoyO3J4OjE2fS5he3N0cm9rZTojNTM2Zjg3O3N0cm9rZS13aWR0aDozO2ZpbGw6bm9uZTttYXJrZXItZW5kOnVybCgjbSl9PC9zdHlsZT48bWFya2VyIGlkPSJtIiBtYXJrZXJXaWR0aD0iMTAiIG1hcmtlckhlaWdodD0iMTAiIHJlZlg9IjgiIHJlZlk9IjMiIG9yaWVudD0iYXV0byI+PHBhdGggZD0iTTAsMCBMMCw2IEw5LDMgeiIgZmlsbD0iIzUzNmY4NyIvPjwvbWFya2VyPjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iMzkwIiBmaWxsPSIjZmZmIi8+PHRleHQgeD0iNjAwIiB5PSI0NSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgY2xhc3M9ImgiPkJhbmsgdHJhbnNmZXI6IGF1dGhvcml0YXRpdmUgbGVkZ2VyIHZzLiBhc3luY2hyb25vdXMgcHJvamVjdGlvbnM8L3RleHQ+CjxyZWN0IHg9IjEwMCIgeT0iMTAwIiB3aWR0aD0iMzMwIiBoZWlnaHQ9IjEyMCIgY2xhc3M9ImIiLz48dGV4dCB4PSIyNjUiIHk9IjE0NSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgY2xhc3M9InQiPkFjY291bnQgQTwvdGV4dD48dGV4dCB4PSIyNjUiIHk9IjE4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgY2xhc3M9InMiPkRlYml0IOKCuTEwLDAwMDwvdGV4dD4KPHJlY3QgeD0iNzcwIiB5PSIxMDAiIHdpZHRoPSIzMzAiIGhlaWdodD0iMTIwIiBjbGFzcz0iYiIvPjx0ZXh0IHg9IjkzNSIgeT0iMTQ1IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBjbGFzcz0idCI+QWNjb3VudCBCPC90ZXh0Pjx0ZXh0IHg9IjkzNSIgeT0iMTgwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBjbGFzcz0icyI+Q3JlZGl0IOKCuTEwLDAwMDwvdGV4dD4KPHBhdGggZD0iTTQzMCAxNjAgSDc2MCIgY2xhc3M9ImEiLz48dGV4dCB4PSI2MDAiIHk9IjEzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgY2xhc3M9InMiPkF0b21pYyBsZWRnZXIgdHJhbnNhY3Rpb248L3RleHQ+CjxyZWN0IHg9IjM1MCIgeT0iMjcwIiB3aWR0aD0iNTAwIiBoZWlnaHQ9IjgwIiBjbGFzcz0iZyIvPjx0ZXh0IHg9IjYwMCIgeT0iMzAzIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBjbGFzcz0idCI+QXN5bmNocm9ub3VzIGRvd25zdHJlYW0gcHJvamVjdGlvbnM8L3RleHQ+PHRleHQgeD0iNjAwIiB5PSIzMzAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGNsYXNzPSJzIj5Ob3RpZmljYXRpb25zIMK3IFNwZW5kaW5nIGFuYWx5dGljcyDCtyBTdGF0ZW1lbnRzPC90ZXh0Pgo8cGF0aCBkPSJNMjY1IDIyMCBWMjUwIEg0ODAgVjI3MCBNOTM1IDIyMCBWMjUwIEg3MjAgVjI3MCIgY2xhc3M9ImEiLz4KPC9zdmc+)

This is an excellent example because it demonstrates that even within a financial system, not every operation requires the same consistency guarantees.

**My recommendation:** Use the e-commerce example to explain the architectural patterns (Saga, Outbox, CQRS), and the banking example to demonstrate why consistency requirements are fundamentally driven by business invariants rather than technology choices.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>
