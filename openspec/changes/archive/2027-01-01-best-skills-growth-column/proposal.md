# Proposal

## Why

The Best skills table on `/skills/` ranks catalogue repositories by stars and weighted rank but does not show how fast each repository is growing. The trending page already shows this growth from the same star history, so the Best skills table should show it too.

## What Changes

- Add a Growth column to the Best skills table, showing stars gained per day as `+N a day`, computed with the same `dailyGrowth` formula and `history.json` data the trending page uses.
- Show an em dash in the Growth column when a repository has too little history to compute growth.
- Keep every Best skills row; growth does not filter rows, unlike the trending page.
- Keep the Growth column opt-in for Best skills only, so `/repositories/` and other `RepositoryTable` uses keep their current columns and output.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `skills-ranked-tabs`: the Best skills tab gains a Growth column; its requirement to match `/repositories/` data is narrowed so the Growth column applies only to Best skills.

## Impact

- `website/lib/types.ts`: `SkillRepository` gains a `dailyGrowth` field (`number | null`).
- `website/lib/repositories.ts`: computes `dailyGrowth` per repository from `history.json` with `dailyGrowth` from `website/lib/growth.mjs`.
- `website/components/RepositoryTable.tsx`: optional prop to render the Growth column.
- `website/components/BestSkills.tsx`: passes the prop for the Best skills tab.
- `website/tests/`: tests for the repository growth value and the opt-in column.
- `openspec/specs/skills-ranked-tabs/spec.md`: updated through the delta spec at archive time.
- No new data source, no GitHub API calls from the browser, no change to `/repositories/` or `/trending/`.
