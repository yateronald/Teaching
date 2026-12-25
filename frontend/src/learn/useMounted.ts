// Whether the page is in the browser and ready to show what its HTML cannot hold.
// A file of its own (shell.tsx gives it too): the home page needs it, not the
// whole learning space.
import { useSyncExternalStore } from 'react';

/**
 * The stylesheets of a pre-rendered page arrive without blocking it
 * (scripts/prerender.mjs: the CSS its HTML uses is written in the page). What is
 * not in that HTML waits for them, a few seconds at most: drawn before, it would
 * appear without its style and move the page.
 */
let stylesIn = true;
const stylesListeners = new Set<() => void>();
if (typeof document !== 'undefined') {
  const pending = new Set(document.querySelectorAll<HTMLLinkElement>('head link[rel="stylesheet"][media="print"]'));
  const settle = () => {
    if (stylesIn || pending.size) return;
    stylesIn = true;
    stylesListeners.forEach(l => l());
    stylesListeners.clear();
  };
  if (pending.size) {
    stylesIn = false;
    pending.forEach(link => ['load', 'error'].forEach(e => link.addEventListener(e, () => { pending.delete(link); settle(); }, { once: true })));
    window.setTimeout(() => { pending.clear(); settle(); }, 5000);
  }
}
const onStyles = (l: () => void) => {
  if (stylesIn) return () => {};
  stylesListeners.add(l);
  return () => { stylesListeners.delete(l); };
};
/**
 * True in the browser (progress, video, the signed-in frame), false in the
 * pre-rendered HTML and while React takes that HTML over (hydration), after
 * which React draws again with true. A page opened later by a link is true
 * from its first drawing: it must not show the public layout for a moment
 * (old site header, empty progress bars) before the right one.
 */
export function useMounted() {
  return useSyncExternalStore(onStyles, () => stylesIn, () => false);
}
