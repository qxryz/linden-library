// 借书、还书、续借。日期都是 "YYYY-MM-DD" 文本。
import { addDays } from './dates.mjs';
import { POLICY } from './policy.mjs';

function find(library, loanId) {
  const loan = library.loans.find(item => item.id === loanId);
  if (!loan) throw new Error('没有这笔借阅：' + loanId);
  return loan;
}

function nextId(library) {
  const top = library.loans.reduce((max, loan) => Math.max(max, Number(String(loan.id).slice(1)) || 0), 0);
  return 'l' + String(top + 1).padStart(4, '0');
}

/** 借出一本书，返回新的借阅记录。 */
export function lend(library, { bookId, memberId, on }) {
  if (!library.books.some(book => book.id === bookId)) throw new Error('没有这本书：' + bookId);
  if (!library.members.some(member => member.id === memberId)) throw new Error('没有这位读者：' + memberId);
  if (library.loans.some(loan => loan.bookId === bookId && !loan.returnedOn)) throw new Error('这本书已经借出去了');
  const loan = { id: nextId(library), bookId, memberId, lentOn: on, dueOn: addDays(on, POLICY.loanDays), returnedOn: null, renewals: 0 };
  library.loans.push(loan);
  return loan;
}

/** 还书。 */
export function giveBack(library, loanId, on) {
  const loan = find(library, loanId);
  if (loan.returnedOn) throw new Error('这本书已经还过了');
  loan.returnedOn = on;
  return loan;
}

/** 续借一次：应还日期往后推 renewDays 天。 */
export function renew(library, loanId) {
  const loan = find(library, loanId);
  if (loan.returnedOn) throw new Error('已经还了的书不能续借');
  if (loan.renewals > POLICY.maxRenewals) throw new Error(`最多续借 ${POLICY.maxRenewals} 次`);
  loan.renewals += 1;
  loan.dueOn = addDays(loan.dueOn, POLICY.renewDays);
  return loan;
}
