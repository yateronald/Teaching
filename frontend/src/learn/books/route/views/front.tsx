// Before the first chapter, and after the last one.
import { useNav } from '../../inside/nav';
import { Shut } from '../../inside/Closed';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { setName, useKept } from '../../store';
import { CarBack } from '../art/car';
import { Quay, Dawn } from '../art/ends';
import { Portrait, type Who } from '../art/people';
import { Own, Sign, type Kind } from '../art/signs';
import { CHAPTERS, ROAD } from '../chapters';
import { cx, Page } from '../ui';
import { Points, useWon } from './road';

/** The back of the car: the name is written on its plate. */
export function Bookplate() {
  const name = useKept(k => k.name);
  return (
    <Page bleed className="cg-bookplate">
      <svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><Dawn /></svg>
      <p lang="fr">{typo('Au volant de ce livre :')}</p>
      <div className="cg-own"><svg viewBox="-68 -122 136 130" aria-hidden="true"><CarBack /></svg><input value={name} onChange={e => setName(e.target.value)} placeholder="your name" aria-label="Your name" maxLength={24} autoComplete="off" spellCheck={false} /></div>
    </Page>
  );
}
export function TitlePage() {
  return (
    <Page className="cg-title">
      <p className="cg-title-by">Learn French with Natives</p>
      <div className="cg-boards">
        <h2 lang="fr">Le code de la grammaire</h2>
        <p className="is-yellow"><span lang="fr">Douze points</span><b>12</b></p>
        <p className="is-white"><span lang="fr">La mer</span><b>620 km</b></p>
        <p className="is-green"><span lang="fr">L’examen</span><b>21 h 30</b></p>
      </div>
      <p className="cg-title-what">The twelve places where French grammar skids, for readers who already get by (A2 to B2). Rules, exceptions, everyday speech, and forty questions at the end.</p>
    </Page>
  );
}
/** The way from the school to the sea: the signs, one after the other, along the road. */
export function Contents() {
  const { go, pageOf } = useNav(), won = useWon();
  return (
    <Page className="cg-contents">
      <h2 lang="fr">Itinéraire</h2>
      <ol>{CHAPTERS.map(c => <li key={c.id} className={cx(won.has(c.id) && 'is-won')}><button type="button" onClick={() => go(c.id)}><Own id={c.id} /><span><b lang="fr">{typo(c.name)}</b><small>{ROAD[c.id].what}</small><Shut to={c.id} /></span><i>{ROAD[c.id].km} km</i><em>{pageOf(c.id)}</em></button></li>)}</ol>
    </Page>
  );
}
const CODE: { k: Kind; pic?: string; word?: string; name: string; t: string }[] = [
  { k: 'danger', pic: 'bang', name: 'A triangle warns.', t: 'Learners skid here. Slow down and read twice.' },
  { k: 'ban', word: 'si', name: 'A red ring forbids.', t: 'What is written in it is never said there.' },
  { k: 'must', pic: 'tout', name: 'A blue disc obliges.', t: 'Always, with no exception worth worrying about.' },
  { k: 'info', pic: 'i', name: 'A blue square informs.', t: 'Good to know: a nuance, a trick, a story.' },
  { k: 'bis', pic: 'tasse', name: 'The yellow plate is the other road.', t: 'What people say when nobody is correcting. It says to whom.' },
];
const ABOARD: [Who, string][] = [['solange', 'Thirty years of lessons, and never a raised voice.'], ['nils', 'From Sweden. Drives fast, and thinks in English.'], ['ines', 'Seventeen. Speaks as she texts.'], ['farid', 'Baker, retired. Speaks like a book, and brings the food.']];
const NAMES: Record<Who, string> = { solange: 'Solange', nils: 'Nils', ines: 'Inès', farid: 'Farid', mado: 'Mado', chef: 'Le chef', gardien: 'Le gardien' };
export function Guide() {
  return (
    <Page className="cg-guide">
      <h2 lang="fr">Les panneaux</h2>
      <p className="cg-lead">A driver knows a sign by its shape, before reading it. In this book, the shape tells you what kind of rule is coming.</p>
      <ul>{CODE.map(({ name, t, ...sign }) => <li key={name}><Sign {...sign} /><p><strong>{name}</strong> <Rich text={t} /></p></li>)}</ul>
      <p className="cg-lead">Each rule has a number, as in a code: <em>Article 3-2</em>. The exam sends you back to it. Finish the exercises of a chapter and its point goes on your licence.</p>
      <h3 lang="fr">À bord</h3>
      <ul className="cg-aboard">{ABOARD.map(([who, t]) => <li key={who}><Portrait who={who} mood="smile" /><p><strong>{NAMES[who]}</strong><br />{t}</p></li>)}</ul>
    </Page>
  );
}
export function Fin() {
  const won = useWon(), n = CHAPTERS.slice(0, 12).filter(c => won.has(c.id)).length;
  return (
    <Page bleed className="cg-fin">
      <svg viewBox="0 0 300 420" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><Quay /></svg>
      <div><h2 lang="fr">Bonne route !</h2><p>{n === 12 ? 'Twelve points out of twelve. The road is yours.' : n ? `${n} of the 12 points ${n > 1 ? 'are' : 'is'} on your licence. The others are waiting where you left them.` : 'No point on your licence yet. All twelve are waiting along the road.'}</p><Points won={won} /></div>
    </Page>
  );
}
export function Colophon() {
  const { close } = useNav();
  return (
    <Page className="cg-colophon">
      <svg viewBox="-68 -122 136 130" aria-hidden="true"><CarBack /></svg>
      <p><span lang="fr">Le code de la grammaire</span> was written and drawn for Learn French with Natives. Every picture is drawn by code. The signs, the towns, the car and the licence are invented: they are worth nothing on a real road.</p>
      <p>The rules are those of written French today. Where people speak otherwise, the yellow plate says so, and nobody is wrong for speaking as everybody does.</p>
      <button type="button" className="cg-btn" onClick={close}>Close the book</button>
    </Page>
  );
}
