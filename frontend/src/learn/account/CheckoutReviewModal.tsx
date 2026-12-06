// Pre-checkout Order Review dialog (desktop) / bottom sheet (mobile) shared by
// SubscriptionPage and PremiumModalHost before redirecting to Paystack checkout.
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckOutlined, CloseOutlined, CrownFilled, ExperimentOutlined, LoadingOutlined,
  LockOutlined, SafetyCertificateOutlined,
} from '@ant-design/icons';
import { COURSES } from '../catalog';
import { DICTATIONS } from '../practice/dictation/catalog';
import type { Lang } from '../types';
import type { ApiError } from './api';
import {
  PERIOD_MONTHS, formatPeriodMeta, formatPrice, startCheckout,
  type BillingPeriod, type PaidPlanTier, type PlanPeriodOffer,
} from './billingApi';
import { errorText } from './copy';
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
  isExtension?: boolean;
  autoStart?: boolean;
  availablePeriods?: Record<BillingPeriod, PlanPeriodOffer>;
  onSwitchPeriod?: (p: BillingPeriod) => void;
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
      'Exam Simulator Portal login across all 4 TCF/TEF skills (CE, CO, EE, EO)',
      'Unlimited Comprehension series (CE & CO)',
      `${ee} Writing (EE) & ${eo} Speaking (EO) AI credits added immediately`,
      'Exam Portal access only · Paid website courses not included',
    ],
    premiumBullets: (courses: number, ee: number, eo: number, months: number) => [
      `All ${courses}+ guided courses, labs, dictations & certificates`,
      'Full TCF / TEF Exam Simulator Portal access',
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
    xofLabel: 'Paystack settlement',
    xofValue: (xof: string, invCur: string) => `~${xof} (official ${invCur} invoice sent by email)`,
    trustEncrypted: '256-bit TLS via Paystack',
    trustMethods: 'Visa, Mastercard & Mobile Money',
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
      'Connexion au portail Simulateur d’examen TCF / TEF (CE, CO, EE, EO)',
      'Séries de compréhension (CE & CO) en accès illimité',
      `${ee} crédits écrit (EE) et ${eo} crédits oral (EO) ajoutés aussitôt`,
      'Portail d’examen uniquement · Cours payants du site non inclus',
    ],
    premiumBullets: (courses: number, ee: number, eo: number, months: number) => [
      `Tous les ${courses}+ cours, ateliers, dictées et certificats`,
      'Accès complet au portail Simulateur d’examen TCF / TEF',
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
    xofLabel: 'Débit Paystack',
    xofValue: (xof: string, invCur: string) => `~${xof} (facture officielle en ${invCur} par email)`,
    trustEncrypted: 'Paiement chiffré via Paystack',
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
  isExtension = false,
  autoStart = false,
  availablePeriods,
  onSwitchPeriod,
  onClose,
}: CheckoutReviewModalProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const autoFiredRef = useRef(false);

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

  const handlePay = useCallback(async () => {
    if (!currentOffer.code || !currentOffer.active) return;
    setBusy(true);
    setError('');
    try {
      await startCheckout(currentOffer.code, lang);
    } catch (e) {
      setError(errorText(lang, e as ApiError));
      setBusy(false);
    }
  }, [currentOffer.code, currentOffer.active, lang]);

  useEffect(() => {
    if (!open || !autoStart || autoFiredRef.current || !currentOffer.code || !currentOffer.active) return;
    autoFiredRef.current = true;
    void handlePay();
  }, [open, autoStart, currentOffer.code, currentOffer.active, handlePay]);

  if (!open || typeof document === 'undefined') return null;

  const t = COPY[lang];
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
  const formattedPerMo = formatPrice(Math.round(currentOffer.amount / months), currentOffer.currency, lang);
  const bullets = tier === 'premium'
    ? t.premiumBullets(COURSES.length, offerEe, offerEo, months)
    : tier === 'exam'
      ? t.examBullets(offerEe, offerEo)
      : t.standardBullets(COURSES.length, DICTATIONS.length);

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
            <p>{t.subtitle}</p>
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
            <div className="is-total">
              <dt>{t.totalLabel}</dt>
              <dd>{formattedTotal}</dd>
            </div>
            {currentOffer.charge && (
              <div className="is-fx">
                <dt>{t.xofLabel}</dt>
                <dd>{t.xofValue(formatPrice(currentOffer.charge.amount, currentOffer.charge.currency, lang), currentOffer.currency)}</dd>
              </div>
            )}
          </dl>

          <div className="ax-co-trust">
            <span><SafetyCertificateOutlined aria-hidden /> {t.trustEncrypted}</span>
            <span><LockOutlined aria-hidden /> {t.trustMethods}</span>
          </div>
        </div>

        <footer className="ax-co-foot">
          {error && <p className="ax-error" role="alert">{error}</p>}
          <button
            type="button"
            className={`ax-tier-btn ${tier === 'premium' ? 'is-crimson' : tier === 'exam' ? 'is-teal' : 'is-navy'} ax-co-paybtn`}
            disabled={busy}
            onClick={() => void handlePay()}
          >
            {busy ? <LoadingOutlined /> : <LockOutlined aria-hidden />}
            <span>{busy ? t.ctaBusy : isExtension ? t.ctaExtend(formattedTotal) : t.ctaPay(formattedTotal)}</span>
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
