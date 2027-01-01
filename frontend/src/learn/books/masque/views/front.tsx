// Before the first chapter, and after the last one.
import { useBook } from '../../inside/book';
import { Shut } from '../../inside/Closed';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { setName, useKept, useNote } from '../../store';
import { DOMINOS, DominoPic, OnStick } from '../art/dominos';
import { Head as Portrait } from '../art/heads';
import { Fan, limb, Magpie, O, P, S } from '../art/kit';
import { Cut } from '../art/letters';
import { Hand } from '../art/people';
import { Morning } from '../art/scenes/matin';
import { Sign, Theatre } from '../art/words';
import { NIGHT, ROOMS } from '../chapters';
import { cx, Page } from '../ui';
import { Labels, MASK, Mine, useLit } from './open';
import { Bust } from './pages';

/** The invitation is in the name of the reader, who chooses a mask at the door. */
export function Bookplate() {
  const name = useKept(k => k.name), [mask, choose] = useNote(MASK);
  return (
    <Page night className="mq-plate">
      <div className="mq-plate-card">
        <Mine className="mq-plate-mine" />
        <p lang="fr" className="mq-plate-top">Bal masqué</p>
        <p lang="fr">Cette invitation est au nom de</p>
        <label><span className="mq-hide">Your name</span><input value={name} onChange={e => setName(e.target.value)} placeholder="your name" maxLength={40} autoComplete="off" spellCheck={false} /></label>
        <small>This book is yours: write your name, and it keeps your answers.</small>
      </div>
      <div className="mq-plate-masks" role="group" aria-label="Choose your mask">
        <p>Choose your mask</p>
        {Object.entries(DOMINOS).map(([id, d]) => <button key={id} type="button" aria-pressed={(mask || 'coeur') === id} aria-label={d.en} onClick={() => choose(id)}><DominoPic id={id} /><span lang="fr">{typo(d.fr)}</span></button>)}
      </div>
    </Page>
  );
}

/** Olive, who has just taken her mask off, or is about to put it on. */
const Unmasked = () => (
  <svg viewBox="0 0 300 290" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <g transform="translate(150 210)"><Fan n={15} a={-98} b={98} l={186} w={46} f={['w', 'p']} rib="r" short={0.86} tip={['x', 'l']} /></g>
    <O x={150} y={166} r={104} f="p" sh={4} /><O x={150} y={166} r={97} f="h" />
    <g transform="translate(150 158) scale(.92)"><Portrait who="olive" mood="smile" /></g>
    {/* The mask, in her hand */}
    <g transform="translate(222 176) rotate(16)"><OnStick id="soleil" s={1.18} /></g>
    <S d={limb([300, 300], [292, 268], [262, 254], 26, 22, 13)} f="x" /><P d={limb([274, 262], [268, 258], [259, 252], 15, 14.5, 14)} f="l" />
    <g transform="translate(258 252) rotate(104) scale(1.7)"><Hand skin="b" pose="hold" /></g>
  </svg>
);
export function TitlePage() {
  const { go } = useNav();
  return (
    <Page className="mq-title">
      <p className="mq-title-top">Learn French with Natives</p>
      <h2 lang="fr" className="mq-title-name" aria-label="Sous le masque"><Cut text={'SOUS LE\nMASQUE'} even f="#c2245f" shade="#d8b98a" lift={5} /></h2>
      <p lang="fr" className="mq-title-sub">Les Faux Amis</p>
      <p className="mq-title-what">French words that look like English ones, and say something else. One night at a masked ball, 207 masks to take off, and a thief.</p>
      <button type="button" className="mq-btn" onClick={() => go('invitation')}>Ring the bell</button>
      <div className="mq-title-art"><Unmasked /></div>
    </Page>
  );
}

/** The programme of the evening. */
export function Contents() {
  const { go, pageOf } = useNav(), book = useBook(), lit = useLit(), n = lit.filter(Boolean).length;
  return (
    <Page night className="mq-contents">
      <h2 lang="fr" aria-label="Programme"><Cut text="Programme" fs={['#fff4e0', '#ffc9cf']} lift={5} /></h2>
      <p className="mq-contents-how">{n ? `${n} of 12 labels found` : 'One night, hour by hour'}</p>
      <nav aria-label="Contents"><ol>{Object.entries(ROOMS).map(([id, [name, hour, what]], i) => {
        const shut = !book.chapters.some(c => c.id === id);
        return (
          <li key={id}><button type="button" disabled={shut} onClick={() => go(id)} aria-label={`${name}. ${what.replace(/\*/g, '')}. ${shut ? '' : `Page ${pageOf(id) ?? ''}`}`}>
            <b lang="fr">{hour}</b><i className={cx(i < 12 && lit[i] && 'is-won', i > 11 && 'is-none')} aria-hidden="true" />
            <span><span lang="fr">{typo(name)}{!shut && <Shut to={id} />}</span><small><Rich text={what} /></small></span><em>{shut ? '' : pageOf(id)}</em>
          </button></li>
        );
      })}</ol></nav>
    </Page>
  );
}

const CAST: ['olive' | 'barnabe' | 'fatou', string, string][] = [
  ['olive', 'Olive Marsh', 'Journalist, from Leeds. She reads French with great confidence.'],
  ['barnabe', 'Barnabé Vraisemblable', 'It is his ball. What he says sounds false, and is always true.'],
  ['fatou', 'Fatou', 'Keeps the cloakroom, and an eye on everybody.'],
];
export function Guide() {
  return (
    <Page className="mq-guide">
      <header className="mq-head"><h3>Before you go in</h3></header>
      <ul className="mq-guide-cast">{CAST.map(([who, name, what]) => <li key={who}><Bust who={who} mood={who === 'fatou' ? 'doubt' : 'smile'} /><b lang="fr">{typo(name)}</b><p>{what}</p></li>)}</ul>
      <div className="mq-guide-word">
        <Theatre id="librairie" open={false} /><Theatre id="librairie" open />
        <div><h4>Every word has its mask</h4><p>The mask is the English word that you think you see. Touch it: it comes off, the curtain opens, and what you see in <b className="mq-true">green</b> is what the French word says. Green is kept for the truth.</p></div>
      </div>
      <div className="mq-guide-more">
        <div><Sign kind="half" /><p><b>Three signs</b> A whole mask, half a mask, or none at all: how far you can trust a word.</p></div>
        <div><svg viewBox="-60 -62 104 74" className="mq-sign" aria-hidden="true"><P d="M-56 1H42V8H-56Z" f="x" /><Magpie holds={<P d="M-14 0H2V20H-14Z" f="k" />} /></svg><p><b>One thief</b> Somebody moves the labels of the house. The clues are in French, and each has a false friend.</p></div>
        <div><svg viewBox="-30 -84 60 88" className="mq-sign" aria-hidden="true"><Fan n={3} a={-26} b={26} l={78} w={30} f="p" rib="r" tip={['l', 'm']} /></svg><p><b>Twelve feathers</b> Do the exercises of a chapter, and one more feather lights up on the cover.</p></div>
      </div>
    </Page>
  );
}

export function Fin() {
  const lit = useLit(), n = lit.filter(Boolean).length, name = useKept(k => k.name), { go } = useNav(), open = new Set(useBook().chapters.map(c => c.id));
  return (
    <Page night className="mq-fin">
      <h2 lang="fr" aria-label="Fin"><Cut text="Fin" f="#fff4e0" lift={5} /></h2>
      <Mine className="mq-fin-mine" />
      <p>{n === 12 ? `Twelve labels, twelve feathers${name ? `: well done, ${name}` : ''}. You can keep the mask.` : n ? `${n} of the 12 labels ${n > 1 ? 'are' : 'is'} on the thread. Touch an hour to go back to its room.` : 'The twelve labels are still somewhere in the house. Touch an hour to go to its room.'}</p>
      <Labels lit={lit} />
      <ol className="mq-fin-list">{NIGHT.map((c, i) => <li key={c.id}><button type="button" className={cx(lit[i] && 'is-won')} aria-label={c.name} disabled={!open.has(c.id)} onClick={() => go(c.id)}>{ROOMS[c.id][1]}</button></li>)}</ol>
    </Page>
  );
}
export function Colophon() {
  const { close, go } = useNav();
  return (
    <Page className="mq-end">
      <Morning />
      <h2 lang="fr">{typo('Et vous, qui êtes\u2060-\u2060vous, sous le masque ?')}</h2>
      <p>And who are you, under the mask?</p>
      <p className="mq-end-small">Written and drawn for Learn French with Natives. Olive, Barnabé, Fatou and their guests are invented, and no label was hurt. The false friends are real.</p>
      <div className="mq-buttons"><button type="button" className="mq-btn" onClick={() => go('contents')}>Back to the programme</button><button type="button" className="mq-link" onClick={close}>Close the book</button></div>
    </Page>
  );
}
