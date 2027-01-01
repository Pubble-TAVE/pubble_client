import { useId } from 'react';
import Button from '@/shared/components/Button';
import Modal from '@/shared/components/Modal';

interface WithdrawConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function WithdrawConfirmModal({
  open,
  onClose,
  onConfirm,
}: WithdrawConfirmModalProps) {
  const titleId = useId();

  return (
    <Modal open={open} onClose={onClose} titleId={titleId}>
      <h2 id={titleId} className="text-heading-bold">
        계정 탈퇴
      </h2>
      <p className="text-body3-regular mt-2">
        계정을 탈퇴하시겠어요? 탈퇴 후에는 계정에 접근할 수 없습니다.
      </p>
      <div className="mt-4 flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          취소
        </Button>
        <Button onClick={onConfirm}>탈퇴</Button>
      </div>
    </Modal>
  );
}
