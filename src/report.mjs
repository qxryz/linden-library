// 月底的报表：每位读者借着几本、逾期几本、欠多少罚款；每本书被借过几次。
import { daysBetween } from './dates.mjs';
import { fineCents } from './fines.mjs';

export function report(library, on) {
  const members = [];
  for (const member of library.members) {
    const mine = library.loans.filter(loan => loan.memberId === member.id);
    const open = mine.filter(loan => !loan.returnedOn);
    members.push({
      memberId: member.id,
      name: member.name,
      onLoan: open.length,
      overdue: open.filter(loan => daysBetween(loan.dueOn, on) > 0).length,
      fineCents: mine.reduce((sum, loan) => sum + fineCents(loan, on), 0),
    });
  }
  members.sort((a, b) => b.fineCents - a.fineCents || a.memberId.localeCompare(b.memberId));

  const books = [];
  for (const loan of library.loans) {
    const times = library.loans.filter(other => other.bookId === loan.bookId).length;
    if (books.some(row => row.bookId === loan.bookId)) continue;
    const book = library.books.find(item => item.id === loan.bookId);
    books.push({ bookId: loan.bookId, title: book?.title ?? '', timesLent: times });
  }
  books.sort((a, b) => b.timesLent - a.timesLent || a.bookId.localeCompare(b.bookId));
  return { members, books };
}
