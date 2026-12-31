// Four birds on a branch: three have something in common, the fourth flies away.
import { useNav } from '../../inside/nav';
import { useRounds } from '../../inside/rounds';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { Bird } from '../art/oiseaux';
import { tone } from '../art/people';
import { At, Many, R } from '../art/things';
import { cx, Rounded, voiceOf } from '../ui';
import { asWord, Because } from './parts';
import { shuffled, type Play } from './play';

const X = [38, 113, 188, 263];
export function Intrus(given: Given) {
  const { id, title, how, total, data: d } = given.data as Play<'intrus'>, { reduced } = useNav();
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)], four = shuffled(r.words, `${id}${g.at}`), bad = g.bad.at(-1);
  const after = <ul className="nu-solved is-two">{d.rounds.map((q, i) => <li key={q.fr} className={`nu-k${[2, 3, 4, 5, 6, 7][i]}`}><b lang="fr">{typo(q.words[0][0])}</b><small>{q.words[0][1]}</small></li>)}</ul>;
  return (
    <Rounded g={g} c={d.c} title={title} how={how} className="nu-intrus" after={after}>
      <svg className="nu-branch" viewBox="0 0 300 118" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <g fill={tone(2)}><Many n={18} make={(a, b, c, i) => <circle key={i} cx={-10 + a * 320} cy={b * 60} r={6 + c * 14} />} /></g>
        <path d="M-10 100Q80 90 160 98T310 88V100Q230 108 160 108T-10 112Z" fill={tone(8)} /><g fill={tone(5)}>{[[8, 100, 40], [72, 95, -30], [150, 98, 34], [226, 99, -40], [292, 92, 30]].map(([x, y, a]) => <path key={x} d="M0 0Q-9 -9 0 -21Q9 -9 0 0Z" transform={`translate(${x} ${y}) rotate(${a})`} />)}</g>
        {four.map(([[w], k], i) => { const gone = g.won && k === 0; return <g key={`${g.at}${w}`} style={{ transform: `translate(${X[i] + (gone ? 14 : 0)}px, ${gone ? 74 : 95}px)`, transition: reduced ? undefined : 'transform .7s cubic-bezier(.2, .7, .3, 1)' }}><Bird t={gone ? 7 : 3 + (i % 2)} k={i} up={gone} /></g>; })}
        <At x={0} y={0}><R x={-10} y={117} w={320} h={2} t={2} /></At>
      </svg>
      <div className="nu-nest" role="group" aria-label="The four words">{four.map(([[w, e], k]) => <button key={w} type="button" className={cx('nu-pick', g.won && k === 0 && 'is-right', g.bad.includes(String(k)) && 'is-wrong')} disabled={g.won || g.bad.includes(String(k))} onClick={() => (k === 0 ? void g.win(voiceOf(r)) : g.miss(k))}><b lang="fr">{typo(w)}</b><small>{e}</small></button>)}</div>
      <Because g={g} said={r} why={r.why} hint="Which one is not like the others?" miss={<>{asWord(bad ? r.words[+bad][0] : '')} may stay on the branch. {r.hint}</>} />
    </Rounded>
  );
}
