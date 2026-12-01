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

## Roadmap

The backlog lives in [ROADMAP.md](ROADMAP.md).
