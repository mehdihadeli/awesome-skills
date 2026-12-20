---
name: E2B
vendor: E2B
repo: e2b-dev/E2B
category: sandboxes
summary: "Secure cloud sandboxes built for running code an AI agent has written. Each run happens in an isolated environment, so untrusted code does not touch your machine."
tags: [sandbox, code-execution, isolation]
added: 2026-12-16
tier: reliable
license: Apache-2.0
deployment: hybrid
languages: [TypeScript, Python]
pricing: Free tier, usage-based
docs: https://e2b.dev/docs
homepage: https://e2b.dev/
why: Keeps model-generated code away from your machine and your credentials.
---

E2B starts an isolated environment on demand, runs the code an agent produced, and returns the output. The sandbox has its own filesystem and network, so a bad command harms nothing you own.

Use it for data analysis agents, code interpreters and any workflow where the model writes and executes code you did not review line by line.
