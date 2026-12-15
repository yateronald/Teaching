// A dialog over the video: centred on a computer, at the bottom on a phone.
// In full screen it opens inside the player, where it can be seen.
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { CloseOutlined } from '@ant-design/icons';
import { KEEP_FRENCH } from '../shell';
import { useScrollLock } from '../pages/LessonPage';

const FOCUSABLE = 'a[href], button:not([disabled])';

export function VideoDialog({ host, title, closeLabel, onClose, children }: {
  /** The player when it fills the screen; the page otherwise. */
  host: HTMLElement | null;
  title: string;
  closeLabel: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const box = useRef<HTMLDivElement | null>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useScrollLock(true);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    (box.current?.querySelector<HTMLElement>('[data-first]') ?? box.current)?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); close.current(); return; }
      if (e.key !== 'Tab' || !box.current) return;
      // Tab stays inside the dialog.
      const items = [...box.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (!items.length) return;
      const at = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (at <= 0 ? items.length - 1 : at - 1) : at === items.length - 1 ? 0 : at + 1;
      e.preventDefault();
      items[next].focus();
    };
    // Before React's own handlers, which keep the keys of the dialog away from the player.
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      if (before?.isConnected) before.focus({ preventScroll: true });
    };
  }, [host]);

  return createPortal(
    <div
      className={`lp lx cvd ${KEEP_FRENCH.className}`}
      translate={KEEP_FRENCH.translate}
      onClick={e => { e.stopPropagation(); if (e.target === e.currentTarget) onClose(); }}
      onDoubleClick={e => e.stopPropagation()}
      onKeyDown={e => e.stopPropagation()}
    >
      <div ref={box} className="cvd-box" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}>
        <button type="button" className="cvd-close" onClick={onClose} aria-label={closeLabel}><CloseOutlined /></button>
        {children}
      </div>
    </div>,
    host ?? document.body,
  );
}
