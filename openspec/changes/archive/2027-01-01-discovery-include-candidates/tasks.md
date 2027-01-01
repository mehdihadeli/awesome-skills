## 1. Implementation

- [x] 1.1 Add `matchesSkillDiscovery` to `website/lib/trending-filter.mjs` and declare it in `website/lib/trending-filter.d.mts`
- [x] 1.2 Use `matchesSkillDiscovery` in `website/app/skills/page.tsx` instead of `matchesTrendingKind`
- [x] 1.3 Update the intro copy in `website/components/GithubDiscoveryTable.tsx`

## 2. Tests

- [x] 2.1 Add tests in `website/tests/trending-filter.test.mjs` for candidates, catalogue repos of other kinds, and unchanged `matchesTrendingKind`

## 3. Verification

- [x] 3.1 Run `npm run typecheck` and `npm test` in `website/`
- [x] 3.2 Check `/skills/?best=github` in the browser: candidates appear with "Not in catalogue", paging shows 12 per load
- [x] 3.3 Check `/trending/` still shows the same list as before

## 4. Archive

- [x] 4.1 Archive the change with `openspec archive` once all tasks above are complete
