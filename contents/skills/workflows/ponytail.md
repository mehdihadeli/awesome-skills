---
name: Ponytail
repo: DietrichGebert/ponytail
category: workflows
summary: "Makes your agent work like the laziest senior developer in the room, on the principle that the best code is the code you never wrote."
tags: [simplicity, review, restraint]
added: 2026-09-30
tier: reliable
skillBundle: skills
setup:
  docs: https://github.com/DietrichGebert/ponytail
  methods:
    - id: claude-code-plugin
      label: Claude Code plugin
      kind: plugin
      note: Enter the two commands as separate prompts. Switch levels with /ponytail lite, full, ultra or off.
      steps:
        - run: "/plugin marketplace add DietrichGebert/ponytail"
        - run: "/plugin install ponytail@ponytail"
    - id: codex-plugin
      label: Codex plugin
      kind: plugin
      note: Then trust the hooks in /hooks.
      steps:
        - run: "codex plugin marketplace add DietrichGebert/ponytail"
        - run: "codex plugin add ponytail@ponytail"
    - id: other-agents
      label: Other agents
      kind: manual
      note: Copy AGENTS.md into your project, or install this skill file. INSTALL.md in the repository covers each agent.
      steps:
        - run: "skills/ponytail/SKILL.md"
---

## What it does

Ponytail pushes the agent to question whether a change is needed before it writes one. It favors deleting, reusing and the smallest diff over adding new code.

## When to reach for it

- Your agent over-builds: extra helpers, extra options, extra abstractions.
- You want diffs that are easy to review.
- You're cleaning up a codebase and want the agent to remove more than it adds.
