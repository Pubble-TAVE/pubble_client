import type { ComponentProps } from 'react';
import CloseIcon from '@/assets/icons/close.svg?react';
import { cn } from '@/shared/utils/cn';

interface CloseButtonProps extends Omit<ComponentProps<'button'>, 'children' | 'type'> {
  'aria-label': string;
}

export default function CloseButton({ className, ...props }: CloseButtonProps) {
  return (
    <button
      type="button"
      className={cn('bg-gray-1 text-gray-5 shrink-0 cursor-pointer rounded-xl p-1.5', className)}
      {...props}
    >
      <CloseIcon aria-hidden="true" />
    </button>
  );
}
