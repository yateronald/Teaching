// The prompter: a stage direction, and the verb that fits it; the line is written as it is said.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { F, P, tone, type Mood } from '../art/people';
import { O, R } from '../art/things';
import { Rounded } from '../ui';
import { asWord, Because, Picks } from './parts';
import type { Play } from './play';

const MOOD: Mood[] = ['calm', 'hush', 'sad', 'talk', 'talk', 'shout'];
export function Volume(given: Given) {
  const { id, title, how, total, data: d } = given.data as Play<'volume'>;
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)], bad = g.bad.at(-1);
  const now = g.won ? r.options[0] : bad ? r.options[+bad] : null, size = now?.[2] ?? 0;
  const after = <ul className="nu-solved is-one">{d.rounds.map((q, i) => <li key={q.fr} className={`nu-k${[2, 3, 4, 5, 6, 7][i]}`}><b lang="fr">{typo(q.fr)}</b><small>{typo(q.en)}</small></li>)}</ul>;
  return (
    <Rounded g={g} c={d.c} title={title} how={how} className="nu-volume" after={after}>
      <div className="nu-stage">
        <svg viewBox="0 0 300 150" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
          <R x={-10} y={-60} w={900} h={260} t={9} /><F t={8} d="M40 -60L-20 140H140L90 -60Z" /><O x={60} y={138} rx={78} ry={12} t={6} />
          <P who={r.who} x={62} y={228} s={1.02} cut="waist" mood={MOOD[size]} pose={size === 5 ? { near: [-150, -168], far: [140, 156] } : size === 1 ? { lean: 5, near: [30, 140], far: [30, 100] } : { near: [-10, 40], far: [50, 90] }} />
          <R x={-10} y={132} w={900} h={40} t={7} /><F t={5} d="M-10 -60H14Q6 40 16 136H-10Z" /><path d="M2 -60Q-4 40 4 136" stroke={tone(6)} strokeWidth="3" fill="none" />
        </svg>
        <p lang="fr"><i>{typo(r.name)}{now ? ` ${typo(now[0])}` : ''}</i><b className={`is-v${size}`}>{typo(r.line)}</b></p>
      </div>
      <p className="nu-ask"><Rich text={r.ask} /></p>
      <Picks g={g} id={id} options={r.options.map(([a, b]) => [a, b])} said={r} name="The verbs" />
      <Because g={g} said={r} why={r.why} hint="Which verb gives this line its voice?" miss={<>With {asWord(bad ? r.options[+bad][0] : '')}, the line sounds like that. Is it what the stage direction asks?</>} />
    </Rounded>
  );
}
