import { useEffect, useRef } from 'react';

// Shared behaviour for menus and dialogs: Escape closes, the page behind stays
// still, and keyboard focus moves in and back out. Attach the ref to the panel.
export function useOverlay(isOpen, onClose) {
  const panelRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement;
    const panel = panelRef.current;
    if (panel && !panel.contains(opener)) panel.focus({ preventScroll: true });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', onKeyDown);
    document.documentElement.classList.add('overlay-open');
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.classList.remove('overlay-open');
      opener?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  return panelRef;
}
