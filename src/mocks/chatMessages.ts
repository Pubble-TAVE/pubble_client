import heroImage from '@/assets/hero.png';
import type { Message, MessageItem } from '@/features/chat/types';

const text = '의견을 자유롭게 남겨주세요.';
const longText =
  '회의 진행자 역할이 중요하다고 생각해요. 진행자가 없으면 논의가 길어지고 결론이 나지 않는 경우가 많아서, 다음 회의부터는 돌아가면서 진행자를 맡으면 좋겠습니다.\n\n1. 진행자는 매주 바꾸기\n2. 결정된 내용은 회의가 끝나면 바로 공유하기\nhttps://example.com/pubble/meeting/very-long-link-without-any-spaces/very-long-link-without-any-spaces/very-long-link-without-any-spaces';
const fileName = 'Pubble_Product_Strategy.pdf';
const photos = [
  { id: 1, url: heroImage },
  { id: 2, url: heroImage },
];

function createOther(id: number, items: MessageItem[]): Message {
  return {
    id,
    sender: { nickname: '한유진', color: 'purple' },
    sentAt: '2026-12-30T22:05:00',
    items,
  };
}

function createMine(id: number, items: MessageItem[]): Message {
  return { id, sender: { nickname: '김지후' }, sentAt: '2026-12-30T22:09:00', items };
}

export const otherMessages: { label: string; message: Message }[] = [
  { label: 'Text', message: createOther(1, [{ id: 1, type: 'text', text }]) },
  {
    label: 'Type4',
    message: createOther(2, [
      { id: 1, type: 'text', text },
      { id: 2, type: 'text', text },
    ]),
  },
  {
    label: 'File',
    message: createOther(3, [
      { id: 1, type: 'file', fileName },
      { id: 2, type: 'text', text },
    ]),
  },
  {
    label: 'Photo',
    message: createOther(4, [
      { id: 1, type: 'photo', photos },
      { id: 2, type: 'text', text },
    ]),
  },
  {
    label: 'Reply',
    message: createOther(5, [
      {
        id: 1,
        type: 'reply',
        targetName: '김서연',
        quotedContent: '회의 진행자 역할이 중요하다고 생각해요.',
        text: '저도 동의해요. 회의 흐름을 잡아주면 좋겠어요.',
      },
    ]),
  },
  {
    label: '긴 내용, 줄바꿈',
    message: createOther(6, [{ id: 1, type: 'text', text: longText }]),
  },
];

export const mineMessages: { label: string; message: Message }[] = [
  {
    label: 'Text',
    message: createMine(11, [{ id: 1, type: 'text', text: '저도 동의합니다.' }]),
  },
  {
    label: 'File',
    message: createMine(12, [
      { id: 1, type: 'file', fileName },
      { id: 2, type: 'text', text: '저도 동의합니다.' },
    ]),
  },
  { label: 'Photo', message: createMine(13, [{ id: 1, type: 'photo', photos }]) },
  {
    label: '긴 내용, 줄바꿈',
    message: createMine(14, [{ id: 1, type: 'text', text: longText }]),
  },
];
