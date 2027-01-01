import type { ButtonVariant } from '@/shared/components/Button';
import type { AvatarColor } from '@/shared/components/Avatar';
import type { ProfileColor } from '@/shared/utils/profileColors';

export interface MessageSender {
  nickname: string;
  imageUrl?: string;
  color?: AvatarColor;
}

export interface TextMessageItem {
  id: number;
  type: 'text';
  text: string;
}

export interface FileMessageItem {
  id: number;
  type: 'file';
  fileName: string;
}

export interface MessagePhoto {
  id: number;
  url: string;
  alt?: string;
}

export interface PhotoMessageItem {
  id: number;
  type: 'photo';
  photos: MessagePhoto[];
}

export interface ReplyMessageItem {
  id: number;
  type: 'reply';
  targetName: string;
  quotedContent: string;
  text: string;
}

export type MessageItem = TextMessageItem | FileMessageItem | PhotoMessageItem | ReplyMessageItem;

export interface ReplyTarget {
  messageId: number;
  targetName: string;
  content: string;
}

export type AttachmentType = 'photo' | 'video' | 'file';

export interface MessageAttachment {
  type: AttachmentType;
  file: File;
}

export interface DraftAttachment extends MessageAttachment {
  id: number;
  previewUrl?: string;
}

export interface MessageDraft {
  text: string;
  attachments: MessageAttachment[];
  replyTo?: ReplyTarget;
}

export type ChatCommand = 'vote' | 'todo';

export type PubbleCategory =
  | '일치'
  | '신규'
  | '확인 필요'
  | '불일치'
  | '다음 단계'
  | '요약'
  | '1안'
  | '2안'
  | '할 일'
  | '결정'
  | '미결정'
  | '프로젝트 초대'
  | '회의 생성'
  | '회의 마침'
  | '투표';

export type PubbleActionType =
  | 'review-opinions'
  | 'review-conclusion'
  | 'create-vote'
  | 'open-minutes'
  | 'end-meeting'
  | 'start-meeting';

export interface SummaryTimelineItem {
  time: string;
  label?: string;
  text: string;
}

export interface PubbleCardItem {
  category: PubbleCategory;
  text: string;
}

export interface PubbleCardAction {
  label: string;
  type: PubbleActionType;
  variant: ButtonVariant;
  hasArrow?: boolean;
}

export interface PubbleCardData {
  id: number;
  title: string;
  description?: string;
  items?: PubbleCardItem[];
  footnote?: string;
  actions?: PubbleCardAction[];
  sentAt: string;
}

export interface PreviousMeeting {
  id: number;
  date: Date | string;
  title: string;
  conclusionCount: number;
  isNew?: boolean;
}

export type ReminderType = 'vote' | 'task';

export interface Reminder {
  id: number;
  type: ReminderType;
  name: string;
  description?: string;
}

export interface MeetingMember {
  id: number;
  nickname: string;
  imageUrl?: string;
  color?: AvatarColor;
}

export interface MeetingSettings {
  name: string;
  color: AvatarColor;
  imageUrl?: string;
  inviteCode: string;
  inviteLink: string;
}

export interface MeetingNotificationSettings {
  meeting: boolean;
  deadline: boolean;
}

export interface TaskMember {
  id: number;
  name: string;
  color: ProfileColor;
}

export interface NewTask {
  title: string;
  assigneeIds: number[];
  dueDate: string;
}

export interface Message {
  id: number;
  sender: MessageSender;
  sentAt: string;
  items: MessageItem[];
}
