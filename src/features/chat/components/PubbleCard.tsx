import ChevronRightIcon from '@/assets/icons/chevron-right.svg?react';
import Button from '@/components/common/Button';
import PubbleCategoryChip from '@/features/chat/components/PubbleCategoryChip';
import PubbleMessage from '@/features/chat/components/PubbleMessage';
import type { PubbleActionType, PubbleCardData } from '@/features/chat/types';

interface PubbleCardProps {
  card: PubbleCardData;
  onAction?: (actionType: PubbleActionType) => void;
}

export default function PubbleCard({ card, onAction }: PubbleCardProps) {
  const { title, description, items = [], footnote, actions = [], sentAt } = card;

  return (
    <PubbleMessage sentAt={sentAt} className="flex max-w-178 flex-col gap-2">
      <div className="border-main-1 bg-main-5 text-gray-black flex flex-col gap-1 rounded-xl border px-4 py-3 wrap-anywhere">
        <p className="text-body2-bold">{title}</p>
        <div className="flex flex-col">
          {description && <p className="text-body3-regular py-1">{description}</p>}
          {items.map(({ category, text }, index) => (
            <div key={index} className="flex items-start gap-2 py-1">
              <PubbleCategoryChip type={category} />
              <p className="text-body3-medium min-w-0 flex-1">{text}</p>
            </div>
          ))}
          {footnote && <p className="text-body3-regular py-1">{footnote}</p>}
        </div>
      </div>
      {actions.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {actions.map(({ label, type, variant, hasArrow }) => (
            <Button
              key={type}
              variant={variant}
              onClick={() => onAction?.(type)}
              className="text-body3-bold rounded-badge gap-1 px-3.5 py-2"
            >
              {label}
              {hasArrow && <ChevronRightIcon aria-hidden="true" className="h-auto w-3.5" />}
            </Button>
          ))}
        </div>
      )}
    </PubbleMessage>
  );
}
