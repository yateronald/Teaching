// Exam practice: the four skills of the TCF. A card opens the skill: its series
// (reading, listening), or its years, months and subjects (writing, speaking).
// Without a plan, the first series of reading and of listening are free, a gift
// may open a few more until a date, and the rest is Premium. The tests run here, in the Exam Simulator's own pages.
// What is open is decided by the server: this page only shows it.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRightOutlined, CheckCircleFilled, CheckOutlined, ClockCircleOutlined, CrownFilled, DashboardOutlined,
  ExportOutlined, FileTextOutlined, GiftOutlined, LoadingOutlined, PlayCircleFilled, ReloadOutlined,
} from '@ant-design/icons';
import { SKILL_ORDER, scoreText, scoreUnit } from '../../components/Candidate/candidateModel';
import { DEFAULT_PLAN_CATALOG, fetchPublicBillingCatalog, type PlanCatalog } from '../account/billingApi';
import { buyStates, canBuyPlan } from '../account/planRules';
import { useAccount, type SiteAccess } from '../account/store';
import { trialHasExam } from '../account/trialCopy';
import { COURSES } from '../catalog';
import { habitPath } from '../paths';
import { LearnShell, useMounted } from '../shell';
import type { Lang } from '../types';
import { workspaceCopy } from '../workspace/copy';
import { EmptyState, PageHead } from '../workspace/Page';
import { PageSkeleton } from '../workspace/Skeleton';
import { loadPractice, type Practice, type PracticeSkill, type SkillKey } from './api';
import { examCopy, type ExamCopy } from './copy';
import { ExamBrowser, type BrowseAt } from './ExamBrowser';
import { ExamUpgradeModal, lowestMonthly, type ExamTier } from './ExamUpgrade';
import { GuestInvite, LevelChips, SKILL_ICON, errorLine, fmtDate, skillStyle, useSimulator } from './parts';
import { useExamRoom } from './room';
import './exam.css';

export default function ExamPracticePage({ lang }: { lang: Lang }) {
  const account = useAccount();
  return <PracticeAccount key={account.user?.id ?? 'guest'} lang={lang} />;
}

const whole = (v: string | null) => { const n = Number(v); return v && Number.isInteger(n) && n > 0 ? n : null; };

function PracticeAccount({ lang }: { lang: Lang }) {
  const c = examCopy(lang);
  const w = workspaceCopy(lang);
  const account = useAccount();
  const mounted = useMounted();
  const userId = mounted ? account.user?.id ?? null : null;
  const [data, setData] = useState<Practice | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error' | 'signin'>('loading');
  const [error, setError] = useState('');
  const [catalog, setCatalog] = useState<PlanCatalog | null>(null);
  const [upgrade, setUpgrade] = useState<{ focus: SkillKey | null; tier?: ExamTier } | null>(null);
  const [version, setVersion] = useState(0);
  const simulator = useSimulator(lang);

  // Where the learner is: the four skills, or inside one of them (kept in the address, so Back works).
  const [params, setParams] = useSearchParams();
  const at = useMemo<BrowseAt | null>(() => {
    const skill = params.get('skill') as SkillKey | null;
    return skill && SKILL_ORDER.includes(skill) ? { skill, year: whole(params.get('year')), month: whole(params.get('month')) } : null;
  }, [params]);
  const go = useCallback((next: BrowseAt | null) => {
    const to = new URLSearchParams();
    if (next) {
      to.set('skill', next.skill);
      if (next.year) to.set('year', String(next.year));
      if (next.month) to.set('month', String(next.month));
    }
    setParams(to);
  }, [setParams]);

  const load = useCallback(async (quiet = false) => {
    if (!quiet) setState('loading');
    try {
      setData(await loadPractice());
      setState('ready');
    } catch (e) {
      if (!quiet) { setError(errorLine(examCopy(lang), e)); setState('error'); }
    }
  }, [lang]);

  useEffect(() => {
    if (!mounted || account.status === 'unknown') return;
    if (!userId) { setState('signin'); return; }
    void load();
  }, [mounted, account.status, userId, load]);

  // A test was closed: the figures on the cards and in the lists are read again.
  const refresh = useCallback(() => { setVersion(v => v + 1); void load(true); }, [load]);
  const room = useExamRoom(lang, {
    changed: refresh,
    needsPlan: job => { refresh(); setUpgrade({ focus: job.kind === 'review' || job.kind === 'credits' ? job.skill : job.kind }); },
  });

  // The plan changed elsewhere (a payment, an admin): what is open is read again.
  const examUntil = account.access.exam?.until ?? null;
  useEffect(() => {
    if (state === 'ready') refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [examUntil, account.access.plan, account.access.trial?.state, account.access.trial?.until]);

  const hasPlan = !!data?.plan.exam;
  useEffect(() => {
    if (!userId || state !== 'ready' || hasPlan) return undefined;
    let alive = true;
    void fetchPublicBillingCatalog().then(res => { if (alive) setCatalog(res?.catalog ?? DEFAULT_PLAN_CATALOG); });
    return () => { alive = false; };
  }, [userId, state, hasPlan]);

  // The plans that open the four skills with their lowest price, shown on a closed card
  // (a learner who has the courses is offered the Exam Simulator only: planRules.ts).
  const adding = buyStates(account.access).exam === 'add';
  const prices = [
    [c.planExam, catalog && lowestMonthly(catalog, 'exam', lang)],
    [c.premium, catalog && canBuyPlan(account.access, 'premium') ? lowestMonthly(catalog, 'premium', lang) : null],
  ].filter((p): p is [string, string] => !!p[1]);

  const here = habitPath('examPractice', lang);
  const seo = {
    title: `${at ? `${c.skill[at.skill]} · ` : ''}${w.examPractice} · TCF Canada`, description: c.practiceSub, path: here, noindex: true,
  };

  return (
    <LearnShell lang={lang} alternates={{ en: habitPath('examPractice', 'en'), fr: habitPath('examPractice', 'fr') }} seo={seo}>
      {state === 'signin' ? <GuestInvite lang={lang} c={c} /> : (
        <section className="ex-page">
          <div className="lp-wrap ws-section">
            {userId && at ? (
              <ExamBrowser lang={lang} at={at} go={go} room={room} version={version} onPlans={focus => setUpgrade({ focus })} />
            ) : <>
              <PageHead title={w.examPractice} sub={c.practiceSub}>
                <Link className="ws-btn is-ghost" to={habitPath('examDashboard', lang)}><DashboardOutlined aria-hidden /> {c.dashboardLink}</Link>
              </PageHead>

              {state === 'loading' && <PageSkeleton lang={lang} kind="grid" title={false} />}
              {state === 'error' && (
                <EmptyState icon={<FileTextOutlined />} title={c.loadError} text={error}>
                  <button type="button" className="ws-btn is-primary" onClick={() => { void load(); }}><ReloadOutlined aria-hidden /> {c.retry}</button>
                </EmptyState>
              )}

              {state === 'ready' && data && <>
                <Banner c={c} data={data} busy={simulator.busy} adding={adding}
                  onPlans={() => setUpgrade({ focus: null })} onSimulator={() => { void simulator.open('/app/exam-practice'); }} />
                {simulator.error && <p className="ex-alert" role="alert">{simulator.error}</p>}

                <div className="ex-skills">
                  {SKILL_ORDER.map(k => {
                    const s = data.skills.find(x => x.skill === k);
                    return s ? (
                      <SkillCard key={k} c={c} s={s} hasPlan={hasPlan} trial={data.plan.trial?.state === 'running' ? data.plan.trial.until : null}
                        credits={data.credits} prices={prices} adding={adding}
                        onOpen={() => go({ skill: k, year: null, month: null })} onPlans={() => setUpgrade({ focus: k })} />
                    ) : null;
                  })}
                </div>

                {!hasPlan && catalog && (
                  <Plans c={c} lang={lang} catalog={catalog} access={account.access} onChoose={tier => setUpgrade({ focus: null, tier })} />
                )}
              </>}
            </>}
          </div>
        </section>
      )}

      {room.element}
      {upgrade && <ExamUpgradeModal lang={lang} focus={upgrade.focus} tier={upgrade.tier} onClose={() => setUpgrade(null)} />}
    </LearnShell>
  );
}

/* ── The line above the cards: what the learner's plan opens ── */

function Banner({ c, data, busy, adding, onPlans, onSimulator }: {
  /** The learner has the courses already: one plan is offered, the Exam Simulator. */
  adding: boolean;
  c: ExamCopy; data: Practice; busy: boolean; onPlans: () => void; onSimulator: () => void;
}) {
  const { plan } = data;
  if (plan.exam) {
    return (
      <div className="ex-banner is-open">
        <span className="ex-banner-ico" aria-hidden><CheckCircleFilled /></span>
        <div>
          <strong>{c.openBannerTitle}</strong>
          <p>{c.openBannerText}{plan.until ? ` ${c.planUntil(fmtDate(plan.until, c))}.` : ''}</p>
        </div>
        <button type="button" className="ws-btn is-primary" disabled={busy} onClick={onSimulator}>
          {busy ? <LoadingOutlined aria-hidden /> : <ExportOutlined aria-hidden />} {c.openSimulator}
        </button>
      </div>
    );
  }
  // The free trial, when it opens a part of the exam: until when, then that it is over.
  const trial = plan.trial && trialHasExam(plan.trial) ? plan.trial : null;
  if (trial && (trial.state === 'running' || !plan.expired)) {
    const on = trial.state === 'running';
    return (
      <div className={`ex-banner ${on ? 'is-open' : 'is-ended'}`}>
        <span className="ex-banner-ico" aria-hidden>{on ? <GiftOutlined /> : <ClockCircleOutlined />}</span>
        <div>
          <strong>{on ? c.trialBannerTitle(fmtDate(trial.until, c)) : c.trialOverTitle}</strong>
          <p>{on ? c.trialBannerText : c.trialOverText(data.free_series || 1)}</p>
        </div>
        <button type="button" className="ex-gold" onClick={onPlans}><CrownFilled aria-hidden /> {adding ? c.addExam : c.seePlans}</button>
      </div>
    );
  }
  // Series a gift opens: said first, with the day they close.
  const offered = data.skills.map(s => s.offered).filter(o => !!o);
  if (offered.length) {
    const of = (k: SkillKey) => data.skills.find(s => s.skill === k)?.offered?.series ?? 0;
    const first = offered.map(o => o.until).sort()[0];
    return (
      <div className="ex-banner is-open">
        <span className="ex-banner-ico" aria-hidden><GiftOutlined /></span>
        <div>
          <strong>{c.offerBannerTitle(of('ce'), of('co'))}</strong>
          <p>{c.offerBannerText(fmtDate(first, c), data.free_attempts)}</p>
        </div>
        <button type="button" className="ex-gold" onClick={onPlans}><CrownFilled aria-hidden /> {plan.expired ? c.renew : adding ? c.addExam : c.seePlans}</button>
      </div>
    );
  }
  return (
    <div className={`ex-banner ${plan.expired ? 'is-ended' : 'is-free'}`}>
      <span className="ex-banner-ico" aria-hidden>{plan.expired ? <ClockCircleOutlined /> : <GiftOutlined />}</span>
      <div>
        <strong>{plan.expired ? c.expiredBannerTitle : c.freeBannerTitle}</strong>
        <p>{plan.expired ? c.expiredBannerText : c.freeBannerText(data.free_series || 1)}</p>
      </div>
      <button type="button" className="ex-gold" onClick={onPlans}><CrownFilled aria-hidden /> {plan.expired ? c.renew : adding ? c.addExam : c.seePlans}</button>
    </div>
  );
}

/* ── One skill ── */

function SkillCard({ c, s, hasPlan, trial, credits, prices, adding, onOpen, onPlans }: {
  c: ExamCopy; s: PracticeSkill; hasPlan: boolean; credits: Practice['credits'];
  /** The plans that open a closed skill: name, lowest monthly price. */
  prices: [string, string][];
  /** The day the free trial ends, while it runs. */
  trial: string | null;
  /** The learner already has the courses: what is missing is the Exam Simulator. */
  adding: boolean;
  onOpen: () => void; onPlans: () => void;
}) {
  const k = s.skill;
  const corrected = k === 'ee' || k === 'eo';
  // Writing or speaking opened by the free trial, without a plan.
  const open = hasPlan || (corrected && s.open);
  const free = !open && !corrected ? s.free : null;
  const offered = free ? s.offered ?? null : null;
  // Writing and speaking are corrected by AI: without a plan, the card is Premium.
  const premium = !open && corrected;
  const soon = !open && !corrected && !free;
  const left = corrected && credits ? credits[k as 'ee' | 'eo'] : null;
  const openSeries = open ? s.total : (free?.series ?? 0) + (offered?.series ?? 0);

  const rows: [string, string][] = [];
  if (premium) {
    for (const [name, price] of prices) rows.push([name, c.from(price)]);
  } else if (corrected) {
    if (left != null) rows.push([c.rowCredits, c.leftN(left)]);
    if (!hasPlan && trial) rows.push([c.rowTrialUntil, fmtDate(trial, c)]);
  } else if (!soon) {
    rows.push([offered || open ? c.rowOpen : c.rowFree, c.outOf(openSeries, s.total)]);
    if (offered) rows.push([offered.trial ? c.rowTrialUntil : c.rowOfferUntil, fmtDate(offered.until, c)]);
  }

  return (
    <article className={`ex-card${premium ? ' is-locked' : ''}`} style={skillStyle(k)}>
      <header className="ex-card-top">
        <span className="ex-card-ico" aria-hidden>{SKILL_ICON[k]}</span>
        <div className="ex-card-name">
          <h2>{c.skill[k]}</h2>
          <span><b>{k.toUpperCase()}</b> {c.skillOther[k]}</span>
        </div>
        {open ? <span className="ws-pill is-ok"><CheckOutlined aria-hidden /> {c.pillOpen}</span>
          : soon ? <span className="ws-pill is-plain">{c.pillSoon}</span>
            : free ? <span className="ws-pill"><GiftOutlined aria-hidden /> {c.pillFree}</span>
              : <span className="ex-premium"><CrownFilled aria-hidden /> {c.premium}</span>}
      </header>

      <p className="ex-card-about">{c.about[k]}</p>
      <ul className="ex-card-facts">
        <li>{c.format[k]}</li>
        <li>{c.scoring[k]}</li>
        {s.total > 0 && <li>{corrected ? c.subjectCount(s.total) : c.seriesCount(s.total)}</li>}
      </ul>

      {/* What is open, until when, and the best result: the same rows on the four cards. */}
      <dl className="ex-card-rows">
        {rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        <div className="is-best">
          <dt>{c.rowBest}</dt>
          <dd>{s.best ? <>
            <strong>{scoreText(s.best.score, s.best.max)} <small>{scoreUnit(s.best.max)}</small></strong>
            <LevelChips cefr={s.best.cefr} nclc={s.best.nclc} c={c} />
          </> : <span className="ex-card-none">{c.rowNone}</span>}</dd>
        </div>
      </dl>

      {/* One button and, without the exam plan, one link: always the same height, so the buttons stay level. */}
      <footer className="ex-card-foot">
        {soon ? <small className="ex-card-note">{c.notReady}</small> : <>
          {/* Premium: the card opens the years, months and subjects; each subject then shows the plans. */}
          <button type="button" className={premium ? 'ex-gold is-wide' : 'ex-go'} onClick={onOpen} aria-label={premium ? `${c.premium}: ${c.browseSubjects}` : undefined}>
            {premium ? <CrownFilled aria-hidden /> : <PlayCircleFilled aria-hidden />} {premium ? c.premium : free ? c.startOnCard : c.practise} <ArrowRightOutlined aria-hidden />
          </button>
          {!hasPlan && (
            <button type="button" className="ex-card-open" onClick={onPlans}>
              {free && s.total > openSeries ? c.unlockSeries(s.total) : adding ? c.addExam : c.seePlans}
            </button>
          )}
        </>}
      </footer>
    </article>
  );
}

/* ── The plans that open everything, under the cards: the ones this learner may take ── */

function Plans({ c, lang, catalog, access, onChoose }: {
  c: ExamCopy; lang: Lang; catalog: PlanCatalog; access: SiteAccess; onChoose: (tier: ExamTier) => void;
}) {
  // With the courses already open, the Exam Simulator is the only plan offered: the two together are Premium.
  const adding = buyStates(access).exam === 'add';
  const exam = catalog.tiers.exam?.active && canBuyPlan(access, 'exam') ? catalog.tiers.exam.periods.monthly : null;
  const premEe = catalog.premium_ee_credits ?? catalog.premium_ai_credits ?? 0;
  const premEo = catalog.premium_eo_credits ?? catalog.premium_ai_credits ?? 0;
  const plans: { tier: ExamTier; name: string; tag: string; sub: string; price: string | null; perks: string[] }[] = [];
  if (exam) {
    plans.push({
      tier: 'exam', name: c.planExam, tag: adding ? c.addTag : c.tagExam, sub: adding ? c.addSub : c.subExam,
      price: lowestMonthly(catalog, 'exam', lang),
      perks: c.perksExam(exam.ee_credits ?? 0, exam.eo_credits ?? 0).slice(0, 4),
    });
  }
  if (catalog.tiers.premium.active && canBuyPlan(access, 'premium')) {
    plans.push({
      tier: 'premium', name: c.planPremium, tag: c.tagPremium, sub: c.subPremium, price: lowestMonthly(catalog, 'premium', lang),
      perks: c.perksPremium(premEe, premEo, COURSES.length).slice(0, 4),
    });
  }
  if (!plans.length) return null;
  return (
    <section className="ex-plans" aria-labelledby="ex-plans-t">
      <div className="ws-sub"><h2 id="ex-plans-t">{adding ? c.plansTitleAdd : plans.length === 1 ? c.plansTitleOne : c.plansTitle}</h2></div>
      {adding && <p className="ex-plans-note"><CrownFilled aria-hidden /> <span><b>{c.addNoteTitle}.</b> {c.addNoteText(null)}</span></p>}
      <div className={`ex-plans-grid${plans.length === 1 ? ' is-one' : ''}`}>
        {plans.map(p => (
          <article key={p.tier} className={`ex-plan is-${p.tier}`}>
            <header>
              <div>
                <span className="ex-plan-tag">{p.tier === 'premium' && <CrownFilled aria-hidden />} {p.tag}</span>
                <h3>{p.name}</h3>
              </div>
              {p.price && <strong className="ex-plan-price">{c.from(p.price)}</strong>}
            </header>
            <p>{p.sub}</p>
            <ul>{p.perks.map(line => <li key={line}><CheckOutlined aria-hidden /> <span>{line}</span></li>)}</ul>
            <button type="button" className={p.tier === 'premium' ? 'ex-gold is-wide' : 'ex-go'} onClick={() => onChoose(p.tier)}>
              {c.choose(p.name)} <ArrowRightOutlined aria-hidden />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
