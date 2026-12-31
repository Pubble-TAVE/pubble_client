import type { PreviousMeeting } from '@/features/chat/types';

export const previousMeetings: PreviousMeeting[] = [
  {
    id: 6,
    date: '2026-11-20',
    title: '러쉬의 브랜드 경험을 어떻게 조사할까?',
    conclusionCount: 6,
    isNew: true,
  },
  { id: 5, date: '2026-11-18', title: '러쉬를 조사 대상으로 선정할까?', conclusionCount: 3 },
  { id: 4, date: '2026-11-16', title: '주목할 만한 브랜드는 무엇일까?', conclusionCount: 4 },
  { id: 3, date: '2026-11-13', title: '최근 브랜드 동향은?', conclusionCount: 2 },
  { id: 2, date: '2026-11-10', title: '현재 페스티벌의 핫이슈는 무엇일까?', conclusionCount: 5 },
  { id: 1, date: '2026-11-07', title: '어떤 브랜드를 조사할까?', conclusionCount: 3 },
];

export const manyPreviousMeetings: PreviousMeeting[] = Array.from({ length: 12 }, (_, index) => ({
  ...previousMeetings[index % previousMeetings.length],
  id: 12 - index,
  date: new Date(2026, 10, 20 - index),
  isNew: index === 0,
}));
