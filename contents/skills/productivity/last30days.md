---
name: "Last 30 Days"
repo: "mvanhorn/last30days-skill"
category: productivity
summary: "Researches a topic across Reddit, X, YouTube, Hacker News and the web, then synthesizes a grounded summary that cites its sources."
tags: ["research", "synthesis", "sources", "web", "productivity"]
added: 2026-09-15
tier: cornerstone
trust: official
setup:
  docs: "https://github.com/mvanhorn/last30days-skill"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add /plugin install last30days@last30days-skill"
---

## What it does

Researches a topic across Reddit, X, YouTube, HN and the web, then synthesizes a grounded summary with its sources.

## Source

Maintained in [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill).
