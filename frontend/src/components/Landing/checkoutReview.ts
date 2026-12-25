// The buy window of the public pages (home, exam simulator): only needed after a
// click, so it stays out of the first download. It opens once its code and its
// stylesheet are there. When they cannot be downloaded, the page says so and the
// next click tries again.
import { useCallback, useEffect, useRef, useState } from 'react';
import { errorText } from '../../learn/account/copy';
import type { CheckoutReviewModal } from '../../learn/account/CheckoutReviewModal';
import type { Lang } from './landingContent';

let Loaded: typeof CheckoutReviewModal | null = null;
let coming: Promise<void> | null = null;
let failed = false;

/** A stylesheet that did not arrive has no rules, or refuses to show them. */
const isMissing = (link: HTMLLinkElement) => {
  try { return !link.sheet?.cssRules.length; } catch { return true; }
};
/** Vite asks for a stylesheet once only: one that did not arrive is asked for again here. */
const missingStyles = () => Promise.all(
  [...document.querySelectorAll<HTMLLinkElement>('head link[rel="stylesheet"][href^="/"]')].filter(isMissing).map(old => new Promise((done, fail) => {
    const link = old.cloneNode() as HTMLLinkElement;
    link.addEventListener('load', done);
    link.addEventListener('error', fail);
    old.replaceWith(link);
  })),
);

function load() {
  coming ??= (failed ? missingStyles() : Promise.resolve())
    .then(() => import('../../learn/account/CheckoutReviewModal'))
    .then(m => { Loaded = m.CheckoutReviewModal; })
    .catch(err => { failed = true; coming = null; throw err; });
  return coming;
}

/**
 * @param soon true for someone who may buy (signed in, payments open): the window
 *   is fetched in the background once the page is idle, and opens at once.
 */
export function useCheckoutReview<T>(lang: Lang, soon: boolean) {
  const [review, setReview] = useState<T | null>(null);
  const [reviewError, setReviewError] = useState('');
  const turn = useRef(0);
  useEffect(() => {
    if (!soon || Loaded) return;
    const fetchIt = () => { load().catch(() => { /* asked for again on the click */ }); };
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    const id = idle ? idle(fetchIt) : window.setTimeout(fetchIt, 2500);
    return () => { if (!idle) window.clearTimeout(id); };
  }, [soon]);
  const openReview = useCallback((next: T) => {
    const mine = ++turn.current;   // two plans clicked while it downloads: the last one
    setReviewError('');
    if (Loaded) { setReview(next); return; }
    load().then(
      () => { if (mine === turn.current) setReview(next); },
      () => { if (mine === turn.current) setReviewError(errorText(lang, { code: 'NETWORK' })); },
    );
  }, [lang]);
  return { CheckoutReview: Loaded, review, setReview, openReview, reviewError };
}
