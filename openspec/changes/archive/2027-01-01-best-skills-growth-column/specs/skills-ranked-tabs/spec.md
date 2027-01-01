# Spec Delta

## MODIFIED Requirements

### Requirement: Best skills tab ranks catalogue repositories
The "Best skills" tab SHALL list catalogue skill repositories with the same data, sorts, and category filters as `/repositories/`, and SHALL show a Growth column with each repository's average stars gained per day.

#### Scenario: Weighted rank default
- **WHEN** a visitor opens the tab
- **THEN** repositories are ordered by weighted rank, highest first

#### Scenario: Ranking by stars
- **WHEN** a visitor chooses "GitHub stars"
- **THEN** repositories are ordered by GitHub stars, highest first

#### Scenario: Category filter keeps the tab
- **WHEN** a visitor selects a category chip
- **THEN** only repositories in that category are listed with their counts, and the selected tab stays "Best skills"

#### Scenario: Growth shown per repository
- **WHEN** a visitor opens the tab and a repository has growth of 42 stars per day
- **THEN** its row shows `+42 a day` in the Growth column

#### Scenario: Growth unknown
- **WHEN** a repository has fewer than two snapshots in the star history
- **THEN** its row shows an em dash in the Growth column and the row is still listed

#### Scenario: Growth does not filter
- **WHEN** a repository grows by fewer than 10 stars per day
- **THEN** its row is still listed in the Best skills tab with its growth value

#### Scenario: Repositories page has no growth column
- **WHEN** a visitor opens `/repositories/`
- **THEN** the table has the same columns as before the change and no Growth column
