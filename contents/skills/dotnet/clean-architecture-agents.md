---
name: Clean Architecture agents
repo: johnpuksta/clean-architecture-agents
category: dotnet
summary: "Multi-agent system for building .NET Clean Architecture code, with one orchestrator and a subagent for each layer."
tags: [dotnet, clean-architecture, agents, orchestration, csharp, ddd]
added: 2026-12-15
tier: emerging
skillBundle: skills
---

## What it does

A fork of the dotnet-clean-architecture-skills collection that adds a multi-agent workflow. A `/orchestrate-ca-agents` command routes work to subagents for the domain, application, infrastructure, API, web and MCP layers, using roughly 27 skills in total.

## When to reach for it

- You start a .NET solution that must follow Clean Architecture and want each layer handled by a focused agent.
- You want one command to coordinate changes that span several layers instead of prompting each layer by hand.
