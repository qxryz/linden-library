import assert from 'node:assert/strict';
import test from 'node:test';
import { fineCents, formatCents } from '../src/fines.mjs';

const loan = (dueOn, returnedOn = null) => ({ dueOn, returnedOn });

test('没到期、宽限期内都不罚', () => {
  assert.equal(fineCents(loan('2026-05-18'), '2026-05-10'), 0);
  assert.equal(fineCents(loan('2026-05-18'), '2026-05-18'), 0);
  assert.equal(fineCents(loan('2026-05-18'), '2026-05-19'), 0);
});

test('晚两天、五天', () => {
  assert.equal(fineCents(loan('2026-05-18'), '2026-05-20'), 60);
  assert.equal(fineCents(loan('2026-05-18'), '2026-05-23'), 150);
});

test('还了的书按还书那天算', () => {
  assert.equal(fineCents(loan('2026-05-18', '2026-05-20'), '2026-06-30'), 60);
});

test('formatCents', () => {
  assert.equal(formatCents(60), '¥0.60');
  assert.equal(formatCents(1500), '¥15.00');
});
