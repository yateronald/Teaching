// The evening post: letters in English, a rack with French labels.
import { useRounds } from '../../inside/rounds';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import type { LetterRound } from '../types';
import { cx, GameFrame } from '../ui';
import { Tell } from './unmask';

type Play = Extract<Exercise, { kind: 'play' }>;
const Envelope = ({ n = 0 }: { n?: number }) => <svg viewBox="0 0 60 42" aria-hidden="true"><path d="M2 4H58V40H2Z" fill="#000" opacity=".3" /><path d="M2 2H58V38H2Z" fill={['#fff3df', '#ffc8cf', '#b5efe0'][n % 3]} /><path d="M2 2L30 23L58 2" fill="none" stroke="#6b4a14" strokeWidth="1.600" /><circle cx="30" cy="23" r="5" fill="#ef3e7f" /></svg>;
export function Courrier({ data }: Given) {
  const ex = data as Play, { rounds, labels } = ex.data as { rounds: LetterRound[]; labels: string[] };
  const g = useRounds(ex.id, rounds.length), r = rounds[Math.min(g.at, rounds.length - 1)], last = rounds[g.at - 1], done = rounds.slice(0, g.at + (g.won ? 1 : 0)).map(x => x.ok);
  return (
    <GameFrame g={g} of={ex.id} title={ex.title} how={ex.how} bravo="Le courrier est trié !" className="mq-post" after={<ul className="mq-post-all">{rounds.map(x => <li key={x.ok}><b lang="fr">{typo(labels[x.ok])}</b><span>{x.en}</span></li>)}</ul>}>
      <p className={cx('mq-post-letter', g.won && 'is-won')} key={g.at} aria-live="polite"><span>{r.en}</span></p>
      <div className="mq-post-rack" role="group" aria-label="The pigeonholes">
        {labels.map((l, i) => { const full = done.indexOf(i); return (
          <button key={l} type="button" aria-disabled={full >= 0 || undefined} className={cx(full >= 0 && 'is-full', g.won && i === r.ok && 'is-won', g.bad.includes(String(i)) && 'is-bad')} onClick={() => { if (full < 0 || (i === r.ok && !g.won)) { if (i === r.ok) g.win({ fr: labels[i] }); else g.miss(i); } }}>
            <i>{full >= 0 && <Envelope n={full} />}</i><b lang="fr">{typo(l)}</b>
          </button>
        ); })}
      </div>
      <Tell bad={!g.won && g.bad.length > 0} text={g.won ? r.why : g.bad.length ? `Not in that one: *${labels[Number(g.bad[g.bad.length - 1])]}* only looks like it. Read the letter again.` : last ? last.why : 'Read the letter, then touch the label.'} />
    </GameFrame>
  );
}
