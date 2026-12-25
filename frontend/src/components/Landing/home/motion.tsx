// The movements of the home page. One rule: a section may never stay invisible.
// Everything is written visible in the page; it is only hidden once this code
// runs (class lp-animate on the root), and never for a visitor who asked their
// device for less movement.
import { useEffect, useRef, useState, type RefObject } from 'react';
import type { Lang } from '../landingContent';
import { formatNumber } from './facts';

export const wantsCalm = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * [data-reveal] appears when it comes on screen (is-in), [data-play] plays its
 * small scene once it is well in view (is-go).
 *
 * The document itself is asked on every scroll, resize and change of the tree,
 * so a node replaced by React can never be forgotten; a short timer shows what
 * is still hidden near the screen. React must not rewrite the class of these
 * nodes: a changing state goes in a data attribute.
 */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el || wantsCalm()) return;
    let frame = 0;
    const show = (selector: string, cls: string, reach: number) => {
      const limit = window.innerHeight * reach;
      el.querySelectorAll<HTMLElement>(`${selector}:not(.${cls})`)
        .forEach(node => { if (node.getBoundingClientRect().top < limit) node.classList.add(cls); });
    };
    const scan = () => { frame = 0; show('[data-reveal]', 'is-in', 0.92); show('[data-play]', 'is-go', 0.62); };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(scan); };

    show('[data-reveal]', 'is-in', 0.92);   // what is already on screen never animates in
    el.classList.add('lp-animate');
    scan();

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    const tree = new MutationObserver(schedule);
    tree.observe(el, { childList: true, subtree: true });
    const safety = window.setTimeout(() => show('[data-reveal]', 'is-in', 1.6), 900);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
      tree.disconnect();
      window.clearTimeout(safety);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [root]);
}

/** The thin reading line at the top of the page: written straight to the style, no React render. */
export function useReadingLine() {
  const line = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (line.current) line.current.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0})`;
    };
    const onMove = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onMove, { passive: true });
    window.addEventListener('resize', onMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onMove);
      window.removeEventListener('resize', onMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  return line;
}

/** Counts up once when it comes on screen. The final number is in the page before any script runs. */
export function Counter({ value, suffix = '', lang }: { value: number; suffix?: string; lang: Lang }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined' || wantsCalm()) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen: keep the number
    setShown(0);
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, Math.max(0, (t - start) / 1200));
        setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{formatNumber(shown, lang)}{suffix}</span>;
}
