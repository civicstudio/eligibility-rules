# EligibilityRules.org - Roadmap

What's next, in priority order. Completed work is recorded in [PLAN.md](PLAN.md).

## Now

- [ ] **US16**: Seeker searches services by keyword
  - As a Seeker, I want to search services by keyword, so that I can find programs without browsing the full hierarchy.

## Next

- [ ] **US17**: Seeker browses services by life experience
  - As a Seeker, I want to browse services by life experience (job loss, new baby, etc.), so that I can find help based on my situation rather than program names.
  - Requires: Life Experience entity in data model (many-to-many with Service).
- [ ] **US18**: State expansion — New York, Florida, Illinois
  - As a Seeker, I want services for more states, so that the site is useful beyond California and Texas.
  - Done when: each state has jurisdiction YAML, at least one agency, and at least one service with encoded rules.

## Later

- [ ] **US19**: Provider suggests a program via web form
  - As a Provider, I want to suggest a program via a web form, so that I can contribute without knowing Git or YAML.
- [ ] **US20**: Builder queries services via REST API
  - As a Builder, I want a REST API to query services and rulesets, so that I can integrate without cloning the repository.
