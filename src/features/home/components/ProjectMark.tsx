import { useState } from 'react';
import type { ProjectColor } from '@/features/home/types';
import { cn } from '@/shared/utils/cn';

const colorClasses: Record<ProjectColor, string> = {
  main: 'bg-main-2',
  blue: 'bg-user-blue',
  pink: 'bg-user-pink',
  yellow: 'bg-user-yellow',
  green: 'bg-user-green',
  orange: 'bg-user-orange',
  purple: 'bg-user-purple',
  red: 'bg-user-red',
};

export interface ProjectMarkProps {
  imageUrl?: string;
  color?: ProjectColor;
  className?: string;
}

export default function ProjectMark({ imageUrl, color = 'main', className }: ProjectMarkProps) {
  const [failedUrl, setFailedUrl] = useState<string>();
  const showImage = Boolean(imageUrl) && imageUrl !== failedUrl;

  return (
    <span
      aria-hidden="true"
      className={cn(
        'block size-12 shrink-0 overflow-hidden rounded-xl',
        colorClasses[color],
        className,
      )}
    >
      {showImage && (
        <img
          src={imageUrl}
          alt=""
          onError={() => setFailedUrl(imageUrl)}
          className="size-full object-cover"
        />
      )}
    </span>
  );
}
