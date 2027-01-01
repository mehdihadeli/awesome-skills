## MODIFIED Requirements

### Requirement: Best skills tab ranks catalogue repositories
The "Best skills" tab SHALL list catalogue skill repositories with the same data, weighted rank, GitHub stars sort, and category filters as `/repositories/`, SHALL render them as rows with the `RepositoryTable` table layout and the Growth column, and SHALL use a page size of 15.

#### Scenario: Weighted rank default
- **WHEN** a visitor opens the tab
- **THEN** repositories are ordered by weighted rank, highest first, one repository per row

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

### Requirement: Paging resets on change
When the tab, sort, or category filter of a list changes, the list SHALL return to its first 15 items.

#### Scenario: Sort change resets paging
- **WHEN** a visitor has loaded 45 items and then changes the sort
- **THEN** the list shows the first 15 items of the new order

#### Scenario: Category change resets paging
- **WHEN** a visitor has loaded 30 GitHub discovery items and then selects a category chip
- **THEN** the list shows the first 15 items of the filtered order

#### Scenario: Tab change resets paging
- **WHEN** a visitor has loaded more than 15 items on one tab and then switches tabs and returns
- **THEN** the returning tab shows its first 15 items

### Requirement: GitHub discovery tab sorts by growth or score
The "GitHub discovery" tab SHALL offer two sort options, "Growth" and "Score", SHALL default to "Growth", and SHALL list only repositories whose growth is at least 10 a day.

#### Scenario: Default sort
- **WHEN** a visitor opens the tab
- **THEN** repositories are ordered by growth per day, highest first, then by discovery score, then by stars

#### Scenario: Score sort
- **WHEN** a visitor chooses "Score"
- **THEN** repositories are ordered by discovery score, highest first, then by stars, then by full name

#### Scenario: Load more appends
- **WHEN** a visitor selects "Load 15 more" on the tab
- **THEN** the next 15 rows of the current order are appended without a network request

### Requirement: Static delivery
The skills section SHALL render from committed data at build time and SHALL NOT call the GitHub API from the visitor's browser.

#### Scenario: Offline render
- **WHEN** the site is built and served as static files
- **THEN** both tabs render their first 15 items without any request to the GitHub API

## REMOVED Requirements

### Requirement: Both tabs load 20 items at a time

## ADDED Requirements

### Requirement: Both tabs load 15 items at a time
Each tab SHALL show the first 15 items of its ranked list and SHALL add the next 15 items each time the visitor selects the load-more control.

#### Scenario: First page
- **WHEN** a tab's ranked list has more than 15 items
- **THEN** exactly 15 items are shown and the load-more control reports how many items remain

#### Scenario: Load more
- **WHEN** a visitor selects the load-more control
- **THEN** the next 15 items are appended after the items already shown, without reordering them

#### Scenario: Last page
- **WHEN** fewer than 15 items remain and the visitor selects the load-more control
- **THEN** the remaining items are appended and the load-more control is hidden

#### Scenario: Short list
- **WHEN** a tab's ranked list has 15 or fewer items
- **THEN** all items are shown and no load-more control is displayed

### Requirement: GitHub discovery tab lists rows with category chips
The "GitHub discovery" tab SHALL list repositories as rows, not cards, showing rank, repository name and owner with its categories, stars, and growth. It SHALL show a category chip row with an "All" chip selected by default and one chip per category that appears in the visible list, each with its count.

#### Scenario: Rows instead of cards
- **WHEN** a visitor opens the GitHub discovery tab
- **THEN** each repository appears as one row with its rank, name, categories, stars, and growth

#### Scenario: Category chip row
- **WHEN** a visitor opens the GitHub discovery tab
- **THEN** the "All" chip is selected and each category chip shows how many visible repositories it matches

#### Scenario: Selecting a category
- **WHEN** a visitor selects a category chip
- **THEN** only visible repositories in that category are listed, the count reflects the filtered list, and the sort stays as chosen
