---
name: "grill-me"
repo: "mattpocock/skills"
category: productivity
summary: "Get relentlessly interviewed about a plan or design until every branch of the design tree is resolved."
tags: ["planning", "grilling", "requirements", "interview", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/productivity/grill-me/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=grill-me"
---

## What it does

`/grill-me` flips the usual direction of a prompt: instead of executing, the agent interviews you about your plan or design, following each branch of the decision tree until nothing important is left unspecified.

## When to reach for it

- You have an idea in your head and want the agent to pull it out of you before building.
- You want to catch ambiguity early, for code or non-code work alike.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/productivity/grill-me/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md).
