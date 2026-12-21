// /learn/my-points/: the learner's points program. Balance and progress to the
// next reward, the rewards (Premium days), the invitation link and the friends
// who joined, how points are earned, and the history. Every amount comes from
// the server (backend/routes/learnPoints.js); this page only shows it.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AimOutlined, CheckCircleFilled, CheckOutlined, ClockCircleOutlined, CloseOutlined, CopyOutlined, CrownOutlined, FireOutlined,
  GiftOutlined, HourglassOutlined, InfoCircleOutlined, LoadingOutlined, LockOutlined, MailOutlined, MinusCircleOutlined,
  RollbackOutlined, SafetyCertificateOutlined, ShareAltOutlined, TeamOutlined, ToolOutlined, TrophyOutlined, UserAddOutlined,
  WhatsAppOutlined,
} from '@ant-design/icons';
import { ACCOUNT_COPY } from '../account/copy';
import { accountPath } from '../account/paths';
import { useAccount } from '../account/store';
import { LEGAL_PATHS } from '../../legal/paths';
import { habitPath, hubPath } from '../paths';
import { Crumbs, LearnShell, useMounted } from '../shell';
import { UI } from '../ui';
import type { Lang } from '../types';
import { getPointsMe, inviteLinkIn, redeemReward, type EntryKind, type FriendRow, type PointsEntry, type PointsMe, type ShopReward } from './api';
import { pointsCopy, type PointsCopy } from './copy';
import { PointsCoin } from './PointsPill';
import { markSeenBalance, setPoints } from './store';
import './points.css';
import { PersonalArt } from '../workspace/Personal';
import { PageHead } from '../workspace/Page';
import { workspaceCopy } from '../workspace/copy';
import { PageSkeleton } from '../workspace/Skeleton';

type Notice = { ok: boolean; text: string } | null;

const KIND_ICON: Record<EntryKind, React.ReactNode> = {
  invite_signup: <UserAddOutlined />, invite_lessons: <TeamOutlined />, invite_module: <CheckCircleFilled />,
  invite_paid: <CrownOutlined />, invite_renewal: <CrownOutlined />, invite_bonus: <TrophyOutlined />,
  welcome: <GiftOutlined />, learn_goal: <AimOutlined />, learn_streak: <FireOutlined />, learn_module: <CheckCircleFilled />,
  learn_certificate: <SafetyCertificateOutlined />, redeem: <CrownOutlined />, redeem_refund: <RollbackOutlined />,
  reversal: <MinusCircleOutlined />, adjust: <ToolOutlined />, expiry: <ClockCircleOutlined />,
};

/** Level 0 (no friend yet) … 4 (Ambassador): Bronze from the first friend, then one per bonus threshold. */
function levelOf(qualified: number, thresholds: number[]) {
  if (qualified <= 0) return 0;
  return 1 + thresholds.filter(n => qualified >= n).length;
}

export default function PointsPage({ lang }: { lang: Lang }) {
  const account = useAccount();
  return <PointsAccount key={account.user?.id ?? 'guest'} lang={lang} />;
}

function PointsAccount({ lang }: { lang: Lang }) {
  const t = pointsCopy(lang);
  const account = useAccount();
  const mounted = useMounted();
  const { pathname } = useLocation();
  const userId = mounted ? account.user?.id ?? null : null;
  const [me, setMe] = useState<PointsMe | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error' | 'signin'>('loading');
  const [confirm, setConfirm] = useState<ShopReward | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  const load = useCallback(async (uid: number, quiet = false) => {
    if (!quiet) setState('loading');
    try {
      const data = await getPointsMe();
      setMe(data);
      setState('ready');
      setPoints(uid, { enabled: data.enabled, balance: data.wallet.balance, pending: data.wallet.pending, earned: data.wallet.earned });
      markSeenBalance(uid, data.wallet.balance);
    } catch {
      if (!quiet) setState('error');
    }
  }, []);

  useEffect(() => {
    if (!mounted || account.status === 'unknown') return;
    if (!userId) { setState('signin'); return; }
    void load(userId);
  }, [mounted, account.status, userId, load]);

  const exchange = async (reward: ShopReward) => {
    if (!userId || !me) return;
    setBusy(true);
    setNotice(null);
    try {
      const ans = await redeemReward(reward.id);
      const tier = me.policy.shop.tier === 'premium' ? 'Premium' : 'Standard';
      setNotice({ ok: true, text: t.shop.done(ans.reward.days, tier, t.date(ans.license.ends_at)) });
      setPoints(userId, { enabled: true, balance: ans.balance, pending: me.wallet.pending });
      markSeenBalance(userId, ans.balance);
      setMe({ ...me, wallet: { ...me.wallet, balance: ans.balance } });
      void load(userId, true);
    } catch (err) {
      const code = (err as { code?: string })?.code || '';
      setNotice({ ok: false, text: t.shop.errors[code] || t.shop.errors.default });
    } finally {
      setBusy(false);
      setConfirm(null);
    }
  };

  const seo = { title: t.page.metaTitle, description: t.page.metaDesc, path: habitPath('points', lang), noindex: true };
  return (
    <LearnShell lang={lang} alternates={{ en: habitPath('points', 'en'), fr: habitPath('points', 'fr') }} seo={seo}>
      <section className={userId ? "ps-page pts-page" : "hb-page pts-page"}>
        <div className={userId ? "lp-wrap ws-section" : "lp-wrap"}>
          {userId ? <PageHead title={workspaceCopy(lang).points} sub={workspaceCopy(lang).pointsSub} /> : <div className="hb-page-head">
            <Crumbs lang={lang} items={[[UI[lang].learnHome, hubPath(lang)], [t.page.crumb]]} />
            <h1 className="pts-title"><PointsCoin size={30} /> {t.page.title}</h1>
            <p>{t.page.sub}</p>
          </div>}

          {state === 'loading' && <PageSkeleton lang={lang} kind="points" title={false} />}
          {state === 'error' && (
            <div className="hb-card pts-state">
              <p className="hb-msg is-err" style={{ marginTop: 0 }}>{t.page.error}</p>
              <button type="button" className="hb-btn hb-btn-primary" onClick={() => { if (userId) void load(userId); }}>{t.page.retry}</button>
            </div>
          )}
          {state === 'signin' && <SignInCard lang={lang} t={t} redirect={pathname} />}
          {state === 'ready' && me && (
            <Program
              lang={lang}
              t={t}
              me={me}
              notice={notice}
              onDismiss={() => setNotice(null)}
              onExchange={r => { setNotice(null); setConfirm(r); }}
            />
          )}
        </div>
      </section>
      {confirm && me && (
        <ConfirmExchange
          t={t}
          reward={confirm}
          tier={me.policy.shop.tier === 'premium' ? 'Premium' : 'Standard'}
          busy={busy}
          onCancel={() => { if (!busy) setConfirm(null); }}
          onConfirm={() => { void exchange(confirm); }}
        />
      )}
    </LearnShell>
  );
}

function SignInCard({ lang, t, redirect }: { lang: Lang; t: PointsCopy; redirect: string }) {
  return (
    <div className="hb-card pts-signin">
      <PointsCoin size={56} />
      <div>
        <h2 className="hb-h2">{t.page.title}</h2>
        <p className="hb-sub">{t.page.signIn}</p>
        <div className="pts-row">
          <Link to={accountPath('signIn', lang, redirect)} className="hb-btn hb-btn-primary">{ACCOUNT_COPY[lang].signIn}</Link>
          <Link to={accountPath('signUp', lang, redirect)} className="hb-btn hb-btn-ghost">{t.banner.cta}</Link>
        </div>
      </div>
    </div>
  );
}

function Program({ lang, t, me, notice, onDismiss, onExchange }: {
  lang: Lang; t: PointsCopy; me: PointsMe; notice: Notice; onDismiss: () => void; onExchange: (r: ShopReward) => void;
}) {
  const tier = me.policy.shop.tier === 'premium' ? 'Premium' : 'Standard';
  const rewards = useMemo(() => me.policy.shop.rewards.filter(r => r.active !== false && r.points > 0 && r.days > 0).sort((a, b) => a.points - b.points), [me.policy.shop.rewards]);
  const c = workspaceCopy(lang);
  // While the rewards cannot be exchanged yet (courses are free, the shop is paused, a team
  // account), the page opens on what the learner can do now: earn points.
  const canExchange = me.shop.open && !me.staff && !me.wallet.frozen;
  const [tab, setTab] = useState(canExchange ? 'rewards' : 'earn');
  const nav = useRef<HTMLDivElement>(null);
  const go = (key: string) => {
    setTab(key);
    requestAnimationFrame(() => {
      const bar = nav.current;
      if (!bar) return;
      const { top, bottom } = bar.getBoundingClientRect();
      if (top < 70 || bottom > window.innerHeight * 0.6) bar.scrollIntoView({ block: 'start' });
      bar.querySelector<HTMLButtonElement>(`[data-view="${key}"]`)?.focus({ preventScroll: true });
    });
  };
  const rewardsTab = ['rewards', c.rewards, <GiftOutlined />] as const;
  const sections = [
    ...(canExchange ? [rewardsTab] : []),
    ['earn', c.earn, <AimOutlined />] as const, ['invite', c.invites, <TeamOutlined />] as const,
    ...(canExchange ? [] : [rewardsTab]),
    ['history', c.ledger, <ClockCircleOutlined />] as const,
  ];

  if (!me.enabled) {
    return <div className="hb-card pts-state"><InfoCircleOutlined /> {t.page.paused}</div>;
  }
  return (
    <>
      {me.invitedBy && !me.invitedBy.qualified && me.policy.invite.welcome > 0 && (
        <div className="pts-invited" role="note">
          <GiftOutlined aria-hidden />
          <span>{t.invitedBy.pending(me.invitedBy.name, me.policy.qualify.lessons, me.policy.qualify.days, t.num(me.policy.invite.welcome))}</span>
        </div>
      )}

      <Hero lang={lang} t={t} me={me} rewards={rewards} tier={tier} canExchange={canExchange} onRewards={() => go('rewards')} onInvite={() => go('invite')} />

      {notice && (
        <div className={`pts-notice ${notice.ok ? 'is-ok' : 'is-err'}`} role="status">
          {notice.ok ? <CheckCircleFilled aria-hidden /> : <InfoCircleOutlined aria-hidden />}
          <span>{notice.text}</span>
          <button type="button" className="pts-notice-x" onClick={onDismiss} aria-label={t.banner.close}><CloseOutlined /></button>
        </div>
      )}

      <div className="ps-tabs ps-program-tabs" ref={nav}>
        {sections.map(([key, label, icon]) => <button key={key} type="button" data-view={key}
          aria-pressed={tab === key} onClick={() => go(key)}>{icon}{label}</button>)}
      </div>
      {tab === 'rewards' && <div className="pts-grid">
        <RewardsSection t={t} me={me} rewards={rewards} tier={tier} onExchange={onExchange} />
        <HistorySection t={t} history={me.history.slice(0, 4)} more={me.history.length > 4 ? () => go('history') : undefined} />
      </div>}
      {tab === 'invite' && <div className="pts-grid">
        <div className="pts-col">
          <InviteSection lang={lang} t={t} me={me} />
          <FriendsSection t={t} friends={me.friends} />
        </div>
        <LevelSection t={t} me={me} />
      </div>}
      {tab === 'earn' && <div className="pts-grid">
        <EarnSection t={t} me={me} />
        <RulesSection lang={lang} t={t} me={me} />
      </div>}
      {tab === 'history' && <HistorySection t={t} history={me.history} />}
    </>
  );
}

function Hero({ lang, t, me, rewards, tier, canExchange, onRewards, onInvite }: {
  lang: Lang; t: PointsCopy; me: PointsMe; rewards: ShopReward[]; tier: string; canExchange: boolean; onRewards: () => void; onInvite: () => void;
}) {
  const { balance, pending, earned, spent, frozen } = me.wallet;
  const level = levelOf(me.level.qualified, me.level.thresholds);
  const affordable = rewards.filter(r => r.points <= balance).pop();
  const next = rewards.find(r => r.points > balance);
  const target = next ?? affordable;
  const pct = target ? Math.max(0, Math.min(100, (balance / target.points) * 100)) : 0;
  const ready = me.shop.open && !me.staff && !frozen;
  return (
    <section className="pts-hero" aria-label={t.hero.kicker}>
      <div className="pts-hero-main">
        <PersonalArt kind="points" />
        <div className="pts-hero-top">
          <span className="pts-hero-kicker">{t.hero.kicker}</span>
          <span className={`pts-level-chip is-l${level}`}><TrophyOutlined aria-hidden /> {t.levels[level]}</span>
        </div>
        <div className="pts-balance">
          <strong>{t.num(balance)}</strong>
          <span>{t.hero.available}</span>
        </div>
        <dl className="pts-hero-stats">
          <div><dt><HourglassOutlined aria-hidden /> {t.hero.onHold}</dt><dd>{t.num(pending)}</dd></div>
          <div><dt>{t.hero.earned}</dt><dd>{t.num(earned)}</dd></div>
          <div><dt>{t.hero.spent}</dt><dd>{t.num(spent)}</dd></div>
        </dl>
        {pending > 0 && <p className="pts-hero-help">{t.hero.holdHelp(me.policy.holdDays, me.policy.paymentHoldDays)}</p>}
        {me.multiplierActive && me.policy.premiumMultiplier > 1 && (
          <p className="pts-hero-mult"><CrownOutlined aria-hidden /> {t.hero.multiplier(me.policy.premiumMultiplier)}</p>
        )}
        {frozen && <p className="pts-hero-frozen" role="alert"><LockOutlined aria-hidden /> {t.hero.frozen}</p>}
      </div>
      <div className="pts-hero-goal">
        {target && (
          <>
            <div className="pts-goal-head">
              <span className="pts-goal-days"><strong>{target.days}</strong> {lang === 'fr' ? 'jours' : 'days'}</span>
              <span className="pts-goal-tier"><CrownOutlined aria-hidden /> {tier}</span>
            </div>
            <div className="pts-meter" role="progressbar" aria-valuemin={0} aria-valuemax={target.points} aria-valuenow={Math.max(0, Math.min(balance, target.points))} aria-label={t.shop.item(target.days, tier)}>
              <i style={{ width: `${pct}%` }} />
            </div>
            <p className="pts-goal-txt">
              {next
                ? t.hero.nextReward(t.num(next.points - balance), next.days, tier)
                : ready && target.days + me.shop.usedDays <= me.policy.shop.maxDaysPerYear
                  ? t.hero.rewardReady(target.days, tier) : t.shop.item(target.days, tier)}
            </p>
            <p className="pts-goal-sub">{t.num(Math.max(0, Math.min(balance, target.points)))} / {t.num(target.points)}</p>
            {next && affordable && (
              <p className="pts-goal-ready"><CheckCircleFilled aria-hidden /> {ready && affordable.days + me.shop.usedDays <= me.policy.shop.maxDaysPerYear
                ? t.hero.rewardReady(affordable.days, tier) : t.shop.item(affordable.days, tier)}</p>
            )}
          </>
        )}
        <div className="pts-hero-cta">
          {/* While rewards cannot be exchanged, earning comes first: inviting is the main button. */}
          {canExchange && <button type="button" className="pts-btn-gold" onClick={onRewards}><GiftOutlined aria-hidden /> {t.hero.seeRewards}</button>}
          <button type="button" className={canExchange ? 'pts-btn-line' : 'pts-btn-gold'} onClick={onInvite}><UserAddOutlined aria-hidden /> {t.hero.invite}</button>
          {!canExchange && <button type="button" className="pts-btn-line" onClick={onRewards}><GiftOutlined aria-hidden /> {t.hero.seeRewards}</button>}
        </div>
      </div>
    </section>
  );
}

function InviteSection({ lang, t, me }: { lang: Lang; t: PointsCopy; me: PointsMe }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const p = me.policy;
  const paidMax = Math.max(0, ...Object.values(p.paid).flatMap(x => Object.values(x)));
  const renewalMax = p.renewal.enabled ? p.renewal.points * p.renewal.months : 0;
  const perFriend = Math.round((p.invite.signup + p.invite.lessons + p.invite.module + paidMax + renewalMax) * (me.multiplierActive ? p.premiumMultiplier : 1));
  const link = inviteLinkIn(me.invite.link, lang);
  const message = t.invite.message(link);
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard refused: the field can still be selected */ }
  };

  return (
    <section id="pts-invite" className="hb-card pts-card pts-invite" aria-labelledby="pts-invite-h">
      <div className="pts-card-head">
        <span className="pts-ico is-red"><UserAddOutlined aria-hidden /></span>
        <div>
          <h2 id="pts-invite-h" className="hb-h2">{t.invite.title}</h2>
          <p className="hb-sub">{t.invite.sub(t.num(perFriend))}</p>
        </div>
      </div>
      <div className="pts-link">
        <input className="hb-input" readOnly value={link} aria-label={t.invite.copy} onFocus={e => e.currentTarget.select()} />
        <button type="button" className="hb-btn hb-btn-primary" onClick={() => { void copy(); }}>
          {copied ? <CheckOutlined aria-hidden /> : <CopyOutlined aria-hidden />} {copied ? t.invite.copied : t.invite.copy}
        </button>
      </div>
      <div className="pts-row">
        <a className="hb-btn hb-btn-ghost hb-btn-sm pts-wa" href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"><WhatsAppOutlined aria-hidden /> {t.invite.whatsapp}</a>
        <a className="hb-btn hb-btn-ghost hb-btn-sm" href={`mailto:?subject=${encodeURIComponent(t.invite.emailSubject)}&body=${encodeURIComponent(message)}`}><MailOutlined aria-hidden /> {t.invite.email}</a>
        {canShare && (
          <button type="button" className="hb-btn hb-btn-ghost hb-btn-sm" onClick={() => { navigator.share({ title: t.invite.emailSubject, text: message }).catch(() => { /* closed */ }); }}>
            <ShareAltOutlined aria-hidden /> {t.invite.more}
          </button>
        )}
      </div>
      <div className="pts-invite-foot">
        <span className="pts-code" title={lang === 'fr' ? 'Votre code' : 'Your code'}>{me.invite.code}</span>
        <span>{t.invite.stats(me.invite.clicks, me.invite.invited, me.invite.qualified)}</span>
      </div>
      {p.invite.welcome > 0 && <p className="pts-small"><GiftOutlined aria-hidden /> {t.invite.welcome(t.num(p.invite.welcome))}</p>}
    </section>
  );
}

function RewardsSection({ t, me, rewards, tier, onExchange }: {
  t: PointsCopy; me: PointsMe; rewards: ShopReward[]; tier: string; onExchange: (r: ShopReward) => void;
}) {
  const { balance, frozen } = me.wallet;
  const max = me.policy.shop.maxDaysPerYear;
  const used = Math.min(me.shop.usedDays, max);
  const left = Math.max(0, max - me.shop.usedDays);
  const best = rewards.length > 1
    ? rewards.reduce((a, b) => (b.points / b.days < a.points / a.days ? b : a))
    : null;
  const bestIsUnique = best && rewards.filter(r => r.points / r.days === best.points / best.days).length === 1;
  const closedText = me.staff ? t.page.staff
    : !me.shop.open ? (me.shop.reason === 'free_mode' ? t.shop.soon : me.shop.reason === 'paused' ? t.page.paused : t.shop.closed)
      : null;
  return (
    <section id="pts-rewards" className="hb-card pts-card" aria-labelledby="pts-rewards-h">
      <div className="pts-card-head">
        <span className="pts-ico is-gold"><CrownOutlined aria-hidden /></span>
        <div>
          <h2 id="pts-rewards-h" className="hb-h2">{t.shop.title}</h2>
          <p className="hb-sub">{t.shop.sub(tier)}</p>
        </div>
      </div>
      {closedText && <p className="pts-soon"><ClockCircleOutlined aria-hidden /> {closedText}</p>}
      {!rewards.length && !closedText && <p className="pts-empty">{t.shop.closed}</p>}
      <ul className="pts-rewards">
        {rewards.map(r => {
          const enough = balance >= r.points;
          const canBuy = me.shop.open && !me.staff && !frozen && enough && r.days <= left;
          const label = !me.shop.open || me.staff ? <><LockOutlined aria-hidden /> {t.shop.cta}</>
            : !enough ? t.shop.need(t.num(r.points - balance))
              : t.shop.cta;
          return (
            <li key={r.id} className={`pts-reward${enough ? ' is-enough' : ''}${best?.id === r.id && bestIsUnique ? ' is-best' : ''}`}>
              {best?.id === r.id && bestIsUnique && <span className="pts-best">{t.shop.best}</span>}
              <span className="pts-reward-days"><strong>{r.days}</strong><small>{t.history.days(r.days).replace(/^\d+\s*/, '')}</small></span>
              <span className="pts-reward-tier"><CrownOutlined aria-hidden /> {tier}</span>
              <span className="pts-reward-cost"><PointsCoin size={16} /> {t.num(r.points)}</span>
              <div className="pts-reward-meter" aria-hidden><i style={{ width: `${Math.min(100, Math.round((balance / r.points) * 100))}%` }} /></div>
              <button type="button" className={`hb-btn hb-btn-sm ${canBuy ? 'pts-btn-buy' : 'hb-btn-ghost'}`} disabled={!canBuy} onClick={() => onExchange(r)} aria-label={`${t.shop.cta}: ${t.shop.item(r.days, tier)}`}>
                {label}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="pts-yearcap">
        <span>{t.shop.yearLimit(used, max)}</span>
        <div className="pts-meter is-thin" aria-hidden><i style={{ width: `${max ? Math.round((used / max) * 100) : 0}%` }} /></div>
      </div>
    </section>
  );
}

function ConfirmExchange({ t, reward, tier, busy, onCancel, onConfirm }: {
  t: PointsCopy; reward: ShopReward; tier: string; busy: boolean; onCancel: () => void; onConfirm: () => void;
}) {
  const yes = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    yes.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onCancel(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onCancel]);
  return (
    <div className="hb-modal-scrim" onMouseDown={e => { if (e.target === e.currentTarget) onCancel(); }}>
      <div className="pts-confirm" role="dialog" aria-modal="true" aria-labelledby="pts-confirm-h">
        <PointsCoin size={52} />
        <h2 id="pts-confirm-h" className="hb-h2">{t.shop.confirmTitle}</h2>
        <p>{t.shop.confirm(t.num(reward.points), reward.days, tier)}</p>
        <div className="pts-row is-center">
          <button type="button" className="hb-btn hb-btn-ghost" onClick={onCancel} disabled={busy}>{t.shop.cancel}</button>
          <button type="button" ref={yes} className="hb-btn pts-btn-buy" onClick={onConfirm} disabled={busy}>
            {busy ? <LoadingOutlined aria-hidden /> : <CheckOutlined aria-hidden />} {t.shop.confirmYes}
          </button>
        </div>
      </div>
    </div>
  );
}

const STEPS = ['signup', 'lessons', 'module', 'paid'] as const;

function FriendsSection({ t, friends }: { t: PointsCopy; friends: FriendRow[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? friends : friends.slice(0, 6);
  return (
    <section className="hb-card pts-card" aria-labelledby="pts-friends-h">
      <div className="pts-card-head">
        <span className="pts-ico is-navy"><TeamOutlined aria-hidden /></span>
        <div><h2 id="pts-friends-h" className="hb-h2">{t.friends.title} <span className="pts-count">{friends.length}</span></h2></div>
      </div>
      {friends.length === 0 ? <p className="pts-empty">{t.friends.empty}</p> : (
        <ul className="pts-friends">
          {shown.map(f => {
            const closed = f.status === 'rejected';
            return (
              <li key={f.id} className={closed ? 'is-closed' : ''}>
                <span className="pts-ava" aria-hidden>{f.name.slice(0, 1).toUpperCase()}</span>
                <div className="pts-friend-main">
                  <strong>{f.name}</strong>
                  <small>{t.friends.since(t.date(f.joinedAt))}{f.checking && !closed ? <> · <em className="pts-chip is-amber">{t.friends.checking}</em></> : null}{closed ? <> · <em className="pts-chip is-grey">{t.friends.closed}</em></> : null}</small>
                  <ol className="pts-steps" aria-label={STEPS.filter(s => f.steps[s]).map(s => t.friends.steps[s]).join(', ')}>
                    {STEPS.map(s => (
                      <li key={s} className={f.steps[s] ? 'is-done' : ''}><i aria-hidden>{f.steps[s] ? <CheckOutlined /> : null}</i><span>{t.friends.steps[s]}</span></li>
                    ))}
                  </ol>
                </div>
                <span className={`pts-friend-pts${f.points > 0 ? '' : ' is-zero'}`}>{t.friends.points(t.num(f.points))}</span>
              </li>
            );
          })}
        </ul>
      )}
      {friends.length > 6 && <button type="button" className="hb-link pts-more" onClick={() => setAll(v => !v)}>{all ? t.history.showLess : t.history.showAll}</button>}
    </section>
  );
}

function HistorySection({ t, history, more }: { t: PointsCopy; history: PointsEntry[]; more?: () => void }) {
  const [all, setAll] = useState(false);
  const shown = all ? history : history.slice(0, 8);
  return (
    <section className="hb-card pts-card" aria-labelledby="pts-history-h">
      <div className="pts-card-head">
        <span className="pts-ico is-green"><ClockCircleOutlined aria-hidden /></span>
        <div><h2 id="pts-history-h" className="hb-h2">{t.history.title}</h2></div>
      </div>
      {history.length === 0 ? <p className="pts-empty">{t.history.empty}</p> : (
        <ul className="pts-history">
          {shown.map(h => {
            const status = h.status === 'pending' ? (h.availableAt ? t.history.until(t.date(h.availableAt)) : t.history.waiting)
              : h.status === 'review' ? t.history.review
                : h.status === 'cancelled' ? t.history.cancelled
                  : null;
            const sign = h.delta > 0 ? '+' : h.delta < 0 ? '−' : '';
            return (
              <li key={h.id} className={`is-${h.status}`}>
                <span className={`pts-h-ico is-${h.delta < 0 ? 'minus' : 'plus'}`} aria-hidden>{KIND_ICON[h.kind] ?? <InfoCircleOutlined />}</span>
                <div className="pts-h-main">
                  <strong>{t.history.kinds[h.kind] ?? h.kind}{h.friend ? <span className="pts-h-friend"> · {h.friend}</span> : null}{h.days ? <span className="pts-h-friend"> · {t.history.days(h.days)}</span> : null}</strong>
                  <small>{t.date(h.createdAt)}{status ? <> · <span className={`pts-h-status is-${h.status}`}>{status}</span></> : null}{h.note ? <> · {h.note}</> : null}</small>
                </div>
                <span className={`pts-h-delta is-${h.status} ${h.delta < 0 ? 'is-minus' : 'is-plus'}`}>{sign}{t.num(Math.abs(h.delta))}</span>
              </li>
            );
          })}
        </ul>
      )}
      {more && <button type="button" className="hb-link pts-more" onClick={more}>{t.history.showAll}</button>}
      {history.length > 8 && <button type="button" className="hb-link pts-more" onClick={() => setAll(v => !v)}>{all ? t.history.showLess : t.history.showAll}</button>}
    </section>
  );
}

function LevelSection({ t, me }: { t: PointsCopy; me: PointsMe }) {
  const q = me.level.qualified;
  const level = levelOf(q, me.level.thresholds);
  const steps = [1, ...me.level.thresholds];
  const nextAt = steps[level];
  const prevAt = level === 0 ? 0 : steps[level - 1];
  const pct = nextAt ? Math.round(((q - prevAt) / Math.max(1, nextAt - prevAt)) * 100) : 100;
  const bonus = level >= 1 ? me.policy.bonuses[level - 1] : undefined;
  return (
    <section className="hb-card pts-card pts-level" aria-labelledby="pts-level-h">
      <span className="hb-kicker">{t.level.title}</span>
      <div className="pts-level-top">
        <span className={`pts-medal is-l${level}`} aria-hidden><TrophyOutlined /></span>
        <div>
          <h2 id="pts-level-h" className="hb-h2">{t.levels[level]}</h2>
          <p className="hb-sub">{t.level.friends(q)}</p>
        </div>
      </div>
      {nextAt !== undefined && <div className="pts-meter is-navy" aria-hidden><i style={{ width: `${Math.max(0, pct)}%` }} /></div>}
      <p className="pts-small">
        {level === 0 ? t.level.first
          : nextAt === undefined ? t.level.top
            : t.level.next(nextAt - q, t.levels[level + 1], t.num(bonus?.points ?? 0))}
      </p>
      <ol className="pts-ladder">
        {steps.map((n, i) => (
          <li key={i} className={level >= i + 1 ? 'is-done' : ''}>
            <span className={`pts-dot is-l${i + 1}`} aria-hidden />
            <strong>{t.levels[i + 1]}</strong>
            <small>{n}+</small>
            {i > 0 && me.policy.bonuses[i - 1]?.points > 0 && <em>+{t.num(me.policy.bonuses[i - 1].points)}</em>}
          </li>
        ))}
      </ol>
    </section>
  );
}

function EarnSection({ t, me }: { t: PointsCopy; me: PointsMe }) {
  const p = me.policy;
  const periods = ['monthly', 'quarterly', 'yearly'] as const;
  const row = (label: React.ReactNode, pts: number) => (
    <li><span>{label}</span><b>+{t.num(pts)}</b></li>
  );
  return (
    <section className="hb-card pts-card pts-earn" aria-labelledby="pts-earn-h">
      <h2 id="pts-earn-h" className="hb-h2">{t.earn.title}</h2>
      <h3>{t.earn.friendTitle}</h3>
      <ul className="pts-rules">
        {p.invite.signup > 0 && row(t.earn.signup, p.invite.signup)}
        {p.invite.lessons > 0 && row(t.earn.lessons(p.qualify.lessons, p.qualify.days), p.invite.lessons)}
        {p.invite.module > 0 && row(t.earn.module, p.invite.module)}
      </ul>
      <h3>{t.earn.paid}</h3>
      <table className="pts-paid">
        <thead><tr><td />{periods.map(k => <th key={k} scope="col">{t.earn.periods[k]}</th>)}</tr></thead>
        <tbody>
          {(['standard', 'premium'] as const).map(tier => (
            <tr key={tier}><th scope="row">{t.earn.plans[tier]}</th>{periods.map(k => <td key={k}>+{t.num(p.paid[tier][k])}</td>)}</tr>
          ))}
        </tbody>
      </table>
      {p.renewal.enabled && p.renewal.points > 0 && <ul className="pts-rules">{row(t.earn.renewal(p.renewal.months), p.renewal.points)}</ul>}
      {p.invite.welcome > 0 && <ul className="pts-rules is-gift">{row(<><GiftOutlined aria-hidden /> {t.earn.welcome}</>, p.invite.welcome)}</ul>}
      {p.premiumMultiplier > 1 && <p className={`pts-mult${me.multiplierActive ? ' is-on' : ''}`}><CrownOutlined aria-hidden /> {t.earn.multiplier(p.premiumMultiplier)}</p>}
      {p.bonuses.some(b => b.points > 0) && (
        <>
          <h3>{t.earn.bonusTitle}</h3>
          <ul className="pts-rules">
            {p.bonuses.map((b, i) => b.points > 0 && <li key={i}><span>{t.earn.bonus(t.levels[i + 2], b.friends)}</span><b>+{t.num(b.points)}</b></li>)}
          </ul>
        </>
      )}
      {p.learning.enabled && p.learning.monthlyCap > 0 && (
        <>
          <h3>{t.earn.ownTitle(t.num(p.learning.monthlyCap))}</h3>
          <ul className="pts-rules">
            {p.learning.dailyGoal > 0 && row(<><AimOutlined aria-hidden /> {t.earn.goal}</>, p.learning.dailyGoal)}
            {p.learning.streak7 > 0 && row(<><FireOutlined aria-hidden /> {t.earn.streak}</>, p.learning.streak7)}
            {p.learning.module > 0 && row(<><CheckCircleFilled aria-hidden /> {t.earn.moduleOwn}</>, p.learning.module)}
            {p.learning.certificate > 0 && row(<><SafetyCertificateOutlined aria-hidden /> {t.earn.certificate}</>, p.learning.certificate)}
          </ul>
        </>
      )}
    </section>
  );
}

function RulesSection({ lang, t, me }: { lang: Lang; t: PointsCopy; me: PointsMe }) {
  const p = me.policy;
  return (
    <section className="hb-card pts-card pts-good" aria-labelledby="pts-good-h">
      <h2 id="pts-good-h" className="hb-h2"><InfoCircleOutlined aria-hidden /> {t.rules.title}</h2>
      <ul>
        {t.rules.items(p.holdDays, p.paymentHoldDays, p.expiryMonths, p.shop.maxDaysPerYear).map(x => <li key={x}>{x}</li>)}
      </ul>
      <a href={`${LEGAL_PATHS.terms[lang]}#points`} className="hb-link">{t.rules.terms}</a>
    </section>
  );
}
