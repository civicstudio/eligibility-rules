# EligibilityRules.org - Product Backlog

Prioritized work items traced to [User Stories](docs/USER_STORIES.md) and [Personas](docs/PERSONAS.md).

## Completed

- [x] **US11**: Seeker sees project landing page
- [x] **US1**: Seeker browses services by jurisdiction
- [x] **US3**: Seeker filters services by category
- [x] **US2**: Seeker views service eligibility rules
- [x] **US7**: Builder validates YAML against schema
- [x] **US12**: Site generates pages from YAML data
- [x] **US13**: Ruleset viewer displays rules visually
- [x] **US4**: Seeker screens eligibility (demo page)
- [x] **US6**: Builder evaluates rules with the validation engine
- [x] **US10**: Provider views contribution guidelines
- [x] **US5**: Builder fetches ruleset as JSON
  - Fixed: rulesets were generating as `.json.html`; added explicit permalinks to output `.json`.
- [x] **US14**: Analytics track persona engagement
  - 7 custom GA4 events instrumented in `_includes/analytics.html`. See `docs/ANALYTICS.md`.
- [x] **US8**: Provider edits a service on GitHub
  - Links point to `https://github.com/civicstudio/eligibility-rules/edit/main/{data_path}` on all service pages.
- [x] **US9**: Provider adds a new service
  - `npm run validate` (schema validation via `scripts/validate-schemas.js`) in CI pipeline.
- [x] **US15**: State expansion — Texas
  - Added jurisdiction, 2 agencies (HHSC, TWC), 4 services (SNAP, Medicaid, TANF, CHIP) with encoded rulesets.

## Backlog

### Now

- [ ] **US16**: Seeker searches services by keyword
  - As a Seeker, I want to search services by keyword, so that I can find programs without browsing the full hierarchy.

### Next

- [ ] **US17**: Seeker browses services by life experience
  - As a Seeker, I want to browse services by life experience (job loss, new baby, etc.), so that I can find help based on my situation rather than program names.
  - Requires: Life Experience entity in data model (many-to-many with Service).
- [ ] **US18**: State expansion — New York, Florida, Illinois
  - As a Seeker, I want services for more states, so that the site is useful beyond California and Texas.
  - Done when: each state has jurisdiction YAML, at least one agency, and at least one service with encoded rules.

### Later

- [ ] **US19**: Provider suggests a program via web form
  - As a Provider, I want to suggest a program via a web form, so that I can contribute without knowing Git or YAML.
- [ ] **US20**: Builder queries services via REST API
  - As a Builder, I want a REST API to query services and rulesets, so that I can integrate without cloning the repository.
