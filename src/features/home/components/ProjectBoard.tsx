import Button from '@/shared/components/Button';
import ProjectEmptyState from '@/features/home/components/ProjectEmptyState';
import ProjectRow from '@/features/home/components/ProjectRow';
import type { Project } from '@/features/home/types';

interface ProjectBoardProps {
  projects: Project[];
  onCreateProject: () => void;
  onSelectProject: (id: Project['id']) => void;
}

export default function ProjectBoard({
  projects,
  onCreateProject,
  onSelectProject,
}: ProjectBoardProps) {
  const hasProjects = projects.length > 0;

  if (!hasProjects) {
    return (
      <section className="bg-gray-white flex h-full flex-col gap-4 overflow-hidden rounded-2xl p-6">
        <h2 className="text-heading-bold text-gray-black">프로젝트 목록</h2>
        <ProjectEmptyState onCreateProject={onCreateProject} />
      </section>
    );
  }

  return (
    <section className="bg-gray-white flex h-full flex-col gap-1 overflow-hidden rounded-2xl p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-heading-bold text-gray-black">프로젝트 목록</h2>
        <Button variant="primary" onClick={onCreateProject}>
          + 새 프로젝트
        </Button>
      </div>
      <p className="text-body3-regular text-gray-5">참여 중인 프로젝트 {projects.length}개</p>
      <ul className="custom-scrollbar flex min-h-0 flex-1 flex-col gap-5 overflow-x-clip overflow-y-auto pr-1.5">
        {projects.map(({ id, ...project }) => (
          <li key={id}>
            <ProjectRow {...project} onClick={() => onSelectProject(id)} />
          </li>
        ))}
      </ul>
    </section>
  );
}
