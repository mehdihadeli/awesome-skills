# Spec Delta

## Purpose

The skills section of the site at `/skills/` offers a Best skills section after Featured skills, with two ranked lists in tabs: skill repositories from the catalogue, ranked like `/repositories/`, and skill repositories discovered on GitHub, with stars and growth like `/trending/`. Each list loads 20 rows at a time. All skills and the `/repositories/` and `/trending/` pages are unchanged.

## ADDED Requirements

### Requirement: Best skills section after Featured skills
The `/skills/` page SHALL show one "Best skills" section after the Featured skills section and before Browse by job. The section SHALL have two tabs, "Best skills" and "GitHub discovery", and SHALL select the tab from the `best` query parameter, where `best=github` selects GitHub discovery and any other or missing value selects Best skills. The All skills section SHALL NOT be part of the new section.

#### Scenario: Placement
- **WHEN** a visitor opens `/skills/`
- **THEN** the Best skills section appears after Featured skills and before Browse by job, and All skills is unchanged

#### Scenario: Default tab
- **WHEN** a visitor opens `/skills/` with no `best` parameter
- **THEN** the "Best skills" tab is selected and its list is shown

#### Scenario: GitHub tab from link
- **WHEN** a visitor opens `/skills/?best=github`
- **THEN** the "GitHub discovery" tab is selected and its list is shown

#### Scenario: Switching tabs
- **WHEN** a visitor selects the other tab
- **THEN** the address updates its `best` parameter, the selected tab is marked as current, and the back button returns to the previous tab

### Requirement: Best skills tab ranks catalogue repositories
The "Best skills" tab SHALL list catalogue skill repositories with the same data, weighted rank, GitHub stars sort, and category filters as `/repositories/`, and SHALL render them with the `RepositoryTable` component at a page size of 20.

#### Scenario: Weighted rank default
- **WHEN** a visitor opens the tab
- **THEN** repositories are ordered by weighted rank, highest first

#### Scenario: Ranking by stars
- **WHEN** a visitor chooses "GitHub stars"
- **THEN** repositories are ordered by GitHub stars, highest first

#### Scenario: Category filter keeps the tab
- **WHEN** a visitor selects a category chip
- **THEN** only repositories in that category are listed with their counts, and the selected tab stays "Best skills"

### Requirement: Both tabs load 20 items at a time
Each tab SHALL show the first 20 items of its ranked list and SHALL add the next 20 items each time the visitor selects the load-more control.

#### Scenario: First page
- **WHEN** a tab's ranked list has more than 20 items
- **THEN** exactly 20 items are shown and the load-more control reports how many items remain

#### Scenario: Load more
- **WHEN** a visitor selects the load-more control
- **THEN** the next 20 items are appended after the items already shown, without reordering them

#### Scenario: Last page
- **WHEN** fewer than 20 items remain and the visitor selects the load-more control
- **THEN** the remaining items are appended and the load-more control is hidden

#### Scenario: Short list
- **WHEN** a tab's ranked list has 20 or fewer items
- **THEN** all items are shown and no load-more control is displayed

### Requirement: Paging resets on change
When the tab, sort, or filter of a list changes, the list SHALL return to its first 20 items.

#### Scenario: Sort change resets paging
- **WHEN** a visitor has loaded 60 items and then changes the sort
- **THEN** the list shows the first 20 items of the new order

#### Scenario: Tab change resets paging
- **WHEN** a visitor has loaded more than 20 items on one tab and then switches tabs and returns
- **THEN** the returning tab shows its first 20 items

### Requirement: GitHub discovery tab sorts by growth or score
The "GitHub discovery" tab SHALL offer two sort options, "Growth" and "Score", SHALL default to "Growth", and SHALL list only repositories whose growth is at least 10 a day.

#### Scenario: Default sort
- **WHEN** a visitor opens the tab
- **THEN** repositories are ordered by growth per day, highest first, then by discovery score, then by stars

#### Scenario: Score sort
- **WHEN** a visitor chooses "Score"
- **THEN** repositories are ordered by discovery score, highest first, then by stars, then by full name

#### Scenario: Load more appends
- **WHEN** a visitor selects "Show 20 more" on the tab
- **THEN** the next 20 rows of the current order are appended without a network request

### Requirement: Other sections and pages are unchanged
The Best skills section SHALL NOT change the All skills list, the Featured skills section, the content, ranking, or data of the `/repositories/` and `/trending/` pages, or the `RepositoryTable` output when no page size is given.

#### Scenario: All skills unchanged
- **WHEN** a visitor uses the All skills list after this change
- **THEN** it shows 12 skills per page and keeps its existing filters and sort parameters

#### Scenario: Featured skills unchanged
- **WHEN** a visitor views the Featured skills section after this change
- **THEN** it shows the same featured skills and load-more behaviour as before the change

#### Scenario: Repositories page unchanged
- **WHEN** a visitor opens `/repositories/` after this change
- **THEN** the page shows the same repositories, sorts, and counts as before the change

#### Scenario: Trending page unchanged
- **WHEN** a visitor opens `/trending/` after this change
- **THEN** the page shows the same trending list and ordering as before the change

### Requirement: Static delivery
The skills section SHALL render from committed data at build time and SHALL NOT call the GitHub API from the visitor's browser.

#### Scenario: Offline render
- **WHEN** the site is built and served as static files
- **THEN** both tabs render their first 20 items without any request to the GitHub API

### Requirement: Accessible tab and paging controls
The tabs SHALL follow the accessible tab pattern, and the load-more control SHALL announce the count of items shown.

#### Scenario: Keyboard tab selection
- **WHEN** a keyboard user moves focus to the tab list and uses the arrow keys
- **THEN** focus moves between the two tabs and the selected tab is activated

#### Scenario: Count announced
- **WHEN** the visible items change after load-more
- **THEN** the count of items shown is announced to assistive technology
