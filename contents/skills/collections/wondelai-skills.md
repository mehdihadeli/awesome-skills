---
name: "Wondel.ai Agent Skills"
repo: "wondelai/skills"
category: collections
summary: "Sixty-five agent skills turning business, marketing, UX and coding books into frameworks, including Refactoring UI, iOS HIG and a Steve Jobs design review."
tags: ["design", "business", "ux", "frameworks", "collection"]
added: 2026-12-31
tier: reliable
trust: official
license: MIT
setup:
  docs: "https://github.com/wondelai/skills"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      note: "Installs all skills globally. Use npx skills add wondelai/skills/<skill> --global for a single skill."
      steps:
        - run: "npx skills add wondelai/skills --all --global"
    - id: "claude-code-plugin"
      label: "Claude Code plugin"
      kind: "plugin"
      note: "The ux-design plugin collection includes Refactoring UI, iOS HIG, UX Heuristics, Web Typography, Top Design and Steve Jobs Design Review."
      steps:
        - run: "/plugin marketplace add wondelai/skills"
        - run: "/plugin install ux-design@wondelai-skills"
---

## What it does

Wondel.ai's repository packages 51 frameworks from bestselling books and style guides plus 14 metaskills that orchestrate them. The design-related skills cover Refactoring UI, iOS Human Interface Guidelines, UX heuristics, web typography, top design, microinteractions, The Design of Everyday Things and a Steve Jobs design review.

## When to reach for it

- You want a design or product framework grounded in a specific book or method.
- You want guided journeys that combine several frameworks across design, marketing and product.

## Source

Maintained in [wondelai/skills](https://github.com/wondelai/skills).
