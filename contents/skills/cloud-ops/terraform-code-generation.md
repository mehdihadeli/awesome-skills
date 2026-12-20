---
name: "Terraform Code Generation"
repo: "hashicorp/agent-skills"
category: cloud-ops
summary: "Generates and validates Terraform HCL code following HashiCorp best practices. Checks the output for syntax and structure before you apply it to real infrastructure."
tags: ["terraform", "iac", "infrastructure", "hashicorp", "hcl", "cloud-ops"]
added: 2026-01-25
tier: cornerstone
trust: official
skillBundle: plugins/terraform/skills
setup:
  docs: "https://github.com/hashicorp/agent-skills"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add hashicorp/agent-skills@terraform-style-guide"
---

## What it does

Generate and validate Terraform HCL code following HashiCorp best practices.

## Source

Maintained in [hashicorp/agent-skills](https://github.com/hashicorp/agent-skills).
