---
name: "domain-modeling"
repo: "mattpocock/skills"
category: workflows
summary: "Build and sharpen a project's domain model: challenge terms against the glossary, stress-test edge cases, update GLOSSARY.md."
tags: ["glossary", "domain-modeling", "adr", "documentation", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/domain-modeling/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=domain-modeling"
---

## What it does

`domain-modeling` keeps a project's shared language honest. It challenges terms against the existing glossary, stress-tests them with edge-case scenarios, and updates `GLOSSARY.md` and the ADRs inline as understanding improves.

## When to reach for it

- You are discussing codebase terminology or writing a glossary entry.
- A design decision needs recording as an ADR.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/domain-modeling/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/SKILL.md).
