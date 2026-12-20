---
name: "Recursive Decomposition"
repo: "massimodeluisa/recursive-decomposition-skill"
category: agent-building
summary: "Handles tasks of 100+ files or 50K+ tokens by splitting them recursively into subtasks small enough for an agent to finish. Keeps each step within context limits while preserving the overall goal."
tags: ["decomposition", "large-tasks", "recursive", "subtasks", "agent-building"]
added: 2026-01-20
tier: reliable
trust: official
skillPath: "skills/recursive-decomposition/SKILL.md"
setup:
  docs: "https://github.com/massimodeluisa/recursive-decomposition-skill"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add massimodeluisa/recursive-decomposition-skill@recursive-decomposition"
---

## What it does

Handle 100+ file, 50K+ token tasks through recursive decomposition into manageable subtasks.

## Source

Maintained in [massimodeluisa/recursive-decomposition-skill](https://github.com/massimodeluisa/recursive-decomposition-skill).
