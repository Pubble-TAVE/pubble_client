import Button from '@/components/common/Button';
import CloseButton from '@/features/chat/components/CloseButton';
import type { ReminderType } from '@/features/chat/types';

interface ChatReminderProps {
  type: ReminderType;
  name: string;
  description?: string;
  onAction: () => void;
  onClose: () => void;
}

const reminderContents = {
  vote: {
    message: '님 아직 투표에 참여하지 않았어요.',
    description: '안건 결정을 위해 투표에 참여해 주세요.',
    actionLabel: '투표하기',
    nameClassName: 'text-gray-black',
  },
  task: {
    message: '님 아직 완료하지 않은 할 일이 있어요.',
    description: undefined,
    actionLabel: '할 일 확인',
    nameClassName: 'text-gray-4',
  },
};

export default function ChatReminder({
  type,
  name,
  description,
  onAction,
  onClose,
}: ChatReminderProps) {
  const content = reminderContents[type];
  const descriptionText = description ?? content.description;

  return (
    <div className="bg-gray-white border-active-wrong flex w-full items-center gap-3 rounded-xl border px-3 py-2">
      <div className="min-w-0 flex-1 wrap-anywhere">
        <p className="text-body3-bold text-gray-black">
          <span className={content.nameClassName}>[{name}]</span>
          {content.message}
        </p>
        {descriptionText && <p className="text-caption1-regular text-gray-5">{descriptionText}</p>}
      </div>
      <Button
        onClick={onAction}
        className="bg-active-wrong text-gray-white enabled:hover:bg-active-wrong"
      >
        {content.actionLabel}
      </Button>
      <CloseButton
        aria-label="리마인더 닫기"
        onClick={onClose}
        className="-m-1.75 bg-transparent p-1 [&>svg]:size-4.5"
      />
    </div>
  );
}
