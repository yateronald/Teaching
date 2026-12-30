// The pages of « Où est le chat ? » that are not games: the picture that opens a
// chapter, the words, the little scenes, the end of a chapter, and the first and last pages.
import { useEffect, useRef } from 'react';
import { chime } from '../../audio';
import { useBook } from '../inside/book';
import { Shut } from '../inside/Closed';
import { useNav } from '../inside/nav';
import { stateOf } from '../inside/results';
import type { Chapter, Given } from '../inside/types';
import { typo } from '../inside/typo';
import { setName, useDraft, useKept, useNote } from '../store';
import { CatSide, CatSit } from './art/cat';
import { HIDING, INK_LIST } from './art/inks';
import { Balloon, C, Cut, CutTitle, Flower, Paw, Star } from './art/kit';
import { Doll, Face } from './art/people';
import { Pic } from './art/pics';
import { PLATES } from './art/scenes';
import { StageArt } from './art/stages';
import { ENGLISH } from './chapters';
import { canSay, hush, say, useSaying, wait } from '../inside/voice';
import type { PrizeData, Speaker, TalkData, WordsData } from './types';
import { isHere, voiceOf } from '../inside/rounds';
import { Filou, French, Head, Page, Say } from './ui';

const PLATE_INKS: Record<string, string[]> = { maison: [C.yellow, C.white, C.pink], habits: [C.white, C.yellow, C.red], fete: [C.yellow, C.rose, C.white, C.leaf], manger: [C.red, C.teal, C.violet], couleurs: INK_LIST };
const DARK = new Set(['maison', 'fete']);

/** `en`: the story, then what is said once the cat has been found (« story | found »). */
export function PlatePage({ chapter, line, en }: { chapter: Chapter; line: string; en: string }) {
  const { reduced } = useNav();
  const [found, setFound] = useNote(`cat:${chapter.id}`);
  const Art = PLATES[chapter.id], [x, y] = HIDING[chapter.id], [story, there] = en.split(' | ');
  const find = () => {
    if (!found) { setFound('1'); chime('done'); window.setTimeout(() => { void say('le chat'); }, 500); } else void say('le chat');
  };
  return (
    <div className={`kd-page kd-plate is-${chapter.id}${DARK.has(chapter.id) ? ' is-dark' : ''}${found ? ' is-found' : ''}${reduced ? ' is-still' : ''}`}>
      <Art found={!!found} />
      <svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMax slice" className="kd-hot-layer"><circle cx={x} cy={y} r="36" className="kd-hiding" role="button" tabIndex={0} aria-label={found ? 'Filou: listen' : 'Something is hiding here'} onClick={find} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); find(); } }} /></svg>
      <header>
        <h2 lang="fr"><CutTitle lines={[chapter.name.toUpperCase()]} inks={PLATE_INKS[chapter.id] ?? [C.red, C.blue, C.violet, C.orange, C.teal]} seed={Number(chapter.mark) * 5} /></h2>
        <p lang="fr"><Say text={found ? 'le chat' : 'Où est le chat ?'} />{typo(found ? line : 'Où est le chat ?')}</p>
        <p className="kd-plate-en">{typo(found ? there : story)}</p>
      </header>
    </div>
  );
}

export function Words({ data }: Given) {
  const d = data as WordsData;
  const on = useSaying();
  const at = useRef<HTMLDivElement>(null);
  const [all, setAll] = useDraft('words/all', '');
  const listen = async () => {
    if (all) { setAll(''); hush(); return; }
    const run = String(Math.random());
    setAll(run);
    for (const w of d.words) {
      if (!isHere(at) || latest.current !== run) break;
      await Promise.race([Promise.all([say(voiceOf(w)), wait(700)]), wait(4000)]);
      await wait(260);
    }
    if (latest.current === run) setAll('');
  };
  const latest = useRef(all);
  useEffect(() => { latest.current = all; });
  return (
    <Page at={at} className={`kd-words is-${d.words.length}`}>
      <Head fr={d.fr} en={d.en} />
      <ul>{d.words.map(w => {
        const text = voiceOf(w);
        return <li key={w.fr}><button type="button" className={on === text ? 'is-on' : ''} onClick={() => { setAll(''); void say(text); }}><Pic id={w.pic} /><b><French text={w.fr} /></b><small>{typo(w.en)}</small></button></li>;
      })}</ul>
      <button type="button" className={`kd-btn${all ? ' is-on' : ''}`} onClick={() => { void listen(); }}>{all ? 'Stop' : 'Listen to them all'}</button>
    </Page>
  );
}

const Portrait = ({ who, talk }: { who: Speaker; talk: boolean }) => (who === 'filou'
  ? <svg viewBox="-41 -108 82 82" aria-hidden="true"><CatSit mood="happy" /></svg>
  : <svg viewBox="-42 -46 84 84" aria-hidden="true"><Face who={who} talk={talk} /></svg>);

export function Talk({ data, arg }: Given) {
  const d = data as TalkData;
  const at = useRef<HTMLDivElement>(null);
  const [line, setLine] = useDraft(`talk/${arg}`, '');
  const now = line ? Number(line.split('.')[0]) : -1;
  const latest = useRef(line);
  useEffect(() => { latest.current = line; });
  /** From this line on, or this one only. */
  const play = async (from: number, only: boolean) => {
    const run = `${Date.now() % 1e6}`;
    for (let i = from; i < (only ? from + 1 : d.lines.length); i++) {
      if (i > from && (!isHere(at) || !latest.current.endsWith(`.${run}`))) return;
      setLine(`${i}.${run}`);
      const l = d.lines[i], text = voiceOf(l);
      await wait(20);
      await Promise.race([Promise.all([say(text, l.v), wait(canSay(text, l.v) ? 500 : 1600)]), wait(7000)]);
      await wait(only ? 0 : 350);
    }
    if (latest.current.endsWith(`.${run}`)) setLine('');
  };
  return (
    <Page at={at} className="kd-talk-page">
      <div className="kd-stage-frame"><StageArt stage={d.stage} talking={now < 0 ? undefined : d.lines[now].who} /></div>
      <Head fr={d.fr} en={d.en} />
      <ol className={`is-${d.lines.length}`}>{d.lines.map((l, i) => <li key={l.fr}><button type="button" className={i === now ? 'is-on' : ''} onClick={() => { void play(i, true); }}><Portrait who={l.who} talk={i === now} /><span><b lang="fr">{typo(l.fr)}</b><small>{typo(l.en)}</small></span></button></li>)}</ol>
      <button type="button" className={`kd-btn${line ? ' is-on' : ''}`} onClick={() => { if (line) { setLine(''); hush(); } else void play(0, false); }}>{line ? 'Stop' : d.play ?? 'Listen to the scene'}</button>
    </Page>
  );
}

/** The end of a chapter: the picture one has won, and the games that are left. */
export function Done({ chapter }: { chapter: string }) {
  const book = useBook();
  const { go } = useNav();
  const answers = useKept(k => k.answers);
  const [found] = useNote(`cat:${chapter}`);
  const { list, done, total, lit } = stateOf(book, [chapter], answers);
  const sheet = book.sheets.find(s => s.id === `${chapter}-fin`);
  const prize = sheet?.blocks.find(b => b.k === 'view')?.data as PrizeData | undefined;
  const next = book.chapters[book.chapters.findIndex(c => c.id === chapter) + 1];
  return (
    <Page className={`kd-done${lit ? ' is-lit' : ''}`}>
      <Head fr={lit ? 'Bravo !' : 'C’est presque fini !'} en={lit ? 'You have finished the chapter, and this picture is yours.' : 'Finish the games, and the picture is yours.'} />
      <div className="kd-sticker"><svg viewBox="0 0 220 220" aria-hidden="true"><path d="M110 6Q132 -2 146 16Q168 12 176 34Q200 40 198 64Q218 80 208 102Q220 124 202 140Q206 164 182 172Q176 196 152 194Q138 214 114 206Q92 218 76 200Q52 204 44 182Q20 176 22 152Q2 138 12 114Q0 92 18 76Q14 52 38 44Q44 20 68 22Q82 2 110 6Z" fill={lit ? C.white : '#ffffff80'} /></svg>{prize && <Pic id={prize.pic} shadow={!lit} />}</div>
      {prize && <p className="kd-said">{lit && <Say text={prize.fr} />}<b>{lit ? <French text={prize.fr} /> : '?'}</b><small>{lit ? typo(prize.en) : `${done} of ${total} games finished`}</small></p>}
      <ul>{list.map(({ ex, sheet: s, result }) => <li key={ex.id} className={result.done === result.total ? 'is-done' : ''}><button type="button" onClick={() => go(s)}><svg viewBox="-14 -14 28 28" aria-hidden="true">{result.done === result.total ? <Star x={0} y={0} r={13} /> : <circle r="9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeDasharray="4 3.5" />}</svg><span lang="fr">{typo(ex.title)}</span></button></li>)}
        <li className={found ? 'is-done' : ''}><button type="button" onClick={() => go(chapter)}><svg viewBox="-14 -14 28 28" aria-hidden="true"><Paw y={-1} s={1} fill={found ? C.red : '#22304f40'} /></svg><span>{found ? 'You have found Filou' : 'Filou is still hiding'}</span></button></li></ul>
      {next ? <button type="button" className="kd-btn" onClick={() => go(next.id)}><small>Next:</small> <span lang="fr">{typo(next.name)}</span></button> : <button type="button" className="kd-btn" onClick={() => go('diplome')}>See your diploma</button>}
    </Page>
  );
}

/* ── The first pages, and the last ones ───────────────────────────────────── */

const PRINTS = Array.from({ length: 34 }, (_, i) => ({ x: 24 + (i % 6) * 52 + (Math.floor(i / 6) % 2) * 26, y: 30 + Math.floor(i / 6) * 74, t: (i * 53) % 70 - 35, f: ['#f2b51f', '#ee9a3a', '#f9d35c'][i % 3] }));
export function Bookplate() {
  const name = useKept(k => k.name);
  return (
    <Page className="kd-bookplate">
      <svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{PRINTS.map(p => <Paw key={`${p.x}.${p.y}`} x={p.x} y={p.y} s={1.5} turn={p.t} fill={p.f} />)}</svg>
      <label><Filou mood="happy" paw /><span lang="fr">Ce livre est à</span><input value={name} onChange={e => setName(e.target.value)} placeholder="your name" maxLength={40} autoComplete="off" spellCheck={false} /><small>This book is yours. It keeps your name, your games and every cat you find.</small></label>
    </Page>
  );
}

export function TitlePage() {
  const { go } = useNav();
  return (
    <Page className="kd-title">
      <p className="kd-small">Learn French with Natives</p>
      <CutTitle lines={['OÙ EST', 'LE CHAT ?']} inks={[C.red, C.blue, C.orange, C.green, C.violet, C.rose]} seed={8} />
      <p className="kd-title-sub">My first French book: twelve chapters, thirty-six games, and one cat who will not stay in his place.</p>
      <svg viewBox="0 0 300 180" className="kd-art" aria-hidden="true"><path d="M0 158Q150 138 300 158V180H0Z" fill={C.leaf} /><Doll who="amina" x={88} y={172} s={1} right={[70, 40]} mood="wow" legs="walk" /><g transform="translate(210 164) scale(1)"><CatSide run /></g><Balloon x={174} y={126} s={0.9} string={34} /><Flower x={138} y={176} /></svg>
      <button type="button" className="kd-btn" onClick={() => go('bonjour')}><span lang="fr">On y va !</span> <small>Let’s go!</small></button>
    </Page>
  );
}

const ICONS: Record<string, string> = { bonjour: 'dit-bonjour', couleurs: 'pot-rouge', famille: 'famille', maison: 'maison', animaux: 'lapin', corps: 'main', habits: 'bonnet', manger: 'croissant', ecole: 'crayon', jouer: 'jouer', fete: 'gateau' };
export function Contents() {
  const { go, pageOf } = useNav();
  const book = useBook();
  const answers = useKept(k => k.answers), notes = useKept(k => k.notes);
  const cats = book.chapters.filter(c => notes[`cat:${c.id}`]).length;
  return (
    <Page className="kd-contents">
      <nav aria-label="Contents">
        <Head fr="Les chapitres" en={cats ? `You have found Filou ${cats === 1 ? 'once' : `${cats} times`} out of 12.` : 'Filou is hiding in each of them.'} />
        <ol>{book.chapters.map(c => {
          const { lit } = stateOf(book, [c.id], answers);
          return (
            <li key={c.id} className={`is-${c.ink}`}><button type="button" onClick={() => go(c.id)}>
              {c.id === 'nombres' ? <svg viewBox="0 0 100 100" className="kd-pic" aria-hidden="true"><Cut text="123" x={50} y={26} size={52} middle inks={[C.red, C.blue, C.violet]} thick={28} seed={4} /></svg> : <Pic id={ICONS[c.id]} />}
              <b lang="fr">{typo(c.name)}</b><small>{c.mark}. {typo(ENGLISH[c.id])}</small>
              <i><Shut to={c.id} />{lit && <svg viewBox="-14 -14 28 28" role="img" aria-label="Finished"><Star x={0} y={0} r={13} /></svg>}{notes[`cat:${c.id}`] && <svg viewBox="-15 -15 30 30" role="img" aria-label="Filou found"><Paw s={1} fill={C.red} /></svg>}</i>
              <em>{pageOf(c.id)}</em>
            </button></li>
          );
        })}</ol>
      </nav>
    </Page>
  );
}

const TIPS: [string, string, string][] = [
  ['pot-jaune', 'Turn the sound on', 'Every French word on a page can be touched and heard, said by a French voice.'],
  ['chat-cache', 'Find Filou first', 'He hides in the big picture of each chapter. His red balloon gives him away.'],
  ['etoile', 'A few pages a day', 'The words, the scene, then three games. A mistake costs nothing: try again.'],
  ['famille', 'Say it together', 'Repeat the words aloud, and play the little scenes with two voices.'],
  ['gateau', 'Win the picture', 'Three games finished, one picture won. The twelfth chapter is a party.'],
];
export function GrownUps() {
  return (
    <Page className="kd-tips">
      <Head fr="Pour les grands" en="For the grown-ups" />
      <p>For children from about five to ten who are starting French. Before they can read, the pictures and the voices are enough, with you beside them.</p>
      <ul>{TIPS.map(([pic, t, d]) => <li key={t}><Pic id={pic} /><div><b>{t}</b><p>{typo(d)}</p></div></li>)}</ul>
    </Page>
  );
}

export function Diploma() {
  const book = useBook();
  const { go } = useNav();
  const name = useKept(k => k.name), answers = useKept(k => k.answers), notes = useKept(k => k.notes);
  const cats = book.chapters.filter(c => notes[`cat:${c.id}`]).length;
  const won = book.chapters.filter(c => stateOf(book, [c.id], answers).lit);
  const all = won.length === book.chapters.length;
  return (
    <Page className={`kd-diploma${all ? ' is-lit' : ''}`}>
      <CutTitle lines={['DIPLÔME']} inks={all ? [C.red, C.orange, C.green, C.blue, C.violet, C.rose, C.teal] : ['#9aa3b3']} seed={6} />
      <p className="kd-diploma-name">{name || (all ? 'Bravo !' : '. . . . . . . . . .')}</p>
      <p lang="fr"><b>{all ? 'parle un peu français !' : 'apprend le français !'}</b></p><p className="kd-small">{all ? 'speaks a little French!' : 'is learning French!'}</p>
      <svg viewBox="0 0 300 150" className="kd-art" aria-hidden="true"><Star x={36} y={46} r={14} /><Star x={264} y={40} r={18} fill={C.red} /><Star x={250} y={96} r={9} fill={C.blue} /><Star x={52} y={98} r={10} fill={C.green} /><Doll who="amina" x={108} y={146} s={0.86} right={[120, 160]} legs="jump" /><Doll who="sam" x={196} y={146} s={0.84} left={[120, 160]} /><g transform="translate(152 146) scale(.76)"><CatSit mood="happy" hat={all} /></g></svg>
      <ul className="kd-album">{book.chapters.map(c => { const w = won.includes(c), prize = book.sheets.find(s => s.id === `${c.id}-fin`)?.blocks.find(b => b.k === 'view')?.data as PrizeData | undefined; return <li key={c.id}><button type="button" onClick={() => go(prize ? `${c.id}-fin` : c.id)} aria-label={`${ENGLISH[c.id]}: ${w ? 'won' : 'not yet'}`}>{prize ? <Pic id={prize.pic} shadow={!w} /> : <span>{c.mark}</span>}</button></li>; })}</ul>
      <p className="kd-small">{all ? `Twelve pictures won, ${cats} cats found.` : `${won.length} of 12 pictures won, ${cats} of 12 cats found.`}</p>
    </Page>
  );
}

export function Colophon() {
  const { close, go } = useNav();
  return (
    <Page className="kd-end">
      <svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 0H300V420H0Z" fill="#2f4d86" />{[[34, 168, 6], [92, 214, 4], [150, 156, 5], [268, 236, 6], [196, 258, 4], [28, 262, 5]].map(([x, y, r]) => <Star key={x} x={x} y={y} r={r} />)}<path d="M226 148A30 30 0 1 0 260 188A25 25 0 1 1 226 148Z" fill={C.yellow} /><path d="M-10 330Q150 302 310 330V430H-10Z" fill="#2f7a4c" /><g transform="translate(112 344)"><CatSit mood="sleep" /></g><Balloon x={136} y={304} s={1} string={54} /><g transform="translate(212 346)"><path d="M-40 -34H40V4H-40Z" fill="#c99257" /><path d="M-40 -34H40V-24H-40Z" fill="#a8743d" /></g></svg>
      <header><CutTitle lines={['À BIENTÔT !']} inks={[C.yellow, C.white, C.pink]} seed={4} /><p><Say text="À bientôt !" />See you soon!</p></header>
      <footer><button type="button" className="kd-btn" onClick={() => go('contents')}>The chapters</button><button type="button" className="kd-btn" onClick={close}>Close the book</button><small>© 2026 Learn French with Natives</small></footer>
    </Page>
  );
}

/** The end of a chapter is drawn by `Done`: this view only carries its picture. */
export const Nothing = () => null;
