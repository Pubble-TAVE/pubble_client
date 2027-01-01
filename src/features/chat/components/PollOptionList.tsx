import Button from '@/components/common/Button';
import { cn } from '@/shared/utils/cn';
import PollOptionInput from './PollOptionInput';
import PollDeleteButton from './PollDeleteButton';

export interface PollOptionValue {
  id: string;
  value: string;
}

interface PollOptionListProps {
  options: PollOptionValue[];
  onChange: (options: PollOptionValue[]) => void;
  errorIds?: string[];
  className?: string;
}

const MIN_OPTIONS = 2;
const MAX_OPTIONS = 10;

export default function PollOptionList({
  options,
  onChange,
  errorIds = [],
  className,
}: PollOptionListProps) {
  const isMin = options.length <= MIN_OPTIONS;
  const isMax = options.length >= MAX_OPTIONS;

  const handleAdd = () => {
    if (isMax) return;

    onChange([
      ...options,
      {
        id: crypto.randomUUID(),
        value: '',
      },
    ]);
  };

  const handleDelete = (id: string) => {
    if (isMin) return;

    onChange(options.filter((option) => option.id !== id));
  };

  const handleChange = (id: string, value: string) => {
    onChange(options.map((option) => (option.id === id ? { ...option, value } : option)));
  };

  return (
    <div className={cn('flex w-[432px] flex-col gap-2', className)}>
      <div className="flex w-full items-center justify-between">
        <span className="text-body3-bold text-gray-black">선택지</span>

        <span className="text-caption1-regular text-gray-4">
          {options.length}/{MAX_OPTIONS}
        </span>
      </div>

      <div
        className={cn(
          'flex w-full flex-col gap-2 overflow-x-hidden overflow-y-auto',
          options.length >= 5 && 'h-[248px]',
        )}
      >
        {options.map((option, index) => (
          <div key={option.id} className="flex w-full shrink-0 items-center gap-2">
            <PollOptionInput
              number={index + 1}
              value={option.value}
              onChange={(value) => handleChange(option.id, value)}
              error={errorIds.includes(option.id)}
              className="w-0 flex-1"
            />

            <PollDeleteButton
              disabled={isMin}
              onClick={() => handleDelete(option.id)}
              aria-label={`선택지 ${index + 1} 삭제`}
            />
          </div>
        ))}
      </div>

      <div className="flex w-full items-center gap-3">
        <Button variant="secondary" disabled={isMax} onClick={handleAdd}>
          + 선택지 추가
        </Button>

        {isMax && (
          <span className="text-caption1-regular text-gray-4">
            선택지는 최대 10개까지 추가할 수 있어요.
          </span>
        )}
      </div>
    </div>
  );
}
