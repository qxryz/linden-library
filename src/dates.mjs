// 日期一律是 "YYYY-MM-DD" 这样的文本。

const DAY = 24 * 60 * 60 * 1000;
const pad = value => String(value).padStart(2, '0');
const format = date => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** 某天往后数 days 天。 */
export function addDays(dateText, days) {
  return format(new Date(Date.parse(dateText) + days * DAY));
}

/** 从 from 到 to 隔了几天（to 早于 from 时是负数）。 */
export function daysBetween(from, to) {
  return Math.round((Date.parse(to) - Date.parse(from)) / DAY);
}

/** 今天（这台电脑的日期）。 */
export function today() {
  return format(new Date());
}
