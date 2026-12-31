import type { ComponentProps } from 'react';
import { cn } from '@/shared/utils/cn';

export interface ToggleProps extends Omit<
  ComponentProps<'button'>,
  'onChange' | 'children' | 'role' | 'type' | 'aria-checked'
> {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export default function Toggle({
  checked,
  onChange,
  disabled = false,
  className,
  onClick,
  ...props
}: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onChange(!checked);
      }}
      className={cn(
        'inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.75 transition-colors duration-300 ease-out enabled:cursor-pointer disabled:opacity-50 motion-reduce:transition-none',
        checked ? 'bg-main-1' : 'bg-gray-2',
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          'bg-gray-white size-4.5 rounded-full transition-transform duration-300 ease-out motion-reduce:transition-none',
          checked && 'translate-x-5',
        )}
      />
    </button>
  );
}
