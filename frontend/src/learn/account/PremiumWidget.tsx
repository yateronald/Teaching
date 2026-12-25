// Editorial Premium upgrade dialog (desktop split / mobile bottom sheet),
// inline banners, course lock cards, and lock pills.
// Synced live with the Admin 3-Tier x 3-Period billing catalog.
// A learner who already has the Exam Simulator is offered Standard only: the two
// together are Premium, so Premium itself is not proposed (planRules.ts; the
// server refuses it as well).
import { dateTag } from '../../locale/core';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRightOutlined, CheckOutlined, CloseOutlined, CrownFilled,
  LockOutlined, SafetyCertificateOutlined, TagFilled, UnlockOutlined,
} from '@ant-design/icons';
import type { Tier } from '../access';
import { COURSES } from '../catalog';
import { DICTATIONS } from '../practice/dictation/catalog';
import type { Lang } from '../types';
import { PremiumRequest } from './AccessGate';
import {
  DEFAULT_PLAN_CATALOG, PERIOD_MONTHS, fetchPublicBillingCatalog,
  formatPeriodMeta, formatPrice, getLowestMonthlyPrice, specialOfferCopy, specialOfferOf,
  type BillingPeriod, type Offer, type PlanCatalog, type PlanPeriodOffer,
} from './billingApi';
import { CheckoutReviewModal } from './CheckoutReviewModal';
import { ACCOUNT_COPY } from './copy';
import { GoogleButton } from './GoogleButton';
import { accountPath } from './paths';
import { usePayProvider } from './payProvider';
import { buyStates, canBuyPlan, missingHalf } from './planRules';
import {
  closePremiumModal, getPremiumModalCtx, openPremiumModal, subscribePremiumModal,
} from './premiumModal';
import { effectiveLevel, useAccount } from './store';
import './account.css';

const COURSE_COUNT = COURSES.length;
const LESSON_COUNT = COURSES.reduce((sum, c) => sum + c.lessonCount, 0);
const ROUNDED_LESSONS = Math.floor(LESSON_COUNT / 50) * 50;
const DICTATION_COUNT = DICTATIONS.length;
const PERIOD_KEYS: BillingPeriod[] = ['monthly', 'quarterly', 'semiannual', 'yearly'];
type CoursePaidTier = 'standard' | 'premium';

interface HighlightMetric {
  value: string;
  label: string;
  detail: string;
}

const HIGHLIGHTS: Record<Lang, HighlightMetric[]> = {
  en: [
    {
      value: `${COURSE_COUNT}+`,
      label: 'Guided courses (A1 to C2)',
      detail: `${ROUNDED_LESSONS.toLocaleString('en-US')}+ interactive lessons with native audio & progress sync`,
    },
    {
      value: '400+',
      label: 'Practice & listening labs',
      detail: 'Everyday dialogues, ear training & reading missions',
    },
    {
      value: String(DICTATION_COUNT),
      label: 'Studio dictations /20',
      detail: 'Recorded in two native voices (Claire & Thomas)',
    },
    {
      value: 'Exams',
      label: 'TCF, TEF & DELF/DALF',
      detail: 'Exam Simulator, TEF 2026 prep & verified certificates',
    },
  ],
  fr: [
    {
      value: `${COURSE_COUNT}+`,
      label: 'Cours guidés (A1 à C2)',
      detail: `Plus de ${ROUNDED_LESSONS.toLocaleString('fr-CA')} leçons interactives avec voix natives`,
    },
    {
      value: '400+',
      label: 'Ateliers de pratique',
      detail: 'Dialogues quotidiens, entraînement de l’oreille et lectures',
    },
    {
      value: String(DICTATION_COUNT),
      label: 'Dictées studio notées /20',
      detail: 'Enregistrées à deux voix natives (Claire et Thomas)',
    },
    {
      value: 'Examens',
      label: 'TCF, TEF & DELF/DALF',
      detail: 'Simulateur TCF, parcours TEF 2026 et certificats',
    },
  ],
};

function useBillingCatalog(active: boolean) {
  const [catalog, setCatalog] = useState<PlanCatalog | null>(null);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [checkoutEnabled, setCheckoutEnabled] = useState(false);

  useEffect(() => {
    if (!active) return;
    let alive = true;
    void fetchPublicBillingCatalog(false).then((res) => {
      if (!alive || !res) return;
      setCatalog(res.catalog);
      setOffers(res.offers);
      setCheckoutEnabled(res.enabled);
    });
    return () => { alive = false; };
  }, [active]);

  return { catalog, offers, checkoutEnabled };
}

const COPY = {
  en: {
    pillFree: 'Free account',
    contextUnlock: 'Unlock access',
    modalFreeTitle: 'Open the first module of every path, free',
    modalPremiumTitle: 'Choose your learning plan',
    modalFreeDesc: 'Create your free account to open the first module of every guided path from A1 to C2 and keep your progress saved.',
    modalPremiumDesc: 'Pick a billing cycle and plan to unlock lessons, audio studios, exam practice, and certificates.',
    freePerks: [
      'First module of every guided study path (A1 to C2)',
      'Cloud sync so your scores, streak, and words stay saved',
      'Adaptive CEFR level placement test & sample labs',
    ],
    standardPerks: [
      `All ${COURSE_COUNT}+ courses and ${ROUNDED_LESSONS.toLocaleString('en-US')}+ interactive lessons`,
      `400+ listening & speaking labs plus ${DICTATION_COUNT} studio dictations`,
      'Verifiable completion certificates & detailed analytics',
    ],
    premiumPerks: (credits: number) => [
      `Everything in Standard (${COURSE_COUNT}+ courses, labs & certificates)`,
      'Full TCF Exam Simulator with past CO & CE subjects',
      credits > 0 ? `${credits} AI credits/mo for Writing (EE) & Speaking (EO) correction` : 'AI credits for Writing (EE) & Speaking (EO) feedback',
    ],
    tierNames: { standard: 'Standard', premium: 'Premium' },
    tierSummary: {
      standard: `All ${COURSE_COUNT}+ courses, ${DICTATION_COUNT} dictations & certificates`,
      premium: (credits: number) => `All courses + TCF Simulator & ${credits > 0 ? `${credits} AI credits/mo` : 'AI feedback'}`,
    },
    popularTag: 'Most popular',
    oneTime: 'One-time pass',
    autoRenews: 'Auto-renews',
    signUpFree: 'Create a free account',
    signUpTier: (tier: string) => `Sign up for ${tier}`,
    signIn: 'I already have an account',
    continueCheckout: (tier: string, price: string) => `Continue with ${tier} · ${price}`,
    compareAll: 'Compare all plans & features',
    previewSyllabus: 'Preview syllabus',
    bannerBadge: 'Premium access',
    bannerTitle: `Open all ${COURSE_COUNT}+ French courses, ${DICTATION_COUNT} dictations & TCF/TEF prep`,
    bannerFreeSub: 'A1 Module 1 is open to everyone. Create a free account for the first module of every path, or choose a plan for full access.',
    bannerAccountSub: 'Your free account opens every Module 1. Upgrade to continue seamlessly across all A1 to C2 tracks and exam prep.',
    bannerCta: 'Explore plans',
    fromPrice: (p: string) => `From ${p}/mo`,
    lockPillPremium: 'Premium',
    lockPillFree: 'Free account',
    cardTitle: 'Unlock every course, dictation & exam studio',
    cardFreeTitle: 'Create a free account to open this module',
    cardSub: 'Unlimited access to interactive lessons, native dual-voice audio, mock assessments and verifiable certificates.',
    close: 'Close modal',
    reassurance: 'Secure Paystack checkout · Instant activation & PDF invoice',
    reassurancePolar: 'Secure checkout · Instant activation & receipt by email',
    reassuranceFree: 'No card required · Takes less than a minute',
    noPaidPlansNote: 'Online plans are temporarily hidden. Send a request or view your subscription options.',
    // The learner already has the Exam Simulator: Standard completes it into Premium.
    addTitle: 'Add the courses to your plan',
    addDesc: 'Your exam simulator is already open. Choose how long you need the courses.',
    addNoteTitle: 'Your plan becomes Premium',
    addNoteText: (examUntil: string | null) => `${examUntil ? `Your exam simulator is open until ${examUntil}. ` : ''}With Standard you have Premium for as long as both are active. When one of them ends, you keep the other.`,
    addTag: 'Completes Premium',
    addSummary: `All ${COURSE_COUNT}+ courses, added to your exam simulator`,
    addKeeps: 'Your exam simulator stays open with your current plan',
  },
  fr: {
    pillFree: 'Compte gratuit',
    contextUnlock: 'Débloquer l’accès',
    modalFreeTitle: 'Ouvrez gratuitement le premier module de chaque parcours',
    modalPremiumTitle: 'Choisissez votre formule',
    modalFreeDesc: 'Créez votre compte gratuit pour ouvrir le premier module de chaque parcours A1 à C2 et sauvegarder votre progression.',
    modalPremiumDesc: 'Sélectionnez une durée et une formule pour débloquer tous les cours, ateliers d’écoute, examens et certificats.',
    freePerks: [
      'Premier module de chaque parcours guidé (du niveau A1 au C2)',
      'Synchronisation cloud pour garder vos scores et votre progression',
      'Test de niveau CECR adaptatif et ateliers d’essai',
    ],
    standardPerks: [
      `Les ${COURSE_COUNT}+ cours et plus de ${ROUNDED_LESSONS.toLocaleString('fr-CA')} leçons interactives`,
      `400+ ateliers pratiques et ${DICTATION_COUNT} dictées studio notées /20`,
      'Certificats de fin de parcours vérifiables et analytiques',
    ],
    premiumPerks: (credits: number) => [
      `Tout le plan Standard (${COURSE_COUNT}+ cours, ateliers et certificats)`,
      'Accès complet au Simulateur d’examen TCF et annales CO / CE',
      credits > 0 ? `${credits} crédits IA/mois pour correction EE et EO` : 'Crédits IA pour correction EE et EO',
    ],
    tierNames: { standard: 'Standard', premium: 'Premium' },
    tierSummary: {
      standard: `Tous les ${COURSE_COUNT}+ cours, ${DICTATION_COUNT} dictées et certificats`,
      premium: (credits: number) => `Tous les cours + Simulateur TCF et ${credits > 0 ? `${credits} crédits IA/mois` : 'correction IA'}`,
    },
    popularTag: 'Le plus choisi',
    oneTime: 'Paiement unique',
    autoRenews: 'Renouvellement auto',
    signUpFree: 'Créer un compte gratuit',
    signUpTier: (tier: string) => `S’inscrire avec ${tier}`,
    signIn: 'J’ai déjà un compte',
    continueCheckout: (tier: string, price: string) => `Continuer avec ${tier} · ${price}`,
    compareAll: 'Comparer toutes les formules',
    previewSyllabus: 'Aperçu du programme',
    bannerBadge: 'Accès Premium',
    bannerTitle: `Accédez aux ${COURSE_COUNT}+ cours, ${DICTATION_COUNT} dictées studio et parcours TCF/TEF`,
    bannerFreeSub: 'Le module 1 A1 est ouvert à tous. Créez un compte gratuit pour le premier module de chaque parcours, ou choisissez une formule.',
    bannerAccountSub: 'Votre compte gratuit ouvre chaque Module 1. Passez à la formule supérieure pour débloquer tout le programme A1 à C2.',
    bannerCta: 'Voir les formules',
    fromPrice: (p: string) => `Dès ${p}/mois`,
    lockPillPremium: 'Premium',
    lockPillFree: 'Compte gratuit',
    cardTitle: 'Débloquez tous les cours, dictées et simulateurs',
    cardFreeTitle: 'Créez un compte gratuit pour ouvrir ce module',
    cardSub: 'Accès complet aux leçons interactives, voix natives, entraînements et certificats vérifiables.',
    close: 'Fermer la fenêtre',
    reassurance: 'Paiement sécurisé Paystack · Activation immédiate & facture PDF',
    reassurancePolar: 'Paiement sécurisé · Activation immédiate et reçu par e-mail',
    reassuranceFree: 'Aucune carte requise · Inscription en moins d’une minute',
    noPaidPlansNote: 'Les formules en ligne sont momentanément masquées. Envoyez une demande ou consultez la page abonnement.',
    addTitle: 'Ajoutez les cours à votre formule',
    addDesc: 'Votre simulateur d’examen est déjà ouvert. Choisissez la durée des cours.',
    addNoteTitle: 'Votre formule devient Premium',
    addNoteText: (examUntil: string | null) => `${examUntil ? `Votre simulateur d’examen est ouvert jusqu’au ${examUntil}. ` : ''}Avec Standard, vous avez Premium tant que les deux sont actifs. Quand l’un se termine, vous gardez l’autre.`,
    addTag: 'Complète Premium',
    addSummary: `Les ${COURSE_COUNT}+ cours, ajoutés à votre simulateur d’examen`,
    addKeeps: 'Votre simulateur d’examen reste ouvert avec votre formule actuelle',
  },
} as const;

/** Understated lock pill shown on gated cards instead of "Start ->". */
export function LockActionPill({ lang, tier, compact = false }: { lang: Lang; tier: Tier; compact?: boolean }) {
  const c = COPY[lang];
  const premium = tier === 'premium';
  return (
    <span className={`ax-lock-cta${premium ? ' is-premium' : ' is-free'}${compact ? ' is-compact' : ''}`}>
      {premium ? <CrownFilled aria-hidden /> : <LockOutlined aria-hidden />}
      <span>{premium ? c.lockPillPremium : c.lockPillFree}</span>
    </span>
  );
}

/** Inline Premium editorial banner or course card (hidden in Free mode or for Premium/Staff). */
export function PremiumInfoWidget({ lang, variant = 'banner', tier = 'premium', title }: {
  lang: Lang;
  variant?: 'banner' | 'card';
  tier?: Tier;
  title?: string;
}) {
  const account = useAccount();
  const { pathname } = useLocation();
  const shouldFetch = account.mode === 'premium' && effectiveLevel(account) !== 'premium' && account.payments;
  const { catalog } = useBillingCatalog(shouldFetch);

  if (account.mode !== 'premium' || effectiveLevel(account) === 'premium') return null;

  const c = COPY[lang];
  const ac = ACCOUNT_COPY[lang];
  const signedIn = !!account.user;
  const needPremium = tier === 'premium' || signedIn;
  // The Exam Simulator is already theirs: what is missing is Standard, and the two together are Premium.
  const addStandard = signedIn && missingHalf(account.access) === 'standard';
  const metrics = HIGHLIGHTS[lang];
  const startPrice = getLowestMonthlyPrice(catalog, lang);

  if (variant === 'banner') {
    return (
      <aside className="ax-pw-banner" aria-label={c.bannerBadge}>
        <div className="ax-pw-banner-copy">
          <div className="ax-pw-banner-top">
            <span className="ax-pw-banner-badge">
              <CrownFilled aria-hidden /> {c.bannerBadge}
            </span>
            {startPrice && <span className="ax-pw-price-note">{c.fromPrice(startPrice)}</span>}
          </div>
          <strong>{c.bannerTitle}</strong>
          <p>{addStandard ? ac.lockAddStandard : signedIn ? c.bannerAccountSub : c.bannerFreeSub}</p>
        </div>
        <div className="ax-pw-banner-actions">
          <button
            type="button"
            className="lp-btn lp-btn-light ax-pw-btn"
            onClick={() => openPremiumModal({
              title: title || c.bannerTitle,
              tier: 'premium',
              to: pathname,
            })}
          >
            {addStandard ? ac.addStandard : c.bannerCta} <ArrowRightOutlined aria-hidden />
          </button>
          {!signedIn && (
            <Link to={accountPath('signUp', lang, pathname)} className="lp-btn ax-pw-ghost-dark">
              {c.signUpFree}
            </Link>
          )}
        </div>
      </aside>
    );
  }

  return (
    <section className="ax-pw-card" aria-label={c.bannerBadge}>
      <div className="ax-pw-card-head">
        {startPrice && needPremium && (
          <span className="ax-pw-card-price">{c.fromPrice(startPrice)}</span>
        )}
        <h3>{needPremium ? c.cardTitle : c.cardFreeTitle}</h3>
        <p>{addStandard ? ac.lockAddStandard : c.cardSub}</p>
      </div>
      <div className="ax-pw-metrics">
        {metrics.map(m => (
          <div key={m.value} className="ax-pw-metric">
            <b>{m.value}</b>
            <strong>{m.label}</strong>
            <span>{m.detail}</span>
          </div>
        ))}
      </div>
      <div className="ax-pw-card-actions">
        {signedIn ? (
          account.payments
            ? (
              <Link to={accountPath('subscription', lang)} className="lp-btn lp-btn-primary">
                {addStandard ? ac.addStandard : c.compareAll} <ArrowRightOutlined aria-hidden />
              </Link>
            )
            : <PremiumRequest lang={lang} />
        ) : (
          <>
            <Link to={accountPath('signUp', lang, pathname)} className="lp-btn lp-btn-primary">
              <UnlockOutlined aria-hidden /> {needPremium ? c.bannerCta : c.signUpFree}
            </Link>
            <Link to={accountPath('signIn', lang, pathname)} className="lp-btn lp-btn-ghost">
              {ac.signIn}
            </Link>
            {account.google && <GoogleButton lang={lang} next={pathname} label={ac.google} />}
          </>
        )}
      </div>
    </section>
  );
}

/** Global split-panel dialog (desktop) / bottom sheet (mobile) synced live with Admin plan catalog. */
export function PremiumModalHost({ lang }: { lang: Lang }) {
  const ctx = useSyncExternalStore(subscribePremiumModal, getPremiumModalCtx, () => null);
  const account = useAccount();
  const { pathname } = useLocation();
  const isVisible = Boolean(ctx && account.mode === 'premium' && effectiveLevel(account) !== 'premium');
  const { catalog: loadedCatalog, offers, checkoutEnabled } = useBillingCatalog(Boolean(isVisible && account.payments));
  const catalog = loadedCatalog ?? DEFAULT_PLAN_CATALOG;

  const [closing, setClosing] = useState(false);
  const polarPay = usePayProvider() === 'polar';
  const [period, setPeriod] = useState<BillingPeriod>('monthly');
  const [selectedTier, setSelectedTier] = useState<CoursePaidTier>('premium');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isVisible) {
      setCheckoutOpen(false);
      setPeriod('monthly');
    }
  }, [isVisible]);

  const requestClose = useCallback(() => {
    if (closeTimerRef.current) return;
    setCheckoutOpen(false);
    setClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setClosing(false);
      closePremiumModal();
    }, 180);
  }, []);

  useEffect(() => () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
  }, []);

  useEffect(() => {
    if (ctx && !isVisible) {
      closePremiumModal();
      return;
    }
    if (!isVisible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !checkoutOpen) requestClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [ctx, isVisible, checkoutOpen, requestClose]);

  if (!isVisible || !ctx) return null;

  const c = COPY[lang];
  const signedIn = !!account.user;
  const needPremium = ctx.tier === 'premium' || signedIn;
  const nextPath = ctx.to || pathname;
  const aiCredits = catalog.premium_ai_credits ?? 30;
  const premEe = catalog.premium_ee_credits ?? aiCredits;
  const premEo = catalog.premium_eo_credits ?? aiCredits;

  // The exam is already open: Standard completes it into Premium, and is the only plan offered.
  const adding = signedIn && buyStates(account.access).standard === 'add';
  const examUntil = adding && account.access.exam?.until
    ? new Date(account.access.exam.until).toLocaleDateString(dateTag(lang), { day: 'numeric', month: 'long', year: 'numeric' })
    : null;
  const availableTiers = (['standard', 'premium'] as CoursePaidTier[])
    .filter(t => catalog.tiers[t].active && canBuyPlan(account.access, t));
  const activeTier: CoursePaidTier | null = availableTiers.includes(selectedTier)
    ? selectedTier
    : (availableTiers.includes('premium') ? 'premium' : availableTiers[0] ?? null);

  const buildTierPricing = (tierKey: CoursePaidTier) => {
    const tierData = catalog.tiers[tierKey];
    const monthlyOffer = tierData.periods.monthly;
    const offer: PlanPeriodOffer = tierData.periods[period];
    const months = PERIOD_MONTHS[period];
    const perMoAmount = period === 'monthly' ? offer.amount : Math.round(offer.amount / months);
    const perMoFormatted = formatPrice(perMoAmount, offer.currency, lang);
    const totalFormatted = formatPrice(offer.amount, offer.currency, lang);
    const baselineFormatted = period !== 'monthly' && monthlyOffer.amount * months > offer.amount
      ? formatPrice(monthlyOffer.amount, monthlyOffer.currency, lang)
      : null;
    const savedPct = period === 'monthly'
      ? 0
      : (offer.discount_pct || (monthlyOffer.amount > 0
        ? Math.max(0, Math.round((1 - offer.amount / (monthlyOffer.amount * months)) * 100))
        : 0));
    return { tierData, monthlyOffer, offer, perMoFormatted, totalFormatted, baselineFormatted, savedPct };
  };

  const selectedView = activeTier ? buildTierPricing(activeTier) : null;
  const canCheckoutSelected = Boolean(
    signedIn
    && account.payments
    && checkoutEnabled
    && selectedView
    && selectedView.offer.active
    && offers.some(o => o.code === selectedView.offer.code),
  );

  const asideBullets: readonly string[] = !needPremium
    ? c.freePerks
    : activeTier === 'standard'
      ? (adding ? [...c.standardPerks, c.addKeeps] : c.standardPerks)
      : c.premiumPerks(aiCredits);

  const postAuthSubscriptionUrl = activeTier
    ? `${accountPath('subscription', lang)}?period=${period}&plan=${activeTier}&checkout=1&auto=1`
    : accountPath('subscription', lang);

  return (
    <>
      <div
        className={`ax-modal-backdrop${closing ? ' is-closing' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ax-premium-modal-title"
        onClick={(e) => { if (e.target === e.currentTarget) requestClose(); }}
      >
        <div className={`ax-modal${closing ? ' is-closing' : ''}`}>
          <div className="ax-sheet-grab" aria-hidden />

          <aside className="ax-modal-aside">
            <div className="ax-modal-context">
              <span className="ax-modal-ctx-k">{c.contextUnlock}</span>
              <div className="ax-modal-item">
                {ctx.level && <span className="ax-modal-lvl">{ctx.level}</span>}
                <strong>{ctx.title}</strong>
              </div>
              {ctx.subtitle && <p className="ax-modal-ctx-sub">{ctx.subtitle}</p>}
            </div>

            <ul className="ax-modal-benefits" aria-label={needPremium ? c.tierNames[activeTier ?? 'premium'] : c.pillFree}>
              {asideBullets.map((item) => (
                <li key={item}>
                  <CheckOutlined aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="ax-modal-foot">
              <SafetyCertificateOutlined aria-hidden />
              <span>{needPremium ? (polarPay ? c.reassurancePolar : c.reassurance) : c.reassuranceFree}</span>
            </p>
          </aside>

          <div className="ax-modal-main">
            <div className="ax-modal-scroll">
              <div className="ax-modal-head">
                <h2 id="ax-premium-modal-title">{needPremium ? (adding ? c.addTitle : c.modalPremiumTitle) : c.modalFreeTitle}</h2>
                <p>{needPremium ? (adding ? c.addDesc : c.modalPremiumDesc) : c.modalFreeDesc}</p>
              </div>

              {adding && availableTiers.length > 0 && (
                <div className="ax-plan-add" role="note">
                  <span className="ax-plan-add-ico" aria-hidden><CrownFilled /></span>
                  <div>
                    <strong>{c.addNoteTitle}</strong>
                    <p>{c.addNoteText(examUntil)}</p>
                  </div>
                </div>
              )}

              {!needPremium ? (
                <ul className="ax-modal-free-mobile">
                  {c.freePerks.map((item) => (
                    <li key={item}>
                      <CheckOutlined aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : availableTiers.length > 0 && activeTier ? (
                <div className="ax-modal-picker">
                  <div className="ax-seg-bar is-four" role="tablist" aria-label={lang === 'fr' ? 'Période de facturation' : 'Billing cycle'}>
                    {PERIOD_KEYS.map((pKey) => {
                      const pMeta = formatPeriodMeta(pKey, lang);
                      const disc = pKey === 'monthly' ? 0 : (catalog.discounts[pKey] || 0);
                      const isOn = period === pKey;
                      return (
                        <button
                          key={pKey}
                          type="button"
                          role="tab"
                          aria-selected={isOn}
                          className={`ax-seg-btn${isOn ? ' is-active' : ''}`}
                          onClick={() => setPeriod(pKey)}
                        >
                          <span>{pMeta.shortLabel}</span>
                          {disc > 0 && <em className="ax-seg-save">-{disc}%</em>}
                        </button>
                      );
                    })}
                  </div>

                  <div className="ax-plan-opts" role="radiogroup" aria-label={c.modalPremiumTitle}>
                    {availableTiers.map((tierKey) => {
                      const v = buildTierPricing(tierKey);
                      const isOn = activeTier === tierKey;
                      const pMeta = formatPeriodMeta(period, lang);
                      const isPrem = tierKey === 'premium';
                      const subSummary = isPrem ? c.tierSummary.premium(aiCredits) : adding ? c.addSummary : c.tierSummary.standard;
                      const offerSpecial = specialOfferOf(catalog, tierKey);
                      const offer = offerSpecial ? specialOfferCopy(lang, offerSpecial) : null;
                      return (
                        <button
                          key={tierKey}
                          type="button"
                          role="radio"
                          aria-checked={isOn}
                          className={`ax-plan-opt${isPrem ? ' is-premium' : ''}${offer ? ' has-offer' : ''}${isOn ? ' is-selected' : ''}`}
                          onClick={() => setSelectedTier(tierKey)}
                        >
                          <div className="ax-plan-opt-left">
                            <span className="ax-plan-radio" aria-hidden />
                            <div className="ax-plan-opt-copy">
                              <div className="ax-plan-opt-title">
                                <strong>{c.tierNames[tierKey]}</strong>
                                {isPrem && (
                                  <span className="ax-plan-pop">
                                    <CrownFilled aria-hidden /> {c.popularTag}
                                  </span>
                                )}
                                {!isPrem && adding && <span className="ax-plan-pop">{c.addTag}</span>}
                                {offer && <span className="ax-plan-offer"><TagFilled aria-hidden /> {offer.tag}</span>}
                              </div>
                              <p className="ax-plan-opt-sub">{subSummary}</p>
                              {offer && <p className="ax-plan-offer-note">{offer.until}</p>}
                              <p className="ax-plan-opt-meta">
                                {period === 'monthly'
                                  ? `${v.offer.days} ${lang === 'fr' ? 'jours' : 'days'} · ${v.offer.recurring ? c.autoRenews : c.oneTime}`
                                  : `${pMeta.billed(v.totalFormatted)} · ${v.offer.days} ${lang === 'fr' ? 'jours' : 'days'}`}
                              </p>
                            </div>
                          </div>

                          <div className="ax-plan-opt-price">
                            <div className="ax-plan-opt-amt">
                              <strong>{v.perMoFormatted}</strong>
                              <span>{pMeta.unit}</span>
                            </div>
                            {(v.baselineFormatted || v.savedPct > 0) && (
                              <div className="ax-plan-opt-disc">
                                {v.baselineFormatted && <s>{v.baselineFormatted}</s>}
                                {v.savedPct > 0 && <em>-{v.savedPct}%</em>}
                              </div>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <p className="ax-hint">{c.noPaidPlansNote}</p>
              )}
            </div>

            <div className="ax-modal-actions">
              {!needPremium ? (
                <>
                  <Link
                    to={accountPath('signUp', lang, nextPath)}
                    className="ax-tier-btn is-navy ax-modal-primary"
                    onClick={closePremiumModal}
                  >
                    {c.signUpFree} <ArrowRightOutlined aria-hidden />
                  </Link>
                  {account.google && (
                    <GoogleButton
                      lang={lang}
                      next={nextPath}
                      label={ACCOUNT_COPY[lang].google}
                      onClick={closePremiumModal}
                    />
                  )}
                  <div className="ax-modal-sec-links">
                    <Link to={accountPath('signIn', lang, nextPath)} onClick={closePremiumModal}>
                      {c.signIn}
                    </Link>
                    {ctx.to && ctx.kind === 'course' && ctx.to !== pathname && (
                      <Link to={ctx.to} onClick={closePremiumModal}>
                        {c.previewSyllabus}
                      </Link>
                    )}
                  </div>
                </>
              ) : signedIn ? (
                canCheckoutSelected && activeTier && selectedView ? (
                  <>
                    <button
                      type="button"
                      className={`ax-tier-btn ${activeTier === 'premium' ? 'is-crimson' : 'is-navy'} ax-modal-primary`}
                      onClick={() => setCheckoutOpen(true)}
                    >
                      <LockOutlined aria-hidden />
                      <span>{c.continueCheckout(c.tierNames[activeTier], selectedView.totalFormatted)}</span>
                    </button>
                    <div className="ax-modal-sec-links">
                      <Link to={postAuthSubscriptionUrl.replace('&checkout=1&auto=1', '')} onClick={closePremiumModal}>
                        {c.compareAll} <ArrowRightOutlined aria-hidden />
                      </Link>
                      {ctx.to && ctx.kind === 'course' && ctx.to !== pathname && (
                        <Link to={ctx.to} onClick={closePremiumModal}>
                          {c.previewSyllabus}
                        </Link>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    {!account.payments ? (
                      <PremiumRequest lang={lang} plan={activeTier ?? undefined} period={period} onGo={closePremiumModal} />
                    ) : (
                      <Link
                        to={postAuthSubscriptionUrl.replace('&checkout=1&auto=1', '')}
                        className="ax-tier-btn is-crimson ax-modal-primary"
                        onClick={closePremiumModal}
                      >
                        {c.compareAll} <ArrowRightOutlined aria-hidden />
                      </Link>
                    )}
                    <div className="ax-modal-sec-links">
                      <Link to={postAuthSubscriptionUrl.replace('&checkout=1&auto=1', '')} onClick={closePremiumModal}>
                        {c.compareAll}
                      </Link>
                    </div>
                  </>
                )
              ) : (
                <>
                  <Link
                    to={accountPath('signUp', lang, postAuthSubscriptionUrl)}
                    className={`ax-tier-btn ${activeTier === 'standard' ? 'is-navy' : 'is-crimson'} ax-modal-primary`}
                    onClick={closePremiumModal}
                  >
                    <span>
                      {activeTier ? c.signUpTier(c.tierNames[activeTier]) : c.signUpFree}
                    </span>
                    <ArrowRightOutlined aria-hidden />
                  </Link>
                  {account.google && (
                    <GoogleButton
                      lang={lang}
                      next={postAuthSubscriptionUrl}
                      label={ACCOUNT_COPY[lang].google}
                      onClick={closePremiumModal}
                    />
                  )}
                  <div className="ax-modal-sec-links">
                    <Link to={accountPath('signIn', lang, postAuthSubscriptionUrl)} onClick={closePremiumModal}>
                      {c.signIn}
                    </Link>
                    <Link to={postAuthSubscriptionUrl.replace('&checkout=1&auto=1', '')} onClick={closePremiumModal}>
                      {c.compareAll}
                    </Link>
                    {ctx.to && ctx.kind === 'course' && ctx.to !== pathname && (
                      <Link to={ctx.to} onClick={closePremiumModal}>
                        {c.previewSyllabus}
                      </Link>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          <button type="button" className="ax-modal-close" onClick={requestClose} aria-label={c.close}>
            <CloseOutlined />
          </button>
        </div>
      </div>

      {checkoutOpen && signedIn && account.user && activeTier && selectedView && (
        <CheckoutReviewModal
          open={checkoutOpen}
          lang={lang}
          tier={activeTier}
          period={period}
          offer={selectedView.offer}
          baselineMonthlyAmount={selectedView.monthlyOffer.amount}
          eeCredits={premEe}
          eoCredits={premEo}
          userEmail={account.user.email}
          courseCount={COURSE_COUNT}
          dictationCount={DICTATION_COUNT}
          availablePeriods={selectedView.tierData.periods}
          special={specialOfferOf(catalog, activeTier)}
          onSwitchPeriod={setPeriod}
          onClose={() => setCheckoutOpen(false)}
        />
      )}
    </>
  );
}
