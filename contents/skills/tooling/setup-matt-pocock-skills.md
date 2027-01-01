---
name: "setup-matt-pocock-skills"
repo: "mattpocock/skills"
category: tooling
summary: "Configure a repo for the engineering skills: issue tracker, triage labels and domain doc layout. Run once before the others."
tags: ["setup", "config", "tooling", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/setup-matt-pocock-skills/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=setup-matt-pocock-skills"
---

## What it does

`/setup-matt-pocock-skills` configures a repository for the engineering skills. It asks which issue tracker you use, which labels you apply when triaging, and where created docs should live, then wires the repo to match.

## When to reach for it

- Before first use of the engineering skills in a repo.
- The tracker-dependent skills (triage, to-spec, to-tickets, implement) have nowhere to write yet.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/setup-matt-pocock-skills/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md).
