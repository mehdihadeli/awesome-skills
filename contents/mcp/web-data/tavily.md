---
name: Tavily
vendor: Tavily
repo: tavily-ai/tavily-mcp
category: web-data
summary: "Real-time web search, page extraction, site mapping and crawling that return cited, model-ready content. Useful when an agent needs current information beyond its training data."
tags: [search, crawl, web]
added: 2026-12-15
tier: reliable
trust: official
transports: [stdio, http]
auth: api-key
language: TypeScript
endpoint: https://mcp.tavily.com/mcp/
docs: https://github.com/tavily-ai/tavily-mcp
homepage: https://www.tavily.com/
setup:
  requires: A Tavily API key (free tier available) for the local server, or an OAuth sign-in for the remote one. Node.js 20 or newer for local runs.
  docs: https://github.com/tavily-ai/tavily-mcp
  methods:
    - id: npx
      label: Local (npx)
      kind: package
      note: Set TAVILY_API_KEY in the environment of the MCP client config.
      steps:
        - run: npx -y tavily-mcp@latest
server:
  name: tavily
  command: npx
  args: ["-y", "tavily-mcp@latest"]
  env:
    TAVILY_API_KEY: YOUR_TAVILY_API_KEY
  url: https://mcp.tavily.com/mcp
tools:
  - name: tavily-search
    description: Searches the live web and returns ranked, cited results.
  - name: tavily-extract
    description: Pulls clean content out of one or more URLs.
  - name: tavily-map
    description: Builds a structured map of the pages on a website.
  - name: tavily-crawl
    description: Explores a site systematically from a starting URL.
---

Tavily gives an agent current web access with results shaped for a model: short, cited passages instead of raw HTML. Search finds pages, extract reads them, map lists a site's structure and crawl walks it.

Use it for research tasks, fact checks against recent sources and grounding answers about products or APIs released after the model was trained. Defaults such as result count and search depth can be set once with the `DEFAULT_PARAMETERS` variable.
