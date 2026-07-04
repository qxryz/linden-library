import assert from 'node:assert/strict';
import test from 'node:test';
import { addDays, daysBetween } from '../src/dates.mjs';

test('addDays: 借期两周', () => {
  assert.equal(addDays('2026-05-04', 14), '2026-05-18');
  assert.equal(addDays('2026-06-10', 0), '2026-06-10');
});

test('daysBetween', () => {
  assert.equal(daysBetween('2026-05-04', '2026-05-18'), 14);
  assert.equal(daysBetween('2026-05-18', '2026-05-04'), -14);
});
