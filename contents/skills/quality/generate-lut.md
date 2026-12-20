---
name: "Generate LUT"
repo: "kaiyihe699-max/codex-skills"
category: quality
summary: "Translates a mood such as \"soft warm film\" into explicit controls (contrast, warmth, saturation, shadow and highlight tints, strength), then runs them deterministically."
tags: ["lut", "color-grading", "photography", "cube", "ocio", "quality"]
added: 2026-11-13
tier: reliable
trust: official
skillPath: "generate-lut/SKILL.md"
setup:
  docs: "https://github.com/kaiyihe699-max/codex-skills"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add kaiyihe699-max/codex-skills@generate-lut"
---

## What it does

Generate LUT (映色) translates a mood such as "soft warm film" into explicit controls (contrast, warmth, saturation, shadow and highlight tints, strength) and runs deterministic.

## Source

Maintained in [kaiyihe699-max/codex-skills](https://github.com/kaiyihe699-max/codex-skills).
