import Button from '@/components/common/Button';

interface ProjectEmptyStateProps {
  onCreateProject: () => void;
}

export default function ProjectEmptyState({ onCreateProject }: ProjectEmptyStateProps) {
  return (
    <div className="bg-gray-white border-gray-1 shadow-card flex w-full flex-col items-center gap-4 rounded-xl border-2 px-4 py-5 text-center">
      <h3 className="text-heading-bold text-gray-black">아직 프로젝트가 없어요</h3>
      <p className="text-body3-regular text-gray-5">
        새 프로젝트를 만들고 팀원과 회의를 시작해 보세요.
      </p>
      <Button variant="primary" onClick={onCreateProject}>
        + 새 프로젝트
      </Button>
    </div>
  );
}
