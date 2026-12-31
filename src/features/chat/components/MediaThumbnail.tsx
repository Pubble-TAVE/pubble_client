import { useState } from 'react';
import type { DraftAttachment } from '@/features/chat/types';
import { formatDuration } from '@/features/chat/utils/file';

interface MediaThumbnailProps {
  attachment: DraftAttachment;
}

export default function MediaThumbnail({ attachment }: MediaThumbnailProps) {
  const { type, file, previewUrl } = attachment;
  const [duration, setDuration] = useState<number>();

  if (type === 'photo') {
    return <img src={previewUrl} alt={file.name} className="size-16 rounded-xl object-cover" />;
  }

  return (
    <div className="bg-gray-2 relative size-16 overflow-hidden rounded-xl">
      <video
        src={`${previewUrl}#t=0.1`}
        aria-label={file.name}
        preload="metadata"
        muted
        playsInline
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        className="size-full object-cover"
      />
      {duration !== undefined && Number.isFinite(duration) && (
        <span className="bg-gray-black text-caption2-bold text-gray-white absolute bottom-0.75 left-1.25 rounded-xl px-1.25 py-px">
          {formatDuration(duration)}
        </span>
      )}
    </div>
  );
}
