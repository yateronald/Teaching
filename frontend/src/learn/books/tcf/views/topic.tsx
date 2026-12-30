// The pages of a topic: its top, the index of a chapter, the sheet of paper to
// write on, and the pages left free for notes.
import { useEffect, useState } from 'react';
import { Accents } from '../../inside/Exercises';
import { useNav } from '../../inside/nav';
import { Rich, Sentences } from '../../inside/Text';
import type { Pair } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft, useNote } from '../../store';
import { Icon } from '../art/Icons';
import { countOf, readOver } from '../check';
import { useTopics } from './useTopics';
import { messageOf, storyOf, themeOf, topicsOf } from './look';
import { Tabs } from './method';

export function TopicTop({ arg }: { arg: string }) {
  const theme = themeOf(arg);
  const t = theme ?? messageOf(arg) ?? storyOf(arg)!;
  const n = Number(arg[1]);
  const story = storyOf(arg);
  return (
    <header className="bk-topic">
      <Icon id={arg} />
      <div>
        <p className="bk-kicker">{['', 'Message', 'Story', 'Debate'][n]} {t.n} of {topicsOf(n).length}</p>
        <h3 lang="fr">{typo(t.title[0])}</h3>
        <p className="bk-topic-en">{typo(t.title[1])}</p>
        {theme
          ? <p className="bk-topic-tag"><span lang="fr">{theme.index.theme[0]}</span> <small>{theme.index.theme[1]}</small></p>
          : <p className="bk-topic-tag"><span lang="fr">{typo((t as { tag: Pair }).tag[0])}</span> <small>{typo((t as { tag: Pair }).tag[1])}{story ? `. ${story.index.tell[1]}` : ''}</small></p>}
      </div>
      {theme && <p className="bk-topic-question"><span lang="fr">{typo(theme.question[0])}</span><small>{typo(theme.question[1])}</small></p>}
    </header>
  );
}

/** Every topic of a chapter: its picture, what it asks for, its page. */
export function Index({ arg, part = 0 }: { arg: string; part?: number }) {
  const { go, pageOf } = useNav();
  const topic = useTopics();
  const lines = topicsOf(Number(arg)).slice(part * 2, part * 2 + 2).map((t): [string, string, string] => {
    if ('part1' in t) return [t.id, t.title[0], t.index.question[1]];
    if ('heading' in t) return [t.id, t.title[0], `${t.index.tell[1]}. ${t.index.support[1]}`];
    return [t.id, t.index.title[0], `${t.index.kind[1]}. ${t.index.to[1]}, *${t.index.register[0].toLowerCase()}*`];
  });
  return (
    <ul className="bk-index">{lines.map(([id, fr, en]) => (
      <li key={id}><button type="button" className={topic(id).done ? 'is-done' : ''} onClick={() => go(id)}>
        <Icon id={id} /><span><b lang="fr">{typo(fr)}</b><small><Rich text={en} /></small></span><i>{pageOf(id)}</i>
      </button></li>
    ))}</ul>
  );
}

/* ── The sheet of paper ───────────────────────────────────────────────────── */

const two = (n: number) => String(n).padStart(2, '0');
/** What is left of the time, and the button that starts it. `start`: when it was started. */
export function Clock({ minutes, start, set }: { minutes: number; start: string; set: (v: string) => void }) {
  const [now, tick] = useState(() => Date.now());
  useEffect(() => {
    if (!start) return;
    const id = window.setInterval(() => tick(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [start]);
  const left = Math.max(0, minutes * 60 - (start ? Math.max(0, Math.floor((now - Number(start)) / 1000)) : 0));
  return (
    <span className={`bk-clock${start && left < 120 ? ' is-short' : ''}`}>
      <b role="timer">{Math.floor(left / 60)}:{two(left % 60)}</b>
      <button type="button" className="bk-link" onClick={() => set(start ? '' : String(Date.now()))}>{!start ? 'Start the clock' : left ? 'Stop' : 'Time is up. Reset'}</button>
    </span>
  );
}

interface Range { min: number; max: number }
const RANGES: Record<string, Range> = { 1: { min: 60, max: 120 }, 2: { min: 120, max: 150 }, 31: { min: 40, max: 60 }, 32: { min: 80, max: 120 } };
const MINUTES = [0, 10, 20, 25];
const big = (s: string) => s[0].toUpperCase() + s.slice(1);
export const DRAWN = 'mock:topics', STARTED = 'mock:start';

export function Write({ arg }: { arg: string }) {
  const mock = arg.startsWith('mock');
  const [drawn] = useNote(DRAWN);
  const { go } = useNav();
  const id = mock ? drawn.split(' ')[Number(arg[5]) - 1] : arg;
  if (!id) return (
    <div className="bk-write is-empty">
      <p className="bk-kicker">Your paper, Task {arg[5]}</p>
      <p>No topic has been drawn yet.</p>
      <button type="button" className="bk-link" onClick={() => go('kit-mock')}>Draw the three topics</button>
    </div>
  );
  return <Paper key={id} id={id} place={mock ? arg : id} mock={mock} />;
}

function Paper({ id, place, mock }: { id: string; place: string; mock: boolean }) {
  const task = Number(id[1]) as 1 | 2 | 3;
  const theme = themeOf(id);
  const t = theme ? null : (messageOf(id) ?? storyOf(id))!;
  const [which, setWhich] = useNote(`which:${place}`);
  const [tab, setTab] = useDraft(`tab/${place}`, mock ? 'docs' : '1');
  const [read, setRead] = useDraft(`read/${place}`, '');
  const [draftStart, setDraftStart] = useDraft(`clock/${place}`, '');
  const [mockStart, setMockStart] = useNote(STARTED);
  const part = theme ? (tab === '2' ? 2 : 1) : undefined;
  const key = `write:${place}:${theme ? part : which || '0'}`;
  const [text, write] = useNote(key);
  const [title, setTitle] = useNote(`${key}:title`);
  const other = t && which ? t.similar[Number(which) - 1] : null;
  const range = RANGES[theme ? `3${part}` : task];
  const prompt: Pair[] = theme ? [theme.question] : other ? [[`${big(other[0])}.`, `${big(other[1])}.`], t!.prompt[t!.prompt.length - 1]] : t!.prompt;
  const n = countOf(text);
  const docs = !!theme && tab === 'docs';
  const titled = task === 2 || (!!theme && part === 1);
  const remarks = read ? readOver({ task, part, title, text, ...range, prompt: prompt.map(p => p[0]).join(' '), theme }) : [];
  return (
    <div className="bk-write">
      <header>
        <p className="bk-kicker">{mock ? `Your paper, Task ${task}` : 'Your turn'}</p>
        <Clock minutes={mock ? 60 : MINUTES[task]} start={mock ? mockStart : draftStart} set={mock ? setMockStart : setDraftStart} />
      </header>
      {t && !mock && (
        <select value={which} onChange={e => { setWhich(e.target.value); setRead(''); }} aria-label="Which prompt?" lang="fr">
          <option value="">{typo(t.title[0])}</option>
          {t.similar.map((s, i) => <option key={s[0]} value={String(i + 1)}>{typo(big(s[0]))}</option>)}
        </select>
      )}
      <p className="bk-write-prompt" lang="fr"><Sentences id={`write/${place}`} at="0.0" rows={prompt} /></p>
      <PromptEnglish id={`write/${place}`} rows={prompt} />
      {theme && <Tabs name="Part" options={[['docs', 'The documents'], ['1', 'Part 1'], ['2', 'Part 2']]} at={tab} set={v => { setTab(v); setRead(''); }} />}
      {docs ? (
        <div className="bk-write-docs" lang="fr">{theme!.docs.map((d, i) => <blockquote key={i}><p>{typo(d.text.map(s => s[0]).join(' '))}</p><footer>{typo(d.who[0])}</footer></blockquote>)}</div>
      ) : (
        <>
          {titled && <input className="bk-write-title" value={title} onChange={e => setTitle(e.target.value)} placeholder={task === 2 ? 'Your title' : 'A title, if you like'} aria-label="Title" lang="fr" maxLength={90} autoComplete="off" spellCheck={false} />}
          <div className="bk-write-sheet">
            <textarea value={text} onChange={e => write(e.target.value)} lang="fr" spellCheck={false} autoCorrect="off" autoCapitalize="sentences" aria-label={`Your text${part ? `, part ${part}` : ''}`}
              placeholder={task === 1 ? 'Bonjour…' : theme ? (part === 1 ? 'Two opinions, and not yours.' : 'Pour ma part, …') : 'Il y a deux ans, …'} />
            {read && (
              <aside className="bk-remarks" aria-label="Remarks">
                <ul>{remarks.map(r => <li key={r.text} className={r.good ? 'is-good' : ''}><Rich text={r.text} /></li>)}</ul>
                <p className="bk-small">A few simple rules have looked at your text. They do not see everything, and they can be wrong: this is not a mark.</p>
                <button type="button" className="bk-link" onClick={() => setRead('')}>Go back to the text</button>
              </aside>
            )}
          </div>
          <footer>
            <Accents name="your text" letters={['é', 'è', 'ê', 'à', 'ç', 'û', 'ô', 'î', '’']} />
            <p className={`bk-write-count${n > range.max ? ' is-over' : n >= range.min ? ' is-good' : ''}`}><b>{n}</b> {n === 1 ? 'word' : 'words'}, for {range.min} to {range.max}</p>
            <button type="button" className="bk-link" disabled={n < 5} onClick={() => setRead(read ? '' : '1')}>{read ? 'Hide the remarks' : 'Read it over'}</button>
          </footer>
        </>
      )}
    </div>
  );
}

function PromptEnglish({ id, rows }: { id: string; rows: Pair[] }) {
  const [open] = useDraft(id, '');
  const row = open ? rows[Number(open.split('.')[2])] : null;
  return <p className="bk-small bk-write-en" role="status">{row ? typo(row[1]) : 'Touch a sentence to read it in English.'}</p>;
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
