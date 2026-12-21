import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarOutlined, CloseOutlined, CrownOutlined, ExperimentOutlined, ExportOutlined, LogoutOutlined,
  MenuOutlined, RightOutlined, UserOutlined,
} from '@ant-design/icons';
import { BRAND_LOGO, LANDING, PATHS, type Lang } from './landingContent';
import { EXAM_SIMULATOR_PATHS } from './sitePages';
import { LanguageMenu, LanguageNotice, LanguageRow } from './LanguageMenu';
import { LEARN_HOME } from '../../learn/entry';
import { launchExamPortalWithConfirm } from '../../learn/account/billingApi';
import { UserMenu } from '../../learn/account/UserMenu';
import { resolveUserBadge } from '../../learn/account/identity';
import { accountPath } from '../../learn/account/paths';
import { freeForAllCopy, loadAccount, signOut, startAccessWatcher, useAccount } from '../../learn/account/store';

const LEARN_LABEL: Record<Lang, string> = { en: 'Free courses', fr: 'Cours gratuits' };
const LEARN_ONLINE_LABEL: Record<Lang, string> = { en: 'Online courses', fr: 'Cours en ligne' };

// Sections of the home page, in the order of the navigation.
export const SECTIONS = ['programs', 'simulator', 'pricing', 'platform', 'reviews', 'faq'] as const;

interface Props {
  lang: Lang;
  /** This page in each language, for the language switch. */
  alternates: Record<Lang, string>;
  /** Prefix of the section links: '' on the home page, the home path elsewhere. */
  sectionBase?: string;
  /** Section currently on screen (home page only). */
  active?: string;
  onDemo: () => void;
}

/** Header and mobile menu shared by every public page. */
const SiteHeader: React.FC<Props> = ({ lang, alternates, sectionBase = '', active = '', onDemo }) => {
  const c = LANDING[lang];
  const account = useAccount();
  const identity = resolveUserBadge(account, lang);
  const learnLabel = freeForAllCopy(account) ? LEARN_LABEL[lang] : LEARN_ONLINE_LABEL[lang];
  const headerRef = useRef<HTMLElement | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(72);

  useEffect(() => {
    void loadAccount();
    startAccessWatcher();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The mobile menu opens right under the header, wherever the header is.
  useEffect(() => {
    if (!menuOpen) return;
    const place = () => setMenuTop(Math.round(headerRef.current?.getBoundingClientRect().bottom ?? 72));
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [menuOpen, scrolled]);

  // Mobile menu: Escape closes it, the page behind does not scroll.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [menuOpen]);

  const demo = () => { setMenuOpen(false); onDemo(); };
  const learnActive = typeof alternates[lang] === 'string' && alternates[lang].startsWith(LEARN_HOME[lang]);
  const navItems = SECTIONS.map(id => ({ id, label: c.nav[id], href: `${sectionBase}#${id}` }));

  const mobileAccount = () => {
    if (!identity) {
      // One sign-in page for every account (learn/account/AccountPages.tsx).
      return <Link to={accountPath('signIn', lang)} className="lp-btn lp-btn-ghost" onClick={() => setMenuOpen(false)}>{c.nav.signIn}</Link>;
    }
    const person = account.user ?? account.portalUser;
    const profLabel = lang === 'fr' ? 'Profil' : 'Profile';
    const subLabel = lang === 'fr' ? 'Abonnement' : 'Subscription';
    const examLabel = lang === 'fr' ? 'Simulateur d’examen' : 'Exam Simulator';
    const portalLabel = lang === 'fr' ? `Portail ${identity.badge}` : `${identity.badge} portal`;
    const signOutLabel = lang === 'fr' ? 'Déconnexion' : 'Log out';
    return (
      <div className="lp-mobile-account">
        <div className="lp-mobile-account-head">
          <span className={`lp-user-ava is-${identity.variant}`} aria-hidden>{identity.initial}</span>
          <div className="lp-mobile-account-id">
            <strong>{identity.fullName}</strong>
            {person?.email && <small>{person.email}</small>}
          </div>
          <span className={`lp-user-role is-${identity.variant}`}>{identity.badge}</span>
        </div>
        <div className="lp-mobile-account-actions">
          {account.user && !identity.external && account.access.exam && (
            <button
              type="button"
              className="lp-btn lp-btn-primary"
              style={{ gridColumn: '1 / -1' }}
              onClick={async () => {
                const res = await launchExamPortalWithConfirm(lang);
                if (!res.ok && !res.cancelled && res.error) {
                  setMenuOpen(false);
                  window.location.assign(`${accountPath('account', lang)}?portal_error=${encodeURIComponent(res.error)}`);
                }
              }}
            >
              <ExperimentOutlined aria-hidden /> {examLabel}
            </button>
          )}
          {account.user ? (
            <Link to={accountPath('account', lang)} className="lp-btn lp-btn-ghost" onClick={() => setMenuOpen(false)}>
              <UserOutlined aria-hidden /> {profLabel}
            </Link>
          ) : (
            <a href={identity.href} className="lp-btn lp-btn-ghost" onClick={() => setMenuOpen(false)}>
              <UserOutlined aria-hidden /> {profLabel}
            </a>
          )}
          <Link to={accountPath('subscription', lang)} className="lp-btn lp-btn-ghost" onClick={() => setMenuOpen(false)}>
            <CrownOutlined aria-hidden /> {subLabel}
          </Link>
          {identity.external && (
            <a href={identity.href} className="lp-btn lp-btn-ghost" onClick={() => setMenuOpen(false)}>
              <ExportOutlined aria-hidden /> {portalLabel}
            </a>
          )}
          <button
            type="button"
            className="lp-btn lp-btn-ghost lp-mobile-signout"
            onClick={() => {
              setMenuOpen(false);
              void signOut(false);
            }}
          >
            <LogoutOutlined aria-hidden /> {signOutLabel}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      <LanguageNotice lang={lang} />
      <header ref={headerRef} className={`lp-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-open' : ''}`}>
        <div className="lp-wrap lp-header-row">
          <Link to={PATHS[lang]} className="lp-brand" aria-label="Learn French with Natives">
            <img src={BRAND_LOGO} alt="" width="40" height="40" />
            <span><strong>Learn French</strong><em>with Natives</em></span>
          </Link>
          <nav className="lp-nav" aria-label={lang === 'fr' ? 'Navigation principale' : 'Main menu'}>
            {navItems.map(n => (
              n.id === 'simulator'
                ? (
                    <Link
                      key={n.id}
                      to={EXAM_SIMULATOR_PATHS[lang]}
                      className={active === 'simulator' ? 'is-active' : ''}
                    >
                      {n.label}
                    </Link>
                  )
                : <a key={n.id} href={n.href} className={active === n.id ? 'is-active' : ''}>{n.label}</a>
            ))}
            <Link to={LEARN_HOME[lang]} className={`lp-nav-learn${learnActive ? ' is-active' : ''}`}>{learnLabel}</Link>
          </nav>
          <div className="lp-header-end">
            <LanguageMenu lang={lang} alternates={alternates} label={c.nav.language} />
            {identity ? <UserMenu lang={lang} variant="header" /> : <Link to={accountPath('signIn', lang)} className="lp-signin">{c.nav.signIn}</Link>}
            <button type="button" className="lp-btn lp-btn-demo lp-btn-sm" onClick={demo} aria-label={c.nav.demo}>
              <CalendarOutlined aria-hidden />
              <span className="lp-demo-full">{c.nav.demo}</span>
              <span className="lp-demo-short">{c.nav.demoShort}</span>
            </button>
            <button type="button" className="lp-burger" onClick={() => setMenuOpen(o => !o)} aria-expanded={menuOpen} aria-controls="lp-mobile-menu" aria-label={menuOpen ? c.nav.close : c.nav.menu}>
              {menuOpen ? <CloseOutlined /> : <MenuOutlined />}
            </button>
          </div>
        </div>
      </header>

      <div id="lp-mobile-menu" className="lp-mobile" hidden={!menuOpen} style={{ '--lp-menu-top': `${menuTop}px` } as React.CSSProperties}>
        <nav aria-label={lang === 'fr' ? 'Menu mobile' : 'Mobile menu'}>
          {navItems.map(n => (
            n.id === 'simulator'
              ? (
                  <Link key={n.id} to={EXAM_SIMULATOR_PATHS[lang]} onClick={() => setMenuOpen(false)}>
                    {n.label}<RightOutlined />
                  </Link>
                )
              : <a key={n.id} href={n.href} onClick={() => setMenuOpen(false)}>{n.label}<RightOutlined /></a>
          ))}
          <Link to={LEARN_HOME[lang]} onClick={() => setMenuOpen(false)} className="lp-mobile-learn">{learnLabel}<RightOutlined /></Link>
        </nav>
        <div className="lp-mobile-foot">
          <LanguageRow lang={lang} alternates={alternates} label={c.nav.language} />
          {mobileAccount()}
          <button type="button" className="lp-btn lp-btn-demo" onClick={demo}><CalendarOutlined aria-hidden /> {c.nav.demo}</button>
        </div>
      </div>
    </>
  );
};

export default SiteHeader;
