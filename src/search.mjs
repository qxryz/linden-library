// 按书名、作者、标签找书。

/** 找出书名、作者或标签里带 query 的书。 */
export function search(books, query) {
  const pattern = new RegExp(query);
  return books.filter(book => pattern.test(book.title) || pattern.test(book.author) || (book.tags ?? []).some(tag => pattern.test(tag)));
}
