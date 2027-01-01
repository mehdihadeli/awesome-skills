---
name: "diagnosing-bugs"
repo: "mattpocock/skills"
category: quality
summary: "A disciplined diagnosis loop for hard bugs and performance regressions: feedback loop, minimise, hypothesise, instrument, fix, test."
tags: ["debugging", "testing", "quality", "workflow"]
added: 2026-12-31
tier: reliable
trust: official
skillPath: "skills/engineering/diagnosing-bugs/SKILL.md"
setup:
  docs: "https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md"
  methods:
    - id: "skills-cli"
      label: "Skills CLI"
      kind: "skills-cli"
      steps:
        - run: "npx skills@latest add mattpocock/skills --skill=diagnosing-bugs"
---

## What it does

`diagnosing-bugs` wraps debugging in a gated loop: first build a feedback loop that goes red on this bug, then minimise it, form a hypothesis, instrument the code, apply the fix and add a regression test. Each phase is finished before the next starts.

## When to reach for it

- A bug is stubborn or a performance regression has no obvious cause.
- You want the agent to stop guessing and prove the diagnosis.

## Source

Part of [Matt Pocock's skills](https://github.com/mattpocock/skills), at [skills/engineering/diagnosing-bugs/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md).
