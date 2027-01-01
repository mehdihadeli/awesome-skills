---
name: "prototype"
repo: "mattpocock/skills"
category: design
summary: "Build a throwaway prototype to answer a design question: one shareable HTML file, or several UI variations on one route."
tags: ["prototype", "ui", "html", "workflow", "design-review"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/prototype/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/prototype/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=prototype"
---

## What it does

`prototype` builds something disposable to settle a design question. For state or logic questions it produces a single shareable HTML file; for interface questions it produces several radically different variations you can toggle from one route.

## When to reach for it

- You want to feel out a state model before committing to it.
- You want to compare UI directions side by side instead of describing them.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/prototype/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/prototype/SKILL.md).
