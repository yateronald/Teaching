// The signs of the book. Their shape says what they are: a triangle warns, a red ring
// forbids, a blue disc obliges, a blue square informs, a yellow panel shows the other way.
import type { ReactNode } from 'react';
import { C } from './ink';

export type Kind = 'danger' | 'ban' | 'must' | 'info' | 'bis' | 'stop' | 'end' | 'noway';
const TRI = 'M0 -37L42 35H-42Z';

/** The bare board, 100 by 100 round 0 0. */
export function Board({ k, children }: { k: Kind; children?: ReactNode }) {
  switch (k) {
    case 'danger': return <g><path d={TRI} fill="#fff" stroke="#fff" strokeWidth="17" strokeLinejoin="round" /><path d={TRI} fill={C.red} stroke={C.red} strokeWidth="14" strokeLinejoin="round" /><path d="M0 -26L31.500 28H-31.500Z" fill="#fff" stroke="#fff" strokeWidth="5" strokeLinejoin="round" /><g transform="translate(0 11)">{children}</g></g>;
    case 'ban': return <g><circle r="49.500" fill="#fff" /><circle r="47.500" fill={C.red} /><circle r="35" fill="#fff" />{children}</g>;
    case 'noway': return <g><circle r="49.500" fill="#fff" /><circle r="47.500" fill={C.red} /><path d="M-32 -8H32V8H-32Z" fill="#fff" />{children}</g>;
    case 'must': return <g><circle r="49.500" fill="#fff" /><circle r="47.500" fill={C.blue} /><circle r="43" fill="none" stroke="#fff" strokeWidth="2.400" />{children}</g>;
    case 'end': return <g><circle r="49.500" fill={C.ink} /><circle r="46.500" fill="#fff" /><path d="M-38 27L27 -38L31 -35L-35 31ZM-32 33L33 -32L37 -28L-28 37Z" fill={C.ink} />{children}</g>;
    case 'info': return <g><rect x="-48" y="-48" width="96" height="96" rx="10" fill="#fff" /><rect x="-46" y="-46" width="92" height="92" rx="8.500" fill={C.blue} /><rect x="-41.500" y="-41.500" width="83" height="83" rx="5" fill="none" stroke="#fff" strokeWidth="2.400" />{children}</g>;
    case 'bis': return <g><rect x="-48" y="-33" width="96" height="66" rx="9" fill={C.ink} /><rect x="-46" y="-31" width="92" height="62" rx="7.500" fill={C.yellow} /><rect x="-41.500" y="-26.500" width="83" height="53" rx="4.500" fill="none" stroke={C.ink} strokeWidth="2.400" />{children}</g>;
    case 'stop': return <g><path d="M-20.500 -49.500H20.500L49.500 -20.500V20.500L20.500 49.500H-20.500L-49.500 20.500V-20.500Z" fill="#fff" /><path d="M-19.500 -47H19.500L47 -19.500V19.500L19.500 47H-19.500L-47 19.500V-19.500Z" fill={C.red} /><path d="M-18 -43H18L43 -18V18L18 43H-18L-43 18V-18Z" fill="none" stroke="#fff" strokeWidth="2" />{children}</g>;
  }
}
/** A word on a sign: as large as `w` lets it be. */
export const Word = ({ children, x = 0, y = 0, w, size = 30, fill = C.ink }: { children: string; x?: number; y?: number; w?: number; size?: number; fill?: string }) => {
  const wide = children.length * size * 0.6, s = w && wide > w ? size * w / wide : size;
  return <text x={x} y={y + s * 0.36} fontSize={s} textAnchor="middle" className="cg-sign-t" fill={fill}>{children}</text>;
};

/** The road that opens in two, in three… as it is painted on a sign: thick, plain, with its arrow heads. */
const head = (x: number, y: number, a: number, s = 1) => `translate(${x} ${y}) rotate(${a}) scale(${s})`;
const Tip = ({ x, y, a = 0, s = 1, fill = C.ink }: { x: number; y: number; a?: number; s?: number; fill?: string }) => <path d="M0 -13L11 3H-11Z" transform={head(x, y, a, s)} fill={fill} />;
const line = (d: string, stroke: string = C.ink, w = 8) => <path d={d} fill="none" stroke={stroke} strokeWidth={w} />;

/** What is drawn on the boards. For a triangle, it stays in 44 by 36; elsewhere in 60 by 60. */
export const PICS: Record<string, () => ReactNode> = {
  bang: () => <g fill={C.ink}><path d="M-6 -23H6L3.500 4H-3.500Z" /><circle cy="12.500" r="5" /></g>,
  /** 1. C’est or il est: two ways, and the same car. */
  deux: () => <g>{line('M0 17V9L-10 0V-5M0 17V9L10 0V-5', C.ink, 6)}<Tip x={-10} y={-6} s={0.62} /><Tip x={10} y={-6} s={0.62} /></g>,
  /** 2. The pump. */
  pompe: () => <g><path d="M-24 29V-22Q-24 -29 -17 -29H5Q12 -29 12 -22V29H17V34H-29V29Z" fill="#fff" /><path d="M-18 -23H6V-8H-18Z" fill={C.blue} /><path d="M12 -4H17Q21 -4 21 1V17Q21 22 25 22Q29 22 29 17V-10L20 -19" fill="none" stroke="#fff" strokeWidth="4.500" strokeLinejoin="round" /><Word x={-6} y={8} size={15} fill={C.blue}>du</Word></g>,
  /** 3. The roundabout. */
  giratoire: () => <g>{[0, 120, 240].map(a => <g key={a} transform={`rotate(${a})`}><path d="M-22 -12A25 25 0 0 1 14 -20.700" fill="none" stroke="#fff" strokeWidth="8.500" /><path d="M0 -13L12 4H-12Z" transform="translate(16.500 -18.500) rotate(121)" fill="#fff" /></g>)}</g>,
  /** 4. The road makes a Y. */
  y: () => <g>{line('M0 17V4L-10.500 -11M0 17V4L10.500 -11', C.ink, 8)}</g>,
  /** 5. Two sentences, one hitch. */
  attelage: () => <g><path d="M-37 -13H-9V13H-37Z" fill="#fff" /><path d="M9 -13H37V13H9Z" fill="#fff" /><path d="M-9 3H9V8H-9Z" fill="#fff" /><circle r="4.600" cy="5.500" fill={C.yellow} /><g fill="#fff"><circle cx="-29" cy="17" r="5" /><circle cx="-16" cy="17" r="5" /><circle cx="23" cy="17" r="5" /></g></g>,
  /** 6. The clock of the level crossing. */
  heure: () => <g><circle r="17.500" cy="0" fill="none" stroke={C.ink} strokeWidth="6" /><path d="M0 -10V1L7.500 6" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>,
  /** 7. The signpost. */
  poteau: () => <g fill="#fff"><path d="M-3.500 -34H3.500V36H-3.500Z" /><path d="M-8 -28H22L31 -20.500L22 -13H-8ZM8 -7H-22L-31 .5L-22 8H8ZM-8 14H16L25 21.500L16 29H-8Z" stroke={C.blue} strokeWidth="2" /></g>,
  /** 8. The hairpin. */
  epingle: () => <g><path d="M-14 18V8Q-14 2 -7 2H6Q13 2 13 -4T6 -10H1" fill="none" stroke={C.ink} strokeWidth="7.500" /><Tip x={-3} y={-10} a={-90} s={0.76} /></g>,
  /** 10. Fog. */
  brume: () => <g fill="none" stroke={C.ink} strokeWidth="5.500" strokeLinecap="round"><path d="M-9 -10Q-4.500 -14 0 -10T9 -10" /><path d="M-15 1Q-10 -3 -5 1T5 1T15 1" /><path d="M-21 12Q-15.750 8 -10.500 12T0 12T10.500 12T21 12" /></g>,
  /** 11. Parking. */
  p: () => <Word size={74} y={1} fill="#fff">P</Word>,
  /** 12. If. */
  si: () => <g><Word size={33} y={-1}>si</Word><path d="M-27 24L24 -27" stroke={C.red} strokeWidth="8" /></g>,
  i: () => <g fill="#fff"><circle cy="-23" r="7" /><path d="M-11 -10H6V20H12V28H-12V20H-6V-2H-11Z" /></g>,
  tasse: () => <g fill="none" stroke={C.ink} strokeWidth="4.600" strokeLinejoin="round"><path d="M-17 -7H11V5Q11 15 1 15H-7Q-17 15 -17 5Z" fill="#fff" /><path d="M11 -3H16Q20 -3 20 1.500T16 6H11" /><path d="M-9 -20Q-5 -16 -9 -12M2 -20Q6 -16 2 -12" strokeLinecap="round" /></g>,
  tout: () => <path d="M0 -30L20 -6H8V30H-8V-6H-20Z" fill="#fff" />,
  droite: () => <path d="M30 0L6 -20V-8H-30V8H6V20Z" fill="#fff" />,
  oreille: () => <g fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round"><path d="M-12 -4Q-13 -24 4 -24T20 -7Q20 3 11 9T4 22Q-2 27 -8 21" /><path d="M-2 -5Q-1 -13 5 -13T10 -6Q9 0 3 3" /></g>,
};

/** A sign alone. `word`: what is written on it, when nothing is drawn. */
export function Sign({ k, pic, word, className = '' }: { k: Kind; pic?: string; word?: string; className?: string }) {
  const Pic = pic ? PICS[pic] : undefined, room = { danger: 40, ban: 62, must: 76, info: 74, bis: 76, stop: 78, end: 60, noway: 0 }[k];
  return (
    <svg viewBox={k === 'bis' ? '-50 -35 100 70' : '-51 -51 102 102'} className={`cg-sign ${className}`} aria-hidden="true">
      <Board k={k}>{Pic ? <Pic /> : word ? <Word w={room} size={k === 'danger' ? 24 : 32} y={k === 'danger' ? 3 : 0} fill={k === 'must' || k === 'info' || k === 'stop' ? '#fff' : C.ink}>{word}</Word> : null}</Board>
    </svg>
  );
}
/** The sign of each chapter: its board, and what is on it. */
export const OF: Record<string, { k: Kind; pic?: string }> = {
  'cest-il-est': { k: 'danger', pic: 'deux' }, articles: { k: 'info', pic: 'pompe' }, pronoms: { k: 'must', pic: 'giratoire' }, 'y-en': { k: 'danger', pic: 'y' },
  relatifs: { k: 'info', pic: 'attelage' }, temps: { k: 'danger', pic: 'heure' }, lieux: { k: 'info', pic: 'poteau' }, accord: { k: 'danger', pic: 'epingle' },
  negation: { k: 'noway' }, subjonctif: { k: 'danger', pic: 'brume' }, adjectif: { k: 'info', pic: 'p' }, rapporter: { k: 'ban', pic: 'si' }, examen: { k: 'end' },
};
export const Own = ({ id, className }: { id: string; className?: string }) => <Sign {...OF[id]} className={className} />;
/** On its post, the foot at 0 0; the board is 100 wide when s = 1. */
export function Posted({ id, k, pic, x = 0, y = 0, s = 1, h = 120, turn = 0 }: { id?: string; k?: Kind; pic?: string; x?: number; y?: number; s?: number; h?: number; turn?: number }) {
  const it = id ? OF[id] : { k: k!, pic }, Pic = it.pic ? PICS[it.pic] : undefined;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${turn})`}>
      <path d={`M-4 0V${-h}H4V0Z`} fill="#9aa0a8" /><path d={`M1 0V${-h}H4V0Z`} fill="#747a84" />
      <g transform={`translate(0 ${-h - 34})`}><Board k={it.k}>{Pic ? <Pic /> : null}</Board></g>
    </g>
  );
}
