import { cn } from '@/shared/utils/cn';
import { profileColors, type ProfileColor } from '@/shared/utils/profileColors';

interface AssigneeChipProps {
  name: string;
  color: ProfileColor;
  selected: boolean;
  onToggle: () => void;
}

export default function AssigneeChip({ name, color, selected, onToggle }: AssigneeChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={cn(
        'relative inline-flex h-7.5 max-w-full cursor-pointer items-center gap-1.5 rounded-full pr-3 pl-2 transition-colors duration-200 ease-in-out before:pointer-events-none before:absolute before:inset-0 before:rounded-full',
        selected
          ? 'bg-secondary-5 text-summary-bold text-secondary-1 before:border-selected before:border-secondary-1'
          : 'bg-gray-white text-summary-medium text-gray-5 before:border-gray-2 before:border',
      )}
    >
      <span
        aria-hidden="true"
        className={cn('size-4.5 shrink-0 rounded-full', profileColors[color])}
      />
      <span className="truncate">{name}</span>
    </button>
  );
}
