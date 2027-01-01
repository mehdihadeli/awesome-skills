# Proposal

## Why

The GitHub discovery tab has no category filter, so visitors cannot narrow its repositories the way they can in Best skills. Both tabs show 20 repositories as cards, which takes a lot of space for short facts, and the load-more step is larger than needed. Discovered repositories carry GitHub topics and a description but no category, so they need a rule-based category before a chip row can be shown.

## What Changes

- **GitHub discovery** gets a category chip row with an "All" chip and one chip per category that appears in the visible list, with a count, using the same chip style as Best skills.
- **GitHub discovery** lists repositories as rows (rank, repository with its categories, stars, growth) instead of cards.
- **Best skills** lists repositories as rows, using the existing table layout with the Growth column, instead of cards. Its category chips are unchanged.
- Both tabs show 15 items at a time. The load-more control reads "Load 15 more" with the number left.
- Category chips on GitHub discovery are assigned at build time by matching a fixed keyword list against each repository's GitHub topics and description. No new GitHub request is made. A repository that matches no keyword is listed under "All" only.
- Changing the category, sort, or tab returns the list to its first 15 items.
- **BREAKING** (visual only): the Best skills card layout and its 20-item page size are replaced by rows and 15 items. The growth card work in `best-skills-growth-column` is superseded on that tab, because the table layout already has a Growth column.

## Capabilities

### New Capabilities

- `github-discovery-categories`: rule-based category assignment for discovered GitHub repositories, computed at build time from topics and description.

### Modified Capabilities

- `skills-ranked-tabs`: rows instead of cards, 15 items per page on both tabs, a category chip row on the GitHub discovery tab, and paging and reset rules updated to 15.

## Impact

- `website/lib/discovery-categories.mjs` (new): keyword rules and the assignment function.
- `website/lib/github-skills.ts`: adds `categories` to each discovered repository.
- `website/lib/types.ts`: `DiscoveredRepo` gains `categories`.
- `website/lib/discovery.mjs`: unchanged. Chip counts use `discoveryRows` output.
- `website/components/GithubDiscoveryTable.tsx`: chip row, row layout, 15 per page, load more.
- `website/components/BestSkills.tsx`: `layout="table"`, `showGrowth`, `pageSize` 15.
- `website/tests/`: new tests for category rules and paging.
- No change to `contents/`, the snapshot file, the sync script, `/repositories/`, `/trending/`, or All skills.
