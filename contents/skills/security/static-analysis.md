---
name: "Static Analysis"
repo: "trailofbits/skills"
category: security
summary: "Static analysis toolkit built on CodeQL and Semgrep, with SARIF result processing, for security auditing of source code."
tags: ["security", "static-analysis", "codeql", "semgrep", "sarif"]
added: 2026-02-05
tier: cornerstone
trust: official
skillBundle: plugins
setup:
  docs: "https://github.com/trailofbits/skills"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add /plugin install static-analysis@trailofbits"
---

## What it does

Static analysis toolkit with CodeQL, Semgrep, and SARIF result processing for security auditing.

## Source

Maintained in [trailofbits/skills](https://github.com/trailofbits/skills).
