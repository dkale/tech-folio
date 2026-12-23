# Scoped lifetimes in a Console App

## Table of Contents

- [Process Isolation vs. Scopes](#process-isolation-vs-scopes)
- [Why Scoped Lifetimes Exist](#why-scoped-lifetimes-exist)
- [DbContext in a Console App](#dbcontext-in-a-console-app)
    - [Practical Flow](#practical-flow)
- [One-Line Takeaway](#one-line-takeaway)

<a id="process-isolation-vs-scopes"></a>
## Process Isolation vs. Scopes

### OS Processes Isolate App Runs

Running a console app twice creates two separate OS processes. This isolation occurs at the application level and does not divide one process's work into separate lifetime boundaries.

### Scopes Solve an In-Process Problem

A scope defines a lifetime boundary for a logical unit of work inside the same process. Examples include:

- A job
- A file-processing operation
- A batch
- A message
- A command
- One loop iteration

### Scoped Is Not the Same as HTTP Request

HTTP requests are only one example of a scope. In a console app, scopes are usually created explicitly with `CreateScope()` for each unit of work.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="why-scoped-lifetimes-exist"></a>
## Why Scoped Lifetimes Exist

Service lifetimes address different sharing and disposal requirements:

| Lifetime | Behavior | Typical Risk |
|---|---|---|
| **Singleton** | Shared for the entire application lifetime | State leakage, concurrency problems, and long-held resources |
| **Transient** | A new instance is created for every resolution | No shared instance for one logical unit of work |
| **Scoped** | Shared within one scope and disposed when the scope ends | Requires the scope to be created and disposed at the correct boundary |

A scoped lifetime lets an application isolate work, manage resources correctly, and prevent state leakage within a long-running process.

The classic EF Core example is `DbContext`. One `DbContext` can be used for a unit of work, shared across multiple services in that work, and disposed when the work ends. This is why EF Core defaults to scoped lifetimes, even in console apps.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="dbcontext-in-a-console-app"></a>
## DbContext in a Console App

EF Core's `DbContext` tracks entity changes in memory and implements the Unit of Work pattern. It is intended to live for one logical operation and then be disposed. A scoped `DbContext` provides the following benefits:

- **Change-tracking isolation:** Each pipeline run, such as one retailer's extraction or construction, gets its own `DbContext` and change tracker. A singleton `DbContext` could allow entities from one retailer's run to leak into another retailer's run.
- **Connection management:** A scoped `DbContext` uses a SQL connection only within its scope. A singleton would risk holding a connection open for the entire application lifetime, causing timeouts or connection-pool exhaustion.
- **Thread safety:** `DbContext` is not thread-safe. When work runs in parallel, each parallel worker should create its own DI scope and therefore receive its own `DbContext` and repository instance.
- **Memory management:** The change tracker accumulates tracked entities. A singleton processing thousands of invoices across multiple retailers could grow continuously. A scoped instance can be released after each scope ends.

### Practical Flow

The following flow applies to the AgData Transmittal ERP project:

```text
Parallel.ForEachAsync (per retailer)
  -> new DI scope
    -> new StagingDbContext
       (own connection and own change tracker)
    -> new EfStagingRepository
       (wraps the StagingDbContext)
    -> extract/construct pipeline runs
  -> scope disposed
    -> DbContext disposed
    -> connection returned to the pool
```

Registering `StagingDbContext` as a singleton would create a lifetime mismatch if `IStagingRepository` consumed it as a scoped service. .NET will enforce this by default during scope validation and may produce a runtime error such as:

> Cannot consume scoped service 'StagingDbContext' from singleton 'IStagingRepository'.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="one-line-takeaway"></a>
## One-Line Takeaway

Process isolation separates app runs, while scopes isolate units of work inside a run. Scoped lifetimes control resource lifetimes and prevent state and resource leakage within a single process.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>
