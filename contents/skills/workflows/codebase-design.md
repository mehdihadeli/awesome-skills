---
name: "codebase-design"
repo: "mattpocock/skills"
category: workflows
summary: "Shared vocabulary for designing deep modules: a lot of behaviour behind a small interface at a clean, testable seam."
tags: ["architecture", "modules", "software-design", "testing", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/codebase-design/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=codebase-design"
---

## What it does

`codebase-design` is the vocabulary layer for deep modules: a lot of behaviour behind a small interface, placed at a clean seam and testable through that interface. Other skills in the set reach for it when they talk about structure.

## When to reach for it

- You are shaping a module's interface or choosing where a seam belongs.
- You want code that is easier for an agent to navigate and a test to exercise.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/codebase-design/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md).
