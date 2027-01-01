# Proposal

## Why

`/skills/` has a "Best skills" section after Featured skills that ranks skill repositories. The MCP servers and tools pages have no matching section, so visitors cannot see a ranked list of repositories for those kinds. Agents also have GitHub repositories, so they are ranked the same way. Learning items have no repository and are left out.

## What Changes

- Add a "Best MCP servers", a "Best tools" and a "Best agents" section on `/mcp/`, `/tools/` and `/agents/`.
- Place each section after Featured and before Browse by category, the same order as the skills page.
- Rank catalogue repositories of that kind with the same weighted rank score, GitHub stars sort, and category filter as `/repositories/`, rendered as cards with 12 per page.
- Add a "GitHub discovery" tab beside "Best" in each section, as on `/skills/`. It lists trending repositories of that kind, ranked by average stars gained per day, with a minimum of +10 a day. Candidates are catalogue repositories of that kind, plus repositories outside the catalogue whose GitHub topics match that kind.
- Leave `/learning/` unchanged.
- Leave `/skills/`, `/repositories/` and `/trending/` unchanged.

## Capabilities

### New Capabilities

- `directory-best-sections`: ranked repository section on the MCP servers, tools and agents pages.

## Impact

- `website/lib/types.ts`: unchanged. Directory rows reuse `SkillRepository`, where `skillCount` holds the number of catalogue entries for the repository.
- `website/lib/directory-repositories.ts` (new): groups catalogue items with a `repo` into ranked repositories per kind.
- `website/components/RepositoryTable.tsx`: optional `noun` prop for the count heading and unit. Skills remain the default.
- `website/components/BestDirectory.tsx` (new): section heading and table for one directory kind.
- `website/components/DirectoryIndex.tsx` and `website/components/DirectoryBrowser.tsx`: pass the ranked repositories and render the section between Featured and Browse by category.
