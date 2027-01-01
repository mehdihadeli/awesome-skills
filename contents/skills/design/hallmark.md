---
name: "Hallmark"
repo: "nutlope/hallmark"
category: design
summary: "An anti-AI-slop design skill: deals a theme from fifty materials, builds the page around the visitor's job, and lints it in a real browser."
tags: ["design", "frontend", "landing-page", "themes", "ui"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/hallmark/SKILL.md"
setup:
  requires: Node.js 18 or later; puppeteer-core and Chrome for rendered browser checks.
  docs: "https://github.com/nutlope/hallmark"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      note: "Add -g for a user-wide install; leave it off to install in the current project. Name Hallmark explicitly if it does not fire on its own."
      steps:
        - run: "npx skills add nutlope/hallmark -g"
    - id: "claude-code-plugin"
      label: "Claude Code plugin"
      kind: "plugin"
      steps:
        - run: "/plugin marketplace add nutlope/hallmark"
        - run: "/plugin install hallmark@hallmark"
---

## What it does

Hallmark starts from a hard floor (contrast, focus, reduced motion, no invented facts) and then builds a new page around the action the visitor came to take. It deals three themes from a catalog of fifty materials, writes the page in the one you pick, and runs a browser lint for the tells that read as machine-made.

## When to reach for it

- You are building a new landing page, shop, booking page or company site from scratch.
- You want a page that looks designed rather than generated, without hand-holding every visual decision.
- You have an existing page and want `/hallmark redesign <path>` or `/hallmark audit <path>`.

## Source

Maintained in [nutlope/hallmark](https://github.com/nutlope/hallmark).
