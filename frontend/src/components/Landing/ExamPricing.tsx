import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightOutlined, CheckOutlined, CrownFilled, DownOutlined,
  ExperimentOutlined, SafetyCertificateOutlined,
} from '@ant-design/icons';
import type { Lang } from './landingContent';
import { EXAM_SIMULATOR_PATHS } from './sitePages';
import {
  CURRENCY_LABELS, EXAM_PLANS, formatPlanPrice, PRICING_COPY,
  PRICING_CURRENCIES, type PricingCurrency,
} from './examPlanContent';
import { COURSES } from '../../learn/catalog';
import { DICTATIONS } from '../../learn/practice/dictation/catalog';
import {
  DEFAULT_PLAN_CATALOG, PERIOD_MONTHS, formatPeriodMeta, formatPrice,
  type BillingPeriod, type PaidPlanTier, type PlanCatalog, type PlanPeriodOffer,
} from '../../learn/account/billingApi';
import { accountPath } from '../../learn/account/paths';
import { currentPlan, useAccount } from '../../learn/account/store';
import study640 from '../../assets/landing/exam-study-v1-640.webp';
import study1000 from '../../assets/landing/exam-study-v1-1000.webp';

interface Props {
  lang: Lang;
  onRequest: (offer: string) => void;
  onDemo: () => void;
  isPremiumMode?: boolean;
  examSalesEnabled?: boolean;
  catalog?: PlanCatalog | null;
  paymentsEnabled?: boolean;
  onPurchase?: (tier: PaidPlanTier, period: BillingPeriod) => void;
  onOpenPortal?: () => void;
}

const ALL_PERIODS: BillingPeriod[] = ['monthly', 'quarterly', 'semiannual', 'yearly'];
const COURSE_COUNT = COURSES.length;
const DICTATION_COUNT = DICTATIONS.length;

const LIVE_COPY = {
  en: {
    title: 'Choose your study & exam preparation plan',
    sub: 'Pick the plan that matches your goal: full interactive courses, dedicated TCF/TEF Exam Simulator access, or everything combined with recurring monthly AI credits.',
    periodLabel: 'Billing pass',
    perMonth: '/month',
    freeBarTitle: 'Not ready to subscribe? Start free',
    freeBarDesc: 'A1 Module 1 and Starter drills are free forever with an account.',
    freeBarCta: 'Create free account',
    accountSignedCta: 'My learning hub',
    currentLabel: 'Current plan',
    openPortalCta: 'Open Exam Portal',
    cards: {
      standard: {
        name: 'Standard',
        tagline: 'All online French courses & certificates',
        cta: 'Get Standard',
        bullets: [
          `All ${COURSE_COUNT}+ guided courses from A1 to C2`,
          `400+ practice & listening labs and ${DICTATION_COUNT} studio dictations`,
          'Verifiable completion certificates',
          'Website courses & labs only (no Exam Simulator Portal)',
        ],
      },
      exam: {
        name: 'Exam Simulator',
        tagline: 'Standalone TCF & TEF Exam Portal access',
        cta: 'Buy Exam Pass',
        bullets: (ee: number, eo: number) => [
          'Dedicated Exam Simulator Portal across CE, CO, EE and EO',
          'Unlimited Comprehension series (CE & CO)',
          `+${ee} Writing (EE) & +${eo} Speaking (EO) AI credits upfront`,
          'Exam Portal access only (paid website courses not included)',
        ],
      },
      premium: {
        badge: 'Most popular',
        name: 'Premium',
        tagline: 'Complete Academy + Exam Simulator + monthly AI credits',
        cta: 'Go Premium',
        bullets: (ee: number, eo: number, months: number) => [
          `All ${COURSE_COUNT}+ courses, labs, dictations and certificates`,
          'Full TCF & TEF Exam Simulator Portal access',
          months > 1
            ? `+${ee} EE & +${eo} EO AI credits unlocked every 30 days`
            : `+${ee} EE & +${eo} EO AI credits for Writing & Speaking scoring`,
          'Full bilingual experience + priority support',
        ],
      },
    },
    compareToggle: 'Compare all 4 tiers in detail',
    compareHeaders: ['Feature', 'Free', 'Standard', 'Exam Only', 'Premium'],
    compareRows: (premEe: number, premEo: number, examEe: number, examEo: number) => [
      ['Guided courses (A1 to C2)', 'A1 Module 1', `${COURSE_COUNT}+ courses`, 'Free starter', `${COURSE_COUNT}+ courses`],
      ['Practice labs & studio dictations', 'Sample only', `${DICTATION_COUNT} dictations`, '-', `${DICTATION_COUNT} dictations`],
      ['Exam Simulator Portal (TCF / TEF)', '-', '-', 'Included', 'Included'],
      ['AI EE & EO correction credits', '-', '-', `${examEe} EE + ${examEo} EO`, `${premEe} EE + ${premEo} EO / mo`],
      ['Verifiable path certificates', '-', 'Included', '-', 'Included'],
    ],
    footnote: 'Need live 1-on-1 or small-group lessons with a native teacher?',
    footnoteCta: 'Book a free teacher demo',
  },
  fr: {
    title: 'Choisissez votre formule d’apprentissage et d’examen',
    sub: 'Sélectionnez l’accès adapté à votre objectif : cours interactifs complets, Simulateur d’examen TCF/TEF seul, ou l’ensemble avec crédits IA renouvelés chaque mois.',
    periodLabel: 'Durée du pass',
    perMonth: '/mois',
    freeBarTitle: 'Vous voulez d’abord découvrir ? Commencez gratuitement',
    freeBarDesc: 'Le module 1 (A1) et des activités d’essai sont gratuits avec un compte.',
    freeBarCta: 'Créer un compte gratuit',
    accountSignedCta: 'Mon espace',
    currentLabel: 'Offre active',
    openPortalCta: 'Ouvrir le simulateur',
    cards: {
      standard: {
        name: 'Standard',
        tagline: 'Tous les cours de français en ligne & certificats',
        cta: 'Choisir Standard',
        bullets: [
          `Tous les ${COURSE_COUNT}+ cours guidés de A1 à C2`,
          `400+ ateliers d’écoute & lecture et ${DICTATION_COUNT} dictées`,
          'Certificats de réussite vérifiables',
          'Cours en ligne uniquement (hors Simulateur d’examen)',
        ],
      },
      exam: {
        name: 'Simulateur d’examen',
        tagline: 'Accès dédié au portail TCF & TEF',
        cta: 'Acheter ce pass',
        bullets: (ee: number, eo: number) => [
          'Portail d’entraînement sur les 4 épreuves (CE, CO, EE, EO)',
          'Séries illimitées en Compréhension écrite et orale',
          `+${ee} crédits écrit (EE) et +${eo} crédits oral (EO) inclus`,
          'Portail d’examen uniquement (cours payants non inclus)',
        ],
      },
      premium: {
        badge: 'Le plus complet',
        name: 'Premium',
        tagline: 'Académie complète + Simulateur + crédits IA mensuels',
        cta: 'Passer à Premium',
        bullets: (ee: number, eo: number, months: number) => [
          `Tous les ${COURSE_COUNT}+ cours, ateliers, dictées et certificats`,
          'Accès complet au Simulateur d’examen TCF & TEF',
          months > 1
            ? `+${ee} EE et +${eo} EO crédits IA débloqués tous les 30 jours`
            : `+${ee} EE et +${eo} EO crédits IA pour vos corrections`,
          'Support prioritaire inclus',
        ],
      },
    },
    compareToggle: 'Comparer les 4 formules en détail',
    compareHeaders: ['Inclus', 'Gratuit', 'Standard', 'Simulateur seul', 'Premium'],
    compareRows: (premEe: number, premEo: number, examEe: number, examEo: number) => [
      ['Cours guidés (A1 à C2)', 'A1 Module 1', `${COURSE_COUNT}+ cours`, 'Découverte', `${COURSE_COUNT}+ cours`],
      ['Ateliers & dictées corrigées', 'Extrait', `${DICTATION_COUNT} dictées`, '-', `${DICTATION_COUNT} dictées`],
      ['Simulateur TCF / TEF', '-', '-', 'Inclus', 'Inclus'],
      ['Crédits IA (EE & EO)', '-', '-', `${examEe} EE + ${examEo} EO`, `${premEe} EE + ${premEo} EO / mois`],
      ['Certificats vérifiables', '-', 'Inclus', '-', 'Inclus'],
    ],
    footnote: 'Vous souhaitez aussi des cours en direct avec un professeur natif ?',
    footnoteCta: 'Réserver une séance découverte',
  },
} as const;

export default function ExamPricing({
  lang,
  onRequest,
  onDemo,
  isPremiumMode = false,
  examSalesEnabled = false,
  catalog,
  paymentsEnabled = true,
  onPurchase,
  onOpenPortal,
}: Props) {
  const c = PRICING_COPY[lang];
  const live = LIVE_COPY[lang];
  const account = useAccount();
  const [currency, setCurrency] = useState<PricingCurrency>('EUR');
  const [period, setPeriod] = useState<BillingPeriod>('monthly');

  const resolvedCatalog = catalog || DEFAULT_PLAN_CATALOG;
  const userPlan = currentPlan(account);

  const availablePeriods = useMemo(() => {
    const std = resolvedCatalog.tiers.standard?.periods;
    const exm = resolvedCatalog.tiers.exam?.periods;
    const prm = resolvedCatalog.tiers.premium?.periods;
    return ALL_PERIODS.filter(p => Boolean(std?.[p]?.active || exm?.[p]?.active || prm?.[p]?.active));
  }, [resolvedCatalog]);

  const activePeriod: BillingPeriod = availablePeriods.includes(period) ? period : (availablePeriods[0] || 'monthly');

  const examEffectivePeriod: BillingPeriod = useMemo(() => {
    const exm = resolvedCatalog.tiers.exam?.periods;
    if (exm?.[activePeriod]?.active) return activePeriod;
    return ALL_PERIODS.find(p => Boolean(exm?.[p]?.active)) || activePeriod;
  }, [resolvedCatalog, activePeriod]);

  const computeCardView = (tier: PaidPlanTier, targetPeriod: BillingPeriod) => {
    const tData = resolvedCatalog.tiers[tier] || DEFAULT_PLAN_CATALOG.tiers[tier]!;
    const offer: PlanPeriodOffer = tData.periods[targetPeriod] || tData.periods.monthly;
    const monthlyOffer: PlanPeriodOffer = tData.periods.monthly;
    const months = PERIOD_MONTHS[targetPeriod];
    const perMonthAmount = targetPeriod === 'monthly' ? offer.amount : Math.round(offer.amount / months);
    const headlinePrice = formatPrice(perMonthAmount, offer.currency, lang);
    const totalPrice = formatPrice(offer.amount, offer.currency, lang);
    const baselineTotal = targetPeriod !== 'monthly' ? monthlyOffer.amount * months : 0;
    const savedPct = targetPeriod === 'monthly'
      ? 0
      : (offer.discount_pct || (baselineTotal > offer.amount && baselineTotal > 0 ? Math.round((1 - offer.amount / baselineTotal) * 100) : 0));
    return { tData, offer, months, headlinePrice, totalPrice, savedPct };
  };

  if (isPremiumMode && catalog) {
    const stdView = computeCardView('standard', activePeriod);
    const examView = computeCardView('exam', examEffectivePeriod);
    const premView = computeCardView('premium', activePeriod);
    const premEe = resolvedCatalog.premium_ee_credits ?? resolvedCatalog.premium_ai_credits ?? 30;
    const premEo = resolvedCatalog.premium_eo_credits ?? resolvedCatalog.premium_ai_credits ?? 30;
    const examEe = examView.offer.ee_credits ?? 15;
    const examEo = examView.offer.eo_credits ?? 15;
    const periodMetaStd = formatPeriodMeta(activePeriod, lang);
    const periodMetaExam = formatPeriodMeta(examEffectivePeriod, lang);
    const examMetaShort = formatPeriodMeta(examEffectivePeriod, lang).label;
    const compareRows = live.compareRows(premEe, premEo, examEe, examEo);

    const maxSavedFor = (p: BillingPeriod) => Math.max(
      resolvedCatalog.tiers.premium?.periods?.[p]?.discount_pct || 0,
      resolvedCatalog.tiers.exam?.periods?.[p]?.discount_pct || 0,
      resolvedCatalog.tiers.standard?.periods?.[p]?.discount_pct || 0,
    );

    const handleTierAction = (tier: PaidPlanTier, targetPeriod: BillingPeriod) => {
      if (onPurchase) {
        onPurchase(tier, targetPeriod);
        return;
      }
      onRequest(`${tier} (${targetPeriod})`);
    };

    return (
      <section id="pricing" className="lp-section lp-pricing lp-pricing-live" aria-labelledby="lp-pricing-title">
        <div className="lp-wrap">
          <div className="lp-pricing-intro">
            <header className="lp-head is-left" data-reveal>
              <h2 id="lp-pricing-title">{live.title}</h2>
              <p>{live.sub}</p>
            </header>
            <figure className="lp-pricing-photo" data-reveal>
              <img src={study1000} srcSet={`${study640} 640w, ${study1000} 1000w`} sizes="(max-width: 640px) 92vw, (max-width: 960px) 40vw, 400px" width="1000" height="750" alt={c.imageAlt} loading="lazy" decoding="async" />
            </figure>
          </div>

          <div className="lp-live-toolbar" data-reveal>
            <span className="lp-live-toolbar-k">{live.periodLabel}</span>
            <div className="lp-period-switch" role="tablist" aria-label={live.periodLabel}>
              {availablePeriods.map((pKey) => {
                const pMeta = formatPeriodMeta(pKey, lang);
                const disc = pKey === 'monthly' ? 0 : maxSavedFor(pKey);
                const selected = pKey === activePeriod;
                return (
                  <button
                    key={pKey}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`lp-period-btn${selected ? ' is-active' : ''}`}
                    onClick={() => setPeriod(pKey)}
                  >
                    <span>{pMeta.label}</span>
                    {disc > 0 && <em>-{disc}%</em>}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lp-live-grid" data-reveal data-stagger>
            {/* Standard */}
            {stdView.tData.active && (
              <article className="lp-live-card is-standard" aria-labelledby="lp-live-standard">
                <header>
                  <h3 id="lp-live-standard">{live.cards.standard.name}</h3>
                  <p>{live.cards.standard.tagline}</p>
                </header>
                <div className="lp-live-price">
                  <div className="lp-live-price-row">
                    <strong>{stdView.headlinePrice}</strong>
                    <span>{live.perMonth}</span>
                    {stdView.savedPct > 0 && <em className="lp-live-save">-{stdView.savedPct}%</em>}
                  </div>
                  <small>{periodMetaStd.billed(stdView.totalPrice)} ({stdView.offer.days}d)</small>
                </div>
                <ul className="lp-live-list">
                  {live.cards.standard.bullets.map((line) => (
                    <li key={line}><CheckOutlined aria-hidden /><span>{line}</span></li>
                  ))}
                </ul>
                {userPlan === 'standard' ? (
                  <Link to={accountPath('subscription', lang)} className="lp-btn lp-btn-ghost lp-live-btn">
                    <SafetyCertificateOutlined /> {live.currentLabel}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="lp-btn lp-btn-ghost lp-live-btn"
                    onClick={() => handleTierAction('standard', activePeriod)}
                    disabled={!paymentsEnabled && !onPurchase}
                  >
                    <span>{live.cards.standard.cta}</span>
                    <ArrowRightOutlined />
                  </button>
                )}
              </article>
            )}

            {/* Exam Simulator Only */}
            {examView.tData.active && examSalesEnabled && (
              <article className="lp-live-card is-exam" aria-labelledby="lp-live-exam">
                <header>
                  <div className="lp-live-card-title">
                    <ExperimentOutlined className="lp-live-ico is-exam" aria-hidden />
                    <h3 id="lp-live-exam">{live.cards.exam.name}</h3>
                  </div>
                  <p>{live.cards.exam.tagline}</p>
                </header>
                <div className="lp-live-price">
                  <div className="lp-live-price-row">
                    <strong>{examView.totalPrice}</strong>
                    <span>/ {examMetaShort}</span>
                    {examView.savedPct > 0 && <em className="lp-live-save">-{examView.savedPct}%</em>}
                  </div>
                  <small>
                    {examEffectivePeriod !== 'monthly'
                      ? `${examView.headlinePrice}${live.perMonth} · ${examView.offer.days}d pass`
                      : periodMetaExam.billed(examView.totalPrice)}
                  </small>
                </div>
                <ul className="lp-live-list">
                  {live.cards.exam.bullets(examEe, examEo).map((line) => (
                    <li key={line}><CheckOutlined aria-hidden /><span>{line}</span></li>
                  ))}
                </ul>
                {account.user && account.access.exam ? (
                  <button
                    type="button"
                    className="lp-btn lp-live-btn is-teal"
                    onClick={() => (onOpenPortal ? onOpenPortal() : handleTierAction('exam', examEffectivePeriod))}
                  >
                    <ExperimentOutlined />
                    <span>{live.openPortalCta}</span>
                    <ArrowRightOutlined />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="lp-btn lp-live-btn is-teal"
                    onClick={() => handleTierAction('exam', examEffectivePeriod)}
                  >
                    <span>{live.cards.exam.cta}</span>
                    <ArrowRightOutlined />
                  </button>
                )}
              </article>
            )}

            {/* Premium */}
            {premView.tData.active && (
              <article className="lp-live-card is-featured" aria-labelledby="lp-live-premium">
                <header>
                  <div className="lp-live-card-top">
                    <div className="lp-live-card-title">
                      <CrownFilled className="lp-live-ico is-prem" aria-hidden />
                      <h3 id="lp-live-premium">{live.cards.premium.name}</h3>
                    </div>
                    <span className="lp-live-rec">{live.cards.premium.badge}</span>
                  </div>
                  <p>{live.cards.premium.tagline}</p>
                </header>
                <div className="lp-live-price">
                  <div className="lp-live-price-row">
                    <strong>{premView.headlinePrice}</strong>
                    <span>{live.perMonth}</span>
                    {premView.savedPct > 0 && <em className="lp-live-save">-{premView.savedPct}%</em>}
                  </div>
                  <small>{periodMetaStd.billed(premView.totalPrice)} ({premView.offer.days}d)</small>
                </div>
                <ul className="lp-live-list">
                  {live.cards.premium.bullets(premEe, premEo, premView.months).map((line) => (
                    <li key={line}><CheckOutlined aria-hidden /><span>{line}</span></li>
                  ))}
                </ul>
                {userPlan === 'premium' ? (
                  <Link to={accountPath('subscription', lang)} className="lp-btn lp-btn-primary lp-live-btn">
                    <CrownFilled /> {live.currentLabel}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="lp-btn lp-btn-primary lp-live-btn"
                    onClick={() => handleTierAction('premium', activePeriod)}
                  >
                    <span>{live.cards.premium.cta}</span>
                    <ArrowRightOutlined />
                  </button>
                )}
              </article>
            )}
          </div>

          <div className="lp-free-strip" data-reveal>
            <div>
              <strong>{live.freeBarTitle}</strong>
              <p>{live.freeBarDesc}</p>
            </div>
            <Link
              to={account.user ? accountPath('account', lang) : accountPath('signUp', lang)}
              className="lp-btn lp-btn-ghost"
            >
              {account.user ? live.accountSignedCta : live.freeBarCta}
              <ArrowRightOutlined />
            </Link>
          </div>

          <details className="lp-price-comparison lp-live-compare">
            <summary>{live.compareToggle}</summary>
            <div className="lp-price-table-scroll" role="region" aria-label={live.compareToggle} tabIndex={0}>
              <table>
                <caption className="lp-visually-hidden">{live.compareToggle}</caption>
                <thead>
                  <tr>
                    {live.compareHeaders.map((h) => <th scope="col" key={h}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map(([feat, freeV, stdV, examV, premV]) => (
                    <tr key={feat}>
                      <th scope="row">{feat}</th>
                      <td>{freeV}</td>
                      <td>{stdV}</td>
                      <td>{examV}</td>
                      <td><strong>{premV}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>

          <div className="lp-pricing-note">
            <p>{live.footnote}</p>
            <button type="button" onClick={onDemo}>{live.footnoteCta}<ArrowRightOutlined /></button>
          </div>
        </div>
      </section>
    );
  }

  if (!isPremiumMode && examSalesEnabled && catalog?.tiers?.exam?.active) {
    const examTier = catalog.tiers.exam;
    const examPeriods = ALL_PERIODS.filter(p => Boolean(examTier.periods[p]?.active));
    if (examPeriods.length > 0) {
      const selPeriod = examPeriods.includes(activePeriod) ? activePeriod : examPeriods[0];
      const examView = computeCardView('exam', selPeriod);
      const examEe = examView.offer.ee_credits ?? 15;
      const examEo = examView.offer.eo_credits ?? 15;
      const periodMetaExam = formatPeriodMeta(selPeriod, lang);

      return (
        <section id="pricing" className="lp-section lp-pricing lp-pricing-live" aria-labelledby="lp-pricing-title">
          <div className="lp-wrap">
            <div className="lp-pricing-intro">
              <header className="lp-head is-left" data-reveal>
                <h2 id="lp-pricing-title">
                  {lang === 'fr' ? 'Pass Simulateur d’examen TCF & TEF' : 'TCF & TEF Exam Simulator Passes'}
                </h2>
                <p>
                  {lang === 'fr'
                    ? 'Tous les cours du site sont ouverts gratuitement. Choisissez la durée de votre pass Simulateur pour débloquer le portail et vos crédits IA.'
                    : 'All website courses are open for free. Choose your standalone Exam Simulator pass to unlock the TCF & TEF portal and AI grading credits.'}
                </p>
              </header>
              <figure className="lp-pricing-photo" data-reveal>
                <img src={study1000} srcSet={`${study640} 640w, ${study1000} 1000w`} sizes="(max-width: 640px) 92vw, (max-width: 960px) 40vw, 400px" width="1000" height="750" alt={c.imageAlt} loading="lazy" decoding="async" />
              </figure>
            </div>

            <div className="lp-live-toolbar" data-reveal>
              <span className="lp-live-toolbar-k">{live.periodLabel}</span>
              <div className="lp-period-switch" role="tablist" aria-label={live.periodLabel}>
                {examPeriods.map((pKey) => {
                  const pMeta = formatPeriodMeta(pKey, lang);
                  const disc = pKey === 'monthly' ? 0 : (examTier.periods[pKey]?.discount_pct || 0);
                  const selected = pKey === selPeriod;
                  return (
                    <button
                      key={pKey}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      className={`lp-period-btn${selected ? ' is-active' : ''}`}
                      onClick={() => setPeriod(pKey)}
                    >
                      <span>{pMeta.label}</span>
                      {disc > 0 && <em>-{disc}%</em>}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lp-exam-standalone-wrap">
              <article className="lp-live-card is-exam" aria-labelledby="lp-live-exam-only">
                <header>
                  <div className="lp-live-card-title">
                    <ExperimentOutlined className="lp-live-ico is-exam" aria-hidden />
                    <h3 id="lp-live-exam-only">{live.cards.exam.name}</h3>
                  </div>
                  <p>{live.cards.exam.tagline}</p>
                </header>
                <div className="lp-live-price">
                  <div className="lp-live-price-row">
                    <strong>{examView.totalPrice}</strong>
                    <span>/ {periodMetaExam.label}</span>
                    {examView.savedPct > 0 && <em className="lp-live-save">-{examView.savedPct}%</em>}
                  </div>
                  <small>
                    {selPeriod !== 'monthly'
                      ? `${examView.headlinePrice}${live.perMonth} · ${examView.offer.days}d pass`
                      : periodMetaExam.billed(examView.totalPrice)}
                  </small>
                </div>
                <ul className="lp-live-list">
                  {live.cards.exam.bullets(examEe, examEo).map((line) => (
                    <li key={line}><CheckOutlined aria-hidden /><span>{line}</span></li>
                  ))}
                </ul>
                {account.user && account.access.exam ? (
                  <button
                    type="button"
                    className="lp-btn lp-live-btn is-teal"
                    onClick={() => (onOpenPortal ? onOpenPortal() : (onPurchase ? onPurchase('exam', selPeriod) : onRequest(`exam (${selPeriod})`)))}
                  >
                    <ExperimentOutlined />
                    <span>{live.openPortalCta}</span>
                    <ArrowRightOutlined />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="lp-btn lp-live-btn is-teal"
                    onClick={() => (onPurchase ? onPurchase('exam', selPeriod) : onRequest(`exam (${selPeriod})`))}
                  >
                    <span>{live.cards.exam.cta}</span>
                    <ArrowRightOutlined />
                  </button>
                )}
              </article>

              <aside className="lp-free-strip" style={{ marginTop: 0, alignItems: 'flex-start', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <strong>{lang === 'fr' ? 'Tous les détails du Simulateur TCF & TEF' : 'Explore every detail before purchasing'}</strong>
                  <p style={{ marginTop: 6 }}>
                    {lang === 'fr'
                      ? 'Découvrez les 4 épreuves interactives (CO, CE, EE, EO), les barèmes NCLC et comparez les durées 1 à 12 mois sur la page dédiée.'
                      : 'Inspect interactive previews across all 4 papers (CO, CE, EE, EO), official CLB targets, and all pass durations on our dedicated simulator page.'}
                  </p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <Link to={EXAM_SIMULATOR_PATHS[lang]} className="lp-btn lp-btn-primary">
                    <span>{lang === 'fr' ? 'Voir la page Simulateur dédiée' : 'Visit Exam Simulator Page'}</span>
                    <ArrowRightOutlined />
                  </Link>
                  <button type="button" className="lp-btn lp-btn-ghost" onClick={onDemo}>
                    <span>{live.footnoteCta}</span>
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </section>
      );
    }
  }

  return (
    <section id="pricing" className="lp-section lp-pricing" aria-labelledby="lp-pricing-title">
      <div className="lp-wrap">
        <div className="lp-pricing-intro">
          <header className="lp-head is-left" data-reveal>
            <p className="lp-eyebrow">{c.eyebrow}</p>
            <h2 id="lp-pricing-title">{c.title}</h2>
            <p>{c.sub}</p>
          </header>
          <figure className="lp-pricing-photo" data-reveal>
            <img src={study1000} srcSet={`${study640} 640w, ${study1000} 1000w`} sizes="(max-width: 640px) 92vw, (max-width: 960px) 40vw, 400px" width="1000" height="750" alt={c.imageAlt} loading="lazy" decoding="async" />
          </figure>
        </div>

        <aside className="lp-exam-demo" aria-labelledby="lp-exam-demo-title" data-reveal>
          <div>
            <h3 id="lp-exam-demo-title">
              {examSalesEnabled
                ? (lang === 'fr' ? 'Les pass Simulateur d’examen en ligne sont ouverts' : 'Self-serve Exam Simulator passes are now open')
                : c.demoTitle}
            </h3>
            <p>
              {examSalesEnabled
                ? (lang === 'fr'
                    ? 'Tous les cours du site sont gratuits. Activez un pass Simulateur seul (1, 3, 6 ou 12 mois) pour accéder aussitôt au portail TCF et TEF.'
                    : 'All website courses are free right now. Pick a standalone Exam Simulator pass (1, 3, 6, or 12 months) to unlock the TCF & TEF portal immediately.')
                : c.demoText}
            </p>
          </div>
          {examSalesEnabled && catalog?.tiers?.exam?.active ? (
            <Link to={EXAM_SIMULATOR_PATHS[lang]} className="lp-btn lp-btn-primary">
              <span>{lang === 'fr' ? 'Voir le Simulateur et payer en ligne' : 'Explore Simulator & Buy Pass'}</span>
              <ArrowRightOutlined />
            </Link>
          ) : (
            <button type="button" className="lp-btn lp-btn-ghost" onClick={() => onRequest(c.demoRequestLabel)}>{c.demoCta}<ArrowRightOutlined /></button>
          )}
        </aside>

        <div className="lp-pricing-toolbar" data-reveal>
          <p>{c.currency}</p>
          <div className="lp-currency" role="group" aria-label={c.currency}>
            {PRICING_CURRENCIES.map(code => (
              <button key={code} type="button" aria-pressed={currency === code} onClick={() => setCurrency(code)}>{CURRENCY_LABELS[code]}</button>
            ))}
          </div>
        </div>

        <div className="lp-pricing-grid" data-reveal data-stagger>
          {EXAM_PLANS.map((plan, i) => {
            const price = formatPlanPrice(plan.prices[currency], currency, lang);
            const offer = `${plan.name} — ${plan.days} ${c.duration} · ${price} · ${plan.written} ${c.written} + ${plan.oral} ${c.oral}`;
            const featured = plan.id === 'intensive';
            return (
              <article key={plan.id} className={`lp-price-card${featured ? ' is-featured' : ''}`} aria-labelledby={`lp-price-${plan.id}`}>
                {featured && (
                  <span className="lp-price-badge">{lang === 'fr' ? 'Le plus choisi' : 'Most popular'}</span>
                )}
                <header>
                  <h3 id={`lp-price-${plan.id}`}>{plan.name}</h3>
                  <span className="lp-price-duration">{plan.days} {c.duration}</span>
                  <p>{c.descriptions[i]}</p>
                </header>
                <p key={currency} className="lp-price-amount is-swap" aria-live="polite" aria-atomic="true">{price}</p>
                <dl className="lp-price-summary">
                  <div><dt>{c.reading}<span>{c.sequences}</span></dt><dd>{c.includedShort}</dd></div>
                  <div><dt>{c.listening}<span>{c.sequences}</span></dt><dd>{c.includedShort}</dd></div>
                  <div><dt>{c.writing}</dt><dd><b>{plan.written}</b> {c.creditUnit}</dd></div>
                  <div><dt>{c.speaking}</dt><dd><b>{plan.oral}</b> {c.creditUnit}</dd></div>
                </dl>
                <details className="lp-price-details">
                  <summary>
                    <span className="lp-details-more">{c.expand}</span>
                    <span className="lp-details-less">{c.collapse}</span>
                    <DownOutlined aria-hidden />
                  </summary>
                  <div className="lp-price-inclusions">
                    <h4>{c.tests}</h4>
                    <ul>
                      <li><span className="lp-price-skill" aria-hidden>CE</span><div><strong>{c.reading}</strong><p>{c.readingDetail}</p></div></li>
                      <li><span className="lp-price-skill" aria-hidden>CO</span><div><strong>{c.listening}</strong><p>{c.listeningDetail}</p></div></li>
                    </ul>
                  </div>
                  <div className="lp-price-credits">
                    <h4>{c.interactive}</h4>
                    <ul>
                      <li><span className="lp-price-skill" aria-hidden>EE</span><div><strong>{c.writing}</strong><p>{c.writingDetail}</p></div></li>
                      <li><span className="lp-price-skill" aria-hidden>EO</span><div><strong>{c.speaking}</strong><p>{c.speakingDetail}</p></div></li>
                    </ul>
                  </div>
                </details>
                <button type="button" className={`lp-btn ${plan.id === 'intensive' ? 'lp-btn-primary' : 'lp-btn-ghost'}`} onClick={() => onRequest(offer)} aria-label={`${c.cta} : ${plan.name}`}>{c.cta}<ArrowRightOutlined /></button>
              </article>
            );
          })}
        </div>
        <p className="lp-pricing-credit-note">{c.creditNote}</p>

        <details className="lp-price-comparison">
          <summary>{c.compare}</summary>
          <div className="lp-price-table-scroll" role="region" aria-label={c.compare} tabIndex={0}>
            <table>
              <caption className="lp-visually-hidden">{c.compare}</caption>
              <thead><tr><th scope="col">{c.offer}</th>{PRICING_CURRENCIES.map(code => <th scope="col" key={code}>{CURRENCY_LABELS[code]}</th>)}<th scope="col">{c.credits}</th></tr></thead>
              <tbody>{EXAM_PLANS.map(plan => (
                <tr key={plan.id}>
                  <th scope="row">{plan.name}<span>{plan.days} {c.duration}</span></th>
                  {PRICING_CURRENCIES.map(code => <td key={code}>{formatPlanPrice(plan.prices[code], code, lang)}</td>)}
                  <td><span>{plan.written} {c.written}</span><span>{plan.oral} {c.oral}</span></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </details>
        <div className="lp-pricing-note">
          <p>{c.note}</p>
          <button type="button" onClick={onDemo}>{c.teacherCta}<ArrowRightOutlined /></button>
        </div>
      </div>
    </section>
  );
}
