# pages-publish Specification

## Purpose

Defines when the static site is built and deployed to GitHub Pages, so that published pages reflect the site source and the latest committed data without running external data calls during the build.

## Requirements

### Requirement: Publish on site and content changes
The Pages workflow SHALL build and deploy the site when changes to `website/**`, `contents/**`, or the Pages workflow file are pushed to `main`.

#### Scenario: Site source pushed
- **WHEN** a push to `main` changes a file under `website/**`
- **THEN** the workflow builds the site and deploys it to GitHub Pages

#### Scenario: Content pushed
- **WHEN** a push to `main` changes a file under `contents/**`
- **THEN** the workflow builds the site and deploys it to GitHub Pages

### Requirement: Publish after a successful data refresh
The Pages workflow SHALL run after a successful completion of the data refresh workflow on `main`, and SHALL build from the commit that the refresh produced.

#### Scenario: Refresh committed new data
- **WHEN** the data refresh workflow completes successfully on `main`
- **THEN** the Pages workflow builds the site from the tip of the branch that the refresh ran on (`main`), which includes the refresh commit, and deploys it

#### Scenario: Refresh failed
- **WHEN** the data refresh workflow completes with a failure or cancellation
- **THEN** the Pages workflow does not build or deploy from that run

### Requirement: No external data calls during the build
The Pages workflow SHALL NOT fetch GitHub data or regenerate `website/data/`; it SHALL use the data files committed on `main`.

#### Scenario: Pages build runs
- **WHEN** the Pages workflow builds the site
- **THEN** the build reads `website/data/` as committed and makes no data sync call

### Requirement: Manual publish
The Pages workflow SHALL be runnable on demand and SHALL build and deploy the current `main` when started manually.

#### Scenario: Manual run
- **WHEN** a maintainer starts the Pages workflow manually
- **THEN** the workflow builds and deploys the site from the current `main`

### Requirement: Skill validation before deploy
The Pages workflow SHALL run skill validation before building the site, and SHALL NOT deploy when validation fails.

#### Scenario: Validation fails
- **WHEN** the skill validation step fails during a Pages run
- **THEN** the workflow stops before the build and does not deploy
