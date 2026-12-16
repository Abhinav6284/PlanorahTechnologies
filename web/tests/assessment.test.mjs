// Assessment rules: every combination of answers yields a recommendation that points at real service pages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, recommend } from '../lib/content/assessment.ts';
import { SERVICES } from '../lib/content/services.ts';

const slugs = new Set(SERVICES.map((s) => s.slug));
const opts = Object.fromEntries(QUESTIONS.map((q) => [q.id, q.options.map((o) => o.id)]));

test('incomplete answers return null', () => {
  assert.equal(recommend({}), null);
  assert.equal(recommend({ industry: opts.industry[0], challenge: opts.challenge[0], tech: opts.tech[0] }), null);
});

test('every complete combination maps to existing service slugs', () => {
  let count = 0;
  for (const industry of opts.industry) for (const challenge of opts.challenge) for (const tech of opts.tech) for (const goal of opts.goal) {
    const r = recommend({ industry, challenge, tech, goal });
    assert.ok(r, 'expected a recommendation');
    assert.ok(slugs.has(r.service), `unknown service ${r.service}`);
    if (r.nextService) { assert.ok(slugs.has(r.nextService), `unknown next ${r.nextService}`); assert.notEqual(r.nextService, r.service); }
    assert.equal(r.start.length, 3);
    count++;
  }
  assert.ok(count > 0);
});

test('paper-based business at the scale stage is pointed to a system of record first', () => {
  const r = recommend({ industry: opts.industry[0], challenge: 'scale', tech: 'paper', goal: 'scale' });
  assert.equal(r.nextService, 'custom-software-development');
});
