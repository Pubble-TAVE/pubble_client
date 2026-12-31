import { Link } from 'react-router-dom';
import logo from '@/assets/logo.svg';
import BellIcon from '@/assets/icons/bell.svg?react';
import SettingsIcon from '@/assets/icons/settings.svg?react';
import Avatar, { type AvatarColor } from '@/shared/components/Avatar';
import IconButton from '@/shared/components/IconButton';
import HeaderSearch from '@/app/layouts/Header/HeaderSearch';
import type { SearchResult } from '@/app/layouts/Header/SearchResultItem';

interface HeaderUser {
  nickname: string;
  imageUrl?: string;
  color?: AvatarColor;
}

interface HeaderProps {
  user: HeaderUser;
  hasUnreadNotification?: boolean;
  onSearchSelect?: (item: SearchResult) => void;
  onSettingsClick?: () => void;
  onNotificationClick?: () => void;
}

export default function Header({
  user,
  hasUnreadNotification = false,
  onSearchSelect,
  onSettingsClick,
  onNotificationClick,
}: HeaderProps) {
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
          icon={BellIcon}
          aria-label={hasUnreadNotification ? '알림, 읽지 않은 알림 있음' : '알림'}
          hasBadge={hasUnreadNotification}
          onClick={onNotificationClick}
        />
        <Avatar nickname={user.nickname} imageUrl={user.imageUrl} color={user.color} />
      </div>
    </header>
  );
}
