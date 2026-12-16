# SpecKit vs OpenSpec

Both **GitHub SpecKit** and **OpenSpec** are tools for implementing Spec-Driven Development (SDD). Their fundamental objective is the same: make the AI coding agent understand *what needs to be built, why it needs to be built, and how it should behave* before generating code.

However, they differ in their philosophy, workflow, and level of process enforcement.

<a id="table-of-contents"></a>
## Table of Contents

- [What are they?](#what-are-they)
    - [GitHub SpecKit](#github-speckit)
    - [OpenSpec](#openspec)
- [Key differences](#key-differences)
- [Understanding their workflows](#understanding-their-workflows)
    - [SpecKit workflow](#speckit-workflow)
    - [OpenSpec workflow](#openspec-workflow)
- [The most important architectural difference](#most-important-architectural-difference)
- [Which one should you choose?](#which-one-should-you-choose)
- [My suggested approach](#my-suggested-approach)

<a id="what-are-they"></a>
## 1. What are they?

<a id="github-speckit"></a>
### GitHub SpecKit

A structured SDD toolkit that guides developers through a formal sequence of specification, planning, task breakdown, and implementation.

Best described as a structured engineering process.

[GitHub repository](https://github.com/github/spec-kit)

<a id="openspec"></a>
### OpenSpec

A lightweight specification management framework that helps AI coding agents propose, review, and implement changes through explicit specifications and change tracking.

Best described as a change-oriented specification workflow.

[GitHub repository](https://github.com/Fission-AI/OpenSpec)

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="key-differences"></a>
## 2. Key differences

| Dimension | SpecKit | OpenSpec |
|---|---|---|
| Philosophy | Plan before implementation | Specify changes before implementation |
| Approach | Structured, sequential | Lightweight, change-centric |
| Workflow | Specify → Plan → Tasks → Implement | Explore → Propose → Apply → Archive |
| Scope | Feature and project development | Individual changes and evolving projects |
| Documentation | Constitution, specs, plans, tasks | Specs, proposals, tasks, deltas |
| Existing projects | Supported | Particularly well suited |
| Process overhead | Relatively higher | Relatively lower |
| Flexibility | More prescriptive | More flexible |
| AI agents | Multiple supported agents | Multiple supported agents |

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="understanding-their-workflows"></a>
## 3. Understanding their workflows

<a id="speckit-workflow"></a>
### SpecKit workflow

1. **Constitution**

   Define engineering principles, coding standards, architectural constraints and testing expectations.

2. **Specify**

   Define functional requirements, user stories, acceptance criteria and edge cases.

3. **Plan**

   Define technical architecture, technology choices and implementation approach.

4. **Tasks**

   Break the implementation into actionable tasks.

5. **Implement**

   Execute the tasks using the AI coding agent.

6. **Converge**

   Check that implementation, tests and specifications align.

*Based on the current SpecKit SDD process.*

<a id="openspec-workflow"></a>
### OpenSpec workflow

1. **Explore**

   Understand the requirement and explore possible solutions.

2. **Propose**

   Generate a proposal, specification changes, design and task list.

3. **Review**

   Review and refine the proposed changes before implementation.

4. **Apply**

   Implement the approved tasks.

5. **Archive**

   Merge the specification changes into the main specifications and archive the completed change.

*Based on OpenSpec's current OPSX workflow.*

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="most-important-architectural-difference"></a>
## 4. The most important architectural difference

Consider an existing e-commerce microservices application.

You want to introduce a new order cancellation capability.

**With SpecKit:**

You define the feature requirements, architectural plan, implementation tasks and verification expectations. The workflow guides the agent through the complete feature development lifecycle.

**With OpenSpec:**

You already have specifications describing the existing order management capabilities.

You create a change proposal:

```text
openspec/
├── specs/
│   ├── orders/
│   │   └── spec.md
│   ├── payments/
│   │   └── spec.md
│   └── inventory/
│       └── spec.md
│
└── changes/
    └── order-cancellation/
        ├── proposal.md
        ├── design.md
        ├── tasks.md
        └── specs/
            ├── orders/
            │   └── spec.md
            └── payments/
                └── spec.md
```

The change specification describes only what's being added, modified or removed.

For example:

- Orders: Add order cancellation functionality.
- Payments: Introduce payment reversal.
- Inventory: Release reserved inventory.

Once implemented and archived, the updated specifications become the source of truth.

This incremental specification management is one of OpenSpec's biggest strengths.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="which-one-should-you-choose"></a>
## 5. Which one should you choose?

**My recommendation: OpenSpec**

Considering your experience with enterprise architecture, .NET microservices, CQRS, event-driven systems and your interest in AI-native software development, I would lean towards OpenSpec for your existing projects.

Here's why:

| Your requirement | Preferred |
|---|---|
| Building a new application from scratch | SpecKit |
| Enhancing an existing enterprise application | OpenSpec |
| Maintaining specifications over time | OpenSpec |
| Establishing engineering principles | SpecKit |
| Incremental feature development | OpenSpec |
| Structured end-to-end development lifecycle | SpecKit |
| Tracking changes across multiple capabilities | OpenSpec |

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="my-suggested-approach"></a>
## 6. My suggested approach

I would actually consider combining ideas from both.

For an enterprise application, establish:

1. **Engineering Constitution:** Coding standards, architectural principles, security requirements, testing policies and technology constraints.
2. **System Specifications:** Current business capabilities and observable system behaviour.
3. **Change Proposals:** Every new feature, enhancement or significant bug fix.
4. **Technical Design:** Service boundaries, APIs, database changes, messaging contracts and architectural decisions.
5. **Implementation Tasks:** Small, verifiable tasks for AI agents.
6. **Verification:** Automated tests, acceptance criteria, integration tests and independent review.

This gives you a sustainable specification-driven engineering process.

**One caution:** Neither tool guarantees that AI-generated code satisfies every business requirement. Specifications must still be reviewed, and verification must include independent checks rather than relying exclusively on tests generated by the same coding agent.

---

**Useful starting points:**

- [SpecKit – GitHub](https://github.com/github/spec-kit)
- [OpenSpec – GitHub](https://github.com/Fission-AI/OpenSpec)
- [SpecKit documentation](https://github.github.com/spec-kit/)

My suggestion would be to start with OpenSpec on a small feature in an existing .NET microservices repository. You'll quickly understand the benefits of maintaining specifications as living architectural assets rather than treating them as one-time documentation.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>
