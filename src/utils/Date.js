// utils/date.js
export function getMonthDays(year, month) {
  const lastDay = new Date(year, month + 1, 0).getDate();  
  return Array.from({ length: lastDay }, (_, i) => i + 1);
}
