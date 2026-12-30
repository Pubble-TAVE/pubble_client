import { useEffect, useRef, useState } from 'react';
import { MAX_ATTACHMENT_COUNT, MAX_ATTACHMENT_SIZE } from '@/features/chat/constants';
import type { AttachmentType, DraftAttachment } from '@/features/chat/types';

function getMediaType(file: File): AttachmentType {
  if (file.type.startsWith('image/')) return 'photo';
  if (file.type.startsWith('video/')) return 'video';
  return 'file';
}

export function useAttachments() {
  const [attachments, setAttachments] = useState<DraftAttachment[]>([]);
  const nextIdRef = useRef(1);
  const previewUrlsRef = useRef(new Set<string>());

  useEffect(() => {
    const previewUrls = previewUrlsRef.current;
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
      previewUrls.clear();
    };
  }, []);

  const add = (files: File[], source: 'media' | 'file') => {
    const added = files
      .filter((file) => file.size <= MAX_ATTACHMENT_SIZE)
      .slice(0, Math.max(0, MAX_ATTACHMENT_COUNT - attachments.length))
      .map((file): DraftAttachment => {
        const id = nextIdRef.current;
        nextIdRef.current += 1;
        const type = source === 'media' ? getMediaType(file) : 'file';
        if (type === 'file') return { id, type, file };
        const previewUrl = URL.createObjectURL(file);
        previewUrlsRef.current.add(previewUrl);
        return { id, type, file, previewUrl };
      });
    setAttachments((current) => [...current, ...added]);
  };

  const remove = (ids: number[]) => {
    attachments.forEach(({ id, previewUrl }) => {
      if (!previewUrl || !ids.includes(id)) return;
      URL.revokeObjectURL(previewUrl);
      previewUrlsRef.current.delete(previewUrl);
    });
    setAttachments((current) => current.filter(({ id }) => !ids.includes(id)));
  };

  const clear = () => remove(attachments.map(({ id }) => id));

  return { attachments, add, remove, clear };
}
