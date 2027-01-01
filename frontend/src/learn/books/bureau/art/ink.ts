// The colours of the book, each with its use. Nothing else is used in the pictures.
export const C = {
  /** The cut, the text; walls in the dark; what the night puts over a room. */
  ink: '#12302a', ink2: '#1e463d', dusk: '#2f6257', night: '#4a8580',
  /** Celadon, from the deepest to the palest. */
  deep: '#5b9b86', cel: '#9bc9b4', cel1: '#c6e2d4', cel0: '#e4f1ea',
  white: '#fbf8ef', cream: '#ece2cc', sand: '#d9cbae',
  /** Priya, and the balloon. */
  coral: '#ee6a4c', coralD: '#c3472d', coralL: '#f79a80',
  /** Light, and nothing but light. */
  lamp: '#ffcb45', lampL: '#ffe8a3',
  wood: '#cd935d', woodD: '#9b673f', woodL: '#e0b184',
} as const;
export const n1 = (x: number) => Math.round(x * 10) / 10;
/** Two colours mixed: `t` of the second one. */
export function mix(a: string, b: string, t: number): string {
  const v = (s: string) => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), [x, y] = [v(a), v(b)];
  return `#${x.map((c, i) => Math.round(c + (y[i] - c) * t).toString(16).padStart(2, '0')).join('')}`;
}
export const seeded = (seed: number) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
