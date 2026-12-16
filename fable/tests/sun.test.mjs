import test from 'node:test';
import assert from 'node:assert/strict';
import { sunElevation, sunLight } from '../lib/sun.ts';

// Ludhiana is 30.9° N: the noon sun stands about 82.5° high at the June solstice and about 35.7° at the December one.
test('noon elevation in Ludhiana matches the solstices', () => {
  const june = sunElevation(new Date('2026-06-21T06:50:00Z')).el; // 12:20 IST, close to solar noon
  const dec = sunElevation(new Date('2026-12-21T06:55:00Z')).el;
  assert.ok(june > 80 && june < 84, `June noon ${june}`);
  assert.ok(dec > 33 && dec < 38, `December noon ${dec}`);
});

test('phases follow the day', () => {
  assert.equal(sunLight(new Date('2026-12-16T18:30:00Z')).phase, 'night');   // midnight IST
  assert.equal(sunLight(new Date('2026-12-16T03:30:00Z')).phase, 'morning'); // 09:00 IST
  assert.equal(sunLight(new Date('2026-12-16T06:50:00Z')).phase, 'midday');  // 12:20 IST
  assert.equal(sunLight(new Date('2026-12-16T11:45:00Z')).phase, 'evening'); // 17:15 IST, sun low in the west
});

test('night is dim and teal, day is full and orange', () => {
  const night = sunLight(new Date('2026-12-16T18:30:00Z'));
  const day = sunLight(new Date('2026-12-16T05:30:00Z'));
  assert.ok(night.glow < 0.7 && night.c1[2] > night.c1[0], 'night light is dimmer and bluer than red');
  assert.ok(day.glow === 1 && day.c1[0] === 1 && day.c1[2] < 0.25, 'day light is orange');
});
