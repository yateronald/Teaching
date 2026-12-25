import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRightOutlined, AudioOutlined, CheckOutlined, ExperimentOutlined, LoadingOutlined,
  LockOutlined, MailOutlined, RightOutlined, SoundOutlined,
} from '@ant-design/icons';
import SEO from '../SEO/SEO';
import { CONTACT_EMAIL, PATHS, type Lang } from './landingContent';
import { EXAM_SIMULATOR_PATHS } from './sitePages';
import { examSimulatorJsonLd } from './landingSchema';
import {
  EXAM_SIMULATOR_COPY, type PaperKey, type SupportedExamKey,
} from './examSimulatorContent';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { useDemoModal, usePublicPage } from './publicPage';
import { COURSE_COUNT, DICTATION_COUNT } from 'virtual:learn-counts';
import { useCheckoutReview } from './checkoutReview';
import { useMounted } from '../../learn/useMounted';
import {
  DEFAULT_PLAN_CATALOG, PERIOD_MONTHS, fetchPublicBillingCatalog, formatPeriodMeta,
  formatPrice, launchExamPortalWithConfirm, specialOfferOf, type BillingPeriod, type PlanCatalog,
  type PublicCatalogResponse,
} from '../../learn/account/billingApi';
import { accountPath } from '../../learn/account/paths';
import { currentPlan, useAccount } from '../../learn/account/store';
import { htmlLang } from '../../locale/core';
import { PromoProvider } from '../../promo/PromoProvider';
import { PromoBar } from '../../promo/placements';
import examStudy640 from '../../assets/landing/exam-study-v1-640.webp';
import examStudy1000 from '../../assets/landing/exam-study-v1-1000.webp';
import './LandingPage.css';
import './ExamSimulatorPage.css';

interface Props {
  lang?: Lang;
}

const ALL_PERIODS: BillingPeriod[] = ['monthly', 'quarterly', 'semiannual', 'yearly'];
const CLB_STEPS = [4, 5, 6, 7, 8, 9, 10];
const EO_WAVE_HEIGHTS = [28, 52, 74, 42, 88, 64, 96, 56, 78, 44, 82, 58, 38, 62];
const FRENCH_ACCENTS = ['é', 'è', 'ê', 'à', 'ç', 'ô', 'ù', 'œ'];

const ExamSimulatorPage: React.FC<Props> = ({ lang = 'en' }) => {
  const copy = EXAM_SIMULATOR_COPY[lang];
  const mounted = useMounted();
  const account = useAccount();
  const navigate = useNavigate();

  const [catalogRes, setCatalogRes] = useState<PublicCatalogResponse | null>(null);
  const [paper, setPaper] = useState<PaperKey>('eo');
  const [examKey, setExamKey] = useState<SupportedExamKey>('tcf-canada');
  const [activeAccent, setActiveAccent] = useState<string>('é');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [answered, setAnswered] = useState(false);
  const [portalBusy, setPortalBusy] = useState(false);
  const [portalError, setPortalError] = useState('');

  usePublicPage(lang);

  useEffect(() => {
    let alive = true;
    fetchPublicBillingCatalog(false).then((res) => {
      if (!alive) return;
      if (res) setCatalogRes(res);
      setAnswered(true);
    });
    return () => { alive = false; };
  }, []);

  const catalog: PlanCatalog = catalogRes?.catalog || DEFAULT_PLAN_CATALOG;
  const examPeriods = catalog.tiers.exam?.periods || DEFAULT_PLAN_CATALOG.tiers.exam!.periods;
  const activeExamPeriods = useMemo(
    () => ALL_PERIODS.filter(p => Boolean(examPeriods[p]?.active)),
    [examPeriods],
  );
  const paymentsEnabled = Boolean(catalogRes?.enabled);
  const { CheckoutReview, review: reviewState, setReview: setReviewState, openReview, reviewError } =
    useCheckoutReview<{ period: BillingPeriod; isExtension: boolean }>(lang, Boolean(account.user) && paymentsEnabled);
  const examSalesLive = Boolean(
    mounted
    && (catalogRes?.exam_sales_enabled || account.examSalesEnabled)
    && catalog.tiers.exam?.active
    && activeExamPeriods.length > 0,
  );
  // The finished page, and the page until the server has answered: the passes without
  // their price, never "paused", which nobody knows yet (a search engine reads it).
  const waiting = !mounted || !answered;
  const passesOpen = waiting || examSalesLive;
  const freeCoursesMode = mounted ? (catalogRes?.mode === 'free' || account.mode === 'free') : false;

  const userPlan = currentPlan(account);
  const viaCompany = account.access.premium?.via === 'company';

  const handleBuyPeriod = useCallback((targetPeriod: BillingPeriod) => {
    const checkoutUrl = `${accountPath('subscription', lang)}?plan=exam&period=${targetPeriod}&checkout=1&auto=1`;
    if (!account.user) {
      navigate(accountPath('signUp', lang, checkoutUrl));
      return;
    }
    if (account.access.staff || viaCompany || userPlan === 'premium') {
      navigate(accountPath('subscription', lang));
      return;
    }
    if (!examSalesLive || !paymentsEnabled) {
      navigate(accountPath('subscription', lang));
      return;
    }
    openReview({ period: targetPeriod, isExtension: userPlan === 'exam' });
  }, [account.user, account.access.staff, viaCompany, userPlan, examSalesLive, paymentsEnabled, lang, navigate, openReview]);

  const { openDemo, openExamOffer, modal } = useDemoModal({
    lang,
    isPremiumMode: catalogRes?.mode === 'premium',
    examSalesEnabled: examSalesLive,
    catalog: catalogRes?.catalog ?? null,
    paymentsEnabled,
    onPurchasePlan: (_tier, period) => handleBuyPeriod(period),
  });

  const openPortalNow = async () => {
    setPortalBusy(true);
    setPortalError('');
    const res = await launchExamPortalWithConfirm(lang);
    if (!res.ok) {
      setPortalBusy(false);
      if (res.error) setPortalError(res.error);
    }
  };

  const activePaper = copy.papers.find(p => p.key === paper) || copy.papers[0];
  const activeExamSpec = copy.supportedExams.find(e => e.key === examKey) || copy.supportedExams[0];
  const featuredPeriod: BillingPeriod = activeExamPeriods.includes('semiannual')
    ? 'semiannual'
    : (activeExamPeriods[activeExamPeriods.length - 1] || 'monthly');

  const reviewOffer = reviewState ? examPeriods[reviewState.period] : null;
  const reviewEe = reviewOffer?.ee_credits ?? 0;
  const reviewEo = reviewOffer?.eo_credits ?? 0;
  const examOfferName = lang === 'fr' ? 'Simulateur d’examen' : 'Exam Simulator';

  return (
    <PromoProvider lang={lang}>
      <div className="lp es-page" lang={htmlLang(lang)}>
        <SEO
          lang={lang}
          title={copy.meta.title}
          description={copy.meta.description}
          path={EXAM_SIMULATOR_PATHS[lang]}
          imageAlt={copy.meta.ogAlt}
          alternates={EXAM_SIMULATOR_PATHS}
          jsonLd={examSimulatorJsonLd(lang)}
        />
        <a href="#main" className="lp-skip">{lang === 'fr' ? 'Aller au contenu principal' : 'Skip to main content'}</a>

        <PromoBar />
        <SiteHeader lang={lang} alternates={EXAM_SIMULATOR_PATHS} sectionBase={PATHS[lang]} active="simulator" onDemo={openDemo} />

        <main id="main">
          {/* 1. Light Editorial Hero + Parisian Exam Studio Workbench */}
          <section className="es-hero" aria-labelledby="es-hero-title">
            <div className="lp-hero-bg" aria-hidden />
            <div className="lp-wrap es-hero-inner">
              <div className="es-hero-top">
                <nav className="es-crumbs" aria-label={lang === 'fr' ? 'Fil d’Ariane' : 'Breadcrumb'}>
                  <Link to={PATHS[lang]}>{copy.breadcrumbHome}</Link>
                  <RightOutlined aria-hidden />
                  <span aria-current="page">{copy.breadcrumbCurrent}</span>
                </nav>
                <h1 id="es-hero-title">{copy.heroTitle}</h1>
                <p className="es-hero-sub">{copy.heroSub}</p>
                <div className="es-hero-cta-wrap">
                  {account.user && account.access.exam ? (
                    <button
                      type="button"
                      className="lp-btn lp-btn-primary lp-btn-lg"
                      disabled={portalBusy}
                      onClick={() => void openPortalNow()}
                    >
                      {portalBusy ? <LoadingOutlined /> : <ExperimentOutlined />}
                      <span>{portalBusy ? copy.openingPortal : copy.heroCtaPortal}</span>
                      <ArrowRightOutlined />
                    </button>
                  ) : passesOpen ? (
                    <a href="#exam-plans" className="lp-btn lp-btn-primary lp-btn-lg">
                      <span>{copy.heroCtaPlans}</span>
                      <ArrowRightOutlined />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="lp-btn lp-btn-primary lp-btn-lg"
                      onClick={() => openExamOffer(examOfferName)}
                    >
                      <span>{copy.heroCtaDemo}</span>
                      <ArrowRightOutlined />
                    </button>
                  )}
                </div>
                {portalError && <p className="es-err" role="alert">{portalError}</p>}
              </div>

              <div className="es-studio" role="region" aria-label={copy.workbenchTitle}>
                <span className="es-tricolore-bar" aria-hidden><i /><i /><i /></span>
                <div className="es-studio-bar">
                  <div className="es-studio-chrome">
                    <div className="es-studio-dots" aria-hidden><i /><i /><i /></div>
                    <span>{copy.studioUrlLabel}</span>
                  </div>
                  <div className="es-segmented" role="tablist" aria-label={copy.workbenchTitle}>
                    {copy.papers.map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        role="tab"
                        aria-selected={paper === item.key}
                        data-paper={item.key}
                        className={paper === item.key ? 'is-active' : ''}
                        onClick={() => setPaper(item.key)}
                      >
                        <i className="es-paper-dot" aria-hidden />
                        <span>{item.tabLabel}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="es-studio-grid" key={paper}>
                  <div className="es-studio-main" data-paper={activePaper.key}>
                    <div className="es-studio-head">
                      <div>
                        <h2>{activePaper.title}</h2>
                        <p className="es-wb-meta">{activePaper.timing} · {activePaper.formatLine}</p>
                      </div>
                      <div className="es-metric-pair">
                        <span>{activePaper.metricLabel}</span>
                        <strong>{activePaper.metricValue}</strong>
                      </div>
                    </div>

                    <div className="es-prompt-block" data-paper={activePaper.key}>
                      <h3>{activePaper.promptHeading}</h3>
                      <p>{activePaper.promptText}</p>
                    </div>

                    <div className="es-studio-canvas">
                      <div className="es-canvas-head">
                        <h3>{activePaper.workspaceLabel}</h3>
                        {paper === 'eo' && (
                          <div className="es-wave-wrap" aria-hidden>
                            <AudioOutlined />
                            <div className="es-wave">
                              {EO_WAVE_HEIGHTS.map((h, i) => (
                                <i key={i} style={{ height: `${Math.round((h / 100) * 18)}px` }} />
                              ))}
                            </div>
                          </div>
                        )}
                        {paper === 'ee' && (
                          <div className="es-accent-bar" aria-label={copy.accentBarLabel}>
                            {FRENCH_ACCENTS.map((ch) => (
                              <button
                                key={ch}
                                type="button"
                                className={activeAccent === ch ? 'is-picked' : ''}
                                onClick={() => setActiveAccent(ch)}
                              >
                                {ch}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {paper === 'eo' && (
                        <ul className="es-dialogue">
                          {(activePaper.eoDialogue || []).map((turn, idx) => (
                            <li key={idx} className={`is-${turn.speaker}`}>
                              <span className="es-avatar" aria-hidden>{turn.initials}</span>
                              <div>
                                <b>{turn.name}</b>
                                <p>{turn.text}</p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}

                      {paper === 'ee' && (
                        <div className="es-manuscript">
                          {(activePaper.eeExcerpt || activePaper.workspaceLines).map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                          {activePaper.eeWordTarget && (
                            <div className="es-manuscript-foot">{activePaper.eeWordTarget}</div>
                          )}
                        </div>
                      )}

                      {paper === 'co' && (
                        <div className="es-co-wrap">
                          <div className="es-audio-player">
                            <SoundOutlined aria-hidden />
                            <div className="es-audio-track" aria-hidden>
                              <i style={{ width: `${activePaper.coAudioProgress ?? 62}%` }} />
                            </div>
                            <span>{activePaper.coAudioTime || '00:26 / 00:42'}</span>
                            <em>{copy.audioSinglePlay}</em>
                          </div>
                          <ul className="es-co-options">
                            {(activePaper.coOptions || []).map((opt) => (
                              <li key={opt.key} className={opt.correct ? 'is-correct' : ''}>
                                <b>{opt.key}</b>
                                <span>{opt.text}</span>
                              </li>
                            ))}
                          </ul>
                          {activePaper.coNote && <p className="es-canvas-note">{activePaper.coNote}</p>}
                        </div>
                      )}

                      {paper === 'ce' && (
                        <div className="es-ce-wrap">
                          <blockquote className="es-ce-passage">
                            {activePaper.cePassageBefore}
                            <mark className="es-ce-mark">{activePaper.cePassageHighlight}</mark>
                            {activePaper.cePassageAfter}
                          </blockquote>
                          {activePaper.cePaceNote && <p className="es-canvas-note">{activePaper.cePaceNote}</p>}
                        </div>
                      )}
                    </div>
                  </div>

                  <aside className="es-studio-score" aria-label={copy.workbenchScoreTitle}>
                    <div>
                      <div className="es-wb-score-head">
                        <div>
                          <p className="es-wb-score-title">{copy.workbenchScoreTitle}</p>
                          <strong className="es-wb-score-num">
                            {activePaper.scoreValue}
                            <small>{activePaper.scoreMax}</small>
                          </strong>
                        </div>
                        <div className="es-wb-cefr">
                          <strong>{activePaper.clb}</strong>
                          <span>{activePaper.cefr}</span>
                        </div>
                      </div>

                      <ul className="es-clb-track" aria-hidden>
                        {CLB_STEPS.map((step) => (
                          <li
                            key={step}
                            className={
                              step === activePaper.clbStep
                                ? 'is-here'
                                : step < activePaper.clbStep
                                  ? 'is-on'
                                  : undefined
                            }
                          >
                            <i />
                            <span>{step === activePaper.clbStep ? activePaper.clb : step}</span>
                          </li>
                        ))}
                      </ul>

                      <ul className="es-wb-criteria">
                        {activePaper.criteria.map((row) => (
                          <li key={row.label}>
                            <span>{row.label}</span>
                            <span className="es-wb-track" aria-hidden>
                              <i style={{ width: `${Math.round((row.score / row.outOf) * 100)}%` }} />
                            </span>
                            <b>{String(row.score).replace('.', lang === 'fr' ? ',' : '.')}/{row.outOf}</b>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="es-wb-takeaway">{activePaper.takeaway}</p>
                  </aside>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Official Formats & Studio Context */}
          <section id="exam-formats" className="es-section is-white" aria-labelledby="es-formats-title">
            <div className="lp-wrap">
              <div className="es-formats-top">
                <figure className="es-photo-frame">
                  <span className="es-tricolore-bar" aria-hidden><i /><i /><i /></span>
                  <img
                    src={examStudy1000}
                    srcSet={`${examStudy640} 640w, ${examStudy1000} 1000w`}
                    sizes="(max-width: 960px) 100vw, 460px"
                    alt={copy.studioPhotoAlt}
                    width={1000}
                    height={750}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>

                <div className="es-formats-copy">
                  <h2 id="es-formats-title">{copy.examsTitle}</h2>
                  <p>{copy.examsSub}</p>

                  <div className="es-segmented is-light" role="tablist" aria-label={copy.examsTitle}>
                    {copy.supportedExams.map((spec) => (
                      <button
                        key={spec.key}
                        type="button"
                        role="tab"
                        aria-selected={examKey === spec.key}
                        className={examKey === spec.key ? 'is-active' : ''}
                        onClick={() => setExamKey(spec.key)}
                      >
                        {spec.label}
                      </button>
                    ))}
                  </div>

                  <p className="es-exam-summary">{activeExamSpec.summary}</p>
                </div>
              </div>

              <div className="es-table-shell">
                <table className="es-table">
                  <thead>
                    <tr>
                      {activeExamSpec.columns.map((col) => (
                        <th key={col} scope="col">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {activeExamSpec.rows.map((row) => (
                      <tr key={row[0]}>
                        <th scope="row">{row[0]}</th>
                        {row.slice(1).map((cell, idx) => (
                          <td key={idx} data-label={activeExamSpec.columns[idx + 1]}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 3. Comprehension vs AI Credits Contrast Split */}
          <section className="es-section is-warm" aria-labelledby="es-credits-title">
            <div className="lp-wrap">
              <header className="es-head">
                <h2 id="es-credits-title">{copy.creditsTitle}</h2>
                <p>{copy.creditsSub}</p>
              </header>

              <div className="es-credits-grid">
                {copy.creditBlocks.map((block, idx) => (
                  <article
                    key={block.title}
                    className={`es-credit-card ${idx === 1 ? 'is-navy' : 'is-light'}`}
                  >
                    <p className="es-credit-highlight">{block.highlight}</p>
                    <h3>{block.title}</h3>
                    <p className="es-credit-body">{block.body}</p>
                    <ul className="es-list">
                      {block.points.map((pt) => (
                        <li key={pt}>
                          <CheckOutlined aria-hidden />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Live Exam Simulator Passes & Checkout */}
          <section id="exam-plans" className="es-section is-paper" aria-labelledby="es-plans-title">
            <div className="lp-wrap">
              <header className="es-head">
                <h2 id="es-plans-title">{copy.plansTitle}</h2>
                <p>{passesOpen ? copy.plansSubLive : copy.plansSubPaused}</p>
              </header>

              {freeCoursesMode && examSalesLive && (
                <p className="es-notice-line" role="status">{copy.freeCoursesNotice}</p>
              )}

              {account.user && account.access.exam && (
                <div className="es-portal-bar">
                  <div>
                    <h3>{copy.includedViaPremium}</h3>
                    <p>
                      {account.access.exam.until
                        ? (lang === 'fr'
                            ? `Accès actif jusqu’au ${new Date(account.access.exam.until).toLocaleDateString('fr-CA')}`
                            : `Active until ${new Date(account.access.exam.until).toLocaleDateString('en-CA')}`)
                        : (lang === 'fr' ? 'Accès permanent actif sur votre compte' : 'Active exam pass on your account')}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="lp-btn lp-btn-light"
                    disabled={portalBusy}
                    onClick={() => void openPortalNow()}
                  >
                    {portalBusy ? <LoadingOutlined /> : <ExperimentOutlined />}
                    <span>{portalBusy ? copy.openingPortal : copy.openPortalCta}</span>
                    <ArrowRightOutlined />
                  </button>
                </div>
              )}

              {waiting ? (
                <div className="es-plans-grid">
                  {activeExamPeriods.map(pKey => (
                    <article key={pKey} className={`es-plan-col${pKey === featuredPeriod && activeExamPeriods.length > 1 ? ' is-highlight' : ''}`}>
                      <div>
                        <div className="es-plan-top"><h3>{copy.periodNames[pKey]}</h3></div>
                        <div className="es-plan-price"><strong className="es-plan-wait" aria-hidden /></div>
                        {pKey !== 'monthly' && <p className="es-plan-permo" aria-hidden>&nbsp;</p>}
                        <ul className="es-plan-features">
                          <li><CheckOutlined aria-hidden /><span>{copy.unlimitedComprehension}</span></li>
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              ) : examSalesLive ? (
                <div className="es-plans-grid">
                  {activeExamPeriods.map((pKey) => {
                    const offer = examPeriods[pKey];
                    const monthlyBase = examPeriods.monthly;
                    const months = PERIOD_MONTHS[pKey];
                    const perMo = pKey === 'monthly' ? offer.amount : Math.round(offer.amount / months);
                    const totalFmt = formatPrice(offer.amount, offer.currency, lang);
                    const perMoFmt = formatPrice(perMo, offer.currency, lang);
                    const periodMeta = formatPeriodMeta(pKey, lang);
                    const savedPct = pKey === 'monthly'
                      ? 0
                      : (offer.discount_pct || (monthlyBase.amount > 0
                          ? Math.max(0, Math.round((1 - offer.amount / (monthlyBase.amount * months)) * 100))
                          : 0));
                    const ee = offer.ee_credits ?? 15;
                    const eo = offer.eo_credits ?? 15;
                    const isPopular = pKey === featuredPeriod && activeExamPeriods.length > 1;
                    const signInNext = `${accountPath('subscription', lang)}?plan=exam&period=${pKey}&checkout=1&auto=1`;
                    const ctaClass = isPopular ? 'lp-btn lp-btn-primary' : 'lp-btn es-btn-outline';

                    return (
                      <article key={pKey} className={`es-plan-col${isPopular ? ' is-highlight' : ''}`}>
                        <div>
                          <div className="es-plan-top">
                            <h3>{copy.periodNames[pKey]}</h3>
                            {savedPct > 0 && <span className="es-plan-save">{copy.saveLabel(savedPct)}</span>}
                          </div>

                          <div className="es-plan-price">
                            <strong>{totalFmt}</strong>
                            <span>/ {copy.periodNames[pKey]}</span>
                          </div>
                          {pKey !== 'monthly' && (
                            <p className="es-plan-permo">{perMoFmt}{periodMeta.unit}</p>
                          )}

                          <ul className="es-plan-features">
                            <li><CheckOutlined aria-hidden /><span>{copy.durationDays(offer.days)}</span></li>
                            <li><CheckOutlined aria-hidden /><span>{copy.unlimitedComprehension}</span></li>
                            <li><CheckOutlined aria-hidden /><span>{copy.aiCreditsLabel(ee, eo)}</span></li>
                          </ul>
                        </div>

                        <div className="es-plan-cta-block">
                          {account.user && account.access.exam ? (
                            userPlan === 'exam' && !account.access.staff && !viaCompany ? (
                              <button
                                type="button"
                                className={ctaClass}
                                onClick={() => handleBuyPeriod(pKey)}
                              >
                                <span>{copy.periodCtaExtend} ({totalFmt})</span>
                                <ArrowRightOutlined />
                              </button>
                            ) : (
                              <button
                                type="button"
                                className={ctaClass}
                                disabled={portalBusy}
                                onClick={() => void openPortalNow()}
                              >
                                <ExperimentOutlined />
                                <span>{copy.openPortalCta}</span>
                              </button>
                            )
                          ) : account.user ? (
                            <button
                              type="button"
                              className={ctaClass}
                              onClick={() => handleBuyPeriod(pKey)}
                            >
                              <LockOutlined />
                              <span>{copy.periodCtaSignedIn} ({totalFmt})</span>
                            </button>
                          ) : (
                            <>
                              <button
                                type="button"
                                className={ctaClass}
                                onClick={() => handleBuyPeriod(pKey)}
                              >
                                <span>{copy.periodCtaSignedOut} ({totalFmt})</span>
                                <ArrowRightOutlined />
                              </button>
                              <p className="es-plan-signin">
                                {copy.alreadyAccount}{' '}
                                <Link to={accountPath('signIn', lang, signInNext)}>{copy.signInLink}</Link>
                              </p>
                            </>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="es-paused-box">
                  <div>
                    <h3>{copy.pausedTitle}</h3>
                    <p>{copy.pausedDesc}</p>
                  </div>
                  <button
                    type="button"
                    className="lp-btn lp-btn-primary lp-btn-lg"
                    onClick={() => openExamOffer(examOfferName)}
                  >
                    <span>{copy.pausedCta}</span>
                    <ArrowRightOutlined />
                  </button>
                </div>
              )}

              {reviewError && <p className="es-err" role="alert">{reviewError}</p>}

              <div className="es-compare-foot">
                <span>{copy.comparePremiumNote}</span>
                <Link to={accountPath('subscription', lang)}>
                  {copy.comparePremiumLink}
                  <ArrowRightOutlined aria-hidden />
                </Link>
              </div>
            </div>
          </section>

          {/* 5. Connected 3-Step Activation Flow */}
          <section className="es-section is-white" aria-labelledby="es-steps-title">
            <div className="lp-wrap">
              <header className="es-head">
                <h2 id="es-steps-title">{copy.stepsTitle}</h2>
                <p>{copy.stepsSub}</p>
              </header>

              <ol className="es-steps">
                {copy.steps.map((s, idx) => (
                  <li key={s.title}>
                    <span className="es-steps-num" aria-hidden>{idx + 1}</span>
                    <h3>{s.title}</h3>
                    <p>{s.descPolar && catalogRes?.provider !== 'paystack' ? s.descPolar : s.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* 6. Sticky Editorial Two-Column FAQ */}
          <section className="es-section is-paper" aria-labelledby="es-faq-title">
            <div className="lp-wrap">
              <div className="es-faq-grid">
                <aside className="es-faq-aside">
                  <h2 id="es-faq-title">{copy.faqTitle}</h2>
                  <p>{copy.faqSub}</p>
                  <p className="es-faq-contact">{copy.faqContactPrompt}</p>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="es-faq-mail">
                    <MailOutlined aria-hidden />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </aside>

                <div className="es-faq-list">
                  {copy.faqs.map((item, idx) => {
                    const expanded = openFaq === idx;
                    return (
                      <div key={item.q} className={`es-faq-item${expanded ? ' is-open' : ''}`}>
                        <button
                          type="button"
                          className="es-faq-q"
                          aria-expanded={expanded}
                          onClick={() => setOpenFaq(expanded ? null : idx)}
                        >
                          <span>{item.q}</span>
                          <span className="es-faq-icon" aria-hidden />
                        </button>
                        <p className="es-faq-a" hidden={!expanded}>{item.a}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 7. Signature Parisian Closing Card */}
          <section className="es-finale" aria-labelledby="es-finale-title">
            <div className="lp-wrap">
              <div className="es-finale-card">
                <h2 id="es-finale-title">{copy.finaleTitle}</h2>
                <p>{copy.finaleSub}</p>
                <div className="es-finale-cta">
                  {account.user && account.access.exam ? (
                    <button
                      type="button"
                      className="lp-btn lp-btn-light lp-btn-lg"
                      disabled={portalBusy}
                      onClick={() => void openPortalNow()}
                    >
                      {portalBusy ? <LoadingOutlined /> : <ExperimentOutlined />}
                      <span>{portalBusy ? copy.openingPortal : copy.heroCtaPortal}</span>
                      <ArrowRightOutlined />
                    </button>
                  ) : passesOpen ? (
                    <a href="#exam-plans" className="lp-btn lp-btn-light lp-btn-lg">
                      <span>{copy.heroCtaPlans}</span>
                      <ArrowRightOutlined />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="lp-btn lp-btn-light lp-btn-lg"
                      onClick={() => openExamOffer(examOfferName)}
                    >
                      <span>{copy.heroCtaDemo}</span>
                      <ArrowRightOutlined />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter lang={lang} sectionBase={PATHS[lang]} onDemo={openDemo} />
        {modal}

        {CheckoutReview && reviewState && account.user && reviewOffer && (
          <CheckoutReview
            lang={lang}
            open={!!reviewState}
            onClose={() => setReviewState(null)}
            tier="exam"
            period={reviewState.period}
            offer={reviewOffer}
            baselineMonthlyAmount={examPeriods.monthly.amount}
            eeCredits={reviewEe}
            eoCredits={reviewEo}
            userEmail={account.user.email}
            courseCount={COURSE_COUNT}
            dictationCount={DICTATION_COUNT}
            isExtension={reviewState.isExtension}
            availablePeriods={examPeriods}
            special={specialOfferOf(catalog, 'exam')}
            onSwitchPeriod={(nextP) => {
              setReviewState(prev => (prev ? { ...prev, period: nextP } : prev));
            }}
          />
        )}
      </div>
    </PromoProvider>
  );
};

export default ExamSimulatorPage;
