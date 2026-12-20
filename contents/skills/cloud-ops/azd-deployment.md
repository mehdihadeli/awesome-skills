---
name: "Azure Developer CLI Deployment"
repo: "microsoft/skills"
category: cloud-ops
summary: "Deploys applications to Azure Container Apps with the Azure Developer CLI (azd). Covers the project setup, provisioning and deployment steps so a web app can go live from the terminal."
tags: ["azure", "deployment", "containers", "microsoft", "cloud-ops"]
added: 2026-01-20
tier: cornerstone
trust: official
setup:
  docs: "https://github.com/microsoft/skills"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills add microsoft/skills"
---

## What it does

Azure Container Apps deployment with Azure Developer CLI (azd).

## Source

Maintained in [microsoft/skills](https://github.com/microsoft/skills).
