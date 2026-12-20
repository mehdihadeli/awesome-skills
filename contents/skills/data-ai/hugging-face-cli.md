---
name: "Hugging Face CLI"
repo: "huggingface/skills"
category: data-ai
summary: "The Hugging Face Hub CLI, for managing models, datasets, repositories and compute jobs from the terminal."
tags: ["huggingface", "ml", "models", "datasets", "hub", "data-ai"]
added: 2026-02-10
tier: cornerstone
trust: official
skillBundle: skills
setup:
  docs: "https://github.com/huggingface/skills"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add huggingface/skills@hf-cli"
---

## What it does

HF Hub CLI for managing models, datasets, repos, and compute jobs on Hugging Face.

## Source

Maintained in [huggingface/skills](https://github.com/huggingface/skills).
