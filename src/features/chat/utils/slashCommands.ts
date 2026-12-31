import type { ComponentType, SVGProps } from 'react';
import CalendarIcon from '@/assets/icons/calendar.svg?react';
import ClipIcon from '@/assets/icons/clip.svg?react';
import ImageIcon from '@/assets/icons/image.svg?react';
import VoteIcon from '@/assets/icons/vote.svg?react';
import type { ChatCommand } from '@/features/chat/types';

export interface SlashCommand {
  id: 'media' | 'file' | ChatCommand;
  group: '첨부' | '회의';
  title: string;
  description: string;
  keyword: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const slashCommands: SlashCommand[] = [
  {
    id: 'media',
    group: '첨부',
    title: '사진 · 동영상',
    description: '기기에서 골라 올려요',
    keyword: '사진',
    icon: ImageIcon,
  },
  {
    id: 'file',
    group: '첨부',
    title: '파일',
    description: '문서와 자료를 첨부해요',
    keyword: '파일',
    icon: ClipIcon,
  },
  {
    id: 'vote',
    group: '회의',
    title: '투표 만들기',
    description: '선택지를 만들어 투표를 열어요',
    keyword: '투표',
    icon: VoteIcon,
  },
  {
    id: 'todo',
    group: '회의',
    title: '할 일 등록',
    description: '담당자와 마감일을 지정해요',
    keyword: '할일',
    icon: CalendarIcon,
  },
];

const HANGUL_START = 0xac00;
const HANGUL_END = 0xd7a3;
const VOWEL_START = 0x314f;
const VOWEL_COUNT = 21;
const FINAL_COUNT = 28;
const initials = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const finals = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';

function toJamo(text: string) {
  return Array.from(text.normalize('NFC').toLowerCase(), (character) => {
    const code = character.charCodeAt(0);
    if (code < HANGUL_START || code > HANGUL_END) return character;
    const offset = code - HANGUL_START;
    const initial = initials[Math.floor(offset / (VOWEL_COUNT * FINAL_COUNT))];
    const vowel = String.fromCharCode(
      VOWEL_START + Math.floor((offset % (VOWEL_COUNT * FINAL_COUNT)) / FINAL_COUNT),
    );
    return initial + vowel + finals[offset % FINAL_COUNT].trim();
  }).join('');
}

export function filterSlashCommands(query: string) {
  const jamoQuery = toJamo(query);
  return slashCommands.filter(({ keyword, title }) =>
    [keyword, title.replaceAll(' ', ''), ...title.split(' ')].some((target) =>
      toJamo(target).startsWith(jamoQuery),
    ),
  );
}
