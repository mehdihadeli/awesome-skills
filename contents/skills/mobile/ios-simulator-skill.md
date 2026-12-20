---
name: "iOS Simulator Skill"
repo: "conorluddy/ios-simulator-skill"
category: mobile
summary: "Controls the iOS Simulator to build, test and debug iOS apps from the command line, so an agent can run the app and check its behavior."
tags: ["ios", "simulator", "testing", "debugging", "xcode", "mobile"]
added: 2026-01-20
tier: reliable
trust: official
skillPath: "ios-simulator-skill/skills/ios-simulator-skill/SKILL.md"
setup:
  docs: "https://github.com/conorluddy/ios-simulator-skill"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add conorluddy/ios-simulator-skill@ios-simulator-skill"
---

## What it does

Control iOS Simulator for building, testing, and debugging iOS apps programmatically.

## Source

Maintained in [conorluddy/ios-simulator-skill](https://github.com/conorluddy/ios-simulator-skill).
