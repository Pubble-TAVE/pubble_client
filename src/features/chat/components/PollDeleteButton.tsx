import type { ComponentProps } from 'react';
import { cn } from '@/shared/utils/cn';

type PollDeleteButtonProps = Omit<ComponentProps<'button'>, 'children' | 'type'>;

export default function PollDeleteButton({
  disabled = false,
  className,
  'aria-label': ariaLabel = '선택지 삭제',
  ...props
}: PollDeleteButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(
        'flex size-12 shrink-0 items-center justify-center',
        'bg-gray-1 rounded-xl',
        'text-[20px] leading-[26px] font-medium',
        disabled ? 'text-gray-3 cursor-not-allowed' : 'text-gray-5 hover:bg-gray-2 cursor-pointer',
        className,
      )}
      {...props}
    >
      <span aria-hidden="true">×</span>
    </button>
  );
}
