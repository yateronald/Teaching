// The size of the book on this screen: two pages side by side when they are
// large enough to be read, one page otherwise. Everything in the book is
// measured in `em`: a page is 30 em wide and 42 em high on a computer, so the
// pages are the same on every large screen, only bigger or smaller.
import { useEffect, useState } from 'react';

export interface Layout {
  mode: 'spread' | 'single';
  em: number;
  /** One page, in pixels. */
  w: number;
  h: number;
  vw: number;
  vh: number;
}

export const PAGE_W = 30;
export const PAGE_H = 42;
/** The bar at the top of the room, and what stays free around the open book. */
const BAR = 52;

export function layoutFor(vw: number, vh: number): Layout {
  const em = Math.min((vh - BAR - 26) / (PAGE_H + 1.2), (vw - 56) / (PAGE_W * 2 + 2.4), 21);
  if (em >= 12.4) {
    const size = Math.floor(em * 20) / 20;
    return { mode: 'spread', em: size, w: Math.round(PAGE_W * size), h: Math.round(PAGE_H * size), vw, vh };
  }
  const h = Math.max(260, vh - BAR - 30);
  // A low screen: letters a little smaller, so that a page still holds a whole idea.
  const w = Math.min(vw - 18, Math.max(320, Math.round(h * 0.76)), 620);
  return { mode: 'single', em: Math.round(Math.min(18, Math.max(h < 600 ? 14.2 : 15, w / (h < 600 ? 25.5 : 23))) * 10) / 10, w, h, vw, vh };
}

export function useLayout(): Layout {
  const [layout, setLayout] = useState(() => layoutFor(window.innerWidth, window.innerHeight));
  useEffect(() => {
    let timer = 0;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        // The keyboard of a phone makes the window shorter while one writes: the pages stay as they are.
        const typing = (document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement) && window.matchMedia('(pointer: coarse)').matches;
        setLayout(old => {
          if (typing && old.vw === window.innerWidth) return old;
          const next = layoutFor(window.innerWidth, window.innerHeight);
          return next.vw === old.vw && next.vh === old.vh ? old : next;
        });
      }, 140);
    };
    window.addEventListener('resize', onResize);
    return () => { window.clearTimeout(timer); window.removeEventListener('resize', onResize); };
  }, []);
  return layout;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const q = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(q.matches);
    q.addEventListener('change', on);
    return () => q.removeEventListener('change', on);
  }, []);
  return reduced;
}
