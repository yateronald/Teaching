// The alphabet of « Sous le masque »: capitals cut with scissors out of a strip of paper 100
// high. Heavy letters, and thin slits where other alphabets have a hole.
import type { ReactNode } from 'react';

/** Width, and the outline (the slits are holes: evenodd). */
const G: Record<string, [number, string]> = {
  A: [66, 'M20 0H46L66 100H42L39 80H26L23 100H0ZM33 25L27.500 62H38.500Z'],
  B: [65, 'M0 0H38Q61 1 61 25Q61 41 50 48Q65 54 65 74Q64 100 37 100H0ZM25 20V39L42 29.500ZM25 60V81L44 70.500Z'],
  C: [66, 'M36 0Q56 0 66 15L51 34Q46 25 38 25Q27 27 27 50Q27 74 39 75Q47 75 52 65L66 85Q55 100 36 100Q0 99 0 50Q0 1 36 0Z'],
  D: [68, 'M0 0H32Q68 2 68 50Q68 98 32 100H0ZM26 23V77Q42 72 42 50Q42 28 26 23Z'],
  E: [55, 'M0 0H55L52 24H26V39H47V60H26V76H55L54 100H0Z'],
  F: [54, 'M0 0H54L51 24H26V41H46V63H26V100H0Z'],
  G: [66, 'M36 0Q56 0 65 14L52 32Q46 24 38 25Q27 27 27 50Q27 75 39 76Q42 76 43 74V64H35V45H66V87Q55 100 36 100Q0 99 0 50Q0 1 36 0Z'],
  H: [67, 'M0 0H26V39H41V0H67V100H41V61H26V100H0Z'],
  I: [27, 'M0 0H27V100H0Z'],
  J: [48, 'M21 0H48V68Q47 100 20 100Q8 100 0 94L4 71Q10 76 15 76Q21 76 21 67Z'],
  K: [71, 'M0 0H26V36L42 0H69L48 46L71 100H43L31 70L26 79V100H0Z'],
  L: [53, 'M0 0H26V75H53L51 100H0Z'],
  M: [84, 'M6 0H30L42 46L54 0H78L84 100H59L57 48L48 84H36L27 48L25 100H0Z'],
  N: [69, 'M0 0H25L44 48V0H69V100H45L25 52V100H0Z'],
  O: [73, 'M36.500 0Q73 1 73 50Q73 99 36.500 100Q0 99 0 50Q0 1 36.500 0ZM36.500 24Q28 27 28 50Q28 73 36.500 76Q45 73 45 50Q45 27 36.500 24Z'],
  P: [64, 'M0 0H36Q64 1 64 32Q64 64 36 65H26V100H0ZM26 21V46L44 33Z'],
  Q: [78, 'M36.500 0Q73 1 73 50Q73 70 65 83L78 97L63 112L48 97Q43 100 36.500 100Q0 99 0 50Q0 1 36.500 0ZM36.500 24Q28 27 28 50Q28 73 36.500 76Q45 73 45 50Q45 27 36.500 24Z'],
  R: [67, 'M0 0H38Q64 1 64 31Q64 50 50 59L67 100H40L28 65L26 65V100H0ZM26 20V44L43 32Z'],
  S: [65, 'M34 0Q50 0 61 10L50 31Q42 24 34 24Q28 24 28 29Q28 33 38 37Q65 46 65 70Q64 100 32 100Q12 100 0 88L11 66Q21 76 31 76Q38 76 38 71Q38 66 27 61Q2 52 2 29Q3 1 34 0Z'],
  T: [60, 'M0 0H60L58 25H43V100H17V25H2Z'],
  U: [68, 'M0 0H26V64Q26 76 34 76Q42 76 42 64V0H68V64Q67 100 34 100Q1 100 0 64Z'],
  V: [70, 'M0 0H27L35 60L43 0H70L48 100H22Z'],
  W: [94, 'M0 0H25L31 56L40 12H54L63 56L69 0H94L80 100H56L47 56L38 100H14Z'],
  X: [76, 'M2 0H31L38 28L45 0H74L54 49L76 100H46L38 70L30 100H0L22 49Z'],
  Y: [70, 'M0 0H28L35 34L42 0H70L48 60V100H22V60Z'],
  Z: [59, 'M3 0H58V22L31 75H59L57 100H0V78L27 25H1Z'],
  Œ: [98, 'M38 0H98L95 24H69V39H88V60H69V76H98L97 100H38Q0 99 0 50Q0 1 38 0ZM38 24Q28 27 28 50Q28 73 38 76Q44 74 44 50Q44 26 38 24Z'],
  0: [64, 'M32 0Q64 1 64 50Q64 99 32 100Q0 99 0 50Q0 1 32 0ZM32 24Q26 27 26 50Q26 73 32 76Q38 73 38 50Q38 27 32 24Z'],
  1: [42, 'M16 0H42V100H16V34L0 42V16Z'],
  2: [60, 'M30 0Q59 1 59 30Q59 46 46 60L33 75H60L58 100H0V80L25 49Q33 39 33 31Q33 24 28 24Q21 24 20 36H0Q1 1 30 0Z'],
  3: [60, 'M4 0H56V22L41 38Q60 44 60 68Q59 100 28 100Q10 100 0 90L9 68Q17 77 25 77Q34 77 34 67Q34 57 22 57H12V40L26 23H4Z'],
  4: [64, 'M27 0H50V60H64V80H50V100H25V80H0V62ZM25 34L17 60H25Z'],
  5: [59, 'M4 0H55L53 23H25V37Q59 34 59 68Q58 100 28 100Q10 100 0 90L8 68Q16 77 24 77Q33 77 33 67Q33 56 21 56Q13 56 4 60Z'],
  6: [62, 'M42 0L56 14L39 38Q62 42 62 68Q61 100 31 100Q0 99 0 66Q0 48 12 32L31 0ZM31 57Q25 60 25 68Q25 76 31 78Q37 76 37 68Q37 60 31 57Z'],
  7: [58, 'M0 0H58V20L32 100H5L29 25H0Z'],
  8: [64, 'M32 0Q60 1 60 26Q60 40 50 47Q64 55 64 73Q63 100 32 100Q1 100 0 73Q0 55 14 47Q4 40 4 26Q4 1 32 0ZM32 20Q27 22 27 29Q27 36 32 38Q37 36 37 29Q37 22 32 20ZM32 59Q25 61 25 69Q25 77 32 80Q39 77 39 69Q39 61 32 59Z'],
  9: [62, 'M20 100L6 86L23 62Q0 58 0 32Q1 0 31 0Q62 1 62 34Q62 52 50 68L31 100ZM31 43Q37 40 37 32Q37 24 31 22Q25 24 25 32Q25 40 31 43Z'],
  '’': [24, 'M0 0H24L14 36H1Z'],
  '.': [25, 'M0 76H25V100H0Z'],
  ',': [25, 'M2 76H25L15 116H0Z'],
  ':': [25, 'M0 22H25V46H0ZM0 76H25V100H0Z'],
  '!': [27, 'M0 0H27L22 66H5ZM1 77H26V100H1Z'],
  '?': [56, 'M28 0Q56 1 56 28Q56 42 42 51L40 66H16V42Q30 38 30 30Q30 24 25 24Q18 24 17 35H0Q1 1 28 0ZM15 77H40V100H15Z'],
  '-': [34, 'M0 42H34V64H0Z'],
  '&': [76, 'M30 0Q54 0 54 23Q54 36 43 46L50 56L56 44H76L63 73L76 100H50L46 92Q38 100 26 100Q0 99 0 73Q0 58 14 49Q8 40 8 25Q9 0 30 0ZM31 19Q26 22 31 34Q37 28 36 22Q35 18 31 19ZM25 63Q22 68 24 75Q28 81 36 77Z'],
};
/** The accents, over a letter whose middle is at 0. */
const ACC: Record<string, string> = {
  '\u0301': 'M-9 -9L2 -33L25 -27L9 -9Z', '\u0300': 'M9 -9L-2 -33L-25 -27L-9 -9Z', '\u0302': 'M-24 -9L-10 -33H10L24 -9H7L0 -19L-7 -9Z', '\u0308': 'M-22 -31H-4V-10H-22ZM4 -31H22V-10H4Z', '\u0327': 'M-6 96H10L12 106Q18 112 12 120Q4 126 -10 121L-6 111Q2 113 3 109Z',
};
const GAP = 7, SPACE = 30;

interface Placed { d: string; x: number; w: number; acc?: string; mid: number }
/** The letters of a word side by side, and its width. */
export function setWord(text: string, gap = GAP): { list: Placed[]; w: number; up: boolean } {
  const list: Placed[] = [];
  let x = 0, up = false, last = '';
  for (const c of text.toUpperCase().replace(/Œ/g, 'Œ').normalize('NFD').replace(/'/g, '’').match(/[^\u0300-\u036f][\u0300-\u036f]?/g) ?? []) {
    if (/\s/.test(c[0])) { x += SPACE; last = ''; continue; }
    const g = G[c[0]];
    if (!g) continue;
    // Pairs that would leave a hole.
    const tight = last && ((c[0] === 'A' && 'VTYLP'.includes(last)) || ('VTY'.includes(c[0]) && 'AL'.includes(last))) ? 9 : 0;
    x -= tight;
    last = c[0];
    if (c[1] && c[1] !== '\u0327') up = true;
    list.push({ d: g[1], x, w: g[0], acc: c[1] ? ACC[c[1]] : undefined, mid: g[0] / 2 });
    x += g[0] + gap;
  }
  return { list, w: Math.max(0, x - gap), up };
}
/** A small hazard that is always the same: letters cut and glued by hand. */
const jig = (i: number, k: number) => (((i * 47 + k * 31 + 11) % 17) / 16 - 0.5) * 2;

interface WordProps { text: string; f?: string; /** Colours that follow each other, letter by letter. */ fs?: string[]; shade?: string; /** How far it stands off the paper. */ lift?: number; /** How badly it is glued: 0, straight. */ wild?: number; gap?: number }
/** A word as a drawing, 100 high, from 0 0. */
export function Word({ text, f = '#fff4e0', fs, shade = '#160c1f', lift = 6, wild = 1, gap }: WordProps): ReactNode {
  const { list } = setWord(text, gap);
  const at = (l: Placed, i: number) => `translate(${l.x} ${(jig(i, 1) * 2.2 * wild).toFixed(1)}) rotate(${(jig(i, 2) * 1.7 * wild).toFixed(1)} ${l.mid} 50)`;
  const of = (l: Placed) => `${l.d}`;
  return (
    <g fillRule="evenodd">
      {lift > 0 && <g fill={shade} opacity=".34" transform={`translate(0 ${lift})`}>{list.map((l, i) => <g key={i} transform={at(l, i)}><path d={of(l)} />{l.acc && <path d={l.acc} transform={`translate(${l.mid} 0)`} />}</g>)}</g>}
      {list.map((l, i) => <g key={i} transform={at(l, i)} fill={fs ? fs[i % fs.length] : f}><path d={of(l)} />{l.acc && <path d={l.acc} transform={`translate(${l.mid} 0)`} />}</g>)}
    </g>
  );
}
/** The same in a page: a picture that is as wide as its word. `lines`: one under the other, all of them as wide. */
export function Cut({ text, className, label = text, even, ...p }: WordProps & { className?: string; label?: string; /** Several lines: the short ones are printed as wide as the long ones. */ even?: boolean }) {
  const rows = text.split('\n').map(t => ({ t, ...setWord(t, p.gap) }));
  const W = Math.max(...rows.map(r => r.w));
  let y = rows[0].up ? 34 : 4;
  const put = rows.map((r, i) => {
    const s = even ? W / r.w : 1;
    if (i && r.up) y += 26 * s;
    const at = { ...r, s, y };
    y += 100 * s + 14;
    return at;
  });
  return (
    <svg className={className} viewBox={`-4 0 ${W + 8} ${y + 2}`} role="img" aria-label={label.replace(/\n/g, ' ')}>
      {put.map((r, i) => <g key={i} transform={`translate(0 ${r.y})${r.s !== 1 ? ` scale(${r.s.toFixed(3)})` : ''}`}><Word {...p} text={r.t} /></g>)}
    </svg>
  );
}
/** The same letters inside a picture: straight, without a shadow, their middle at `x`, `h` high. */
export function Tag({ t, x, y, h, f = '#160c1f' }: { t: string; x: number; y: number; h: number; f?: string }) {
  const { list, w } = setWord(t, 9), k = h / 100;
  return <g transform={`translate(${(x - (w * k) / 2).toFixed(1)} ${y}) scale(${k})`} fill={f} fillRule="evenodd">{list.map((c, i) => <g key={i} transform={`translate(${c.x} 0)`}><path d={c.d} />{c.acc && <path d={c.acc} transform={`translate(${c.mid} 0)`} />}</g>)}</g>;
}
