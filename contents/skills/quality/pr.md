---
name: "pr"
repo: "mattpocock/skills"
category: quality
summary: "The shape a pull request body should take: the smallest clear summary visual, before/after evidence, and a merge-danger call."
tags: ["pull-requests", "review", "writing", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/pr/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/pr/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=pr"
---

## What it does

`pr` describes the shape a pull request body should take: a summary using the smallest visual that makes the change clear, before and after evidence that it works, and a merge-danger call stating whether the change is a one-way or two-way door plus its blast radius.

## When to reach for it

- You are writing the body of a pull request.
- You want reviewers to understand the change, its proof and its risk at a glance.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/pr/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/pr/SKILL.md).
