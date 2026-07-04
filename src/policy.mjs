// 借阅规则。和 POLICY.md 是一回事，改规则时两边一起改。
export const POLICY = {
  loanDays: 14, // 借期（天）
  renewDays: 14, // 每次续借延长（天）
  maxRenewals: 2, // 最多续借几次
  graceDays: 1, // 宽限期：晚还这么多天以内不罚
  finePerDay: 0.3, // 每天罚款（元）
};
