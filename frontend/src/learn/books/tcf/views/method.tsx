// The drawn and interactive pieces of the method chapters. What the reader does
// goes to the store, so that a page that turns shows the same thing as the page.
// Their words come with the page (../pages/words.ts).
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Given, Ink, Pair } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import { wordsOf } from './look';
import { Tabs } from './shared';

export interface TaskText { ink: Ink; name: Pair; what: string; words: string; time: string; level: string }
export function Tasks({ data }: Given) {
  return (
    <ol className="bk-tasks">{(data as TaskText[]).map((t, i) => (
      <li key={t.ink} className={`is-${t.ink}`}>
        <span className="bk-tasks-n" aria-hidden="true">{i + 1}</span>
        <div>
          <h4><span lang="fr">{t.name[0]}</span> <small>{t.name[1]}</small></h4>
          <p>{t.what}</p>
          <ul><li>{t.words}</li><li>{t.time}</li><li>level {t.level}</li></ul>
        </div>
      </li>
    ))}</ol>
  );
}
export function Counter({ data }: Given) {
  const sentences = data as [string, string][];
  const [text, write] = useDraft('counter', sentences[2][0]);
  const words = wordsOf(text);
  return (
    <div className="bk-counter">
      <input value={text} onChange={e => write(e.target.value)} aria-label="Your sentence" lang="fr" maxLength={60} autoComplete="off" autoCapitalize="none" spellCheck={false} />
      <div className="bk-counter-words" lang="fr">{words.slice(0, 14).map((w, i) => <span key={i}><b>{w}</b><small>{i + 1}</small></span>)}</div>
      <p className="bk-counter-sum" aria-live="polite">{words.length} {words.length === 1 ? 'word' : 'words'}</p>
      <Tabs name="Examples" options={sentences} at={text} set={write} />
      <p className="bk-small">Touch an example, or write your own sentence on the line.</p>
    </div>
  );
}

export interface LetterBlock { name: Pair; role: string; friend: Pair; formal: Pair }
export function Letter({ data }: Given) {
  const [to, setTo] = useDraft('letter', 'friend');
  return (
    <div className="bk-letter">
      <Tabs name="Who are you writing to?" options={[['friend', 'To a friend'], ['formal', 'To someone you do not know']]} at={to} set={setTo} />
      <ol>{(data as LetterBlock[]).map((b, i) => (
        <li key={b.role}>
          <span className="bk-n" aria-hidden="true">{i + 1}</span>
          <div><h4><span lang="fr">{typo(b.name[0])}</span> <small>{b.name[1]}</small></h4><p>{b.role}</p></div>
          <div className="bk-letter-paper">{(['friend', 'formal'] as const).map(k => <p key={k} aria-hidden={k !== to}><span lang="fr">{typo(b[k][0])}</span><small>{typo(b[k][1])}</small></p>)}</div>
        </li>
      ))}</ol>
    </div>
  );
}

export interface Moment { tense: 'event' | 'scenery'; fr: string; en: string }
export function Scene({ data }: Given) {
  const [shown, show] = useDraft('scene', 'both');
  const text = (lang: 'fr' | 'en') => (data as Moment[]).map((s, i) => <span key={i} className={`is-${s.tense}${shown === 'both' || shown === s.tense ? '' : ' is-away'}`}><Rich text={s[lang]} /> </span>);
  return (
    <div className="bk-evening">
      <Tabs name="What to show" options={[['event', 'Only what happened'], ['scenery', 'Only what it was like'], ['both', 'Both']]} at={shown} set={show} />
      <p className="bk-evening-fr" lang="fr">{text('fr')}</p>
      <p className="bk-small">{text('en')}</p>
    </div>
  );
}

/** `name`: the name of its template. */
export interface Side { id: string; label: string; tilt: number; sheet: string; name: string; first: Pair; say: string }
export function Scales({ data }: Given) {
  const sides = data as Side[];
  const [side, take] = useDraft('scales', 'F');
  const { go, pageOf } = useNav();
  const s = sides.find(x => x.id === side)!;
  const pan = (x: number, color: string) => (
    <g style={{ transform: `translate(${x}px, ${26 + Math.sin(((x < 120 ? -1 : 1) * s.tilt * Math.PI) / 180) * 82}px)` }} className="bk-scales-pan">
      <path d="M0 0L-24 44M0 0L24 44" stroke="#8a5f1d" strokeWidth="1.2" /><path d="M-28 44H28C24 58 -24 58 -28 44Z" fill={color} /><path d="M-17 43V32H17V43Z" fill="#fbf4e2" stroke="#cdbb90" /><path d="M-12 36H12M-12 39.5H6" stroke="#8b7c5b" strokeWidth="1" />
    </g>
  );
  return (
    <div className="bk-scales">
      <svg viewBox="0 0 240 118" aria-hidden="true">
        <path d="M120 22V104M92 110H148L138 102H102Z" fill="#c79a4a" stroke="#8a5f1d" strokeWidth="2.4" />
        <g className="bk-scales-beam" style={{ transform: `rotate(${s.tilt}deg)`, transformOrigin: '120px 26px' }}><path d="M36 24H204V28H36Z" fill="#c79a4a" stroke="#8a5f1d" /></g>
        <circle cx="120" cy="26" r="6" fill="#e05848" stroke="#8a5f1d" />
        {pan(38, '#0c6850')}{pan(202, '#b93a2a')}
      </svg>
      <Tabs name="Your position" options={sides.map(x => [x.id, x.label])} at={side} set={take} />
      <div className="bk-scales-say" aria-live="polite">
        <h4>Template {s.id}: <span lang="fr">{s.name}</span></h4>
        <p lang="fr">{typo(s.first[0])}</p><p className="bk-small">{typo(s.first[1])}</p>
        <p>{s.say}</p>
        <button type="button" className="bk-link" onClick={() => go(s.sheet)}>See the template, p. {pageOf(s.sheet) ?? '…'}</button>
      </div>
    </div>
  );
}
