// 书单的 CSV 导入导出。列：id,title,author,tags（标签之间用分号隔开）。

const COLUMNS = ['id', 'title', 'author', 'tags'];

export function toCsv(books) {
  const rows = books.map(book => [book.id, book.title, book.author, (book.tags ?? []).join(';')].join(','));
  return [COLUMNS.join(','), ...rows].join('\n') + '\n';
}

export function fromCsv(text) {
  const [header, ...lines] = text.trim().split('\n');
  const names = header.split(',').map(name => name.trim());
  return lines.filter(line => line.trim()).map(line => {
    const cells = line.split(',');
    const row = Object.fromEntries(names.map((name, index) => [name, (cells[index] ?? '').trim()]));
    return { id: row.id, title: row.title, author: row.author, tags: row.tags ? row.tags.split(';') : [] };
  });
}
