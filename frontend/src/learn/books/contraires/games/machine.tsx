// 6. A machine with four levers: a word goes in, its contrary comes out.
import { useRounds } from '../../inside/rounds';
import { typo } from '../../inside/typo';
import { At, L, O, Pic, R } from '../art/kit';
import type { Twin } from '../types';
import { cx, GameFrame, wordOf } from '../ui';
import type { Play } from '.';
import { Tell } from './parts';

const LEVERS = ['in-', 'im-', 'il-', 'ir-'];
interface Data { rounds: { word: string; en: string; ok: number; out: string; outEn: string; no: string; say: Twin }[] }
const Gear = ({ x, y, r, f, back }: { x: number; y: number; r: number; f: string; back?: boolean }) => (
  <At x={x} y={y}><g className={cx('jn-g-gear', back && 'is-back')}>{Array.from({ length: 8 }, (_, i) => <At key={i} r={i * 45}><R x={-r * 0.2} y={-r * 1.28} w={r * 0.4} h={r * 0.5} f={f} /></At>)}<O r={r} f={f} /><O r={r * 0.42} f="d" /></g></At>
);

export function Machine({ ex }: { ex: Play }) {
  const { rounds } = ex.data as Data, g = useRounds(ex.id, ex.total), r = rounds[Math.min(g.at, rounds.length - 1)], bad = g.bad.length ? LEVERS[Number(g.bad[g.bad.length - 1])] : '';
  return (
    <GameFrame g={g} title={ex.title} how={ex.how} className="jn-g-mach" after={<ul className="jn-g-made" lang="fr">{rounds.map(x => <li key={x.out}><span>{x.word}</span><b>{x.out}</b></li>)}</ul>}>
      <div className={cx('jn-g-mach-art', g.won && 'is-on')}>
        <Pic view="0 -22 300 152" at="xMidYMax slice">
          <R x={-40} y={112} w={380} h={18} f="d" />{[-20, 10, 40, 70, 230, 260, 290, 320].map(x => <O key={x} x={x} y={114} r={6} f="c" />)}<R x={-40} y={104} w={380} h={5} f="b" />
          <R x={92} y={26} w={116} h={96} r={5} f="t" /><R x={92} y={26} w={116} h={12} r={5} f="v" /><R x={84} y={66} w={14} h={42} f="d" /><R x={202} y={66} w={14} h={42} f="d" />
          <R x={108} y={46} w={84} h={48} r={4} f="d" /><Gear x={130} y={70} r={13} f="y" /><Gear x={162} y={70} r={15} f="u" back />
          <R x={118} y={4} w={9} h={24} f="v" /><O x={178} y={20} r={7} f={g.won ? 'y' : bad ? '#f1573a' : 'c'} />{g.won && <L d="M178 6V0M190 12l5 -5M166 12l-5 -5" s="y" w={3} />}{!!bad && !g.won && <><O x={122} y={-4} r={7} f="b" /><O x={132} y={-14} r={9} f="b" /></>}
        </Pic>
        <p className="jn-g-in" lang="fr">{typo(r.word)}</p>
        <p className={cx('jn-g-out', g.won && 'is-in')} lang="fr">{g.won ? r.out : bad && !g.won ? <s>{bad.replace('-', '') + r.word}</s> : '…'}</p>
      </div>
      <p className="jn-g-means"><span>{r.en}</span><span>{g.won ? r.outEn : ''}</span></p>
      <div className="jn-g-levers" role="group" aria-label="The four levers">
        {LEVERS.map((x, i) => <button key={x} type="button" lang="fr" className={cx(g.bad.includes(String(i)) && 'is-bad', g.won && i === r.ok && 'is-won')} onClick={() => (i === r.ok ? g.win(wordOf(r.say)) : g.miss(i))}><svg viewBox="0 0 30 34" aria-hidden="true"><rect x="7" y="26" width="16" height="7" rx="2" fill="#10163a" /><g className="jn-g-stem"><path d="M15 28V9" stroke="#7783b4" strokeWidth="3.6" strokeLinecap="round" /><circle cx="15" cy="7" r="6" fill="var(--sun)" stroke="#10163a" strokeWidth="1.6" /></g></svg><b>{x}</b></button>)}
      </div>
      <Tell text={g.won ? 'It works.' : bad ? r.no : `Word ${Math.min(g.at + 1, rounds.length)} of ${rounds.length}`} />
    </GameFrame>
  );
}
