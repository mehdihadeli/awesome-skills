---
name: "to-spec"
repo: "mattpocock/skills"
category: workflows
summary: "Turn the current conversation into a spec and publish it to the issue tracker. No interview, just synthesis of what was discussed."
tags: ["planning", "spec", "issues", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/to-spec/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/to-spec/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=to-spec"
---

## What it does

`/to-spec` takes what you and the agent have already discussed and writes it up as a spec, publishing it to the configured issue tracker. It also quizzes you on which modules the change touches, but it is a synthesis step rather than another interview.

## When to reach for it

- A conversation has settled on what to build and you want it captured.
- You need a trackable spec before tickets are cut.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/to-spec/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/to-spec/SKILL.md).
