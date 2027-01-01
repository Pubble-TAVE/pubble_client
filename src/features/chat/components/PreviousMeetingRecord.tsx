import ChevronRightIcon from '@/assets/icons/chevron-right-small.svg?react';
import { cn } from '@/shared/utils/cn';
import { formatMonthDay } from '@/shared/utils/date';

interface PreviousMeetingRecordProps {
  date: Date | string;
  title: string;
  isNew?: boolean;
  onClick: () => void;
}

export default function PreviousMeetingRecord({
  date,
  title,
  isNew = false,
  onClick,
}: PreviousMeetingRecordProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="hover:bg-main-4 flex w-full cursor-pointer items-center gap-3 rounded-xl py-3 pr-3 pl-4 text-left transition-colors duration-200 ease-in-out"
    >
      <span className="flex min-w-0 flex-1 flex-col gap-px">
        <span className="flex items-center gap-2">
          <span className="text-caption1-bold text-secondary-1">{formatMonthDay(date)}</span>
          {isNew && (
            <span className="bg-secondary-1 text-caption2-bold text-gray-white rounded-xl px-2">
              NEW
            </span>
          )}
        </span>
        <span
          className={cn(
            'text-gray-black truncate',
            isNew ? 'text-body3-bold' : 'text-body3-medium',
          )}
        >
          {title}
        </span>
      </span>
      <ChevronRightIcon aria-hidden="true" className="text-gray-3 shrink-0" />
    </button>
  );
}
