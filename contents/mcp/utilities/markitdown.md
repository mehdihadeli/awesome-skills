---
name: Markitdown
vendor: Microsoft
repo: microsoft/markitdown
path: packages/markitdown-mcp
category: utilities
summary: "Converts documents, web pages and data URIs into Markdown that a model can read. Useful for feeding PDFs, Office files or web pages into an agent's context."
tags: [markdown, documents, conversion]
added: 2026-12-16
tier: reliable
trust: official
transports: [stdio, http, sse]
auth: none
language: Python
docs: https://github.com/microsoft/markitdown/tree/main/packages/markitdown-mcp
setup:
  requires: Python and pip. Meant for local use with trusted agents.
  docs: https://github.com/microsoft/markitdown/tree/main/packages/markitdown-mcp
  methods:
    - id: pip
      label: pip
      kind: package
      note: Runs over stdio by default.
      steps:
        - run: pip install markitdown-mcp
          note: Install this first, then add the server from the client tabs above.
    - id: http
      label: Streamable HTTP
      kind: mcp
      note: Binds to localhost. Do not bind it to other interfaces unless you understand the risk.
      steps:
        - run: markitdown-mcp --http --host 127.0.0.1 --port 3001
    - id: docker
      label: Docker
      kind: mcp
      note: Build the image from the repository's packages/markitdown-mcp folder first.
      steps:
        - run: docker build -t markitdown-mcp:latest .
        - run: docker run -it --rm markitdown-mcp:latest
server:
  name: markitdown
  command: markitdown-mcp
  url: http://127.0.0.1:3001/mcp
  httpStart: markitdown-mcp --http --host 127.0.0.1 --port 3001
  httpNote: Start the server in a terminal and keep it running. It has no authentication; keep it bound to localhost and use only with trusted agents.
tools:
  - name: convert_to_markdown
    description: Converts the resource at an http, https, file or data URI into Markdown.
---

Markitdown gives an agent one job: turn a file or page into clean Markdown. It handles the formats the MarkItDown library supports, such as Office documents and PDFs, so the model reads text instead of binary.

The server has no authentication and runs with your user's permissions, and its tool can read any file you can. Run it in a sandbox or container if the agent is not fully trusted.
