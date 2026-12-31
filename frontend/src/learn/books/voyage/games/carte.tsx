// Chapter 12: a postcard that is written line by line; and then a white one, for the reader.
import { useRounds } from '../../inside/rounds';
import { Rich } from '../../inside/Text';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useNote } from '../../store';
import type { Who } from '../art/people';
import { MEMORY } from '../art/things12';
import type { Said } from '../types';
import { cx, Rounded } from '../ui';
import { Ask } from './ask';

type Play<T> = Omit<Extract<Exercise, { kind: 'play' }>, 'data'> & { data: T };
interface Data { rounds: (Said & { who: Who; ok: number; pick: [string, string][]; word: string })[] }
/** The ring and the waves that say that a stamp has been used. */
export const Postmark = ({ town, date }: { town: string; date: string }) => <svg className="vy-postmark" viewBox="0 0 120 56" aria-hidden="true"><g fill="none" stroke="#12263a" strokeWidth="1.800"><circle cx="28" cy="28" r="25" /><circle cx="28" cy="28" r="17" /><path d="M56 14q8 -6 16 0t16 0t16 0t14 -1M57 24q8 -6 16 0t16 0t16 0t14 -1M57 34q8 -6 16 0t16 0t16 0t14 -1M56 44q8 -6 16 0t16 0t16 0t14 -1" /></g><g fill="#12263a" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" textAnchor="middle"><text x="28" y="27" fontSize="7">{town}</text><text x="28" y="36" fontSize="8">{date}</text></g></svg>;

export function Carte({ data }: Given) {
  const ex = data as Play<Data>, { rounds } = ex.data;
  const g = useRounds(ex.id, ex.total);
  const [text, write] = useNote(`write:${ex.id}`);
  const r = rounds[Math.min(g.at, ex.total - 1)], last = g.bad[g.bad.length - 1];
  const line = (i: number) => (g.over || i < g.at || (i === g.at && g.won) ? typo(rounds[i].pick[rounds[i].ok][0]) : '');
  const card = (
    <div className="vy-mail" lang="fr">
      <div>{[0, 1, 2, 3, 4, 5, 6].map(i => <p key={i} className={cx(i === 0 && 'is-date', i === 6 && 'is-name', i === g.at && !g.over && 'is-next')}>{line(i)}</p>)}</div>
      <div><i>{(g.over || (g.won && g.at === 7)) && <><svg viewBox="-26 -32 52 64" aria-hidden="true">{MEMORY.timbre}</svg><Postmark town="PAPEETE" date="5 AVR" /></>}</i>{line(7).split(', ').map((x, i) => <p key={i} className={cx(!line(7) && g.at === 7 && 'is-next')}>{x}</p>)}{!line(7) && [0, 1, 2].map(i => <p key={`l${i}`} />)}</div>
    </div>
  );
  return (
    <Rounded g={g} title={ex.title} how={ex.how} className="vy-post" bravo="C’est parti !" after={<>{card}<label className="vy-own"><span>And yours? Write to somebody.</span><textarea rows={3} value={text} onChange={e => write(e.target.value)} lang="fr" spellCheck={false} autoCorrect="off" maxLength={600} placeholder="Chère…, cher…" /></label></>}>
      <Ask who={r.who} line={r} g={g} word={r.word} />
      <div className="vy-replies">
        {r.pick.map(([fr], i) => <button key={fr} type="button" data-c={i} lang="fr" className={cx(g.won && i === r.ok && 'is-ok', g.bad.includes(String(i)) && 'is-bad')} onClick={() => { if (g.won) return; if (i === r.ok) g.win({ fr: r.word }); else g.miss(i); }}>{typo(fr)}</button>)}
        <small>{!g.won && last !== undefined ? <Rich text={r.pick[Number(last)][1]} /> : ' '}</small>
      </div>
      {card}
    </Rounded>
  );
}
