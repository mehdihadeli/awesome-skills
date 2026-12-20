---
name: Sequential Thinking
vendor: Model Context Protocol
repo: modelcontextprotocol/servers
path: src/sequentialthinking
category: utilities
summary: "A single tool that structures problem solving into numbered thoughts that can be revised or branched. Useful for multi-step reasoning where the plan may change partway through."
tags: [reasoning, planning]
added: 2026-12-15
tier: reliable
trust: official
transports: [stdio, http]
auth: none
language: TypeScript
docs: https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking
setup:
  requires: Node.js 24 or later when it runs through npx.
  docs: https://github.com/modelcontextprotocol/servers/tree/main/src/sequentialthinking
  methods:
    - id: codex
      label: Codex
      kind: mcp
      steps:
        - run: codex mcp add sequential-thinking npx -y @modelcontextprotocol/server-sequential-thinking
    - id: http
      label: Streamable HTTP
      kind: mcp
      note: Listens on 127.0.0.1:3001 at /mcp. History is shared by every client of one process.
      steps:
        - run: npx -y @modelcontextprotocol/server-sequential-thinking --transport streamable-http
server:
  name: sequential-thinking
  command: npx
  args: ["-y", "@modelcontextprotocol/server-sequential-thinking"]
  url: http://127.0.0.1:3001/mcp
  httpStart: npx -y @modelcontextprotocol/server-sequential-thinking --transport streamable-http
  httpNote: Start the server in a terminal and keep it running. Thought history is shared by clients connected to the same process.
tools:
  - name: sequentialthinking
    description: Records one reasoning step, with fields to revise an earlier thought, branch into an alternative or change the planned number of steps.
---

Sequential Thinking gives a model a place to think in the open. Each call is one numbered thought; the model can mark a thought as a revision, branch from an earlier one or extend the plan as it learns more.

Use it for planning, debugging and design questions where the scope is unclear at the start. You rarely call the tool yourself: ask the agent to work through the problem step by step and it decides when to use it.
