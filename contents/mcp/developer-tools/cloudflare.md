---
name: Cloudflare API
vendor: Cloudflare
repo: cloudflare/mcp
category: developer-tools
summary: "Cloudflare's hosted MCP server that exposes the whole Cloudflare API and developer docs through two Code Mode tools, search and execute. The agent writes small requests against the API instead of loading hundreds of separate tool definitions."
tags: [cloudflare, dns, workers, zero-trust, api]
added: 2026-12-16
tier: reliable
trust: official
transports: [http]
auth: oauth
language: TypeScript
endpoint: https://mcp.cloudflare.com/mcp
docs: https://developers.cloudflare.com/agents/model-context-protocol/mcp-servers-for-cloudflare/
homepage: https://www.cloudflare.com/
setup:
  requires: A Cloudflare account. OAuth grants the permissions you choose on the consent screen. CI can use an API token as a bearer token.
  docs: https://developers.cloudflare.com/agents/model-context-protocol/mcp-servers-for-cloudflare/
  methods:
    - id: remote
      label: Remote URL
      kind: mcp
      note: Works with any Streamable HTTP client. Add ?codemode=false if your client runs its own Code Mode layer.
      steps:
        - run: https://mcp.cloudflare.com/mcp
          note: Sign in through the OAuth flow the client opens.
server:
  name: cloudflare-api
  url: https://mcp.cloudflare.com/mcp
tools:
  - name: search
    description: Finds API endpoints and schemas in the local OpenAPI spec. Makes no API calls.
  - name: execute
    description: Calls the Cloudflare API through a JavaScript snippet using the connection credentials.
  - name: docs
    description: Searches the Cloudflare developer documentation.
  - name: whoami
    description: Returns the connected user or account profile.
  - name: submit_feedback
    description: Sends feedback about Cloudflare products or the MCP server.
---

The Cloudflare API MCP server covers more than 2,500 endpoints without loading a tool for each one. The agent searches the OpenAPI spec with `search`, then calls the endpoint with `execute`. Token cost stays near a fixed size however many endpoints exist.

Product-specific servers for documentation, containers, browser rendering and Cloudflare One are also available, but most users only need the API server.
