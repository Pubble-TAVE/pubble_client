import { useEffect, useState } from 'react';
import Button from '@/components/common/Button';
import { cn } from '@/shared/utils/cn';
import PollOptionList, { type PollOptionValue } from './PollOptionList';
import PollDeadlineField from './PollDeadlineField';
import { type PollTimeValue } from './PollTimePicker';

export interface NewPollValue {
  question: string;
  options: PollOptionValue[];
  date: string | null;
  time: PollTimeValue | null;
}

interface NewPollFormProps {
  value: NewPollValue;
  onChange: (value: NewPollValue) => void;
  onCreate: (value: NewPollValue) => void;
  onClose: () => void;
  meetingEndAt?: Date;
  className?: string;
}

export default function NewPollForm({
  value,
  onChange,
  onCreate,
  onClose,
  meetingEndAt,
  className,
}: NewPollFormProps) {
  const [isQuestionFocused, setIsQuestionFocused] = useState(false);
  const [isQuestionTouched, setIsQuestionTouched] = useState(false);

  const { question, options, date, time } = value;

  const isQuestionError = isQuestionTouched && !question.trim();

  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const duplicateIds = options
    .filter(
      (option) =>
        option.value.trim() &&
        options.some(
          (other) => other.id !== option.id && other.value.trim() === option.value.trim(),
        ),
    )
    .map((option) => option.id);

  const isOptionsError = duplicateIds.length > 0;

  const isOptionsValid =
    options.length >= 2 &&
    options.length <= 10 &&
    options.every((option) => option.value.trim()) &&
    !isOptionsError;

  const deadline =
    date && time
      ? new Date(
          `${date}T${String((time.hour % 12) + (time.period === '오후' ? 12 : 0)).padStart(
            2,
            '0',
          )}:${String(time.minute).padStart(2, '0')}:00`,
        )
      : null;

  const isDeadlineValid = deadline !== null && deadline.getTime() > now;

  const isReady = Boolean(question.trim()) && isOptionsValid && isDeadlineValid;

  const handleCreate = () => {
    if (!isReady || !deadline || deadline.getTime() <= Date.now()) return;

    onCreate({
      ...value,
      question: question.trim(),
      options: options.map((option) => ({
        ...option,
        value: option.value.trim(),
      })),
    });
  };

  return (
    <div
      className={cn(
        'border-gray-2 bg-gray-white flex w-[480px] flex-col gap-5 rounded-3xl border p-6',
        className,
      )}
    >
      <h2 className="text-heading-bold text-gray-black w-full">새 투표 등록</h2>

      <p className="text-body3-regular text-gray-5 w-full">
        선택지를 입력하면 현황판 투표 탭에 바로 올라가요.
      </p>

      <div className="flex min-h-[72px] w-full flex-col gap-2">
        <label className="text-body3-bold text-gray-black flex w-full flex-col gap-2">
          투표 질문
          <input
            type="text"
            value={question}
            placeholder="예) 러쉬의 가장 큰 강점은 무엇인가?"
            aria-invalid={isQuestionError}
            onChange={(event) =>
              onChange({
                ...value,
                question: event.target.value,
              })
            }
            onFocus={() => setIsQuestionFocused(true)}
            onBlur={() => {
              setIsQuestionFocused(false);
              setIsQuestionTouched(true);
            }}
            className={cn(
              'text-body3-regular text-gray-black placeholder:text-gray-4 min-h-11 w-full rounded-xl p-3 outline-none',
              isQuestionError
                ? 'border-active-wrong bg-gray-1 border'
                : isQuestionFocused
                  ? 'border-main-1 bg-gray-white border'
                  : 'bg-gray-1',
            )}
          />
        </label>
      </div>

      {isQuestionError && (
        <p className="text-caption1-regular text-active-wrong w-full">투표 질문을 입력해 주세요.</p>
      )}

      <PollOptionList
        options={options}
        onChange={(nextOptions) =>
          onChange({
            ...value,
            options: nextOptions,
          })
        }
        errorIds={duplicateIds}
        className="w-full"
      />

      {isOptionsError && (
        <p className="text-caption1-regular text-active-wrong w-full">
          같은 선택지가 있어요. 내용을 다르게 입력해 주세요.
        </p>
      )}

      <PollDeadlineField
        date={date}
        time={time}
        onDateChange={(nextDate) =>
          onChange({
            ...value,
            date: nextDate,
          })
        }
        onTimeChange={(nextTime) =>
          onChange({
            ...value,
            time: nextTime,
          })
        }
        meetingEndAt={meetingEndAt}
        className="w-full"
      />

      <div className="bg-gray-white flex w-full items-start justify-end gap-2 overflow-hidden">
        <Button variant="secondary" onClick={onClose}>
          취소
        </Button>

        <Button variant="primary" disabled={!isReady} onClick={handleCreate}>
          투표 등록
        </Button>
      </div>
    </div>
  );
}
