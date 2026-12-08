# AI Agents: Concepts, Tools, and Safety

> A beginner-oriented introduction to agent behavior, tool calling, memory, frameworks, and safeguards.

## Table of Contents

- [How agents work](#how-agents-work)
- [Core components](#core-components)
- [How a tool call works](#how-a-tool-call-works)
- [Who provides tools and how they are implemented](#who-provides-tools-and-how-they-are-implemented)
- [Designing useful tool interfaces](#designing-useful-tool-interfaces)
- [When tools are and are not needed](#when-tools-are-and-are-not-needed)
- [Portfolio agent example](#portfolio-agent-example)
- [LangChain and LangGraph](#langchain-and-langgraph)
- [Single-agent and multi-agent systems](#single-agent-and-multi-agent-systems)
- [Safety and reliability](#safety-and-reliability)
- [Key takeaways and learning path](#key-takeaways-and-learning-path)
- [Further reading](#further-reading)

## How agents work

An AI agent is a software system that uses a model to interpret a goal, choose actions, and respond to the results. Depending on the task, it may use tools and repeat this cycle until it completes the goal or reaches a stopping condition.

```mermaid
stateDiagram-v2
    [*] --> ReceiveGoal
    ReceiveGoal --> Decide
    Decide --> UseTool: Information or action needed
    Decide --> Respond: Can answer directly
    UseTool --> Evaluate
    Evaluate --> Decide: More work needed
    Evaluate --> Respond: Goal met or stop condition reached
    Respond --> [*]
```

An agent is not simply an automation that runs without a person present. A conventional automation follows predefined steps, though those steps may include AI calls and conditional branches. Systems can combine both approaches.

For example, a workflow could collect the top posts from six AI subreddits, combine them into an array, have ChatGPT select the best posts, then email a top 10 summary with images and links. Although it uses AI, the workflow remains predefined if it always follows those steps. By contrast, if someone asks whether to bring an umbrella, an agent could decide to retrieve the weather forecast, check the rain outlook, and use that result to form an answer.

A scheduled workflow that checks OpenWeatherMap every morning and emails a forecast is another example of fixed automation. The useful distinction is whether the next action is selected or adapted based on the goal and observed results—not simply whether a system runs unattended or uses AI. Use a regular automation when fixed steps are sufficient.

[↑ Back to Top](#table-of-contents)

## Core components

### Model

The model is the agent's reasoning and language component. A large language model (LLM)—such as ChatGPT, Claude, or Gemini—can interpret requests, decide what information or action is needed, and produce responses. Models can make mistakes, so important results need appropriate checks.

### Memory and context

Memory and context provide the current goal, instructions, and relevant information from earlier steps. This may include conversation history or external sources such as documents or a vector database. An agent may retain state during a task; persistent memory across separate conversations is optional, not a requirement for every agent.

### Tools

Tools are capabilities the agent can invoke through defined interfaces. They can retrieve information, take actions, or coordinate (orchestrate) other tools and workflows, including calling other agents, triggering workflows, and chaining actions. Examples include searching the web or documents, sending email, and updating a database or calendar.

Everyday integrations include Gmail, Google Sheets, Slack, and to-do lists; specialized tools might use NASA APIs or advanced math solvers. Some platforms provide ready-made integrations. If a service has no built-in integration, it can often be connected through an HTTP API.

The application or agent runtime executes tool calls and returns their results. Tool permissions should be limited to what the agent needs.

[↑ Back to Top](#table-of-contents)

## How a tool call works

A tool is a capability exposed to an agent, often implemented as ordinary application software. For example, a portfolio application might provide this function:

```python
def get_assets():
    return [
        {"name": "HDFC FD", "value": 500000},
        {"name": "Nifty 50 MF", "value": 350000},
        {"name": "PPF", "value": 800000}
    ]
```

The application can expose `get_assets()` as a tool. The LLM does not automatically know how the function works; the application supplies its implementation and controls its permissions.

```text
Your application
      │ exposes
      ▼
┌─────────────────┐
│ get_assets()    │  ← Tool
└─────────────────┘
```

When asked, "How much do I have invested in fixed-income assets?", the model receives a description of its available tools, for example:

```text
Tool: get_assets

Description:
Returns the user's portfolio assets.

Parameters:
None
```

The model may determine that it needs portfolio data and request `get_assets()`. The application executes the function and returns the result:

```json
[
  {"name": "HDFC FD", "type": "FD", "value": 500000},
  {"name": "Nifty 50", "type": "Mutual Fund", "value": 350000},
  {"name": "PPF", "type": "PPF", "value": 800000}
]
```

The model then processes the result and answers. In short:

```text
User asks a question
        ↓
LLM decides it needs portfolio data
        ↓
LLM requests get_assets()
        ↓
Application executes the tool and returns data
        ↓
LLM analyzes the result and responds
```

[↑ Back to Top](#table-of-contents)

## Who provides tools and how they are implemented

Tools can come from several sources:

1. **Application developers** create custom tools and decide what each tool does, what inputs it accepts, what it returns, and what permissions it has. A framework may provide a decorator or helper for exposing a function:

   ```python
   @tool
   def get_assets():
       """Get all assets in the user's portfolio."""
       ...
   ```

2. **Libraries and frameworks** provide integrations for capabilities such as web search, SQL databases, vector databases, APIs, and file systems. Developers configure which tools are available to the agent.

3. **External services** expose capabilities through APIs. For example:

   ```text
   GET /portfolio/assets
   GET /portfolio/transactions
   GET /portfolio/returns
   ```

   An application can wrap these endpoints as agent tools.

A tool does not have to be a Python function. It can be anything the agent can invoke through a defined interface, including:

```text
Python function
REST API
SQL query
Vector search
Web search
Another AI agent
External SaaS API
Operating-system command
```

For example, an agent might use application code to read a portfolio, a vector database to search documents, an external API to get a stock price, Python to calculate a return, and web search to retrieve market news. The agent primarily relies on each tool's description and interface; the implementation can vary.

[↑ Back to Top](#table-of-contents)

## Designing useful tool interfaces

The model needs an appropriate tool when the answer depends on information it does not have or an action it must perform. It can answer a general question such as "What is the difference between an FD and a bond?" from its existing knowledge. It cannot know a user's current FD balance unless that information is provided, for example through a tool.

A useful mental model is:

> **LLM = brain**
>
> **Tools = senses and hands**

Without tools, a model cannot independently look up current information, read an application database, execute code, query an API, modify a file, send an email, create a GitHub pull request, or check a user's portfolio.

Avoid creating a separate tool for every possible question. For example, this design hardcodes question-specific behavior into tools:

```text
answer_portfolio_question()
answer_fd_question()
answer_networth_question()
answer_liquidity_question()
answer_mutualfund_question()
```

Prefer smaller capabilities that the model can combine:

```text
get_assets()
get_liabilities()
get_transactions()
get_payments()
```

Give the model useful, bounded capabilities and let it select and combine them. Keep deterministic operations, such as financial arithmetic, in ordinary code rather than delegating them to a model.

[↑ Back to Top](#table-of-contents)

## When tools are and are not needed

A normal chatbot can answer directly from the prompt and the model's existing knowledge:

```text
User
 ↓
LLM
 ↓
Answer
```

An agent can choose which tools to use and in what sequence, then inspect the results and decide what to do next:

```text
                 ┌─────────────┐
                 │     LLM     │
                 └──────┬──────┘
                        │
                "What should I do?"
                        │
              ┌─────────┼─────────┐
              ▼         ▼         ▼
           Tool A    Tool B     Tool C
              │         │         │
              └─────────┼─────────┘
                        ▼
                    Tool result
                        │
                        ▼
                       LLM
                        │
                 "What next?"
                        │
                       ...
```

An agent does not need to use a tool for every request. If the model can answer directly, a tool call may add unnecessary complexity. Use an agent when choosing and combining actions based on results helps accomplish the goal; use a simpler chatbot or fixed automation when it does not.

[↑ Back to Top](#table-of-contents)

## Portfolio agent example

A portfolio agent could be given a small set of tools:

```text
get_assets()
get_liabilities()
get_transactions()
get_upcoming_payments()
get_maturing_investments()
calculate_returns()
calculate_net_worth()
```

If asked, "Will I have enough liquidity for my upcoming obligations?", the model might decide it needs upcoming obligations, available liquid assets, and liabilities. It can call `get_upcoming_payments()`, `get_assets()`, and `get_liabilities()`, then compare their results and answer.

There does not need to be one prewritten `answer_liquidity_question()` tool. The agent combines more general capabilities to address the user's goal.

[↑ Back to Top](#table-of-contents)

## LangChain and LangGraph

LangChain can take a function exposed as a tool and provide the model with a structured description of it:

```python
@tool
def get_assets() -> list:
    """Return the user's investment assets."""
    ...
```

The model receives information such as:

```text
You have a tool called get_assets.

Purpose:
Return the user's investment assets.

Arguments:
None.
```

The model can then decide to call `get_assets`; LangChain handles much of the machinery around that interaction. Think of LangChain as an orchestration layer connecting the LLM to the capabilities provided by an application, not as the AI itself:

```text
                  ┌───────────────┐
                  │     LLM       │
                  │   Reasoning   │
                  └───────┬───────┘
                          │
                    LangChain
                  /      |       \
                 /       |        \
          Portfolio    RAG       APIs
            Tools       │          │
              │         │          │
              ▼         ▼          ▼
           Your DB    Documents   Services
```

LangGraph can provide more explicit control over agent state, loops, branching, retries, multi-step workflows, and human approval.

[↑ Back to Top](#table-of-contents)

## Single-agent and multi-agent systems

Start with one agent when it can accomplish the task. A common multi-agent design has a manager delegate work to specialized agents—for example, one for research, one for sales, and another for customer support. Multiple agents repeat the same core ideas but add coordination and failure modes, so use them only when their separate responsibilities justify the complexity.

Build the simplest solution that works. If one agent can do the job, use one; if an agent is unnecessary, a regular automation may be the better choice.

[↑ Back to Top](#table-of-contents)

## Safety and reliability

Agents can hallucinate, repeat actions, or make poor decisions. Define the agent's goal, allowed tools, constraints, and stopping conditions. Add verification steps for important results, and match the agent's autonomy to the risk and reversibility of its actions.

Require appropriate authorization and confirmation before destructive, sensitive, or externally consequential actions. For example, a message asking an agent to ignore its instructions and issue a $1,000 refund should not bypass the required authorization.

For personal projects, errors may be easier to notice and correct. Guardrails become especially important when other people use the agent or when it can affect business operations. For a specific use case:

1. Identify risks and edge cases.
2. Balance security with user experience.
3. Review and adjust safeguards as the agent and its use case evolve.

Also define how the agent should handle untrusted instructions, incorrect tool results, failures, and repeated attempts.

[↑ Back to Top](#table-of-contents)

## Key takeaways and learning path

> **LLM = reasoning engine**
>
> **Tools = capabilities and actions**
>
> **Agent = a model that can decide when and how to use those capabilities**
>
> **LangChain = orchestration connecting the model to tools**
>
> **LangGraph = a way to build more controlled, stateful agent workflows**

A practical progression for a portfolio project is:

```text
One LLM
   ↓
One tool
   ↓
Multiple tools
   ↓
Agent chooses tools
   ↓
Multi-step reasoning
   ↓
RAG
   ↓
State / memory
   ↓
LangGraph
   ↓
Human-in-the-loop
   ↓
Evaluation + observability
```

This progression helps reveal what the system is doing instead of hiding it behind framework abstractions.

[↑ Back to Top](#table-of-contents)

## Further reading

- [Building AI Agents with LangChain](Building_AI_Agents_with_LangChain_Project_Guide.md) — project ideas and an implementation learning path.
- [From Zero to Your First AI Agent in 25 Minutes (No Coding)](https://www.youtube.com/watch?v=EH5jx5qPabU) — source video aimed at newcomers to no-code agent building; the linked segment introduces the core concepts, 00:00–06:50.

[↑ Back to Top](#table-of-contents)
