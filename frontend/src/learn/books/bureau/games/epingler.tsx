// 2. The strips of paper that have fallen off a CV: each goes back to its part of the page.
import { typo } from '../../inside/typo';
import type { Given } from '../../inside/types';
import { Portrait } from '../art/people';
import { cx, Game } from '../ui';
import { Note, useTurns, type Round } from './shared';

const ZONES = ['Titre', 'Expérience', 'Formation', 'Langues', 'Et aussi'];
const Cv = ({ done, take, mark, now }: { done: Round[]; take?: (i: number) => void; mark: (i: number) => string; now: boolean }) => (
  <div className="bu-cvs">
    <p className="bu-cvs-name" aria-hidden="true"><Portrait who="bruno" mood="smile" bg="#cddcf2" /><b>Bruno Lemoine</b></p>
    {ZONES.map((z, i) => { const here = done.filter(r => Number(r.ok) === i); return <button key={z} type="button" lang="fr" data-c={i} className={cx(`is-z${i}`, mark(i))} disabled={!take || now} onClick={() => take?.(i)}><b>{z}</b><span>{here.map(r => <i key={r.fr}>{typo(r.fr)}</i>)}</span></button>; })}
  </div>
);
export function Epingler({ data }: Given) {
  const { ex, g, r, take, mark, note } = useTurns<{ rounds: Round[] }>(data, 'The strip slides down again: that part of a CV speaks of something else.');
  return (
    <Game g={g} title={ex.title} how={ex.how} className="bu-epingler" of="cv" bravo="On peut l’envoyer !" after={<Cv done={ex.data.rounds} mark={() => ''} now />}>
      <p key={`${g.at}.${g.bad.length}`} className={cx('bu-slipnow', g.won && 'is-gone', g.bad.length > 0 && 'is-shaken')} lang="fr"><span>{typo(r.fr)}</span></p>
      <p className="bu-panel-en">{typo(r.en)}</p>
      <Cv done={ex.data.rounds.slice(0, g.at + (g.won ? 1 : 0))} take={take} mark={mark} now={g.won} />
      <Note note={note} idle="Read the strip, then touch its place on the page." />
    </Game>
  );
}
