import type { PubbleCategory } from '@/features/chat/types';
import { cn } from '@/shared/utils/cn';

interface PubbleCategoryChipProps {
  type: PubbleCategory;
}

const styles = {
  match: 'border-secondary-2 bg-secondary-5',
  new: 'border-active-active bg-user-background-blue',
  warning: 'border-active-warning bg-user-background-yellow',
  mismatch: 'border-active-wrong bg-user-background-orange',
  default: 'border-secondary-1 bg-user-background-purple',
};

const categoryStyles: Record<PubbleCategory, string> = {
  일치: styles.match,
  신규: styles.new,
  '확인 필요': styles.warning,
  불일치: styles.mismatch,
  '다음 단계': styles.default,
  요약: styles.default,
  '1안': styles.default,
  '2안': styles.default,
  '할 일': styles.default,
  결정: styles.default,
  미결정: styles.default,
  '프로젝트 초대': styles.default,
  '회의 생성': styles.default,
  '회의 마침': styles.default,
  투표: styles.default,
};

export default function PubbleCategoryChip({ type }: PubbleCategoryChipProps) {
  return (
    <span
      className={cn(
        'text-caption1-bold text-gray-black inline-flex shrink-0 items-center justify-center rounded-xl border px-2 py-1 whitespace-nowrap',
        categoryStyles[type],
      )}
    >
      {type}
    </span>
  );
}
