// Pre-checkout Order Review dialog (desktop) / bottom sheet (mobile) shared by
// SubscriptionPage and PremiumModalHost before redirecting to Paystack checkout.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckOutlined, CloseOutlined, CrownFilled, ExperimentOutlined, LoadingOutlined,
  LockOutlined, SafetyCertificateOutlined, TagFilled,
} from '@ant-design/icons';
import type { Lang } from '../types';
import type { ApiError } from './api';
import {
  PERIOD_MONTHS, cleanVoucherCode, formatPeriodMeta, formatPrice, quoteVoucher, specialOfferCopy, startCheckout, typeVoucherCode,
  type BillingPeriod, type PaidPlanTier, type PlanPeriodOffer, type PlanSpecialOffer, type VoucherQuote,
} from './billingApi';
import { errorText } from './copy';
import { usePayProvider } from './payProvider';
import { isVoucherError, quotedFor, voucherCopy } from './voucherCopy';
import { welcomeVoucherCopy } from './welcomeVoucherCopy';
import './account.css';

export interface CheckoutReviewModalProps {
  open: boolean;
  lang: Lang;
  tier: PaidPlanTier;
  period: BillingPeriod;
  offer: PlanPeriodOffer;
  baselineMonthlyAmount?: number;
  eeCredits: number;
  eoCredits: number;
  userEmail: string;
  /** How many courses and dictations a plan opens: given by the page, this window does not bring the catalogues. */
  courseCount: number;
  dictationCount: number;
  isExtension?: boolean;
  autoStart?: boolean;
  availablePeriods?: Record<BillingPeriod, PlanPeriodOffer>;
  onSwitchPeriod?: (p: BillingPeriod) => void;
  /** An offer code to fill in and check as the window opens (from the learner's email or their codes). */
  voucher?: string | null;
  /** The plan's special offer, while it lasts (specialOfferOf): a short line with its end date. */
  special?: PlanSpecialOffer | null;
  onClose: () => void;
}

function LayersSmallIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polygon points="12 3 3 8 12 13 21 8 12 3" />
      <polyline points="3 12.5 12 17.5 21 12.5" />
      <polyline points="3 17 12 22 21 17" />
    </svg>
  );
}

const PERIOD_KEYS: BillingPeriod[] = ['monthly', 'quarterly', 'semiannual', 'yearly'];

const COPY = {
  en: {
    title: 'Review your order',
    titleExtend: 'Extend your access period',
    subtitle: 'Instant activation upon Paystack confirmation',
    close: 'Close checkout review',
    tierNames: { standard: 'Standard', exam: 'Exam Simulator', premium: 'Premium' },
    planDuration: (days: number) => `${days} days of access`,
    unlocksHeading: 'Included right away',
    standardBullets: (courses: number, dictations: number) => [
      `All ${courses}+ guided courses (A1 to C2) and lessons`,
      `400+ practice & listening labs and ${dictations} studio dictations`,
      'Verifiable path certificates · No Exam Simulator Portal',
    ],
    examBullets: (ee: number, eo: number) => [
      'Exam Simulator Portal login across all 4 TCF skills (CE, CO, EE, EO)',
      'Unlimited Comprehension series (CE & CO)',
      `${ee} Writing (EE) & ${eo} Speaking (EO) AI credits added immediately`,
      'Exam Portal access only · Paid website courses not included',
    ],
    premiumBullets: (courses: number, ee: number, eo: number, months: number) => [
      `All ${courses}+ guided courses, labs, dictations & certificates`,
      'Full TCF Exam Simulator Portal access',
      months > 1
        ? `+${ee} EE & +${eo} EO AI credits unlocked right away, renewing every 30 days`
        : `+${ee} EE & +${eo} EO AI credits for Writing & Speaking correction`,
    ],
    accountLabel: 'Activating for',
    durationLabel: 'Access duration',
    creditsLabel: 'AI correction credits',
    creditsExamValue: (ee: number, eo: number) => `${ee} EE + ${eo} EO upfront`,
    creditsPremValue: (ee: number, eo: number, months: number) =>
      months > 1 ? `${ee} EE + ${eo} EO / month (renews every 30d)` : `${ee} EE + ${eo} EO included`,
    billingLabel: 'Billing mode',
    billingAuto: 'Renews automatically · Cancel anytime',
    billingOnce: 'One-time pass · No automatic renewal',
    savingsLabel: 'Multi-month savings',
    totalLabel: 'Order total',
    trustEncrypted: '256-bit TLS via Paystack',
    trustMethods: 'Visa, Mastercard & Mobile Money',
    // With Polar (the seller of record): other ways to pay, and tax follows the buyer's country.
    polar: {
      subtitle: 'Instant activation once the payment is confirmed',
      trustEncrypted: 'Encrypted payment page',
      trustMethods: 'Card, Apple Pay & Google Pay',
      ctaBusy: 'Opening the secure checkout…',
      taxLabel: 'Sales tax',
      taxNote: 'May be added on the payment page, depending on your country',
    },
    ctaPay: (amt: string) => `Pay ${amt} securely`,
    ctaExtend: (amt: string) => `Pay ${amt} to extend`,
    ctaBusy: 'Opening Paystack checkout…',
    back: 'Back to plans',
  },
  fr: {
    title: 'Vérifier votre commande',
    titleExtend: 'Prolonger votre accès',
    subtitle: 'Activation immédiate après confirmation Paystack',
    close: 'Fermer le récapitulatif',
    tierNames: { standard: 'Standard', exam: 'Simulateur d’examen', premium: 'Premium' },
    planDuration: (days: number) => `${days} jours d’accès`,
    unlocksHeading: 'Débloqué immédiatement',
    standardBullets: (courses: number, dictations: number) => [
      `Les ${courses}+ cours guidés (A1 à C2) et toutes les leçons`,
      `400+ ateliers d’écoute et ${dictations} dictées studio`,
      'Certificats de fin de parcours · Simulateur d’examen non inclus',
    ],
    examBullets: (ee: number, eo: number) => [
      'Connexion au portail Simulateur d’examen TCF (CE, CO, EE, EO)',
      'Séries de compréhension (CE & CO) en accès illimité',
      `${ee} crédits écrit (EE) et ${eo} crédits oral (EO) ajoutés aussitôt`,
      'Portail d’examen uniquement · Cours payants du site non inclus',
    ],
    premiumBullets: (courses: number, ee: number, eo: number, months: number) => [
      `Tous les ${courses}+ cours, ateliers, dictées et certificats`,
      'Accès complet au portail Simulateur d’examen TCF',
      months > 1
        ? `+${ee} EE et +${eo} EO dès aujourd’hui, renouvelés tous les 30 jours`
        : `+${ee} EE et +${eo} EO pour la correction IA EE & EO`,
    ],
    accountLabel: 'Compte activé',
    durationLabel: 'Durée d’accès',
    creditsLabel: 'Crédits IA (EE / EO)',
    creditsExamValue: (ee: number, eo: number) => `${ee} EE + ${eo} EO immédiats`,
    creditsPremValue: (ee: number, eo: number, months: number) =>
      months > 1 ? `${ee} EE + ${eo} EO / mois (tous les 30 j)` : `${ee} EE + ${eo} EO inclus`,
    billingLabel: 'Facturation',
    billingAuto: 'Renouvellement automatique · Résiliable',
    billingOnce: 'Paiement unique · Sans renouvellement',
    savingsLabel: 'Remise multi-mois',
    totalLabel: 'Total de la commande',
    trustEncrypted: 'Paiement chiffré via Paystack',
    polar: {
      subtitle: 'Activation immédiate après confirmation du paiement',
      trustEncrypted: 'Page de paiement chiffrée',
      trustMethods: 'Carte, Apple Pay et Google Pay',
      ctaBusy: 'Ouverture du paiement sécurisé…',
      taxLabel: 'Taxes',
      taxNote: 'Peuvent s’ajouter sur la page de paiement, selon votre pays',
    },
    trustMethods: 'Visa, Mastercard & Mobile Money',
    ctaPay: (amt: string) => `Payer ${amt} en toute sécurité`,
    ctaExtend: (amt: string) => `Payer ${amt} pour prolonger`,
    ctaBusy: 'Ouverture de Paystack…',
    back: 'Retour aux formules',
  },
} as const;

export function CheckoutReviewModal({
  open,
  lang,
  tier,
  period,
  offer,
  baselineMonthlyAmount,
  eeCredits,
  eoCredits,
  userEmail,
  courseCount,
  dictationCount,
  isExtension = false,
  autoStart = false,
  availablePeriods,
  onSwitchPeriod,
  voucher = null,
  special = null,
  onClose,
}: CheckoutReviewModalProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const autoFiredRef = useRef(false);
  // The offer code: typed (or given), checked by the server for the plan shown; its price is the server's.
  const [codeOpen, setCodeOpen] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [quote, setQuote] = useState<VoucherQuote | null>(null);
  const [quoting, setQuoting] = useState(false);
  const [codeError, setCodeError] = useState('');
  const [codeSettled, setCodeSettled] = useState(true);
  const quoteSeq = useRef(0);

  useEffect(() => {
    if (!open) {
      setBusy(false);
      setError('');
      autoFiredRef.current = false;
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !busy) {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey, true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey, true);
      document.body.style.overflow = prev;
    };
  }, [open, busy, onClose]);

  useEffect(() => {
    setError('');
  }, [offer.code, period, tier]);

  const currentOffer = availablePeriods?.[period] ?? offer;
  const vc = useMemo(() => voucherCopy(lang), [lang]);

  const checkCode = useCallback(async (raw: string, offerCode: string) => {
    const code = cleanVoucherCode(raw);
    const mine = ++quoteSeq.current;
    if (!code || !offerCode) { setCodeSettled(true); return; }
    setQuoting(true);
    setCodeError('');
    try {
      const q = await quoteVoucher(code, offerCode);
      if (mine !== quoteSeq.current) return;
      setQuote(q);
      setAppliedCode(q.code);
      setCodeInput(q.code);
    } catch (e) {
      if (mine !== quoteSeq.current) return;
      setQuote(null);
      setAppliedCode(null);
      setCodeError(vc.error(e as ApiError));
    } finally {
      if (mine === quoteSeq.current) { setQuoting(false); setCodeSettled(true); }
    }
  }, [vc]);

  // As the window opens with a code (from an email or the learner's codes): filled in and checked.
  useEffect(() => {
    if (!open) {
      quoteSeq.current += 1;
      setCodeOpen(false); setCodeInput(''); setAppliedCode(null); setQuote(null); setQuoting(false); setCodeError(''); setCodeSettled(true);
      return;
    }
    const given = cleanVoucherCode(voucher || '');
    if (!given) return;
    setCodeOpen(true);
    setCodeInput(given);
    setCodeSettled(false);
    void checkCode(given, currentOffer.code);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per opening (and per code given)
  }, [open, voucher]);

  // Another duration chosen: the code is checked again for that plan (its price differs, or it may not apply).
  useEffect(() => {
    if (!open || !appliedCode || quoting || quote?.offer === currentOffer.code) return;
    void checkCode(appliedCode, currentOffer.code);
  }, [open, appliedCode, quoting, quote?.offer, currentOffer.code, checkCode]);

  const priced = quotedFor(quote, currentOffer.code);
  const removeCode = () => {
    quoteSeq.current += 1;
    setQuote(null); setAppliedCode(null); setCodeError(''); setQuoting(false); setCodeInput('');
  };

  const payCode = priced?.code ?? null;
  const handlePay = useCallback(async () => {
    if (!currentOffer.code || !currentOffer.active || quoting) return;
    setBusy(true);
    setError('');
    try {
      await startCheckout(currentOffer.code, lang, payCode);
    } catch (e) {
      const err = e as ApiError;
      // The code was refused at the last moment (ended, used up): it is taken off, and the learner decides.
      if (payCode && isVoucherError(err)) {
        setQuote(null);
        setAppliedCode(null);
        setCodeOpen(true);
        setCodeError(vc.error(err));
      } else {
        setError(errorText(lang, err));
      }
      setBusy(false);
    }
  }, [currentOffer.code, currentOffer.active, lang, payCode, quoting, vc]);

  // Back from signing in with "pay now": once a code given is checked. A code refused stops it (the learner sees why).
  useEffect(() => {
    if (!open || !autoStart || autoFiredRef.current || !currentOffer.code || !currentOffer.active || !codeSettled) return;
    autoFiredRef.current = true;
    if (voucher && !payCode) return;
    void handlePay();
  }, [open, autoStart, currentOffer.code, currentOffer.active, codeSettled, voucher, payCode, handlePay]);

  const payProvider = usePayProvider();
  if (!open || typeof document === 'undefined') return null;

  const t = COPY[lang];
  // Polar's checkout: its own ways to pay, and tax that follows the buyer's country.
  const polar = payProvider === 'polar' ? t.polar : null;
  const meta = formatPeriodMeta(period, lang);
  const months = PERIOD_MONTHS[period];
  const monthlyBase = baselineMonthlyAmount ?? availablePeriods?.monthly?.amount ?? 0;
  const baselineTotal = period !== 'monthly' && monthlyBase > 0 ? monthlyBase * months : 0;
  const savedAmount = baselineTotal > currentOffer.amount ? baselineTotal - currentOffer.amount : 0;
  const savedPct = period === 'monthly'
    ? 0
    : (currentOffer.discount_pct || (baselineTotal > currentOffer.amount ? Math.round((1 - currentOffer.amount / baselineTotal) * 100) : 0));

  const offerEe = currentOffer.ee_credits ?? eeCredits;
  const offerEo = currentOffer.eo_credits ?? eoCredits;
  const formattedTotal = formatPrice(currentOffer.amount, currentOffer.currency, lang);
  const formattedPay = priced ? formatPrice(priced.amount_after, priced.currency, lang) : formattedTotal;
  const formattedPerMo = formatPrice(Math.round(currentOffer.amount / months), currentOffer.currency, lang);
  const bullets = tier === 'premium'
    ? t.premiumBullets(courseCount, offerEe, offerEo, months)
    : tier === 'exam'
      ? t.examBullets(offerEe, offerEo)
      : t.standardBullets(courseCount, dictationCount);

  const activePeriodCount = availablePeriods
    ? PERIOD_KEYS.filter(k => availablePeriods[k]?.active).length
    : 0;

  return createPortal(
    <div
      className="lp ax-co-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ax-co-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !busy) onClose();
      }}
    >
      <div className="ax-co-sheet">
        <div className="ax-co-grab" aria-hidden />
        <header className="ax-co-head">
          <div>
            <h2 id="ax-co-title">{isExtension ? t.titleExtend : t.title}</h2>
            <p>{polar ? polar.subtitle : t.subtitle}</p>
          </div>
          <button
            type="button"
            className="ax-co-close"
            onClick={onClose}
            disabled={busy}
            aria-label={t.close}
          >
            <CloseOutlined />
          </button>
        </header>

        <div className="ax-co-body">
          <div className={`ax-co-summary is-${tier}`}>
            <div className="ax-co-plan-row">
              <span className={`ax-co-ico is-${tier}`} aria-hidden>
                {tier === 'premium' ? <CrownFilled /> : tier === 'exam' ? <ExperimentOutlined /> : <LayersSmallIcon />}
              </span>
              <div className="ax-co-plan-meta">
                <strong>{t.tierNames[tier]} · {meta.label}</strong>
                <span>{t.planDuration(currentOffer.days)}</span>
              </div>
              <div className="ax-co-plan-price">
                <b>{formattedTotal}</b>
                {period !== 'monthly' && <small>{formattedPerMo}{meta.unit}</small>}
              </div>
            </div>
            {special && (
              <p className="ax-co-offer"><TagFilled aria-hidden /> {specialOfferCopy(lang, special).until}</p>
            )}

            {availablePeriods && onSwitchPeriod && activePeriodCount > 1 && (
              <div
                className="ax-seg-bar is-co"
                style={{ gridTemplateColumns: `repeat(${activePeriodCount}, minmax(0, 1fr))` }}
                role="tablist"
                aria-label={lang === 'fr' ? 'Durée' : 'Billing cycle'}
              >
                {PERIOD_KEYS.map((pKey) => {
                  const pOffer = availablePeriods[pKey];
                  if (!pOffer?.active) return null;
                  const pMeta = formatPeriodMeta(pKey, lang);
                  const pDisc = pKey === 'monthly' ? 0 : (pOffer.discount_pct || 0);
                  const active = pKey === period;
                  return (
                    <button
                      key={pKey}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      disabled={busy}
                      className={`ax-seg-btn${active ? ' is-active' : ''}`}
                      onClick={() => onSwitchPeriod(pKey)}
                    >
                      <span>{pMeta.shortLabel}</span>
                      {pDisc > 0 && <em className="ax-seg-save">-{pDisc}%</em>}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="ax-co-unlocks">
              <p className="ax-co-subk">{t.unlocksHeading}</p>
              <ul>
                {bullets.map((line) => (
                  <li key={line}>
                    <CheckOutlined aria-hidden />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <dl className="ax-co-lines">
            <div>
              <dt>{t.accountLabel}</dt>
              <dd>{userEmail}</dd>
            </div>
            <div>
              <dt>{t.durationLabel}</dt>
              <dd>{currentOffer.days} {lang === 'fr' ? 'jours' : 'days'}</dd>
            </div>
            {(tier === 'exam' || tier === 'premium') && (offerEe > 0 || offerEo > 0) && (
              <div>
                <dt>{t.creditsLabel}</dt>
                <dd>{tier === 'exam' ? t.creditsExamValue(offerEe, offerEo) : t.creditsPremValue(offerEe, offerEo, months)}</dd>
              </div>
            )}
            <div>
              <dt>{t.billingLabel}</dt>
              <dd>{currentOffer.recurring ? t.billingAuto : t.billingOnce}</dd>
            </div>
            {savedAmount > 0 && savedPct > 0 && (
              <div className="is-savings">
                <dt>{t.savingsLabel}</dt>
                <dd>-{savedPct}% ({formatPrice(savedAmount, currentOffer.currency, lang)})</dd>
              </div>
            )}
            {priced && (
              <div className="is-savings is-code">
                <dt>{vc.line(priced.code)}</dt>
                <dd>-{formatPrice(priced.discount, priced.currency, lang)}</dd>
              </div>
            )}
            <div className="is-total">
              <dt>{t.totalLabel}</dt>
              <dd>{priced ? <><s className="ax-co-was">{formattedTotal}</s> {formattedPay}</> : formattedTotal}</dd>
            </div>
            {polar && (
              <div className="is-fx">
                <dt>{polar.taxLabel}</dt>
                <dd>{polar.taxNote}</dd>
              </div>
            )}
          </dl>

          {priced ? (
            <div className="ax-co-code-ok" role="status">
              <CheckOutlined aria-hidden />
              <span className="ax-co-code-name">{vc.applied(priced.kind === 'welcome' ? welcomeVoucherCopy(lang).name : priced.name)}{priced.ends_at ? <small> · {vc.until(priced.ends_at)}</small> : null}</span>
              <button type="button" className="ax-co-code-link" disabled={busy} onClick={removeCode}>{vc.remove}</button>
            </div>
          ) : codeOpen ? (
            <form
              className="ax-co-code"
              onSubmit={(e) => { e.preventDefault(); if (!quoting && codeInput) void checkCode(codeInput, currentOffer.code); }}
            >
              <label htmlFor="ax-co-code-input">{vc.codeLabel}</label>
              <div className="ax-co-code-row">
                <input
                  id="ax-co-code-input"
                  value={codeInput}
                  onChange={(e) => { const typed = e.target.value; setCodeInput(shown => typeVoucherCode(typed, shown)); setCodeError(''); }}
                  placeholder={vc.codePlaceholder}
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  maxLength={32}
                  disabled={busy}
                  aria-invalid={codeError ? true : undefined}
                  aria-describedby={codeError ? 'ax-co-code-error' : undefined}
                />
                <button type="submit" disabled={busy || quoting || codeInput.length < 4}>
                  {quoting ? <LoadingOutlined aria-hidden /> : null}
                  <span>{quoting ? vc.applying : vc.apply}</span>
                </button>
              </div>
              {codeError && <p id="ax-co-code-error" className="ax-co-code-error" role="alert">{codeError}</p>}
            </form>
          ) : (
            <button type="button" className="ax-co-code-link is-open" disabled={busy} onClick={() => setCodeOpen(true)}>
              {vc.haveCode}
            </button>
          )}

          <div className="ax-co-trust">
            <span><SafetyCertificateOutlined aria-hidden /> {polar ? polar.trustEncrypted : t.trustEncrypted}</span>
            <span><LockOutlined aria-hidden /> {polar ? polar.trustMethods : t.trustMethods}</span>
          </div>
        </div>

        <footer className="ax-co-foot">
          {error && <p className="ax-error" role="alert">{error}</p>}
          <button
            type="button"
            className={`ax-tier-btn ${tier === 'premium' ? 'is-crimson' : tier === 'exam' ? 'is-teal' : 'is-navy'} ax-co-paybtn`}
            disabled={busy || quoting}
            onClick={() => void handlePay()}
          >
            {busy ? <LoadingOutlined /> : <LockOutlined aria-hidden />}
            <span>{busy ? (polar ? polar.ctaBusy : t.ctaBusy) : isExtension ? t.ctaExtend(formattedPay) : t.ctaPay(formattedPay)}</span>
          </button>
          <button type="button" className="ax-co-back" disabled={busy} onClick={onClose}>
            {t.back}
          </button>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
