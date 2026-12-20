---
name: "Resend Agent Skills"
repo: "resend/resend-skills"
category: web-apps
summary: "Resend's official agent-skills package, teaching AI assistants to wire up environment variables, React Email templates, the typed SDK client and webhooks."
tags: ["email", "transactional-email", "react-email", "deliverability", "resend", "web-apps"]
added: 2026-05-23
tier: cornerstone
trust: official
skillPath: "skills/resend/SKILL.md"
setup:
  docs: "https://github.com/resend/resend-skills"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add resend/resend-skills@resend"
---

## What it does

Resend's official agent-skills package teaches AI coding assistants how to wire up Resend correctly — environment variables, React Email templates, the SDK's typed client, webhook.

## Source

Maintained in [resend/resend-skills](https://github.com/resend/resend-skills).
