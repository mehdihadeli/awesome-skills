# Proposal

## Why

The GitHub discovery tab is empty. `data/github-skills.json` holds one day of history for each of its 100 repositories, so no repository has growth, and the +10 a day floor hides all of them. The real two-day history already exists in `data/candidates.json` for 37 of these repositories, so the tab can show real growth now instead of waiting for the next daily refresh.

## What Changes

- Seed `data/github-skills.json` history from the real star counts in `data/candidates.json` for repositories present in both files.
- Existing discovery history entries win over seeded entries on the same date. Seeded dates are added only where no entry exists.
- Seeded values are real recorded counts only. No simulated or estimated values are written.
- The seed runs once as a data backfill. The daily refresh keeps its current merge rule.
- Growth on the discovery tab is computed by the existing growth logic. No display or filter rule changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `data-snapshot-refresh`: adds a requirement that the committed GitHub discovery snapshot may be backfilled from committed candidate history so that growth is available before the daily history accumulates.

## Impact

- Data: `website/data/github-skills.json` (history arrays only; repository list and ordering unchanged unless the seed changes scores, which it does not).
- Code: a one-time backfill script or a function in `website/scripts/` that reads both snapshots and writes the discovery file. `website/scripts/github-skills.mjs` merge rule is unchanged.
- Tests: `website/tests/` gains coverage for the seed merge (existing entries kept, candidate dates added, 30-day window respected).
- UI: no component changes. `/skills/` GitHub discovery tab lists the repositories that reach +10 a day.
- Not touched: `openspec/specs/github-skill-discovery/spec.md` (currently empty, left as is), `best-skills-growth-column`, and `skills-repositories-and-trending-tabs`.
