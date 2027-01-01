# data-snapshot-refresh Specification

## Purpose

Keeps the committed GitHub data snapshots in `website/data/` (history and candidates) current without manual runs, so the `/trending` and ranked `/repositories` pages keep their history window and candidate set.

## Requirements

### Requirement: Scheduled and manual refresh
The data refresh workflow SHALL run once per day on a schedule and SHALL be runnable on demand.

#### Scenario: Daily scheduled run
- **WHEN** the configured daily schedule time is reached
- **THEN** the workflow runs the data sync against `main`

#### Scenario: Manual run
- **WHEN** a maintainer starts the workflow manually
- **THEN** the workflow runs the same sync and commit steps as the scheduled run

### Requirement: Commit only changed snapshot data
The refresh workflow SHALL commit only files under `website/data/` and SHALL create a commit only when those files differ from the committed versions.

#### Scenario: Data changed
- **WHEN** the sync produces content that differs from the committed `website/data/` files
- **THEN** the workflow commits those changes to `main` with a commit message identifying the data refresh

#### Scenario: Data unchanged
- **WHEN** the sync produces no differences in `website/data/`
- **THEN** the workflow creates no commit and exits successfully

#### Scenario: Files outside the data directory
- **WHEN** the sync modifies files outside `website/data/`
- **THEN** those files are not staged or committed by the workflow

### Requirement: Validate before committing
The refresh workflow SHALL run the skill validation step before it commits, and SHALL NOT commit when sync or validation fails.

#### Scenario: Sync fails
- **WHEN** the sync step exits with an error
- **THEN** the workflow fails, makes no commit, and leaves the committed snapshots unchanged

#### Scenario: Validation fails
- **WHEN** the validation step exits with an error
- **THEN** the workflow fails and makes no commit

### Requirement: Safe push to main
The refresh workflow SHALL rebase its commit onto the latest `main` before pushing, and SHALL run only one refresh at a time.

#### Scenario: Main advanced during the run
- **WHEN** `main` has new commits when the refresh is ready to push
- **THEN** the workflow rebases its data commit onto the latest `main` and then pushes

#### Scenario: Overlapping runs
- **WHEN** a refresh run is already in progress and another is requested
- **THEN** the second run waits for the first run to finish rather than running concurrently

### Requirement: Snapshot history is preserved across runs
Each committed refresh SHALL build on the previously committed snapshots, so that history accumulates instead of being reset by each run.

#### Scenario: Consecutive daily refreshes
- **WHEN** a refresh runs after a previous committed refresh
- **THEN** the history snapshots from the previous commit remain available to the new run
