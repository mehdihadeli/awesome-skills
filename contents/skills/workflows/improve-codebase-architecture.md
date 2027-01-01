---
name: "improve-codebase-architecture"
repo: "mattpocock/skills"
category: workflows
summary: "Scan a codebase for deepening opportunities, show them in an HTML report, then grill through the candidate you pick."
tags: ["architecture", "refactoring", "modules", "survey", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/improve-codebase-architecture/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/improve-codebase-architecture/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=improve-codebase-architecture"
---

## What it does

This skill surveys a codebase for shallow modules and other signs that the design is getting harder to work with, renders the candidates as a visual HTML report with before and after diagrams, then grills through whichever candidate you choose.

## When to reach for it

- You want an architecture check-up rather than a rewrite.
- The codebase has become hard to navigate and you want concrete deepening candidates.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/improve-codebase-architecture/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/improve-codebase-architecture/SKILL.md).
