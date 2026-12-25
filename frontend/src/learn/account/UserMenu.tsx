// Profile dropdown menu shared by SiteHeader (main navigation) and AccountButton (academy bar).
// Deliberately lightweight (no course catalog or account.css) so the landing bundle stays small.
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BarChartOutlined, BookOutlined, CrownFilled, CrownOutlined, DownOutlined, ExperimentOutlined, ExportOutlined, LoadingOutlined, LogoutOutlined, SwapOutlined, UserOutlined,
} from '@ant-design/icons';
import { habitPath, progressPath } from '../memberPaths';
import { PointsCoin, PointsPill } from '../points/PointsPill';
import { usePoints } from '../points/store';
import type { Lang } from '../types';
import { launchExamPortalWithConfirm } from './billingApi';
import { resolveUserBadge } from './identity';
import { accountPath } from './paths';
import { platformName, switchLabel, switchToPortalFromMenu } from './platforms';
import { signOut, useAccount } from './store';

const LABEL = {
  en: {
    menu: 'Account menu',
    dashboard: 'My Dashboard',
    words: 'My words',
    points: 'My points',
    profile: 'Profile',
    subscription: 'Subscription',
    examPortal: 'Exam Simulator Portal',
    examPortalTag: 'TCF',
    opening: 'Opening Exam Portal...',
    portal: (badge: string) => `${badge} portal`,
    signOut: 'Log out',
    free: 'Free',
    exam: 'Exam',
    premium: 'Premium',
  },
  fr: {
    menu: 'Menu du compte',
    dashboard: 'Mon tableau de bord',
    words: 'Mes mots',
    points: 'Mes points',
    profile: 'Profil',
    subscription: 'Abonnement',
    examPortal: 'Portail Simulateur d’examen',
    examPortalTag: 'TCF',
    opening: 'Ouverture du portail...',
    portal: (badge: string) => `Portail ${badge}`,
    signOut: 'Déconnexion',
    free: 'Gratuit',
    exam: 'Examen',
    premium: 'Premium',
  },
} as const;

export function UserMenu({ lang, variant = 'header' }: { lang: Lang; variant?: 'header' | 'academy' }) {
  const account = useAccount();
  const identity = resolveUserBadge(account, lang);
  const person = account.user ?? account.portalUser;
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [launchingPortal, setLaunchingPortal] = useState(false);
  const [switching, setSwitching] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  // The points program: website learner accounts only (not team or portal accounts).
  const pointsUser = account.user && identity && !['staff', 'portal'].includes(identity.variant) ? account.user.id : null;
  const points = usePoints(pointsUser);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!identity || !person) return null;

  const t = LABEL[lang];
  const isHeader = variant === 'header';
  const subTag = identity.variant === 'premium'
    ? t.premium
    : identity.variant === 'standard'
      ? 'Standard'
      : identity.variant === 'exam'
        ? t.exam
        : identity.variant === 'free'
          ? t.free
          : identity.badge;
  const triggerClass = isHeader
    ? `lp-user-pill is-${identity.variant}${open ? ' is-open' : ''}`
    : `ax-acct-btn is-in is-${identity.variant}${open ? ' is-open' : ''}`;

  return (
    <div className="lp-um" ref={rootRef}>
      {pointsUser && <PointsPill lang={lang} userId={pointsUser} variant={variant} />}
      <button
        type="button"
        className={triggerClass}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${identity.fullName} (${identity.badge}) — ${t.menu}`}
        title={identity.fullName}
        onClick={() => setOpen(v => !v)}
      >
        <span className={isHeader ? 'lp-user-ava' : 'ax-avatar'} aria-hidden>{identity.initial}</span>
        <span className={isHeader ? 'lp-user-name' : 'ax-acct-name'}>{identity.name}</span>
        <span className={isHeader ? 'lp-user-role' : 'ax-acct-tier'}>
          {identity.variant === 'premium' && <CrownFilled aria-hidden />}
          {identity.badge}
        </span>
        <DownOutlined className={`lp-um-caret${open ? ' is-open' : ''}`} aria-hidden />
      </button>

      {open && (
        <div className="lp-um-panel" role="menu" aria-label={t.menu}>
          <div className="lp-um-head">
            <span className={`lp-um-ava is-${identity.variant}`} aria-hidden>{identity.initial}</span>
            <div className="lp-um-id">
              <strong>{identity.fullName}</strong>
              <small>{person.email}</small>
            </div>
            <span className={`lp-um-badge is-${identity.variant}`}>{identity.badge}</span>
          </div>

          <div className="lp-um-list">
            {/* An account with a platform of its own (a student's, a teacher's, an administrator's): the way to it. */}
            {account.user && identity.external && (
              <button
                type="button"
                role="menuitem"
                className="lp-um-item is-switch"
                disabled={switching}
                onClick={async () => {
                  if (!account.user) return;
                  setSwitching(true);
                  if (!(await switchToPortalFromMenu(lang, account.user))) {
                    setSwitching(false);
                    setOpen(false);
                  }
                }}
              >
                {switching ? <LoadingOutlined aria-hidden /> : <SwapOutlined aria-hidden />}
                <span>{switchLabel(platformName(account.user.role, lang), lang)}</span>
              </button>
            )}
            {account.user && !identity.external && account.access.exam && (
              <button
                type="button"
                role="menuitem"
                className="lp-um-item is-exam"
                disabled={launchingPortal}
                onClick={async () => {
                  setLaunchingPortal(true);
                  const res = await launchExamPortalWithConfirm(lang);
                  if (!res.ok) {
                    setLaunchingPortal(false);
                    setOpen(false);
                    if (res.error) {
                      window.location.assign(`${accountPath('account', lang)}?portal_error=${encodeURIComponent(res.error)}`);
                    }
                  }
                }}
              >
                {launchingPortal ? <LoadingOutlined aria-hidden /> : <ExperimentOutlined aria-hidden />}
                <span>{launchingPortal ? t.opening : t.examPortal}</span>
                <em className="lp-um-tag is-exam">{t.examPortalTag}</em>
                <ExportOutlined style={{ opacity: 0.7, fontSize: 12 }} aria-hidden />
              </button>
            )}

            {account.user && (
              <Link
                to={progressPath(lang)}
                role="menuitem"
                className="lp-um-item"
                onClick={() => setOpen(false)}
              >
                <BarChartOutlined aria-hidden />
                <span>{t.dashboard}</span>
              </Link>
            )}
            {account.user && (
              <Link
                to={habitPath('words', lang)}
                role="menuitem"
                className="lp-um-item"
                onClick={() => setOpen(false)}
              >
                <BookOutlined aria-hidden />
                <span>{t.words}</span>
              </Link>
            )}
            {pointsUser && points?.enabled && (
              <Link
                to={habitPath('points', lang)}
                role="menuitem"
                className="lp-um-item"
                onClick={() => setOpen(false)}
              >
                <PointsCoin size={16} />
                <span>{t.points}</span>
                <em className="lp-um-tag is-points">{points.balance.toLocaleString(lang === 'fr' ? 'fr-CA' : 'en-CA')}</em>
              </Link>
            )}
            {account.user ? (
              <Link
                to={accountPath('account', lang)}
                role="menuitem"
                className="lp-um-item"
                onClick={() => setOpen(false)}
              >
                <UserOutlined aria-hidden />
                <span>{t.profile}</span>
              </Link>
            ) : (
              <a
                href={identity.href}
                role="menuitem"
                className="lp-um-item"
                onClick={() => setOpen(false)}
              >
                <UserOutlined aria-hidden />
                <span>{t.profile}</span>
              </a>
            )}

            <Link
              to={accountPath('subscription', lang)}
              role="menuitem"
              className="lp-um-item"
              onClick={() => setOpen(false)}
            >
              <CrownOutlined aria-hidden />
              <span>{t.subscription}</span>
              {/* The plan only: a staff role is already shown in the menu head. */}
              {['premium', 'standard', 'exam', 'trial', 'free'].includes(identity.variant) && (
                <em className={`lp-um-tag is-${identity.variant}`}>{subTag}</em>
              )}
            </Link>

            {/* Signed in to the portal only (no courses for this account): back to it. */}
            {identity.external && !account.user && (
              <a
                href={identity.href}
                role="menuitem"
                className="lp-um-item"
                onClick={() => setOpen(false)}
              >
                <ExportOutlined aria-hidden />
                <span>{t.portal(identity.badge)}</span>
              </a>
            )}
          </div>

          <div className="lp-um-sep" role="separator" />

          <div className="lp-um-list">
            <button
              type="button"
              role="menuitem"
              className="lp-um-item is-danger"
              onClick={() => {
                setOpen(false);
                void signOut(false);
              }}
            >
              <LogoutOutlined aria-hidden />
              <span>{t.signOut}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
