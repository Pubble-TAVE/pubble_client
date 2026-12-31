import type { PubbleCardData } from '@/features/chat/types';

const sentAt = '2026-07-20T22:05:00';

export const pubbleCards: { name: string; card: PubbleCardData }[] = [
  {
    name: '회의 진행',
    card: {
      id: 1,
      title: '오늘 회의를 시작할게요.',
      description:
        '오늘 안건은 Pubble의 핵심 기능 범위입니다. 회의 전 모은 의견을 바탕으로 논의를 진행할게요.',
      sentAt,
    },
  },
  {
    name: '실시간 요약',
    card: {
      id: 2,
      title: '지금까지의 의견을 정리했어요.',
      items: [
        { category: '일치', text: 'AI가 회의 진행자 역할을 맡는 방향에 대부분 동의했어요.' },
        { category: '신규', text: '회의 전 의견 모으기와 실시간 요약을 핵심 기능으로 제안했어요.' },
        { category: '확인 필요', text: '결론과 회의록의 제공 방식을 논의해 주세요.' },
      ],
      sentAt,
    },
  },
  {
    name: '논의 진행',
    card: {
      id: 3,
      title: '다음 쟁점을 논의해 주세요.',
      items: [
        { category: '일치', text: 'AI 진행자와 실시간 요약의 필요성' },
        { category: '불일치', text: '핵심 기능의 세부 범위' },
        { category: '다음 단계', text: '회의 전·중·후에 필요한 기능을 구체화해 주세요.' },
      ],
      sentAt,
    },
  },
  {
    name: '의견 확인',
    card: {
      id: 4,
      title: '핵심 기능에 대한 의견을 확인해 주세요.',
      items: [
        { category: '요약', text: 'AI 진행자, 회의 전 의견 모으기, 실시간 요약, 결론 및 회의록' },
        { category: '확인 필요', text: '추가하거나 수정할 기능이 있다면 의견을 남겨주세요.' },
      ],
      footnote: '의견을 확인한 뒤 결론을 정리할게요.',
      actions: [
        { label: '의견 확인', type: 'review-opinions', variant: 'primary', hasArrow: true },
      ],
      sentAt,
    },
  },
  {
    name: '결론 초안',
    card: {
      id: 5,
      title: '오늘 논의한 결론을 정리했어요.',
      items: [
        {
          category: '결정',
          text: 'AI 진행자, 회의 전 의견 모으기, 실시간 요약, 결론 및 회의록을 핵심 기능으로 결정했어요.',
        },
        { category: '할 일', text: '세부 기능과 구현 방식은 후속 논의에서 구체화해 주세요.' },
        { category: '미결정', text: '세부 구현 방식' },
      ],
      footnote: '결론을 확인하고 필요한 부분을 수정해 주세요.',
      actions: [{ label: '승인 · 수정 요청', type: 'review-conclusion', variant: 'primary' }],
      sentAt,
    },
  },
  {
    name: '회의록',
    card: {
      id: 6,
      title: '오늘 회의록을 정리했어요.',
      description:
        '주요 논의: AI의 회의 진행자 역할. 결정 사항: 회의 전 의견 모으기, 실시간 요약, 결론 및 회의록을 핵심 기능으로 구성합니다.',
      actions: [
        { label: '회의록 보기', type: 'open-minutes', variant: 'secondary', hasArrow: true },
      ],
      sentAt,
    },
  },
  {
    name: '회의 종료',
    card: {
      id: 7,
      title: '오늘 회의가 마무리되었어요.',
      description: '현재 회의를 종료하거나 새로운 안건으로 회의를 이어갈 수 있어요.',
      actions: [
        { label: '회의 종료', type: 'end-meeting', variant: 'primary' },
        { label: '새 안건 회의 시작', type: 'start-meeting', variant: 'primary', hasArrow: true },
      ],
      sentAt,
    },
  },
  {
    name: '투표 제안',
    card: {
      id: 8,
      title: '투표로 결론을 정해 보세요.',
      items: [
        { category: '요약', text: '러쉬는 어떤 호들갑인가?' },
        { category: '투표', text: '선한 · 부정적인 · 중립' },
      ],
      footnote: '의도와 실제 경험이 다를 수 있으니 중립도 넣어 보세요.',
      actions: [{ label: '투표 만들기', type: 'create-vote', variant: 'primary', hasArrow: true }],
      sentAt: '2026-07-20T22:44:00',
    },
  },
];
