---
name: LangGraph
vendor: LangChain
repo: langchain-ai/langgraph
category: agent-frameworks
summary: "Graph-based orchestration for agents, with durable, inspectable state that survives restarts. Built for long-running workflows that need checkpoints, branching and human review steps."
tags: [orchestration, state-machine, checkpointing, multi-agent]
added: 2026-12-16
tier: cornerstone
license: MIT
deployment: hybrid
languages: [Python, TypeScript]
pricing: Open source, paid hosting available
docs: https://langchain-ai.github.io/langgraph/
homepage: https://www.langchain.com/langgraph
why: The default answer when an agent needs durable state and a replayable trace rather than a single-shot loop.
---

LangGraph models an agent as an explicit state machine instead of a prompt loop. Nodes are steps, edges are transitions, and the whole graph is checkpointed, so a run can be paused, resumed, replayed or audited afterwards.

That inspectability is why it turns up where "the model decided" is not an acceptable trace: human approval steps, long jobs that must survive a restart, and workflows that several agents share.
