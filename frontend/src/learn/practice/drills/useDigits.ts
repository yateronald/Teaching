import { useEffect, useRef } from 'react';

/** Keys 1 to 9 choose an answer. */
export function useDigits(count: number, pick: (i: number) => void, on: boolean) {
  const latest = useRef(pick);
  useEffect(() => { latest.current = pick; });
  useEffect(() => {
    if (!on) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const n = Number(e.key);
      if (n >= 1 && n <= count) latest.current(n - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [count, on]);
}
