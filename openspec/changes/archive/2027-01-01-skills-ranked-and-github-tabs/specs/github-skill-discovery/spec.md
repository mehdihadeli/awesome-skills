# Spec Delta

## Purpose

Finds skill repositories on GitHub through AI skill topic searches, stores them as a committed snapshot with per-repository star history, and ranks them with one documented score for the "GitHub discovery" tab. Discovered repositories are kept apart from the catalogue and from the trending candidates.

## ADDED Requirements

### Requirement: Discovery uses topic searches with a star floor
The discovery collection SHALL search GitHub repositories by the configured AI skill topics, SHALL include only repositories with at least 50 stars, and SHALL de-duplicate results by full name.

#### Scenario: Topic match found
- **WHEN** a repository carries the topic `agent-skills` and has 120 stars
- **THEN** it is included in the candidate set

#### Scenario: Below star floor
- **WHEN** a repository matches a topic but has 20 stars
- **THEN** it is excluded

#### Scenario: Same repository from two topics
- **WHEN** a repository is returned by two topic searches
- **THEN** it appears once in the candidate set

### Requirement: Exclusions before ranking
The discovery collection SHALL exclude archived repositories, forks, repositories without a description, and repositories already in the catalogue.

#### Scenario: Catalogue repository excluded
- **WHEN** a discovered repository is already a catalogue source
- **THEN** it is not listed on the GitHub discovery tab

#### Scenario: Archived or fork excluded
- **WHEN** a discovered repository is archived or is a fork
- **THEN** it is not listed on the GitHub discovery tab

### Requirement: Discovery snapshot file
The collection SHALL write `website/data/github-skills.json` containing the fetch time, the queries used, and at most 100 ranked repositories with their name, owner, description, topics, stars, forks, language, license, last push time, homepage, URL, score, and star history.

#### Scenario: Snapshot written
- **WHEN** the collection completes successfully
- **THEN** the snapshot file is written with the fetch time and no more than 100 repositories

#### Scenario: Snapshot kept on failure
- **WHEN** GitHub search fails or is rate limited during collection
- **THEN** the previous snapshot is kept unchanged and the failure is reported, and the collection does not write an empty list over existing data

### Requirement: Discovery score orders the list
Each repository SHALL receive a score between 0 and 1 computed as 0.55 times the log-scaled star share, plus 0.30 times a recency factor that halves every 180 days since the last push, plus 0.15 times the share of matched AI skill topics capped at 3. The score SHALL order the list under the Score sort, and SHALL break ties under the Growth sort.

#### Scenario: Star share
- **WHEN** a repository has the most stars in the snapshot
- **THEN** its star share is 1 and it contributes 0.55 to the score

#### Scenario: Recency half-life
- **WHEN** a repository was last pushed 180 days before the fetch time
- **THEN** its recency factor is 0.5

#### Scenario: Topic share capped
- **WHEN** a repository matches 5 AI skill topics
- **THEN** its topic share is 1 and it contributes 0.15 to the score

#### Scenario: Tie order
- **WHEN** two repositories have equal scores
- **THEN** the one with more stars is listed first, then the one whose full name sorts first

### Requirement: Discovery growth uses stored star history
Each repository SHALL keep a `history` of `{ date, stars }` with one entry per sync day, covering the latest 30 days. Growth SHALL be the average stars gained per day over the latest 7 days, computed by the existing `dailyGrowth()` function used by `/trending/`, and SHALL be shown as an em dash when the history is too short. The discovery list SHALL apply the same floor as `/trending/`: only repositories with growth of at least 10 a day are listed, under both sort options.

#### Scenario: First snapshot
- **WHEN** a repository has only one history entry
- **THEN** its growth is shown as an em dash and the repository is not listed

#### Scenario: Growth over a week
- **WHEN** a repository had 1,000 stars seven days ago and has 1,070 stars now
- **THEN** its growth is shown as "+10 a day"

#### Scenario: Below growth floor
- **WHEN** a repository grows by 3 stars a day
- **THEN** it is not listed on the GitHub discovery tab

#### Scenario: History trimmed
- **WHEN** a repository's history has entries older than 30 days
- **THEN** those entries are removed on the next sync

#### Scenario: Same-day rerun
- **WHEN** the sync runs twice on the same day
- **THEN** the repository keeps one history entry for that day, with the latest star count

### Requirement: Discovery runs with the existing data refresh
The collection SHALL run as part of the existing data sync, and SHALL NOT change the candidate set written to `website/data/candidates.json`.

#### Scenario: Candidates file unchanged
- **WHEN** the discovery collection runs
- **THEN** `website/data/candidates.json` is produced exactly as before this change

#### Scenario: Token used when available
- **WHEN** a GitHub token is available to the sync
- **THEN** the collection uses it for its requests

### Requirement: Discovery is shown with its fetch date
The GitHub discovery tab SHALL show the fetch date of the snapshot and SHALL show a stale note when the snapshot is older than 14 days.

#### Scenario: Fresh snapshot
- **WHEN** the snapshot was fetched 3 days ago
- **THEN** the tab shows the fetch date and no stale note

#### Scenario: Stale snapshot
- **WHEN** the snapshot was fetched 20 days ago
- **THEN** the tab shows the fetch date and a note that the list may be out of date

#### Scenario: Empty snapshot
- **WHEN** the snapshot contains no repositories, or none reaches the growth floor
- **THEN** the tab shows an empty state that says which case applies, with a link to the "Best skills" tab
