// The glass: pure colour hurts, clear water says nothing. One adds water or colour until it is right.
import { useId } from 'react';
import { useNav } from '../../inside/nav';
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { tone } from '../art/people';
import { cx, Fr, Rounded, voiceOf } from '../ui';
import { Face } from '../views/scene';
import type { Play } from './play';

const TONES = [8, 6, 4, 2];
/** The glass, `at` steps of water in it. */
function Glass({ at, still }: { at: number; still: boolean }) {
  const top = 118 - at * 24, t = TONES[at], clip = useId();
  return (
    <svg viewBox="0 0 120 170" className={cx('nu-glass', still && 'is-still')} aria-hidden="true">
      <ellipse cx="60" cy="160" rx="46" ry="6" fill={tone(3)} />
      <path d="M18 14L28 152Q29 159 38 159H82Q91 159 92 152L102 14Z" fill="#fff" opacity=".75" />
      <clipPath id={clip}><path d="M20 16L30 151Q31 157 38 157H82Q89 157 90 151L100 16Z" /></clipPath><g clipPath={`url(#${clip})`}><rect className="nu-glass-in" x="10" y="0" width="100" height="160" fill={tone(t)} style={{ transform: `translateY(${top - 14}px)` }} /><rect className="nu-glass-in" x="10" y="0" width="30" height="160" fill={tone(Math.min(9, t + 1))} style={{ transform: `translateY(${top - 14}px)` }} /></g>
      <path d="M18 14L28 152Q29 159 38 159H82Q91 159 92 152L102 14" fill="none" stroke={tone(5)} strokeWidth="2.500" /><ellipse cx="60" cy="14" rx="42" ry="5" fill="none" stroke={tone(5)} strokeWidth="2.500" /><path d="M84 30L78 132" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".8" />
    </svg>
  );
}
export function Verre(given: Given) {
  const { id, title, how, total, data: d } = given.data as Play<'verre'>, { reduced } = useNav();
  const g = useRounds(id, total), r = d.rounds[Math.min(g.at, total - 1)];
  const [draft, setAt] = useDraft(`${id}/at`, '0'), at = g.won ? r.ok : Number(draft), tried = g.bad.includes(String(at));
  const speak = () => { if (at === r.ok) void g.win(voiceOf(r), () => setAt('0')); else g.miss(at); };
  const after = <ul className="nu-solved is-one">{d.rounds.map(q => <li key={q.fr} className={`nu-k${TONES[q.ok] - 1}`}><b lang="fr">{typo(q.steps[q.ok][0])}</b><small>{typo(q.steps[q.ok][1])}</small></li>)}</ul>;
  return (
    <Rounded g={g} c={d.c} title={title} how={how} className="nu-verre" after={after}>
      <div className="nu-order"><Face who={r.who} mood={g.won ? 'smile' : 'calm'} /><p><Rich text={r.ask} /></p></div>
      <div className="nu-dose">
        <Glass at={at} still={reduced} />
        <div><p className="nu-big" lang="fr">{typo(r.steps[at][0])}</p><p className="nu-soft">{typo(r.steps[at][1])}</p>
          <div className="nu-dose-go"><button type="button" className="nu-btn is-plain" disabled={g.won || at === 3} onClick={() => setAt(String(at + 1))}>Add water</button><button type="button" className="nu-btn is-plain" disabled={g.won || at === 0} onClick={() => setAt(String(at - 1))}>Add colour</button></div>
        </div>
      </div>
      <div className="nu-because" role="status">{g.won ? <><Fr s={r} /><p>{r.why}</p></> : tried ? (at < r.ok ? 'Too strong: this would hurt. Add water.' : 'Too much water: the message is lost. Add colour.') : 'Read the sentence. Is it right for this person?'}</div>
      <button type="button" className="nu-btn" disabled={g.won || tried} onClick={speak}>Say it</button>
    </Rounded>
  );
}
