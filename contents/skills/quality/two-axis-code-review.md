---
name: "Two-axis Code Review"
repo: "mattpocock/skills"
category: quality
summary: "Review the diff since a fixed point on two axes at once: the repo's coding standards, and fidelity to the originating spec."
tags: ["code-review", "review", "standards", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/code-review/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=code-review"
---

## What it does

Matt Pocock's `/code-review` reviews the diff since a fixed point along two axes. The Standards review asks whether the change follows the repo's documented coding standards plus a Fowler smell baseline; the Spec review asks whether it faithfully implements the originating issue or spec. Both run as parallel sub-agents so neither pollutes the other, and the findings are reported side by side.

## When to reach for it

- You want a branch, PR or work-in-progress diff reviewed before merging.
- You need to know both whether the code is clean and whether it did what was asked.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/code-review/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md).
