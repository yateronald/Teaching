// A window over the page: centred on a computer, from the bottom on a phone.
// The Premium window opens over it, and then has the keys.
import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { getPremiumModalCtx } from '../account/premiumModal';
import { useScrollLock } from '../pages/LessonPage';
import { KEEP_FRENCH } from '../shell';
import { useDialogKeys } from './useDialogKeys';
import './dialog.css';

export function Dialog({ label, className, onClose, children }: {
  label: string; className: string; onClose: () => void; children: React.ReactNode;
}) {
  const box = useRef<HTMLDivElement | null>(null);
  useScrollLock(true);
  useDialogKeys(box, onClose, { asleep: () => getPremiumModalCtx() !== null });
  return createPortal(
    <div
      className={`lp lx dlg ${KEEP_FRENCH.className}`}
      translate={KEEP_FRENCH.translate}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div ref={box} className={`dlg-box ${className}`} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1}>{children}</div>
    </div>,
    document.body,
  );
}
