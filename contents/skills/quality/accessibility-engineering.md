---
name: "Accessibility Engineering"
repo: "addyosmani/agent-skills"
category: quality
summary: "Audits existing interfaces for WCAG 2.2 AA conformance with axe-core, pa11y and manual keyboard, screen-reader and zoom checks, then fixes violations."
tags: ["accessibility", "wcag", "a11y", "audit", "testing"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/accessibility-engineering/SKILL.md"
setup:
  docs: "https://github.com/addyosmani/agent-skills/blob/main/skills/accessibility-engineering/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      note: "A per-skill install copies only skills/accessibility-engineering, not the repo-level references directory. Use a whole-repo install if you need those checklists."
      steps:
        - run: "npx skills add addyosmani/agent-skills --skill accessibility-engineering"
---

## What it does

`accessibility-engineering` is the accessibility audit and remediation skill from Addy Osmani's agent-skills collection. It runs pinned axe-core and pa11y checks, verifies real issues by inspecting elements, then walks through manual keyboard, screen-reader and visual checks before applying fixes for WCAG 2.2 AA.

## When to reach for it

- You are about to ship a user-facing change and need an accessibility audit.
- Users report keyboard, screen-reader or contrast problems and you want a structured triage and fix.

## Source

Part of [Agent Skills](https://github.com/addyosmani/agent-skills), at [skills/accessibility-engineering/SKILL.md](https://github.com/addyosmani/agent-skills/blob/main/skills/accessibility-engineering/SKILL.md).
