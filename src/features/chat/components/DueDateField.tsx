import { useEffectEvent, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import CalendarIcon from '@/assets/icons/calendar.svg?react';
import Calendar from '@/features/home/components/Calendar';
import PrototypeInputField from '@/features/onboarding/components/PrototypeInputField';
import { useOverlayLayer } from '@/shared/hooks/useOverlayLayer';
import { cn } from '@/shared/utils/cn';
import { formatKoreanMonthDay, toDateKey } from '@/shared/utils/date';

const CALENDAR_MAX_HEIGHT = 440;
const OPEN_KEYS = ['Enter', ' ', 'ArrowDown'];

interface DueDateFieldProps {
  value: string | null;
  onChange: (date: string) => void;
}

interface DatePickerProps extends DueDateFieldProps {
  isBelow: boolean;
  onEscape: () => void;
}

function DatePicker({ value, onChange, isBelow, onEscape }: DatePickerProps) {
  const today = new Date();

  useOverlayLayer(onEscape);

  const handleSelect = (date: string | null) => {
    const nextDate = date ?? value;
    if (nextDate && nextDate >= toDateKey(today)) onChange(nextDate);
  };

  return (
    <div
      role="dialog"
      aria-label="마감일 선택"
      tabIndex={-1}
      className={cn(
        'absolute left-0 z-10 w-100 max-w-full outline-none',
        isBelow ? 'top-full mt-2' : 'bottom-full mb-2',
      )}
    >
      <Calendar
        selectedDate={value}
        onDateSelect={handleSelect}
        initialDate={value ? new Date(`${value}T00:00:00`) : today}
        minMonth={today}
      />
    </div>
  );
}

export default function DueDateField({ value, onChange }: DueDateFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isBelow, setIsBelow] = useState(false);

  const close = () => setIsOpen(false);

  const closeAndFocus = () => {
    close();
    inputRef.current?.focus();
  };

  const handleToggle = () => {
    const top = containerRef.current?.getBoundingClientRect().top ?? 0;
    setIsBelow(top < CALENDAR_MAX_HEIGHT);
    setIsOpen((current) => !current);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (!OPEN_KEYS.includes(event.key)) return;
    event.preventDefault();
    if (!isOpen && !event.repeat) handleToggle();
  };

  const handleOutsidePress = useEffectEvent((event: PointerEvent) => {
    if (event.target instanceof Node && !containerRef.current?.contains(event.target)) close();
  });

  useLayoutEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => handleOutsidePress(event);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  return (
    <div className="flex flex-col gap-1.5">
      <span aria-hidden="true" className="text-caption1-medium text-gray-5">
        날짜
      </span>
      <div
        ref={containerRef}
        onBlur={(event) => {
          const nextFocused = event.relatedTarget;
          if (nextFocused && !event.currentTarget.contains(nextFocused)) close();
        }}
        className="relative"
      >
        <div
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          className={cn(
            'cursor-pointer [&_input]:cursor-pointer [&_input]:font-medium',
            isOpen && '[&_input]:border-main-1 [&_input]:bg-gray-white',
          )}
        >
          <PrototypeInputField
            ref={inputRef}
            ariaLabel="마감일 날짜"
            value={value ? formatKoreanMonthDay(value) : ''}
            onChange={() => {}}
            placeholder="날짜 선택"
            rightIcon={CalendarIcon}
            readOnly
          />
        </div>
        {isOpen && (
          <DatePicker
            value={value}
            onChange={(date) => {
              onChange(date);
              closeAndFocus();
            }}
            isBelow={isBelow}
            onEscape={closeAndFocus}
          />
        )}
      </div>
    </div>
  );
}
