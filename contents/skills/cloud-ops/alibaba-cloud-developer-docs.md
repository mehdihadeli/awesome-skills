---
name: "Alibaba Cloud Developer Docs"
repo: "aliyun/alibabacloud-aiops-skills"
category: cloud-ops
summary: "Ask about an Alibaba Cloud product and the skill searches the official Help Center, reads the matching pages and answers with links to them. Answers stay tied to current documentation rather than memory."
tags: ["alibaba-cloud", "cloud", "documentation", "pricing", "openapi", "troubleshooting"]
added: 2026-11-26
tier: reliable
trust: official
skillPath: "skills/others/docsskillhub/alibabacloud-developer-docs/SKILL.md"
setup:
  docs: "https://github.com/aliyun/alibabacloud-aiops-skills"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add aliyun/alibabacloud-aiops-skills@alibabacloud-developer-docs"
---

## What it does

Ask about an Alibaba Cloud product and the skill searches the official Help Center, reads the matching pages and answers with links to them.

## Source

Maintained in [aliyun/alibabacloud-aiops-skills](https://github.com/aliyun/alibabacloud-aiops-skills).
