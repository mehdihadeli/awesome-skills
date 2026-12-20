---
name: cde-dotnetcc
repo: atherio-danp/cde-dotnetcc
category: dotnet
summary: "Claude Code harness for .NET 10 and Next.js with CLAUDE.md, rules, skills, agents and hooks, plus a strict build that treats warnings as errors."
tags: [dotnet, nextjs, claude-code, harness, analyzers, hooks]
added: 2026-12-15
tier: emerging
---

## What it does

A project harness for Claude Code that targets .NET 10 and Next.js. It provides a `CLAUDE.md`, rules, skills, agents, workflows and hooks, and enforces a strict build with analyzers and warnings as errors. You bootstrap a new project by copying the template and replacing the `{{ProjectName}}` and `{{ProductName}}` placeholders.

## When to reach for it

- You start a full-stack project with a .NET backend and a Next.js frontend and want the agent constrained by a shared harness.
- You want build-time analyzers and warnings as errors so the agent cannot ship code that fails the strict build.
