// 6. Half past ten: the name of the chapter is painted on the road, between the bus and the taxi.
import { C, INK, view } from '../axo';
import { man } from '../facade';
import { Around } from '../it';
import { CAST, WHO } from '../people';
import { G, mark, words } from '../solid';
import { bus, car, folk, lights, scooter, slab, taxi, zebra } from '../street';
import { Pigeon } from '../town';

const V = view(14, 50, 43, 62, 6);
export const Rue = ({ on }: { on: boolean }) => G(
  <Around from={0}>{slab(V, -6, -6, 30, 40, '#7f8ba3')}{slab(V, -6, -6, 30, 6.4, '#efe6d2')}{mark(V, 'g', [-6, -6, 0], Array.from({ length: 16 }, (_, i) => `M${i * 160} 0L${i * 160} 640`).join('') + 'M0 320L2600 320')}{mark(V, 'g', [-6, 0, 0], 'M0 40L2600 40', 3)}</Around>,
  <Around from={0}>{folk(V, 1.2, -0.7, { look: CAST.rosa, mood: 'smile' }, 1.7)}{folk(V, 4.4, -0.9, { look: CAST.nour, flip: true, mood: 'laugh', pose: { b: [[13, -78], [17, -92]], hb: 'flat' } }, 1.7)}{folk(V, 9.4, -0.6, { look: CAST.hugo, mood: 'calm' }, 1.75)}</Around>,
  <Around>{bus(V, -4.2, 0.9, { c: C.leaf })}{taxi(V, 5.2, 1.1)}</Around>,
  <g className={on ? 'mv-letters is-on' : 'mv-letters'}>
    {words(V, 'g', [6.05, 5.7, 0], 'La rue', 236, C.sun, { cls: 'is-done', spacing: -8 })}
    {words(V, 'g', [6.05, 7.9, 0], 's’anime', 236, C.coral, { spacing: -8 })}
  </g>,
  <Around from={0}>{mark(V, 'g', [-6, 8.6, 0], Array.from({ length: 14 }, (_, i) => `M${i * 200} 0L${i * 200 + 110} 0`).join(''), 3)}</Around>,
  <Around>{car(V, 6.9, 8.9, { flip: true, c: C.lilac })}{scooter(V, 2.4, 10.4, C.coral, true)}{folk(V, 2, 10.35, { look: CAST.jade, flip: true, pose: { a: [[10, -68], [18, -60]], b: [[14, -68], [20, -60]], ha: 'fist', hb: 'fist' } }, 1.8)}</Around>,
  <Around from={0}>{zebra(V, 4.2, 11.4, 4.6, 2.4, 3)}</Around>,
  <Around from={0}>{slab(V, -6, 13.9, 32, 16, '#efe6d2')}{mark(V, 'g', [-6, 13.9, 0], Array.from({ length: 18 }, (_, i) => `M${i * 160} 0L${i * 160} 900`).join('') + 'M0 300L3200 300')}</Around>,
  <Around>{lights(V, 9.9, 14.3, 2)}{man({ look: WHO.zelie, x: 292, y: 586, high: 170, mood: 'smile', pose: { b: [[15, -80], [21, -94]], hb: 'flat', a: [[-12, -67], [-11, -52]] } })}{man({ look: WHO.leo, x: 222, y: 588, high: 118, mood: 'laugh', pose: { b: [[14, -72], [24, -76]], hb: 'fist' } })}</Around>,
  <Pigeon x={96} y={572} s={2} />, <g fill={INK} />,
);
