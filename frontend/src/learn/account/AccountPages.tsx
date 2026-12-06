// The account pages of the website: sign in, sign up (with the email code),
// forgotten password, the last step of a Google sign-up, and "My account".
// Pre-rendered as empty forms (never indexed); what depends on the person
// appears once the page runs in the browser.
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRightOutlined, BarChartOutlined, CalendarOutlined, CheckCircleFilled,
  CreditCardOutlined, CrownFilled, DesktopOutlined, DownOutlined, ExperimentOutlined, EyeInvisibleOutlined,
  EyeOutlined, InfoCircleOutlined, LaptopOutlined, LoadingOutlined, LockOutlined,
  LogoutOutlined, MailOutlined, MobileOutlined, ReadOutlined,
  SafetyCertificateOutlined, UpOutlined, UserOutlined, WhatsAppOutlined,
} from '@ant-design/icons';
import { LearnShell, useMounted } from '../shell';
import { hubPath, progressPath } from '../paths';
import type { Lang } from '../types';
import { apiUrl, siteApi, type ApiError } from './api';
import { launchExamPortalWithConfirm } from './billingApi';
import { ACCOUNT_COPY, errorText } from './copy';
import { countries, guessCountry } from './countries';
import { GoogleButton, GoogleMark } from './GoogleButton';
import { resolveUserBadge } from './identity';
import { accountPath, safeNext, type AccountPage } from './paths';
import {
  countryFlag, FRENCH_LEVEL_OPTIONS, phoneRule, splitWhatsAppNumber, validateWhatsAppInput,
  type FrenchLevelOption, type FrenchLevelValue,
} from './phone';
import SubscriptionPage from './SubscriptionPage';
import { loadAccount, setAccount, signedIn, signOut, useAccount, type SiteAccess, type SiteUser } from './store';
import './account.css';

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

function Frame({ lang, page, title, sub, children, aside = true }: { lang: Lang; page: AccountPage; title: string; sub?: string; children: ReactNode; aside?: boolean }) {
  const c = ACCOUNT_COPY[lang];
  const alternates = { en: accountPath(page, 'en'), fr: accountPath(page, 'fr') };
  return (
    <LearnShell lang={lang} alternates={alternates} seo={{ title: `${title} | Learn French with Natives`, description: sub || title, path: alternates[lang], noindex: true }}>
      <section className="ax-wrap">
        <div className={`lp-wrap ax-grid${aside ? '' : ' is-single'}`}>
          <div className="ax-card">
            <span className="lp-eyebrow ax-card-eyebrow">Learn French with Natives</span>
            <h1 className="ax-title">{title}</h1>
            {sub && <p className="ax-sub">{sub}</p>}
            {children}
          </div>
          {aside && (
            <aside className="ax-aside" aria-label={c.signUpTitle}>
              <span className="lp-eyebrow is-light">{c.asideEyebrow}</span>
              <ul className="ax-aside-list">
                {c.perks.map((p, i) => (
                  <li key={p}>
                    <span className="ax-aside-num" aria-hidden>0{i + 1}</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p className="ax-aside-foot">{c.asideTrust}</p>
            </aside>
          )}
        </div>
      </section>
    </LearnShell>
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

function PasswordInput({ c, value, onChange, autoComplete, id }: { c: Copy; value: string; onChange: (v: string) => void; autoComplete: string; id?: string }) {
  const [show, setShow] = useState(false);
  return (
    <span className="ax-pass">
      <input id={id} type={show ? 'text' : 'password'} value={value} onChange={e => onChange(e.target.value)} autoComplete={autoComplete} required maxLength={128} />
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

function ExistingAccountAlert({ lang, next }: { lang: Lang; next: string }) {
  const c = ACCOUNT_COPY[lang];
  return (
    <div className="ax-exists" role="alert">
      <p className="ax-exists-t">{c.emailExistsTitle}</p>
      <p className="ax-exists-p">{c.emailExistsText}</p>
      <div className="ax-exists-links">
        <Link to={accountPath('signIn', lang, next)} className="lp-btn lp-btn-primary">{c.signIn}</Link>
        <Link to={accountPath('forgot', lang)} className="lp-btn lp-btn-ghost">{c.forgot}</Link>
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

export function SignInPage({ lang }: { lang: Lang }) {
  const c = ACCOUNT_COPY[lang];
  const q = useQuery();
  const navigate = useNavigate();
  const account = useAccount();
  const next = useNext(lang);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const linking = q.get('link') === 'google';

  useEffect(() => {
    const e = q.get('error');
    if (e) setError(errorText(lang, { code: e }));
    if (linking && q.get('email')) setEmail(q.get('email') || '');
  }, [q, lang, linking]);
  // Already signed in: exam-only learners entering the login screen go straight to the Exam Simulator Portal.
  useEffect(() => {
    if (!account.user || linking) return;
    const isDefaultTarget =
      next === accountPath('account', lang) || next === accountPath('account', 'en') || next === accountPath('account', 'fr');
    if (account.user.role === 'learner' && account.access.plan === 'exam' && isDefaultTarget && !q.get('next')) {
      navigate(`${accountPath('account', lang)}?launch_portal=1`, { replace: true });
      return;
    }
    navigate(next, { replace: true });
  }, [account.user, account.access.plan, linking, next, q, lang, navigate]);

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    setBusy(true);
    setError('');
    try {
      const data = await siteApi<{ user: SiteUser; access: SiteAccess; next?: string }>(linking ? '/site-auth/google/link' : '/site-auth/login', { body: linking ? { password } : { email, password } });
      signedIn(data);
      const target = data.next ? safeNext(data.next, lang) : next;
      clearPostAuthNext();
      const isDefaultAccount =
        target === accountPath('account', lang) || target === accountPath('account', 'en') || target === accountPath('account', 'fr');
      if (data.user?.role === 'learner' && data.access?.plan === 'exam' && isDefaultAccount) {
        const res = await launchExamPortalWithConfirm(lang);
        if (res.ok) return;
        if (res.error) {
          navigate(`${accountPath('account', lang)}?portal_error=${encodeURIComponent(res.error)}`, { replace: true });
          return;
        }
      }
      navigate(target, { replace: true });
    } catch (e) {
      setError(errorText(lang, asError(e)));
      setBusy(false);
    }
  };

  return (
    <Frame lang={lang} page="signIn" title={linking ? c.linkGoogleTitle : c.signInTitle} sub={linking ? c.linkGoogleText(email) : c.signInSub}>
      {!linking && <AuthTabs lang={lang} active="signIn" next={next} />}
      {!linking && <CheckoutIntentBanner lang={lang} next={next} />}
      {!linking && account.google && (
        <>
          <GoogleButton lang={lang} next={next} label={c.google} />
          <p className="ax-or"><span>{c.orDivider}</span></p>
        </>
      )}
      <form className="ax-form" onSubmit={submit} noValidate={false}>
        {!linking && (
          <Field label={c.email}>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" required maxLength={254} />
          </Field>
        )}
        <Field
          label={c.password}
          right={!linking ? <Link to={accountPath('forgot', lang)} className="ax-inline-link">{c.forgot}</Link> : undefined}
        >
          <PasswordInput c={c} value={password} onChange={setPassword} autoComplete="current-password" />
        </Field>
        <ErrorLine text={error} />
        <button type="submit" className="lp-btn lp-btn-primary ax-submit" disabled={busy}>
          {busy ? <LoadingOutlined /> : <LockOutlined />}{linking ? c.linkGoogleButton : c.signIn}
        </button>
      </form>
      {!linking && (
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
    first_name: '',
    email: '',
    password: '',
    country: '',
    whatsapp: '',
    french_level: '' as '' | FrenchLevelValue,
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
  const set = <K extends keyof typeof f>(k: K) => (v: (typeof f)[K]) => setF(x => ({ ...x, [k]: v }));

  useEffect(() => {
    shownAt.current = Date.now();
    setF(x => (x.country ? x : { ...x, country: guessCountry() }));
  }, []);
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

    setBusy(true);
    try {
      const data = await siteApi<{ handle: string; resend_in: number }>('/site-auth/signup', {
        body: {
          ...f,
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
      {existingEmail && <ExistingAccountAlert lang={lang} next={next} />}
      {account.google && (
        <>
          <GoogleButton lang={lang} next={next} label={c.googleSignUp} mode="signup" />
          <p className="ax-or"><span>{c.orDivider}</span></p>
        </>
      )}
      <form className="ax-form" onSubmit={e => { e.preventDefault(); send(); }}>
        <div className="ax-form-split">
          <Field label={c.firstName}>
            <input value={f.first_name} onChange={e => set('first_name')(e.target.value)} autoComplete="given-name" required maxLength={50} />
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
        <Field label={c.password} hint={c.passwordHint}>
          <PasswordInput c={c} value={f.password} onChange={v => set('password')(v)} autoComplete="new-password" />
          <PasswordStrengthMeter password={f.password} c={c} />
        </Field>
        {/* Left empty by people, filled by robots. */}
        <input className="ax-hp" tabIndex={-1} autoComplete="off" aria-hidden value={f.website} onChange={e => set('website')(e.target.value)} name="website" />
        <label className="ax-check">
          <input type="checkbox" checked={f.terms} onChange={e => set('terms')(e.target.checked)} required />
          <span><TermsLine c={c} lang={lang} /></span>
        </label>
        <label className="ax-check">
          <input type="checkbox" checked={f.marketing} onChange={e => set('marketing')(e.target.checked)} />
          <span>{c.marketing}</span>
        </label>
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

export function ForgotPage({ lang }: { lang: Lang }) {
  const c = ACCOUNT_COPY[lang];
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [handle, setHandle] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const ask = async (ev: FormEvent) => {
    ev.preventDefault();
    setBusy(true);
    setError('');
    try {
      const data = await siteApi<{ handle: string }>('/site-auth/password/forgot', { body: { email, lang } });
      setHandle(data.handle);
    } catch (e) {
      setError(errorText(lang, asError(e)));
    } finally {
      setBusy(false);
    }
  };
  const reset = async (ev: FormEvent) => {
    ev.preventDefault();
    setBusy(true);
    setError('');
    try {
      const data = await siteApi<{ signed_in: boolean; user?: SiteUser; access?: SiteAccess }>('/site-auth/password/reset', { body: { handle, code, password } });
      if (data.signed_in && data.user && data.access) {
        signedIn({ user: data.user, access: data.access });
        navigate(accountPath('account', lang), { replace: true });
      } else setDone(true);
    } catch (e) {
      setError(errorText(lang, asError(e)));
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <Frame lang={lang} page="forgot" title={c.forgotTitle} sub={c.resetDone} aside={false}>
        <Link to={accountPath('signIn', lang)} className="lp-btn lp-btn-primary">{c.backToSignIn}</Link>
      </Frame>
    );
  }
  return (
    <Frame lang={lang} page="forgot" title={c.forgotTitle} sub={handle ? c.resetCodeSub(email) : c.forgotSub} aside={false}>
      {!handle ? (
        <form className="ax-form" onSubmit={ask}>
          <Field label={c.email}>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" required maxLength={254} />
          </Field>
          <ErrorLine text={error} />
          <button type="submit" className="lp-btn lp-btn-primary ax-submit" disabled={busy}>{busy ? <LoadingOutlined /> : <MailOutlined />}{c.sendCode}</button>
        </form>
      ) : (
        <form className="ax-form" onSubmit={reset}>
          <Field label={c.codeLabel}>
            <input className="ax-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code}
              onChange={e => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))} required autoFocus />
          </Field>
          <Field label={c.newPassword} hint={c.passwordHint}>
            <PasswordInput c={c} value={password} onChange={setPassword} autoComplete="new-password" />
            <PasswordStrengthMeter password={password} c={c} />
          </Field>
          <ErrorLine text={error} />
          <button type="submit" className="lp-btn lp-btn-primary ax-submit" disabled={busy || code.length !== 6}>{busy ? <LoadingOutlined /> : <LockOutlined />}{c.resetButton}</button>
        </form>
      )}
      <div className="ax-links"><Link to={accountPath('signIn', lang)}>{c.backToSignIn}</Link></div>
    </Frame>
  );
}

// ── Google sign-up: the last step ──

export function CompletePage({ lang }: { lang: Lang }) {
  const c = ACCOUNT_COPY[lang];
  const navigate = useNavigate();
  const [pending, setPending] = useState<{ email: string; first_name: string; last_name: string; next?: string | null } | null>(null);
  const [f, setF] = useState({
    first_name: '',
    last_name: '',
    country: '',
    whatsapp: '',
    french_level: '' as '' | FrenchLevelValue,
    terms: false,
    marketing: false,
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [existingEmail, setExistingEmail] = useState(false);

  useEffect(() => {
    siteApi<{ email: string; first_name: string; last_name: string; next?: string | null }>('/site-auth/google/pending')
      .then(p => { setPending(p); setF(x => ({ ...x, first_name: p.first_name, last_name: p.last_name, country: guessCountry() })); })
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

    setBusy(true);
    try {
      const data = await siteApi<{ user: SiteUser; access: SiteAccess; next?: string }>('/site-auth/google/complete', {
        body: { ...f, whatsapp: wp.e164, french_level: f.french_level, lang },
      });
      signedIn(data);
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
      {existingEmail && <ExistingAccountAlert lang={lang} next={hubPath(lang)} />}
      {pending ? (
        <form className="ax-form" onSubmit={submit}>
          <div className="ax-form-split">
            <Field label={c.firstName}>
              <input value={f.first_name} onChange={e => setF(x => ({ ...x, first_name: e.target.value }))} autoComplete="given-name" required maxLength={50} />
            </Field>
            <Field label={c.country}>
              <CountrySelect lang={lang} c={c} value={f.country} onChange={v => setF(x => ({ ...x, country: v }))} />
            </Field>
          </div>
          <WhatsAppInput lang={lang} c={c} country={f.country} value={f.whatsapp} onChange={v => setF(x => ({ ...x, whatsapp: v }))} />
          <FrenchLevelPicker lang={lang} c={c} value={f.french_level} onChange={v => setF(x => ({ ...x, french_level: v }))} />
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

function formatLevelSummary(opt: FrenchLevelOption | null, lang: Lang): string {
  if (!opt) return '';
  if (opt.value === 'beginner') return `${opt.badge} · ${opt.label[lang]}`;
  const descriptor = opt.desc[lang].split('—')[0]?.trim();
  return descriptor ? `${opt.badge} · ${descriptor}` : opt.badge;
}

function formatShortDate(iso: string | null | undefined, lang: Lang, withDay = false): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString(
    lang === 'fr' ? 'fr-CA' : 'en-CA',
    withDay ? { year: 'numeric', month: 'short', day: 'numeric' } : { year: 'numeric', month: 'short' },
  );
}

function ago(lang: Lang, seconds: number, justNowLabel?: string) {
  if (seconds < 60 && justNowLabel) return justNowLabel;
  if (typeof Intl === 'undefined' || typeof Intl.RelativeTimeFormat === 'undefined') return '';
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });
  if (seconds < 60) return rtf.format(0, 'minute');
  if (seconds < 3600) return rtf.format(-Math.max(1, Math.round(seconds / 60)), 'minute');
  if (seconds < 86400) return rtf.format(-Math.max(1, Math.round(seconds / 3600)), 'hour');
  return rtf.format(-Math.max(1, Math.round(seconds / 86400)), 'day');
}

export function AccountPage({ lang }: { lang: Lang }) {
  const c = ACCOUNT_COPY[lang];
  const account = useAccount();
  const navigate = useNavigate();
  const q = useQuery();
  const { user, access, mode } = account;
  const identity = resolveUserBadge(account, lang);
  const [sessionCount, setSessionCount] = useState<number | null>(null);
  const [launchingPortal, setLaunchingPortal] = useState(false);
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
  const levelBadge = user.french_level ? FRENCH_LEVEL_OPTIONS.find(o => o.value === user.french_level) || null : null;
  const levelSummaryText = formatLevelSummary(levelBadge, lang);
  const memberSince = formatShortDate(user.created_at, lang);
  const untilDate = formatShortDate(access.premium?.until || access.exam?.until, lang, true);
  const hasPaidPlan = access.level === 'premium';
  const isStandard = hasPaidPlan && (access.plan === 'standard' || access.premium?.tier === 'standard');
  const isExamOnly = !hasPaidPlan && Boolean(access.exam);
  const hasExamPortal = Boolean(access.exam);
  const isPremium = hasPaidPlan && !isStandard;
  const showUpgradeCta = !isPremium && !access.staff;
  const variant = identity?.variant ?? (isStandard ? 'standard' : isPremium ? 'premium' : isExamOnly ? 'exam' : 'free');
  const tierLabel = access.staff
    ? (identity?.badge || 'Team')
    : hasPaidPlan
      ? (isStandard ? 'Standard' : c.levelPremium)
      : isExamOnly
        ? (lang === 'fr' ? 'Simulateur d’examen' : 'Exam Simulator')
        : mode === 'free'
          ? c.freeBadge
          : c.levelFree;
  const planSummarySub = access.staff || (mode === 'free' && !hasPaidPlan && !isExamOnly)
    ? c.allAccessUnlocked
    : isStandard && hasExamPortal
      ? (untilDate
          ? (lang === 'fr' ? `Cours jusqu’au ${untilDate} · Simulateur d’examen actif` : `Courses until ${untilDate} · Exam Portal active`)
          : (lang === 'fr' ? 'Cours Standard et Simulateur d’examen actifs' : 'Standard courses and Exam Portal active'))
      : untilDate
        ? (isExamOnly
            ? (lang === 'fr' ? `Portail d’examen jusqu’au ${untilDate} · Cours gratuits uniquement` : `Exam Portal until ${untilDate} · Courses not included`)
            : c.until(untilDate))
        : access.premium?.via === 'company'
          ? c.viaCompany
          : c.levelFreeText;
  const emailLangName = (user.lang || lang) === 'fr' ? 'Français' : 'English';
  const sessionHeadline = sessionCount === null
    ? c.checkingSessions
    : `${sessionCount} ${sessionCount === 1
      ? (lang === 'fr' ? 'session active' : 'active session')
      : (lang === 'fr' ? 'sessions actives' : 'active sessions')}`;

  return (
    <LearnShell
      lang={lang}
      alternates={alternates}
      seo={{ title: `${c.profileTitle} | Learn French with Natives`, description: c.profileSub, path: alternates[lang], noindex: true }}
    >
      <header className="ax-prof-hero">
        <div className="lp-wrap ax-prof-hero-in">
          <div className="ax-prof-who">
            <span className={`ax-prof-ava is-${variant}`} aria-hidden>
              {(user.first_name || user.email).slice(0, 1).toUpperCase()}
            </span>
            <div className="ax-prof-id">
              <span className="ax-prof-eyebrow">
                {lang === 'fr' ? 'LEARN FRENCH WITH NATIVES · COMPTE' : 'LEARN FRENCH WITH NATIVES · ACCOUNT'}
              </span>
              <div className="ax-prof-title-row">
                <h1>{fullName}</h1>
                <span className={`ax-prof-tier is-${variant}`}>
                  {isPremium && <CrownFilled aria-hidden />}
                  {tierLabel}
                </span>
              </div>
              <p className="ax-prof-email">
                <span>{user.email}</span>
                {user.email_verified && (
                  <span className="ax-prof-ver">
                    <CheckCircleFilled aria-hidden /> {c.accountVerified}
                  </span>
                )}
              </p>
              {(countryLabel || levelSummaryText || memberSince) && (
                <div className="ax-prof-chips">
                  {countryLabel && (
                    <span className="ax-prof-chip">
                      <span aria-hidden>{countryFlag(user.country || '')}</span> {countryLabel}
                    </span>
                  )}
                  {levelSummaryText && (
                    <span className="ax-prof-chip is-lvl">{levelSummaryText}</span>
                  )}
                  {memberSince && (
                    <span className="ax-prof-chip">
                      <CalendarOutlined aria-hidden /> {c.memberSince(memberSince)}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="ax-prof-actions">
            {hasExamPortal && (
              <button
                type="button"
                className="ax-prof-btn-primary"
                disabled={launchingPortal}
                onClick={() => void openExamPortal()}
              >
                {launchingPortal ? <LoadingOutlined aria-hidden /> : <ExperimentOutlined aria-hidden />}
                <span>{lang === 'fr' ? 'Ouvrir le simulateur d’examen' : 'Open Exam Simulator'}</span>
                <ArrowRightOutlined aria-hidden />
              </button>
            )}
            <Link to={progressPath(lang)} className={hasExamPortal ? 'ax-prof-btn-glass' : 'ax-prof-btn-primary'}>
              <BarChartOutlined aria-hidden />
              <span>{c.dashboardBtn}</span>
              <ArrowRightOutlined aria-hidden />
            </Link>
            <Link
              to={accountPath('subscription', lang)}
              className={`ax-prof-btn-glass${showUpgradeCta ? ' is-accent' : ''}`}
            >
              {showUpgradeCta ? <CrownFilled aria-hidden /> : <CreditCardOutlined aria-hidden />}
              <span>{showUpgradeCta ? c.upgradeToPremium : c.manageSubscription}</span>
            </Link>
            {user.portal && (
              <a className="ax-prof-btn-glass" href="/app">
                <span>{c.portalLink}</span>
                <ArrowRightOutlined aria-hidden />
              </a>
            )}
          </div>
        </div>
      </header>

      <section className="ax-prof-wrap">
        <div className="lp-wrap ax-prof-shell">
          {notice && <p className={`ax-note${q.get('error') ? ' is-warn' : ' is-ok'}`} role="status">{notice}</p>}
          <ErrorLine text={portalError} />

          <div className="ax-prof-summary">
            <article className="ax-sum-card">
              <div className="ax-sum-top">
                <span className="ax-sum-ico is-navy" aria-hidden><CreditCardOutlined /></span>
                <span className="ax-sum-lbl">{c.summaryPlan}</span>
              </div>
              <strong className="ax-sum-val">{tierLabel}</strong>
              <p className="ax-sum-sub">{planSummarySub}</p>
              <Link to={accountPath('subscription', lang)} className="ax-sum-link">
                {showUpgradeCta ? c.upgradeToPremium : c.manageSubscription} <ArrowRightOutlined aria-hidden />
              </Link>
            </article>

            <article className="ax-sum-card">
              <div className="ax-sum-top">
                <span className="ax-sum-ico is-crimson" aria-hidden><ReadOutlined /></span>
                <span className="ax-sum-lbl">{c.summaryLearning}</span>
              </div>
              <strong className="ax-sum-val">
                {levelSummaryText || c.levelNotSet}
              </strong>
              <p className="ax-sum-sub">
                {countryLabel ? `${countryFlag(user.country || '')} ${countryLabel} · ` : ''}{emailLangName}
              </p>
            </article>

            <article className="ax-sum-card">
              <div className="ax-sum-top">
                <span className="ax-sum-ico is-emerald" aria-hidden><SafetyCertificateOutlined /></span>
                <span className="ax-sum-lbl">{c.summarySecurity}</span>
              </div>
              <strong className="ax-sum-val">{sessionHeadline}</strong>
              <p className="ax-sum-sub">
                {user.has_password ? c.passwordSetShort : c.passwordMissingShort}
                {' · '}
                {user.google_linked ? c.googleOnShort : c.googleOffShort}
              </p>
            </article>
          </div>

          <div className="ax-prof-grid">
            <DetailsCard lang={lang} c={c} user={user} />
            <SecurityCard
              lang={lang}
              c={c}
              user={user}
              google={account.google}
              onSessionCountChange={setSessionCount}
            />
          </div>
        </div>
      </section>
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
                      <strong>{currentDevice.device}</strong>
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
                          <strong>{d.device}</strong>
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
