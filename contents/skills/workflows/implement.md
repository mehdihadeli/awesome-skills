---
name: "implement"
repo: "mattpocock/skills"
category: workflows
summary: "Build the work a spec or set of tickets describes, driving /tdd at agreed seams and closing with /code-review before committing."
tags: ["planning", "tdd", "implementation", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/implement/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/implement/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=implement"
---

## What it does

`/implement` works through a spec or a set of tickets, using `/tdd` at the seams agreed up front and finishing with `/code-review` before it commits anything. It is the step that turns the written plan into code.

## When to reach for it

- A spec or ticket set exists and you want it built with the checkpoints in place.
- You want test-first implementation without re-explaining the method each time.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/implement/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement/SKILL.md).
