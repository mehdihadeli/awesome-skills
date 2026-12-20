---
name: Rea
repo: morluto/rea
category: research
summary: "Reverse engineers anything, from app behavior down to native binaries, and then reimagines it."
tags: [reverse-engineering, binaries, analysis]
added: 2026-12-02
tier: reliable
skillBundle: .agents/skills
setup:
  requires: Node.js. Hopper, Ghidra, IDA or Kuna are optional for native binaries
  docs: https://rea.tools/get-started/
  methods:
    - id: guided-setup
      label: Guided setup
      kind: package
      note: Run it from a trusted folder outside the project you want to analyze. Choose your agent, approve the plan, restart the agent. Setup backs up your config first.
      steps:
        - run: "npx rea-agents setup"
        - run: "npx rea-agents@latest setup"
          note: Later, to update.
    - id: terminal-analysis
      label: Terminal only
      kind: package
      note: The same analysis without an agent.
      steps:
        - run: "npx -y rea-agents@latest analyze-javascript-application /path/to/app --json"
---

## What it does

Rea gives the agent a method and tools for taking software apart: watching how an app behaves, then working down toward its native binaries to understand how it's built.

## When to reach for it

- You need to understand a system you don't have the source for.
- You're studying how an existing product works before building something similar.
