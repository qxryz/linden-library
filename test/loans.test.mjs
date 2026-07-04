import assert from 'node:assert/strict';
import test from 'node:test';
import { giveBack, lend, renew } from '../src/loans.mjs';

const library = () => ({ books: [{ id: 'b1', title: '小王子' }, { id: 'b2', title: '城南旧事' }], members: [{ id: 'm1', name: '阿杰' }], loans: [] });

test('借书：应还日期是两周后', () => {
  const lib = library();
  const loan = lend(lib, { bookId: 'b1', memberId: 'm1', on: '2026-05-04' });
  assert.equal(loan.dueOn, '2026-05-18');
  assert.equal(lib.loans.length, 1);
});

test('同一本书不能同时借给两个人', () => {
  const lib = library();
  lend(lib, { bookId: 'b1', memberId: 'm1', on: '2026-05-04' });
  assert.throws(() => lend(lib, { bookId: 'b1', memberId: 'm1', on: '2026-05-05' }));
});

test('还书之后可以再借', () => {
  const lib = library();
  const loan = lend(lib, { bookId: 'b2', memberId: 'm1', on: '2026-05-04' });
  giveBack(lib, loan.id, '2026-05-10');
  assert.equal(lend(lib, { bookId: 'b2', memberId: 'm1', on: '2026-05-11' }).id, 'l0002');
});

test('续借一次，往后推两周', () => {
  const lib = library();
  const loan = lend(lib, { bookId: 'b1', memberId: 'm1', on: '2026-05-04' });
  renew(lib, loan.id);
  assert.equal(loan.dueOn, '2026-06-01');
  assert.equal(loan.renewals, 1);
});
