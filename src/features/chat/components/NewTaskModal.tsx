import { useId, useState } from 'react';
import AssigneeChip from '@/features/chat/components/AssigneeChip';
import DueDateField from '@/features/chat/components/DueDateField';
import PrototypeInputField from '@/features/onboarding/components/PrototypeInputField';
import Button from '@/shared/components/Button';
import Modal from '@/shared/components/Modal';
import { cn } from '@/shared/utils/cn';
import { formatKoreanMonthDay } from '@/shared/utils/date';
import type { NewTask, TaskMember } from '@/features/chat/types';

interface NewTaskModalProps {
  open: boolean;
  onClose: () => void;
  members: TaskMember[];
  onCreate: (task: NewTask) => void;
}

interface NewTaskFormProps extends Omit<NewTaskModalProps, 'open'> {
  titleId: string;
}

function NewTaskForm({ titleId, onClose, members, onCreate }: NewTaskFormProps) {
  const assigneeLabelId = useId();
  const assigneeErrorId = useId();
  const [title, setTitle] = useState('');
  const [assigneeIds, setAssigneeIds] = useState<number[]>([]);
  const [isAssigneeTouched, setIsAssigneeTouched] = useState(false);
  const [dueDate, setDueDate] = useState<string | null>(null);

  const trimmedTitle = title.trim();
  const hasAssigneeError = isAssigneeTouched && assigneeIds.length === 0;
  const isReady = trimmedTitle !== '' && assigneeIds.length > 0 && dueDate !== null;

  const toggleAssignee = (id: number) => {
    setIsAssigneeTouched(true);
    setAssigneeIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const handleCreate = () => {
    if (isReady) onCreate({ title: trimmedTitle, assigneeIds, dueDate });
  };

  return (
    <div className="flex flex-col gap-5">
      <h2 id={titleId} className="text-heading-bold">
        새 할 일 등록
      </h2>
      <p className="text-body3-regular text-gray-5">
        할 일을 입력하면 현황판 할 일 탭에 바로 올라가요.
      </p>
      <PrototypeInputField
        label="할 일"
        value={title}
        onChange={setTitle}
        placeholder="예) 러쉬 매장 체험 요소 조사"
        autoFocus
      />
      <div
        role="group"
        aria-labelledby={assigneeLabelId}
        aria-describedby={hasAssigneeError ? assigneeErrorId : undefined}
        className="flex flex-col gap-2"
      >
        <div className="flex items-center justify-between">
          <h3 id={assigneeLabelId} className="text-body3-bold">
            담당자
          </h3>
          <span className="text-caption1-regular text-gray-4">
            {isAssigneeTouched ? `${assigneeIds.length}명 선택` : '여러 명 선택 가능'}
          </span>
        </div>
        <ul className="flex flex-wrap gap-2">
          {members.map(({ id, name, color }) => (
            <li key={id} className="flex max-w-full">
              <AssigneeChip
                name={name}
                color={color}
                selected={assigneeIds.includes(id)}
                onToggle={() => toggleAssignee(id)}
              />
            </li>
          ))}
        </ul>
        {hasAssigneeError && (
          <p id={assigneeErrorId} role="alert" className="text-caption1-regular text-active-wrong">
            담당자를 1명 이상 선택해 주세요
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2.5">
        <h3 className="text-body3-bold">마감일</h3>
        <div className="flex flex-col gap-2">
          <DueDateField value={dueDate} onChange={setDueDate} />
          <p className={dueDate ? 'text-body3-bold' : 'text-body3-regular text-gray-4'}>
            {dueDate
              ? `${formatKoreanMonthDay(dueDate)}까지 완료해야 해요`
              : '마감일을 선택해 주세요'}
          </p>
          <p className={cn('text-caption1-regular', dueDate ? 'text-gray-5' : 'text-gray-4')}>
            마감 하루 전에 담당자에게 알림을 보내요
          </p>
        </div>
      </div>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          취소
        </Button>
        <Button disabled={!isReady} onClick={handleCreate}>
          할 일 등록
        </Button>
      </div>
    </div>
  );
}

export default function NewTaskModal({ open, ...props }: NewTaskModalProps) {
  const titleId = useId();

  return (
    <Modal open={open} onClose={props.onClose} titleId={titleId}>
      <NewTaskForm titleId={titleId} {...props} />
    </Modal>
  );
}
