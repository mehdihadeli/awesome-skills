---
name: dotnet-agent-kit
repo: codewithmukesh/dotnet-agent-kit
category: dotnet
summary: "Claude Code plugin with 37 .NET 10 skills, 11 slash commands, 3 agents, 8 rules and a Roslyn navigation MCP server."
tags: [dotnet, claude-code, roslyn, mcp, minimal-api, ef-core]
added: 2026-12-15
tier: emerging
skillBundle: skills
---

## What it does

A MIT-licensed Claude Code plugin for .NET 10 and C# 14. It adds 37 on-demand skills for architecture, minimal APIs, EF Core, testing, resilience and Aspire, plus workflow commands such as `/verify`, `/spec`, `/tdd` and `/migrate`. It also ships a Roslyn MCP server with 24 read-only tools and guard hooks that block destructive shell commands.

## When to reach for it

- You build .NET 10 services in Claude Code and want conventions enforced through rules and skills.
- You want precise code navigation through Roslyn instead of grep-based file reads.
