---
name: Orca
repo: stablyai/orca
category: tooling
summary: "Runs a fleet of coding agents on your own subscriptions, across desktop, mobile and remote runtimes."
tags: [multi-agent, orchestration, desktop]
added: 2026-11-08
tier: reliable
skillBundle: skills
setup:
  docs: https://orca.dev/download
  methods:
    - id: homebrew
      label: Homebrew
      kind: app
      note: Use the full cask name, because plain orca is a different cask. Upgrade with brew upgrade --cask stablyai/orca/orca.
      steps:
        - run: "brew install --cask stablyai/orca/orca"
    - id: installer
      label: Installer
      kind: app
      note: macOS (Apple silicon and Intel), Windows .exe and Linux AppImage. Also on GitHub Releases.
      steps:
        - run: "https://orca.dev/download"
    - id: arch
      label: Arch Linux
      kind: app
      steps:
        - run: "yay -S stably-orca-bin"
---

## What it does

Orca coordinates several agents at once, using the subscriptions you already have for tools like Claude Code and Codex, and works across desktop, mobile and remote runtimes.

## When to reach for it

- You want to run more than one agent in parallel and keep track of them.
- You prefer using your own subscriptions over another hosted service.
