# Proposal

## Why

The GitHub discovery tab on `/skills/?best=github` lists only catalogue repositories. Repositories found through GitHub topic searches that are not yet in the catalogue are filtered out, so the list shows 61 repositories even though the data holds 120 candidates. Visitors expect the tab to show the fastest-growing skill repositories, whether or not they are catalogued.

## What Changes

- The GitHub discovery tab on `/skills/` lists non-catalogue candidate repositories that reach the existing growth threshold, alongside catalogue skill repositories, ordered by growth as today.
- Each row keeps its "In catalogue" or "Not in catalogue" label.
- The intro text stops saying the list contains only catalogue skills.
- The `/trending/` page filter and its data are unchanged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `skills-ranked-tabs`: the GitHub discovery tab includes repositories outside the catalogue.

## Impact

- `website/lib/trending-filter.mjs` and `website/lib/trending-filter.d.mts`: new helper for the `/skills/` discovery list; `matchesTrendingKind` stays as is.
- `website/app/skills/page.tsx`: uses the new helper.
- `website/components/GithubDiscoveryTable.tsx`: intro copy.
- `website/tests/trending-filter.test.mjs`: tests for the new helper.
- No change to `website/lib/trending.ts`, the data files, `/trending/`, or GitHub API calls from the browser.
