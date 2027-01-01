---
name: "grill-with-docs"
repo: "mattpocock/skills"
category: productivity
summary: "A relentless grilling interview that also builds your project's domain model, updating GLOSSARY.md and ADRs as you go."
tags: ["planning", "grilling", "domain-modeling", "glossary", "adr", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/grill-with-docs/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=grill-with-docs"
---

## What it does

The same interrogation as `grill-me`, plus a side effect: while it grills you about a change it sharpens the project's terminology, keeps `GLOSSARY.md` current and records hard-to-reverse decisions as ADRs.

## When to reach for it

- You are about to plan a change and want the plan stress-tested before code exists.
- You want a shared vocabulary and decision record to come out of the conversation.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/grill-with-docs/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md).
