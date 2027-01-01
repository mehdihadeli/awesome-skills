---
name: "handoff"
repo: "mattpocock/skills"
category: productivity
summary: "Compact the current conversation into a handoff document so another agent can pick up the work where you left off."
tags: ["context", "handoff", "productivity"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/productivity/handoff/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/productivity/handoff/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=handoff"
---

## What it does

`/handoff` compresses the current conversation into a handoff document, so a fresh agent can continue the same work without the full transcript.

## When to reach for it

- A session is running out of context or you are switching agents.
- You want to pause a task and resume it later without losing decisions.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/productivity/handoff/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/productivity/handoff/SKILL.md).
