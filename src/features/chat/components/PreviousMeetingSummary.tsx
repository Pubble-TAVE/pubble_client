import { useCallback, useId, useRef, useState } from 'react';
import ChevronDownIcon from '@/assets/icons/chevron-down-small.svg?react';
import ChevronUpIcon from '@/assets/icons/chevron-up-small.svg?react';
import SpeakerIcon from '@/assets/icons/speaker.svg?react';
import PreviousMeetingRecord from '@/features/chat/components/PreviousMeetingRecord';
import type { PreviousMeeting } from '@/features/chat/types';
import { useDismiss } from '@/shared/hooks/useDismiss';
import { cn } from '@/shared/utils/cn';
import { formatMonthDay } from '@/shared/utils/date';

interface PreviousMeetingSummaryProps {
  meetings: PreviousMeeting[];
  onSelectMeeting: (id: number) => void;
}

export default function PreviousMeetingSummary({
  meetings,
  onSelectMeeting,
}: PreviousMeetingSummaryProps) {
  const panelId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const close = useCallback(() => {
    if (panelRef.current?.contains(document.activeElement)) barRef.current?.focus();
    setIsOpen(false);
  }, []);

  useDismiss(containerRef, isOpen, close);

  if (meetings.length === 0) return null;

  const [latest] = meetings;
  const ChevronIcon = isOpen ? ChevronUpIcon : ChevronDownIcon;

  return (
    <div ref={containerRef} className="relative w-full min-w-80">
      <button
        ref={barRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        onClick={() => setIsOpen((current) => !current)}
        className={cn(
          'bg-gray-white shadow-card text-caption1-medium flex h-11.5 w-full cursor-pointer items-center gap-3 rounded-xl pr-4 pl-3 text-left transition-colors duration-200 ease-in-out',
          isOpen ? 'border-secondary-1 border-selected' : 'border-gray-2 border',
        )}
      >
        <span className="bg-secondary-4 text-secondary-1 flex size-7 shrink-0 items-center justify-center rounded-xl">
          <SpeakerIcon aria-hidden="true" />
        </span>
        <span className="text-caption1-bold text-secondary-1 shrink-0">지난 회의</span>
        {isOpen ? (
          <span className="text-caption1-regular text-gray-4 min-w-0 flex-1 truncate">
            최근 회의에서 정해진 결론이에요
          </span>
        ) : (
          <span className="text-gray-black flex min-w-0 flex-1 items-center gap-2">
            <span className="text-caption1-bold shrink-0">
              {formatMonthDay(latest.date, { weekday: false })}
            </span>
            <span className="min-w-0 flex-1 truncate">{latest.title}</span>
          </span>
        )}
        <span className="text-gray-4 shrink-0">
          {isOpen ? '접기' : `결론 ${latest.conclusionCount}개`}
        </span>
        <ChevronIcon aria-hidden="true" className="text-gray-5 shrink-0" />
      </button>
      {isOpen && (
        <div
          ref={panelRef}
          id={panelId}
          className="bg-gray-white border-gray-1 shadow-dropdown absolute inset-x-0 top-full z-10 rounded-2xl border p-2"
        >
          <ul className="max-h-109 overflow-y-auto overscroll-contain">
            {meetings.map(({ id, date, title, isNew }) => (
              <li key={id}>
                <PreviousMeetingRecord
                  date={date}
                  title={title}
                  isNew={isNew}
                  onClick={() => onSelectMeeting(id)}
                />
              </li>
            ))}
          </ul>
          <div className="text-caption2-medium text-gray-4 flex items-center justify-between gap-2 px-3 pt-3 pb-2">
            <p>항목을 누르면 회의록이 열려요</p>
            <p>전체 회의록은 현황판 › 파일</p>
          </div>
        </div>
      )}
    </div>
  );
}
