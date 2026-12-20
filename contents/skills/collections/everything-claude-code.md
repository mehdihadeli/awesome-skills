---
name: Everything Claude Code
repo: affaan-m/everything-claude-code
category: collections
summary: "An agent harness optimization system bundling skills, instincts, memory, security checks and research-first development practices, for use with Claude Code."
tags: [harness, memory, security]
added: 2026-08-05
tier: reliable
skillBundle: skills
setup:
  requires: Node.js 18 or newer and Git for the guided setup
  docs: https://github.com/affaan-m/ECC
  methods:
    - id: guided-setup
      label: Guided setup
      kind: package
      note: Pick one install method. Stacking several installs the same skills twice.
      steps:
        - run: "npx ecc-universal@2.2.3 setup"
    - id: claude-code-plugin
      label: Claude Code plugin
      kind: plugin
      note: The plugin does not ship rules. Copy the rules/common folder by hand if you want them.
      steps:
        - run: "/plugin marketplace add https://github.com/affaan-m/ECC"
        - run: "/plugin install ecc@ecc"
        - run: "/plugin list"
          note: Check that it loaded.
    - id: codex-plugin
      label: Codex plugin
      kind: plugin
      steps:
        - run: "codex plugin marketplace add affaan-m/ECC"
        - run: "codex plugin add ecc@ecc"
---

## What it does

A broad setup for coding agents: skills, learned instincts, memory and security practices bundled together, aimed at Claude Code, Codex, OpenCode, Cursor and similar tools.

## When to reach for it

- You want a complete starting configuration rather than assembling one skill at a time.
- You care about memory and security habits as much as speed.
