---
name: "wayfinder"
repo: "mattpocock/skills"
category: workflows
summary: "Plan work bigger than one agent session as a shared map of decision tickets on the issue tracker, resolving them one by one."
tags: ["planning", "issues", "tickets", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/wayfinder/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/wayfinder/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=wayfinder"
---

## What it does

`/wayfinder` plans a chunk of work larger than one agent session can hold. It builds a shared map of decision tickets on the issue tracker and resolves them one at a time, acknowledging the fog of war, until the road to the destination is clear.

## When to reach for it

- A project is too big for a single session or a single plan.
- You want the open decisions tracked and resolved in order before implementation.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/wayfinder/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/wayfinder/SKILL.md).
