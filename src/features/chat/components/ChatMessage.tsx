import ReplyIcon from '@/assets/icons/reply.svg?react';
import Avatar from '@/components/common/Avatar';
import MessageBubble from '@/features/chat/components/MessageBubble';
import type { Message } from '@/features/chat/types';
import { formatTime } from '@/features/chat/utils/time';
import { cn } from '@/shared/utils/cn';

interface ChatMessageProps {
  message: Message;
  isMine?: boolean;
  highlighted?: boolean;
  onReply?: (message: Message) => void;
}

export default function ChatMessage({
  message,
  isMine = false,
  highlighted = false,
  onReply,
}: ChatMessageProps) {
  const { sender, sentAt, items } = message;
  const canReply = !isMine && Boolean(onReply);

  const bubbles = items.map((item, index) => (
    <div
      key={item.id}
      className={cn('flex max-w-full items-end gap-2', isMine && 'flex-row-reverse')}
    >
      <MessageBubble item={item} isMine={isMine} highlighted={!isMine && highlighted} />
      {index === items.length - 1 && (
        <div className="grid shrink-0 items-end justify-items-start">
          <time
            dateTime={sentAt}
            className={cn(
              'text-caption2-regular text-gray-4 col-start-1 row-start-1 whitespace-nowrap',
              canReply && 'group-hover/message:opacity-0 group-has-focus-visible/message:opacity-0',
            )}
          >
            {formatTime(sentAt)}
          </time>
          {canReply && (
            <button
              type="button"
              aria-label={`${sender.nickname}에게 답장`}
              onClick={() => onReply?.(message)}
              className="bg-gray-1 text-caption1-medium text-gray-5 pointer-events-none relative col-start-1 row-start-1 inline-flex cursor-pointer items-center gap-0.5 rounded-xl px-2 py-1 whitespace-nowrap opacity-0 group-hover/message:pointer-events-auto group-hover/message:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100"
            >
              답장
              <ReplyIcon aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </div>
  ));

  if (isMine) {
    return <div className="flex w-full flex-col items-end gap-2">{bubbles}</div>;
  }

  return (
    <div className="group/message flex w-full items-start gap-2 pl-1">
      <Avatar
        nickname={sender.nickname}
        imageUrl={sender.imageUrl}
        color={sender.color}
        className="size-9"
      />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-2">
        <span className="text-caption1-medium text-gray-5 max-w-full truncate">
          {sender.nickname}
        </span>
        {bubbles}
      </div>
    </div>
  );
}
