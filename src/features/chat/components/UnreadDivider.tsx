interface UnreadDividerProps {
  text?: string;
}

export default function UnreadDivider({ text = '여기서부터 읽으면 돼요' }: UnreadDividerProps) {
  return (
    <div className="flex w-full justify-center">
      <div className="bg-gray-1 flex max-w-full items-center rounded-full px-3 py-1.5">
        <span className="text-caption1-medium text-gray-5 truncate">{text}</span>
      </div>
    </div>
  );
}
