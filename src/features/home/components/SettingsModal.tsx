import { useId, useState } from 'react';
import WithdrawConfirmModal from '@/features/home/components/WithdrawConfirmModal';
import { MAX_USER_NAME_LENGTH } from '@/features/home/constants';
import type { NotificationSettings } from '@/features/home/types';
import PrototypeInputField from '@/features/onboarding/components/PrototypeInputField';
import Button from '@/shared/components/Button';
import Modal from '@/shared/components/Modal';
import Toggle from '@/shared/components/Toggle';

const notificationOptions: {
  key: keyof NotificationSettings;
  label: string;
  description: string;
}[] = [
  { key: 'pc', label: 'PC 알림', description: '새 메시지와 회의 알림을 받습니다.' },
  { key: 'deadline', label: '마감 알림', description: '회의 마감 전에 알림을 받습니다.' },
  {
    key: 'participation',
    label: '참여 알림',
    description: '의견 제출 및 투표 요청을 받습니다.',
  },
];

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  user: { name: string; email: string };
  notifications: NotificationSettings;
  onSave: (value: { name: string; notifications: NotificationSettings }) => void;
  onWithdraw: () => void;
}

function getNameError(name: string) {
  if (!name) return '이름을 입력해 주세요.';
  if (name.length > MAX_USER_NAME_LENGTH) {
    return `이름은 ${MAX_USER_NAME_LENGTH}자까지 입력할 수 있어요.`;
  }
  return '';
}

function SettingsModalContent({
  onClose,
  user,
  notifications: initialNotifications,
  onSave,
  onWithdraw,
}: Omit<SettingsModalProps, 'open'>) {
  const id = useId();
  const titleId = `${id}-title`;
  const [name, setName] = useState(user.name);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const trimmedName = name.trim();
  const nameError = getNameError(trimmedName);

  return (
    <>
      <Modal open={!isWithdrawOpen} onClose={onClose} titleId={titleId}>
        <div className="flex flex-col gap-5">
          <h2 id={titleId} className="text-heading-bold">
            설정
          </h2>
          <p className="text-body3-regular text-gray-5">내 계정과 알림 설정을 확인하세요.</p>
          <section className="flex flex-col gap-2">
            <h3 className="text-body2-bold">내 정보</h3>
            <PrototypeInputField
              label="이름"
              value={name}
              onChange={setName}
              placeholder="이름을 입력해 주세요"
              maxLength={MAX_USER_NAME_LENGTH}
              errorMessage={nameError}
            />
            <PrototypeInputField
              label="이메일"
              type="email"
              value={user.email}
              onChange={() => {}}
              readOnly
            />
          </section>
          <section className="flex flex-col gap-2">
            <h3 className="text-body2-bold">알림</h3>
            {notificationOptions.map(({ key, label, description }) => (
              <div key={key} className="flex items-center gap-2 py-2">
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <label htmlFor={`${id}-${key}`} className="text-body3-medium">
                    {label}
                  </label>
                  <p id={`${id}-${key}-description`} className="text-caption1-regular text-gray-5">
                    {description}
                  </p>
                </div>
                <Toggle
                  id={`${id}-${key}`}
                  aria-describedby={`${id}-${key}-description`}
                  checked={notifications[key]}
                  onChange={(checked) =>
                    setNotifications((current) => ({ ...current, [key]: checked }))
                  }
                />
              </div>
            ))}
          </section>
          <section className="flex items-center gap-2 py-2">
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <h3 className="text-body2-bold text-active-wrong">계정 탈퇴</h3>
              <p className="text-caption1-regular text-gray-5">
                계정과 관련된 데이터 삭제를 요청합니다.
              </p>
            </div>
            <Button
              onClick={() => setIsWithdrawOpen(true)}
              className="bg-active-wrong text-gray-white enabled:hover:bg-active-wrong/90"
            >
              탈퇴하기
            </Button>
          </section>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={onClose}>
              닫기
            </Button>
            <Button
              disabled={Boolean(nameError)}
              onClick={() => {
                onSave({ name: trimmedName, notifications });
                onClose();
              }}
            >
              확인
            </Button>
          </div>
        </div>
      </Modal>
      <WithdrawConfirmModal
        open={isWithdrawOpen}
        onClose={() => setIsWithdrawOpen(false)}
        onConfirm={() => {
          onWithdraw();
          onClose();
        }}
      />
    </>
  );
}

export default function SettingsModal({ open, ...props }: SettingsModalProps) {
  if (!open) return null;

  return <SettingsModalContent {...props} />;
}
