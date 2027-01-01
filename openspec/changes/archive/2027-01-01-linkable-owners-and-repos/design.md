# Design

## Context

The catalogue site is a Next.js app in `website/`. Owner and repository identity is rendered in five client components and two detail components. Repository names already link to the catalogue page (`repo.href`) or to GitHub (`repo.githubUrl`), and each repository card or row has a GitHub icon. The owner name is the gap. The skill detail page already links its owner to `https://github.com/{owner}`, so that URL is the established owner target.

## Decisions

- Owner target is the GitHub profile, `https://github.com/{owner}`. The `/authors/` page has no per-owner anchor, so an internal link would need a new anchor scheme. The GitHub profile matches the existing skill detail page and needs no new route.
- Repository names keep their current targets. The catalogue page (`href`) stays the primary link where it exists, and the GitHub icon stays beside it. Nothing that already links is changed.
- Directory bylines link to the owner of the item's repository, not to `homepage`, except that the detail page keeps the homepage link when one is set. The byline text does not change.
- URL construction moves into `website/lib/owner-links.mjs` with a `.d.mts` declaration, following the `trending-filter.mjs` pattern, so Node tests can import it without the Next.js bundler.
- Links use plain anchors with `rel="noreferrer"` for external GitHub URLs and keep the existing `truncate` and `title` attributes on cards.
- Hover and focus styles match existing links: `hover:text-accent-fg` plus the `focus-visible` ring where the element is standalone.

## Files

- `website/lib/owner-links.mjs`: exports `githubProfileUrl(owner)` and `ownerOf(repo)`.
- `website/lib/owner-links.d.mts`: type declarations for the two helpers.
- `website/tests/owner-links.test.mjs`: tests for both helpers and the empty-owner case.
- `website/components/RepositoryTable.tsx`: card line (`by {repo.owner}`) and table owner span.
- `website/components/GithubDiscoveryTable.tsx`: card line (`by {repo.owner}`).
- `website/components/TrendingTable.tsx`: owner span in the repository cell.
- `website/components/SkillCard.tsx`: owner line in the card header.
- `website/components/DirectoryCard.tsx`: byline paragraph.
- `website/components/DirectoryDetail.tsx`: header byline span and Author section.

## Risks

- Nested interactive elements: the card title and GitHub icon are separate anchors, and the skill card uses `after:absolute after:inset-0` on its title link to make the whole card clickable. The owner link must sit above that overlay, so it gets `relative z-10` within the card header.
- Directory byline may not match the repository owner (for example, an individual author publishing under an organisation). The link points to the repository owner, and the `title` attribute names the account so the target is clear.
