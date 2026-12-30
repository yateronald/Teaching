// The pages of « Bonjour, Montréal ! » that are not games: the poster of a month, the
// scene, the words, the examples one can hear, Rose’s letter, and the first and last pages.
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { useBook } from '../inside/book';
import { Shut } from '../inside/Closed';
import { useNav } from '../inside/nav';
import { stateOf } from '../inside/results';
import { isHere, voiceOf } from '../inside/rounds';
import { Rich } from '../inside/Text';
import type { Chapter, Given } from '../inside/types';
import { typo } from '../inside/typo';
import { canSay, hush, say, useSaying, wait } from '../inside/voice';
import { setName, useDraft, useKept } from '../store';
import { Balcony, Brick, Door, Lamp, P, Pane, Skyline, Snow, Stair, Tree } from './art/kit';
import { Person, type Who } from './art/people';
import { PLATES } from './art/plateList';
import { StageArt } from './art/stages';
import { Portrait, Thing, THINGS } from './art/things';
import { LETTER, MONTHS } from './chapters';
import { lineOf } from './letter';
import type { PhrasesData, SceneData, TilesData, WordsData } from './types';
import { Head, Page, Say } from './ui';

export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  const Art = PLATES[chapter.id];
  return (
    <Page className="mt-plate">
      <div className="mt-plate-art"><Art /></div>
      <div className="mt-plate-text">
        <p className="mt-month"><span>{chapter.mark}</span> <b lang="fr">{MONTHS[chapter.id][0]}</b></p>
        <h2 lang="fr">{typo(chapter.name)}</h2>
        <p className="mt-plate-line"><Say text={line} /><b lang="fr">{typo(`« ${line} »`)}</b></p>
        <p className="mt-plate-en">{typo(en)}</p>
      </div>
    </Page>
  );
}

const NAMES: Partial<Record<Who, string>> = { nadia: 'Nadia', karim: 'Karim', emma: 'Emma', gagnon: 'Mme Gagnon', vendeur: 'Le vendeur', passant: 'Un passant', paulo: 'Paulo', chef: 'Le chef', docteur: 'Le médecin', rose: 'Rose' };
const VOICE: Partial<Record<Who, 'm' | 'f2' | 'm2'>> = { karim: 'm', vendeur: 'm', passant: 'm', paulo: 'm', emma: 'f2', rose: 'f2', chef: 'm2', docteur: 'm2' };

/** A scene to listen to; then the reader takes the part of Nadia, and the book waits. */
export function Scene({ data, arg }: Given) {
  const d = data as SceneData;
  const at = useRef<HTMLDivElement>(null);
  const [line, setLine] = useDraft(`scene/${arg}`, '');
  const [mine, setMine] = useDraft(`scene/${arg}/nadia`, '');
  const [bare, setBare] = useDraft(`scene/${arg}/bare`, '');
  const now = line ? Number(line.split('.')[0]) : -1;
  const latest = useRef(line);
  useEffect(() => { latest.current = line; });
  /** From this line on, or this one only. */
  const play = async (from: number, only: boolean, asNadia: boolean) => {
    const run = `${Date.now() % 1e6}`;
    for (let i = from; i < (only ? from + 1 : d.lines.length); i++) {
      if (i > from && (!isHere(at) || !latest.current.endsWith(`.${run}`))) return;
      setLine(`${i}.${run}`);
      const l = d.lines[i], text = voiceOf(l), v = VOICE[l.who], turn = asNadia && l.who === 'nadia';
      await wait(20);
      const pause = 1400 + l.fr.length * 62;
      await (turn ? wait(pause) : Promise.race([Promise.all([say(text, v), wait(canSay(text, v) ? 500 : pause)]), wait(9000)]));
      await wait(only ? 0 : 320);
    }
    if (latest.current.endsWith(`.${run}`)) setLine('');
  };
  const start = (asNadia: boolean) => {
    hush();
    if (line && !!mine === asNadia) { setLine(''); return; }
    setMine(asNadia ? '1' : '');
    void play(0, false, asNadia);
  };
  const busy = line !== '';
  return (
    <Page at={at} className={`mt-scene${bare ? ' is-bare' : ''}`}>
      <div className="mt-stage-frame"><StageArt back={d.back} cast={d.cast} talking={now < 0 ? undefined : d.lines[now].who} /></div>
      <Head fr={d.fr} en={d.en} />
      <ol>{d.lines.map((l, i) => {
        const turn = i === now && !!mine && l.who === 'nadia';
        return (
          <li key={i} className={i > 0 && d.lines[i - 1].who === l.who ? 'is-same' : ''}><button type="button" className={`${i === now ? 'is-on' : ''}${turn ? ' is-turn' : ''}`} onClick={() => { setMine(''); void play(i, true, false); }}>
            <Portrait who={l.who} talk={i === now} />
            <span><i>{turn ? 'Your turn: say it aloud' : <span lang="fr">{NAMES[l.who]}</span>}</i><b lang="fr">{typo(l.fr)}</b><small>{typo(l.en)}</small></span>
          </button></li>
        );
      })}</ol>
      <div className="mt-buttons">
        <button type="button" className="mt-btn" onClick={() => start(false)}>{busy && !mine ? 'Stop' : 'Listen'}</button>
        <button type="button" className="mt-btn" onClick={() => start(true)}>{busy && mine ? 'Stop' : 'Be Nadia'}</button>
        <button type="button" className="mt-btn is-plain" aria-pressed={!!bare} onClick={() => setBare(bare ? '' : '1')}>{bare ? 'Show the English' : 'Hide the English'}</button>
      </div>
    </Page>
  );
}

export function Words({ data, arg }: Given) {
  const d = data as WordsData;
  const on = useSaying();
  const at = useRef<HTMLDivElement>(null);
  const [all, setAll] = useDraft(`words/${arg}/all`, '');
  const [bare, setBare] = useDraft(`words/${arg}/bare`, '');
  const latest = useRef(all);
  useEffect(() => { latest.current = all; });
  const listen = async () => {
    if (all) { setAll(''); hush(); return; }
    const run = String(Math.random());
    setAll(run);
    await wait(20);
    for (const w of d.words) {
      if (!isHere(at) || latest.current !== run) break;
      await Promise.race([Promise.all([say(voiceOf(w)), wait(800)]), wait(4000)]);
      await wait(380);
    }
    if (latest.current === run) setAll('');
  };
  return (
    <Page at={at} className={`mt-words${bare ? ' is-bare' : ''}`}>
      <Head fr={d.fr} en={d.en} />
      <ul>{d.words.map(w => {
        const text = voiceOf(w);
        return <li key={w.fr}><button type="button" className={on === text ? 'is-on' : ''} onClick={() => { setAll(''); void say(text); }}><Thing id={w.pic} /><b lang="fr">{typo(w.fr)}</b><small>{typo(w.en)}</small></button></li>;
      })}</ul>
      <div className="mt-buttons">
        <button type="button" className="mt-btn" onClick={() => { void listen(); }}>{all ? 'Stop' : 'Listen to them all'}</button>
        <button type="button" className="mt-btn is-plain" aria-pressed={!!bare} onClick={() => setBare(bare ? '' : '1')}>{bare ? 'Show the words' : 'Hide the words'}</button>
      </div>
    </Page>
  );
}

/* ── Pieces of the pages of grammar ───────────────────────────────────────── */

export function Phrases({ data }: Given) {
  const { rows } = data as PhrasesData;
  return (
    <dl className={`mt-phrases${rows.length > 3 && rows.every(r => r.fr.length < 21) ? ' is-two' : ''}`}>{rows.map(r => {
      const text = r.say ?? r.fr.replace(/\*\*/g, '');
      return <div key={r.fr}><Say text={text} voice={r.v} label={`Listen: ${text}`} /><dt lang="fr"><Rich text={r.fr} /></dt><dd>{typo(r.en)}</dd></div>;
    })}</dl>
  );
}

export function Tiles({ data }: Given) {
  const { cols, tiles } = data as TilesData;
  const on = useSaying();
  return (
    <ul className={`mt-tiles${cols > 6 ? ' is-seven' : ''}${tiles.length === 7 ? ' is-week' : ''}`} style={{ '--cols': cols } as CSSProperties}>{tiles.map((t, i) => {
      const inside = <>{t.big && <strong>{t.big}</strong>}<span lang="fr">{typo(t.fr)}</span>{t.en && <small>{t.en}</small>}</>;
      return <li key={i}>{canSay(voiceOf(t)) ? <button type="button" className={on === voiceOf(t) ? 'is-on' : ''} onClick={() => { void say(voiceOf(t)); }}>{inside}</button> : <div>{inside}</div>}</li>;
    })}</ul>
  );
}

const ALPHABET: Record<string, [string, string]> = {
  A: ['a', 'ah'], B: ['bé', 'bay'], C: ['cé', 'say'], D: ['dé', 'day'], E: ['e', 'uh'], F: ['effe', 'eff'], G: ['gé', 'zhay'], H: ['ache', 'ash'], I: ['i', 'ee'], J: ['ji', 'zhee'], K: ['ka', 'kah'], L: ['elle', 'ell'], M: ['emme', 'emm'],
  N: ['enne', 'enn'], O: ['o', 'oh'], P: ['pé', 'pay'], Q: ['cu', 'kew'], R: ['erre', 'air'], S: ['esse', 'ess'], T: ['té', 'tay'], U: ['u', 'ew'], V: ['vé', 'vay'], W: ['double vé', 'doobluh vay'], X: ['ixe', 'eeks'], Y: ['i grec', 'ee grek'], Z: ['zède', 'zed'],
};
/** The reader’s name, letter by letter. */
export function Letters() {
  const name = useKept(k => k.name);
  const shown = (name || 'Nadia').normalize('NFD').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 10);
  return (
    <div className={`mt-letters${shown.length > 7 ? ' is-long' : ''}`}>
      <label><span>My name</span><input value={name} onChange={e => setName(e.target.value)} placeholder="Nadia" maxLength={40} autoComplete="off" spellCheck={false} /></label>
      <ol>{[...shown].map((c, i) => <li key={i}><strong>{c}</strong><span lang="fr">{ALPHABET[c][0]}</span><small>{ALPHABET[c][1]}</small></li>)}</ol>
    </div>
  );
}

const box = <><path d="M-17 -20H17V14H-17Z" fill={P.wood} /><path d="M-17 -20H17V-12H-17Z" fill={P.woodD} opacity=".55" /></>;
const lamp = <><path d="M-9 -3L-5 -15H5L9 -3Z" fill={P.red} /><path d="M0 -3V8M-6 9H6" stroke={P.ink} strokeWidth="2.6" strokeLinecap="round" /></>;
const at = (x: number, y: number, what: ReactNode) => <g transform={`translate(${x} ${y})`}>{what}</g>;
const PLACES: [string, string, ReactNode][] = [
  ['sur', 'on', <>{at(0, 16, box)}{at(0, -14, lamp)}</>],
  ['sous', 'under', <><path d="M-26 -14H26V-9H-26ZM-22 -9V30M22 -9V30" fill={P.woodD} stroke={P.woodD} strokeWidth="3" />{at(0, 20, lamp)}</>],
  ['dans', 'in', <>{at(0, 0, lamp)}<path d="M-19 0H19V30H-19Z" fill={P.wood} /><path d="M-19 0H19V6H-19Z" fill={P.woodD} opacity=".55" /></>],
  ['devant', 'in front of', <>{at(6, 10, box)}{at(-10, 20, lamp)}</>],
  ['derrière', 'behind', <>{at(12, 4, lamp)}{at(-2, 16, box)}</>],
  ['à côté de', 'beside', <>{at(-12, 16, box)}{at(20, 20, lamp)}</>],
  ['entre', 'between', <><g transform="translate(-25 18) scale(.72)">{box}</g><g transform="translate(25 18) scale(.72)">{box}</g>{at(0, 20, lamp)}</>],
  ['au milieu de', 'in the middle of', <><ellipse cy="18" rx="33" ry="13" fill={P.teal} /><ellipse cy="18" rx="26" ry="9" fill="none" stroke={P.cream} strokeWidth="1.6" />{at(0, 9, lamp)}</>],
];
export const Where = () => <ul className="mt-where">{PLACES.map(([fr, en, art]) => <li key={fr}><svg viewBox="-40 -36 80 70" aria-hidden="true">{art}</svg><b lang="fr">{typo(fr)}</b><small>{en}</small></li>)}</ul>;

/* ── Rose’s letter, at the end of every month ─────────────────────────────── */

/** A word one cannot read yet. */
function Scribble({ n, seed }: { n: number; seed: number }) {
  const w = 3 + n * 4.4;
  const d = Array.from({ length: Math.max(1, n) }, (_, i) => { const x = 2 + i * 4.4, up = (seed * 7 + i * 5) % 6; return `Q${(x + 1).toFixed(1)} ${up === 0 ? 1 : up === 1 ? 14 : 5} ${(x + 2.4).toFixed(1)} 9T${(x + 4.4).toFixed(1)} 8`; }).join('');
  return <svg viewBox={`0 0 ${w.toFixed(1)} 15`} style={{ width: `${(w / 11).toFixed(2)}em` }} aria-hidden="true"><path d={`M1 9${d}`} fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" /></svg>;
}

export function Done({ chapter }: { chapter: string }) {
  const book = useBook();
  const { go } = useNav();
  const answers = useKept(k => k.answers);
  const [open, setOpen] = useDraft(`letter/${chapter}`, '');
  const { list, done, total, lit } = stateOf(book, [chapter], answers);
  const read = new Set(LETTER.map(([id]) => id).filter(id => lineOf(id) && stateOf(book, [id], answers).lit));
  const next = book.chapters[book.chapters.findIndex(c => c.id === chapter) + 1];
  const all = read.size === LETTER.length, shown = open ? lineOf(open) : undefined;
  const left = total - done;
  return (
    <Page className="mt-done">
      <Head fr="La lettre de Rose" en={all ? 'You have read the whole letter.' : lit ? `One more line: you can now read ${read.size} of 12.` : `${left === 1 ? 'One exercise' : `${left} exercises`} to finish, and you read one more line.`} />
      <div className="mt-letter">
        <p>{LETTER.map(([id, words], i) => (
          <span key={id} className={i === 0 || i === LETTER.length - 1 ? 'is-block' : undefined}>
            {read.has(id)
              ? <span role="button" tabIndex={0} lang="fr" className={`mt-line${id === chapter ? ' is-new' : ''}`} aria-pressed={open === id} onClick={() => setOpen(open === id ? '' : id)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(open === id ? '' : id); } }}>{typo(lineOf(id)!.fr)}</span>
              : <span className={`mt-scribble${id === chapter ? ' is-next' : ''}`} role="img" aria-label="A line you cannot read yet">{words.map((n, k) => <Scribble key={k} n={n} seed={i * 13 + k} />)}</span>}{' '}
          </span>
        ))}</p>
        <p className="mt-signed">{read.has('janvier') ? 'Rose' : <Scribble n={4} seed={3} />}</p>
      </div>
      <p className="mt-gloss" role="status">{shown ? typo(shown.en) : read.size ? 'Touch a line you can read to see it in English.' : 'For now, it could be anything. A recipe? A love letter?'}</p>
      {!lit && <ul className="mt-left">{list.map(({ ex, sheet, result }) => <li key={ex.id} className={result.done === result.total ? 'is-done' : ''}><button type="button" onClick={() => go(sheet)}><svg viewBox="0 0 16 20" aria-hidden="true"><path d="M0 0H16V20H0Z" fill={P.cream} /><path d="M2 2H14V18H2Z" fill={result.done === result.total ? P.lamp : P.night} /><path d="M8 2V18M2 8H14" stroke={P.cream} strokeWidth="1.2" /></svg><span lang="fr">{typo(ex.title)}</span></button></li>)}</ul>}
      {next ? <button type="button" className={`mt-btn${lit ? '' : ' is-plain'}`} onClick={() => go(next.id)}><span lang="fr">{MONTHS[next.id][0]}</span>: <span lang="fr">{typo(next.name)}</span></button> : <button type="button" className="mt-btn" onClick={() => go('annee')}>Look back at the year</button>}
    </Page>
  );
}

/* ── The first pages, and the last ones ───────────────────────────────────── */

export function Bookplate() {
  const name = useKept(k => k.name);
  return (
    <Page className="mt-bookplate">
      <svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><Brick x={0} y={0} w={300} h={420} seed={11} /><Brick x={0} y={0} w={300} h={420} fill="none" seed={23} /></svg>
      <div className="mt-bells">
        <p className="mt-caps">12, rue des Érables</p>
        <div><span>E. Tremblay</span><i /></div>
        <label><span className="mt-hidden">Your name</span><input value={name} onChange={e => setName(e.target.value)} placeholder="your name here" maxLength={40} autoComplete="off" spellCheck={false} /><i /></label>
        <div><span>K. Alaoui</span><i /></div>
        <div><span>Mme Gagnon</span><i /></div>
        <small>This book is yours. It keeps your name, your answers and your page.</small>
      </div>
    </Page>
  );
}

const Street = () => (
  <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMax slice" className="mt-street" aria-hidden="true">
    <path d="M0 0H300V250H0Z" fill={P.night} /><path d="M0 60Q150 34 300 64V250H0Z" fill="#2b4272" /><path d="M0 122Q150 92 300 126V250H0Z" fill="#355087" />
    <Skyline y={212} hill="#294071" tower="#243a68" lit={P.lamp} x={70} />
    <Brick x={18} y={72} w={118} h={146} /><path d="M12 74H142V68H12Z" fill={P.cream} /><path d="M12 69Q40 62 74 66T142 64V69Z" fill="#fff" />
    {[[30, 86, true], [66, 86, false], [102, 86, true], [30, 136, false], [102, 136, true]].map(([x, y, on]) => <Pane key={`${x}.${y}`} x={x as number} y={y as number} w={20} h={28} lit={on as boolean} />)}
    <Door x={64} y={132} w={22} h={41} glow /><Door x={40} y={180} w={20} h={38} fill={P.forest} /><Balcony x={54} y={174} w={84} snow />
    <Stair x={166} y={218} w={-34} h={46} snow /><Tree x={266} y={222} s={0.9} look="bare" /><Lamp x={218} y={222} h={80} on />
    <path d="M-4 216Q90 206 170 214T304 210V254H-4Z" fill={P.snow} />
    <g transform="translate(196 238) scale(.5)"><Person who="nadia" legs="walk" boots={P.ink} turn={-1} /></g>
    <Snow w={300} h={250} few />
  </svg>
);

export function TitlePage() {
  const { go } = useNav();
  return (
    <Page className="mt-title">
      <div className="mt-title-text">
        <p className="mt-caps">Learn French with Natives</p>
        <h2 lang="fr"><span>Bonjour,</span> <span>{typo('Montréal !')}</span></h2>
        <p>French from the very first word, for adults. Twelve months in Montréal with Nadia, who arrives in January and does not understand anything yet.</p>
        <button type="button" className="mt-btn is-light" onClick={() => go('janvier')}>Start in January</button>
      </div>
      <Street />
    </Page>
  );
}

export function Contents() {
  const { go, pageOf } = useNav();
  const book = useBook();
  const answers = useKept(k => k.answers);
  const lit = new Set(book.chapters.filter(c => stateOf(book, [c.id], answers).lit).map(c => c.id));
  return (
    <Page className="mt-contents">
      <nav aria-label="Contents">
        <Head fr="Douze mois" en={lit.size ? `${lit.size} of 12 windows lit.` : 'Finish the exercises of a month, and its window lights up.'} />
        <div className="mt-house">
          <svg viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10H300V26H0Z" fill={P.cream} /><path d="M0 12Q40 2 92 7T190 6T300 9V13H0Z" fill="#fff" /></svg>
          <ol>{book.chapters.map(c => (
            <li key={c.id}><button type="button" className={lit.has(c.id) ? 'is-lit' : ''} onClick={() => go(c.id)}>
              <small><span lang="fr">{MONTHS[c.id][0]}</span><Shut to={c.id} /></small><b lang="fr">{typo(c.name)}</b><em>{pageOf(c.id)}</em>
            </button></li>
          ))}</ol>
        </div>
      </nav>
    </Page>
  );
}

const TIPS: [string, string, string][] = [
  ['telephone', 'Listen first', 'Every little speaker is a real recording by a French voice. Listen, then repeat aloud, even badly.'],
  ['nadia', 'Be Nadia', 'In the scenes, press **Be Nadia**: her lines go silent, and the book waits for you to say them.'],
  ['livre', 'Five exercises a month', 'A mistake costs nothing. The book tells you why, and you try again.'],
  ['lettre', 'Read Rose’s letter', 'Nadia found it in her kitchen in January. Each month you finish makes one more line readable.'],
  ['montre', 'Twenty minutes a day', 'One month of the book takes about a week. There is no hurry: your page is kept.'],
];
export function Guide() {
  return (
    <Page className="mt-guide">
      <Head fr="Mode d’emploi" en="How this book works" />
      <p>No French needed. You will start with a name and a handshake, and end with a dinner where everyone speaks French, you included.</p>
      <ul>{TIPS.map(([pic, t, d]) => <li key={t}>{pic === 'nadia' ? <Portrait who="nadia" /> : <Thing id={pic} />}<div><b>{t}</b><p><Rich text={d} /></p></div></li>)}</ul>
    </Page>
  );
}

const SOUVENIRS: Record<string, keyof typeof THINGS> = { janvier: 'valise', fevrier: 'manteau', mars: 'cafe', avril: 'musee', mai: 'reveil', juin: 'parents', juillet: 'canape', aout: 'pomme', septembre: 'tablier', octobre: 'medecin', novembre: 'cles', decembre: 'dessert' };
export function Year() {
  const book = useBook();
  const { go } = useNav();
  const name = useKept(k => k.name), answers = useKept(k => k.answers);
  const won = new Set(book.chapters.filter(c => stateOf(book, [c.id], answers).lit).map(c => c.id));
  const all = won.size === book.chapters.length;
  return (
    <Page className="mt-year">
      <Head fr={all ? `Bravo${name ? `, ${name}` : ''} !` : 'Une année à Montréal'} en={all ? 'Twelve months ago, *bonjour* was the only word. Now you can:' : 'What each month teaches you to do. The ones you have finished are in colour.'} />
      <ol>{book.chapters.map(c => <li key={c.id} className={won.has(c.id) ? 'is-won' : ''}><button type="button" onClick={() => go(c.id)}><Thing id={SOUVENIRS[c.id]} /><span><small lang="fr">{MONTHS[c.id][0]}</small><b>{MONTHS[c.id][1]}</b></span></button></li>)}</ol>
      <p className="mt-small">{all ? 'You have reached the end of level A1. The courses of level A2 are waiting for you on the site.' : `${won.size} of 12 months finished.`}</p>
    </Page>
  );
}

export function Colophon() {
  const { close, go } = useNav();
  return (
    <Page className="mt-end">
      <header><h2 lang="fr">{typo('À bientôt !')}</h2><p><Say text="À bientôt !" /> See you soon!</p></header>
      <footer><button type="button" className="mt-btn is-light" onClick={() => go('contents')}>The twelve months</button><button type="button" className="mt-btn is-light" onClick={close}>Close the book</button><small>© 2026 Learn French with Natives</small></footer>
      <Street />
    </Page>
  );
}
