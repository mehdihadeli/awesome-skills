---
name: "Humanizer"
repo: "blader/humanizer"
category: tooling
summary: "Strips the tells out of AI-generated prose, such as tricolons, hedges and the \"it's not X, it's Y\" cadence."
tags: ["writing", "editing", "prose", "content", "tooling"]
added: 2026-09-06
tier: cornerstone
trust: community
setup:
  docs: "https://github.com/blader/humanizer"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add /plugin install humanizer@humanizer"
---

## What it does

Strips the tells out of AI-generated prose — the tricolons, the hedges, the "it's not X, it's Y" cadence.

## Source

Maintained in [blader/humanizer](https://github.com/blader/humanizer).
