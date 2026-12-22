import type { ComponentProps } from 'react';
import { cn } from '@/shared/utils/cn';

const variantClasses = {
  primary:
    'bg-main-1 text-gray-black enabled:hover:bg-main-4 disabled:bg-gray-2 disabled:text-gray-4',
  secondary:
    'bg-gray-1 text-gray-black enabled:hover:bg-main-4 enabled:active:bg-main-1 disabled:bg-gray-2 disabled:text-gray-4',
};

export type ButtonVariant = keyof typeof variantClasses;

export interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant;
}

export default function Button({
  variant = 'primary',
  type = 'button',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'text-body2-bold inline-flex shrink-0 items-center justify-center rounded-xl px-4 py-3 whitespace-nowrap transition-colors duration-200 ease-in-out enabled:cursor-pointer',
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}
