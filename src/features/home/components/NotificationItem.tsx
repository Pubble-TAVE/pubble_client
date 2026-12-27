import { cn } from '@/shared/utils/cn';
import unreadIcon from '@/assets/home/notification-unread.svg';

const notificationMessages = {
  agreement: {
    title: '일치하는 의견이 있어요.',
    description: '퍼블이 일치하는 의견을 정리했어요.',
  },
  disagreement: {
    title: '불일치하는 의견이 있어요.',
    description: '퍼블이 서로 다른 의견을 정리했어요.',
  },
  newOpinion: {
    title: '신규 의견이 있어요.',
    description: '퍼블이 새로운 의견을 정리했어요.',
  },
  needsReview: {
    title: '확인이 필요한 의견이 있어요.',
    description: '퍼블이 확인이 필요한 내용을 정리했어요.',
  },
  projectInvite: {
    title: '프로젝트에 초대되었어요.',
    description: '프로젝트 초대를 확인해 주세요.',
  },
  meetingCreated: {
    title: '새로운 회의가 생성되었어요.',
    description: '회의 안건을 확인해 주세요.',
  },
  meetingEnded: {
    title: '회의가 마무리되었어요.',
    description: '회의 결과를 확인해 주세요.',
  },
  poll: {
    title: '참여할 투표가 있어요.',
    description: '안건 결정을 위해 투표해 주세요.',
  },
  task: {
    title: '새로운 할 일이 있어요.',
    description: '담당한 할 일을 확인해 주세요.',
  },
};

export type NotificationType = keyof typeof notificationMessages;

const projectColorClasses = {
  blue: 'bg-user-blue',
  pink: 'bg-user-pink',
  yellow: 'bg-user-yellow',
  green: 'bg-user-green',
  orange: 'bg-user-orange',
  purple: 'bg-user-purple',
};

interface NotificationItemProps {
  type: NotificationType;
  projectName: string;
  projectColor: keyof typeof projectColorClasses;
  time: string;
  isRead: boolean;
  onRead?: () => void;
  className?: string;
}

export default function NotificationItem({
  type,
  projectName,
  projectColor,
  time,
  isRead,
  onRead,
  className,
}: NotificationItemProps) {
  const { title, description } = notificationMessages[type];

  const containerClassName = cn(
    'flex min-h-[82px] w-[376px] min-w-[280px] flex-col items-start gap-2 rounded-xl px-4 py-3 text-left',
    isRead ? 'bg-gray-0' : 'cursor-pointer border border-main-2 bg-gray-white',
    className,
  );

  const content = (
    <>
      <span className="flex w-full items-center gap-2 overflow-hidden">
        <span className={cn('size-3 shrink-0 rounded-sm', projectColorClasses[projectColor])} />

        <span
          className={cn(
            'text-caption1-regular min-w-0 flex-1 break-words',
            isRead ? 'text-gray-4' : 'text-gray-black',
          )}
        >
          {projectName}
        </span>

        <span
          className={cn(
            'text-caption1-regular shrink-0 whitespace-nowrap',
            isRead ? 'text-gray-4' : 'text-gray-5',
          )}
        >
          {time}
        </span>

        {!isRead && <img src={unreadIcon} alt="" className="shrink-0" />}
      </span>

      <span
        className={cn(
          'text-body2-bold w-full break-words',
          isRead ? 'text-gray-4' : 'text-gray-black',
        )}
      >
        {title}
      </span>

      <span
        className={cn(
          'text-body3-regular w-full break-words',
          isRead ? 'text-gray-4' : 'text-gray-5',
        )}
      >
        {description}
      </span>
    </>
  );

  if (isRead) {
    return <div className={containerClassName}>{content}</div>;
  }

  return (
    <button type="button" className={containerClassName} onClick={onRead}>
      {content}
    </button>
  );
}
