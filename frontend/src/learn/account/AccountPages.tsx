// The account pages of the website: sign in, sign up (with the email code),
// forgotten password, the last step of a Google sign-up, and "My account".
// Pre-rendered as empty forms (never indexed); what depends on the person
// appears once the page runs in the browser.
import { dateTag } from '../../locale/core';
import { deviceText } from '../../utils/devices';
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRightOutlined, BankOutlined, CalendarOutlined, CheckCircleFilled, CompassOutlined,
  CrownFilled, DesktopOutlined, DownOutlined, ExperimentOutlined, EyeInvisibleOutlined,
  EyeOutlined, InfoCircleOutlined, LaptopOutlined, LoadingOutlined, LockOutlined,
  LogoutOutlined, MailOutlined, MobileOutlined,
  SafetyCertificateOutlined, SwapOutlined, UpOutlined, UserOutlined, WhatsAppOutlined,
} from '@ant-design/icons';
import { LearnShell, useMounted } from '../shell';
import { habitPath, hubPath, placementPath } from '../paths';
import { tx, type Lang } from '../types';
import { apiUrl, siteApi, type ApiError } from './api';
import { AUTH_COPY } from './authCopy';
import { AuthStage, CompanyHint, PlatformChoice } from './AuthStage';
import { launchExamPortalWithConfirm } from './billingApi';
import { ACCOUNT_COPY, errorText } from './copy';
import { countries, guessCountry } from './countries';
import { GoogleButton, GoogleMark } from './GoogleButton';
import { portalDashboardForRole, resolveUserBadge } from './identity';
import { accountPath, safeNext, type AccountPage } from './paths';
import { combinedEnd, missingHalf } from './planRules';
import {
  hasPortalToken, heldPortalToken, platformName, portalSessionFor, safePortalNext, storePortalToken, switchToPortal,
  type Platform, type PortalGrant,
} from './platforms';
import {
  countryFlag, FRENCH_LEVEL_OPTIONS, phoneRule, splitWhatsAppNumber, validateWhatsAppInput,
  type FrenchLevelValue,
} from './phone';
import SubscriptionPage from './SubscriptionPage';
import { currentPlan, holdsCourses, loadAccount, runningTrial, setAccount, signedIn, signOut, useAccount, type SiteAccess, type SiteUser, type WelcomeState } from './store';
import { trialCopy, trialDaysLeft } from './trialCopy';
import './account.css';
import { PathPickerDialog } from '../components/PathPicker';
import { useStudyPath } from '../studyPath/activityStore';
import { goalById } from '../studyPath/copy';
import { PageHead } from '../workspace/Page';
import { workspaceCopy } from '../workspace/copy';

import { CONTACT_EMAIL } from '../../components/Landing/landingContent';
import { LEGAL_PATHS } from '../../legal/paths';

const TERMS_URL = (import.meta.env.VITE_TERMS_URL as string | undefined) || '';
const PRIVACY_URL = (import.meta.env.VITE_PRIVACY_URL as string | undefined) || '';

type Copy = (typeof ACCOUNT_COPY)['en'];
const asError = (e: unknown) => e as ApiError;

/** The query string, read in the browser only (the pre-rendered page has none). */
function useQuery() {
  const { search } = useLocation();
  const mounted = useMounted();
  return useMemo(() => new URLSearchParams(mounted ? search : ''), [search, mounted]);
}

// ── Building blocks ──

/**
 * The frame of the account pages a signed-out person sees: the focused sign-in
 * layout (AuthStage). `aside` is kept for the pages that name it; the layout
 * decides its own picture side.
 */
function Frame({ lang, page, title, sub, children, below, overlay, icon, tone }: {
  lang: Lang; page: AccountPage; title: string; sub?: string; children: ReactNode; aside?: boolean;
  below?: ReactNode; overlay?: ReactNode; icon?: ReactNode; tone?: 'notice' | 'warn';
}) {
  return (
    <AuthStage lang={lang} page={page} title={title} sub={sub} below={below} overlay={overlay} icon={icon} tone={tone}
      mood={page === 'signUp' || page === 'complete' ? 'signUp' : 'signIn'}>
      {children}
    </AuthStage>
  );
}

function AuthTabs({ lang, active, next }: { lang: Lang; active: 'signIn' | 'signUp'; next: string }) {
  const c = ACCOUNT_COPY[lang];
  return (
    <div className="ax-tabs" role="tablist" aria-label={c.signIn}>
      <Link
        to={accountPath('signIn', lang, next)}
        role="tab"
        aria-selected={active === 'signIn'}
        className={`ax-tab${active === 'signIn' ? ' is-active' : ''}`}
      >
        {c.tabSignIn}
      </Link>
      <Link
        to={accountPath('signUp', lang, next)}
        role="tab"
        aria-selected={active === 'signUp'}
        className={`ax-tab${active === 'signUp' ? ' is-active' : ''}`}
      >
        {c.tabSignUp}
      </Link>
    </div>
  );
}

function Field({ label, children, hint, right }: { label: string; children: ReactNode; hint?: string; right?: ReactNode }) {
  return (
    <label className="ax-field">
      <span className="ax-field-top">
        <span>{label}</span>
        {right}
      </span>
      {children}
      {hint && <small className="ax-hint">{hint}</small>}
    </label>
  );
}

function PasswordInput({ c, value, onChange, autoComplete, id, autoFocus }: { c: Copy; value: string; onChange: (v: string) => void; autoComplete: string; id?: string; autoFocus?: boolean }) {
  const [show, setShow] = useState(false);
  return (
    <span className="ax-pass">
      <input id={id} type={show ? 'text' : 'password'} value={value} onChange={e => onChange(e.target.value)} autoComplete={autoComplete} autoFocus={autoFocus} required maxLength={128} />
      <button type="button" onClick={() => setShow(s => !s)} aria-label={show ? c.hidePassword : c.showPassword} title={show ? c.hidePassword : c.showPassword}>
        {show ? <EyeInvisibleOutlined /> : <EyeOutlined />}
      </button>
    </span>
  );
}

function PasswordStrengthMeter({ password, c }: { password: string; c: Copy }) {
  if (!password) return null;
  const repeated = /^(.)\1+$/.test(password);
  const categories = [/[a-z]/.test(password), /[A-Z]/.test(password), /\d/.test(password), /[^A-Za-z0-9]/.test(password)].filter(Boolean).length;
  const score = password.length < 10 || repeated ? 1 : (password.length >= 13 || categories >= 3) ? 3 : 2;
  const label = score === 1 ? c.pwWeak : score === 2 ? c.pwFair : c.pwStrong;
  return (
    <div className={`ax-pw-meter is-s${score}`} aria-live="polite">
      <div className="ax-pw-bars" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <small>{label}</small>
    </div>
  );
}

function WhatsAppInput({
  lang, c, country, value, onChange, required = true,
}: {
  lang: Lang;
  c: Copy;
  country: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  const [touched, setTouched] = useState(false);
  const rule = phoneRule(country);
  const check = validateWhatsAppInput(value, country);
  const hasVal = value.trim().length > 0;
  const showState = hasVal && (touched || check.ok || value.trim().length >= (rule?.min ?? 8));

  let tone: '' | 'is-ok' | 'is-err' = '';
  let message = rule ? c.whatsappHint(rule.dial, rule.ex) : c.whatsappSelectCountryFirst;

  if (!country) {
    tone = hasVal ? 'is-err' : '';
    message = c.whatsappSelectCountryFirst;
  } else if (showState && check.ok) {
    tone = 'is-ok';
    message = c.whatsappValid(check.e164);
  } else if (showState && !check.ok) {
    tone = 'is-err';
    message = check.problem === 'country_mismatch'
      ? c.whatsappMismatch(check.dial)
      : c.whatsappInvalid(check.dial, check.ex);
  }

  return (
    <label className="ax-field">
      <span className="ax-field-top">
        <span>{c.whatsappLabel}</span>
        <span className="ax-wa-badge">
          <WhatsAppOutlined aria-hidden /> {c.whatsappBadge}
        </span>
      </span>
      <span className={`ax-wa-wrap${tone ? ` ${tone}` : ''}`}>
        <span className="ax-wa-prefix" aria-label={rule ? `${country} ${rule.dial}` : c.chooseCountry}>
          <span className="ax-wa-flag" aria-hidden>{country ? countryFlag(country) : '🌍'}</span>
          <strong>{rule ? rule.dial : '+--'}</strong>
        </span>
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          value={value}
          onChange={e => onChange(e.target.value)}
          onBlur={() => setTouched(true)}
          placeholder={rule ? rule.ex : (lang === 'fr' ? 'Choisissez votre pays' : 'Select country first')}
          required={required}
          maxLength={24}
        />
        {check.ok && <CheckCircleFilled className="ax-wa-ok-ico" aria-hidden />}
      </span>
      <small className={`ax-hint${tone === 'is-ok' ? ' is-ok' : tone === 'is-err' ? ' is-err' : ''}`}>{message}</small>
    </label>
  );
}

function FrenchLevelPicker({
  lang, c, value, onChange,
}: {
  lang: Lang;
  c: Copy;
  value: string;
  onChange: (v: FrenchLevelValue) => void;
}) {
  const active = FRENCH_LEVEL_OPTIONS.find(o => o.value === value) || null;
  return (
    <div className="ax-field" role="group" aria-labelledby="ax-level-lbl">
      <span id="ax-level-lbl" className="ax-field-top">
        <span>{c.frenchLevelLabel}</span>
      </span>
      <div className="ax-lvl-grid">
        {FRENCH_LEVEL_OPTIONS.map(opt => {
          const selected = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              className={`ax-lvl-btn${selected ? ' is-selected' : ''}`}
              aria-pressed={selected}
              onClick={() => onChange(opt.value)}
            >
              <b>{opt.badge}</b>
              {opt.value === 'beginner' && <span>{opt.label[lang]}</span>}
            </button>
          );
        })}
      </div>
      <small className="ax-hint">{active ? `${active.label[lang]} — ${active.desc[lang]}` : c.frenchLevelHint}</small>
    </div>
  );
}

function ErrorLine({ text }: { text: string }) {
  return text ? <p className="ax-error" role="alert">{text}</p> : null;
}

function ExistingAccountAlert({ lang, next, email }: { lang: Lang; next: string; email: string }) {
  const c = ACCOUNT_COPY[lang];
  return (
    <div className="ax-exists" role="alert">
      <p className="ax-exists-t">{c.emailExistsTitle}</p>
      <p className="ax-exists-p">{c.emailExistsText}</p>
      <div className="ax-exists-links">
        <Link to={accountPath('signIn', lang, next)} state={{ email }} className="lp-btn lp-btn-primary">{c.signIn}</Link>
        <Link to={accountPath('forgot', lang)} state={{ email }} className="lp-btn lp-btn-ghost">{c.forgot}</Link>
      </div>
    </div>
  );
}

function CountrySelect({ lang, c, value, onChange }: { lang: Lang; c: Copy; value: string; onChange: (v: string) => void }) {
  const list = countries(lang);
  return (
    <select value={value} onChange={e => onChange(e.target.value)} required>
      <option value="">{c.chooseCountry}</option>
      {list.map(o => <option key={o.code} value={o.code}>{o.name}</option>)}
    </select>
  );
}

function TermsLine({ c, lang }: { c: Copy; lang: Lang }) {
  const parts = c.terms(TERMS_URL || LEGAL_PATHS.terms[lang], PRIVACY_URL || LEGAL_PATHS.privacy[lang]);
  return (
    <>
      {parts.map((p, i) => (typeof p === 'string' ? <span key={i}>{p}</span>
        : p[1] ? <a key={i} href={p[1]} target="_blank" rel="noopener noreferrer">{p[0]}</a> : <span key={i}>{p[0]}</span>))}
    </>
  );
}

/** A return address persisted across email link / OTP / Google redirects when heading into checkout. */
const POST_AUTH_NEXT_KEY = 'lfwn_post_auth_next';
const POST_AUTH_NEXT_TTL_MS = 30 * 60 * 1000;

function savePostAuthNext(nextPath: string) {
  if (typeof window === 'undefined' || !nextPath.includes('checkout=1')) return;
  try {
    window.sessionStorage.setItem(POST_AUTH_NEXT_KEY, JSON.stringify({ next: nextPath, ts: Date.now() }));
  } catch { /* ignore */ }
}

function readPostAuthNext(lang: Lang): string {
  if (typeof window === 'undefined') return '';
  try {
    const raw = window.sessionStorage.getItem(POST_AUTH_NEXT_KEY);
    if (!raw) return '';
    const parsed = JSON.parse(raw) as { next?: string; ts?: number };
    if (!parsed?.next || typeof parsed.ts !== 'number' || Date.now() - parsed.ts > POST_AUTH_NEXT_TTL_MS) {
      window.sessionStorage.removeItem(POST_AUTH_NEXT_KEY);
      return '';
    }
    const safe = safeNext(parsed.next, lang);
    return safe.includes('checkout=1') ? safe : '';
  } catch {
    return '';
  }
}

function clearPostAuthNext() {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(POST_AUTH_NEXT_KEY);
  } catch { /* ignore */ }
}

/**
 * What a person ticked on the sign-up page before leaving for Google: it is only written
 * once the terms are accepted, and the last step of the Google sign-up finds it ticked.
 * The server still asks for the terms when the account is made.
 */
const SIGNUP_CONSENT_KEY = 'lfwn_signup_consent';

function saveSignupConsent(marketing: boolean) {
  try {
    window.sessionStorage.setItem(SIGNUP_CONSENT_KEY, JSON.stringify({ marketing, ts: Date.now() }));
  } catch { /* ignore */ }
}

function readSignupConsent(): { marketing: boolean } | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(SIGNUP_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { marketing?: boolean; ts?: number };
    if (typeof parsed?.ts !== 'number' || Date.now() - parsed.ts > POST_AUTH_NEXT_TTL_MS) {
      window.sessionStorage.removeItem(SIGNUP_CONSENT_KEY);
      return null;
    }
    return { marketing: parsed.marketing === true };
  } catch {
    return null;
  }
}

function clearSignupConsent() {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(SIGNUP_CONSENT_KEY);
  } catch { /* ignore */ }
}

/** Where to go after signing in: the page the person came from, else stored checkout intent, else My account. */
function useNext(lang: Lang) {
  const q = useQuery();
  const raw = q.get('next');
  return useMemo(() => {
    if (raw) {
      const safe = safeNext(raw, lang);
      if (safe.includes('checkout=1')) savePostAuthNext(safe);
      return safe;
    }
    return readPostAuthNext(lang) || accountPath('account', lang);
  }, [raw, lang]);
}

function CheckoutIntentBanner({ lang, next }: { lang: Lang; next: string }) {
  const qs = next.includes('?') ? next.split('?')[1] : '';
  const p = useMemo(() => new URLSearchParams(qs), [qs]);
  if (p.get('checkout') !== '1') return null;

  const plan = p.get('plan') === 'standard' ? 'standard' : p.get('plan') === 'exam' ? 'exam' : 'premium';
  const period = p.get('period');
  const planName = lang === 'fr'
    ? ({ standard: 'Standard', exam: 'Simulateur d’examen', premium: 'Premium' }[plan])
    : ({ standard: 'Standard', exam: 'Exam Simulator', premium: 'Premium' }[plan]);
  const periodLabel = lang === 'fr'
    ? ({ monthly: '1 mois', quarterly: '3 mois', semiannual: '6 mois', yearly: '12 mois' }[period || 'monthly'] || '1 mois')
    : ({ monthly: '1 month', quarterly: '3 months', semiannual: '6 months', yearly: '12 months' }[period || 'monthly'] || '1 month');

  return (
    <div className={`ax-next-banner is-${plan}`} role="status">
      <LockOutlined className="ax-next-ico" aria-hidden />
      <div className="ax-next-copy">
        <strong>
          {lang === 'fr'
            ? `Finalisation pour : ${planName} · ${periodLabel}`
            : `Continuing to checkout: ${planName} · ${periodLabel}`}
        </strong>
        <span>
          {lang === 'fr'
            ? 'Le paiement sécurisé s’ouvrira automatiquement juste après cette étape.'
            : 'Secure checkout will open automatically as soon as this step is done.'}
        </span>
      </div>
    </div>
  );
}

// ── Sign in ──
// The one sign-in of the website, for every account. The server says what the
// account opens (`platforms`): the courses, its own platform, or both. With
// both, the person chooses. A company account is sent to its company's own page.

interface SignInAnswer {
  user: SiteUser | null;
  access: SiteAccess;
  welcome?: WelcomeState | null;
  next?: string;
  platforms?: Platform[];
  portal?: PortalGrant;
  /** The password is 90 days old (or was set by our team): a new one first, no session yet. */
  password_renewal?: PasswordRenewal;
}

interface PasswordRenewal { handle: string; reason: 'expired' | 'reset'; minutes: number }

const isAccountHome = (path: string) => path === accountPath('account', 'en') || path === accountPath('account', 'fr');

export function SignInPage({ lang }: { lang: Lang }) {
  const c = ACCOUNT_COPY[lang];
  const a = AUTH_COPY[lang];
  const q = useQuery();
  const navigate = useNavigate();
  const account = useAccount();
  const next = useNext(lang);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  /** A company account signed in here: it is told where its own sign-in page is. */
  const [company, setCompany] = useState<{ manager: boolean } | null>(null);
  /** The account is open on as many devices as it may be. */
  const [devices, setDevices] = useState<{ limit: number; canTakeOver: boolean } | null>(null);
  /** Two platforms: which one to open. */
  const [choice, setChoice] = useState<{ id: number; role: string; name: string } | null>(null);
  const [choiceError, setChoiceError] = useState('');
  /** A password to renew before the courses open. */
  const [renewal, setRenewal] = useState<PasswordRenewal | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const linking = q.get('link') === 'google';
  useTypedEmail(setEmail);
  // A page of the account's own platform to return to (its sign-in there has ended), or the wish to open it.
  const portalNext = safePortalNext(q.get('next'));
  const wantsPortal = !!portalNext || q.get('switch') === 'portal';
  // A page of the courses named by the link that led here.
  const namedNext = !!q.get('next') && !portalNext;
  // This page has already sent the person somewhere, or is asking where: the rule for someone already signed in stays out.
  const settled = useRef(false);

  /** In the courses: the page that was asked for, else the learner's home (the exam pages on an exam-only plan). */
  const learningTarget = useCallback(
    (plan?: string) => (!isAccountHome(next) ? next : plan === 'exam' ? habitPath('examPractice', lang) : hubPath(lang)),
    [next, lang],
  );

  useEffect(() => {
    const e = q.get('error');
    if (e) setError(errorText(lang, { code: e }));
    if (linking && q.get('email')) setEmail(q.get('email') || '');
  }, [q, lang, linking]);

  // Already signed in on this device.
  useEffect(() => {
    if (settled.current || linking || account.status !== 'ready') return;
    const user = account.user;
    if (!user) {
      // An account without the courses, signed in to its own platform: back there.
      if (account.portalUser && hasPortalToken()) {
        settled.current = true;
        window.location.replace(portalNext || portalDashboardForRole(account.portalUser.role));
      }
      return;
    }
    if (user.role === 'learner') {
      settled.current = true;
      navigate(learningTarget(account.access.plan), { replace: true });
      return;
    }
    // An account with two platforms.
    let alive = true;
    void portalSessionFor(user.id).then(live => {
      if (!alive || settled.current) return;
      if (wantsPortal) {
        // Without a sign-in for its own platform on this device, the form stays: the password opens it again.
        if (live) {
          settled.current = true;
          window.location.replace(portalNext || portalDashboardForRole(user.role));
        } else {
          setEmail(user.email);
        }
        return;
      }
      settled.current = true;
      if (namedNext) navigate(next, { replace: true });
      else setChoice({ id: user.id, role: user.role, name: user.first_name });
    });
    return () => { alive = false; };
  }, [account.status, account.user, account.portalUser, account.access.plan, linking, wantsPortal, portalNext, namedNext, next, navigate, learningTarget]);

  const submit = async (ev: FormEvent | null, signOutOthers = false) => {
    ev?.preventDefault();
    setBusy(true);
    setError('');
    try {
      if (linking) {
        const data = await siteApi<{ user: SiteUser; access: SiteAccess; next?: string }>('/site-auth/google/link', { body: { password } });
        settled.current = true;
        signedIn(data);
        clearPostAuthNext();
        navigate(data.next ? safeNext(data.next, lang) : next, { replace: true });
        return;
      }
      const held = heldPortalToken();
      const data = await siteApi<SignInAnswer>('/site-auth/login', {
        body: { email, password, ...(signOutOthers ? { sign_out_others: true } : {}), ...(held ? { previous_token: held } : {}) },
      });
      if (data.password_renewal?.handle) {
        setDevices(null);
        setPassword('');
        setNewPassword('');
        setRenewal(data.password_renewal);
        setBusy(false);
        return;
      }
      settled.current = true;
      clearPostAuthNext();
      setDevices(null);
      const grant = data.portal?.token ? data.portal : null;
      storePortalToken(grant ? grant.token : null);
      if (data.user) signedIn({ ...data, user: data.user });
      const platforms = data.platforms ?? ['learning'];
      // A learner: straight to the courses.
      if (!grant || !platforms.includes('portal')) {
        navigate(learningTarget(data.access?.plan), { replace: true });
        return;
      }
      const home = safePortalNext(grant.home) || '/app';
      // An account without the courses, or with a password to change first: its own platform.
      if (!data.user || !platforms.includes('learning')) {
        window.location.assign(grant.force_password_change ? home : portalNext || home);
        return;
      }
      if (wantsPortal) {
        window.location.assign(portalNext || home);
        return;
      }
      if (namedNext) {
        navigate(next, { replace: true });
        return;
      }
      setBusy(false);
      setPassword('');
      setChoice({ id: data.user.id, role: grant.role, name: data.user.first_name });
    } catch (e) {
      const err = asError(e);
      if (err.code === 'COMPANY_LINK_REQUIRED') {
        setCompany({ manager: err.manager === true });
        setPassword('');
      } else if (err.code === 'SESSION_LIMIT' || err.code === 'SESSION_TAKEOVER_BLOCKED') {
        setDevices({ limit: Number(err.limit) || 2, canTakeOver: err.code === 'SESSION_LIMIT' && err.can_sign_out_others === true });
      } else {
        setDevices(null);
        setError(errorText(lang, err));
      }
      setBusy(false);
    }
  };

  const renew = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!renewal) return;
    setBusy(true);
    setError('');
    try {
      const data = await siteApi<SignInAnswer>('/site-auth/password/renew', { body: { handle: renewal.handle, password: newPassword } });
      settled.current = true;
      clearPostAuthNext();
      storePortalToken(null);
      if (data.user) signedIn({ ...data, user: data.user });
      navigate(learningTarget(data.access?.plan), { replace: true });
    } catch (e) {
      const err = asError(e);
      // The step has ended (too late, too many tries): back to the sign-in form.
      if (err.code === 'RENEWAL_EXPIRED') {
        setRenewal(null);
        setNewPassword('');
      }
      setError(errorText(lang, err));
      setBusy(false);
    }
  };

  if (renewal) {
    return (
      <Frame lang={lang} page="signIn" icon={<LockOutlined />} title={a.renewTitle} sub={renewal.reason === 'reset' ? a.renewReset : a.renewExpired}>
        <form className="ax-form" onSubmit={renew}>
          {/* For password managers: the account whose password changes. */}
          <input type="email" value={email} autoComplete="username" readOnly hidden />
          <Field label={c.newPassword} hint={c.passwordHint}>
            <PasswordInput c={c} value={newPassword} onChange={setNewPassword} autoComplete="new-password" />
            <PasswordStrengthMeter password={newPassword} c={c} />
          </Field>
          <ErrorLine text={error} />
          <button type="submit" className="lp-btn lp-btn-primary ax-submit" disabled={busy || !newPassword}>
            {busy ? <LoadingOutlined /> : <LockOutlined />}{a.renewSubmit}
          </button>
          <p className="ax-hint">{a.renewNote(renewal.minutes)}</p>
        </form>
        <div className="ax-links">
          <button type="button" className="ax-inline-link" onClick={() => { setRenewal(null); setNewPassword(''); setError(''); }}>{a.renewBack}</button>
        </div>
      </Frame>
    );
  }
  if (company) {
    return (
      <Frame lang={lang} page="signIn" tone="notice" icon={<BankOutlined />} title={a.companyTitle} sub={company.manager ? a.companyManager : a.companyText}>
        <div className="au-notice-actions">
          <button type="button" className="lp-btn lp-btn-ghost" onClick={() => setCompany(null)}>{a.companyBack}</button>
        </div>
      </Frame>
    );
  }
  if (devices) {
    return (
      <Frame lang={lang} page="signIn" tone="warn" icon={<DesktopOutlined />} title={a.devicesTitle} sub={devices.canTakeOver ? a.devicesText(devices.limit) : a.devicesBlocked}>
        <div className="au-notice-actions">
          {devices.canTakeOver && (
            <button type="button" className="lp-btn lp-btn-primary" disabled={busy} onClick={() => void submit(null, true)}>
              {busy && <LoadingOutlined />}{a.devicesTakeOver}
            </button>
          )}
          <button type="button" className="lp-btn lp-btn-ghost" disabled={busy} onClick={() => { setDevices(null); setPassword(''); }}>{a.devicesCancel}</button>
        </div>
      </Frame>
    );
  }

  // Signed in already, and asked to open the account's own platform: the password, nothing else.
  const again = wantsPortal && !linking && !!account.user && account.user.role !== 'learner';
  const plain = !linking && !again;
  const title = linking ? c.linkGoogleTitle : again && account.user ? a.againTitle(platformName(account.user.role, lang)) : a.title;
  const sub = linking ? c.linkGoogleText(email) : again ? a.againSub : a.sub;
  return (
    <Frame lang={lang} page="signIn" title={title} sub={sub} below={plain ? <CompanyHint lang={lang} /> : undefined}
      overlay={choice && (
        <PlatformChoice
          lang={lang}
          firstName={choice.name}
          role={choice.role}
          error={choiceError}
          onPortal={async () => {
            setChoiceError('');
            const res = await switchToPortal(lang, choice);
            // The page is leaving: the door stays "opening" until it has.
            if (res.ok) await new Promise(() => {});
            else if (res.error) setChoiceError(res.error);
          }}
          onLearning={() => navigate(learningTarget(account.access.plan), { replace: true })}
          onSignOut={() => void signOut()}
        />
      )}>
      {plain && <AuthTabs lang={lang} active="signIn" next={next} />}
      {plain && <CheckoutIntentBanner lang={lang} next={next} />}
      {plain && account.google && (
        <>
          <GoogleButton lang={lang} next={learningTarget()} label={c.google} onClick={clearSignupConsent} />
          <p className="au-google-hint">{a.googleHint}</p>
          <p className="ax-or"><span>{a.orEmail}</span></p>
        </>
      )}
      <form className="ax-form" onSubmit={submit} noValidate={false}>
        {!linking && (
          <Field label={c.email}>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="username" required maxLength={254} />
          </Field>
        )}
        <Field
          label={c.password}
          right={!linking ? <Link to={accountPath('forgot', lang)} state={{ email: email.trim() }} className="ax-inline-link">{c.forgot}</Link> : undefined}
        >
          <PasswordInput c={c} value={password} onChange={setPassword} autoComplete="current-password" />
        </Field>
        <ErrorLine text={error} />
        <button type="submit" className="lp-btn lp-btn-primary ax-submit" disabled={busy}>
          {busy ? <LoadingOutlined /> : <LockOutlined />}{linking ? c.linkGoogleButton : a.submit}
        </button>
      </form>
      {plain && (
        <div className="ax-links">
          <span>{c.noAccount} <Link to={accountPath('signUp', lang, next)}>{c.signUp}</Link></span>
        </div>
      )}
    </Frame>
  );
}

// ── Sign up ──

export function SignUpPage({ lang }: { lang: Lang }) {
  const c = ACCOUNT_COPY[lang];
  const q = useQuery();
  const navigate = useNavigate();
  const account = useAccount();
  const next = useNext(lang);
  const shownAt = useRef(0);
  const [step, setStep] = useState<'form' | 'code' | 'confirm' | 'done'>('form');
  const [f, setF] = useState({
    full_name: '',
    email: '',
    password: '',
    country: '',
    whatsapp: '',
    french_level: '' as '' | FrenchLevelValue,
    goal: '',
    terms: false,
    marketing: false,
    website: '',
  });
  const [suggestion, setSuggestion] = useState('');
  const [handle, setHandle] = useState('');
  const [code, setCode] = useState('');
  const [wait, setWait] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [existingEmail, setExistingEmail] = useState(false);
  const [name, setName] = useState('');
  /** Google was asked for before the terms were accepted: said under the two boxes. */
  const [termsMissing, setTermsMissing] = useState(false);
  const termsBox = useRef<HTMLInputElement>(null);
  const set = <K extends keyof typeof f>(k: K) => (v: (typeof f)[K]) => setF(x => ({ ...x, [k]: v }));

  useEffect(() => {
    shownAt.current = Date.now();
    clearSignupConsent();
    setF(x => (x.country ? x : { ...x, country: guessCountry() }));
  }, []);

  // Signing up with Google needs the terms too: without them the click goes nowhere.
  const toGoogle = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!f.terms) {
      e.preventDefault();
      setTermsMissing(true);
      termsBox.current?.focus();
      return;
    }
    saveSignupConsent(f.marketing);
  };
  useEffect(() => {
    const e = q.get('error');
    if (!e) return;
    if (e === 'email_exists' || e === 'EMAIL_TAKEN') {
      setExistingEmail(true);
      setError('');
    } else {
      setError(errorText(lang, { code: e }));
    }
  }, [q, lang]);
  useEffect(() => { if (q.get('confirm')) setStep('confirm'); }, [q]);
  useEffect(() => {
    if (account.user && step === 'form' && !q.get('confirm')) navigate(next, { replace: true });
  }, [account.user, step, q, next, navigate]);
  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait(w => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const send = async (keepEmail = false, email = f.email) => {
    setError('');
    setExistingEmail(false);
    setSuggestion('');

    const wp = validateWhatsAppInput(f.whatsapp, f.country);
    if (!wp.ok) {
      setError(
        wp.problem === 'country_mismatch'
          ? c.whatsappMismatch(wp.dial)
          : wp.dial
            ? c.whatsappInvalid(wp.dial, wp.ex)
            : c.whatsappSelectCountryFirst,
      );
      return;
    }
    if (!f.french_level) {
      setError(c.errors.BAD_FRENCH_LEVEL);
      return;
    }
    if (!f.goal.trim()) {
      setError(c.goalMissing);
      return;
    }

    setBusy(true);
    try {
      const data = await siteApi<{ handle: string; resend_in: number }>('/site-auth/signup', {
        body: {
          ...f,
          // A server from before the full-name field reads the name here.
          first_name: f.full_name.trim().slice(0, 50),
          email,
          whatsapp: wp.e164,
          french_level: f.french_level,
          lang,
          keep_email: keepEmail,
          elapsed_ms: Date.now() - shownAt.current,
          ...(next !== accountPath('account', lang) ? { next } : {}),
        },
      });
      setHandle(data.handle);
      setWait(data.resend_in || 60);
      setStep('code');
    } catch (e) {
      const err = asError(e);
      if (err.code === 'EMAIL_TYPO' && typeof err.suggestion === 'string') setSuggestion(err.suggestion);
      else if (err.code === 'EMAIL_TAKEN') setExistingEmail(true);
      else setError(errorText(lang, err));
    } finally {
      setBusy(false);
    }
  };

  const finished = (data: { user: SiteUser; access: SiteAccess }) => {
    // A new learner account: no earlier sign-in to another platform stays on this browser.
    storePortalToken(null);
    signedIn(data);
    clearPostAuthNext();
    if (next.includes('checkout=1')) {
      navigate(next, { replace: true });
      return;
    }
    setName(data.user.first_name);
    setStep('done');
  };

  const verify = async (ev: FormEvent) => {
    ev.preventDefault();
    setBusy(true);
    setError('');
    try {
      finished(await siteApi<{ user: SiteUser; access: SiteAccess }>('/site-auth/signup/verify', { body: { handle, code } }));
    } catch (e) {
      setError(errorText(lang, asError(e)));
    } finally {
      setBusy(false);
    }
  };

  const resend = async () => {
    setError('');
    try {
      const data = await siteApi<{ resend_in: number }>('/site-auth/signup/resend', {
        body: { handle, ...(next !== accountPath('account', lang) ? { next } : {}) },
      });
      setWait(data.resend_in || 60);
    } catch (e) {
      const err = asError(e);
      if (typeof err.resend_in === 'number') setWait(err.resend_in);
      setError(errorText(lang, err));
    }
  };

  const confirmLink = async () => {
    setBusy(true);
    setError('');
    try {
      finished(await siteApi<{ user: SiteUser; access: SiteAccess }>('/site-auth/signup/confirm', { body: { token: q.get('confirm') } }));
    } catch (e) {
      setError(errorText(lang, asError(e)));
    } finally {
      setBusy(false);
    }
  };

  if (step === 'done') {
    return (
      <Frame lang={lang} page="signUp" title={c.welcomeTitle(name)} sub={c.welcomeText} aside={false}>
        <div className="lp-hero-ctas">
          <Link to={next === accountPath('account', lang) ? hubPath(lang) : next} className="lp-btn lp-btn-primary">{c.startLearning}<ArrowRightOutlined /></Link>
          <Link to={accountPath('subscription', lang)} className="lp-btn lp-btn-ghost"><CrownFilled />{c.seePremium}</Link>
        </div>
      </Frame>
    );
  }

  if (step === 'confirm') {
    return (
      <Frame lang={lang} page="signUp" title={c.codeTitle} sub={c.confirming} aside={false}>
        <CheckoutIntentBanner lang={lang} next={next} />
        <ErrorLine text={error} />
        <button type="button" className="lp-btn lp-btn-primary ax-submit" onClick={confirmLink} disabled={busy}>
          {busy ? <LoadingOutlined /> : <MailOutlined />}{lang === 'fr' ? 'Confirmer mon adresse' : 'Confirm my email'}
        </button>
        {error && <div className="ax-links"><Link to={accountPath('signIn', lang, next)}>{c.signIn}</Link><Link to={accountPath('signUp', lang, next)}>{c.signUp}</Link></div>}
      </Frame>
    );
  }

  if (step === 'code') {
    return (
      <Frame lang={lang} page="signUp" title={c.codeTitle} sub={c.codeSub(f.email)}>
        <CheckoutIntentBanner lang={lang} next={next} />
        <form className="ax-form" onSubmit={verify}>
          <Field label={c.codeLabel}>
            <input className="ax-code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} value={code}
              onChange={e => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))} required autoFocus />
          </Field>
          <ErrorLine text={error} />
          <button type="submit" className="lp-btn lp-btn-primary ax-submit" disabled={busy || code.length !== 6}>
            {busy ? <LoadingOutlined /> : <CheckCircleFilled />}{c.verify}
          </button>
        </form>
        <p className="ax-hint">{c.codeSpam}</p>
        <div className="ax-links">
          <button type="button" className="ax-linkbtn" onClick={resend} disabled={wait > 0}>{wait > 0 ? c.resendIn(wait) : c.resend}</button>
          <button type="button" className="ax-linkbtn" onClick={() => { setStep('form'); setCode(''); setError(''); }}>{c.changeEmail}</button>
        </div>
      </Frame>
    );
  }

  return (
    <Frame lang={lang} page="signUp" title={c.signUpTitle} sub={c.signUpSub}>
      <AuthTabs lang={lang} active="signUp" next={next} />
      <CheckoutIntentBanner lang={lang} next={next} />
      {existingEmail && <ExistingAccountAlert lang={lang} next={next} email={f.email.trim()} />}
      <form className="ax-form" onSubmit={e => { e.preventDefault(); send(); }}>
        {/* The two choices come first: they hold for both ways of signing up, Google and the form. */}
        <div className="ax-consent">
          <label className="ax-check">
            <input ref={termsBox} type="checkbox" checked={f.terms} onChange={e => set('terms')(e.target.checked)} required />
            <span><TermsLine c={c} lang={lang} /></span>
          </label>
          <label className="ax-check">
            <input type="checkbox" checked={f.marketing} onChange={e => set('marketing')(e.target.checked)} />
            <span>{c.marketing}</span>
          </label>
          <ErrorLine text={termsMissing && !f.terms ? c.termsFirst : ''} />
        </div>
        {account.google && (
          <>
            <GoogleButton lang={lang} next={next} label={c.googleSignUp} mode="signup" onClick={toGoogle} />
            <p className="ax-or"><span>{c.orDivider}</span></p>
          </>
        )}
        <div className="ax-form-split">
          <Field label={c.fullName}>
            <input value={f.full_name} onChange={e => set('full_name')(e.target.value)} autoComplete="name" required maxLength={100} />
          </Field>
          <Field label={c.country}>
            <CountrySelect lang={lang} c={c} value={f.country} onChange={v => set('country')(v)} />
          </Field>
        </div>
        <Field label={c.email}>
          <input
            type="email"
            value={f.email}
            onChange={e => { set('email')(e.target.value); if (existingEmail) setExistingEmail(false); }}
            autoComplete="email"
            required
            maxLength={100}
          />
        </Field>
        {suggestion && (
          <div className="ax-suggest" role="status">
            <p>{c.typo(suggestion)}</p>
            <div>
              <button type="button" className="lp-btn lp-btn-primary" onClick={() => { set('email')(suggestion); send(false, suggestion); }}>{c.useSuggestion}</button>
              <button type="button" className="lp-btn lp-btn-ghost" onClick={() => send(true)}>{c.keepEmail}</button>
            </div>
          </div>
        )}
        <WhatsAppInput lang={lang} c={c} country={f.country} value={f.whatsapp} onChange={v => set('whatsapp')(v)} />
        <FrenchLevelPicker lang={lang} c={c} value={f.french_level} onChange={v => set('french_level')(v)} />
        <Field label={c.goal} hint={c.goalHint}>
          <textarea value={f.goal} onChange={e => set('goal')(e.target.value)} rows={2} maxLength={300} required placeholder={c.goalPlaceholder} />
        </Field>
        <Field label={c.password} hint={c.passwordHint}>
          <PasswordInput c={c} value={f.password} onChange={v => set('password')(v)} autoComplete="new-password" />
          <PasswordStrengthMeter password={f.password} c={c} />
        </Field>
        {/* Left empty by people, filled by robots. */}
        <input className="ax-hp" tabIndex={-1} autoComplete="off" aria-hidden value={f.website} onChange={e => set('website')(e.target.value)} name="website" />
        <ErrorLine text={error} />
        <button type="submit" className="lp-btn lp-btn-primary ax-submit" disabled={busy}>
          {busy ? <LoadingOutlined /> : <UserOutlined />}{c.signUp}
        </button>
      </form>
      <div className="ax-links"><span>{c.haveAccount} <Link to={accountPath('signIn', lang, next)}>{c.signIn}</Link></span></div>
    </Frame>
  );
}

// ── Forgotten password ──

const RESET_KEY = 'lfwn-reset';
const RESET_MINUTES = 15;

/**
 * The code that was asked for. Kept for this tab only, without the code itself: a phone often
 * reloads the page of the browser while the person reads the email in another app.
 */
function readReset(): { email: string; handle: string } | null {
  try {
    const r = JSON.parse(sessionStorage.getItem(RESET_KEY) || 'null');
    return r && typeof r.email === 'string' && typeof r.handle === 'string' && Number(r.until) > Date.now() ? r : null;
  } catch {
    return null;
  }
}
function keepReset(r: { email: string; handle: string } | null) {
  try {
    if (r) sessionStorage.setItem(RESET_KEY, JSON.stringify({ ...r, until: Date.now() + RESET_MINUTES * 60_000 }));
    else sessionStorage.removeItem(RESET_KEY);
  } catch { /* private window: the page works without it */ }
}

/** The email typed on the page that led here (sign-in and forgotten password pass it to each other, never in the address). */
function useTypedEmail(set: (email: string) => void) {
  const { state } = useLocation();
  const typed = (state as { email?: unknown } | null)?.email;
  useEffect(() => {
    if (typeof typed === 'string' && typed) set(typed);
  }, [typed, set]);
}

/** Codes that ended: another one has to be asked for. */
const CODE_OVER = new Set(['CODE_OLD', 'CODE_LOCKED', 'CODE_USED']);

export function ForgotPage({ lang }: { lang: Lang }) {
  const c = ACCOUNT_COPY[lang];
  const navigate = useNavigate();
  const [step, setStep] = useState<'email' | 'code' | 'password' | 'done'>('email');
  const [email, setEmail] = useState('');
  const [handle, setHandle] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [wait, setWait] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  /** Where a learner goes once the password is saved; null: the account signs in on the sign-in page. */
  const [home, setHome] = useState<string | null>(null);
  const codeBox = useRef<HTMLInputElement>(null);
  useTypedEmail(setEmail);

  useEffect(() => {
    const kept = readReset();
    if (!kept) return;
    setEmail(kept.email);
    setHandle(kept.handle);
    setStep('code');
  }, []);
  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait(w => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const run = async (job: () => Promise<void>) => {
    if (busy) return;
    setBusy(true);
    setError('');
    setNote('');
    try {
      await job();
    } catch (e) {
      const err = asError(e);
      if (step !== 'email' && CODE_OVER.has(err.code)) {
        setCode('');
        setWait(0);
        setStep('code');
      } else if (err.code === 'CODE_WRONG') {
        setCode('');
        codeBox.current?.focus();
      }
      setError(errorText(lang, err));
    } finally {
      setBusy(false);
    }
  };

  const ask = (again = false) => run(async () => {
    const to = email.trim();
    const data = await siteApi<{ handle: string; resend_in?: number }>('/site-auth/password/forgot', { body: { email: to, lang } });
    setEmail(to);
    setHandle(data.handle);
    setCode('');
    setWait(data.resend_in || 60);
    keepReset({ email: to, handle: data.handle });
    setStep('code');
    if (again) {
      setNote(c.codeSentAgain);
      codeBox.current?.focus();
    }
  });

  const check = (value: string) => run(async () => {
    await siteApi('/site-auth/password/check', { body: { handle, code: value } });
    setStep('password');
  });

  const typeCode = (raw: string) => {
    const value = raw.replace(/\D/g, '').slice(0, 6);
    setCode(value);
    if (error) setError('');
    // The sixth digit (typed, pasted, or filled by the phone) checks the code by itself.
    if (value.length === 6 && value !== code) void check(value);
  };

  const save = () => run(async () => {
    const data = await siteApi<{ signed_in: boolean; user?: SiteUser; access?: SiteAccess }>('/site-auth/password/reset', { body: { handle, code, password } });
    keepReset(null);
    setPassword('');
    if (data.signed_in && data.user && data.access) {
      storePortalToken(null);
      signedIn({ user: data.user, access: data.access });
      setHome(data.access.plan === 'exam' ? habitPath('examPractice', lang) : hubPath(lang));
    }
    setStep('done');
  });

  const otherEmail = () => {
    keepReset(null);
    setHandle('');
    setCode('');
    setWait(0);
    setError('');
    setNote('');
    setStep('email');
  };

  const back = <div className="ax-links"><Link to={accountPath('signIn', lang)} state={{ email }}>{c.backToSignIn}</Link></div>;

  if (step === 'done') {
    return (
      <Frame lang={lang} page="forgot" title={c.resetDoneTitle} sub={home ? c.resetDoneSignedIn : c.resetDone}>
        <button type="button" className="lp-btn lp-btn-primary ax-submit" autoFocus
          onClick={() => (home ? navigate(home, { replace: true }) : navigate(accountPath('signIn', lang), { replace: true, state: { email } }))}>
          {home ? c.resetContinue : AUTH_COPY[lang].submit}<ArrowRightOutlined />
        </button>
      </Frame>
    );
  }

  if (step === 'password') {
    return (
      <Frame lang={lang} page="forgot" title={c.newPasswordTitle} sub={c.newPasswordSub}>
        <form key="password" className="ax-form" onSubmit={e => { e.preventDefault(); void save(); }}>
          {/* For password managers: the account whose password changes. */}
          <input type="email" value={email} autoComplete="username" readOnly hidden />
          <Field label={c.newPassword} hint={c.passwordHint}>
            <PasswordInput c={c} value={password} onChange={v => { setPassword(v); if (error) setError(''); }} autoComplete="new-password" autoFocus />
            <PasswordStrengthMeter password={password} c={c} />
          </Field>
          <ErrorLine text={error} />
          <button type="submit" className="lp-btn lp-btn-primary ax-submit" disabled={busy || !password}>
            {busy ? <LoadingOutlined /> : <LockOutlined />}{c.resetButton}
          </button>
        </form>
        {back}
      </Frame>
    );
  }

  if (step === 'code') {
    return (
      <Frame lang={lang} page="forgot" title={c.codeTitle} sub={c.resetCodeSub(email)}>
        {/* Each step has its own form (key): its field is a new one and takes the cursor. */}
        <form key="code" className="ax-form" onSubmit={e => { e.preventDefault(); void check(code); }}>
          <Field label={c.codeLabel}>
            <input ref={codeBox} className="ax-code" inputMode="numeric" autoComplete="one-time-code" maxLength={12} value={code}
              onChange={e => typeCode(e.target.value)} readOnly={busy} required autoFocus />
          </Field>
          <ErrorLine text={error} />
          {note && <p className="ax-hint is-ok" role="status">{note}</p>}
          <button type="submit" className="lp-btn lp-btn-primary ax-submit" disabled={busy || code.length !== 6}>
            {busy && <LoadingOutlined />}{c.codeContinue}
          </button>
        </form>
        <div className="ax-links ax-code-links">
          <button type="button" className="ax-linkbtn" onClick={() => void ask(true)} disabled={wait > 0 || busy}>{wait > 0 ? c.resendIn(wait) : c.resend}</button>
          <button type="button" className="ax-linkbtn" onClick={otherEmail} disabled={busy}>{c.changeEmail}</button>
        </div>
        <details className="ax-noemail">
          <summary>{c.noEmailTitle}<DownOutlined aria-hidden /></summary>
          <ul>
            <li>{c.noEmailSpam}</li>
            <li>{c.noEmailTypo(email)}</li>
            <li>{c.noEmailGoogle}</li>
            <li>{c.noEmailContact} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
          </ul>
        </details>
      </Frame>
    );
  }

  return (
    <Frame lang={lang} page="forgot" title={c.forgotTitle} sub={c.forgotSub}>
      <form key="email" className="ax-form" onSubmit={e => { e.preventDefault(); void ask(); }}>
        <Field label={c.email}>
          <input type="email" value={email} onChange={e => { setEmail(e.target.value); if (error) setError(''); }} autoComplete="username" required maxLength={254} />
        </Field>
        <ErrorLine text={error} />
        <button type="submit" className="lp-btn lp-btn-primary ax-submit" disabled={busy}>{busy ? <LoadingOutlined /> : <MailOutlined />}{c.sendCode}</button>
      </form>
      {back}
    </Frame>
  );
}

// ── Google sign-up: the last step ──

export function CompletePage({ lang }: { lang: Lang }) {
  const c = ACCOUNT_COPY[lang];
  const navigate = useNavigate();
  const [pending, setPending] = useState<{ email: string; first_name: string; last_name: string; next?: string | null } | null>(null);
  const [f, setF] = useState({
    full_name: '',
    country: '',
    whatsapp: '',
    french_level: '' as '' | FrenchLevelValue,
    goal: '',
    terms: false,
    marketing: false,
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [existingEmail, setExistingEmail] = useState(false);

  useEffect(() => {
    siteApi<{ email: string; first_name: string; last_name: string; next?: string | null }>('/site-auth/google/pending')
      .then(p => {
        const kept = readSignupConsent();
        setPending(p);
        setF(x => ({
          ...x, full_name: `${p.first_name} ${p.last_name}`.trim(), country: guessCountry(),
          ...(kept ? { terms: true, marketing: kept.marketing } : {}),
        }));
      })
      .catch(e => setError(errorText(lang, asError(e))));
  }, [lang]);

  const googleNext = useMemo(() => {
    if (pending?.next) return safeNext(pending.next, lang);
    return readPostAuthNext(lang) || accountPath('account', lang);
  }, [pending?.next, lang]);

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    setError('');
    setExistingEmail(false);
    const wp = validateWhatsAppInput(f.whatsapp, f.country);
    if (!wp.ok) {
      setError(
        wp.problem === 'country_mismatch'
          ? c.whatsappMismatch(wp.dial)
          : wp.dial
            ? c.whatsappInvalid(wp.dial, wp.ex)
            : c.whatsappSelectCountryFirst,
      );
      return;
    }
    if (!f.french_level) {
      setError(c.errors.BAD_FRENCH_LEVEL);
      return;
    }
    if (!f.goal.trim()) {
      setError(c.goalMissing);
      return;
    }

    setBusy(true);
    try {
      // A server from before the full-name field reads the two halves of the name.
      const [first = '', ...rest] = f.full_name.trim().split(/\s+/);
      const data = await siteApi<{ user: SiteUser; access: SiteAccess; next?: string }>('/site-auth/google/complete', {
        body: { ...f, first_name: first.slice(0, 50), last_name: rest.join(' ').slice(0, 50), whatsapp: wp.e164, french_level: f.french_level, lang },
      });
      storePortalToken(null);
      signedIn(data);
      clearSignupConsent();
      const fallback = readPostAuthNext(lang);
      const resolvedNext = data.next ? safeNext(data.next, lang) : (fallback || accountPath('account', lang));
      clearPostAuthNext();
      navigate(resolvedNext === accountPath('account', lang) ? hubPath(lang) : resolvedNext, { replace: true });
    } catch (e) {
      const err = asError(e);
      if (err.code === 'EMAIL_TAKEN') setExistingEmail(true);
      else setError(errorText(lang, err));
      setBusy(false);
    }
  };

  return (
    <Frame lang={lang} page="complete" title={c.completeTitle} sub={pending ? c.completeSub(pending.email) : undefined}>
      <CheckoutIntentBanner lang={lang} next={googleNext} />
      {existingEmail && <ExistingAccountAlert lang={lang} next={hubPath(lang)} email={pending?.email || ''} />}
      {pending ? (
        <form className="ax-form" onSubmit={submit}>
          <div className="ax-form-split">
            <Field label={c.fullName}>
              <input value={f.full_name} onChange={e => setF(x => ({ ...x, full_name: e.target.value }))} autoComplete="name" required maxLength={100} />
            </Field>
            <Field label={c.country}>
              <CountrySelect lang={lang} c={c} value={f.country} onChange={v => setF(x => ({ ...x, country: v }))} />
            </Field>
          </div>
          <WhatsAppInput lang={lang} c={c} country={f.country} value={f.whatsapp} onChange={v => setF(x => ({ ...x, whatsapp: v }))} />
          <FrenchLevelPicker lang={lang} c={c} value={f.french_level} onChange={v => setF(x => ({ ...x, french_level: v }))} />
          <Field label={c.goal} hint={c.goalHint}>
            <textarea value={f.goal} onChange={e => setF(x => ({ ...x, goal: e.target.value }))} rows={2} maxLength={300} required placeholder={c.goalPlaceholder} />
          </Field>
          <label className="ax-check">
            <input type="checkbox" checked={f.terms} onChange={e => setF(x => ({ ...x, terms: e.target.checked }))} required />
            <span><TermsLine c={c} lang={lang} /></span>
          </label>
          <label className="ax-check">
            <input type="checkbox" checked={f.marketing} onChange={e => setF(x => ({ ...x, marketing: e.target.checked }))} />
            <span>{c.marketing}</span>
          </label>
          <ErrorLine text={error} />
          <button type="submit" className="lp-btn lp-btn-primary ax-submit" disabled={busy}>{busy ? <LoadingOutlined /> : <CheckCircleFilled />}{c.completeButton}</button>
        </form>
      ) : (
        <>
          <ErrorLine text={error} />
          {error ? <Link to={accountPath('signUp', lang)} className="lp-btn lp-btn-primary">{c.signUp}</Link> : <p className="ax-loading" role="status"><LoadingOutlined /></p>}
        </>
      )}
    </Frame>
  );
}

// ── My account ──

interface Device {
  id: number;
  device: string;
  idle_seconds: number;
  age_seconds?: number;
  current: boolean;
}

const INITIAL_VISIBLE_SESSIONS = 3;

function classifyDevice(label: string): { kind: 'mobile' | 'desktop'; browser: string; os: string } {
  const lower = label.toLowerCase();
  const kind = /android|iphone|ipad|ipod|mobile|phone/.test(lower) ? 'mobile' : 'desktop';
  const onIdx = label.indexOf(' on ');
  if (onIdx > 0) {
    return { kind, browser: label.slice(0, onIdx).trim(), os: label.slice(onIdx + 4).trim() };
  }
  return { kind, browser: label, os: '' };
}

function formatShortDate(iso: string | null | undefined, lang: Lang, withDay = false): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString(
    dateTag(lang, 'en-CA', 'fr-CA'),
    withDay ? { year: 'numeric', month: 'short', day: 'numeric' } : { year: 'numeric', month: 'short' },
  );
}

function ago(lang: Lang, seconds: number, justNowLabel?: string) {
  if (seconds < 60 && justNowLabel) return justNowLabel;
  if (typeof Intl === 'undefined' || typeof Intl.RelativeTimeFormat === 'undefined') return '';
  const rtf = new Intl.RelativeTimeFormat(dateTag(lang, 'en', 'fr'), { numeric: 'auto' });
  if (seconds < 60) return rtf.format(0, 'second');
  if (seconds < 3600) return rtf.format(-Math.max(1, Math.round(seconds / 60)), 'minute');
  if (seconds < 86400) return rtf.format(-Math.max(1, Math.round(seconds / 3600)), 'hour');
  return rtf.format(-Math.max(1, Math.round(seconds / 86400)), 'day');
}

const noop = () => {};

export function AccountPage({ lang }: { lang: Lang }) {
  const c = ACCOUNT_COPY[lang];
  const account = useAccount();
  const navigate = useNavigate();
  const q = useQuery();
  const { user, access, mode } = account;
  const identity = resolveUserBadge(account, lang);
  const [launchingPortal, setLaunchingPortal] = useState(false);
  const saved = useStudyPath();
  const [picking, setPicking] = useState(false);
  const w = workspaceCopy(lang);
  const [portalError, setPortalError] = useState('');
  const autoLaunchRef = useRef(false);

  useEffect(() => {
    if (account.status !== 'unknown' && !user) navigate(accountPath('signIn', lang, accountPath('account', lang)), { replace: true });
  }, [account.status, user, lang, navigate]);

  const openExamPortal = useCallback(async () => {
    setLaunchingPortal(true);
    setPortalError('');
    const res = await launchExamPortalWithConfirm(lang);
    if (!res.ok) {
      setLaunchingPortal(false);
      if (res.error) setPortalError(res.error);
    }
  }, [lang]);

  useEffect(() => {
    const errParam = q.get('portal_error');
    if (errParam) {
      setPortalError(errParam);
      navigate(accountPath('account', lang), { replace: true });
      return;
    }
    if (user && access.exam && q.get('launch_portal') === '1' && !autoLaunchRef.current) {
      autoLaunchRef.current = true;
      navigate(accountPath('account', lang), { replace: true });
      void openExamPortal();
    }
  }, [user, access.exam, q, lang, navigate, openExamPortal]);

  if (!user) {
    return (
      <Frame lang={lang} page="account" title={c.myAccount} aside={false}>
        <p className="ax-loading" role="status"><LoadingOutlined /></p>
      </Frame>
    );
  }

  const alternates = { en: accountPath('account', 'en'), fr: accountPath('account', 'fr') };
  const notice = q.get('google') === 'linked' ? c.googleLinked : q.get('error') ? errorText(lang, { code: q.get('error') || '' }) : '';
  const fullName = `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.email;
  const countryLabel = user.country ? countries(lang).find(x => x.code === user.country)?.name || user.country : '';
  const memberSince = formatShortDate(user.created_at, lang);
  const untilDate = formatShortDate(access.premium?.until || access.exam?.until, lang, true);
  const hasPaidPlan = holdsCourses(access);
  // The free trial of a new account: not a plan, so the plans stay on offer.
  const trial = currentPlan(account) === 'trial' ? runningTrial(access) : null;
  const tc = trialCopy(lang);
  // Standard and Exam Simulator held together are Premium, until the first of the two ends (planRules.ts).
  const combinedPlan = combinedEnd(access);
  const combinedUntil = formatShortDate(combinedPlan?.until, lang, true);
  const isStandard = hasPaidPlan && !combinedPlan && access.plan !== 'premium'
    && (access.plan === 'standard' || access.premium?.tier === 'standard');
  const isExamOnly = !hasPaidPlan && Boolean(access.exam);
  const hasExamPortal = Boolean(access.exam);
  const isPremium = hasPaidPlan && !isStandard;
  const showUpgradeCta = !isPremium && !access.staff;
  const variant = identity?.variant ?? (isStandard ? 'standard' : isPremium ? 'premium' : isExamOnly ? 'exam' : trial ? 'trial' : 'free');
  const tierLabel = access.staff
    ? (identity?.badge || 'Team')
    : hasPaidPlan
      ? (isStandard ? 'Standard' : c.levelPremium)
      : isExamOnly
        ? (lang === 'fr' ? 'Simulateur d’examen' : 'Exam Simulator')
        : trial
        ? tc.name
        : mode === 'free'
          ? c.freeBadge
          : c.levelFree;
  const planSummarySub = access.staff || (mode === 'free' && !hasPaidPlan && !isExamOnly && !trial)
    ? c.allAccessUnlocked
    : trial
    ? `${tc.until(trial.until)} · ${tc.left(trialDaysLeft(trial))}`
    : combinedPlan
      ? (combinedUntil
          ? (lang === 'fr' ? `Standard + Simulateur d’examen · Premium jusqu’au ${combinedUntil}` : `Standard + Exam Simulator · Premium until ${combinedUntil}`)
          : (lang === 'fr' ? 'Standard + Simulateur d’examen' : 'Standard + Exam Simulator'))
      : untilDate
        ? (isExamOnly
            ? (lang === 'fr' ? `Portail d’examen jusqu’au ${untilDate} · Cours gratuits uniquement` : `Exam Portal until ${untilDate} · Courses not included`)
            : c.until(untilDate))
        : access.premium?.via === 'company'
          ? c.viaCompany
          : c.levelFreeText;
  // Paid plans are offered only while courses are sold and the learner has none.
  const sells = mode === 'premium' && showUpgradeCta;

  return (
    <LearnShell
      lang={lang}
      alternates={alternates}
      seo={{ title: `${c.profileTitle} | Learn French with Natives`, description: c.profileSub, path: alternates[lang], noindex: true }}
    >
      {/* One page title for the whole learner space, then the learner's identity in one card.
          What used to be said three times (a dark banner, three summary cards, the forms)
          is now said once. */}
      <section className="ax-prof-wrap">
        <div className="lp-wrap ws-section ws-settings">
          <PageHead title={w.settings} sub={w.settingsSub} />
          {notice && <p className={`ax-note${q.get('error') ? ' is-warn' : ' is-ok'}`} role="status">{notice}</p>}
          <ErrorLine text={portalError} />

          <section className="ws-panel ws-profile" aria-label={w.profile}>
            <span className={`ax-prof-ava is-${variant}`} aria-hidden>
              {(user.first_name || user.email).slice(0, 1).toUpperCase()}
            </span>
            <div className="ws-profile-id">
              <h2>
                {fullName}
                <span className={`ws-pill${isPremium ? ' is-gold' : variant === 'free' ? ' is-ok' : ''}`}>
                  {isPremium && <CrownFilled aria-hidden />}{tierLabel}
                </span>
              </h2>
              <p className="ws-profile-mail">
                <span>{user.email}</span>
                {user.email_verified && <span className="ws-profile-ok"><CheckCircleFilled aria-hidden /> {c.accountVerified}</span>}
              </p>
              <p className="ws-profile-facts">
                <span>{planSummarySub}</span>
                {countryLabel && <span><span aria-hidden>{countryFlag(user.country || '')}</span> {countryLabel}</span>}
                {memberSince && <span><CalendarOutlined aria-hidden /> {c.memberSince(memberSince)}</span>}
              </p>
            </div>
            {(hasExamPortal || sells || user.portal) && <div className="ws-profile-actions">
              {hasExamPortal && (
                <button type="button" className="ws-btn is-primary" disabled={launchingPortal} onClick={() => void openExamPortal()}>
                  {launchingPortal ? <LoadingOutlined aria-hidden /> : <ExperimentOutlined aria-hidden />}
                  {lang === 'fr' ? 'Ouvrir le simulateur d’examen' : 'Open Exam Simulator'}
                </button>
              )}
              {/* Offered only while courses are sold: with everything open there is nothing to upgrade to. */}
              {sells && (
                <Link to={accountPath('subscription', lang)} className="ws-btn is-ghost">
                  <CrownFilled aria-hidden /> {missingHalf(access) === 'exam' ? c.addExamSimulator : missingHalf(access) === 'standard' ? c.addStandard : c.upgradeToPremium}
                </Link>
              )}
              {user.portal && <a className="ws-btn is-ghost" href="/app">{c.portalLink} <ArrowRightOutlined aria-hidden /></a>}
            </div>}
          </section>

          {/* The path and the level: where « Find my level » lives now that it is out of the menu. */}
          <section className="ws-panel ws-learning" aria-labelledby="ws-learning-h">
            <div>
              <h2 id="ws-learning-h">{w.learning}</h2>
              <p><strong>{tx(goalById(saved.goal).title, lang)} · {saved.level}</strong></p>
            </div>
            <div className="ws-learning-actions">
              <button type="button" className="ws-btn is-ghost" onClick={() => setPicking(true)}><SwapOutlined aria-hidden /> {w.change}</button>
              <Link to={placementPath(lang)} className="ws-btn is-ghost"><CompassOutlined aria-hidden /> {w.placement}</Link>
              <Link to={habitPath('emails', lang)} className="ws-btn is-quiet"><MailOutlined aria-hidden /> {w.reminders}</Link>
            </div>
          </section>

          <div className="ax-prof-grid">
            <DetailsCard lang={lang} c={c} user={user} />
            <SecurityCard
              lang={lang}
              c={c}
              user={user}
              google={account.google}
              onSessionCountChange={noop}
            />
          </div>
        </div>
      </section>
      {picking && <PathPickerDialog lang={lang} saved={saved} onClose={() => setPicking(false)} />}
    </LearnShell>
  );
}

function DetailsCard({ lang, c, user }: { lang: Lang; c: Copy; user: SiteUser }) {
  const initialCountry = user.country || '';
  const initialWhatsapp = splitWhatsAppNumber(user.whatsapp, initialCountry);
  const initialLevel = (user.french_level as FrenchLevelValue | null) || '';
  const initialLang = user.lang || lang;

  const [f, setF] = useState({
    first_name: user.first_name,
    last_name: user.last_name,
    country: initialCountry,
    whatsapp: initialWhatsapp,
    french_level: initialLevel,
    goal: user.goal || '',
    lang: initialLang,
    marketing_opt_in: user.marketing_opt_in,
  });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const learner = !user.portal;

  const isDirty = (learner && (f.first_name !== user.first_name || f.last_name !== user.last_name))
    || f.country !== initialCountry
    || f.whatsapp !== initialWhatsapp
    || f.french_level !== initialLevel
    || f.goal.trim() !== (user.goal || '')
    || f.lang !== initialLang
    || f.marketing_opt_in !== user.marketing_opt_in;

  const save = async (ev: FormEvent) => {
    ev.preventDefault();
    setMsg('');
    setError('');

    let nextWhatsapp: string | undefined;
    if (f.whatsapp.trim() || user.whatsapp) {
      const wp = validateWhatsAppInput(f.whatsapp, f.country);
      if (!wp.ok) {
        setError(
          wp.problem === 'country_mismatch'
            ? c.whatsappMismatch(wp.dial)
            : wp.dial
              ? c.whatsappInvalid(wp.dial, wp.ex)
              : c.whatsappSelectCountryFirst,
        );
        return;
      }
      nextWhatsapp = wp.e164;
    }

    setBusy(true);
    try {
      const base = {
        country: f.country,
        lang: f.lang,
        marketing_opt_in: f.marketing_opt_in,
        ...(nextWhatsapp ? { whatsapp: nextWhatsapp } : {}),
        ...(f.french_level ? { french_level: f.french_level } : {}),
        ...(user.goal !== undefined && f.goal.trim() !== (user.goal || '') ? { goal: f.goal.trim() } : {}),
      };
      const body = learner ? { ...base, first_name: f.first_name, last_name: f.last_name } : base;
      const data = await siteApi<{ user: SiteUser }>('/site-auth/me', { method: 'PUT', body });
      setAccount({ user: data.user });
      setMsg(c.saved);
    } catch (e) {
      setError(errorText(lang, asError(e)));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="ax-prof-card">
      <div className="ax-prof-card-head">
        <span className="ax-prof-card-ico" aria-hidden><UserOutlined /></span>
        <div>
          <h2>{c.detailsTitle}</h2>
          <p>{c.detailsSub}</p>
        </div>
      </div>

      <form className="ax-form ax-form-grid ax-prof-form" onSubmit={save}>
        <div className="ax-span ax-prof-sec-lbl">{c.detailsSectionIdentity}</div>

        <Field label={c.firstName}>
          <input value={f.first_name} disabled={!learner} onChange={e => setF(x => ({ ...x, first_name: e.target.value }))} maxLength={50} required />
        </Field>
        <Field label={c.lastName}>
          <input value={f.last_name} disabled={!learner} onChange={e => setF(x => ({ ...x, last_name: e.target.value }))} maxLength={50} />
        </Field>

        {!learner && (
          <p className="ax-span ax-prof-managed">
            <InfoCircleOutlined aria-hidden />
            <span>{c.managedNameHint}</span>
          </p>
        )}

        <Field label={c.country}>
          <CountrySelect lang={lang} c={c} value={f.country} onChange={v => setF(x => ({ ...x, country: v }))} />
        </Field>
        <Field label={c.langLabel}>
          <select value={f.lang} onChange={e => setF(x => ({ ...x, lang: e.target.value as Lang }))}>
            <option value="en">English</option>
            <option value="fr">Français</option>
          </select>
        </Field>

        <div className="ax-span">
          <WhatsAppInput lang={lang} c={c} country={f.country} value={f.whatsapp} onChange={v => setF(x => ({ ...x, whatsapp: v }))} required={!!user.whatsapp} />
        </div>

        <div className="ax-span ax-prof-sec-lbl is-spaced">{c.detailsSectionLearning}</div>

        <div className="ax-span">
          <FrenchLevelPicker lang={lang} c={c} value={f.french_level} onChange={v => setF(x => ({ ...x, french_level: v }))} />
        </div>

        {user.goal !== undefined && (
          <div className="ax-span">
            <Field label={c.goal} hint={c.goalHint}>
              <textarea value={f.goal} onChange={e => setF(x => ({ ...x, goal: e.target.value }))} rows={2} maxLength={300} placeholder={c.goalPlaceholder} />
            </Field>
          </div>
        )}

        <label className="ax-check ax-span ax-prof-optin">
          <input type="checkbox" checked={f.marketing_opt_in} onChange={e => setF(x => ({ ...x, marketing_opt_in: e.target.checked }))} />
          <span>{c.marketing}</span>
        </label>

        <div className="ax-span ax-prof-savebar">
          <button type="submit" className="lp-btn lp-btn-primary" disabled={busy}>
            {busy ? <LoadingOutlined /> : null}
            <span>{c.saveChanges}</span>
          </button>
          {isDirty && !busy && !msg && (
            <span className="ax-prof-dirty"><i aria-hidden /> {c.unsavedHint}</span>
          )}
          {msg && <span className="ax-ok" role="status"><CheckCircleFilled /> {msg}</span>}
        </div>
        <div className="ax-span"><ErrorLine text={error} /></div>
      </form>
    </section>
  );
}

function SecurityCard({
  lang,
  c,
  user,
  google,
  onSessionCountChange,
}: {
  lang: Lang;
  c: Copy;
  user: SiteUser;
  google: boolean;
  onSessionCountChange: (count: number) => void;
}) {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [pwOpen, setPwOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const [devices, setDevices] = useState<Device[]>([]);
  const [sessionsLoading, setSessionsLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [filter, setFilter] = useState<'all' | 'desktop' | 'mobile'>('all');
  const [revokingId, setRevokingId] = useState<number | null>(null);
  const [bulkBusy, setBulkBusy] = useState(false);
  const [sessMsg, setSessMsg] = useState('');
  const [sessError, setSessError] = useState('');

  const loadDevices = useCallback(async () => {
    try {
      const data = await siteApi<{ sessions: Device[] }>('/site-auth/sessions');
      const list = Array.isArray(data.sessions) ? data.sessions : [];
      setDevices(list);
    } catch {
      // Keep prior state on transient network errors.
    } finally {
      setSessionsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDevices();
  }, [loadDevices]);

  useEffect(() => {
    if (!sessionsLoading) {
      onSessionCountChange(devices.length);
    }
  }, [devices.length, sessionsLoading, onSessionCountChange]);

  const changePassword = async (ev: FormEvent) => {
    ev.preventDefault();
    setBusy(true);
    setMsg('');
    setError('');
    try {
      await siteApi('/site-auth/password', { method: 'PUT', body: { current, password: next } });
      setMsg(c.passwordChanged);
      setCurrent('');
      setNext('');
      setPwOpen(false);
      await loadAccount(true);
      await loadDevices();
    } catch (e) {
      setError(errorText(lang, asError(e)));
    } finally {
      setBusy(false);
    }
  };

  const unlinkGoogle = async () => {
    setError('');
    try {
      await siteApi('/site-auth/google', { method: 'DELETE' });
      await loadAccount(true);
    } catch (e) {
      setError(errorText(lang, asError(e)));
    }
  };

  const endDevice = async (d: Device) => {
    setRevokingId(d.id);
    setSessMsg('');
    setSessError('');
    try {
      await siteApi(`/site-auth/sessions/${d.id}`, { method: 'DELETE' });
      if (d.current) {
        window.location.reload();
        return;
      }
      setDevices(prev => prev.filter(item => item.id !== d.id));
    } catch (e) {
      setSessError(errorText(lang, asError(e)));
    } finally {
      setRevokingId(null);
    }
  };

  const revokeAllOthers = async () => {
    setBulkBusy(true);
    setSessMsg('');
    setSessError('');
    try {
      const res = await siteApi<{ ok: boolean; ended?: number }>('/site-auth/sessions/revoke-others', {
        method: 'POST',
        body: {},
      });
      const removedCount = typeof res.ended === 'number' ? res.ended : otherDevices.length;
      setDevices(prev => prev.filter(d => d.current));
      setFilter('all');
      setExpanded(false);
      setSessMsg(c.signOutOthersDone(removedCount));
    } catch (e) {
      setSessError(errorText(lang, asError(e)));
    } finally {
      setBulkBusy(false);
    }
  };

  const currentDevice = devices.find(d => d.current) || null;
  const otherDevices = devices.filter(d => !d.current);
  const desktopCount = otherDevices.filter(d => classifyDevice(d.device).kind === 'desktop').length;
  const mobileCount = otherDevices.length - desktopCount;
  const showFilters = otherDevices.length >= 4 && desktopCount > 0 && mobileCount > 0;
  const activeFilter = showFilters ? filter : 'all';
  const filteredOthers = activeFilter === 'all'
    ? otherDevices
    : otherDevices.filter(d => classifyDevice(d.device).kind === activeFilter);
  const visibleOthers = expanded ? filteredOthers : filteredOthers.slice(0, INITIAL_VISIBLE_SESSIONS);
  const hiddenCount = Math.max(0, filteredOthers.length - INITIAL_VISIBLE_SESSIONS);

  return (
    <div className="ax-prof-side">
      <section className="ax-prof-card ax-prof-security">
        <div className="ax-prof-card-head">
          <span className="ax-prof-card-ico" aria-hidden><SafetyCertificateOutlined /></span>
          <div>
            <h2>{c.securityTitle}</h2>
            <p>{c.securitySub}</p>
          </div>
        </div>

        <div className="ax-sec-block">
          {!pwOpen ? (
            <div className="ax-sec-tile">
              <span className="ax-sec-ico" aria-hidden><LockOutlined /></span>
              <div className="ax-sec-tile-meta">
                <strong>{c.password}</strong>
                <small>{user.has_password ? c.passwordActive : c.passwordUnset}</small>
              </div>
              <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm" onClick={() => setPwOpen(true)}>
                {user.has_password ? c.changePassword : c.setPassword}
              </button>
            </div>
          ) : (
            <form className="ax-form ax-sec-pwform" onSubmit={changePassword}>
              {user.has_password && (
                <Field label={c.currentPassword}>
                  <PasswordInput c={c} value={current} onChange={setCurrent} autoComplete="current-password" />
                </Field>
              )}
              <Field label={c.newPassword} hint={c.passwordHint}>
                <PasswordInput c={c} value={next} onChange={setNext} autoComplete="new-password" />
                <PasswordStrengthMeter password={next} c={c} />
              </Field>
              <div className="ax-row">
                <button type="submit" className="lp-btn lp-btn-primary lp-btn-sm" disabled={busy}>
                  {busy ? <LoadingOutlined /> : null}
                  <span>{c.save}</span>
                </button>
                <button type="button" className="ax-linkbtn" onClick={() => setPwOpen(false)}>
                  {lang === 'fr' ? 'Annuler' : 'Cancel'}
                </button>
              </div>
            </form>
          )}

          {(google || user.google_linked) && (
            <div className="ax-sec-tile">
              <span className="ax-sec-ico is-google" aria-hidden><GoogleMark size={18} /></span>
              <div className="ax-sec-tile-meta">
                <strong>{c.googleTitle}</strong>
                <small>
                  <span className={`ax-sec-pill ${user.google_linked ? 'is-on' : 'is-off'}`}>
                    {user.google_linked ? c.googleConnectedBadge : c.googleOffBadge}
                  </span>
                </small>
              </div>
              {user.google_linked ? (
                <button type="button" className="ax-linkbtn" onClick={unlinkGoogle}>{c.unlinkGoogle}</button>
              ) : (
                <a className="lp-btn lp-btn-ghost lp-btn-sm" href={apiUrl(`/site-auth/google/start?lang=${lang}&mode=link&next=${encodeURIComponent(accountPath('account', lang))}`)}>
                  {c.linkGoogle}
                </a>
              )}
            </div>
          )}

          {msg && <p className="ax-note is-ok" role="status">{msg}</p>}
          <ErrorLine text={error} />
        </div>
      </section>

      <section className="ax-prof-card ax-sess-card">
        <div className="ax-sess-head">
          <div className="ax-sess-head-top">
            <div className="ax-sess-head-left">
              <span className="ax-prof-card-ico" aria-hidden><LaptopOutlined /></span>
              <div className="ax-sess-title-row">
                <h2>{c.sessionsTitle}</h2>
                {!sessionsLoading && (
                  <span className="ax-sess-badge">{c.sessionsCount(devices.length)}</span>
                )}
              </div>
            </div>

            {otherDevices.length > 0 && (
              <button
                type="button"
                className="ax-sess-revoke-all"
                disabled={bulkBusy || sessionsLoading}
                onClick={() => void revokeAllOthers()}
              >
                {bulkBusy && <LoadingOutlined />}
                <span>{c.signOutOthers(otherDevices.length)}</span>
              </button>
            )}
          </div>
          <p>{c.sessionsSub}</p>
        </div>

        {sessMsg && <p className="ax-note is-ok ax-sess-notice" role="status">{sessMsg}</p>}
        <ErrorLine text={sessError} />

        {sessionsLoading ? (
          <p className="ax-loading" role="status"><LoadingOutlined /></p>
        ) : (
          <div className="ax-sess-body">
            {currentDevice && (() => {
              const info = classifyDevice(currentDevice.device);
              return (
                <div className="ax-sess-current">
                  <span className="ax-sess-ico is-current" aria-hidden>
                    {info.kind === 'mobile' ? <MobileOutlined /> : <DesktopOutlined />}
                  </span>
                  <div className="ax-sess-meta">
                    <div className="ax-sess-name-row">
                      <strong>{deviceText(currentDevice.device, lang)}</strong>
                      <span className="ax-sess-live"><i aria-hidden /> {c.thisDevice}</span>
                    </div>
                    <small>
                      {c.activeNow}
                      {typeof currentDevice.age_seconds === 'number' && currentDevice.age_seconds >= 60
                        ? ` · ${c.signedInAgo(ago(lang, currentDevice.age_seconds, c.justNow))}`
                        : ''}
                    </small>
                  </div>
                </div>
              );
            })()}

            {otherDevices.length === 0 ? (
              <p className="ax-sess-empty">
                <CheckCircleFilled aria-hidden />
                <span>{c.noOtherDevices}</span>
              </p>
            ) : (
              <div className="ax-sess-others">
                <div className="ax-sess-subbar">
                  <span className="ax-sess-sublbl">{c.otherDevicesLabel(otherDevices.length)}</span>
                  {showFilters && (
                    <div className="ax-sess-filters" role="group" aria-label={c.sessionsTitle}>
                      <button
                        type="button"
                        className={`ax-sess-fbtn${activeFilter === 'all' ? ' is-active' : ''}`}
                        onClick={() => setFilter('all')}
                      >
                        {c.filterAll}
                      </button>
                      <button
                        type="button"
                        className={`ax-sess-fbtn${activeFilter === 'desktop' ? ' is-active' : ''}`}
                        onClick={() => setFilter('desktop')}
                      >
                        {c.filterDesktop} ({desktopCount})
                      </button>
                      <button
                        type="button"
                        className={`ax-sess-fbtn${activeFilter === 'mobile' ? ' is-active' : ''}`}
                        onClick={() => setFilter('mobile')}
                      >
                        {c.filterMobile} ({mobileCount})
                      </button>
                    </div>
                  )}
                </div>

                <ul className={`ax-sess-list${expanded ? ' is-expanded' : ''}`}>
                  {visibleOthers.map(d => {
                    const info = classifyDevice(d.device);
                    const isRevoking = revokingId === d.id;
                    return (
                      <li key={d.id} className="ax-sess-row">
                        <span className={`ax-sess-ico is-${info.kind}`} aria-hidden>
                          {info.kind === 'mobile' ? <MobileOutlined /> : <DesktopOutlined />}
                        </span>
                        <div className="ax-sess-meta">
                          <strong>{deviceText(d.device, lang)}</strong>
                          <small>{c.lastSeen(ago(lang, d.idle_seconds, c.justNow))}</small>
                        </div>
                        <button
                          type="button"
                          className="ax-sess-revoke"
                          disabled={isRevoking || bulkBusy}
                          onClick={() => void endDevice(d)}
                        >
                          {isRevoking ? <LoadingOutlined /> : c.signOutDevice}
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {hiddenCount > 0 && (
                  <button
                    type="button"
                    className="ax-sess-toggle"
                    onClick={() => setExpanded(v => !v)}
                  >
                    {expanded ? <UpOutlined aria-hidden /> : <DownOutlined aria-hidden />}
                    <span>{expanded ? c.showFewerDevices : c.showAllDevices(filteredOthers.length, hiddenCount)}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        <div className="ax-row ax-prof-signout">
          <button type="button" className="lp-btn lp-btn-ghost lp-btn-sm" onClick={() => void signOut(false)}>
            <LogoutOutlined aria-hidden />
            <span>{c.signOutThisDevice}</span>
          </button>
          <button
            type="button"
            className="ax-sess-all-link"
            onClick={() => {
              if (typeof window !== 'undefined' && window.confirm(c.signOutEverywhereConfirm)) {
                void signOut(true);
              }
            }}
          >
            {c.signOutEverywhere}
          </button>
        </div>
      </section>
    </div>
  );
}

/** The account page an address shows. */
export default function AccountRoute({ lang, page }: { lang: Lang; page: AccountPage }) {
  switch (page) {
    case 'signIn': return <SignInPage lang={lang} />;
    case 'signUp': return <SignUpPage lang={lang} />;
    case 'forgot': return <ForgotPage lang={lang} />;
    case 'complete': return <CompletePage lang={lang} />;
    case 'subscription': return <SubscriptionPage lang={lang} />;
    default: return <AccountPage lang={lang} />;
  }
}
