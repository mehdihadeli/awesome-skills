---
name: UI UX Pro Max
repo: nextlevelbuilder/ui-ux-pro-max-skill
category: design
summary: "Design intelligence for your agent. For the product you describe, it proposes a full design system covering style, palette, type and checks."
tags: [ui, ux, design-system]
added: 2026-07-09
tier: cornerstone
skillPath: .claude/skills/ui-ux-pro-max/SKILL.md
setup:
  requires: Python 3 for the search script
  docs: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
  methods:
    - id: claude-code-plugin
      label: Claude Code plugin
      kind: plugin
      note: The skill activates on its own for UI and UX requests. The repository zip cannot be uploaded to claude.ai.
      steps:
        - run: "/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill"
        - run: "/plugin install ui-ux-pro-max@ui-ux-pro-max-skill"
    - id: uipro-cli
      label: uipro CLI
      kind: package
      note: Without a global install use npx ui-ux-pro-max-cli init --ai claude. Add --global for a user-wide install.
      steps:
        - run: "npm install -g ui-ux-pro-max-cli"
        - run: "uipro init --ai claude"
    - id: github-cli
      label: GitHub CLI
      kind: manual
      steps:
        - run: "gh skill install nextlevelbuilder/ui-ux-pro-max-skill .claude/skills/ui-ux-pro-max"
---

## What it does

Give it a brief and it reasons about the product type, then proposes a layout pattern, visual style, color palette, font pairing and a pre-delivery checklist. It covers web and mobile stacks, so the guidance fits the framework you're using.

## When to reach for it

- You're starting an interface from a blank page and want a direction before writing components.
- You want a checklist that covers contrast, focus states and responsive behavior.
- You build for several platforms and want one design brain across them.
