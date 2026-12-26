// The exam on paper: reading, grammar, vocabulary. The learner goes from one document to
// another, sees what is left without an answer, and hands in; the clock does it at the end.
import { useEffect, useMemo, useRef, useState } from 'react';
import { AppstoreOutlined, ArrowLeftOutlined, ArrowRightOutlined } from '@ant-design/icons';
import type { Lang } from '../../types';
import { SERIES_COPY } from './copy';
import { ItemView } from './ItemView';
import { Room } from './Room';
import type { Picks, QuestionPaper } from './types';

interface Props { paper: QuestionPaper; title: string; lang: Lang; onExit: () => void; onFinish: (picks: Picks, late: boolean) => void }

export function PaperRoom({ paper, title, lang, onExit, onFinish }: Props) {
  const c = SERIES_COPY[lang];
  const items = useMemo(() => paper.parts.flatMap(part => part.items.map(item => ({ part, item }))), [paper]);
  const [pos, setPos] = useState(0);
  const [picks, setPicks] = useState<Picks>({});
  const [map, setMap] = useState(false);
  const [left, setLeft] = useState(paper.seconds);
  const { part, item } = items[pos];
  const all = items.flatMap(x => x.item.qs.map(q => q.no));
  const empty = all.filter(no => picks[no] === undefined).length;
  const last = pos + 1 >= items.length;

  const now = useRef({ picks, onFinish });
  useEffect(() => { now.current = { picks, onFinish }; });
  // The clock follows the real time, even when the page sleeps in the background.
  useEffect(() => {
    const deadline = Date.now() + paper.seconds * 1000;
    const t = window.setInterval(() => {
      const s = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) { window.clearInterval(t); now.current.onFinish(now.current.picks, true); }
    }, 500);
    return () => window.clearInterval(t);
  }, [paper.seconds]);

  const go = (i: number) => { setMap(false); setPos(i); };
  const next = () => { if (map) onFinish(picks, false); else if (last) setMap(true); else go(pos + 1); };
  const act = useRef(next);
  useEffect(() => { act.current = next; });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.shiftKey || e.repeat) return;
      if (e.target instanceof HTMLButtonElement && !e.target.closest('.lx-options')) return;
      e.preventDefault();
      act.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const foot = map ? (
    <>
      <button type="button" className="lp-btn lp-btn-ghost dr-prev" onClick={() => setMap(false)}><ArrowLeftOutlined aria-hidden /> {c.keepGoing}</button>
      <button type="button" className="lx-pbtn" onClick={() => onFinish(picks, false)}>{c.handIn}</button>
    </>
  ) : (
    <>
      <div className="sx-foot-side">
        <button type="button" className="lp-btn lp-btn-ghost" disabled={pos === 0} onClick={() => go(pos - 1)} aria-label={c.previous} title={c.previous}><ArrowLeftOutlined aria-hidden /></button>
        <button type="button" className="lp-btn lp-btn-ghost" onClick={() => setMap(true)}><AppstoreOutlined aria-hidden /> {c.map}</button>
      </div>
      <button type="button" className="lx-pbtn" onClick={next}><span>{last ? c.finish : c.next}</span> <ArrowRightOutlined aria-hidden /></button>
    </>
  );

  return (
    <Room title={title} lang={lang} at={item.qs[item.qs.length - 1].no} of={paper.questions} left={left} low={120} step={map ? 'map' : pos} wide={paper.skill === 'reading'} onExit={onExit} foot={foot}>
      {map ? (
        <div className="lx-stage-card sx-map">
          <h2 className="lx-prompt">{c.handInTitle}</h2>
          <p role="status">{empty ? c.unanswered(empty) : c.allAnswered}</p>
          <ol>
            {items.map((x, i) => x.item.qs.map(q => (
              <li key={q.no}><button type="button" className={`${picks[q.no] === undefined ? '' : 'is-done'}${i === pos ? ' is-at' : ''}`} aria-label={`${c.question(q.no)}${picks[q.no] === undefined ? `, ${c.noAnswer}` : ''}`} onClick={() => go(i)}>{q.no}</button></li>
            )))}
          </ol>
        </div>
      ) : (
        <div className="lx-stage-card sx-sheet">
          <p className="sx-say" lang="fr">{part.say}</p>
          <ItemView key={pos} item={item} lang={lang} picks={picks} onPick={(no, k) => setPicks(p => ({ ...p, [no]: k }))} keys />
        </div>
      )}
    </Room>
  );
}
