---
name: "Postgres"
repo: "sanjay3290/postgres-skill"
category: data-ai
summary: "Runs read-only SQL queries against PostgreSQL, so an agent can inspect data without changing it. Supports multiple connections."
tags: ["postgres", "sql", "database", "queries", "data-ai"]
added: 2026-01-20
tier: reliable
trust: official
skillPath: "skills/postgres/SKILL.md"
setup:
  docs: "https://github.com/sanjay3290/postgres-skill"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add sanjay3290/postgres-skill@postgres"
---

## What it does

Execute safe read-only SQL queries against PostgreSQL with multi-connection support.

## Source

Maintained in [sanjay3290/postgres-skill](https://github.com/sanjay3290/postgres-skill).
