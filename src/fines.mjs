// 逾期罚款。规则见 POLICY.md。
import { daysBetween } from './dates.mjs';
import { POLICY } from './policy.mjs';

/** 晚了几天（没到期、或者刚好当天还，都是 0）。 */
export function lateDays(dueOn, on) {
  return Math.max(0, daysBetween(dueOn, on));
}

/** 一笔借阅的罚款，单位分。还了的按还书那天算，没还的按 on（今天）算。 */
export function fineCents(loan, on) {
  const late = lateDays(loan.dueOn, loan.returnedOn ?? on);
  if (late <= POLICY.graceDays) return 0;
  let yuan = 0;
  for (let day = 0; day < late; day++) yuan += POLICY.finePerDay;
  return Math.floor(yuan * 100);
}

/** 分 → "¥1.20"。 */
export function formatCents(cents) {
  return '¥' + (cents / 100).toFixed(2);
}
