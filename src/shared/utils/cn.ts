import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'heading-bold',
        'body2-bold',
        'body3-regular',
        'body3-medium',
        'caption1-regular',
        'caption1-medium',
        'caption1-bold',
      ],
      shadow: ['card'],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
