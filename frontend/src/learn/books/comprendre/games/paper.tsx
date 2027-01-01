// Questions like those of the day: a recording that is heard once, or a document; four
// answers; then the voice becomes print, and every answer says why.
import { type ReactNode } from 'react';
import { chime } from '../../../audio';
import { exercisesIn, useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Exercise, Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { answer, startAgain, useDraft } from '../../store';
import { cast, type Place } from '../art/cast';
import { Picture } from '../art/kit';
import { SCENES } from '../art';
import { BANDS } from '../art/bands';
import { Emblem, TRAPS } from '../art/traps';
import type { Asked, AskText, Doc, PaperData, Said, Turn } from '../types';
import { Again, Coin, cx, held, Page, Say, usePlayer, useAgain, useSeries, Wave, type Player, type Track } from '../ui';
import { Stage } from './stage';

type Play = Extract<Exercise, { kind: 'play' }>;
export const LETTERS = ['A', 'B', 'C', 'D'];
export const whole = (turns: Turn[]) => turns.map(t => t.fr).join(' ');

/** The words that give the answer, underlined once it has been given. */
function Proof({ text, proof }: { text: string; proof?: string }) {
  const at = proof ? text.indexOf(proof) : -1;
  if (at < 0) return <Rich text={text} />;
  return <><Rich text={text.slice(0, at)} /><mark><Rich text={proof!} /></mark><Rich text={text.slice(at + proof!.length)} /></>;
}

/** The dark band where the voice is. It is heard once; then the answer opens it. */
function Band({ player, tracks, heard, open, note, onText, texted }: { player: Player; tracks: Track[]; heard: boolean; open: boolean; note?: string; onText: () => void; texted: boolean }) {
  const [again] = useAgain(), on = player.at >= 0, free = !heard || open || on || again;
  return (
    <div className={cx('eq-player', open && 'is-open', on && 'is-on', heard && !on && 'is-heard')} ref={player.box}>
      <div className="eq-band">
        <Coin on={on} onClick={on ? player.stop : player.play} disabled={!player.can || !free} label={on ? 'Stop' : heard ? 'Listen again' : 'Listen'} />
        <Wave text={tracks[Math.max(0, player.at)].text} wide={320} high={56} />
      </div>
      {(!open || !player.can) && <p className="eq-player-note"><span>{!player.can ? 'No sound here for the moment.' : on ? 'Listening…' : heard ? (again ? 'Heard once. Listen again, or answer.' : 'Heard once, as on the day. Now answer.') : note ?? 'You will hear it once. In training, read the question first.'}</span>{!open && !texted && <button type="button" className="eq-link" onClick={onText}>Read it instead</button>}</p>}
      {!open && !texted && player.can && <Again />}
    </div>
  );
}
export const Transcript = ({ turns, proof }: { turns: Turn[]; proof?: string }) => <div className="eq-print" lang="fr">{turns.map((t, i) => <p key={i} className={turns.length > 1 ? 'is-talk' : ''}>{turns.length > 1 && <i aria-hidden="true">—</i>}<Proof text={t.fr} proof={proof && t.fr.includes(proof) ? proof : undefined} /></p>)}</div>;

/** A long recording: first the lines that give the answer, with what comes just before them. */
function near(turns: Turn[], proof?: string): Turn[] | null {
  if (!proof || whole(turns).length < 340) return null;
  if (turns.length > 1) { const i = turns.findIndex(t => t.fr.includes(proof)); return turns.slice(Math.max(0, i - 1), i + 1); }
  const said = turns[0].fr, from = said.indexOf(proof), ends = [0, ...[...said.matchAll(/[.!?…](?: »)? (?=[\p{Lu}«])/gu)].map(x => x.index + x[0].length), said.length];
  const a = Math.max(...ends.filter(e => e <= from)), z = Math.min(...ends.filter(e => e >= from + proof.length)), b = ends[Math.max(0, ends.indexOf(a) - 1)];
  return [{ ...turns[0], fr: `${b ? '… ' : ''}${said.slice(b, z).trim()}${z < said.length ? ' …' : ''}` }];
}

/** A document, as one meets it: where it lies, and the paper. */
export const Paperwork = (x: { doc: Doc; proof?: string }) => <div className={cx('eq-lies', `on-${x.doc.look}`)}><div className="eq-lies-art" aria-hidden="true"><Picture box="0 0 300 60" draw={BANDS[x.doc.look]} /></div><Written {...x} /></div>;
export function Written({ doc, proof }: { doc: Doc; proof?: string }) {
  const body = (text: string[]) => text.map((t, i) => <p key={i}><Proof text={t} proof={proof} /></p>);
  switch (doc.look) {
    case 'pancarte': return <div className="eq-doc is-pancarte" lang="fr"><svg viewBox="0 0 200 30" aria-hidden="true"><path d="M20 30L100 5L180 30" /><circle cx="100" cy="5" r="3.500" /></svg><div><h4>{typo(doc.head)}</h4>{body(doc.text)}{doc.foot && <small><Proof text={doc.foot} proof={proof} /></small>}</div></div>;
    case 'courriel': return <div className="eq-doc is-courriel" lang="fr"><dl><div><dt>De</dt><dd>{typo(doc.from)}</dd></div><div><dt>À</dt><dd>{typo(doc.to)}</dd></div><div><dt>Objet</dt><dd><b>{typo(doc.subject)}</b></dd></div></dl>{body(doc.text)}{doc.sign && <p className="eq-sign">{typo(doc.sign)}</p>}</div>;
    case 'lettre': return <div className="eq-doc is-lettre" lang="fr"><p className="eq-letter-head">{typo(doc.head)}</p>{body(doc.text)}<p className="eq-sign">{typo(doc.sign)}</p></div>;
    case 'annonce': return <div className="eq-doc is-annonce" lang="fr"><i aria-hidden="true" /><h4>{typo(doc.head)}</h4>{body(doc.text)}{doc.foot && <small><Proof text={doc.foot} proof={proof} /></small>}</div>;
    case 'presse': return <div className="eq-doc is-presse" lang="fr"><p className="eq-paper-name">{typo(doc.paper)}</p><h4>{typo(doc.head)}</h4>{doc.lead && <p className="eq-paper-lead">{typo(doc.lead)}</p>}<div>{body(doc.text)}</div></div>;
    case 'page': return <div className="eq-doc is-page" lang="fr">{body(doc.text)}{doc.from && <small>{typo(doc.from)}</small>}</div>;
  }
}

interface Asking { item: Asked; picked: number; choose: (k: number) => void; /** The wrong answer whose trap is open. */ more: string; show: (k: string) => void }
/** Four letters, and the correction of each: the right one and the one that was chosen are explained, the others show their trap. */
function Options({ item, picked, choose, quiet, lit, more, show }: Asking & { /** The sentences are heard, not written. */ quiet: boolean; lit: number }) {
  const done = picked >= 0;
  return (
    <ol className={cx('eq-opts', quiet && 'is-quiet', item.ask === 'image' && !done && 'is-pairs', done && 'is-done')} aria-label="The four answers">{item.opts.map((o, k) => {
      const ok = k === item.ok, said = 'fr' in o ? (o as unknown as Said) : null, wide = ok || k === picked || more === String(k);
      const text = quiet ? <span className="eq-unsaid"><Wave text={o.t} wide={200} high={20} lines={2} /></span> : <span lang="fr">{typo(o.t)}</span>;
      return (
        <li key={o.t} className={cx(done && (ok ? 'is-right' : k === picked ? 'is-wrong' : 'is-out'), lit === k && 'is-lit', done && !wide && 'is-folded')}>
          {done
            ? <div className="eq-opt"><i className={k === picked ? 'is-in' : ''}>{LETTERS[k]}</i><p>{text}{said && <Say s={said} />}{'\u2002'}<b className="eq-mark">{ok ? (k === picked ? 'Right' : 'The answer') : k === picked ? 'Your answer' : ''}</b></p>{!wide && <button type="button" className="eq-trap" onClick={() => show(String(k))} aria-label={`Why not ${LETTERS[k]}?`}>{o.trap ? <><span lang="fr">{typo(TRAPS[o.trap].fr)}</span><Emblem trap={o.trap} /></> : 'Why not?'}</button>}</div>
            : <button type="button" className="eq-opt" onClick={() => choose(k)} aria-label={quiet ? `Answer ${LETTERS[k]}` : undefined}><i>{LETTERS[k]}</i><p>{text}</p></button>}
          {done && wide && (
            <div className="eq-why">
              {o.trap && <Emblem trap={o.trap} />}
              <p>{said && <small>{typo(said.en)} </small>}{o.trap && <b lang="fr">{typo(TRAPS[o.trap].fr)}. </b>}<Rich text={o.why} /></p>
            </div>
          )}
        </li>
      );
    })}</ol>
  );
}

export function Question({ item, id, i, picked, choose, more, show, next, split }: Asking & { id: string; i: number; next: ReactNode; split?: true }) {
  const [heard, setHeard] = useDraft(`${id}/${i}/heard`, ''), [texted, setTexted] = useDraft(`${id}/${i}/text`, ''), done = picked >= 0;
  const tracks: Track[] = item.ask === 'image' ? item.opts.map(o => ({ text: o.fr, voice: o.v! }))
    : item.ask === 'replique' ? [{ text: item.line.fr, voice: item.line.v! }, ...item.opts.map(o => ({ text: o.fr, voice: o.v! }))]
    : item.ask === 'son' ? [{ text: whole(item.turns), voice: item.turns[0].v }] : [];
  const player = usePlayer(tracks, () => setHeard('1')), first = item.ask === 'replique' ? 1 : 0, open = done || !!texted;
  const band = (note?: string) => <Band player={player} tracks={tracks} heard={!!heard} open={done} note={note} onText={() => { player.stop(); setTexted('1'); }} texted={!!texted} />;
  const talks = player.at < 0 ? -1 : item.ask === 'replique' ? Math.min(1, player.at) : item.ask === 'son' && item.turns.length > 1 ? -2 : 0;
  const [again] = useAgain(), on = player.at >= 0, staged = !done && (item.ask === 'replique' || item.ask === 'son');
  /** The people, with the voice behind them; under them, what to do. */
  const stage = (note: string) => <>
    <Stage player={player} voices={item.ask === 'son' ? [...new Set(item.turns.map(t => t.v))] : item.ask === 'replique' ? [item.line.v!, item.opts[0].v!] : []} place={(item as { place: Place }).place} text={tracks[Math.max(0, player.at)].text} talks={talks} locked={!!heard && !texted && !on && !again} label={on ? 'Stop' : heard ? 'Listen again' : 'Listen'} />
    <div><p className="eq-player-note"><span>{!player.can ? 'No sound here for the moment.' : on ? 'Listening…' : heard ? (again ? 'Heard once. Listen again, or answer.' : 'Heard once, as on the day. Now answer.') : note}</span>{!texted && <button type="button" className="eq-link" onClick={() => { player.stop(); setTexted('1'); }}>Read it instead</button>}</p>{!texted && player.can && <Again />}</div>
  </>;
  const [full, setFull] = useDraft(`${id}/${i}/full`, ''), part = done && !full && item.ask === 'son' ? near(item.turns, item.proof) : null;
  let doc: ReactNode;
  if (item.ask === 'image') doc = <><div className="eq-frame"><Picture box={SCENES[item.art].box} draw={SCENES[item.art].draw} wavy /></div>{band('Look at the picture, then listen: four sentences, once.')}</>;
  else if (item.ask === 'replique') doc = <>{staged ? stage('One line, then four replies. You will hear them once.') : band()}{open && <div className="eq-print" lang="fr"><p><i aria-hidden="true">—</i>{typo(item.line.fr)}<Say s={item.line} /></p>{done && <p className="eq-gist" lang="en">{typo(item.line.en)}</p>}</div>}</>;
  else if (item.ask === 'son') doc = <>{staged ? stage('You will hear it once. In training, read the question first.') : band()}{open && <Transcript turns={part ?? item.turns} proof={done ? item.proof : undefined} />}{part && <button type="button" className="eq-link eq-whole" onClick={() => setFull('1')}>Read the whole recording</button>}</>;
  else if (split) doc = <Folded key={i} id={`${id}/${i}`} item={item} done={done} />;
  else doc = <Paperwork doc={item.doc} proof={done ? item.proof : undefined} />;
  return (
    <>
      <p className="eq-what"><b>Question {item.n}</b><span lang="fr">{typo(item.kind)}</span><em>about {item.level}</em></p>
      {doc}
      {'gist' in item && done && <p className="eq-gist">{typo(item.gist)}</p>}
      {'q' in item && <h4 className="eq-q"><span lang="fr">{held(item.q.fr)}<Say s={item.q} /></span>{done && <> <small>{typo(item.q.en)}</small></>}</h4>}
      <Options item={item} picked={picked} choose={choose} quiet={(item.ask === 'image' || item.ask === 'replique') && !open} lit={player.at - first} more={more} show={show} />
      {done && <div className="eq-end"><dl className="eq-words">{item.words.map(([fr, en]) => <div key={fr}><dt lang="fr">{typo(fr)}</dt> <dd>{typo(en)}</dd></div>)}</dl>{next}</div>}
    </>
  );
}

/** On a telephone the document is on the page before: here it can be unfolded, above its question. */
function Folded({ id, item, done }: { id: string; item: AskText; done: boolean }) {
  const [open, set] = useDraft(`${id}/open`, '');
  return <div className="eq-folded"><button type="button" className="eq-btn" aria-expanded={!!open} onClick={() => set(open ? '' : '1')}>{open ? 'Fold the document' : 'Unfold the document'}</button>{open && <div tabIndex={0} role="region" aria-label="The document"><Written doc={item.doc} proof={done ? item.proof : undefined} /></div>}</div>;
}
/** The left page of a long document: the paper that the question opposite is about. */
export function Facing({ data, arg }: Given) {
  const id = `${arg}-${(data as { ex: string }).ex}`, book = useBook(), found = exercisesIn(book).find(e => e.ex.id === id), ex = found?.ex as Play, items = (ex.data as PaperData).items, s = useSeries(id, items.length), { go } = useNav(), i = Math.min(s.at, items.length - 1), item = items[i] as AskText;
  return (
    <Page side="eye" className="eq-facing" state={`${i}.${s.picked(i) >= 0}`}>
      <p className="eq-what"><b>Question {item.n}</b><span lang="fr">{typo(item.kind)}</span><em>about {item.level}</em></p>
      <Paperwork doc={item.doc} proof={s.picked(i) >= 0 ? item.proof : undefined} />
      <button type="button" className="eq-btn eq-only-one" onClick={() => go(found!.sheet)}>To the question</button>
    </Page>
  );
}

/** Above the result: where the last document was heard, or read; the pictures themselves, when they were the questions. */
function Souvenir({ items }: { items: Asked[] }) {
  const last = items[items.length - 1], shown = items.filter(q => q.ask === 'image');
  if (shown.length > 1) return <div className="eq-souvenir eq-wide is-row" aria-hidden="true">{shown.map(q => <Picture key={q.art} box={SCENES[q.art].box} draw={SCENES[q.art].draw} wavy at="xMidYMid slice" />)}</div>;
  return last.ask === 'image' ? null : <div className="eq-souvenir eq-wide" aria-hidden="true">{last.ask === 'texte' ? <Picture box="0 0 300 60" draw={BANDS[last.doc.look]} /> : <Picture box="0 0 300 84" wavy draw={cast(last.ask === 'son' ? [...new Set(last.turns.map(t => t.v!))] : [last.line.v!], last.place, -1)} />}</div>;
}
export function Paper({ data }: Given) {
  const ex = data as Play, { side, items, after, split } = ex.data as PaperData, { go } = useNav(), s = useSeries(ex.id, items.length), item = items[s.at], picked = item ? s.picked(s.at) : -1, [more, show] = useDraft(`${ex.id}/${s.at}/more`, '');
  const choose = (k: number) => { if (s.given(s.at)) return; s.stay(); const ok = k === item.ok; chime(ok ? 'right' : 'wrong'); answer(ex.id, { [s.at]: ok ? 'right' : 'help', [`p${s.at}`]: String(k) }); };
  return (
    <Page side={side} ex={ex.id} className={cx('eq-paper', split && 'is-split')} state={`${s.at}.${picked >= 0}.${more}`}>
      <header>
        <h3 lang="fr">{typo(ex.title)}</h3>
        <ol className="eq-strip" aria-label="The questions">{items.map((q, i) => { const g = s.given(i); return <li key={q.n}><button type="button" onClick={() => s.go(i)} aria-current={i === s.at ? 'true' : undefined} aria-label={`Question ${q.n}${g ? (g === 'right' ? ', right' : ', wrong') : ''}`} className={cx(g && (g === 'right' ? 'is-right' : 'is-wrong'))}><small>{q.n}</small><i>{g ? LETTERS[s.picked(i)] : ''}</i></button></li>; })}</ol>
      </header>
      {item ? <Question key={s.at} split={split} item={item} id={ex.id} i={s.at} picked={picked} choose={choose} more={more} show={show} next={<button type="button" className="eq-btn" onClick={() => s.go(s.next < 0 ? items.length : s.next)}>{s.next < 0 ? 'See the result' : 'Next question'}</button>} /> : (
        <section className="eq-sum is-paper">
          <Souvenir items={items} />
          <p className="eq-sum-no"><b>{s.right}</b><span>of {items.length}</span></p>
          <ul>{items.map((q, i) => { const o = q.opts[s.picked(i)]; return <li key={q.n} className={s.given(i) === 'right' ? 'is-right' : 'is-wrong'}><button type="button" onClick={() => s.go(i)}><small>{q.n}</small><span lang="fr">{typo(q.kind)}</span><em>{o?.trap ? <><Emblem trap={o.trap} /><span lang="fr">{typo(TRAPS[o.trap].fr)}</span></> : 'right'}</em></button></li>; })}</ul>
          {after && <p className="eq-then"><span>{typo(after.t)}</span><button type="button" className="eq-btn" onClick={() => go(after.to)}>{after.label}</button></p>}
          <button type="button" className="eq-link" onClick={() => { startAgain(ex.id); s.go(0); }}>Start again</button>
        </section>
      )}
      {side === 'eye' && !s.done && s.at === 0 && <p className="eq-small">{typo(ex.how)}</p>}
    </Page>
  );
}
