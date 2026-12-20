---
name: "CodeGraph"
repo: "colbymchenry/codegraph"
category: context
summary: "Indexes a codebase into a local symbol graph across 30+ languages. Explore and query tools return relevant source and call paths in one call, replacing a grep and read loop."
tags: ["code-graph", "indexing", "mcp", "codebase"]
added: 2026-12-20
tier: reliable
vendor: "colbymchenry"
trust: official
transports: ["stdio"]
auth: none
setup: {"methods": [{"id": "npm", "label": "npm", "kind": "package", "steps": [{"run": "npm install -g @colbymchenry/codegraph"}, {"run": "codegraph init", "note": "Run inside the project to build its index."}]}]}
server: {"name": "codegraph", "command": "codegraph", "args": ["serve", "--mcp"]}
tools: [{"name": "codegraph_explore", "description": "Returns relevant symbols with their source and call paths in one call."}]
license: MIT
docs: "https://colbymchenry.github.io/codegraph/"
---

Run `codegraph init` in a project to build its index. Then `codegraph explore <query>` returns the relevant symbols with their source and call paths.

## Source

Maintained in [colbymchenry/codegraph](https://github.com/colbymchenry/codegraph).
