import { cn } from '@/shared/utils/cn';

interface ReplyQuoteProps {
  targetName: string;
  content: string;
  className?: string;
}

export default function ReplyQuote({ targetName, content, className }: ReplyQuoteProps) {
  return (
    <div
      className={cn(
        'bg-gray-white border-gray-2 flex w-full min-w-0 flex-col gap-1 rounded-xl border px-3 py-2',
        className,
      )}
    >
      <p className="text-caption1-medium text-gray-5 truncate">{targetName}에게 답장</p>
      <p className="text-body3-regular text-gray-black truncate">{content}</p>
    </div>
  );
}
