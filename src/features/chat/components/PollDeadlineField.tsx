import { useRef, useState } from 'react';
import Calendar from '@/features/home/components/Calendar';
import { useDismiss } from '@/shared/hooks/useDismiss';
import { cn } from '@/shared/utils/cn';
import CalendarIcon from '@/assets/chat/calendar.svg?react';
import ClockIcon from '@/assets/chat/clock.svg?react';
import PollTimePicker, { type PollTimeValue } from './PollTimePicker';

interface PollDeadlineFieldProps {
  date: string | null;
  time: PollTimeValue | null;
  onDateChange: (date: string | null) => void;
  onTimeChange: (time: PollTimeValue) => void;
  meetingEndAt?: Date;
  className?: string;
}

type PickerType = 'date' | 'time' | null;

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

const DEFAULT_TIME: PollTimeValue = {
  period: '오후',
  hour: 3,
  minute: 30,
};

function formatDate(date: string, spaced = true) {
  const value = new Date(`${date}T00:00:00`);
  const month = value.getMonth() + 1;
  const day = value.getDate();
  const weekday = WEEKDAYS[value.getDay()];

  return `${month}월 ${day}일${spaced ? ' ' : ''}(${weekday})`;
}

function formatTime(time: PollTimeValue) {
  return `${time.period} ${time.hour}:${String(time.minute).padStart(2, '0')}`;
}

function formatClock(date: Date) {
  const hour = date.getHours();

  return formatTime({
    period: hour >= 12 ? '오후' : '오전',
    hour: hour % 12 || 12,
    minute: date.getMinutes(),
  });
}

function getDeadline(date: string, time: PollTimeValue) {
  const value = new Date(`${date}T00:00:00`);
  const hour = (time.hour % 12) + (time.period === '오후' ? 12 : 0);

  value.setHours(hour, time.minute, 0, 0);

  return value;
}

export default function PollDeadlineField({
  date,
  time,
  onDateChange,
  onTimeChange,
  meetingEndAt,
  className,
}: PollDeadlineFieldProps) {
  const [openPicker, setOpenPicker] = useState<PickerType>(null);
  const fieldRef = useRef<HTMLDivElement>(null);

  useDismiss(fieldRef, openPicker !== null, () => setOpenPicker(null));

  const now = new Date();
  const deadline = date && time ? getDeadline(date, time) : null;
  const isError = deadline !== null && deadline <= now;
  const isFilled = deadline !== null && !isError;

  let summary = '마감 날짜와 시간을 선택해 주세요.';
  let detail = '선택한 시각이 되면 투표가 자동으로 마감돼요.';

  if (date && !time) {
    summary = '마감 시간을 선택해 주세요.';
  } else if (!date && time) {
    summary = '마감 날짜를 선택해 주세요.';
  }

  if (isFilled && date && time && deadline) {
    const remainingMinutes = Math.floor((deadline.getTime() - now.getTime()) / 60000);

    const hours = Math.floor(remainingMinutes / 60);
    const minutes = remainingMinutes % 60;

    summary = `${formatDate(date, false)} ${formatTime(time)}에 마감돼요.`;
    detail = `지금부터 ${hours}시간 ${minutes}분 뒤`;

    if (meetingEndAt && deadline > meetingEndAt) {
      detail += ` · 회의 종료 예정(${formatClock(meetingEndAt)})보다 늦어요.`;
    }
  }

  if (isError) {
    summary = '현재 시각 이후로 설정해 주세요.';
    detail = `지금은 ${formatClock(now)}이에요 · 이전 시각으로는 마감할 수 없어요.`;
  }

  function togglePicker(picker: Exclude<PickerType, null>) {
    setOpenPicker((previous) => (previous === picker ? null : picker));
  }

  return (
    <div ref={fieldRef} className={cn('relative flex w-[432px] flex-col gap-2.5', className)}>
      <span className="text-body3-bold text-gray-black w-full">투표 마감</span>

      <div className="flex w-full flex-col gap-2 overflow-hidden rounded-xl">
        <div className="bg-gray-white flex w-full items-start gap-2 overflow-hidden">
          {/* 날짜 입력 */}
          <div className="flex min-w-0 flex-1 flex-col gap-1.5 overflow-hidden">
            <span className="text-caption1-regular text-gray-5">날짜</span>

            <button
              type="button"
              aria-label="마감 날짜 선택"
              aria-expanded={openPicker === 'date'}
              onClick={() => togglePicker('date')}
              className={cn(
                'flex w-full cursor-pointer items-center gap-2 overflow-hidden rounded-xl p-3',
                openPicker === 'date' ? 'border-main-1 bg-gray-white border' : 'bg-gray-1',
              )}
            >
              <span
                className={cn(
                  'text-body3-medium min-w-0 flex-1 text-left',
                  date ? 'text-gray-black' : 'text-gray-4',
                )}
              >
                {date ? formatDate(date) : '날짜 선택'}
              </span>

              <CalendarIcon aria-hidden="true" className="size-5 shrink-0" />
            </button>
          </div>

          {/* 시간 입력 */}
          <div className="flex min-w-0 flex-1 flex-col gap-1.5 overflow-hidden">
            <span className="text-caption1-regular text-gray-5">시간</span>

            <button
              type="button"
              aria-label="마감 시간 선택"
              aria-expanded={openPicker === 'time'}
              aria-invalid={isError}
              onClick={() => togglePicker('time')}
              className={cn(
                'flex w-full cursor-pointer items-center gap-2 overflow-hidden rounded-xl p-3',
                isError
                  ? 'border-active-wrong bg-gray-white border'
                  : openPicker === 'time'
                    ? 'border-main-1 bg-gray-white border'
                    : 'bg-gray-1',
              )}
            >
              <span
                className={cn(
                  'text-body3-medium min-w-0 flex-1 text-left',
                  time ? 'text-gray-black' : 'text-gray-4',
                )}
              >
                {time ? formatTime(time) : '시간 선택'}
              </span>

              <ClockIcon aria-hidden="true" className="size-5 shrink-0" />
            </button>
          </div>
        </div>

        {/* 마감 안내 */}
        <span
          className={cn(
            'w-full',
            isError
              ? 'text-body3-medium text-active-wrong'
              : isFilled
                ? 'text-body3-bold text-gray-black'
                : 'text-body3-regular text-gray-4',
          )}
        >
          {summary}
        </span>

        <span
          className={cn(
            'text-caption1-regular w-full',
            isError ? 'text-active-wrong' : isFilled ? 'text-gray-5' : 'text-gray-4',
          )}
        >
          {detail}
        </span>
      </div>

      {/* 날짜 선택 팝업 */}
      {openPicker === 'date' && (
        <div className="absolute top-[50px] left-0 z-20 w-[400px] -translate-y-full">
          <Calendar
            selectedDate={date}
            initialDate={date ? new Date(`${date}T00:00:00`) : now}
            onDateSelect={(value) => {
              onDateChange(value);
              setOpenPicker(null);
            }}
          />
        </div>
      )}

      {/* 시간 선택 팝업 */}
      {openPicker === 'time' && (
        <div className="absolute top-[52px] right-0 z-20 -translate-y-full">
          <PollTimePicker value={time ?? DEFAULT_TIME} onChange={onTimeChange} />
        </div>
      )}
    </div>
  );
}
