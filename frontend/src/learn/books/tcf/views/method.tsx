// The drawn and interactive pieces of the method chapters. What the reader does
// goes to the store, so that a page that turns shows the same thing as the page.
// Their words come with the page (../pages/words.ts).
import { useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import { Rich } from '../../inside/Text';
import type { Given, Ink, Pair } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft, useKept } from '../../store';
import type { Template } from '../types';
import { wordsOf } from './look';

/** A choice between two or three things: one is always on. */
export function Tabs({ name, options, at, set, fr }: { name: string; options: [string, string][]; at: string; set: (v: string) => void; fr?: true }) {
  return <div className="bk-tabs" role="group" aria-label={name}>{options.map(([id, text]) => <button key={id} type="button" aria-pressed={id === at} onClick={() => set(id)} lang={fr ? 'fr' : undefined}>{typo(text)}</button>)}</div>;
}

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
export const SourcesNote = ({ data }: Given) => <p className="bk-small">{data as string}</p>;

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

export function TemplateView({ arg, data }: Given) {
  const t = data as Template;
  const [full, fill] = useDraft(`template/${arg}`, '');
  const page = (filled: boolean) => (
    <div className="bk-template-page" aria-hidden={filled !== !!full}>
      {t.parts.map((p, i) => (
        <p key={i} lang="fr">
          {t.parts.length > 1 && <small>{p.label![0]}</small>}
          {p.text.split(/(\{\d\})/).map((x, k) => {
            const m = /^\{(\d)\}$/.exec(x);
            if (!m) return <Rich key={k} text={x} />;
            const box = t.boxes[Number(m[1])];
            return filled ? <span key={k} className="bk-template-fill">{typo(box.fill)}</span> : <span key={k} className="bk-template-box" title={box.name[1]}>{typo(box.name[0])}</span>;
          })}
        </p>
      ))}
      <p className="bk-small">{filled ? typo(t.en) : <>In the boxes: {t.boxes.map((b, i) => <span key={i}>{i > 0 && ' · '}{b.name[1]}</span>)}.</>}</p>
    </div>
  );
  return (
    <section className="bk-template">
      <header>
        <span className="bk-template-id" aria-hidden="true">{t.id}</span>
        <div><h4><span lang="fr">{t.name[0]}</span> <small>{t.name[1]}</small></h4><p><Rich text={t.use} /></p></div>
        <button type="button" className="bk-link" aria-pressed={!!full} onClick={() => fill(full ? '' : '1')}>{full ? 'Empty the boxes' : 'See an example'}</button>
      </header>
      <div className="bk-template-pages">{page(false)}{page(true)}</div>
    </section>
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

export interface Drawer { id: string; title: Pair; size: number }
export function Drawers({ data }: Given) {
  const { go, pageOf } = useNav();
  const book = useBook();
  const answers = useKept(k => k.answers);
  const { list } = stateOf(book, ['lexicon'], answers);
  return (
    <ol className="bk-drawers">{(data as Drawer[]).map((w, i) => {
      const r = list.find(e => e.ex.id === w.id)?.result;
      return (
        <li key={w.id}><button type="button" className="bk-toc-line" onClick={() => go(w.id)}>
          <span className="bk-toc-num">{i + 1}</span><span><span lang="fr">{typo(w.title[0])}</span><small>{typo(w.title[1])}{r && r.done === r.total ? `, ${r.right} right out of ${r.total}` : `, ${w.size} expressions`}</small></span><i aria-hidden="true" /><b>{pageOf(w.id)}</b>
        </button></li>
      );
    })}</ol>
  );
}
