# Spec Delta

## ADDED Requirements

### Requirement: GitHub discovery history may be seeded from candidate history
The committed GitHub discovery snapshot SHALL be backfilled from the star history already recorded for the same repositories in the committed candidate snapshot, so that discovery growth can be shown before the daily refresh has accumulated two or more days. The backfill SHALL use only recorded star counts, SHALL NOT write simulated or estimated values, SHALL keep existing discovery history entries when a date is present in both, and SHALL keep only the last 30 days.

#### Scenario: Seeding adds missing dates for shared repositories
- **WHEN** a discovery repository also appears in the candidate snapshot with recorded star counts for dates the discovery history lacks
- **THEN** the backfill adds those dates and counts to that repository's discovery history in ascending date order

#### Scenario: Existing discovery entries are kept
- **WHEN** a date exists in both the discovery history and the candidate history for the same repository
- **THEN** the backfill keeps the discovery history value for that date

#### Scenario: Repositories without candidate history are unchanged
- **WHEN** a discovery repository does not appear in the candidate snapshot
- **THEN** the backfill leaves its discovery history unchanged

#### Scenario: Entries outside the history window are dropped
- **WHEN** candidate history contains dates older than 30 days before the snapshot date
- **THEN** the backfill does not add those dates to the discovery history
