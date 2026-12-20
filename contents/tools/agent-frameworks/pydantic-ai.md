---
name: Pydantic AI
vendor: Pydantic
repo: pydantic/pydantic-ai
category: agent-frameworks
summary: "Type-safe agents with validated structured output and dependency injection, from the Pydantic team. Model responses are checked against Python types, which catches malformed output early."
tags: [python, type-safety, structured-output]
added: 2026-12-16
tier: cornerstone
license: MIT
deployment: self-hosted
languages: [Python]
pricing: Open source
docs: https://ai.pydantic.dev/
why: Brings Pydantic validation to agent output, so a malformed model response fails loudly instead of leaking downstream.
---

Pydantic AI treats an agent like a typed function. You declare the output model, the dependencies the tools receive and the tools themselves, and the framework validates every model response against that schema.

It is a good fit when the result of an agent feeds other code: extraction, classification and API backends where wrong shapes are bugs rather than style problems.
