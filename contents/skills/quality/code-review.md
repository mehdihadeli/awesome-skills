---
name: "Code Review"
repo: "getsentry/skills"
category: quality
summary: "Performs thorough code reviews and returns structured feedback that is easy to act on."
tags: ["code-review", "sentry", "feedback", "quality"]
added: 2026-02-10
tier: cornerstone
trust: official
skillBundle: skills
setup:
  docs: "https://github.com/getsentry/skills"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add getsentry/skills@code-review"
---

## What it does

Perform thorough code reviews with structured feedback.

## Source

Maintained in [getsentry/skills](https://github.com/getsentry/skills).
