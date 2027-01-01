const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

function toLocalDate(date: Date | string) {
  if (typeof date === 'string' && DATE_ONLY_PATTERN.test(date)) {
    return new Date(`${date}T00:00:00`);
  }

  return new Date(date);
}

export function formatMonthDay(date: Date | string, { weekday = true } = {}) {
  const localDate = toLocalDate(date);

  if (Number.isNaN(localDate.getTime())) return '';

  const month = String(localDate.getMonth() + 1).padStart(2, '0');
  const day = String(localDate.getDate()).padStart(2, '0');

  const monthDay = `${month}/${day}`;

  return weekday ? `${monthDay} (${WEEKDAYS[localDate.getDay()]})` : monthDay;
}

export function formatKoreanMonthDay(date: Date | string) {
  const localDate = toLocalDate(date);

  if (Number.isNaN(localDate.getTime())) return '';

  return `${localDate.getMonth() + 1}월 ${localDate.getDate()}일 (${WEEKDAYS[localDate.getDay()]})`;
}

export function toDateKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${date.getFullYear()}-${month}-${day}`;
}
