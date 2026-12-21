// The frame of the sign-in pages (sign in, sign up, forgotten password, the last
// step of a Google sign-up): one focused page, without the site's menus. On the
// left, what one account opens; on the right, the form. Pre-rendered like the
// other account pages (nothing here depends on the person).
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftOutlined, ArrowRightOutlined, BankOutlined, BookOutlined, CompassOutlined, ControlOutlined, FileDoneOutlined,
  LoadingOutlined, LockOutlined, LogoutOutlined, ScheduleOutlined, TeamOutlined,
} from '@ant-design/icons';
import { BRAND_LOGO, LANDING, PATHS } from '../../components/Landing/landingContent';
import { LanguageMenu } from '../../components/Landing/LanguageMenu';
import { TOPIC_PATHS } from '../../components/Landing/sitePages';
import { LearnShell } from '../shell';
import type { Lang } from '../types';
import { AUTH_COPY } from './authCopy';
import { ACCOUNT_COPY } from './copy';
import { accountPath, type AccountPage } from './paths';
import { learningName, platformName } from './platforms';
import './auth.css';

const TILE_ICON: Record<string, ReactNode> = {
  courses: <BookOutlined />,
  exam: <FileDoneOutlined />,
  classes: <TeamOutlined />,
};

/** The small drawing at the right of each line: the levels, the four exam skills, a class. */
function TileMark({ kind }: { kind: string }) {
  if (kind === 'courses') {
    return <span className="au-mark is-levels" aria-hidden>{['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(l => <i key={l}>{l}</i>)}</span>;
  }
  if (kind === 'exam') {
    return <span className="au-mark is-skills" aria-hidden>{['CE', 'CO', 'EE', 'EO'].map(s => <i key={s}>{s}</i>)}</span>;
  }
  return <span className="au-mark is-class" aria-hidden><i /><i /><i /><b /></span>;
}

export function AuthStage({ lang, page, title, sub, children, below, overlay, icon, tone, mood = 'signIn' }: {
  lang: Lang;
  page: AccountPage;
  title: string;
  sub?: string;
  children: ReactNode;
  /** Under the card: a note that belongs to the page (the company hint of the sign-in). */
  below?: ReactNode;
  /** A window over the whole page (the choice of platform). Outside the card, which moves when it appears. */
  overlay?: ReactNode;
  /** A notice instead of a form (a company account, too many devices): its picture, above the title. */
  icon?: ReactNode;
  tone?: 'notice' | 'warn';
  mood?: 'signIn' | 'signUp';
}) {
  const a = AUTH_COPY[lang];
  const c = ACCOUNT_COPY[lang];
  const sideTitle = mood === 'signUp' ? a.sideTitleSignUp : a.sideTitleSignIn;
  const alternates = { en: accountPath(page, 'en'), fr: accountPath(page, 'fr') };
  return (
    <LearnShell bare lang={lang} alternates={alternates}
      seo={{ title: `${title} | Learn French with Natives`, description: sub || title, path: alternates[lang], noindex: true }}>
      <div className="au" data-page={page}>
        <aside className="au-side" aria-label={a.sideEyebrow}>
          <span className="au-flag" aria-hidden />
          <span className="au-glow au-glow-1" aria-hidden />
          <span className="au-glow au-glow-2" aria-hidden />
          <Link to={PATHS[lang]} className="au-brand" aria-label="Learn French with Natives">
            <img src={BRAND_LOGO} alt="" width="42" height="42" />
            <span>Learn French<small>with Natives</small></span>
          </Link>
          <div className="au-pitch">
            <span className="au-eyebrow">{a.sideEyebrow}</span>
            {/* A long headline (the French ones) is set smaller, so it stays on two lines and the panel keeps its height. */}
            <p className={`au-side-title${sideTitle.length > 40 ? ' is-long' : ''}`}>{sideTitle}</p>
            <p className="au-side-text">{mood === 'signUp' ? a.sideTextSignUp : a.sideText}</p>
            <ul className="au-tiles">
              {a.tiles.map(tile => (
                <li key={tile.key} className={`au-tile is-${tile.key}`}>
                  <span className="au-tile-ico" aria-hidden>{TILE_ICON[tile.key]}</span>
                  <span className="au-tile-copy">
                    <strong>{tile.title}</strong><span>{tile.text}</span>
                    {tile.note && <em className="au-tile-note">{tile.note}</em>}
                    {/* The live classes are for the institute's students: the way in is the classes page of the site. */}
                    {tile.join && (
                      <Link to={TOPIC_PATHS.online[lang]} className="au-tile-join">
                        {tile.join}<ArrowRightOutlined aria-hidden />
                      </Link>
                    )}
                  </span>
                  <TileMark kind={tile.key} />
                </li>
              ))}
            </ul>
          </div>
          <p className="au-side-foot">{c.asideTrust}</p>
        </aside>

        <div className="au-main">
          <div className="au-tools">
            <LanguageMenu lang={lang} alternates={alternates} label={LANDING[lang].nav.language} />
            <Link to={PATHS[lang]} className="au-back"><ArrowLeftOutlined aria-hidden /><span>{a.back}</span></Link>
          </div>
          <div className="au-center">
            <div className={`au-card${tone ? ` is-notice is-${tone}` : ''}`} role={tone ? 'alert' : undefined}>
              {icon && <span className="au-notice-ico" aria-hidden>{icon}</span>}
              <h1 className="au-title">{title}</h1>
              {sub && <p className="au-sub">{sub}</p>}
              {children}
            </div>
            {below}
            <p className="au-secure"><LockOutlined aria-hidden /> {a.secure}</p>
          </div>
        </div>
        {overlay}
      </div>
    </LearnShell>
  );
}

/** Under the sign-in card: where a company account signs in. */
export function CompanyHint({ lang }: { lang: Lang }) {
  const a = AUTH_COPY[lang];
  return (
    <p className="au-company-hint">
      <BankOutlined aria-hidden />
      <span><strong>{a.companyHintTitle}</strong> {a.companyHint}</span>
    </p>
  );
}

const PORTAL_ICON: Record<string, ReactNode> = {
  student: <ScheduleOutlined />,
  teacher: <TeamOutlined />,
  admin: <ControlOutlined />,
  candidate: <FileDoneOutlined />,
  org_admin: <BankOutlined />,
};

/**
 * After the sign-in of an account that has two platforms: which one to open.
 * A window over the page, with two doors. There is no "close": the person is
 * signed in, so the only other way out is to sign out.
 */
export function PlatformChoice({ lang, firstName, role, error, onPortal, onLearning, onSignOut }: {
  lang: Lang;
  firstName: string;
  role: string;
  /** Why the account's own platform could not be opened (too many devices, the network). */
  error?: string;
  onPortal: () => void | Promise<unknown>;
  onLearning: () => void | Promise<unknown>;
  onSignOut: () => void;
}) {
  const a = AUTH_COPY[lang];
  const [busy, setBusy] = useState<'portal' | 'learning' | null>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    el.querySelector<HTMLButtonElement>('button')?.focus();
    // The focus stays in the window while it is open.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const items = Array.from(el.querySelectorAll<HTMLElement>('button:not([disabled])'));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = overflow; };
  }, []);
  const go = (which: 'portal' | 'learning') => async () => {
    if (busy) return;
    setBusy(which);
    try { await (which === 'portal' ? onPortal() : onLearning()); } finally { setBusy(null); }
  };
  const door = (which: 'portal' | 'learning', icon: ReactNode, name: string, text: string) => (
    <button type="button" className={`pc-door is-${which}${busy === which ? ' is-busy' : ''}`} onClick={go(which)} disabled={!!busy && busy !== which} aria-busy={busy === which}>
      <span className="pc-door-art" aria-hidden><span className="pc-door-ico">{icon}</span></span>
      <span className="pc-door-copy">
        <strong>{name}</strong>
        <span>{text}</span>
      </span>
      <span className="pc-door-go">{busy === which ? <><LoadingOutlined /> {a.choiceOpening}</> : <>{a.choiceOpen} <ArrowRightOutlined /></>}</span>
    </button>
  );
  return (
    <div className="pc-scrim">
      <div className="pc-box" role="dialog" aria-modal="true" aria-labelledby="pc-title" aria-describedby="pc-text" ref={box}>
        <span className="au-flag" aria-hidden />
        <p className="pc-hello">{a.choiceHello(firstName)}</p>
        <h2 id="pc-title">{a.choiceTitle}</h2>
        <p id="pc-text" className="pc-text">{a.choiceText}</p>
        <div className="pc-doors">
          {door('portal', PORTAL_ICON[role] ?? <FileDoneOutlined />, platformName(role, lang), a.portalText[role] ?? a.portalText.candidate)}
          {door('learning', <CompassOutlined />, learningName(lang), a.learningText)}
        </div>
        {error && <p className="pc-error" role="alert">{error}</p>}
        <button type="button" className="pc-out" onClick={onSignOut} disabled={!!busy}><LogoutOutlined aria-hidden /> {a.choiceSignOut}</button>
      </div>
    </div>
  );
}
