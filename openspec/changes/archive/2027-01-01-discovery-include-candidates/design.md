# Design

## Context

`getTrendingRepos()` in `website/lib/trending.ts` returns both catalogue repositories (`inCatalogue: true`) and GitHub candidates (`inCatalogue: false`, `kinds: []`), each with a growth value. `/skills/` filters this list with `matchesTrendingKind(repo, "skills")`, which requires `inCatalogue`, so candidates never reach the GitHub discovery tab. `/trending/` uses the same helper for its catalogue-kind filters.

## Goals / Non-Goals

**Goals:**
- Show non-catalogue candidates that pass `MIN_DAILY_GROWTH` in the `/skills/` GitHub discovery tab.
- Keep `/trending/` behaviour identical.

**Non-Goals:**
- No 500-item cap and no change to the 12-per-load page size.
- No change to growth calculation, candidate collection, or data files.

## Decisions

- Add `matchesSkillDiscovery(repo)` in `website/lib/trending-filter.mjs` that returns `!repo.inCatalogue || matchesTrendingKind(repo, "skills")`. Keeping `matchesTrendingKind` unchanged protects `/trending/`.
- `website/app/skills/page.tsx` uses the new helper. Catalogue repositories from other kinds (for example MCP-only) remain excluded from `/skills/`.
- Change the intro in `GithubDiscoveryTable.tsx` to "Trending skill repositories ranked by average stars gained per day. Minimum +{MIN_DAILY_GROWTH} a day." The row label already marks catalogue status.

## Risks / Trade-offs

- Candidates come from GitHub topic searches and may include repositories that are not skills. Mitigation: each row shows "Not in catalogue", and the growth threshold still applies.
- The list will be longer than before. Mitigation: the existing 12-per-load control is unchanged.

## Open Questions

None.
