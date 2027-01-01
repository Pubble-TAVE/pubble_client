import { useId, useState } from 'react';
import { MAX_MEETING_NAME_LENGTH } from '@/features/home/constants';
import PrototypeInputField from '@/features/onboarding/components/PrototypeInputField';
import Button from '@/shared/components/Button';
import InviteMembersField from '@/shared/components/InviteMembersField';
import Modal from '@/shared/components/Modal';
import { useInviteEmails } from '@/shared/hooks/useInviteEmails';

interface NewMeetingModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (value: { name: string; emails: string[] }) => void;
  errors?: Record<number, string | undefined>;
}

interface NewMeetingFormProps extends Omit<NewMeetingModalProps, 'open'> {
  titleId: string;
}

function NewMeetingForm({ titleId, onClose, onCreate, errors }: NewMeetingFormProps) {
  const emailsLabelId = useId();
  const [name, setName] = useState('');
  const { emails, fieldErrors, isValid, changeEmails, submitEmails } = useInviteEmails(errors);

  const trimmedName = name.trim();
  const canCreate = trimmedName !== '' && trimmedName.length <= MAX_MEETING_NAME_LENGTH && isValid;

  return (
    <div className="flex flex-col gap-5">
      <h2 id={titleId} className="text-heading-bold">
        새 회의
      </h2>
      <p className="text-body3-regular text-gray-5">팀원과 함께할 회의를 만들어 주세요.</p>
      <PrototypeInputField
        label="회의 이름"
        value={name}
        onChange={setName}
        placeholder="회의 이름 입력"
        maxLength={MAX_MEETING_NAME_LENGTH}
        helperText={`최대 ${MAX_MEETING_NAME_LENGTH}자까지 입력할 수 있어요.`}
      />
      <div role="group" aria-labelledby={emailsLabelId} className="flex flex-col gap-2">
        <p id={emailsLabelId} className="text-body3-bold">
          팀원 이메일 (선택)
        </p>
        <InviteMembersField emails={emails} onChange={changeEmails} errors={fieldErrors} />
      </div>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          취소
        </Button>
        <Button
          disabled={!canCreate}
          onClick={() => onCreate({ name: trimmedName, emails: submitEmails() })}
        >
          생성
        </Button>
      </div>
    </div>
  );
}

export default function NewMeetingModal({ open, ...props }: NewMeetingModalProps) {
  const titleId = useId();

  return (
    <Modal open={open} onClose={props.onClose} titleId={titleId}>
      <NewMeetingForm titleId={titleId} {...props} />
    </Modal>
  );
}
