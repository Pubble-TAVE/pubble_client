import { useState } from 'react';
import { cn } from '@/shared/utils/cn';
import { profileColors, type ProfileColor } from '@/shared/utils/profileColors';

export type AvatarColor = ProfileColor;

const smallColorClasses: Record<AvatarColor, string> = {
  main: 'bg-main-3 text-active-right',
  blue: 'bg-user-background-blue text-active-active',
  red: 'bg-user-background-red text-active-wrong',
  pink: 'bg-user-background-pink text-active-wrong',
  yellow: 'bg-user-background-yellow text-active-wrong',
  green: 'bg-user-background-green text-active-right',
  orange: 'bg-user-background-orange text-active-wrong',
  purple: 'bg-user-background-purple text-secondary-1',
};

const sizeClasses = {
  sm: 'size-5.5',
  md: 'size-10',
  lg: 'size-24',
};

const textClasses = {
  sm: 'text-caption2-bold',
  md: 'text-body2-bold text-gray-black',
  lg: 'text-sub-title-bold text-gray-black',
};

export type AvatarSize = keyof typeof sizeClasses;

interface AvatarProps {
  nickname: string;
  imageUrl?: string;
  color?: AvatarColor;
  size?: AvatarSize;
  className?: string;
}

const segmenter = new Intl.Segmenter('ko', { granularity: 'grapheme' });

function getLastCharacter(text: string) {
  return Array.from(segmenter.segment(text)).at(-1)?.segment ?? '';
}

export default function Avatar({
  nickname,
  imageUrl,
  color = 'main',
  size = 'md',
  className,
}: AvatarProps) {
  const [failedUrl, setFailedUrl] = useState<string>();
  const name = nickname.trim();
  const showImage = Boolean(imageUrl) && imageUrl !== failedUrl;

  return (
    <span
      role={showImage ? undefined : 'img'}
      aria-label={showImage ? undefined : name}
      className={cn(
        'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full',
        sizeClasses[size],
        size === 'sm' ? smallColorClasses[color] : profileColors[color],
        className,
      )}
    >
      {showImage ? (
        <img
          src={imageUrl}
          alt={name}
          onError={() => setFailedUrl(imageUrl)}
          className="size-full object-cover"
        />
      ) : (
        <span aria-hidden="true" className={textClasses[size]}>
          {getLastCharacter(name)}
        </span>
      )}
    </span>
  );
}
