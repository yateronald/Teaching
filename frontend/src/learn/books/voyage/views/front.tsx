// Before the first trip, and after the last one.
import { useBook } from '../../inside/book';
import { Shut } from '../../inside/Closed';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { setName, useKept } from '../../store';
import { dark, P } from '../art/ink';
import { Case, Cloud, Glow, Plane } from '../art/kit';
import { AT, WORLD, xy } from '../art/map';
import { Person, Portrait } from '../art/people';
import { Stamp } from '../art/stamps';
import { Thing } from '../art/things';
import { Label } from '../art/labels';
import { PLACES } from '../chapters';
import { cx, Head, Page } from '../ui';
import { useStamps } from './passport';

/** The label on the suitcase: whose book this is. */
export function Bookplate() {
  const name = useKept(k => k.name);
  return (
    <Page className="vy-bookplate">
      <svg viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M0 0H300V420H0Z" fill={P.orange} /><path d="M0 0H300V26H0Z" fill={dark(P.orange, 0.22)} /><path d="M38 0H74V420H38ZM226 0H262V420H226Z" fill={dark(P.orange, 0.5)} /><path d="M32 320H80V356H32ZM220 320H268V356H220Z" fill={P.sun} /><path d="M46 330H66V346H46ZM234 330H254V346H234Z" fill={dark(P.orange, 0.5)} />
        <Label id="papeete" x={206} y={52} s={1.35} turn={10} /><Label id="quebec" x={40} y={394} s={1.3} turn={-12} /><Label id="marrakech" x={262} y={388} s={1.3} turn={9} />
      </svg>
      <div className="vy-tagged">
        <svg viewBox="0 0 80 260" className="vy-string" aria-hidden="true"><path d="M22 0Q8 110 34 190Q40 224 40 258Q46 214 40 180Q20 100 34 0" fill="none" stroke={P.ink} strokeWidth="3.600" strokeLinejoin="round" /></svg>
        <div className="vy-tag">
        <i aria-hidden="true" />
        <p lang="fr">Cette valise appartient à</p>
        <label><span className="vy-hide">Your name</span><input value={name} onChange={e => setName(e.target.value)} placeholder="your name here" maxLength={40} autoComplete="off" spellCheck={false} /></label>
        <small>This suitcase belongs to you. The book inside it keeps your name, your answers and your page.</small>
        </div>
      </div>
    </Page>
  );
}

const Walkers = () => (
  <svg viewBox="0 0 300 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path d="M0 0H300V250H0Z" fill={P.navy} /><Glow x={150} y={232} r={[230, 180, 134, 92]} inks={['#22628a', '#4694a4', P.sun, '#fbd27a']} />
    <Cloud x={44} y={84} s={0.62} fill="#d5eaec" /><Cloud x={262} y={56} s={0.5} fill="#d5eaec" flip /><path d="M300 62L258 76" stroke={P.white} strokeWidth="2" strokeDasharray="6 4" /><Plane x={240} y={82} s={0.34} turn={-20} flip />
    <circle cx="150" cy="420" r="236" fill={P.sea} /><g transform="translate(150 420) rotate(-4) scale(3.5) translate(-8 4)"><path d={WORLD} fill={P.leaf} /></g>
    <g transform="translate(112 188) scale(.62)"><Person who="maya" legs="walk" arm={[22, 30]} far={[-26, -10]} mood="smile" bag={P.plum} /></g>
    <g transform="translate(182 188) scale(.62)"><Person who="joseph" legs="walk" arm={[-14, -6]} far={[24, 40]} mood="smile" /></g><Case x={160} y={191} s={0.42} />
  </svg>
);
export function TitlePage() {
  const { go } = useNav();
  return (
    <Page className="vy-title">
      <div className="vy-title-text">
        <p>Learn French with Natives</p>
        <h2 lang="fr"><span>Bon</span><span>{typo('voyage !')}</span></h2>
        <p>The French of travel, from the first ticket to the last postcard: twelve real places, what you will need to say there, and what people will answer.</p>
        <button type="button" className="vy-btn" onClick={() => go('bruxelles')}>Start in Bruxelles</button>
      </div>
      <Walkers />
    </Page>
  );
}

/** The contents, printed like the departures of a station. */
export function Contents() {
  const { go, pageOf } = useNav(), book = useBook(), won = useStamps();
  return (
    <Page className="vy-contents">
      <Head fr="Départs" en={won.size ? `${won.size} of 12 stamps in your passport.` : 'Finish the exercises of a place, and your passport gets its stamp.'} />
      <nav aria-label="Contents"><ol>{book.chapters.map(c => (
        <li key={c.id}><button type="button" className={cx(won.has(c.id) && 'is-won')} onClick={() => go(c.id)}>
          <i>{c.id === 'poche' ? '+' : c.mark}</i><b lang="fr">{PLACES[c.id].place}<Shut to={c.id} /></b><span><span lang="fr">{typo(c.name)}</span><small>{PLACES[c.id].what}</small></span>
          <em>{pageOf(c.id)}</em>
        </button></li>
      ))}</ol></nav>
    </Page>
  );
}

const TIPS: [string, string, string][] = [
  ['maya', 'Be Maya', 'In the scenes, press **Be Maya**: her lines are hidden, and you say them first. Then uncover them.'],
  ['ecouteurs', 'Listen', 'A little loudspeaker means a real French voice. Repeat aloud, even if the person beside you looks up.'],
  ['billet', 'Read both sides of the ticket', 'What *you* say is half of a conversation. The other half is what comes back, and it is on the page too.'],
  ['carnet', 'Make mistakes here', 'Every answer, right or wrong, comes with its reason. It is cheaper than missing the train.'],
  ['passeport', 'Collect the twelve stamps', 'All the exercises of a place done: a stamp in the passport, and a label on the suitcase of the cover.'],
  ['guide', 'Keep the phrase book', 'The last chapter is for the road: all the sentences, by situation, with English that you can cover.'],
];
export function Guide() {
  return (
    <Page className="vy-guide">
      <Head fr="Avant le départ" en="How this book works" />
      <p>Joseph printed travel posters for forty years, and never went anywhere. His granddaughter Maya takes him to the twelve places on his wall. You go with them. A little French is enough to start; the rest is in the pages.</p>
      <ul>{TIPS.map(([pic, t, d]) => <li key={t}>{pic === 'maya' ? <Portrait who="maya" mood="smile" /> : <Thing id={pic} />}<div><b>{t}</b><p><Rich text={d} /></p></div></li>)}</ul>
    </Page>
  );
}

const ROUTE = ['bruxelles', 'abidjan', 'geneve', 'paris', 'nice', 'lyon', 'marrakech', 'fort-de-france', 'luxembourg', 'quebec', 'dakar', 'papeete'];
/** The whole journey on the map, and the twelve stamps. */
export function Tour() {
  const { go } = useNav(), won = useStamps(), name = useKept(k => k.name);
  const [bx, by] = xy(AT.bruxelles[0], AT.bruxelles[1]);
  return (
    <Page className="vy-tour">
      <div className="vy-tour-map"><svg viewBox="-157 -73 172 101" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <path d="M-500 -300H500V300H-500Z" fill="#1a5a86" /><path d={WORLD} fill="#cfe5ea" />
        {ROUTE.slice(1).map(id => { const [x, y] = xy(AT[id][0], AT[id][1]); return <path key={id} d={`M${bx} ${by}Q${(bx + x) / 2} ${(by + y) / 2 - Math.hypot(x - bx, y - by) * 0.22} ${x} ${y}`} fill="none" stroke={won.has(id) ? P.sun : '#ffffff70'} strokeWidth={won.has(id) ? 0.9 : 0.4} strokeDasharray={won.has(id) ? undefined : '1.4 1.2'} />; })}
        {ROUTE.map(id => { const [x, y] = xy(AT[id][0], AT[id][1]); return <circle key={id} cx={x} cy={y} r="1.3" fill={won.has(id) ? P.red : P.navy} stroke={P.white} strokeWidth=".4" />; })}
      </svg></div>
      <Head fr={won.size === 12 ? `Bravo${name ? `, ${name}` : ''} !` : 'Le tour du monde de Joseph'} en={won.size === 12 ? 'Twelve places, twelve stamps. Joseph’s wall is empty: the posters are in his head now, and the words are in yours.' : `${won.size} of 12 stamps. Touch a place to go back to it.`} />
      <ul>{ROUTE.map(id => <li key={id}><button type="button" className={cx(won.has(id) && 'is-won')} onClick={() => go(id)}><Stamp id={id} on={won.has(id)} small /><b lang="fr">{PLACES[id].place}</b></button></li>)}</ul>
    </Page>
  );
}

export function Colophon() {
  const { close, go } = useNav();
  return (
    <Page className="vy-end">
      <svg viewBox="0 0 300 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M0 0H300V260H0Z" fill={P.plum} /><Glow x={196} y={196} r={[190, 140, 96, 56]} inks={['#8c3350', P.red, P.orange, P.sun]} /><path d="M0 196H300V260H0Z" fill="#4d2348" /><path d="M150 200h96v4h-96ZM164 212h70v4h-70ZM182 224h44v4h-44Z" fill={P.sun} />
        <path d="M0 214H190V222H0ZM20 222H28V260H20ZM80 222H88V260H80ZM140 222H148V260H140Z" fill={P.ink} />
        <g transform="translate(66 256) scale(.62)"><Person who="maya" legs="sit" arm={[40, 60]} far={[20, 30]} mood="smile" /></g><g transform="translate(112 256) scale(.62)"><Person who="joseph" legs="sit" arm={[126, 150]} far={[30, 40]} mood="smile" /></g><Case x={34} y={215} s={0.4} />
        <path d="M300 60L238 84" stroke={P.white} strokeWidth="2" strokeDasharray="6 4" /><Plane x={220} y={90} s={0.34} turn={-20} flip />
      </svg>
      <div className="vy-end-text">
        <h2 lang="fr">{typo('Et vous, vous partez quand ?')}</h2>
        <p>And you, when are you leaving?</p>
        <p className="vy-end-small">Written and drawn for Learn French with Natives. The people, the hotels and the companies of this book are invented; the places are real, and so are their words. Prices, timetables and rules change: check them before you leave.</p>
        <div className="vy-buttons"><button type="button" className="vy-btn" onClick={() => go('contents')}>Back to the departures</button><button type="button" className="vy-link" onClick={close}>Close the book</button></div>
      </div>
    </Page>
  );
}
