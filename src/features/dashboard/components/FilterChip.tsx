import { cn } from '@/shared/utils/cn';
import blueDot from '@/assets/dashboard/filter-dot-blue.svg';
import pinkDot from '@/assets/dashboard/filter-dot-pink.svg';
import yellowDot from '@/assets/dashboard/filter-dot-yellow.svg';

export type FilterCategory = '일치' | '불일치' | '신규' | '확인 필요' | '전체';

interface FilterChipProps {
  category: FilterCategory;
  count: number;
  selected: boolean;
  onClick?: () => void;
  className?: string;
}

const categoryStyles = {
  일치: {
    dot: blueDot,
    selectedClass: 'border-active-active bg-user-background-blue text-active-active',
  },
  불일치: {
    dot: pinkDot,
    selectedClass: 'border-active-wrong bg-user-background-pink text-active-wrong',
  },
  신규: {
    dot: blueDot,
    selectedClass: 'border-active-active bg-user-background-blue text-active-active',
  },
  '확인 필요': {
    dot: yellowDot,
    selectedClass: 'border-active-warning bg-user-background-yellow text-gray-5',
  },
  전체: {
    dot: null,
    selectedClass: 'border-secondary-1 bg-gray-white text-secondary-1',
  },
};

export default function FilterChip({
  category,
  count,
  selected,
  onClick,
  className,
}: FilterChipProps) {
  const { dot, selectedClass } = categoryStyles[category];

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl border px-[7px] py-1.5 whitespace-nowrap',
        selected ? selectedClass : 'border-gray-2 bg-gray-white text-gray-5',
        className,
      )}
    >
      {dot && <img src={dot} alt="" className="shrink-0" />}

      <span className={cn(selected ? 'text-caption1-bold' : 'text-caption1-medium')}>
        {category}
      </span>

      <span className={cn('text-caption1-medium', selected ? 'opacity-70' : 'text-gray-4')}>
        {count}
      </span>
    </button>
  );
}
