---
name: "Cloudflare Security Audit"
repo: "cloudflare/security-audit-skill"
category: security
summary: "Cloudflare's open-source audit skill and the starting point for its own vulnerability discovery harness. A security question gets guidance only, and no files are written."
tags: ["security-audit", "code-review", "vulnerability-detection", "threat-modeling", "dependency-scanning", "ci"]
added: 2026-12-09
tier: cornerstone
trust: official
skillPath: "skills/security-audit/SKILL.md"
setup:
  docs: "https://github.com/cloudflare/security-audit-skill"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add cloudflare/security-audit-skill@security-audit"
---

## What it does

Cloudflare's open-source audit skill, the starting point for its own vulnerability discovery harness. Ask a security question and it stays in guidance mode, which writes no files.

## Source

Maintained in [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill).
