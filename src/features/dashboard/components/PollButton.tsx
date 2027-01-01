import type { ComponentProps } from 'react';
import { cn } from '@/shared/utils/cn';

const variantClasses = {
  primary: {
    default: 'bg-main-2 text-gray-black enabled:hover:bg-main-1',
    hover: 'bg-main-1 text-gray-black',
    disabled: 'bg-gray-1 text-gray-3',
  },
  secondary: {
    default: 'bg-gray-white text-gray-black enabled:hover:bg-gray-1',
    hover: 'bg-gray-1 text-gray-black',
    disabled: 'bg-gray-white text-gray-3',
  },
};

export type PollButtonVariant = keyof typeof variantClasses;
export type PollButtonState = 'default' | 'hover' | 'disabled';

interface PollButtonProps extends ComponentProps<'button'> {
  variant?: PollButtonVariant;
  state?: PollButtonState;
}

export default function PollButton({
  variant = 'primary',
  state = 'default',
  type = 'button',
  disabled = false,
  className,
  children = '투표하기',
  ...props
}: PollButtonProps) {
  const isDisabled = disabled || state === 'disabled';
  const currentState = isDisabled ? 'disabled' : state;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={cn(
        'text-body3-bold relative inline-flex w-75.25 max-w-full shrink-0 items-center justify-center rounded-xl px-4 py-3 whitespace-nowrap enabled:cursor-pointer',
        variantClasses[variant][currentState],
        variant === 'secondary' &&
          "after:border-gray-2 after:pointer-events-none after:absolute after:inset-0 after:rounded-xl after:border after:content-['']",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
