---
name: "Product Design Critique"
repo: "paperclipai/paperclip"
category: design
summary: "Runs a structured product design critique on a screen, flow or component and returns prioritized must-fix, should-fix and nice-to-fix changes."
tags: ["design", "product", "ux", "review", "critique"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "packages/skills-catalog/catalog/optional/product/design-critique/SKILL.md"
setup:
  requires: Node.js 24.11 or newer for the Paperclip CLI.
  docs: "https://docs.paperclip.ing/guides/agent-developer/skills-store/"
  methods:
    - id: "paperclip-cli"
      label: "Paperclip CLI"
      kind: "package"
      note: "Installs the optional catalog skill into a Paperclip company library; attach it to an agent separately with skills agent sync."
      steps:
        - run: "npx paperclipai skills install design-critique --company-id <company-id>"
---

## What it does

This optional Paperclip catalog skill gives a structured critique pass for a screen, flow or component: clarity of the user job, visual hierarchy, affordances, states, forms, accessibility, consistency, copy and edge cases. Findings are grouped as must-fix, should-fix, nice-to-fix and strengths to keep.

## When to reach for it

- A feature is about to ship and you want a final UX read before release.
- You want actionable recommendations in priority order rather than a redesign.

## Source

Maintained in [paperclipai/paperclip](https://github.com/paperclipai/paperclip), at [packages/skills-catalog/catalog/optional/product/design-critique/SKILL.md](https://github.com/paperclipai/paperclip/blob/master/packages/skills-catalog/catalog/optional/product/design-critique/SKILL.md).
