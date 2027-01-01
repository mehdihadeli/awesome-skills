# Tasks

## 1. Backfill

- [x] 1.1 Add a backfill function in `website/scripts/` that reads `website/data/github-skills.json` and `website/data/candidates.json` and, for each discovery repository matching a candidate key case-insensitively, adds candidate `{date: stars}` entries missing from the discovery history, keeps existing discovery entries on shared dates, and keeps the last 30 days only
- [x] 1.2 Add `website/tests/discovery-seed.test.mjs` with `node:test` cases for: missing dates added in ascending order, shared dates keep the discovery value, repositories without candidate history unchanged, and dates older than 30 days dropped

## 2. Apply

- [x] 2.1 Run the backfill once against the committed snapshots, confirm the discovery file changes only in `history` arrays (repository list, order, and `fetchedAt` unchanged), and verify the count of repositories with growth at or above +10 a day matches the 27 from the seed check
- [x] 2.2 Verify no simulated or estimated values were written by comparing each seeded count with its `candidates.json` value

## 3. Verification

- [x] 3.1 Verify `npm --prefix website test` passes with the new seed cases
- [x] 3.2 Verify `npm --prefix website run typecheck` and `npm --prefix website run validate` pass
- [x] 3.3 Verify `/skills/` GitHub discovery tab lists the repositories that reach +10 a day, using the dev server after clearing `website/.next`, or note that it needs a later build check

## Workflow follow-up

- Archive the change after all tasks are checked and `openspec validate discovery-history-seed --strict` passes.
- Run `openspec validate --specs` after archive.
