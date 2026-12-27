// /learn/practice/grammar/ and /learn/practice/vocabulary/: the list of practices, one
// question to try at once, filters by level and by type, and what the section is based on.
import { useMemo, useState } from 'react';
import { ArrowRightOutlined } from '@ant-design/icons';
import { PremiumInfoWidget } from '../../account/PremiumWidget';
import { chime } from '../../audio';
import { imageUrl } from '../../categories';
import { absoluteMediaUrl } from '../../mediaUrl';
import { hubPath } from '../../paths';
import { Rich, seededShuffle } from '../../player/common';
import { Crumbs, LearnShell } from '../../shell';
import { LEVELS, tx, type Lang, type Level } from '../../types';
import { UI } from '../../ui';
import { P } from '../copy';
import { practicePath } from '../meta';
import { SkillTabs } from '../parts';
import { SeriesFilterBar, SeriesSection } from '../exams/SeriesFilter';
import { SeriesStrip } from '../exams/SeriesStrip';
import { useSeriesFilter } from '../exams/useSeriesFilter';
import { DRILL_COPY } from './copy';
import { DrillCard } from './DrillCard';
import { practiceListJsonLd } from '../schema';
import { drillLevels, drillPath, drillsOf, drillsPath } from './meta';
import { TRY } from './try';
import type { DrillFormat, DrillMeta, DrillSkill } from './types';
import '../practice.css';
import './drills.css';

/** The timed ones are not a type here: they have their own filter, with the exam series. */
const FORMATS: DrillFormat[] = ['workshop', 'story', 'hunt'];
/** With every level on the page, each one shows its first practices: one row of four,
 * two rows of three (the CSS shows six then), or two rows of two on a phone.
 * The others stay in the page (search engines follow their links), hidden by .is-short. */
const FIRST = 4;

function TryOne({ skill, lang }: { skill: DrillSkill; lang: Lang }) {
  const c = DRILL_COPY[lang];
  const list = TRY[skill];
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const q = list[i];
  const words = useMemo(() => seededShuffle(q.options, `${skill}-${i}`), [q, skill, i]);
  const [before, after] = q.fr.split('___');
  const good = pick === q.options[0];
  return (
    <aside className="dr-try" aria-label={c.skill[skill].tryTitle}>
      <h2>{c.skill[skill].tryTitle}</h2>
      <p className="dr-try-fr" lang="fr">{before}<b className={pick === null ? '' : good ? 'is-ok' : 'is-no'}>{pick ?? '…'}</b>{after}</p>
      <div className="dr-try-words" lang="fr">
        {words.map(w => (
          <button key={w} type="button" disabled={pick !== null} className={pick === null ? '' : w === q.options[0] ? 'is-ok' : w === pick ? 'is-no' : 'is-dim'}
            onClick={() => { chime(w === q.options[0] ? 'right' : 'wrong'); setPick(w); }}>{w}</button>
        ))}
      </div>
      <div className="dr-try-why" role="status">
        {pick === null ? <p>{c.tryHint}</p> : (
          <>
            <p><strong>{good ? c.tryRight : c.tryWrong}</strong> <Rich text={tx(q.why, lang)} /></p>
            <button type="button" className="lx-link" onClick={() => { setPick(null); setI((i + 1) % list.length); }}>{c.tryNext} <ArrowRightOutlined aria-hidden /></button>
          </>
        )}
      </div>
    </aside>
  );
}

export default function DrillLibraryPage({ lang, skill }: { lang: Lang; skill: DrillSkill }) {
  const c = DRILL_COPY[lang];
  const s = c.skill[skill];
  const [chosen, setChosen] = useState<'all' | 'own'>('all');
  const [series, showSeries] = useSeriesFilter();
  const every = drillsOf(skill);
  const exercises = every.filter(d => d.format !== 'exam');
  const all = chosen === 'own' ? exercises : every;
  const [level, setLevel] = useState<Level | 'all'>('all');
  const [format, setFormat] = useState<DrillFormat | 'all'>('all');
  const inLevel = level === 'all' ? all : all.filter(d => drillLevels(d).includes(level));
  const shown = format === 'all' ? inLevel : inLevel.filter(d => d.format === format);
  const cards = (list: DrillMeta[], short = false) => <ul className={`dr-cards${short ? ' is-short' : ''}`}>{list.map(d => <li key={d.id}><DrillCard d={d} lang={lang} /></li>)}</ul>;
  // Level by level, then the exam series, which go through several levels.
  const groups = [
    ...LEVELS.map(lv => ({ key: lv, name: <><b>{lv}</b> {UI[lang].hub.levelNames[lv]}</>, list: shown.filter(d => !d.span && d.level === lv), total: shown.filter(d => drillLevels(d).includes(lv)).length, open: () => setLevel(lv) })),
    { key: 'exam', name: <>{c.seriesGroup}</>, list: shown.filter(d => d.span), total: shown.filter(d => d.span).length, open: () => showSeries(true) },
  ].filter(g => g.list.length);
  const seeAll = (open: () => void) => { open(); document.getElementById('dr-list-title')?.scrollIntoView({ block: 'start' }); };
  const href = drillsPath(skill, lang);
  const jsonLd = practiceListJsonLd({
    lang, path: href, name: s.title.join(' '), description: s.metaDescription, items: every.map(d => ({ name: d.title, path: drillPath(d, lang) })),
    trail: [[P[lang].crumb, practicePath(lang)], [s.crumb, href]],
  });
  return (
    <LearnShell lang={lang} alternates={{ en: drillsPath(skill, 'en'), fr: drillsPath(skill, 'fr') }}
      seo={{ title: s.metaTitle, description: s.metaDescription, path: href, jsonLd, image: absoluteMediaUrl(imageUrl(every[0].image)) }}>
      <section className="rx-lib-hero" aria-labelledby="dr-lib-title">
        <div className="lp-wrap">
          <div className="rx-hero-bar">
            <Crumbs lang={lang} items={[[UI[lang].learnHome, hubPath(lang)], [P[lang].crumb, practicePath(lang)], [s.crumb]]} />
            <SkillTabs lang={lang} active={skill} />
          </div>
          <div className="rxl-hero-grid">
            <div className="rx-lib-copy">
              <p className="lp-eyebrow">{s.eyebrow}</p>
              <h1 id="dr-lib-title">{s.title[0]} <em>{s.title[1]}</em></h1>
              <p className="lx-hero-sub">{s.intro}</p>
            </div>
            <TryOne skill={skill} lang={lang} />
          </div>
        </div>
      </section>

      <SeriesFilterBar lang={lang} skill={skill} others={exercises.length} value={series ? 'series' : chosen}
        onChange={next => { showSeries(next === 'series'); if (next !== 'series') setChosen(next); }} />
      {series && <SeriesSection lang={lang} skill={skill} />}

      <section className="dr-lib" aria-labelledby="dr-list-title" hidden={series || undefined}>
        <div className="lp-wrap">
          {chosen === 'all' && <SeriesStrip lang={lang} skill={skill} />}
          <h2 id="dr-list-title">{s.listTitle}</h2>
          <div className="rxl-toolbar">
            <div className="rxl-level-pills" role="group" aria-label={c.byLevel}>
              <button type="button" className={level === 'all' ? 'is-on' : ''} aria-pressed={level === 'all'} onClick={() => setLevel('all')}>{c.allLevels}<span>{all.length}</span></button>
              {LEVELS.map(lv => {
                const n = all.filter(d => drillLevels(d).includes(lv)).length;
                return n > 0 && <button key={lv} type="button" className={level === lv ? 'is-on' : ''} aria-pressed={level === lv} onClick={() => setLevel(lv)}><b>{lv}</b><span>{n}</span></button>;
              })}
            </div>
            <div className="dr-formats" role="group" aria-label={c.byFormat}>
              {(['all', ...FORMATS] as const).filter(f => f === 'all' || all.some(d => d.format === f)).map(f => (
                <button key={f} type="button" className={format === f ? 'is-on' : ''} aria-pressed={format === f} onClick={() => setFormat(f)}>{f === 'all' ? c.allFormats : c.formatName[f]}</button>
              ))}
            </div>
          </div>
          {shown.length === 0 ? (
            <div className="rxl-empty">
              <p>{c.none}</p>
              <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm" onClick={() => { setLevel('all'); setFormat('all'); }}>{c.resetFilters}</button>
            </div>
          ) : level !== 'all' || groups.length < 2 ? cards(shown) : groups.map(g => (
            <section key={g.key} className={`dr-group${g.list.length <= 6 ? ' is-few' : ''}`} aria-labelledby={`dr-g-${g.key}`}>
              <div className="dr-group-head">
                <h3 id={`dr-g-${g.key}`}>{g.name}</h3>
                {g.list.length > FIRST && <button type="button" className="lx-link" onClick={() => seeAll(g.open)}>{c.seeAll(g.total)} <ArrowRightOutlined aria-hidden /></button>}
              </div>
              {cards(g.list, true)}
            </section>
          ))}
          <PremiumInfoWidget lang={lang} variant="banner" />
          <div className="dr-basis">
            <h2>{c.basisTitle}</h2>
            <p>{c.basis[skill]}</p>
            <p>{c.basisNote}</p>
          </div>
        </div>
      </section>
    </LearnShell>
  );
}
