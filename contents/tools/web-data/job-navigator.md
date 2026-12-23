---
name: "JobNavigator"
repo: "vesaias/JobNavigator"
category: web-data
summary: "Self-hosted, multi-account job search app that scrapes career pages and job boards, scores jobs against your résumés with an LLM, and tailors résumés and cover letters."
tags: ["job-search", "scraping", "resume", "cover-letter", "docker", "playwright"]
added: 2026-12-23
tier: emerging
vendor: "vesaias"
deployment: self-hosted
languages: ["Python", "JavaScript"]
pricing: "Free and MIT-licensed; AI provider costs apply"
why: "Keeps résumés, jobs and credentials on your own machine while an LLM scores, tailors and tracks each application."
docs: "https://github.com/vesaias/JobNavigator/blob/main/docs/GETTING-STARTED.md"
---

Runs in Docker Compose with a FastAPI backend, React frontend and PostgreSQL. It also fills application forms from a Persona profile through a Chrome extension, and it sends Telegram alerts and Gmail-based status updates. The app is for personal use; you are responsible for the terms of the job sites you scrape.

## Source

Maintained in [vesaias/JobNavigator](https://github.com/vesaias/JobNavigator).
