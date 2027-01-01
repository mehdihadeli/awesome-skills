---
name: "research"
repo: "mattpocock/skills"
category: research
summary: "Investigate a question against high-trust primary sources and leave a cited Markdown file in the repo, run as a background agent."
tags: ["research", "citations", "documentation", "sources"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/research/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=research"
---

## What it does

`research` hands reading legwork to a background agent that investigates a question against primary sources such as official docs, source code, specs and first-party APIs, then leaves one cited Markdown file where the repo keeps such notes.

## When to reach for it

- You need docs or API facts gathered without blocking your own work.
- You want a written, referenced answer to design or plan against.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/research/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/research/SKILL.md).
