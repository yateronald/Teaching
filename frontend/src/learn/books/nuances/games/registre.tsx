// The same message, three outfits: Basile dresses his sentence for the person in front of him.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { P, tone, type Look, type Pose } from '../art/people';
import { O, R } from '../art/things';
import type { Finish } from '../types';
import { cx, FINISH, Rounded, voiceOf } from '../ui';
import { Because } from './parts';
import { shuffled, type Play } from './play';

const DRESSED: Record<Finish, Partial<Look>> = { f: { wear: 'tee', top: 4, hat: 'cap', hatT: 7 }, c: { wear: 'shirt', top: 6 }, s: { wear: 'coat', top: 8, under: 0, bow: 8, hat: 'felt', hatT: 8, legs: 8 } };
const STANCE: Record<Finish, Pose> = { f: { near: [-6, 10], far: [130, 150] }, c: { near: [-6, 8], far: [40, 90] }, s: { lean: 9, near: [40, 100], far: [16, 30] } };
export function Registre(given: Given) {
  const { id, title, how, total, data: d } = given.data as Play<'registre'>;
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)], bad = g.bad.at(-1);
  const worn: Finish | null = g.won ? r.options[0][2] : bad ? r.options[+bad][2] : null, lower = r.options[0][2];
  const after = <ul className="nu-solved is-one">{d.rounds.map((q, i) => <li key={q.fr} className={`nu-k${[2, 3, 4, 5, 6, 7][i]} is-${q.options[0][2]}`}><b lang="fr">{typo(q.fr)}</b><small>{FINISH[q.options[0][2]][0]}</small></li>)}</ul>;
  return (
    <Rounded g={g} c={d.c} title={title} how={how} className="nu-registre" after={after}>
      <div className="nu-stage is-door">
        <svg viewBox="0 0 300 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <R x={-300} y={-80} w={900} h={280} t={3} /><circle cx="226" cy="40" r="86" fill={tone(2)} /><R x={-300} y={118} w={900} h={60} t={6} /><O x={104} y={122} rx={34} ry={4} t={7} /><O x={204} y={122} rx={34} ry={4} t={7} />
          <P who="basile" x={102} y={206} s={0.98} cut="waist" mood={g.won ? 'smile' : worn ? 'worry' : 'calm'} pose={worn ? STANCE[worn] : { near: [-6, 8], far: [10, 14] }} more={worn ? DRESSED[worn] : undefined} />
          <P who={r.who} x={206} y={206} s={0.98} flip sun={-1} cut="waist" mood={g.won ? 'smile' : worn ? (lower === 'f' ? 'joy' : 'cross') : 'calm'} pose={{ near: [-46, 28], far: [44, -30] }} />
          <R x={-300} y={118} w={900} h={60} t={6} />
        </svg>
      </div>
      <p className="nu-ask"><Rich text={r.ask} /></p>
      <div className="nu-coats" role="group" aria-label="Three sentences">{shuffled(r.options, `${id}${g.at}`).map(([[fr, en, f], k]) => (
        <button key={fr} type="button" className={cx('nu-pick', g.won && k === 0 && 'is-right', g.bad.includes(String(k)) && 'is-wrong')} disabled={g.won || g.bad.includes(String(k))} onClick={() => (k === 0 ? void g.win(voiceOf(r)) : g.miss(k))}><b lang="fr">{typo(fr)}</b><small>{en}</small>{(g.won || g.bad.includes(String(k))) && <i>{FINISH[f][0]}, {FINISH[f][1]}</i>}</button>
      ))}</div>
      <Because g={g} said={r} why={r.why} hint="What will Basile put on?" miss={worn === 's' ? 'Far too dressed up: one would think that he is joking. Try again.' : worn === 'f' ? 'He is in his T-shirt, and the other person is not amused. Try again.' : lower === 's' ? 'Correct, but not dressed enough for this. Try again.' : 'Correct, but a little stiff between friends. Try again.'} />
    </Rounded>
  );
}
