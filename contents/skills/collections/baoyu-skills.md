---
name: "Baoyu's skills"
repo: "JimLiu/baoyu-skills"
category: collections
summary: "Twenty-two content-creation skills for infographics, comics, diagrams, slide decks, cover images, translation and posting to WeChat, X and Weibo."
tags: ["content", "images", "publishing", "markdown", "collection"]
added: 2026-12-31
tier: reliable
trust: official
license: MIT
skillBundle: skills
setup:
  requires: "Node.js and npx bun for the helper scripts, plus provider or platform credentials in ~/.baoyu-skills/.env."
  docs: "https://github.com/JimLiu/baoyu-skills"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      note: "Installs the whole collection. The README recommends installing only the skills you need, since each one adds context on every run."
      steps:
        - run: "npx skills add jimliu/baoyu-skills"
    - id: "claude-code-plugin"
      label: "Claude Code plugin"
      kind: "plugin"
      note: "The repository exposes a single plugin containing every skill."
      steps:
        - run: "/plugin marketplace add JimLiu/baoyu-skills"
        - run: "/plugin install baoyu-skills@baoyu-skills"
---

## What it does

A collection of 22 skills shared by Baoyu for everyday content work with coding agents. Content skills generate Xiaohongshu image cards, infographics with layout and style systems, hand-written SVG diagrams, cover images, slide decks and comics, illustrate articles, and publish posts to X, WeChat Official Accounts and Weibo. AI generation skills call image models such as GPT Image, Azure OpenAI, Google and OpenRouter or Gemini Web. Utility skills fetch YouTube transcripts, turn URLs and X posts into Markdown, compress images, format and translate Markdown, convert Markdown to styled HTML and summarize WeChat articles and podcasts. There are also skills for extracting Electron app resources and publishing skills to ClawHub.

## When to reach for it

- You turn articles or notes into visual assets: diagrams, infographics, slide decks, comics or cover images.
- You publish Markdown content to WeChat, X or Weibo and want the browser workflow handled.
- You want drafting and cleanup helpers for Markdown, transcripts and summaries.

## Notes

- Credentials go in `~/.baoyu-skills/.env` or `<project>/.baoyu-skills/.env`, and are never committed.
- Skills whose names start with `baoyu-danger-` drive Gemini Web or X through a logged-in browser session, so review what they do before using them.
- The companion design skill lives in a separate repository, [JimLiu/baoyu-design](https://github.com/JimLiu/baoyu-design).

## Source

Maintained in [JimLiu/baoyu-skills](https://github.com/JimLiu/baoyu-skills).
