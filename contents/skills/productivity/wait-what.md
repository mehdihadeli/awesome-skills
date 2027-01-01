---
name: "wait-what"
repo: "mattpocock/skills"
category: productivity
summary: "For the moment a message doesn't land: the agent re-pitches it in plain English using the context you were missing."
tags: ["communication", "glossary", "clarity", "productivity"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/productivity/wait-what/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/productivity/wait-what/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=wait-what"
---

## What it does

`/wait-what` fires the moment a message does not land. The agent re-pitches the point in plain English, filling in the context you were missing and using the vocabulary from `GLOSSARY.md`.

## When to reach for it

- An answer was too dense, too jargon-heavy or assumed something you did not know.
- You want a clearer explanation without starting the task over.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/productivity/wait-what/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/productivity/wait-what/SKILL.md).
