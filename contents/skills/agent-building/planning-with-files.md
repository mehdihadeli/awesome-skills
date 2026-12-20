---
name: "Planning With Files"
repo: "OthmanAdi/planning-with-files"
category: agent-building
summary: "Keeps a long-running task's plan in markdown files instead of the context window, re-injecting it each turn so the agent does not lose its plan."
tags: ["planning", "context", "long-running", "recovery", "agent-building"]
added: 2026-09-16
tier: cornerstone
trust: official
setup:
  docs: "https://github.com/OthmanAdi/planning-with-files"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add /plugin install planning-with-files@planning-with-files"
---

## What it does

Aimed at the failure mode where a long-running task loses its own plan: the plan lives in markdown files rather than in the context window, is re-injected each turn to resist.

## Source

Maintained in [OthmanAdi/planning-with-files](https://github.com/OthmanAdi/planning-with-files).
