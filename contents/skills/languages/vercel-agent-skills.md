---
name: Vercel agent skills
repo: vercel-labs/agent-skills
category: languages
summary: "Skills from Vercel Labs for building and reviewing React, Next.js and web interfaces."
tags: [react, nextjs, web]
added: 2026-10-27
tier: reliable
skillBundle: skills
setup:
  docs: https://github.com/vercel-labs/agent-skills
  methods:
    - id: skills-cli
      label: Skills CLI
      kind: skills-cli
      note: Once installed, the agent picks a skill when the task fits, for example when you ask it to deploy your app.
      steps:
        - run: "npx skills add vercel-labs/agent-skills"
---

## What it does

A set of skills that capture Vercel's guidance for modern web apps, so the agent applies it while writing or reviewing React and Next.js code.

## When to reach for it

- You build with React or Next.js and want performance and interface guidance applied automatically.
- You want a review pass that checks web interface practice, not just syntax.
