import { useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightOutlined, CheckOutlined, DownOutlined, ExperimentOutlined, SafetyCertificateOutlined, TagFilled,
} from '@ant-design/icons';
import type { Lang } from './landingContent';
import { LEARN_HOME } from '../../learn/entry';
import {
  EXAM_PLANS, formatPlanPrice, PRICING_COPY,
} from './examPlanContent';
import {
  DEFAULT_PLAN_CATALOG, PERIOD_MONTHS, formatPeriodMeta, formatPrice, specialOfferCopy, specialOfferOf,
  type BillingPeriod, type PaidPlanTier, type PlanCatalog, type PlanPeriodOffer,
} from '../../learn/account/billingApi';
import { accountPath } from '../../learn/account/paths';
import { currentPlan, useAccount } from '../../learn/account/store';
import { COURSE_COUNT, PRACTICE_COUNT } from './home/facts';

interface Props {
  lang: Lang;
  /** 'loading' until the plans have answered (also in the page made at build time), 'failed' when they cannot be read. */
  status: 'loading' | 'ready' | 'failed';
  onRequest: (offer: string) => void;
  onDemo: () => void;
  /** Books a live class. */
  onClasses: () => void;
  isPremiumMode?: boolean;
  examSalesEnabled?: boolean;
  catalog?: PlanCatalog | null;
  paymentsEnabled?: boolean;
  onPurchase?: (tier: PaidPlanTier, period: BillingPeriod) => void;
  onOpenPortal?: () => void;
  portalError?: string;
}

const ALL_PERIODS: BillingPeriod[] = ['monthly', 'quarterly', 'semiannual', 'yearly'];
const PLANS: PaidPlanTier[] = ['standard', 'exam', 'premium'];

const LIVE_COPY = {
  en: {
    title: 'What it costs',
    sub: 'Live classes and online plans, side by side.',
    periodLabel: 'How long',
    perMonth: '/month',
    seePrice: 'See the price',
    freeBarTitle: 'You prefer to look first?',
    freeBarDesc: 'With a free account, the first module of every path is open, for as long as you want.',
    freeBarCta: 'Create a free account',
    accountSignedCta: 'Open my courses',
    currentLabel: 'Your plan',
    openPortalCta: 'Open the simulator',
    live: {
      name: 'Live classes',
      tagline: 'With a native teacher, one-to-one or in a small group.',
      price: 'Free demo first',
      after: 'Then a price for your format and your timetable.',
      cta: 'Book a free demo',
      bullets: ['A certified teacher who corrects you', 'Times that suit your time zone', 'Exercises and follow-up between classes'],
    },
    free: {
      name: 'Online courses',
      tagline: 'All the online courses.',
      price: 'Free now',
      after: 'You only need an account.',
    },
    cards: {
      standard: {
        name: 'Standard',
        tagline: 'All the online courses.',
        cta: 'Choose Standard',
        bullets: [`${COURSE_COUNT} courses, from A1 to C2`, `More than ${PRACTICE_COUNT} practice activities`, 'Certificates anyone can verify'],
      },
      exam: {
        name: 'Exam Simulator',
        tagline: 'The TCF simulator on its own.',
        cta: 'Choose the simulator',
        first: 'Listening and reading without limit',
        last: ['A score out of 20 and a CLB level', 'Online courses not included'],
      },
      premium: {
        name: 'Premium',
        tagline: 'The courses and the simulator together.',
        cta: 'Choose Premium',
        first: ['Everything in Standard', 'The full TCF simulator'],
      },
    },
    creditsWait: 'Credits for your writing and speaking',
    credits: (ee: number, eo: number) => `${ee} writing and ${eo} speaking credits`,
    creditsMonthly: (ee: number, eo: number) => `${ee} writing and ${eo} speaking credits every 30 days`,
    compareToggle: 'Compare the online plans in detail',
    compareHeaders: ['What you get', 'Free account', 'Standard', 'Simulator', 'Premium'],
    compareRows: (premEe: number, premEo: number, examEe: number, examEo: number) => [
      ['Courses, from A1 to C2', 'First module of every path', `All ${COURSE_COUNT}`, 'First module of every path', `All ${COURSE_COUNT}`],
      ['Practice activities and dictations', 'A selection', `More than ${PRACTICE_COUNT}`, 'A selection', `More than ${PRACTICE_COUNT}`],
      ['TCF simulator', '-', '-', 'Included', 'Included'],
      ['Writing and speaking credits', '-', '-', `${examEe} + ${examEo}`, `${premEe} + ${premEo} a month`],
      ['Certificates', '-', 'Included', '-', 'Included'],
    ],
  },
  fr: {
    title: 'Combien ça coûte',
    sub: 'Les cours en direct et les formules en ligne, côte à côte.',
    periodLabel: 'Durée',
    perMonth: '/mois',
    seePrice: 'Voir le prix',
    freeBarTitle: 'Vous préférez regarder d’abord ?',
    freeBarDesc: 'Avec un compte gratuit, le premier module de chaque parcours reste ouvert aussi longtemps que vous voulez.',
    freeBarCta: 'Créer un compte gratuit',
    accountSignedCta: 'Ouvrir mes cours',
    currentLabel: 'Votre formule',
    openPortalCta: 'Ouvrir le simulateur',
    live: {
      name: 'Cours en direct',
      tagline: 'Avec un professeur natif, en individuel ou en petit groupe.',
      price: 'D’abord une démo gratuite',
      after: 'Puis un prix selon votre formule et vos horaires.',
      cta: 'Démo gratuite',
      bullets: ['Un professeur certifié qui vous corrige', 'Des horaires adaptés à votre fuseau', 'Des exercices et un suivi entre les cours'],
    },
    free: {
      name: 'Cours en ligne',
      tagline: 'Tous les cours en ligne.',
      price: 'Gratuit en ce moment',
      after: 'Il vous faut seulement un compte.',
    },
    cards: {
      standard: {
        name: 'Standard',
        tagline: 'Tous les cours en ligne.',
        cta: 'Choisir Standard',
        bullets: [`${COURSE_COUNT} cours, du A1 au C2`, `Plus de ${PRACTICE_COUNT} exercices`, 'Des certificats vérifiables par tous'],
      },
      exam: {
        name: 'Simulateur d’examen',
        tagline: 'Le simulateur du TCF, seul.',
        cta: 'Choisir le simulateur',
        first: 'Écoute et lecture sans limite',
        last: ['Un score sur 20 et un niveau NCLC', 'Cours en ligne non compris'],
      },
      premium: {
        name: 'Premium',
        tagline: 'Les cours et le simulateur ensemble.',
        cta: 'Choisir Premium',
        first: ['Tout le contenu de Standard', 'Le simulateur du TCF au complet'],
      },
    },
    creditsWait: 'Des crédits pour l’écrit et pour l’oral',
    credits: (ee: number, eo: number) => `${ee} crédits pour l’écrit et ${eo} pour l’oral`,
    creditsMonthly: (ee: number, eo: number) => `${ee} crédits pour l’écrit et ${eo} pour l’oral tous les 30 jours`,
    compareToggle: 'Comparer les formules en ligne en détail',
    compareHeaders: ['Ce que vous avez', 'Compte gratuit', 'Standard', 'Simulateur', 'Premium'],
    compareRows: (premEe: number, premEo: number, examEe: number, examEo: number) => [
      ['Cours, du A1 au C2', 'Premier module de chaque parcours', `Les ${COURSE_COUNT}`, 'Premier module de chaque parcours', `Les ${COURSE_COUNT}`],
      ['Exercices et dictées', 'Une sélection', `Plus de ${PRACTICE_COUNT}`, 'Une sélection', `Plus de ${PRACTICE_COUNT}`],
      ['Simulateur du TCF', '-', '-', 'Inclus', 'Inclus'],
      ['Crédits pour l’écrit et l’oral', '-', '-', `${examEe} + ${examEo}`, `${premEe} + ${premEo} par mois`],
      ['Certificats', '-', 'Inclus', '-', 'Inclus'],
    ],
  },
} as const;

const Bullets = ({ lines }: { lines: readonly string[] }) => (
  <ul className="lp-live-list">{lines.map(line => <li key={line}><CheckOutlined aria-hidden /><span>{line}</span></li>)}</ul>
);

export default function ExamPricing({
  lang,
  status,
  onRequest,
  onDemo,
  onClasses,
  isPremiumMode = false,
  examSalesEnabled = false,
  catalog,
  paymentsEnabled = true,
  onPurchase,
  onOpenPortal,
  portalError,
}: Props) {
  const c = PRICING_COPY[lang];
  const live = LIVE_COPY[lang];
  const account = useAccount();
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
    // The administrator's special offer on this plan, while it lasts: red frame, corner label, end date.
    const special = specialOfferOf(resolvedCatalog, tier);
    const specialText = special ? specialOfferCopy(lang, special) : null;
    return { tData, offer, months, headlinePrice, totalPrice, savedPct, specialText };
  };
  const offerCorner = (v: { specialText: ReturnType<typeof specialOfferCopy> | null }) => (
    v.specialText ? <span className="lp-offer-pill"><TagFilled aria-hidden /> {v.specialText.tag}</span> : null
  );
  const offerLine = (v: { specialText: ReturnType<typeof specialOfferCopy> | null }) => (
    v.specialText ? <p className="lp-offer-note">{v.specialText.until}</p> : null
  );

  const buy = (tier: PaidPlanTier, targetPeriod: BillingPeriod) => (onPurchase ? onPurchase(tier, targetPeriod) : onRequest(`${tier} (${targetPeriod})`));
  const examOnSale = Boolean(examSalesEnabled && catalog?.tiers.exam?.active && ALL_PERIODS.some(p => catalog.tiers.exam?.periods[p]?.active));
  /** The paid online plans: also shown, without a price, while the plans are being read or when they cannot be. */
  const plansView = status !== 'ready' || isPremiumMode;

  if (plansView || examOnSale) {
    const known = status === 'ready' && Boolean(catalog);
    const waiting = status === 'loading';
    const premEe = resolvedCatalog.premium_ee_credits ?? resolvedCatalog.premium_ai_credits ?? 30;
    const premEo = resolvedCatalog.premium_eo_credits ?? resolvedCatalog.premium_ai_credits ?? 30;
    const examEe = computeCardView('exam', examEffectivePeriod).offer.ee_credits ?? 15;
    const examEo = computeCardView('exam', examEffectivePeriod).offer.eo_credits ?? 15;
    const periods = plansView ? availablePeriods : availablePeriods.filter(p => Boolean(resolvedCatalog.tiers.exam?.periods[p]?.active));
    const saved = (p: BillingPeriod) => (p === 'monthly' ? 0 : Math.max(...(plansView ? PLANS : ['exam' as const]).map(tier => resolvedCatalog.tiers[tier]?.periods?.[p]?.discount_pct || 0)));

    /** One online plan. The exam pass shows its total, the two others the price of a month. */
    const planCard = (tier: PaidPlanTier, bullets: readonly string[]) => {
      const targetPeriod = tier === 'exam' ? examEffectivePeriod : activePeriod;
      const view = computeCardView(tier, targetPeriod);
      if (known && !view.tData.active) return null;
      const words = live.cards[tier];
      const meta = formatPeriodMeta(targetPeriod, lang);
      const total = tier === 'exam' && targetPeriod !== 'monthly';
      const special = known ? view.specialText : null;
      const main = tier === 'premium' ? 'lp-btn-primary' : 'lp-btn-ghost';
      let action: ReactNode;
      if (!known) {
        action = <Link to={accountPath('subscription', lang)} className={`lp-btn ${main} lp-live-btn`}><span>{waiting ? words.cta : live.seePrice}</span><ArrowRightOutlined /></Link>;
      } else if (tier === 'exam' && account.user && account.access.exam) {
        action = <button type="button" className={`lp-btn ${main} lp-live-btn`} onClick={() => (onOpenPortal ? onOpenPortal() : buy('exam', targetPeriod))}><ExperimentOutlined /><span>{live.openPortalCta}</span></button>;
      } else if (userPlan === tier) {
        action = <Link to={accountPath('subscription', lang)} className={`lp-btn ${main} lp-live-btn`}><SafetyCertificateOutlined /> {live.currentLabel}</Link>;
      } else {
        action = <button type="button" className={`lp-btn ${main} lp-live-btn`} onClick={() => buy(tier, targetPeriod)} disabled={!paymentsEnabled && !onPurchase}><span>{words.cta}</span><ArrowRightOutlined /></button>;
      }
      return (
        <article className={`lp-live-card${special ? ' has-offer' : ''}`} aria-labelledby={`lp-live-${tier}`}>
          {offerCorner({ specialText: special })}
          <header>
            <h3 id={`lp-live-${tier}`}>{words.name}</h3>
            <p>{words.tagline}</p>
          </header>
          <div className="lp-live-price">
            {known ? (
              <>
                <div className="lp-live-price-row">
                  <strong>{total ? view.totalPrice : view.headlinePrice}</strong>
                  <span>{total ? `/ ${meta.label}` : live.perMonth}</span>
                  {view.savedPct > 0 && <em className="lp-live-save">-{view.savedPct}%</em>}
                </div>
                <small>{total ? `${view.headlinePrice}${live.perMonth}` : meta.billed(view.totalPrice)}</small>
                {offerLine({ specialText: special })}
              </>
            ) : waiting && <span className="hp-plan-wait" aria-hidden />}
          </div>
          <Bullets lines={bullets} />
          {action}
        </article>
      );
    };

    const credits = known ? live.credits(examEe, examEo) : live.creditsWait;
    const premiumCredits = !known ? live.creditsWait : PERIOD_MONTHS[activePeriod] > 1 ? live.creditsMonthly(premEe, premEo) : live.credits(premEe, premEo);

    return (
      <section id="pricing" className="lp-section lp-pricing lp-pricing-live" aria-labelledby="lp-pricing-title">
        <div className="lp-wrap">
          <div className="hp-prices-head" data-reveal>
            <header>
              <h2 id="lp-pricing-title" className="hp-h2">{live.title}</h2>
              <p className="hp-lead">{live.sub}</p>
            </header>
            {known && periods.length > 1 && (
              <div className="lp-period-switch" role="group" aria-label={live.periodLabel}>
                {periods.map((pKey) => {
                  const disc = saved(pKey);
                  const selected = pKey === (plansView ? activePeriod : examEffectivePeriod);
                  return (
                    <button key={pKey} type="button" aria-pressed={selected} className={`lp-period-btn${selected ? ' is-active' : ''}`} onClick={() => setPeriod(pKey)}>
                      <span>{formatPeriodMeta(pKey, lang).label}</span>
                      {disc > 0 && <em>-{disc}%</em>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className={`lp-live-grid hp-plans${plansView && (!known || examOnSale) ? '' : ' is-three'}`} data-reveal data-stagger>
            <article className="lp-live-card hp-plan-live" aria-labelledby="lp-live-classes">
              <header>
                <h3 id="lp-live-classes">{live.live.name}</h3>
                <p>{live.live.tagline}</p>
              </header>
              <div className="lp-live-price">
                <div className="lp-live-price-row"><strong>{live.live.price}</strong></div>
                <small>{live.live.after}</small>
              </div>
              <Bullets lines={live.live.bullets} />
              <button type="button" className="lp-btn lp-btn-light lp-live-btn" onClick={onClasses}><span>{live.live.cta}</span><ArrowRightOutlined /></button>
            </article>

            {plansView ? planCard('standard', live.cards.standard.bullets) : (
              <article className="lp-live-card" aria-labelledby="lp-live-free">
                <header>
                  <h3 id="lp-live-free">{live.free.name}</h3>
                  <p>{live.free.tagline}</p>
                </header>
                <div className="lp-live-price">
                  <div className="lp-live-price-row"><strong>{live.free.price}</strong></div>
                  <small>{live.free.after}</small>
                </div>
                <Bullets lines={live.cards.standard.bullets} />
                <Link to={account.user ? LEARN_HOME[lang] : accountPath('signUp', lang)} className="lp-btn lp-btn-ghost lp-live-btn"><span>{account.user ? live.accountSignedCta : live.freeBarCta}</span><ArrowRightOutlined /></Link>
              </article>
            )}
            {(!known || examOnSale) && planCard('exam', [live.cards.exam.first, credits, ...live.cards.exam.last])}
            {plansView && planCard('premium', [...live.cards.premium.first, premiumCredits])}
          </div>
          {portalError && <p className="hp-plan-error" role="alert">{portalError}</p>}

          {plansView && (
            <div className="lp-free-strip" data-reveal>
              <div>
                <strong>{live.freeBarTitle}</strong>
                <p>{live.freeBarDesc}</p>
              </div>
              <Link to={account.user ? LEARN_HOME[lang] : accountPath('signUp', lang)} className="lp-btn lp-btn-ghost">
                {account.user ? live.accountSignedCta : live.freeBarCta}
                <ArrowRightOutlined />
              </Link>
            </div>
          )}

          {plansView && known && (
            <details className="lp-price-comparison lp-live-compare">
              <summary>{live.compareToggle}</summary>
              <div className="lp-price-table-scroll" role="region" aria-label={live.compareToggle} tabIndex={0}>
                <table>
                  <caption className="lp-visually-hidden">{live.compareToggle}</caption>
                  <thead>
                    <tr>{live.compareHeaders.map(h => <th scope="col" key={h}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {live.compareRows(premEe, premEo, examEe, examEo).map(([feature, ...values]) => (
                      <tr key={feature}>
                        <th scope="row">{feature}</th>
                        {values.map((value, i) => <td key={live.compareHeaders[i + 1]}>{i === 3 ? <strong>{value}</strong> : value}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          )}
        </div>
      </section>
    );
  }

  // Free courses and no exam pass on sale: the exam programmes, on request.
  return (
    <section id="pricing" className="lp-section lp-pricing" aria-labelledby="lp-pricing-title">
      <div className="lp-wrap">
        <div className="lp-pricing-intro">
          <header className="lp-head is-left" data-reveal>
            <p className="lp-eyebrow">{c.eyebrow}</p>
            <h2 id="lp-pricing-title">{c.title}</h2>
            <p>{c.sub}</p>
          </header>
        </div>

        <aside className="lp-exam-demo" aria-labelledby="lp-exam-demo-title" data-reveal>
          <div>
            <h3 id="lp-exam-demo-title">{c.demoTitle}</h3>
            <p>{c.demoText}</p>
          </div>
          <button type="button" className="lp-btn lp-btn-ghost" onClick={() => onRequest(c.demoRequestLabel)}>{c.demoCta}<ArrowRightOutlined /></button>
        </aside>

        <div className="lp-pricing-grid" data-reveal data-stagger>
          {EXAM_PLANS.map((plan, i) => {
            const price = formatPlanPrice(plan.price, lang);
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
                <p className="lp-price-amount">{price}</p>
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

        <div className="lp-pricing-note">
          <p>{c.note}</p>
          <button type="button" onClick={onDemo}>{c.teacherCta}<ArrowRightOutlined /></button>
        </div>
      </div>
    </section>
  );
}
