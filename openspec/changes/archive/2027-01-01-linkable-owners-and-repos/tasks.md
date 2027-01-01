# Tasks

## 1. Owner link helpers

- [x] 1.1 Create `website/lib/owner-links.mjs` exporting `githubProfileUrl(owner)` (returns `https://github.com/{owner}`) and `ownerOf(repo)` (returns the part of `owner/repo` before the slash, or `null` when `repo` is empty).
- [x] 1.2 Create `website/lib/owner-links.d.mts` declaring both helpers.
- [x] 1.3 Create `website/tests/owner-links.test.mjs` covering the profile URL, the owner extraction, and the `null` cases.

## 2. Best skills repository views

- [x] 2.1 `website/components/RepositoryTable.tsx` card: wrap the `by {repo.owner}` text in an anchor to `githubProfileUrl(repo.owner)` with `rel="noreferrer"`, `relative z-10`, and hover/focus styles.
- [x] 2.2 `website/components/RepositoryTable.tsx` table: turn the owner span beside the name into the same anchor.

## 3. Discovery and trending views

- [x] 3.1 `website/components/GithubDiscoveryTable.tsx`: wrap the `by {repo.owner}` line in the owner anchor.
- [x] 3.2 `website/components/TrendingTable.tsx`: turn the owner span into the owner anchor, keeping the GitHub icon link.

## 4. Skill cards

- [x] 4.1 `website/components/SkillCard.tsx`: turn the owner `<p>` into an anchor with `relative z-10` so it sits above the card overlay.

## 5. Directory bylines

- [x] 5.1 `website/components/DirectoryCard.tsx`: link the byline to the repository owner when `item.repo` is set; keep plain text otherwise.
- [x] 5.2 `website/components/DirectoryDetail.tsx` and `website/components/McpDetail.tsx`: header byline and facts row link to the repository owner when `item.repo` is set. The MCP Author block keeps the `homepage` link when present, and otherwise links to the repository owner.

## 6. Verification

- [x] 6.1 `npm run typecheck` in `website/` passes.
- [x] 6.2 `npm test` in `website/` passes, including the new owner-link tests (previously 50).
- [x] 6.3 Browser check on `/skills/?best=github`, `/skills/`, and `/trending/`: owner links point to GitHub profiles, hover and focus are visible, and the skill card overlay does not swallow owner clicks.
- [x] 6.4 Browser check at 375px on a card and a row: no horizontal overflow from the owner links.

## 7. Close out

- [ ] 7.1 Move `openspec/changes/linkable-owners-and-repos/` to `openspec/changes/archive/` with a date prefix once every task above is complete.
