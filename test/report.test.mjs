import assert from 'node:assert/strict';
import test from 'node:test';
import { report } from '../src/report.mjs';

test('报表：借着、逾期、罚款、借得最多', () => {
  const library = {
    books: [{ id: 'b1', title: '小王子' }, { id: 'b2', title: '三体' }],
    members: [{ id: 'm1', name: '阿杰' }, { id: 'm2', name: '小雨' }],
    loans: [
      { id: 'l1', bookId: 'b1', memberId: 'm1', dueOn: '2026-05-18', returnedOn: '2026-05-10' },
      { id: 'l2', bookId: 'b1', memberId: 'm2', dueOn: '2026-05-25', returnedOn: null },
      { id: 'l3', bookId: 'b2', memberId: 'm1', dueOn: '2026-06-20', returnedOn: null },
    ],
  };
  const result = report(library, '2026-05-30');
  assert.deepEqual(result.members.map(row => [row.memberId, row.onLoan, row.overdue, row.fineCents]), [['m2', 1, 1, 150], ['m1', 1, 0, 0]]);
  assert.deepEqual(result.books.map(row => [row.bookId, row.timesLent]), [['b1', 2], ['b2', 1]]);
});
