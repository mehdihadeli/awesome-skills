# Proposal

## Why

The learning page lists courses but has no ranked Best section or GitHub discovery tab, unlike the MCP servers, tools and agents pages. Most learning entries link a GitHub repository in their `docs` field, so they can be ranked the same way once that repository is known.

## What Changes

- The `/learning/` page shows a Best section after Featured and before Browse by category, listing the GitHub repositories behind learning entries, 12 at a time.
- The Best section offers the weighted rank default, the GitHub stars sort and the category filter of the other directory pages.
- The Best section gets a "GitHub discovery" tab that lists trending repositories matching learning topics.
- Learning entries whose `docs` link is not a GitHub repository (Hugging Face, Google Developers) stay out of the Best section and are still listed in Browse.
- The sync adds topic searches for learning topics so that repositories outside the catalogue can be discovered.
- **BREAKING**: none. The learning page gains a section; existing entries and URLs are unchanged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `directory-best-sections`: the Best section and GitHub discovery tab extend from MCP, tools and agents to learning; the learning page is no longer excluded.

## Impact

- `website/lib/directory-repositories.ts`: add learning to ranked kinds.
- `website/lib/trending-filter.mjs` and `website/lib/trending-filter.d.mts`: add learning discovery topics.
- `website/components/DirectoryIndex.tsx`: show the GitHub discovery list for learning.
- `website/components/BestDirectory.tsx` and `website/components/BestSection.tsx`: learning noun, kind and label.
- `website/scripts/sync.mjs`: add learning topic searches to the discovery queries (extra GitHub search calls during `npm run sync`).
- `website/tests/trending-filter.test.mjs`: cover learning topics.
- Data: `website/data/github.json` and `candidates.json` refresh on the next sync.
