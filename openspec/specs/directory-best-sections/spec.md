# directory-best-sections Specification

## Purpose

The MCP servers (`/mcp/`), tools (`/tools/`) and agents (`/agents/`) pages show a Best section after Featured and before Browse by category. It ranks the catalogue repositories of that kind, in the same way as the repositories page, and lists 12 at a time. A GitHub discovery tab beside it lists trending repositories of that kind, as the skills page does. The learning page, and all skills, repositories and trending pages, are unchanged.

## Requirements

### Requirement: Best section after Featured on MCP, tools and agents pages
The `/mcp/`, `/tools/`, `/agents/` and `/learning/` pages SHALL show one "Best" section titled with the kind's plural name after the Featured section and before Browse by category.

#### Scenario: Placement on MCP servers
- **WHEN** a visitor opens `/mcp/`
- **THEN** a "Best MCP servers" section appears after Featured and before Browse by category

#### Scenario: Placement on tools
- **WHEN** a visitor opens `/tools/`
- **THEN** a "Best tools" section appears after Featured and before Browse by category

#### Scenario: Placement on agents
- **WHEN** a visitor opens `/agents/`
- **THEN** a "Best agents" section appears after Featured and before Browse by category

#### Scenario: Placement on learning
- **WHEN** a visitor opens `/learning/`
- **THEN** a "Best resources" section appears after Featured and before Browse by category

#### Scenario: No section without repositories
- **WHEN** a directory kind has no catalogue entries with a GitHub repository
- **THEN** no Best section appears for that kind

### Requirement: Best section ranks catalogue repositories
The Best section SHALL list catalogue repositories of that kind, one row per repository, ordered by weighted rank by default, and SHALL offer the GitHub stars sort and the category filter of the repositories page.

#### Scenario: Weighted rank default
- **WHEN** a visitor opens `/tools/`
- **THEN** the Best tools cards are ordered by weighted rank, highest first

#### Scenario: Ranking by stars
- **WHEN** a visitor chooses "GitHub stars"
- **THEN** the repositories are ordered by GitHub stars, highest first

#### Scenario: Category filter
- **WHEN** a visitor selects a category
- **THEN** only repositories with an entry in that category are listed

#### Scenario: Entry count
- **WHEN** a repository has more than one catalogue entry of that kind
- **THEN** its card shows how many entries the catalogue holds

#### Scenario: No growth column on the repositories tab
- **WHEN** a visitor opens the Best tab
- **THEN** no growth value is shown on any card

### Requirement: GitHub discovery tab beside Best
The Best section on `/mcp/`, `/tools/`, `/agents/` and `/learning/` SHALL have a "GitHub discovery" tab, as on `/skills/`. The tab SHALL list trending repositories of that kind ranked by average stars gained per day, with a minimum of +10 a day, and SHALL show 12 at a time with a load-more control.

#### Scenario: Tab switch
- **WHEN** a visitor selects "GitHub discovery"
- **THEN** the panel shows the discovery cards and the address contains `best=github`

#### Scenario: Candidates for MCP
- **WHEN** the MCP servers discovery list is built
- **THEN** it includes catalogue repositories with the mcp kind and outside-catalogue repositories whose GitHub topics match the MCP topics

#### Scenario: Candidates for tools
- **WHEN** the tools discovery list is built
- **THEN** it includes catalogue repositories with the tools kind and outside-catalogue repositories whose GitHub topics match the tools topics

#### Scenario: Candidates for agents
- **WHEN** the agents discovery list is built
- **THEN** it includes catalogue repositories with the agents kind and outside-catalogue repositories whose GitHub topics match the agents topics

#### Scenario: Candidates for learning
- **WHEN** the learning discovery list is built
- **THEN** it includes catalogue repositories with the learning kind and outside-catalogue repositories whose GitHub topics match the learning topics

#### Scenario: Catalogue link per kind
- **WHEN** a discovery card is for a catalogue repository
- **THEN** its "In catalogue" link points to the entry of that kind on the same page family, for example `/mcp/<slug>/` on the MCP page

#### Scenario: Empty discovery
- **WHEN** no repository of that kind reaches +10 a day
- **THEN** the tab shows an empty state with a link back to the Best tab

#### Scenario: Skills discovery unchanged
- **WHEN** a visitor opens `/skills/`
- **THEN** the GitHub discovery list is the same as before this change

### Requirement: Best section pages its list
The Best section SHALL show 12 repositories first, and the list SHALL return to its first 12 when the sort or category filter changes.

#### Scenario: Show first page
- **WHEN** a kind has more than 12 repositories
- **THEN** the first 12 are shown with a count of the total

### Requirement: Existing pages keep their behaviour
The `/skills/`, `/repositories/` and `/trending/` pages SHALL render the same columns, counts and links as before this change.

#### Scenario: Repositories page unchanged
- **WHEN** a visitor opens `/repositories/`
- **THEN** the table shows skill counts and the same columns as before

### Requirement: Learning Best entries link to GitHub repositories only
The learning Best section SHALL list one row per GitHub repository named in the `docs` field of learning entries. Learning entries whose `docs` link is not a GitHub repository SHALL NOT appear in the Best section but SHALL remain in Browse by category.

#### Scenario: Hugging Face entry excluded from Best
- **WHEN** a visitor opens the Best tab on `/learning/`
- **THEN** no card links to a Hugging Face or Google Developers page as its repository

#### Scenario: GitHub learning repository listed
- **WHEN** a learning entry's `docs` link points to a GitHub repository with stars
- **THEN** that repository appears as a Best learning card with its entry count

### Requirement: Sync searches learning discovery topics
The sync SHALL search GitHub for repositories with the learning discovery topics so that outside-catalogue candidates can appear in the learning discovery list.

#### Scenario: Learning topic searches
- **WHEN** `npm run sync` refreshes discovery candidates
- **THEN** it runs a topic search for each learning discovery topic with more than 50 stars, in addition to the existing searches
