// The two mock tests: the answer sheet, the clock, the question; and once the sheet has been
// handed in, the correction of each line.
import { useRef, type ReactNode } from 'react';
import { useNav } from '../../inside/nav';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft, useKept } from '../../store';
import { SCENES } from '../art';
import { FRIEZES_TEST } from '../art/friezes3';
import { Picture } from '../art/kit';
import type { Asked, AskText, PaperData, Said } from '../types';
import { cx, held, Page, Say, usePlayer, Wave, type Track } from '../ui';
import { LETTERS, Paperwork, Question, Transcript, whole, Written } from './paper';
import { estimate, LIMITS, minutes, useSitting, type Play, type Sitting } from './sitting';
import { level } from '../views/lessons';
import { Stage } from './stage';

const nclc = (v: number, side: 'ear' | 'eye') => { const n = level(LIMITS[side], v); return n ? `NCLC ${n === 10 ? '10 or more' : n}` : 'under NCLC 4'; };

/** The answer sheet: 39 lines, four circles each. */
export function Sheet({ s, after }: { s: Sitting; after?: () => void }) {
  return (
    <ol className={cx('eq-grid', s.handed && 'is-marked')} aria-label="The answer sheet">{s.items.map((q, i) => { const k = s.picked(i); return (
      <li key={q.n}><button type="button" onClick={() => { s.go(i); after?.(); }} disabled={!s.way && !s.handed} aria-current={i === s.at ? 'true' : undefined} aria-label={`Question ${q.n}: ${k < 0 ? 'empty' : LETTERS[k]}${s.handed ? (s.ok(i) ? ', right' : `, the answer is ${LETTERS[q.ok]}`) : ''}`} className={cx(s.handed && (s.ok(i) ? 'is-right' : 'is-wrong'))}>
        <b>{q.n}</b>{LETTERS.map((l, j) => <i key={l} className={cx(j === k && 'is-in', s.handed && j === q.ok && 'is-ok')}>{l}</i>)}
      </button></li>
    ); })}</ol>
  );
}
/** What is left of the time. One can also do without it. */
function Clock({ s }: { s: Sitting }) {
  if (s.way !== 'day' || s.handed) return null;
  const part = s.left / (s.minutes * 60), a = part * 2 * Math.PI, end = `${(12 + 9 * Math.sin(a)).toFixed(2)} ${(12 - 9 * Math.cos(a)).toFixed(2)}`;
  return <p className={cx('eq-clock', s.left < 300 && 'is-late')}>{!s.hidden && <><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" />{part > 0.999 ? <circle cx="12" cy="12" r="9" className="is-left" /> : part > 0 && <path d={`M12 12V3A9 9 0 ${part > 0.5 ? 1 : 0} 1 ${end}Z`} className="is-left" />}</svg><b>{minutes(s.left)}</b></>}<button type="button" className="eq-link" onClick={s.hide}>{s.hidden ? 'Show the clock' : 'Hide'}</button></p>;
}

/** The left page of the listening paper. */
export function SheetPage({ data, arg }: Given) {
  const box = useRef<HTMLDivElement>(null), s = useSitting(`${arg}-${(data as { ex: string }).ex}`, box), name = useKept(k => k.name), { go } = useNav();
  return (
    <Page at={box} side="ear" className="eq-form" state={String(s.handed)}>
      <header><div><h3 lang="fr">Feuille de réponses</h3><p lang="fr">Nom : <b>{name || '…'}</b></p></div>{s.handed ? <p className="eq-form-mark"><b>{s.right}</b><span>of {s.n}</span></p> : <Clock s={s} />}</header>
      <Sheet s={s} after={() => go(`${arg}-q-${(data as { ex: string }).ex}`)} />
      <p className="eq-small">{s.handed ? 'Green: the right letter. Touch a line to read its correction.' : s.way ? `${s.n - s.empty.length} of ${s.n} lines are filled. Touch a line to go to its question.` : 'One circle for each question. The sheet fills up as you answer.'}</p>
    </Page>
  );
}
/** The left page of the reading paper: the documents. */
export function DocPage({ data, arg }: Given) {
  const d = data as { ex: string; art: string; t: string }, box = useRef<HTMLDivElement>(null), s = useSitting(`${arg}-${d.ex}`, box), { go } = useNav(), open = (s.way || s.handed) && s.at < s.n, item = s.items[Math.min(s.at, s.n - 1)] as AskText, pic = SCENES[d.art], toQuestion = () => go(`${arg}-q-${d.ex}`);
  if (s.handed && !open) return <Page at={box} side="eye" className="eq-form" state="sheet"><header><div><h3 lang="fr">Feuille de réponses</h3></div><p className="eq-form-mark"><b>{s.right}</b><span>of {s.n}</span></p></header><Sheet s={s} after={toQuestion} /><p className="eq-small">Green: the right letter. Touch a line to read its correction.</p></Page>;
  if (!open) return <Page at={box} side="eye" className="eq-facing is-shut" state="shut"><div className="eq-shut eq-wide"><Picture box={pic.box} draw={pic.draw} wavy={pic.wavy} /></div><p>{typo(d.t)}</p></Page>;
  return (
    <Page at={box} side="eye" className="eq-facing" state={`${s.at}.${s.handed}`}>
      <p className="eq-what"><b>Question {item.n}</b><span lang="fr">{typo(item.kind)}</span>{s.handed && <em>about {item.level}</em>}</p>
      <Paperwork doc={item.doc} proof={s.handed ? item.proof : undefined} />
      <button type="button" className="eq-btn eq-only-one" onClick={toQuestion}>To the question</button>
    </Page>
  );
}

/** One question of the paper, before the sheet is handed in. */
function Asking({ s, i }: { s: Sitting; i: number }) {
  const q = s.items[i], calm = s.way === 'calm', heard = s.heard(i), [texted, setTexted] = useDraft(`${s.id}/${i}/print`, ''), picked = s.picked(i);
  const tracks: Track[] = q.ask === 'image' ? q.opts.map(o => ({ text: o.fr, voice: o.v! })) : q.ask === 'replique' ? [{ text: q.line.fr, voice: q.line.v! }, ...q.opts.map(o => ({ text: o.fr, voice: o.v! }))] : q.ask === 'son' ? [{ text: whole(q.turns), voice: q.turns[0].v }, { text: q.q.fr, voice: q.q.v! }] : [];
  const x = usePlayer(tracks, () => s.hear(i)), on = x.at >= 0, mute = !x.can, lit = q.ask === 'image' ? x.at : q.ask === 'replique' ? x.at - 1 : -1, quiet = (q.ask === 'image' || q.ask === 'replique') && !texted;
  const note = mute ? 'No sound here for the moment.' : on ? 'Listening…' : heard ? (calm ? 'Listen again if you like.' : 'Heard once, as on the day.') : q.ask === 'image' ? 'Look at the picture, then listen: four sentences.' : q.ask === 'replique' ? 'One line, then four replies.' : 'Read the four answers first. The question comes after the recording.';
  const voices = q.ask === 'son' ? [...new Set(q.turns.map(t => t.v))] : q.ask === 'replique' ? [q.line.v!, q.opts[0].v!] : [], talks = !on ? -1 : q.ask === 'replique' ? Math.min(1, x.at) : q.ask === 'son' && x.at === 0 ? (q.turns.length > 1 ? -2 : 0) : -1;
  const known = q.ask === 'texte' || calm || heard || !!texted || x.at === 1;
  return (
    <>
      {q.ask === 'image' && <div className="eq-frame"><Picture box={SCENES[q.art].box} draw={SCENES[q.art].draw} wavy /></div>}
      {q.ask === 'image' ? <Stage player={x} voices={[]} place="annonce" text={tracks[Math.max(0, x.at)].text} talks={-1} locked={heard && !calm && !on} label={on ? 'Stop' : heard ? 'Listen again' : 'Listen'} />
        : q.ask !== 'texte' && <Stage player={x} voices={voices} place={q.place} text={tracks[Math.max(0, x.at)].text} talks={talks} locked={heard && !calm && !on} label={on ? 'Stop' : heard ? 'Listen again' : 'Listen'} />}
      {q.ask !== 'texte' && <p className="eq-player-note"><span>{note}</span>{(calm || mute) && !texted && <button type="button" className="eq-link" onClick={() => { x.stop(); setTexted('1'); }}>Read it instead</button>}</p>}
      {texted && q.ask === 'son' && <Transcript turns={q.turns} />}
      {texted && q.ask === 'replique' && <div className="eq-print" lang="fr"><p><i aria-hidden="true">—</i>{typo(q.line.fr)}</p></div>}
      {q.ask === 'texte' && <Near id={`${s.id}/${i}`} item={q} />}
      {(q.ask === 'son' || q.ask === 'texte') && <h4 className={cx('eq-q', !known && 'is-hush')}>{known ? <span lang="fr">{held(q.q.fr)}{q.ask === 'son' && <Say s={q.q} />}</span> : <span className="eq-unsaid" aria-label="The question will be heard"><Wave text={q.q.fr} wide={260} high={22} lines={2} /></span>}</h4>}
      <ol className={cx('eq-opts', 'is-sheet', quiet && 'is-quiet', q.ask === 'image' && 'is-pairs')} aria-label="The four answers">{q.opts.map((o, k) => (
        <li key={o.t} className={cx(lit === k && 'is-lit')}><button type="button" className="eq-opt" aria-pressed={picked === k} onClick={() => s.pick(i, k)} aria-label={quiet ? `Answer ${LETTERS[k]}` : undefined}><i className={picked === k ? 'is-in' : ''}>{LETTERS[k]}</i><p>{quiet ? <span className="eq-unsaid"><Wave text={o.t} wide={200} high={20} lines={2} /></span> : <span lang="fr">{typo((o as unknown as Said).fr ?? o.t)}</span>}</p></button></li>
      ))}</ol>
    </>
  );
}
/** On a telephone: a short document is above its question; a long one can be unfolded there. */
function Near({ id, item }: { id: string; item: AskText }) {
  const [open, set] = useDraft(`${id}/near`, item.doc.text.join('').length < 230 ? '1' : '');
  return <div className="eq-folded"><button type="button" className="eq-btn" aria-expanded={!!open} onClick={() => set(open ? '' : '1')}>{open ? 'Fold the document' : 'Unfold the document'}</button>{open && <div tabIndex={0} role="region" aria-label="The document"><Written doc={item.doc} /></div>}</div>;
}

/** The people of the room. `lit`: how many of the eight the voice has reached. */
const Row = ({ lit }: { lit: number }) => <div className="eq-frise is-free eq-row" aria-hidden="true"><Picture box="0 0 300 56" draw={FRIEZES_TEST.salle.draw(Array.from({ length: 8 }, (_, i) => (i < lit ? 'right' : undefined)))} wavy /></div>;
/** Before: two ways to sit the paper. */
function Start({ s, side }: { s: Sitting; side: 'ear' | 'eye' }) {
  const ways: [typeof s.way, string, string, ReactNode][] = [
    ['day', 'Comme le jour J', side === 'ear' ? `As on the day: ${s.minutes} minutes on the clock, and each recording is played once.` : `As on the day: ${s.minutes} minutes on the clock.`, <svg key="a" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="22" r="15" className="is-face" /><path d="M20 22V11M20 22L27 26M16 3H24M20 3V7M31 9L34 6" className="is-line" /></svg>],
    ['calm', 'À mon rythme', side === 'ear' ? 'At my own pace: no clock, and I listen as often as I like.' : 'At my own pace: no clock, in several sittings if I like.', <svg key="b" viewBox="0 0 40 40" aria-hidden="true"><path d="M8 14H29V24A9 9 0 0 1 20 33H17A9 9 0 0 1 8 24Z" className="is-face" /><path d="M29 17H32A4 4 0 0 1 32 25H29M5 36H33M14 10Q11 7 14 4M21 10Q18 7 21 4" className="is-line" /></svg>],
  ];
  return (
    <section className="eq-start">
      <h3 lang="fr">{typo(s.name)}</h3><p>{typo(s.how)}</p>
      <ul>{ways.map(([w, fr, en, icon]) => <li key={w}><button type="button" onClick={() => s.start(w)}>{icon}<span><b lang="fr">{fr}</b><small>{en}</small></span></button></li>)}</ul>
      <p className="eq-small">{s.begin}</p>
      {side === 'ear' && <Row lit={0} />}
    </section>
  );
}
/** The hand on the sheet: a last look at the empty lines. */
function HandIn({ s, close }: { s: Sitting; close: () => void }) {
  const e = s.empty, over = s.way === 'day' && s.left === 0;
  return (
    <section className="eq-handin">
      <h3 lang="fr">{over ? 'C’est l’heure.' : 'Rendre la feuille ?'}</h3>
      <p>{over ? 'Time is up. On the day, the sheet would be taken now. Here you may still finish it.' : e.length ? 'Once it has been handed in, the sheet can no longer be changed.' : 'All the lines are filled. Once it has been handed in, the sheet can no longer be changed.'}</p>
      {!!e.length && <div className="eq-holes"><p><b>{e.length}</b> {e.length === 1 ? 'line is' : 'lines are'} still empty. A wrong answer takes no point away: fill them all, even by chance.</p><ul>{e.slice(0, 14).map(i => <li key={i}><button type="button" onClick={() => { s.go(i); close(); }}>{s.items[i].n}</button></li>)}{e.length > 14 && <li>…</li>}</ul></div>}
      <p className="eq-handin-go"><button type="button" className="eq-btn" onClick={() => { s.hand(); close(); }}>Hand it in</button><button type="button" className="eq-link" onClick={close}>Go on working</button></p>
    </section>
  );
}

export function Mock({ data }: Given) {
  const ex = data as Play, { side } = ex.data as PaperData, box = useRef<HTMLDivElement>(null), s = useSitting(ex.id, box), { go } = useNav(), [view, show] = useDraft(`${ex.id}/view`, ''), [more, showMore] = useDraft(`${ex.id}/${s.at}/more`, '');
  const q: Asked | undefined = s.items[s.at], busy = !!s.way && !s.handed, value = estimate(s), wrong = s.items.map((_, i) => i).filter(i => !s.ok(i)), next = s.items.findIndex((_, i) => i > s.at && !s.ok(i));
  // The clock has reached the end: the sheet is asked for, once.
  const [told, tell] = useDraft(`${ex.id}/told`, ''), over = busy && s.way === 'day' && s.left === 0 && !told, panel = over ? 'hand' : view;
  const close = () => { show(''); if (s.left === 0) tell('1'); };
  let body: ReactNode;
  if (!s.way && !s.handed) body = <Start s={s} side={side} />;
  else if (busy && panel === 'hand') body = <HandIn s={s} close={close} />;
  else if (panel === 'sheet') body = <section className="eq-form"><h3 lang="fr">Feuille de réponses</h3><Sheet s={s} after={() => show('')} /><button type="button" className="eq-link" onClick={() => show('')}>Back to the question</button></section>;
  else if (busy) body = <Asking key={s.at} s={s} i={Math.min(s.at, s.n - 1)} />;
  else if (q) body = <Question key={s.at} split={q.ask === 'texte' ? true : undefined} item={q} id={`${ex.id}/c`} i={s.at} picked={s.picked(s.at) < 0 ? 9 : s.picked(s.at)} choose={() => {}} more={more} show={showMore} next={<button type="button" className="eq-btn" onClick={() => s.go(next < 0 ? s.n : next)}>{next < 0 ? 'Back to the result' : 'Next mistake'}</button>} />;
  else body = (
    <section className="eq-sum eq-handed">
      <h3 lang="fr">Feuille rendue</h3>
      <p className="eq-sum-no"><b>{s.right}</b><span>of {s.n}{s.spent > 59 ? `, in ${Math.round(s.spent / 60)} minutes` : ''}</span></p>
      <p className="eq-guess"><b>≈ {value}</b><span>{nclc(value, side)}, more or less</span></p>
      <p className="eq-small">An estimate, from our own scale: it is not an official score, and the day itself may be kinder, or not.</p>
      <p className="eq-handin-go"><button type="button" className="eq-btn" onClick={() => go(s.to)}>What it says of me</button>{!!wrong.length && <button type="button" className="eq-btn is-plain" onClick={() => s.go(wrong[0])}>My mistakes, one by one</button>}</p>
      <button type="button" className="eq-link" onClick={s.again}>Take a clean sheet</button>
      {side === 'ear' && <Row lit={Math.round((8 * s.right) / s.n)} />}
    </section>
  );
  const asking = busy && panel === '';
  return (
    <Page at={box} side={side} ex={ex.id} className={cx('eq-paper eq-mock', side === 'eye' && 'is-split')} state={`${s.at}.${s.handed}.${panel}.${s.way}.${more}`}>
      {(asking || (s.handed && q && panel === '')) && <header>
        <p className="eq-mock-no">{busy && <><b>Question {q!.n}</b><span>of {s.n}</span></>}{s.handed && <button type="button" className="eq-link" onClick={() => s.go(s.n)}>The result</button>}</p>
        <button type="button" className={cx('eq-link', side === 'ear' && 'eq-only-link')} onClick={() => show('sheet')}>Answer sheet</button>
        <Clock s={s} />
      </header>}
      {body}
      {asking && <nav className="eq-mock-nav" aria-label="The questions"><button type="button" className="eq-btn is-plain" disabled={s.at === 0} onClick={() => s.go(s.at - 1)}>Back</button><button type="button" className="eq-link" onClick={() => show('hand')}>Hand in the sheet</button><button type="button" className="eq-btn" onClick={() => (s.at + 1 < s.n ? s.go(s.at + 1) : show('hand'))}>{s.at + 1 < s.n ? 'Next' : 'The end'}</button></nav>}
    </Page>
  );
}
