# Proposal

## Why

The `/trending` and ranked `/repositories` pages read `website/data/history.json` and `website/data/candidates.json`. The daily sync writes these files only inside the Pages build job, and nothing commits them. Snapshots are therefore lost after each run, history is sparse, and the 60-day history window and 21-day candidate window decay without manual work. Refreshing data and publishing the site also share one workflow, so a failed GitHub API call blocks the site build.

## What Changes

- Add a separate scheduled workflow that runs the data sync, validates the output, commits changes under `website/data/` to `main`, and skips the commit when nothing changed.
- Remove the daily `schedule` trigger and the "Refresh GitHub data" step from the Pages workflow.
- Make the Pages workflow run after a successful data refresh (`workflow_run`), and build from the commit that the refresh pushed.
- Keep the Pages workflow triggers for `push` on `website/**` and `contents/**`, and keep `workflow_dispatch`.
- The Pages workflow still builds and deploys from whatever `website/data/` is committed on `main`.

## Capabilities

### New Capabilities

- `data-snapshot-refresh`: Scheduled and manual refresh of the committed GitHub data snapshots in `website/data/` (history and candidates), including commit-back to `main` only when the data changes.
- `pages-publish`: Build and deploy of the static site to GitHub Pages on pushes to site or content sources and after a successful data refresh.

### Modified Capabilities

None. No existing specs in `openspec/specs/`.

## Impact

- `.github/workflows/refresh-data.yml` (new): schedule, `workflow_dispatch`, `contents: write`, bot commit and push.
- `.github/workflows/pages.yml`: trigger and step changes, `workflow_run` gate on success, checkout of the refresh commit SHA.
- `website/scripts/sync.mjs`, `website/lib/trending.ts`: unchanged.
- Git history gains a daily bot commit touching only `website/data/`. Commits pushed with `GITHUB_TOKEN` do not start `push` workflows, so the Pages rebuild after a data commit must come from `workflow_run`.
- Requires the repository Actions setting that lets `GITHUB_TOKEN` write contents (the workflow declares `contents: write`).
