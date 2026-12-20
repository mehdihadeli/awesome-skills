---
name: OpenAI Agents SDK
vendor: OpenAI
repo: openai/openai-agents-python
category: agent-frameworks
summary: "A lightweight agent loop with handoffs between agents, guardrails for input and output checks, and tracing built in. Small enough to read in an afternoon, so you can see what the loop does."
tags: [handoffs, guardrails, tracing]
added: 2026-12-16
tier: reliable
license: MIT
deployment: self-hosted
languages: [Python, TypeScript]
pricing: Open source
docs: https://openai.github.io/openai-agents-python/
why: A small set of primitives, agents, handoffs and guardrails, that covers most production agent shapes.
---

The OpenAI Agents SDK keeps the surface small: an agent has instructions and tools, can hand a conversation to another agent, and can run guardrails on input and output. Tracing records each run.

Choose it when you want few abstractions and clear control flow. It works with other model providers through compatible interfaces, not only OpenAI models.
