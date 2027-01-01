---
name: "writing-for-agents"
repo: "mattpocock/skills"
category: productivity
summary: "How to write documents for agents, from skills and AGENTS.md to any file an agent reaches by a pointer."
tags: ["writing", "documentation", "agents-md", "skills", "productivity"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/productivity/writing-for-agents/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/productivity/writing-for-agents/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=writing-for-agents"
---

## What it does

`writing-for-agents` is the writing discipline for documents an agent will read: skills, `AGENTS.md` and `CLAUDE.md`, and any doc an agent reaches by a pointer. It favours tight steering over long prose.

## When to reach for it

- You are writing or editing a skill, context file or agent-facing doc.
- You want the agent's context to stay small while still steering it well.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/productivity/writing-for-agents/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/productivity/writing-for-agents/SKILL.md).
