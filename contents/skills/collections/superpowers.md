---
name: Superpowers
repo: obra/superpowers
category: collections
summary: "A skills framework and software development method that has your agent brainstorm, plan, test first and review."
tags: [methodology, tdd, planning, collection]
added: 2026-06-18
tier: cornerstone
skillBundle: skills
setup:
  docs: https://github.com/obra/superpowers
  methods:
    - id: claude-code-plugin
      label: Claude Code plugin
      kind: plugin
      note: Install per agent. Once installed, the skills trigger on their own. The author's marketplace also works, with /plugin marketplace add obra/superpowers-marketplace and /plugin install superpowers@superpowers-marketplace.
      steps:
        - run: "/plugin install superpowers@claude-plugins-official"
    - id: codex-plugin
      label: Codex
      kind: plugin
      steps:
        - run: "/plugins"
          note: Search for superpowers and install it.
    - id: cursor-plugin
      label: Cursor
      kind: plugin
      steps:
        - run: "/add-plugin superpowers"
    - id: gemini-extension
      label: Gemini CLI
      kind: plugin
      steps:
        - run: "gemini extensions install https://github.com/obra/superpowers"
    - id: copilot-cli-plugin
      label: Copilot CLI
      kind: plugin
      steps:
        - run: "copilot plugin marketplace add obra/superpowers-marketplace"
        - run: "copilot plugin install superpowers@superpowers-marketplace"
---

## What it does

Superpowers gives the agent a working method rather than a single trick. It steers a task through brainstorming, a written plan, test-driven implementation and review, with each stage backed by its own skill.

## When to reach for it

- Your agent jumps straight to code and you want it to plan first.
- You want the same development habits on every project without repeating them in each prompt.
- You work on larger changes that benefit from checkpoints.
