---
name: "Repomix"
vendor: "Repomix"
repo: "yamadashy/repomix"
category: utilities
summary: "Packs a repository into one AI-friendly file. Its MCP tools pack local or remote repositories and read existing packed outputs, so an agent can work with a whole codebase at once."
tags: ["repository", "packing", "context", "export"]
added: 2026-12-20
tier: reliable
trust: official
transports: ["stdio"]
auth: none
setup: {"methods": [{"id": "npx", "label": "npx", "kind": "mcp", "steps": [{"run": "npx -y repomix --mcp"}]}]}
server: {"name": "repomix", "command": "npx", "args": ["-y", "repomix", "--mcp"]}
tools: [{"name": "pack_codebase", "description": "Packs a local repository into one AI-friendly file."}, {"name": "attach_packed_output", "description": "Reads an existing packed output so an agent can search it."}, {"name": "pack_remote_repository", "description": "Packs a remote repository by URL."}]
docs: "https://repomix.com/"
---

The Claude Code plugin includes an explorer agent that packs a repository first, then searches the output with grep and read.

## Source

Maintained in [yamadashy/repomix](https://github.com/yamadashy/repomix).
