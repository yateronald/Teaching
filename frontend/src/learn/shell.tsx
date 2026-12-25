// Frame shared by every page of the learning space: the site header and
// footer, the demo form, the head tags, and small building blocks (course
// cards, breadcrumbs, the teacher call to action).
import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRightOutlined, CheckCircleFilled, ClockCircleOutlined, LockOutlined, PlayCircleFilled, RightOutlined } from '@ant-design/icons';
import SEO from '../components/SEO/SEO';
import SiteHeader from '../components/Landing/SiteHeader';
import SiteFooter from '../components/Landing/SiteFooter';
import { PATHS } from '../components/Landing/landingContent';
import { useDemoModal, usePublicPage } from '../components/Landing/publicPage';
import { CATEGORIES, imageUrl } from './categories';
import { coursePath } from './catalog';
import { AUTOSTART, resolveLearnPath } from './paths';
import { useProgress, courseDone } from './progress';
import { htmlLang } from '../locale/core';
import { tx, txSource, type CourseMeta, type Lang } from './types';
import { UI } from './ui';
import { useMounted } from './useMounted';
import { PromoProvider } from '../promo/PromoProvider';
import { PromoBar, PromoNudge } from '../promo/placements';
import type { Audience } from '../promo/model';
import { AcademyBar } from './components/AcademyBar';
import { loadAccount, isTierLocked, startAccessWatcher, useAccount } from './account/store';
import { startProgressSync } from './account/progressSync';
import { courseTier } from './access';
import { PremiumFlag, TierBadge } from './account/AccessGate';
import { closePremiumModal, getPremiumModalCtx, openPremiumModal, subscribePremiumModal, type PremiumModalContext } from './account/premiumModal';
import { PremiumModalHost } from './account/PremiumWidget';
import { VideoMark } from './video/VideoMark';
import '../components/Landing/LandingPage.css';
import './learn.css';
import { LearnerFrame } from './workspace/LearnerFrame';

export { useMounted };

interface DemoApi { openDemo: () => void; openOffer: (offer: string) => void }
const DemoCtx = createContext<DemoApi>({ openDemo: () => {}, openOffer: () => {} });
export const useDemo = () => useContext(DemoCtx);

interface ShellProps {
  lang: Lang;
  alternates: Record<Lang, string>;
  seo: { title: string; description: string; path: string; jsonLd?: object; noindex?: boolean; image?: string };
  children: React.ReactNode;
  bare?: boolean;
}

/**
 * What the monitoring space needs to know about a page of the free courses:
 * its kind, and the course (or game) it belongs to, under the same id in
 * both languages, with its title.
 */
function useLearnMeta(lang: Lang) {
  const { pathname } = useLocation();
  return useMemo(() => {
    const route = resolveLearnPath(pathname);
    const course = 'course' in route ? route.course : undefined;
    const game = route.type === 'game' ? route.game : undefined;
    const text = route.type === 'text' ? route.text : undefined;
    const col = route.type === 'library-collection' ? route.collection : undefined;
    return {
      area: 'learn' as const,
      kind: route.type,
      topic: course?.id ?? col?.id ?? game?.id ?? text?.id,
      title: course ? txSource(course.title, lang) : col ? txSource(col.name, lang) : game ? txSource(game.title, lang) : text?.title,
      category: course?.category ?? col?.categoryId ?? (route.type === 'text' || route.type === 'reading' ? 'reading' as const : undefined),
    };
  }, [pathname, lang]);
}

/**
 * Pages with exercises. The browser's own translator (Chrome on a phone set to
 * another language) must leave them alone: it reads the French as English and
 * turns "mon, ton, son" into "lun, tonne, fils". The site has its own languages.
 */
const EXERCISES = new Set<string>([
  'lesson', 'final', 'placement', 'module-assessment', 'path-assessment', 'game', 'text', 'reading-mission',
  'listening-exercise', 'ear-course', 'dialogue', 'dictation-course', 'drill', 'habit',
]);
/** For the element around an exercise: Google's class, and the HTML attribute for the other translators. */
export const KEEP_FRENCH = { className: 'notranslate', translate: 'no' } as const;

/**
 * The Premium window. A locked card clicked before the account is known waits
 * for the answer: a visitor then sees the window, and someone whose plan opens
 * the page goes to it.
 */
function PremiumWindow({ lang }: { lang: Lang }) {
  const ctx = useSyncExternalStore(subscribePremiumModal, getPremiumModalCtx, () => null);
  const account = useAccount();
  const navigate = useNavigate();
  const early = useRef<PremiumModalContext | null>(null);
  useEffect(() => {
    if (account.status === 'unknown') { early.current = ctx; return; }
    const asked = early.current;
    early.current = null;
    if (!asked || asked !== ctx || isTierLocked(account, asked.tier)) return;
    closePremiumModal();
    if (asked.to) navigate(asked.to);
  }, [ctx, account, navigate]);
  return account.status === 'unknown' ? null : <PremiumModalHost lang={lang} />;
}

export function LearnShell({ lang, alternates, seo, children, bare = false }: ShellProps) {
  const { openDemo, openExamOffer, modal } = useDemoModal();
  const mounted = useMounted();
  // Keep account + live mode SSE watcher and authenticated progress sync active.
  useEffect(() => {
    startProgressSync();
    void loadAccount();
    startAccessWatcher();
  }, []);
  const meta = useLearnMeta(lang);
  const account = useAccount();
  const member = !bare && mounted && !!account.user;
  // index.html hides a learning page on a device where someone signed in, until the
  // account is known (account/store.ts, MEMBER_HINT): shown again once the right
  // layout is on the page, before the browser paints it.
  useLayoutEffect(() => {
    if (mounted && account.status !== 'unknown') document.documentElement.classList.remove('member-wait');
  }, [mounted, account.status]);
  const content = <main id="main" {...(EXERCISES.has(meta.kind) ? KEEP_FRENCH : null)}>{children}</main>;
  usePublicPage(lang, meta);
  return (
    <PromoProvider lang={lang} area="learn">
    <DemoCtx.Provider value={{ openDemo, openOffer: openExamOffer }}>
      <div className="lp lx" lang={htmlLang(lang)}>
        <SEO lang={lang} title={seo.title} description={seo.description} path={seo.path} alternates={alternates} jsonLd={seo.jsonLd} noindex={seo.noindex} image={seo.image} />
        <a href="#main" className="lp-skip">{lang === 'fr' ? 'Aller au contenu' : 'Skip to content'}</a>
        {member ? <LearnerFrame lang={lang} alternates={alternates}>{content}</LearnerFrame> : <>
          {!bare && <PromoBar />}
          {!bare && <SiteHeader lang={lang} alternates={alternates} sectionBase={PATHS[lang]} onDemo={openDemo} />}
          {!bare && <AcademyBar lang={lang} mounted={mounted} />}
          {content}
          {!bare && <SiteFooter lang={lang} sectionBase={PATHS[lang]} onDemo={openDemo} />}
        </>}
        <PremiumWindow lang={lang} />
        {modal}
      </div>
    </DemoCtx.Provider>
    </PromoProvider>
  );
}

export function Crumbs({ items, lang }: { items: [string, string?][]; lang: Lang }) {
  return (
    <nav className="lx-crumbs" aria-label={UI[lang].breadcrumb}>
      <ol>
        {items.map(([label, to], i) => (
          <li key={i}>
            {to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}
            {i < items.length - 1 && <RightOutlined aria-hidden />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function LevelChip({ level, size = 'md' }: { level: string; size?: 'sm' | 'md' }) {
  const first = level.slice(0, 2);
  return <span className={`lx-lvl is-${first.toLowerCase()} is-${size}`}>{level}</span>;
}

export function CourseCard({ course, lang, compact = false }: { course: CourseMeta; lang: Lang; compact?: boolean }) {
  const ui = UI[lang];
  const p = useProgress();
  const mounted = useMounted();
  const account = useAccount();
  const { access } = account;
  const tier = courseTier(course.id);
  const locked = isTierLocked(account, tier);
  // A signed-in learner: nothing is said about access on a course their plan opens,
  // and « Premium » is said once, on the picture, on a course it does not.
  const member = mounted && !!account.user;
  const done = mounted ? courseDone(p, course.id, course.lessonCount) : 0;
  const passed = mounted && p.finals[course.id]?.passed;
  const cat = CATEGORIES.find(c => c.id === course.category)!;
  const title = tx(course.title, lang);
  const href = coursePath(course, lang);
  const onOpenModal = (e: React.MouseEvent) => {
    if (!locked) return;
    e.preventDefault();
    openPremiumModal({ title, tier, kind: 'course', level: course.level, to: href });
  };
  const veilLabel = tier === 'premium'
    ? (lang === 'fr' ? 'Compte Premium requis' : 'Premium account required')
    : (lang === 'fr' ? 'Compte gratuit requis' : 'Free account required');

  return (
    <article className={`crs-card${compact ? ' is-compact' : ''}${done ? ' is-started' : ''}${locked ? ' ax-locked-card' : ''}`}>
      <div className={`crs-img${locked ? ' ax-locked-media' : ''}`}>
        <img src={imageUrl(course.image, 640)} alt="" loading="lazy" decoding="async" width="640" height="360" />
        <LevelChip level={course.level} size="sm" />
        {course.popular && !done && !locked && <span className="crs-flag">{ui.popular}</span>}
        {member && locked && <PremiumFlag lang={lang} />}
        {passed && <span className="crs-flag is-done"><CheckCircleFilled /> {ui.completed}</span>}
      </div>
      <div className={`crs-body${locked ? ' ax-locked-copy' : ''}`}>
        <p className="crs-provider"><span className="crs-logo" aria-hidden>LF</span>{tx(cat.name, lang)}</p>
        <h3><Link to={href} onClick={onOpenModal} className="lx-stretch">{title}</Link></h3>
        {!compact && <p className="crs-sub">{tx(course.subtitle, lang)}</p>}
        <p className="crs-meta">
          <span>{ui.hub.levelNames[course.levels[0]]}</span>
          <span>{ui.lessons(course.lessonCount)}</span>
          <span><ClockCircleOutlined aria-hidden /> {ui.minutes(course.minutes)}</span>
          <VideoMark lang={lang} courseId={course.id} />
        </p>
        <div className="crs-foot">
          {done > 0 ? (
            <span className="crs-progress" aria-label={`${done}/${course.lessonCount}`}>
              <i><b style={{ transform: `scaleX(${done / course.lessonCount})` }} /></i>
              <small>{done}/{course.lessonCount}</small>
            </span>
          ) : member ? null : tier === 'visitor' ? (
            <span className="crs-free">{ui.free}</span>
          ) : (
            <TierBadge lang={lang} tier={tier} level={access.level} />
          )}
          {locked ? (
            <button
              type="button"
              onClick={onOpenModal}
              className={`ax-unlock-btn${tier === 'premium' ? ' is-premium' : ''}`}
              aria-label={`${veilLabel} : ${title}`}
            >
              <LockOutlined aria-hidden /> {lang === 'fr' ? 'Débloquer' : 'Unlock'}
            </button>
          ) : (
            <Link to={href} state={AUTOSTART} className="crs-start" aria-label={`${done ? ui.continue : ui.start} : ${title}`}>
              <PlayCircleFilled />{done ? ui.continue : ui.start}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

/**
 * The call to action beside the free courses. While a campaign is live (a
 * group that starts soon, an offer), that campaign is shown here, the one that
 * fits `audience` best; otherwise the invitation to a free demo class.
 */
export function TeacherCta({ lang, offer, variant = 'general', compact = false, audience = 'general' }: { lang: Lang; offer?: string; variant?: 'general' | 'writing' | 'speaking'; compact?: boolean; audience?: Audience }) {
  const { openDemo, openOffer } = useDemo();
  const c = UI[lang].cta;
  const [title, text, button] = offer ? c.exam(offer) : c[variant];
  const demo = (
    <aside className={`lx-tcta${compact ? ' is-compact' : ''}`}>
      <div className="lx-tcta-flag" aria-hidden><i /><i /><i /></div>
      <p className="lx-tcta-eyebrow">{UI[lang].end.ctaEyebrow}</p>
      <h3>{title}</h3>
      <p>{text}</p>
      <button type="button" className="lp-btn lp-btn-light" onClick={() => (offer ? openOffer(offer) : openDemo())}>{button}<ArrowRightOutlined /></button>
    </aside>
  );
  return <PromoNudge audience={audience} compact={compact} fallback={demo} />;
}
