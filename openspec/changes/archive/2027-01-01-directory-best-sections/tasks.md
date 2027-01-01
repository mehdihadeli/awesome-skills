## 1. Implementation

- [x] 1.1 Keep `SkillRepository` unchanged; directory rows set `skillCount` to their catalogue entry count
- [x] 1.2 Add an optional `noun` prop to `RepositoryTable` (default: skill wording) for the count heading, card unit and table header
- [x] 1.3 Add `website/lib/directory-repositories.ts` to group MCP and tools items by `repo` into ranked rows
- [x] 1.4 Add `website/components/BestDirectory.tsx` with the section heading and `RepositoryTable` (cards, page size 12, no growth)
- [x] 1.5 Pass repositories from `DirectoryIndex` to `DirectoryBrowser` and render `BestDirectory` between `FeaturedDirectory` and `BrowseByCategory` when there are repositories
- [x] 1.6 Add `topicKinds` and `entryHrefs` to `TrendingRepo`; set `topicKinds` from GitHub topics for outside-catalogue candidates and `entryHrefs` per kind for catalogue repositories
- [x] 1.7 Add `matchesDirectoryDiscovery` and per-kind topic lists to `lib/trending-filter.mjs` (and its `.d.mts`), leaving `matchesSkillDiscovery` unchanged
- [x] 1.8 Extract the tab layout from `BestSkills` into a shared `BestSection`; make `BestSkills` a wrapper with kind `skills`
- [x] 1.9 Make `GithubDiscoveryTable` take the kind for copy, noun and entry links
- [x] 1.10 Pass `discovery` from `DirectoryIndex` through `DirectoryBrowser` to `BestDirectory`, and render the GitHub discovery tab there
- [x] 1.11 Extend the agents kind through `DirectoryIndex`, `BestDirectory` (noun), `BestSection` (kind and label), and the agent topic list in `trending-filter.mjs` and its `.d.mts`

## 2. Verification

- [x] 2.1 Run `npm run typecheck` and `npm test` in `website/`
- [ ] 2.2 Check `/mcp/`, `/tools/` and `/agents/` in the browser: section after Featured, sort and category filter work, 12 per page, GitHub discovery tab switches with `?best=github`
- [x] 2.3 Check `/learning/` has no Best section
- [x] 2.4 Check `/skills/` and `/repositories/` are unchanged
- [x] 2.5 Add unit tests for `matchesDirectoryDiscovery` and `topicKinds` in `website/tests/trending-filter.test.mjs`
- [x] 2.6 Re-run `npm run typecheck` and `npm test` in `website/` after the discovery changes
- [x] 2.7 Re-run `npm run typecheck` and `npm test` in `website/` after the agents changes

## 3. Archive

- [ ] 3.1 Archive the change with `openspec archive` once all tasks above are complete
