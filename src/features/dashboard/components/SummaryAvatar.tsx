import { cn } from '@/shared/utils/cn';

const colorClasses = {
  indigo: 'bg-secondary-2',
  teal: 'bg-active-right',
  coral: 'bg-active-wrong',
  mustard: 'bg-active-warning',
  slate: 'bg-gray-4',
};

export type SummaryAvatarColor = keyof typeof colorClasses;

interface SummaryAvatarProps {
  color?: SummaryAvatarColor;
  className?: string;
}

export default function SummaryAvatar({ color = 'indigo', className }: SummaryAvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'border-gray-white inline-block size-6 shrink-0 rounded-full border-[1.5px]',
        colorClasses[color],
        className,
      )}
    />
  );
}
