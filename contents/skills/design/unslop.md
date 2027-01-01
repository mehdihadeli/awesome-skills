---
name: "Unslop"
repo: "heydamir/unslop"
category: design
summary: "Damir Sokolovsky's design skill that audits AI-looking UI for purple gradients, glows and emoji labels, then fixes it in nine passes."
tags: ["redesign", "design-review", "ui-ux", "frontend", "landing-page", "dashboard"]
added: 2026-12-04
tier: reliable
trust: official
skillPath: "skills/unslop/SKILL.md"
setup:
  requires: Optional Playwright with Chromium for snapshotting live sites and making story videos; ffmpeg for story videos.
  docs: "https://github.com/heydamir/unslop"
  methods:
    - id: "claude-code-plugin"
      label: "Claude Code plugin"
      kind: "plugin"
      note: "Installs for every project. Add --scope local in a project root for one project, or --scope project to commit .claude/settings.json for the team."
      steps:
        - run: "claude plugin install unslop --marketplace heydamir/unslop"
    - id: "codex-skill-installer"
      label: "Codex"
      kind: "manual"
      steps:
        - run: "$skill-installer install https://github.com/heydamir/unslop/tree/main/skills/unslop"
    - id: "manual-copy"
      label: "Manual copy"
      kind: "manual"
      note: "For Codex agents copy into ~/.agents/skills/; for Google Antigravity copy into ~/.gemini/config/skills/ instead."
      steps:
        - run: "git clone https://github.com/heydamir/unslop"
        - run: "mkdir -p ~/.agents/skills && cp -r unslop/skills/unslop ~/.agents/skills/"
---

## What it does

Unslop, by designer Damir Sokolovsky, turns vibecoded UI into a designed interface with its own character. It audits the screen for the usual tells, the purple gradients, glows, gradient text, emoji labels, shouty copy and uneven spacing, then sets a direction from the product itself instead of from whatever is trending.

It then fixes the screen in nine ordered passes: spacing, color, icons, copy, type, layout, details, visuals and motion. An audit and a five-line direction come first, before anything is edited, so you can steer it early. If the screen is already good, it says so and suggests small refinements rather than redesigning.

It works on React, Next.js, Vue, Svelte, Tailwind or plain HTML and CSS, on dashboards, apps and landing pages. When all you have is a live URL it snapshots the page first and works on a copy. It can also render a real hero visual through an image service such as fal, Replicate or OpenAI images, asking first and showing the prompt before any paid generation.

## When to reach for it

- Your UI looks like every other AI-built page and you want it to stop.
- You want a redline-style design review with an audit, a direction and pass-by-pass fixes.
- You only have a link to a live site or a screenshot and want a redesigned version in code.

## Source

Maintained in [heydamir/unslop](https://github.com/heydamir/unslop), licensed CC BY 4.0. The skill file is [skills/unslop/SKILL.md](https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md).
