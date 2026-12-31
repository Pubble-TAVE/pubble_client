import { useCallback, useEffect, useEffectEvent, useRef, useSyncExternalStore } from 'react';

const SECOND = 1000;

export function useCooldown(endsAt: number | null | undefined, onEnd?: () => void) {
  const activeEndsAtRef = useRef<number>(null);

  const getRemainingSeconds = () =>
    endsAt ? Math.max(0, Math.ceil((endsAt - Date.now()) / SECOND)) : 0;

  const subscribe = useCallback(
    (notify: () => void) => {
      let timer: ReturnType<typeof setTimeout> | undefined;
      const scheduleNext = () => {
        const remaining = (endsAt ?? 0) - Date.now();
        if (remaining <= 0) return;
        timer = setTimeout(
          () => {
            notify();
            scheduleNext();
          },
          remaining % SECOND || SECOND,
        );
      };
      scheduleNext();
      return () => clearTimeout(timer);
    },
    [endsAt],
  );

  const remainingSeconds = useSyncExternalStore(subscribe, getRemainingSeconds);
  const isCoolingDown = remainingSeconds > 0;
  const handleEnd = useEffectEvent(() => onEnd?.());

  useEffect(() => {
    if (isCoolingDown) {
      activeEndsAtRef.current = endsAt ?? null;
      return;
    }
    const hasEnded = activeEndsAtRef.current !== null && activeEndsAtRef.current === endsAt;
    activeEndsAtRef.current = null;
    if (hasEnded) handleEnd();
  }, [isCoolingDown, endsAt]);

  return remainingSeconds;
}
