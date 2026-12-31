// The inks of the posters: a few flat colours, and the shade of each one worked out from it.
export const P = {
  ink: '#12263a', night: '#16324e', navy: '#1d4a70', sea: '#25799b', lagoon: '#4fb3b5', ice: '#cfe5ea', white: '#fbfaf3', cream: '#f7e8c9',
  sand: '#ecc890', sun: '#f7bb3f', orange: '#e9782d', red: '#cf4029', brick: '#9a3423', plum: '#662b50', pink: '#eda68d', rose: '#d6627a',
  green: '#2f7656', leaf: '#83ab4b', forest: '#1d4a40', violet: '#574a90', mauve: '#a991c4', stone: '#cfc1aa', slate: '#5d7180', wood: '#a8683a', woodD: '#74432a',
} as const;

const parts = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
/** `a` with a part `k` of `b` in it. */
export const mix = (a: string, b: string, k: number) => { const y = parts(b); return `#${parts(a).map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('')}`; };
export const dark = (c: string, k = 0.26) => mix(c, '#10203a', k);
export const lit = (c: string, k = 0.3) => mix(c, '#fff6e0', k);
export const n = (x: number) => String(Math.round(x * 10) / 10);
