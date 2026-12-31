const timeFormatter = new Intl.DateTimeFormat('ko-KR', { hour: 'numeric', minute: '2-digit' });

export function formatTime(sentAt: string) {
  return timeFormatter.format(new Date(sentAt));
}
