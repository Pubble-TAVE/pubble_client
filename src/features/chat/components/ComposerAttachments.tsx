import PlusIcon from '@/assets/icons/plus.svg?react';
import CloseButton from '@/features/chat/components/CloseButton';
import FileCard from '@/features/chat/components/FileCard';
import MediaThumbnail from '@/features/chat/components/MediaThumbnail';
import type { DraftAttachment } from '@/features/chat/types';
import { formatFileSize } from '@/features/chat/utils/file';

interface ComposerAttachmentsProps {
  media: DraftAttachment[];
  files: DraftAttachment[];
  onAddMedia: () => void;
  onRemove: (ids: number[]) => void;
}

export default function ComposerAttachments({
  media,
  files,
  onAddMedia,
  onRemove,
}: ComposerAttachmentsProps) {
  return (
    <>
      {media.length > 0 && (
        <div className="flex items-start justify-between gap-2">
          <ul className="custom-scrollbar flex max-h-34 min-w-0 flex-wrap gap-2 overflow-y-auto">
            {media.map((attachment) => (
              <li key={attachment.id} className="shrink-0">
                <MediaThumbnail attachment={attachment} />
              </li>
            ))}
            <li className="shrink-0">
              <button
                type="button"
                aria-label="사진·동영상 추가"
                onClick={onAddMedia}
                className="border-gray-3 text-gray-4 flex size-16 cursor-pointer items-center justify-center rounded-xl border border-dashed"
              >
                <PlusIcon aria-hidden="true" />
              </button>
            </li>
          </ul>
          <CloseButton
            aria-label="사진·동영상 전체 삭제"
            onClick={() => onRemove(media.map(({ id }) => id))}
          />
        </div>
      )}
      {files.length > 0 && (
        <ul className="custom-scrollbar flex max-h-42 flex-col gap-2 overflow-y-auto">
          {files.map(({ id, file }) => (
            <li key={id} className="flex shrink-0 items-center justify-between gap-2">
              <FileCard fileName={file.name} description={formatFileSize(file.size)} />
              <CloseButton aria-label={`${file.name} 삭제`} onClick={() => onRemove([id])} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
