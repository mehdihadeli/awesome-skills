# Design

## Context

The Best section and GitHub discovery tab are shared by MCP servers, tools and agents through `BestDirectory`, `BestSection`, `getDirectoryRepositories` and `matchesDirectoryDiscovery`. Learning entries already carry a `repo` field derived from their GitHub `docs` URL (`directoryRepo` in `website/scripts/directories.mjs`), and `data/github.json` already holds their repository facts. Learning is already a member of `KIND_ORDER` and `DIRECTORY_KINDS`, so trending data already tags catalogue learning repositories with the learning kind.

## Goals / Non-Goals

**Goals**
- Reuse the existing Best and discovery code paths for learning with no new page or component.
- Rank learning repositories by the same rules as other kinds.

**Non-Goals**
- Changing the learning Browse list, sort options, or item pages.
- Ranking non-GitHub learning entries.
- Adding a stars sort to learning Browse.

## Decisions

- Add `learning` to `RANKED_KINDS`. Items without `repo` are already skipped, so Hugging Face and Google entries drop out automatically.
- Add `learning` to `DIRECTORY_DISCOVERY_TOPICS` with topics `ai-for-beginners`, `generative-ai-for-beginners` and `machine-learning-for-beginners`. Chosen because they name the course repositories directly; broader topics such as `course` or `beginners` would match unrelated repositories.
- Add the same three topics as `topic:<name> stars:>50` queries to `DISCOVERY_QUERIES` in `website/scripts/sync.mjs`. Without these, the fixed queries would never surface learning candidates.
- Noun for learning cards: "course" (singular) and "courses" (plural), heading "Courses".
- Label for learning discovery: "learning repositories".
- `showGrowth` stays false for non-skills kinds, as for the other directory kinds.

## Risks / Trade-offs

- Topic searches add three GitHub search requests per sync; with an unauthenticated token the search rate limit is lower. Sync already has a candidate failure list, so a failed query is reported, not fatal.
- Topic choice is a judgement call; a poor topic adds noise to the discovery tab, which is easy to change later.
- `github.json` must be refreshed by sync before learning repositories show stars; before that the Best section stays empty, as it does for the other kinds.
