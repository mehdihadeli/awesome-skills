---
name: "Upgrading Expo"
repo: "expo/skills"
category: mobile
summary: "Upgrades Expo SDK versions safely, with migration guidance and help resolving breaking changes."
tags: ["expo", "upgrade", "migration", "sdk", "mobile"]
added: 2026-02-10
tier: cornerstone
trust: official
skillBundle: plugins/expo/skills
setup:
  docs: "https://github.com/expo/skills"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add expo/skills@expo-upgrade"
---

## What it does

Safely upgrade Expo SDK versions with migration guidance and breaking change resolution.

## Source

Maintained in [expo/skills](https://github.com/expo/skills).
