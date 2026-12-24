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
