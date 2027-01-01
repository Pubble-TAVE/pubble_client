import type { MessageSender, SummaryTimelineItem } from '@/features/chat/types';

const timeline: SummaryTimelineItem[] = [
  { time: '10:00', label: '회의 시작', text: '퍼블이 오늘 안건 ‘핵심 기능 범위’를 열었어요.' },
  {
    time: '10:02',
    text: '김서연 님이 차별점 부족과 너무 넓은 기능 범위를 짚었고, 박지우 님도 공감했어요.',
  },
  {
    time: '10:05',
    text: '메시지 분류 · 의견 정리 · 질문 답변을 핵심으로, AI는 ‘회의 진행자’ 역할을 맡기로 이야기했어요.',
  },
  {
    time: '10:09',
    text: '조용한 사람 의견 끌어내기, 회의록 · 할 일 배분도 AI에게 맡기자는 의견이 나왔어요.',
  },
];

const participants: MessageSender[] = [
  { nickname: '가', color: 'red' },
  { nickname: '유', color: 'yellow' },
  { nickname: '지', color: 'main' },
  { nickname: '경', color: 'purple' },
  { nickname: '현', color: 'blue' },
];

export const pubbleSummary = {
  messageCount: 98,
  durationMinutes: 12,
  timeline,
  participants,
  sentAt: '2026-07-20T22:12:00',
};
