---
name: Taste Skill
repo: Leonxlnx/taste-skill
category: design
summary: "Makes coding agents build company websites at the polish level of figma.com and x.ai, using plain copy, real photographs and a browser-checked finish gate before the work is done."
tags: [design, frontend, landing-page, ui-design, agent-skills]
added: 2026-12-15
tier: reliable
skillPath: skills/taste-skill/SKILL.md
setup:
  requires: Node.js 22+ and Chrome, Edge or Chromium (ffmpeg optional).
  docs: https://github.com/Leonxlnx/taste-skill
  methods:
    - id: skills-cli
      label: Skills CLI
      kind: skills-cli
      note: Vercel's installer. Puts the skill into your agent's skills folder.
      steps:
        - run: npx skills add Leonxlnx/taste-skill@design-taste-frontend
    - id: manual
      label: Manual
      kind: manual
      note: Copy the skill folder by hand.
      steps:
        - run: git clone https://github.com/Leonxlnx/taste-skill.git
        - run: cp -r taste-skill/skills/taste-skill ~/.claude/skills/design-taste-frontend
          note: Claude Code path. Other agents use their own skills folder.
---

Taste Skill (design-taste-frontend) guides an agent through building a professional company website: one clear idea per section, equal edges, real photographs and product UI, and quiet hover motion. It ships a checker and a finish gate that run the page in a headless browser at several widths and report every layout, copy and accessibility issue.

Use it when you build or redesign a landing page, company site, SaaS, shop, cafe, studio or game site, or when a page looks generic or templated. The full instructions are shown in the SKILL.md tab.
