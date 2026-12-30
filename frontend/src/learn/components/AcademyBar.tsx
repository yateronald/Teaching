// Persistent Free Academy Navigation Strip + Global Instant Search Modal (subpages).
// On the Hub page (/learn/), search focuses the inline on-page HeroSearch bar.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRightOutlined, BookOutlined, CheckCircleOutlined, CloseOutlined,
  CompassOutlined, CustomerServiceOutlined, DownOutlined, EditOutlined,
  ReadOutlined, SearchOutlined, ThunderboltOutlined,
  TrophyOutlined,
  ApartmentOutlined,
} from '@ant-design/icons';
import { CATEGORIES } from '../categories';
import { COURSES } from '../catalog';
import { GAMES, gamesPath } from '../games/meta';
import { THEME_COLLECTIONS } from '../libraryCatalog';
import { LEVEL_COPY, levelPath } from '../levels';
import { BOOKS_SAMPLE, booksPath, hubPath, libraryCollectionPath, libraryPath, placementPath, progressPath, resolveLearnPath } from '../paths';
import { TEXTS, practicePath, readingPath, skillById } from '../practice/meta';
import { MISSIONS } from '../practice/missions';
import { DIALOGUES } from '../practice/dialogues/meta';
import { EAR } from '../practice/ear/meta';
import { LISTENING, listeningPath } from '../practice/listening/catalog';
import { DICTATIONS, dictationPath } from '../practice/dictation/catalog';
import { drillsOf, drillsPath } from '../practice/drills/meta';
import { LEVELS, tx, type Lang, type Level } from '../types';
import { getStepCompletion, useActivitySnapshot, useStudyPath } from '../studyPath/activityStore';
import { TOTAL_ACADEMY_ITEMS, buildStudyPlan, levelActivityStats } from '../studyPath/builder';
import { COURSE_TRACKS, STUDY_COPY, goalById } from '../studyPath/copy';
import {
  OPEN_SEARCH_EVENT,
  filterSearchEntries,
  focusHeroSearch,
  getSearchIndex,
  levelBand,
  modalKindOfSearch,
  searchEntryTier,
  type SearchEntry,
  type SearchKind,
} from '../studyPath/searchIndex';
import { accountPath } from '../account/paths';
import { openPremiumModal } from '../account/premiumModal';
import { isTierLocked, useAccount } from '../account/store';
import { workspaceCopy } from '../workspace/copy';
import { AcademySearchResults } from './AcademySearch';
import './academy.css';

export function GlobalSearchModal({ lang, open, onClose }: { lang: Lang; open: boolean; onClose: () => void }) {
  const c = STUDY_COPY[lang].search;
  const account = useAccount();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState('');
  const [kind, setKind] = useState<SearchKind | 'all'>('all');
  const [lvl, setLvl] = useState<Level | 'all'>('all');
  const [cursor, setCursor] = useState(0);

  const index = useMemo(() => getSearchIndex(lang), [lang]);
  const filtered = useMemo(() => filterSearchEntries(index, q, kind, lvl), [index, q, kind, lvl]);
  const visible = filtered.slice(0, 20);

  const handleSelect = useCallback((item: SearchEntry) => {
    const t = searchEntryTier(item.id);
    onClose();
    if (isTierLocked(account, t)) {
      openPremiumModal({
        title: item.title,
        subtitle: item.subtitle,
        tier: t,
        kind: modalKindOfSearch(item.kind),
        level: item.levelLabel,
        to: item.to,
      });
    } else {
      navigate(item.to);
    }
  }, [account, navigate, onClose]);

  useEffect(() => {
    if (!open) return;
    setCursor(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 30);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    setCursor(0);
  }, [q, kind, lvl]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setCursor(n => (visible.length ? (n + 1) % visible.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setCursor(n => (visible.length ? (n - 1 + visible.length) % visible.length : 0));
      } else if (e.key === 'Enter' && visible[cursor]) {
        e.preventDefault();
        handleSelect(visible[cursor]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, visible, cursor, onClose, handleSelect]);

  if (!open) return null;

  return (
    <div
      className="ac-search-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
      onMouseDown={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ac-search-dialog">
        <div className="ac-search-head">
          <SearchOutlined className="ac-search-ico" aria-hidden />
          <input
            ref={inputRef}
            type="search"
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder={c.placeholder}
            aria-label={c.placeholder}
          />
          {q && (
            <button type="button" className="ac-search-clear" onClick={() => setQ('')} aria-label={c.reset}>
              <CloseOutlined />
            </button>
          )}
          <button type="button" className="ac-search-close" onClick={onClose} aria-label={c.close}>
            Esc
          </button>
        </div>

        <AcademySearchResults
          lang={lang}
          query={q}
          onQueryChange={next => {
            setQ(next);
            inputRef.current?.focus();
          }}
          kind={kind}
          onKindChange={setKind}
          lvl={lvl}
          onLvlChange={setLvl}
          allEntries={index}
          filtered={filtered}
          cursor={cursor}
          onCursorChange={setCursor}
          onSelect={handleSelect}
          onClose={onClose}
          variant="modal"
        />
      </div>
    </div>
  );
}

export function AcademyBar({ lang, mounted }: { lang: Lang; mounted: boolean }) {
  const c = STUDY_COPY[lang].bar;
  const { pathname } = useLocation();
  const route = useMemo(() => resolveLearnPath(pathname), [pathname]);
  const account = useAccount();
  const saved = useStudyPath();
  const snap = useActivitySnapshot();

  const [menu, setMenu] = useState<'levels' | 'library' | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  const levelStats = useMemo(() => LEVELS.map(lv => levelActivityStats(lv)), []);

  // Compute active path percentage client-side only (SSR-safe)
  const activeSummary = useMemo(() => {
    if (!mounted) return null;
    const plan = buildStudyPlan(saved.goal, saved.level, lang);
    let done = 0;
    for (const m of plan.modules) {
      for (const s of m.steps) {
        if (getStepCompletion(s, snap, lang).done) done++;
      }
    }
    const pct = plan.totalSteps > 0 ? Math.round((done / plan.totalSteps) * 100) : 0;
    return {
      level: saved.level,
      goalShort: tx(goalById(saved.goal).shortTitle, lang),
      pct,
      picked: saved.picked || done > 0,
    };
  }, [mounted, saved, snap, lang]);

  const isHub = route.type === 'hub';

  // Close menus on route change
  useEffect(() => {
    setMenu(null);
    setSearchOpen(false);
  }, [pathname]);

  // Close menus on click outside or Escape; global Ctrl/Cmd+K shortcut
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMenu(null);
        if (isHub) focusHeroSearch();
        else setSearchOpen(prev => !prev);
      } else if (e.key === 'Escape' && menu) {
        setMenu(null);
      }
    };
    const onOpenEvent = () => {
      setMenu(null);
      if (isHub) focusHeroSearch();
      else setSearchOpen(true);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    window.addEventListener(OPEN_SEARCH_EVENT, onOpenEvent);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(OPEN_SEARCH_EVENT, onOpenEvent);
    };
  }, [menu, isHub]);

  const isLevel = route.type === 'level';
  const isLibraryArea =
    route.type === 'library' ||
    route.type === 'library-collection' ||
    route.type === 'category' ||
    route.type === 'course' ||
    route.type === 'lesson' ||
    route.type === 'final' ||
    route.type === 'practice' ||
    route.type === 'reading' ||
    route.type === 'text' ||
    route.type === 'reading-mission' ||
    route.type === 'listening' ||
    route.type === 'listening-exercise' ||
    route.type === 'ear-course' ||
    route.type === 'dialogue' ||
    route.type === 'dictation' ||
    route.type === 'dictation-course' ||
    route.type === 'drills' ||
    route.type === 'drill' ||
    route.type === 'exam-series' ||
    route.type === 'games' ||
    route.type === 'game';

  const readingTotal = TEXTS.length + MISSIONS.length;
  const listeningTotal = DIALOGUES.length + EAR.length + LISTENING.length;

  return (
    <>
      <div className="ac-bar" ref={barRef}>
        <div className="lp-wrap ac-bar-in">
          <nav className="ac-nav" aria-label={c.aria}>
            <Link to={hubPath(lang)} className={`ac-link${isHub ? ' is-on' : ''}`}>
              <CompassOutlined aria-hidden />
              <span>{c.studyPath}</span>
            </Link>

            <button
              type="button"
              className={`ac-link ac-drop-btn${isLevel || menu === 'levels' ? ' is-on' : ''}`}
              aria-expanded={menu === 'levels'}
              onClick={() => setMenu(m => (m === 'levels' ? null : 'levels'))}
            >
              <span>{c.byLevel}</span>
              <span className="ac-pill-mini">A1–C2</span>
              <DownOutlined className={`ac-caret${menu === 'levels' ? ' is-open' : ''}`} aria-hidden />
            </button>

            <button
              type="button"
              className={`ac-link ac-drop-btn${isLibraryArea || menu === 'library' ? ' is-on' : ''}`}
              aria-expanded={menu === 'library'}
              onClick={() => setMenu(m => (m === 'library' ? null : 'library'))}
            >
              <span>{c.library}</span>
              <span className="ac-pill-mini">{TOTAL_ACADEMY_ITEMS}</span>
              <DownOutlined className={`ac-caret${menu === 'library' ? ' is-open' : ''}`} aria-hidden />
            </button>

            <Link to={placementPath(lang)} className={`ac-link${route.type === 'placement' ? ' is-on' : ''}`}>
              <ThunderboltOutlined aria-hidden />
              <span>{c.levelTest}</span>
            </Link>

            <Link to={progressPath(lang)} className={`ac-link ac-hide-sm${route.type === 'progress' ? ' is-on' : ''}`}>
              <CheckCircleOutlined aria-hidden />
              <span>{c.progress}</span>
            </Link>
          </nav>

          <div className="ac-right">
            <button
              type="button"
              className="ac-search-btn"
              onClick={() => {
                setMenu(null);
                if (isHub) focusHeroSearch();
                else setSearchOpen(true);
              }}
              aria-label={c.searchPlaceholder}
            >
              <SearchOutlined aria-hidden />
              <span className="ac-search-label">{c.searchPlaceholder}</span>
              <span className="ac-search-short">{c.searchShort}</span>
              <kbd aria-hidden>⌘K</kbd>
            </button>

            {activeSummary && account.user ? (
              <Link
                to={progressPath(lang)}
                className="ac-status-pill"
                title={lang === 'fr' ? `${activeSummary.goalShort} · ${activeSummary.level} · Ouvrir mon tableau de bord` : `${activeSummary.goalShort} · ${activeSummary.level} · Open my dashboard`}
              >
                <span className={`ac-status-lvl ${levelBand(activeSummary.level)}`}>{activeSummary.level}</span>
                <span className="ac-status-pct">{activeSummary.pct}%</span>
              </Link>
            ) : !account.user && account.mode !== null ? (
              <Link
                to={accountPath('signIn', lang, pathname)}
                className="ac-status-pill is-guest"
                title={lang === 'fr' ? 'Mode invité : votre progression sera perdue sans connexion. Connectez-vous pour tout sauvegarder.' : 'Guest mode: your progress will be lost. Sign in to save everything.'}
              >
                <span className={`ac-status-lvl ${levelBand(saved.level)}`}>{saved.level}</span>
                <span className="ac-status-pct">{lang === 'fr' ? 'Non sauvegardé' : 'Not saved'}</span>
              </Link>
            ) : null}

          </div>
        </div>

        {/* ── Popover: By CEFR Level (A1–C2) ── */}
        {menu === 'levels' && (
          <div className="ac-popover">
            <div className="lp-wrap ac-pop-in">
              <div className="ac-pop-head">
                <strong>{c.levelMenuTitle}</strong>
                <span>{c.levelMenuSub}</span>
              </div>
              <ul className="ac-lvl-grid">
                {levelStats.map(st => (
                  <li key={st.level}>
                    <Link to={levelPath(st.level, lang)} className={`ac-lvl-card ${levelBand(st.level)}`} onClick={() => setMenu(null)}>
                      <div className="ac-lvl-card-top">
                        <span className={`ac-lvl-badge ${levelBand(st.level)}`}>{st.level}</span>
                        <strong>{tx(LEVEL_COPY[st.level].name, lang)}</strong>
                        <ArrowRightOutlined className="ac-lvl-go" aria-hidden />
                      </div>
                      <p>
                        {st.courses + st.ladder} {lang === 'fr' ? 'cours' : 'courses'} · {st.listening} {lang === 'fr' ? 'écoutes' : 'listening'} · {st.dictations} {lang === 'fr' ? 'dictées' : 'dictations'}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* ── Popover: Free Library (4 Clean Pillars + Real-life Topics) ── */}
        {menu === 'library' && (
          <div className="ac-popover">
            <div className="lp-wrap ac-pop-in">
              <div className="ac-lib-banner">
                <div>
                  <strong>{c.libraryMenuTitle}</strong>
                  <span>{lang === 'fr' ? 'Parcours, compétences et thèmes concrets (voyage, cuisine, sport, culture...)' : 'Explore paths, skills and real-life topics (travel, food, sport, culture...)'}</span>
                </div>
                <Link to={libraryPath(lang)} className="ac-lib-open-btn" onClick={() => setMenu(null)}>
                  {c.openAllLibrary} <ArrowRightOutlined />
                </Link>
              </div>

              <div className="ac-lib-themes">
                <span>{lang === 'fr' ? 'Thèmes :' : 'Topics:'}</span>
                {THEME_COLLECTIONS.slice(0, 7).map(t => (
                  <Link key={t.id} to={libraryCollectionPath(t, lang)} className="ac-theme-chip" onClick={() => setMenu(null)}>
                    {tx(t.name, lang)}
                  </Link>
                ))}
                <Link to={libraryPath(lang)} className="ac-theme-chip is-all" onClick={() => setMenu(null)}>
                  {lang === 'fr' ? `Tous (${THEME_COLLECTIONS.length})` : `All (${THEME_COLLECTIONS.length})`} →
                </Link>
              </div>

              <div className="ac-lib-cols">
                <div className="ac-lib-col is-courses">
                  <p className="ac-pop-k"><BookOutlined aria-hidden /> {c.libraryCourses}</p>
                  <div className="ac-track-grid">
                    {COURSE_TRACKS.map(track => (
                      <div key={track.id} className="ac-track-box">
                        <strong>{tx(track.title, lang)}</strong>
                        <ul>
                          {track.categories.map(catId => {
                            const cat = CATEGORIES.find(x => x.id === catId);
                            if (!cat) return null;
                            const count = COURSES.filter(x => x.category === cat.id).length;
                            const colSlug = { en: cat.slug.en, fr: cat.slug.fr };
                            return (
                              <li key={cat.id}>
                                <Link to={libraryCollectionPath({ slug: colSlug }, lang)} onClick={() => setMenu(null)}>
                                  <span>{tx(cat.name, lang)}</span>
                                  <em>{count}</em>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="ac-lib-col is-studios">
                  <p className="ac-pop-k"><CustomerServiceOutlined aria-hidden /> {c.libraryPractice}</p>
                  <ul className="ac-studio-list">
                    <li>
                      <Link to={readingPath(lang)} onClick={() => setMenu(null)}>
                        <ReadOutlined />
                        <span>
                          <strong>{c.reading}</strong>
                          <small>{readingTotal} {lang === 'fr' ? 'textes & missions · A1–C1' : 'texts & missions · A1–C1'}</small>
                        </span>
                        <ArrowRightOutlined />
                      </Link>
                    </li>
                    <li>
                      <Link to={listeningPath(lang)} onClick={() => setMenu(null)}>
                        <CustomerServiceOutlined />
                        <span>
                          <strong>{c.listening}</strong>
                          <small>{listeningTotal} {lang === 'fr' ? 'dialogues, oreille & docs · A1–C2' : 'dialogues, ear & docs · A1–C2'}</small>
                        </span>
                        <ArrowRightOutlined />
                      </Link>
                    </li>
                    <li>
                      <Link to={dictationPath(lang)} onClick={() => setMenu(null)}>
                        <EditOutlined />
                        <span>
                          <strong>{c.dictation}</strong>
                          <small>{DICTATIONS.length} {lang === 'fr' ? 'dictées · 4 formats · A1–C2' : 'dictations · 4 methods · A1–C2'}</small>
                        </span>
                        <ArrowRightOutlined />
                      </Link>
                    </li>
                    {(['grammar', 'vocabulary'] as const).map(id => (
                      <li key={id}>
                        <Link to={drillsPath(id, lang)} onClick={() => setMenu(null)}>
                          {id === 'grammar' ? <ApartmentOutlined /> : <BookOutlined />}
                          <span>
                            <strong>{tx(skillById(id).name, lang)}</strong>
                            <small>{drillsOf(id).length} {lang === 'fr' ? 'exercices interactifs · A1–C2' : 'interactive exercises · A1–C2'}</small>
                          </span>
                          <ArrowRightOutlined />
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="ac-lib-foot-links">
                    <Link to={gamesPath(lang)} className="ac-games-pill" onClick={() => setMenu(null)}>
                      <TrophyOutlined /> {c.libraryGames} ({GAMES.length}) <ArrowRightOutlined />
                    </Link>
                    {BOOKS_SAMPLE && (
                      <Link to={booksPath(lang)} className="ac-games-pill" onClick={() => setMenu(null)}>
                        <ReadOutlined /> {workspaceCopy(lang).books} <ArrowRightOutlined />
                      </Link>
                    )}
                    <Link to={practicePath(lang)} className="ac-all-link" onClick={() => setMenu(null)}>
                      {c.allPractice} →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <GlobalSearchModal lang={lang} open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
