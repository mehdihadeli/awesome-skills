# Tasks

## 1. Category assignment

- [x] 1.1 Add `website/lib/discovery-categories.mjs` with keyword rules for all 18 category ids and `discoveryCategories(repo, categories)` that returns `{ id, name, hue }` in catalogue order
- [x] 1.2 Add `website/tests/discovery-categories.test.mjs` with `Should_..._When_...` tests for topic match, description match, several categories, no match, and catalogue names
- [x] 1.3 Add `categories` to `DiscoveredRepo` in `website/lib/types.ts` and fill it in `getGithubDiscovery` in `website/lib/github-skills.ts` using `loadCategories()`

## 2. GitHub discovery tab

- [x] 2.1 Change `PAGE` to 15 in `website/components/GithubDiscoveryTable.tsx`
- [x] 2.2 Add a category chip row with "All" selected by default and counts from the visible list; reset paging on change
- [x] 2.3 Replace the card grid with a row table (rank, repository with categories, stars, growth) and change the load-more label to "Load 15 more (N left)"

## 3. Best skills tab

- [x] 3.1 Change `website/components/BestSkills.tsx` to `layout="table"`, keep `showGrowth`, and set `PAGE` to 15
- [x] 3.2 Confirm `RepositoryTable` output is unchanged when no `pageSize` or `layout` is passed (`/repositories/`)

## 4. Verification

- [x] 4.1 Run `npm --prefix website run typecheck` and `npm --prefix website test`
- [x] 4.2 Run `openspec validate discovery-category-rows --strict`
- [x] 4.3 Clear `website/.next`, start the dev server, and check `/skills/?best=github` and `/skills/` Best skills for chips, rows, 15 per page, and load more; record any build step not run because of memory
