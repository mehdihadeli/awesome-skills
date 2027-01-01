# skills-ranked-tabs Specification

## Purpose

The skills section of the site at `/skills/` offers a Best skills section after Featured skills, with two ranked lists in tabs: skill repositories from the catalogue, ranked like `/repositories/`, and skill repositories discovered on GitHub, with stars and growth like `/trending/`. Each list loads 20 rows at a time. All skills and the `/repositories/` and `/trending/` pages are unchanged.

## Requirements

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
- **THEN** both tabs render their first 15 items without any request to the GitHub API

### Requirement: Accessible tab and paging controls
The tabs SHALL follow the accessible tab pattern, and the load-more control SHALL announce the count of items shown.

#### Scenario: Keyboard tab selection
- **WHEN** a keyboard user moves focus to the tab list and uses the arrow keys
- **THEN** focus moves between the two tabs and the selected tab is activated

#### Scenario: Count announced
- **WHEN** the visible items change after load-more
- **THEN** the count of items shown is announced to assistive technology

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

### Requirement: GitHub discovery includes repositories outside the catalogue
The "GitHub discovery" tab on `/skills/` SHALL list repositories found through GitHub topic searches that are not in the catalogue, together with catalogue skill repositories, using the same growth threshold of at least 10 stars a day and the same growth ordering. Each row SHALL show whether the repository is in the catalogue. Catalogue repositories whose kinds do not include skills SHALL NOT be listed on `/skills/`.

#### Scenario: Candidate outside the catalogue listed
- **WHEN** a visitor opens `/skills/?best=github` and a GitHub candidate that is not in the catalogue grows by 12 stars per day
- **THEN** its row appears in the list with the "Not in catalogue" label and `+12/day`

#### Scenario: Candidate below threshold excluded
- **WHEN** a GitHub candidate grows by fewer than 10 stars per day
- **THEN** it does not appear in the GitHub discovery tab

#### Scenario: Catalogue repository of another kind excluded
- **WHEN** a catalogue repository has kinds that do not include skills
- **THEN** it does not appear in the GitHub discovery tab on `/skills/`

#### Scenario: Trending page unchanged
- **WHEN** a visitor opens `/trending/` after this change
- **THEN** the page shows the same repositories, filters, and ordering as before the change

### Requirement: GitHub discovery catalogue rows link to the skill page
Each catalogue repository row in the "GitHub discovery" tab on `/skills/` SHALL show its "In catalogue" label as a link to the repository's catalogue skill page on this site. The link SHALL use the skill entry, even when the repository's general catalogue link points to another kind. Rows for repositories outside the catalogue SHALL show "Not in catalogue" as plain text with no link.

#### Scenario: Catalogue row links to skill page
- **WHEN** a visitor opens `/skills/?best=github` and a listed repository is in the catalogue with a skill entry at `/skills/<slug>/`
- **THEN** its "In catalogue" label is a link to `/skills/<slug>/`

#### Scenario: Skill link used for a repository that also has tools
- **WHEN** a listed catalogue repository has both a skill entry and a tool entry
- **THEN** its "In catalogue" link points to the skill page, not the tool page

#### Scenario: Outside-catalogue row has no link
- **WHEN** a listed repository is not in the catalogue
- **THEN** its "Not in catalogue" text is not a link

#### Scenario: Trending page links unchanged
- **WHEN** a visitor opens `/trending/` after this change
- **THEN** its repository links are the same as before the change
