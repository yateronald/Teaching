// Before the first chapter, and after the last one.
import { useBook } from '../../inside/book';
import { Shut } from '../../inside/Closed';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { setName, useDraft, useKept } from '../../store';
import { BigBird, Duo, Letter, TitleArt, WallArt } from '../art/front';
import { Thing } from '../art/things-of';
import { Pigeon } from '../art/town';
import { DAY, WORDS } from '../chapters';
import { listOf, noteOf } from '../found';
import { Page, Plate } from '../ui';
import { useWon } from './open';

/** How many of the thousand words have their colour. */
export const useCount = () => useKept(k => DAY.reduce((n, c) => n + listOf(k.notes[noteOf(c.id)]).length, 0));

export function Bookplate() {
  const name = useKept(k => k.name);
  return (
    <Page className="mv-bookplate">
      <WallArt />
      <label className="mv-street"><svg viewBox="-16 -22 34 22" className="mv-ax" aria-hidden="true"><Pigeon x={0} y={0} /></svg><span lang="fr">rue</span><input value={name} onChange={e => setName(e.target.value)} placeholder="your name" aria-label="Your name" maxLength={40} autoComplete="off" spellCheck={false} /><small lang="fr">Quartier des Mots</small></label>
      <p className="mv-bookplate-note">Write your name on the plate: this street is yours, and so is the book. It keeps your words and your answers.</p>
    </Page>
  );
}
export function TitlePage() {
  const { go } = useNav();
  return (
    <Page className="mv-title">
      <TitleArt />
      <h2 className="mv-hide" lang="fr">La ville aux mille mots. Les 1 000 premiers mots</h2>
      <p className="mv-title-top">Learn French with Natives</p>
      <div className="mv-title-foot"><p>One day in a town that has lost its words, and its colours. You are going to give them back.</p><button type="button" className="mv-btn" onClick={() => go('matin')}>Walk into the town</button></div>
    </Page>
  );
}
export function Contents() {
  const { go, pageOf } = useNav(), book = useBook(), won = useWon(), n = useCount();
  return (
    <Page className="mv-contents">
      <header><h2 lang="fr">Une journée en ville</h2><p>{n ? `${n.toLocaleString('en')} of ${WORDS.toLocaleString('en')} words have their colour.` : 'Contents: one day, a thousand words.'}</p></header>
      <nav aria-label="Contents"><ol>{DAY.map((c, i) => {
        const here = book.chapters.some(x => x.id === c.id);
        return <li key={c.id} className={`is-${i + 1}`}><button type="button" disabled={!here} onClick={() => go(c.id)} aria-label={`${c.name}. ${c.about}. Page ${pageOf(c.id) ?? ''}`}>
          <i aria-hidden="true">{i > 13 ? 'A–Z' : i + 1}</i>
          <span><b lang="fr">{typo(c.name)}{here && <Shut to={c.id} />}</b><small>{c.about}</small></span>
          {i < 14 && <Letter n={i} lit={!!won[i]} className="mv-letter" />}
          <em>{pageOf(c.id)}</em>
        </button></li>;
      })}</ol></nav>
    </Page>
  );
}

const DEMO: [string, 'm' | 'f', string][] = [['lampe', 'f', 'la lampe'], ['velo', 'm', 'le vélo'], ['fauteuil', 'm', 'le fauteuil'], ['cle', 'f', 'la clé']];
export function Guide() {
  const [on, set] = useDraft('guide', ''), lit = on.split(' ');
  return (
    <Page className="mv-guide">
      <header className="mv-head"><h3>How this town works</h3></header>
      <div className="mv-guide-duo"><Duo /><p><b lang="fr">Zélie</b> has just arrived. <b lang="fr">Lucien Pinceau</b> paints the names of the town. The white pigeon has no name yet: it hides in every picture.</p></div>
      <section><h4>One word, one colour</h4><p>Everything is white. Touch a thing: you see its name, you hear it, and its colour comes back. Try.</p>
        <ul className="mv-guide-demo">{DEMO.map(([id, k, fr]) => <li key={id}><button type="button" aria-pressed={lit.includes(id)} aria-label={fr} onClick={() => set(lit.includes(id) ? lit.filter(x => x !== id).join(' ') : `${on} ${id}`.trim())}><Thing scene="maison" id={id} on={lit.includes(id)} pad={3} /><span className={lit.includes(id) ? undefined : 'is-hung'}><Plate w={{ k, fr }} /></span></button></li>)}</ul></section>
      <section><h4>Two plates, two voices</h4>
        <ul className="mv-guide-two"><li><Plate w={{ k: 'm', fr: 'le toit' }} /><p><Rich text="Straight and blue, a man’s voice: masculine words, *le* or *un*." /></p></li><li><Plate w={{ k: 'f', fr: 'la porte' }} /><p><Rich text="Oval and white, a woman’s voice: feminine words, *la* or *une*." /></p></li></ul>
        <p className="mv-guide-l"><Rich text="Before a vowel, *le* and *la* both become *l’*. Then only the shape tells you:" /> <Plate w={{ k: 'm', fr: 'l’escalier' }} /> <Plate w={{ k: 'f', fr: 'l’horloge' }} /></p></section>
      <section><h4>Fourteen pieces of a title</h4><p>When the exercises of a chapter are done, it paints its piece of the cover. The dictionary, at the end, has all the words.</p></section>
    </Page>
  );
}

/** The end: the title again, and the pigeon. */
export function Fin() {
  const won = useWon(), n = useCount(), book = useBook(), { go } = useNav(), name = useKept(k => k.name), all = won.every(Boolean);
  let i = 0;
  return (
    <Page className="mv-fin">
      <h3 lang="fr">{typo(all ? `Bravo${name ? `, ${name}` : ''} !` : 'La ville vous attend')}</h3>
      <p>{all ? 'The whole town has its colours again.' : `${n ? `${n.toLocaleString('en')} ${n > 1 ? 'words have their colour' : 'word has its colour'}` : 'No word has its colour yet'}. Touch a letter to go to its chapter.`}</p>
      <div className="mv-fin-title">{[1, 5, 1, 5, 2].map((k, r) => <div key={r}>{Array.from({ length: k }, () => { const x = i++; return <button key={x} type="button" disabled={!book.chapters.some(c => c.id === DAY[x].id)} onClick={() => go(DAY[x].id)} aria-label={DAY[x].name}><Letter n={x} lit={!!won[x]} /></button>; })}</div>)}</div>
      <div className="mv-fin-bird"><BigBird on={all} /></div>
    </Page>
  );
}
export function Colophon() {
  const { close, go } = useNav();
  return (
    <Page className="mv-end">
      <div className="mv-end-art"><Duo /></div>
      <h2 lang="fr">{typo('Et chez vous, comment ça s’appelle ?')}</h2>
      <p>And where you live, what is it called? Look around you, and say it in French: the chair, the lamp, the door, the street.</p>
      <p className="mv-end-small">Written and drawn for Learn French with Natives. The town, Zélie, Lucien and their neighbours are invented. The words are real.</p>
      <div className="mv-end-go"><button type="button" className="mv-btn" onClick={() => go('contents')}>Back to the contents</button><button type="button" className="mv-link" onClick={close}>Close the book</button></div>
    </Page>
  );
}
