---
name: "SkillSpector"
repo: "NVIDIA/SkillSpector"
category: security
summary: "NVIDIA's security scanner for AI agent skills: reviews a skill for vulnerabilities, malicious patterns and risky permissions before install."
tags: ["security", "vulnerability-detection", "security-audit", "static-analysis", "sarif", "skill-scanner"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/skill-inspector/SKILL.md"
setup:
  docs: "https://github.com/NVIDIA/SkillSpector"
  requires: "Python 3.12 or 3.13 for prebuilt YARA wheels, plus the skillspector CLI on PATH for the skill to run scans."
  methods:
    - id: "package"
      label: "PyPI (uv)"
      kind: "package"
      steps:
        - run: "uv tool install --python 3.13 skillspector"
        - run: "skillspector --version"
    - id: "skill-folder"
      label: "Skill folder"
      kind: "manual"
      note: "The skill runs the skillspector CLI, so install the package too."
      steps:
        - run: "cp -r skills/skill-inspector ~/.claude/skills/skill-inspector"
---

## What it does

SkillSpector is NVIDIA's security scanner for AI agent skills. It scans a skill directory, zip, Git repository or a single markdown file with a static analyzer and an optional LLM semantic pass, checking 71 vulnerability patterns across prompt injection, data exfiltration, privilege escalation, supply chain, dangerous code, YARA signatures and MCP least privilege. It returns a 0-100 risk score with severity and a SAFE / CAUTION / DO NOT INSTALL recommendation, and can emit terminal, JSON, Markdown or SARIF reports.

The repository ships a `skill-inspector` SKILL.md that wires the scanner into an agent session: review a skill before installation, combine the scanner's evidence with a semantic review of intent and permissions, and fall back to a manual inspection when the CLI is unavailable.

## When to reach for it

- You are about to install a third-party skill and want a security check first.
- You want skill scans gated in CI with SARIF or JSON output.
- You want an agent to review downloaded or community skills for over-permissioned or hidden behavior.

## Source

Maintained in [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector), with the skill at [skills/skill-inspector/SKILL.md](https://github.com/NVIDIA/SkillSpector/blob/main/skills/skill-inspector/SKILL.md).
