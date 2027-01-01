# Tasks

## 1. Refresh data workflow

- [x] 1.1 Create `.github/workflows/refresh-data.yml` with `name: Refresh GitHub data`, a `schedule` of `"0 6 * * *"`, `workflow_dispatch`, top-level `permissions: contents: write`, and `concurrency` group `refresh-data` with `cancel-in-progress: false`; verify by reading the file that the name and triggers match the specs and design D1
- [x] 1.2 Add the steps in order (checkout, Node 22 with npm cache for `website/package-lock.json`, `npm ci`, `npm run sync` with `GITHUB_TOKEN`, `npm run validate`) and set `defaults.run.working-directory: website`; verify every script exists in `website/package.json`
- [x] 1.3 Add the commit step with `working-directory: ${{ github.workspace }}`: bot identity, `git add website/data` only, skip when nothing is staged, commit message `Refresh GitHub data`, `git pull --rebase origin main`, `git push origin HEAD:main`; verify by reading the step that no other path is staged

## 2. Pages workflow

- [x] 2.1 Remove the `schedule` trigger and the "Refresh GitHub data" step from `.github/workflows/pages.yml`; verify with a search that `npm run sync` and `schedule:` no longer appear in that file
- [x] 2.2 Add the `workflow_run` trigger (`workflows: ["Refresh GitHub data"]`, `types: [completed]`, `branches: [main]`) and the `build` job condition that requires success for `workflow_run`; verify the workflow name matches the refresh workflow name exactly
- [x] 2.3 Set the build checkout `ref` to `${{ github.event.workflow_run.head_branch || github.ref }}` and keep the `push`, `workflow_dispatch`, and deploy job unchanged; verify by reading the file that `head_sha` is not used

## 3. Local verification

- [x] 3.1 Parse both workflow files as YAML with a non-piped Node command and confirm they load without errors
- [x] 3.2 Run `npm run validate` in `website/` and confirm it exits 0

## Workflow follow-up

- After merge, start "Refresh GitHub data" with `workflow_dispatch` and confirm a data commit lands on `main`, or no commit when nothing changed.
- Confirm "Publish website to GitHub Pages" starts from the `workflow_run` event and deploys.
- Confirm branch protection on `main` allows the Actions bot push (design open question). If not, record the chosen bypass or token approach before relying on the schedule.
