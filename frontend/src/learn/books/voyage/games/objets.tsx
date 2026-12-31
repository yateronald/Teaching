// Chapter 9: the shelves of the lost property office. Sixteen things, four families that look alike.
import type { ReactNode } from 'react';
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { dark as D, P } from '../art/ink';
import type { Voice } from '../../../types';
import type { Who } from '../art/people';
import type { Said } from '../types';
import { cx, Rounded } from '../ui';
import { Ask } from './ask';

type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
interface Data { rounds: (Said & { who: Who; ok: number; word: string; /** Who says the word, when it is not Maya. */ by?: Voice })[] }

const Umbrella = ({ c, dots }: { c: string; dots?: boolean }) => <><path d="M0 -28V22Q0 30 -7 29T-13 22" fill="none" stroke={P.woodD} strokeWidth="3.600" strokeLinecap="round" /><path d="M-31 4Q-30 -26 0 -27Q30 -26 31 4Q23 -4 15.500 3Q8 -4 0 3Q-8 -4 -15.500 3Q-23 -4 -31 4Z" fill={c} /><path d="M-31 4Q-30 -26 0 -27Q-14 -18 -15.500 3Q-23 -4 -31 4Z" fill={D(c)} />{dots && <path d="M-22 -8h.1M-12 -17h.1M-5 -6h.1M5 -18h.1M12 -5h.1M20 -13h.1M24 -4h.1M-14 -4h.1" stroke="#fff" strokeWidth="5" strokeLinecap="round" />}</>;
const Wallet = ({ c, button }: { c: string; button?: boolean }) => <><path d="M-28 -18H28V20H-28Z" fill={c} /><path d="M-28 -18H-16V20H-28Z" fill={D(c)} /><path d="M-24 14H24" stroke={D(c, 0.4)} strokeWidth="2" strokeDasharray="4 3" />{button && <><path d="M8 -6H30V9H8Q3 9 3 1.500T8 -6Z" fill={D(c, 0.3)} /><circle cx="12" cy="1.500" r="4" fill={P.sun} /></>}</>;
const Straw = ({ ribbon }: { ribbon: string }) => <><path d="M-34 10Q-16 0 0 0T34 10Q18 20 0 19T-34 10Z" fill={P.cream} /><path d="M-18 8Q-20 -20 -8 -22Q0 -17 8 -22Q20 -20 18 8Q0 15 -18 8Z" fill={P.sand} /><path d="M-18 8Q-20 -20 -8 -22Q-10 -4 -7 11Z" fill={D(P.sand, 0.14)} /><path d="M-18.500 -2Q0 6 18.500 -2L18 8Q0 15 -18 8Z" fill={ribbon} /></>;
const Wool = () => <><circle cy="-23" r="7" fill={P.white} /><path d="M-22 10Q-24 -20 0 -20T22 10Z" fill={P.sea} /><path d="M-22 10Q-24 -20 -4 -20Q-14 -8 -12 10Z" fill={D(P.sea)} /><path d="M-25 8H25V20H-25Z" fill={P.white} /></>;
const Scarf = ({ c, bands }: { c: string; bands?: boolean }) => <><path d="M-22 -26H22V-12Q0 -4 -22 -12Z" fill={c} /><path d="M-22 -12Q-12 -8 -2 -8V22H-18Z" fill={c} /><path d="M4 -8Q14 -8 22 -12L18 26H4Z" fill={D(c)} />{bands && <path d="M-20 -1H-2M-19 7H-2M-18.500 15H-2M4 3H20.500M4 11H20M4 19H19" stroke={P.white} strokeWidth="3.400" />}<path d="M-16 22V28M-11 22V28M-6 22V28M7 26V32M12 26V32M16 26V32" stroke={c} strokeWidth="2.600" /></>;
const Key = ({ a, c }: { a: number; c: string }) => <g transform={`rotate(${a} 0 -8)`}><circle cy="1" r="6" fill={c} /><path d="M-2 5H2V26H-2ZM2 16H7V20H2ZM2 22H7V26H2Z" fill={c} /></g>;
const Keys = ({ three, tag }: { three?: boolean; tag: string }) => <><circle cy="-15" r="11" fill="none" stroke={P.slate} strokeWidth="3.600" />{three && <><Key a={34} c={P.stone} /><Key a={-34} c={P.stone} /></>}<Key a={0} c={P.wood} /><path d="M9 -28L28 -23L25 -11L6 -16Z" fill={tag} /></>;
const Glove = ({ x = 0 }: { x?: number }) => <g transform={`translate(${x} 0)`}><path d="M-13 -2Q-16 -12 -11 -12Q-8 -12 -7 -6V-20Q-7 -24 -4 -24T-1 -20V-24Q0 -27 2.500 -27T5 -24V-22Q6 -24 8 -24T11 -21V6L9 18H-7L-9 8Z" fill={P.navy} /><path d="M-8 16H10V26H-8Z" fill={P.sun} /></g>;
const Phone = ({ broken }: { broken?: boolean }) => <><path d="M-15 -28H15Q18 -28 18 -25V25Q18 28 15 28H-15Q-18 28 -18 25V-25Q-18 -28 -15 -28Z" fill={P.ink} /><path d="M-14.500 -22H14.500V20H-14.500Z" fill={P.lagoon} />{broken ? <path d="M2 -22L-3 -8L-14.500 -4M-3 -8L5 1L14.500 -6M5 1L-2 9L-7 20M-2 9L14.500 14" stroke="#fff" strokeWidth="2.200" fill="none" /> : <path d="M-14.500 -22H4L-14.500 10Z" fill={P.ice} />}</>;

const SHELVES: ReactNode[] = [
  <Umbrella key={0} c={P.ink} />, <Umbrella key={1} c={P.red} />, <Umbrella key={2} c={P.red} dots />, <Wallet key={3} c="#2f3946" />,
  <Wallet key={4} c={P.wood} />, <Wallet key={5} c={P.wood} button />, <Straw key={6} ribbon={P.ink} />, <Straw key={7} ribbon={P.red} />,
  <Wool key={8} />, <Scarf key={9} c={P.leaf} bands />, <Scarf key={10} c={P.leaf} />, <Keys key={11} three tag={P.sun} />,
  <Keys key={12} tag={P.sun} />, <Glove key={13} />, <Phone key={14} />, <Phone key={15} broken />,
];
/** Where they stand: the things that look alike are not side by side. */
const PLACE = [4, 12, 1, 6, 9, 3, 15, 0, 10, 7, 14, 2, 11, 5, 8, 13];

export function Objets({ data }: Given) {
  const ex = data as Play<Data>, { rounds } = ex.data;
  const g = useRounds(ex.id, ex.total);
  const r = rounds[Math.min(g.at, ex.total - 1)], gone = new Set(rounds.slice(0, g.at + (g.won ? 1 : 0)).map(x => x.ok));
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="vy-lost" bravo="Tout est retrouvé !" after={<div className="vy-found">{rounds.map(x => <svg key={x.ok} viewBox="-34 -34 68 68" aria-hidden="true">{SHELVES[x.ok]}</svg>)}</div>}>
      <Ask who={r.who} line={r} g={g} word={r.word} />
      <div className="vy-shelves">{PLACE.map(id => {
        const out = gone.has(id), now = g.won && id === r.ok;
        return <button key={id} type="button" data-c={id} disabled={out} className={cx(out && 'is-gone', now && 'is-ok', g.bad.includes(String(id)) && 'is-bad')} aria-label={`Object ${PLACE.indexOf(id) + 1}`} onClick={() => { if (g.won) return; if (id === r.ok) g.win({ fr: r.word, v: r.by }); else g.miss(id); }}><svg viewBox="-34 -34 68 68" aria-hidden="true">{SHELVES[id]}</svg></button>;
      })}</div>
    </Rounded>
  );
}
