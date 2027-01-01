# Proposal

## Why

`/skills/` lists every catalogue skill, but it has no ranked view of skill repositories. Visitors who want the strongest repositories go to `/repositories/`, and those who want what is rising go to `/trending/`; neither is reachable from the skills page. A new section after Featured skills brings both views to `/skills/` without changing the existing All skills list or the `/repositories/` and `/trending/` pages.

## What Changes

- A new **Best skills** section on `/skills/`, placed after `Featured skills` and before `Browse by job`. It is separate from `All skills`, which stays as it is.
- The section has two tabs, selected by a `best` query parameter (`repos` by default, `github` for GitHub discovery):
  - **Best skills** (`repos`): catalogue repositories with the same data, the weighted rank and GitHub stars sorts, the category filter chips with counts, and the Repository, Skills, Stars columns used by `/repositories/`.
  - **GitHub discovery** (`github`): skill repositories found on GitHub through AI topic searches, sorted by growth per day (default) or by discovery score, and listed only at 10 stars a day or more, with the Repository, Stars, and Growth columns used by the `/trending/` skills view.
- Both tabs show 20 rows and load 20 more with a "Show 20 more (N left)" control.
- A new committed snapshot, `website/data/github-skills.json`, holds the discovered repositories and a short per-repository star history, so growth can be computed the same way as on `/trending/`. The static site never calls the GitHub API in the browser.
- The discovery snapshot is collected by a separate step in the existing sync and is not shared with `candidates.json`, so the `/trending/` data set does not change.
- `All skills`, `Featured skills`, `/repositories/`, and `/trending/` keep their content, sorts, and data.
- **Not in scope**: detail pages for discovered repositories, adding discovered repositories to the catalogue, runtime (browser) GitHub search, and any change to the weighted rank or trend formulas.

## Capabilities

### New Capabilities
- `skills-ranked-tabs`: the Best skills section on `/skills/` with its two tabs, the `best` query parameter, 20-row paging, and the ordering and filters of each tab.
- `github-skill-discovery`: the build-time collection of GitHub topic-search results into `website/data/github-skills.json`, the star history used for growth, the exclusion rules, and the discovery score.

### Modified Capabilities
- None. The `data-snapshot-refresh` workflow runs the existing sync and commits files under `website/data/`; it needs no requirement change. The `pages-publish` capability is unchanged.

## Impact

- `website/components/Browser.tsx`: renders one new `BestSkills` section after `FeaturedSkills`. The All skills results are not changed.
- New `website/components/BestSkills.tsx`: section heading, the two tabs, and the `best` parameter.
- `website/components/RepositoryTable.tsx`: optional `pageSize` prop. Without it the table renders exactly as today, so `/repositories/` is unchanged.
- New `website/components/GithubDiscoveryTable.tsx`: Repository, Stars, Growth columns, paging, fetch date, stale note, and empty state.
- `website/lib/trending.ts`: export the existing `dailyGrowth()` function so the discovery growth uses the same formula. No behaviour change.
- `website/lib/`: a pure paging helper and the discovery reader with the score (testable without the DOM).
- `website/scripts/github-skills.mjs`: the discovery collector, called from `sync.mjs` after the candidates step.
- `website/data/github-skills.json`: new committed snapshot.
- No new runtime dependencies. No change to `candidates.json`, the trending algorithm, or the weighted rank formula.
- Mockup: `mockups/skills-best-and-github-discovery.html` (v4). The earlier v2 mockup was removed.
