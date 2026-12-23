---
name: "AIHawk (Jobs Applier AI Agent)"
repo: "feder-cr/Jobs_Applier_AI_Agent"
category: web-data
summary: "Job application bot that finds public postings, scores them against your résumé with an LLM, then fills in forms in Firefox after you approve."
tags: ["job-search", "auto-apply", "playwright", "resume", "firefox", "python"]
added: 2026-12-23
tier: emerging
vendor: "feder-cr"
deployment: self-hosted
languages: ["Python"]
pricing: "Free, MIT; API key costs apply, a few cents per application"
why: "Automates the repetitive part of applying: it finds matching jobs, you choose which to send, and it completes the forms."
docs: "https://github.com/feder-cr/Jobs_Applier_AI_Agent/blob/main/docs/configuration.md"
---

Installed with a one-line `run.ps1` (Windows) or `run.sh` (Linux) script. Applications are sent through a real Firefox window, so the bot needs a desktop on Linux and cannot send applications on macOS yet. Review each posting before you approve it, and check the terms of the sites you apply on.

## Source

Maintained in [feder-cr/Jobs_Applier_AI_Agent](https://github.com/feder-cr/Jobs_Applier_AI_Agent).
