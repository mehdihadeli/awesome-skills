---
name: "Better Interface"
repo: "jakubkrehel/skills"
category: design
summary: "Reviews a screen, flow or whole interface across accessibility, layout, writing, typography, color, UI polish and motion, and returns one ranked report."
tags: ["design", "review", "accessibility", "layout", "typography", "motion"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/better-interface/SKILL.md"
setup:
  docs: "https://github.com/jakubkrehel/skills/blob/main/skills/better-interface/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add jakubkrehel/skills"
---

## What it does

`better-interface` is Jakub Krehel's cross-discipline review orchestrator. It routes the interface to the `better-*` skills for accessibility, layout, writing, typography, color, UI polish and motion, collects their evidence and consolidates one ranked verdict. Change-scoped reviews of branches or pull requests are handed to `interface-review`.

## When to reach for it

- You want one consolidated critique of a screen, flow or whole interface.
- You do not want to invoke separate accessibility, layout, type and motion reviews yourself.

## Source

Part of [Jakub Krehel's skills](https://github.com/jakubkrehel/skills), at [skills/better-interface/SKILL.md](https://github.com/jakubkrehel/skills/blob/main/skills/better-interface/SKILL.md).
