---
name: OpenUI
repo: thesysdev/openui
category: design
summary: "An open standard for generative UI, so agents can return interface components instead of walls of text."
tags: [generative-ui, standard, frontend]
added: 2026-12-11
tier: reliable
setup:
  docs: https://www.openui.com/docs/agent/getting-started/quickstart
  methods:
    - id: skills-cli
      label: Skills CLI
      kind: skills-cli
      note: The agent skill lives in thesysdev/skills. It covers component libraries, OpenUI Lang syntax, prompts and debugging.
      steps:
        - run: "npx skills add thesysdev/skills --skill openui"
    - id: scaffold-app
      label: Scaffold an app
      kind: package
      steps:
        - run: "npx @openuidev/cli@latest create --name genui-chat-app"
    - id: react-packages
      label: Add to a React app
      kind: package
      steps:
        - run: "npm install @openuidev/react-lang @openuidev/react-ui"
---

## What it does

OpenUI defines a shared way for an agent to describe an interface that your app then renders. It moves the output of an agent from prose to components you control.

## When to reach for it

- You're building an agent product and want answers that render as real UI.
- You want one component contract across several models and providers.
