import { useState } from 'react';
import heroImage from '@/assets/hero.png';
import BellIcon from '@/assets/icons/bell.svg?react';
import SettingsIcon from '@/assets/icons/settings.svg?react';
import Button from '@/components/common/Button';
import Avatar, { type AvatarColor } from '@/components/common/Avatar';
import Toggle from '@/components/common/Toggle';
import IconButton, { type IconButtonProps } from '@/components/common/IconButton';
import ProjectBoard from '@/components/home/ProjectBoard';
import ProjectRow, { type ProjectRowProps } from '@/components/home/ProjectRow';
import ProjectEmptyState from '@/components/home/ProjectEmptyState';
import Header from '@/components/layout/Header/Header';
import HeaderSearch from '@/components/layout/Header/HeaderSearch';
import ChatBackButton from '@/features/chat/components/ChatBackButton';
import ChatComposer from '@/features/chat/components/ChatComposer';
import ChatMessage from '@/features/chat/components/ChatMessage';
import ChatReminderStack from '@/features/chat/components/ChatReminderStack';
import PreviousMeetingRecord from '@/features/chat/components/PreviousMeetingRecord';
import PreviousMeetingSummary from '@/features/chat/components/PreviousMeetingSummary';
import PubbleCallButton from '@/features/chat/components/PubbleCallButton';
import PubbleCallNotice from '@/features/chat/components/PubbleCallNotice';
import PubbleCard from '@/features/chat/components/PubbleCard';
import PubbleCategoryChip from '@/features/chat/components/PubbleCategoryChip';
import PubbleSummaryCard from '@/features/chat/components/PubbleSummaryCard';
import ReplyQuote from '@/features/chat/components/ReplyQuote';
import UnreadDivider from '@/features/chat/components/UnreadDivider';
import { PUBBLE_CALL_COOLDOWN_MS } from '@/features/chat/constants';
import type { PubbleCategory, ReplyTarget } from '@/features/chat/types';
import { mineMessages, otherMessages } from '@/mocks/chatMessages';
import { manyPreviousMeetings, previousMeetings } from '@/mocks/previousMeetings';
import { projects } from '@/mocks/projects';
import { pubbleCards } from '@/mocks/pubbleCards';
import { pubbleSummary } from '@/mocks/pubbleSummary';
import { reminders } from '@/mocks/reminders';
import SearchResultItem, { type SearchResult } from '@/components/layout/Header/SearchResultItem';
import NotificationItem, {
  type NotificationType,
} from '@/features/home/components/NotificationItem';
import PollOptionInput from '@/features/chat/components/PollOptionInput';
import PollDeleteButton from '@/features/chat/components/PollDeleteButton';
import PollOptionList, { type PollOptionValue } from '@/features/chat/components/PollOptionList';
import PollTimeItem from '@/features/chat/components/PollTimeItem';
import PollTimePicker, { type PollTimeValue } from '@/features/chat/components/PollTimePicker';
import PollDeadlineField from '@/features/chat/components/PollDeadlineField';
import NewPollForm, { type NewPollValue } from '@/features/chat/components/NewPollForm';

const icons = [
  { name: 'settings', label: '설정', icon: SettingsIcon },
  { name: 'bell', label: '알림', icon: BellIcon },
];

const states: { name: string; props: Pick<IconButtonProps, 'variant' | 'disabled'> }[] = [
  { name: 'default', props: { variant: 'default' } },
  { name: 'hover', props: { variant: 'hover' } },
  { name: 'active', props: { variant: 'active' } },
  { name: 'disabled', props: { disabled: true } },
];

const avatarColors: AvatarColor[] = [
  'main',
  'blue',
  'red',
  'pink',
  'yellow',
  'green',
  'orange',
  'purple',
];

const avatarNicknames = [
  '나',
  '김지후',
  'Alex',
  '아주아주긴닉네임입니다',
  '  앞뒤공백  ',
  '지후🐶',
  '👨‍👩‍👧',
  '🇰🇷',
];

const buttonStates = [
  { variant: 'primary', label: '새 프로젝트', states: ['default', 'hover', 'disabled'] },
  { variant: 'secondary', label: '취소', states: ['default', 'hover', 'pressed', 'disabled'] },
] as const;

const fixedStateClasses: Record<string, string> = {
  hover: 'bg-main-4',
  pressed: 'bg-main-1',
};

const projectRows: (Omit<ProjectRowProps, 'onClick'> & { label: string })[] = [
  {
    label: '뱃지 있음',
    name: '러쉬 브랜드 소비자 인식 분석',
    meetingCount: 2,
    memberCount: 9,
    unreadCount: 12,
  },
  {
    label: '뱃지 0',
    name: 'Pubble 프로젝트',
    meetingCount: 0,
    memberCount: 4,
    unreadCount: 0,
    color: 'blue',
  },
  { label: '뱃지 없음', name: '브랜드 리서치', meetingCount: 1, memberCount: 3, color: 'pink' },
  {
    label: '99개',
    name: '중간 발표 준비',
    meetingCount: 3,
    memberCount: 6,
    unreadCount: 99,
    color: 'yellow',
  },
  {
    label: '100개 이상',
    name: '신제품 런칭 캠페인',
    meetingCount: 5,
    memberCount: 12,
    unreadCount: 150,
    color: 'green',
  },
  {
    label: '이름이 긴 경우',
    name: '2026년 상반기 러쉬 브랜드 소비자 인식 분석 및 신제품 런칭 캠페인 전략 수립을 위한 팀 프로젝트 회의록 정리',
    meetingCount: 2,
    memberCount: 9,
    unreadCount: 3,
    color: 'orange',
  },
  {
    label: '이미지 있음',
    name: '이미지 프로젝트',
    meetingCount: 1,
    memberCount: 2,
    imageUrl: heroImage,
  },
  {
    label: '이미지 로드 실패',
    name: '로드 실패 프로젝트',
    meetingCount: 1,
    memberCount: 2,
    imageUrl: '/not-found.png',
    color: 'purple',
  },
];

const resultStates = ['default', 'hover'] as const;

const notificationSamples = [
  { type: 'agreement', projectName: '러쉬 브랜드 소비자 인식 분석', projectColor: 'blue' },
  { type: 'disagreement', projectName: '브랜드 리뉴얼', projectColor: 'pink' },
  { type: 'newOpinion', projectName: '토익 스터디', projectColor: 'yellow' },
  { type: 'needsReview', projectName: '러쉬 브랜드 소비자 인식 분석', projectColor: 'blue' },
  { type: 'projectInvite', projectName: '브랜드 리뉴얼', projectColor: 'pink' },
  { type: 'meetingCreated', projectName: '토익 스터디', projectColor: 'yellow' },
  { type: 'meetingEnded', projectName: '러쉬 브랜드 소비자 인식 분석', projectColor: 'blue' },
  { type: 'poll', projectName: '브랜드 리뉴얼', projectColor: 'pink' },
  { type: 'task', projectName: '토익 스터디', projectColor: 'yellow' },
] as const;
const replyQuotes = [
  { label: '짧은 내용', content: '회의 진행자 역할이 중요하다고 생각해요.' },
  {
    label: '긴 내용',
    content:
      '회의 진행자 역할이 중요하다고 생각해요. 진행자가 없으면 논의가 길어지고 결론이 나지 않는 경우가 많아서, 다음 회의부터는 돌아가면서 진행자를 맡고 회의가 끝나면 결정된 내용을 정리해서 공유하면 좋겠습니다.',
  },
];

const fixedReplyHoverClass =
  '[&_button]:pointer-events-auto [&_button]:opacity-100 [&_time]:opacity-0';

const highlightedRowClass = 'border-user-blue bg-user-background-blue rounded-xl border p-3';

const otherMessageStates = [
  { name: '기본', highlighted: false, className: '' },
  { name: 'hover (고정)', highlighted: false, className: fixedReplyHoverClass },
  { name: 'highlighted', highlighted: true, className: highlightedRowClass },
  {
    name: 'highlighted + hover (고정)',
    highlighted: true,
    className: `${highlightedRowClass} ${fixedReplyHoverClass}`,
  },
];

const previousMeetingRecords = [
  {
    label: 'NEW 있음',
    date: '2026-11-20T14:00:00',
    title: '러쉬의 브랜드 경험을 어떻게 조사할까?',
    isNew: true,
  },
  {
    label: 'NEW 없음',
    date: new Date(2026, 10, 18),
    title: '러쉬를 조사 대상으로 선정할까?',
  },
  {
    label: '긴 제목 (날짜만 있는 문자열)',
    date: '2026-11-07',
    title:
      '어떤 브랜드를 조사할까? 후보로 나온 브랜드의 매장 경험과 온라인 경험을 비교하고, 최근 페스티벌에서 화제가 된 사례까지 함께 살펴본 뒤 조사 대상과 역할 분담을 정하는 회의',
    isNew: true,
  },
];

const previousMeetingSummaries = [
  { label: '회의 6개', meetings: previousMeetings },
  { label: '회의 12개 (목록 스크롤)', meetings: manyPreviousMeetings },
  { label: '회의 없음 (바를 표시하지 않음)', meetings: [] },
];

const pubbleCategories: PubbleCategory[] = [
  '일치',
  '신규',
  '확인 필요',
  '불일치',
  '다음 단계',
  '요약',
  '1안',
  '2안',
  '할 일',
  '결정',
  '미결정',
  '프로젝트 초대',
  '회의 생성',
  '회의 마침',
  '투표',
];

const pubbleCooldowns = [
  { label: '3분 쿨타임', duration: PUBBLE_CALL_COOLDOWN_MS },
  { label: '10초 쿨타임', duration: 10 * 1000 },
];

const replyTarget: ReplyTarget = {
  messageId: 1,
  targetName: '김가은',
  content: '회의 진행자 역할이 중요하다고 생각해요.',
};

const replyQuoteWidths = [
  { name: '좁은 부모', className: 'w-80' },
  { name: '넓은 부모', className: 'w-full max-w-200' },
];

const pollOptionInputStates = [
  { name: 'default', value: '', error: false, className: '' },
  { name: 'filled', value: '브랜드 스토리', error: false, className: '' },
  {
    name: 'focus (고정)',
    value: '브랜드 스토리',
    error: false,
    className: 'border border-main-1 bg-gray-white',
  },
  { name: 'error', value: '', error: true, className: '' },
];

const pollDeleteButtonStates = [
  { name: 'default', disabled: false, className: '' },
  { name: 'hover (고정)', disabled: false, className: 'bg-gray-2' },
  { name: 'disabled', disabled: true, className: '' },
];

const pollOptionLabels = [
  '브랜드 스토리',
  '서비스 소개',
  '사용자 인터뷰',
  '프로젝트 방향',
  '디자인 콘셉트',
  '기능 개선',
  '일정 조율',
  '자료 조사',
  '회의 진행',
  '기타 의견',
];

const pollOptionCounts = Array.from({ length: 9 }, (_, index) => index + 2);

const pollTimeItemStates = [
  { name: 'default', selected: false },
  { name: 'selected', selected: true },
];

const pollTimeSample: PollTimeValue = {
  period: '오후',
  hour: 3,
  minute: 30,
};

const newPollQuestion = '러쉬의 가장 큰 강점은 무엇인가?';

const newPollEmpty: NewPollValue = {
  question: '',
  options: [
    { id: '1', value: '' },
    { id: '2', value: '' },
  ],
  date: null,
  time: null,
};

const newPollFilledOptions = [
  { id: '1', value: '브랜드 스토리' },
  { id: '2', value: '제품 경쟁력' },
  { id: '3', value: '고객 경험' },
];

export default function TestPage() {
  const [selected, setSelected] = useState<SearchResult | null>(null);
  const [readNotifications, setReadNotifications] = useState<NotificationType[]>([]);
  const [isNotificationOn, setIsNotificationOn] = useState(true);
  const [isPublic, setIsPublic] = useState(false);
  const [createClickCount, setCreateClickCount] = useState(0);
  const [clickedProject, setClickedProject] = useState('없음');
  const [boardAction, setBoardAction] = useState('없음');
  const [repliedMessage, setRepliedMessage] = useState('없음');
  const [replyTo, setReplyTo] = useState<ReplyTarget>();
  const [composerAction, setComposerAction] = useState('없음');
  const [cooldownEndsAt, setCooldownEndsAt] = useState<Record<string, number>>({});
  const [cardAction, setCardAction] = useState('없음');
  const [openedMeeting, setOpenedMeeting] = useState('없음');
  const [selectedMeeting, setSelectedMeeting] = useState('없음');
  const [visibleReminders, setVisibleReminders] = useState(reminders);
  const [reminderAction, setReminderAction] = useState('없음');
  const [callAction, setCallAction] = useState('없음');
  const [pollDefaultValue, setPollDefaultValue] = useState('');
  const [pollDeleteAction, setPollDeleteAction] = useState('없음');
  const [pollOptions, setPollOptions] = useState<PollOptionValue[]>([
    { id: '1', value: '' },
    { id: '2', value: '' },
  ]);
  const [pollTime, setPollTime] = useState<PollTimeValue>(pollTimeSample);
  const [pollDeadlineDate, setPollDeadlineDate] = useState<string | null>(null);
  const [pollDeadlineTime, setPollDeadlineTime] = useState<PollTimeValue | null>(null);

  const pollTomorrow = new Date();
  pollTomorrow.setDate(pollTomorrow.getDate() + 1);

  const pollFutureDate = `${pollTomorrow.getFullYear()}-${String(
    pollTomorrow.getMonth() + 1,
  ).padStart(2, '0')}-${String(pollTomorrow.getDate()).padStart(2, '0')}`;

  const pollDeadlineSamples = [
    { name: 'Empty', date: null, time: null },
    { name: 'Filled', date: pollFutureDate, time: pollTimeSample },
    { name: 'Date selected', date: pollFutureDate, time: null },
    { name: 'Error', date: '2026-11-22', time: pollTimeSample },
  ];

  const [newPollValue, setNewPollValue] = useState<NewPollValue>(newPollEmpty);

  const [newPollFormKey, setNewPollFormKey] = useState(0);

  const [newPollResult, setNewPollResult] = useState('등록 전');

  const newPollReady: NewPollValue = {
    question: newPollQuestion,
    options: newPollFilledOptions,
    date: pollFutureDate,
    time: pollTimeSample,
  };

  const newPollSamples: {
    name: string;
    value: NewPollValue;
  }[] = [
    {
      name: 'Empty',
      value: newPollEmpty,
    },
    {
      name: 'Ready',
      value: newPollReady,
    },
    {
      name: 'Date picker',
      value: {
        ...newPollReady,
        date: null,
        time: null,
      },
    },
    {
      name: 'Time picker',
      value: {
        ...newPollReady,
        time: null,
      },
    },
    {
      name: 'Error',
      value: {
        question: '',
        options: [
          { id: '1', value: '브랜드 스토리' },
          { id: '2', value: '브랜드 스토리' },
          { id: '3', value: '고객 경험' },
        ],
        date: '2026-11-22',
        time: pollTimeSample,
      },
    },
    {
      name: 'Max options',
      value: {
        ...newPollReady,
        options: pollOptionLabels.map((label, index) => ({
          id: String(index + 1),
          value: label,
        })),
      },
    },
  ];

  return (
    <main className="bg-gray-black text-gray-white min-h-screen p-8">
      <section className="mb-16">
        <h1 className="mb-4">Button</h1>
        {buttonStates.map(({ variant, label, states }) => (
          <div key={variant} className="mb-8">
            <h2 className="mb-4">{variant}</h2>
            <ul className="flex flex-wrap gap-8">
              {states.map((state) => (
                <li key={state} className="flex flex-col items-center gap-2">
                  <Button
                    variant={variant}
                    disabled={state === 'disabled'}
                    className={fixedStateClasses[state]}
                  >
                    {label}
                  </Button>
                  <span>{state in fixedStateClasses ? `${state} (고정)` : state}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section className="mb-16">
        <h1 className="mb-4">ChatBackButton</h1>
        <ChatBackButton />
      </section>
      <section className="mb-16">
        <h1 className="mb-4">ReplyQuote</h1>
        {replyQuoteWidths.map(({ name, className }) => (
          <div key={name} className="mb-8">
            <h2 className="mb-4">{name}</h2>
            <ul className="flex flex-col gap-5">
              {replyQuotes.map(({ label, content }) => (
                <li key={label} className={`flex flex-col gap-2 ${className}`}>
                  <span>{label}</span>
                  <ReplyQuote targetName="김가은" content={content} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section className="mb-16">
        <h1 className="mb-4">ChatMessage</h1>
        <p className="mb-4">답장 클릭: {repliedMessage}</p>
        <div className="bg-gray-white text-gray-black flex max-w-250 flex-col gap-10 rounded-xl p-6">
          {otherMessageStates.map(({ name, highlighted, className }) => (
            <div key={name}>
              <h2 className="mb-4">상대 메시지 / {name}</h2>
              <ul className="flex flex-col gap-5">
                {otherMessages.map(({ label, message }) => (
                  <li key={label} className="flex flex-col gap-2">
                    <span>{label}</span>
                    <div className={className}>
                      <ChatMessage
                        message={message}
                        highlighted={highlighted}
                        onReply={({ id, sender }) =>
                          setRepliedMessage(`${sender.nickname} (${label}, id ${id})`)
                        }
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="mb-4">내 메시지</h2>
            <ul className="flex flex-col gap-5">
              {mineMessages.map(({ label, message }) => (
                <li key={label} className="flex flex-col gap-2">
                  <span>{label}</span>
                  <ChatMessage message={message} isMine />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">PubbleCallNotice</h1>
        <ul className="bg-gray-white text-gray-black flex max-w-250 flex-col gap-5 rounded-xl p-6">
          <li className="flex flex-col gap-2">
            <span>기본 label</span>
            <PubbleCallNotice callerName="김서연" />
          </li>
          <li className="flex flex-col gap-2">
            <span>label 지정</span>
            <PubbleCallNotice callerName="김서연" label="결정 사항 정리" />
          </li>
          <li className="flex w-60 flex-col gap-2">
            <span>좁은 부모, 긴 이름</span>
            <PubbleCallNotice callerName="아주아주긴닉네임입니다" />
          </li>
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">UnreadDivider</h1>
        <ul className="bg-gray-white text-gray-black flex max-w-250 flex-col gap-5 rounded-xl p-6">
          <li className="flex flex-col gap-2">
            <span>기본 문구</span>
            <UnreadDivider />
          </li>
          <li className="flex flex-col gap-2">
            <span>text 지정</span>
            <UnreadDivider text="안 읽은 메시지가 12개 있어요" />
          </li>
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">ChatComposer</h1>
        <p className="mb-4">마지막 동작: {composerAction} (전송 내용은 콘솔에 출력)</p>
        <Button variant="secondary" className="mb-4" onClick={() => setReplyTo(replyTarget)}>
          답장 대상 지정
        </Button>
        <div className="bg-gray-1 flex min-h-140 max-w-250 flex-col justify-end rounded-xl p-6">
          <ChatComposer
            replyTo={replyTo}
            onCancelReply={() => setReplyTo(undefined)}
            onCommand={(command) => setComposerAction(`명령어 ${command}`)}
            onSend={(draft) => {
              console.log('onSend', draft);
              setComposerAction(
                `전송 "${draft.text}", 첨부 ${draft.attachments.length}개, 답장 ${draft.replyTo?.targetName ?? '없음'}`,
              );
            }}
          />
        </div>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">PubbleCallButton</h1>
        <p className="mb-4">마지막 동작: {callAction}</p>
        <ul className="bg-gray-white text-gray-black flex max-w-250 gap-10 rounded-xl p-6">
          {pubbleCooldowns.map(({ label, duration }) => (
            <li key={label} className="flex w-60 flex-col items-end gap-4">
              <span>{label}</span>
              <PubbleCallButton
                cooldownEndsAt={cooldownEndsAt[label]}
                onCall={() => {
                  setCooldownEndsAt((current) => ({ ...current, [label]: Date.now() + duration }));
                  setCallAction(`${label} 호출`);
                }}
                onCooldownEnd={() => setCallAction(`${label} 종료`)}
              />
            </li>
          ))}
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">PubbleCategoryChip</h1>
        <ul className="bg-gray-white flex max-w-250 flex-wrap gap-4 rounded-xl p-6">
          {pubbleCategories.map((category) => (
            <li key={category}>
              <PubbleCategoryChip type={category} />
            </li>
          ))}
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">PubbleCard</h1>
        <p className="mb-4">마지막 동작: {cardAction}</p>
        <ul className="bg-gray-white text-gray-black flex max-w-250 flex-col gap-8 rounded-xl p-6">
          {pubbleCards.map(({ name, card }) => (
            <li key={card.id} className="flex flex-col gap-2">
              <span>{name}</span>
              <PubbleCard card={card} onAction={setCardAction} />
            </li>
          ))}
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">PreviousMeetingRecord</h1>
        <p className="mb-4">마지막 클릭: {openedMeeting}</p>
        <ul className="bg-gray-white text-gray-black flex max-w-250 flex-col gap-4 rounded-xl p-4">
          {previousMeetingRecords.map(({ label, ...meeting }) => (
            <li key={label} className="flex flex-col gap-2">
              <span>{label}</span>
              <PreviousMeetingRecord {...meeting} onClick={() => setOpenedMeeting(label)} />
            </li>
          ))}
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">PreviousMeetingSummary</h1>
        <p className="mb-4">마지막 선택: {selectedMeeting}</p>
        <ul className="flex max-w-250 flex-col gap-8">
          {previousMeetingSummaries.map(({ label, meetings }) => (
            <li key={label} className="flex flex-col gap-2">
              <span>{label}</span>
              <div className="bg-gray-0 text-gray-4 flex min-h-140 flex-col gap-4 rounded-xl p-2">
                <PreviousMeetingSummary
                  meetings={meetings}
                  onSelectMeeting={(id) => setSelectedMeeting(`${label} · id ${id}`)}
                />
                <p>목록이 펼쳐져도 이 채팅 내용은 밀려나지 않아요.</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">ChatReminderStack</h1>
        <p className="mb-4">마지막 동작: {reminderAction}</p>
        <Button
          variant="secondary"
          className="mb-4"
          onClick={() => {
            setVisibleReminders(reminders);
            setReminderAction('초기화');
          }}
        >
          리마인더 다시 채우기
        </Button>
        <div className="bg-gray-white flex h-140 max-w-250 flex-col gap-4 rounded-xl p-2">
          <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto">
            {otherMessages.map(({ label, message }) => (
              <ChatMessage key={label} message={message} />
            ))}
          </div>
          <ChatReminderStack
            reminders={visibleReminders}
            onAction={({ id, type }) => setReminderAction(`버튼 클릭: ${type} (id ${id})`)}
            onDismiss={(id) => {
              setVisibleReminders((current) => current.filter((reminder) => reminder.id !== id));
              setReminderAction(`닫기: id ${id}`);
            }}
          />
          <ChatComposer onSend={({ text }) => setReminderAction(`전송 "${text}"`)} />
        </div>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">PubbleSummaryCard</h1>
        <div className="bg-gray-white max-w-250 rounded-xl p-6">
          <PubbleSummaryCard {...pubbleSummary} />
        </div>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">ProjectBoard</h1>
        <p className="mb-4">마지막 동작: {boardAction}</p>
        <div className="bg-gray-1 grid grid-cols-2 gap-6 p-6">
          {[[], projects].map((list) => (
            <div key={list.length} className="flex h-140 flex-col gap-2">
              <span className="text-gray-black">{list.length ? '프로젝트 있음' : '빈 상태'}</span>
              <div className="min-h-0 flex-1">
                <ProjectBoard
                  projects={list}
                  onCreateProject={() => setBoardAction('새 프로젝트')}
                  onSelectProject={(id) =>
                    setBoardAction(`프로젝트 선택: ${projects.find((p) => p.id === id)?.name}`)
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">ProjectRow</h1>
        <p className="mb-4">클릭한 프로젝트: {clickedProject}</p>
        <ul className="flex max-w-200 flex-col gap-5">
          {projectRows.map(({ label, ...project }) => (
            <li key={label} className="flex flex-col gap-2">
              <span>{label}</span>
              <ProjectRow {...project} onClick={() => setClickedProject(project.name)} />
            </li>
          ))}
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">ProjectEmptyState</h1>
        <p className="mb-4">새 프로젝트 클릭: {createClickCount}회</p>
        <ProjectEmptyState onCreateProject={() => setCreateClickCount((count) => count + 1)} />
      </section>
      <section className="mb-16">
        <h1 className="mb-4">Toggle</h1>
        <ul className="flex flex-col gap-4">
          <li className="flex items-center gap-3">
            <Toggle
              checked={isNotificationOn}
              onChange={setIsNotificationOn}
              aria-label="알림 받기"
            />
            <span>알림 받기: {isNotificationOn ? '켜짐' : '꺼짐'}</span>
          </li>
          <li className="flex items-center gap-3">
            <Toggle checked={isPublic} onChange={setIsPublic} aria-label="프로젝트 공개" />
            <span>프로젝트 공개: {isPublic ? '켜짐' : '꺼짐'}</span>
          </li>
          <li className="flex items-center gap-3">
            <Toggle checked onChange={() => {}} disabled aria-label="비활성 켜짐" />
            <Toggle checked={false} onChange={() => {}} disabled aria-label="비활성 꺼짐" />
            <span>disabled (켜짐 / 꺼짐)</span>
          </li>
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">Header</h1>
        <div className="bg-gray-1 min-h-80 p-10">
          <Header user={{ nickname: '김준', color: 'orange' }} hasUnreadNotification />
        </div>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">Avatar</h1>
        <h2 className="mb-4">이미지 있음 / 로드 실패</h2>
        <ul className="mb-8 flex flex-wrap gap-8">
          <li className="flex flex-col items-center gap-2">
            <Avatar nickname="김지후" imageUrl={heroImage} />
            <span>이미지 있음</span>
          </li>
          <li className="flex flex-col items-center gap-2">
            <Avatar nickname="김지후" imageUrl="/not-found.png" color="blue" />
            <span>로드 실패</span>
          </li>
        </ul>
        <h2 className="mb-4">이미지 없음 (색상)</h2>
        <ul className="mb-8 flex flex-wrap gap-8">
          {avatarColors.map((color) => (
            <li key={color} className="flex flex-col items-center gap-2">
              <Avatar nickname="김지후" color={color} />
              <span>{color}</span>
            </li>
          ))}
        </ul>
        <h2 className="mb-4">작은 크기 (size="sm")</h2>
        <ul className="bg-gray-white mb-8 flex w-fit flex-wrap gap-8 rounded-xl p-4">
          {avatarColors.map((color) => (
            <li key={color}>
              <Avatar nickname="김지후" color={color} size="sm" />
            </li>
          ))}
          <li>
            <Avatar nickname="김지후" imageUrl={heroImage} size="sm" />
          </li>
        </ul>
        <h2 className="mb-4">닉네임</h2>
        <ul className="flex flex-wrap gap-8">
          {avatarNicknames.map((nickname) => (
            <li key={nickname} className="flex flex-col items-center gap-2">
              <Avatar nickname={nickname} />
              <span className="whitespace-pre">"{nickname}"</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">SearchResultItem</h1>
        <div className="flex flex-wrap gap-8">
          {resultStates.map((state) => (
            <div key={state} className="flex w-81.25 flex-col gap-2">
              <ul role="listbox" aria-label={state}>
                <SearchResultItem
                  id={1}
                  title="러쉬 브랜드 소비자 인식 분석"
                  category="프로젝트"
                  state={state}
                />
              </ul>
              <span>{state}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-16 min-h-130">
        <h1 className="mb-4">HeaderSearch</h1>
        <p className="mb-4">
          선택한 항목: {selected ? `${selected.title} (${selected.category})` : '없음'}
        </p>
        <HeaderSearch
          placeholder="프로젝트, 일정 검색"
          defaultQuery="러쉬"
          onSelect={setSelected}
        />
      </section>
      <h1>IconButton</h1>
      {icons.map(({ name, label, icon }) =>
        [false, true].map((hasBadge) => (
          <section key={`${name}-${hasBadge}`} className="mt-8">
            <h2>
              {name} / {hasBadge ? '뱃지 있음' : '뱃지 없음'}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-8">
              {states.map((state) => (
                <li key={state.name} className="flex w-20 flex-col items-center gap-2">
                  <IconButton icon={icon} aria-label={label} hasBadge={hasBadge} {...state.props} />
                  <span>{state.name}</span>
                </li>
              ))}
            </ul>
          </section>
        )),
      )}
      <section className="mt-16">
        <h1 className="mb-6">NotificationItem</h1>

        <div className="flex gap-8 overflow-x-auto">
          <div className="flex shrink-0 flex-col gap-4">
            <h2>Unread</h2>

            {notificationSamples.map((item) => (
              <NotificationItem
                key={item.type}
                {...item}
                time="방금 전"
                isRead={readNotifications.includes(item.type)}
                onRead={() => setReadNotifications((prev) => [...prev, item.type])}
              />
            ))}
          </div>

          <div className="flex shrink-0 flex-col gap-4">
            <h2>Read</h2>

            {notificationSamples.map((item) => (
              <NotificationItem key={item.type} {...item} time="방금 전" isRead={true} />
            ))}
          </div>
        </div>
      </section>

      <section className="mb-16">
        <h1 className="mb-4">PollOptionInput</h1>
        <h2 className="mb-4">Variants</h2>
        <ul className="bg-gray-white text-gray-black flex w-fit flex-col gap-5 rounded-xl p-6">
          {pollOptionInputStates.map(({ name, value, error, className }) => (
            <li key={name} className="flex flex-col gap-2">
              <span>{name}</span>
              <PollOptionInput
                number={1}
                value={value}
                error={error}
                className={className}
                onChange={() => {}}
              />
            </li>
          ))}
        </ul>

        <h2 className="mt-8 mb-4">Interaction</h2>
        <p className="mb-4">입력한 내용: {pollDefaultValue || '없음'}</p>
        <div className="bg-gray-white text-gray-black w-fit rounded-xl p-6">
          <PollOptionInput number={1} value={pollDefaultValue} onChange={setPollDefaultValue} />
        </div>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">PollDeleteButton</h1>
        <h2 className="mb-4">Variants</h2>
        <ul className="bg-gray-white text-gray-black flex w-fit flex-wrap gap-8 rounded-xl p-6">
          {pollDeleteButtonStates.map(({ name, disabled, className }) => (
            <li key={name} className="flex flex-col items-center gap-2">
              <PollDeleteButton disabled={disabled} className={className} />
              <span>{name}</span>
            </li>
          ))}
        </ul>

        <h2 className="mt-8 mb-4">Interaction</h2>
        <p className="mb-4">마지막 동작: {pollDeleteAction}</p>
        <ul className="bg-gray-white text-gray-black flex w-fit gap-8 rounded-xl p-6">
          <li className="flex flex-col items-center gap-2">
            <PollDeleteButton onClick={() => setPollDeleteAction('삭제 버튼 클릭')} />
            <span>default / hover</span>
          </li>
          <li className="flex flex-col items-center gap-2">
            <PollDeleteButton disabled onClick={() => setPollDeleteAction('disabled 버튼 클릭')} />
            <span>disabled</span>
          </li>
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">PollOptionList</h1>
        <h2 className="mb-4">Variants</h2>
        <ul className="flex flex-wrap items-start gap-8">
          {pollOptionCounts.map((count) =>
            [false, true].map((filled) => (
              <li
                key={`${count}-${filled}`}
                className="bg-gray-white text-gray-black flex w-fit flex-col gap-4 rounded-xl p-6"
              >
                <span>
                  Count={count}, Filled={filled ? 'True' : 'False'}
                </span>
                <PollOptionList
                  options={Array.from({ length: count }, (_, index) => ({
                    id: String(index + 1),
                    value: filled ? pollOptionLabels[index] : '',
                  }))}
                  onChange={() => {}}
                />
              </li>
            )),
          )}
        </ul>

        <h2 className="mt-8 mb-4">Interaction</h2>
        <p className="mb-4">선택지 개수: {pollOptions.length}개</p>
        <Button
          variant="secondary"
          className="mb-4"
          onClick={() =>
            setPollOptions([
              { id: '1', value: '' },
              { id: '2', value: '' },
            ])
          }
        >
          선택지 초기화
        </Button>
        <div className="bg-gray-white text-gray-black w-fit rounded-xl p-6">
          <PollOptionList options={pollOptions} onChange={setPollOptions} />
        </div>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">PollTimeItem</h1>
        <h2 className="mb-4">Variants</h2>
        <ul className="bg-gray-white text-gray-black flex w-fit gap-8 rounded-xl p-6">
          {pollTimeItemStates.map(({ name, selected }) => (
            <li key={name} className="flex flex-col items-center gap-2">
              <PollTimeItem label="오후" selected={selected} />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">PollTimePicker</h1>
        <h2 className="mb-4">Design</h2>
        <div className="bg-gray-white text-gray-black w-fit rounded-xl p-6">
          <PollTimePicker value={pollTimeSample} onChange={() => {}} />
        </div>

        <h2 className="mt-8 mb-4">Interaction</h2>
        <p className="mb-4">
          선택한 시간: {pollTime.period} {pollTime.hour}:{String(pollTime.minute).padStart(2, '0')}
        </p>
        <div className="bg-gray-white text-gray-black w-fit rounded-xl p-6">
          <PollTimePicker value={pollTime} onChange={setPollTime} />
        </div>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">PollDeadlineField</h1>
        <h2 className="mb-4">Variants</h2>
        <ul className="flex flex-wrap items-start gap-8">
          {pollDeadlineSamples.map(({ name, date, time }) => (
            <li
              key={name}
              className="bg-gray-white text-gray-black flex w-fit flex-col gap-4 rounded-xl p-6"
            >
              <span>{name}</span>
              <PollDeadlineField
                date={date}
                time={time}
                onDateChange={() => {}}
                onTimeChange={() => {}}
              />
            </li>
          ))}
        </ul>

        <h2 className="mt-8 mb-4">Picker Variants</h2>
        <ul className="flex flex-wrap items-start gap-8">
          <li className="bg-gray-white text-gray-black flex min-h-140 w-fit flex-col justify-end gap-4 rounded-xl p-6">
            <span>Date picker (날짜 버튼 클릭)</span>
            <PollDeadlineField
              date={null}
              time={null}
              onDateChange={() => {}}
              onTimeChange={() => {}}
            />
          </li>
          <li className="bg-gray-white text-gray-black flex min-h-140 w-fit flex-col justify-end gap-4 rounded-xl p-6">
            <span>Time picker (시간 버튼 클릭)</span>
            <PollDeadlineField
              date={pollFutureDate}
              time={null}
              onDateChange={() => {}}
              onTimeChange={() => {}}
            />
          </li>
        </ul>

        <h2 className="mt-8 mb-4">Interaction</h2>
        <p className="mb-4">
          선택한 날짜: {pollDeadlineDate ?? '없음'} / 선택한 시간:{' '}
          {pollDeadlineTime
            ? `${pollDeadlineTime.period} ${pollDeadlineTime.hour}:${String(
                pollDeadlineTime.minute,
              ).padStart(2, '0')}`
            : '없음'}
        </p>
        <Button
          variant="secondary"
          className="mb-4"
          onClick={() => {
            setPollDeadlineDate(null);
            setPollDeadlineTime(null);
          }}
        >
          마감 설정 초기화
        </Button>
        <div className="bg-gray-white text-gray-black flex min-h-140 w-fit flex-col justify-end rounded-xl p-6">
          <PollDeadlineField
            date={pollDeadlineDate}
            time={pollDeadlineTime}
            onDateChange={setPollDeadlineDate}
            onTimeChange={setPollDeadlineTime}
          />
        </div>
      </section>

      <section className="mb-16">
        <h1 className="mb-4">NewPollForm</h1>
        <h2 className="mb-4">Variants</h2>

        <ul className="flex flex-wrap items-start gap-8">
          {newPollSamples.map((sample) => (
            <li
              key={sample.name}
              className="bg-gray-white text-gray-black flex w-fit flex-col gap-4 rounded-xl p-6"
            >
              <span>{sample.name}</span>

              <NewPollForm
                value={sample.value}
                onChange={() => {}}
                onCreate={() => {}}
                onClose={() => {}}
              />
            </li>
          ))}
        </ul>

        <h2 className="mt-8 mb-4">Interaction</h2>
        <p className="mb-4">{newPollResult}</p>

        <div className="bg-gray-white text-gray-black w-fit rounded-xl p-6">
          <NewPollForm
            key={newPollFormKey}
            value={newPollValue}
            onChange={setNewPollValue}
            onCreate={(value) =>
              setNewPollResult(`등록 완료: ${value.question} / 선택지 ${value.options.length}개`)
            }
            onClose={() => {
              setNewPollValue(newPollEmpty);
              setNewPollFormKey((prev) => prev + 1);
              setNewPollResult('취소');
            }}
          />
        </div>
      </section>
    </main>
  );
}
