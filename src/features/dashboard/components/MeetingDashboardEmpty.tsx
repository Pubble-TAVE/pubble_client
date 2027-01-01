import { useState } from 'react';
import AgendaSelect, { type Agenda } from './AgendaSelect';
import FilterChip, { type FilterCategory } from './FilterChip';

const tabs = ['현황판', '할 일', '투표', '파일'] as const;
type DashboardTab = (typeof tabs)[number];

const summaryFilters: FilterCategory[] = ['전체', '일치', '불일치', '신규', '확인 필요'];

const fileFilters = ['전체', '회의록', '사진·동영상', '문서'] as const;
type FileFilter = (typeof fileFilters)[number];

const emptyContents = {
  현황판: {
    title: '아직 요약된 내용이 없어요.',
    description: '회의가 시작되면 의견을 정리해 드려요.',
  },
  '할 일': {
    title: '아직 정해진 할 일이 없어요.',
    description: '회의에서 할 일이 정해지면 이곳에 모아 드려요.',
  },
  투표: {
    title: '아직 진행된 투표가 없어요.',
    description: '회의가 시작되면 투표를 만들어 결정할 수 있어요.',
  },
  파일: {
    title: '아직 모인 파일이 없어요.',
    description: '채팅에 올린 파일과 회의록이 이곳에 모여요.',
  },
};

interface MeetingDashboardEmptyProps {
  agendas: Agenda[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function MeetingDashboardEmpty({
  agendas,
  selectedId,
  onSelect,
}: MeetingDashboardEmptyProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>('현황판');

  const [summaryFilter, setSummaryFilter] = useState<FilterCategory>('전체');

  const [fileFilter, setFileFilter] = useState<FileFilter>('전체');

  const emptyContent = emptyContents[activeTab];

  return (
    <section className="shadow-dashboard bg-gray-white relative flex h-full min-h-0 w-94.75 max-w-full flex-col gap-4 rounded-[18px] px-5 pt-6 pb-5">
      <div className="relative z-10 flex w-full shrink-0 items-center">
        <AgendaSelect agendas={agendas} selectedId={selectedId} onSelect={onSelect} />
      </div>

      <div
        role="group"
        aria-label="현황판 탭"
        className="border-gray-1 flex h-10 w-full shrink-0 items-start border-b"
      >
        {tabs.map((tab) => {
          const isSelected = activeTab === tab;

          return (
            <button
              key={tab}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveTab(tab)}
              className={`flex min-w-0 flex-1 cursor-pointer items-center justify-center py-2.5 ${
                isSelected
                  ? 'border-gray-black text-body3-bold text-gray-black border-b-2'
                  : 'text-body3-medium text-gray-4'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {activeTab === '현황판' && (
        <div className="flex w-full shrink-0 flex-col gap-3">
          <div className="flex w-full gap-1 overflow-x-auto">
            {summaryFilters.map((category) => (
              <FilterChip
                key={category}
                category={category}
                count={0}
                selected={summaryFilter === category}
                onClick={() => setSummaryFilter(category)}
              />
            ))}
          </div>

          <div className="text-caption1-regular text-gray-4 flex min-h-[26px] items-center justify-between gap-2">
            <span>메시지 0개 · 0개 의견 묶음</span>
            <span className="shrink-0">회의 시작 전</span>
          </div>
        </div>
      )}

      {activeTab === '파일' && (
        <div className="flex w-fit max-w-full shrink-0 gap-1.5 self-start overflow-x-auto">
          {fileFilters.map((filter) => {
            const isSelected = fileFilter === filter;

            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setFileFilter(filter)}
                className={`bg-gray-white shrink-0 cursor-pointer rounded-xl border px-3 py-1.5 whitespace-nowrap ${
                  isSelected
                    ? 'border-secondary-1 text-caption1-bold text-secondary-1'
                    : 'border-gray-2 text-caption1-medium text-gray-5'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-2 overflow-y-auto p-4 text-center">
        <p className="text-heading-bold text-gray-black">{emptyContent.title}</p>

        <p className="text-body3-regular text-gray-4">{emptyContent.description}</p>
      </div>
    </section>
  );
}
