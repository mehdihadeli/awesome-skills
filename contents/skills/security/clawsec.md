---
name: "ClawSec"
repo: "prompt-security/clawsec"
category: security
summary: "Security skill suite with drift detection, automated audits and skill integrity verification, to confirm installed skills have not changed unexpectedly."
tags: ["security", "drift-detection", "audit", "integrity"]
added: 2026-02-10
tier: cornerstone
trust: official
skillPath: "skills/clawsec-clawhub-checker/SKILL.md"
setup:
  docs: "https://github.com/prompt-security/clawsec"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add prompt-security/clawsec@clawsec-clawhub-checker"
---

## What it does

Security skill suite with drift detection, automated audits, and skill integrity verification.

## Source

Maintained in [prompt-security/clawsec](https://github.com/prompt-security/clawsec).
