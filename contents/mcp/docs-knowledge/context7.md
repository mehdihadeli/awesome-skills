---
name: Context7
vendor: Upstash
repo: upstash/context7
category: docs-knowledge
summary: "Pulls current, version-specific library documentation and code examples into the agent's context on demand. Reduces answers based on outdated APIs by fetching docs for the exact library version in use."
tags: [documentation, libraries, context, frameworks]
added: 2026-12-16
tier: cornerstone
trust: official
transports: [stdio, http]
auth: api-key
language: TypeScript
endpoint: https://mcp.context7.com/mcp
docs: https://context7.com/docs/resources/all-clients
homepage: https://context7.com/
setup:
  requires: Node.js 22.13 or newer for the setup CLI. A free API key from context7.com gives higher rate limits.
  docs: https://context7.com/docs/resources/all-clients
  methods:
    - id: setup-cli
      label: Setup CLI
      kind: mcp
      note: Signs in with OAuth, creates an API key and installs the right config for your agent. Choose MCP or CLI plus skills.
      steps:
        - run: npx ctx7 setup
    - id: remote
      label: Remote URL
      kind: mcp
      note: For any client that supports Streamable HTTP. Send your API key as a bearer token.
      steps:
        - run: https://mcp.context7.com/mcp
          note: "Header: Authorization: Bearer YOUR_API_KEY"
server:
  name: context7
  command: npx
  args: ["-y", "@upstash/context7-mcp"]
  env:
    CONTEXT7_API_KEY: YOUR_API_KEY
  url: https://mcp.context7.com/mcp
  headers:
    Authorization: Bearer YOUR_API_KEY
tools:
  - name: resolve-library-id
    description: Turns a library name into a Context7 library ID, ranked against the question you are working on.
  - name: query-docs
    description: Returns documentation and code examples for a library ID, with an optional language to rank examples first.
---

Context7 stops an agent from writing code against an API that changed after its training data ended. You name a library, it resolves the library to an ID, then returns the documentation and examples for the version you mean.

Reach for it when you work with fast-moving frameworks, when the agent invents methods that do not exist, or when you need setup steps for a specific version. Add `use context7` to a prompt, or a library ID such as `/vercel/next.js`, to skip the matching step.
