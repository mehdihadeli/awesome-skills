---
name: "Varlock"
repo: "wrsmith108/varlock-claude-skill"
category: security
summary: "Secure environment variable management, so secrets never appear in sessions, logs or git history."
tags: ["secrets", "env-vars", "security", "git-safety"]
added: 2026-01-20
tier: reliable
trust: official
skillPath: "skills/varlock/SKILL.md"
setup:
  docs: "https://github.com/wrsmith108/varlock-claude-skill"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add wrsmith108/varlock-claude-skill@varlock"
---

## What it does

Secure environment variable management — secrets never appear in sessions, logs, or git.

## Source

Maintained in [wrsmith108/varlock-claude-skill](https://github.com/wrsmith108/varlock-claude-skill).
