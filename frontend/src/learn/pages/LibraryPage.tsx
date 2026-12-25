import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightOutlined, BookOutlined, CheckCircleFilled, ClockCircleOutlined, CloseOutlined,
  CustomerServiceOutlined, EditOutlined, LockOutlined, PlayCircleFilled, ReadOutlined,
  SearchOutlined, TrophyOutlined,
} from '@ant-design/icons';
import { courseTier } from '../access';
import { openPremiumModal } from '../account/premiumModal';
import { isTierLocked, useAccount } from '../account/store';
import { CATEGORIES, imageUrl } from '../categories';
import { COURSES, coursePath } from '../catalog';
import { GAMES, gamesPath } from '../games/meta';
import {
  EXAM_COLLECTIONS, PATH_COLLECTIONS, SKILL_COLLECTIONS, THEME_COLLECTIONS, libraryLevelRange,
  type LibraryCollection,
} from '../libraryCatalog';
import { absoluteMediaUrl } from '../mediaUrl';
import { AUTOSTART, hubPath, libraryCollectionPath, libraryPath } from '../paths';
import { DICTATIONS, dictationPath } from '../practice/dictation/catalog';
import { LISTENING, listeningPath } from '../practice/listening/catalog';
import { DIALOGUES } from '../practice/dialogues/meta';
import { EAR } from '../practice/ear/meta';
import { MISSIONS } from '../practice/missions';
import { TEXTS, readingPath } from '../practice/meta';
import { courseDone, useProgress } from '../progress';
import { libraryJsonLd } from '../schema';
import { Crumbs, LearnShell, useMounted } from '../shell';
import { LEVELS, tx, type CourseMeta, type Lang, type Level } from '../types';
import { UI } from '../ui';
import { VideoMark } from '../video/VideoMark';
import { CoursesTabs, PageHead } from '../workspace/Page';
import { workspaceCopy } from '../workspace/copy';
import './library.css';

/* ══════════════════════════════════════════
   FULL COURSE LIBRARY (/learn/library/, /fr/apprendre/bibliotheque/)
   Browse every French course by:
     1. Real-life topics & themes (Travel, Food & Cooking, Sport, Health, Culture...)
     2. Core skills & exams (Grammar, Reading, Listening, TCF, TEF, Business...)
     3. Guided learning paths (Complete French, TCF/TEF, DELF/DALF, Fluency)
     4. Direct search across all 744 courses & practice studios
══════════════════════════════════════════ */

type Scope = 'all' | 'theme' | 'skill' | 'path';
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function CourseSearchCard({ course, lang }: { course: CourseMeta; lang: Lang }) {
  const ui = UI[lang];
  const account = useAccount();
  const p = useProgress();
  const mounted = useMounted();
  const tier = courseTier(course.id);
  const locked = isTierLocked(account, tier);
  const cat = CATEGORIES.find(c => c.id === course.category);
  const done = mounted ? courseDone(p, course.id, course.lessonCount) : 0;
  const passed = mounted && p.finals[course.id]?.passed;
  const href = coursePath(course, lang);
  const title = tx(course.title, lang);

  const openModal = (e: React.MouseEvent) => {
    if (!locked) return;
    e.preventDefault();
    openPremiumModal({ title, tier, kind: 'course', level: course.level, to: href });
  };

  return (
    <article className="lib-course-card">
      <div className="lib-cc-media">
        <img src={imageUrl(course.image, 640)} alt="" loading="lazy" decoding="async" width="640" height="360" />
      </div>
      <div className="lib-cc-body">
        <div className="lib-cc-kicker">
          <span className={`lib-lvl-dot is-${course.levels[0]?.toLowerCase() || 'a1'}`} aria-hidden />
          <span className="lib-cc-lvl">{course.level}</span>
          {cat && <span>· {tx(cat.name, lang)}</span>}
        </div>
        <h3>
          <Link to={href} onClick={openModal} className="lib-card-link">{title}</Link>
        </h3>
        <p className="lib-cc-sub">{tx(course.subtitle, lang)}</p>
        <div className="lib-cc-foot">
          <span className="lib-cc-stats">
            <span>{ui.lessons(course.lessonCount)}</span>
            <span><ClockCircleOutlined aria-hidden /> {ui.minutes(course.minutes)}</span>
            <VideoMark lang={lang} courseId={course.id} />
          </span>
          {locked ? (
            <button type="button" onClick={openModal} className="lib-cc-action lib-cc-action-btn">
              <LockOutlined aria-hidden /> {lang === 'fr' ? 'Débloquer' : 'Unlock'}
            </button>
          ) : (
            <Link to={href} state={AUTOSTART} className="lib-cc-action">
              {passed ? <CheckCircleFilled aria-hidden /> : <PlayCircleFilled aria-hidden />}
              {passed ? ui.review : done > 0 ? ui.continue : ui.start}
            </Link>
          )}
        </div>
        {done > 0 && (
          <div className="lib-cc-progress" aria-hidden>
            <i style={{ transform: `scaleX(${Math.min(1, done / course.lessonCount)})` }} />
          </div>
        )}
      </div>
    </article>
  );
}

function ThemeCard({ col, lang, level, mounted, place }: { col: LibraryCollection; lang: Lang; level: Level | 'all'; mounted: boolean; place: number }) {
  const fr = lang === 'fr';
  const ui = UI[lang];
  const p = useProgress();
  const matchingCourses = useMemo(
    () => (level === 'all' ? col.courses : col.courses.filter(c => c.levels.includes(level))),
    [col.courses, level]
  );
  const doneCourses = mounted
    ? matchingCourses.filter(c => courseDone(p, c.id, c.lessonCount) > 0 || p.finals[c.id]?.passed).length
    : 0;
  const href = libraryCollectionPath(col, lang);
  const range = libraryLevelRange(matchingCourses);

  return (
    <article className="lib-theme-card">
      <div className="lib-theme-media">
        {/* The first row is on screen at once: its pictures do not wait. */}
        <img src={imageUrl(col.image, 640)} alt="" loading={place < 3 ? 'eager' : 'lazy'} fetchPriority={place ? 'auto' : 'high'} decoding="async" width="640" height="360" />
      </div>
      <div className="lib-theme-body">
        <h3>
          <Link to={href} className="lib-card-link">{tx(col.name, lang)}</Link>
        </h3>
        <p>{tx(col.tagline, lang)}</p>
        <div className="lib-theme-foot">
          <span>
            {ui.courses(matchingCourses.length)} · {level === 'all' ? range : level}
            {doneCourses > 0 ? (fr ? ` · ${doneCourses} commencé(s)` : ` · ${doneCourses} started`) : ''}
          </span>
          <ArrowRightOutlined aria-hidden />
        </div>
        {doneCourses > 0 && matchingCourses.length > 0 && (
          <div className="lib-theme-prog" aria-hidden>
            <i style={{ transform: `scaleX(${doneCourses / matchingCourses.length})` }} />
          </div>
        )}
      </div>
    </article>
  );
}

function CategoryRow({ col, lang, level }: { col: LibraryCollection; lang: Lang; level: Level | 'all' }) {
  const ui = UI[lang];
  const matching = level === 'all' ? col.courses : col.courses.filter(c => c.levels.includes(level));
  const range = libraryLevelRange(matching);
  return (
    <Link to={libraryCollectionPath(col, lang)} className="lib-dir-row">
      <img src={imageUrl(col.image, 640)} alt="" loading="lazy" decoding="async" width="128" height="88" className="lib-dir-thumb" />
      <span className="lib-dir-copy">
        <strong>{tx(col.name, lang)}</strong>
        <span>{tx(col.tagline, lang)}</span>
      </span>
      <span className="lib-dir-right">
        <small>{level === 'all' ? range : level}</small>
        <span>{ui.courses(matching.length)}</span>
        <ArrowRightOutlined aria-hidden />
      </span>
    </Link>
  );
}

export default function LibraryPage({ lang }: { lang: Lang }) {
  const fr = lang === 'fr';
  const ui = UI[lang];
  const mounted = useMounted();
  // A signed-in learner reads this page as the « By theme » view of Courses: the same
  // title and tabs as the list of courses, and no public masthead.
  const { user } = useAccount();
  const member = mounted && !!user;
  const w = workspaceCopy(lang);

  const [scope, setScope] = useState<Scope>('all');
  const [level, setLevel] = useState<Level | 'all'>('all');
  const [query, setQuery] = useState('');
  const [courseLimit, setCourseLimit] = useState(12);

  const totalLessons = useMemo(() => COURSES.reduce((n, c) => n + c.lessonCount, 0), []);
  const readingTotal = TEXTS.length + MISSIONS.length;
  const listeningTotal = DIALOGUES.length + EAR.length + LISTENING.length;

  const words = useMemo(() => norm(query).split(/\s+/).filter(Boolean), [query]);
  const hasSearch = words.length > 0;

  const matchesCollection = (col: LibraryCollection) => {
    const levelList = level === 'all' ? col.courses : col.courses.filter(c => c.levels.includes(level));
    if (levelList.length === 0) return false;
    if (!hasSearch) return true;
    const text = norm(`${tx(col.name, lang)} ${tx(col.tagline, lang)} ${tx(col.description, lang)}`);
    return words.every(w => text.includes(w));
  };

  const visibleThemes = useMemo(
    () => THEME_COLLECTIONS.filter(matchesCollection),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [level, words, lang]
  );
  const visibleSkills = useMemo(
    () => SKILL_COLLECTIONS.filter(matchesCollection),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [level, words, lang]
  );
  const visibleExams = useMemo(
    () => EXAM_COLLECTIONS.filter(matchesCollection),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [level, words, lang]
  );
  const visiblePaths = useMemo(
    () => PATH_COLLECTIONS.filter(matchesCollection),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [level, words, lang]
  );

  const matchingCourses = useMemo(() => {
    if (!hasSearch) return [];
    return COURSES.filter(c => {
      if (level !== 'all' && !c.levels.includes(level)) return false;
      const catName = tx(CATEGORIES.find(cat => cat.id === c.category)?.name, lang);
      const hay = norm(`${tx(c.title, lang)} ${tx(c.subtitle, lang)} ${catName} ${c.level}`);
      return words.every(w => hay.includes(w));
    });
  }, [hasSearch, level, words, lang]);

  const showThemes = scope === 'all' || scope === 'theme';
  const showSkills = scope === 'all' || scope === 'skill';
  const showPaths = scope === 'all' || scope === 'path';

  const anyCollectionVisible =
    (showThemes && visibleThemes.length > 0) ||
    (showSkills && (visibleSkills.length > 0 || visibleExams.length > 0)) ||
    (showPaths && visiblePaths.length > 0);

  return (
    <LearnShell
      lang={lang}
      alternates={{ en: libraryPath('en'), fr: libraryPath('fr') }}
      seo={{
        title: fr
          ? `Bibliothèque de cours de français : ${COURSES.length} cours par thème`
          : `French Course Library: ${COURSES.length} Courses by Theme and Skill`,
        description: fr
          ? `Explorez ${COURSES.length} cours de français du A1 au C2, classés par thème (voyage, cuisine, sport, santé, culture), par compétence et par parcours.`
          : `Browse ${COURSES.length} interactive French courses grouped by real-life topic (travel, food, sport, health, culture), language skill and A1 to C2 guided path.`,
        path: libraryPath(lang),
        jsonLd: libraryJsonLd(lang),
        image: absoluteMediaUrl(imageUrl('hub-hero')),
      }}
    >
      <div className="lib-page">
        {member ? (
          <section className="lp-wrap ws-section ws-courses ws-themes">
            <PageHead title={w.courses} sub={w.themesSub} />
            <CoursesTabs lang={lang} active="themes" />
            <div className="ws-filter">
              <div className="ws-seg" role="group" aria-label={ui.level}>
                <button type="button" aria-pressed={level === 'all'} onClick={() => setLevel('all')}>{w.allItems}</button>
                {LEVELS.map(lv => <button key={lv} type="button" aria-pressed={level === lv} onClick={() => setLevel(lv)}>{lv}</button>)}
              </div>
              <label className="ws-find">
                <SearchOutlined aria-hidden />
                <input type="search" value={query} onChange={e => { setQuery(e.target.value); setCourseLimit(12); }}
                  placeholder={fr ? 'Rechercher un thème (sport, cuisine, voyage...) ou un cours' : 'Search a topic (sport, food, travel...) or any course'}
                  aria-label={fr ? 'Rechercher dans la bibliothèque' : 'Search the course library'} />
              </label>
            </div>
            <div className="ws-chips" role="group" aria-label={fr ? 'Filtrer par section' : 'Filter library section'}>
              {([
                ['all', w.allItems],
                ['theme', fr ? 'Thèmes réels' : 'Real-life topics'],
                ['skill', fr ? 'Compétences & Examens' : 'Skills & Exams'],
                ['path', fr ? 'Parcours' : 'Paths'],
              ] as [Scope, string][]).map(([id, label]) => (
                <button key={id} type="button" aria-pressed={scope === id} onClick={() => setScope(id)}>{label}</button>
              ))}
            </div>
          </section>
        ) : (
        <section className="lib-masthead" aria-labelledby="lib-page-title">
          <div className="lp-wrap">
            <Crumbs lang={lang} items={[[ui.learnHome, hubPath(lang)], [fr ? 'Bibliothèque' : 'Library']]} />
            <div className="lib-masthead-top">
              <div>
                <h1 id="lib-page-title" className="lib-masthead-title">
                  {fr ? 'Bibliothèque de cours de français' : 'French course library'}
                </h1>
                <p className="lib-masthead-sub">
                  {fr
                    ? `Explorez ${COURSES.length} cours classés par thème du quotidien, compétence linguistique, examen officiel ou parcours complet.`
                    : `Browse ${COURSES.length} structured courses grouped by real-life topic, language skill, exam track or guided path.`}
                </p>
              </div>
              <div className="lib-masthead-facts">
                <span>{ui.courses(COURSES.length)}</span>
                <span>·</span>
                <span>{ui.lessons(totalLessons)}</span>
                <span>·</span>
                <span>A1 → C2</span>
              </div>
            </div>

            <div className="lib-discovery">
              <label className="lib-search">
                <SearchOutlined aria-hidden />
                <input
                  type="search"
                  value={query}
                  onChange={e => { setQuery(e.target.value); setCourseLimit(12); }}
                  placeholder={fr ? 'Rechercher un thème (sport, cuisine, voyage...) ou un cours' : 'Search a topic (sport, food, travel...) or any course'}
                  aria-label={fr ? 'Rechercher dans la bibliothèque' : 'Search the course library'}
                />
                {query && (
                  <button
                    type="button"
                    className="lib-search-clear"
                    onClick={() => setQuery('')}
                    aria-label={fr ? 'Effacer la recherche' : 'Clear search'}
                  >
                    <CloseOutlined />
                  </button>
                )}
              </label>

              <div className="lib-seg" role="group" aria-label={fr ? 'Filtrer par section' : 'Filter library section'}>
                <button type="button" className={scope === 'all' ? 'is-on' : ''} onClick={() => setScope('all')}>
                  {fr ? 'Tout voir' : 'All'} <b>{THEME_COLLECTIONS.length + SKILL_COLLECTIONS.length + EXAM_COLLECTIONS.length + PATH_COLLECTIONS.length}</b>
                </button>
                <button type="button" className={scope === 'theme' ? 'is-on' : ''} onClick={() => setScope('theme')}>
                  {fr ? 'Thèmes réels' : 'Real-life topics'} <b>{THEME_COLLECTIONS.length}</b>
                </button>
                <button type="button" className={scope === 'skill' ? 'is-on' : ''} onClick={() => setScope('skill')}>
                  {fr ? 'Compétences & Examens' : 'Skills & Exams'} <b>{SKILL_COLLECTIONS.length + EXAM_COLLECTIONS.length}</b>
                </button>
                <button type="button" className={scope === 'path' ? 'is-on' : ''} onClick={() => setScope('path')}>
                  {fr ? 'Parcours' : 'Paths'} <b>{PATH_COLLECTIONS.length}</b>
                </button>
              </div>
            </div>

            <div className="lib-level-strip" role="group" aria-label={ui.level}>
              <button type="button" className={`lib-lvl-tab${level === 'all' ? ' is-on' : ''}`} onClick={() => setLevel('all')}>
                {ui.allLevels} <span>{COURSES.length}</span>
              </button>
              {LEVELS.map(lv => (
                <button key={lv} type="button" className={`lib-lvl-tab${level === lv ? ' is-on' : ''}`} onClick={() => setLevel(lv)}>
                  <b>{lv}</b> {ui.hub.levelNames[lv]} <span>{COURSES.filter(c => c.levels.includes(lv)).length}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* ── Live Course Matches When Searching ── */}
        {hasSearch && (
          <section className="lib-sec is-alt" aria-labelledby="lib-search-courses">
            <div className="lp-wrap">
              <div className="lib-sec-head">
                <div>
                  <h2 id="lib-search-courses">
                    {fr ? `Cours correspondants (${matchingCourses.length})` : `Matching courses (${matchingCourses.length})`}
                  </h2>
                  <p>{fr ? 'Résultats directs parmi tous les cours du catalogue.' : 'Direct course matches across the entire curriculum.'}</p>
                </div>
              </div>
              {matchingCourses.length > 0 ? (
                <>
                  <ul className="lib-course-grid">
                    {matchingCourses.slice(0, courseLimit).map(c => (
                      <li key={c.id}><CourseSearchCard course={c} lang={lang} /></li>
                    ))}
                  </ul>
                  {matchingCourses.length > courseLimit && (
                    <div className="lib-stage-more">
                      <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm" onClick={() => setCourseLimit(n => n + 12)}>
                        {fr ? `Afficher ${Math.min(12, matchingCourses.length - courseLimit)} cours de plus` : `Show ${Math.min(12, matchingCourses.length - courseLimit)} more courses`}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="lib-empty">
                  <p>{fr ? 'Aucun cours individuel ne correspond à cette recherche.' : 'No individual course matches that query.'}</p>
                  <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm" onClick={() => { setQuery(''); setLevel('all'); setScope('all'); }}>
                    {fr ? 'Réinitialiser la recherche' : 'Reset search'}
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ── Section 1: Real-Life Topics & Themes (Course-Driven Clusters) ── */}
        {showThemes && visibleThemes.length > 0 && (
          <section className="lib-sec" aria-labelledby="lib-themes-title">
            <div className="lp-wrap">
              <div className="lib-sec-head">
                <div>
                  <h2 id="lib-themes-title">
                    {fr ? 'Explorer par thème de la vie réelle' : 'Explore by real-life topic'}
                  </h2>
                  <p>
                    {fr
                      ? 'Tous nos cours regroupés par sujet concret : voyages, cuisine, sport, santé, culture, emploi et vie pratique.'
                      : 'Courses grouped by what you actually want to talk about: travel, cooking, sport, health, culture, work and everyday life.'}
                  </p>
                </div>
                <span className="lib-sec-count">{fr ? `${visibleThemes.length} thèmes` : `${visibleThemes.length} themes`}</span>
              </div>
              <ul className="lib-theme-grid">
                {visibleThemes.map((col, i) => (
                  <li key={col.id}><ThemeCard col={col} lang={lang} level={level} mounted={mounted} place={i} /></li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* ── Section 2: Core Language Skills & Official Exams ── */}
        {showSkills && (visibleSkills.length > 0 || visibleExams.length > 0) && (
          <section className="lib-sec is-alt" aria-labelledby="lib-skills-title">
            <div className="lp-wrap">
              <div className="lib-sec-head">
                <div>
                  <h2 id="lib-skills-title">
                    {fr ? 'Compétences, grammaire et préparation aux examens' : 'Language skills, grammar & exam preparation'}
                  </h2>
                  <p>
                    {fr
                      ? 'Travaillez une compétence précise ou préparez le TCF Canada, le TEF, le DELF et le français professionnel.'
                      : 'Focus on a core skill or prepare systematically for TCF Canada, TEF Québec, DELF/DALF and business French.'}
                  </p>
                </div>
              </div>

              <div className="lib-panels">
                {visibleSkills.length > 0 && (
                  <div className="lib-panel">
                    <div className="lib-panel-head">
                      <h3>{fr ? 'Compétences & bases du français' : 'Core language skills'}</h3>
                      <span>{fr ? `${visibleSkills.length} catégories` : `${visibleSkills.length} categories`}</span>
                    </div>
                    <ul className="lib-dir-list">
                      {visibleSkills.map(col => (
                        <li key={col.id}><CategoryRow col={col} lang={lang} level={level} /></li>
                      ))}
                    </ul>
                  </div>
                )}

                {visibleExams.length > 0 && (
                  <div className="lib-panel">
                    <div className="lib-panel-head">
                      <h3>{fr ? 'Examens officiels & carrière' : 'Official exams & career French'}</h3>
                      <span>{fr ? `${visibleExams.length} catégories` : `${visibleExams.length} categories`}</span>
                    </div>
                    <ul className="lib-dir-list">
                      {visibleExams.map(col => (
                        <li key={col.id}><CategoryRow col={col} lang={lang} level={level} /></li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ── Section 3: Guided Learning Paths & Practice Studios ── */}
        {showPaths && (
          <section className="lib-sec" aria-labelledby="lib-paths-title">
            <div className="lp-wrap">
              {visiblePaths.length > 0 && (
                <>
                  <div className="lib-sec-head">
                    <div>
                      <h2 id="lib-paths-title">
                        {fr ? 'Parcours guidés complets (A1 à C2)' : 'Guided learning paths (A1 to C2)'}
                      </h2>
                      <p>
                        {fr
                          ? 'Ouvrez tous les cours inclus dans chaque grand objectif de progression.'
                          : 'Inspect every course organized into our goal-based study paths.'}
                      </p>
                    </div>
                  </div>
                  <ul className="lib-path-grid">
                    {visiblePaths.map(col => (
                      <li key={col.id}>
                        <article className="lib-path-card">
                          <div className="lib-path-img">
                            <img src={imageUrl(col.image, 640)} alt="" loading="lazy" decoding="async" width="640" height="360" />
                          </div>
                          <div className="lib-path-body">
                            <h3><Link to={libraryCollectionPath(col, lang)} className="lib-card-link">{tx(col.name, lang)}</Link></h3>
                            <p>{tx(col.tagline, lang)}</p>
                            <div className="lib-path-meta">
                              <span>{ui.courses(level === 'all' ? col.courses.length : col.courses.filter(c => c.levels.includes(level)).length)} · {libraryLevelRange(col.courses)}</span>
                              <ArrowRightOutlined aria-hidden />
                            </div>
                          </div>
                        </article>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {!member && <ul className="lib-studios-strip" aria-label={fr ? 'Ateliers de pratique libre' : 'Practice studios and games'}>
                <li>
                  <Link to={readingPath(lang)} className="lib-studio-link">
                    <span className="lib-studio-ico" aria-hidden><ReadOutlined /></span>
                    <span className="lib-studio-text">
                      <strong>{fr ? 'Atelier de lecture' : 'Reading Studio'}</strong>
                      <span>{fr ? `${readingTotal} textes & missions` : `${readingTotal} texts & missions`}</span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to={listeningPath(lang)} className="lib-studio-link">
                    <span className="lib-studio-ico" aria-hidden><CustomerServiceOutlined /></span>
                    <span className="lib-studio-text">
                      <strong>{fr ? 'Atelier d’écoute' : 'Listening Studio'}</strong>
                      <span>{fr ? `${listeningTotal} dialogues & audios` : `${listeningTotal} dialogues & docs`}</span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to={dictationPath(lang)} className="lib-studio-link">
                    <span className="lib-studio-ico" aria-hidden><EditOutlined /></span>
                    <span className="lib-studio-text">
                      <strong>{fr ? 'Atelier de dictée' : 'Dictation Studio'}</strong>
                      <span>{fr ? `${DICTATIONS.length} dictées guidées` : `${DICTATIONS.length} guided dictations`}</span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link to={gamesPath(lang)} className="lib-studio-link">
                    <span className="lib-studio-ico" aria-hidden><TrophyOutlined /></span>
                    <span className="lib-studio-text">
                      <strong>{fr ? 'Jeux quotidiens' : 'Daily 3-Min Games'}</strong>
                      <span>{fr ? `${GAMES.length} jeux rapides` : `${GAMES.length} quick games`}</span>
                    </span>
                  </Link>
                </li>
              </ul>}
            </div>
          </section>
        )}

        {!anyCollectionVisible && !hasSearch && (
          <section className="lib-sec">
            <div className="lp-wrap">
              <div className="lib-empty">
                <BookOutlined style={{ fontSize: 24, color: 'var(--blue)' }} />
                <p>{fr ? 'Aucune collection ne correspond à ce filtre.' : 'No collection matches this filter.'}</p>
                <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm" onClick={() => { setScope('all'); setLevel('all'); setQuery(''); }}>
                  {fr ? 'Tout afficher' : 'Show everything'}
                </button>
              </div>
            </div>
          </section>
        )}
      </div>
    </LearnShell>
  );
}
