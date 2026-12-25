// ============================================================
// Public home page (/, /fr/). Two ways of learning, said from the first screen
// to the last: live classes (blue) and online courses (red). Pre-rendered at
// build time: every section is real HTML before JavaScript runs; the movements
// (home/motion.tsx) only enhance what is already there.
//
// The sections and their words are in ./home; this file holds what they share:
// the plans on sale, the purchase, the exam portal and the booking form.
// ============================================================
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRightOutlined, CloseOutlined, MailOutlined } from '@ant-design/icons';
import SEO from '../SEO/SEO';
import { CONTACT_EMAIL, LANDING, PATHS, type Lang } from './landingContent';
import { landingJsonLd } from './landingSchema';
import SiteHeader, { SECTIONS } from './SiteHeader';
import SiteFooter from './SiteFooter';
import ExamPricing from './ExamPricing';
import { PRICING_COPY } from './examPlanContent';
import { useDemoModal, usePublicPage } from './publicPage';
import { Closing } from './home/Closing';
import { Compare } from './home/Compare';
import { Hero } from './home/Hero';
import { LiveClasses } from './home/LiveClasses';
import { OnlineCourses } from './home/OnlineCourses';
import { Reviews } from './home/Reviews';
import { Sentence } from './home/Sentence';
import { Simulator } from './home/Simulator';
import { WORDS } from './home/homeContent';
import { useReadingLine, useReveal } from './home/motion';
import { COURSE_COUNT, DICTATION_COUNT } from 'virtual:learn-counts';
import { useCheckoutReview } from './checkoutReview';
import { useMounted } from '../../learn/useMounted';
import {
  DEFAULT_PLAN_CATALOG, fetchPublicBillingCatalog, formatPrice, launchExamPortal, specialOfferOf,
  type BillingPeriod, type PaidPlanTier, type PublicCatalogResponse,
} from '../../learn/account/billingApi';
import { accountPath } from '../../learn/account/paths';
import { canBuyPlan } from '../../learn/account/planRules';
import { currentPlan, useAccount } from '../../learn/account/store';
import type { ApiError } from '../../learn/account/api';
import { errorText } from '../../learn/account/copy';
import { htmlLang } from '../../locale/core';
// Before the two stylesheets below: the campaigns' own one gives way to them.
import { PromoProvider } from '../../promo/PromoProvider';
import { PromoBar, PromoHome } from '../../promo/placements';
import './LandingPage.css';
import './home/home.css';

interface Props { lang?: Lang }

const ALL_PERIODS: BillingPeriod[] = ['monthly', 'quarterly', 'semiannual', 'yearly'];

const LandingPage: React.FC<Props> = ({ lang = 'en' }) => {
  const c = LANDING[lang];
  const other: Lang = lang === 'en' ? 'fr' : 'en';
  const rootRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useReadingLine();
  const mounted = useMounted();
  const account = useAccount();
  const navigate = useNavigate();
  const [active, setActive] = useState('');
  const [suggest, setSuggest] = useState(false);
  const [catalogRes, setCatalogRes] = useState<PublicCatalogResponse | null>(null);
  const [catalogFailed, setCatalogFailed] = useState(false);
  const [portalBusy, setPortalBusy] = useState(false);
  const [portalError, setPortalError] = useState('');

  useEffect(() => {
    let alive = true;
    void fetchPublicBillingCatalog(false).then((res) => {
      if (!alive) return;
      if (res) setCatalogRes(res);
      setCatalogFailed(!res);
    });
    return () => { alive = false; };
  }, []);

  const isPremiumMode = Boolean(mounted && catalogRes?.mode === 'premium');
  const catalog = catalogRes?.catalog || DEFAULT_PLAN_CATALOG;
  const paymentsEnabled = Boolean(catalogRes?.enabled);
  const { CheckoutReview, review: reviewState, setReview: setReviewState, openReview, reviewError } =
    useCheckoutReview<{ tier: PaidPlanTier; period: BillingPeriod; isExtension: boolean }>(lang, Boolean(account.user) && paymentsEnabled);
  const examPeriods = catalog.tiers.exam?.periods;
  const examSalesLive = Boolean(
    mounted
    && (catalogRes?.exam_sales_enabled || account.examSalesEnabled)
    && catalog.tiers.exam?.active
    && ALL_PERIODS.some(p => examPeriods?.[p]?.active),
  );

  const userPlan = currentPlan(account);
  const viaCompany = account.access.premium?.via === 'company';
  const signedIn = Boolean(mounted && account.user);

  const handleDirectPurchase = useCallback((tier: PaidPlanTier, targetPeriod: BillingPeriod) => {
    const checkoutUrl = `${accountPath('subscription', lang)}?plan=${tier}&period=${targetPeriod}&checkout=1&auto=1`;
    if (!account.user) {
      navigate(accountPath('signUp', lang, checkoutUrl));
      return;
    }
    if (account.access.staff || viaCompany) {
      navigate(accountPath('subscription', lang));
      return;
    }
    if (userPlan === 'premium' && tier !== 'premium') {
      navigate(accountPath('subscription', lang));
      return;
    }
    // The holder of the courses adds the Exam Simulator (and the reverse), never Premium:
    // the Subscription page shows what is offered to them, and why.
    if (!canBuyPlan(account.access, tier)) {
      navigate(accountPath('subscription', lang));
      return;
    }
    const tierData = catalog.tiers[tier];
    const offer = tierData?.periods?.[targetPeriod];
    if (!paymentsEnabled || !tierData?.active || !offer?.active) {
      navigate(accountPath('subscription', lang));
      return;
    }
    const isExtension = (tier === 'exam' && userPlan === 'exam')
      || (tier === 'standard' && userPlan === 'standard')
      || (tier === 'premium' && userPlan === 'premium');
    openReview({ tier, period: targetPeriod, isExtension });
  }, [account.user, account.access, viaCompany, userPlan, catalog, paymentsEnabled, lang, navigate, openReview]);

  const openExamPortalFromLanding = useCallback(async () => {
    setPortalBusy(true);
    setPortalError('');
    try {
      await launchExamPortal(false);
    } catch (e) {
      const apiErr = e as ApiError;
      if (
        apiErr?.code === 'PORTAL_DEVICE_LIMIT'
        && window.confirm(
          lang === 'fr'
            ? 'Limite d’appareils atteinte sur le Simulateur. Déconnecter l’autre appareil et continuer ici ?'
            : 'Device limit reached on the Exam Simulator. Sign out your other device and open here?',
        )
      ) {
        try {
          await launchExamPortal(true);
        } catch (e2) {
          setPortalError(errorText(lang, e2 as ApiError));
        }
      } else {
        setPortalError(errorText(lang, apiErr));
      }
    } finally {
      setPortalBusy(false);
    }
  }, [lang]);

  const { openDemo, openClasses, openExamOffer, modal } = useDemoModal({
    lang,
    isPremiumMode,
    examSalesEnabled: examSalesLive,
    catalog: catalogRes?.catalog ?? null,
    paymentsEnabled,
    onPurchasePlan: handleDirectPurchase,
  });
  usePublicPage(lang);
  useReveal(rootRef);

  // Offer the other language when the browser prefers it (never redirect: crawlers must see both pages).
  useEffect(() => {
    try {
      if (sessionStorage.getItem('lp_lang_hint')) return;
      const preferred = (navigator.languages?.[0] || navigator.language || '').slice(0, 2);
      setSuggest(preferred === other);
    } catch { /* storage unavailable */ }
  }, [other]);
  const closeSuggest = () => { setSuggest(false); try { sessionStorage.setItem('lp_lang_hint', '1'); } catch { /* ignore */ } };

  // Active section in the navigation.
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    SECTIONS.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  // Prices are only written once the plans have answered: never a price that may be old.
  const monthlyPrice = (tier: PaidPlanTier) => {
    const plan = catalogRes?.catalog?.tiers[tier];
    const offer = plan?.periods.monthly;
    return plan?.active && offer?.active ? formatPrice(offer.amount, offer.currency, lang) : null;
  };
  const standardPrice = isPremiumMode ? monthlyPrice('standard') : null;
  const examPrice = examSalesLive ? monthlyPrice('exam') : null;
  const askExamDemo = () => openExamOffer(PRICING_COPY[lang].demoRequestLabel);
  const examForSale = !catalogRes || isPremiumMode || examSalesLive;

  const reviewTierObj = reviewState ? (catalog.tiers[reviewState.tier] || DEFAULT_PLAN_CATALOG.tiers[reviewState.tier]!) : null;
  const reviewEe = reviewState?.tier === 'premium'
    ? (catalog.premium_ee_credits ?? catalog.premium_ai_credits ?? 30)
    : (reviewTierObj?.periods[reviewState?.period || 'monthly']?.ee_credits ?? 0);
  const reviewEo = reviewState?.tier === 'premium'
    ? (catalog.premium_eo_credits ?? catalog.premium_ai_credits ?? 30)
    : (reviewTierObj?.periods[reviewState?.period || 'monthly']?.eo_credits ?? 0);

  return (
    <PromoProvider lang={lang}>
    <div className="lp lp-home" ref={rootRef} lang={htmlLang(lang)}>
      <SEO
        lang={lang}
        title={c.meta.title}
        description={c.meta.description}
        path={PATHS[lang]}
        imageAlt={c.meta.ogAlt}
        alternates={{ en: PATHS.en, fr: PATHS.fr }}
        jsonLd={landingJsonLd(lang)}
      />
      <a href="#main" className="lp-skip">{c.skip}</a>
      <div className="lp-scroll-bar" ref={lineRef} aria-hidden />

      {mounted && suggest && (
        <div className="lp-suggest" role="note">
          <span>{c.langSuggest.text}</span>
          <Link to={PATHS[other]} hrefLang={other} onClick={closeSuggest}>{c.langSuggest.link} <ArrowRightOutlined /></Link>
          <button type="button" onClick={closeSuggest} aria-label={c.langSuggest.dismiss}><CloseOutlined /></button>
        </div>
      )}

      <PromoBar />
      <SiteHeader lang={lang} alternates={PATHS} active={active} onDemo={openDemo} />

      <main id="main">
        <Hero lang={lang} signedIn={signedIn} onClasses={openClasses} />
        <Sentence lang={lang} onClasses={openClasses} />
        <LiveClasses lang={lang} onClasses={openClasses} />
        {/* The groups about to start and the current offers, when there are some. */}
        <PromoHome />
        <OnlineCourses lang={lang} signedIn={signedIn} />
        <Compare lang={lang} monthlyPrice={standardPrice} />
        <Simulator
          lang={lang}
          second={signedIn && account.access.exam
            ? { kind: 'open', busy: portalBusy, error: portalError, run: () => void openExamPortalFromLanding() }
            : examForSale
              ? { kind: 'price', label: examPrice ? WORDS[lang].simulator.monthly(examPrice) : c.nav.pricing }
              : { kind: 'ask', run: askExamDemo }}
        />
        <ExamPricing
          lang={lang}
          status={catalogRes ? 'ready' : catalogFailed ? 'failed' : 'loading'}
          onRequest={openExamOffer}
          onDemo={openDemo}
          onClasses={openClasses}
          isPremiumMode={isPremiumMode}
          examSalesEnabled={examSalesLive}
          catalog={catalogRes?.catalog ?? null}
          paymentsEnabled={paymentsEnabled}
          onPurchase={handleDirectPurchase}
          onOpenPortal={() => void openExamPortalFromLanding()}
          portalError={portalError || reviewError}
        />
        <Reviews lang={lang} />

        <section id="faq" className="hp-section" aria-labelledby="hp-faq-title">
          <div className="lp-wrap hp-faq">
            <div data-reveal>
              <h2 id="hp-faq-title" className="hp-h2">{c.faq.title}</h2>
              <a href={`mailto:${CONTACT_EMAIL}`} className="lp-faq-mail"><MailOutlined /> {c.faq.more}</a>
            </div>
            <div className="lp-faq-list" data-reveal>
              {c.faq.items.map((item, i) => (
                <details key={item.q} className="lp-faq-item" open={i === 0 || undefined}>
                  <summary><h3>{item.q}</h3><span className="lp-faq-icon" aria-hidden /></summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <Closing lang={lang} signedIn={signedIn} onClasses={openClasses} />
      </main>

      <SiteFooter lang={lang} onDemo={openDemo} />

      {modal}

      {CheckoutReview && reviewState && account.user && reviewTierObj && (
        <CheckoutReview
          open={Boolean(reviewState)}
          lang={lang}
          tier={reviewState.tier}
          period={reviewState.period}
          offer={reviewTierObj.periods[reviewState.period]}
          baselineMonthlyAmount={reviewTierObj.periods.monthly.amount}
          eeCredits={reviewEe}
          eoCredits={reviewEo}
          userEmail={account.user.email}
          courseCount={COURSE_COUNT}
          dictationCount={DICTATION_COUNT}
          isExtension={reviewState.isExtension}
          availablePeriods={reviewTierObj.periods}
          special={specialOfferOf(catalog, reviewState.tier)}
          onSwitchPeriod={(nextP) => {
            setReviewState(prev => (prev ? { ...prev, period: nextP } : prev));
          }}
          onClose={() => setReviewState(null)}
        />
      )}
    </div>
    </PromoProvider>
  );
};

export default LandingPage;
