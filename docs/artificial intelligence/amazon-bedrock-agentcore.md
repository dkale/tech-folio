# Amazon Bedrock AgentCore

Amazon Bedrock AgentCore is a managed AWS platform—essentially the behind-the-scenes "office building" and management team—that lets you deploy, secure, and operate production AI agents for real customers.

Think of building an AI agent like hiring a brilliant new employee. On your laptop, you can train them to answer questions and do tasks. However, before you let that employee talk to customers or handle company data, you need an office with security badges, a filing cabinet, telephones, and a manager watching to make sure nothing goes wrong. Instead of forcing you into a single builder UI or model family, AgentCore provides all of that everyday infrastructure so builders do not have to create it from scratch.

<a id="table-of-contents"></a>
## Table of Contents

- [Core Capabilities](#core-capabilities)
- [Why It Matters](#why-it-matters)

---

<a id="core-capabilities"></a>
## Core Capabilities

- **A Safe, Isolated Workspace (Runtime):** When a customer interacts with your AI, AgentCore gives that conversation its own private, locked room. Technically, it provides serverless hosting for stateful and long-running agent workloads (up to 8 hours), running each user session in an isolated microVM with complete session sanitization afterward so one user's private data never leaks to the next.
- **A Smart Notebook (Memory):** Standard AI models forget everything once a chat window closes. AgentCore manages both short-term session context (remembering what was said five minutes ago) and long-term knowledge across interactions (retaining user preferences from last month).
- **A Secure Switchboard (Gateway & Tools):** An AI is limited if it can only talk. AgentCore acts like a switchboard that connects agents to external APIs, AWS Lambda functions, and Model Context Protocol (MCP) servers. It enforces deterministic policies and includes built-in tools like a code interpreter and web browser so the AI can safely run calculations, browse sites, or look up database orders.
- **Security Guards & ID Badges (Identity):** It verifies who the user is and handles both inbound and outbound authentication with verifiable agent identities, ensuring the AI only accesses the specific files, tools, or accounts that the user is authorized to see.
- **Activity Logs & Playback (Observability):** Acting like a security camera and audit log, it provides step-by-step tracing and evaluations. If an agent makes a mistake or gets stuck, builders can inspect the execution trace to see what happened and fix it.
- **Framework & Model Flexibility:** You are not locked into a single AI "brain" or coding tool. AgentCore works with frameworks like LangGraph, CrewAI, Strands Agents, LlamaIndex, and custom code, and supports foundation models both inside and outside Amazon Bedrock (such as Claude, GPT, or Llama).

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>

<a id="why-it-matters"></a>
## Why It Matters

Building a basic AI demo on a laptop takes a few days, but making it safe, reliable, and scalable for thousands of real-world users usually takes months of heavy backend plumbing. AgentCore handles that infrastructure automatically.

You can explore setup options on the Amazon Bedrock AgentCore page or review implementation patterns in the AWS Prescriptive Guidance.

<div align="right"><a href="#table-of-contents">↑ Back to Top</a></div>
