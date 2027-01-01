# Design

## Context

`website/data/github-skills.json` stores, per repository, a `history` array of `{date, stars}` built by `mergeHistory` in `website/scripts/github-skills.mjs`. The daily refresh in `website/scripts/sync.mjs` runs `refreshCandidates` before `refreshDiscovery`, so `website/data/candidates.json` already holds real star history for candidate repositories, and 37 of them overlap the 100 discovery repositories. See [proposal.md](proposal.md) for motivation.

`growth` is computed in `website/lib/growth.mjs` from the history, and `discoveryRows` in `website/lib/discovery.mjs` hides any repository below +10 a day. A single snapshot gives no growth, so every row is hidden.

## Goals / Non-Goals

**Goals:**
- Give the discovery tab real growth now, using only recorded counts.
- Reuse the existing history merge and growth rules so the seeded data behaves exactly like accumulated data.

**Non-Goals:**
- No change to the discovery query list, ranking, `RESULT_LIMIT`, or `HISTORY_DAYS`.
- No change to the floor (`MIN_DAILY_GROWTH`) or to how unknown growth is shown.
- No writing of simulated, estimated, or interpolated values.
- No change to `candidates.json`.

## Decisions

**Seed through the existing history shape, not a new field.** Candidate history is an object map `{date: stars}`. The seed converts it to `{date, stars}` entries and passes it through the same date-keyed, 30-day window logic as `mergeHistory`. Alternative: store a separate `seeded` array. Rejected, because growth and the UI would need a second code path.

**Existing discovery entries win on the same date.** Discovery history is the canonical snapshot the daily refresh writes. Candidate history is only a source for dates the snapshot lacks. Alternative: candidate values win. Rejected, to keep the committed discovery file authoritative.

**Run the backfill as a one-time script, not inside the daily refresh.** The daily refresh already accumulates history, so the backfill is needed once. Keeping it out of `refreshDiscovery` avoids changing the daily path. Alternative: add seeding to every refresh. Rejected, because it would keep re-reading candidate data and could mask gaps in discovery history.

**Match repositories case-insensitively.** Discovery keys and candidate keys come from GitHub full names, and `buildRepos` already compares lowercase names. The seed uses the same comparison.

## Risks / Trade-offs

- [Candidate history dates differ from discovery dates] → Only dates present in candidate history are added; gaps stay gaps and growth uses the existing logic.
- [Seeded values from a different fetch path] → Both are recorded `stargazers_count` values from the same GitHub API; the spec requires recorded counts only.
- [Growth from two days is noisy] → Accepted. The floor and window are unchanged, and the daily refresh keeps adding real days.
- [Snapshot `fetchedAt` stays the same] → Backfill only changes history arrays; the repository list and order stay the same unless history changes the score, which it does not.

## Migration Plan

1. Run the backfill once against the committed `github-skills.json` and `candidates.json`.
2. Run `npm --prefix website test`, `typecheck`, and `validate`.
3. Commit the updated `github-skills.json` only after user approval.
4. Rollback: restore the previous `github-skills.json` from git.

## Open Questions

None.
