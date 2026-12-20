---
name: "Graphify"
repo: "Graphify-Labs/graphify"
category: agent-building
summary: "Type /graphify in your project to map the code into a graph of components and how they connect, including calls, imports and inheritance across about 40 languages. Useful for understanding unfamiliar code before changing it."
tags: ["knowledge-graph", "codebase-understanding", "code-navigation", "tree-sitter", "context", "python"]
added: 2026-12-05
tier: cornerstone
trust: official
skillPath: "skills/graphify/SKILL.md"
setup:
  docs: "https://github.com/Graphify-Labs/graphify"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add /plugin install planning-with-files@planning-with-files"
---

## What it does

Type /graphify in your project and it maps the code into a graph of components and how they connect: calls, imports and inheritance across about 40 languages, grouped into.

## Source

Maintained in [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify).
