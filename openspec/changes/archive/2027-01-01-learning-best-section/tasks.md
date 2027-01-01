# Tasks

## 1. Ranking and discovery data

- [x] 1.1 Add `learning` to `RANKED_KINDS` in `website/lib/directory-repositories.ts` and update its comment
- [x] 1.2 Add learning discovery topics to `DIRECTORY_DISCOVERY_TOPICS` in `website/lib/trending-filter.mjs`
- [x] 1.3 Extend the `DIRECTORY_DISCOVERY_TOPICS` type in `website/lib/trending-filter.d.mts` with `learning`
- [x] 1.4 Add topic searches for the learning topics to `DISCOVERY_QUERIES` in `website/scripts/sync.mjs`

## 2. Page and components

- [x] 2.1 Show the GitHub discovery list for learning in `website/components/DirectoryIndex.tsx`
- [x] 2.2 Add a learning noun (heading "Courses") in `website/components/BestDirectory.tsx`
- [x] 2.3 Add `learning` to `BestKind` and `LABEL` in `website/components/BestSection.tsx`

## 3. Tests and checks

- [x] 3.1 Add learning cases to `website/tests/trending-filter.test.mjs`
- [x] 3.2 Check in the browser that Hugging Face and Google learning entries are not in the learning Best list
- [x] 3.3 Run `npm run typecheck` and `npm test` in `website/`

## 4. Data and verification

- [x] 4.1 Run `npm run sync` in `website/` and confirm learning repositories appear in `data/github.json`
- [x] 4.2 Restart the dev server and check `/learning/` and `/learning/?best=github` in the browser
- [x] 4.3 Review `website/data/` changes from the sync before reporting
