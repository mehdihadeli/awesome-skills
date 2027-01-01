---
name: mini-swe-agent
vendor: SWE-agent
repo: SWE-agent/mini-swe-agent
category: coding
summary: A minimal coding agent that fixes repository issues through plain shell commands, with a small codebase you can read in one sitting.
tags: [coding, swe-bench, shell]
added: 2027-01-01
tier: emerging
license: MIT
docs: https://mini-swe-agent.com/latest/
---

mini-swe-agent gives a language model one tool: run a bash command in the repository. It reads the issue, explores the code, edits files and runs tests until the fix passes.

Because the agent loop is small, it is easy to read, modify and use as a baseline for coding-agent experiments.
