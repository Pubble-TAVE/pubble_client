import type { Reminder } from '@/features/chat/types';

export const reminders: Reminder[] = [
  { id: 1, type: 'vote', name: '이민준' },
  {
    id: 2,
    type: 'task',
    name: '이민준',
    description: '추가 조사 할 일 3개 · 12월 7일, 8일, 10일 마감',
  },
];
