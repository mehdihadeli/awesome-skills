---
name: "to-tickets"
repo: "mattpocock/skills"
category: workflows
summary: "Break a plan, spec or conversation into tracer-bullet tickets, each declaring its blocking edges, on a file or a real tracker."
tags: ["planning", "tickets", "issues", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/to-tickets/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=to-tickets"
---

## What it does

`/to-tickets` turns a plan, a spec or the current conversation into small tracer-bullet tickets, each one declaring the tickets that block it. Tickets can live as text in a local file or as native blocking links on a real issue tracker, and wide refactors are split expand, migrate, contract.

## When to reach for it

- A spec is ready and needs to become a workable queue of tasks.
- You want the dependency order between tickets written down.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/to-tickets/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md).
