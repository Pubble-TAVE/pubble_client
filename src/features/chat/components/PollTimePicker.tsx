import { cn } from '@/shared/utils/cn';
import PollTimeItem from './PollTimeItem';

export interface PollTimeValue {
  period: '오전' | '오후';
  hour: number;
  minute: number;
}

interface PollTimePickerProps {
  value: PollTimeValue;
  onChange: (value: PollTimeValue) => void;
  className?: string;
}

const PERIODS = ['오전', '오후'] as const;
const HOURS = Array.from({ length: 12 }, (_, index) => index + 1);
const MINUTES = [0, 10, 20, 30, 40, 50];

export default function PollTimePicker({ value, onChange, className }: PollTimePickerProps) {
  return (
    <div
      className={cn(
        'border-gray-1 bg-gray-white flex w-64 flex-col gap-2 rounded-xl border p-3',
        'shadow-[0px_2px_8px_#1010100d]',
        className,
      )}
    >
      <span className="text-body3-bold text-gray-black w-full">시간 선택</span>

      <div className="flex w-full items-start gap-1.5 overflow-hidden">
        <div className="flex min-w-0 flex-1 [scrollbar-width:none] flex-col gap-1 overflow-x-hidden overflow-y-auto">
          {PERIODS.map((period) => (
            <PollTimeItem
              key={period}
              label={period}
              selected={value.period === period}
              onClick={() => onChange({ ...value, period })}
              className="w-full"
            />
          ))}
        </div>

        <div className="flex h-49 min-w-0 flex-1 [scrollbar-width:none] flex-col gap-1 overflow-x-hidden overflow-y-auto">
          {HOURS.map((hour) => (
            <PollTimeItem
              key={hour}
              label={String(hour)}
              selected={value.hour === hour}
              onClick={() => onChange({ ...value, hour })}
              className="w-full"
            />
          ))}
        </div>

        <div className="flex h-49 min-w-0 flex-1 [scrollbar-width:none] flex-col gap-1 overflow-x-hidden overflow-y-auto">
          {MINUTES.map((minute) => (
            <PollTimeItem
              key={minute}
              label={String(minute).padStart(2, '0')}
              selected={value.minute === minute}
              onClick={() => onChange({ ...value, minute })}
              className="w-full"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
