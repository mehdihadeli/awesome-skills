---
name: Caveman
repo: JuliusBrussee/caveman
category: efficiency
summary: "Cuts token use by answering in fewer words, and runs a local proxy that shortens tool output while keeping the original recoverable. Useful when context or cost is the limit."
tags: [tokens, brevity, proxy]
added: 2026-10-14
tier: cornerstone
skillBundle: skills
setup:
  requires: Node.js 22.13 or newer for the full CLI
  docs: https://github.com/JuliusBrussee/caveman
  methods:
    - id: skills-cli
      label: Skills CLI
      kind: skills-cli
      note: Skill only. Turn it on with /caveman ($caveman in Codex) and say stop caveman to end it.
      steps:
        - run: "npx skills add JuliusBrussee/caveman -g"
          note: Remove later with npx skills remove JuliusBrussee/caveman -g.
    - id: full-cli
      label: Full CLI
      kind: package
      note: The full runtime sends telemetry by default. Turn it off with caveman telemetry off or DO_NOT_TRACK=1.
      steps:
        - run: "npx @caveman-ai/cli@latest"
    - id: claude-code-plugin
      label: Claude Code plugin
      kind: plugin
      steps:
        - run: "claude plugin marketplace add JuliusBrussee/caveman"
        - run: "claude plugin install caveman@caveman"
    - id: gemini-extension
      label: Gemini CLI extension
      kind: plugin
      steps:
        - run: "gemini extensions install https://github.com/JuliusBrussee/caveman"
---

## What it does

Caveman makes the agent answer in terse, plain fragments and trims tool output before it reaches the model, with the full original kept so nothing is lost. The result is fewer tokens per turn and faster sessions.

## When to reach for it

- Long sessions are hitting context limits or costing more than they should.
- You read agent replies mostly for the facts and want the filler gone.
