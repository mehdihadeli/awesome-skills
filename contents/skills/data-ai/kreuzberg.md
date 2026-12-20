---
name: "Kreuzberg"
repo: "kreuzberg-dev/kreuzberg"
category: data-ai
summary: "Extracts text, tables and metadata from 107 document formats for data pipelines. Ships as the xberg plugin."
tags: ["extraction", "documents", "data-pipeline", "etl", "data-ai"]
added: 2026-02-10
tier: cornerstone
trust: official
skillPath: "plugin/SKILL.md"
setup:
  docs: "https://github.com/kreuzberg-dev/kreuzberg"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add /plugin install xberg@xberg"
---

## What it does

Extract text, tables, and metadata from 107 document formats for data pipelines. Ships as the xberg plugin.

## Source

Maintained in [kreuzberg-dev/kreuzberg](https://github.com/kreuzberg-dev/kreuzberg).
