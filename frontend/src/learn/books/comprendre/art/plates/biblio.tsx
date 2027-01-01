// Chapter 10: a library, late in the day. She reads; and what is she looking at, over her book?
import { limb, n1 } from '../engrave';
import { ENCRE, Ln, LUEUR, OR, own, PAPIER, PEAU, ROUGE, SAPHIR, Sh, type Drawing, type Tone } from '../kit';
import { Bust, Head } from '../people';
import { Walker } from '../walkers';

const K = ENCRE, VERT = '#2f5f50', VX = 120, VY = 196, F = 420;
/** A place of the room, in metres (the eye is 1.6 m above the floor), on the paper. */
const at = (x: number, y: number, z: number): [number, number] => [VX + (x * F) / z, VY - (y * F) / z];
const poly = (...p: [number, number, number][]) => `M${p.map(q => at(...q).map(n1).join(' ')).join('L')}Z`;
const seg = (a: [number, number, number], b: [number, number, number]) => `M${at(...a).map(n1).join(' ')}L${at(...b).map(n1).join(' ')}`;
/** What the big page does not hide. */
const seen = (z: number, y: number) => { const [a, b] = at(6.2, y, z); return a < 610 && b > -30 && (a < 322 || b < 118) && b < 345; };
const COL = [SAPHIR, ROUGE, VERT, '#d9c08a', '#8a4a2a', OR, '#4a5560'];
/** The wall of books, on the right: seven bays that run away. */
const shelves = (() => {
  const books: Record<string, string> = {}, wood: string[] = [], posts: string[] = [], joints: string[] = [];
  for (let b = 0; b < 6; b++) {
    const z0 = 19.6 - b * 2.4, z1 = z0 - 2.4;
    posts.push(poly([6.2, -1.6, z0], [6.2, 7, z0], [6.2, 7, z0 - 0.28], [6.2, -1.6, z0 - 0.28]));
    [-1.6, -0.75, 0.1, 0.95, 2.35, 3.2, 4.05, 4.9].forEach((y, s) => {
      if (!seen((z0 + z1) / 2, y + 0.4)) return;
      wood.push(poly([6.2, y - 0.08, z0], [6.2, y, z0], [6.2, y, z1], [6.2, y - 0.08, z1]));
      const n = 5;
      for (let i = 0; i < n; i++) {
        const k = (b * 5 + s * 3 + i * 4) % 11, a = z0 - 0.32 - (i * 2.04) / n, c = a - 2.04 / n, h = 0.46 + (k % 4) * 0.075;
        if (k === 7) continue;
        books[COL[(k + s) % 7]] = (books[COL[(k + s) % 7]] ?? '') + poly([6.2, y, a], [6.2, y + h, a], [6.2, y + h, c], [6.2, y, c]);
        joints.push(...[1, 2, 3].map(j => { const q = a - ((a - c) * j) / 3; return seg([6.2, y, q], [6.2, y + h, q]); }));
      }
    });
  }
  return { books, wood: wood.join(''), posts: posts.join(''), joints: joints.join('') };
})();
const arch = (x: number, w: number, y0: number, y1: number, z: number) => { const [a, b] = at(x - w / 2, y0, z), [c, d] = at(x + w / 2, y1, z), r = (c - a) / 2; return `M${n1(a)} ${n1(b)}V${n1(d)}A${n1(r)} ${n1(r)} 0 0 1 ${n1(c)} ${n1(d)}V${n1(b)}Z`; };
const WIN = [-3, 0.6, 4.2];
/** Outside: the sun goes down, it snows. */
const outside = (t: Tone, id: string) => (
  <g clipPath={`url(#${id})`}>
    <path d="M0 30H260V210H0Z" fill="#f0d6a4" /><path d="M0 30H260V104H0Z" fill="#c4d3d6" /><path d="M0 30H260V210H0Z" fill={t('a1')} /><circle cx="205" cy="128" r="17" fill="#fff3cf" stroke={OR} strokeWidth="1.600" />
    <Sh d="M-4 162Q40 140 78 156T160 148T262 158V212H-4Z" f="#8fa7a5" h={t('e2')} k={K} w={0.9} /><Sh d="M-4 182Q70 172 130 180T262 178V212H-4Z" f={PAPIER} h={t('g1')} k={K} w={0.9} />
    <path d="M44 196V112M44 160L30 136M44 150L58 124M44 136L36 118M44 128L52 110M30 136L28 122M30 136L22 128M58 124L68 116M58 124L58 108M216 196V118M216 164L204 142M216 154L230 128M216 140L208 122M216 132L224 114M230 128L238 120" fill="none" stroke={K} strokeWidth="2" strokeLinecap="round" />
    <g className="eq-flurry" fill="#fffef8">{Array.from({ length: 34 }, (_, i) => <circle key={i} cx={n1((i * 47 + (i % 3) * 19) % 250)} cy={n1(40 + ((i * 31) % 150))} r={n1(1.1 + (i % 3) * 0.6)} />)}</g>
  </g>
);
const lampOn = (t: Tone, x: number, y: number, s: number) => <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(s * 10) === '0' ? s : s})`}><path d="M-26 -20L-40 0H40L26 -20Z" fill={LUEUR} opacity=".45" /><path d="M0 0V-34M-9 0H9" stroke={OR} strokeWidth="3" /><Sh d="M-26 -20Q-24 -34 -14 -36H14Q24 -34 26 -20Z" f="#2f7a63" h={t('e1')} k={K} w={1.400} /><path d="M-26 -20H26" stroke="#fff3cf" strokeWidth="2.600" /></g>;
/** Fingers that come round the edge of a cover, one under the other. `d`: 1, from the left. */
const grip = (t: Tone, x: number, y: number, d: 1 | -1) => <g>{[0, 1, 2, 3].map(i => { const l = [19, 23, 22, 16][i], w = [5.6, 5.9, 5.6, 4.7][i], a = y + i * 11.4; return <g key={i}><Sh d={limb([[x - d * 6, a + 2, w], [x + d * l * 0.5, a, w], [x + d * l, a + 1.4, w * 0.76]])} f={PEAU[1]} h={t('k1')} k={K} w={1.200} /><path d={`M${n1(x + d * (l - 1))} ${n1(a - 1.4)}q${d * 4.2} .6 ${d * 4.4} 2.600q0 2.400 ${d * -4} 2.800z`} fill="#f0c6a6" stroke={K} strokeWidth=".7" /></g>; })}</g>;
export const Biblio = (side: 0 | 1): Drawing => t => {
  const id = own(t, 'e2') + 'w';
  return (
    <g>
      <defs><clipPath id={id}>{WIN.map(x => <path key={x} d={arch(x, 2.6, 0.2, 4.7, 20)} />)}</clipPath></defs>
      <path d="M-10 -10H610V430H-10Z" fill="#c9b48c" /><path d={poly([-9, -1.6, 20], [-9, 9.5, 20], [6.2, 9.5, 20], [6.2, -1.6, 20])} fill={t('k1')} />
      <Ln d={[8, 7.1, 6.500].map(y => seg([-9, y, 20], [6.2, y, 20])).join('')} k={K} w={1} /><Sh d={poly([-9, 7.1, 20], [-9, 6.500, 20], [6.2, 6.500, 20], [6.2, 7.1, 20])} f="#a98a58" h={t('k2')} k={K} w={1.200} />
      {[-1.2, 2.4, 6].map(x => <Sh key={x} d={poly([x - 0.28, -1.6, 20], [x - 0.28, 6.500, 20], [x + 0.28, 6.500, 20], [x + 0.28, -1.6, 20])} f="#e2d0a9" h={t('k1')} k={K} w={1} />)}
      {outside(t, id)}
      {WIN.map(x => <g key={x}><path d={arch(x, 2.6, 0.2, 4.7, 20)} fill="none" stroke={K} strokeWidth="3.200" /><Ln d={[seg([x, 0.2, 20], [x, 6, 20]), ...[-0.65, 0.65].map(a => seg([x + a, 0.2, 20], [x + a, 5.800, 20])), ...[1.3, 2.4, 3.5, 4.7].map(y => seg([x - 1.3, y, 20], [x + 1.3, y, 20]))].join('')} k={K} w={1.200} /></g>)}
      {/* the floor, and the evening lying on it */}
      <path d={`M-10 ${n1(at(0, -1.6, 20)[1])}H610V430H-10Z`} fill="#9a6638" /><path d={`M-10 ${n1(at(0, -1.6, 20)[1])}H610V430H-10Z`} fill={t('k2')} />
      <Ln d={Array.from({ length: 30 }, (_, i) => seg([-9 + i * 0.75, -1.6, 20], [-9 + i * 0.75, -1.6, 4])).join('')} k="#5c3420" w={0.8} />
      {WIN.map(x => <path key={x} d={poly([x - 1.3, -1.6, 18.500], [x + 1.3, -1.6, 18.500], [x + 2.6, -1.6, 7], [x - 0.3, -1.6, 7])} fill={LUEUR} opacity=".42" />)}
      {/* the wall of books, its gallery, its ladder */}
      <path d={poly([6.2, -1.6, 20], [6.2, 9.5, 20], [6.2, 9.5, 4], [6.2, -1.6, 4])} fill="#4a2c1c" stroke={K} strokeWidth="1.400" /><path d={poly([6.2, -1.6, 20], [6.2, 9.5, 20], [6.2, 9.5, 4], [6.2, -1.6, 4])} fill={t('e3')} />
      {Object.entries(shelves.books).map(([c, d]) => <path key={c} d={d} fill={c} stroke={K} strokeWidth=".8" strokeLinejoin="round" />)}<path d={shelves.joints} stroke={K} strokeWidth=".7" fill="none" />
      <path d={shelves.wood} fill="#a0693a" stroke={K} strokeWidth=".9" /><path d={shelves.posts} fill="#8a5a2e" stroke={K} strokeWidth="1.200" />
      <Sh d={poly([6.2, 7.6, 20], [6.2, 6.900, 20], [6.2, 6.900, 4], [6.2, 7.6, 4])} f="#a0693a" h={t('k2')} k={K} w={1.300} />
      <Sh d={poly([6.2, 1.95, 19.6], [5.1, 1.95, 19.6], [5.1, 1.95, 5], [6.2, 1.95, 5])} f="#5c3420" h={t('e4')} k={K} w={1.200} /><Sh d={poly([5.1, 2.2, 19.6], [5.1, 1.95, 19.6], [5.1, 1.95, 5], [5.1, 2.2, 5])} f="#b07a42" k={K} w={1.200} />
      <Ln d={Array.from({ length: 40 }, (_, i) => 19.6 - i * 0.36).filter(z => seen(z, 2.7)).map(z => seg([5.1, 2.2, z], [5.1, 3.05, z])).join('')} k={OR} w={1.500} /><path d={`${seg([5.1, 3.05, 19.6], [5.1, 3.05, 5])}`} stroke={K} strokeWidth="4.600" /><path d={`${seg([5.1, 3.05, 19.6], [5.1, 3.05, 5])}`} stroke={OR} strokeWidth="2.600" />
      <Ln d={`${seg([5.3, -1.6, 15.2], [6.1, 1.9, 15.2])}${seg([5.3, -1.6, 14.3], [6.1, 1.9, 14.3])}${Array.from({ length: 11 }, (_, i) => { const k = i / 11, x = 5.3 + 0.8 * k, y = -1.6 + 3.5 * k; return seg([x, y, 15.2], [x, y, 14.3]); }).join('')}`} k="#e3c78c" w={1.900} />
      <Walker t={t} x={283} y={193} s={0.46} coat={ROUGE} hair="short" dye="#1b1418" skin={PEAU[2]} to={1} up ink={K} tone="e1" cut="jacket" />
      {/* a table, two lamps, and somebody who goes home with six books */}
      <Sh d={poly([1.9, -0.85, 16], [3.5, -0.85, 16], [3.5, -0.85, 9.4], [1.9, -0.85, 9.4])} f="#b5793f" h={t('k1')} k={K} w={1.300} /><Sh d={poly([1.9, -0.85, 9.4], [3.5, -0.85, 9.4], [3.5, -0.98, 9.4], [1.9, -0.98, 9.4])} f="#7d4a2a" k={K} w={1.100} /><path d={`${seg([2, -0.98, 9.4], [2, -1.6, 9.4])}${seg([3.4, -0.98, 9.4], [3.4, -1.6, 9.4])}`} stroke={K} strokeWidth="4" />
      {lampOn(t, at(2.7, -0.85, 14)[0], at(2.7, -0.85, 14)[1], 0.42)}{lampOn(t, at(2.7, -0.85, 10.6)[0], at(2.7, -0.85, 10.6)[1], 0.6)}
      <ellipse cx="255" cy="309" rx="25" ry="4" fill={K} opacity=".4" /><Walker t={t} x={252} y={308} s={1.08} coat={SAPHIR} hair="hat" hat="#4a5560" dye="#d8d4ca" skin={PEAU[0]} to={1} with="paper" ink={K} tone="e2" />
      {[0, 1, 2, 3, 4].map(i => <Sh key={i} d={`M${n1(261 + (i % 2) * 2)} ${n1(250 - i * 6.2)}h${20 - (i % 3)}v6.200h-${20 - (i % 3)}z`} f={[ROUGE, '#e3c78c', VERT, OR, SAPHIR][i]} k={K} w={1} />)}
      {/* the big book: its pages, and what somebody has used to keep the place */}
      {side === 1 && <>
        <path d="M318 112L604 96V430H322Z" fill={K} opacity=".45" /><Sh d="M306 100Q430 82 590 88L597 416Q440 410 308 426Z" f={SAPHIR} h={t('e2')} k={K} w={1.800} />
        {[8, 6, 4, 2].map(o => <path key={o} d={`M306 ${108 - o * 0.6}Q430 ${91 - o * 0.6} ${574 + o} ${97 - o * 0.4}L${580 + o} ${402 + o * 0.8}Q440 ${396 + o * 0.8} 306 ${412 + o * 0.8}Z`} fill={o % 4 ? '#efe6d0' : '#fffdf6'} stroke={K} strokeWidth=".9" />)}
        <path d="M306 108Q430 91 574 97L580 402Q440 396 306 412Z" fill="#fffdf6" stroke={K} strokeWidth="1.500" /><path d="M306 108Q318 106 330 104.500V409Q318 410 306 412Z" fill={t('g3')} />
        <g className="eq-hang" style={{ transformOrigin: '538px 92px' }}>
          <path d="M520 100L560 100L566 176L524 178Z" fill={K} opacity=".25" transform="translate(-5 4)" />
          <Sh d="M514 98C512 74 526 62 540 64C554 66 562 80 560 100C562 124 560 146 566 168L528 172C524 146 526 122 520 104C518 100 516 100 514 98Z" f={OR} h={t('k1')} k={K} w={1.700} />
          <path d="M514 98C520 88 532 84 542 90C548 94 550 100 549 108" fill="none" stroke={K} strokeWidth="1.300" /><Ln d="M523 116Q540 121 560 113M526 128Q542 133 561 126M526 156Q544 161 563 153" k="#8a5a1c" w={2.600} />
          <path d="M530 172l-1.500 14M537 171.500l-.5 15M544 170.500l1 14.500M551 169.500l1.500 14M558 168.500l2.500 14M564 168l3 12" stroke={OR} strokeWidth="2.400" strokeLinecap="round" />
        </g>
      </>}
      {/* she reads. Or does she? */}
      <Bust t={t} x={104} y={262} w={152} h={120} cloth="#2a6a86" ink={K} skin={PEAU[1]} tone="e2" collar="round" /><Head t={t} x={104} y={182} s={1.24} skin={PEAU[1]} ink={K} hair="curls" dye="#241a26" ring={OR} turn={0.85} tilt={3} mouth="flat" shade="k2" />
      <Sh d="M-10 330H302V430H-10Z" f="#7d4a2a" h={t('k3')} k={K} w={1.600} />
      <Sh d="M30 268C14 264 6 278 8 294C9 308 14 318 32 320ZM180 266C196 262 205 276 203 292C202 306 197 316 178 318Z" f={PEAU[1]} h={t('k2')} k={K} w={1.400} />
      <Sh d="M34 207Q72 200 104 210Q138 199 176 205L180 336Q140 330 106 340Q70 331 30 337Z" f="#efe6d0" k={K} w={1.200} />
      <Sh d="M26 211Q66 206 98 214L99 344Q64 336 22 341Z" f={ROUGE} h={t('k2')} k={K} w={1.700} /><Sh d="M110 214Q144 205 184 210L188 341Q146 336 109 344Z" f={ROUGE} h={t('k1')} k={K} w={1.700} /><Sh d="M98 214H110L109 344H99Z" f="#8c2f24" k={K} w={1.500} />
      <path d="M119 222Q146 214 176 218L179 331Q148 327 118 334Z" fill="none" stroke={OR} strokeWidth="1.800" /><text transform="translate(148 246) rotate(-2)" textAnchor="middle" fontSize="15" fontFamily="'Bk Display', Georgia, serif" fill={LUEUR}>Entre</text><text transform="translate(148.500 262) rotate(-2)" textAnchor="middle" fontSize="15" fontFamily="'Bk Display', Georgia, serif" fill={LUEUR}>les lignes</text><path d="M130 226L165 224.500" stroke={OR} strokeWidth="1.600" /><path d="M101 230H108M101 238H108M101 318H108" stroke={OR} strokeWidth="1.600" />
      {grip(t, 24, 276, 1)}{grip(t, 187, 274, -1)}
      {side === 0 && <path d="M-10 340H302V430H-10Z" fill={K} />}
    </g>
  );
};
