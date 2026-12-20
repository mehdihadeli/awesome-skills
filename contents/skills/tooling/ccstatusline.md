---
name: ccstatusline
repo: sirmalloc/ccstatusline
category: tooling
summary: "A customizable status line for the Claude Code CLI, with Powerline support and themes."
tags: [claude-code, statusline, terminal]
added: 2026-12-10
tier: reliable
setup:
  requires: Node.js or Bun, and Claude Code
  docs: https://github.com/sirmalloc/ccstatusline
  methods:
    - id: setup-tui
      label: Setup TUI
      kind: package
      note: Choose Pinned global install to keep a fixed version. The TUI writes the statusLine command into Claude Code settings. With Bun use bunx -y ccstatusline@latest.
      steps:
        - run: "npx -y ccstatusline@latest"
    - id: settings-json
      label: Edit settings.json
      kind: manual
      note: refreshInterval needs Claude Code 2.1.97 or newer. ccstatusline keeps its own settings in ~/.config/ccstatusline/settings.json.
      steps:
        - run: |-
            {
              "statusLine": {
                "type": "command",
                "command": "npx -y ccstatusline@latest",
                "padding": 0,
                "refreshInterval": 10
              }
            }
          note: Add to Claude Code's settings.json.
---

## What it does

Replaces the default Claude Code status line with one you design: pick the widgets, arrange them, and apply a Powerline-style theme.

## When to reach for it

- You want model, directory, branch or context usage visible at a glance while you work.
- You like a terminal that looks the way you set it up.
