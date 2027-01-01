import { cn } from '@/shared/utils/cn';
import radioDefault from '@/assets/dashboard/poll-radio-default.svg';
import radioHover from '@/assets/dashboard/poll-radio-hover.svg';
import radioSelected from '@/assets/dashboard/poll-radio-selected.svg';
import resultCheck from '@/assets/dashboard/poll-result-check.svg';

export type PollOptionState = 'default' | 'hover' | 'selected' | 'result-mine' | 'result-other';

interface PollOptionProps {
  label: string;
  count: number;
  percent?: number;
  state?: PollOptionState;
  onClick?: () => void;
  className?: string;
}

const stateClasses: Record<PollOptionState, string> = {
  default: 'bg-gray-white after:border-gray-2 hover:bg-secondary-5 hover:after:border-secondary-3',
  hover: 'bg-secondary-5 after:border-secondary-3',
  selected: 'bg-secondary-5 after:border-secondary-1 after:border-[0.09375rem]',
  'result-mine': 'bg-gray-white after:border-secondary-1 after:border-[0.09375rem]',
  'result-other': 'bg-gray-white after:border-gray-2',
};

export default function PollOption({
  label,
  count,
  percent = 0,
  state = 'default',
  onClick,
  className,
}: PollOptionProps) {
  const isSelected = state === 'selected';
  const isMine = state === 'result-mine';
  const isResult = isMine || state === 'result-other';

  const resultPercent = Math.min(100, Math.max(0, percent));

  return (
    <button
      type="button"
      disabled={isResult}
      aria-pressed={isResult ? undefined : isSelected}
      onClick={onClick}
      className={cn(
        "group relative flex w-75.25 max-w-full shrink-0 items-center gap-3 overflow-hidden rounded-xl px-3.5 py-3.25 text-left after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:border after:content-[''] enabled:cursor-pointer",
        stateClasses[state],
        className,
      )}
    >
      {isResult && (
        <span
          aria-hidden="true"
          className={cn('absolute inset-y-0 left-0', isMine ? 'bg-secondary-4' : 'bg-gray-1')}
          style={{ width: `${resultPercent}%` }}
        />
      )}

      <span className="relative flex size-5 shrink-0 items-center justify-center">
        {state === 'default' && (
          <>
            <img src={radioDefault} alt="" className="group-hover:hidden" />
            <img src={radioHover} alt="" className="hidden group-hover:block" />
          </>
        )}

        {state === 'hover' && <img src={radioHover} alt="" />}

        {isSelected && <img src={radioSelected} alt="" />}

        {isMine && (
          <span className="bg-secondary-1 flex size-4.5 items-center justify-center rounded-full">
            <img src={resultCheck} alt="" />
          </span>
        )}
      </span>

      <span className="relative flex min-w-0 flex-1 flex-col gap-px">
        <span
          className={cn(
            'truncate',
            isSelected || isMine
              ? 'text-body3-bold text-secondary-1'
              : 'text-body3-medium text-gray-black',
          )}
        >
          {label}
        </span>

        <span className={cn('text-caption1-regular', isMine ? 'text-gray-5' : 'text-gray-4')}>
          {count}명
        </span>
      </span>

      {isResult && (
        <span
          className={cn(
            'relative shrink-0',
            isMine ? 'text-body3-bold text-secondary-1' : 'text-body3-medium text-gray-5',
          )}
        >
          {resultPercent}%
        </span>
      )}
    </button>
  );
}
