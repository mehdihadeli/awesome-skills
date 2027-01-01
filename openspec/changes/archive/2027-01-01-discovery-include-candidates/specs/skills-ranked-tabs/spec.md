## ADDED Requirements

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
