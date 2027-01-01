import PubbleIcon from '@/assets/icons/pubble.svg?react';
import { useCooldown } from '@/features/chat/hooks/useCooldown';
import { formatDuration } from '@/features/chat/utils/file';
import { cn } from '@/shared/utils/cn';

interface PubbleCallButtonProps {
  cooldownEndsAt?: number | null;
  onCall: () => void;
  onCooldownEnd?: () => void;
}

export default function PubbleCallButton({
  cooldownEndsAt,
  onCall,
  onCooldownEnd,
}: PubbleCallButtonProps) {
  const remainingSeconds = useCooldown(cooldownEndsAt, onCooldownEnd);
  const isCoolingDown = remainingSeconds > 0;
  const remainingTime = formatDuration(remainingSeconds);

  return (
    <div className="relative inline-flex shrink-0">
      <button
        type="button"
        disabled={isCoolingDown}
        aria-label={isCoolingDown ? `퍼블 부르기 대기 중, ${remainingTime}` : '퍼블 부르기'}
        onClick={onCall}
        className={cn(
          'peer relative flex size-13 items-center justify-center rounded-full transition-colors duration-300 ease-in-out',
          isCoolingDown
            ? 'bg-gray-4 text-gray-5 shadow-call-cooldown'
            : 'bg-secondary-1 text-main-2 shadow-call cursor-pointer',
        )}
      >
        <PubbleIcon aria-hidden="true" />
        {isCoolingDown && (
          <span className="text-body2-bold text-gray-white absolute inset-0 flex items-center justify-center tabular-nums">
            {remainingTime}
          </span>
        )}
      </button>
      {!isCoolingDown && (
        <span
          aria-hidden="true"
          className="border-gray-1 bg-gray-white shadow-label pointer-events-none absolute top-1/2 right-full mr-3.5 flex -translate-y-1/2 gap-1.5 rounded-full border px-3 py-1.75 whitespace-nowrap opacity-0 transition-opacity duration-200 ease-in-out peer-hover:opacity-100 peer-focus-visible:opacity-100"
        >
          <span className="text-caption1-bold text-gray-black">퍼블 부르기</span>
          <span className="text-caption1-regular text-gray-4">· 전체 요약</span>
        </span>
      )}
    </div>
  );
}
