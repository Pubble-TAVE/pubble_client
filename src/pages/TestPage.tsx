import { useState } from 'react';
import heroImage from '@/assets/hero.png';
import BellIcon from '@/assets/icons/bell.svg?react';
import SettingsIcon from '@/assets/icons/settings.svg?react';
import Avatar, { type AvatarColor } from '@/components/common/Avatar';
import IconButton, { type IconButtonProps } from '@/components/common/IconButton';
import Header from '@/components/layout/Header/Header';
import HeaderSearch from '@/components/layout/Header/HeaderSearch';
import SearchResultItem, { type SearchResult } from '@/components/layout/Header/SearchResultItem';
import FilterChip, { type FilterCategory } from '@/features/dashboard/components/FilterChip';
import SummaryAvatar, {
  type SummaryAvatarColor,
} from '@/features/dashboard/components/SummaryAvatar';
import AgendaSelect, { type Agenda } from '@/features/dashboard/components/AgendaSelect';
import MeetingDashboardEmpty from '@/features/dashboard/components/MeetingDashboardEmpty';
import PollOption from '@/features/dashboard/components/PollOption';
import PollButton from '@/features/dashboard/components/PollButton';
import PollCard from '@/features/dashboard/components/PollCard';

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

const avatarColors: AvatarColor[] = ['main', 'blue', 'pink', 'yellow', 'green', 'orange', 'purple'];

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

const resultStates = ['default', 'hover'] as const;

const filterSamples: {
  category: FilterCategory;
  count: number;
}[] = [
  { category: '전체', count: 8 },
  { category: '일치', count: 2 },
  { category: '불일치', count: 2 },
  { category: '신규', count: 2 },
  { category: '확인 필요', count: 2 },
];

const summaryAvatarColors: SummaryAvatarColor[] = ['indigo', 'teal', 'coral', 'mustard', 'slate'];

const agendaSamples: Agenda[] = [
  {
    id: '1',
    title: '러쉬는 호들갑인가?',
    date: '11.22',
  },
  {
    id: '2',
    title: '러쉬의 브랜드 경험을 어떻게 조사할까?',
    date: '11.20',
  },
  {
    id: '3',
    title: '러쉬를 조사 대상으로 선정할까?',
    date: '11.18',
  },
  {
    id: '4',
    title: '주목할 만한 브랜드는 무엇일까?',
    date: '11.16',
  },
  {
    id: '5',
    title: '최근 브랜드 동향은?',
    date: '11.13',
  },
  {
    id: '6',
    title: '현재 페스티벌의 핫이슈는 무엇일까?',
    date: '11.10',
  },
  {
    id: '7',
    title: '어떤 브랜드를 조사할까?',
    date: '11.07',
  },
];

const pollCardOptions = [
  { id: '1', label: '선한 호들갑', count: 6 },
  { id: '2', label: '부정적인 호들갑', count: 0 },
  { id: '3', label: '중립', count: 2 },
];

const pollCardResult1 = [
  { id: '1', label: '선한 호들갑', count: 7, percent: 78 },
  { id: '2', label: '부정적인 호들갑', count: 0, percent: 0 },
  { id: '3', label: '중립', count: 2, percent: 22 },
];

const pollCardResult2 = [
  { id: '1', label: '선한 호들갑', count: 6, percent: 67 },
  { id: '2', label: '부정적인 호들갑', count: 1, percent: 11 },
  { id: '3', label: '중립', count: 2, percent: 22 },
];

const pollCardResult3 = [
  { id: '1', label: '선한 호들갑', count: 6, percent: 67 },
  { id: '2', label: '부정적인 호들갑', count: 0, percent: 0 },
  { id: '3', label: '중립', count: 3, percent: 33 },
];

export default function TestPage() {
  const [selected, setSelected] = useState<SearchResult | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<FilterCategory>('전체');
  const [selectedAgendaId, setSelectedAgendaId] = useState('1');
  const [emptyAgendaId, setEmptyAgendaId] = useState('before');

  return (
    <main className="bg-gray-black text-gray-white min-h-screen p-8">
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
        <h1 className="mb-6">FilterChip</h1>

        <div className="flex flex-col gap-6">
          <div>
            <h2 className="mb-3">Off</h2>
            <div className="flex flex-wrap gap-2">
              {filterSamples.map((item) => (
                <FilterChip key={item.category} {...item} selected={false} />
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-3">On</h2>
            <div className="flex flex-wrap gap-2">
              {filterSamples.map((item) => (
                <FilterChip key={item.category} {...item} selected={true} />
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-3">Interactive</h2>
            <div className="flex flex-wrap gap-2">
              {filterSamples.map((item) => (
                <FilterChip
                  key={item.category}
                  {...item}
                  selected={selectedFilter === item.category}
                  onClick={() => setSelectedFilter(item.category)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <h1 className="mb-6">SummaryAvatar</h1>

        <div className="flex flex-wrap gap-6">
          {summaryAvatarColors.map((color) => (
            <div key={color} className="flex flex-col items-center gap-2">
              <SummaryAvatar color={color} />
              <span>{color}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h1 className="mb-6">AgendaSelect</h1>

        <div className="bg-gray-white min-h-[400px] w-fit min-w-[324px] rounded-xl p-8">
          <AgendaSelect
            agendas={agendaSamples}
            selectedId={selectedAgendaId}
            onSelect={setSelectedAgendaId}
          />
        </div>
      </section>

      <section className="mt-16">
        <h1 className="mb-6">MeetingDashboardEmpty</h1>

        <div className="h-175">
          <MeetingDashboardEmpty
            agendas={[
              {
                id: 'before',
                title: '회의 시작 전',
                date: '11.22',
              },
            ]}
            selectedId={emptyAgendaId}
            onSelect={setEmptyAgendaId}
          />
        </div>
      </section>

      <section className="mt-16">
        <h1 className="mb-6">PollOption</h1>

        <div className="flex flex-wrap gap-6">
          <div className="flex flex-col gap-2">
            <span>Default</span>
            <PollOption label="선한 호들갑" count={4} />
          </div>

          <div className="flex flex-col gap-2">
            <span>Hover</span>
            <PollOption label="선한 호들갑" count={4} state="hover" />
          </div>

          <div className="flex flex-col gap-2">
            <span>Selected</span>
            <PollOption label="선한 호들갑" count={4} state="selected" />
          </div>

          <div className="flex flex-col gap-2">
            <span>Result-Mine</span>
            <PollOption label="선한 호들갑" count={4} percent={71} state="result-mine" />
          </div>

          <div className="flex flex-col gap-2">
            <span>Result-Other</span>
            <PollOption label="선한 호들갑" count={2} percent={29} state="result-other" />
          </div>
        </div>
      </section>

      <section className="mt-16">
        <h1 className="mb-6">PollButton</h1>

        <div className="flex flex-wrap gap-6">
          <div className="flex flex-col gap-2">
            <span>Primary / Default</span>
            <PollButton variant="primary" state="default" />
          </div>

          <div className="flex flex-col gap-2">
            <span>Primary / Hover</span>
            <PollButton variant="primary" state="hover" />
          </div>

          <div className="flex flex-col gap-2">
            <span>Primary / Disabled</span>
            <PollButton variant="primary" state="disabled" />
          </div>

          <div className="flex flex-col gap-2">
            <span>Secondary / Default</span>
            <PollButton variant="secondary" state="default" />
          </div>

          <div className="flex flex-col gap-2">
            <span>Secondary / Hover</span>
            <PollButton variant="secondary" state="hover" />
          </div>

          <div className="flex flex-col gap-2">
            <span>Secondary / Disabled</span>
            <PollButton variant="secondary" state="disabled" />
          </div>
        </div>
      </section>

      <section className="mt-16">
        <h1 className="mb-6">PollCard</h1>

        <div className="flex flex-wrap items-start gap-6">
          <div className="flex flex-col gap-2">
            <span>투표 전 / 선택 없음</span>
            <PollCard
              question="러쉬는 어떤 호들갑인가?"
              options={pollCardOptions}
              participantCount={8}
              totalCount={9}
              deadline="22:45 마감"
              state="before"
              progressPercent={(268 / 303) * 100}
            />
          </div>

          {['1', '2', '3'].map((id) => (
            <div key={`selected-${id}`} className="flex flex-col gap-2">
              <span>선택함 / 선택 {id}</span>
              <PollCard
                question="러쉬는 어떤 호들갑인가?"
                options={pollCardOptions}
                participantCount={8}
                totalCount={9}
                deadline="22:45 마감"
                state="selected"
                selectedId={id}
                progressPercent={(268 / 303) * 100}
              />
            </div>
          ))}

          {[pollCardResult1, pollCardResult2, pollCardResult3].map((options, index) => (
            <div key={`completed-${index}`} className="flex flex-col gap-2">
              <span>투표 완료 / 선택 {index + 1}</span>
              <PollCard
                question="러쉬는 어떤 호들갑인가?"
                options={options}
                participantCount={9}
                totalCount={9}
                deadline="22:45 마감"
                state="completed"
                selectedId={String(index + 1)}
                progressPercent={(301 / 303) * 100}
              />
            </div>
          ))}

          {['1', '2', '3'].map((id) => (
            <div key={`editing-${id}`} className="flex flex-col gap-2">
              <span>수정 중 / 선택 {id}</span>
              <PollCard
                question="러쉬는 어떤 호들갑인가?"
                options={pollCardOptions}
                participantCount={9}
                totalCount={9}
                deadline="22:45 마감"
                state="editing"
                selectedId={id}
                progressPercent={(301 / 303) * 100}
              />
            </div>
          ))}

          <div className="flex flex-col gap-2">
            <span>종료 / 선택 1</span>
            <PollCard
              question="러쉬는 어떤 호들갑인가?"
              options={pollCardResult1}
              participantCount={9}
              totalCount={9}
              deadline="11/22 · 22:45 종료"
              state="closed"
              selectedId="1"
              progressPercent={(301 / 303) * 100}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
