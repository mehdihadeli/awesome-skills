---
name: "Cloudflare Wrangler"
repo: "cloudflare/skills"
category: cloud-ops
summary: "Runs and troubleshoots Wrangler in existing Cloudflare projects that still use a Wrangler config. For new projects Cloudflare now recommends its cf CLI instead."
tags: ["cloudflare", "workers", "wrangler", "edge", "serverless", "cloud-ops"]
added: 2026-02-10
tier: cornerstone
trust: official
skillBundle: skills
setup:
  docs: "https://github.com/cloudflare/skills"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add cloudflare/skills@wrangler"
---

## What it does

Run and troubleshoot Wrangler in existing Cloudflare projects that still use a Wrangler config. For new projects, Cloudflare now recommends its cf CLI.

## Source

Maintained in [cloudflare/skills](https://github.com/cloudflare/skills).
