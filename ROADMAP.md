# EligibilityRules.org - Roadmap

What's next, in priority order. Completed work is recorded in [PLAN.md](PLAN.md).

## Now

- [x] **US21**: Provider follows a repeatable method to add or verify a service
  - As a Provider, I want a written method (guide plus starter prompt) for finding official sources, encoding rules and recording what I checked, so that anyone can add or verify a service the same way.
  - Done when: `docs/VERIFYING_SERVICES.md` and a starter prompt exist, and one service has been verified end to end with them.
  - Done 2026-11-30: guide, starter prompt and `verify-service` skill; SNAP verified against 7 U.S.C. 2015 and 7 CFR 273.8–273.9.
- [x] **US22**: Seeker trusts that a service's rules are current
  - As a Seeker, I want each service to show its sources and when it was last checked, so that I can rely on what I read.
  - Done when: all existing services are re-verified against official sources, every rule cites a source, and CI flags services not checked in over a year.
  - Progress: SNAP re-verified (1 of 24). `/rulesets/{id}.json` is now generated from the service YAML for all 24 services (it had been 4 hand-copied files, so 20 service pages linked to a missing file). Services can carry `verification_notes`, shown on the page as "Still being checked".
  - Done 2026-11-30: all 24 services re-verified; every rule cites a source; `npm run check:freshness` runs monthly and on data pull requests and fails past 365 days. Rules that cover only some people now use `applies_when`, with scenario tests in `scripts/test-engine.js`.
- [ ] **US25**: Someone checks the facts automated tools couldn't read
  - As a Provider, I want a list of the unconfirmed facts and where to confirm them, so that a person can close them in one sitting.
  - Done when: each `verification_notes` entry that needs a browser or a phone call (fns.usda.gov, ssa.gov, dhcs.ca.gov, leginfo.legislature.ca.gov, cityofvacaville.gov, Solano County's General Assistance grant) is confirmed or corrected.
  - Progress: Vacaville Municipal Code Chapter 10.48 confirmed by a person on 2026-12-02 (eCode360); the abandoned-vehicle rule now covers other public property and counts past violations, cited or not.
- [ ] **US16**: Seeker searches services by keyword
  - As a Seeker, I want to search services by keyword, so that I can find programs without browsing the full hierarchy.

## Next

- [ ] **US23**: Seeker understands a service and knows what to do next
  - As a Seeker, I want service pages in plain language with a clear next step ("Apply", "Check if you qualify"), so that I can act without decoding program jargon.
  - Done when: service pages pass a plain-language pass, each has a primary action, and the analytics events for those actions fire (only `application_link_click` has fired in the last 90 days).
- [ ] **US26**: Builder gets the right answer for programs with several eligibility groups
  - As a Builder, I want a ruleset to say "qualifies through any one of these groups" (Medicaid: children, pregnant people, parents, adults), so that a person who fits one group isn't failed by another group's limit.
  - Done when: the schema and engine support group alternatives, Medicaid, Medi-Cal and Texas Medicaid use them, and scenario tests cover each group. Today `applies_when` keeps groups apart only when they don't overlap.
- [ ] **US27**: Seeker tries the demo with current rules
  - As a Seeker, I want the demo page to run the published rulesets, so that what I try matches the service pages.
  - Done when: `demo/` loads `/rulesets/{id}.json` and uses `assets/js/validation-engine.js` instead of its own copies of the rules and engine.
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

## Re-check dates

Rules change on these dates; re-verify the listed services soon after.

- [ ] 2026-12-14: HUD Section 214 rule (proof of status, proration) → `section-8`
- [ ] 2027-01-01: Medicaid work requirement for expansion adults → `medicaid`, `medi-cal`, `texas-medicaid`; Medicare noncitizen rule → `medicare`; CalWORKs asset limit rises → `calworks`
- [ ] 2027-01-04: People on Medicare who no longer qualify by status lose coverage → `medicare`
- [ ] 2027-07-01 (no sooner than): Medi-Cal asset limit drops → `medi-cal`
- [ ] 2027-10-01: SNAP asset limits adjust → `snap`, `texas-snap`, `calfresh`
- [ ] Tax year 2026 figures posted by FTB → `cal-eitc`
