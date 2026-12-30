import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type SyntheticEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BarChartOutlined, BookOutlined, CloseOutlined, CommentOutlined, CompassOutlined, CreditCardOutlined, CrownFilled,
  CustomerServiceOutlined, DashboardOutlined, EllipsisOutlined, FileDoneOutlined, FireFilled, GlobalOutlined, HomeOutlined,
  LeftOutlined, LineChartOutlined, LoadingOutlined, MenuOutlined, QuestionCircleOutlined, ReadOutlined, ReloadOutlined, SafetyCertificateOutlined, SearchOutlined,
  SettingOutlined, StarOutlined, SwapOutlined, TrophyOutlined, VideoCameraOutlined,
} from '@ant-design/icons';
import { BRAND_LOGO, LANDING, PATHS } from '../../components/Landing/landingContent';
import { publicAddress } from '../../locale/addresses';
import { LanguageMenu } from '../../components/Landing/LanguageMenu';
import { resolveUserBadge } from '../account/identity';
import { UserMenu } from '../account/UserMenu';
import { accountPath } from '../account/paths';
import { platformHint, platformName, switchLabel, switchToPortalFromMenu } from '../account/platforms';
import { holdsCourses, loadAccount, markWelcomeSeen, markWelcomeVoucherSeen, runningTrial, useAccount } from '../account/store';
import { OfferVoucherBand, WelcomeVoucherBand } from '../account/WelcomeVoucherBand';
import type { VoucherWindow } from '../account/WelcomeVoucherWindows';
import { trialCopy, trialDaysLeft } from '../account/trialCopy';
import { GlobalSearchModal } from '../components/AcademyBar';
import { useFeedbackPrompt } from '../feedback/usePrompt';
import { gamesPath } from '../games/meta';
import { useHabits } from '../habits/store';
import { BOOKS_SAMPLE, BOOK_PROGRESS_SLUG, bookProgressPath, booksPath, habitPath, hubPath, progressPath, resolveLearnPath } from '../paths';
import { practicePath } from '../practice/meta';
import { OPEN_SEARCH_EVENT } from '../studyPath/searchIndex';
import { useMeetingSummary } from '../meetings/store';
import { useSupportUnread } from '../support/store';
import type { Lang } from '../types';
import { workspaceCopy } from './copy';
import './workspace.css';
import './member.css';

// The one-time welcome and its guided tour: downloaded only when shown.
const WelcomeTour = lazy(() => import('../welcome/WelcomeTour'));
// The window that asks for feedback, now and then: downloaded only when shown.
const FeedbackPrompt = lazy(() => import('../feedback/FeedbackPrompt'));
// The windows of the welcome voucher of a new account: downloaded only when shown.
const WelcomeVoucherWindows = lazy(() => import('../account/WelcomeVoucherWindows'));

// Pages where the learner is at work (a lesson, a test, an exercise, a game): the line of the
// welcome voucher is left out there, and comes back on the next page.
const AT_WORK = new Set(['lesson', 'final', 'module-assessment', 'path-assessment', 'placement', 'game', 'text', 'reading-mission',
  'listening-exercise', 'ear-course', 'dialogue', 'dictation-course', 'drill']);

/** One line of the menu: where it goes, its name, its picture, and how many things wait there (in red when someone is waiting for the learner to read: `alert` says what the number counts). */
interface Entry { key: string; to: string; label: string; icon: ReactNode; count?: number; alert?: string; plan?: { name: string; kind: string } }

// Each page draws its own frame, so the menu is new after every click. On a very short
// window its list of lines scrolls: it would jump back to the top. Its place is kept here.
let railScroll = 0;

// The menu can be folded to its icons: the learner's choice, kept on this device and read
// once per visit (a new frame per page must not ask the storage again, nor flash).
const RAIL_KEY = 'lfwn-rail';
let railMini: boolean | null = null;
function readRailMini() {
  if (railMini === null) {
    try { railMini = window.localStorage.getItem(RAIL_KEY) === 'mini'; } catch { railMini = false; }
  }
  return railMini;
}

export function LearnerFrame({ lang, alternates, children }: {
  lang: Lang; alternates: Record<Lang, string>; children: ReactNode;
}) {
  const c = workspaceCopy(lang);
  const { pathname, hash } = useLocation();
  const route = resolveLearnPath(pathname);
  const habits = useHabits();
  const [search, setSearch] = useState(false);
  const [switching, setSwitching] = useState(false);
  /** The welcome window of the first visit, and its guided tour. */
  const [guide, setGuide] = useState<'welcome' | null>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const side = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = side.current?.querySelector<HTMLElement>('.ws-nav');
    if (!el) return;
    el.scrollTop = railScroll;
    // Runs while the old menu is still on the page, just before the new one is drawn.
    return () => { railScroll = el.scrollTop; };
  }, []);
  const [mini, setMini] = useState(() => typeof window !== 'undefined' && readRailMini());
  /** Folded: the name of the line under the pointer (or the keyboard), shown beside the menu. */
  const [tip, setTip] = useState<{ text: string; top: number } | null>(null);
  const toggleRail = () => {
    const next = !mini;
    railMini = next;
    try { window.localStorage.setItem(RAIL_KEY, next ? 'mini' : 'full'); } catch { /* a private window: kept for this visit only */ }
    setMini(next);
    setTip(null);
  };
  const showTip = (e: SyntheticEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-tip]');
    const text = el?.dataset.tip;
    if (!el || !text) { setTip(null); return; }
    const box = el.getBoundingClientRect();
    const top = Math.round(box.top + box.height / 2);
    setTip(now => (now && now.text === text && now.top === top ? now : { text, top }));
  };
  const account = useAccount();
  const home = hubPath(lang);
  const settings = accountPath('account', lang);
  const subscription = accountPath('subscription', lang);
  const progress = progressPath(lang);
  // Review opens on what waits: the words due today, or else the questions to try again.
  const review = habitPath(habits.dueWords || !habits.openMistakes ? 'words' : 'mistakes', lang);
  const waiting = habits.dueWords + habits.openMistakes;
  // What used to have its own line is now inside another one: the library in Courses, the level
  // test in My path and Settings. The subscription keeps a line of its own: a learner looks for the
  // plans and the prices there. So do the certificates (the user's wish, 2026-12-21): the line opens
  // the Certificates tab of Progress.
  const learn: Entry[] = [
    { key: 'home', to: home, label: c.home, icon: <HomeOutlined /> },
    { key: 'path', to: home + '#paths', label: c.path, icon: <CompassOutlined /> },
    { key: 'courses', to: home + '#courses', label: c.courses, icon: <BookOutlined /> },
    { key: 'practice', to: practicePath(lang), label: c.practice, icon: <CustomerServiceOutlined /> },
    { key: 'games', to: gamesPath(lang), label: c.games, icon: <TrophyOutlined /> },
  ];
  // The books: the library, and what the learner has read and written in them.
  const books: Entry[] = BOOKS_SAMPLE ? [
    { key: 'books', to: booksPath(lang), label: c.books, icon: <ReadOutlined /> },
    { key: 'bookProgress', to: bookProgressPath(lang), label: c.bookProgress, icon: <LineChartOutlined /> },
  ] : [];
  // The exam (TCF): practice in the four skills, and the learner's exam dashboard.
  const exam: Entry[] = [
    { key: 'examPractice', to: habitPath('examPractice', lang), label: c.examPractice, icon: <FileDoneOutlined /> },
    { key: 'examDashboard', to: habitPath('examDashboard', lang), label: c.examDashboard, icon: <DashboardOutlined /> },
  ];
  // The learner's plan (Free, Standard, Premium, Exam): under their name in the top bar, and
  // beside « Subscription » in the menu drawer, where the top bar has no room for it.
  const badge = resolveUserBadge(account, lang);
  const plan = badge && ['free', 'trial', 'standard', 'exam', 'premium'].includes(badge.variant) ? { name: badge.badge, kind: badge.variant } : undefined;
  // Meetings with our team: in red while one is live (someone waits for the learner) or while a
  // time our team suggested waits for the learner's answer, else the meetings to come.
  const meetings = useMeetingSummary(account.user?.id);
  const mine: Entry[] = [
    { key: 'review', to: review, label: c.review, icon: <ReloadOutlined />, count: waiting },
    { key: 'progress', to: progress, label: c.progress, icon: <BarChartOutlined /> },
    { key: 'certificates', to: progress + '#certificates', label: c.certificates, icon: <SafetyCertificateOutlined /> },
    { key: 'meetings', to: habitPath('meetings', lang), label: c.meetings, icon: <VideoCameraOutlined />,
      count: meetings.live || meetings.answer || meetings.upcoming,
      alert: meetings.live ? (meetings.live === 1 ? c.liveMeeting : c.liveMeetings) : meetings.answer ? (meetings.answer === 1 ? c.meetingAnswer : c.meetingAnswers) : undefined },
    { key: 'points', to: habitPath('points', lang), label: c.points, icon: <StarOutlined /> },
    { key: 'subscription', to: subscription, label: c.subscription, icon: <CreditCardOutlined />, plan },
  ];
  // Help: the tickets (the red number is the answers of the team not read yet), and the feedback page.
  const supportUnread = useSupportUnread(account.user?.id);
  const help: Entry[] = [
    { key: 'support', to: habitPath('support', lang), label: c.support, icon: <QuestionCircleOutlined />, count: supportUnread, alert: supportUnread === 1 ? c.unreadAnswer : c.unreadAnswers },
    { key: 'feedback', to: habitPath('feedback', lang), label: c.feedback, icon: <CommentOutlined /> },
  ];
  const active = (() => {
    switch (route.type) {
      case 'hub': return ['#paths', '#roadmap'].includes(hash) ? 'path' : ['#library', '#courses', '#saved'].includes(hash) ? 'courses' : 'home';
      case 'library': case 'library-collection': case 'category': case 'level': case 'course': case 'lesson': case 'final': return 'courses';
      case 'module-assessment': case 'path-assessment': case 'placement': return 'path';
      case 'game': case 'games': return 'games';
      case 'books': return route.book === BOOK_PROGRESS_SLUG[lang] ? 'bookProgress' : 'books';
      case 'account': return route.page === 'subscription' ? 'subscription' : 'settings';
      case 'progress': return hash === '#certificates' ? 'certificates' : 'progress';
      case 'habit': return ['points', 'examPractice', 'examDashboard', 'support', 'feedback', 'meetings'].includes(route.page) ? route.page
        : route.page === 'words' || route.page === 'mistakes' ? 'review' : route.page === 'emails' ? 'settings' : 'home';
      case 'none': return '';
      default: return 'practice';
    }
  })();
  // An account with a platform of its own (a student's classes, a teacher's or an administrator's tools):
  // the way to it stays in the menu. A learner has the courses only.
  const own = account.user && account.user.role !== 'learner' ? account.user : null;
  const toOwnPlatform = async () => {
    if (!own || switching) return;
    setSwitching(true);
    if (!(await switchToPortalFromMenu(lang, own))) setSwitching(false);
  };
  // The welcome to the new space, once per account (kept on the server): on a calm page only,
  // never over a lesson or a form, and a moment after the page is drawn (a new learner is
  // first taken to the three questions of habits/WelcomePage).
  const calm = route.type === 'hub' || route.type === 'progress' || route.type === 'library' || route.type === 'games'
    || (route.type === 'habit' && (route.page === 'examPractice' || route.page === 'examDashboard' || route.page === 'points'));
  const welcomeDue = !!account.welcome?.pending && calm;
  // The welcome voucher of a new account (set by an administrator in Special offers): its window
  // opens once, on a calm page, before the guided tour; closed, the offer stays in a line under
  // the top bar until it ends, and a second window says so when one day is left.
  const voucher = account.user ? account.welcomeVoucher : null;
  const [voucherWin, setVoucherWin] = useState<VoucherWindow | null>(null);
  const voucherPopup = voucher?.popup ?? null;
  // Its first page is the one a new learner lands on after the sign-up (the three questions).
  const voucherDue = !!voucherPopup && (calm || (route.type === 'habit' && route.page === 'welcome'));
  useEffect(() => {
    if (!voucherDue || !voucherPopup || guide || voucherWin) return;
    const timer = window.setTimeout(() => setVoucherWin(w => w ?? voucherPopup), 600);
    return () => window.clearTimeout(timer);
  }, [voucherDue, voucherPopup, guide, voucherWin]);
  // Used or ended while a window was open: nothing left to show.
  useEffect(() => { if (!voucher) setVoucherWin(null); }, [voucher]);
  // A voucher the team gave this learner (by name, or to a group): the same line, so that
  // whoever missed the email sees it here. One offer at a time: the welcome voucher first.
  const given = account.user && !voucher ? account.offerVoucher : null;
  const [givenWin, setGivenWin] = useState(false);
  useEffect(() => { if (!given) setGivenWin(false); }, [given]);
  const closeGiven = (gone: boolean) => {
    setGivenWin(false);
    // The server refused it at the payment (ended, used): the account says what is still true.
    if (gone) void loadAccount(true);
  };
  const redeemVoucher = () => {
    // From the welcome or the reminder: that window is seen, the summary takes its place.
    if (voucherWin === 'welcome' || voucherWin === 'last_day') void markWelcomeVoucherSeen(voucherWin);
    drawer.current?.close();
    setVoucherWin('redeem');
  };
  const closeVoucher = (gone: boolean) => {
    if (voucherWin === 'welcome' || voucherWin === 'last_day') void markWelcomeVoucherSeen(voucherWin);
    setVoucherWin(null);
    // The server refused it at the payment (ended, used): the account says what is still true.
    if (gone) void loadAccount(true);
  };
  useEffect(() => {
    if (!welcomeDue || voucherDue || voucherWin) return;
    const timer = window.setTimeout(() => setGuide(g => g ?? 'welcome'), 700);
    return () => window.clearTimeout(timer);
  }, [welcomeDue, voucherDue, voucherWin]);
  const closeGuide = () => {
    setGuide(null);
    // Seen: finished or closed, it is not shown again.
    if (account.welcome?.pending) void markWelcomeSeen();
  };
  // The window that asks for feedback: the server says whether it is time for this account, and it
  // only opens at a calm moment of a real visit (feedback/usePrompt.ts): the home of the space, a
  // course page, the library, the progress. Never in a lesson, a quiz, an exam or a form.
  const pause = route.type === 'hub' || route.type === 'progress' || route.type === 'course' || route.type === 'library'
    || route.type === 'category' || route.type === 'level' || (route.type === 'habit' && route.page === 'points');
  const ask = useFeedbackPrompt({
    userId: account.user?.id, role: account.user?.role, calm: pause, blocked: !!guide || welcomeDue || search || voucherDue || !!voucherWin || givenWin,
  });
  // While courses are sold, a learner without a paid plan sees where the plans are (with the days left of a free trial).
  const sells = account.mode === 'premium' && !holdsCourses(account.access) && !account.access.staff;
  const trial = runningTrial(account.access);
  useEffect(() => {
    const open = () => { drawer.current?.close(); setSearch(true); };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener(OPEN_SEARCH_EVENT, open);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(OPEN_SEARCH_EVENT, open);
    };
  }, []);
  useEffect(() => {
    drawer.current?.close();
    setSearch(false);
  }, [pathname, hash]);

  // Folded to its icons, except while the welcome tour points at the lines of the menu.
  const folded = mini && !guide;
  const toOwn = own ? switchLabel(platformName(own.role, lang), lang) : '';
  const item = ({ key, to, label, icon, count, alert, plan }: Entry) => (
    <Link key={key} to={to} aria-current={active === key ? 'page' : undefined} data-tour={key} data-tip={label}
      onClick={() => { drawer.current?.close(); if (pathname + hash === to) window.scrollTo(0, 0); }}>
      {icon}<span>{label}</span>{!!count && <small className={alert ? 'is-alert' : undefined} aria-label={alert ? `${count} ${alert}` : String(count)}>{count > 99 ? '99+' : count}</small>}
      {plan && <em className={`ws-plan is-${plan.kind}`}>{plan.name}</em>}
    </Link>
  );
  const rail = (
    <>
      {/* The learner's home, inside the space: the public home page (another layout, a full reload) is one click away in the account menu. */}
      <Link to={home} className="ws-logo" aria-label={c.home} onClick={() => drawer.current?.close()}><img src={BRAND_LOGO} alt="" width="42" height="42" />
        <span>Learn French<small>with Natives</small></span>
      </Link>
      <nav className="ws-nav" aria-label={c.menu}>
        <p className="ws-nav-label">{c.learnGroup}</p>
        {learn.map(item)}
        {books.length > 0 && <p className="ws-nav-label">{c.books}</p>}
        {books.map(item)}
        <p className="ws-nav-label">{c.examGroup}</p>
        {exam.map(item)}
        <p className="ws-nav-label">{c.myGroup}</p>
        {mine.map(item)}
        <p className="ws-nav-label">{c.helpGroup}</p>
        {help.map(item)}
      </nav>
      <div className="ws-side-end">
        {(own || sells) && (
          <div className="ws-side-cards">
            {own && <button type="button" className="ws-switch" onClick={toOwnPlatform} disabled={switching} data-tour="switch"
              data-tip={toOwn} title={folded ? undefined : toOwn}>
              <span className="ws-switch-ico" aria-hidden>{switching ? <LoadingOutlined /> : <SwapOutlined />}</span>
              <span className="ws-switch-text"><strong>{toOwn}</strong><small>{platformHint(own.role, lang)}</small></span>
            </button>}
            {sells && <Link to={subscription} className="ws-upgrade" data-tip={c.upgrade} onClick={() => drawer.current?.close()}>
              <CrownFilled aria-hidden /><span>{c.upgrade}{trial && <small>{trialCopy(lang).left(trialDaysLeft(trial))}</small>}</span>
            </Link>}
          </div>
        )}
        <div className="ws-nav ws-foot">
          {item({ key: 'settings', to: settings, label: c.settings, icon: <SettingOutlined /> })}
          <a className="ws-icon" href={publicAddress(PATHS[lang])} title={folded ? undefined : c.website} data-tip={c.website} aria-label={c.website}><GlobalOutlined /></a>
        </div>
      </div>
    </>
  );
  const localized = route.type === 'hub' || route.type === 'progress'
    ? { en: alternates.en + hash, fr: alternates.fr + hash } : alternates;
  return (
    <div className={`ws-frame${folded ? ' is-mini' : ''}`} data-page={route.type}>
      <aside className="ws-side" id="ws-rail" ref={side}
        onMouseOver={folded ? showTip : undefined} onMouseLeave={folded ? () => setTip(null) : undefined}
        onFocus={folded ? showTip : undefined} onBlur={folded ? () => setTip(null) : undefined}>{rail}</aside>
      {/* On the edge of the menu, at the height of the top bar: fold it to its icons, or open it again. */}
      <button type="button" className="ws-rail-toggle" onClick={toggleRail} aria-expanded={!folded} aria-controls="ws-rail"
        aria-label={folded ? c.expandMenu : c.collapseMenu} title={folded ? c.expandMenu : c.collapseMenu}><LeftOutlined aria-hidden /></button>
      {folded && tip && <span className="ws-tip" role="presentation" style={{ top: tip.top }}>{tip.text}</span>}
      <dialog className="ws-drawer" ref={drawer} aria-label={c.menu}
        onClick={e => { if (e.target === e.currentTarget) drawer.current?.close(); }}>
        <div className="ws-side">
          <button className="ws-close" aria-label={LANDING[lang].nav.close} onClick={() => drawer.current?.close()}><CloseOutlined /></button>
          {rail}
        </div>
      </dialog>
      <header className="ws-top">
        <button className="ws-hamburger" aria-label={c.menu} data-tour="menu" onClick={() => drawer.current?.showModal()}><MenuOutlined /></button>
        <button className="ws-search" aria-label={c.search} onClick={() => setSearch(true)} data-tour="search">
          <SearchOutlined /><span>{c.search}</span><kbd>Ctrl K</kbd>
        </button>
        <div className="ws-tools">
          <LanguageMenu lang={lang} alternates={localized} label={LANDING[lang].nav.language} />
          <Link to={progress + '#ld-cal-h'} className="ws-streak" title={c.streak} aria-label={c.streak + ' ' + habits.streak}>
            <FireFilled /> {habits.streak}
          </Link>
          <UserMenu lang={lang} variant="header" />
        </div>
      </header>
      {/* The welcome voucher, until it is used or ends: not while its own window is due, nor on a page where the learner is at work. */}
      {voucher && !voucherDue && voucherWin !== 'welcome' && voucherWin !== 'last_day' && !AT_WORK.has(route.type) && (
        <WelcomeVoucherBand lang={lang} voucher={voucher} onRedeem={redeemVoucher} />
      )}
      {given && !AT_WORK.has(route.type) && (
        <OfferVoucherBand lang={lang} voucher={given} onOpen={() => { drawer.current?.close(); setGivenWin(true); }} />
      )}
      {children}
      {/* On a phone: the four places used most, and the rest of the menu behind « More ». */}
      <nav className="ws-bottom" aria-label={c.menu}>
        {learn.slice(0, 4).map(item)}
        <button type="button" aria-haspopup="dialog" data-tour="more" className={learn.slice(0, 4).some(e => e.key === active) || !active ? undefined : 'is-on'}
          onClick={() => drawer.current?.showModal()}>
          <EllipsisOutlined /><span>{c.more}</span>{(waiting > 0 || supportUnread > 0 || meetings.live > 0 || meetings.answer > 0) && <i aria-hidden />}
        </button>
      </nav>
      {search && <GlobalSearchModal lang={lang} open onClose={() => setSearch(false)} />}
      {ask.open && <Suspense fallback={null}><FeedbackPrompt lang={lang} onClose={ask.close} /></Suspense>}
      {voucher && voucherWin && (
        <Suspense fallback={null}>
          <WelcomeVoucherWindows lang={lang} voucher={voucher} view={voucherWin} onRedeem={redeemVoucher} onClose={closeVoucher} />
        </Suspense>
      )}
      {given && givenWin && (
        <Suspense fallback={null}>
          <WelcomeVoucherWindows lang={lang} voucher={given} view="redeem" onRedeem={() => undefined} onClose={closeGiven} />
        </Suspense>
      )}
      {guide && account.user && (
        <Suspense fallback={null}>
          <WelcomeTour
            lang={lang}
            start={guide}
            kind={account.welcome?.kind ?? 'first'}
            name={account.user.first_name}
            staff={account.access.staff}
            ownPlatform={own ? platformName(own.role, lang) : undefined}
            onClose={closeGuide}
          />
        </Suspense>
      )}
    </div>
  );
}
