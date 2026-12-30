import { onDial } from '../../art/geometry';

/** A slice of a dial, from one minute to another. */
export function slice(cx: number, cy: number, r1: number, r2: number, from: number, to: number) {
  const p = (r: number, min: number) => onDial(cx, cy, r, min / 5).map(n => n.toFixed(1)).join(' ');
  const big = to - from > 30 ? 1 : 0;
  return `M${p(r2, from)}A${r2} ${r2} 0 ${big} 1 ${p(r2, to)}L${p(r1, to)}A${r1} ${r1} 0 ${big} 0 ${p(r1, from)}Z`;
}
