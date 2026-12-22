// The end of a practice: the score, what to review, every mistake explained, and
// the choice to redo only what was wrong.
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightOutlined, ReloadOutlined, RetweetOutlined } from '@ant-design/icons';
import { LoginTrackReminder } from '../../account/LoginTrackReminder';
import { Rich } from '../../player/common';
import { ScoreRing } from '../../player/EndScreen';
import { LevelChip } from '../../shell';
import { LEVELS, tx, type Lang, type T } from '../../types';
import type { Miss } from './activity';
import { DRILL_COPY } from './copy';
import { drillPath } from './meta';
import { choiceText, missed, rightOf, timeText, totals, type RunResult } from './score';
import type { Drill, DrillMeta } from './types';

interface Props {
  drill: Drill;
  meta: DrillMeta;
  lang: Lang;
  result: RunResult;
  /** The first result, when this one only took the mistakes again. */
  again: boolean;
  next?: DrillMeta;
  onRedo: () => void;
  onRestart: () => void;
}

export function Results({ drill, meta, lang, result, again, next, onRedo, onRestart }: Props) {
  const c = DRILL_COPY[lang];
  const { got, of } = totals(drill, result);
  const pct = of ? got / of : 0;
  const colon = lang === 'fr' ? ' : ' : ': ';
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => { title.current?.focus({ preventScroll: true }); }, []);

  const wrong = missed(drill, result);
  const told = (k: number): Miss => {
    const q = drill.exam.questions[k];
    const right = choiceText(q, rightOf(q));
    return { q: q.task === 'error' ? q.fr.replace(/\[\[|\]\]/g, '') : q.fr.replace('___', '…'), answer: q.task === 'error' ? `${right} → ${q.fix}` : right, why: q.why };
  };
  const fromExam: Miss[] = wrong.questions.map(k => ({ ...told(k), yours: result.picks[k] === undefined ? '' : choiceText(drill.exam.questions[k], result.picks[k]) }));
  // A right answer can be a lucky one: its explanation stays one tap away.
  const kept = result.asked.filter(k => !wrong.questions.includes(k)).map(told);
  // An exercise kept by the browser from before this field has none.
  const learned = result.steps.map(s => drill.steps[s.index].learn).filter(Boolean);
  const misses = [...result.steps.flatMap(s => s.misses), ...fromExam];
  const points = wrong.questions.reduce<T[]>((list, k) => {
    const p = drill.exam.questions[k].point;
    return list.some(x => tx(x, 'fr') === tx(p, 'fr')) ? list : [...list, p];
  }, []);
  const levels = meta.format === 'exam' && !again
    ? LEVELS.map(lv => ({ lv, all: result.asked.filter(k => drill.exam.questions[k].level === lv) })).filter(x => x.all.length)
      .map(x => ({ ...x, ok: x.all.filter(k => !wrong.questions.includes(k)).length }))
    : [];
  const redo = wrong.steps.length + wrong.questions.length;

  const list = (items: Miss[]) => (
    <ul className="dr-misses">
      {items.map((m, i) => (
        <li key={i}>
          <p className="dr-miss-q" lang="fr"><Rich text={m.q} /></p>
          {m.yours !== undefined && <p>{c.yours} <span className="dr-miss-yours">{m.yours || c.noAnswer}</span></p>}
          <p>{c.rightAnswer} <b lang="fr"><Rich text={m.answer.replace(/\*\*/g, '')} /></b></p>
          {m.why && <p className="dr-miss-why"><Rich text={tx(m.why, lang)} /></p>}
        </li>
      ))}
    </ul>
  );

  return (
    <section className="dr-panel dr-end" aria-labelledby="dr-end-title">
      <div className="dr-end-head">
        <ScoreRing score={pct} size={124} />
        <div>
          <h2 id="dr-end-title" ref={title} tabIndex={-1}>{c.doneTitle[pct >= 0.85 ? 0 : pct >= 0.6 ? 1 : 2]}</h2>
          <p>{again ? c.redoDone(got, of) : `${c.score}${colon}${c.someWrong(got, of)} · ${c.time}${colon}${timeText(result.seconds, lang)}`}</p>
          <div className="dr-end-do">
            {redo > 0 && <button type="button" className="lp-btn lp-btn-primary" onClick={onRedo}><RetweetOutlined aria-hidden /> {c.redo}</button>}
            {next && <Link to={drillPath(next, lang)} className={`lp-btn ${redo > 0 ? 'lp-btn-ghost' : 'lp-btn-primary'}`}>{c.nextPractice} <ArrowRightOutlined aria-hidden /></Link>}
            <button type="button" className="lx-link" onClick={onRestart}><ReloadOutlined aria-hidden /> {c.restart}</button>
          </div>
        </div>
      </div>

      {levels.length > 0 && (
        <div className="dr-end-part">
          <h3>{c.byLevelTitle}</h3>
          <p>{c.byLevelText}</p>
          <ul className="dr-levels">
            {levels.map(x => <li key={x.lv}><LevelChip level={x.lv} size="sm" /><span aria-hidden><i style={{ width: `${(x.ok / x.all.length) * 100}%` }} /></span><b>{x.ok}/{x.all.length}</b></li>)}
          </ul>
        </div>
      )}
      {learned.length > 0 && (
        <div className="dr-end-part">
          <h3>{c.learned}</h3>
          <ul className="dr-points dr-learned">{learned.map((x, i) => <li key={i}><Rich text={tx(x, lang)} /></li>)}</ul>
        </div>
      )}
      {points.length > 0 && (
        <div className="dr-end-part">
          <h3>{c.review}</h3>
          <ul className="dr-points">{points.map(p => <li key={tx(p, 'fr')}>{tx(p, lang)}</li>)}</ul>
        </div>
      )}
      {(misses.length > 0 || redo === 0) && (
        <div className="dr-end-part">
          {misses.length === 0 ? <p className="dr-perfect">{c.noMistakes}</p> : <><h3>{c.mistakes}</h3>{list(misses)}</>}
        </div>
      )}
      {kept.length > 0 && (
        <details className="dr-end-part dr-kept">
          <summary>{c.rightOnes(kept.length)}</summary>
          {list(kept)}
        </details>
      )}
      <LoginTrackReminder lang={lang} context="practice" variant="compact" />
    </section>
  );
}
