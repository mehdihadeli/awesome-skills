---
name: "wizard"
repo: "mattpocock/skills"
category: tooling
summary: "Generate an interactive bash wizard that walks a human through steps only they can do: credentials, dashboards, migrations."
tags: ["setup", "bash", "automation", "tooling"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/wizard/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/wizard/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=wizard"
---

## What it does

`wizard` generates an interactive bash wizard for the steps an agent cannot take itself: provisioning infrastructure, setting credentials or CI secrets, walking an unfamiliar third-party dashboard, or running a one-off migration or cutover. For work the agent can do directly, it stays out of the way.

## When to reach for it

- A setup or cutover needs a human at the keyboard, guided step by step.
- You want the manual procedure scripted and repeatable.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/wizard/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/wizard/SKILL.md).
