---
name: CloudCLI
repo: siteboon/claudecodeui
category: tooling
summary: "A web interface for Claude Code, OpenCode, Cursor CLI and Codex sessions, so you can manage projects from a phone or browser."
tags: [web-ui, remote, sessions]
added: 2026-09-12
tier: reliable
skillBundle: .agents/skills
setup:
  requires: Node.js 22 or newer
  docs: https://cloudcli.ai/docs
  methods:
    - id: npx
      label: Run with npx
      kind: package
      note: Open http://localhost:3001. Sessions are found automatically. Tools are off by default, so enable them from the gear icon.
      steps:
        - run: "npx @cloudcli-ai/cloudcli"
    - id: global-install
      label: Global install
      kind: package
      steps:
        - run: "npm install -g @cloudcli-ai/cloudcli"
        - run: "cloudcli"
    - id: docker-sandbox
      label: Docker sandbox
      kind: app
      note: Experimental. Needs the sbx CLI.
      steps:
        - run: "npx @cloudcli-ai/cloudcli@latest sandbox ~/my-project"
---

## What it does

CloudCLI, also known as Claude Code UI, is a free open-source web UI that lets you run and manage agent CLI sessions and projects remotely from mobile or desktop browsers.

## When to reach for it

- You want to check on or steer a long agent run away from your desk.
- You'd rather manage several projects in a browser than in terminal tabs.
