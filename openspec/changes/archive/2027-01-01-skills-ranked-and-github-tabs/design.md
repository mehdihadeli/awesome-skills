# Design

## Context

- `/skills/` renders `Browser` (`website/components/Browser.tsx`) with `PAGE = 12`, URL sync for `view`, `sort`, and filters, and a sort list from `website/lib/browse.ts` (`stars`, `trending`, `newest`, `name`). See proposal.md - Why.
- The site is a static export (`website/`, Next.js 16). Runtime GitHub calls from the browser would hit the 60-per-hour unauthenticated limit and cannot be cached, so GitHub data must be committed as JSON.
- `website/scripts/sync.mjs` already runs topic searches for `/trending/` and writes `website/data/candidates.json`. Those searches use their own queries, star threshold, and snapshots. The discovery tab must not reuse or alter that data.
- The daily refresh workflow commits changed files under `website/data/` (see the `data-snapshot-refresh` spec). A new JSON file in that directory is committed without spec changes.

## Goals / Non-Goals

**Goals:**
- Add one Best skills section after Featured skills, with two tabs, without changing All skills, `/repositories/`, or `/trending/`.
- Rank the GitHub discovery list by growth by default, with a documented, deterministic discovery score as the second option.
- Show 20 rows per tab per step, on both tabs, with the same control.
- Keep the page fully static: all GitHub data is read from committed JSON.

**Non-Goals:**
- Runtime GitHub API calls, server-side search, or filtering beyond the tab's own list.
- Adding discovered repositories to the catalogue or to `candidates.json`.
- Detail pages for discovered repositories.
- Any change to the trending score, the `/repositories/` sort, or the `/trending/` candidates.

## Decisions

**1. Placement and tabs.** `Browser` renders the All skills results, then `FeaturedSkills`, then the new `BestSkills` section, then Browse by job and Browse by category. `BestSkills` has two tabs that are links setting a `best` query parameter: `/skills/?best=github` selects GitHub discovery, and no value or `best=repos` selects Best skills. Each state is linkable and the back button works. The section reads only `best`; the `view`, `sort`, and category parameters of All skills are not touched. Filters inside each tab are local state and reset when the tab changes. Alternative considered: client-side state only. Rejected because the tab would not be shareable.

**2. Best skills reuses the `/repositories/` data and ordering.** The section reads the same repository list and weighted rank score from `website/lib/repositories.ts`, and offers the same two sorts (Weighted rank, GitHub stars) and the same category chips with counts. It renders `RepositoryTable` with a new optional `pageSize` prop. Without the prop the table renders every row as today, so `/repositories/` is unchanged. The weighted rank formula is not redefined. Alternative: a new table. Rejected because it would duplicate the ranking and the filter logic.

**3. GitHub discovery data is a committed snapshot, `website/data/github-skills.json`.** It is produced by a collector in `website/scripts/` that runs inside the existing sync, with its own query list and its own output file. Shape: `{ fetchedAt, queries, repos: [{ fullName, owner, description, topics, stars, forks, language, license, pushedAt, homepage, url, archived, fork, matchedTopics, history: [{ date, stars }] }] }`. `history` gets one entry per sync day and keeps the latest 30 days.

**Growth.** The GitHub discovery tab shows growth in the same form as `/trending/`: the average stars gained per day over the latest 7 days, using the existing `dailyGrowth()` in `website/lib/trending.ts`, exported without a behaviour change. It needs at least one day of history, so growth shows as an em dash until two snapshots a day apart exist. The list applies the same floor as `/trending/`: only repositories growing at least 10 a day (`MIN_DAILY_GROWTH`) are listed, under both sort options. Alternative: reuse the `candidates.json` history. Rejected because discovered repositories are not candidates and the `/trending/` data must not change. The collector keeps at most 100 repos after scoring. If the GitHub call fails, the previous snapshot is kept and the failure is logged, so the committed file never shrinks to zero because of a rate limit. Alternative: a separate workflow. Rejected for now because it would add a second committing job with the same rebase rules; it can be split later if the sync gets slow.

**4. Discovery queries.** Topic searches with a star floor, run in this order and de-duplicated by `fullName`:
- `topic:agent-skills stars:>=50`
- `topic:claude-skills stars:>=50`
- `topic:agent-skill stars:>=50`
- `topic:ai-agent-skills stars:>=50`
- `topic:copilot-skills stars:>=50`
- `topic:skills topic:ai stars:>=50`

Each query requests 100 results sorted by stars. Alternative: keyword search. Rejected because keyword matches pull in unrelated projects; topic search is what the user asked for.

**5. Exclusions before scoring.** Drop archived repositories, forks, repositories with no description, and repositories already in the catalogue (by `owner/name`). Catalogue overlap is excluded so the two tabs do not list the same repository twice.

**6. Discovery score.** For each remaining repository:

$$score = 0.55 \cdot S + 0.30 \cdot R + 0.15 \cdot T$$

- $S = \dfrac{\log(1+stars)}{\log(1+stars_{max})}$ where $stars_{max}$ is the highest star count in the snapshot. Log scale stops a few very large repos from hiding the rest.
- $R = 0.5^{\,days\_since\_push / 180}$. A 180-day half-life rewards maintained repositories.
- $T = \min(matchedTopics, 3) / 3$, where `matchedTopics` counts the repository's topics that are in the AI skill topic set (`agent-skills`, `claude-skills`, `agent-skill`, `ai-agent-skills`, `copilot-skills`, `claude-code`, `ai-agents`, `coding-agent`, `agentic-ai`, `mcp`).

Ties break on stars, then `fullName`. The score is computed at build time and stored as `score` in the JSON so the browser only sorts and pages. It orders the Score option and breaks ties in the Growth option (decision 9). Alternative: score in the browser. Rejected so the ranking is identical at build and in tests.

**7. Paging on both tabs.** A shared pure helper in `website/lib/` returns the visible rows and the remaining count. Each tab shows 20 rows, and a "Show 20 more (N left)" button adds the next 20. The control hides when nothing remains. Paging resets when the tab, sort, or category changes. The load-more control appends rows from the data already on the page, so it makes no request. Keeping the helper pure makes it testable without the DOM.

**8. Empty and stale states.** If the list is empty, the GitHub tab shows an empty state that says which case applies: no repositories in the snapshot, or none reaching the growth floor. It shows the fetch date and a link to the Best skills tab. If `fetchedAt` is older than 14 days, a visible note says the list may be stale.

**9. Sort on the GitHub discovery tab.** A sort control offers two options: Growth (default) and Score. Growth orders by growth per day, then discovery score, then stars, then `fullName`. Score orders by discovery score, then stars, then `fullName`. Both options apply the growth floor from decision 3. The control is local state, so it resets when the tab changes and is not stored in the URL; each option shows its one-line hint. Alternative: a `dsort` URL parameter. Rejected for now to keep the `best` parameter simple; it can be added without changing the data.

## Risks / Trade-offs

- **The list is empty at first** → The growth floor needs two daily snapshots before any repository can reach 10 a day. Until then the tab shows its empty state, and the list fills in once the sync has run on consecutive days.
- **Search API rate limit or outage during sync** → Keep the previous snapshot and log the failure; the sync fails only when no snapshot exists. Use the existing token resolution from `sync.mjs`.
- **Topic noise** (repositories tagged but unrelated to skills) → Star floor, description and non-fork filters, and the topic term in the score; the list can be reviewed in the mockup before implementation.
- **Scoring weights are opinion, not measured** → Weights are constants in one module with a test per term, so they can be tuned without changing the UI.
- **Search returns at most 1000 results per query** → Requesting 100 per query across six queries stays far below the cap.
- **Two tabs show different ranking rules** → Each tab shows its rule as a one-line hint next to the sort control.

## Migration Plan

1. Add the collector and `github-skills.json` with an empty-safe reader, then run the sync once locally to produce the file.
2. Add the pure helpers and tests, then the Best skills section with both tabs.
3. Run `npm --prefix website run validate`, typecheck, lint, and build; check `/skills/` and both tabs in the browser on the webpack dev server.
4. Rollback: revert the page and component changes; delete `website/data/github-skills.json` and the collector. No other data is touched.

## Open Questions

- Should the discovery collector run inside the daily workflow, or as a separate manual script? The default here is inside the existing sync, so the daily refresh covers it.
- Should the growth floor also apply to the Score sort? The default here is yes, for consistency with `/trending/`; confirm, or limit it to the Growth sort.
- Is the tab name "GitHub discovery" right, or should it read "GitHub trending" to match `/trending/`?
