---
name: verify-service
description: Add a public program to EligibilityRules.org or re-verify an existing one against official sources (statute, regulation, yearly notices, agency pages), with per-rule citations, plain-language descriptions and recorded open questions. Use when asked to add, verify, update or fact-check a service or its eligibility rules.
---

# Verify a service

The method lives in `docs/VERIFYING_SERVICES.md`; read it first and follow it.
It is the same method people follow by hand, so the result stays reviewable by anyone.

## Steps

1. Find the service file under `data/jurisdictions/**/services/`, or decide where a new one belongs (federal, state, county or city directory).
2. Collect sources, highest rank first:
   - federal statute: `https://www.govinfo.gov/link/uscode/<title>/<section>?link-type=html`
   - federal regulation: `curl --compressed "https://www.ecfr.gov/api/versioner/v1/full/<YYYY-MM-DD>/title-<n>.xml?part=<p>&section=<s>"` (use a date at or before eCFR's `up_to_date_as_of`, from `https://www.ecfr.gov/api/versioner/v1/titles.json`)
   - the yearly figures notice, state manual or agency page
3. Read each one. If a site answers 401, 403 or 429, don't retry it and don't route around it. Try an official mirror, or ask the user to paste the page.
4. Compare each rule in the file against the sources. Where the statute and regulation disagree, follow the statute and note it.
5. Edit the YAML:
   - give each rule a `source_url`;
   - write plain-language `label` and `description`, one sentence per line;
   - set `effective_date` and `last_verified`;
   - list in `verification_notes` everything unconfirmed, saying where to check it.
6. Run `npm test` (schema validation plus engine scenario tests) and `npm run check:freshness`. If the layout or plugin changed, also run `npm run build:css && bundle exec jekyll build -d <scratch dir>`.
7. Report each changed rule (old → new, source), every source read or unreachable, and what is still open.

## Don't

- Fill a figure from memory, however sure you are. A secondary source's figure goes in only when the old value is clearly out of date, and always with a `verification_notes` entry naming it.
- Drop a `verification_notes` entry unless you confirmed it from an official source.
