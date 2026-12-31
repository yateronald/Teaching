// The colours of the road: those of the signs, of the tar and of the country on both sides.
// Flat, never blended: a shadow is a second flat colour.
export const C = {
  ink: '#17191d', tar0: '#26282d', tar: '#3b3e45', tar2: '#565a63', tar3: '#8a8e96', kerb: '#c8ccd0', white: '#ffffff', bone: '#f4f1e8',
  blue: '#0b4ea2', blue2: '#2f80d2', sky: '#bfe0f4', sky2: '#e6f3fa', red: '#cf1f2b', yellow: '#ffc400', amber: '#f39200', green: '#00734b',
  leaf: '#4c9a4c', lime: '#a8c84c', forest: '#12503d', pine: '#0c3a30', car: '#f2661a', cream: '#fbeed2',
  wheat: '#f0c65a', clay: '#c9713f', brick: '#9d3b26', stone: '#d9d0bf', wood: '#7a4a2a', night: '#10213f', night2: '#1d3c69', violet: '#5b2d8f', mauve: '#a98ac9', pink: '#f4aa9b', snow: '#eef4f8', sea: '#0f6c8c',
} as const;

const parts = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
/** `a` with a part `k` of `b` in it. */
export const mix = (a: string, b: string, k: number) => { const y = parts(b); return `#${parts(a).map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('')}`; };
export const dark = (c: string, k = 0.24) => mix(c, '#0c1428', k);
export const lit = (c: string, k = 0.3) => mix(c, '#ffffff', k);
export const n = (x: number) => String(Math.round(x * 10) / 10);
