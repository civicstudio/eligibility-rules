#!/usr/bin/env node
// Scenario tests: real rulesets from data/ run through the browser engine.
// Each case names the rule it exercises and the outcome the policy requires.

const fs = require('fs');
const path = require('path');
const assert = require('assert');
const yaml = require('yaml');
const { ValidationEngine } = require('../assets/js/validation-engine.js');

const root = path.join(__dirname, '..');
const engine = new ValidationEngine({ logEvents: false });

function ruleset(rel) {
  return yaml.parse(fs.readFileSync(path.join(root, 'data/jurisdictions', rel), 'utf8')).ruleset;
}

function outcome(rs, ruleId, attrs) {
  const r = engine.validate({ ...rs, rules: rs.rules.filter((x) => x.id === ruleId) }, attrs);
  if (r.failed.length) return 'fail';
  if (r.not_applicable.length) return 'not_applicable';
  if (r.skipped.length) return 'unknown';
  return 'pass';
}

const cases = [];
const test = (name, fn) => cases.push([name, fn]);

const snapLike = {
  'SNAP': 'federal/services/snap.yaml',
  'Texas SNAP': 'states/texas/services/texas-snap.yaml',
  'CalFresh': 'states/california/services/calfresh.yaml'
};
const nobody = { has_disability: false, has_child_under_14: false, is_pregnant: false, is_american_indian: false, county_abawd_waiver: false };

for (const [name, file] of Object.entries(snapLike)) {
  const rs = ruleset(file);
  test(`${name}: work rule doesn't apply at 70`, () =>
    assert.strictEqual(outcome(rs, 'work-requirements', { ...nobody, age: 70, work_hours_per_week: 0 }), 'not_applicable'));
  test(`${name}: work rule doesn't apply at 17`, () =>
    assert.strictEqual(outcome(rs, 'work-requirements', { ...nobody, age: 17, work_hours_per_week: 0 }), 'not_applicable'));
  test(`${name}: 30, not working, no exception -> fails`, () =>
    assert.strictEqual(outcome(rs, 'work-requirements', { ...nobody, age: 30, work_hours_per_week: 0 }), 'fail'));
  test(`${name}: 30, working 20 hours -> passes`, () =>
    assert.strictEqual(outcome(rs, 'work-requirements', { ...nobody, age: 30, work_hours_per_week: 20 }), 'pass'));
  test(`${name}: 30, pregnant, not working -> passes by exception`, () =>
    assert.strictEqual(outcome(rs, 'work-requirements', { ...nobody, age: 30, work_hours_per_week: 0, is_pregnant: true }), 'pass'));
  test(`${name}: 64, caring for a child under 14 -> passes by exception`, () =>
    assert.strictEqual(outcome(rs, 'work-requirements', { ...nobody, age: 64, work_hours_per_week: 0, has_child_under_14: true }), 'pass'));
  test(`${name}: age unknown -> undecided, not failed`, () =>
    assert.strictEqual(outcome(rs, 'work-requirements', { ...nobody, work_hours_per_week: 0 }), 'unknown'));
}

const txm = ruleset('states/texas/services/texas-medicaid.yaml');
test('Texas Medicaid: adult at 50% FPL is not held to the children\'s limit', () =>
  assert.strictEqual(outcome(txm, 'income-children', { age: 40, is_pregnant: false, household_income_fpl: 50 }), 'not_applicable'));
test('Texas Medicaid: child at 120% FPL passes the children\'s limit', () =>
  assert.strictEqual(outcome(txm, 'income-children', { age: 10, is_pregnant: false, household_income_fpl: 120 }), 'pass'));
test('Texas Medicaid: child at 150% FPL fails the children\'s limit', () =>
  assert.strictEqual(outcome(txm, 'income-children', { age: 10, is_pregnant: false, household_income_fpl: 150 }), 'fail'));
test('Texas Medicaid: pregnant woman at 190% FPL passes the pregnancy limit', () =>
  assert.strictEqual(outcome(txm, 'income-pregnant', { age: 28, is_pregnant: true, household_income_fpl: 190 }), 'pass'));
test('Texas Medicaid: the parent limit doesn\'t apply to a child', () =>
  assert.strictEqual(outcome(txm, 'income-parents', { age: 10, is_parent_caretaker: false, is_pregnant: false, household_income: 5000 }), 'not_applicable'));
test('Texas Medicaid: a pregnant parent isn\'t held to the parent limit', () =>
  assert.strictEqual(outcome(txm, 'income-parents', { age: 28, is_parent_caretaker: true, is_pregnant: true, household_income: 2000 }), 'not_applicable'));

const meals = ruleset('states/california/counties/solano/cities/vacaville/services/senior-services.yaml');
test('Vacaville meals: age 60 rule only applies to people asking for lunches', () =>
  assert.strictEqual(outcome(meals, 'congregate-meals', { age: 52, service_requested: 'transportation' }), 'not_applicable'));
test('Vacaville meals: 72 asking for lunches passes', () =>
  assert.strictEqual(outcome(meals, 'congregate-meals', { age: 72, service_requested: 'congregate_meals' }), 'pass'));

// Vacaville 10.48: 5 days, or 72 hours after a past violation, written as two required rules.
const vehicle = ruleset('states/california/counties/solano/cities/vacaville/services/vacaville-abandoned-vehicle.yaml');
const report = (attrs) => engine.validate(vehicle, { city: 'vacaville', parked_on: 'public_street', ...attrs }).failed.length === 0;
test('Abandoned vehicle: 5 days with no past violation is eligible', () =>
  assert.strictEqual(report({ days_parked: 5, prior_violation: false }), true));
test('Abandoned vehicle: 4 days with no past violation is not yet eligible', () =>
  assert.strictEqual(report({ days_parked: 4, prior_violation: false }), false));
test('Abandoned vehicle: 3 days after a past violation is eligible', () =>
  assert.strictEqual(report({ days_parked: 3, prior_violation: true }), true));
test('Abandoned vehicle: 2 days after a past violation is not yet eligible', () =>
  assert.strictEqual(report({ days_parked: 2, prior_violation: true }), false));
test('Abandoned vehicle: other public property counts, private property does not', () => {
  assert.strictEqual(report({ days_parked: 5, prior_violation: false, parked_on: 'public_property' }), true);
  assert.strictEqual(report({ days_parked: 5, prior_violation: false, parked_on: 'private_property' }), false);
});

let failures = 0;
for (const [name, fn] of cases) {
  try { fn(); console.log(`  ok   ${name}`); }
  catch (e) { failures++; console.log(`  FAIL ${name}\n       ${e.message.split('\n')[0]}`); }
}
console.log(`\n${cases.length - failures} passed, ${failures} failed`);
process.exit(failures ? 1 : 0);
