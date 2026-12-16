// A dialog over the video: centred on a computer, at the bottom on a phone.
// In full screen it opens inside the player, where it can be seen.
import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { CloseOutlined } from '@ant-design/icons';
import { useDialogKeys } from '../components/useDialogKeys';
import { KEEP_FRENCH } from '../shell';
import { useScrollLock } from '../pages/LessonPage';

export function VideoDialog({ host, title, closeLabel, onClose, children }: {
  /** The player when it fills the screen; the page otherwise. */
  host: HTMLElement | null;
  title: string;
  closeLabel: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const box = useRef<HTMLDivElement | null>(null);
  useScrollLock(true);
  useDialogKeys(box, onClose, { host });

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
