import SparkleIcon from '@/assets/icons/sparkle.svg?react';
import Avatar from '@/components/common/Avatar';
import PubbleMessage from '@/features/chat/components/PubbleMessage';
import type { MessageSender, SummaryTimelineItem } from '@/features/chat/types';
import { cn } from '@/shared/utils/cn';

interface PubbleSummaryCardProps {
  messageCount: number;
  durationMinutes: number;
  timeline: SummaryTimelineItem[];
  participants: MessageSender[];
  sentAt: string;
}

export default function PubbleSummaryCard({
  messageCount,
  durationMinutes,
  timeline,
  participants,
  sentAt,
}: PubbleSummaryCardProps) {
  return (
    <PubbleMessage
      sentAt={sentAt}
      avatarClassName="border-secondary-2 border"
      className="max-w-155"
    >
      <div className="bg-gray-white border-secondary-4 rounded-summary flex flex-col gap-4 border px-5.5 pt-5 pb-4.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-body3-bold text-secondary-1 flex items-center gap-2">
            <span className="bg-secondary-1 text-gray-white rounded-summary-icon flex size-5.5 shrink-0 items-center justify-center">
              <SparkleIcon aria-hidden="true" />
            </span>
            전체 채팅 요약
          </p>
          <p className="text-caption1-regular text-gray-4 shrink-0">
            메시지 {messageCount}개 · {durationMinutes}분
          </p>
        </div>
        <ol className="flex flex-col">
          {timeline.map(({ time, label, text }, index) => {
            const isLast = index === timeline.length - 1;

            return (
              <li key={index} className="flex gap-3.5">
                <span
                  aria-hidden="true"
                  className="flex w-2.5 shrink-0 flex-col items-center gap-1 pt-1.25"
                >
                  <span
                    className={cn(
                      'border-secondary-1 size-2.25 shrink-0 rounded-full border-2',
                      isLast ? 'bg-secondary-1' : 'bg-gray-white',
                    )}
                  />
                  {!isLast && <span className="bg-secondary-4 w-0.5 flex-1" />}
                </span>
                <div
                  className={cn(
                    'flex min-w-0 flex-1 flex-col gap-0.75 wrap-anywhere',
                    !isLast && 'pb-4',
                  )}
                >
                  <p className="flex items-center gap-2">
                    {label && <span className="text-body3-bold text-gray-black">{label}</span>}
                    <span className="text-caption1-medium text-gray-4 shrink-0">{time}</span>
                  </p>
                  <p className="text-summary-regular text-gray-5">{text}</p>
                </div>
              </li>
            );
          })}
        </ol>
        {participants.length > 0 && (
          <div className="flex items-center gap-2.5 pt-0.5">
            <div className="flex shrink-0 -space-x-1.5">
              {participants.map(({ nickname, imageUrl, color }, index) => (
                <Avatar
                  key={index}
                  size="sm"
                  nickname={nickname}
                  imageUrl={imageUrl}
                  color={color}
                  className="ring-gray-0 ring-2"
                />
              ))}
            </div>
            <p className="text-caption1-regular text-gray-4">
              {participants.length}명이 나눈 대화를 모두에게 공유했어요
            </p>
          </div>
        )}
      </div>
    </PubbleMessage>
  );
}
