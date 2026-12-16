// The road, and the rule that colour never runs backwards while the bicycle rides forwards.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LEN, STOPS, at, inkAt } from '../lib/town/path.ts';
import { CHAPTERS } from '../lib/content/fable.ts';
import { CAPABILITIES } from '../lib/content/services.ts';

test('the road is closed and even: equal steps of u are equal distances', () => {
  const a = at(0), b = at(1); assert.ok(Math.hypot(a.x - b.x, a.z - b.z) < 1e-6);
  for (let i = 0; i < 400; i++) { const p = at(i / 400), q = at((i + 1) / 400), d = Math.hypot(p.x - q.x, p.z - q.z); assert.ok(Math.abs(d - LEN / 400) < 0.01, `step ${i}: ${d}`); }
});
test('colour stays ahead of the bicycle and never runs back', () => {
  let last = -1; for (let i = 0; i <= 2000; i++) { const u = i / 2000, f = inkAt(u); assert.ok(f >= last - 1e-9 && f > u, `at ${u}`); last = f; }
});
test('every discipline has one chapter, in the order the road visits them', () => {
  assert.deepEqual(CHAPTERS.map((c) => c.stop).sort(), CAPABILITIES.map((c) => c.id).sort());
  const us = CHAPTERS.map((c) => STOPS[c.stop]); assert.deepEqual(us, [...us].sort((a, b) => a - b));
});
