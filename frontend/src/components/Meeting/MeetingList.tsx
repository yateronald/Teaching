import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button, ConfigProvider, DatePicker, Form, Input, Modal, Radio, Segmented, Select, Skeleton, Tag, Tooltip, message } from 'antd';
import dayjs from 'dayjs';
import {
  CalendarOutlined, CheckCircleOutlined, ClockCircleOutlined, DeleteOutlined, FieldTimeOutlined, GlobalOutlined, HistoryOutlined,
  LinkOutlined, LockOutlined, MailOutlined, PlusOutlined, TeamOutlined, UserOutlined, VideoCameraOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import MeetingRecordings from './MeetingRecordings';
import JoinWithId from './JoinWithId';
import MeetingShare from './MeetingShare';
import type { ShareableInvitee, ShareableMeeting } from './MeetingShare';
import { Ic, copyText } from './meetingUi';
import MeetingRequests from './MeetingRequests';
import { MeetingPeopleModal, PeoplePicker } from './MeetingPeople';
import { TOPIC_LABEL, roleWord, type MeetingRequest, type PickedPerson } from './meetingPeopleModel';
import useMeetingRequestAlerts from '../../hooks/useMeetingRequestAlerts';
import { acquireSocket, releaseSocket } from '../../utils/realtime';
import { detectBrowserTimezone, formatPlain, timezoneLabel } from '../../utils/timezone';
import './MeetingList.css';

const PAST_PAGE = 10;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface Meeting {
  id: number;
  room_name: string;
  code?: string;
  passcode?: string;
  my_role?: 'host' | 'admin' | 'teacher' | 'member' | 'guest';
  title: string;
  description: string | null;
  teacher_id: number;
  batch_id: number | null;
  status: 'scheduled' | 'waiting' | 'active' | 'ended';
  scheduled_start: string | null;
  scheduled_end: string | null;
  started_at: string | null;
  ended_at: string | null;
  is_locked: boolean;
  is_public?: boolean;
  require_approval?: boolean;
  meeting_kind?: 'class' | 'demo' | 'admin' | 'public';
  demo_requester_name?: string | null;
  invitees?: ShareableInvitee[];
  /** Learners and students added by name (administrators and the host see them). */
  participants?: { id: number; first_name: string; last_name: string; role: string }[];
  participant_count: number | string;
  is_currently_in_meeting?: boolean;
  teacher_first_name: string;
  teacher_last_name: string;
  batch_name: string | null;
  created_at: string;
}

interface Batch { id: number; name: string; }
interface HostOption { id: number; first_name: string; last_name: string; email: string; role: string; }
type Tab = 'upcoming' | 'active' | 'past' | 'recordings' | 'requests';

const ms = (iso?: string | null) => (iso ? new Date(iso).getTime() : NaN);
const minutesBetween = (a?: string | null, b?: string | null) => {
  const d = (ms(b) - ms(a)) / 60000;
  return Number.isFinite(d) ? Math.max(0, Math.round(d)) : null;
};
const durationText = (m: number | null) => (m === null ? '-' : m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`);
const spanText = (msLeft: number) => {
  const m = Math.max(1, Math.round(msLeft / 60000));
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} h${m % 60 ? ` ${m % 60} min` : ''}`;
  const d = Math.floor(h / 24);
  return `${d} d${h % 24 ? ` ${h % 24} h` : ''}`;
};
const RANK: Record<Meeting['status'], number> = { active: 0, waiting: 1, scheduled: 2, ended: 3 };

const MeetingList: React.FC = () => {
  const { apiCall, isTeacher, isAdmin, user } = useAuth();
  const navigate = useNavigate();
  const [msg, msgHolder] = message.useMessage();
  const [modal, modalHolder] = Modal.useModal();
  const tzLabel = timezoneLabel(user?.timezone);
  const browserTz = detectBrowserTimezone();
  const canManage = isTeacher || isAdmin;

  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [hosts, setHosts] = useState<HostOption[]>([]);
  const [kindFilter, setKindFilter] = useState<'all' | 'public' | 'class'>('all');
  const [createMode, setCreateMode] = useState<'public' | 'class'>(isAdmin ? 'public' : 'class');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('upcoming');
  const [pastLimit, setPastLimit] = useState(PAST_PAGE);
  const [now, setNow] = useState(() => Date.now());
  const [createOpen, setCreateOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const [share, setShare] = useState<{ meeting: ShareableMeeting; created?: boolean } | null>(null);
  const [creating, setCreating] = useState(false);
  const [form] = Form.useForm();
  const watchedTime = Form.useWatch('scheduled_time', form) as [dayjs.Dayjs, dayjs.Dayjs] | undefined;
  /** The learner's request being scheduled from the create window. */
  const [fromRequest, setFromRequest] = useState<MeetingRequest | null>(null);
  const [requestsKey, setRequestsKey] = useState(0);
  const [peopleFor, setPeopleFor] = useState<Meeting | null>(null);
  const asks = useMeetingRequestAlerts(isAdmin);

  const isHostOf = useCallback((m: Meeting) =>
    m.teacher_id === user?.id || (isAdmin && (!!m.is_public || (!!m.meeting_kind && m.meeting_kind !== 'class'))),
  [user?.id, isAdmin]);

  const fetchMeetings = useCallback(async () => {
    try {
      const resp = await apiCall('/meetings');
      if (!resp.ok) throw new Error(`The server answered ${resp.status}.`);
      setMeetings(await resp.json());
      setError(null);
    } catch (e: unknown) {
      setError(e instanceof Error && e.message ? e.message : 'Could not load meetings.');
    } finally {
      setLoading(false);
    }
  }, [apiCall]);

  const fetchBatches = useCallback(async () => {
    try {
      const resp = await apiCall('/batches');
      if (resp.ok) {
        const data = await resp.json();
        setBatches(Array.isArray(data) ? data : data.batches || []);
      }
    } catch { /* optional */ }
  }, [apiCall]);

  useEffect(() => { fetchMeetings(); }, [fetchMeetings]);
  useEffect(() => { if (canManage) fetchBatches(); }, [canManage, fetchBatches]);
  useEffect(() => {
    if (!isAdmin) return;
    Promise.all([
      apiCall('/users?limit=200').then(r => (r.ok ? r.json() : [])).catch(() => []),
      apiCall('/users/role/teachers').then(r => (r.ok ? r.json() : [])).catch(() => []),
    ]).then(([allUsers, teachers]) => {
      const list = Array.isArray(allUsers) ? allUsers : (allUsers?.users || allUsers?.data || []);
      const map = new Map<number, HostOption>();
      for (const u of [...list, ...(Array.isArray(teachers) ? teachers : [])]) {
        if (u && (u.role === 'admin' || u.role === 'teacher') && u.id) map.set(Number(u.id), u);
      }
      if (user?.id && !map.has(Number(user.id))) {
        map.set(Number(user.id), { id: Number(user.id), first_name: user.first_name, last_name: user.last_name, email: user.email, role: 'admin' });
      }
      setHosts([...map.values()]);
    });
  }, [isAdmin, apiCall, user]);
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(t);
  }, []);

  // Real-time status changes
  useEffect(() => {
    const socket = acquireSocket();
    const patch = (status: Meeting['status']) => (data: { meetingId: number }) =>
      setMeetings(prev => prev.map(m => (m.id === data.meetingId ? { ...m, status } : m)));
    const handlers: [string, (d: { meetingId: number }) => void][] = [
      ['meeting:created', () => { fetchMeetings(); }],
      ['meeting:started', patch('active')],
      ['meeting:ended', patch('ended')],
      ['meeting:waiting', patch('waiting')],
      ['connect', () => { fetchMeetings(); }],
    ];
    handlers.forEach(([ev, fn]) => socket.on(ev, fn));
    return () => { handlers.forEach(([ev, fn]) => socket.off(ev, fn)); releaseSocket(); };
  }, [fetchMeetings]);

  /* ── Derived lists ── */
  const filteredMeetings = useMemo(() => {
    if (!isAdmin || kindFilter === 'all') return meetings;
    if (kindFilter === 'public') return meetings.filter(m => m.is_public || (m.meeting_kind && m.meeting_kind !== 'class'));
    return meetings.filter(m => !m.is_public && (!m.meeting_kind || m.meeting_kind === 'class'));
  }, [meetings, isAdmin, kindFilter]);

  const view = useMemo(() => {
    const whenMs = (m: Meeting) => ms(m.scheduled_start) || ms(m.started_at) || ms(m.created_at);

    // Past: finished meetings
    const past = filteredMeetings.filter(m => {
      if (m.status === 'ended') return true;
      const end = ms(m.ended_at || m.scheduled_end);
      if (m.status !== 'active' && Number.isFinite(end) && now > end) return true;
      return false;
    }).sort((a, b) => (ms(b.ended_at || b.started_at || b.created_at) || 0) - (ms(a.ended_at || a.started_at || a.created_at) || 0));

    // Non-past meetings
    const nonPast = filteredMeetings.filter(m => !past.some(p => p.id === m.id));

    // Active: status is active/waiting, OR start time has already passed
    const active = nonPast.filter(m => {
      if (m.status === 'active' || m.status === 'waiting') return true;
      const start = ms(m.started_at || m.scheduled_start);
      return Number.isFinite(start) && now >= start;
    }).sort((a, b) => RANK[a.status] - RANK[b.status] || (whenMs(a) || Infinity) - (whenMs(b) || Infinity));

    // Upcoming: start time has not yet arrived
    const upcoming = nonPast.filter(m => !active.some(act => act.id === m.id))
      .sort((a, b) => (whenMs(a) || Infinity) - (whenMs(b) || Infinity));

    const featured = upcoming.slice(0, 1);

    return {
      upcoming,
      active,
      past,
      featured,
      minutes: past.reduce((s, m) => s + (minutesBetween(m.started_at, m.ended_at) || 0), 0),
    };
  }, [filteredMeetings, now]);

  // When there are active classes and 0 upcoming classes on initial load, default to active tab
  const userSwitchedTab = useRef(false);
  useEffect(() => {
    if (loading || userSwitchedTab.current) return;
    if (view.active.length > 0 && view.upcoming.length === 0) {
      setTab('active');
    }
  }, [loading, view.active.length, view.upcoming.length]);

  // Deep-link: ?focus=<meetingId> opens the right tab, scrolls to the card and pulses it.
  const [searchParams] = useSearchParams();
  const focusId = Number(searchParams.get('focus'));
  // Deep-link: ?tab=requests (the "new meeting request" notification and email).
  const tabParam = searchParams.get('tab');
  useEffect(() => {
    if (tabParam === 'requests' && isAdmin) { userSwitchedTab.current = true; setTab('requests'); }
  }, [tabParam, isAdmin]);
  useEffect(() => {
    if (!focusId || loading) return;
    if (view.active.some(m => m.id === focusId)) {
      setTab('active');
    } else if (view.upcoming.some(m => m.id === focusId)) {
      setTab('upcoming');
    } else {
      const idx = view.past.findIndex(m => m.id === focusId);
      if (idx >= 0) { setTab('past'); if (idx >= pastLimit) setPastLimit(idx + 1); }
    }
    const tid = window.setTimeout(() => {
      const el = document.querySelector(`[data-focus-id="${focusId}"]`) as HTMLElement | null;
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('ml-focus');
      window.setTimeout(() => el.classList.remove('ml-focus'), 2500);
    }, 250);
    return () => window.clearTimeout(tid);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusId, loading, view.active.length, view.upcoming.length, view.past.length]);

  /* ── Actions ── */
  const codeOf = (m: Meeting) => m.code || m.room_name;
  const open = (m: Meeting) => navigate(`/app/meeting/${codeOf(m)}`);

  const handlePrepare = async (m: Meeting) => {
    try {
      const resp = await apiCall(`/meetings/${m.id}/prepare`, { method: 'POST' });
      if (resp.ok) open(m);
      else msg.error((await resp.json().catch(() => ({}))).error || 'Could not open the class');
    } catch { msg.error('Could not open the class'); }
  };

  const openShare = (m: Meeting, created = false) => setShare({
    created,
    meeting: {
      id: m.id,
      code: codeOf(m),
      title: m.title,
      passcode: m.passcode,
      batch_name: m.batch_name,
      is_public: m.is_public,
      require_approval: m.require_approval,
      invitees: m.invitees,
      hostName: `${m.teacher_first_name || ''} ${m.teacher_last_name || ''}`.trim() || undefined,
      when: m.scheduled_start ? `${dayLabel(m.scheduled_start)} · ${rangeOf(m)} (${tzLabel})` : undefined,
    },
  });
  const copyCode = async (m: Meeting) => {
    if (await copyText(codeOf(m))) msg.success('Meeting ID copied');
  };

  const handleDelete = (m: Meeting) => {
    modal.confirm({
      title: 'Delete this meeting?',
      content: `“${m.title}” will be removed for everyone.`,
      okText: 'Delete',
      okButtonProps: { danger: true },
      centered: true,
      onOk: async () => {
        const resp = await apiCall(`/meetings/${m.id}`, { method: 'DELETE' });
        if (resp.ok) { msg.success('Meeting deleted'); fetchMeetings(); }
        else msg.error('Could not delete the meeting');
      },
    });
  };

  const openCreateModal = () => {
    form.resetFields();
    setFromRequest(null);
    setCreateMode(isAdmin ? 'public' : 'class');
    form.setFieldsValue({ require_approval: true, host_id: user?.id, participants: [] });
    setCreateOpen(true);
  };

  // A learner's request: the window opens with its subject, its message, the chosen time and the person in it.
  const scheduleRequest = (r: MeetingRequest, at?: string) => {
    form.resetFields();
    setFromRequest(r);
    setCreateMode('public');
    const start = dayjs(at || r.confirmed_start || r.preferred_start);
    form.setFieldsValue({
      title: `${r.subject} · ${r.person.name.split(' ')[0] || r.person.name}`.slice(0, 120),
      description: (r.message || '').slice(0, 500) || undefined,
      require_approval: true,
      host_id: user?.id,
      scheduled_time: [start, start.add(r.duration_minutes, 'minute')],
      participants: [{
        value: r.person.id,
        title: r.person.name,
        label: <span className="ml-person-opt"><span>{r.person.name}</span><span className={`ml-role is-${r.person.role}`}>{roleWord(r.person.role)}</span></span>,
      }],
    });
    setCreateOpen(true);
  };

  const closeCreate = () => { setCreateOpen(false); setFromRequest(null); form.resetFields(); };
  const handleCreate = async () => {
    let values: {
      title: string;
      description?: string;
      invitee_emails?: string[];
      require_approval?: boolean;
      host_id?: number;
      batch_id?: number;
      participants?: PickedPerson[];
      scheduled_time: [{ toISOString(): string }, { toISOString(): string }];
    };
    try { values = await form.validateFields(); } catch { return; }
    const isPublicCreate = isAdmin && createMode === 'public';
    const rawEmails: string[] = isPublicCreate && Array.isArray(values.invitee_emails) ? values.invitee_emails : [];
    const invalidEmail = rawEmails.find(e => !EMAIL_RE.test(String(e).trim()));
    if (invalidEmail) {
      msg.error(`Invalid email address: ${invalidEmail}`);
      return;
    }

    setCreating(true);
    try {
      const payload: Record<string, unknown> = {
        title: values.title,
        description: values.description || null,
        scheduled_start: values.scheduled_time[0].toISOString(),
        scheduled_end: values.scheduled_time[1].toISOString(),
        host_timezone: user?.timezone || browserTz,
      };
      if (isPublicCreate) {
        payload.is_public = true;
        payload.meeting_kind = 'admin';
        payload.require_approval = values.require_approval !== false;
        payload.invitee_emails = rawEmails;
        if (values.host_id) payload.host_id = values.host_id;
        const ids = (values.participants || []).map(p => Number(p.value)).filter(Boolean);
        if (ids.length) payload.participant_ids = ids;
        if (fromRequest) payload.request_id = fromRequest.id;
      } else {
        payload.batch_id = values.batch_id;
      }

      const resp = await apiCall('/meetings', { method: 'POST', body: JSON.stringify(payload) });
      if (resp.ok) {
        const created: Meeting = await resp.json();
        const scheduled = !!fromRequest;
        const named = created.participants?.length || 0;
        closeCreate();
        fetchMeetings();
        if (scheduled) {
          setRequestsKey(k => k + 1);
          void asks.refresh();
        }
        if (named) msg.success(`${named} ${named === 1 ? 'person was' : 'people were'} emailed${scheduled ? ' and the request is marked scheduled' : ''}.`);
        openShare(created, true);
      } else {
        const data = await resp.json().catch(() => ({}));
        if (data.code === 'NOT_PENDING') { setRequestsKey(k => k + 1); void asks.refresh(); }
        msg.error(data.error || 'Could not create the meeting');
      }
    } finally {
      setCreating(false);
    }
  };

  /* ── Formatting ── */
  const fmt = (iso: string | null | undefined, opts: Intl.DateTimeFormatOptions) => formatPlain(iso, user?.timezone, opts);
  const time = (iso?: string | null) => fmt(iso, { hour: 'numeric', minute: '2-digit', hour12: true });
  const dayKey = (iso: string | number) => formatPlain(iso, user?.timezone, { year: 'numeric', month: '2-digit', day: '2-digit' });
  const startOf = (m: Meeting) => m.started_at || m.scheduled_start;
  const endOf = (m: Meeting) => m.ended_at || m.scheduled_end;
  const whenOf = (m: Meeting) => startOf(m) || m.created_at;
  const rangeOf = (m: Meeting) => {
    const s = startOf(m);
    if (!s) return '';
    const e = endOf(m);
    return e ? `${time(s)} – ${time(e)}` : time(s);
  };
  const dayLabel = (iso: string) => {
    const k = dayKey(iso);
    if (k === dayKey(now)) return 'Today';
    if (k === dayKey(now + 86400_000)) return 'Tomorrow';
    return fmt(iso, { weekday: 'long', month: 'short', day: 'numeric' });
  };
  const teacherOf = (m: Meeting) => `${m.teacher_first_name || ''} ${m.teacher_last_name || ''}`.trim() || 'Teacher';
  const peopleOf = (m: Meeting) => Number(m.participant_count) || 0;
  const startsIn = (m: Meeting) => {
    const t = ms(m.scheduled_start);
    return Number.isFinite(t) && t > now ? t - now : null;
  };

  const dateBlock = (iso: string | null, muted = false) => (
    <div className={`ml-date${muted ? ' is-muted' : ''}`} aria-hidden>
      {iso ? (
        <>
          <span>{fmt(iso, { month: 'short' })}</span>
          <strong>{fmt(iso, { day: 'numeric' })}</strong>
          <em>{fmt(iso, { weekday: 'short' })}</em>
        </>
      ) : <strong>-</strong>}
    </div>
  );

  const statusPill = (m: Meeting) => {
    if (m.status === 'active') return <span className="ml-pill is-live"><i className="ml-pulse" /> Live</span>;
    if (m.status === 'waiting') return <span className="ml-pill is-waiting">Opening soon</span>;
    const start = ms(m.started_at || m.scheduled_start);
    // Its time has come but the teacher has not started it: not live yet.
    if (Number.isFinite(start) && now >= start && m.status !== 'ended') {
      return <span className="ml-pill is-waiting">{canManage ? 'Not started' : 'Waiting for teacher'}</span>;
    }
    const left = startsIn(m);
    if (left !== null && left < 86400_000) return <span className="ml-pill is-soon">In {spanText(left)}</span>;
    return <span className="ml-pill">Scheduled</span>;
  };

  const actionsFor = (m: Meeting, onDark = false) => {
    const isHost = isHostOf(m);
    const primary = onDark ? 'ml-btn-light' : undefined;
    const secondary = onDark ? 'ml-btn-ghost' : undefined;
    if (m.status === 'active') {
      return <Button type="primary" className={primary} icon={<VideoCameraOutlined />} onClick={() => open(m)}>{isHost ? 'Rejoin' : 'Join now'}</Button>;
    }
    if (m.status === 'waiting') {
      return isHost
        ? <Button type="primary" className={primary} onClick={() => open(m)}>Continue</Button>
        : <Tooltip title="Your teacher is getting ready. You'll join as soon as class starts"><Button type="primary" className={primary} onClick={() => open(m)}>Join</Button></Tooltip>;
    }
    const start = ms(m.started_at || m.scheduled_start);
    const hasStarted = Number.isFinite(start) && now >= start;
    if (hasStarted && m.status !== 'ended') {
      return isHost
        ? <Button type="primary" className={primary} icon={<VideoCameraOutlined />} onClick={() => handlePrepare(m)}>{m.is_public ? 'Start meeting' : 'Start class'}</Button>
        : <Button type="primary" className={primary} icon={<VideoCameraOutlined />} onClick={() => open(m)}>Join class</Button>;
    }
    return isHost
      ? <Button type="primary" className={primary} icon={<VideoCameraOutlined />} onClick={() => handlePrepare(m)}>{m.is_public ? 'Start meeting' : 'Start class'}</Button>
      : <Tooltip title="Check your camera and microphone before class"><Button className={secondary} onClick={() => open(m)}>Test devices</Button></Tooltip>;
  };

  const hostTools = (m: Meeting) => isHostOf(m) && (
    <>
      {isAdmin && !m.batch_id && m.meeting_kind !== 'demo' && (
        <Tooltip title="People: learners and students in this meeting"><Button type="text" className="ml-icon-btn" icon={<TeamOutlined />} onClick={() => setPeopleFor(m)} aria-label="People in this meeting" /></Tooltip>
      )}
      <Tooltip title="Share: link, meeting ID and passcode"><Button type="text" className="ml-icon-btn" icon={<LinkOutlined />} onClick={() => openShare(m)} aria-label="Share meeting" /></Tooltip>
      <Tooltip title="Delete"><Button type="text" danger className="ml-icon-btn" icon={<DeleteOutlined />} onClick={() => handleDelete(m)} aria-label="Delete meeting" /></Tooltip>
    </>
  );

  // Learners and students added by name: how many, and who (on hover).
  const namedPeople = (m: Meeting) => {
    const list = m.participants || [];
    if (!list.length) return null;
    const names = list.map(p => `${`${p.first_name || ''} ${p.last_name || ''}`.trim()} (${roleWord(p.role).toLowerCase()})`).join(', ');
    return (
      <Tooltip title={names}>
        <span className="ml-named"><UserOutlined /> {list.length === 1 ? `${list[0].first_name} ${list[0].last_name}`.trim() : `${list.length} people`}</span>
      </Tooltip>
    );
  };

  const kindBadges = (m: Meeting) => (
    <>
      {m.meeting_kind === 'demo' && <Tag color="purple" style={{ margin: 0 }}>Demo</Tag>}
      {m.is_public && m.meeting_kind !== 'demo' && <Tag color="green" icon={<GlobalOutlined />} style={{ margin: 0 }}>Public</Tag>}
      {m.is_public && (
        <Tag color={m.require_approval === false ? 'cyan' : 'orange'} style={{ margin: 0 }}>
          {m.require_approval === false ? 'Open link' : 'Approval required'}
        </Tag>
      )}
    </>
  );

  /* ═══════════ LOADING ═══════════ */
  if (loading) {
    return (
      <div className="ml" aria-busy="true">
        <div className="ml-header">
          <div>
            <Skeleton.Input active size="small" style={{ width: 90, height: 12 }} />
            <div style={{ marginTop: 10 }}><Skeleton.Input active style={{ width: 220, height: 24 }} /></div>
          </div>
        </div>
        <div className="ml-panel ml-pad"><Skeleton active title={{ width: '35%' }} paragraph={{ rows: 2 }} /></div>
        <div className="ml-panel ml-pad"><Skeleton active title={false} paragraph={{ rows: 6 }} /></div>
      </div>
    );
  }

  const stats = [
    { key: 'upcoming', label: 'Upcoming', value: String(view.upcoming.length), icon: <CalendarOutlined />, tone: 'blue' },
    { key: 'active', label: 'Active', value: String(view.active.length), icon: <VideoCameraOutlined />, tone: 'green' },
    { key: 'done', label: 'Completed', value: String(view.past.length), icon: <CheckCircleOutlined />, tone: 'slate' },
    { key: 'time', label: 'Class time', value: durationText(view.minutes), icon: <FieldTimeOutlined />, tone: 'amber' },
  ];

  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#047857', fontSize: 13, borderRadius: 8 } }}>
      <div className="ml">
        {msgHolder}
        {modalHolder}

        {/* ── Header ── */}
        <header className="ml-header">
          <div>
            <div className="ml-overline">Live classes</div>
            <h1 className="ml-title">Live meetings</h1>
            <p className="ml-subtitle">
              {canManage ? 'Schedule, start and manage your live classes.' : 'Join your live classes and watch the recordings.'} Times in {tzLabel}.
            </p>
          </div>
          <div className="ml-header-actions">
            <Button icon={<span className="anticon">{Ic.hash}</span>} onClick={() => setJoinOpen(true)}>Join with ID</Button>
            {isAdmin && <Button icon={<CalendarOutlined />} onClick={() => navigate('/app/admin-calendar')}>Calendar</Button>}
            {canManage && <Button icon={<TeamOutlined />} onClick={() => navigate('/app/meeting-attendance')}>Attendance</Button>}
            {canManage && <Button type="primary" icon={<PlusOutlined />} onClick={openCreateModal}>New meeting</Button>}
          </div>
        </header>

        {error && (
          <div className="ml-alert" role="alert">
            <div><strong>Couldn't load your meetings</strong><p>{error}</p></div>
            <Button size="small" onClick={() => { setLoading(true); fetchMeetings(); }}>Retry</Button>
          </div>
        )}

        {/* ── Live / next class ── */}
        {view.featured.map(m => {
          const isLive = m.status === 'active';
          const left = startsIn(m);
          const when = startOf(m);
          return (
            <article key={m.id} data-focus-id={m.id} className={`ml-hero${isLive ? ' is-live' : ''}`}>
              <div className="ml-hero-main">
                <div className="ml-hero-header">
                  <span className="ml-hero-over">
                    {isLive ? <><i className="ml-pulse" /> Live now</> : m.status === 'waiting' ? 'Opening soon' : 'Next class'}
                  </span>
                  {(isLive ? m.started_at : left !== null) ? (
                    <span className="ml-hero-countdown">
                      <ClockCircleOutlined />
                      <span>{isLive ? `Started ${spanText(now - ms(m.started_at))} ago` : `Starts in ${spanText(left || 0)}`}</span>
                    </span>
                  ) : null}
                </div>
                <h2 className="ml-hero-title">{m.title}</h2>
                {m.description && <p className="ml-hero-desc">{m.description}</p>}
                <div className="ml-hero-meta">
                  {when && <span><CalendarOutlined /> {dayLabel(when)} · {rangeOf(m)}</span>}
                  <span><UserOutlined /> {teacherOf(m)}</span>
                  {m.batch_name && <span><TeamOutlined /> {m.batch_name}</span>}
                  {isLive && <span><VideoCameraOutlined /> {peopleOf(m)} joined</span>}
                </div>
              </div>
              <div className="ml-hero-actions">
                {actionsFor(m, isLive)}
                {isHostOf(m) && (
                  <Tooltip title="Link, meeting ID and passcode">
                    <Button
                      className={isLive ? "ml-btn-ghost" : "ml-hero-btn-copy"}
                      icon={<LinkOutlined />}
                      onClick={() => openShare(m)}
                    >
                      Share
                    </Button>
                  </Tooltip>
                )}
              </div>
            </article>
          );
        })}

        {/* ── Key numbers ── */}
        <section className="ml-stats" aria-label="Overview">
          {stats.map(s => (
            <div key={s.key} className={`ml-stat ml-k-${s.tone}`}>
              <span className="ml-stat-icon">{s.icon}</span>
              <span className="ml-stat-text"><span>{s.label}</span><strong>{s.value}</strong></span>
            </div>
          ))}
        </section>

        {/* ── Lists ── */}
        <section className="ml-panel">
          <div className="ml-toolbar" style={{ flexWrap: 'wrap', gap: 10 }}>
            <Segmented value={tab} onChange={v => { userSwitchedTab.current = true; setTab(v as Tab); }}
              options={[
                { value: 'upcoming', label: <span className="ml-seg">Upcoming <b>{view.upcoming.length}</b></span> },
                {
                  value: 'active',
                  label: (
                    <span className="ml-seg">
                      {!isAdmin && view.active.some(m => m.status === 'active' && (!isTeacher || Number(m.teacher_id) === Number(user?.id) || m.is_currently_in_meeting === true)) && <i className="ml-pulse" />} Active <b>{view.active.length}</b>
                    </span>
                  ),
                },
                { value: 'past', label: <span className="ml-seg">Past <b>{view.past.length}</b></span> },
                { value: 'recordings', label: <span className="ml-seg">Recordings</span> },
                ...(isAdmin ? [{
                  value: 'requests',
                  label: <span className="ml-seg">Requests <b className={asks.pending ? 'is-alert' : undefined}>{asks.pending}</b></span>,
                }] : []),
              ]} />
            {isAdmin && tab !== 'recordings' && tab !== 'requests' && (
              <Segmented
                size="small"
                value={kindFilter}
                onChange={v => setKindFilter(v as 'all' | 'public' | 'class')}
                options={[
                  { value: 'all', label: 'All types' },
                  { value: 'public', label: 'Public & Demo' },
                  { value: 'class', label: 'Batch classes' },
                ]}
              />
            )}
            {tab === 'recordings' && <span className="ml-toolbar-note">Recordings are kept for 30 days.</span>}
          </div>

          {tab === 'recordings' ? (
            <MeetingRecordings />
          ) : tab === 'requests' && isAdmin ? (
            <MeetingRequests
              apiCall={apiCall}
              adminZone={user?.timezone}
              openId={Number(searchParams.get('request')) || undefined}
              refreshKey={requestsKey}
              onSchedule={scheduleRequest}
              onOpenMeeting={id => {
                userSwitchedTab.current = true;
                navigate(`/app/meetings?focus=${id}`);
                setTab(view.active.some(m => m.id === id) ? 'active' : 'upcoming');
              }}
            />
          ) : tab === 'active' ? (
            view.active.length === 0 ? (
              <div className="ml-empty">
                <span className="ml-empty-art"><VideoCameraOutlined /></span>
                <strong>No active classes</strong>
                <span>There are no live classes in session right now.</span>
                {canManage ? (
                  <Button type="primary" icon={<PlusOutlined />} onClick={openCreateModal}>New meeting</Button>
                ) : view.upcoming.length > 0 ? (
                  <Button onClick={() => setTab('upcoming')}>See upcoming classes ({view.upcoming.length})</Button>
                ) : null}
              </div>
            ) : (
              <div className="ml-list">
                {view.active.map(m => (
                  <div key={m.id} data-focus-id={m.id} className={`ml-row is-${m.status === 'active' ? 'active' : 'waiting'}`}>
                    {dateBlock(whenOf(m))}
                    <div className="ml-row-body">
                      <div className="ml-row-title">
                        <span>{m.title}</span>
                        {kindBadges(m)}
                        {m.is_locked && <Tooltip title="Locked (no new participants)"><LockOutlined className="ml-lock" /></Tooltip>}
                        {m.my_role === 'guest' && <Tooltip title="The host admitted you to this class"><span className="ml-tag is-guest">Guest</span></Tooltip>}
                      </div>
                      <div className="ml-row-meta">
                        <span><ClockCircleOutlined /> {rangeOf(m) || 'No time set'}</span>
                        <span><UserOutlined /> {teacherOf(m)}</span>
                        {m.batch_name && <span><TeamOutlined /> {m.batch_name}</span>}
                        {(m.invitees?.length || 0) > 0 && <span><MailOutlined /> {m.invitees!.length} invited</span>}
                        {namedPeople(m)}
                        {isHostOf(m) && (
                          <Tooltip title="Copy meeting ID">
                            <button type="button" className="ml-code" onClick={() => copyCode(m)} aria-label={`Copy meeting ID ${codeOf(m)}`}>
                              {Ic.hash}<span>{codeOf(m)}</span>
                            </button>
                          </Tooltip>
                        )}
                        {m.status === 'active' && <span><VideoCameraOutlined /> {peopleOf(m)} joined</span>}
                      </div>
                    </div>
                    <div className="ml-row-side">
                      {statusPill(m)}
                      <div className="ml-row-actions">{actionsFor(m)}{hostTools(m)}</div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : tab === 'upcoming' ? (
            view.upcoming.length === 0 ? (
              <div className="ml-empty">
                <span className="ml-empty-art"><CalendarOutlined /></span>
                <strong>No upcoming classes</strong>
                <span>{canManage ? 'Create a meeting to schedule your next live class.' : "New live classes from your teachers will show up here."}</span>
                {canManage
                  ? <Button type="primary" icon={<PlusOutlined />} onClick={openCreateModal}>New meeting</Button>
                  : view.active.length > 0 ? <Button onClick={() => setTab('active')}>See active classes ({view.active.length})</Button>
                  : view.past.length > 0 && <Button onClick={() => setTab('past')}>See past classes</Button>}
              </div>
            ) : (
              <div className="ml-list">
                {view.upcoming.map(m => (
                  <div key={m.id} data-focus-id={m.id} className={`ml-row is-${m.status}`}>
                    {dateBlock(whenOf(m))}
                    <div className="ml-row-body">
                      <div className="ml-row-title">
                        <span>{m.title}</span>
                        {kindBadges(m)}
                        {m.is_locked && <Tooltip title="Locked (no new participants)"><LockOutlined className="ml-lock" /></Tooltip>}
                        {m.my_role === 'guest' && <Tooltip title="The host admitted you to this class"><span className="ml-tag is-guest">Guest</span></Tooltip>}
                      </div>
                      <div className="ml-row-meta">
                        <span><ClockCircleOutlined /> {rangeOf(m) || 'No time set'}</span>
                        <span><UserOutlined /> {teacherOf(m)}</span>
                        {m.batch_name && <span><TeamOutlined /> {m.batch_name}</span>}
                        {(m.invitees?.length || 0) > 0 && <span><MailOutlined /> {m.invitees!.length} invited</span>}
                        {namedPeople(m)}
                        {isHostOf(m) && (
                          <Tooltip title="Copy meeting ID">
                            <button type="button" className="ml-code" onClick={() => copyCode(m)} aria-label={`Copy meeting ID ${codeOf(m)}`}>
                              {Ic.hash}<span>{codeOf(m)}</span>
                            </button>
                          </Tooltip>
                        )}
                      </div>
                    </div>
                    <div className="ml-row-side">
                      {statusPill(m)}
                      <div className="ml-row-actions">{actionsFor(m)}{hostTools(m)}</div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : view.past.length === 0 ? (
            <div className="ml-empty">
              <span className="ml-empty-art"><HistoryOutlined /></span>
              <strong>No past classes yet</strong>
              <span>Classes appear here once they end.</span>
            </div>
          ) : (
            <div className="ml-list">
              {view.past.slice(0, pastLimit).map(m => {
                const n = peopleOf(m);
                return (
                  <div key={m.id} data-focus-id={m.id} className="ml-row is-ended">
                    {dateBlock(whenOf(m), true)}
                    <div className="ml-row-body">
                      <div className="ml-row-title"><span>{m.title}</span></div>
                      <div className="ml-row-meta">
                        {rangeOf(m) && <span><ClockCircleOutlined /> {rangeOf(m)}</span>}
                        <span><HistoryOutlined /> {durationText(minutesBetween(m.started_at, m.ended_at))}</span>
                        <span><TeamOutlined /> {n} {n === 1 ? 'participant' : 'participants'}</span>
                        {m.batch_name && <span>{m.batch_name}</span>}
                      </div>
                    </div>
                    <div className="ml-row-side"><span className="ml-pill is-ended">Ended</span></div>
                  </div>
                );
              })}
              {view.past.length > pastLimit && (
                <div className="ml-more">
                  <Button onClick={() => setPastLimit(l => l + PAST_PAGE)}>Show {Math.min(PAST_PAGE, view.past.length - pastLimit)} more</Button>
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* ── Create meeting ── */}
      <Modal open={createOpen} onCancel={closeCreate} footer={null} width={560} centered className="ml-modal">
        <div className="ml-md">
          <header className="ml-md-head">
            <span className="ml-md-icon"><VideoCameraOutlined /></span>
            <div>
              <h3>{fromRequest ? 'Schedule the requested meeting' : 'New live meeting'}</h3>
              <p>{fromRequest ? `${fromRequest.person.name} · ${TOPIC_LABEL[fromRequest.topic] ?? fromRequest.topic}. ${fromRequest.person.name.split(' ')[0] || 'The learner'} is already added and receives the invitation by email.`
                : isAdmin && createMode === 'public' ? 'Schedule a meeting with learners, students or external guests.' : 'Schedule a live class for your students.'}</p>
            </div>
          </header>
          <Form form={form} layout="vertical" requiredMark={false} className="ml-md-body">
            {isAdmin && !fromRequest && (
              <div style={{ marginBottom: 14 }}>
                <Segmented
                  block
                  value={createMode}
                  onChange={v => setCreateMode(v as 'public' | 'class')}
                  options={[
                    { value: 'public', label: 'Public / External meeting' },
                    { value: 'class', label: 'Batch class' },
                  ]}
                />
              </div>
            )}
            <Form.Item name="title" label="Title" rules={[{ required: true, message: 'Give the meeting a title' }]}>
              <Input placeholder={isAdmin && createMode === 'public' ? 'e.g. Admissions call or Group briefing' : 'e.g. French grammar: week 5'} maxLength={120} />
            </Form.Item>
            <Form.Item name="description" label={<>Description <span className="ml-optional">optional</span></>}>
              <Input.TextArea placeholder="What will you cover in this meeting?" autoSize={{ minRows: 2, maxRows: 4 }} maxLength={500} />
            </Form.Item>
            {(!isAdmin || createMode === 'class') ? (
              <Form.Item
                name="batch_id"
                label="Batch"
                rules={[{ required: true, message: 'Please select a batch' }]}
              >
                <Select placeholder="Select a batch" showSearch optionFilterProp="label"
                  options={batches.map(b => ({ value: b.id, label: b.name }))} />
              </Form.Item>
            ) : (
              <>
                <Form.Item name="host_id" label="Who runs it" extra="Choose yourself, or a teacher: the teacher receives an email and finds it in their meetings, and starts it.">
                  <Select
                    showSearch
                    optionFilterProp="label"
                    options={hosts.map(h => ({ value: h.id, label: `${h.id === user?.id ? 'Me · ' : ''}${h.first_name} ${h.last_name} (${h.role}) · ${h.email}` }))}
                  />
                </Form.Item>
                <Form.Item
                  name="participants"
                  label={<>Learners and students <span className="ml-optional">one or many</span></>}
                  extra="Each person receives an email. Learners see it on the website's Meetings page, students in their class platform, and they join when the host starts."
                >
                  <PeoplePicker apiCall={apiCall} />
                </Form.Item>
                <Form.Item
                  name="invitee_emails"
                  label={<>Invite other people by email <span className="ml-optional">external guests</span></>}
                  extra="Every added email automatically receives an invitation with the public join link, ID & passcode."
                >
                  <Select
                    mode="tags"
                    tokenSeparators={[',', ';', ' ', '\n']}
                    placeholder="Type or paste email addresses and press Enter"
                    open={false}
                  />
                </Form.Item>
                <Form.Item name="require_approval" label="Who can join">
                  <Radio.Group style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <Radio value={true}><strong>Require host approval:</strong> guests wait in lobby to be admitted</Radio>
                    <Radio value={false}><strong>Anyone with the link or ID &amp; passcode</strong> can join directly once started</Radio>
                  </Radio.Group>
                </Form.Item>
              </>
            )}
            <Form.Item
              name="scheduled_time"
              label="Schedule"
              rules={[{ required: true, message: 'Please select the start and end time' }]}
              extra={fromRequest && watchedTime?.[0] && fromRequest.timezone !== browserTz
                ? `${fromRequest.person.name.split(' ')[0] || 'The learner'} sees ${new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: fromRequest.timezone }).format(watchedTime[0].toDate())} (${fromRequest.timezone.replace(/_/g, ' ')}).`
                : undefined}
            >
              <DatePicker.RangePicker showTime={{ format: 'HH:mm', minuteStep: 5 }} format="MMM D, YYYY HH:mm"
                style={{ width: '100%' }} placeholder={['Starts', 'Ends']} />
            </Form.Item>
            <div className="ml-md-note">
              <ClockCircleOutlined />
              <span>Times use your browser's timezone (<strong>{browserTz}</strong>). Invitees see times in their own timezone.</span>
            </div>
          </Form>
          <footer className="ml-md-foot">
            <Button onClick={closeCreate}>Cancel</Button>
            <Button type="primary" icon={<VideoCameraOutlined />} loading={creating} onClick={handleCreate}>{fromRequest ? 'Schedule and email' : 'Create meeting'}</Button>
          </footer>
        </div>
      </Modal>

      <JoinWithId open={joinOpen} onClose={() => setJoinOpen(false)} apiCall={apiCall} />
      <MeetingPeopleModal
        open={!!peopleFor}
        meeting={peopleFor}
        apiCall={apiCall}
        canEdit={isAdmin}
        onClose={() => setPeopleFor(null)}
        onChanged={fetchMeetings}
      />
      <MeetingShare
        open={!!share}
        meeting={share?.meeting || null}
        created={share?.created}
        isHost
        apiCall={apiCall}
        onClose={() => setShare(null)}
        onPasscodeChange={p => {
          const id = share?.meeting.id;
          setMeetings(prev => prev.map(m => (m.id === id ? { ...m, passcode: p } : m)));
        }}
        onSettingsUpdated={patch => {
          const id = share?.meeting.id;
          setMeetings(prev => prev.map(m => (m.id === id ? { ...m, ...patch } : m)));
        }}
      />
    </ConfigProvider>
  );
};

export default MeetingList;
