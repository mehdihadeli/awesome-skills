# Design

## Context

The Best skills table is the shared `RepositoryTable` rendered by `BestSkills` with a page size of 20. `/repositories/` uses the same component with no page size and must keep its current columns. The trending page computes growth for each repository with `dailyGrowth` from `website/lib/growth.mjs`, applied to `website/data/history.json`. That history holds snapshots for 185 of 186 tracked repositories, so growth can be computed for nearly every catalogue repository at build time. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Show the same growth value the trending page computes for each catalogue repository on the Best skills table.
- Compute growth at build time, in the same way as the trending page, so the static site does not call GitHub.

**Non-Goals:**
- No growth minimum filter on Best skills rows.
- No Growth column on `/repositories/` or other `RepositoryTable` uses.
- No change to the trending page ranking or formula.
- No change to weighted rank or GitHub stars sort.

## Decisions

- **Compute growth in `lib/repositories.ts`**: `build()` reads `history.json` through the same `readJson` helper as `lib/trending.ts` and calls `dailyGrowth(history[repo], stars)`. Alternative: compute inside the component. Rejected, because the component is client-side and the data must stay static.
- **Add `dailyGrowth: number | null` to `SkillRepository`**: null means too little history, which the UI shows as an em dash. Alternative: omit the field. Rejected, because the column needs an explicit missing-value case.
- **Opt-in `showGrowth` prop on `RepositoryTable`**: `BestSkills` passes it; `/repositories/` does not. Alternative: always show the column. Rejected, because the `/repositories/` output must stay unchanged per the existing spec.
- **Reuse the trending formatting**: `+N a day` using `full()` from `lib/format` and the same accent class as the trending table, so the two pages read the same.
- **Keep the Best skills sort options unchanged**: the column is display-only, so weighted rank and GitHub stars sort still decide order.

## Risks / Trade-offs

- [Growth is `null` for repositories with one snapshot] → The dash makes this visible; it will disappear as history accrues.
- [Negative growth from star loss is shown as a negative number] → `dailyGrowth` can be negative; the display must show it with a minus sign, not `+`. Covered by a test.
- [Growth is computed from a cached build value] → Same as the trending page; the data refresh runs daily, so no extra freshness risk.

## Migration Plan

No data migration. The change ships with the next static build. Rollback: revert the component prop and the `dailyGrowth` field; `history.json` is untouched.

## Open Questions

None.
