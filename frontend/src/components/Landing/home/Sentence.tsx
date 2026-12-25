// "I want to … and I prefer …": the visitor finishes the sentence, the page
// answers with where to start, and the picture follows the goal.
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { categoryById, categoryPath } from '../../../learn/categories';
import type { CategoryId } from '../../../learn/types';
import type { Lang } from '../landingContent';
import { GOALS, WORDS, WAYS, type Goal, type Way } from './homeContent';
import { coursesOf, formatNumber } from './facts';
import { Icon } from './Icon';
import quebec from '../../../assets/learn/hero/quebec.webp';
import quebecSm from '../../../assets/learn/hero/quebec-sm.webp';
import exam from '../../../assets/learn/hero/exam.webp';
import examSm from '../../../assets/learn/hero/exam-sm.webp';
import work from '../../../assets/learn/hero/work.webp';
import workSm from '../../../assets/learn/hero/work-sm.webp';
import market from '../../../assets/learn/hero/everyday.webp';
import marketSm from '../../../assets/learn/hero/everyday-sm.webp';
import street from '../../../assets/learn/hero/verbs.webp';
import streetSm from '../../../assets/learn/hero/verbs-sm.webp';

const SCENES: Record<Goal, [string, string]> = {
  exam: [quebec, quebecSm], diploma: [exam, examSm], work: [work, workSm], daily: [market, marketSm], child: [street, streetSm],
};
/** The courses behind each answer: how many, and the path its button opens. */
const COURSES_FOR: Record<Exclude<Goal, 'child'>, CategoryId[]> = {
  exam: ['tcf', 'tef-quebec'], diploma: ['delf-dalf'], work: ['business'], daily: ['beginner', 'conversation'],
};
const COUNTS = Object.fromEntries(Object.entries(COURSES_FOR).map(([goal, ids]) => [goal, goal === 'daily' ? ids.map(id => coursesOf(id)) : [coursesOf(...ids), 0]])) as Record<keyof typeof COURSES_FOR, [number, number]>;

/** A choice written inside the sentence: the box is as wide as the words chosen. */
const Blank: React.FC<{ label: string; value: string; options: [string, string][]; onChange: (value: string) => void; onReady: () => void }> = ({ label, value, options, onChange, onReady }) => {
  const box = useRef<HTMLSelectElement | null>(null);
  const ruler = useRef<HTMLSpanElement | null>(null);
  const shown = options.find(([id]) => id === value)?.[1] ?? '';
  useEffect(() => {
    // Recent browsers do it alone (field-sizing: content).
    if (typeof CSS !== 'undefined' && CSS.supports?.('field-sizing', 'content')) return;
    const fit = () => { if (box.current && ruler.current) box.current.style.width = `${Math.ceil(ruler.current.getBoundingClientRect().width) + 36}px`; };
    fit();
    void document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [shown]);
  return (
    <label className="hp-blank">
      <span className="lp-visually-hidden">{label}</span>
      <select ref={box} value={value} onChange={e => onChange(e.target.value)} onPointerEnter={onReady} onFocus={onReady}>
        {options.map(([id, text]) => <option key={id} value={id}>{text}</option>)}
      </select>
      <Icon of="down" />
      <span ref={ruler} className="hp-ruler" aria-hidden>{shown}</span>
    </label>
  );
};

export const Sentence: React.FC<{ lang: Lang; onClasses: () => void }> = ({ lang, onClasses }) => {
  const c = WORDS[lang].sentence;
  const [goal, setGoal] = useState<Goal>('exam');
  const [way, setWay] = useState<Way>('live');
  const [touched, setTouched] = useState(false);
  // The other pictures are only downloaded by someone who is about to choose.
  const [ready, setReady] = useState(false);
  const prepare = () => setReady(true);

  const withTeacher = way !== 'online' || goal === 'child';
  const alone = goal !== 'child' && way !== 'live' ? c.online[goal] : null;
  const counts = goal === 'child' ? null : COUNTS[goal].map(n => formatNumber(n, lang));
  const path = goal === 'child' ? undefined : categoryById(COURSES_FOR[goal][0]);

  return (
    <section className="hp-sentence" aria-labelledby="hp-sentence-title">
      <div className="hp-scenes" aria-hidden>
        {GOALS.filter(id => ready || id === goal).map(id => (
          <img key={id} data-on={id === goal} src={SCENES[id][0]} srcSet={`${SCENES[id][1]} 800w, ${SCENES[id][0]} 1600w`} sizes="100vw" width="1600" height="800" alt="" loading="lazy" decoding="async" />
        ))}
      </div>
      <div className="lp-wrap">
        <h2 id="hp-sentence-title">{c.title}</h2>
        <div className="hp-gap">
          {c.before}{' '}
          <Blank label={c.goalLabel} value={goal} options={GOALS.map(id => [id, c.goals[id]])} onReady={prepare}
            onChange={v => { prepare(); setTouched(true); setGoal(v as Goal); }} />{' '}
          {c.middle}{' '}
          <Blank label={c.wayLabel} value={way} options={WAYS.map(id => [id, c.ways[id]])} onReady={prepare}
            onChange={v => { setTouched(true); setWay(v as Way); }} />
        </div>
        <div className="hp-answer" aria-live="polite">
          <div key={`${goal}-${way}`} className={touched ? 'is-new' : undefined}>
            {withTeacher && <p><b>{c.live[goal][0]}</b> {c.live[goal][1]}</p>}
            {goal === 'child' && way !== 'live' && <p>{c.childNote}</p>}
            {alone && counts && <p><b>{alone[0](counts[0], counts[1])}</b> {alone[1]}</p>}
            <div className="hp-row">
              {withTeacher && <button type="button" className="hp-btn is-white" onClick={onClasses}>{c.ctaLive}<Icon of="go" /></button>}
              {alone && path && <Link to={categoryPath(path, lang)} className={`hp-btn ${withTeacher ? 'is-clear' : 'is-white'}`}>{c.ctaOnline}<Icon of="go" /></Link>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
