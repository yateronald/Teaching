// Before the first chapter, and after the last one.
import { memo } from 'react';
import { Shut } from '../../inside/Closed';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import { typo } from '../../inside/typo';
import { setName, useKept } from '../../store';
import { around, waver } from '../art/engrave';
import { AZUR, LUEUR, NUIT, Picture } from '../art/kit';
import { Carriage } from './open';
import { Emblem, TRAPS } from '../art/traps';
import { ABOUT, CHAPTERS } from '../chapters';
import type { Trap } from '../types';
import { Again, Coin, cx, Page, Wave } from '../ui';
import { useWon } from './done';

/** The endpaper: a voice in the middle of a silence. */
const PAPER = Array.from({ length: 60 }, (_, i) => { const y = 4 + i * 7; return waver(0, 300, y, 8.5, x => 9 * around(x, y, 150, 210, 118, 128), i % 2 > 0); });
const Endpaper = memo(function Endpaper() {
  return <Picture box="0 0 300 420" wavy draw={() => <><path d="M0 0H300V420H0Z" fill={NUIT} />{PAPER.map((d, i) => <path key={i} d={d} fill="none" stroke={i === 30 ? LUEUR : AZUR} strokeWidth={i === 30 ? 1.8 : 1} opacity={i === 30 ? 1 : 0.8} />)}</>} />;
});
/** The name of the reader, as a voice would draw it. */
export function Bookplate() {
  const name = useKept(k => k.name);
  return (
    <Page bleed className="eq-bookplate">
      <Endpaper />
      <div className="eq-label">
        <p lang="fr">Ce livre appartient à</p>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="your name" aria-label="Your name" maxLength={28} autoComplete="off" spellCheck={false} />
        <div className="eq-label-wave" style={{ '--p': 1 } as React.CSSProperties}><Wave text={name.trim() ? `${name} ${name}` : '…'} wide={260} high={44} /></div>
        <small>{name.trim() ? 'Your name, as a voice draws it.' : 'Write it: the line below will say it.'}</small>
      </div>
    </Page>
  );
}

/** « Écouter » trembles, cut into strips; « Lire » lies still. */
const STRIPS = 17;
export function TitlePage() {
  return (
    <Page className="eq-title">
      <p className="eq-title-by">Learn French with Natives</p>
      <h2>TCF <span>Canada</span></h2>
      <p className="eq-title-sub" lang="fr">Compréhension orale et écrite</p>
      <svg viewBox="0 0 300 206" className="eq-title-art" role="img" aria-label="Écouter, lire">
        <defs><clipPath id="eq-t-all"><path d={Array.from({ length: STRIPS }, (_, i) => `M-20 ${i * 5.6}H320V${i * 5.6 + 4.7}H-20Z`).join('')} /></clipPath>{Array.from({ length: STRIPS }, (_, i) => <clipPath key={i} id={`eq-t-${i}`}><path d={`M-30 ${i * 5.6}H330V${i * 5.6 + 4.7}H-30Z`} /></clipPath>)}</defs>
        {Array.from({ length: STRIPS }, (_, i) => <g key={i} transform={`translate(${(7.5 * Math.sin(i * 1.05) * Math.sin((Math.PI * (i + 1)) / 17)).toFixed(1)} 0)`}><text x="150" y="76" textAnchor="middle" textLength="286" lengthAdjust="spacingAndGlyphs" fontSize="86" clipPath={`url(#eq-t-${i})`} className="eq-t-ear">Écouter</text></g>)}
        <path d={`${waver(-10, 150, 104, 8, x => 9 * Math.max(0, 1 - x / 150))}H310`} fill="none" className="eq-t-thread" />
        <g transform="translate(0 112)"><text x="150" y="76" textAnchor="middle" textLength="178" lengthAdjust="spacingAndGlyphs" fontSize="104" clipPath="url(#eq-t-all)" className="eq-t-eye">Lire</text></g>
      </svg>
      <p className="eq-title-what">The two papers with 39 questions each: what is coming, how it is built, where the traps are, and two full mock tests.</p>
    </Page>
  );
}

const WAVE = waver(0, 100, 10, 25, () => 7), LINE = 'M0 10H100', HALF = `${waver(0, 50, 10, 25, () => 7)}H100`;
/** The thread runs down the margin: a wave beside what is heard, a straight line beside what is read. */
export function Contents() {
  const { go, pageOf } = useNav(), won = useWon();
  return (
    <Page className="eq-contents">
      <h2 lang="fr">Sommaire</h2>
      <ol>{CHAPTERS.map(c => {
        const { side, what } = ABOUT[c.id];
        return (
          <li key={c.id} className={cx(`is-of-${side}`, won.has(c.id) && 'is-won')}>
            <button type="button" onClick={() => go(c.id)}>
              <svg viewBox="0 0 20 100" preserveAspectRatio="none" aria-hidden="true"><path d={side === 'ear' ? WAVE : side === 'eye' ? LINE : HALF} transform="translate(20 0) rotate(90)" /></svg>
              <i>{c.mark}</i><span><b lang="fr">{typo(c.name)}</b><small>{what}</small></span><Shut to={c.id} /><em>{pageOf(c.id)}</em>
            </button>
          </li>
        );
      })}</ol>
      <p className="eq-legend"><span className="is-of-ear">to hear</span><span className="is-of-eye">to read</span><span className="is-of-trap">the traps</span></p>
    </Page>
  );
}

export function Guide() {
  return (
    <Page className="eq-guide">
      <h2 lang="fr">Mode d’emploi</h2>
      <section className="eq-guide-play" style={{ '--p': 0.55 } as React.CSSProperties}>
        <span className="eq-band"><Coin on={false} onClick={() => {}} label="An example of the listening button" disabled /><Wave text="Une seule fois, comme le jour de l’examen. Ensuite, autant de fois que vous voulez." wide={300} high={50} /></span>
        <p><strong>Press the coin.</strong> Before your answer, a recording is played once, as on the day. After it, as often as you like, with its words on paper.</p>
        <Again />
      </section>
      <section className="eq-guide-blacken">
        <p className="eq-demo" aria-hidden="true">{['A', 'B', 'C', 'D'].map(l => <i key={l} className={l === 'C' ? 'is-in' : ''}>{l}</i>)}</p>
        <p><strong>Blacken one letter.</strong> The correction explains the right answer, and names the trap behind each of the three others.</p>
      </section>
      <h3 lang="fr">Les huit pièges</h3>
      <ul className="eq-eight">{(Object.keys(TRAPS) as Trap[]).map(k => <li key={k}><Emblem trap={k} /><p><b lang="fr">{typo(TRAPS[k].fr)}</b> <span>{TRAPS[k].what}</span></p></li>)}</ul>
    </Page>
  );
}
export function Fin() {
  const won = useWon(), n = CHAPTERS.filter(c => won.has(c.id)).length;
  return (
    <Page bleed className="eq-plate eq-fin">
      <Carriage side={0} />
      <header><h2 lang="fr">Bon courage !</h2><p>{n === CHAPTERS.length ? 'Fourteen chapters out of fourteen. You know the way.' : n === 0 ? 'No chapter is finished yet. The train is still in the station.' : `${n === 1 ? 'One of the fourteen chapters is finished' : `${n} of the ${CHAPTERS.length} chapters are finished`}. ${n === CHAPTERS.length - 1 ? 'The last one is' : 'The others are'} waiting where you left ${n === CHAPTERS.length - 1 ? 'it' : 'them'}.`}</p></header>
    </Page>
  );
}
export function Colophon() {
  const { close } = useNav();
  return (
    <Page className="eq-colophon">
      <h3>About this book</h3>
      <p><Rich text="Every document in it was written for it: none comes from a real exam paper. The estimates use our own scale; only the official test gives a score." /></p>
      <p>The pictures are drawn by code, line by line: they swing where there is a voice, and lie flat where there is a text.</p>
      <button type="button" className="eq-btn" onClick={close}>Close the book</button>
    </Page>
  );
}
