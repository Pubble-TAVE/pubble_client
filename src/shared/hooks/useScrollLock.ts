import { useLayoutEffect } from 'react';

let lockCount = 0;
let restoreScroll = () => {};

function lockScroll() {
  const { style } = document.body;
  const { overflow, paddingRight } = style;
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

  style.overflow = 'hidden';
  if (scrollbarWidth > 0) style.paddingRight = `${scrollbarWidth}px`;

  return () => {
    style.overflow = overflow;
    style.paddingRight = paddingRight;
  };
}

export function useScrollLock() {
  useLayoutEffect(() => {
    if (lockCount === 0) restoreScroll = lockScroll();
    lockCount += 1;

    return () => {
      lockCount -= 1;
      if (lockCount === 0) restoreScroll();
    };
  }, []);
}
