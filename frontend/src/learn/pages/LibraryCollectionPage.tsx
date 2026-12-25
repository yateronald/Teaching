import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AppstoreOutlined, ArrowLeftOutlined, ArrowRightOutlined, BarsOutlined, CheckCircleFilled,
  ClockCircleOutlined, CloseOutlined, CrownFilled, LockOutlined, PlayCircleFilled,
  ReadOutlined, SearchOutlined,
} from '@ant-design/icons';
import { courseTier } from '../access';
import { openPremiumModal } from '../account/premiumModal';
import { isTierLocked, useAccount } from '../account/store';
import { CATEGORIES, imageUrl } from '../categories';
import { coursePath } from '../catalog';
import { collectionById, libraryLevelRange, type LibraryCollection, type LibraryKind } from '../libraryCatalog';
import { absoluteMediaUrl } from '../mediaUrl';
import { AUTOSTART, hubPath, libraryCollectionPath, libraryPath } from '../paths';
import { courseDone, useProgress } from '../progress';
import { libraryCollectionJsonLd } from '../schema';
import { collectionSeo } from '../seoText';
import { Crumbs, LearnShell, LevelChip, TeacherCta, useMounted } from '../shell';
import { setStudyGoal } from '../studyPath/activityStore';
import { LEVELS, tx, type CategoryId, type CourseMeta, type Lang, type Level } from '../types';
import { UI } from '../ui';
import { minutesText } from '../minutes';
import { VideoMark } from '../video/VideoMark';
import './library.css';

/* ══════════════════════════════════════════
   COLLECTION DETAIL PAGE (/learn/library/<slug>/, /fr/apprendre/bibliotheque/<slug>/)
   Purpose-built, spacious, responsive curriculum explorer for any Theme,
   Skill Category, Exam Track, or Guided Path inside the Library.
══════════════════════════════════════════ */

type SortKey = 'level-asc' | 'level-desc' | 'duration' | 'popular';
const STAGE_PREVIEW = 9;
const FLAT_PAGE = 18;
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const formatTotalTime = (mins: number, lang: Lang): string => {
  if (mins < 60) return minutesText(mins, lang);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return lang === 'fr' ? `${h} h${m ? ` ${m}` : ''}` : `${h} h${m ? ` ${m} min` : ''}`;
};

const kindLabel = (kind: LibraryKind, lang: Lang) => ({
  theme: lang === 'fr' ? 'Thème de la vie réelle' : 'Real-life theme',
  skill: lang === 'fr' ? 'Compétence linguistique' : 'Language skill',
  exam: lang === 'fr' ? 'Examen & carrière' : 'Exam & career',
  path: lang === 'fr' ? 'Parcours guidé' : 'Guided study path',
}[kind]);

function CollectionCourseCard({
  course,
  lang,
  showCategory,
  compact,
  done,
  passed,
}: {
  course: CourseMeta;
  lang: Lang;
  showCategory: boolean;
  compact: boolean;
  done: number;
  passed: boolean;
}) {
  const ui = UI[lang];
  const account = useAccount();
  const tier = courseTier(course.id);
  const locked = isTierLocked(account, tier);
  const cat = CATEGORIES.find(c => c.id === course.category);
  const title = tx(course.title, lang);
  const href = coursePath(course, lang);

  const openModal = (e: React.MouseEvent) => {
    if (!locked) return;
    e.preventDefault();
    openPremiumModal({ title, tier, kind: 'course', level: course.level, to: href });
  };

  if (compact) {
    return (
      <article className="lib-compact-row">
        <img src={imageUrl(course.image, 640)} alt="" loading="lazy" decoding="async" width="152" height="100" className="lib-compact-thumb" />
        <div className="lib-compact-copy">
          <h3><Link to={href} onClick={openModal} className="lib-card-link">{title}</Link></h3>
          <p>{tx(course.subtitle, lang)}</p>
        </div>
        <div className="lib-compact-meta">
          <LevelChip level={course.level} size="sm" />
          {showCategory && cat && <span>{tx(cat.name, lang)}</span>}
          <span><ReadOutlined aria-hidden /> {ui.lessons(course.lessonCount)}</span>
          <span><ClockCircleOutlined aria-hidden /> {ui.minutes(course.minutes)}</span>
          <VideoMark lang={lang} courseId={course.id} />
        </div>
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
      </article>
    );
  }

  return (
    <article className="lib-course-card">
      <div className="lib-cc-media">
        <img src={imageUrl(course.image, 640)} alt="" loading="lazy" decoding="async" width="640" height="360" />
      </div>
      <div className="lib-cc-body">
        <div className="lib-cc-kicker">
          <span className={`lib-lvl-dot is-${course.levels[0]?.toLowerCase() || 'a1'}`} aria-hidden />
          <span className="lib-cc-lvl">{course.level}</span>
          {showCategory && cat && <span>· {tx(cat.name, lang)}</span>}
          {!showCategory && course.ladder && <span>· {lang === 'fr' ? 'Cours par niveaux' : 'Levelled course'}</span>}
        </div>
        <h3><Link to={href} onClick={openModal} className="lib-card-link">{title}</Link></h3>
        <p className="lib-cc-sub">{tx(course.subtitle, lang)}</p>
        <div className="lib-cc-foot">
          <span className="lib-cc-stats">
            <span><ReadOutlined aria-hidden /> {ui.lessons(course.lessonCount)}</span>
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

export default function LibraryCollectionPage({ lang, collection }: { lang: Lang; collection: LibraryCollection }) {
  const fr = lang === 'fr';
  const ui = UI[lang];
  const account = useAccount();
  const p = useProgress();
  const mounted = useMounted();

  const courses = collection.courses;
  const [levelFilter, setLevelFilter] = useState<Level | 'all'>('all');
  const [skillFilter, setSkillFilter] = useState<CategoryId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('level-asc');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [expandedLevels, setExpandedLevels] = useState<Record<string, boolean>>({});
  const [flatLimit, setFlatLimit] = useState(FLAT_PAGE);

  const name = tx(collection.name, lang);
  const libLabel = fr ? 'Bibliothèque' : 'Library';
  const totalLessons = useMemo(() => courses.reduce((s, c) => s + c.lessonCount, 0), [courses]);
  const totalMinutes = useMemo(() => courses.reduce((s, c) => s + c.minutes, 0), [courses]);
  const levelSpan = useMemo(() => libraryLevelRange(courses), [courses]);

  const availableLevels = useMemo(
    () => LEVELS.filter(l => courses.some(c => c.levels.includes(l))),
    [courses]
  );

  const distinctCategories = useMemo(() => {
    const ids = Array.from(new Set(courses.map(c => c.category)));
    return ids
      .map(id => ({ id, cat: CATEGORIES.find(c => c.id === id), count: courses.filter(c => c.category === id).length }))
      .filter((x): x is { id: CategoryId; cat: NonNullable<typeof x.cat>; count: number } => Boolean(x.cat));
  }, [courses]);
  const showSkillFilter = distinctCategories.length > 1;

  const doneCourses = mounted
    ? courses.filter(c => courseDone(p, c.id, c.lessonCount) >= c.lessonCount || p.finals[c.id]?.passed).length
    : 0;

  // Primary CTA course: first active in-progress course, else first uncompleted course
  const nextCourse = useMemo(() => {
    if (!mounted) return courses[0];
    const inProg = courses.find(c => {
      const d = courseDone(p, c.id, c.lessonCount);
      return d > 0 && d < c.lessonCount;
    });
    if (inProg) return inProg;
    return courses.find(c => courseDone(p, c.id, c.lessonCount) < c.lessonCount && !p.finals[c.id]?.passed) ?? courses[0];
  }, [courses, mounted, p]);
  const nextTier = nextCourse ? courseTier(nextCourse.id) : 'visitor';
  const nextLocked = nextCourse ? isTierLocked(account, nextTier) : false;

  const filtered = useMemo(() => {
    const words = norm(query).split(/\s+/).filter(Boolean);
    const list = courses.filter(c => {
      if (levelFilter !== 'all' && !c.levels.includes(levelFilter)) return false;
      if (skillFilter !== 'all' && c.category !== skillFilter) return false;
      if (!words.length) return true;
      const catName = tx(CATEGORIES.find(x => x.id === c.category)?.name, lang);
      const hay = norm(`${tx(c.title, lang)} ${tx(c.subtitle, lang)} ${catName} ${c.level}`);
      return words.every(w => hay.includes(w));
    });
    const out = [...list];
    if (sortBy === 'level-desc') {
      out.sort((a, bCourse) => LEVELS.indexOf(bCourse.levels[0] ?? 'A1') - LEVELS.indexOf(a.levels[0] ?? 'A1'));
    } else if (sortBy === 'duration') {
      out.sort((a, bCourse) => a.minutes - bCourse.minutes);
    } else if (sortBy === 'popular') {
      out.sort((a, bCourse) => (Number(Boolean(bCourse.popular)) - Number(Boolean(a.popular))) || (LEVELS.indexOf(a.levels[0] ?? 'A1') - LEVELS.indexOf(bCourse.levels[0] ?? 'A1')));
    }
    return out;
  }, [courses, levelFilter, skillFilter, query, sortBy, lang]);

  const startLevels = useMemo(
    () => LEVELS.filter(lv => filtered.some(c => c.levels[0] === lv)),
    [filtered]
  );

  const useGroupedByLevel =
    levelFilter === 'all' &&
    skillFilter === 'all' &&
    !query.trim() &&
    sortBy === 'level-asc' &&
    startLevels.length >= 2 &&
    filtered.length >= 8;

  const levelSections = useMemo(() => {
    if (!useGroupedByLevel) return [];
    return startLevels.map(lv => ({
      lvl: lv,
      items: filtered.filter(c => c.levels[0] === lv),
    }));
  }, [useGroupedByLevel, startLevels, filtered]);

  const relatedCollections = useMemo(() => {
    const picked = collection.relatedIds
      .map(id => collectionById(id))
      .filter((c): c is LibraryCollection => Boolean(c && c.id !== collection.id));
    return picked.slice(0, 4);
  }, [collection]);

  const renderItem = (c: CourseMeta, compact: boolean) => {
    const d = mounted ? courseDone(p, c.id, c.lessonCount) : 0;
    const pass = mounted && !!p.finals[c.id]?.passed;
    return (
      <CollectionCourseCard
        course={c}
        lang={lang}
        showCategory={showSkillFilter}
        compact={compact}
        done={d}
        passed={pass}
      />
    );
  };

  return (
    <LearnShell
      lang={lang}
      alternates={{ en: libraryCollectionPath(collection, 'en'), fr: libraryCollectionPath(collection, 'fr') }}
      seo={{
        ...collectionSeo(collection, lang),
        // The old path of the two exams: kept for its links, replaced by the TCF and the TEF ones.
        noindex: collection.goalId === 'exams',
        path: libraryCollectionPath(collection, lang),
        jsonLd: libraryCollectionJsonLd(collection, lang),
        image: absoluteMediaUrl(imageUrl(collection.image)),
      }}
    >
      <div className="lib-page">
        {/* ── Masthead ── */}
        <section className="lib-col-hero" aria-labelledby="lib-col-title">
          <div className="lp-wrap">
            <Crumbs lang={lang} items={[[ui.learnHome, hubPath(lang)], [libLabel, libraryPath(lang)], [name]]} />
            <div className="lib-col-grid">
              <div>
                <span className="lib-col-kind">{kindLabel(collection.kind, lang)}</span>
                <h1 id="lib-col-title" className="lib-col-title">{name}</h1>
                <p className="lib-col-desc">{tx(collection.description, lang)}</p>
                <div className="lib-col-metrics">
                  <span>{ui.courses(courses.length)}</span>
                  <span>·</span>
                  <span>{ui.lessons(totalLessons)}</span>
                  <span>·</span>
                  <span>{formatTotalTime(totalMinutes, lang)}</span>
                  <span>·</span>
                  <span>{levelSpan}</span>
                  {mounted && doneCourses > 0 && (
                    <>
                      <span>·</span>
                      <span className="is-done"><CheckCircleFilled /> {doneCourses}/{courses.length} {ui.completed.toLowerCase()}</span>
                    </>
                  )}
                </div>

                <div className="lib-col-cta-row">
                  {(collection.goalId === 'tcf' || collection.goalId === 'tef') && (
                    <Link className="lp-btn lp-btn-ghost lp-btn-lg" to={`${hubPath(lang)}#roadmap`}
                      onClick={() => setStudyGoal(collection.goalId!, true)}>
                      {fr ? 'Voir le parcours guidé' : 'View guided path'} <ArrowRightOutlined />
                    </Link>
                  )}
                  {nextCourse && (
                    nextLocked ? (
                      <button
                        type="button"
                        className="lp-btn lp-btn-primary lp-btn-lg"
                        onClick={() => openPremiumModal({
                          title: tx(nextCourse.title, lang),
                          tier: nextTier,
                          kind: 'course',
                          level: nextCourse.level,
                          to: coursePath(nextCourse, lang),
                        })}
                      >
                        {nextTier === 'premium' ? <CrownFilled /> : <LockOutlined />}
                        {nextTier === 'premium'
                          ? (fr ? 'Débloquer avec Premium' : 'Unlock with Premium')
                          : (fr ? 'Créer un compte gratuit' : 'Free account to start')}
                        <ArrowRightOutlined />
                      </button>
                    ) : (
                      <Link to={coursePath(nextCourse, lang)} state={AUTOSTART} className="lp-btn lp-btn-primary lp-btn-lg">
                        <PlayCircleFilled />
                        {doneCourses > 0
                          ? (fr ? `Continuer : ${tx(nextCourse.title, lang)}` : `Continue: ${tx(nextCourse.title, lang)}`)
                          : (fr ? `Commencer : ${tx(nextCourse.title, lang)}` : `Start: ${tx(nextCourse.title, lang)}`)}
                        <ArrowRightOutlined />
                      </Link>
                    )
                  )}
                  <Link to={libraryPath(lang)} className="lx-link">
                    <ArrowLeftOutlined /> {fr ? 'Toute la bibliothèque' : 'Back to full library'}
                  </Link>
                </div>
              </div>

              <figure className={`lib-col-photo${CATEGORIES.some(c => c.id === collection.id && c.poster) ? ' is-poster' : ''}`}>
                <img src={imageUrl(collection.image, 1200)} alt="" width="1200" height="750" fetchPriority="high" />
              </figure>
            </div>
          </div>
        </section>

        {/* ── Filter & Curriculum Workspace ── */}
        <section className="lib-sec" aria-label={fr ? 'Liste des cours' : 'Courses list'}>
          <div className="lp-wrap">
            <div className="lib-controls-wrap">
              {availableLevels.length > 1 && (
                <div className="lib-level-strip" role="group" aria-label={ui.level}>
                  <button
                    type="button"
                    className={`lib-lvl-tab${levelFilter === 'all' ? ' is-on' : ''}`}
                    onClick={() => { setLevelFilter('all'); setFlatLimit(FLAT_PAGE); }}
                  >
                    {ui.allLevels} <span>{courses.length}</span>
                  </button>
                  {availableLevels.map(lv => (
                    <button
                      key={lv}
                      type="button"
                      className={`lib-lvl-tab${levelFilter === lv ? ' is-on' : ''}`}
                      onClick={() => { setLevelFilter(lv); setFlatLimit(FLAT_PAGE); }}
                    >
                      <b>{lv}</b> {ui.hub.levelNames[lv]} <span>{courses.filter(c => c.levels.includes(lv)).length}</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="lib-controls-row">
                <label className="lib-search">
                  <SearchOutlined aria-hidden />
                  <input
                    type="search"
                    value={query}
                    onChange={e => { setQuery(e.target.value); setFlatLimit(FLAT_PAGE); }}
                    placeholder={fr ? `Filtrer dans ${name}...` : `Filter courses in ${name}...`}
                    aria-label={fr ? 'Filtrer les cours' : 'Filter courses'}
                  />
                  {query && (
                    <button type="button" className="lib-search-clear" onClick={() => setQuery('')} aria-label={fr ? 'Effacer' : 'Clear'}>
                      <CloseOutlined />
                    </button>
                  )}
                </label>

                {showSkillFilter && (
                  <select
                    className="lib-select"
                    value={skillFilter}
                    onChange={e => { setSkillFilter(e.target.value as CategoryId | 'all'); setFlatLimit(FLAT_PAGE); }}
                    aria-label={fr ? 'Filtrer par format' : 'Filter by skill focus'}
                  >
                    <option value="all">{fr ? 'Toutes les compétences' : 'All skills & formats'}</option>
                    {distinctCategories.map(d => (
                      <option key={d.id} value={d.id}>
                        {tx(d.cat.name, lang)} ({d.count})
                      </option>
                    ))}
                  </select>
                )}

                <select
                  className="lib-select"
                  value={sortBy}
                  onChange={e => { setSortBy(e.target.value as SortKey); setFlatLimit(FLAT_PAGE); }}
                  aria-label={fr ? 'Trier les cours' : 'Sort courses'}
                >
                  <option value="level-asc">{fr ? 'Niveau : A1 à C2' : 'Level: A1 to C2'}</option>
                  <option value="level-desc">{fr ? 'Niveau : C2 à A1' : 'Level: C2 to A1'}</option>
                  <option value="popular">{fr ? 'Les plus populaires' : 'Most popular'}</option>
                  <option value="duration">{fr ? 'Plus courts en premier' : 'Shortest first'}</option>
                </select>

                <div className="lib-seg" role="group" aria-label={fr ? 'Mode d’affichage' : 'Display mode'}>
                  <button type="button" className={view === 'grid' ? 'is-on' : ''} onClick={() => setView('grid')}>
                    <AppstoreOutlined /> {fr ? 'Cartes' : 'Cards'}
                  </button>
                  <button type="button" className={view === 'list' ? 'is-on' : ''} onClick={() => setView('list')}>
                    <BarsOutlined /> {fr ? 'Liste' : 'Compact'}
                  </button>
                </div>

                <span className="lib-controls-meta">{ui.hub.results(filtered.length)}</span>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="lib-empty" style={{ marginTop: 24 }}>
                <p>{ui.hub.noResult}</p>
                <button
                  type="button"
                  className="lp-btn lp-btn-ghost lp-btn-sm"
                  onClick={() => { setLevelFilter('all'); setSkillFilter('all'); setQuery(''); setSortBy('level-asc'); }}
                >
                  {fr ? 'Réinitialiser les filtres' : 'Reset filters'}
                </button>
              </div>
            ) : useGroupedByLevel ? (
              <>
                <nav className="lib-jump" aria-label={fr ? 'Aller au niveau' : 'Jump to CEFR level'}>
                  <span className="lib-jump-label">{fr ? 'Aller au niveau :' : 'Jump to level:'}</span>
                  {levelSections.map(sec => (
                    <a key={sec.lvl} href={`#lib-lvl-${sec.lvl}`}>
                      {sec.lvl} <span>({sec.items.length})</span>
                    </a>
                  ))}
                </nav>

                <div className="lib-stages">
                  {levelSections.map(sec => {
                    const isOpen = !!expandedLevels[sec.lvl];
                    const canCollapse = view === 'grid' && sec.items.length > STAGE_PREVIEW;
                    const shownItems = canCollapse && !isOpen ? sec.items.slice(0, STAGE_PREVIEW) : sec.items;
                    const stageMins = sec.items.reduce((sum, c) => sum + c.minutes, 0);
                    return (
                      <div key={sec.lvl} id={`lib-lvl-${sec.lvl}`} className="lib-stage">
                        <header className="lib-stage-head">
                          <div className="lib-stage-title">
                            <LevelChip level={sec.lvl} size="md" />
                            <h2>{ui.hub.levelNames[sec.lvl]}</h2>
                          </div>
                          <span className="lib-stage-meta">
                            {ui.courses(sec.items.length)} · {formatTotalTime(stageMins, lang)}
                          </span>
                        </header>

                        {view === 'grid' ? (
                          <ul className="lib-course-grid">
                            {shownItems.map(c => <li key={c.id}>{renderItem(c, false)}</li>)}
                          </ul>
                        ) : (
                          <ul className="lib-compact-list">
                            {shownItems.map(c => <li key={c.id}>{renderItem(c, true)}</li>)}
                          </ul>
                        )}

                        {canCollapse && (
                          <div className="lib-stage-more">
                            <button
                              type="button"
                              className="lp-btn lp-btn-ghost lp-btn-sm"
                              onClick={() => setExpandedLevels(prev => ({ ...prev, [sec.lvl]: !isOpen }))}
                            >
                              {isOpen
                                ? (fr ? `Réduire la section ${sec.lvl}` : `Show fewer in ${sec.lvl}`)
                                : (fr ? `Voir les ${sec.items.length} cours ${sec.lvl} (+${sec.items.length - STAGE_PREVIEW})` : `Show all ${sec.items.length} ${sec.lvl} courses (+${sec.items.length - STAGE_PREVIEW})`)}
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <div style={{ marginTop: 22 }}>
                {view === 'grid' ? (
                  <ul className="lib-course-grid">
                    {filtered.slice(0, flatLimit).map(c => <li key={c.id}>{renderItem(c, false)}</li>)}
                  </ul>
                ) : (
                  <ul className="lib-compact-list">
                    {filtered.slice(0, flatLimit).map(c => <li key={c.id}>{renderItem(c, true)}</li>)}
                  </ul>
                )}

                {filtered.length > flatLimit && (
                  <div className="lib-stage-more">
                    <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm" onClick={() => setFlatLimit(n => n + FLAT_PAGE)}>
                      {fr ? `Afficher ${Math.min(FLAT_PAGE, filtered.length - flatLimit)} de plus` : `Show ${Math.min(FLAT_PAGE, filtered.length - flatLimit)} more`}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ── Related Collections + Conversion CTA ── */}
        {relatedCollections.length > 0 && (
          <section className="lib-sec is-alt" aria-labelledby="lib-related-title">
            <div className="lp-wrap">
              <div className="lib-sec-head">
                <h2 id="lib-related-title">{fr ? 'Continuer dans la bibliothèque' : 'Explore related collections'}</h2>
                <Link to={libraryPath(lang)} className="lx-link">
                  {fr ? 'Voir toute la bibliothèque' : 'View full library'} <ArrowRightOutlined />
                </Link>
              </div>
              <ul className="lib-related-grid">
                {relatedCollections.map(rel => (
                  <li key={rel.id}>
                    <div className="lib-related-card">
                      <strong><Link to={libraryCollectionPath(rel, lang)} className="lib-card-link">{tx(rel.name, lang)}</Link></strong>
                      <span>{ui.courses(rel.courses.length)} · {libraryLevelRange(rel.courses)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="lp-section">
          <div className="lp-wrap">
            <TeacherCta lang={lang} />
          </div>
        </section>
      </div>
    </LearnShell>
  );
}
