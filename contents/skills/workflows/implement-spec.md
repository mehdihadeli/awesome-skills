---
name: "implement-spec"
repo: "mattpocock/skills"
category: workflows
summary: "Implement a whole spec on one integration branch: work the tickets as a task graph across parallel implementer subagents."
tags: ["planning", "implementation", "subagents", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/implement-spec/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/implement-spec/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=implement-spec"
---

## What it does

`/implement-spec` takes a whole spec on a single integration branch, treats its tickets as a task graph and runs implementer subagents across the ready frontier to get as much done in parallel as the dependencies allow. It closes out with `/code-review`.

## When to reach for it

- A spec has been broken into tickets and you want it delivered in one run.
- You want agents working in parallel without stepping on each other.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/implement-spec/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/implement-spec/SKILL.md).
