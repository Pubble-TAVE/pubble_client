import { useState } from 'react';
import { cn } from '@/shared/utils/cn';

interface PollOptionInputProps {
  number: number;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: boolean;
  className?: string;
}

export default function PollOptionInput({
  number,
  value,
  onChange,
  placeholder = `선택지 ${number}`,
  error = false,
  className,
}: PollOptionInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const state = error ? 'error' : isFocused ? 'focus' : value ? 'filled' : 'default';

  return (
    <div
      className={cn(
        'flex w-[432px] min-w-0 items-center',
        'gap-3 rounded-xl py-3 pr-4 pl-3',
        {
          'bg-gray-1': state === 'default',
          'border-gray-2 bg-gray-1 border': state === 'filled',
          'border-main-1 bg-gray-white border': state === 'focus',
          'border-active-wrong bg-gray-1 border': state === 'error',
        },
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'flex size-6 shrink-0 items-center justify-center',
          'bg-gray-white text-caption1-bold rounded-full',
          {
            'text-gray-4': state === 'default',
            'text-secondary-1': state === 'filled' || state === 'focus',
            'text-active-wrong': state === 'error',
          },
        )}
      >
        {number}
      </span>

      <input
        type="text"
        value={value}
        placeholder={placeholder}
        aria-label={`선택지 ${number}`}
        aria-invalid={error}
        onChange={(event) => onChange(event.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={cn(
          'min-w-0 flex-1 border-none bg-transparent p-0 outline-none',
          'text-body3-regular text-gray-black',
          'placeholder:text-gray-4',
        )}
      />
    </div>
  );
}
