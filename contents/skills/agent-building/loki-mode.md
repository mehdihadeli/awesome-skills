---
name: "Loki Mode"
repo: "asklokesh/claudeskill-loki-mode"
category: agent-building
summary: "A front end for the Loki engine for autonomous agent work. Since version 11 the skill calls the loki engine, which you install separately."
tags: ["autonomous", "multi-agent", "pull-requests", "verification", "orchestration", "agent-building"]
added: 2026-12-04
tier: reliable
trust: official
setup:
  docs: "https://github.com/asklokesh/claudeskill-loki-mode"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add /plugin install planning-with-files@planning-with-files"
---

## What it does

Since version 11 the skill is a front end for the loki engine, which you install separately.

## Source

Maintained in [asklokesh/claudeskill-loki-mode](https://github.com/asklokesh/claudeskill-loki-mode).
