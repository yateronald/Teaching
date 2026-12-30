// The toolkit: the hour of the test, the list, the grid, the plan, the mock test.
import { ticks } from '../../art/geometry';
import { useNav } from '../../inside/nav';
import type { Given, Ink, Pair } from '../../inside/types';
import { typo } from '../../inside/typo';
import { clearNotes, useDraft, useKept, useNote } from '../../store';
import { Icon } from '../art/Icons';
import { slice } from '../art/slice';
import { messageOf, storyOf, themeOf, topicsOf } from './look';
import { Clock, DRAWN, STARTED } from './topic';

export interface Slot { name: string; min: number; ink: Ink; fill: string; parts: [number, string][]; what?: string }

export function Clock60({ data }: Given) {
  const slots = data as Slot[];
  const startOf = (i: number) => slots.slice(0, i).reduce((n, s) => n + s.min, 0);
  const [open, set] = useDraft('clock60', '1');
  const at = Number(open);
  const s = slots[at];
  const middle = startOf(at) + s.min / 2;
  return (
    <div className="bk-hour60">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="98" fill="#fffaf0" stroke="#c79a4a" strokeWidth="2" /><path d={ticks(100, 100, 88, 94, 60)} stroke="#8a5f1d" strokeWidth=".8" /><path d={ticks(100, 100, 85, 94, 12)} stroke="#8a5f1d" strokeWidth="2" />
        {slots.map((x, i) => <path key={x.name} className={i === at ? 'is-on' : ''} d={slice(100, 100, i === at ? 40 : 46, i === at ? 84 : 78, startOf(i) + 0.1, startOf(i) + x.min - 0.1)} fill={x.fill} onClick={() => set(String(i))} />)}
        <g style={{ transform: `rotate(${middle * 6}deg)`, transformOrigin: '100px 100px' }} className="bk-hour60-hand"><path d="M98.4 104L99.2 24H100.8L101.6 104Z" fill="#1d2540" /></g>
        <circle cx="100" cy="100" r="30" fill="#fffaf0" stroke="#c79a4a" /><text x="100" y="105" textAnchor="middle" fontSize="24" className="bk-cover-serif" fill="#1d2540">{s.min}</text><text x="100" y="117" textAnchor="middle" fontSize="8.5" className="bk-cover-serif" fill="#4c4a4f">minutes</text>
      </svg>
      <ol>{slots.map((x, i) => (
        <li key={x.name} className={`is-${x.ink}`}><button type="button" aria-pressed={i === at} onClick={() => set(String(i))}><b>{x.min} min</b><span>{x.name}</span></button></li>
      ))}</ol>
      <div className={`bk-hour60-say is-${s.ink}`} aria-live="polite">
        <p>From minute {startOf(at)} to minute {startOf(at) + s.min}. {s.what}</p>
        {s.parts.length > 0 && <div className="bk-hour60-parts">{s.parts.map(([m, what]) => <span key={what} style={{ flexGrow: m }}><b>{m} min</b><small>{what}</small></span>)}</div>}
      </div>
    </div>
  );
}

/** Five lines of the list: `arg` says which. */
export function Checklist({ arg, data }: Given) {
  const checks = data as Pair[];
  const [ticked, tick] = useNote('checklist');
  const on = ticked.split(' ').filter(Boolean);
  const from = Number(arg) * 5;
  return (
    <div className="bk-checks">
      <ul>{checks.slice(from, from + 5).map(([fr, en], k) => {
        const id = String(from + k);
        const is = on.includes(id);
        return <li key={id}><button type="button" role="checkbox" aria-checked={is} onClick={() => tick((is ? on.filter(x => x !== id) : [...on, id]).join(' '))}><span lang="fr">{typo(fr)}</span><small>{typo(en)}</small></button></li>;
      })}</ul>
      {arg === '1' && <p className="bk-small">{on.length} of {checks.length} ticked. <button type="button" className="bk-link" disabled={!on.length} onClick={() => tick('')}>Clear the list for the next text</button></p>}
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
          {LEVELS.map(([level, word], k) => <td key={level}><button type="button" aria-pressed={at[r] === String(k)} aria-label={`${en}: ${word}`} onClick={() => mark([0, 1, 2].map(i => (i === r ? (at[r] === String(k) ? '' : String(k)) : at[i] ?? '')).join(','))} /></td>)}
        </tr>
      ))}</tbody>
    </table>
  );
}

type Step = [string, string];
export interface Week { n: number; tasks: Step[][] }
export function Plan({ data }: Given) {
  const { go, pageOf } = useNav();
  const link = ([text, to]: Step) => <button key={to} type="button" className="bk-link" onClick={() => go(to)}>{text} <small>p. {pageOf(to) ?? '…'}</small></button>;
  return (
    <table className="bk-plan">
      <thead><tr><th scope="col">Week</th>{[1, 2, 3].map(n => <th key={n} scope="col" className={`is-t${n}`}>Task {n}</th>)}</tr></thead>
      <tbody>
        {(data as Week[]).map(w => <tr key={w.n}><th scope="row">{w.n}</th>{w.tasks.map((steps, i) => <td key={i} className={`is-t${i + 1}`}>{steps.map(link)}</td>)}</tr>)}
        <tr><th scope="row">4</th><td colSpan={3} className="is-ref">A whole test in 60 minutes, every other day. {link(['Draw a mock test', 'kit-mock'])}</td></tr>
      </tbody>
    </table>
  );
}

const titleOf = (id: string) => (messageOf(id) ?? storyOf(id) ?? themeOf(id))!.title;
export function Mock() {
  const { go } = useNav();
  const [drawn, setDrawn] = useNote(DRAWN);
  const [start, setStart] = useNote(STARTED);
  const [sure, setSure] = useDraft('mock/sure', '');
  const notes = useKept(k => k.notes);
  const kept = Object.keys(notes).filter(k => k.startsWith('write:mock-') && notes[k]);
  const ids = drawn.split(' ').filter(Boolean);
  const draw = () => {
    if (kept.length && !sure) { setSure('1'); return; }
    clearNotes(kept);
    setSure('');
    setStart('');
    // Never the same topic twice in a row.
    setDrawn([1, 2, 3].map((n, i) => { const all = topicsOf(n).filter(t => t.id !== ids[i]); return all[Math.floor(Math.random() * all.length)].id; }).join(' '));
  };
  return (
    <div className="bk-mock">
      <ol>{[1, 2, 3].map(n => {
        const id = ids[n - 1];
        return (
          <li key={n} className={`is-t${n}`}>
            {id ? <Icon id={id} /> : <span className="bk-mock-blank" aria-hidden="true">{n}</span>}
            <div><p className="bk-kicker">Task {n}</p>{id ? <><p lang="fr"><b>{typo(titleOf(id)[0])}</b></p><p className="bk-small">{typo(titleOf(id)[1])}</p></> : <p className="bk-small">not drawn yet</p>}</div>
            {id && <button type="button" className="bk-link" onClick={() => go(`mock-${n}`)}>Open the page</button>}
          </li>
        );
      })}</ol>
      <p><button type="button" className="bk-link" onClick={draw}>{sure ? 'Yes, wipe my three texts and draw again' : ids.length ? 'Draw three other topics' : 'Draw three topics'}</button>{sure && <button type="button" className="bk-link" onClick={() => setSure('')}>Keep them</button>}</p>
      {ids.length > 0 && <Clock minutes={60} start={start} set={setStart} />}
      <p className="bk-small">Read the three prompts first: 2 minutes. Then 10, 18 and 25 minutes, and 5 to read everything again. When you have finished, mark yourself with the grid of this chapter.</p>
    </div>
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
