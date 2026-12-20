---
name: "agent-ready"
repo: "ugurozpinar/agent-ready"
category: documents
summary: "Works out what kind of repository it is in (empty, single project or monorepo), shows a plan of which context files it will create, update or skip, and then writes them."
tags: ["agents-md", "claude-md", "context-files", "documentation", "monorepo", "documents"]
added: 2026-11-05
tier: reliable
trust: official
skillPath: "plugin/skills/agent-ready/SKILL.md"
setup:
  docs: "https://github.com/ugurozpinar/agent-ready"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add ugurozpinar/agent-ready"
---

## What it does

agent-ready works out what kind of repository it's in (empty, single project or monorepo), shows you a plan of which context files it will create, update or skip, and writes.

## Source

Maintained in [ugurozpinar/agent-ready](https://github.com/ugurozpinar/agent-ready).
