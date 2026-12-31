// The drawn pieces of the method chapters. Their words come with the page
// (../pages/words.ts).
import { useEffect, useState } from 'react';
import { useNav } from '../../inside/nav';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { useDraft } from '../../store';
import type { ChoiceRow, Part, Stage } from '../types';

/** The three tasks: what happens, how long, what you have to show. */
export function Parts({ data }: Given) {
  return (
    <ol className="bk-tasks is-oral">{(data as Part[]).map((t, i) => (
      <li key={t.ink} className={`is-${t.ink}`}>
        <span className="bk-tasks-n" aria-hidden="true">{i + 1}</span>
        <div>
          <h4><span lang="fr">{t.name[0]}</span> <small>{t.name[1]}</small></h4>
          <p><span lang="fr">{typo(t.what[0])}</span> <small>{typo(t.what[1])}</small></p>
          <ul><li>{t.time}</li><li>{t.prep}</li></ul>
          <p className="bk-tasks-prove"><small>What you have to show: </small><span lang="fr">{typo(t.prove[0])}</span> <small>({typo(t.prove[1])})</small></p>
        </div>
      </li>
    ))}</ol>
  );
}

const RUN = 14000;
/** The line of time of a task: each stage as long as it lasts. */
export function Stages({ arg, data }: Given) {
  const stages = data as Stage[];
  const { reduced } = useNav();
  const [at, set] = useDraft(`stages/${arg}`, '0');
  const [run, setRun] = useState(0);
  const total = stages.reduce((n, s) => n + s.secs, 0);
  useEffect(() => {
    if (!run) return;
    let from = 0;
    const steps = stages.map((s, i) => { const wait = (from / total) * RUN; from += s.secs; return window.setTimeout(() => set(String(i)), wait); });
    steps.push(window.setTimeout(() => setRun(0), RUN));
    return () => steps.forEach(clearTimeout);
    // The run belongs to the click, not to what it changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);
  return (
    <div className="bk-stages">
      <div className="bk-stages-line" aria-hidden="true">
        {stages.map((s, i) => <button key={i} type="button" tabIndex={-1} style={{ flexGrow: s.secs }} className={String(i) === at ? 'is-on' : ''} onClick={() => { setRun(0); set(String(i)); }}><b>{i + 1}</b></button>)}
        {run > 0 && !reduced && <i key={run} style={{ animationDuration: `${RUN}ms` }} />}
      </div>
      <p className="bk-stages-run"><button type="button" className="bk-link" onClick={() => setRun(run ? 0 : Date.now())}>{run ? 'Stop' : 'Watch it go by, in fourteen seconds'}</button></p>
      <ol>{stages.map((s, i) => (
        <li key={i} className={String(i) === at ? 'is-on' : ''}>
          <span className="bk-n" aria-hidden="true">{i + 1}</span>
          <div>
            <h4><span lang="fr">{s.name[0]}</span> <small>{s.name[1]}</small><b>{typo(s.time)}</b></h4>
            <p><span lang="fr">{typo(s.what[0])}</span><small>{typo(s.what[1])}</small></p>
            <p className="bk-stages-say"><span lang="fr">{typo(s.say[0])}</span><small>{typo(s.say[1])}</small></p>
          </div>
        </li>
      ))}</ol>
    </div>
  );
}

/** « La question ressemble à… »: the structure to take, and its page. */
export function Choice({ data }: Given) {
  const { go, pageOf } = useNav();
  return (
    <ul className="bk-choice">{(data as ChoiceRow[]).map(r => (
      <li key={r.id}><button type="button" onClick={() => go(r.sheet)}>
        <span className="bk-template-id" aria-hidden="true">{r.id}</span>
        <span><span lang="fr">{typo(r.asks[0])}</span><small>{typo(r.asks[1])}</small></span>
        <span><b lang="fr">{typo(r.name[0])}</b><small>{r.name[1]}, p. {pageOf(r.sheet) ?? '…'}</small></span>
      </button></li>
    ))}</ul>
  );
}
