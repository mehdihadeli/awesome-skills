---
name: "Animation Vocabulary"
repo: "emilkowalski/skills"
category: design
summary: "A reverse-lookup glossary that turns a vague description of a web motion effect into its exact name, so you can ask for it precisely."
tags: ["animation", "motion", "glossary", "design", "vocabulary"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/animation-vocabulary/SKILL.md"
setup:
  docs: "https://github.com/emilkowalski/skills/blob/main/skills/animation-vocabulary/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add emilkowalski/skills --skill=animation-vocabulary"
---

## What it does

`animation-vocabulary` is a reverse-lookup glossary: describe a motion effect loosely ("the bouncy thing when a popover opens", "the iOS rubber-band scroll") and it returns the exact term with a short definition and close alternates. It names effects; it does not build them.

## When to reach for it

- You know how a motion feels but not what to call it in a prompt.
- You want to tell an agent or designer the precise animation term to use.

## Source

Part of [Emil Kowalski's skills](https://github.com/emilkowalski/skills), at [skills/animation-vocabulary/SKILL.md](https://github.com/emilkowalski/skills/blob/main/skills/animation-vocabulary/SKILL.md).
