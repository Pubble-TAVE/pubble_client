import { useId, useRef, type RefObject } from 'react';
import CloseIcon from '@/assets/icons/close.svg?react';
import NotificationItem from '@/features/home/components/NotificationItem';
import IconButton from '@/shared/components/IconButton';
import Popover from '@/shared/components/Popover';
import type { NotificationData } from '@/features/home/types';

interface NotificationPanelProps {
  open: boolean;
  onClose: () => void;
  anchorRef: RefObject<HTMLElement | null>;
  notifications: NotificationData[];
  onRead: (id: number) => void;
}

export default function NotificationPanel({
  open,
  onClose,
  anchorRef,
  notifications,
  onRead,
}: NotificationPanelProps) {
  const titleId = useId();
  const listRef = useRef<HTMLUListElement>(null);

  const handleRead = (id: number) => {
    listRef.current?.focus({ preventScroll: true });
    onRead(id);
  };

  return (
    <Popover
      open={open}
      onClose={onClose}
      anchorRef={anchorRef}
      role="dialog"
      aria-labelledby={titleId}
      className="shadow-card flex h-150 max-h-[calc(100dvh-(--spacing(25)))] w-105 flex-col gap-3 rounded-3xl p-6"
    >
      <div className="flex h-6.5 shrink-0 items-center justify-between">
        <h2 id={titleId} className="text-heading-bold">
          알림
        </h2>
        <IconButton
          icon={CloseIcon}
          aria-label="닫기"
          onClick={onClose}
          className="bg-gray-1 text-gray-5 rounded-badge [&>svg]:size-4"
        />
      </div>
      {notifications.length > 0 ? (
        <ul
          ref={listRef}
          tabIndex={-1}
          className="flex min-h-0 flex-1 [scrollbar-width:none] flex-col gap-2 overflow-y-auto overscroll-contain outline-none"
        >
          {notifications.map(({ id, ...notification }) => (
            <li key={id} className="shrink-0">
              <NotificationItem
                {...notification}
                onRead={() => handleRead(id)}
                className="w-full"
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-body2-medium text-gray-4 flex flex-1 items-center justify-center">
          아직 받은 알림이 없어요.
        </p>
      )}
    </Popover>
  );
}
