---
name: "Audit Website"
repo: "squirrelscan/skills"
category: security
summary: "Audits a website with the squirrelscan CLI across SEO, performance, security, accessibility and content, then fixes the findings in code and re-audits."
tags: ["audit", "seo", "performance", "accessibility", "security"]
added: 2026-01-20
tier: cornerstone
trust: official
skillPath: "skills/audit-website/SKILL.md"
setup:
  docs: "https://github.com/squirrelscan/skills"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add squirrelscan/skills@audit-website"
---

## What it does

Audits a website with the squirrelscan CLI across SEO, performance, security, accessibility, content and more, then fixes the findings in code and re-audits.

## Source

Maintained in [squirrelscan/skills](https://github.com/squirrelscan/skills).
