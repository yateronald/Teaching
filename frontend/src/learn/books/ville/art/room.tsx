// A room without its roof: two walls, their thickness in ink, a floor. From its back corner.
import type { ReactNode } from 'react';
import { type View } from './axo';
import { face, G, ink, line, put, R } from './solid';

interface RoomLook { w: number; d: number; h: number; wall: string; side?: string; floor: string; /** Tiles of so many centimetres, or boards. */ tiles?: number; boards?: number; other?: string; /** What is drawn on the walls, in lines. */ paper?: (w: number, h: number) => string; base?: string }
export function roomOf(v: View, { w, d, h, wall, side = wall, floor, tiles, boards, other, paper, base = '#ffffff' }: RoomLook) {
  const W = w * 100, D = d * 100, H = h * 100, t = 0.14; let l = '', c = '';
  if (tiles) { for (let i = 1; i * tiles < W; i++) l += `M${i * tiles} 0L${i * tiles} ${D}`; for (let j = 1; j * tiles < D; j++) l += `M0 ${j * tiles}L${W} ${j * tiles}`; if (other) for (let i = 0; i * tiles < W; i++) for (let j = 0; j * tiles < D; j++) if ((i + j) % 2) c += R(i * tiles, j * tiles, Math.min(tiles, W - i * tiles), Math.min(tiles, D - j * tiles)); }
  if (boards) for (let j = 1; j * boards < D; j++) { l += `M0 ${j * boards}L${W} ${j * boards}`; for (let i = (j % 4) * 52 + 24; i < W; i += 208) l += `M${i} ${j * boards}L${i} ${Math.min(D, (j + 1) * boards)}`; }
  return {
    ground: G(face(v.poly([[0, 0, 0], [w, 0, 0], [w, d, 0], [0, d, 0]]), 't', floor), c && <path d={v.on('g', [0, 0, 0], c)} className="t n" fill={other} />, l && line(v.on('g', [0, 0, 0], l))),
    walls: G(face(v.poly([[0, 0, 0], [w, 0, 0], [w, 0, h], [0, 0, h]]), 'f', wall), face(v.poly([[0, 0, 0], [0, d, 0], [0, d, h], [0, 0, h]]), 'r', side), paper && G(line(v.on('f', [0, 0, h], paper(W, H))), line(v.on('r', [0, d, h], paper(D, H)))), put(v, 'f', [0, 0, 0.12], R(0, 0, W, 12), base), put(v, 'r', [0, d, 0.12], R(0, 0, D, 12), base)),
    cut: G(ink(v.poly([[-t, -t, h], [w, -t, h], [w, 0, h], [0, 0, h], [0, d, h], [-t, d, h]])), ink(v.poly([[w, -t, h], [w, 0, h], [w, 0, 0], [w, -t, 0]])), ink(v.poly([[-t, d, h], [0, d, h], [0, d, 0], [-t, d, 0]])), ink(v.poly([[0, d, 0], [w, d, 0], [w, d, -t], [-t, d, -t], [-t, d, 0]])), ink(v.poly([[w, d, 0], [w, -t, 0], [w, -t, -t], [w, d, -t]]))),
  } satisfies Record<string, ReactNode>;
}
/** Small tiles on a wall, up to `to` centimetres from its foot. */
export const tiled = (a: number, from = 0, to = 999) => (w: number, h: number) => { let d = ''; const y0 = Math.max(0, h - to), y1 = h - from; for (let y = y0; y < y1; y += a) d += `M0 ${y}L${w} ${y}`; for (let x = a; x < w; x += a) d += `M${x} ${y0}L${x} ${y1}`; return d; };
export const striped = (a: number) => (w: number, h: number) => { let d = ''; for (let x = a; x < w; x += a) d += `M${x} 0L${x} ${h - 12}`; return d; };
