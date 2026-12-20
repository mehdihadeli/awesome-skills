---
name: Claude Code skills
repo: VoltAgent/claude-code-skills
category: collections
summary: "A curated collection of more than a thousand agent skills from official developer teams and the community. Useful for browsing options, though quality varies across entries."
tags: [curated, awesome-list, community]
added: 2026-12-13
tier: emerging
setup:
  docs: https://github.com/VoltAgent/claude-code-skills
  methods:
    - id: copy-into-skills-folder
      label: Copy into a skills folder
      kind: manual
      note: The list has no install command of its own. Open an entry, then install it from that entry's repo. The list is curated, not audited, so read a skill before you install it.
      steps:
        - run: ".claude/skills/"
          note: Claude Code, per project. User-wide is ~/.claude/skills/.
        - run: ".agents/skills/"
          note: Codex and Antigravity. User-wide is ~/.agents/skills/.
        - run: ".cursor/skills/"
          note: Cursor. User-wide is ~/.cursor/skills/.
        - run: ".gemini/skills/"
          note: Gemini CLI. User-wide is ~/.gemini/skills/.
        - run: ".github/skills/"
          note: GitHub Copilot. User-wide is ~/.copilot/skills/.
    - id: skills-cli-per-entry
      label: Skills CLI, per entry
      kind: skills-cli
      note: The list's own example. Replace the repo with the one named by the entry you picked.
      steps:
        - run: "npx skills add mblode/agent-skills"
---

## What it does

A large curated list of skills that work with Claude Code, Codex, Gemini CLI, Cursor and other agents that read the SKILL.md format. It's a good place to look when you know the job but not the skill.

## When to reach for it

- You're browsing for a skill in a niche this catalog doesn't cover yet.
- You want to see what official teams have published.
