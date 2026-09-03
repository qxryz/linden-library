#!/usr/bin/env node
// 椴树图书角的命令行。数据是一个 JSON 文件（默认 data/library.json，格式见 data/sample.json）。
import { readFileSync, writeFileSync } from 'node:fs';
import { fromCsv, toCsv } from './src/csv.mjs';
import { daysBetween, today } from './src/dates.mjs';
import { fineCents, formatCents } from './src/fines.mjs';
import { giveBack, lend, renew } from './src/loans.mjs';
import { report } from './src/report.mjs';
import { search } from './src/search.mjs';

const [command, file, ...rest] = process.argv.slice(2);
const flags = {};
const words = [];
for (let i = 0; i < rest.length; i++) {
  if (rest[i].startsWith('--')) {
    const name = rest[i].slice(2);
    const next = rest[i + 1];
    if (next !== undefined && !next.startsWith('--')) { flags[name] = next; i++; } else flags[name] = true;
  } else words.push(rest[i]);
}
const on = typeof flags.on === 'string' ? flags.on : today();
const load = () => JSON.parse(readFileSync(file, 'utf8'));
const save = library => writeFileSync(file, JSON.stringify(library, null, 2) + '\n');
const fail = message => { console.error(message); process.exit(1); };
const nameOf = (list, id) => list.find(item => item.id === id)?.name ?? list.find(item => item.id === id)?.title ?? id;

if (!command || !file) fail('用法：node cli.mjs <add|lend|return|renew|search|overdue|report|import|export> <库文件> …（见 docs/USAGE.md）');

switch (command) {
  case 'add': {
    const library = load();
    if (typeof flags.title !== 'string') fail('要用 --title 写书名');
    const id = 'b' + String(library.books.length + 1).padStart(3, '0');
    library.books.push({ id, title: flags.title, author: typeof flags.author === 'string' ? flags.author : '', tags: typeof flags.tags === 'string' ? flags.tags.split(/[;,，]/).map(tag => tag.trim()).filter(Boolean) : [] });
    save(library);
    console.log('加好了：' + id);
    break;
  }
  case 'lend': {
    const library = load();
    const [bookId, memberId] = words;
    try { const loan = lend(library, { bookId, memberId, on }); save(library); console.log(`借出：${loan.id}，${loan.dueOn} 前还`); } catch (error) { fail(error.message); }
    break;
  }
  case 'return': {
    const library = load();
    try { const loan = giveBack(library, words[0], on); save(library); const fine = fineCents(loan, on); console.log(fine ? `还好了，罚款 ${formatCents(fine)}` : '还好了'); } catch (error) { fail(error.message); }
    break;
  }
  case 'renew': {
    const library = load();
    try { const loan = renew(library, words[0]); save(library); console.log(`续借好了，${loan.dueOn} 前还（第 ${loan.renewals} 次续借）`); } catch (error) { fail(error.message); }
    break;
  }
  case 'search': {
    const library = load();
    for (const book of search(library.books, words.join(' '))) console.log(`${book.id}  ${book.title}  ${book.author}`);
    break;
  }
  case 'overdue': {
    const library = load();
    const late = library.loans.filter(loan => !loan.returnedOn && daysBetween(loan.dueOn, on) > 0)
      .sort((a, b) => a.dueOn.localeCompare(b.dueOn));
    if (!late.length) { console.log('没有逾期的书。'); break; }
    for (const loan of late) {
      console.log(`${loan.dueOn}  ${nameOf(library.books, loan.bookId)}  ${nameOf(library.members, loan.memberId)}  逾期 ${daysBetween(loan.dueOn, on)} 天  罚款 ${formatCents(fineCents(loan, on))}`);
    }
    break;
  }
  case 'report': {
    const result = report(load(), on);
    console.log(`# ${on} 的报表\n\n## 读者\n`);
    for (const row of result.members) console.log(`- ${row.name}：借着 ${row.onLoan} 本，逾期 ${row.overdue} 本，罚款 ${formatCents(row.fineCents)}`);
    console.log('\n## 借得最多的书\n');
    for (const row of result.books.slice(0, 10)) console.log(`- ${row.title}：${row.timesLent} 次`);
    break;
  }
  case 'import': {
    const library = load();
    const incoming = fromCsv(readFileSync(words[0], 'utf8'));
    const known = new Set(library.books.map(book => book.id));
    const added = incoming.filter(book => book.id && !known.has(book.id));
    library.books.push(...added);
    save(library);
    console.log(`导入了 ${added.length} 本`);
    break;
  }
  case 'export':
    process.stdout.write(toCsv(load().books));
    break;
  default:
    fail('不认识的命令：' + command);
}
