import FileCard from '@/features/chat/components/FileCard';
import ReplyQuote from '@/features/chat/components/ReplyQuote';
import type { MessageItem } from '@/features/chat/types';
import { cn } from '@/shared/utils/cn';

interface MessageBubbleProps {
  item: MessageItem;
  isMine: boolean;
  highlighted: boolean;
}

export default function MessageBubble({ item, isMine, highlighted }: MessageBubbleProps) {
  const surfaceClass = highlighted ? 'bg-gray-white' : 'bg-gray-1';

  if (item.type === 'photo') {
    return (
      <ul className="flex max-w-178 min-w-0 flex-wrap gap-2">
        {item.photos.map(({ id, url, alt = '사진' }) => (
          <li key={id} className="shrink-0">
            <img src={url} alt={alt} className="size-16 rounded-xl object-cover" />
          </li>
        ))}
      </ul>
    );
  }

  if (item.type === 'file') {
    return <FileCard fileName={item.fileName} className={cn('max-w-178', surfaceClass)} />;
  }

  return (
    <div
      className={cn(
        'flex max-w-178 min-w-0 flex-col gap-2 rounded-xl px-4 py-3',
        isMine ? 'bg-main-2' : surfaceClass,
      )}
    >
      {item.type === 'reply' && (
        <div className="min-w-40">
          <ReplyQuote targetName={item.targetName} content={item.quotedContent} />
        </div>
      )}
      <p className="text-body3-regular text-gray-black wrap-anywhere whitespace-pre-wrap">
        {item.text}
      </p>
    </div>
  );
}
