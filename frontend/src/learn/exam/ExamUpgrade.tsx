// The plans window of the Exam section: Exam Simulator and Premium, with their
// prices for each duration and what each one gives. The learner picks a plan
// and a duration, then goes to the payment; when a plan cannot be bought
// online, the same button opens a support ticket already written for that plan
// and duration (support/planTicket.ts), which the learner sends from there.
// Prices and what is on sale come from the server (Admin billing catalog); the
// payment itself is opened by the server too.
// A learner who already has the courses (Standard) is offered the Exam Simulator
// only: the two together are Premium, so Premium itself is not proposed
// (account/planRules.ts; the server refuses it as well).
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRightOutlined, CheckOutlined, CloseOutlined, CrownFilled, LoadingOutlined, LockOutlined, MailOutlined,
  SafetyCertificateOutlined, TagFilled,
} from '@ant-design/icons';
import { CONTACT_EMAIL } from '../../components/Landing/landingContent';
import {
  DEFAULT_PLAN_CATALOG, PERIOD_MONTHS, fetchPublicBillingCatalog, formatPrice, specialOfferCopy, specialOfferOf,
  type BillingPeriod, type PlanCatalog, type PlanPeriodOffer, type PublicCatalogResponse,
} from '../account/billingApi';
import { CheckoutReviewModal } from '../account/CheckoutReviewModal';
import { accountPath } from '../account/paths';
import { buyStates, canBuyPlan } from '../account/planRules';
import { useAccount } from '../account/store';
import { COURSES } from '../catalog';
import { DICTATIONS } from '../practice/dictation/catalog';
import { planTicketPath } from '../support/planTicket';
import type { Lang } from '../types';
import { heroArt, type HeroTheme } from '../workspace/heroTheme';
import type { SkillKey } from './api';
import { examCopy } from './copy';
import { fmtDate } from './parts';
import '../account/account.css';

export type ExamTier = 'exam' | 'premium';
const TIERS: ExamTier[] = ['exam', 'premium'];
const PERIODS: BillingPeriod[] = ['monthly', 'quarterly', 'semiannual', 'yearly'];
const COURSE_COUNT = COURSES.length;
// The picture beside the plans: the scene of the skill that was clicked (the ones painted for
// the home's big card), and which part of it stays in view when the frame is narrow.
const ART: Record<SkillKey | 'all', { theme: HeroTheme; at: string }> = {
  ce: { theme: 'reading', at: '72% 50%' },
  co: { theme: 'listening', at: '56% 50%' },
  ee: { theme: 'spelling', at: '78% 60%' },
  eo: { theme: 'pronunciation', at: '52% 50%' },
  all: { theme: 'exam', at: '68% 50%' },
};

const periodsOf = (catalog: PlanCatalog, tier: ExamTier) => catalog.tiers[tier]?.periods;
const onSale = (offer: PlanPeriodOffer | undefined) => !!offer && offer.active && offer.amount > 0;

/** The lowest price per month of a plan, across its durations (for "from … / month"). */
export function lowestMonthly(catalog: PlanCatalog | null | undefined, tier: ExamTier, lang: Lang): string | null {
  const periods = catalog?.tiers[tier]?.active ? catalog.tiers[tier]?.periods : null;
  if (!periods) return null;
  let best: { amount: number; currency: string } | null = null;
  for (const p of PERIODS) {
    const offer = periods[p];
    if (!onSale(offer)) continue;
    const amount = Math.round(offer.amount / PERIOD_MONTHS[p]);
    if (!best || amount < best.amount) best = { amount, currency: offer.currency };
  }
  return best ? formatPrice(best.amount, best.currency, lang) : null;
}

export function ExamUpgradeModal({ lang, focus, tier: wanted, onClose }: {
  lang: Lang;
  /** The skill the learner clicked, named in the window. */
  focus?: SkillKey | null;
  tier?: ExamTier;
  onClose: () => void;
}) {
  const c = examCopy(lang);
  const account = useAccount();
  const { pathname } = useLocation();
  const [store, setStore] = useState<PublicCatalogResponse | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [period, setPeriod] = useState<BillingPeriod>('monthly');
  const [chosen, setChosen] = useState<ExamTier | null>(wanted ?? null);
  const [checkout, setCheckout] = useState(false);
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    let alive = true;
    void fetchPublicBillingCatalog(false).then(res => {
      if (!alive) return;
      setStore(res);
      setLoaded(true);
    });
    return () => { alive = false; };
  }, []);

  const requestClose = useCallback(() => {
    if (closeTimer.current) return;
    setCheckout(false);
    setClosing(true);
    closeTimer.current = window.setTimeout(onClose, 180);
  }, [onClose]);
  useEffect(() => () => { if (closeTimer.current) window.clearTimeout(closeTimer.current); }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !checkout) requestClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [checkout, requestClose]);

  const catalog = store?.catalog ?? DEFAULT_PLAN_CATALOG;
  // The courses are already open: the Exam Simulator completes them into Premium.
  const adding = buyStates(account.access).exam === 'add';
  const tiers = useMemo(
    () => TIERS.filter(t => catalog.tiers[t]?.active && canBuyPlan(account.access, t)),
    [catalog, account.access]);
  // The durations at least one plan is sold for.
  const durations = useMemo(
    () => PERIODS.filter(p => tiers.some(t => onSale(periodsOf(catalog, t)?.[p]))),
    [catalog, tiers]);
  const activePeriod = durations.includes(period) ? period : durations[0] ?? 'monthly';
  const months = PERIOD_MONTHS[activePeriod];
  const available = tiers.filter(t => onSale(periodsOf(catalog, t)?.[activePeriod]));
  const tier: ExamTier | null = chosen && available.includes(chosen) ? chosen : available[0] ?? null;

  const view = (t: ExamTier) => {
    const periods = periodsOf(catalog, t)!;
    const offer = periods[activePeriod];
    const monthly = periods.monthly;
    const perMonth = Math.round(offer.amount / months);
    const saved = activePeriod === 'monthly' ? 0
      : offer.discount_pct || (onSale(monthly) ? Math.max(0, Math.round((1 - offer.amount / (monthly.amount * months)) * 100)) : 0);
    return {
      periods, offer, monthly,
      perMonth: formatPrice(perMonth, offer.currency, lang),
      total: formatPrice(offer.amount, offer.currency, lang),
      baseline: activePeriod !== 'monthly' && onSale(monthly) && monthly.amount * months > offer.amount
        ? formatPrice(monthly.amount, monthly.currency, lang) : null,
      saved,
    };
  };
  const selected = tier ? view(tier) : null;
  const premEe = catalog.premium_ee_credits ?? catalog.premium_ai_credits ?? 0;
  const premEo = catalog.premium_eo_credits ?? catalog.premium_ai_credits ?? 0;
  const creditsOf = (t: ExamTier, offer: PlanPeriodOffer) => (t === 'premium'
    ? { ee: premEe, eo: premEo } : { ee: offer.ee_credits ?? 0, eo: offer.eo_credits ?? 0 });
  const names: Record<ExamTier, string> = { exam: c.planExam, premium: c.planPremium };
  const perks = (t: ExamTier | null) => {
    if (!t) return null;
    const { ee, eo } = creditsOf(t, periodsOf(catalog, t)![activePeriod]);
    const lines = t === 'exam' ? c.perksExam(ee, eo) : c.perksPremium(ee, eo, COURSE_COUNT);
    return <>
      {lines.map(line => <li key={line}><CheckOutlined aria-hidden /><span>{line}</span></li>)}
      {t === 'exam' && (adding
        ? <li><CheckOutlined aria-hidden /><span>{c.addKeeps}</span></li>
        : <li className="exu-no"><CloseOutlined aria-hidden /><span>{c.examExcludes}</span></li>)}
    </>;
  };

  // What may be paid online right now: the server lists it, or it is not sold.
  const payable = !!(tier && selected && account.user && account.payments && store?.enabled
    && store.offers.some(o => o.code === selected.offer.code));

  const art = ART[focus ?? 'all'];
  const picture = heroArt(art.theme);
  const subject = encodeURIComponent(tier ? `${names[tier]} · ${c.months(months)}` : 'Exam Simulator');
  const host = typeof document === 'undefined' ? null : document.querySelector('.lp.lx') ?? document.body;
  if (!host) return null;

  return createPortal(
    <>
      <div
        className={`ax-modal-backdrop exu${closing ? ' is-closing' : ''}`}
        role="dialog" aria-modal="true" aria-labelledby="exu-title"
        onClick={e => { if (e.target === e.currentTarget) requestClose(); }}
      >
        <div className={`ax-modal${closing ? ' is-closing' : ''}`}>
          <div className="ax-sheet-grab" aria-hidden />

          <aside className="ax-modal-aside">
            <div className="ax-modal-context">
              <span className="ax-modal-ctx-k">{c.upContext}</span>
              <div className="ax-modal-item">
                {focus && <span className="ax-modal-lvl">{focus.toUpperCase()}</span>}
                <strong>{focus ? c.skill[focus] : c.upAllSkills}</strong>
              </div>
              <p className="ax-modal-ctx-sub">{tier ? `${names[tier]} · ${c.upIncluded}` : c.upIncluded}</p>
            </div>
            {picture && (
              <div className="exu-art" aria-hidden>
                <div className="exu-art-in">
                  <img src={picture.large} alt="" decoding="async" draggable={false} style={{ objectPosition: art.at }} />
                </div>
              </div>
            )}
            <ul className="ax-modal-benefits" aria-label={c.upIncluded}>{perks(tier)}</ul>
            {payable && <p className="ax-modal-foot"><SafetyCertificateOutlined aria-hidden /><span>{c.upSecure}</span></p>}
          </aside>

          <div className="ax-modal-main">
            <div className="ax-modal-scroll">
              <div className="ax-modal-head">
                <h2 id="exu-title">{adding ? c.addTitle : c.upTitle}</h2>
                <p>{adding ? c.addDesc : c.upDesc}</p>
              </div>

              {adding && loaded && tiers.length > 0 && (
                <div className="ax-plan-add" role="note">
                  <span className="ax-plan-add-ico" aria-hidden><CrownFilled /></span>
                  <div>
                    <strong>{c.addNoteTitle}</strong>
                    <p>{c.addNoteText(account.access.premium?.until ? fmtDate(account.access.premium.until, c) : null)}</p>
                  </div>
                </div>
              )}

              {!loaded ? (
                <div className="exu-wait" role="status"><LoadingOutlined /> {c.opening}</div>
              ) : tiers.length && durations.length ? (
                <div className="ax-modal-picker">
                  <div className={`ax-seg-bar${durations.length === 4 ? ' is-four' : ''}`} role="tablist" aria-label={c.upDuration}
                    style={durations.length === 4 ? undefined : { gridTemplateColumns: `repeat(${durations.length}, minmax(0, 1fr))` }}>
                    {durations.map(p => {
                      const cut = p === 'monthly' ? 0 : catalog.discounts[p] || 0;
                      return (
                        <button key={p} type="button" role="tab" aria-selected={activePeriod === p}
                          className={`ax-seg-btn${activePeriod === p ? ' is-active' : ''}`} onClick={() => setPeriod(p)}>
                          <span>{c.months(PERIOD_MONTHS[p])}</span>
                          {cut > 0 && <em className="ax-seg-save">-{cut}%</em>}
                        </button>
                      );
                    })}
                  </div>

                  <div className="ax-plan-opts" role="radiogroup" aria-label={c.upTitle}>
                    {tiers.map(t => {
                      const sold = available.includes(t);
                      const v = sold ? view(t) : null;
                      const on = tier === t;
                      const special = sold ? specialOfferOf(catalog, t) : null;
                      const offer = special ? specialOfferCopy(lang, special) : null;
                      return (
                        <button key={t} type="button" role="radio" aria-checked={on} disabled={!sold}
                          className={`ax-plan-opt is-${t}${offer ? ' has-offer' : ''}${on ? ' is-selected' : ''}${sold ? '' : ' exu-off'}`}
                          onClick={() => setChosen(t)}>
                          <div className="ax-plan-opt-left">
                            <span className="ax-plan-radio" aria-hidden />
                            <div className="ax-plan-opt-copy">
                              <div className="ax-plan-opt-title">
                                <strong>{names[t]}</strong>
                                <span className="ax-plan-pop">{t === 'premium' && <CrownFilled aria-hidden />} {t === 'premium' ? c.tagPremium : adding ? c.addTag : c.tagExam}</span>
                                {offer && <span className="ax-plan-offer"><TagFilled aria-hidden /> {offer.tag}</span>}
                              </div>
                              <p className="ax-plan-opt-sub">{t === 'exam' ? (adding ? c.addSub : c.subExam) : c.subPremium}</p>
                              {offer && <p className="ax-plan-offer-note">{offer.until}</p>}
                              <p className="ax-plan-opt-meta">
                                {v ? `${c.billedOnce(v.total, months)} · ${v.offer.recurring ? c.renews : c.oneTime}` : c.notThisDuration}
                              </p>
                            </div>
                          </div>
                          {v && (
                            <div className="ax-plan-opt-price">
                              <div className="ax-plan-opt-amt"><strong>{v.perMonth}</strong><span>{c.perMonth}</span></div>
                              {(v.baseline || v.saved > 0) && (
                                <div className="ax-plan-opt-disc">
                                  {v.baseline && <s>{v.baseline}</s>}
                                  {v.saved > 0 && <em>-{v.saved}%</em>}
                                </div>
                              )}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* On a phone the list beside the plans is hidden: the same list, under them. */}
                  <ul className="ax-modal-free-mobile" aria-label={c.upIncluded}>{perks(tier)}</ul>
                </div>
              ) : (
                <p className="ax-hint">{c.upNoPlans}</p>
              )}
            </div>

            <div className="ax-modal-actions">
              {loaded && tier && selected && payable && (
                <button type="button" className={`ax-tier-btn ${tier === 'premium' ? 'is-crimson' : 'is-navy'} ax-modal-primary`}
                  onClick={() => setCheckout(true)}>
                  <LockOutlined aria-hidden /><span>{c.upContinue(names[tier], selected.total)}</span>
                </button>
              )}
              {loaded && !payable && (
                <div className="exu-ask">
                  <strong>{c.upNoPayTitle}</strong>
                  {/* A request sent the earlier way (before tickets) is still open. */}
                  {account.premiumRequest && <p className="ax-note is-ok" role="status">{c.upRequested}</p>}
                  <p>{c.upNoPayText}</p>
                  {tier && (
                    <Link to={planTicketPath(lang, tier, activePeriod)} state={{ from: pathname }}
                      className="ax-tier-btn is-navy ax-modal-primary" onClick={onClose}>
                      <span>{c.upRequest(names[tier])}</span><ArrowRightOutlined aria-hidden />
                    </Link>
                  )}
                </div>
              )}
              <div className="ax-modal-sec-links">
                <Link to={accountPath('subscription', lang)} onClick={onClose}>{c.upCompare} <ArrowRightOutlined aria-hidden /></Link>
                <a href={`mailto:${CONTACT_EMAIL}?subject=${subject}`}><MailOutlined aria-hidden /> {c.upSupport}</a>
              </div>
            </div>
          </div>

          <button type="button" className="ax-modal-close" onClick={requestClose} aria-label={c.close}><CloseOutlined /></button>
        </div>
      </div>

      {checkout && tier && selected && account.user && (
        <CheckoutReviewModal
          open
          lang={lang}
          tier={tier}
          period={activePeriod}
          offer={selected.offer}
          baselineMonthlyAmount={selected.monthly.amount}
          eeCredits={creditsOf(tier, selected.offer).ee}
          eoCredits={creditsOf(tier, selected.offer).eo}
          userEmail={account.user.email}
          courseCount={COURSE_COUNT}
          dictationCount={DICTATIONS.length}
          availablePeriods={selected.periods}
          special={specialOfferOf(catalog, tier)}
          onSwitchPeriod={setPeriod}
          onClose={() => setCheckout(false)}
        />
      )}
    </>,
    host,
  );
}
