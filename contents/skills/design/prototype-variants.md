---
name: "Prototype Variants"
repo: "emilkowalski/skills"
category: design
summary: "Builds several genuinely different versions of a described UI piece and puts them behind a visual picker so you can flip through and choose."
tags: ["prototype", "ui", "design", "exploration", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/prototype/SKILL.md"
setup:
  docs: "https://github.com/emilkowalski/skills/blob/main/skills/prototype/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add emilkowalski/skills --skill=prototype"
---

## What it does

Emil Kowalski's `prototype` skill takes a piece of UI you describe and builds several genuinely different directions in an isolated prototype, then puts them behind a live switcher so you can promote the one that feels right. Each variant still meets the same craft bar for easing, duration and reduced motion.

## When to reach for it

- You want to compare real, defensible UI directions instead of describing them.
- You are exploring a toast, pricing card, drawer or other single component.

## Source

Part of [Emil Kowalski's skills](https://github.com/emilkowalski/skills), at [skills/prototype/SKILL.md](https://github.com/emilkowalski/skills/blob/main/skills/prototype/SKILL.md).
