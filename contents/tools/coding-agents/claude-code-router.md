---
name: "Claude Code Router"
repo: "musistudio/claude-code-router"
category: coding-agents
summary: "Routes Claude Code and other agent requests to chosen model providers, with failover and a browser UI. Use non-Anthropic models in the same workflow."
tags: ["router", "providers", "failover", "gateway"]
added: 2026-12-20
tier: reliable
vendor: "musistudio"
deployment: self-hosted
languages: ["TypeScript"]
pricing: "Free (MIT)"
why: "Sends Claude Code requests to other model providers with failover, so non-Anthropic models work in the same workflow."
license: MIT
docs: "https://ccrdesk.top/"
---

Run `ccr ui`, then open the management page at `http://127.0.0.1:3458`. The model gateway runs on port 3456.

## Source

Maintained in [musistudio/claude-code-router](https://github.com/musistudio/claude-code-router).
