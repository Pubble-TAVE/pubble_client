import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '@/assets/logo.svg';
import BellIcon from '@/assets/icons/bell.svg?react';
import SettingsIcon from '@/assets/icons/settings.svg?react';
import NotificationPanel from '@/features/home/components/NotificationPanel';
import ProfileMenu, {
  type ProfileMenuProps,
  type ProfileMenuUser,
} from '@/features/home/components/ProfileMenu';
import Avatar from '@/shared/components/Avatar';
import IconButton from '@/shared/components/IconButton';
import HeaderSearch from '@/app/layouts/Header/HeaderSearch';
import type { SearchResult } from '@/app/layouts/Header/SearchResultItem';
import type { NotificationData } from '@/features/home/types';

interface HeaderProps {
  user: ProfileMenuUser;
  notifications?: NotificationData[];
  hasUnreadNotification?: boolean;
  onSearchSelect?: (item: SearchResult) => void;
  onSettingsClick?: () => void;
  onNotificationClick?: () => void;
  onReadNotification?: (id: number) => void;
  onLogout?: ProfileMenuProps['onLogout'];
  onSaveProfileImage?: ProfileMenuProps['onSaveProfileImage'];
}

export default function Header({
  user,
  notifications = [],
  hasUnreadNotification = notifications.some(({ isRead }) => !isRead),
  onSearchSelect,
  onSettingsClick,
  onNotificationClick,
  onReadNotification,
  onLogout,
  onSaveProfileImage,
}: HeaderProps) {
  const notificationButtonRef = useRef<HTMLButtonElement>(null);
  const profileButtonRef = useRef<HTMLButtonElement>(null);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  return (
    <header className="flex items-center justify-between">
      <Link to="/" className="shrink-0">
        <img src={logo} alt="Pubble" />
      </Link>
      <div className="flex w-107.25 items-center gap-3">
        <HeaderSearch
          placeholder="프로젝트, 일정 검색"
          onSelect={onSearchSelect}
          className="w-auto min-w-0 flex-1"
        />
        <IconButton icon={SettingsIcon} aria-label="설정" onClick={onSettingsClick} />
        <IconButton
          ref={notificationButtonRef}
          icon={BellIcon}
          aria-label={hasUnreadNotification ? '알림, 읽지 않은 알림 있음' : '알림'}
          hasBadge={hasUnreadNotification}
          aria-haspopup="dialog"
          aria-expanded={isNotificationOpen}
          onClick={() => {
            setIsNotificationOpen((current) => !current);
            onNotificationClick?.();
          }}
        />
        <NotificationPanel
          open={isNotificationOpen}
          onClose={() => setIsNotificationOpen(false)}
          anchorRef={notificationButtonRef}
          notifications={notifications}
          onRead={(id) => onReadNotification?.(id)}
        />
        <button
          ref={profileButtonRef}
          type="button"
          aria-label="프로필 메뉴"
          aria-haspopup="dialog"
          aria-expanded={isProfileMenuOpen}
          onClick={() => setIsProfileMenuOpen((current) => !current)}
          className="flex shrink-0 cursor-pointer rounded-full"
        >
          <Avatar nickname={user.nickname} imageUrl={user.imageUrl} color={user.color} />
        </button>
        <ProfileMenu
          open={isProfileMenuOpen}
          onClose={() => setIsProfileMenuOpen(false)}
          anchorRef={profileButtonRef}
          user={user}
          onLogout={() => onLogout?.()}
          onSaveProfileImage={(value) => onSaveProfileImage?.(value)}
        />
      </div>
    </header>
  );
}
