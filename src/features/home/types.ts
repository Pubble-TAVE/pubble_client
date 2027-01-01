import type { ComponentProps } from 'react';
import type NotificationItem from '@/features/home/components/NotificationItem';

export type ProjectColor =
  'main' | 'blue' | 'pink' | 'yellow' | 'green' | 'orange' | 'purple' | 'red';

export interface Project {
  id: number;
  name: string;
  imageUrl?: string;
  color?: ProjectColor;
  meetingCount: number;
  memberCount: number;
  unreadCount?: number;
}

export interface NotificationSettings {
  pc: boolean;
  deadline: boolean;
  participation: boolean;
}

export interface NotificationData extends Pick<
  ComponentProps<typeof NotificationItem>,
  'type' | 'projectName' | 'projectColor' | 'time' | 'isRead'
> {
  id: number;
}
