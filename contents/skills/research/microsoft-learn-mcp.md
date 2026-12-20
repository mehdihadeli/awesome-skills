---
name: Microsoft Learn MCP
repo: MicrosoftDocs/mcp
category: research
summary: "Official Microsoft documentation for your agent, with search, code sample lookup and page fetch, plus skills that use them."
tags: [microsoft, azure, documentation]
added: 2026-11-26
tier: reliable
skillBundle: skills
setup:
  docs: https://github.com/MicrosoftDocs/mcp
  methods:
    - id: claude-code-plugin
      label: Claude Code plugin
      kind: plugin
      steps:
        - run: "/plugin install microsoft-docs@claude-plugins-official"
    - id: copilot-cli-plugin
      label: Copilot CLI plugin
      kind: plugin
      steps:
        - run: "/plugin install microsoftdocs/mcp"
    - id: mcp-server
      label: Remote MCP server
      kind: mcp
      note: Remote server with no sign-in. In VS Code you can also search @mcp learn in the Extensions view. Visual Studio has it built in.
      steps:
        - run: |-
            {
              "servers": {
                "microsoft-learn": {
                  "type": "http",
                  "url": "https://learn.microsoft.com/api/mcp"
                }
              }
            }
          note: Add to .vscode/mcp.json or your client's MCP config.
        - run: 'codex mcp add "microsoft-learn" --url "https://learn.microsoft.com/api/mcp"'
          note: Codex.
    - id: skills-only
      label: Skills only
      kind: manual
      note: Copy microsoft-docs, microsoft-code-reference and microsoft-skill-creator from the repository's skills folder into this folder.
      steps:
        - run: ".github/skills/"
---

## What it does

Connects the agent to Microsoft Learn so it can look up current docs and code samples instead of guessing from training data. The bundled skills tell it when to search, when to fetch a full page and how to verify API signatures.

## When to reach for it

- You work with Azure, .NET or Microsoft 365 and want answers grounded in the official docs.
- You've seen an agent invent a method that doesn't exist in an SDK.
