---
name: "tdd"
repo: "mattpocock/skills"
category: quality
summary: "Test-driven development with a red-green-refactor loop that builds features or fixes bugs one vertical slice at a time."
tags: ["tdd", "testing", "debugging", "quality", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/tdd/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=tdd"
---

## What it does

`/tdd` applies a red-green-refactor loop, building a feature or fixing a bug one vertical slice at a time. It guides the choice of seams and the shape of good and bad tests, so the agent gets a steady level of feedback.

## When to reach for it

- You want a feature built test-first, or a bug fixed with a failing test first.
- You mention red-green-refactor or integration tests and want the discipline enforced.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/tdd/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md).
