interface PubbleCallNoticeProps {
  callerName: string;
  label?: string;
}

export default function PubbleCallNotice({
  callerName,
  label = '전체 요약',
}: PubbleCallNoticeProps) {
  return (
    <div className="flex w-full justify-center">
      <div className="bg-gray-1 flex max-w-full items-center gap-1.5 rounded-full px-3 py-1.5">
        <span className="text-caption1-medium text-gray-5 truncate">
          {callerName} 님이 퍼블을 불렀어요
        </span>
        <span className="text-caption1-regular text-gray-3 shrink-0">· {label}</span>
      </div>
    </div>
  );
}
