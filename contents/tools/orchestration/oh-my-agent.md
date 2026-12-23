---
name: "oh-my-agent"
repo: "first-fluke/oh-my-agent"
category: orchestration
summary: "CLI that turns Claude Code, Codex CLI, Cursor and other coding agents into a team of planner, engineers, reviewer and debugger roles, with workflows that split and verify work."
tags: ["orchestration", "multi-agent", "cli", "skills", "hooks", "coding-agents"]
added: 2026-12-23
tier: emerging
vendor: "first-fluke"
deployment: self-hosted
languages: ["TypeScript", "Python", "Shell"]
pricing: "Free; check license terms before commercial use"
why: "Coordinates specialist agent roles and parallel workflows inside the coding agent you already use, with a verification step at each stage."
docs: "https://first-fluke.github.io/oh-my-agent/"
---

Installed with `oma`, a global CLI that writes one portable `.agents/` directory into each supported runtime's config files. Workflows such as `/plan`, `/work` and `/review` hand files from one stage to the next, and each engineer task is checked before it is accepted.

Released under the MIT + NO CLAUDE License (MITNC-1.0). Versions before 2026-12-20 were MIT; the current license governs the current code.

## Source

Maintained in [first-fluke/oh-my-agent](https://github.com/first-fluke/oh-my-agent).
