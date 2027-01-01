---
name: "teach"
repo: "mattpocock/skills"
category: productivity
summary: "Teach you a new skill or concept over multiple sessions, using the current directory as a stateful teaching workspace."
tags: ["learning", "teaching", "notes", "productivity"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/productivity/teach/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/productivity/teach/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=teach"
---

## What it does

`teach` turns a directory into a teaching workspace. It interviews you about why you are learning, keeps lessons as numbered HTML files, and builds reference documents and a running mission across sessions.

## When to reach for it

- You want to learn a topic over several sessions with the agent as tutor.
- You want lessons and references you keep, not a one-off explanation.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/productivity/teach/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/productivity/teach/SKILL.md).
