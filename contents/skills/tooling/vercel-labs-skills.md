---
name: Skills CLI
repo: vercel-labs/skills
category: tooling
summary: "The package manager for agent skills. Find, install and update skills from GitHub with npx skills."
tags: [cli, package-manager, install]
added: 2026-07-22
tier: reliable
skillPath: skills/find-skills/SKILL.md
setup:
  requires: Node.js 22.20 or newer
  docs: https://github.com/vercel-labs/skills
  methods:
    - id: skills-cli
      label: Skills CLI
      kind: skills-cli
      note: No install step. npx runs the CLI on demand. Without --skill it asks which skills and agents to use.
      steps:
        - run: "npx skills add <owner/repo>"
          note: Install skills from a GitHub repository into the project.
        - run: "npx skills add <owner/repo> --skill <name> -g"
          note: One skill, user-wide.
        - run: "npx skills find"
          note: Search for skills.
        - run: "npx skills list"
        - run: "npx skills update"
        - run: "npx skills remove"
---

## What it does

The `skills` command searches for skills, installs them from a GitHub repository into the right folder for your agent, and updates them later. It's the install path most entries in this catalog use.

## When to reach for it

- You want one command to install a skill instead of copying folders by hand.
- You keep skills across several agents and want them updated together.
