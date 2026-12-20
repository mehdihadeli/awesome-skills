---
name: "Firecrawl"
vendor: "Firecrawl"
repo: "firecrawl/firecrawl-mcp-server"
category: web-data
summary: "Firecrawl's MCP server for scraping, mapping, crawling and searching websites into clean markdown. Needs a Firecrawl API key, or a self-hosted instance."
tags: ["web-scraping", "crawl", "markdown", "search"]
added: 2026-12-20
tier: reliable
trust: official
transports: ["stdio", "http"]
auth: api-key
setup: {"methods": [{"id": "npx", "label": "npx", "kind": "mcp", "steps": [{"run": "npx -y firecrawl-mcp@latest", "note": "Set FIRECRAWL_API_KEY in the environment."}]}, {"id": "hosted", "label": "Hosted endpoint", "kind": "mcp", "steps": [{"run": "https://mcp.firecrawl.dev/v2/mcp", "note": "Works without a key for some tools; send a Bearer key for the rest."}]}]}
server: {"name": "firecrawl", "command": "npx", "args": ["-y", "firecrawl-mcp@latest"], "env": {"FIRECRAWL_API_KEY": "your-api-key"}}
tools: [{"name": "scrape", "description": "Scrapes a page into clean markdown."}, {"name": "search", "description": "Searches the web and returns page content."}, {"name": "parse", "description": "Parses an uploaded document into markdown."}]
license: MIT
docs: "https://github.com/firecrawl/firecrawl-mcp-server"
---

Keep your Firecrawl API key in an environment variable, not in config files. Self-hosted instances support optional authentication.

## Source

Maintained in [firecrawl/firecrawl-mcp-server](https://github.com/firecrawl/firecrawl-mcp-server).
