// 4. A sentence is turned into its contrary, one word after the other, and the sky turns with it.
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { At, O, P, Pic, R, seeded } from '../art/kit';
import type { Twin } from '../types';
import { cx, GameFrame } from '../ui';
import type { Play } from '.';
import { Options, Tell } from './parts';

/** A piece of the sentence. `at`: the round that turns it. A piece can turn with its neighbour (`with`). */
type Piece = string | { a: string; b: string; at?: number; with?: number };
interface Data { lines: { parts: Piece[]; en: string }[]; rounds: { options: string[]; ok: number; no: string; say: Twin }[] }
const STARS = (() => { const r = seeded(31); return Array.from({ length: 34 }, () => [(r() * 2 - 1) * 190, 20 + r() * 170, 0.8 + r() * 1.2]); })();

/** The wheel of the sky: half day, half night. `turn`: from 0 to 1. */
const Sky = ({ turn }: { turn: number }) => (
  <Pic view="0 0 300 130">
    <g className="jn-g-wheel" style={{ transform: `rotate(${turn * 180}deg)` }}>
      <P d="M-240 0A240 240 0 0 1 240 0Z" f="#ffe9a6" /><P d="M-240 0A240 240 0 0 0 240 0Z" f="d" />
      <O y={-92} r={24} f="y" /><O y={92} r={20} f="#fff" /><O x={9} y={86} r={18} f="d" />{STARS.map(([x, y, r], i) => <O key={i} x={+x.toFixed(1)} y={+y.toFixed(1)} r={+r.toFixed(1)} f="#fff" />)}
    </g>
    <At y={118}><P d="M0 12V-8H24V-22L36 -32L48 -22V-8H70V-14H96V-26H100V-34H108V-26H112V-10H140V-20L152 -30L164 -20V-6H190V-18H214V-10H232V-36L240 -46L248 -36V-10H270V-16H300V12Z" f="t" />{[[33, -18], [42, -18], [103, -18], [149, -14], [156, -14], [200, -12], [240, -28], [282, -10]].map(([x, y]) => <R key={x} x={x} y={y} w={4} h={5} f={turn > 0.6 ? 'y' : 'w'} />)}</At>
  </Pic>
);

export function Tourne({ ex }: { ex: Play }) {
  const { lines, rounds } = ex.data as Data, g = useRounds(ex.id, ex.total);
  const i = Math.min(g.at, rounds.length - 1), k = Math.floor(i / 3), done = (i % 3) + (g.won ? 1 : 0), r = rounds[i], line = lines[k];
  const words = (l: Data['lines'][number], n: number, now: number) => l.parts.map((x, j) => {
    if (typeof x === 'string') return <span key={j}>{typo(x)}</span>;
    const own = x.at ?? x.with ?? 0, turned = own < n;
    return <span key={j} className={cx(x.at !== undefined && 'is-word', turned && 'is-turned', x.at === now && !turned && 'is-now')}>{typo(turned ? x.b : x.a)}</span>;
  });
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="jn-g-turn" after={<><div className="jn-g-wide"><Sky turn={1} /></div>{lines.map(l => <p key={l.en} className="jn-g-turned" lang="fr">{words(l, 3, -1)}</p>)}</>}>
      <div className="jn-g-wide"><Sky turn={done / 3} /></div>
      <p className="jn-g-sentence" lang="fr">{words(line, done, done)}</p>
      <Options g={g} list={r.options} ok={r.ok} win={r.say} label="The contrary of the yellow word" />
      <Tell text={g.won && done === 3 ? line.en : g.bad.length && !g.won ? r.no : `Sentence ${k + 1} of ${lines.length}`} />
    </GameFrame>
  );
}
