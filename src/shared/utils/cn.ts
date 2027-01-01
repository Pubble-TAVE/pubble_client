import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'border-w': ['border-selected'],
    },
    theme: {
      text: [
        'heading-bold',
        'body1-bold',
        'body2-bold',
        'body3-regular',
        'body3-medium',
        'body3-bold',
        'summary-regular',
        'caption1-regular',
        'caption1-medium',
        'caption1-bold',
        'caption2-regular',
        'caption2-medium',
        'caption2-bold',
      ],
      radius: ['badge', 'summary', 'summary-icon'],
      shadow: [
        'card',
        'menu',
        'dropdown',
        'call',
        'call-cooldown',
        'label',
        'dashboard',
        'agenda-dropdown',
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
