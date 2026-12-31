// The exam: ten questions on one floor of the lighthouse, with or without the clock, then the correction.
import { useEffect, useRef, useState } from 'react';
import { useNav } from '../../inside/nav';
import { Rich } from '../../inside/Text';
import type { Given } from '../../inside/types';
import { typo } from '../../inside/typo';
import { answer, startAgain, useAnswers, useDraft } from '../../store';
import { Floor } from '../art/tower';
import type { PaperData } from '../types';
import { cx, Head, Page } from '../ui';
import { Panel, type Play } from './shared';

const TIME = 30, PASS = 35;
/** The seconds left for a question. They stop when the page is turned, or the window hidden. */
function useClock(on: boolean, key: string, page: React.RefObject<HTMLDivElement | null>, late: () => void) {
  const [left, setLeft] = useState(TIME), end = useRef(late);
  end.current = late;
  useEffect(() => {
    setLeft(TIME);
    if (!on) return;
    let s = TIME;
    const tick = window.setInterval(() => {
      if (document.hidden || page.current?.closest('[inert]')) return;
      setLeft(--s);
      if (s <= 0) { window.clearInterval(tick); end.current(); }
    }, 1000);
    return () => window.clearInterval(tick);
  }, [on, key, page]);
  return left;
}
export function Serie({ data }: Given) {
  const ex = data as Play<PaperData>, { id, total, data: d } = ex, { go, pageOf } = useNav();
  const a = useAnswers(id), [clock, setClock] = useDraft(`${id}/clock`, ''), [open, setOpen] = useState(-1), page = useRef<HTMLDivElement>(null);
  const at = d.rounds.findIndex((_, i) => a[i] === undefined), over = at < 0, r = d.rounds[over ? 0 : at], right = d.rounds.filter((_, i) => a[i] === 'right').length;
  const running = !over && clock !== '', left = useClock(running && clock === 'on', `${id}/${at}`, page, () => answer(id, { [at]: 'late' }));
  const shown = open >= 0 ? open : d.rounds.findIndex((_, i) => a[i] !== 'right'), c = d.rounds[shown];
  const again = () => { startAgain(id); setClock(''); setOpen(-1); };
  return (
    <Page at={page} round={over ? undefined : String(at)} className={cx('cg-game cg-serie', `is-floor-${d.floor}`, over && 'is-over')}>
      <Head fr={ex.title} en={running || over ? undefined : ex.how} no={`Exam ${d.floor} of 4`} ex />
      {over ? (
        <>
          <p className="cg-serie-sum"><b>{right} / {total}</b> {right === total ? 'Not one mistake. The keeper has raised an eyebrow.' : 'Touch a line: its reason is on the panel, and its article is one step away.'}</p>
          <ol className="cg-marks">{d.rounds.map((x, i) => {
            const ok = a[i] === 'right', [p, q = ''] = x.q.split('___'), given = x.opts[Number(a[i])];
            return <li key={i}><button type="button" className={cx(ok ? 'is-ok' : 'is-bad', i === shown && 'is-open')} aria-pressed={i === shown} onClick={() => setOpen(i)}><i role="img" aria-label={ok ? 'Right' : 'Wrong'}>{ok ? '✓' : '×'}</i><span><span lang="fr">{typo(p)}<b>{typo(x.opts[x.ok])}</b>{typo(q)}</span>{!ok && <small>{given ? <>you: <s lang="fr">{given}</s></> : 'too late'}</small>}</span></button></li>;
          })}</ol>
          <div className="cg-lit cg-why" role="status">{c ? <><p><Rich text={c.why} /></p><button type="button" className="bk-link" onClick={() => go(c.to)}>Article {c.no}, page {pageOf(c.to)}</button></> : <p>Ten out of ten. Touch a line if you want to know why.</p>}</div>
          <p className="cg-serie-foot"><button type="button" className="cg-btn" onClick={() => go(d.floor < 4 ? `examen-serie-${d.floor + 1}` : 'examen-resultat')}>{d.floor < 4 ? 'Next floor' : 'The result'}</button><button type="button" className="bk-link" onClick={again}>Take it again</button></p>
        </>
      ) : (
        <>
          <div className="cg-stage"><svg viewBox="0 0 300 96" aria-hidden="true"><Floor n={d.floor} at={at} /></svg></div>
          {running ? (
            <>
              <p className="cg-serie-top"><b>Question {(d.floor - 1) * 10 + at + 1}</b> {clock === 'on' ? <span className={cx('cg-fuse', left <= 8 && 'is-short')} role="timer" aria-label={`${left} seconds left`}><i style={{ width: `${(left / TIME) * 100}%` }} /><em>{left} s</em></span> : <span>of 40</span>}<button type="button" className="bk-link" onClick={() => setClock(clock === 'on' ? 'off' : 'on')}>{clock === 'on' ? 'Stop the clock' : 'Start the clock'}</button></p>
              <Panel q={r.q} word="" won={false} en={r.en} />
              <div className="cg-plates cg-serie-words" role="group" aria-label="Answers">{r.opts.map((w, i) => <button key={`${at}/${w}`} type="button" lang="fr" data-c={i} onClick={() => answer(id, { [at]: i === r.ok ? 'right' : String(i) })}>{typo(w)}</button>)}</div>
              <p className="cg-lit">{d.asides[at % d.asides.length]}</p>
            </>
          ) : (
            <div className="cg-serie-start">
              <p>{at ? `You stopped at question ${(d.floor - 1) * 10 + at + 1}.` : `Questions ${d.floor * 10 - 9} to ${d.floor * 10}. ${PASS} right answers out of 40, on the four floors, and the licence is yours.`}</p>
              <button type="button" className="cg-btn" data-c="on" onClick={() => setClock('on')}>{at ? 'Go on' : 'Go up'} with the clock</button>
              <button type="button" className="cg-btn is-plain" data-c="off" onClick={() => setClock('off')}>{at ? 'Go on' : 'Go up'} without it</button>
              <p className="cg-under">Thirty seconds for a question. The clock waits when you turn the page.</p>
            </div>
          )}
        </>
      )}
    </Page>
  );
}
