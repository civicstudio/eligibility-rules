# Adding and verifying a service

This is the method for putting a public program into EligibilityRules.org, or checking one that is already here.
Anyone can follow it, by hand or with an AI assistant.
To hand the work to an assistant, use the [starter prompt](prompts/verify-service.md); in Claude Code, run the `verify-service` skill.

A service is verified when every rule matches an official source you actually read, each rule links to that source, and anything you could not confirm is written down in `verification_notes`.

## 1. Find the sources, most authoritative first

Rules come from a chain of documents.
Read down the chain until you reach the rule, and cite the highest one that states it.

| Rank | Source | Where to read it |
|------|--------|------------------|
| 1 | Statute (the law) | U.S. Code at [govinfo.gov](https://www.govinfo.gov/app/collection/uscode) (`https://www.govinfo.gov/link/uscode/<title>/<section>?link-type=html`) or the state's code |
| 2 | Regulation | [eCFR](https://www.ecfr.gov/) for federal rules; the state's administrative code |
| 3 | Yearly figures and agency guidance | Cost-of-living memos, poverty guidelines, state policy manuals and letters to counties |
| 4 | Agency web pages | The program's eligibility page |

Things to watch for:

- **Laws change before regulations do.** After a new law passes, the regulation can show the old rule for months. Example: after Pub. L. 119-21 (July 4, 2025), 7 U.S.C. 2015(o) raised the SNAP time-limit age to 65, but 7 CFR 273.24 still said 55. When they disagree, the statute wins; say so in `verification_notes`.
- **Dollar figures move every year.** Asset limits, income tables and benefit amounts are often set by formula in the regulation and published each fiscal year. Encode the current year's figure, set `effective_date`, and cite the notice that sets it.
- **State programs follow federal floors.** For a state version of a federal program (CalFresh, Texas SNAP), start from the federal rules, then record only what the state changes, citing the state's manual.

## 2. Read the source itself

- Encode what you read on the page you cite. Never fill a figure from memory. A figure from a news story or benefits site is a lead, not a source; it goes in only as described in the next point.
- Some agency sites refuse automated requests (fns.usda.gov and congress.gov answer 403). Don't work around the block. Use an official mirror that allows access (govinfo.gov, the eCFR API, the Federal Register), or ask a person to open the page in a browser and paste the text.
- The eCFR API needs compression turned on: `curl --compressed "https://www.ecfr.gov/api/versioner/v1/full/<date>/title-7.xml?part=273&section=273.8"`.
- If you still can't read it, don't guess. Keep the last value, or, if that value is clearly out of date, use the figure reported by a reliable secondary source. Either way, add a note saying the figure is unconfirmed, where it came from, and where to confirm it.

## 3. Encode the rules

Follow the YAML format and operators in [CONTRIBUTING.md](../CONTRIBUTING.md).

- One rule per requirement. Give each a `source_url` that points as close to the exact paragraph as the site allows (eCFR supports `#p-273.9(a)(1)`).
- Reuse keys from the common keys table in CONTRIBUTING.md. When you need a new key, name it for the fact a person knows about themselves (`has_child_under_14`, not `abawd_exempt`).
- Write `label` and `description` for the person applying, in plain language:
  - Use "you" and "your household".
  - Keep sentences short. Use one sentence per line in the YAML, for clean diffs.
  - Say what counts and what doesn't ("Your home and most retirement savings do not count").
  - Name exceptions where they apply, instead of leaving people to infer them.
  - Leave out the legal citations; the `source_url` carries them.
- When a rule covers only some people (an age range, children, pregnant people), put who it covers in `applies_when`, and put exceptions in `any_of`. See "Which one to use" in CONTRIBUTING.md.
- Set `effective_date` on the ruleset to the date the newest encoded rule took effect.

## 4. Record what you checked

- `source_urls`: every source you relied on, highest rank first.
- `last_verified`: the date you did this check. This is different from `effective_date`, which is when the rules took effect.
- `verification_notes`: anything not confirmed from an official source, or where sources disagree. Write each note so the next person knows exactly what to check and where. These notes appear on the service page under "Still being checked".

## 5. Check and submit

```bash
npm test
npm run check:freshness
npm run build:css && bundle exec jekyll build
```

Open the service page and read it as someone applying would.
Then open a pull request that lists:

- what changed and why, rule by rule;
- the sources you read;
- what is still unconfirmed.

## Re-verifying

Rules drift, so every service should be checked again at least once a year, and soon after:

- a new law affecting the program;
- the start of a federal fiscal year (October 1), when many dollar figures change;
- a state's new budget year.

Re-verifying follows the same steps.
Update `last_verified` even when nothing changed, because confirming a rule still holds is part of the record.
