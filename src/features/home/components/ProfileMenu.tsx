import { useState, type RefObject } from 'react';
import CloseIcon from '@/assets/icons/close.svg?react';
import Avatar from '@/shared/components/Avatar';
import Button from '@/shared/components/Button';
import IconButton from '@/shared/components/IconButton';
import Popover from '@/shared/components/Popover';
import ProfileImageModal from '@/shared/components/ProfileImageModal';
import type { ProfileColor } from '@/shared/utils/profileColors';

export interface ProfileMenuUser {
  nickname: string;
  email: string;
  color: ProfileColor;
  imageUrl?: string;
}

export interface ProfileMenuProps {
  open: boolean;
  onClose: () => void;
  anchorRef: RefObject<HTMLElement | null>;
  user: ProfileMenuUser;
  onLogout: () => void;
  onSaveProfileImage: (value: { color: ProfileColor; file?: File }) => void;
}

export default function ProfileMenu({
  open,
  onClose,
  anchorRef,
  user,
  onLogout,
  onSaveProfileImage,
}: ProfileMenuProps) {
  const { nickname, email, color, imageUrl } = user;
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  return (
    <>
      <Popover
        open={open}
        onClose={onClose}
        anchorRef={anchorRef}
        role="dialog"
        aria-label="프로필 메뉴"
        className="flex flex-col gap-4"
      >
        <div className="flex items-center gap-3">
          <Avatar nickname={nickname} imageUrl={imageUrl} color={color} />
          <div className="min-w-0 flex-1">
            <p className="text-body2-bold truncate">{nickname}</p>
            <p className="text-body3-regular text-gray-5 truncate">{email}</p>
          </div>
          <IconButton
            icon={CloseIcon}
            aria-label="닫기"
            onClick={onClose}
            className="bg-gray-1 text-gray-5 rounded-badge [&>svg]:size-4"
          />
        </div>
        <Button
          variant="secondary"
          onClick={() => {
            onClose();
            setIsImageModalOpen(true);
          }}
          className="justify-start"
        >
          이미지 변경
        </Button>
        <Button
          variant="secondary"
          onClick={() => {
            onClose();
            onLogout();
          }}
          className="justify-start"
        >
          로그아웃
        </Button>
      </Popover>
      <ProfileImageModal
        open={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        target="user"
        name={nickname}
        initialColor={color}
        initialImageUrl={imageUrl}
        onSave={(value) => {
          onSaveProfileImage(value);
          setIsImageModalOpen(false);
        }}
      />
    </>
  );
}
