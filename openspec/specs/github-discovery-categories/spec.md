# github-discovery-categories Specification

## Purpose

Assigns catalogue categories to GitHub-discovered skill repositories at build time, and lets visitors filter the GitHub discovery tab rows by category chip.

## Requirements

### Requirement: Discovered repositories get categories from topics and description
Each discovered GitHub repository SHALL receive zero or more catalogue category ids by matching a fixed keyword list against its GitHub topics and description, case-insensitively. Categories SHALL be assigned at build time from committed data, with no request to GitHub.

#### Scenario: Topic match
- **WHEN** a repository has the topic `dotnet` and its description mentions no category keyword
- **THEN** the repository receives the `.NET` category id and no other

#### Scenario: Description match
- **WHEN** a repository's description contains a category keyword and its topics match none
- **THEN** the repository receives the category that keyword belongs to

#### Scenario: Several categories
- **WHEN** a repository matches keywords for more than one category
- **THEN** it receives each matching category once, in the catalogue category order

### Requirement: Unmatched repositories appear under All only
A discovered repository that matches no keyword SHALL have no categories, SHALL appear only under the "All" chip, and SHALL NOT be dropped from the list.

#### Scenario: No match
- **WHEN** a repository matches no keyword
- **THEN** it is listed under "All" and under no category chip

### Requirement: Category ids come from the catalogue
Assigned category ids SHALL be the ids defined in `contents/categories.json`, and each assigned category SHALL carry the same name and hue as in that file.

#### Scenario: Consistent names
- **WHEN** a category chip is shown on the GitHub discovery tab
- **THEN** its label and colour match the catalogue category with the same id
