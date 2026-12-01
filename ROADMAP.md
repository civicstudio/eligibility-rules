# EligibilityRules.org - Roadmap

What's next, in priority order. Completed work is recorded in [PLAN.md](PLAN.md).

## Now

- [x] **US21**: Provider follows a repeatable method to add or verify a service
  - As a Provider, I want a written method (guide plus starter prompt) for finding official sources, encoding rules and recording what I checked, so that anyone can add or verify a service the same way.
  - Done when: `docs/VERIFYING_SERVICES.md` and a starter prompt exist, and one service has been verified end to end with them.
  - Done 2026-11-30: guide, starter prompt and `verify-service` skill; SNAP verified against 7 U.S.C. 2015 and 7 CFR 273.8–273.9.
- [ ] **US22**: Seeker trusts that a service's rules are current
  - As a Seeker, I want each service to show its sources and when it was last checked, so that I can rely on what I read.
  - Done when: all existing services are re-verified against official sources, every rule cites a source, and CI flags services not checked in over a year.
  - Progress: SNAP re-verified (1 of 24). `/rulesets/{id}.json` is now generated from the service YAML for all 24 services (it had been 4 hand-copied files, so 20 service pages linked to a missing file). Services can carry `verification_notes`, shown on the page as "Still being checked".
- [ ] **US16**: Seeker searches services by keyword
  - As a Seeker, I want to search services by keyword, so that I can find programs without browsing the full hierarchy.

## Next

- [ ] **US23**: Seeker understands a service and knows what to do next
  - As a Seeker, I want service pages in plain language with a clear next step ("Apply", "Check if you qualify"), so that I can act without decoding program jargon.
  - Done when: service pages pass a plain-language pass, each has a primary action, and the analytics events for those actions fire (only `application_link_click` has fired in the last 90 days).
- [ ] **US24**: Seeker finds widely used programs beyond the current set
  - As a Seeker, I want common national programs covered (for example unemployment insurance, ACA Marketplace subsidies, Lifeline, Head Start, Pell Grants), so that the site answers more of the questions people actually have.
  - Done when: each new service is added with the US21 method and cites official sources.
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
