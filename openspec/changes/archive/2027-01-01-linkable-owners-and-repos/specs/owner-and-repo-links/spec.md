## ADDED Requirements

### Requirement: Owner names link to their GitHub profile

Every place that displays a repository owner name in the catalogue SHALL render the name as a link to `https://github.com/{owner}`.

#### Scenario: Best skills card shows a linked owner

- **WHEN** a Best skills repository card is rendered
- **THEN** the owner name in the `by {owner}` line is a link to `https://github.com/{owner}`

#### Scenario: Best skills table shows a linked owner

- **WHEN** a Best skills table row is rendered
- **THEN** the owner name beside the repository name is a link to `https://github.com/{owner}`

#### Scenario: Trending rows and discovery cards show a linked owner

- **WHEN** a Trending table row or a Trending discovery card is rendered
- **THEN** the owner name is a link to `https://github.com/{owner}`

#### Scenario: Skill cards show a linked owner

- **WHEN** a skill card is rendered
- **THEN** the owner name in the card header is a link to `https://github.com/{owner}`

### Requirement: Directory bylines link to the repository owner

A directory item (MCP server, tool, agent, or learning resource) with a repository SHALL render its byline as a link to the GitHub profile of the repository owner. Items without a repository SHALL keep the byline as plain text.

#### Scenario: Directory card byline with a repository

- **WHEN** a directory card is rendered for an item whose `repo` is set
- **THEN** the byline is a link to `https://github.com/{owner}` where `owner` is the part of `repo` before the slash

#### Scenario: Directory detail byline without a homepage

- **WHEN** a directory detail page is rendered for an item whose `repo` is set and whose `homepage` is not set
- **THEN** the author byline links to `https://github.com/{owner}`

#### Scenario: Directory byline without a repository

- **WHEN** a directory item has no `repo`
- **THEN** the byline renders as plain text

### Requirement: Repository rows keep a link to GitHub

Every repository card or row in the Best skills, Trending, and discovery views SHALL keep a visible link to the repository on GitHub, and the repository name SHALL remain a link.

#### Scenario: Best skills card keeps the GitHub link

- **WHEN** a Best skills repository card is rendered
- **THEN** the card contains a link to the repository's GitHub URL labelled `{owner/repo} on GitHub`
