import type { MouseEventHandler } from 'react';
import { cn } from '@/shared/utils/cn';

export interface SearchResult {
  id: number;
  title: string;
  category: string;
}

interface SearchResultItemProps extends SearchResult {
  state?: 'default' | 'hover';
  optionId?: string;
  onSelect?: (item: SearchResult) => void;
  onMouseMove?: MouseEventHandler<HTMLLIElement>;
  onMouseLeave?: MouseEventHandler<HTMLLIElement>;
}

export default function SearchResultItem({
  id,
  title,
  category,
  state = 'default',
  optionId,
  onSelect,
  onMouseMove,
  onMouseLeave,
}: SearchResultItemProps) {
  const isHover = state === 'hover';

  return (
    <li
      id={optionId}
      role="option"
      aria-selected={isHover}
      onClick={() => onSelect?.({ id, title, category })}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn(
        'flex w-full cursor-pointer flex-col gap-2 rounded-xl px-3 py-2 transition-colors duration-200 ease-in-out',
        isHover ? 'bg-main-4' : 'bg-gray-white',
      )}
    >
      <span
        className={cn(
          'text-body3-medium truncate transition-colors duration-200 ease-in-out',
          isHover ? 'text-gray-black' : 'text-secondary-1',
        )}
      >
        {title}
      </span>
      <span className="text-caption1-regular text-gray-5">{category}</span>
    </li>
  );
}
