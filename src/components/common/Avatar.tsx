import { useState } from 'react';
import { cn } from '@/shared/utils/cn';

const colorClasses = {
  main: 'bg-main-1',
  blue: 'bg-user-blue',
  pink: 'bg-user-pink',
  yellow: 'bg-user-yellow',
  green: 'bg-user-green',
  orange: 'bg-user-orange',
  purple: 'bg-user-purple',
};

export type AvatarColor = keyof typeof colorClasses;

interface AvatarProps {
  nickname: string;
  imageUrl?: string;
  color?: AvatarColor;
  className?: string;
}

const segmenter = new Intl.Segmenter('ko', { granularity: 'grapheme' });

function getLastCharacter(text: string) {
  return Array.from(segmenter.segment(text)).at(-1)?.segment ?? '';
}

export default function Avatar({ nickname, imageUrl, color = 'main', className }: AvatarProps) {
  const [failedUrl, setFailedUrl] = useState<string>();
  const name = nickname.trim();
  const showImage = Boolean(imageUrl) && imageUrl !== failedUrl;

  return (
    <span
      role={showImage ? undefined : 'img'}
      aria-label={showImage ? undefined : name}
      className={cn(
        'inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full',
        colorClasses[color],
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
        <span aria-hidden="true" className="text-body2-bold text-gray-black">
          {getLastCharacter(name)}
        </span>
      )}
    </span>
  );
}
