// Before the first chapter, and after the last one.
import { useBook } from '../../inside/book';
import { Shut } from '../../inside/Closed';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { setName, useKept } from '../../store';
import { House } from '../art/house';
import { At, Cat, L, O, P, Pic, R, Sky, Stars } from '../art/kit';
import { Person, Portrait } from '../art/people';
import { HALVES, ROOMS } from '../chapters';
import { cx, Ear, Page } from '../ui';
import { useLit } from './open';

/** The three letterboxes of the hall: the reader lives between the two neighbours. */
export function Bookplate() {
  const name = useKept(k => k.name);
  return (
    <Page n={0} className="jn-bookplate">
      <div className="jn-boxes">
        <p lang="fr" className="jn-boxes-top">12, rue du Midi</p>
        <div className="jn-box jn-night"><i /><b lang="fr">Samir</b><small lang="fr">3<sup>e</sup> étage</small></div>
        <div className="jn-box is-mine"><i />
          <label><span className="jn-hide">Your name</span><input value={name} onChange={e => setName(e.target.value)} placeholder="your name" maxLength={40} autoComplete="off" spellCheck={false} /></label>
          <small lang="fr">2<sup>e</sup> étage</small></div>
        <div className="jn-box jn-day"><i /><b lang="fr">Aurore</b><small lang="fr">1<sup>er</sup> étage</small></div>
        <p className="jn-boxes-note">You live on the second floor, between two neighbours. Write your name on your letterbox: this book is yours, and it keeps your answers.</p>
      </div>
      <Pic n={0} view="0 0 300 74" at="xMidYMax meet" className="jn-bookplate-cat"><R x={-100} y={66} w={500} h={200} f="b" /><Cat x={246} y={68} s={1.15} /></Pic>
    </Page>
  );
}

export function TitlePage() {
  const { go } = useNav();
  return (
    <Page n={0} className="jn-title">
      <div className="jn-title-night jn-night" />
      <p className="jn-title-top">Learn French with Natives</p>
      <h2 lang="fr" className="jn-title-name"><span>Le jour</span><span>et la nuit</span></h2>
      <p lang="fr" className="jn-title-sub">Les Contraires</p>
      <p className="jn-title-what jn-half-text">Twelve chapters of words that face each other, one house, and two neighbours who have never met.</p>
      <div className="jn-title-art" aria-hidden="true">
        <div className="is-day"><Pic n={0} view="0 0 300 300" at="xMidYMax meet"><O x={150} y={176} r={92} f="y" /><Front /></Pic></div>
        <div className="is-night"><Pic n={1} view="0 0 300 300" at="xMidYMax meet"><Stars seed={11} y={0} h={200} /><O x={150} y={176} r={92} f="c" /><Front /></Pic></div>
      </div>
      <button type="button" className="jn-btn" onClick={() => go('grand')}>Open the door</button>
    </Page>
  );
}
const Front = () => <><P d="M-80 262V190L-20 176L10 190H50V262ZM250 262V180H290L320 168L380 190V262Z" f="a" /><At x={50}><House lit={[]} /></At><R x={-180} y={262} w={660} h={120} f="e" /><Person who="aurore" x={26} y={264} s={0.92} mood="laugh" /><Person who="samir" x={276} y={264} s={0.92} flip mood="calm" /></>;

export function Contents() {
  const { go, pageOf } = useNav(), book = useBook(), lit = useLit(), n = lit.filter(Boolean).length;
  return (
    <Page n={0} className="jn-contents">
      <div className="jn-contents-night jn-night" />
      <h2 lang="fr" className="jn-cut"><span className="jn-day">Tout</span> <span className="jn-night">ou rien</span></h2>
      <p className="jn-contents-how"><span>{n ? `${n} of 12 windows lit` : 'All or nothing:'}</span> <span>{n === 12 ? 'the whole house is awake' : n ? 'one for each chapter' : 'the contents'}</span></p>
      <nav aria-label="Contents"><ol>{book.chapters.map((c, i) => (
        <li key={c.id}><button type="button" onClick={() => go(c.id)} aria-label={`${c.name}. ${HALVES[c.id][2].replace(/\*/g, '')}. Page ${pageOf(c.id) ?? ''}`}>
          <i className={cx(i < 12 && lit[i] && 'is-lit', i > 11 && 'is-index')} aria-hidden="true">{i > 11 ? 'a–z' : i + 1}</i>
          <span lang="fr" className="is-a">{typo(HALVES[c.id][0])}</span><span lang="fr" className={cx('is-b', HALVES[c.id][1].length > 15 && 'is-long')}>{typo(HALVES[c.id][1])}<Shut to={c.id} /></span>
          <em>{pageOf(c.id)}</em>
        </button></li>
      ))}</ol></nav>
    </Page>
  );
}

const TIPS: [string, string][] = [
  ['Two pages, one light', 'The page on the left is the day, the page on the right is the night. A word on one side has its opposite on the other. On a phone, both are on the same page.'],
  ['Touch the drawings', 'Many of them are cut in two. Touch one side: the fold moves, and the whole picture changes.'],
  ['Listen to the pair', 'The loudspeaker on the fold says both words: a woman for the day, a man for the night.'],
  ['Learn them by two', 'In your head, words live next to their opposites. Hide the night, and find it again. The index, at the end of the book, has them all from A to Z.'],
  ['Light the house', 'Each chapter has its window. Once its exercises are done, the light goes on, here and on the cover.'],
];
export function Guide() {
  return (
    <Page className="jn-guide">
      <header className="jn-head"><h3>How this book works</h3></header>
      <div className="jn-guide-who">
        <div className="jn-day"><Pic n={0} view="0 0 100 100"><Sky x={78} y={24} r={13} /><Portrait who="aurore" mood="laugh" /></Pic><p><b lang="fr">Aurore</b> delivers the post. First floor. Up at five, in bed at nine.</p></div>
        <div className="jn-night"><Pic n={1} view="0 0 100 100"><Sky x={24} y={22} r={12} /><Portrait who="samir" mood="calm" /></Pic><p><b lang="fr">Samir</b> is a night nurse. Third floor. He comes home when she goes out.</p></div>
      </div>
      <p className="jn-guide-text">They live in the same house and have never met: they leave each other notes on the stairs. You will read them, two in each chapter.</p>
      <ul>{TIPS.map(([t, d], i) => <li key={t}><span className="jn-guide-mark" aria-hidden="true">{i === 2 ? <Ear /> : <svg viewBox="0 0 20 20"><path d="M10 2A8 8 0 0 0 10 18Z" fill="var(--sun)" /><path d="M10 2A8 8 0 0 1 10 18Z" fill="var(--ink)" /></svg>}</span><div><b>{t}</b><p><Rich text={d} /></p></div></li>)}</ul>
    </Page>
  );
}

/** The end: all the house, and its windows. */
export function Fin() {
  const lit = useLit(), n = lit.filter(Boolean).length, name = useKept(k => k.name), { go } = useNav();
  return (
    <Page n={1} className="jn-fin">
      <h3 lang="fr">{typo(n === 12 ? `Bravo${name ? `, ${name}` : ''} !` : 'Bonne nuit, bonjour')}</h3>
      <p>{n === 12 ? 'Twelve windows, twelve lights. Nobody sleeps at number 12 tonight: they are having breakfast.' : `${n ? `${n} of the 12 windows ${n > 1 ? 'are' : 'is'} lit.` : 'No window is lit yet.'} Touch a number to go to its chapter.`}</p>
      <div className="jn-fin-art"><Pic n={1} view="0 0 200 276" at="xMidYMax meet"><Stars seed={5} w={200} y={4} h={70} /><At y={4}><House lit={lit} /></At><R x={-200} y={266} w={600} h={200} f="d" /><Cat x={150} y={268} s={0.7} /></Pic></div>
      <ol className="jn-fin-list">{ROOMS.map((c, i) => <li key={c.id}><button type="button" className={cx(lit[i] && 'is-lit')} aria-label={c.name} onClick={() => go(c.id)}>{i + 1}</button></li>)}</ol>
    </Page>
  );
}
export function Colophon() {
  const { close, go } = useNav();
  return (
    <Page n={0} className="jn-end">
      <Pic n={0} view="0 0 300 150" at="xMidYMax meet"><P d="M86 112A64 64 0 0 1 214 112Z" f="y" /><L d="M-60 112H360" s="k" w={2} /><Cat x={150} y={112} s={1.2} /></Pic>
      <h2 lang="fr">{typo('Et vous, plutôt jour ou plutôt nuit ?')}</h2>
      <p>And you, are you a day person or a night person?</p>
      <p className="jn-end-small">Written and drawn for Learn French with Natives. Aurore, Samir, their neighbours and their town are invented. The words are real, and so are their opposites.</p>
      <div className="jn-buttons"><button type="button" className="jn-btn" onClick={() => go('contents')}>Back to the contents</button><button type="button" className="jn-link" onClick={close}>Close the book</button></div>
    </Page>
  );
}
