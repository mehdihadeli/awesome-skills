# Proposal

## Why

Repository owners are shown as plain text in most places they appear: the Best skills cards and table, the Trending table, the Trending discovery cards, skill cards, and directory bylines. A reader who wants to see who publishes a repository has to find the GitHub icon or leave the page to look up the account. Owners and repositories should be one click away wherever they are shown.

## What Changes

- Owner names (`by {owner}`, owner columns, skill card owner line) link to the owner's GitHub profile, `https://github.com/{owner}`, in the Best skills cards and table, the Trending table, the Trending discovery cards, and skill cards.
- Directory item bylines (`DirectoryCard` and `DirectoryDetail`) link to the GitHub account of the item's repository owner when the item has a repository. Items without a repository keep plain text.
- Every repository row or card keeps a visible link to its GitHub repository. Repository names keep their existing link target: the catalogue page where one exists, otherwise the GitHub repository.
- The owner link uses the same GitHub profile URL already used by the skill detail page, so no new route is added.

## Capabilities

### New Capabilities

- `owner-and-repo-links`: every displayed repository owner and repository identity is a link to its GitHub profile or repository.

### Modified Capabilities

None.

## Impact

- `website/lib/owner-links.mjs` and `website/lib/owner-links.d.mts`: new helpers that build the GitHub profile URL and read the owner from an `owner/repo` string.
- `website/components/RepositoryTable.tsx`: owner links in the card and table layouts.
- `website/components/GithubDiscoveryTable.tsx`: owner link in the discovery cards.
- `website/components/TrendingTable.tsx`: owner link in the table row.
- `website/components/SkillCard.tsx`: owner link in the card header.
- `website/components/DirectoryCard.tsx` and `website/components/DirectoryDetail.tsx`: byline links to the repository owner's GitHub account when a repository is set.
- `website/tests/`: test for the owner link helpers.
- No data, scraping, GitHub API, routing, or dependency changes.
