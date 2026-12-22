// Admin → Online courses → Learners.
// Tabs (kept in ?tab=): People, Companies, Payments, Certificates, Points, Insights.
// People: clickable figures, plan mix and activity, then a filterable, sortable
// directory (server-side filters, removable filter chips, CSV export, mobile cards).
// Everything that is a setting lives on the Configuration page (OnlineCoursesSettings).
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  App, Button, Checkbox, ConfigProvider, DatePicker, Drawer, Input, InputNumber,
  Popconfirm, Segmented, Select, Skeleton, Switch, Table, Tag, Timeline, Tooltip,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  ArrowRightOutlined, BankOutlined, BarChartOutlined, CloseOutlined, CopyOutlined,
  CreditCardOutlined, CrownFilled, DownloadOutlined, ExperimentOutlined, ExportOutlined,
  FieldTimeOutlined, FilterOutlined, GlobalOutlined, GoogleOutlined, MailOutlined,
  NotificationOutlined, ReloadOutlined, RightOutlined, RiseOutlined, SafetyCertificateOutlined, SearchOutlined,
  SettingOutlined, SortAscendingOutlined, StopOutlined, TeamOutlined, TrophyOutlined, UserOutlined, WhatsAppOutlined,
} from '@ant-design/icons';
import { Link, useSearchParams } from 'react-router-dom';
import dayjs, { type Dayjs } from 'dayjs';
import { useAuth } from '../../../contexts/AuthContext';
import useResponsive from '../../../hooks/useResponsive';
import { headerHeight } from '../../Layout/layoutMetrics';
import { ago, call, fmtDate } from '../../Org/orgModel';
import { csvCell } from '../Marketing/marketingModel';
import BillingAdmin from './BillingAdmin';
import CertificatesAdmin from './CertificatesAdmin';
import type { ModeInfo } from './CoursesModeSwitch';
import LearnerInsights from './LearnerInsights';
import OnlineCoursesNav from './OnlineCoursesNav';
import PointsAdmin from './points/PointsAdmin';
import PointsLearnerDrawer from './points/PointsLearnerDrawer';
import { seriesText } from './offers/offersModel';
import type { PeopleSummary } from './points/pointsModel';
import './OnlineLearners.css';

type Filter = 'all' | 'learners' | 'portal' | 'premium' | 'requests';
type TierFilter = '' | 'premium' | 'standard' | 'exam' | 'trial' | 'free' | 'off';
type LevelFilter = '' | 'beginner' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'none';
type SourceFilter = '' | 'google' | 'email' | 'portal';
type SortKey = 'recent' | 'seen_desc' | 'joined_desc' | 'joined_asc' | 'name_asc';
type PlanTier = 'standard' | 'exam' | 'premium';
type OrgAccessFilter = 'all' | 'paid' | 'free' | 'off';
type ActivityFilter = '' | 'today' | 'week' | 'month' | 'inactive' | 'never';
type JoinedFilter = '' | 'week' | 'month' | 'quarter';
type View = 'people' | 'companies' | 'payments' | 'certificates' | 'points' | 'insights';

interface Row {
  id: number; first_name: string; last_name: string; email: string; role: string; is_active: boolean; created_at: string;
  signup_source: string | null; email_verified: boolean; learn_access: 'off' | 'free'; country: string | null;
  whatsapp: string | null; french_level: string | null; google_linked: boolean;
  organization_id: number | null; organization: string | null; organization_access: 'off' | 'free' | null;
  premium: boolean; premium_tier?: PlanTier; premium_until: string | null; premium_source: string | null; premium_via_company: boolean;
  /** Standard and a separate Exam Simulator plan at the same time: the learner's plan is Premium while both run. */
  premium_combined?: boolean;
  /** The end of a free trial that is running. */
  trial_until?: string | null;
  request_id: number | null; requested_at: string | null; request_message: string | null; last_seen_at: string | null;
}

interface Stats {
  learners: number;
  total_people?: number;
  portal_people?: number;
  new_week: number;
  new_month?: number;
  premium_people: number;
  standard_people?: number;
  exam_people?: number;
  premium_tier_people?: number;
  /** People on a free trial who hold no plan. */
  trial_people?: number;
  active_today?: number;
  active_7d?: number;
  active_30d?: number;
  open_requests: number;
}

interface ListAnswer { rows: Row[]; total: number; page: number; limit: number; stats: Stats }

interface Detail {
  user: {
    id: number; first_name: string; last_name: string; email: string; role: string; is_active: boolean;
    created_at: string; signup_source: string | null; email_verified: boolean; google_linked: boolean;
    country: string | null; whatsapp: string | null; french_level: string | null; lang: string | null;
    /** In the learner's own words, asked on the sign-up form. */
    goal?: string | null;
    marketing_opt_in: boolean; learn_access: 'off' | 'free';
    organization: { id: number; name: string; learn_access: string } | null;
  };
  access: {
    level: 'visitor' | 'free' | 'premium';
    plan?: 'visitor' | 'free' | 'trial' | 'standard' | 'exam' | 'premium';
    trial?: { state: 'running' | 'ended'; days: number; starts_at: string; until: string; ce: number; co: number; ee: number; eo: number } | null;
    /** Premium made of two plans bought separately; it ends when the first of them does, and `after` is what is left. */
    combined?: boolean;
    plan_until?: string | null;
    after?: 'free' | 'standard' | 'exam' | 'premium' | null;
    website: boolean;
    premium: { until: string | null; via: string; tier?: PlanTier } | null;
    exam?: { until: string | null; via: string; tier?: 'exam' | 'premium' } | null;
  };
  ai_credits?: { ee: number; eo: number } | null;
  credit_schedule?: { grant_mode: string; monthly_ee: number; monthly_eo: number; cycles_granted: number; total_cycles: number; next_renewal_at: string | null } | null;
  /** Reading and listening series opened by a gift, still open today. */
  exam_series?: { gift_id: number; name: string; ce: number; co: number; starts_at: string; ends_at: string }[];
  licenses: { id: number; tier?: PlanTier; source: string; starts_at: string; ends_at: string | null; reason: string | null; created_at: string; revoked_at: string | null; revoke_reason: string | null; via_company: boolean; active: boolean; created_by_name: string | null }[];
  history: { action: string; detail: Record<string, unknown> | null; created_at: string; actor_name: string | null }[];
  requests: { id: number; message: string | null; status: string; created_at: string }[];
  devices: number;
  lessons_opened_30d: number;
  /** A website learner who became a student of the school, or may (database update 051). */
  student?: {
    ready: boolean; is_student: boolean; became_student_at: string | null; became_student_by: string | null;
    can_switch: boolean; has_password: boolean; batches: number;
  };
}

interface Org {
  id: number; name: string; status: string; learn_access: 'off' | 'free';
  accounts: number; premium: boolean; premium_tier?: PlanTier | null; premium_until: string | null;
}

const ROLE_LABEL: Record<string, string> = {
  learner: 'Website learner',
  student: 'Student',
  candidate: 'Company learner',
  org_admin: 'Company manager',
};
const ACTION_LABEL: Record<string, string> = {
  signup: 'Signed up', premium_granted: 'Plan activated', premium_revoked: 'Plan ended', exam_access_granted: 'Exam Portal enabled manually', gift_days: 'Gift received', exam_series_ended: 'Offered exam series closed', premium_requested: 'Asked for Premium',
  premium_request_dismissed: 'Request dismissed', website_access: 'Website access changed', google_linked: 'Google sign-in added',
  google_unlinked: 'Google sign-in removed', password_changed: 'Password changed', password_reset: 'Password reset', suspended: 'Suspended', restored: 'Restored',
  points_adjusted: 'Points adjusted', points_frozen: 'Points frozen', points_unfrozen: 'Points unfrozen',
  points_entry_approve: 'Points line approved', points_entry_release: 'Points hold ended', points_entry_cancel: 'Points line cancelled',
  points_entry_reverse: 'Points taken back', referral_approved: 'Invitation approved', referral_rejected: 'Invitation rejected',
  student_access: 'Student access changed', password_renewed: 'Password renewed (90-day rule)',
  trial_started: 'Free trial started', trial_refused: 'No free trial given', trial_ended: 'Free trial ended by the team',
  ending_notice: 'Told that their access ends soon',
};
const historyLabel = (h: { action: string; detail: Record<string, unknown> | null }) =>
  h.action === 'student_access' ? (h.detail?.value === 'on' ? 'Made a student of the school' : 'Back to website learner')
    : ACTION_LABEL[h.action] || h.action;
const L = 'en-CA';
const enTr = (en: string) => en;

const initials = (first?: string | null, last?: string | null, email?: string | null) =>
  `${first?.[0] || ''}${last?.[0] || ''}`.toUpperCase() || (email?.[0] || '?').toUpperCase();

const levelTone = (lv: string | null) => {
  if (!lv || lv === 'beginner') return 'is-start';
  if (lv.startsWith('A')) return 'is-a';
  if (lv.startsWith('B')) return 'is-b';
  return 'is-c';
};
const levelText = (lv: string) => (lv === 'beginner' ? 'Beginner' : lv);

function AccessBadge({ row }: { row: Row }) {
  if (row.premium) {
    const isStd = row.premium_tier === 'standard' && !row.premium_combined;
    const isExam = row.premium_tier === 'exam';
    const pillClass = isStd ? 'is-standard' : isExam ? 'is-exam' : 'is-premium';
    const label = isStd ? 'Standard' : isExam ? 'Exam Simulator' : 'Premium';
    return (
      <div className="ol-access-cell">
        <span className={`ol-access-pill ${pillClass}`}>
          {!isStd && !isExam && <CrownFilled aria-hidden />}
          {label}
        </span>
        <span className="ol-access-sub">
          {row.premium_combined ? 'Standard + Exam · courses ' : ''}
          {row.premium_until ? `${row.premium_combined ? 'until' : 'Until'} ${fmtDate(row.premium_until, L)}` : (row.premium_combined ? 'with no end date' : 'No end date')}
          {row.premium_via_company ? ' · Company' : ''}
        </span>
      </div>
    );
  }
  if (row.trial_until) {
    return (
      <div className="ol-access-cell">
        <span className="ol-access-pill is-trial">Free trial</span>
        <span className="ol-access-sub">Until {fmtDate(row.trial_until, L)}</span>
      </div>
    );
  }
  const website = row.role === 'learner' || row.learn_access === 'free' || row.organization_access === 'free';
  return (
    <div className="ol-access-cell">
      <span className={`ol-access-pill ${website ? 'is-free' : 'is-off'}`}>
        {website ? 'Free' : 'Website off'}
      </span>
    </div>
  );
}

const PLAN_OPTIONS = [
  { value: '', label: 'Any plan' },
  { value: 'premium', label: 'Premium' },
  { value: 'standard', label: 'Standard' },
  { value: 'exam', label: 'Exam Simulator only' },
  { value: 'trial', label: 'Free trial' },
  { value: 'free', label: 'Free access' },
  { value: 'off', label: 'Website off' },
];
const LEVEL_OPTIONS = [
  { value: '', label: 'Any level' },
  { value: 'beginner', label: 'Beginner' },
  ...['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(v => ({ value: v, label: v })),
  { value: 'none', label: 'Not set' },
];
const ACTIVITY_OPTIONS = [
  { value: '', label: 'Any time' },
  { value: 'today', label: 'Active today' },
  { value: 'week', label: 'Active in 7 days' },
  { value: 'month', label: 'Active in 30 days' },
  { value: 'inactive', label: 'Inactive 30+ days' },
  { value: 'never', label: 'No visit yet' },
];
const JOINED_OPTIONS = [
  { value: '', label: 'Any date' },
  { value: 'week', label: 'Last 7 days' },
  { value: 'month', label: 'Last 30 days' },
  { value: 'quarter', label: 'Last 90 days' },
];
const SOURCE_OPTIONS = [
  { value: '', label: 'Any source' },
  { value: 'google', label: 'Google' },
  { value: 'email', label: 'Email' },
  { value: 'portal', label: 'School or company' },
];
const SORT_OPTIONS = [
  { value: 'recent', label: 'Requests first, then newest' },
  { value: 'seen_desc', label: 'Recently active' },
  { value: 'joined_desc', label: 'Newest accounts' },
  { value: 'joined_asc', label: 'Oldest accounts' },
  { value: 'name_asc', label: 'Name A to Z' },
];
const SEGMENT_LABEL: Record<Filter, string> = {
  all: 'Everyone', learners: 'Website learners', portal: 'Schools & companies', premium: 'Paid plans', requests: 'Open requests',
};
const optLabel = (opts: { value: string; label: string }[], v: string) => opts.find(o => o.value === v)?.label || v;

/** How recently the person used the website: a coloured dot and a short label. */
function activityOf(seen: string | null): { tone: string; label: string } {
  if (!seen) return { tone: 'is-never', label: 'No visit yet' };
  const hours = (Date.now() - new Date(seen).getTime()) / 36e5;
  if (hours < 24) return { tone: 'is-live', label: 'Active today' };
  if (hours < 24 * 7) return { tone: 'is-week', label: 'This week' };
  if (hours < 24 * 30) return { tone: 'is-month', label: 'This month' };
  return { tone: 'is-idle', label: 'Inactive' };
}

const pct = (n: number, total: number) => (total > 0 ? Math.round((n * 100) / total) : 0);
const fmtN = (n: number) => n.toLocaleString('en-US');

/** Personal plans across all accounts: one thin segmented bar, its legend, and the share without a plan. */
function PlanMix({ s }: { s: Stats }) {
  const total = s.total_people ?? s.learners;
  const parts = [
    { key: 'premium', name: 'Premium', n: s.premium_tier_people ?? s.premium_people, color: 'var(--ol-mix-1)' },
    { key: 'standard', name: 'Standard', n: s.standard_people ?? 0, color: 'var(--ol-mix-2)' },
    { key: 'exam', name: 'Exam Simulator', n: s.exam_people ?? 0, color: 'var(--ol-mix-3)' },
  ];
  const paid = parts.reduce((a, p) => a + p.n, 0);
  const none = Math.max(0, total - paid);
  const summary = `${parts.map(p => `${p.name} ${fmtN(p.n)} (${pct(p.n, total)}%)`).join(', ')}, no personal plan ${fmtN(none)} (${pct(none, total)}%)`;
  return (
    <section className="ol-mix-card" aria-label="Personal plans across all accounts">
      <div className="ol-mix-head">
        <h3>Personal plans across all accounts</h3>
        <span>{fmtN(total)} accounts</span>
      </div>
      <div className="ol-segbar" role="img" aria-label={summary}>
        {parts.filter(p => p.n > 0).map(p => (
          <Tooltip key={p.key} title={`${p.name}: ${fmtN(p.n)} (${pct(p.n, total)}%)`}>
            <span style={{ flexGrow: p.n, background: p.color }} />
          </Tooltip>
        ))}
        {none > 0 && (
          <Tooltip title={`No personal plan: ${fmtN(none)} (${pct(none, total)}%)`}>
            <span className="is-rest" style={{ flexGrow: none }} />
          </Tooltip>
        )}
      </div>
      <ul className="ol-legend">
        {parts.map(p => (
          <li key={p.key}>
            <i style={{ background: p.color }} aria-hidden />
            <span>{p.name}</span>
            <strong>{fmtN(p.n)}</strong>
            <em>{pct(p.n, total)}%</em>
          </li>
        ))}
        <li>
          <i className="is-rest" aria-hidden />
          <span>No personal plan</span>
          <strong>{fmtN(none)}</strong>
          <em>{pct(none, total)}%</em>
        </li>
      </ul>
      <p className="ol-mix-note">{s.trial_people ? `${fmtN(s.trial_people)} of the people without a plan ${s.trial_people === 1 ? 'is' : 'are'} on a free trial. ` : ''}Company plans are listed on the Companies tab.</p>
    </section>
  );
}

/** Share of all accounts that used the website today, this week and this month. */
function ActivityMeters({ s }: { s: Stats }) {
  const total = s.total_people ?? s.learners;
  const rows = [
    { key: 'today', label: 'Today', n: s.active_today ?? 0 },
    { key: '7d', label: 'Last 7 days', n: s.active_7d ?? 0 },
    { key: '30d', label: 'Last 30 days', n: s.active_30d ?? 0 },
  ];
  return (
    <section className="ol-mix-card" aria-label="Website activity">
      <div className="ol-mix-head">
        <h3>Accounts that used the website</h3>
        <span>of {fmtN(total)}</span>
      </div>
      <div className="ol-meters">
        {rows.map(r => (
          <div key={r.key} className="ol-meter">
            <span className="ol-meter-label">{r.label}</span>
            <span className="ol-meter-track" role="img" aria-label={`${r.label}: ${fmtN(r.n)} accounts, ${pct(r.n, total)}%`}>
              <span style={{ width: `${Math.min(100, pct(r.n, total))}%` }} />
            </span>
            <strong>{fmtN(r.n)}</strong>
            <em>{pct(r.n, total)}%</em>
          </div>
        ))}
      </div>
      <p className="ol-mix-note">
        New accounts: <strong>{fmtN(s.new_week)}</strong> this week, <strong>{fmtN(s.new_month ?? s.new_week)}</strong> in 30 days.
      </p>
    </section>
  );
}

const VIEWS: View[] = ['people', 'companies', 'payments', 'certificates', 'points', 'insights'];

export default function OnlineLearners() {
  const { apiCall } = useAuth();
  const { message } = App.useApp();
  const r = useResponsive();

  // The open tab lives in the address (?tab=…) so a link or a reload opens the same place.
  const [params, setParams] = useSearchParams();
  const tabParam = params.get('tab') as View | null;
  const view: View = tabParam && VIEWS.includes(tabParam) ? tabParam : 'people';
  const setView = (v: View) => setParams(v === 'people' ? {} : { tab: v }, { replace: true });

  // Points and friends of the people on the current page (one call per page).
  const [pts, setPts] = useState<PeopleSummary>({});
  const [mode, setMode] = useState<ModeInfo | null>(null);

  // Server-backed People filters & pagination
  const [filter, setFilter] = useState<Filter>('all');
  const [tierFilter, setTierFilter] = useState<TierFilter>('');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('');
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('');
  const [activity, setActivity] = useState<ActivityFilter>('');
  const [joined, setJoined] = useState<JoinedFilter>('');
  const [sort, setSort] = useState<SortKey>('recent');
  const [q, setQ] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(25);
  const [data, setData] = useState<ListAnswer | null>(null);
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState<number | null>(null);
  const [orgs, setOrgs] = useState<Org[] | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({
        filter,
        sort,
        page: String(page),
        limit: String(limit),
        ...(tierFilter ? { tier: tierFilter } : {}),
        ...(levelFilter ? { level: levelFilter } : {}),
        ...(sourceFilter ? { source: sourceFilter } : {}),
        ...(activity ? { activity } : {}),
        ...(joined ? { joined } : {}),
        ...(query ? { q: query } : {}),
      });
      setData(await call<ListAnswer>(apiCall, `/admin/learners?${qs}`));
    } catch (e) {
      message.error((e as Error).message || 'Could not load the list.');
    } finally {
      setLoading(false);
    }
  }, [apiCall, filter, sort, page, limit, tierFilter, levelFilter, sourceFilter, activity, joined, query, message]);

  const loadOrgs = useCallback(async () => {
    try {
      setOrgs(await call<{ rows: Org[] }>(apiCall, '/admin/learners/organizations').then(d => d.rows));
    } catch (e) {
      message.error((e as Error).message);
    }
  }, [apiCall, message]);

  // The list also carries the figures of the page, so it loads whatever the tab.
  useEffect(() => { void load(); }, [load]);
  useEffect(() => { void loadOrgs(); }, [loadOrgs]);
  useEffect(() => {
    let alive = true;
    call<ModeInfo>(apiCall, '/admin/learners/mode').then(m => { if (alive) setMode(m); }, () => {});
    return () => { alive = false; };
  }, [apiCall]);

  useEffect(() => {
    const ids = (data?.rows || []).filter(x => x.role === 'learner').map(x => x.id);
    if (!ids.length) { setPts({}); return; }
    let alive = true;
    call<{ people: PeopleSummary }>(apiCall, `/admin/learn-points/summary?ids=${ids.join(',')}`)
      .then(res => { if (alive) setPts(res.people || {}); })
      .catch(() => { if (alive) setPts({}); });
    return () => { alive = false; };
  }, [data, apiCall]);

  useEffect(() => {
    const t = window.setTimeout(() => { setQuery(q.trim()); setPage(1); }, 280);
    return () => window.clearTimeout(t);
  }, [q]);

  const copyText = useCallback(async (text: string, label = 'Copied') => {
    try {
      await navigator.clipboard.writeText(text);
      message.success(label);
    } catch {
      message.error('Clipboard unavailable');
    }
  }, [message]);

  /** Every filter change goes back to page 1. */
  const pick = <T,>(set: (v: T) => void) => (v: T) => { set(v); setPage(1); };

  const chips: { key: string; label: string; clear: () => void }[] = [
    ...(filter !== 'all' ? [{ key: 'filter', label: SEGMENT_LABEL[filter], clear: () => pick(setFilter)('all') }] : []),
    ...(tierFilter ? [{ key: 'tier', label: `Plan: ${optLabel(PLAN_OPTIONS, tierFilter)}`, clear: () => pick(setTierFilter)('') }] : []),
    ...(levelFilter ? [{ key: 'level', label: `Level: ${optLabel(LEVEL_OPTIONS, levelFilter)}`, clear: () => pick(setLevelFilter)('') }] : []),
    ...(activity ? [{ key: 'activity', label: `Activity: ${optLabel(ACTIVITY_OPTIONS, activity)}`, clear: () => pick(setActivity)('') }] : []),
    ...(joined ? [{ key: 'joined', label: `Joined: ${optLabel(JOINED_OPTIONS, joined)}`, clear: () => pick(setJoined)('') }] : []),
    ...(sourceFilter ? [{ key: 'source', label: `Sign-up: ${optLabel(SOURCE_OPTIONS, sourceFilter)}`, clear: () => pick(setSourceFilter)('') }] : []),
    ...(query ? [{ key: 'q', label: `Search: "${query}"`, clear: () => { setQ(''); setQuery(''); setPage(1); } }] : []),
  ];
  const hasFilters = chips.length > 0;
  const resetFilters = () => {
    setFilter('all');
    setTierFilter('');
    setLevelFilter('');
    setSourceFilter('');
    setActivity('');
    setJoined('');
    setQ('');
    setQuery('');
    setPage(1);
  };

  const exportCsv = () => {
    const rows = data?.rows || [];
    if (!rows.length) return;
    const csvRows: (string | number)[][] = [
      ['ID', 'First name', 'Last name', 'Email', 'Account type', 'Company', 'Plan / Access', 'Plan until', 'French level', 'WhatsApp', 'Country', 'Request date', 'Joined', 'Last active'],
      ...rows.map(row => [
        row.id,
        row.first_name,
        row.last_name,
        row.email,
        ROLE_LABEL[row.role] || row.role,
        row.organization || '',
        row.premium ? (row.premium_combined ? 'Premium (Standard + Exam)' : row.premium_tier === 'standard' ? 'Standard' : row.premium_tier === 'exam' ? 'Exam Simulator' : 'Premium') : row.trial_until ? 'Free trial' : (row.role === 'learner' || row.learn_access === 'free' || row.organization_access === 'free' ? 'Free' : 'Website off'),
        row.premium_until || (!row.premium && row.trial_until) ? dayjs(row.premium_until || row.trial_until).format('YYYY-MM-DD') : '',
        row.french_level ? levelText(row.french_level) : '',
        row.whatsapp || '',
        row.country || '',
        row.requested_at ? dayjs(row.requested_at).format('YYYY-MM-DD') : '',
        dayjs(row.created_at).format('YYYY-MM-DD'),
        row.last_seen_at ? dayjs(row.last_seen_at).format('YYYY-MM-DD') : '',
      ]),
    ];
    // csvCell: a name or country typed at sign-up is never run as a formula by the spreadsheet.
    const csv = csvRows.map(line => line.map(csvCell).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `online-learners-${dayjs().format('YYYY-MM-DD')}.csv`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  const columns: ColumnsType<Row> = useMemo(() => [
    {
      title: 'Learner',
      key: 'name',
      width: 260,
      sorter: true,
      sortDirections: ['ascend'],
      sortOrder: sort === 'name_asc' ? 'ascend' : null,
      showSorterTooltip: { title: 'Sort by name' },
      render: (_, row) => (
        <div className="ol-person">
          <span className={`ol-avatar is-${row.role}`} aria-hidden>{initials(row.first_name, row.last_name, row.email)}</span>
          <div className="ol-person-text">
            <div className="ol-person-name">
              <span>{row.first_name} {row.last_name}</span>
              {row.french_level && (
                <span className={`ol-level-pill ${levelTone(row.french_level)}`}>{levelText(row.french_level)}</span>
              )}
              {!row.is_active && <Tag color="red" style={{ margin: 0 }}>Suspended</Tag>}
            </div>
            <div className="ol-person-sub">
              <Tooltip title="Copy email">
                <button
                  type="button"
                  className="ol-email-copy"
                  onClick={e => { e.stopPropagation(); void copyText(row.email, 'Email copied'); }}
                >
                  <span>{row.email}</span>
                  <CopyOutlined style={{ fontSize: 11 }} />
                </button>
              </Tooltip>
              {row.google_linked && (
                <Tooltip title="Signs in with Google">
                  <GoogleOutlined style={{ color: '#475569' }} />
                </Tooltip>
              )}
            </div>
            {row.whatsapp && (
              <a
                href={`https://wa.me/${row.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ol-wa-link"
                onClick={e => e.stopPropagation()}
              >
                <WhatsAppOutlined />
                <span>{row.whatsapp}</span>
              </a>
            )}
          </div>
        </div>
      ),
    },
    {
      title: 'Account',
      key: 'role',
      width: 170,
      render: (_, row) => (
        <div>
          <span className={`ol-role-pill is-${row.role}`}>
            <i aria-hidden />
            {ROLE_LABEL[row.role] || row.role}
          </span>
          {row.organization && (
            <div className="ol-org-sub">
              <BankOutlined />
              <span>{row.organization}</span>
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Plan',
      key: 'access',
      width: 180,
      render: (_, row) => (
        <div className="ol-plan-cell">
          <AccessBadge row={row} />
          {row.request_id && (
            <Tooltip title={row.request_message ? `"${row.request_message}"` : 'No message attached'}>
              <span className="ol-req-pill"><NotificationOutlined /> Asked {fmtDate(row.requested_at, L)}</span>
            </Tooltip>
          )}
        </div>
      ),
    },
    {
      title: 'Activity',
      key: 'seen',
      width: 160,
      sorter: true,
      sortDirections: ['descend'],
      sortOrder: sort === 'seen_desc' ? 'descend' : null,
      showSorterTooltip: { title: 'Most recently active first' },
      render: (_, row) => {
        const a = activityOf(row.last_seen_at);
        return (
          <div className="ol-activity">
            <span className={`ol-dot ${a.tone}`} aria-hidden />
            <div className="ol-when">
              <span>{a.label}</span>
              <em>{row.last_seen_at ? ago(row.last_seen_at, enTr) : 'Never opened the website'}</em>
            </div>
          </div>
        );
      },
    },
    {
      title: 'Points',
      key: 'points',
      align: 'right',
      width: 96,
      render: (_, row) => {
        const p = pts[row.id];
        if (!p || (!p.balance && !p.pending && !p.invited && !p.earned)) return <span className="ol-none">—</span>;
        const n = (v: number) => v.toLocaleString('en-CA');
        return (
          <Tooltip title={[p.pending ? `${n(p.pending)} on hold` : '', p.earned ? `${n(p.earned)} earned in total` : '', `${p.invited} invited · ${p.learning} learning`].filter(Boolean).join(' · ')}>
            <div className="ol-when" style={{ textAlign: 'right' }}>
              <span style={{ fontWeight: 700, color: p.balance < 0 ? '#b42318' : 'var(--ol-ink)', fontVariantNumeric: 'tabular-nums' }}>
                {p.frozen && <StopOutlined style={{ color: '#b42318', marginRight: 4 }} />}{n(p.balance)}
              </span>
              <em>{p.invited ? `${p.learning}/${p.invited} friends` : p.pending ? `+${n(p.pending)} on hold` : 'no friend yet'}</em>
            </div>
          </Tooltip>
        );
      },
    },
    {
      title: 'Joined',
      key: 'joined',
      width: 124,
      sorter: true,
      sortDirections: ['descend', 'ascend'],
      sortOrder: sort === 'joined_desc' ? 'descend' : sort === 'joined_asc' ? 'ascend' : null,
      showSorterTooltip: { title: 'Sort by sign-up date' },
      render: (_, row) => (
        <div className="ol-when">
          <span>{fmtDate(row.created_at, L)}</span>
          <em>
            {row.signup_source === 'google' ? 'Google sign-up' : row.signup_source === 'email' ? 'Email sign-up' : ago(row.created_at, enTr)}
          </em>
        </div>
      ),
    },
    {
      title: <span className="sr-only">Actions</span>,
      key: 'go',
      align: 'right',
      width: 90,
      fixed: 'right',
      render: (_, row) => (
        <div className="ol-row-actions" onClick={e => e.stopPropagation()}>
          <Button size="small" onClick={() => setOpen(row.id)}>Manage</Button>
        </div>
      ),
    },
  ], [copyText, pts, sort]);

  const s = data?.stats;
  const kpiTiles: {
    key: string;
    label: string;
    value: number;
    sub: string;
    tone: string;
    icon: ReactNode;
    active: boolean;
    onClick: () => void;
  }[] = s ? [
    {
      key: 'learners',
      label: 'Website learners',
      value: s.learners,
      sub: `${fmtN(s.portal_people ?? 0)} more from schools & companies`,
      tone: 'indigo',
      icon: <UserOutlined />,
      active: filter === 'learners',
      onClick: () => pick(setFilter)(filter === 'learners' ? 'all' : 'learners'),
    },
    {
      key: 'active7d',
      label: 'Active this week',
      value: s.active_7d ?? 0,
      sub: `${fmtN(s.active_today ?? 0)} today · ${fmtN(s.active_30d ?? 0)} in 30 days`,
      tone: 'blue',
      icon: <FieldTimeOutlined />,
      active: activity === 'week',
      onClick: () => pick(setActivity)(activity === 'week' ? '' : 'week'),
    },
    {
      key: 'new',
      label: 'New learners (30 days)',
      value: s.new_month ?? s.new_week,
      sub: `${fmtN(s.new_week)} in the last 7 days`,
      tone: 'slate',
      icon: <RiseOutlined />,
      active: joined === 'month',
      onClick: () => pick(setJoined)(joined === 'month' ? '' : 'month'),
    },
    {
      key: 'paid',
      label: 'Paid plans',
      value: s.premium_people,
      sub: s.standard_people !== undefined
        ? `${fmtN(s.premium_tier_people ?? s.premium_people)} Premium · ${fmtN(s.standard_people)} Standard · ${fmtN(s.exam_people ?? 0)} Exam`
        : 'Standard, Exam & Premium',
      tone: 'green',
      icon: <CrownFilled />,
      active: filter === 'premium',
      onClick: () => pick(setFilter)(filter === 'premium' ? 'all' : 'premium'),
    },
    {
      key: 'requests',
      label: 'Open requests',
      value: s.open_requests,
      sub: s.open_requests > 0 ? 'Waiting for an answer' : 'All caught up',
      tone: s.open_requests > 0 ? 'amber' : 'slate',
      icon: <NotificationOutlined />,
      active: filter === 'requests',
      onClick: () => pick(setFilter)(filter === 'requests' ? 'all' : 'requests'),
    },
  ] : [];

  const tabs: { key: View; icon: ReactNode; label: string; count?: number | null; warn?: number }[] = [
    { key: 'people', icon: <TeamOutlined />, label: 'People', count: s ? (s.total_people ?? s.learners) : null, warn: s?.open_requests },
    { key: 'companies', icon: <BankOutlined />, label: 'Companies', count: orgs?.length ?? null },
    { key: 'payments', icon: <CreditCardOutlined />, label: 'Payments' },
    { key: 'certificates', icon: <SafetyCertificateOutlined />, label: 'Certificates' },
    { key: 'points', icon: <TrophyOutlined />, label: 'Points' },
    { key: 'insights', icon: <BarChartOutlined />, label: 'Insights' },
  ];

  const segment = (label: string, n?: number) => (
    <span className="ol-seg"><span>{label}</span>{n !== undefined && <b>{fmtN(n)}</b>}</span>
  );

  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#4f46e5', fontSize: 13, borderRadius: 8 } }}>
      <div className="ol">
        {/* ── Header ── */}
        <header className="ol-header">
          <div>
            <div className="ol-overline">Online courses</div>
            <h1 className="ol-title">Learners</h1>
            <p className="ol-subtitle">Everyone using the website academy: accounts, plans, payments, certificates and progress.</p>
            {mode && (
              <Link to="/app/online-courses/settings" className="ol-config-strip" title="Change in Configuration">
                <span className={`ol-config-pill ${mode.mode === 'free' ? 'is-green' : 'is-gold'}`}>
                  <i aria-hidden />{mode.mode === 'free' ? 'Courses free for everyone' : 'Paid courses live'}
                </span>
                <span className={`ol-config-pill ${mode.exam_sales_enabled ? 'is-teal' : 'is-slate'}`}>
                  <i aria-hidden />{mode.exam_sales_enabled ? 'Exam store open' : 'Exam store: demo requests only'}
                </span>
                <span className="ol-config-go"><SettingOutlined /> Configure</span>
              </Link>
            )}
          </div>
          <div className="ol-header-actions">
            <OnlineCoursesNav current="learners" />
            <Button icon={<ExportOutlined />} href="/learn/" target="_blank" rel="noopener noreferrer">
              {r.isMobile ? 'Academy' : 'Open Academy'}
            </Button>
          </div>
        </header>

        {/* ── Tabs ── */}
        <div className="ol-nav-bar">
          <div className="ol-nav-tabs" role="tablist" aria-label="Learners sections">
            {tabs.map(t => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={view === t.key}
                className={`ol-nav-tab${view === t.key ? ' is-active' : ''}`}
                onClick={() => setView(t.key)}
              >
                {t.icon}
                <span>{t.label}</span>
                {t.count != null && <span className="ol-nav-count">{fmtN(t.count)}</span>}
                {!!t.warn && <span className="ol-nav-count is-warn" title="Open access requests">{t.warn} req</span>}
              </button>
            ))}
          </div>
          {(view === 'people' || view === 'companies') && (
            <Button icon={<ReloadOutlined />} onClick={() => { void load(); void loadOrgs(); }}>Refresh</Button>
          )}
        </div>

        {view === 'people' && (
          <>
            {/* ── Insight band ── */}
            {s ? (
              <>
                <section className="ol-kpis is-five" aria-label="Learner figures">
                  {kpiTiles.map(tile => (
                    <button
                      key={tile.key}
                      type="button"
                      className={`ol-tile ol-k-${tile.tone}${tile.active ? ' is-active' : ''}`}
                      onClick={tile.onClick}
                      aria-pressed={tile.active}
                    >
                      <div className="ol-tile-top">
                        <span className="ol-tile-ic" aria-hidden>{tile.icon}</span>
                        <span className="ol-tile-go" aria-hidden>{tile.active ? 'Filtered' : 'Filter'} <ArrowRightOutlined /></span>
                      </div>
                      <div className="ol-tile-body">
                        <span className="ol-tile-label">{tile.label}</span>
                        <strong className="ol-tile-val">{fmtN(tile.value)}</strong>
                        <span className="ol-tile-sub">{tile.sub}</span>
                      </div>
                    </button>
                  ))}
                </section>
                <div className="ol-mix-row">
                  <PlanMix s={s} />
                  <ActivityMeters s={s} />
                </div>
              </>
            ) : (
              <div className="ol-panel" style={{ padding: 18 }}><Skeleton active paragraph={{ rows: 3 }} /></div>
            )}

            {/* ── People directory ── */}
            <section className="ol-panel" aria-label="People directory">
              <div className="ol-toolbar">
                <Segmented
                  value={filter}
                  onChange={v => pick(setFilter)(v as Filter)}
                  options={[
                    { label: segment('Everyone', s ? (s.total_people ?? s.learners) : undefined), value: 'all' },
                    { label: segment('Website learners', s?.learners), value: 'learners' },
                    { label: segment('Schools & companies', s?.portal_people), value: 'portal' },
                    { label: segment('Paid plans', s?.premium_people), value: 'premium' },
                    { label: segment('Requests', s && s.open_requests > 0 ? s.open_requests : undefined), value: 'requests' },
                  ]}
                />
                <div className="ol-toolbar-end">
                  <Input
                    allowClear
                    className="ol-search"
                    prefix={<SearchOutlined />}
                    placeholder="Search name, email, WhatsApp or company"
                    value={q}
                    onChange={e => setQ(e.target.value)}
                    aria-label="Search people"
                  />
                  <Tooltip title="Download the people on this page as a spreadsheet">
                    <Button icon={<DownloadOutlined />} onClick={exportCsv} disabled={!data?.rows?.length}>
                      {r.isMobile ? 'CSV' : 'Export'}
                    </Button>
                  </Tooltip>
                </div>
              </div>

              <div className="ol-filterbar">
                <span className="ol-filterbar-label"><FilterOutlined /> Filter</span>
                <Select prefix="Plan" value={tierFilter} className={`ol-filter-sel${tierFilter ? ' is-set' : ''}`} popupMatchSelectWidth={false}
                  onChange={v => pick(setTierFilter)(v as TierFilter)} options={PLAN_OPTIONS} aria-label="Plan" />
                <Select prefix="Level" value={levelFilter} className={`ol-filter-sel${levelFilter ? ' is-set' : ''}`} popupMatchSelectWidth={false}
                  onChange={v => pick(setLevelFilter)(v as LevelFilter)} options={LEVEL_OPTIONS} aria-label="French level" />
                <Select prefix="Activity" value={activity} className={`ol-filter-sel${activity ? ' is-set' : ''}`} popupMatchSelectWidth={false}
                  onChange={v => pick(setActivity)(v as ActivityFilter)} options={ACTIVITY_OPTIONS} aria-label="Activity" />
                <Select prefix="Joined" value={joined} className={`ol-filter-sel${joined ? ' is-set' : ''}`} popupMatchSelectWidth={false}
                  onChange={v => pick(setJoined)(v as JoinedFilter)} options={JOINED_OPTIONS} aria-label="Joined" />
                <Select prefix="Sign-up" value={sourceFilter} className={`ol-filter-sel${sourceFilter ? ' is-set' : ''}`} popupMatchSelectWidth={false}
                  onChange={v => pick(setSourceFilter)(v as SourceFilter)} options={SOURCE_OPTIONS} aria-label="Sign-up" />
                <Select prefix={<SortAscendingOutlined />} value={sort} className={`ol-sort-sel${sort !== 'recent' ? ' is-set' : ''}`} popupMatchSelectWidth={false}
                  onChange={v => pick(setSort)(v as SortKey)} options={SORT_OPTIONS} aria-label="Sort" />
              </div>

              <div className="ol-resultbar" aria-live="polite">
                <span className="ol-count">
                  {data ? `${fmtN(data.total)} ${data.total === 1 ? 'person' : 'people'}` : 'Loading…'}
                </span>
                {chips.map(c => (
                  <span key={c.key} className="ol-chip">
                    {c.label}
                    <button type="button" onClick={c.clear} aria-label={`Remove filter ${c.label}`}><CloseOutlined /></button>
                  </span>
                ))}
                {hasFilters && (
                  <button type="button" className="ol-chip-clear" onClick={resetFilters}>Clear all</button>
                )}
              </div>

              {r.isMobile ? (
                loading && !data ? (
                  <div style={{ padding: 16 }}><Skeleton active paragraph={{ rows: 6 }} /></div>
                ) : !data?.rows.length ? (
                  <div className="ol-empty">
                    <span className="ol-empty-ic"><UserOutlined /></span>
                    <strong>No matching people</strong>
                    <span>{hasFilters ? 'Try removing one of the filters.' : 'Website learners will appear here when they sign up.'}</span>
                    {hasFilters && <Button size="small" onClick={resetFilters}>Clear filters</Button>}
                  </div>
                ) : (
                  <div className="ol-cards">
                    {data.rows.map(row => {
                      const a = activityOf(row.last_seen_at);
                      return (
                        <div
                          key={row.id}
                          className={`ol-card${row.request_id ? ' is-request' : ''}`}
                          onClick={() => setOpen(row.id)}
                        >
                          <div className="ol-card-top">
                            <div className="ol-person">
                              <span className={`ol-avatar is-${row.role}`}>{initials(row.first_name, row.last_name, row.email)}</span>
                              <div className="ol-person-text">
                                <div className="ol-person-name">
                                  <span>{row.first_name} {row.last_name}</span>
                                  {row.french_level && <span className={`ol-level-pill ${levelTone(row.french_level)}`}>{levelText(row.french_level)}</span>}
                                </div>
                                <span style={{ fontSize: 12, color: 'var(--ol-muted)' }}>{row.email}</span>
                              </div>
                            </div>
                            <RightOutlined style={{ color: 'var(--ol-subtle)', fontSize: 12 }} />
                          </div>
                          <div className="ol-card-meta">
                            <AccessBadge row={row} />
                            <span className={`ol-role-pill is-${row.role}`}><i aria-hidden />{ROLE_LABEL[row.role] || row.role}</span>
                          </div>
                          <div className="ol-card-meta">
                            <span className="ol-activity">
                              <span className={`ol-dot ${a.tone}`} aria-hidden />
                              <span>{a.label}{row.last_seen_at ? ` · ${ago(row.last_seen_at, enTr)}` : ''}</span>
                            </span>
                            {row.request_id ? <span className="ol-req-pill">Asked {fmtDate(row.requested_at, L)}</span> : null}
                          </div>
                          {row.whatsapp && (
                            <div className="ol-card-meta">
                              <a
                                href={`https://wa.me/${row.whatsapp.replace(/\D/g, '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ol-wa-link"
                                onClick={e => e.stopPropagation()}
                              >
                                <WhatsAppOutlined /> {row.whatsapp}
                              </a>
                            </div>
                          )}
                        </div>
                      );
                    })}
                    {(data.total || 0) > limit && (
                      <div style={{ display: 'flex', justifyContent: 'center', padding: 12 }}>
                        <Button onClick={() => setLimit(n => n + 25)}>Show more</Button>
                      </div>
                    )}
                  </div>
                )
              ) : (
                <Table<Row>
                  className="ol-table"
                  rowKey="id"
                  columns={columns}
                  dataSource={data?.rows || []}
                  loading={loading}
                  sticky={{ offsetHeader: headerHeight(r.isMobile) }}
                  scroll={{ x: 1080 }}
                  onChange={(_p, _f, sorter, extra) => {
                    if (extra.action !== 'sort') return;
                    const one = Array.isArray(sorter) ? sorter[0] : sorter;
                    let next: SortKey = 'recent';
                    if (one?.order) {
                      if (one.columnKey === 'name') next = 'name_asc';
                      else if (one.columnKey === 'seen') next = 'seen_desc';
                      else if (one.columnKey === 'joined') next = one.order === 'ascend' ? 'joined_asc' : 'joined_desc';
                    }
                    pick(setSort)(next);
                  }}
                  onRow={row => ({
                    onClick: () => setOpen(row.id),
                    className: `ol-row${row.request_id ? ' is-request' : ''}${!row.is_active ? ' is-suspended' : ''}`,
                  })}
                  pagination={{
                    current: page,
                    pageSize: limit,
                    total: data?.total || 0,
                    showSizeChanger: true,
                    pageSizeOptions: ['25', '50', '100'],
                    showTotal: (total, [a, b]) => `${a}–${b} of ${fmtN(total)}`,
                    onChange: (nextPage, nextSize) => {
                      setPage(nextSize !== limit ? 1 : nextPage);
                      setLimit(nextSize);
                    },
                  }}
                  locale={{
                    emptyText: (
                      <div className="ol-empty">
                        <span className="ol-empty-ic"><UserOutlined /></span>
                        <strong>No people match these filters</strong>
                        <span>{hasFilters ? 'Remove a filter or clear them all to see everyone.' : 'Website sign-ups will show up here.'}</span>
                        {hasFilters && <Button size="small" onClick={resetFilters}>Clear filters</Button>}
                      </div>
                    ),
                  }}
                />
              )}
            </section>
          </>
        )}

        {view === 'companies' && <Companies orgs={orgs} reload={loadOrgs} isMobile={r.isMobile} />}
        {view === 'payments' && <BillingAdmin part="payments" learnMode={mode?.mode ?? null} />}
        {view === 'certificates' && <CertificatesAdmin part="records" />}
        {view === 'points' && <PointsAdmin scope="activity" />}
        {view === 'insights' && <LearnerInsights />}

        <PersonDrawer id={open} onClose={() => setOpen(null)} onChanged={() => void load()} isMobile={r.isMobile} />
      </div>
    </ConfigProvider>
  );
}

/** Plan license: Standard, Exam Simulator, or Premium, end date presets, optional AI credits, and reason. */
function GrantPremium({ onGrant, busy }: { onGrant: (tier: PlanTier, endsAt: string | null, reason: string, eeCredits?: number, eoCredits?: number) => void; busy: boolean }) {
  const [tier, setTier] = useState<PlanTier>('premium');
  const [end, setEnd] = useState<Dayjs | null>(dayjs().add(1, 'month'));
  const [noEnd, setNoEnd] = useState(false);
  const [reason, setReason] = useState('');
  const [eeCredits, setEeCredits] = useState<number>(30);
  const [eoCredits, setEoCredits] = useState<number>(30);

  const changeTier = (next: PlanTier) => {
    setTier(next);
    if (next === 'exam') { setEeCredits(15); setEoCredits(15); }
    else if (next === 'premium') { setEeCredits(30); setEoCredits(30); }
  };

  const pickDuration = (months: number) => {
    setNoEnd(false);
    setEnd(dayjs().add(months, 'month'));
  };

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <Segmented
        block
        value={tier}
        onChange={v => changeTier(v as PlanTier)}
        options={[
          { label: 'Standard', value: 'standard' },
          { label: 'Exam Only', value: 'exam' },
          { label: 'Premium', value: 'premium' },
        ]}
      />
      <div className="ol-presets">
        <button type="button" className="ol-preset-btn" onClick={() => pickDuration(1)}>+1 month</button>
        <button type="button" className="ol-preset-btn" onClick={() => pickDuration(6)}>+6 months</button>
        <button type="button" className="ol-preset-btn" onClick={() => pickDuration(12)}>+1 year</button>
        <button type="button" className="ol-preset-btn" onClick={() => setNoEnd(true)}>No end date</button>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        <DatePicker
          value={end}
          onChange={setEnd}
          disabled={noEnd}
          disabledDate={d => d.isBefore(dayjs().add(1, 'day'), 'day')}
          format="YYYY-MM-DD"
          style={{ flex: 1, minWidth: 160 }}
        />
        <Checkbox checked={noEnd} onChange={e => setNoEnd(e.target.checked)}>Lifetime / No end</Checkbox>
      </div>
      {(tier === 'exam' || tier === 'premium') && (
        <div className="ol-credit-pair">
          <InputNumber
            size="small"
            style={{ width: '100%' }}
            min={0}
            max={9999}
            precision={0}
            addonBefore={tier === 'premium' ? 'EE / mo' : 'EE credits'}
            value={eeCredits}
            onChange={v => setEeCredits(Math.max(0, Math.round(Number(v ?? 0))))}
          />
          <InputNumber
            size="small"
            style={{ width: '100%' }}
            min={0}
            max={9999}
            precision={0}
            addonBefore={tier === 'premium' ? 'EO / mo' : 'EO credits'}
            value={eoCredits}
            onChange={v => setEoCredits(Math.max(0, Math.round(Number(v ?? 0))))}
          />
        </div>
      )}
      <Input
        placeholder="Reason (e.g. paid by bank transfer, scholarship)"
        value={reason}
        onChange={e => setReason(e.target.value)}
        maxLength={300}
      />
      <Button
        type="primary"
        icon={<CrownFilled />}
        loading={busy}
        disabled={!noEnd && !end}
        onClick={() => onGrant(tier, noEnd ? null : end!.endOf('day').toISOString(), reason, eeCredits, eoCredits)}
      >
        Activate {tier === 'standard' ? 'Standard' : tier === 'exam' ? 'Exam Simulator' : 'Premium'}
      </Button>
    </div>
  );
}

/** Dedicated manual Exam Simulator Portal enablement & AI credit control (independent of course tier). */
function ExamAccessManager({
  detail,
  busy,
  onGrant,
  onRevoke,
}: {
  detail: Detail;
  busy: boolean;
  onGrant: (endsAt: string | null, creditMode: 'add' | 'set', eeCredits: number, eoCredits: number, reason: string) => void;
  onRevoke?: () => void;
}) {
  const initialEnd = detail.access.exam?.until ? dayjs(detail.access.exam.until) : dayjs().add(1, 'month');
  const [end, setEnd] = useState<Dayjs | null>(initialEnd.isAfter(dayjs()) ? initialEnd : dayjs().add(1, 'month'));
  const [noEnd, setNoEnd] = useState<boolean>(Boolean(detail.access.exam && !detail.access.exam.until));
  const [creditMode, setCreditMode] = useState<'add' | 'set'>('add');
  const [eeCredits, setEeCredits] = useState<number>(15);
  const [eoCredits, setEoCredits] = useState<number>(15);
  const [reason, setReason] = useState('');

  const pickDuration = (months: number) => {
    setNoEnd(false);
    setEnd(dayjs().add(months, 'month'));
  };

  const changeMode = (next: 'add' | 'set') => {
    setCreditMode(next);
    if (next === 'set') {
      setEeCredits(detail.ai_credits?.ee ?? 0);
      setEoCredits(detail.ai_credits?.eo ?? 0);
    } else {
      setEeCredits(15);
      setEoCredits(15);
    }
  };

  const examAccess = detail.access.exam;
  const viaPremium = examAccess?.tier === 'premium';
  const hasDirectExam = detail.licenses.some(l => l.active && l.tier === 'exam' && !l.via_company);

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        {viaPremium ? (
          <span className="ol-access-pill is-premium">
            <CrownFilled /> Included via Premium
          </span>
        ) : examAccess ? (
          <span className="ol-access-pill is-exam">
            <ExperimentOutlined /> Portal Active
          </span>
        ) : (
          <span className="ol-access-pill is-off">Portal Not Enabled</span>
        )}
        <span style={{ fontSize: 12, color: 'var(--ol-muted)' }}>
          {examAccess
            ? (examAccess.until ? `Until ${fmtDate(examAccess.until, L)}` : 'No end date')
            : 'No active Exam Simulator pass'}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, padding: '8px 10px', borderRadius: 8, background: 'var(--ol-bg-soft, #f8fafc)', border: '1px solid var(--ol-line-soft)' }}>
        <span style={{ fontSize: 12, color: 'var(--ol-muted)' }}>Current AI balance</span>
        <strong style={{ fontSize: 12.5, color: 'var(--ol-ink)' }}>
          {detail.ai_credits?.ee ?? 0} EE · {detail.ai_credits?.eo ?? 0} EO
        </strong>
      </div>

      <div className="ol-presets">
        <button type="button" className="ol-preset-btn" onClick={() => pickDuration(1)}>+1 month</button>
        <button type="button" className="ol-preset-btn" onClick={() => pickDuration(3)}>+3 months</button>
        <button type="button" className="ol-preset-btn" onClick={() => pickDuration(6)}>+6 months</button>
        <button type="button" className="ol-preset-btn" onClick={() => pickDuration(12)}>+1 year</button>
        <button type="button" className="ol-preset-btn" onClick={() => setNoEnd(true)}>No end date</button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        <DatePicker
          value={end}
          onChange={setEnd}
          disabled={noEnd}
          disabledDate={d => d.isBefore(dayjs().add(1, 'day'), 'day')}
          format="YYYY-MM-DD"
          style={{ flex: 1, minWidth: 160 }}
        />
        <Checkbox checked={noEnd} onChange={e => setNoEnd(e.target.checked)}>Lifetime / No end</Checkbox>
      </div>

      <Segmented
        block
        value={creditMode}
        onChange={v => changeMode(v as 'add' | 'set')}
        options={[
          { label: 'Add EE / EO credits', value: 'add' },
          { label: 'Set exact balance', value: 'set' },
        ]}
      />

      <div className="ol-credit-pair">
        <InputNumber
          size="small"
          style={{ width: '100%' }}
          min={0}
          max={9999}
          precision={0}
          addonBefore={creditMode === 'set' ? 'EE total' : '+EE'}
          value={eeCredits}
          onChange={v => setEeCredits(Math.max(0, Math.round(Number(v ?? 0))))}
        />
        <InputNumber
          size="small"
          style={{ width: '100%' }}
          min={0}
          max={9999}
          precision={0}
          addonBefore={creditMode === 'set' ? 'EO total' : '+EO'}
          value={eoCredits}
          onChange={v => setEoCredits(Math.max(0, Math.round(Number(v ?? 0))))}
        />
      </div>

      <Input
        placeholder="Note (e.g. Manual exam access, bonus credits)"
        value={reason}
        onChange={e => setReason(e.target.value)}
        maxLength={300}
      />

      <Button
        type="primary"
        icon={<ExperimentOutlined />}
        loading={busy}
        disabled={!noEnd && !end}
        style={{ background: '#0f766e', borderColor: '#0f766e' }}
        onClick={() => onGrant(noEnd ? null : end!.endOf('day').toISOString(), creditMode, eeCredits, eoCredits, reason)}
      >
        {examAccess ? 'Update Exam Portal & Credits' : 'Enable Exam Portal & Grant Credits'}
      </Button>

      {hasDirectExam && onRevoke && (
        <Popconfirm
          title="Disable standalone Exam Simulator access?"
          description="Ends their manual/exam-only pass right now. Any Standard or Premium courses stay untouched."
          okText="Disable Exam Access"
          okButtonProps={{ danger: true }}
          onConfirm={onRevoke}
        >
          <Button danger block icon={<StopOutlined />} disabled={busy}>
            Revoke standalone Exam Portal access
          </Button>
        </Popconfirm>
      )}
    </div>
  );
}

/** What a free trial gives, with the button to end it. */
function TrialLine({ trial, beside, busy, onEnd }: { trial: NonNullable<Detail['access']['trial']>; beside: boolean; busy: boolean; onEnd: () => void }) {
  const credits = [trial.ee && `${trial.ee} writing`, trial.eo && `${trial.eo} speaking`].filter(Boolean).join(' and ');
  const parts = ['every course', seriesText(trial), credits && `${credits} AI credits`].filter(Boolean).join(', ');
  const running = trial.state === 'running';
  return (
    <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--ol-line-soft)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, fontSize: 12.5, color: 'var(--ol-text)' }}>
      <span style={{ minWidth: 0 }}>
        {running ? 'Free trial' : 'Free trial, ended'}: <strong>{trial.days} day{trial.days === 1 ? '' : 's'}</strong>, {parts}
        <span style={{ display: 'block', color: 'var(--ol-muted)' }}>
          {fmtDate(trial.starts_at, L)} to {fmtDate(trial.until, L)}{running && beside ? '. It runs beside the plan.' : ''}
        </span>
      </span>
      {running && (
        <Popconfirm title="End this free trial now?" description="What it opened closes at once and the unused AI credits are taken back. They are not emailed." okText="End the trial" onConfirm={onEnd}>
          <Button size="small" disabled={busy}>End the trial</Button>
        </Popconfirm>
      )}
    </div>
  );
}

function PersonDrawer({ id, onClose, onChanged, isMobile }: { id: number | null; onClose: () => void; onChanged: () => void; isMobile: boolean }) {
  const { apiCall } = useAuth();
  const { message } = App.useApp();
  const [d, setD] = useState<Detail | null>(null);
  const [busy, setBusy] = useState(false);
  const [pts, setPts] = useState<PeopleSummary[string] | null>(null);
  const [ptsOpen, setPtsOpen] = useState<number | null>(null);

  const load = useCallback(async () => {
    if (!id) return;
    setD(null);
    try {
      setD(await call<Detail>(apiCall, `/admin/learners/${id}`));
    } catch (e) {
      message.error((e as Error).message);
    }
  }, [id, apiCall, message]);
  useEffect(() => { void load(); }, [load]);

  const loadPoints = useCallback(() => {
    if (!id) return;
    call<{ people: PeopleSummary }>(apiCall, `/admin/learn-points/summary?ids=${id}`)
      .then(r => setPts(r.people?.[id] ?? null))
      .catch(() => setPts(null));
  }, [id, apiCall]);
  useEffect(() => { setPts(null); loadPoints(); }, [loadPoints]);

  const act = async (fn: () => Promise<unknown>, done: string) => {
    setBusy(true);
    try {
      await fn();
      message.success(done);
      await load();
      onChanged();
    } catch (e) {
      message.error((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const u = d?.user;
  const openRequest = d?.requests.find(r => r.status === 'open');
  const portal = u && u.role !== 'learner';
  const trial = d?.access.trial ?? null;
  const copyEmail = async (email: string) => {
    try { await navigator.clipboard.writeText(email); message.success('Email copied'); } catch { message.error('Clipboard unavailable'); }
  };

  return (
    <Drawer
      open={!!id}
      onClose={onClose}
      width={isMobile ? '100%' : 520}
      closable={false}
      title={null}
      rootClassName="ol-drawer"
      destroyOnHidden
    >
      {!d || !u ? (
        <div style={{ padding: 24 }}><Skeleton active avatar paragraph={{ rows: 8 }} /></div>
      ) : (
        <div className="ol-detail">
          <div className={`ol-dh is-${u.role}`}>
            <button type="button" className="ol-dclose" onClick={onClose} aria-label="Close">
              <CloseOutlined />
            </button>
            <span className={`ol-avatar is-lg is-${u.role}`} aria-hidden>{initials(u.first_name, u.last_name, u.email)}</span>
            <h3>{u.first_name} {u.last_name}</h3>
            <p>{u.email}</p>
            <div className="ol-dh-badges">
              <span className={`ol-role-pill is-${u.role}`}><i aria-hidden />{ROLE_LABEL[u.role] || u.role}</span>
              {u.email_verified ? <Tag color="green">Verified</Tag> : <Tag>Unverified</Tag>}
              {u.google_linked && <Tag icon={<GoogleOutlined />}>Google</Tag>}
              {!u.is_active && <Tag color="red">Suspended</Tag>}
            </div>
            <div className="ol-dh-actions">
              <button type="button" className="ol-chip-btn" onClick={() => void copyEmail(u.email)}>
                <CopyOutlined /> Copy email
              </button>
              <a className="ol-chip-btn" href={`mailto:${u.email}`}>
                <MailOutlined /> Email
              </a>
              {u.whatsapp && (
                <a
                  className="ol-chip-btn is-wa"
                  href={`https://wa.me/${u.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppOutlined /> {u.whatsapp}
                </a>
              )}
            </div>
          </div>

          <div className="ol-dbody">
            <div className="ol-meta-grid">
              <div className="ol-meta-box">
                <span>French level</span>
                <strong>{u.french_level ? levelText(u.french_level) : 'Not set'}</strong>
              </div>
              <div className="ol-meta-box">
                <span>Joined</span>
                <strong>{fmtDate(u.created_at, L)}</strong>
              </div>
              <div className="ol-meta-box">
                <span>Signed-in devices</span>
                <strong>{d.devices} active device{d.devices === 1 ? '' : 's'}</strong>
              </div>
              <div className="ol-meta-box">
                <span>30-day activity</span>
                <strong>{d.lessons_opened_30d} protected loads</strong>
              </div>
            </div>

            {u.goal && (
              <div className="ol-dcard">
                <h4>Goal, in the learner’s words</h4>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: 'var(--ol-text)', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{u.goal}</p>
              </div>
            )}

            {(u.country || u.lang || u.organization) && (
              <div className="ol-dcard">
                <h4>Profile context</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: 12.5, color: 'var(--ol-text)' }}>
                  {u.organization && <span><BankOutlined /> Company: <strong>{u.organization.name}</strong></span>}
                  {u.country && <span><GlobalOutlined /> {u.country}</span>}
                  {u.lang && <span>Interface: <strong>{u.lang.toUpperCase()}</strong></span>}
                  <span>Daily French lesson email: <strong>{u.marketing_opt_in ? 'Opted in' : 'No'}</strong></span>
                </div>
              </div>
            )}

            <div className="ol-dcard">
              <h4>Current website &amp; exam access</h4>
              {d.access.plan === 'trial' && d.access.trial ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                  <span className="ol-access-pill is-trial">Free trial</span>
                  <span style={{ fontSize: 12.5, color: 'var(--ol-muted)' }}>Until {fmtDate(d.access.trial.until, L)}, then a free account</span>
                </div>
              ) : d.access.level === 'premium' ? (() => {
                const combined = !!d.access.combined;
                const isStd = !combined && (d.access.plan || d.access.premium?.tier) === 'standard';
                const afterName = d.access.after === 'exam' ? 'Exam Simulator' : d.access.after === 'standard' ? 'Standard' : d.access.after === 'premium' ? 'Premium (courses)' : 'Free';
                return (
                  <div style={{ display: 'grid', gap: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                      <span className={`ol-access-pill ${isStd ? 'is-standard' : 'is-premium'}`}>
                        {!isStd && <CrownFilled />}
                        {isStd ? 'Standard Plan' : 'Premium Plan'}
                      </span>
                      <span style={{ fontSize: 12.5, color: 'var(--ol-muted)' }}>
                        {combined ? 'Courses: ' : ''}
                        {d.access.premium?.until ? `${combined ? 'active' : 'Active'} until ${fmtDate(d.access.premium.until, L)}` : (combined ? 'no end date' : 'No end date')}
                        {d.access.premium?.via === 'company' ? ' (via company)' : ''}
                      </span>
                    </div>
                    {combined && (
                      <p style={{ margin: 0, fontSize: 12.5, color: 'var(--ol-muted)' }}>
                        Premium because the learner holds the courses and a separate Exam Simulator plan.
                        {d.access.plan_until && d.access.after ? ` From ${fmtDate(d.access.plan_until, L)} the plan is ${afterName}.` : ''}
                      </p>
                    )}
                    {(isStd || combined) && d.access.exam && (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                        <span className="ol-access-pill is-exam">Exam Simulator Portal</span>
                        <span style={{ fontSize: 12.5, color: 'var(--ol-muted)' }}>
                          {d.access.exam.until ? `Active until ${fmtDate(d.access.exam.until, L)}` : 'No end date'}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })() : d.access.exam ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                  <span className="ol-access-pill is-exam">Exam Simulator Only</span>
                  <span style={{ fontSize: 12.5, color: 'var(--ol-muted)' }}>
                    {d.access.exam.until ? `Exam Portal until ${fmtDate(d.access.exam.until, L)} (Courses remain free tier)` : 'No end date'}
                  </span>
                </div>
              ) : d.access.website ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                  <span className="ol-access-pill is-free">Free account</span>
                  <span style={{ fontSize: 12.5, color: 'var(--ol-muted)' }}>Starter Module 1 access across A1–C2 paths</span>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                  <span className="ol-access-pill is-off">Website off</span>
                  <span style={{ fontSize: 12.5, color: 'var(--ol-muted)' }}>Student / company portal only</span>
                </div>
              )}

              {(d.ai_credits || d.credit_schedule) && (
                <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--ol-line-soft)', display: 'flex', flexWrap: 'wrap', gap: 10, fontSize: 12, color: 'var(--ol-text)' }}>
                  {d.ai_credits && <span>AI credits: <strong>{d.ai_credits.ee} EE</strong> · <strong>{d.ai_credits.eo} EO</strong></span>}
                  {d.credit_schedule?.next_renewal_at && (
                    <span style={{ color: '#0e7490' }}>
                      Next refill ({d.credit_schedule.cycles_granted}/{d.credit_schedule.total_cycles}): {fmtDate(d.credit_schedule.next_renewal_at, L)}
                    </span>
                  )}
                </div>
              )}

              {trial && <TrialLine trial={trial} busy={busy} beside={d.access.plan !== 'trial'} onEnd={() => void act(() => call(apiCall, `/admin/learners/${u.id}/trial/end`, 'POST', { reason: 'Ended by an administrator' }), 'Free trial ended')} />}

              {(d.exam_series?.length ?? 0) > 0 && (
                <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--ol-line-soft)', display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12.5, color: 'var(--ol-text)' }}>
                  {d.exam_series!.map(s => (
                    <div key={s.gift_id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                      <span style={{ minWidth: 0 }}>
                        Exam series offered: <strong>{seriesText(s)}</strong>
                        <span style={{ display: 'block', color: 'var(--ol-muted)' }}>{s.name}, until {fmtDate(s.ends_at, L)}</span>
                      </span>
                      <Popconfirm title="Close these series now?" description="The results stay saved." okText="Close the series"
                        onConfirm={() => void act(() => call(apiCall, `/admin/offers/gifts/${s.gift_id}/people/${u.id}/end-series`, 'POST', {}), 'Series closed')}>
                        <Button size="small" disabled={busy}>Close</Button>
                      </Popconfirm>
                    </div>
                  ))}
                </div>
              )}

              {openRequest && (
                <div className="ol-req-box">
                  <strong>Requested access on {fmtDate(openRequest.created_at, L)}</strong>
                  {openRequest.message && <p>“{openRequest.message}”</p>}
                  <Button
                    size="small"
                    style={{ marginTop: 8 }}
                    disabled={busy}
                    onClick={() => void act(() => call(apiCall, `/admin/learners/requests/${openRequest.id}/dismiss`, 'POST', {}), 'Request dismissed')}
                  >
                    Dismiss request
                  </Button>
                </div>
              )}
            </div>

            {d.student && (u.role === 'learner' || u.role === 'student') && (() => {
              const st = d.student;
              const first = u.first_name || 'This person';
              const since = st.became_student_at ? `Student since ${fmtDate(st.became_student_at, L)}${st.became_student_by ? ` · turned on by ${st.became_student_by}` : ''}.` : '';
              const why = !st.ready ? 'Available after the database update 051.'
                : u.organization ? 'A company account is managed by its company.'
                : st.is_student && !st.became_student_at ? 'Created as a student by the school: change the role from Users.'
                : '';
              return (
                <div className="ol-dcard">
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                    <div style={{ minWidth: 0 }}>
                      <h4 style={{ margin: 0 }}><TeamOutlined style={{ color: '#047857' }} /> Student access</h4>
                      <p style={{ margin: '4px 0 0', fontSize: 12.5, lineHeight: 1.5, color: 'var(--ol-muted)' }}>
                        {st.is_student
                          ? (since || 'Student of the school: classes, meetings and homework in the student platform.')
                          : 'Website learner. Turn this on when they join the school as a student: same account, plus the student platform (classes, meetings, homework).'}
                      </p>
                    </div>
                    {st.can_switch && (
                      <Popconfirm
                        title={st.is_student ? `Make ${first} a website learner again?` : `Give ${first} student access?`}
                        description={
                          <div style={{ maxWidth: 340, fontSize: 12.5, lineHeight: 1.5 }}>
                            {st.is_student
                              ? <>The student platform closes for them at once (they are signed out of it). Their courses and plan stay.{st.batches > 0 ? ` They are in ${st.batches} class${st.batches === 1 ? '' : 'es'} and lose access to ${st.batches === 1 ? 'it' : 'them'}.` : ''}</>
                              : <>Same account, now also a student: the student platform opens for them, and their courses and plan stay. They receive an email.{!st.has_password ? ' They signed up with Google only: the email tells them to create a password with “Forgot password?”, needed for the student platform.' : ''}</>}
                          </div>
                        }
                        okText={st.is_student ? 'Make learner' : 'Give student access'}
                        okButtonProps={{ danger: st.is_student }}
                        onConfirm={() => void act(
                          () => call(apiCall, `/admin/learners/${u.id}/student`, 'PUT', { student: !st.is_student }),
                          st.is_student ? 'Back to website learner' : `${first} is now a student · email sent`,
                        )}
                      >
                        <Switch checked={st.is_student} loading={busy} aria-label="Student access" />
                      </Popconfirm>
                    )}
                  </div>
                  {why && <p style={{ margin: '8px 0 0', fontSize: 12, color: 'var(--ol-subtle)' }}>{why}</p>}
                  {st.is_student && !st.has_password && (
                    <p style={{ margin: '8px 0 0', padding: '7px 10px', borderRadius: 8, background: '#fffbeb', color: '#92400e', fontSize: 12, lineHeight: 1.5 }}>
                      Google sign-in only: they need a password to open the student platform (“Forgot password?” on the sign-in page).
                    </p>
                  )}
                </div>
              );
            })()}

            <div className="ol-dcard">
              <h4>Manual Exam Simulator Portal &amp; AI Credits</h4>
              <p style={{ color: 'var(--ol-muted)', fontSize: 12.5, margin: '0 0 10px' }}>
                Grant or update Exam Simulator Portal access and EE/EO AI credits without altering a Standard course subscription.
              </p>
              <ExamAccessManager
                key={`exam-${u.id}-${d.access.exam?.until ?? 'none'}-${d.ai_credits?.ee ?? 0}-${d.ai_credits?.eo ?? 0}`}
                detail={d}
                busy={busy}
                onGrant={(endsAt, creditMode, eeCredits, eoCredits, reason) =>
                  void act(
                    () => call(apiCall, `/admin/learners/${u.id}/exam-access`, 'POST', {
                      ends_at: endsAt,
                      credit_mode: creditMode,
                      ee_credits: eeCredits,
                      eo_credits: eoCredits,
                      reason,
                    }),
                    'Exam Simulator Portal & credits updated',
                  )
                }
                onRevoke={() =>
                  void act(
                    () => call(apiCall, `/admin/learners/${u.id}/exam-access/revoke`, 'POST', {
                      reason: 'Exam access revoked by administrator',
                    }),
                    'Standalone Exam Portal access revoked',
                  )
                }
              />
            </div>

            <div className="ol-dcard">
              <h4>Activate or change plan license</h4>
              <GrantPremium
                busy={busy}
                onGrant={(tier, endsAt, reason, eeCredits, eoCredits) =>
                  void act(
                    () => call(apiCall, `/admin/learners/${u.id}/premium`, 'POST', {
                      tier, ends_at: endsAt, reason,
                      ...(tier === 'exam' || tier === 'premium' ? { ee_credits: eeCredits, eo_credits: eoCredits } : {}),
                    }),
                    `${tier === 'standard' ? 'Standard' : tier === 'exam' ? 'Exam Simulator' : 'Premium'} activated`,
                  )
                }
              />
              {d.licenses.some(l => l.active && !l.via_company) && (
                <Popconfirm
                  title="End this person’s active plan now?"
                  okText="End Plan"
                  okButtonProps={{ danger: true }}
                  onConfirm={() => void act(() => call(apiCall, `/admin/learners/${u.id}/premium/revoke`, 'POST', { reason: 'Ended by an administrator' }), 'Plan ended')}
                >
                  <Button danger block style={{ marginTop: 10 }} icon={<StopOutlined />} disabled={busy}>
                    End active plan now
                  </Button>
                </Popconfirm>
              )}
            </div>

            {portal && (
              <div className="ol-dcard">
                <h4>Portal website access</h4>
                <p style={{ color: 'var(--ol-muted)', fontSize: 12.5, margin: '0 0 10px' }}>
                  Controls whether this student or company account can also sign in on the website.{u.organization ? ` Company default: “${u.organization.learn_access}”.` : ''}
                </p>
                <Select
                  value={u.learn_access}
                  style={{ width: '100%' }}
                  disabled={busy}
                  onChange={v => void act(() => call(apiCall, `/admin/learners/${u.id}/website`, 'PUT', { learn_access: v }), 'Website access saved')}
                  options={[
                    { value: 'off', label: 'Off (portal only)' },
                    { value: 'free', label: 'Free website account (Module 1 starter paths)' },
                  ]}
                />
              </div>
            )}

            {u.role === 'learner' && (
              <div className="ol-dcard ol-points-card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                  <h4 style={{ margin: 0 }}><TrophyOutlined style={{ color: '#b7791f' }} /> Points &amp; invitations</h4>
                  <Button size="small" onClick={() => setPtsOpen(u.id)}>Open points</Button>
                </div>
                {pts ? (
                  <div className="ol-meta-grid" style={{ marginTop: 10 }}>
                    <div className="ol-meta-box"><span>Balance</span><strong style={{ color: pts.balance < 0 ? '#b42318' : undefined }}>{pts.balance.toLocaleString('en-CA')} pts{pts.frozen ? ' · frozen' : ''}</strong></div>
                    <div className="ol-meta-box"><span>On hold</span><strong>{pts.pending.toLocaleString('en-CA')} pts</strong></div>
                    <div className="ol-meta-box"><span>Friends invited</span><strong>{pts.invited}</strong></div>
                    <div className="ol-meta-box"><span>Friends learning</span><strong>{pts.learning}</strong></div>
                  </div>
                ) : <p style={{ margin: '8px 0 0', color: 'var(--ol-subtle)' }}>Loading…</p>}
              </div>
            )}

            {u.role === 'learner' && (
              <div className="ol-dcard" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div>
                  <h4 style={{ margin: 0 }}>Account status</h4>
                  <span style={{ fontSize: 12.5, color: 'var(--ol-muted)' }}>
                    {u.is_active ? 'Account active and allowed to sign in.' : 'Account is currently suspended.'}
                  </span>
                </div>
                <Popconfirm
                  title={u.is_active ? 'Suspend this account? They are signed out at once.' : 'Restore this account?'}
                  onConfirm={() => void act(() => call(apiCall, `/admin/learners/${u.id}/active`, 'PUT', { is_active: !u.is_active }), u.is_active ? 'Account suspended' : 'Account restored')}
                >
                  <Button danger={u.is_active} disabled={busy}>{u.is_active ? 'Suspend' : 'Restore'}</Button>
                </Popconfirm>
              </div>
            )}

            <div className="ol-dcard">
              <h4>Activity history</h4>
              {d.history.length === 0 ? (
                <p style={{ color: 'var(--ol-subtle)', margin: 0 }}>No events recorded yet.</p>
              ) : (
                <Timeline
                  items={d.history.map((h, idx) => ({
                    key: `${h.action}-${h.created_at}-${idx}`,
                    children: (
                      <div>
                        <strong style={{ color: 'var(--ol-ink)' }}>{historyLabel(h)}</strong>
                        <span style={{ color: 'var(--ol-muted)' }}> · {fmtDate(h.created_at, L)}{h.actor_name ? ` · by ${h.actor_name}` : ''}</span>
                        {h.detail?.reason ? <div style={{ color: 'var(--ol-muted)', fontSize: 12 }}>{String(h.detail.reason)}</div> : null}
                        {h.detail?.ends_at !== undefined && h.action === 'premium_granted' && (
                          <div style={{ color: 'var(--ol-subtle)', fontSize: 12 }}>
                            {h.detail.ends_at ? `Until ${fmtDate(String(h.detail.ends_at), L)}` : 'No end date'}
                          </div>
                        )}
                      </div>
                    ),
                  }))}
                />
              )}
            </div>
          </div>
        </div>
      )}
      <PointsLearnerDrawer userId={ptsOpen} onClose={() => { setPtsOpen(null); loadPoints(); }} isMobile={isMobile} onSelect={setPtsOpen} />
    </Drawer>
  );
}

function Companies({ orgs, reload, isMobile }: { orgs: Org[] | null; reload: () => void; isMobile: boolean }) {
  const { apiCall } = useAuth();
  const { message, modal } = App.useApp();
  const [search, setSearch] = useState('');
  const [accessFilter, setAccessFilter] = useState<OrgAccessFilter>('all');

  const filteredOrgs = useMemo(() => {
    if (!orgs) return [];
    const term = search.trim().toLowerCase();
    return orgs.filter(o => {
      if (term && !o.name.toLowerCase().includes(term)) return false;
      if (accessFilter === 'paid' && !o.premium) return false;
      if (accessFilter === 'free' && (o.premium || o.learn_access !== 'free')) return false;
      if (accessFilter === 'off' && (o.premium || o.learn_access !== 'off')) return false;
      return true;
    });
  }, [orgs, search, accessFilter]);

  if (!orgs) {
    return (
      <section className="ol-panel" style={{ padding: 20 }}>
        <Skeleton active paragraph={{ rows: 5 }} />
      </section>
    );
  }

  const save = async (fn: () => Promise<unknown>, done: string) => {
    try { await fn(); message.success(done); reload(); } catch (e) { message.error((e as Error).message); }
  };

  const grant = (o: Org) => {
    let tier: PlanTier = o.premium_tier === 'standard' ? 'standard' : 'premium';
    let endsAt: string | null = dayjs().add(1, 'year').endOf('day').toISOString();
    let reason = '';
    modal.confirm({
      title: `Plan access for all learners of ${o.name}`,
      icon: <CrownFilled style={{ color: '#b45309' }} />,
      width: 480,
      className: 'ol-modal',
      content: (
        <div style={{ display: 'grid', gap: 10, marginTop: 12 }}>
          <div>
            <div className="ol-param-label">Plan Tier</div>
            <Select
              defaultValue={tier}
              style={{ width: '100%' }}
              onChange={v => { tier = v as PlanTier; }}
              options={[
                { value: 'standard', label: 'Standard (All courses & labs only)' },
                { value: 'premium', label: 'Premium (Courses + Exam Simulator & AI)' },
              ]}
            />
          </div>
          <div>
            <div className="ol-param-label">End date (leave empty for no expiry)</div>
            <DatePicker
              defaultValue={dayjs().add(1, 'year')}
              format="YYYY-MM-DD"
              style={{ width: '100%' }}
              disabledDate={d => d.isBefore(dayjs().add(1, 'day'), 'day')}
              onChange={d => { endsAt = d ? d.endOf('day').toISOString() : null; }}
            />
          </div>
          <div>
            <div className="ol-param-label">Note / Reason</div>
            <Input placeholder="e.g. Annual company package" onChange={e => { reason = e.target.value; }} maxLength={300} />
          </div>
        </div>
      ),
      okText: 'Activate Plan',
      onOk: () => save(() => call(apiCall, `/admin/learners/organizations/${o.id}/premium`, 'POST', { tier, ends_at: endsAt, reason }), 'Plan activated for the company'),
    });
  };

  return (
    <section className="ol-panel" aria-label="Companies directory">
      <div className="ol-toolbar">
        <Segmented
          value={accessFilter}
          onChange={v => setAccessFilter(v as OrgAccessFilter)}
          options={[
            { label: `All (${orgs.length})`, value: 'all' },
            { label: 'Paid plans', value: 'paid' },
            { label: 'Free access', value: 'free' },
            { label: 'Website off', value: 'off' },
          ]}
        />
        <Input
          allowClear
          className="ol-search"
          prefix={<SearchOutlined />}
          placeholder="Search company name"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <Table<Org>
        className="ol-table"
        rowKey="id"
        dataSource={filteredOrgs}
        pagination={false}
        sticky={{ offsetHeader: headerHeight(isMobile) }}
        scroll={{ x: 760 }}
        locale={{
          emptyText: (
            <div className="ol-empty">
              <span className="ol-empty-ic"><BankOutlined /></span>
              <strong>No matching companies</strong>
              <span>Try clearing your search or filter.</span>
            </div>
          ),
        }}
        columns={[
          {
            title: 'Company',
            key: 'name',
            render: (_, o) => (
              <div className="ol-person">
                <span className="ol-avatar is-org_admin" aria-hidden>{initials(o.name, '', o.name)}</span>
                <div className="ol-person-text">
                  <div className="ol-person-name">
                    <span>{o.name}</span>
                    {o.status === 'suspended' && <Tag color="red" style={{ margin: 0 }}>Suspended</Tag>}
                  </div>
                  <div className="ol-person-sub">
                    <span>{o.accounts} {o.accounts === 1 ? 'account' : 'accounts'}</span>
                  </div>
                </div>
              </div>
            ),
          },
          {
            title: 'Website access (all learners)',
            key: 'access',
            render: (_, o) => (
              <Select
                value={o.learn_access}
                style={{ width: 210 }}
                onChange={v => void save(() => call(apiCall, `/admin/learners/organizations/${o.id}/website`, 'PUT', { learn_access: v }), 'Website access saved')}
                options={[
                  { value: 'off', label: 'Off (portal only)' },
                  { value: 'free', label: 'Free website account' },
                ]}
              />
            ),
          },
          {
            title: 'Company plan',
            key: 'premium',
            render: (_, o) => o.premium ? (
              <div className="ol-access-cell">
                <span className={`ol-access-pill ${o.premium_tier === 'standard' ? 'is-standard' : 'is-premium'}`}>
                  {o.premium_tier !== 'standard' && <CrownFilled aria-hidden />}
                  {o.premium_tier === 'standard' ? 'Standard' : 'Premium'}
                </span>
                <span className="ol-access-sub">{o.premium_until ? `Until ${fmtDate(o.premium_until, L)}` : 'No end date'}</span>
              </div>
            ) : (
              <span className="ol-access-pill is-off">No company plan</span>
            ),
          },
          {
            title: '',
            key: 'go',
            align: 'right',
            render: (_, o) => (
              <span className="ol-row-actions">
                <Button size="small" onClick={() => grant(o)} icon={<CrownFilled />}>
                  {o.premium ? 'Change plan' : 'Activate plan'}
                </Button>
                {o.premium && (
                  <Popconfirm
                    title={`End company plan for ${o.name}?`}
                    okButtonProps={{ danger: true }}
                    onConfirm={() => void save(() => call(apiCall, `/admin/learners/organizations/${o.id}/premium/revoke`, 'POST', { reason: 'Ended by an administrator' }), 'Company plan ended')}
                  >
                    <Button size="small" danger>End</Button>
                  </Popconfirm>
                )}
              </span>
            ),
          },
        ]}
      />
    </section>
  );
}
