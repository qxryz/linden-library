import assert from 'node:assert/strict';
import test from 'node:test';
import { search } from '../src/search.mjs';

const books = [
  { id: 'b1', title: '三体', author: '刘慈欣', tags: ['科幻'] },
  { id: 'b2', title: '城南旧事', author: '林海音', tags: ['散文'] },
];

test('按书名、作者、标签都能找到', () => {
  assert.deepEqual(search(books, '三体').map(book => book.id), ['b1']);
  assert.deepEqual(search(books, '林海音').map(book => book.id), ['b2']);
  assert.deepEqual(search(books, '科幻').map(book => book.id), ['b1']);
});
