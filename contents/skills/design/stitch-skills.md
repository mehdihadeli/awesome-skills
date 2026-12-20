---
name: Stitch skills
repo: google-labs-code/stitch-skills
category: design
summary: "Agent Skills built to work with the Stitch MCP server, following the open Agent Skills standard."
tags: [stitch, mcp, design]
added: 2026-12-12
tier: reliable
setup:
  requires: A Stitch API key (Stitch settings, API Keys) and the Stitch MCP server
  docs: https://github.com/google-labs-code/stitch-skills
  methods:
    - id: skills-cli
      label: Skills CLI
      kind: skills-cli
      steps:
        - run: "npx skills add google-labs-code/stitch-skills --skill '*'"
          note: Add -g to install user-wide.
        - run: 'claude mcp add --transport http stitch https://stitch.googleapis.com/mcp --header "X-Goog-Api-Key: YOUR_STITCH_API_KEY" --scope user'
          note: Connect the Stitch MCP server the skills call. Shown for Claude Code.
    - id: plugin
      label: Plugin
      kind: plugin
      note: Bundles stitch-design, stitch-build and stitch-utilities. The Stitch MCP server and API key are still needed.
      steps:
        - run: "npx plugins add google-labs-code/stitch-skills --target claude-code"
        - run: "codex plugin marketplace add google-labs-code/stitch-skills"
          note: Codex.
---

## What it does

A library of skills that pair with the Stitch MCP server so coding agents can generate and iterate on interface designs. Each skill follows the open Agent Skills standard, so it loads in any compatible agent.

## When to reach for it

- You already use the Stitch MCP server and want the agent to drive it well.
- You want design generation to be part of the same agent session as your code.
