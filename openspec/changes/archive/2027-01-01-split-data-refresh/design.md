# Design

## Context

The site build in `.github/workflows/pages.yml` runs `npm run sync` on a daily schedule before `npm run build`. `sync` writes `website/data/` (`github.json`, `history.json`, `candidates.json`, `skill-bundles/`) to the runner disk only. The job uploads the built site and nothing is committed, so each run starts from the last committed history and the pruning windows in `sync.mjs` (60-day history, 21-day candidate age) are never persisted. The `/trending` and ranked `/repositories` pages depend on that history. See proposal.md for motivation.

GitHub does not start new workflow runs for pushes made with `GITHUB_TOKEN`, except `workflow_dispatch` and `repository_dispatch`. A data commit made by the refresh job therefore will not fire the Pages workflow's `push` trigger. The Pages workflow must chain from the refresh workflow with `workflow_run`.

## Goals / Non-Goals

**Goals:**

- One workflow owns external data calls and commit-back to `main`.
- One workflow owns the site build and deploy, and makes no external data calls.
- A failed refresh does not publish, and a failed build does not roll back the committed data.

**Non-Goals:**

- Changing what `sync.mjs` computes or its retention windows.
- Changing the site pages, `trending.ts`, or the mockups.
- Adding a personal access token or GitHub App. The default `GITHUB_TOKEN` is used.

## Decisions

### D1: Separate refresh workflow file

Add `.github/workflows/refresh-data.yml` with `name: Refresh GitHub data`, triggers `schedule` (`"0 6 * * *"`, unchanged) and `workflow_dispatch`, top-level `permissions: contents: write`, and `concurrency: group: refresh-data` with `cancel-in-progress: false` so that an in-flight commit is not cut short.

Alternative considered: add a commit step to `pages.yml`. Rejected because the deploy pipeline would then push to `main` and couple publishing to data commits.

### D2: Chain the Pages build with workflow_run

In `pages.yml`, remove the `schedule` trigger and the "Refresh GitHub data" step. Add:

```yaml
workflow_run:
  workflows: ["Refresh GitHub data"]
  types: [completed]
  branches: [main]
```

The `build` job gets `if: github.event_name != 'workflow_run' || github.event.workflow_run.conclusion == 'success'`.

Alternative considered: `repository_dispatch` from the refresh job. Rejected because it needs a token with broader rights, while `workflow_run` works with the default token.

### D3: Checkout ref for the workflow_run build

Use `ref: ${{ github.event.workflow_run.head_branch || github.ref }}` in the Pages checkout. Do not use `workflow_run.head_sha`. That SHA is the commit the refresh run started from, which is before its data commit, so the site would build without the new data. Checking out the branch tip picks up the bot commit and any newer push.

This corrects an earlier plan that used `head_sha`.

### D4: Commit only after validation, under data path only

Order of steps in `refresh-data.yml`:

0. Job-level guard `if: github.ref == 'refs/heads/main'`, so a manual run from another branch cannot push its data to `main`.
1. Checkout (default branch).
2. Setup Node 22 with npm cache keyed to `website/package-lock.json`.
3. `npm ci` (in `website/`).
4. `npm run sync` with `GITHUB_TOKEN`.
5. `npm run validate`.
6. Commit step with `working-directory: ${{ github.workspace }}`, because `defaults.run.working-directory` is `website`:
   - set the `github-actions[bot]` identity;
   - `git add website/data`;
   - `git diff --cached --quiet && exit 0` to skip an empty commit;
   - `git commit -m "Refresh GitHub data"`;
   - `git pull --rebase origin main`;
   - `git push origin HEAD:main`.

`git add` is limited to `website/data` so that other files written by sync are never committed.

### D5: Pages keeps validation

`npm run validate` stays in the Pages build, because content changes under `contents/**` trigger that workflow directly and do not go through the refresh job.

## Risks / Trade-offs

- [Branch protection on `main` blocks the bot push] → Verify on the first manual `workflow_dispatch` run. If protected, allow the Actions bot to bypass, or switch to a GitHub App token. Record whichever is chosen.
- [Public-repo scheduled workflows are disabled after 60 days without repository activity] → Daily bot commits are expected to count as activity. This is not verified here. Check the workflow's status periodically, and use `workflow_dispatch` to restart it if it is disabled.
- [Rebase conflict in `website/data` if someone pushes data at the same time] → The push step fails loudly. Re-run the workflow. Snapshot files are regenerated, so a re-run is safe.
- [Daily commits grow the repository] → `history.json` is pruned to 60 days, so size is bounded. Monitor the size of `website/data` after the first week.
- [workflow_run fires only for workflows on the default branch] → Both workflow files live on `main`, so this holds.
- [The Pages build reads the latest `main`, which can include a newer push than the refresh] → Acceptable. The newer push has its own Pages run; `concurrency: pages` cancels the older one.

## Migration Plan

1. Merge both workflow changes.
2. Run "Refresh GitHub data" once with `workflow_dispatch`. Confirm a data commit appears on `main` (or no commit, if nothing changed).
3. Confirm "Publish website to GitHub Pages" starts via `workflow_run` and deploys.
4. Confirm the next scheduled run commits on a later day, and that history grows.

Rollback: restore the `schedule` trigger and the "Refresh GitHub data" step in `pages.yml`, and delete `refresh-data.yml`. Committed data files remain valid.

## Open Questions

None that change the specs or task breakdown. Branch protection is checked at step 2 of the migration plan.
