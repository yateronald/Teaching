// The exam series of a skill, exam by exam, with a choice of exam: on their own page
// (SeriesListPage) and in the library of the skill, with its filter "Exam series".
// The styles (exams.css, drills.css) are loaded by the pages, in the order they need.
import { useState } from 'react';
import { isTierLocked, useAccount } from '../../account/store';
import type { Lang } from '../../types';
import { DrillCard } from '../drills/DrillCard';
import type { SkillId } from '../types';
import { SERIES_COPY } from './copy';
import { seriesOf, timedOf } from './meta';
import { groupName } from './names';
import { SeriesCard } from './SeriesCard';

export function SeriesGroups({ lang, skill, heading: H = 'h2' }: { lang: Lang; skill: SkillId; heading?: 'h2' | 'h3' }) {
  const c = SERIES_COPY[lang];
  const account = useAccount();
  const [exam, setExam] = useState('');
  const all = seriesOf(skill);
  const timed = timedOf(skill);
  const names = [...new Set(all.map(x => groupName(x, lang)))];
  const shown = exam && names.includes(exam) ? names.filter(n => n === exam) : names;
  // Without Premium, the free series come first: they would be lost among the others.
  const free = !exam && isTierLocked(account, 'premium') ? all.filter(x => x.tier === 'free') : [];
  const groups = [...(free.length ? [{ name: c.freeSeries, list: free }] : []), ...shown.map(name => ({ name, list: all.filter(x => groupName(x, lang) === name && !free.includes(x)) }))].filter(g => g.list.length);
  return (
    <div className="sx-groups">
      {names.length > 1 && (
        <div className="dr-formats" role="group" aria-label={c.byExam}>
          {['', ...names].map(n => <button key={n || 'all'} type="button" className={exam === n ? 'is-on' : ''} aria-pressed={exam === n} onClick={() => setExam(n)}>{n || c.allExams}</button>)}
        </div>
      )}
      {groups.map(g => (
        <section key={g.name} className="dr-group" aria-label={g.name}>
          <div className="dr-group-head"><H>{g.name}</H></div>
          <ul className="dr-cards">{g.list.map(x => <li key={x.id}><SeriesCard s={x} lang={lang} /></li>)}</ul>
        </section>
      ))}
      {timed.length > 0 && !exam && (
        <section className="dr-group" aria-label={c.shortSeries}>
          <div className="dr-group-head"><H>{c.shortSeries}</H></div>
          <ul className="dr-cards">{timed.map(d => <li key={d.id}><DrillCard d={d} lang={lang} /></li>)}</ul>
        </section>
      )}
      <p className="sx-note-end">{c.note}</p>
    </div>
  );
}
