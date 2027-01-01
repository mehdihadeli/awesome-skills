---
name: "triage"
repo: "mattpocock/skills"
category: quality
summary: "Move issues and external PRs through a state machine of triage roles, from categorising to an agent-ready brief."
tags: ["issues", "triage", "pull-requests", "github", "gitlab", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/triage/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/triage/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=triage"
---

## What it does

`triage` moves issues and outside pull requests through a defined set of triage roles: categorise, verify, grill when the report needs more detail, and write an agent-ready brief. It uses the labels configured by `setup-matt-pocock-skills`.

## When to reach for it

- New issues or community PRs are piling up and need sorting.
- You want issue reports checked and rewritten before an agent picks them up.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/triage/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/triage/SKILL.md).
