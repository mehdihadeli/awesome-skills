# Design

## Data source

Directory items are grouped by their `repo` field for the `mcp`, `tools` and `agents` kinds. Items with no `repo` are skipped. Learning has no `repo` field, so it returns no repositories and renders no section.

For each repository:

- `repo`, `owner`, `name`: from the GitHub repo slug, with `name` taken from the cover item's name.
- `avatar`, `githubUrl`: from the cover item, as on directory cards.
- `stars`: the largest `stars` value among its items (from `github.json`).
- `entries`: number of catalogue items in the group. `skillCount` is also set to this value, so ranking depth and the count shown on each card use the same number.
- `href`: the cover item page, `${DIRECTORY_INFO[kind].href}${slug}/`. The cover is the first item in catalogue order.
- `categories`: distinct categories of its items, with name and hue from `getDirectoryCategories(kind)`.
- `official`: true when any item's `sourceStatus` is `official`.
- `score`: `repositoryScore({ stars, skillCount: entries, pushedAt: cover.pushedAt, cornerstone, official })`, reusing the weighted rank function from `lib/repositories.ts`. `cornerstone` is 1 when any item has the top editorial tier.
- `dailyGrowth`: `null`. Directory items have no star history here, so the Growth column stays off.

Sorting follows `RepositoryTable`: weighted rank by default, then GitHub stars.

## Shared table

Directory rows use the existing `SkillRepository` type, so no type changes are needed. `RepositoryTable` takes an optional `noun` prop with `heading`, `singular` and `plural` strings. It defaults to the skill wording, so `/skills/` and `/repositories/` keep their output. Plain strings are used because `/repositories/` is a server component and cannot pass functions to a client component.

## GitHub discovery data

The trending builder in `lib/trending.ts` already ranks catalogue repositories with their growth. Two additions:

- `topicKinds` on `TrendingRepo`: for repositories outside the catalogue (candidates from `candidates.json`), the directory kinds whose topic list matches the candidate's GitHub `topics`. Catalogue repositories get `[]`. `kinds` is not changed, so the `/trending/` badges stay the same.
- `entryHrefs` on `TrendingRepo`: the catalogue href of the repository's entry per kind (`skills`, `mcp`, `tools`, `agents`), so each tab links to the page of its own kind. `skillHref` stays for the skills tab.

`lib/trending-filter.mjs` adds `matchesDirectoryDiscovery(repo, kind)`: catalogue repositories must have the kind in `kinds`; outside-catalogue repositories must have it in `topicKinds`. Topic lists per kind are constants in the same file. `matchesSkillDiscovery` is unchanged, so outside-catalogue candidates still appear on `/skills/`.

Topic lists are a first pass: MCP `mcp`, `model-context-protocol`, `mcp-server`, `mcp-servers`; tools `coding-agent`, `agent-framework`, `agent-frameworks`, `agent-tools`, `agent-memory`. Agents `ai-agents`, `autonomous-agents`, `agentic-ai`, `computer-use`, `browser-agent`. Adjust them from the review of discovery results.

`DirectoryIndex` (server) computes `discovery` for `mcp`, `tools` and `agents` with `getTrendingRepos().filter(...)` and passes it through `DirectoryBrowser` to `BestDirectory`. Learning gets an empty list.

## Section

`BestDirectory` renders the section for `mcp`, `tools` and `agents` through a shared `BestSection` component. `BestSection` is the tab layout from `BestSkills`: an `h2` "Best <em>{plural}</em>", tabs "Best" and "GitHub discovery" with `?best=github` in the URL, and the same keyboard handling. "Best" shows `RepositoryTable` (cards, page size 12, no growth). "GitHub discovery" shows `GithubDiscoveryTable` with kind-specific copy, and "In catalogue" links to the kind's entry through `entryHrefs`.

`DirectoryIndex` computes `repositories` on the server (empty for learning) and passes them to `DirectoryBrowser`. `DirectoryBrowser` renders `BestDirectory` after `FeaturedDirectory` and before `BrowseByCategory` only when `repositories.length > 0`.

`BestSkills` becomes a thin wrapper over `BestSection` with kind `skills`, so its DOM ids, tab labels, URL state and copy stay the same.

## Non-goals

- No changes to `Browser`, `/repositories/`, `/trending/` or learning.
- No changes to `openspec/specs/skills-ranked-tabs/spec.md`.
