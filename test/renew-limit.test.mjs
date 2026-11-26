import assert from 'node:assert/strict';
import test from 'node:test';
import { lend, renew } from '../src/loans.mjs';

// 见 issues/004：规则是最多续借两次。这个测试现在是红的，修好 #4 就绿了。
test('续借最多两次', () => {
  const lib = { books: [{ id: 'b1', title: '小王子' }], members: [{ id: 'm1', name: '阿杰' }], loans: [] };
  const loan = lend(lib, { bookId: 'b1', memberId: 'm1', on: '2026-05-04' });
  renew(lib, loan.id);
  renew(lib, loan.id);
  assert.throws(() => renew(lib, loan.id), /最多续借/);
  assert.equal(loan.renewals, 2);
  assert.equal(loan.dueOn, '2026-06-15');
});
