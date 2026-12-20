---
name: "ImageGen"
repo: "openai/skills"
category: data-ai
summary: "Generates and edits images with OpenAI's Image API, for visual projects, mockups and quick prototypes."
tags: ["image-generation", "openai", "dall-e", "visual", "data-ai"]
added: 2026-02-05
tier: cornerstone
trust: official
skillBundle: skills/.curated
setup:
  docs: "https://github.com/openai/skills"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add openai/skills@imagegen"
---

## What it does

Generate and edit images using OpenAI's Image API for visual projects and prototyping.

## Source

Maintained in [openai/skills](https://github.com/openai/skills).
