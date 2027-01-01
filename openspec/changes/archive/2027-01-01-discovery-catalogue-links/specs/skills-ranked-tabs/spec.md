## ADDED Requirements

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
