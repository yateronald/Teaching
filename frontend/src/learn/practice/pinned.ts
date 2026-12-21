// A player kept in reach while the learner scrolls (listening exercises, dialogues).
import { useEffect, useRef, useState } from 'react';

/**
 * Keeps the player in reach while the learner answers: once its player row
 * reaches the top bar, the card stays there in a compact form, at the same
 * place in the column. The slot keeps the card's height, so the questions do
 * not jump. In the learner's space the top bar is `.ws-top` and the bar floats
 * a little below it; on the public pages it hangs from the site header.
 */
export function usePinnedPlayer(rowSelector: string) {
  const slot = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);
  const [pin, setPin] = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  useEffect(() => {
    let frame = 0, height = 0, rowTop = 0;
    const update = () => {
      frame = 0;
      const s = slot.current, c = card.current;
      if (!s || !c) return;
      // Where the top bar ends (it is sticky): the learner's space, else the site header.
      const bar = document.querySelector<HTMLElement>('.ws-frame .ws-top') ?? document.querySelector<HTMLElement>('.lp-header');
      const floating = !!bar?.classList.contains('ws-top');
      const top = Math.max(0, bar?.getBoundingClientRect().bottom ?? 0) + (floating ? 10 : 0);
      const r = s.getBoundingClientRect();
      // Measured in the card's normal form: its height, and where its player row starts.
      if (!c.classList.contains('is-pinned')) {
        height = c.offsetHeight;
        const row = c.querySelector(rowSelector);
        rowTop = row ? row.getBoundingClientRect().top - c.getBoundingClientRect().top : 0;
      }
      // Pinned when the player row reaches the bar, as if it stopped there.
      const pinned = height > 0 && r.top + rowTop < top;
      setPin(old => {
        if (!pinned) return old ? null : old;
        const next = { top: Math.round(top), left: Math.round(r.left), width: Math.round(r.width), height };
        return old && old.top === next.top && old.left === next.left && old.width === next.width && old.height === next.height ? old : next;
      });
    };
    const ask = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => { window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); if (frame) cancelAnimationFrame(frame); };
  }, [rowSelector]);
  return { slot, card, pin };
}
