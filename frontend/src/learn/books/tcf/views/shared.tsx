// The pieces that the two TCF books share: nothing here knows the topics or the
// pictures of either of them.
import { useEffect, useState } from 'react';
import { gear, rosette } from '../../art/geometry';
import { useBook } from '../../inside/book';
import { useNav } from '../../inside/nav';
import { stateOf } from '../../inside/results';
import { Rich } from '../../inside/Text';
import type { Given, Ink, Pair } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft, useKept, useNote } from '../../store';
import type { Template } from '../types';

/** A choice between two or three things: one is always on. */
export function Tabs({ name, options, at, set, fr }: { name: string; options: [string, string][]; at: string; set: (v: string) => void; fr?: true }) {
  return <div className="bk-tabs" role="group" aria-label={name}>{options.map(([id, text]) => <button key={id} type="button" aria-pressed={id === at} onClick={() => set(id)} lang={fr ? 'fr' : undefined}>{typo(text)}</button>)}</div>;
}

/** A page of the book, as a link in brackets inside a sentence. The brackets stay on its line. */
export function PageLink({ to, children }: { to: string; children: string }) {
  const { go, pageOf } = useNav();
  return <span className="bk-held">(<button type="button" className="bk-link is-inline" onClick={() => go(to)}>{children}, p. {pageOf(to) ?? '…'}</button>)</span>;
}

/** At the foot: the English of the sentence that is touched. */
export function PromptEnglish({ id, rows }: { id: string; rows: Pair[] }) {
  const [open] = useDraft(id, '');
  const row = open ? rows[Number(open.split('.')[2])] : null;
  return <p className="bk-small bk-write-en" role="status">{row ? typo(row[1]) : 'Touch a sentence to read it in English.'}</p>;
}

export const two = (n: number) => String(n).padStart(2, '0');
/** The seconds since `start`, one by one; 0 as long as nothing has started. */
export function useElapsed(start: string) {
  const [now, tick] = useState(() => Date.now());
  useEffect(() => {
    if (!start) return;
    const id = window.setInterval(() => tick(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [start]);
  return start ? Math.max(0, Math.floor((now - Number(start)) / 1000)) : 0;
}
/** What is left of the time, and the button that starts it. `start`: when it was started. `short`: the last seconds, in red. */
export function Clock({ minutes, start, set, short = 120 }: { minutes: number; start: string; set: (v: string) => void; short?: number }) {
  const left = Math.max(0, minutes * 60 - useElapsed(start));
  return (
    <span className={`bk-clock${start && left < short ? ' is-short' : ''}`}>
      <b role="timer">{Math.floor(left / 60)}:{two(left % 60)}</b>
      <button type="button" className="bk-link" onClick={() => set(start ? '' : String(Date.now()))}>{!start ? 'Start the clock' : left ? 'Stop' : 'Time is up. Reset'}</button>
    </span>
  );
}

export const SourcesNote = ({ data }: Given) => <p className="bk-small">{data as string}</p>;

export function TemplateView({ arg, data }: Given) {
  const t = data as Template;
  const [full, fill] = useDraft(`template/${arg}`, '');
  const page = (filled: boolean) => (
    <div className="bk-template-page" aria-hidden={filled !== !!full}>
      {t.parts.map((p, i) => (
        <p key={i} lang="fr">
          {t.parts.length > 1 && <small>{p.label![0]}</small>}
          {p.text.split(/(\{\d+\})/).map((x, k) => {
            const m = /^\{(\d+)\}$/.exec(x);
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

/** `part`: when a list is in two halves. */
export interface Drawer { id: string; title: Pair; size: number; part?: number }
/** The lists of words. `arg`: their chapter. */
export function Drawers({ arg = 'lexicon', data }: Given) {
  const { go, pageOf } = useNav();
  const book = useBook();
  const answers = useKept(k => k.answers);
  const { list } = stateOf(book, [arg], answers);
  return (
    <ol className="bk-drawers">{(data as Drawer[]).map((w, i) => {
      const r = list.find(e => e.ex.id === w.id)?.result;
      return (
        <li key={w.id}><button type="button" className="bk-toc-line" onClick={() => go(w.id)}>
          <span className="bk-toc-num">{i + 1}</span><span><span lang="fr">{typo(w.title[0])}{w.part ? ` (${w.part})` : ''}</span><small>{typo(w.title[1])}{r && r.done === r.total ? `, ${r.right} right out of ${r.total}` : `, ${w.size} expressions`}</small></span><i aria-hidden="true" /><b>{pageOf(w.id)}</b>
        </button></li>
      );
    })}</ol>
  );
}

/** The list, or five lines of it when `arg` says which. */
export function Checklist({ arg, data }: Given) {
  const checks = data as Pair[];
  const [ticked, tick] = useNote('checklist');
  const on = ticked.split(' ').filter(Boolean);
  const from = Number(arg || 0) * 5;
  return (
    <div className="bk-checks">
      <ul>{checks.slice(from, arg ? from + 5 : undefined).map(([fr, en], k) => {
        const id = String(from + k);
        const is = on.includes(id);
        return <li key={id}><button type="button" role="checkbox" aria-checked={is} onClick={() => tick((is ? on.filter(x => x !== id) : [...on, id]).join(' '))}><span lang="fr">{typo(fr)}</span><small>{typo(en)}</small></button></li>;
      })}</ul>
      {(!arg || arg === '1') && <p className="bk-small">{on.length} of {checks.length} ticked. <button type="button" className="bk-link" disabled={!on.length} onClick={() => tick('')}>{arg ? 'Clear the list for the next text' : 'Clear the list for the next time'}</button></p>}
    </div>
  );
}

const LEVELS: Pair[] = [['acquis', 'mastered'], ['en cours', 'on the way'], ['à travailler', 'to work on']];
export interface Grid { ink: Ink; name: string; rows: Pair[] }
export function SelfGrid({ arg, data }: Given) {
  const g = data as Grid;
  const [marks, mark] = useNote(`self:${arg}`);
  const at = marks.split(',');
  return (
    <table className={`bk-self is-${g.ink}`}>
      <thead><tr><th scope="col">{g.name}</th>{LEVELS.map(([fr]) => <th key={fr} scope="col" lang="fr">{fr}</th>)}</tr></thead>
      <tbody>{g.rows.map(([fr, en], r) => (
        <tr key={fr}><th scope="row"><span lang="fr">{typo(fr)}</span><small>{typo(en)}</small></th>
          {LEVELS.map(([level, word], k) => <td key={level}><button type="button" aria-pressed={at[r] === String(k)} aria-label={`${en}: ${word}`} onClick={() => mark(g.rows.map((_, i) => (i === r ? (at[r] === String(k) ? '' : String(k)) : at[i] ?? '')).join(','))} /></td>)}
        </tr>
      ))}</tbody>
    </table>
  );
}

export interface SourcesText { list: string[]; note: string }
export function Sources({ data }: Given) {
  const { list, note } = data as SourcesText;
  return (
    <div className="bk-sources">
      <ul lang="fr">{list.map(x => <li key={x}>{x}</li>)}</ul>
      <p className="bk-small">{note}</p>
    </div>
  );
}

/** The seal of a task: the one on the cover. */
export function Seal({ n, gold, ink }: { n: number; gold: boolean; ink: string }) {
  return (
    <svg className="bk-seal" viewBox="0 0 80 80" aria-hidden="true">
      <path d={gear(40, 40, 37, 28, 2.6)} fill={gold ? '#d9a02c' : ink} /><path d={rosette(40, 40, 27, { waves: 12, lines: 4, depth: 0.24, points: 96 })} fill="none" stroke={gold ? '#fff3c9' : '#fbf4e2'} strokeWidth=".5" opacity=".7" />
      <circle cx="40" cy="40" r="17" fill={gold ? '#fff3c9' : '#fbf4e2'} /><text x="40" y="49" textAnchor="middle" fontSize="25" className="bk-cover-serif" fill={gold ? '#8a5f1d' : ink}>{n}</text>
    </svg>
  );
}

/** The left page that a chapter leaves free. */
export function Notes({ arg }: { arg: string }) {
  const [text, write] = useNote(`notes:${arg}`);
  return (
    <label className="bk-notes">
      <span>Notes</span>
      <textarea value={text} onChange={e => write(e.target.value)} spellCheck={false} placeholder="A page for you" />
    </label>
  );
}
