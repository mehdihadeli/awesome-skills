---
name: "retro"
repo: "mattpocock/skills"
category: tooling
summary: "Suggest improvements to the coding agent's environment after a session: navigation, checks, standards, steering and tooling."
tags: ["retrospective", "workflow", "review", "tooling"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/retro/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/retro/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=retro"
---

## What it does

`/retro` looks back over a session and suggests improvements to the agent's environment: navigation pointers, automated checks, coding standards, steering files and tooling, ordered most severe first.

## When to reach for it

- A session exposed friction that better setup would remove.
- You want the lessons from a task turned into repo improvements.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/retro/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/retro/SKILL.md).
