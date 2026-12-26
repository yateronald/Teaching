// /learn/practice/<skill>/exams/: the exam series of a skill, by exam. ?series=<id> opens one
// of them (its page is only for the browser: the pre-rendered page is always the list).
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { imageUrl } from '../../categories';
import { PremiumInfoWidget } from '../../account/PremiumWidget';
import { isTierLocked, useAccount } from '../../account/store';
import { absoluteMediaUrl } from '../../mediaUrl';
import { hubPath } from '../../paths';
import { Crumbs, LearnShell, useMounted } from '../../shell';
import { tx, type Lang } from '../../types';
import { UI } from '../../ui';
import { P } from '../copy';
import { SKILLS, practicePath, skillPath } from '../meta';
import { SkillTabs } from '../parts';
import { practiceListJsonLd } from '../schema';
import type { SkillId } from '../types';
import { SERIES_COPY } from './copy';
import { coverKey, seriesById, seriesListPath, seriesOf, seriesPath } from './meta';
import { groupName, seriesTitle } from './names';
import { SeriesCard } from './SeriesCard';
import { SeriesPage } from './SeriesPage';
import { DrillCard } from '../drills/DrillCard';
import { drillsOf } from '../drills/meta';
import '../practice.css';
import '../drills/drills.css';
import './exams.css';

export default function SeriesListPage({ lang, skill }: { lang: Lang; skill: SkillId }) {
  const c = SERIES_COPY[lang];
  const s = c.list[skill];
  const [params] = useSearchParams();
  const mounted = useMounted();
  const account = useAccount();
  const [exam, setExam] = useState('');
  const all = seriesOf(skill);
  const chosen = mounted ? seriesById(params.get('series')) : undefined;
  if (chosen && chosen.skill === skill) return <SeriesPage key={chosen.id} lang={lang} meta={chosen} />;

  // Grammar and vocabulary have timed activities of their own, among the practices.
  const short = skill === 'grammar' || skill === 'vocabulary' ? drillsOf(skill).filter(d => d.format === 'exam') : [];
  const names = [...new Set(all.map(x => groupName(x, lang)))];
  const shown = exam && names.includes(exam) ? names.filter(n => n === exam) : names;
  // Without Premium, the free series come first: they would be lost among the others.
  const free = !exam && isTierLocked(account, 'premium') ? all.filter(x => x.tier === 'free') : [];
  const groups = [...(free.length ? [{ name: c.freeSeries, list: free }] : []), ...shown.map(name => ({ name, list: all.filter(x => groupName(x, lang) === name && !free.includes(x)) }))].filter(g => g.list.length);
  const area = SKILLS.find(x => x.id === skill)!;
  const href = seriesListPath(skill, lang);
  const jsonLd = practiceListJsonLd({
    lang, path: href, name: s.title, description: s.metaDescription, items: all.map(x => ({ name: seriesTitle(x, lang), path: seriesPath(x, lang) })),
    trail: [[P[lang].crumb, practicePath(lang)], [tx(area.name, lang), skillPath(area, lang)], [c.crumb, href]],
  });
  return (
    <LearnShell lang={lang} alternates={{ en: seriesListPath(skill, 'en'), fr: seriesListPath(skill, 'fr') }}
      seo={{ title: s.metaTitle, description: s.metaDescription, path: href, jsonLd, ...(all[0] ? { image: absoluteMediaUrl(imageUrl(coverKey(all[0]))) } : {}) }}>
      <div className="sx-list">
        <div className="lp-wrap">
          <div className="rx-hero-bar">
            <Crumbs lang={lang} items={[[UI[lang].learnHome, hubPath(lang)], [P[lang].crumb, practicePath(lang)], [tx(area.name, lang), skillPath(area, lang)], [c.crumb]]} />
            <SkillTabs lang={lang} active={skill} />
          </div>
          <header className="sx-list-head">
            <h1>{s.title}</h1>
            <p>{s.intro}</p>
          </header>
          {names.length > 1 && (
            <div className="dr-formats" role="group" aria-label={c.byExam}>
              {['', ...names].map(n => <button key={n || 'all'} type="button" className={exam === n ? 'is-on' : ''} aria-pressed={exam === n} onClick={() => setExam(n)}>{n || c.allExams}</button>)}
            </div>
          )}
          {groups.map(g => (
            <section key={g.name} className="dr-group" aria-label={g.name}>
              <div className="dr-group-head"><h2>{g.name}</h2></div>
              <ul className="dr-cards">{g.list.map(x => <li key={x.id}><SeriesCard s={x} lang={lang} /></li>)}</ul>
            </section>
          ))}
          {short.length > 0 && !exam && (
            <section className="dr-group" aria-label={c.shortSeries}>
              <div className="dr-group-head"><h2>{c.shortSeries}</h2></div>
              <ul className="dr-cards">{short.map(d => <li key={d.id}><DrillCard d={d} lang={lang} /></li>)}</ul>
            </section>
          )}
          <p className="sx-note-end">{c.note}</p>
          <PremiumInfoWidget lang={lang} variant="banner" />
        </div>
      </div>
    </LearnShell>
  );
}
