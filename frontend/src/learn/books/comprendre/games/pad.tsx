// A message, a notepad, a pencil: one writes down what matters.
import { chime } from '../../../audio';
import { Rich } from '../../inside/Text';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { answer } from '../../store';
import type { PadData } from '../types';
import { cx, Listen, Page, Restart, usePlayer, useSeries, type Track } from '../ui';
import { Transcript, whole } from './paper';
import { Stage } from './stage';

type Play = Extract<Exercise, { kind: 'play' }>;
/** The message of a line, and its place in it. */
export const place = (rounds: PadData['rounds'], at: number): [number, number] => { let k = at; for (const [i, r] of rounds.entries()) { if (k < r.lines.length) return [i, k]; k -= r.lines.length; } return [rounds.length, 0]; };
export function Pad({ data }: Given) {
  const ex = data as Play, { rounds } = ex.data as PadData, s = useSeries(ex.id, ex.total), [m] = place(rounds, s.at), r = rounds[m], from = rounds.slice(0, m).reduce((n, x) => n + x.lines.length, 0);
  const tracks: Track[] = r ? [{ text: whole(r.turns), voice: r.turns[0].v }] : [], player = usePlayer(tracks), full = !!r && r.lines.every((_, i) => s.given(from + i));
  const now = r ? r.lines.findIndex((_, i) => !s.given(from + i)) : -1, last = r ? (now < 0 ? r.lines.length : now) - 1 : -1;
  const choose = (k: number) => { const l = r.lines[now], ok = k === l.ok; s.stay(); chime(ok ? 'right' : 'wrong'); answer(ex.id, { [from + now]: ok ? 'right' : 'help', [`p${from + now}`]: String(k) }); };
  return (
    <Page side="ear" ex={ex.id} className="eq-pad" state={`${m}.${now}`}>
      <header><p className="eq-no">Exercise <span>{s.done} of {ex.total}</span></p><h3 lang="fr">{typo(ex.title)}</h3>{r && !full && <p>{typo(ex.how)}</p>}</header>
      {r ? <>
        {full ? <Listen player={player} text={tracks[0].text} open /> : <><Stage player={player} voices={[...new Set(r.turns.map(t => t.v))]} place={r.place} text={tracks[0].text} talks={r.turns.length > 1 ? -2 : 0} />{!player.can && <p className="eq-player-note"><span>No sound here for the moment.</span></p>}</>}
        {full && <><Transcript turns={r.turns} /><p className="eq-gist">{typo(r.gist)}</p></>}
        <section className="eq-notes">
          <h4 lang="fr">{typo(r.title)}</h4>
          <dl>{r.lines.map((l, i) => { const g = s.given(from + i), k = s.picked(from + i); return <div key={l.ask} className={cx(i === now && 'is-now')}><dt lang="fr">{typo(l.ask)}</dt><dd lang="fr">{g ? <>{g !== 'right' && <s>{typo(l.opts[k])}</s>} <span>{typo(l.opts[l.ok])}</span></> : i === now ? <span className="eq-pencils">{l.opts.map((o, q) => <button key={o} type="button" onClick={() => choose(q)}>{typo(o)}</button>)}</span> : null}</dd></div>; })}</dl>
        </section>
        {last >= 0 && <div className="eq-verdict-row"><p><b>{s.given(from + last) === 'right' ? 'Well noted.' : 'Not quite.'}</b> <Rich text={r.lines[last].why} /></p>{full && <button type="button" className="eq-btn" onClick={() => s.go(m + 1 < rounds.length && !s.given(from + r.lines.length) ? from + r.lines.length : s.next < 0 ? ex.total : s.next)}>{s.next < 0 ? 'See the result' : 'Next message'}</button>}</div>}
      </> : <Restart id={ex.id} s={s}><div className="eq-notes"><h4 lang="fr">Vos notes</h4><dl>{rounds.map((x, i) => { const at = rounds.slice(0, i).reduce((n, y) => n + y.lines.length, 0); return <div key={x.title}><dt><button type="button" className="eq-link" onClick={() => s.go(at)} lang="fr">{typo(x.title)}</button></dt><dd>{x.lines.filter((_, k) => s.given(at + k) === 'right').length} / {x.lines.length}</dd></div>; })}</dl></div></Restart>}
    </Page>
  );
}
