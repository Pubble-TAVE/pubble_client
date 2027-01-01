import { useLayoutEffect, useRef, type FocusEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useOverlayLayer } from '@/shared/hooks/useOverlayLayer';
import { useScrollLock } from '@/shared/hooks/useScrollLock';
import { cn } from '@/shared/utils/cn';

const FOCUSABLE_SELECTOR =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]';

function getFocusableElements(container: HTMLElement) {
  return [...container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)].filter(
    (element) => element.tabIndex >= 0 && element.getClientRects().length > 0,
  );
}

function FocusReturn() {
  useLayoutEffect(() => {
    const opener = document.activeElement;

    return () => {
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, []);

  return null;
}

interface ModalProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  closeOnBackdrop?: boolean;
  className?: string;
  children: ReactNode;
}

function ModalDialog({
  onClose,
  titleId,
  closeOnBackdrop = true,
  className,
  children,
}: Omit<ModalProps, 'open'>) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement>(null);
  const isBackdropPressedRef = useRef(false);
  const isTopLayer = useOverlayLayer(onClose);

  useScrollLock();

  useLayoutEffect(() => {
    const backdrop = backdropRef.current;
    const dialog = dialogRef.current;
    if (!backdrop || !dialog) return;

    if (!dialog.contains(document.activeElement)) {
      (lastFocusedRef.current ?? dialog).focus({ preventScroll: true });
    }

    const handleFocusIn = (event: globalThis.FocusEvent) => {
      if (!isTopLayer()) return;
      if (event.target instanceof Node && !backdrop.contains(event.target)) {
        dialog.focus({ preventScroll: true });
      }
    };

    document.addEventListener('focusin', handleFocusIn);

    return () => {
      document.removeEventListener('focusin', handleFocusIn);
      const active = document.activeElement;
      if (active instanceof HTMLElement && dialog.contains(active)) lastFocusedRef.current = active;
    };
  }, [isTopLayer]);

  const handleStartFocus = (event: FocusEvent) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const isLeavingDialog = dialog.contains(event.relatedTarget);
    const last = isLeavingDialog ? getFocusableElements(dialog).at(-1) : undefined;
    (last ?? dialog).focus();
  };

  const handleEndFocus = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    (getFocusableElements(dialog).at(0) ?? dialog).focus();
  };

  return (
    <div
      ref={backdropRef}
      role="presentation"
      onPointerDown={(event) => {
        isBackdropPressedRef.current = event.target === event.currentTarget && isTopLayer();
      }}
      onClick={(event) => {
        const isBackdropClick =
          isBackdropPressedRef.current && event.target === event.currentTarget;
        isBackdropPressedRef.current = false;
        if (closeOnBackdrop && isBackdropClick) onClose();
      }}
      className="bg-dim fixed inset-0 z-50 flex overflow-y-auto overscroll-contain p-6"
    >
      <FocusReturn />
      <div tabIndex={0} onFocus={handleStartFocus} className="fixed" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          'bg-gray-white border-gray-2 shadow-card text-gray-black m-auto w-120 max-w-full rounded-3xl border p-6 outline-none',
          className,
        )}
      >
        {children}
      </div>
      <div tabIndex={0} onFocus={handleEndFocus} className="fixed" />
    </div>
  );
}

export default function Modal({ open, ...props }: ModalProps) {
  if (!open) return null;

  return createPortal(<ModalDialog {...props} />, document.body);
}
