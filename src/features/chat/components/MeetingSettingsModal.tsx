import { useEffect, useId, useState } from 'react';
import { COPY_FEEDBACK_MS } from '@/features/chat/constants';
import type {
  MeetingMember,
  MeetingNotificationSettings,
  MeetingSettings,
} from '@/features/chat/types';
import ProjectMark from '@/features/home/components/ProjectMark';
import { MAX_MEETING_NAME_LENGTH } from '@/features/home/constants';
import PrototypeInputField from '@/features/onboarding/components/PrototypeInputField';
import Avatar from '@/shared/components/Avatar';
import Button from '@/shared/components/Button';
import InviteMembersField from '@/shared/components/InviteMembersField';
import Modal from '@/shared/components/Modal';
import ProfileImageModal from '@/shared/components/ProfileImageModal';
import Toggle from '@/shared/components/Toggle';
import { useInviteEmails } from '@/shared/hooks/useInviteEmails';
import { cn } from '@/shared/utils/cn';
import { profileColors, type ProfileColor } from '@/shared/utils/profileColors';

const notificationOptions: {
  key: keyof MeetingNotificationSettings;
  label: string;
  description: string;
}[] = [
  { key: 'meeting', label: '회의 알림', description: '새 메시지와 회의 알림을 받습니다.' },
  { key: 'deadline', label: '마감 알림', description: '회의 마감 전에 알림을 받습니다.' },
];

const copyLabels = { idle: '복사', copied: '복사됨', failed: '복사 실패' };

interface InviteFormProps {
  errors?: Record<number, string | undefined>;
  onInvite: (emails: string[]) => boolean | void | Promise<boolean | void>;
  onInvited: () => void;
}

interface MeetingSettingsModalProps {
  open: boolean;
  onClose: () => void;
  meeting: MeetingSettings;
  members: MeetingMember[];
  currentUserId: MeetingMember['id'];
  isAdmin: boolean;
  notifications: MeetingNotificationSettings;
  inviteErrors?: InviteFormProps['errors'];
  onInvite: InviteFormProps['onInvite'];
  onRemoveMember: (memberId: MeetingMember['id']) => void;
  onSave: (value: {
    name: string;
    color: ProfileColor;
    imageFile?: File;
    isImageRemoved?: boolean;
    notifications: MeetingNotificationSettings;
  }) => void;
}

function InviteForm({ errors, onInvite, onInvited }: InviteFormProps) {
  const { emails, fieldErrors, hasEmails, isValid, changeEmails, submitEmails } =
    useInviteEmails(errors);
  const [isInviting, setIsInviting] = useState(false);

  const handleInvite = async () => {
    setIsInviting(true);
    try {
      if (await onInvite(submitEmails())) onInvited();
    } finally {
      setIsInviting(false);
    }
  };

  return (
    <div role="group" aria-label="초대할 팀원 이메일" className="flex flex-col gap-2">
      <InviteMembersField emails={emails} onChange={changeEmails} errors={fieldErrors} />
      <Button
        disabled={!hasEmails || !isValid || isInviting}
        onClick={handleInvite}
        className="self-end"
      >
        초대하기
      </Button>
    </div>
  );
}

function CopyRow({ label, text, value }: { label: string; text: string; value: string }) {
  const labelId = useId();
  const [status, setStatus] = useState<keyof typeof copyLabels>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const timer = setTimeout(() => setStatus('idle'), COPY_FEEDBACK_MS);
    return () => clearTimeout(timer);
  }, [status]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <div className="flex items-center gap-3 py-1">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p id={labelId} className="text-body2-medium">
          {label}
        </p>
        <p className="text-caption1-regular text-gray-5 truncate">{text}</p>
      </div>
      <Button variant="secondary" aria-describedby={labelId} onClick={handleCopy}>
        <span aria-live="polite">{copyLabels[status]}</span>
      </Button>
    </div>
  );
}

function MeetingSettingsContent({
  onClose,
  meeting,
  members,
  currentUserId,
  isAdmin,
  notifications: initialNotifications,
  inviteErrors,
  onInvite,
  onRemoveMember,
  onSave,
}: Omit<MeetingSettingsModalProps, 'open'>) {
  const id = useId();
  const titleId = `${id}-title`;
  const inviteId = `${id}-invite`;
  const [name, setName] = useState(meeting.name);
  const [color, setColor] = useState(meeting.color);
  const [image, setImage] = useState<{ url?: string; file?: File }>({ url: meeting.imageUrl });
  const [notifications, setNotifications] = useState(initialNotifications);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isInviteOpen, setIsInviteOpen] = useState(false);

  const trimmedName = name.trim();
  const isNameTooLong = trimmedName.length > MAX_MEETING_NAME_LENGTH;
  const nameGuide = `최대 ${MAX_MEETING_NAME_LENGTH}자까지 입력할 수 있어요.`;

  useEffect(() => {
    const { file, url } = image;
    if (!file || !url) return;
    return () => URL.revokeObjectURL(url);
  }, [image]);

  const handleSave = () => {
    onSave({
      name: trimmedName,
      color,
      notifications,
      ...(image.file && { imageFile: image.file }),
      ...(meeting.imageUrl && !image.url && { isImageRemoved: true }),
    });
    onClose();
  };

  return (
    <>
      <Modal open onClose={onClose} titleId={titleId}>
        <div className="flex flex-col gap-5">
          <h2 id={titleId} className="text-heading-bold">
            회의 설정
          </h2>
          <div className="flex items-center gap-3">
            <ProjectMark
              imageUrl={image.url}
              className={cn('size-14 rounded-full', profileColors[color])}
            />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <p className="text-body3-bold">회의 프로필</p>
              <p className="text-caption1-regular text-gray-4">팀 회의 목록과 채팅에 보여요.</p>
            </div>
            <button
              type="button"
              onClick={() => setIsImageModalOpen(true)}
              className="bg-gray-white border-gray-1 text-caption1-regular hover:bg-main-4 flex h-6.5 shrink-0 cursor-pointer items-center rounded-full border px-2 transition-colors duration-200 ease-in-out"
            >
              이미지 변경
            </button>
          </div>
          <PrototypeInputField
            label="회의 이름"
            value={name}
            onChange={setName}
            placeholder="이름을 입력해 주세요"
            maxLength={MAX_MEETING_NAME_LENGTH}
            helperText={nameGuide}
            errorMessage={isNameTooLong ? nameGuide : undefined}
          />
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-body2-medium">팀원 관리</h3>
            {isAdmin && (
              <Button
                variant="secondary"
                aria-expanded={isInviteOpen}
                aria-controls={isInviteOpen ? inviteId : undefined}
                onClick={() => setIsInviteOpen((current) => !current)}
              >
                팀원 초대
              </Button>
            )}
          </div>
          {isAdmin && isInviteOpen && (
            <div id={inviteId}>
              <InviteForm
                errors={inviteErrors}
                onInvite={onInvite}
                onInvited={() => setIsInviteOpen(false)}
              />
            </div>
          )}
          <p className="text-body3-regular text-gray-5">
            팀원 {members.length}명{isAdmin && ' · 관리자 권한으로 관리'}
          </p>
          <ul className="custom-scrollbar flex max-h-44 flex-col gap-2 overflow-y-auto overscroll-contain pr-1.5">
            {members.map(({ id: memberId, nickname, imageUrl, color: memberColor }) => {
              const isMe = memberId === currentUserId;

              return (
                <li key={memberId} className="flex items-center gap-2 py-1">
                  <Avatar
                    nickname={nickname}
                    imageUrl={imageUrl}
                    color={memberColor}
                    className="size-8"
                  />
                  <span className="text-body3-regular min-w-0 flex-1 truncate">
                    {nickname}
                    {isMe && ' (나)'}
                  </span>
                  {isAdmin && !isMe && (
                    <Button
                      variant="secondary"
                      aria-label={`${nickname} 내보내기`}
                      onClick={() => onRemoveMember(memberId)}
                      className="text-caption1-medium rounded-badge px-2.5 py-1.5"
                    >
                      내보내기
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>
          <CopyRow label="초대 코드" text={meeting.inviteCode} value={meeting.inviteCode} />
          <CopyRow label="초대 링크" text="회의 초대 링크" value={meeting.inviteLink} />
          {notificationOptions.map(({ key, label, description }) => (
            <div key={key} className="flex items-center gap-3">
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <label htmlFor={`${id}-${key}`} className="text-body2-medium">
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
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={onClose}>
              닫기
            </Button>
            <Button disabled={!trimmedName || isNameTooLong} onClick={handleSave}>
              저장
            </Button>
          </div>
        </div>
      </Modal>
      <ProfileImageModal
        open={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        target="meeting"
        initialColor={color}
        initialImageUrl={image.url}
        onSave={({ color: nextColor, file }) => {
          setColor(nextColor);
          setImage(file ? { file, url: URL.createObjectURL(file) } : {});
          setIsImageModalOpen(false);
        }}
      />
    </>
  );
}

export default function MeetingSettingsModal({ open, ...props }: MeetingSettingsModalProps) {
  if (!open) return null;

  return <MeetingSettingsContent {...props} />;
}
