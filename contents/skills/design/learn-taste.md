---
name: "Learn Taste"
repo: "emilkowalski/skills"
category: design
summary: "Turns a session's design corrections into written rules with their reasons, stored in DESIGN.md, a project skill or a lint check."
tags: ["design", "taste", "rules", "workflow", "memory"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/learn-taste/SKILL.md"
setup:
  docs: "https://github.com/emilkowalski/skills/blob/main/skills/learn-taste/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add emilkowalski/skills --skill=learn-taste"
---

## What it does

`learn-taste` finds the corrections a user made during a session, filters them down to taste that would repeat on a different component, and writes each one as a rule with its reason. The output goes into `DESIGN.md`, a project skill, or a lint check when a code match can catch the mistake.

## When to reach for it

- You just finished a design back-and-forth and do not want the same corrections next session.
- You want project-specific UI rules that future agents will actually read.

## Source

Part of [Emil Kowalski's skills](https://github.com/emilkowalski/skills), at [skills/learn-taste/SKILL.md](https://github.com/emilkowalski/skills/blob/main/skills/learn-taste/SKILL.md).
