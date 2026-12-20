---
name: "Skill Seekers"
repo: "yusufkaraaslan/Skill_Seekers"
category: productivity
summary: "Converts any documentation website into an installable Claude AI skill, so an agent can use that documentation directly."
tags: ["docs-to-skill", "converter", "automation", "documentation", "productivity"]
added: 2026-01-20
tier: reliable
trust: official
skillPath: "skills/skill-seekers/SKILL.md"
setup:
  docs: "https://github.com/yusufkaraaslan/Skill_Seekers"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add yusufkaraaslan/Skill_Seekers@skill-builder"
---

## What it does

Automatically converts any documentation website into an installable Claude AI skill.

## Source

Maintained in [yusufkaraaslan/Skill_Seekers](https://github.com/yusufkaraaslan/Skill_Seekers).
