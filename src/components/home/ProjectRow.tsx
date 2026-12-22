import ProjectMark, { type ProjectMarkColor } from '@/components/home/ProjectMark';

export interface ProjectRowProps {
  name: string;
  imageUrl?: string;
  color?: ProjectMarkColor;
  meetingCount: number;
  memberCount: number;
  unreadCount?: number;
  onClick: () => void;
}

const MAX_UNREAD_COUNT = 99;

export default function ProjectRow({
  name,
  imageUrl,
  color,
  meetingCount,
  memberCount,
  unreadCount = 0,
  onClick,
}: ProjectRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-gray-white border-gray-1 shadow-card hover:bg-main-4 flex w-full cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 text-left transition-colors duration-200 ease-in-out"
    >
      <ProjectMark imageUrl={imageUrl} color={color} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-body2-bold text-gray-black truncate">{name}</span>
        <span className="text-caption1-regular text-gray-5 truncate">
          진행 중인 회의 {meetingCount}개 · 팀원 {memberCount}명
        </span>
      </span>
      {unreadCount > 0 && (
        <span className="bg-active-wrong text-caption1-bold text-gray-white shrink-0 rounded-xl px-1.5">
          <span className="sr-only">안 읽은 메시지 </span>+{Math.min(unreadCount, MAX_UNREAD_COUNT)}
        </span>
      )}
    </button>
  );
}
