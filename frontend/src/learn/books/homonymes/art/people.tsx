// The people of the book, engraved as on court cards: a head turned a little to the left, almond
// eyes, a hatched cheek. The centre of the head is at 0 0; the shoulders go down to 46.
import { useId, type ReactNode } from 'react';
import { A, C, F, L, X } from './ink';

export interface Face {
  skin?: 's1' | 's2' | 's3' | 's4'; hair?: string;
  /** How the hair is done. */
  do?: 'bun' | 'cloud' | 'curls' | 'thin' | 'long' | 'bob' | 'side' | 'bald' | 'plait' | 'wave' | 'crop' | 'hood';
  eyes?: 'open' | 'shut' | 'side' | 'wide' | 'wink' | 'up'; mouth?: 'smile' | 'flat' | 'o' | 'sad' | 'smirk' | 'talk' | 'grin';
  beard?: 'moustache' | 'full' | 'curl' | 'goat'; glasses?: 'round' | 'square' | 'monocle'; ear?: 'ring' | 'pearl'; brow?: 'up' | 'down' | 'one'; old?: boolean; cheek?: boolean;
}
export interface Top { f?: string; p?: string; /** The neck of the garment. */ neck?: 'v' | 'round' | 'shirt' | 'ruff' | 'hood' | 'robe' | 'lace' | 'fur' | 'roll'; f2?: string; /** What is over it: the sash of a mayor, a chain… */ over?: ReactNode }
export interface PersonProps { face: Face; top: Top; hat?: ReactNode; children?: ReactNode; /** Only the head and the neck. */ head?: boolean; tilt?: number }

/** A cloud of curls: little arcs all around an oval. */
export function cloud(x: number, y: number, rx: number, ry: number, n: number, from = 0, to = 360) {
  const at = (i: number) => { const a = ((from + (i * (to - from)) / n - 90) * Math.PI) / 180; return [x + rx * Math.cos(a), y + ry * Math.sin(a)]; };
  const step = Math.hypot(at(1)[0] - at(0)[0], at(1)[1] - at(0)[1]) * 0.6;
  return Array.from({ length: n + 1 }, (_, i) => { const [a, b] = at(i).map(v => v.toFixed(1)); return i ? `A${step.toFixed(1)} ${step.toFixed(1)} 0 0 1 ${a} ${b}` : `M${a} ${b}`; }).join('');
}
const CAP = 'M-12 -3Q-15 -18 0 -19Q15 -18 13 -2Q11.5 -9 4 -11.5Q-7 -11 -12 -3Z';

function HairBack({ face: { do: how = 'side', hair = 'k' } }: { face: Face }) {
  if (how === 'cloud') return <><X d={`${cloud(0, -3, 19, 19, 15)}Z`} f={hair} /><F d={`${cloud(0, -3, 19, 19, 15)}Z`} p={hair === 'k' ? 'hw' : 'h'} /></>;
  if (how === 'long') return <X d="M-13 -4Q-17 14 -14 27Q-6 31 0 29Q8 31 16 27Q18 12 14 -4Z" f={hair} p={hair === 'k' ? 'hw' : 'hv'} />;
  if (how === 'bob') return <X d="M-14 -4Q-16 8 -13.5 14Q-6 17 0 15Q8 17 14.5 14Q17 6 14 -4Z" f={hair} p={hair === 'k' ? 'hw' : 'hv'} />;
  if (how === 'plait') return <><X d="M12 4Q19 12 17 22Q15 30 18 38Q12 39 11 32Q12 24 9 16Z" f={hair} /><L w={0.9} d="M11 15Q15 17 18 14M11 22Q15 24 18 21M11 29Q14 31 17 28" l={hair === 'k' ? 'w' : 'k'} /></>;
  return null;
}
function HairFront({ face: { do: how = 'side', hair = 'k' } }: { face: Face }) {
  const lit = hair === 'k' ? 'w' : 'k', lines = (d: string) => <L w={0.7} l={lit} d={d} />;
  switch (how) {
    case 'bun': return <><C x={4} y={-22} r={7} ry={6} f={hair} />{lines('M0 -22Q3 -26 7 -24Q9 -20 5 -19Q2 -20 4.4 -22.4')}<X d={CAP} f={hair} />{lines('M-9.5 -8Q-7 -14 0 -16.5M-5 -10.5Q-1 -14 5 -16.5M2 -11.5Q6 -13 9.5 -14.5M7 -10Q10 -10.6 12 -10')}</>;
    case 'cloud': return <X d={`${cloud(0, -7, 12.5, 9.5, 7, -82, 82)}Q9 -10 3 -9Q-7 -10 -12.4 -5.5Z`} f={hair} />;
    case 'curls': return <><X d={`${cloud(0.5, -8, 13, 11, 9, -96, 92)}Q11 -8 5 -9.5Q-6 -11 -12.4 -6.5Z`} f={hair} />{lines('M-8 -13Q-6 -16 -3.5 -13.5M1 -16Q3.5 -18.5 5.5 -15.5M7 -12Q9.5 -14 11 -11')}</>;
    case 'thin': return <><X d="M9 -10Q13.5 -8 13.6 -1L11.4 1Q11.8 -5 9 -10ZM-11.6 -7Q-13 -4 -12 0L-10.8 -1Q-11 -5 -9.6 -8.4Z" f={hair} /><L w={1.4} l={hair} d="M-8 -12.6Q0 -18 9 -11.6M-6 -13.6Q1 -20 10 -10" /></>;
    case 'long': case 'bob': return <><X d="M-12.5 0Q-16 -18 0 -19Q16 -18 13.6 2Q11.5 -7 4 -12Q-1 -7.5 -12.5 0Z" f={hair} />{lines('M4 -12Q7 -16 3 -18.6M-9.6 -5Q-6 -13 1 -16.6M10 -7Q11 -13 6.4 -17')}</>;
    case 'plait': return <><X d={CAP} f={hair} />{lines('M-9.5 -8Q-4 -15 3 -18M-3 -11Q3 -13 6 -17.5M5 -11Q9 -12 10.6 -15')}</>;
    case 'wave': return <><X d="M-12 -4Q-15 -13 -9 -15Q-9 -21 0 -20Q8 -23 12 -16Q16 -12 13 -2Q12 -8 8 -10Q4 -13 -2 -10.5Q-8 -10 -12 -4Z" f={hair} />{lines('M-9 -15Q-5 -17 -2 -13.6M0 -20Q4 -18 3.4 -14M12 -16Q8 -16 8.4 -11.5')}</>;
    case 'crop': return <X d="M-11.6 -5Q-13 -17 0 -17.6Q13 -17 12.4 -4L10.6 -8Q9 -12 0 -12Q-9 -12 -10 -8Z" f={hair} p={hair === 'k' ? undefined : 'h'} />;
    case 'side': return <><X d="M-12 -3Q-16 -17 -2 -19Q14 -20 13 -1L11 -6Q10 -10 7 -11Q-2 -9 -9 -12Q-11 -8 -12 -3Z" f={hair} />{lines('M-9 -12Q0 -10.5 7 -14M-6 -14.5Q2 -14 8 -17')}</>;
    default: return null;
  }
}
const EYES: Record<string, ReactNode> = {
  open: <><F d="M-8.4 -1.4Q-5.6 -4.6 -2.9 -1.5Q-5.6 .4 -8.4 -1.4ZM1.2 -1.5Q4.4 -4.8 7.8 -1.3Q4.4 .5 1.2 -1.5Z" f="w" /><C x={-5.9} y={-1.9} r={1.45} f="k" w={0} /><C x={4.1} y={-1.9} r={1.5} f="k" w={0} /><L w={1.15} d="M-8.6 -1.2Q-5.6 -4.8 -2.8 -1.6M1 -1.6Q4.4 -5 8 -1.1" /></>,
  side: <><F d="M-8.4 -1.4Q-5.6 -4.6 -2.9 -1.5Q-5.6 .4 -8.4 -1.4ZM1.2 -1.5Q4.4 -4.8 7.8 -1.3Q4.4 .5 1.2 -1.5Z" f="w" /><C x={-4.4} y={-1.9} r={1.45} f="k" w={0} /><C x={6} y={-1.8} r={1.5} f="k" w={0} /><L w={1.15} d="M-8.6 -1.2Q-5.6 -4.8 -2.8 -1.6M1 -1.6Q4.4 -5 8 -1.1" /></>,
  up: <><F d="M-8.4 -1.4Q-5.6 -5.4 -2.9 -1.5Q-5.6 .4 -8.4 -1.4ZM1.2 -1.5Q4.4 -5.6 7.8 -1.3Q4.4 .5 1.2 -1.5Z" f="w" /><C x={-5.6} y={-3} r={1.35} f="k" w={0} /><C x={4.4} y={-3.1} r={1.4} f="k" w={0} /><L w={1.1} d="M-8.6 -1.2Q-5.6 -5.8 -2.8 -1.6M1 -1.6Q4.4 -6 8 -1.1" /></>,
  wide: <><C x={-5.6} y={-1.6} r={2.9} ry={3.1} w={1} /><C x={4.4} y={-1.6} r={3.1} ry={3.3} w={1} /><C x={-5.8} y={-1.6} r={1.3} f="k" w={0} /><C x={4.1} y={-1.6} r={1.35} f="k" w={0} /></>,
  shut: <L w={1.2} d="M-8.6 -2.2Q-5.6 .8 -2.8 -1.9M1 -1.9Q4.4 1.2 8 -2.1M-8 -.9L-9 .2M7.4 -.8L8.6 .3" />,
  wink: <><F d="M-8.4 -1.4Q-5.6 -4.6 -2.9 -1.5Q-5.6 .4 -8.4 -1.4Z" f="w" /><C x={-5.6} y={-1.9} r={1.45} f="k" w={0} /><L w={1.15} d="M-8.6 -1.2Q-5.6 -4.8 -2.8 -1.6M1 -1.6Q4.4 1.4 8 -2" /></>,
};
const MOUTHS: Record<string, ReactNode> = {
  smile: <><F d="M-5.4 7.6Q-3 7.2 -1.6 8Q.2 7 3.4 7.2Q-.6 11.8 -5.4 7.6Z" f="r" /><L w={0.9} d="M-6 7.1Q-1.4 9.8 4.2 6.6" /></>,
  flat: <><F d="M-4.4 8.2Q-1.4 7 2.4 8.1Q-1 10.4 -4.4 8.2Z" f="r" /><L w={0.9} d="M-4.8 8.3H2.8" /></>,
  sad: <><F d="M-4.4 9.2Q-1.4 7.2 2.4 9Q-1 10.6 -4.4 9.2Z" f="r" /><L w={0.9} d="M-5 9.9Q-1.2 7.4 3 9.7" /></>,
  smirk: <><F d="M-4.4 8.6Q-1.4 7.4 3.4 6.6Q.4 10.8 -4.4 8.6Z" f="r" /><L w={0.9} d="M-5 8.6Q0 9 4.4 6L5 7.2" /></>,
  o: <C x={-1.2} y={8.8} r={2} ry={2.6} f="rd" w={1} />,
  talk: <><X d="M-5 6.8Q-1.2 8 3 6.6Q2.2 12 -1.2 12Q-4.6 12 -5 6.8Z" f="rd" w={0.9} /><F d="M-4 7.3Q-1.2 8.2 2.2 7.1L1.8 8.6Q-1.2 9.4 -3.8 8.6Z" f="w" /></>,
  grin: <X d="M-6 6.6Q-1.2 8.8 4.4 6.2Q3 11.8 -1.4 11.8Q-5 11.4 -6 6.6Z" f="w" w={1} />,
};
const BROWS = { up: 'M-9 -5.8Q-6 -8.8 -2.8 -6.8M1.4 -6.8Q5 -9.2 8.6 -6', down: 'M-9 -5.6L-2.8 -4M1.4 -4L8.6 -5.8', one: 'M-9 -4.8Q-6 -6 -2.8 -4.8M1.4 -6.8Q5 -9.6 8.6 -6.4', plain: 'M-8.8 -4.9Q-6 -7 -2.8 -5.4M1.6 -5.4Q4.8 -7.4 8.4 -4.7' };

export function Head({ face, hat }: { face: Face; hat?: ReactNode }) {
  const { skin = 's1', hair = 'k', eyes = 'open', mouth = 'smile', beard, glasses, ear, brow, old, cheek = true } = face;
  return (
    <>
      <C x={12} y={0.6} r={2.6} ry={3.6} f={skin} /><X d="M-11.4 -6Q-11.8 4 -8.4 9Q-4 14.8 -.8 14.8Q5 14.6 9.2 8.6Q12 3 12 -6Q11 -15 0 -15Q-11 -15 -11.4 -6Z" f={skin} />
      <F d="M12 -6Q12 3 9.2 8.6Q5 14.6 -.8 14.8Q5.4 11 7.4 4Q8.6 -3 7.4 -9L11.6 -8.6Z" p="h" />
      {cheek && <C x={-6.6} y={5} r={2.3} ry={1.7} f="c" w={0} />}
      {EYES[eyes]}<L w={old ? 1 : 1.3} l={hair === 'k' || hair === 's' || hair === 'w' || hair === 'sl' ? 'k' : hair} d={BROWS[brow ?? 'plain']} />
      <L w={0.95} d="M-2.6 -4.6Q-3.6 .6 -5 3.2Q-4.4 5 -1.8 4.6" />
      {old && <L w={0.6} d="M-9.4 1Q-7.4 2.2 -5.4 1.6M2 1.8Q5 2.6 7.6 .8M-7 7Q-7.6 9 -6.4 10.6M5.4 5.6Q6.6 8 5.6 10M-5 -10.4Q0 -11.6 5 -10.2" />}
      {beard === 'full' && <X d="M-11 2Q-10.6 9 -7.4 13Q-3 18.6 0 18.4Q6 18 9.8 11.4Q12 6 12 0Q9.6 5.6 6 5.6Q2 4.6 -1.4 5.8Q-5.6 4.8 -8 6Q-10 5.4 -11 2ZM-4.6 8.2Q-1.4 10.8 2.8 8Q-1 6.8 -4.6 8.2Z" f={hair} p={hair === 'k' ? 'hw' : 'h'} />}
      {beard !== 'full' && MOUTHS[mouth]}
      {beard === 'full' && <F d="M-4.6 8.2Q-1.4 11.4 2.8 8Q-1 7 -4.6 8.2Z" f="r" />}
      {beard === 'moustache' && <X d="M-1.8 5.4Q-6 4.4 -8.6 8.4Q-5 9.4 -1.6 7.4Q3 9.6 6.6 7.8Q3.4 4.2 -1.8 5.4Z" f={hair} w={1} />}
      {beard === 'curl' && <><X d="M-1.8 5.6Q-5 5 -7.4 7.4Q-10 8.2 -10.6 5.4Q-9.6 11 -5.6 9.4Q-3 8.6 -1.6 7.2Q1.4 9.4 4.6 9Q8.8 9.4 8.8 4.8Q7.4 7.6 5 6.8Q2 4.8 -1.8 5.6Z" f={hair} w={1} /></>}
      {beard === 'goat' && <X d="M-3.6 11.6Q-1 10.6 2 11.4Q2.6 16 -.8 19.4Q-3.8 16 -3.6 11.6Z" f={hair} w={1} />}
      {glasses === 'round' && <><C x={-5.6} y={-1.6} r={4.5} f="n" w={1.2} /><C x={4.6} y={-1.6} r={4.8} f="n" w={1.2} /><L w={1.2} d="M-1.2 -2Q-.6 -3 -.2 -2M9.4 -2L12 -2.6" /></>}
      {glasses === 'square' && <L w={1.5} d="M-10.4 -4.6H-1.6V.6Q-2 2 -5.8 2Q-9.8 2 -10.4 .4ZM.2 -4.6H9.8V.6Q9.4 2 5 2Q.8 2 .2 .4ZM-1.6 -3.2H.2M9.8 -3.4L12 -3" />}
      {glasses === 'monocle' && <><C x={4.6} y={-1.6} r={4.9} f="n" l="yd" w={1.5} /><L l="yd" w={0.8} d="M9 1Q12 12 7 22" /></>}
      <HairFront face={face} />
      {ear === 'ring' && <C x={12.4} y={7} r={2.8} f="n" l="yd" w={1.5} />}{ear === 'pearl' && <C x={12.4} y={5.4} r={1.7} w={0.9} />}
      {hat}
    </>
  );
}

export function Person({ face, top, hat, children, head, tilt = 0 }: PersonProps) {
  const { skin = 's1' } = face, { f = 'r', p, neck = 'round', f2 = 'w', over } = top;
  return (
    <>
      {tilt ? <A r={tilt}><HairBack face={face} /></A> : <HairBack face={face} />}
      {!head && neck === 'hood' && <X d="M-15 24Q-17 10 -8 8H10Q19 11 17 25Z" f={f} p={p} />}
      {!head && <X d="M-31 48Q-32 28 -16 23L-5 18.6H6.6L17 23Q33 28 32 48Z" f={f} p={p} />}
      {!head && <F d="M32 48Q33 28 17 23L12 21Q18 34 16 48Z" p="h" />}
      <X d="M-5 10V20Q.6 27 6.6 20V9Z" f={skin} /><F d="M-5 13Q1 18.4 6.6 11V16Q1 21 -5 15Z" p="hh" />
      {!head && <>
        {neck === 'round' && <L w={2.4} l={f2} d="M-6 19.4Q.6 27.4 7.6 19.4" />}{neck === 'round' && <L d="M-7.4 19.8Q.6 29.6 9 19.8" />}
        {neck === 'v' && <><X d="M-6.4 18.4L1 35L8.4 18.4L5.8 17.4Q.6 25 -4.4 17.4Z" f={skin} /><X d="M-6.4 18L-10.6 20.6L1 40L12.4 20.6L8 18L1 34Z" f={f2} /></>}
        {neck === 'shirt' && <><X d="M-6 18.4L.8 27L-5.6 33L-11.6 22ZM7.4 18.4L.8 27L7.6 33L13.6 22Z" f="w" /></>}
        {neck === 'ruff' && <><X d={`${cloud(0.6, 20, 17, 5.6, 16)}Z`} f="w" /><L w={0.7} d="M-14 20L-8 19M-9 23.6L-4.6 20.6M-2 25L-.6 21M5 24.8L3.4 20.8M11 23L6.6 20.2M15.4 20L9.4 18.8" /></>}
        {neck === 'lace' && <><X d={`M-9 18Q.6 28 10.6 18L16 24${cloud(0.8, 24, 15, 11, 9, 92, 268)}Z`} f="w" p="dk" /></>}
        {neck === 'robe' && <><X d="M-8 18.6Q-4 30 -4.6 48H6.6Q6 30 9.6 18.6L13 21Q10 34 12 48H-10.6Q-8.6 32 -12 21Z" f={f2} /></>}
        {neck === 'fur' && <><X d="M-10 18Q0 34 11.6 18Q20 20 20 27Q10 38 1 38Q-10 38 -19 27Q-18 20 -10 18Z" f="w" /><L w={1.3} d="M-14 24L-13 27M-8 29L-8 32M0 32L0 35M8 29L9 32M14 23.6L15.4 26.6" /></>}
        {neck === 'roll' && <X d="M-7.4 14Q.6 20 8.8 13.6L10 21Q.6 28.6 -8.6 21Z" f={f2 === 'w' ? f : f2} p={p} />}
        {neck === 'hood' && <><L w={1.3} d="M-9 19Q.6 32 11 19" /><L w={1.6} l="w" d="M-3 26V36M4.6 26V34" /></>}
        {over}
      </>}
      {tilt ? <A r={tilt}><Head face={face} hat={hat} /></A> : <Head face={face} hat={hat} />}
      {children}
    </>
  );
}

/* ── The Vernets, who play cards on rainy Sundays ─────────────────────────── */

export type Who = 'odette' | 'bruno' | 'nadia' | 'sami';
/** The sash of a French mayor: blue, white, red. */
export const Sash = () => <><X d="M-24 26L-17 22.6L24 46V48H12Z" f="w" /><F d="M-24 26L-21.6 24.8L16.4 48H12Z" f="r" /><F d="M-19.4 23.8L-17 22.6L24 46V48H20.6Z" f="b" /><L d="M-24 26L-17 22.6L24 46M-24 26L12 48" /></>;
/** The headphones that Sami never takes off. */
const Cans = () => <><L w={2.6} d="M-9 16Q0 26 11 16" /><X d="M-13.6 12.6Q-8.6 11 -7.4 15.6Q-7 20.6 -11 21.6Q-15 20 -13.6 12.6ZM14.8 12.4Q9.6 11 8.8 15.6Q8.6 20.6 12.6 21.4Q16.6 19.6 14.8 12.4Z" f="r" /></>;
export const VERNET: Record<Who, PersonProps> = {
  odette: { face: { skin: 's1', hair: 'sl', do: 'bun', glasses: 'round', ear: 'pearl', old: true, mouth: 'smirk', eyes: 'side' }, top: { f: 'b', p: 'ch', neck: 'lace' } },
  bruno: { face: { skin: 's2', hair: 'k', do: 'thin', beard: 'moustache', mouth: 'flat' }, top: { f: 'k', p: undefined, neck: 'shirt', over: <Sash /> } },
  nadia: { face: { skin: 's3', hair: 'k', do: 'cloud', ear: 'ring', mouth: 'smile' }, top: { f: 'y', p: undefined, neck: 'v', f2: 'yd' } },
  sami: { face: { skin: 's3', hair: 'k', do: 'curls', mouth: 'flat' }, top: { f: 'g', neck: 'hood', over: <Cans /> } },
};
/** One of them, with another look on the face. */
export function Vernet({ who, tilt, head, children, ...look }: { who: Who; tilt?: number; head?: boolean; children?: ReactNode } & Partial<Face>) {
  const p = VERNET[who];
  return <Person {...p} face={{ ...p.face, ...look }} tilt={tilt} head={head}>{children}</Person>;
}
export const Portrait = ({ who, ...look }: { who: Who } & Partial<Face>) => <svg viewBox="-24 -31 49 62" className="hm-portrait" aria-hidden="true"><g strokeLinecap="round" strokeLinejoin="round"><Vernet who={who} {...look} /></g></svg>;

/** Two halves, head to foot: a court card. It takes the whole height of the card (100 by 130, the middle at 0 0), and the word stands beside the head. `band`: the ink of the ribbon between the two halves. */
export function Court({ y = -34, s = 1.12, x = 9, band = 'y', ...p }: PersonProps & { y?: number; s?: number; x?: number; band?: string }) {
  // (The clip is in the same picture: from another page that is not shown, it would hide everything.)
  const id = `hm${useId().replace(/:/g, '')}`, half = <g clipPath={`url(#${id})`}><A x={x} y={y} s={s}><Person {...p} /></A></g>;
  return <><clipPath id={id}><path d="M-50 -70H50V-9L-50 9Z" /></clipPath>{half}<g transform="rotate(180)">{half}</g><X d="M-50 6.6L50 -11.4V-6.6L-50 11.4Z" f={band} /><L w={0.8} d="M-50 9L50 -9" dash="2 2.4" /></>;
}
