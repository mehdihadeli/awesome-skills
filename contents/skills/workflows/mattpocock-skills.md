---
name: Matt Pocock's skills
repo: mattpocock/skills
category: workflows
summary: "The skills Matt Pocock uses every day, shared directly from his .agents directory."
tags: [engineering, typescript, daily-driver]
added: 2026-08-21
tier: reliable
skillBundle: skills/engineering
setup:
  docs: https://github.com/mattpocock/skills
  methods:
    - id: skills-cli
      label: Skills CLI
      kind: skills-cli
      note: The CLI asks which agent to install for. Use either the plugin or the CLI for one agent, not both, or the skills load twice.
      steps:
        - run: "npx skills@latest add mattpocock/skills"
    - id: claude-code-plugin
      label: Claude Code plugin
      kind: plugin
      steps:
        - run: "claude plugin install mattpocock-skills@claude-plugins-official"
        - run: "/setup-matt-pocock-skills"
          note: Run once per repository.
    - id: codex-plugin
      label: Codex plugin
      kind: plugin
      steps:
        - run: "codex plugin marketplace add mattpocock/skills"
        - run: "codex plugin add mattpocock-skills@mattpocock"
    - id: copilot-plugin
      label: Copilot CLI plugin
      kind: plugin
      steps:
        - run: "copilot plugin marketplace add mattpocock/skills"
        - run: "copilot plugin install mattpocock-skills@mattpocock"
---

## What it does

A personal set of engineering skills published as-is. It shows what a working developer actually keeps in their agent setup, which makes it a good source of ideas as well as a set of installable skills.

## When to reach for it

- You want a small, opinionated set of skills rather than a giant catalog.
- You write TypeScript and want skills shaped by that daily work.
- You're deciding which skills are worth keeping in your own setup.
