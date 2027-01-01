import type { ReactNode } from 'react';
import PubbleIcon from '@/assets/icons/pubble.svg?react';
import { formatTime } from '@/features/chat/utils/time';
import { cn } from '@/shared/utils/cn';

interface PubbleMessageProps {
  sentAt: string;
  children: ReactNode;
  avatarClassName?: string;
  className?: string;
}

export default function PubbleMessage({
  sentAt,
  children,
  avatarClassName,
  className,
}: PubbleMessageProps) {
  return (
    <div className="flex w-full items-start gap-2 pl-1">
      <span
        className={cn(
          'bg-secondary-1 text-main-2 flex size-9 shrink-0 items-center justify-center rounded-full',
          avatarClassName,
        )}
      >
        <PubbleIcon aria-hidden="true" className="h-auto w-6.5 shrink-0" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="text-caption1-medium text-gray-5">Pubble</span>
        <div className="flex items-end gap-2">
          <div className={cn('min-w-0 flex-1', className)}>{children}</div>
          <time
            dateTime={sentAt}
            className="text-caption2-regular text-gray-4 shrink-0 whitespace-nowrap"
          >
            {formatTime(sentAt)}
          </time>
        </div>
      </div>
    </div>
  );
}
