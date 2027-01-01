// Before the first chapter, and after the last one.
import { useId } from 'react';
import { Shut } from '../../inside/Closed';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { setName, useDraft, useKept } from '../../store';
import { Dot, Word } from '../art/CoverArt';
import { LastArt } from '../art/c12';
import { Landing } from '../art/landing';
import { Portrait, type Mood, type Who } from '../art/people';
import { CellarArt, RoofArt, RoomArt } from '../art/rooms';
import { CHAPTERS, FLOORS } from '../chapters';
import { cx, Page } from '../ui';
import { useWon } from './done';

/** The visitor's badge, on its ribbon. The endpaper: lamps, some of them lit. */
export function Bookplate() {
  const name = useKept(k => k.name), id = useId().replace(/[^a-z0-9]/gi, '');
  const lamp = (x: number, y: number, on?: boolean) => <g transform={`translate(${x} ${y})`}>{on && <path d="M-11 0L-19 17H19L11 0Z" fill="#ffe8a3" opacity=".5" />}<path d="M0 -26V-11M-3 -11H3V-9H-3Z" stroke="#12302a" strokeWidth=".9" fill="#12302a" /><path d="M-11 0C-11 -6 -6 -10 0 -10S11 -6 11 0Z" fill={on ? '#12302a' : '#2f6257'} /><ellipse rx="11" ry="2" fill={on ? '#ffcb45' : '#9bc9b4'} /></g>;
  return (
    <Page bleed className="bu-bookplate">
      <svg className="bu-endpaper" aria-hidden="true"><defs><pattern id={id} width="104" height="92" patternUnits="userSpaceOnUse"><path d="M0 0H104V92H0Z" fill="#5b9b86" />{lamp(26, 30)}{lamp(78, 76, true)}</pattern></defs><rect width="100%" height="100%" fill={`url(#${id})`} /></svg>
      <div className="bu-badge">
        <svg viewBox="0 0 220 190" aria-hidden="true"><path d="M50 0L103 150H118L72 0ZM170 0L117 150H102L148 0Z" fill="#ee6a4c" /><path d="M50 0L103 150H109L58 0ZM170 0L117 150H112L162 0Z" fill="#c3472d" /><path d="M101 146H119V160H101Z" fill="#12302a" /><path d="M105 158H115V178H105Z" fill="#a9bdb2" /></svg>
        <div>
          <p className="bu-badge-top"><b>Lampes Verrier</b><span lang="fr">Visiteur</span></p>
          <label><span lang="fr">{typo('Ce livre est à')}</span><input value={name} onChange={e => setName(e.target.value)} placeholder="your name" aria-label="Your name" maxLength={24} autoComplete="off" spellCheck={false} /></label>
          <p className="bu-badge-foot" lang="fr"><span>Service<b>{typo('Tous les étages')}</b></span><span>Valable<b>{typo('Toute l’année')}</b></span></p>
        </div>
      </div>
    </Page>
  );
}

/** The landing: one calls the lift, and somebody is in it. */
export function TitlePage() {
  const [open, set] = useDraft('titre/lift', '');
  return (
    <Page bleed className={cx('bu-title', open && 'is-open')}>
      <svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Landing open={!!open} />
        <Dot x={172.400} y={17.900} r={6.300} /><Dot x={64} y={61} r={7.600} /><Word text="Premier" x={60} y={56} s={0.28} f="#12302a" /><Word text="jour" x={58.500} y={109} s={0.4} f="#12302a" />
      </svg>
      <button type="button" className="bu-call" onClick={() => set(open ? '' : '1')} aria-label={open ? 'Close the doors of the lift' : 'Call the lift'} aria-pressed={!!open} />
      <div className="bu-title-what"><p lang="fr">Le français au travail</p><p>From the advert to the farewell party: what one says, what one writes, and the codes nobody explains. A2 to B2.</p></div>
    </Page>
  );
}

/** The whole building, cut in two: the lift goes to the room that one touches. */
export function Contents() {
  const { go, pageOf } = useNav(), won = useWon(), [stop, call] = useDraft('sommaire/lift', '0');
  const room = (i: number) => {
    const c = CHAPTERS[i], f = FLOORS[c.id];
    return (
      <button key={c.id} type="button" className={cx('bu-room', i === 11 && 'is-roof', i === 12 && 'is-cellar', won.has(c.id) && 'is-won')} onClick={() => go(c.id)} onPointerEnter={() => call(String(f.floor))} onFocus={() => call(String(f.floor))} title={f.what.replace(/\*/g, '')}>
        <svg viewBox={i === 12 ? '0 0 506 60' : '0 0 240 76'} preserveAspectRatio="xMidYMax slice" aria-hidden="true">{i === 12 ? <CellarArt /> : i === 11 ? <RoofArt on sky /> : <RoomArt i={i} on />}</svg>
        <span className="bu-slab"><i>{c.mark}</i><b lang="fr">{typo(c.name)}</b><Shut to={c.id} /><em>{pageOf(c.id)}</em></span>
      </button>
    );
  };
  return (
    <Page bleed className="bu-contents">
      <header><h2 lang="fr">Sommaire</h2><p>Touch a room: the lift goes there.</p></header>
      <div className="bu-house">
        <svg className="bu-sheds" viewBox="0 0 120 14" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14V0L40 11V0L80 11V0L120 11V14Z" fill="#12302a" /><path d="M3 12V4L37 13ZM43 12V4L77 13ZM83 12V4L117 13Z" fill="#ffe8a3" /></svg>
        {[5, 4, 3, 2, 1, 0].map(l => <div key={l} className="bu-floor" style={{ gridRow: 7 - l }}>{room(l * 2)}<span className="bu-shaft" aria-hidden="true"><small>{l}</small></span>{room(l * 2 + 1)}</div>)}
        <div className="bu-floor is-under" style={{ gridRow: 8 }}>{room(12)}</div>
        <span className="bu-cabin-way" aria-hidden="true"><i style={{ transform: `translateY(${-Math.max(0, Number(stop)) * 100}%)` }} /></span>
      </div>
    </Page>
  );
}

const RULES: [string, string][] = [
  ['La lampe', 'Touch a line of a document: the light goes there, and explains it.'],
  ['La voix', 'Touch the loudspeaker. Each person keeps the same voice, up to the roof.'],
  ['Le mot jaune', 'The yellow note says why, whether you were right or wrong.'],
  ['La lumière', 'Do the exercises of a chapter, and its room lights up, on the cover too.'],
];
const PEOPLE: [Who, string, string, Mood][] = [
  ['priya', 'Priya Nair', 'From Kochi, in Lyon for two years. She is looking for a job.', 'smile'], ['odette', 'Odette Mbarga', 'Reception. She knows everything, and says half of it.', 'smirk'], ['helene', 'Hélène Verrier', 'The head of the firm. Dry, and fair.', 'calm'],
  ['karim', 'Karim Belkacem', 'The workshop. Jokes with a straight face.', 'stern'], ['solene', 'Solène Le Goff', 'Accounts. “Is there a purchase order?”', 'talk'], ['theo', 'Théo Marchand', 'Work-study. Says *tu* to everybody.', 'laugh'],
];
export function Guide() {
  return (
    <Page className="bu-guide">
      <header className="bk-head"><h3 lang="fr">{typo('Mode d’emploi')}</h3></header>
      <dl>{RULES.map(([k, t]) => <div key={k}><dt lang="fr">{typo(k)}</dt><dd>{typo(t)}</dd></div>)}</dl>
      <h4 lang="fr">Le trombinoscope</h4>
      <p className="bu-lead">Every French firm has one, to put names on faces.</p>
      <ul>{PEOPLE.map(([who, name, what, mood]) => <li key={who}><Portrait who={who} mood={mood} bg="#c6e2d4" flip={who !== 'priya'} /><p><b>{typo(name)}</b><Rich text={what} /></p></li>)}</ul>
    </Page>
  );
}
export function Fin() {
  const won = useWon(), n = CHAPTERS.slice(0, 12).filter(c => won.has(c.id)).length;
  return (
    <Page bleed className="bu-plate bu-fin is-toit">
      <div className="bu-plate-in">
        <svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><LastArt n={n} /></svg>
        <h2 lang="fr">{typo('Bonne journée !')}</h2>
        <div className="bu-plate-line"><p lang="fr">{typo('« Arrosez l’arbre, et laissez la lumière. »')}</p><p>{n === 12 ? 'Twelve rooms, twelve lamps lit. You know the building by heart.' : n ? `${n} of the 12 rooms ${n > 1 ? 'are' : 'is'} lit. Somebody has left the others for you.` : 'No room is lit yet: each one lights a bulb up here.'}</p></div>
      </div>
    </Page>
  );
}
export function Colophon() {
  const { close } = useNav();
  return (
    <Page className="bu-colophon">
      <Portrait who="odette" mood="smirk" />
      <p><span lang="fr">Premier jour</span> was written and drawn for Learn French with Natives. Every picture is drawn by code. The firm, its people and its figures are invented.</p>
      <p>What is said of contracts and holidays is the general rule in France. Your own contract, and the agreement of your branch, may say more, and better.</p>
      <button type="button" className="bu-btn" onClick={close}>Close the book</button>
    </Page>
  );
}
