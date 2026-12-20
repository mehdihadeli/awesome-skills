---
name: Microsoft Learn
vendor: Microsoft
repo: MicrosoftDocs/mcp
category: docs-knowledge
summary: "Searches and fetches official Microsoft and Azure documentation and code samples. It needs no API key or sign-in, so it works out of the box for Azure and .NET questions."
tags: [microsoft, azure, dotnet, documentation]
added: 2026-12-15
tier: reliable
trust: official
transports: [http]
auth: none
language: TypeScript
endpoint: https://learn.microsoft.com/api/mcp
docs: https://learn.microsoft.com/training/support/mcp
setup:
  docs: https://github.com/MicrosoftDocs/mcp
  methods:
    - id: claude-code
      label: Claude Code
      kind: mcp
      note: The plugin also installs the three Microsoft docs skills.
      steps:
        - run: /plugin install microsoft-docs@claude-plugins-official
    - id: codex
      label: Codex
      kind: mcp
      steps:
        - run: codex mcp add "microsoft-learn" --url "https://learn.microsoft.com/api/mcp"
server:
  name: microsoft-learn
  url: https://learn.microsoft.com/api/mcp
tools:
  - name: microsoft_docs_search
    description: Semantic search over Microsoft's official technical documentation.
  - name: microsoft_docs_fetch
    description: Fetches a documentation page and converts it to Markdown.
  - name: microsoft_code_sample_search
    description: Finds official Microsoft and Azure code samples, with an optional language filter.
---

The Microsoft Learn server keeps an agent honest about .NET, Azure and other Microsoft technologies. It reads first-party documentation instead of blog posts, so code uses methods and packages that exist.

It is free and needs no account. Visual Studio 2022 17.13 and later ship it built in; remove a hand-added entry with the same name there, or it is shown as unavailable.
