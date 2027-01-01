---
name: "Wireframe"
repo: "paperclipai/paperclip"
category: design
summary: "Produces low-fidelity black-and-white UI wireframes as standalone SVGs or viewer pages, focused on structure before color and polish."
tags: ["design", "wireframe", "ux", "prototyping", "svg"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "packages/skills-catalog/catalog/bundled/product/wireframe/SKILL.md"
setup:
  requires: Node.js 24.11 or newer for the Paperclip CLI.
  docs: "https://docs.paperclip.ing/guides/agent-developer/skills-store/"
  methods:
    - id: "paperclip-cli"
      label: "Paperclip CLI"
      kind: "package"
      note: "Installs the skill into a Paperclip company library; it does not attach it to an agent. Attach it separately with skills agent sync."
      steps:
        - run: "npx paperclipai skills install wireframe --company-id <company-id>"
---

## What it does

`wireframe` produces low-fidelity, black-and-white UI wireframes as standalone SVGs or viewer pages. It is a bundled skill in Paperclip's app-shipped catalog and focuses on structure (what goes where, in what order, at roughly what size) without committing to color, brand or polish.

## When to reach for it

- You want a rough layout of a screen, page or flow before building it.
- You need to show structure and hierarchy without picking a palette or writing production components.

## Source

Maintained in [paperclipai/paperclip](https://github.com/paperclipai/paperclip), at [packages/skills-catalog/catalog/bundled/product/wireframe/SKILL.md](https://github.com/paperclipai/paperclip/blob/master/packages/skills-catalog/catalog/bundled/product/wireframe/SKILL.md).
