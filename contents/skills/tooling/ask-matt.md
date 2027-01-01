---
name: "ask-matt"
repo: "mattpocock/skills"
category: tooling
summary: "A router over Matt Pocock's user-invoked skills: ask which skill or flow fits your situation before starting work."
tags: ["workflow", "planning", "skills", "routing"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/ask-matt/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/ask-matt/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=ask-matt"
---

## What it does

`ask-matt` is the map you consult when you are not sure which skill or flow fits the work in front of you. It knows the main flow from idea to ship, the on-ramps into it, the codebase-health skills, and the vocabulary layer underneath.

## When to reach for it

- You know the goal but not which of Matt's skills should own the task.
- You want the recommended order of skills for a change.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/ask-matt/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/ask-matt/SKILL.md).
