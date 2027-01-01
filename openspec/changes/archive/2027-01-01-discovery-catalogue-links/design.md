# Design

## Context

`build()` in `website/lib/trending.ts` gives each catalogue repository one `href`, chosen from all its catalogue entries (skills, tools, agents, MCP, learning). It prefers cover entries, then catalogue order. A repository that is both a skill repo and a tool can therefore link to `/tools/...` from `href`, which is not the skill page the user expects.

`GithubDiscoveryTable.tsx` renders `repo.inCatalogue` as the text "In catalogue", with no link.

## Goals / Non-Goals

**Goals:**
- The "In catalogue" label on `/skills/` GitHub discovery cards links to the repository's skill page on this site.

**Non-Goals:**
- No change to `href`, which `/trending/` and its tables use.
- No change to growth, filtering, paging, or candidate data.
- No link for "Not in catalogue" rows.

## Decisions

- Add `skillHref: string | null` to `TrendingRepo` in `website/lib/types.ts`. It is the href of the best skill entry for the repository, or `null` when there is none (always `null` for candidates).
- In `build()`, choose the skill entry with the same ordering as `href` (cover first, then order), but only from entries with `kind === "skills"`.
- In `GithubDiscoveryTable.tsx`, render "In catalogue" as a `Link` to `skillHref` when it is set, with `relative z-10` so it stays clickable over the card's full-card overlay. Otherwise keep the plain text.
- Keep the dot indicator and "Not in catalogue" text unchanged.

## Risks / Trade-offs

- A catalogue repository on `/skills/` always has a skill entry, because `matchesSkillDiscovery` only lets catalogue repositories with the skills kind through. The null branch is a safe fallback only.
- The card overlay link uses `after:absolute after:inset-0`, so the new link must sit above it (`relative z-10`), as the owner link already does.

## Open Questions

None.
