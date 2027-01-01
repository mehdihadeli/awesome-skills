---
name: "Paperclip Skills Catalog"
repo: "paperclipai/paperclip"
category: collections
summary: "Paperclip ships a skills store and curated catalog inside its agent-management app, including wireframe, design critique and engineering skills."
tags: ["skills-store", "catalog", "agents", "app", "collection"]
added: 2026-12-31
tier: reliable
trust: official
license: MIT
setup:
  requires: Node.js 24.11 or newer to run the Paperclip CLI.
  docs: "https://docs.paperclip.ing/guides/agent-developer/skills-store/"
  methods:
    - id: "paperclip-cli"
      label: "Paperclip CLI"
      kind: "package"
      note: "The skills catalog ships with Paperclip. Browse it from the CLI, then install individual catalog skills into a company library."
      steps:
        - run: "npx paperclipai@latest onboard --yes"
          note: "Installs and starts Paperclip. Then browse the catalog below."
        - run: "npx paperclipai skills browse"
---

## What it does

Paperclip is an open-source app for managing teams of AI agents. It ships a read-only skills catalog under `@paperclipai/skills-catalog`, split into bundled first-party skills (including `wireframe`) and optional curated skills (including `design-critique`). Skills are installed into a company library from the app or CLI and can then be attached to agents.

## When to reach for it

- You run agents in Paperclip and want ready-made product, engineering or research skills.
- You want to browse a curated catalog or install its design skills into a company library.

## Source

Maintained in [paperclipai/paperclip](https://github.com/paperclipai/paperclip), with catalog skills documented in [The Skills Store](https://docs.paperclip.ing/guides/agent-developer/skills-store/).
