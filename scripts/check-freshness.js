#!/usr/bin/env node
// Lists every service with when it was last verified and fails if any is
// missing last_verified, was checked more than MAX_AGE_DAYS ago, or has a
// rule without a source_url. See docs/VERIFYING_SERVICES.md ("Re-verifying").

const fs = require('fs');
const path = require('path');
const yaml = require('yaml');

const MAX_AGE_DAYS = Number(process.env.MAX_AGE_DAYS || 365);
const root = path.join(__dirname, '..');
const dataDir = path.join(root, 'data', 'jurisdictions');
const today = process.env.TODAY ? new Date(process.env.TODAY) : new Date();

function serviceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return serviceFiles(full);
    return path.basename(dir) === 'services' && entry.name.endsWith('.yaml') ? [full] : [];
  });
}

function rulesWithoutSource(rules = []) {
  return rules.filter((rule) => !rule.source_url).map((rule) => rule.id);
}

const problems = [];
const rows = [];

for (const file of serviceFiles(dataDir).sort()) {
  const rel = path.relative(root, file);
  const data = yaml.parse(fs.readFileSync(file, 'utf8'));
  const verified = data.last_verified ? new Date(String(data.last_verified)) : null;
  const age = verified ? Math.floor((today - verified) / 86400000) : null;
  const unsourced = rulesWithoutSource(data.ruleset && data.ruleset.rules);
  const notes = (data.verification_notes || []).length;

  rows.push(`${String(data.last_verified || 'never').padEnd(10)}  ${String(age ?? '-').padStart(4)}d  ${notes ? `${notes} open` : '      '}  ${rel}`);

  if (!verified) problems.push(`${rel}: no last_verified date`);
  else if (age > MAX_AGE_DAYS) problems.push(`${rel}: last verified ${data.last_verified}, ${age} days ago (limit ${MAX_AGE_DAYS})`);
  if (unsourced.length) problems.push(`${rel}: rules without source_url: ${unsourced.join(', ')}`);
}

console.log(`Service freshness (limit ${MAX_AGE_DAYS} days, as of ${today.toISOString().slice(0, 10)})\n`);
console.log(rows.join('\n'));

if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems) console.error(`  - ${p}`);
  console.error('\nRe-verify these with docs/VERIFYING_SERVICES.md.');
  process.exit(1);
}
console.log(`\nAll ${rows.length} services verified within ${MAX_AGE_DAYS} days, every rule sourced.`);
