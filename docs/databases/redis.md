# Redis

> Redis is a very fast, in-memory data store commonly used for temporary information that applications need to read or share quickly.

<a id="table-of-contents"></a>
## Table of Contents

- [Redis in Simple Terms](#redis-in-simple-terms)
- [How Redis Works](#how-redis-works)
- [Common Redis Data Types](#common-redis-data-types)
- [Example Uses](#example-uses)
- [Redis vs a Normal Database](#redis-vs-a-normal-database)
- [Persistence and Data Loss](#persistence-and-data-loss)
- [When to Use Redis](#when-to-use-redis)

<a id="redis-in-simple-terms"></a>
## Redis in Simple Terms

Imagine a library that keeps frequently used books on a small desk instead of sending staff to the main shelves every time. Redis works in a similar way. It keeps data in a computer's memory, so applications can retrieve it much faster than reading the same information from a disk-based database.

Redis stores information as **keys** and **values**. A key is a name, and the value is the information associated with that name.

```text
Key:   user:101
Value: "John"
```

Redis is not limited to storing plain text. It can organize values as lists, sets, hashes, sorted sets, and other data structures.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="how-redis-works"></a>
## How Redis Works

Redis normally keeps data in RAM, because RAM allows very fast reads and writes. For example, an application might request a user's profile from the database, store a copy in Redis, and return future requests from Redis until the data expires or changes.

A typical cache flow is:

1. The application looks for data in Redis.
2. If Redis has it, the application returns it immediately. This is called a **cache hit**.
3. If Redis does not have it, the application reads from the main database. This is called a **cache miss**.
4. The application stores the database result in Redis for the next request.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="common-redis-data-types"></a>
## Common Redis Data Types

| Redis type | Simple explanation | Common example |
| --- | --- | --- |
| String | Stores text or a number under one key | Cached web page or JSON response |
| Hash | Stores several fields under one key | User profile details |
| List | Stores an ordered sequence of values | Recent activity or a task queue |
| Set | Stores unique values without a specific order | Tags or unique user IDs |
| Sorted set | Stores unique values with a score used for ranking | Leaderboard scores |

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="example-uses"></a>
## Example Uses

- **Distributed caching:** Multiple application servers share a cached copy of frequently requested data.
- **Session state:** A user session can remain available when requests are handled by different servers.
- **Pub/sub messaging:** Applications can send short-lived messages to subscribers that are currently listening.
- **Rate limiting:** Redis can count how many requests a user or IP address makes within a time window.
- **Short-lived locks:** Multiple application instances can coordinate access to a shared task or resource.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="redis-vs-a-normal-database"></a>
## Redis vs a Normal Database

Redis is often fast and flexible, while a traditional database is usually stronger at permanent storage and complex querying.

| Redis | Traditional database |
| --- | --- |
| Optimized for speed | Optimized for structured storage and queries |
| Primarily holds data in memory | Primarily stores data on disk |
| Simple key-based access | Supports schemas, relationships, joins, and transactions |
| Often used as a cache or coordination layer | Often used as a system of record |

Redis should not automatically replace a database. Applications commonly use Redis together with a database.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="persistence-and-data-loss"></a>
## Persistence and Data Loss

Redis is fast because it operates in memory, but memory is not permanent. A restart or server failure can remove Redis data unless persistence is configured.

Redis may use snapshots or append-only logs to save data. These mechanisms are useful, but they require operational planning. Redis is often used for data that can be rebuilt or that is still maintained in another database.

Redis values are therefore ephemeral unless persistence is configured and the required recovery behavior is understood.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="when-to-use-redis"></a>
## When to Use Redis

Redis is a good fit when speed matters and the data is temporary or can be reproduced. It is less suitable as the only copy of important data when durability and recovery are critical unless its persistence and operational configuration meet those requirements.

Common use cases include reducing database load, sharing temporary state between servers, and coordinating work across an application fleet.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>
