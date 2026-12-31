import type { ComponentProps, ComponentType, SVGProps } from 'react';
import { cn } from '@/shared/utils/cn';

const variantClasses = {
  default: 'bg-gray-white hover:bg-main-4 active:bg-main-1',
  hover: 'bg-main-4',
  active: 'bg-main-1',
};

export interface IconButtonProps extends Omit<ComponentProps<'button'>, 'children'> {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  variant?: keyof typeof variantClasses;
  hasBadge?: boolean;
  'aria-label': string;
}

export default function IconButton({
  icon: Icon,
  variant = 'default',
  hasBadge = false,
  disabled = false,
  type = 'button',
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        'relative inline-flex shrink-0 rounded-xl p-2',
        disabled
          ? 'bg-gray-2 text-gray-4'
          : ['text-gray-black cursor-pointer', variantClasses[variant]],
        className,
      )}
      {...props}
    >
      <Icon aria-hidden="true" />
      {hasBadge && (
        <span className="bg-active-wrong absolute top-1.25 right-1.25 size-2 rounded-full" />
      )}
    </button>
  );
}
