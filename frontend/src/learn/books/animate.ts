/** Runs `frame` from 0 to 1 in `ms`, then `done`. In a hidden tab the browser draws nothing: a timer makes sure it ends. */
export function animate(ms: number, frame: (x: number) => void, done: () => void): () => void {
  let raf = 0;
  let over = false;
  const start = performance.now();
  const end = () => {
    if (over) return;
    over = true;
    cancelAnimationFrame(raf);
    window.clearTimeout(timer);
    frame(1);
    done();
  };
  const timer = window.setTimeout(end, ms + 250);
  const tick = (now: number) => {
    if (over) return;
    const x = Math.min(1, Math.max(0, (now - start) / ms));
    if (x >= 1) { end(); return; }
    frame(x);
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => { over = true; cancelAnimationFrame(raf); window.clearTimeout(timer); };
}

export const inOut = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
export const out = (x: number) => 1 - (1 - x) ** 3;
export const mix = (a: number, b: number, x: number) => a + (b - a) * x;
