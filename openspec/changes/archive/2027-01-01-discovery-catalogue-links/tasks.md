## 1. Implementation

- [x] 1.1 Add `skillHref` to `TrendingRepo` in `website/lib/types.ts`
- [x] 1.2 Fill `skillHref` in `build()` in `website/lib/trending.ts` from skill entries only, and set `null` for candidates
- [x] 1.3 Render the "In catalogue" label as a link to `skillHref` in `website/components/GithubDiscoveryTable.tsx`, with `relative z-10`

## 2. Verification

- [x] 2.1 Run `npm run typecheck` and `npm test` in `website/`
- [x] 2.2 Check `/skills/?best=github` in the browser: catalogue labels link to `/skills/<slug>/`, and "Not in catalogue" is not a link
- [x] 2.3 Check `/trending/` links are unchanged

## 3. Archive

- [x] 3.1 Archive the change with `openspec archive` once all tasks above are complete
