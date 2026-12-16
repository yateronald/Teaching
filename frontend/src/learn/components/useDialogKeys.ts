// The keyboard of a dialog: it takes the focus, Tab stays inside, Escape closes
// it, and the focus goes back where it was afterwards.
import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE = 'a[href], button:not([disabled])';

export function useDialogKeys(box: RefObject<HTMLElement | null>, onClose: () => void, opts: {
  /** Another window is open on top: the keys are for that one. */
  asleep?: () => boolean;
  /** Where the dialog is drawn: the focus is taken again when it moves. */
  host?: unknown;
} = {}) {
  const live = useRef({ onClose, asleep: opts.asleep });
  live.current = { onClose, asleep: opts.asleep };
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    (box.current?.querySelector<HTMLElement>('[data-first]') ?? box.current)?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (live.current.asleep?.()) return;
      if (e.key === 'Escape') { e.preventDefault(); live.current.onClose(); return; }
      if (e.key !== 'Tab' || !box.current) return;
      const items = [...box.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(x => x.offsetParent !== null);
      if (!items.length) return;
      const at = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (at <= 0 ? items.length - 1 : at - 1) : at === items.length - 1 ? 0 : at + 1;
      e.preventDefault();
      items[next].focus();
    };
    // Before React's own handlers, which keep the keys of the dialog away from the page.
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      if (before?.isConnected) before.focus({ preventScroll: true });
    };
  }, [box, opts.host]);
}
