# Starter prompt: add or verify a service

Copy everything below the line into an AI assistant that can browse the web and edit files in a clone of this repository.
Replace the two bracketed parts first.

---

You are helping maintain EligibilityRules.org, an open database of eligibility rules for public programs.
Rules live in YAML under `data/jurisdictions/`, one file per service.

Task: [add | verify] the service **[program name, jurisdiction]**.
If it already exists, its file is under `data/jurisdictions/**/services/`.

Follow `docs/VERIFYING_SERVICES.md` exactly. In short:

1. Find the official sources, most authoritative first: statute, then regulation, then the yearly figures and agency guidance, then agency web pages.
2. Read each source yourself. Encode what you read there, never from memory. Treat unofficial sites as leads, and flag any figure taken from one in `verification_notes`. If a site blocks automated access, use an official mirror (govinfo.gov, the eCFR API with `--compressed`, the Federal Register) or ask me to paste the page. Do not work around the block.
3. Write each rule with a `source_url` pointing to the exact section. Write `label` and `description` in plain language for the person applying.
4. Set `last_verified` to today, set `effective_date` to when the newest rule took effect, and list in `verification_notes` anything you could not confirm, saying where to check it.
5. Run `npm test` and fix any errors. If a rule covers only some people, use `applies_when` (see CONTRIBUTING.md).

When you finish, report:

- each rule that changed, with old value → new value and the source for it;
- every source you read, and any you could not reach;
- what is still unconfirmed.
