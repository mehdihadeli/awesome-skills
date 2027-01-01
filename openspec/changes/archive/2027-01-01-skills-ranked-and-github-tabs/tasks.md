# Tasks

## 1. Discovery data

- [x] 1.1 Add the discovery query list and star floor to a new collector module in `website/scripts/`, separate from the trending candidate code in `sync.mjs`
- [x] 1.2 Implement topic search, de-duplication, and the exclusions (archived, fork, no description, catalogue repositories)
- [x] 1.3 Implement the discovery score and the tie order as pure functions with unit tests for each term and the tie order
- [x] 1.4 Write `website/data/github-skills.json` with the fetch time, queries, at most 100 repositories, and a per-repository `history` of `{ date, stars }` trimmed to 30 days; keep the previous snapshot when the search fails
- [x] 1.5 Export the existing `dailyGrowth()` from `website/lib/trending.ts` with no behaviour change, and add tests for the em dash case and the "+10 a day" case
- [x] 1.6 Call the collector from the existing sync flow after the candidates step, without changing `website/data/candidates.json`
- [x] 1.7 Run the sync locally once and confirm the snapshot contents, one history entry per day on a same-day rerun, and that `candidates.json` is unchanged

## 2. Shared paging and table helpers

- [x] 2.1 Add a pure paging helper in `website/lib/` that returns the first N items, the remaining count, and the next page
- [x] 2.2 Add unit tests for first page, load more, last page, short list, and reset
- [x] 2.3 Add an optional `pageSize` prop to `website/components/RepositoryTable.tsx`; without it the output is unchanged

## 3. Best skills section

- [x] 3.1 Add `website/components/BestSkills.tsx` with the "Best skills" heading and two tab links that set the `best` parameter (no value or `repos` for Best skills, `github` for GitHub discovery)
- [x] 3.2 In the Best skills tab, render `RepositoryTable` with `pageSize={20}` using the data and sorts from `website/lib/repositories.ts`, including the category chips with counts
- [x] 3.3 Add the load-more control with the "Show 20 more (N left)" label, hidden when nothing remains, and reset paging when the tab, sort, or category changes
- [x] 3.4 Mount `BestSkills` in `website/components/Browser.tsx` after `FeaturedSkills` and before `BrowseByJob`, leaving the All skills section and its page size of 12 unchanged

## 4. GitHub discovery tab

- [x] 4.1 Add `website/components/GithubDiscoveryTable.tsx` with #, Repository, Stars, and Growth columns modelled on `TrendingTable`, showing growth from `dailyGrowth()` and an em dash when there is no growth, and listing only repositories at or above `MIN_DAILY_GROWTH`
- [x] 4.2 Add paging at 20 per step, the fetch date, the stale note after 14 days, and the empty state for both the no-snapshot and below-floor cases, with a link to the "Best skills" tab
- [x] 4.3 Add a sort control with "Growth" (default) and "Score" options, and a one-line hint for the selected sort describing the growth definition or the discovery score
- [x] 4.4 Add unit tests for the growth floor and for the Growth and Score orders, including the tie breaks

## 5. Accessibility and verification

- [x] 5.1 Implement keyboard arrow navigation between the two tabs and the count announcement after load-more
- [x] 5.2 Confirm `/repositories/`, `/trending/`, and the All skills and Featured skills sections render the same output as before the change
- [x] 5.3 Run `npm --prefix website run validate`, typecheck, lint, and build
- [x] 5.4 Check `/skills/` and `/skills/?best=github` in the browser on the webpack dev server, including paging and keyboard navigation
- [x] 5.5 Run `openspec validate skills-ranked-and-github-tabs --strict` and `openspec validate --specs`

## 6. Close out

- [x] 6.1 Record verification results and archive the change once every task is checked

Verification record: `npm --prefix website test` 32 passing; `npm --prefix website run validate` passed (163 skills, 18 categories, 16 mcp, 50 tools, 6 agents, 21 learning); `npm --prefix website run typecheck` passed; `npm --prefix website run build` passed (292 static pages, including `/skills`, `/trending`, `/repositories`); `openspec validate skills-ranked-and-github-tabs --strict` and `openspec validate --specs` passed; browser check on `/skills/` and `/skills/?best=github` passed. The website has no lint script. `website/data/candidates.json` changes with the existing candidate sync and is not changed by discovery.
