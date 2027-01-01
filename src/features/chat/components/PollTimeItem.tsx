import { cn } from '@/shared/utils/cn';

interface PollTimeItemProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function PollTimeItem({
  label,
  selected = false,
  onClick,
  className,
}: PollTimeItemProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'flex h-9 w-16 shrink-0 cursor-pointer items-center justify-center',
        'rounded-badge text-gray-black',
        selected ? 'bg-main-1 text-body3-bold' : 'text-body3-medium bg-transparent',
        className,
      )}
    >
      {label}
    </button>
  );
}
