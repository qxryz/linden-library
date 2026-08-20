import assert from 'node:assert/strict';
import test from 'node:test';
import { fromCsv, toCsv } from '../src/csv.mjs';

test('书单导出再导入', () => {
  const books = [{ id: 'b1', title: '小王子', author: '圣埃克苏佩里', tags: ['童书', '经典'] }, { id: 'b2', title: '城南旧事', author: '林海音', tags: [] }];
  assert.equal(toCsv(books).split('\n')[0], 'id,title,author,tags');
  assert.deepEqual(fromCsv(toCsv(books)), books);
});
