---
name: "grilling"
repo: "mattpocock/skills"
category: productivity
summary: "The reusable interview primitive behind grill-me and friends: question a plan or idea until every branch is resolved."
tags: ["planning", "grilling", "interview", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/productivity/grilling/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=grilling"
---

## What it does

`grilling` is the model-invoked interview discipline that `grill-me`, `grill-with-docs`, `triage`, `wayfinder` and `improve-codebase-architecture` all lean on. It asks one focused question at a time until every branch of the design tree is settled.

## When to reach for it

- You want the interviewing behaviour without a specific slash command.
- Another skill needs to grill the user before recommending a next step.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/productivity/grilling/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/productivity/grilling/SKILL.md).
