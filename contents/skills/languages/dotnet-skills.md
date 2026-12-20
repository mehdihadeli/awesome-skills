---
name: .NET skills
repo: dotnet/skills
category: languages
summary: "Skills from the .NET team for C# and .NET work, covering refactoring, breaking-change checks and MSBuild diagnosis."
tags: [dotnet, csharp, msbuild]
added: 2026-11-19
tier: reliable
setup:
  docs: https://github.com/dotnet/skills
  methods:
    - id: claude-code-plugin
      label: Copilot CLI and Claude Code
      kind: plugin
      note: "Swap dotnet for another plugin such as dotnet-msbuild, dotnet-test, dotnet-data, dotnet-diag, dotnet-nuget, dotnet-upgrade, dotnet-ai, dotnet-aspnetcore or dotnet-blazor. Restart, then run /skills to check."
      steps:
        - run: "/plugin marketplace add dotnet/skills"
        - run: "/plugin install dotnet@dotnet-agent-skills"
        - run: "/plugin update dotnet@dotnet-agent-skills"
          note: Later, to update.
    - id: vscode
      label: VS Code
      kind: plugin
      note: Add both settings to settings.json, then manage plugins with /plugins.
      steps:
        - run: '"chat.plugins.enabled": true'
        - run: '"chat.plugins.marketplaces": ["dotnet/skills"]'
    - id: codex-plugin
      label: Codex
      kind: plugin
      note: Then open /plugins to install the ones you want.
      steps:
        - run: "codex plugin marketplace add dotnet/skills"
---

## What it does

A marketplace of focused skills for .NET development. Each one covers a narrow job, such as refactoring C# safely, finding breaking changes before you ship a library, or investigating a failing build.

## When to reach for it

- You write C# and want the agent to follow .NET-specific practice rather than generic advice.
- You maintain a NuGet library and need breaking-change awareness on every edit.
