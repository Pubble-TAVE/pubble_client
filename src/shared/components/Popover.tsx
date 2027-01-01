import {
  useEffectEvent,
  useLayoutEffect,
  useRef,
  type ComponentProps,
  type RefObject,
} from 'react';
import { useOverlayLayer } from '@/shared/hooks/useOverlayLayer';
import { cn } from '@/shared/utils/cn';

interface PopoverProps extends Omit<ComponentProps<'div'>, 'ref'> {
  open: boolean;
  onClose: () => void;
  anchorRef: RefObject<HTMLElement | null>;
}

function PopoverPanel({
  onClose,
  anchorRef,
  className,
  children,
  ...props
}: Omit<PopoverProps, 'open'>) {
  const panelRef = useRef<HTMLDivElement>(null);
  const isTopLayer = useOverlayLayer(onClose);
  const handleOutsidePress = useEffectEvent(onClose);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const anchor = anchorRef.current;
    if (!panel || !anchor) return;

    const updatePosition = () => {
      const { bottom, right } = anchor.getBoundingClientRect();
      const viewportWidth = document.documentElement.clientWidth;
      const maxRight = Math.max(0, viewportWidth - panel.offsetWidth);
      panel.style.top = `${bottom}px`;
      panel.style.right = `${Math.min(viewportWidth - right, maxRight)}px`;
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!isTopLayer() || !(event.target instanceof Node)) return;
      if (anchorRef.current?.contains(event.target)) return;
      if (!panel.contains(event.target)) handleOutsidePress();
    };

    updatePosition();

    const resizeObserver = new ResizeObserver(updatePosition);
    resizeObserver.observe(anchor);
    resizeObserver.observe(panel);
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, { capture: true, passive: true });
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, { capture: true });
      document.removeEventListener('pointerdown', handlePointerDown);
      if (panel.contains(document.activeElement)) anchor.focus();
    };
  }, [anchorRef, isTopLayer]);

  return (
    <div
      ref={panelRef}
      className={cn(
        'bg-gray-white border-gray-2 text-gray-black fixed z-20 mt-2 w-80 max-w-full rounded-2xl border p-4',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default function Popover({ open, ...props }: PopoverProps) {
  if (!open) return null;

  return <PopoverPanel {...props} />;
}
