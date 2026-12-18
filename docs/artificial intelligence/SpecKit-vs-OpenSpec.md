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
- [SpecKit overview, workflows & project overlays](#speckit-overview-workflows-project-overlays)
    - [What problem it solves](#speckit-what-problem-it-solves)
    - [How to use it](#speckit-how-to-use-it)
    - [What it actually provides](#speckit-what-it-actually-provides)
    - [Integrations](#speckit-integrations)
    - [Manual commands vs. orchestrated workflows](#speckit-manual-vs-orchestrated)
    - [Custom workflow & overlay examples](#speckit-custom-workflow-overlay-examples)
    - [What is a project overlay?](#what-is-a-project-overlay)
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

<a id="speckit-overview-workflows-project-overlays"></a>
## 4. SpecKit overview, workflows & project overlays

**GitHub Spec Kit** is an open-source CLI and template toolkit (`specify`) for **Spec-Driven Development (SDD)** with AI coding agents. Instead of going straight from a vague prompt to code, it turns Markdown specifications, plans, and task lists into structured artifacts that guide agents through building, verifying, and converging on features.

<a id="speckit-what-problem-it-solves"></a>
### What problem it solves

- **Ad-hoc "vibe coding" drift:** Raw chat prompts lose constraints, edge cases, and acceptance criteria across sessions; persisted spec artifacts keep intent aligned with implementation.
- **Agent lock-in & inconsistent scaffolding:** It generates command files and directory layouts for dozens of coding agents (Copilot, Claude, Gemini, Codex, etc.) rather than tying your workflow to one tool.
- **Unverifiable handoffs:** Templates, checklists, and cross-artifact analysis catch gaps before coding starts, while bundled/opt-in extensions support workflows like bug fixing and idea assessment.

<a id="speckit-how-to-use-it"></a>
### How to use it

1. **Install the CLI:** Install `specify-cli` from `github/spec-kit` (for example via `uv`) and confirm with `specify --version`.
2. **Initialize a repo:** Run `specify init` with your target AI agent (and shell/options) to scaffold the project structure and agent commands.
3. **Author the spec:** Draft *what* to build and *why* (requirements, user journeys, constraints) using the specify command.
4. **Clarify & plan:** Surface ambiguities, then generate the technical plan (stack, architecture, testing/security notes) and actionable task breakdown.
5. **Implement & converge:** Execute tasks with your agent, run consistency/quality checks, and iterate until the implementation converges on the spec (optionally adding extensions/presets/workflows for team rules).

<a id="speckit-what-it-actually-provides"></a>
### What it actually provides (agents vs. bootstrapping)

It **does not** bundle or run a fleet of separate AI agents for you—it scaffolds workflow files and commands for the coding agent you already use.

- **Bootstrapping CLI:** `specify` sets up templates, guardrails, and integrations across dozens of coding agents (Copilot, Claude, Gemini, Codex, etc.).
- **Slash commands & artifacts (not autonomous agents):** The "plan / implement / check / converge" stages are slash commands, skills, prompts, and Markdown artifacts (like `constitution.md`, `spec.md`, `plan.md`, and `tasks.md`) that your coding agent executes sequentially against the repo.
- **Extensions & presets:** Optional extensions, presets, and workflows add extra commands or gates (e.g., bug fixing, idea assessment, quality checks) rather than replacing your underlying model/agent runtime.

<a id="speckit-integrations"></a>
### Integrations (GitHub, Jira, Confluence & Docs)

Spec Kit is primarily repo- and artifact-centric. It does **not** ship first-party, native connectors for Jira or Confluence out of the box, though you can wire them in via **MCP servers**, **community extensions/presets**, or **your agent's tools**.

| System | Native / Built-in? | How It Works in Practice |
| :--- | :--- | :--- |
| **GitHub / Git repos** | **Partial / closest** | Core workflows assume a local Git repo (branches, diffs, CI/policy hooks), and built-in issue-sync flows have historically been GitHub-centric (e.g., GitHub Issues / GitHub MCP), though non-GitHub remotes still work for local spec workflows. |
| **Jira** | **No (community / MCP)** | No guaranteed built-in Jira story fetcher; teams rely on community extensions/presets or wire an Atlassian MCP server into the coding agent to pull tickets into `spec.md`. |
| **Confluence (read)** | **No (community / MCP)** | Same pattern: fetch pages via an Atlassian/Confluence MCP server or a community extension during specify/plan steps rather than via a core Spec Kit connector. |
| **Docs generation & updates** | **Yes (via artifacts & extensions)** | Naturally generates Markdown specs, plans, tasks, and checklists inside the repo; pushing/updating Confluence or repo docs requires doc-focused community extensions or MCP write commands. |

> **Practical Caveat:** Because Jira/Confluence bridges are mostly community-maintained, treat them as untrusted until reviewed (permissions, read vs. write scope, token handling). A safer enterprise pattern is to export/paste ticket context into a local `specs/<feature>/` brief (or use a read-only MCP) and keep Spec Kit focused on deterministic repo artifacts.

<a id="speckit-manual-vs-orchestrated"></a>
### Manual commands vs. orchestrated workflows

Spec Kit supports **both** modes, acting as a **deterministic state-machine pipeline with human approval gates** rather than an open-ended swarm of autonomous agents.

#### Manual step-by-step (default / interactive mode)

The developer drives the process inside their coding agent by invoking slash commands one by one:

```text
/speckit.specify → /speckit.clarify → /speckit.plan → /speckit.tasks → /speckit.implement
```

#### Automated orchestration pipelines (`specify workflow`)

A **YAML-based Workflows engine** (`specify workflow`) chains agent commands, prompts, shell scripts, control flow, and human review gates into a repeatable, resumable pipeline:

- **How it runs:** Using bundled workflows like `speckit` (full SDD delivery), `bugfix`, or `idea`, the CLI runs `specify → plan → tasks → implement` automatically.
- **Human-in-the-loop gates:** Pauses at defined review gates (e.g., after spec and after plan) asking for an approval verdict, saving state so you can inspect output and resume with `specify workflow resume <run_id>`.
- **Requirement:** Automated agent steps require an agent integration that supports **CLI execution** (not just an IDE chat window).

<a id="speckit-custom-workflow-overlay-examples"></a>
### Custom workflow & overlay examples

#### Base workflow (`workflow.yml`)

Chains spec authoring, a human review gate, planning, shell checks, and implementation, reading prior outputs via `{{ steps.<id>... }}`:

```yaml
workflow:
  id: service-feature
  name: Service Feature Delivery
  version: 1.0.0

inputs:
  spec:
    type: string
    required: true
  spec_verdict:
    type: string
    default: ""

steps:
  - id: specify
    type: command
    command: /speckit.specify
    args:
      prompt: "{{ inputs.spec }}"

  - id: review-spec
    type: gate
    prompt: "Approve specification before planning?"
    verdict_input: "{{ inputs.spec_verdict }}"
    options: [approve, reject]
    on_reject: abort

  - id: plan
    type: command
    command: /speckit.plan
    args:
      spec_ref: "{{ steps.specify.output }}"

  - id: verify-contracts
    type: shell
    run: "dotnet test --filter Category=Contract && npm --prefix web run typecheck"
    capture: true

  - id: implement
    type: command
    command: /speckit.implement
    args:
      plan_ref: "{{ steps.plan.output }}"
      checks: "{{ steps.verify-contracts.output }}"

outputs:
  run_summary: "{{ steps.implement.output }}"
```

#### Project overlay (`security-overlay.yml`)

Targets existing base step IDs (`insert_after`, `replace`, `remove`, or named slots) and uses **lower-wins priority** (e.g., `5` beats `10` on conflicts). Cannot alter the base workflow's input schema or metadata.

```yaml
id: security-and-lint
extends: service-feature
priority: 5

edits:
  - operation: insert_after
    anchor: implement
    step:
      id: security-scan
      type: shell
      run: "dotnet list package --vulnerable --include-transitive"

  - operation: replace
    anchor: review-spec
    step:
      id: review-spec
      type: gate
      prompt: "Security + spec sign-off required before planning."
      options: [approve, reject]
      on_reject: abort
```

#### Run, inspect & resume

```text
# Run a local workflow directly (state saved under .specify/workflows/runs/<run_id>/)
specify workflow run ./workflow.yml --input spec="Add idempotent webhook ingestion"

# Install & compose a project overlay (stored in .specify/workflows/overlays/<extends>/<id>.yml)
specify workflow overlay add ./security-overlay.yml --priority 5
specify workflow resolve service-feature

# Inspect a paused gate and resume after reviewing artifacts
specify workflow status <run_id>
specify workflow resume <run_id>
```

#### Key constraints

- **Gate branching:** Rejecting a gate with `on_reject: abort` halts the run; non-abort handling requires managing downstream skipping/recovery via step conditions.
- **Overlay anchors:** Anchors must match step IDs in the *base* workflow (not steps injected by another overlay), and persisted state stores captured shell outputs in plain text.
- **Exact field names:** Verify exact YAML keys (`verdict_input`, `args`, `edits`) against your installed `specify-cli` version's schema before committing.

<a id="what-is-a-project-overlay"></a>
### What is a project overlay? (in simple language)

A **Project Overlay** is like a **transparent patch sheet** you lay on top of a standard Spec Kit workflow to customize it for your specific project—without actually editing the original workflow file.

- **Analogy:** Think of the **base workflow** as a printed recipe card (`specify → plan → implement`). Instead of scribbling changes on the original card, you place a **clear plastic sheet** over it with sticky notes like *"After implement, run a security scan"* or *"Require team lead sign-off."*
- **Safe upgrades:** When Spec Kit (or your company's central team) updates the base workflow, your project-specific tweaks stay intact and automatically layer back on top.
- **No copy-paste bloat:** Multiple projects share the same base workflow while each keeping a tiny overlay file for its own quirks (e.g., a `.NET` security check in one repo, a frontend linter in another).
- **Easy to layer:** Multiple overlays (e.g., company compliance + team linting) stack together using a **priority number** (lower numbers win if two overlays disagree).

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="most-important-architectural-difference"></a>
## 5. The most important architectural difference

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
## 6. Which one should you choose?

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
## 7. My suggested approach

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
