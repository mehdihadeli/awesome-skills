# Tasks

## 1. Data

- [x] 1.1 Add `dailyGrowth: number | null` to `SkillRepository` in `website/lib/types.ts` and verify `npm --prefix website run typecheck` reports the missing field only where repositories are built
- [x] 1.2 Compute `dailyGrowth` per repository in `website/lib/repositories.ts` from `history.json` with `dailyGrowth` from `website/lib/growth.mjs`, and verify a new `website/tests/repositories.test.mjs` case asserts the value for a repo with two snapshots and null for one snapshot

## 2. Table

- [x] 2.1 Add an opt-in `showGrowth` prop to `website/components/RepositoryTable.tsx` that renders a Growth header and cell, showing `+N a day` with the trending page's accent style, a minus sign for negative values, and an em dash for null, and verify the table output without the prop is unchanged
- [x] 2.2 Pass `showGrowth` from `website/components/BestSkills.tsx` for the Best skills tab only and verify `/repositories/` in `website/app/repositories/page.tsx` does not pass it

## 3. Verification

- [x] 3.1 Verify `npm --prefix website test` passes with the new repository growth cases
- [x] 3.2 Verify `npm --prefix website run typecheck` and `npm --prefix website run validate` pass
- [x] 3.3 Verify `npm --prefix website run build` completes after checking free memory, and clear `website/.next` before any later dev server
- [x] 3.4 Verify `/skills/` in the browser shows the Growth column on Best skills with values or dashes, and `/repositories/` has no Growth column

## Workflow follow-up

- Archive the change after all tasks are checked and `openspec validate best-skills-growth-column --strict` passes.
- Run `openspec validate --specs` after archive.
