// 7. A rope with three knots: only one of them can be undone.
import { useRounds } from '../../inside/rounds';
import type { Twin } from '../types';
import { cx, GameFrame, wordOf } from '../ui';
import type { Play } from '.';
import { Tell } from './parts';

interface Data { rounds: { options: string[]; no: string[]; ok: number; root: string; en: string; enNo: string; say: Twin }[] }
/** A piece of rope: in a knot, pulled tight, or free. */
const ROPE = { knot: 'M-34 26H36C58 26 66 20 62 11S42 3 39 14S42 46 54 47S68 34 58 27', tight: 'M-34 26H40C54 26 60 22 57 16S45 12 44 19S46 38 53 38S61 32 57 27', free: 'M-34 26H0C20 26 28 17 50 24S82 26 100 26H134' };
const Rope = ({ d }: { d: keyof typeof ROPE }) => {
  const line = ROPE[d] + (d === 'free' ? '' : 'Q62 26 70 26H134');
  return <svg viewBox="0 0 100 54" aria-hidden="true" className={`is-${d}`}><g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={line} stroke="#10163a" strokeWidth="10.4" /><path d={line} stroke="var(--sun)" strokeWidth="7.4" /><path d={line} stroke="#c98a10" strokeWidth="7.4" strokeDasharray="1.6 5" strokeLinecap="butt" /></g></svg>;
};

export function Corde({ ex }: { ex: Play }) {
  const { rounds } = ex.data as Data, g = useRounds(ex.id, ex.total), r = rounds[Math.min(g.at, rounds.length - 1)], bad = g.bad.length ? Number(g.bad[g.bad.length - 1]) : -1;
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="jn-g-rope" after={<ul className="jn-g-made" lang="fr">{rounds.map(x => <li key={x.root}><span>{x.root}</span><b>{x.options[x.ok]}</b></li>)}</ul>}>
      <div className="jn-g-options jn-g-knots" role="group" aria-label="Three knots">
        {r.options.map((o, i) => {
          const wrong = g.bad.includes(String(i)), won = g.won && i === r.ok;
          return <button key={o} type="button" lang="fr" className={cx(wrong && 'is-bad', won && 'is-won')} onClick={() => (i === r.ok ? g.win(wordOf(r.say)) : g.miss(i))}><Rope d={won ? 'free' : wrong ? 'tight' : 'knot'} /><span>{won ? <><s>{o.slice(0, o.length - r.root.length)}</s>{r.root}</> : o}</span></button>;
        })}
      </div>
      <p className="jn-g-loose">{g.won ? <><b lang="fr">{r.root}</b>, {r.en}; <b lang="fr">{r.options[r.ok]}</b>, {r.enNo}</> : ' '}</p>
      <Tell text={g.won ? 'It comes undone.' : bad >= 0 ? r.no[bad] : `Rope ${Math.min(g.at + 1, rounds.length)} of ${rounds.length}: which knot do you untie?`} />
    </GameFrame>
  );
}
