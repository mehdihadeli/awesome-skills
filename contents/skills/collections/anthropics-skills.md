---
name: Anthropic skills
repo: anthropics/skills
category: collections
summary: "Anthropic's public repository of Agent Skills, including frontend-design for distinctive UI, document skills and reference examples for writing your own. A good baseline for how official skills are structured."
tags: [official, design, frontend, documents, reference]
added: 2026-06-02
tier: cornerstone
skillBundle: skills
setup:
  docs: https://github.com/anthropics/skills
  methods:
    - id: claude-code-plugin
      label: Claude Code plugin
      kind: plugin
      note: Paid Claude.ai plans already include the example skills, and the Claude API loads skills through its Skills API.
      steps:
        - run: "/plugin marketplace add anthropics/skills"
          note: Register the repository as a plugin marketplace.
        - run: "/plugin install document-skills@anthropic-agent-skills"
          note: Document skills. Use example-skills@anthropic-agent-skills for the example set.
    - id: skills-cli
      label: Skills CLI
      kind: skills-cli
      steps:
        - run: "npx skills add anthropics/skills@frontend-design"
          note: Installs only the frontend-design skill. Use anthropics/skills --skill '*' for every skill.
---

## What it does

This is the reference collection for the SKILL.md format. Each folder is a self-contained skill: a short front matter block that tells the agent when to load it, followed by instructions and any scripts it needs.

## When to reach for it

- You want to see how a well-formed skill is structured before writing your own.
- You need ready-made skills for working with office documents and PDFs.
- You build web pages, components or dashboards and want to avoid generic, AI-looking designs. The frontend-design skill guides palette, type and layout choices for React and Tailwind CSS.
- You want a baseline to compare other collections against.
