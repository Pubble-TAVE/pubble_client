import { getFileExtension } from '@/features/chat/utils/file';
import { cn } from '@/shared/utils/cn';

interface FileCardProps {
  fileName: string;
  description?: string;
  className?: string;
}

export default function FileCard({ fileName, description, className }: FileCardProps) {
  const extension = getFileExtension(fileName);

  return (
    <div
      className={cn(
        'bg-gray-1 flex min-w-0 items-center gap-3 rounded-xl py-2 pr-4 pl-2',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="bg-secondary-4 text-caption2-bold text-secondary-1 flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-xl"
      >
        {extension.slice(0, 4) || 'FILE'}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="text-caption1-bold text-gray-black truncate">{fileName}</span>
        <span className="text-caption2-medium text-gray-4 truncate">
          {description ?? (extension ? `${extension} 파일` : '파일')}
        </span>
      </span>
    </div>
  );
}
