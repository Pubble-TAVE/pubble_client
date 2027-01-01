import { useId, useState, type KeyboardEvent } from 'react';
import PrototypeInputField from '@/features/onboarding/components/PrototypeInputField';
import Button from '@/shared/components/Button';
import Modal from '@/shared/components/Modal';

const IME_KEY_CODE = 229;

interface NewAgendaModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (topic: string) => void;
}

interface NewAgendaFormProps extends Omit<NewAgendaModalProps, 'open'> {
  titleId: string;
}

function NewAgendaForm({ titleId, onClose, onCreate }: NewAgendaFormProps) {
  const [topic, setTopic] = useState('');
  const trimmedTopic = topic.trim();

  const handleCreate = () => {
    if (trimmedTopic) onCreate(trimmedTopic);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.nativeEvent.isComposing || event.keyCode === IME_KEY_CODE) return;
    if (event.key !== 'Enter' || event.repeat) return;
    event.preventDefault();
    handleCreate();
  };

  return (
    <div className="flex flex-col gap-5">
      <h2 id={titleId} className="text-heading-bold">
        새 안건
      </h2>
      <p className="text-body3-regular text-gray-5">팀원과 논의할 새로운 안건을 만들어 주세요.</p>
      <div onKeyDown={handleKeyDown}>
        <PrototypeInputField
          label="안건 주제"
          value={topic}
          onChange={setTopic}
          placeholder="안건 주제를 입력해 주세요"
          autoFocus
        />
      </div>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          취소
        </Button>
        <Button disabled={!trimmedTopic} onClick={handleCreate}>
          생성
        </Button>
      </div>
    </div>
  );
}

export default function NewAgendaModal({ open, ...props }: NewAgendaModalProps) {
  const titleId = useId();

  return (
    <Modal open={open} onClose={props.onClose} titleId={titleId}>
      <NewAgendaForm titleId={titleId} {...props} />
    </Modal>
  );
}
