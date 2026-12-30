// What the pages share: the paper, the titles, the button that speaks, Filou at the foot of a game.
import type { ReactNode, RefObject } from 'react';
import { useNav } from '../inside/nav';
import { typo } from '../inside/typo';
import { CatSit, type CatMood } from './art/cat';
import { C, CutTitle, Paw } from './art/kit';
import { type Rounds, voiceOf } from '../inside/rounds';
import { canSay, say, useSaying, type Voice } from '../inside/voice';

export function Page({ className = '', children, at }: { className?: string; children: ReactNode; at?: RefObject<HTMLDivElement | null> }) {
  const { reduced } = useNav();
  return <div ref={at} className={`kd-page ${className}${reduced ? ' is-still' : ''}`}>{children}</div>;
}

export const Head = ({ fr, en, children }: { fr: string; en: string; children?: ReactNode }) => (
  <header className="kd-head"><h3 lang="fr">{typo(fr)}</h3><p>{typo(en)}</p>{children}</header>
);

/** The article shows whether a word is « un » or « une ». */
const GENDER = /^(un|le|mon|une|la|ma) (.+)$/;
export function French({ text }: { text: string }) {
  const m = text.match(GENDER);
  return <span lang="fr">{m ? <><i className={/^(un|le|mon)$/.test(m[1]) ? 'is-m' : 'is-f'}>{m[1]}</i> {typo(m[2])}</> : typo(text)}</span>;
}

export const Ear = () => (
  <svg viewBox="0 0 32 32" className="kd-ear" aria-hidden="true"><path d="M3 12H9L17 5V27L9 20H3Z" fill="currentColor" /><g fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"><path d="M21 11.5Q24 16 21 20.5" /><path d="M25 7.5Q31 16 25 24.5" className="kd-ear-far" /></g></svg>
);
/** Says a word again. Nothing is shown when there is no recording of it. */
export function Say({ text, voice, label }: { text: string; voice?: Voice; label?: string }) {
  const on = useSaying() === text;
  if (!canSay(text, voice)) return null;
  return <button type="button" className={`kd-say${on ? ' is-on' : ''}`} onClick={() => { void say(text, voice); }} aria-label={label ?? 'Listen'}><Ear /></button>;
}

export const Filou = ({ mood, paw, hat }: { mood: CatMood; paw?: boolean; hat?: boolean }) => <svg viewBox="-46 -112 104 116" className="kd-filou" aria-hidden="true"><CatSit mood={mood} paw={paw} hat={hat} /></svg>;

const PAW = [C.red, C.blue, C.green, C.orange, C.violet, C.rose, C.teal];
/** The way to the end of the game, in paw prints. */
export const Paws = ({ n, total }: { n: number; total: number }) => (
  <svg className="kd-paws" viewBox={`0 0 ${total * 27} 40`} preserveAspectRatio="xMinYMid meet" role="img" aria-label={`${n} of ${total}`}>
    {Array.from({ length: total }, (_, i) => <Paw key={i} x={14 + i * 27} y={i % 2 ? 24 : 16} s={0.86} turn={82} fill={i < n ? PAW[i % PAW.length] : '#22304f22'} />)}
  </svg>
);

export function Game({ g, title, how, children, count }: { g: Rounds; title: string; how: string; children: ReactNode; /** What is done, when it is not one thing by round. */ count?: number }) {
  const { over, won, bad, at, total, page, right, playAgain } = g;
  return (
    <Page at={page} className={`kd-game${over ? ' is-over' : ''}`}>
      <Head fr={title} en={over ? 'You have finished this game.' : how} />
      {over ? (
        <div className="kd-over">
          <CutTitle lines={['BRAVO !']} inks={[C.red, C.orange, C.green, C.blue, C.violet, C.rose]} seed={3} />
          <Filou mood="happy" paw hat />
          <p>{right === total ? 'All of them at the first try!' : right ? `${right} of ${total} at the first try.` : 'You found them all.'}</p>
          <button type="button" className="kd-btn" onClick={playAgain}><span lang="fr">Encore !</span> <small>Play again</small></button>
        </div>
      ) : children}
      {!over && <footer className="kd-foot"><Filou mood={won ? 'happy' : bad.length ? 'oops' : 'look'} paw={won} /><Paws n={count ?? at + (won ? 1 : 0)} total={total} /></footer>}
    </Page>
  );
}

/** What is asked: one hears it, and it is written for those who have no sound. */
export function Asked({ word, shown = true }: { word: { fr: string; en?: string; say?: string }; shown?: boolean }) {
  const text = voiceOf(word), on = useSaying() === text;
  return <button type="button" className={`kd-asked${on ? ' is-on' : ''}`} onClick={() => { void say(text); }}><Ear />{shown ? <b><French text={word.fr} /></b> : <b lang="fr">?</b>}</button>;
}
