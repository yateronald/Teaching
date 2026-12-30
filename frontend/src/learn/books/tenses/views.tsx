// The drawn and interactive pieces of the pages. They keep nothing of their own:
// what the reader does goes to the store, so that the copy of a page that turns
// shows the same thing as the page.
import { gear, onDial, rosette, ticks } from '../art/geometry';
import { useBook } from '../inside/book';
import { DayDial } from '../inside/DayDial';
import { Shut } from '../inside/Closed';
import { useNav } from '../inside/nav';
import { stateOf } from '../inside/results';
import { Rich } from '../inside/Text';
import { typo } from '../inside/typo';
import type { Chapter, Given, Ink } from '../inside/types';
import { setName, useDraft, useKept } from '../store';
import { Plate, Street } from './art/Plates';
import { NoonWheel } from './scenes';
import { TENSES, tenseById, type Tense, type TenseId } from './tenses';

/** The hours of the clock: which chapters are finished. */
function useHours() {
  const book = useBook();
  const answers = useKept(k => k.answers);
  return (id: TenseId | 'midi') => stateOf(book, [id], answers);
}

/* ── Before the first chapter ─────────────────────────────────────────────── */

const ENDPAPER = rosette(40, 40, 37, { waves: 12, lines: 5, depth: 0.3, points: 96 });

export function Bookplate() {
  const name = useKept(k => k.name);
  return (
    <div className="bk-endpaper">
      <svg className="bk-endpaper-art" aria-hidden="true">
        <defs><pattern id="bk-endpaper" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d={ENDPAPER} fill="none" stroke="#c79a4a" strokeWidth=".5" opacity=".55" />
          <circle cx="0" cy="0" r="2" fill="#c79a4a" /><circle cx="80" cy="0" r="2" fill="#c79a4a" /><circle cx="0" cy="80" r="2" fill="#c79a4a" /><circle cx="80" cy="80" r="2" fill="#c79a4a" />
        </pattern></defs>
        <rect width="100%" height="100%" fill="url(#bk-endpaper)" />
      </svg>
      <label className="bk-bookplate">
        <span lang="fr">Ce livre appartient à</span>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="your name" maxLength={40} autoComplete="off" spellCheck={false} />
        <small>This book belongs to you. It keeps your name and your answers.</small>
      </label>
    </div>
  );
}

export function TitlePage() {
  return (
    <div className="bk-titlepage">
      <p className="bk-caps">Learn French with Natives</p>
      <h2 lang="fr">Un temps<br />pour tout</h2>
      <p className="bk-titlepage-sub">The French tenses, told as the story of a clock that stopped</p>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <g fill="none" stroke="#a3202d"><path d={rosette(60, 60, 44, { waves: 16, lines: 7, depth: 0.26 })} strokeWidth=".35" /><circle cx="60" cy="60" r="56" strokeWidth=".9" /><circle cx="60" cy="60" r="47" strokeWidth=".4" /><path d={ticks(60, 60, 49, 54, 12)} strokeWidth="1.2" /></g>
        <path d="M60 60L52.9 44M60 60L29 41" stroke="#14244b" strokeWidth="2" strokeLinecap="round" /><circle cx="60" cy="60" r="2.6" fill="#14244b" />
      </svg>
      <p className="bk-titlepage-word"><Rich text="*le temps*: time, and also a tense. French has one word for both. *Il y a un temps pour tout*: there is a time for everything." /></p>
      <p className="bk-caps is-small">First edition</p>
    </div>
  );
}

const PARTS: { title: string; en: string; ink: Ink; list: TenseId[] }[] = [
  { title: 'Maintenant', en: 'now', ink: 'now', list: ['present'] },
  { title: 'Avant', en: 'before', ink: 'past', list: ['passe-recent', 'passe-compose', 'imparfait', 'plus-que-parfait', 'passe-simple', 'passe-anterieur'] },
  { title: 'Après', en: 'after', ink: 'next', list: ['futur-proche', 'futur-simple', 'futur-anterieur'] },
  { title: 'Et si…', en: 'what if', ink: 'if', list: ['conditionnel', 'subjonctif'] },
];

/** In two pieces, for the low screens where one page cannot hold them. */
export function Contents({ after }: { after?: true }) {
  const { go, pageOf } = useNav();
  const hourOf = useHours();
  const line = (t: Tense) => {
    return <button type="button" className={`bk-toc-line${hourOf(t.id).lit ? ' is-lit' : ''}`} onClick={() => go(t.id)}><span className="bk-toc-num">{t.roman}</span><span lang="fr">{typo(t.name)}</span><i aria-hidden="true" /><Shut to={t.id} /><b>{pageOf(t.id)}</b></button>;
  };
  /** What stands before the first hour, and after the last one. */
  const story = (id: string, name: string) => <button type="button" className="bk-toc-line is-front" onClick={() => go(id)}><span className="bk-toc-num" /><span>{name}</span><i aria-hidden="true" /><Shut to={id} /><b>{pageOf(id)}</b></button>;
  return (
    <nav className="bk-toc" aria-label={after ? 'Contents, continued' : 'Contents'}>
      {!after && <h2>Contents</h2>}
      {!after && story('prologue', 'How the story starts')}
      {(after ? PARTS.slice(2) : PARTS.slice(0, 2)).map(p => (
        <section key={p.title} className={`is-${p.ink}`}>
          <h3><span lang="fr">{p.title}</span> <small>{p.en}</small></h3>
          <ol>{p.list.map(id => <li key={id}>{line(tenseById(id))}</li>)}</ol>
        </section>
      ))}
      {after && <section>{story('midi', 'How the story ends')}{story('midi-verbs', 'Every verb, every hour')}</section>}
    </nav>
  );
}

export function TwelveHours() {
  const { go } = useNav();
  const hourOf = useHours();
  const [shown, show] = useDraft('clock', 'present');
  const t = tenseById(shown as TenseId);
  const lit = TENSES.filter(r => hourOf(r.id).lit).length;
  return (
    <div className="bk-hours">
      <h2>The clock</h2>
      <p>Touch an hour. The same sentence changes its tense.</p>
      <div className="bk-hours-dial">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="97" fill="#fffaf0" stroke="#c79a4a" strokeWidth="2.4" /><circle cx="100" cy="100" r="93" fill="none" stroke="#c79a4a" strokeWidth=".6" />
          <path d={rosette(100, 100, 50, { waves: 16, lines: 8, depth: 0.27 })} fill="none" stroke="#c79a4a" strokeWidth=".35" opacity=".8" />
          <circle cx="100" cy="100" r="53" fill="none" stroke="#c79a4a" strokeWidth=".6" />
          <path className="bk-hours-hand" style={{ transform: `rotate(${t.hour * 30}deg)`, transformOrigin: '100px 100px' }} d="M98.6 108L99 62A4 4 0 1 1 101 62L101.4 108Z" fill="#14244b" />
          <circle cx="100" cy="100" r="4" fill="#c79a4a" />
        </svg>
        {TENSES.map(x => {
          const [left, top] = onDial(50, 50, 37.5, x.hour);
          return (
            <button key={x.id} type="button" className={`is-${x.ink}${hourOf(x.id).lit ? ' is-lit' : ''}`} style={{ left: `${left}%`, top: `${top}%` }}
              aria-pressed={x.id === t.id} aria-label={x.name} onClick={() => show(x.id)}>{x.roman}</button>
          );
        })}
      </div>
      <div className={`bk-hours-text is-${t.ink}`} aria-live="polite">
        <h3 lang="fr">{typo(t.name)}</h3>
        <p>{typo(t.use)}</p>
        <p className="bk-hours-fr" lang="fr"><Rich text={t.example[0]} /></p>
        <p className="bk-en">{typo(t.example[1])}</p>
        <button type="button" className="bk-link" onClick={() => go(t.id)}>Go to hour {t.roman}</button>
      </div>
      <p className="bk-hours-count">{lit} of {TENSES.length} hours lit</p>
    </div>
  );
}

/* ── The dial with three hours ────────────────────────────────────────────── */

const INKS: Ink[] = ['past', 'now', 'next'];
const TURNED: { who: string; forms: [string, string, string]; rest: string; en: [string, string, string] }[] = [
  { who: 'Léna', forms: ['a ouvert', 'ouvre', 'ouvrira'], rest: ' la boutique.', en: ['Léna opened the shop.', 'Léna is opening the shop.', 'Léna will open the shop.'] },
  { who: 'Il', forms: ['a neigé', 'neige', 'neigera'], rest: ' sur Besançon.', en: ['It snowed on Besançon.', 'It is snowing on Besançon.', 'It will snow on Besançon.'] },
  { who: 'Nous', forms: ['avons pris', 'prenons', 'prendrons'], rest: ' le train.', en: ['We took the train.', 'We are taking the train.', 'We will take the train.'] },
  { who: 'Émile', forms: ['a écrit', 'écrit', 'écrira'], rest: ' une lettre.', en: ['Émile wrote a letter.', 'Émile is writing a letter.', 'Émile will write a letter.'] },
];

export function TurnTheHand() {
  const [day, setDay] = useDraft('hand/day', '1');
  const [which, setWhich] = useDraft('hand/which', '0');
  const at = Number(day);
  const s = TURNED[Number(which)];
  return (
    <div className="bk-turned">
      <DayDial at={at} onSet={i => setDay(String(i))} name="When" />
      <div className={`bk-turned-text is-${INKS[at]}`} aria-live="polite">
        <p lang="fr"><Rich text={`${s.who} **${s.forms[at]}**${s.rest}`} /></p>
        <p className="bk-en">{s.en[at]}</p>
      </div>
      <div className="bk-tabs" role="group" aria-label="Sentence">
        {TURNED.map((x, i) => <button key={x.who} type="button" aria-pressed={i === Number(which)} onClick={() => setWhich(String(i))} lang="fr">{['ouvrir', 'neiger', 'prendre', 'écrire'][i]}</button>)}
      </div>
    </div>
  );
}

const LINE: TenseId[] = ['passe-anterieur', 'plus-que-parfait', 'passe-simple', 'passe-compose', 'imparfait', 'passe-recent', 'present', 'futur-proche', 'futur-anterieur', 'futur-simple'];
/** « Le passé composé » → « Passé composé »: a table does without the article. */
const lineName = (name: string) => { const bare = name.replace(/^(Le |L')/, ''); return bare[0].toUpperCase() + bare.slice(1); };
export function LineOfTime() {
  const row = (id: TenseId) => {
    const t = tenseById(id);
    return (
      <li key={id} className={`is-${t.ink}${id === 'present' ? ' is-here' : ''}${id === 'imparfait' ? ' is-long' : ''}`}>
        <span className="bk-line-name" lang="fr">{lineName(t.name)}</span>
        <span><span lang="fr"><Rich text={t.short[0]} /></span> <span className="bk-en">{typo(t.short[1])}</span></span>
      </li>
    );
  };
  return (
    <div className="bk-line">
      <ol>{LINE.map(row)}</ol>
      <p>And two that stand beside the line, because they are not facts:</p>
      <ol className="is-beside">{(['conditionnel', 'subjonctif'] as const).map(row)}</ol>
    </div>
  );
}

export function Inks() {
  return (
    <div className="bk-inks">
      <p>The verbs are printed in the ink of their time.</p>
      <dl>
        <div className="is-past"><dt lang="fr">elle <b>est partie</b></dt><dd>Blue: before.</dd></div>
        <div className="is-now"><dt lang="fr">elle <b>part</b></dt><dd>Red: now.</dd></div>
        <div className="is-next"><dt lang="fr">elle <b>partira</b></dt><dd>Green: after.</dd></div>
        <div className="is-if"><dt lang="fr">elle <b>partirait</b></dt><dd>Violet: only imagined.</dd></div>
      </dl>
    </div>
  );
}

/* ── In the chapters ──────────────────────────────────────────────────────── */

export interface SinceText { label: string; words: [string, string, string] }
export function Since({ data }: Given) {
  const { label, words } = data as SinceText;
  return (
    <svg className="bk-since" viewBox="0 0 240 46" role="img" aria-label={label}>
      <path d="M8 26H232" stroke="#14244b" strokeWidth=".8" strokeDasharray="2 3" />
      <path d="M58 26H168" stroke="#b0222f" strokeWidth="5" strokeLinecap="round" />
      <circle cx="58" cy="26" r="5" fill="#fffaf0" stroke="#b0222f" strokeWidth="2" /><path d="M168 12V40" stroke="#b0222f" strokeWidth="2" />
      <g className="bk-hand" fontSize="13" textAnchor="middle"><text x="58" y="13" fill="#14244b">{words[0]}</text><text x="113" y="18" fill="#b0222f">{words[1]}</text><text x="174" y="17" fill="#14244b" textAnchor="start">{words[2]}</text></g>
    </svg>
  );
}

const PEOPLE = ['je', 'tu', 'elle', 'nous', 'vous', 'ils'];
export interface WheelVerb { verb: string; forms: string[]; j?: true }
export interface WheelText { verbs: WheelVerb[]; ink: Ink; caption: string; /** The subject comes after « que », as the subjunctive needs. */ que?: true }

/** `arg`: the name under which the wheel keeps its place. */
export function Wheel({ arg: id, data }: Given) {
  const { verbs, ink, caption, que } = data as WheelText;
  // The wheel keeps turning the same way: the turn is counted, not the person.
  const [turn, setTurn] = useDraft(`${id}/turn`, '0');
  const [which, setWhich] = useDraft(`${id}/verb`, '0');
  const n = Number(turn);
  const person = ((n % 6) + 6) % 6;
  const v = verbs[Number(which)];
  const [start, end] = v.forms[person].split('|');
  const who = (que ? (/^[ei]/.test(PEOPLE[person]) ? 'qu’' : 'que ') : '') + (person === 0 && v.j ? 'j’' : `${PEOPLE[person]} `);
  const toPerson = (i: number) => { let d = ((i - person) % 6 + 6) % 6; if (d > 3) d -= 6; setTurn(String(n + d)); };
  return (
    <div className={`bk-wheel is-${ink}`}>
      <div className="bk-wheel-works">
        <svg viewBox="0 0 150 128" aria-hidden="true">
          <g style={{ transform: `rotate(${n * -60}deg)`, transformOrigin: '60px 64px' }} className="bk-wheel-turns">
            <path d={gear(60, 64, 54, 36, 5)} fill="#d9b062" stroke="#8a5f1d" strokeWidth=".8" /><circle cx="60" cy="64" r="49" fill="#fffaf0" stroke="#8a5f1d" strokeWidth=".8" />
            {PEOPLE.map((p, i) => <text key={p} className="bk-wheel-who" textAnchor="middle" fontSize="12" fill={i === person ? '#14244b' : '#7c6b4c'} fontWeight={i === person ? 700 : 400} transform={`rotate(${i * 60} 60 64) translate(91.5 68)`}>{p}</text>)}
            <path d={ticks(60, 64, 44, 48, 36)} stroke="#c79a4a" strokeWidth=".6" />
          </g>
          <g style={{ transform: `rotate(${n * 180 + 7.5}deg)`, transformOrigin: '60px 64px' }} className="bk-wheel-turns"><path d={gear(60, 64, 13, 11, 3)} fill="#c98a4b" stroke="#7a4a1a" strokeWidth=".8" /><circle cx="60" cy="64" r="4" fill="#7a4a1a" /></g>
          <path d="M122 64L136 56V72Z" fill="#a3202d" />
        </svg>
        <p className="bk-wheel-form" lang="fr" aria-live="polite">
          <span>{who}</span>{start}<b>{end.split(/(\([^)]+\))/).map((p, i) => (p.startsWith('(') ? <s key={i}>{p.slice(1, -1)}</s> : p))}</b>
        </p>
      </div>
      <div className="bk-wheel-people" role="group" aria-label="Person">
        {PEOPLE.map((p, i) => <button key={p} type="button" aria-pressed={i === person} onClick={() => toPerson(i)} lang="fr">{p}</button>)}
      </div>
      <div className="bk-tabs" role="group" aria-label="Verb">
        {verbs.map((x, i) => <button key={x.verb} type="button" aria-pressed={i === Number(which)} onClick={() => setWhich(String(i))} lang="fr">{x.verb}</button>)}
      </div>
      <p className="bk-small">{caption}</p>
    </div>
  );
}

export function Builder({ data }: Given) {
  const rows = data as [string, string, string, string][];
  return (
    <div className="bk-builder">
      <p className="bk-builder-heads" aria-hidden="true"><span>helper</span><span>participle</span></p>
      {rows.map(([who, helper, part, verb]) => (
        <p key={verb} lang="fr"><span>{who}</span><b>{helper}</b><b>{part}</b><small>{verb}</small></p>
      ))}
      <p className="bk-small"><Rich text="*-er* gives *-é*. Verbs like *finir* give *-i*, verbs like *attendre* give *-u*." /></p>
    </div>
  );
}

export interface HouseText { label: string; words: [number, number, string][]; more: string[] }
export function House({ data }: Given) {
  const { label, words, more } = data as HouseText;
  return (
    <svg className="bk-house" viewBox="0 0 300 172" role="img" aria-label={label}>
      <path d="M96 60L166 18L236 60V150H96Z" fill="#f0d9a6" stroke="#14244b" strokeWidth="1.4" /><path d="M88 64L166 16L244 64" fill="none" stroke="#a3202d" strokeWidth="5" strokeLinejoin="round" />
      <path d="M96 100H196M96 150H236" stroke="#14244b" strokeWidth="1.2" />
      <path d="M196 150V140H205V130H214V120H223V110H232V100" fill="none" stroke="#14244b" strokeWidth="1.4" />
      <path d="M96 150V112H118V150" fill="#a3202d" stroke="#14244b" strokeWidth="1.2" /><circle cx="114" cy="132" r="1.6" fill="#f7dc9a" />
      <path d="M8 150H292" stroke="#14244b" strokeWidth="1.4" />
      <g stroke="#2a4f97" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M58 128H88M83 124L88 128L83 132" /><path d="M88 143H58M63 139L58 143L63 147" />
        <path d="M206 126L222 107M216.4 108L222 107L222 112.7" /><path d="M239 112L223 133M229 131.6L223 133L222.6 127" />
        <path d="M254 66C262 82 262 104 257 140M252.6 134.6L257 140L261.6 134.6" />
      </g>
      <g className="bk-house-words" fontSize="11">{words.map(([x, y, w]) => <text key={w} x={x} y={y} textAnchor="middle">{w}</text>)}</g>
      {more.map((w, i) => <text key={w} x="8" y={20 + i * 11} className="bk-house-more">{w}</text>)}
    </svg>
  );
}

export interface StreetText { scene: { id: string; fr: string; en: string }[]; acts: { fr: string; en: string }[] }

export function StreetScene({ data }: Given) {
  const { scene, acts: events } = data as StreetText;
  const [painted, setPainted] = useDraft('street/painted', '');
  const [acts, setActs] = useDraft('street/acts', '0');
  const on = painted.split(' ').filter(Boolean);
  const n = Number(acts);
  const toggle = (id: string) => setPainted((on.includes(id) ? on.filter(x => x !== id) : [...on, id]).join(' '));
  return (
    <div className="bk-scene-box">
      <div className="bk-frame-art"><Street snow={on.includes('snow')} lamp={on.includes('lamp')} clocks={on.includes('clocks')} visitor={n > 0} door={n > 1} stopped={n > 2} /></div>
      <div className="bk-scene-lists">
        <div>
          <h4>Paint it <small lang="fr">imparfait</small></h4>
          {scene.map(s => <button key={s.id} type="button" className="is-wave" aria-pressed={on.includes(s.id)} onClick={() => toggle(s.id)}><span lang="fr"><Rich text={s.fr} /></span><small>{s.en}</small></button>)}
        </div>
        <div>
          <h4>Then it happens <small lang="fr">passé composé</small></h4>
          {events.map((a, i) => <button key={a.en} type="button" aria-pressed={i < n} disabled={i > n} onClick={() => setActs(String(i < n ? i : i + 1))}><span lang="fr"><Rich text={a.fr} /></span><small>{a.en}</small></button>)}
        </div>
      </div>
      <p className="bk-scene-say">{n === 0 && !on.length ? 'The street is empty and still.' : n === 0 ? 'It goes on and on. You could look at it for an hour.' : n < 3 ? 'That happened once. The rest goes on around it.' : 'Snow, lamp, ticking: still there. Three events: over, and in order.'}</p>
    </div>
  );
}

export function Colophon() {
  const hourOf = useHours();
  const { close, go } = useNav();
  const lit = TENSES.filter(t => hourOf(t.id).lit);
  const all = lit.length === TENSES.length && hourOf('midi').lit;
  return (
    <div className="bk-colophon">
      <svg viewBox="0 0 160 160" aria-hidden="true">
        <circle cx="80" cy="80" r="76" fill="#fffaf0" stroke="#c79a4a" strokeWidth="2" />
        <path d={rosette(80, 80, 44, { waves: 16, lines: 8, depth: 0.27 })} fill="none" stroke="#c79a4a" strokeWidth=".4" opacity=".8" />
        {TENSES.map(t => { const [x, y] = onDial(80, 80, 60, t.hour); return <text key={t.id} x={x} y={y + 5} textAnchor="middle" fontSize="13" className="bk-cover-serif" fill={lit.includes(t) ? '#a3202d' : '#c9b98f'}>{t.roman}</text>; })}
        {/* Ten to noon, where it had stopped; at the end, the two hands on twelve. */}
        <path d={all ? 'M80 80V56M80 80V37' : 'M80 80L70.5 58.7M80 80L42 57'} stroke="#14244b" strokeWidth="2.4" strokeLinecap="round" /><circle cx="80" cy="80" r="3.4" fill="#14244b" />
      </svg>
      <h2>{all ? 'The clock is going' : `${lit.length} of ${TENSES.length} hours lit`}</h2>
      <p>{all ? 'You have done every exercise of this book. Close it and look at its cover: the clock has started again, and it is on time.' : 'Do the exercises of a chapter and its hour lights up. When the twelve hours are lit and the twelve strokes of noon have sounded, close the book and look at its cover.'}</p>
      <div className="bk-colophon-go">
        <button type="button" className="bk-link" onClick={() => go('contents')}>Back to the contents</button>
        <button type="button" className="bk-link" onClick={close}>Close the book</button>
      </div>
      <p className="bk-caps is-small">Learn French with Natives</p>
    </div>
  );
}

/** The opening page of a chapter. */
export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  return (
    <div className="bk-plate">
      <p className="bk-caps">{chapter.id === 'midi' ? 'The end of the story' : `Hour ${chapter.mark}`}</p>
      <h2 lang="fr">{typo(chapter.name)}</h2>
      <div className="bk-plate-frame"><Plate tense={chapter.id as TenseId | 'midi'} /></div>
      <p className="bk-plate-line" lang="fr">{typo(line)}</p>
      <p className="bk-plate-en">{typo(en)}</p>
    </div>
  );
}

/** At the end of a chapter: its exercises, and its hour when it is lit. */
export function Hour({ chapter }: { chapter: string }) {
  const { go } = useNav();
  const { list, lit } = useHours()(chapter as TenseId | 'midi');
  const roman = chapter === 'midi' ? '' : tenseById(chapter as TenseId).roman;
  return (
    <div className={`bk-hour${lit ? ' is-lit' : ''}`}>
      {roman ? <svg viewBox="0 0 80 80" aria-hidden="true"><path d={gear(40, 40, 33, 24, 5)} /><circle cx="40" cy="40" r="28" /><text x="40" y="48" textAnchor="middle" fontSize="23" className="bk-cover-serif">{roman}</text></svg> : <NoonWheel />}
      <div>
        <h3>{roman ? (lit ? `Hour ${roman} is lit` : `To light hour ${roman}`) : lit ? 'It is noon' : 'To make it strike noon'}</h3>
        <ul>{list.map(({ ex, sheet, result }) => (
          <li key={ex.id}><button type="button" className="bk-link" onClick={() => go(sheet)}>{typo(ex.title)}</button><span>{result.done === 0 ? 'not started' : result.done < result.total ? `${result.done} of ${result.total} done` : `${result.right} right out of ${result.total}`}</span></li>
        ))}</ul>
      </div>
    </div>
  );
}
