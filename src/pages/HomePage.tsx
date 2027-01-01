import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import NewMeetingModal from '@/features/home/components/NewMeetingModal';
import ProjectBoard from '@/features/home/components/ProjectBoard';
import Header from '@/app/layouts/Header/Header';
import CalendarAndTasks from '@/features/home/components/CalendarAndTasks';
import { notifications as mockNotifications } from '@/mocks/notifications';
import { projects as mockProjects } from '@/mocks/projects';

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const [isNewMeetingOpen, setIsNewMeetingOpen] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);
  const isEmpty = searchParams.get('empty') === 'true';
  const projects = isEmpty ? [] : mockProjects;

  return (
    <div className="bg-gray-1 flex h-dvh flex-col overflow-auto p-10">
      <div className="flex min-h-0 min-w-300 flex-1 flex-col gap-5">
        <Header
          user={{ nickname: '김준', email: 'minjun@example.com', color: 'orange' }}
          notifications={isEmpty ? [] : notifications}
          onReadNotification={(id) =>
            setNotifications((current) =>
              current.map((item) => (item.id === id ? { ...item, isRead: true } : item)),
            )
          }
          onLogout={() => console.log('로그아웃')}
          onSaveProfileImage={(value) => console.log('프로필 이미지 저장', value)}
        />
        <main className="flex min-h-0 flex-1 gap-6">
          <div className="h-full min-w-0 flex-1">
            <ProjectBoard
              projects={projects}
              onCreateProject={() => setIsNewMeetingOpen(true)}
              onSelectProject={(id) => console.log('프로젝트 선택', id)}
            />
          </div>
          <div className="custom-scrollbar h-full shrink-0 overflow-y-auto rounded-2xl [&>section]:h-full">
            <CalendarAndTasks
              tasks={[]}
              projects={[]}
              onTaskChange={(id, checked) => console.log('할 일 변경', id, checked)}
            />
          </div>
        </main>
      </div>
      <NewMeetingModal
        open={isNewMeetingOpen}
        onClose={() => setIsNewMeetingOpen(false)}
        onCreate={(value) => {
          console.log('새 회의', value);
          setIsNewMeetingOpen(false);
        }}
      />
    </div>
  );
}
