// What a locked lesson or exercise shows instead of its content: who may open
// it, and the next step (a free account, or Premium).
import { Link, useLocation } from 'react-router-dom';
import { CrownFilled, LoadingOutlined, LockOutlined, UnlockOutlined } from '@ant-design/icons';
import { canOpen, type Tier } from '../access';
import { planTicketPath } from '../support/planTicket';
import type { Lang } from '../types';
import type { BillingPeriod, PaidPlanTier } from './billingApi';
import { ACCOUNT_COPY } from './copy';
import { GoogleButton } from './GoogleButton';
import { accountPath } from './paths';
import { missingHalf } from './planRules';
import { freeForAllCopy, isTierLocked, useAccount } from './store';
import './account.css';

/**
 * "Ask for Premium" while the plan cannot be paid online: a support ticket already
 * written for it (support/planTicket.ts). The learner reads it and sends it there;
 * nothing is sent from here.
 */
export function PremiumRequest({ lang, label, plan, period, onGo }: {
  lang: Lang;
  /** The button's words, when the page wants others than the plan's own (see below). */
  label?: string;
  /** The plan asked for, when the page knows it; otherwise the one the learner's plan calls for. */
  plan?: PaidPlanTier;
  /** The duration chosen, when the page has one. */
  period?: BillingPeriod | null;
  /** Called on the way to the ticket (a window closes itself). */
  onGo?: () => void;
}) {
  const c = ACCOUNT_COPY[lang];
  const account = useAccount();
  const { pathname } = useLocation();
  // The holder of one half of Premium asks for the other half, never for Premium (planRules.ts).
  const asked = plan ?? missingHalf(account.access) ?? 'premium';
  const askLabel = label || (asked === 'standard' ? c.requestStandard : asked === 'exam' ? c.requestExamSimulator : c.premiumAsk);
  return (
    <div className="ax-request">
      {/* A request sent the earlier way (before tickets) is still open. */}
      {account.premiumRequest && <p className="ax-note is-ok" role="status">{c.premiumAsked}</p>}
      <Link to={planTicketPath(lang, asked, period)} state={{ from: pathname }} className="lp-btn lp-btn-primary" onClick={onGo}>
        <CrownFilled />{askLabel}
      </Link>
    </div>
  );
}

/** The lock card: a visitor is invited to sign up, a free account to ask for Premium. */
export function AccessGate({ lang, tier, kind = 'lesson', next }: { lang: Lang; tier: Tier; kind?: 'lesson' | 'item'; /** Where to come back, when the address alone does not say it. */ next?: string }) {
  const c = ACCOUNT_COPY[lang];
  const account = useAccount();
  const { pathname } = useLocation();
  const back = next ?? pathname;
  // Someone signed in on this device and the answer is on its way: their plan may open it.
  // Anyone else sees the gate at once, as in the pre-rendered page (store.ts, INITIAL).
  if (account.status === 'unknown' && account.mode === null) return <p className="ax-opening" role="status"><LoadingOutlined /> {c.checking}</p>;
  const signedIn = !!account.user;
  const premium = tier === 'premium';
  const title = premium ? (kind === 'item' ? c.lockItemTitle : c.lockPremiumTitle) : c.lockFreeTitle;
  // The Exam Simulator is already theirs: the courses come with Standard, and the two together are Premium.
  const addStandard = signedIn && premium && missingHalf(account.access) === 'standard';
  const text = addStandard ? c.lockAddStandard : kind === 'item'
    ? (premium ? c.lockItemPremium : c.lockItemFree)
    : premium ? (signedIn ? c.lockPremiumFree : c.lockPremiumVisitor) : c.lockFreeText;
  return (
    <div className={`ax-gate${premium ? ' is-premium' : ''}`}>
      <p className="ax-gate-t">{premium ? <CrownFilled aria-hidden /> : <LockOutlined aria-hidden />} {title}</p>
      <p className="ax-gate-text">{text}</p>
      {signedIn && premium ? (
        account.payments
          ? <div className="lp-hero-ctas"><Link to={accountPath('subscription', lang)} className="lp-btn lp-btn-primary"><CrownFilled />{addStandard ? c.addStandard : c.seePrices}</Link></div>
          : <PremiumRequest lang={lang} />
      ) : (
        <div className="ax-gate-actions">
          <div className="lp-hero-ctas">
            <Link to={accountPath('signUp', lang, back)} className="lp-btn lp-btn-primary"><UnlockOutlined />{c.signUp}</Link>
            <Link to={accountPath('signIn', lang, back)} className="lp-btn lp-btn-ghost">{c.signIn}</Link>
          </div>
          {account.google && <GoogleButton lang={lang} next={back} label={c.google} />}
        </div>
      )}
    </div>
  );
}

/**
 * A small label: open to all, free with an account, or Premium.
 * A signed-in learner sees it only on what their plan does not open: « Free
 * account » or « Premium » on something they already have says nothing.
 */
export function TierBadge({ lang, tier, level }: { lang: Lang; tier: Tier; level?: Tier }) {
  const c = ACCOUNT_COPY[lang];
  const account = useAccount();
  if (account.user && !isTierLocked(account, tier)) return null;
  if (tier === 'visitor' || freeForAllCopy(account)) return <span className="ax-badge is-open">{c.freeBadge}</span>;
  const open = level ? canOpen(level, tier) : false;
  if (tier === 'free') return <span className={`ax-badge is-account${open ? ' is-unlocked' : ''}`}>{open ? <UnlockOutlined aria-hidden /> : <LockOutlined aria-hidden />}{c.accountBadge}</span>;
  return <span className={`ax-badge is-premium${open ? ' is-unlocked' : ''}`}><CrownFilled aria-hidden />{c.premiumBadge}</span>;
}

/** On a card's picture, for a signed-in learner whose plan does not open it. */
export function PremiumFlag({ lang }: { lang: Lang }) {
  return <span className="crs-flag is-premium"><CrownFilled aria-hidden />{ACCOUNT_COPY[lang].premiumBadge}</span>;
}
