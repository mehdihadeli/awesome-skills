# Proposal

## Why

On `/skills/`, the GitHub discovery tab marks catalogue repositories with a plain "In catalogue" label. The user expects that label to open the repository's skill page on this site. Today the card's title links to GitHub, and the catalogue entry used for other links can point at a tool or agent page instead of a skill.

## What Changes

- Make the "In catalogue" label on GitHub discovery cards a link to the catalogue skill page (`/skills/<slug>/`) for that repository.
- Keep "Not in catalogue" as plain text, because there is no site page for it.
- Leave the card title link and owner link unchanged.
- Leave `/trending/` and its links unchanged.

## Capabilities

### Modified Capabilities

- `skills-ranked-tabs`: GitHub discovery catalogue rows link to the skill page.

## Impact

- `website/lib/types.ts`: new `skillHref` field on `TrendingRepo`.
- `website/lib/trending.ts`: fills `skillHref` from the repository's catalogue skill entries.
- `website/components/GithubDiscoveryTable.tsx`: renders the "In catalogue" label as a link.
- `href` on `TrendingRepo` is unchanged, so `/trending/` keeps its links.
