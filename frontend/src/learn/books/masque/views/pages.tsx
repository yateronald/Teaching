// The other pages that are drawn: the letter, a scene, the three signs, sentences to hear.
import { Fragment } from 'react';
import { useDraft } from '../../store';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { DominoPic, OnStick } from '../art/dominos';
import { Head as Portrait, type Cast, type Mood } from '../art/heads';
import { Cut } from '../art/letters';
import { Small } from '../art/scenes/small';
import { Sign } from '../art/words';
import type { BackData, ExampleData, LetterData, SceneData, Speaker } from '../types';
import { cx, Head, Page, Say, Spoken } from '../ui';

export const NAMES: Record<Speaker, string> = { olive: 'Olive', barnabe: 'Barnabé', fatou: 'Fatou', carpe: 'M. Carpe' };
/** A head and its shoulders, cut at the foot. */
export const Bust = ({ who, mood, className }: { who: Cast; mood?: Mood; className?: string }) => <svg viewBox="-112 -132 224 270" className={cx('mq-bust', className)} aria-hidden="true"><Portrait who={who} mood={mood} /></svg>;

/** The invitation: its words can be touched. What Olive reads, and what it says. */
export function Letter({ data, arg }: Given) {
  const d = data as LetterData, [open, set] = useDraft(`${arg}/open`, '');
  const [fr, reads, says, mood] = open ? open.split('|') : [];
  // (The full stop that follows a word stays with its last word.)
  const line = (t: string) => t.split(/(\[[^\]]+\][.,]?)/).map((x, i) => {
    if (!x.startsWith('[')) return <Rich key={i} text={x} />;
    const [all, stop] = x.slice(1).split(']');
    const word = <button type="button" className="mq-letter-word" aria-pressed={open === all} onClick={() => set(open === all ? '' : all)}>{typo(all.split('|')[0])}</button>;
    return stop ? <span key={i} className="mq-hold">{word}{stop}</span> : <Fragment key={i}>{word}</Fragment>;
  });
  return (
    <Page of={arg} className="mq-letter">
      <div className="mq-letter-card" lang="fr">
        <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="mq-letter-flap" aria-hidden="true"><path d="M0 0H300L156 56Q150 60 144 56Z" fill="#160c1f" opacity=".22" transform="translate(0 2)" /><path d="M0 0H300L156 54Q150 58 144 54Z" fill="#ff97b0" /></svg>
        <DominoPic id="arlequin" className="mq-letter-seal" />
        <h3 aria-label={d.top}><Cut text={d.top} f="#c2245f" lift={0} /></h3>
        <p className="mq-letter-name">{typo(d.name)}<Say s={d.listen} /></p>
        {d.lines.map((t, i) => <p key={i}>{line(t)}</p>)}
        <p className="mq-letter-ps">{line(d.ps)}</p>
      </div>
      <div className="mq-letter-foot" role="status">
        <Bust who="olive" mood={(mood as Mood | undefined) ?? 'smile'} />
        {open ? <dl><div className="is-reads"><dt>Olive reads</dt><dd>{typo(reads)}</dd></div><div className="is-says"><dt>It says</dt><dd>{typo(says)}</dd></div><p lang="fr">{typo(fr)}</p></dl> : <p className="mq-letter-ask">{typo(d.ask)}</p>}
      </div>
    </Page>
  );
}
/** A scene: its picture, and its lines as in a play. */
export function Scene({ data, arg }: Given) {
  const d = data as SceneData;
  return (
    <Page of={arg} className="mq-scene">
      <div className="mq-scene-pic"><Small id={d.pic} /></div>
      <Head fr={d.fr} en={d.en} />
      <dl className="mq-play">{d.lines.map((l, i) => <div key={i}><dt lang="fr" className={`is-${l.who}`}>{NAMES[l.who]}</dt><dd><span lang="fr"><Spoken s={l} /></span><small>{typo(l.en)}</small></dd></div>)}</dl>
    </Page>
  );
}
/** From the English to the French: curtains to draw, and to open one by one. */
export function Back({ data, arg }: Given) {
  const d = data as BackData, [shut, set] = useDraft(`${arg}/shut`, ''), list = shut ? shut.split(',') : [];
  const turn = (i: number) => { const k = String(i); set((list.includes(k) ? list.filter(x => x !== k) : [...list, k]).join()); };
  return (
    <Page of={arg} className="mq-back">
      <Head fr={d.fr} en={d.en}><svg viewBox="-62 -58 124 150" className="mq-back-pic" aria-hidden="true"><g transform="rotate(12)"><OnStick id={d.pic ?? 'soleil'} s={1} /></g></svg></Head>
      <ul className="mq-back-list">{d.rows.map(([en, fr], i) => { const off = list.includes(String(i)); return <li key={en}><button type="button" className={off ? 'is-shut' : undefined} aria-pressed={off} aria-label={off ? `${en}: open the curtain` : `${en}: ${fr}`} onClick={() => turn(i)}><span>{typo(en)}</span><span lang="fr">{typo(fr)}</span></button></li>; })}</ul>
      <button type="button" className="mq-btn" onClick={() => set(list.length ? '' : d.rows.map((_, i) => i).join())}>{list.length ? 'Open all the curtains' : 'Draw the curtains'}</button>
    </Page>
  );
}
export const SaidRows = ({ data }: Given) => <dl className="mq-said">{(data as ExampleData).rows.map((r, i) => <div key={i}><dt lang="fr"><Spoken s={r} /></dt><dd>{typo(r.en)}</dd></div>)}</dl>;

const SIGNS: ['full' | 'half' | 'twin', string, string][] = [
  ['full', 'A whole mask', 'It never means what it looks like. *Une librairie* is not a library, on any day of the week.'],
  ['half', 'Half a mask', 'It does, now and then. *Un chirurgien assisté de deux infirmiers*: a surgeon assisted by two nurses.'],
  ['twin', 'Two faces, no mask', 'A true friend: *une table, un train, la musique*. Most words are like these.'],
];
export const Signs = () => <ul className="mq-signs">{SIGNS.map(([k, t, d]) => <li key={k}><Sign kind={k} /><div><b>{t}</b><p><Rich text={d} /></p></div></li>)}</ul>;
