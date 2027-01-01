import { cn } from '@/shared/utils/cn';
import PollOption from './PollOption';
import PollButton from './PollButton';

export type PollCardState = 'before' | 'selected' | 'completed' | 'editing' | 'closed';

export interface PollCardOption {
  id: string;
  label: string;
  count: number;
  percent?: number;
}

interface PollCardProps {
  question: string;
  options: PollCardOption[];
  participantCount: number;
  totalCount: number;
  deadline: string;
  state: PollCardState;
  selectedId?: string;
  progressPercent?: number;
  onSelect?: (id: string) => void;
  onVote?: () => void;
  onEdit?: () => void;
  onCancel?: () => void;
  onSave?: () => void;
  className?: string;
}

const statusLabels: Record<PollCardState, string> = {
  before: '아직 투표하지 않았어요',
  selected: '아직 투표하지 않았어요',
  completed: '투표 완료',
  editing: '투표 수정 중',
  closed: '투표 종료',
};

export default function PollCard({
  question,
  options,
  participantCount,
  totalCount,
  deadline,
  state,
  selectedId,
  progressPercent,
  onSelect,
  onVote,
  onEdit,
  onCancel,
  onSave,
  className,
}: PollCardProps) {
  const isClosed = state === 'closed';
  const isResult = state === 'completed' || isClosed;
  const isEditing = state === 'editing';

  const progress = Math.min(
    100,
    Math.max(0, progressPercent ?? (totalCount > 0 ? (participantCount / totalCount) * 100 : 0)),
  );

  return (
    <section
      className={cn(
        "bg-gray-white after:border-gray-1 relative flex w-84.75 shrink-0 flex-col gap-3.5 rounded-2xl p-4.5 after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:border after:content-['']",
        className,
      )}
    >
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              'inline-flex items-center gap-[5px] rounded-full py-[3px] pr-[9px] pl-2 text-[11px] leading-[13px] font-bold',
              isClosed ? 'bg-gray-1 text-gray-4' : 'bg-user-background-purple text-secondary-1',
            )}
          >
            <span
              className={cn(
                'size-1.5 shrink-0 rounded-full',
                isClosed ? 'bg-gray-3' : 'bg-secondary-1',
              )}
            />
            {isClosed ? '종료' : '진행 중'}
          </span>

          <span className="text-caption1-regular text-gray-4">{participantCount}명 참여</span>
        </div>

        <span className="text-caption1-regular text-gray-4">{deadline}</span>
      </div>

      <h3 className="text-body2-bold text-gray-black w-full">{question}</h3>

      <div className="flex w-full flex-col gap-2">
        {options.map((option) => (
          <PollOption
            key={option.id}
            label={option.label}
            count={option.count}
            percent={option.percent}
            state={
              isResult
                ? selectedId === option.id
                  ? 'result-mine'
                  : 'result-other'
                : selectedId === option.id
                  ? 'selected'
                  : 'default'
            }
            onClick={() => onSelect?.(option.id)}
            className="w-full"
          />
        ))}
      </div>

      <div className="flex w-full flex-col gap-1.5">
        <div className="flex w-full items-center justify-between">
          <span className="text-caption1-medium text-gray-5">
            {totalCount}명 중 {participantCount}명 참여
          </span>

          <span
            className={cn(
              state === 'completed' || isEditing
                ? 'text-caption1-medium text-secondary-1'
                : 'text-caption1-regular text-gray-3',
            )}
          >
            {statusLabels[state]}
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="투표 참여율"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="bg-gray-1 h-1.5 w-full overflow-hidden rounded-full"
        >
          <div className="bg-secondary-1 h-full rounded-full" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {(state === 'before' || state === 'selected') && (
        <PollButton
          disabled={state === 'before' || !selectedId}
          onClick={onVote}
          className="w-full"
        >
          투표하기
        </PollButton>
      )}

      {state === 'completed' && (
        <PollButton variant="secondary" onClick={onEdit} className="w-full">
          투표 수정
        </PollButton>
      )}

      {isEditing && (
        <div className="flex w-full gap-2">
          <PollButton variant="secondary" onClick={onCancel} className="min-w-0 flex-1">
            취소
          </PollButton>

          <PollButton disabled={!selectedId} onClick={onSave} className="min-w-0 flex-1">
            수정 완료
          </PollButton>
        </div>
      )}
    </section>
  );
}
