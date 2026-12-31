import { useSearchParams } from 'react-router-dom';
import ProjectBoard from '@/features/home/components/ProjectBoard';
import Header from '@/app/layouts/Header/Header';
import CalendarAndTasks from '@/features/home/components/CalendarAndTasks';
import { projects as mockProjects } from '@/mocks/projects';

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const projects = searchParams.get('empty') === 'true' ? [] : mockProjects;

  return (
    <div className="bg-gray-1 flex h-dvh flex-col overflow-auto p-10">
      <div className="flex min-h-0 min-w-300 flex-1 flex-col gap-5">
        <Header user={{ nickname: '김준', color: 'orange' }} />
        <main className="flex min-h-0 flex-1 gap-6">
          <div className="h-full min-w-0 flex-1">
            <ProjectBoard
              projects={projects}
              onCreateProject={() => console.log('새 프로젝트')}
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
    </div>
  );
}
