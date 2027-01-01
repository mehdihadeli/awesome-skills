# Design

## Context

The GitHub discovery tab (`GithubDiscoveryTable.tsx`) shows cards with a sort group only. Best skills (`BestSkills.tsx`) passes `layout="cards"` and `pageSize={20}` to `RepositoryTable`. Discovered repositories come from `data/github-skills.json` and have `topics` and `description` but no category. Overlap with the catalogue is small, so catalogue categories cannot be reused for most of them.

## Decisions

**1. Keyword rules decide categories.** A pure module, `website/lib/discovery-categories.mjs`, holds one regular expression list per category id. It exports `discoveryCategories(repo, categories)`, which lowercases `topics.join(" ") + " " + description`, tests every rule, and returns `{ id, name, hue }` objects in the order of `categories` (catalogue order). The rules cover every id in `contents/categories.json`. Word boundaries are used so that `java` does not match `javascript`. Patterns with `#` or `.` use explicit alternatives, because `\b` does not work after them.

**2. Assignment happens in the data reader.** `getGithubDiscovery` in `lib/github-skills.ts` loads categories with `loadCategories()` from `scripts/skills.mjs` and adds `categories` to each repo. The client receives them as plain data, so nothing is computed in the browser and no network request is made.

**3. Chip counts come from the visible list.** The chip row counts `discoveryRows(repos, sort)` after the growth floor, so each count matches the rows a visitor can reach. Chips with zero count are not shown. "All" comes first and is selected by default.

**4. Rows, not cards.** The GitHub discovery tab renders a `<table>` with columns rank, repository (name link, owner, description, category chips), stars, and growth. Best skills uses `RepositoryTable` with `layout="table"` and `showGrowth`, so the Growth column is the existing one. This supersedes the card growth work in `best-skills-growth-column` on that tab.

**5. Paging is shared.** Both tabs use `takePage` and `nextCount` with `PAGE = 15`. Sort, category, and tab changes reset `shown` to 15. The load-more label is "Load 15 more (N left)".

**6. `/repositories/` is unchanged.** `RepositoryTable` keeps its defaults when no `pageSize` or `layout` is given.

## Risks

- Keyword rules are approximate. Some repositories get a wrong chip or none. The rules are one file, so they are easy to adjust, and the tests pin the documented cases.
- The build runs with limited RAM on this machine. Build verification may need to wait; typecheck and tests run without a full build.
