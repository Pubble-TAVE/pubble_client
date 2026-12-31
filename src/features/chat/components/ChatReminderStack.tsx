import ChatReminder from '@/features/chat/components/ChatReminder';
import type { Reminder } from '@/features/chat/types';

interface ChatReminderStackProps {
  reminders: Reminder[];
  onAction: (reminder: Reminder) => void;
  onDismiss: (id: number) => void;
}

export default function ChatReminderStack({
  reminders,
  onAction,
  onDismiss,
}: ChatReminderStackProps) {
  if (reminders.length === 0) return null;

  return (
    <ul aria-label="리마인더" className="flex w-full flex-col gap-2">
      {reminders.map((reminder) => (
        <li key={reminder.id}>
          <ChatReminder
            type={reminder.type}
            name={reminder.name}
            description={reminder.description}
            onAction={() => onAction(reminder)}
            onClose={() => onDismiss(reminder.id)}
          />
        </li>
      ))}
    </ul>
  );
}
