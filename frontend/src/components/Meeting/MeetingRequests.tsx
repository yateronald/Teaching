// Meeting requests of website learners (administrators). A learner offers one or more times; here
// an administrator schedules one of them (the create window opens at that time, the person in it),
// suggests other times (the learner confirms one, and it comes back here to be scheduled), or
// declines with a word for the learner. Every step emails the learner.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Button, DatePicker, Drawer, Grid, Input, Radio, Segmented, Skeleton, Table, Tooltip, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { CloseOutlined, InboxOutlined, PlusOutlined, RightOutlined } from '@ant-design/icons';
import dayjs, { type Dayjs } from 'dayjs';
import { MEETING_REQUESTS_EVENT, publishMeetingRequestCount } from '../../hooks/useMeetingRequestAlerts';
import { OPEN_STATUSES, TOPIC_LABEL, roleWord, type MeetingRequest, type RequestStatus } from './meetingPeopleModel';

type ApiCall = (path: string, init?: RequestInit) => Promise<Response>;
type Filter = 'todo' | 'proposed' | 'scheduled' | 'declined' | 'cancelled' | 'all';
type Counts = Record<Filter | 'pending' | 'confirmed', number>;
type Mode = 'view' | 'propose' | 'decline';

const STATUS_WORD: Record<RequestStatus, string> = {
  pending: 'To answer',
  confirmed: 'Time confirmed',
  proposed: 'Waiting for the learner',
  scheduled: 'Scheduled',
  declined: 'Declined',
  cancelled: 'Cancelled by the learner',
};
const FILTERS: { value: Filter; label: string }[] = [
  { value: 'todo', label: 'To answer' },
  { value: 'proposed', label: 'Waiting for learner' },
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'declined', label: 'Declined' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'all', label: 'All' },
];
const NO_COUNTS: Counts = { todo: 0, pending: 0, confirmed: 0, proposed: 0, scheduled: 0, declined: 0, cancelled: 0, all: 0 };
const LIMITS = { proposeMax: 4, noteMax: 500, proposeLeadMinutes: 30, daysAhead: 180 };

const browserZone = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; } })();
const zoneName = (z: string) => z.replace(/_/g, ' ');
const firstName = (name: string) => name.split(' ')[0] || name;
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** "Tue 23 Dec, 14:00" in a time zone. */
function when(iso: string, zone: string, withYear = false) {
  const o: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short', ...(withYear ? { year: 'numeric' } : {}), hour: '2-digit', minute: '2-digit', hourCycle: 'h23' };
  try { return new Intl.DateTimeFormat('en-GB', { ...o, timeZone: zone }).format(new Date(iso)); }
  catch { return new Intl.DateTimeFormat('en-GB', o).format(new Date(iso)); }
}
const clock = (iso: string, zone: string) => {
  try { return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: zone }).format(new Date(iso)); }
  catch { return ''; }
};
const range = (iso: string, minutes: number, zone: string) =>
  `${when(iso, zone)}–${clock(new Date(new Date(iso).getTime() + minutes * 60000).toISOString(), zone)}`;
/** Whether the learner's clock shows something else than the administrator's. */
const otherZone = (iso: string, theirs: string, mine: string) => when(iso, theirs) !== when(iso, mine);

function ago(iso: string, now: number) {
  const m = Math.max(1, Math.round((now - new Date(iso).getTime()) / 60000));
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  return d === 1 ? 'yesterday' : d < 31 ? `${d} days ago` : new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(iso));
}

/** The time this request is about, for the list. */
function timeCell(r: MeetingRequest, now: number, zone: string): { main: string; sub: string; late?: boolean } {
  const future = r.slots.filter(s => new Date(s).getTime() > now);
  switch (r.status) {
    case 'confirmed':
      return { main: r.confirmed_start ? when(r.confirmed_start, zone) : '—', sub: `Chosen by ${firstName(r.person.name)}` };
    case 'scheduled':
      return r.meeting
        ? { main: when(r.meeting.scheduled_start, zone), sub: r.meeting.host_name ? `Host: ${r.meeting.host_name}` : 'Meeting planned' }
        : { main: '—', sub: '' };
    case 'proposed': {
      const n = r.proposed?.slots.length || 0;
      return { main: plural(n, 'time suggested', 'times suggested'), sub: r.proposed?.at ? `Sent ${ago(r.proposed.at, now)}` : '' };
    }
    case 'pending': {
      const first = future[0] || r.slots[0];
      if (!first) return { main: '—', sub: '' };
      if (!future.length) return { main: when(first, zone), sub: 'All offered times have passed', late: true };
      return { main: when(first, zone), sub: future.length > 1 ? `and ${plural(future.length - 1, 'other time', 'other times')}` : 'The only time offered' };
    }
    default:
      return { main: r.slots[0] ? when(r.slots[0], zone) : '—', sub: '' };
  }
}

interface Row { key: number; value: Dayjs | null }
let rowSeq = 0;
const newRow = (value: Dayjs | null = null): Row => ({ key: ++rowSeq, value });

export default function MeetingRequests({ apiCall, adminZone, onSchedule, onOpenMeeting, refreshKey, openId }: {
  apiCall: ApiCall;
  /** The administrator's time zone (their profile, as on the rest of the page), else this device's. */
  adminZone?: string | null;
  /** Opens the create window filled in from the request, at the chosen time. */
  onSchedule: (r: MeetingRequest, start: string) => void;
  onOpenMeeting: (meetingId: number) => void;
  /** Changes when the page knows the list moved (a meeting was created from a request). */
  refreshKey?: number;
  /** A request to open at once (the link of the team emails). */
  openId?: number;
}) {
  const [msg, msgHolder] = message.useMessage();
  const zone = adminZone || browserZone;
  const screens = Grid.useBreakpoint();
  const narrow = !screens.md;
  const [filter, setFilter] = useState<Filter>('todo');
  const [rows, setRows] = useState<MeetingRequest[] | null>(null);
  const [counts, setCounts] = useState<Counts>(NO_COUNTS);
  const [limits, setLimits] = useState(LIMITS);
  const [state, setState] = useState<'ready' | 'unavailable' | 'error'>('ready');
  const [now, setNow] = useState(() => Date.now());
  const [openRequest, setOpenRequest] = useState<number | null>(openId || null);

  const load = useCallback(async () => {
    try {
      const res = await apiCall(`/meetings/requests?status=${filter}`);
      if (res.status === 503) { setState('unavailable'); setRows([]); return; }
      if (!res.ok) throw new Error();
      const data = await res.json();
      setRows(Array.isArray(data.requests) ? data.requests : []);
      if (data.counts) {
        setCounts({ ...NO_COUNTS, ...data.counts });
        publishMeetingRequestCount(Number(data.counts.todo) || 0);
      }
      if (data.limits) setLimits(l => ({ ...l, ...data.limits }));
      setNow(Date.now());
      setState('ready');
    } catch {
      setState('error');
      setRows(r => r ?? []);
    }
  }, [apiCall, filter]);

  useEffect(() => { setRows(null); void load(); }, [load, refreshKey]);
  // A learner asks, confirms or cancels while the page is open (the live event of the menu number).
  useEffect(() => {
    const onLive = () => { void load(); };
    window.addEventListener(`${MEETING_REQUESTS_EVENT}:live`, onLive);
    return () => window.removeEventListener(`${MEETING_REQUESTS_EVENT}:live`, onLive);
  }, [load]);
  useEffect(() => { if (openId) setOpenRequest(openId); }, [openId]);

  const current = openRequest && rows ? rows.find(r => r.id === openRequest) || null : null;
  // A linked request in another list: look for it among all of them.
  useEffect(() => {
    if (openRequest && rows && !current && filter !== 'all' && state === 'ready') setFilter('all');
  }, [openRequest, rows, current, filter, state]);

  const options = useMemo(() => FILTERS.map(f => ({
    value: f.value,
    label: <span className="ml-seg">{f.label} <b className={f.value === 'todo' && counts.todo ? 'is-alert' : undefined}>{counts[f.value]}</b></span>,
  })), [counts]);

  const columns: ColumnsType<MeetingRequest> = useMemo(() => [
    {
      title: 'Learner',
      key: 'person',
      width: 250,
      render: (_, r) => (
        <div className="ml-rq-cell">
          <strong>{r.person.name}</strong>
          <span>{r.person.email}</span>
        </div>
      ),
    },
    {
      title: 'Request',
      key: 'subject',
      render: (_, r) => (
        <div className="ml-rq-cell">
          <strong className="is-wrap">{r.subject}</strong>
          <span>{TOPIC_LABEL[r.topic] ?? r.topic} · {r.duration_minutes} min · #{r.id}</span>
        </div>
      ),
    },
    {
      title: 'Time',
      key: 'time',
      width: 210,
      render: (_, r) => {
        const t = timeCell(r, now, zone);
        return (
          <div className="ml-rq-cell">
            <strong className="is-num">{t.main}</strong>
            {t.sub && <span className={t.late ? 'is-late' : undefined}>{t.sub}</span>}
          </div>
        );
      },
    },
    {
      title: 'Status',
      key: 'status',
      width: 190,
      render: (_, r) => <span className={`ml-rq-status is-${r.status}`}><i aria-hidden />{STATUS_WORD[r.status]}</span>,
    },
    {
      title: 'Updated',
      key: 'updated',
      width: 118,
      render: (_, r) => <span className="ml-rq-ago">{ago(r.updated_at || r.created_at, now)}</span>,
    },
    { key: 'go', width: 44, align: 'right', render: () => <RightOutlined className="ml-rq-go" /> },
  ], [now, zone]);

  return (
    <div className="ml-req">
      {msgHolder}
      <div className="ml-req-bar">
        <Segmented size="small" value={filter} onChange={v => setFilter(v as Filter)} options={options} />
        <span className="ml-toolbar-note">Times in your time zone ({zoneName(zone)}). Open a request to see the learner's own times.</span>
      </div>

      {rows === null ? (
        <div className="ml-pad"><Skeleton active title={false} paragraph={{ rows: 4 }} /></div>
      ) : state === 'unavailable' ? (
        <div className="ml-empty">
          <span className="ml-empty-art"><InboxOutlined /></span>
          <strong>Meeting requests are not set up yet</strong>
          <span>They need the database update 051 (learner meetings and students).</span>
        </div>
      ) : state === 'error' && rows.length === 0 ? (
        <div className="ml-empty">
          <span className="ml-empty-art"><InboxOutlined /></span>
          <strong>Couldn't load the requests</strong>
          <Button onClick={() => { setRows(null); void load(); }}>Retry</Button>
        </div>
      ) : rows.length === 0 ? (
        <div className="ml-empty">
          <span className="ml-empty-art"><InboxOutlined /></span>
          <strong>{filter === 'todo' ? 'Nothing to answer' : 'Nothing here'}</strong>
          <span>{filter === 'todo'
            ? 'When a learner asks for a meeting, or confirms a time you suggested, it appears here and you are told at once.'
            : 'No request with this status.'}</span>
        </div>
      ) : (
        <Table<MeetingRequest>
          className="ml-table"
          rowKey="id"
          size="middle"
          columns={columns}
          dataSource={rows}
          pagination={rows.length > 25 ? { pageSize: 25, showSizeChanger: false } : false}
          scroll={{ x: 960 }}
          onRow={r => ({
            onClick: () => setOpenRequest(r.id),
            onKeyDown: e => { if (e.key === 'Enter') setOpenRequest(r.id); },
            tabIndex: 0,
            className: `ml-rq-row is-${r.status}${r.status === 'pending' || r.status === 'confirmed' ? ' is-todo' : ''}`,
          })}
        />
      )}

      <RequestDrawer
        request={current}
        open={!!openRequest && !!current}
        narrow={narrow}
        now={now}
        zone={zone}
        limits={limits}
        apiCall={apiCall}
        notify={msg}
        onClose={() => setOpenRequest(null)}
        onChanged={() => void load()}
        onSchedule={(r, start) => { setOpenRequest(null); onSchedule(r, start); }}
        onOpenMeeting={id => { setOpenRequest(null); onOpenMeeting(id); }}
      />
    </div>
  );
}

function RequestDrawer({ request: r, open, narrow, now, zone, limits, apiCall, notify, onClose, onChanged, onSchedule, onOpenMeeting }: {
  request: MeetingRequest | null;
  open: boolean;
  narrow: boolean;
  now: number;
  zone: string;
  limits: typeof LIMITS;
  apiCall: ApiCall;
  notify: ReturnType<typeof message.useMessage>[0];
  onClose: () => void;
  onChanged: () => void;
  onSchedule: (r: MeetingRequest, start: string) => void;
  onOpenMeeting: (id: number) => void;
}) {
  const [mode, setMode] = useState<Mode>('view');
  const [picked, setPicked] = useState<string | null>(null);
  const [times, setTimes] = useState<Row[]>(() => [newRow()]);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const id = r?.id;
  const status = r?.status;
  // Another request, or a new state of this one: back to the summary, with the best time chosen.
  useEffect(() => {
    if (!r) return;
    setMode('view');
    setError('');
    setNote('');
    setTimes([newRow()]);
    const future = r.slots.filter(s => new Date(s).getTime() > Date.now() + 5 * 60000);
    setPicked(r.status === 'confirmed' && r.confirmed_start ? r.confirmed_start : future[0] || null);
    // Only when another request opens or this one changes state, not on every list refresh.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, status]);

  if (!r) return <Drawer open={false} onClose={onClose} rootClassName="ml-drawer" />;

  const first = firstName(r.person.name);
  const isOpen = OPEN_STATUSES.includes(r.status);
  const lead = limits.proposeLeadMinutes || 30;

  const fail = async (res: Response, fallback: string) => {
    const data = await res.json().catch(() => ({}));
    setError(data.error || fallback);
    if (res.status === 409) onChanged();
  };

  const propose = async () => {
    setError('');
    const chosen = times.map(t => t.value).filter((v): v is Dayjs => !!v);
    if (!chosen.length) { setError('Choose at least one day and time.'); return; }
    if (times.some(t => !t.value)) { setError('Choose a day and time on each line, or remove the empty line.'); return; }
    const soon = dayjs().add(lead, 'minute');
    if (chosen.some(v => v.isBefore(soon))) { setError(`Choose times at least ${lead} minutes from now.`); return; }
    if (chosen.some(v => v.isAfter(dayjs().add(limits.daysAhead, 'day')))) { setError(`Choose times within the next ${limits.daysAhead} days.`); return; }
    const iso = chosen.map(v => v.second(0).millisecond(0).toISOString());
    if (new Set(iso).size !== iso.length) { setError('The same time is there twice.'); return; }
    setBusy(true);
    try {
      const res = await apiCall(`/meetings/requests/${r.id}/propose`, { method: 'POST', body: JSON.stringify({ slots: iso, note: note.trim() || undefined }) });
      if (!res.ok) { await fail(res, 'Could not send the suggestion'); return; }
      notify.success(`Sent. ${first} receives the ${iso.length === 1 ? 'time' : 'times'} by email and confirms on the website.`);
      onChanged();
    } finally {
      setBusy(false);
    }
  };

  const decline = async () => {
    setError('');
    setBusy(true);
    try {
      const res = await apiCall(`/meetings/requests/${r.id}/decline`, { method: 'POST', body: JSON.stringify({ note: note.trim() || undefined }) });
      if (!res.ok) { await fail(res, 'Could not decline the request'); return; }
      notify.success(`Declined. ${first} receives an email${note.trim() ? ' with your note' : ''}.`);
      onChanged();
    } finally {
      setBusy(false);
    }
  };

  const startPropose = () => {
    setError('');
    setNote('');
    // Other times than the learner's: one empty line to start with.
    setTimes([newRow()]);
    setMode('propose');
  };

  const offered = r.slots.map(s => ({ iso: s, past: new Date(s).getTime() <= now + 5 * 60000 }));
  const canPick = isOpen && r.status !== 'confirmed';
  const scheduleTime = r.status === 'confirmed' ? r.confirmed_start : picked;

  const slotLine = (iso: string, past = false) => (
    <span className="ml-rq-time">
      <span className="ml-rq-time-main">{range(iso, r.duration_minutes, zone)}</span>
      {past ? <span className="ml-rq-time-sub is-late">This time has passed</span>
        : otherZone(iso, r.timezone, zone) && <span className="ml-rq-time-sub">{first}'s time: {when(iso, r.timezone)}</span>}
    </span>
  );

  const footer = mode === 'propose' ? (
    <div className="ml-rq-foot">
      <Button onClick={() => { setMode('view'); setError(''); }} disabled={busy}>Back</Button>
      <Button type="primary" loading={busy} onClick={propose}>Send to {first}</Button>
    </div>
  ) : mode === 'decline' ? (
    <div className="ml-rq-foot">
      <Button onClick={() => { setMode('view'); setError(''); }} disabled={busy}>Back</Button>
      <Button danger type="primary" loading={busy} onClick={decline}>Decline and email {first}</Button>
    </div>
  ) : isOpen ? (
    <div className="ml-rq-foot">
      <Button type="text" danger onClick={() => { setNote(''); setError(''); setMode('decline'); }}>Decline</Button>
      <span className="ml-rq-foot-end">
        <Button onClick={startPropose}>{r.status === 'proposed' ? 'Suggest again' : 'Suggest other times'}</Button>
        <Tooltip title={!r.person.active ? 'This account is disabled' : !scheduleTime ? 'Choose a time first' : undefined}>
          <Button type="primary" disabled={!scheduleTime || !r.person.active} onClick={() => scheduleTime && onSchedule(r, scheduleTime)}>
            Schedule this time
          </Button>
        </Tooltip>
      </span>
    </div>
  ) : r.status === 'scheduled' && r.meeting && r.meeting.status !== 'ended' ? (
    <div className="ml-rq-foot">
      <span />
      <Button type="primary" onClick={() => onOpenMeeting(r.meeting!.id)}>See the meeting</Button>
    </div>
  ) : null;

  return (
    <Drawer
      open={open}
      onClose={onClose}
      width={narrow ? '100%' : 560}
      closable={false}
      title={null}
      rootClassName="ml-drawer"
      footer={footer}
      destroyOnHidden
    >
      <div className="ml-rq">
        <header className="ml-rq-head">
          <div className="ml-rq-head-text">
            <span className="ml-rq-over">Request #{r.id} · {TOPIC_LABEL[r.topic] ?? r.topic}</span>
            <h3>{r.subject}</h3>
            <p>
              {r.person.name} · <a href={`mailto:${r.person.email}`}>{r.person.email}</a> · {roleWord(r.person.role)}
              {!r.person.active && <span className="is-late"> · account disabled</span>}
            </p>
          </div>
          <button type="button" className="ml-rq-close" onClick={onClose} aria-label="Close"><CloseOutlined /></button>
        </header>

        <dl className="ml-rq-facts">
          <div><dt>Status</dt><dd><span className={`ml-rq-status is-${r.status}`}><i aria-hidden />{STATUS_WORD[r.status]}</span></dd></div>
          <div><dt>Length</dt><dd>{r.duration_minutes} min</dd></div>
          <div><dt>{first}'s time zone</dt><dd>{zoneName(r.timezone)}</dd></div>
          <div><dt>Sent</dt><dd>{when(r.created_at, zone, true)}</dd></div>
        </dl>

        {mode === 'propose' ? (
          <section className="ml-rq-sec">
            <h4>Suggest other times</h4>
            <p className="ml-rq-help">
              Up to {limits.proposeMax} times, in {browserZone === zone ? 'your time zone' : 'this device’s time zone'} ({zoneName(browserZone)}). {first} receives them by email, in their own time zone, and confirms one on the website. It then comes back here to be scheduled.
            </p>
            <ol className="ml-rq-pick">
              {times.map((t, i) => (
                <li key={t.key}>
                  <span className="ml-rq-pick-n">{i + 1}</span>
                  <div className="ml-rq-pick-field">
                    <DatePicker
                      value={t.value}
                      onChange={v => setTimes(list => list.map(x => (x.key === t.key ? { ...x, value: v } : x)))}
                      showTime={{ format: 'HH:mm', minuteStep: 15, hideDisabledOptions: true }}
                      // Shown with the weekday; typed as "24 Dec 2026 15:00" or "2026-12-24 15:00".
                      format={['ddd D MMM YYYY, HH:mm', 'D MMM YYYY HH:mm', 'YYYY-MM-DD HH:mm']}
                      needConfirm={false}
                      placeholder="Day and time"
                      disabledDate={d => d.isBefore(dayjs().startOf('day')) || d.isAfter(dayjs().add(limits.daysAhead, 'day'))}
                      aria-label={`Time ${i + 1}`}
                      style={{ width: '100%' }}
                    />
                    {t.value && otherZone(t.value.toISOString(), r.timezone, browserZone) && (
                      <span className="ml-rq-time-sub">{first}'s time: {when(t.value.toISOString(), r.timezone)}</span>
                    )}
                  </div>
                  {times.length > 1 && (
                    <Button type="text" icon={<CloseOutlined />} aria-label={`Remove time ${i + 1}`}
                      onClick={() => setTimes(list => list.filter(x => x.key !== t.key))} />
                  )}
                </li>
              ))}
            </ol>
            {times.length < limits.proposeMax && (
              <Button type="link" icon={<PlusOutlined />} className="ml-rq-add"
                onClick={() => setTimes(list => {
                  const last = list[list.length - 1]?.value;
                  return [...list, newRow(last ? last.add(1, 'day') : null)];
                })}>
                Add a time
              </Button>
            )}
            <label className="ml-rq-label" htmlFor={`ml-rq-note-${r.id}`}>Note for {first} <span className="ml-optional">optional</span></label>
            <Input.TextArea
              id={`ml-rq-note-${r.id}`}
              value={note}
              onChange={e => setNote(e.target.value)}
              maxLength={limits.noteMax}
              showCount
              autoSize={{ minRows: 2, maxRows: 5 }}
              placeholder={r.person.lang === 'fr' ? 'Par exemple : jeudi, notre professeure est disponible toute la matinée.' : 'For example: on Thursday our teacher is free all morning.'}
            />
            {error && <p className="ml-rq-error" role="alert">{error}</p>}
          </section>
        ) : mode === 'decline' ? (
          <section className="ml-rq-sec">
            <h4>Decline this request</h4>
            <p className="ml-rq-help">
              {first} receives an email in {r.person.lang === 'fr' ? 'French' : 'English'} saying we can't take the request forward, with your note if you write one. If only the time is the problem, suggest other times instead.
            </p>
            <label className="ml-rq-label" htmlFor={`ml-rq-why-${r.id}`}>Note for {first} <span className="ml-optional">optional</span></label>
            <Input.TextArea
              id={`ml-rq-why-${r.id}`}
              value={note}
              onChange={e => setNote(e.target.value)}
              maxLength={limits.noteMax}
              showCount
              autoSize={{ minRows: 3, maxRows: 6 }}
              placeholder={r.person.lang === 'fr' ? 'Par exemple : ce sujet est traité dans le cours B1, leçon 4.' : 'For example: this topic is covered in the B1 course, lesson 4.'}
            />
            {error && <p className="ml-rq-error" role="alert">{error}</p>}
          </section>
        ) : (
          <>
            {r.message && (
              <section className="ml-rq-sec">
                <h4>Message</h4>
                <p className="ml-rq-text">{r.message}</p>
              </section>
            )}

            {r.status === 'confirmed' && r.confirmed_start && (
              <section className="ml-rq-sec">
                <h4>Time confirmed by {first}</h4>
                <div className="ml-rq-chosen">{slotLine(r.confirmed_start, new Date(r.confirmed_start).getTime() <= now)}</div>
                {r.confirmed_at && <p className="ml-rq-meta">Confirmed {ago(r.confirmed_at, now)}. Schedule it to send the invitation.</p>}
              </section>
            )}

            <section className="ml-rq-sec">
              <h4>
                {r.retimed_at ? `New times from ${first}` : `Times ${first} offered`}
                {r.retimed_at && <span className="ml-rq-h-note">{ago(r.retimed_at, now)}</span>}
              </h4>
              {canPick ? (
                <Radio.Group className="ml-rq-slots" value={picked} onChange={e => setPicked(e.target.value)}>
                  {offered.map(s => (
                    <Radio key={s.iso} value={s.iso} disabled={s.past}>{slotLine(s.iso, s.past)}</Radio>
                  ))}
                </Radio.Group>
              ) : (
                <ul className="ml-rq-list">
                  {offered.map(s => <li key={s.iso}>{slotLine(s.iso, s.past && isOpen)}</li>)}
                </ul>
              )}
              {canPick && !offered.some(s => !s.past) && (
                <p className="ml-rq-meta is-late">All these times have passed: suggest other times to {first}.</p>
              )}
            </section>

            {r.proposed && (
              <section className="ml-rq-sec">
                <h4>
                  Times we suggested
                  <span className="ml-rq-h-note">{r.proposed.by_name ? `${r.proposed.by_name}, ` : ''}{ago(r.proposed.at, now)}</span>
                </h4>
                <ul className="ml-rq-list">
                  {r.proposed.slots.map(s => (
                    <li key={s} className={r.confirmed_start === s ? 'is-chosen' : undefined}>
                      {slotLine(s)}
                      {r.confirmed_start === s && <span className="ml-rq-chosen-word">Chosen by {first}</span>}
                    </li>
                  ))}
                </ul>
                {r.proposed.note && <p className="ml-rq-text is-quote">{r.proposed.note}</p>}
                {r.status === 'proposed' && <p className="ml-rq-meta">Waiting for {first} to confirm one. You are told as soon as they do.</p>}
              </section>
            )}

            {r.status === 'scheduled' && r.meeting && (
              <section className="ml-rq-sec">
                <h4>Meeting</h4>
                <p className="ml-rq-text">
                  <strong>{r.meeting.title}</strong><br />
                  {range(r.meeting.scheduled_start, Math.round((new Date(r.meeting.scheduled_end).getTime() - new Date(r.meeting.scheduled_start).getTime()) / 60000), zone)}
                  {r.meeting.host_name ? ` · host ${r.meeting.host_name}` : ''}
                </p>
                <p className="ml-rq-meta">Scheduled{r.handled_by_name ? ` by ${r.handled_by_name}` : ''}{r.handled_at ? `, ${ago(r.handled_at, now)}` : ''}.</p>
              </section>
            )}

            {r.status === 'declined' && (
              <section className="ml-rq-sec">
                <h4>Declined</h4>
                {r.admin_note ? <p className="ml-rq-text is-quote">{r.admin_note}</p> : <p className="ml-rq-meta">No note was written.</p>}
                <p className="ml-rq-meta">{r.handled_by_name ? `By ${r.handled_by_name}` : 'Declined'}{r.handled_at ? `, ${ago(r.handled_at, now)}` : ''}.</p>
              </section>
            )}

            {r.status === 'cancelled' && (
              <section className="ml-rq-sec">
                <h4>Cancelled</h4>
                <p className="ml-rq-meta">{first} cancelled this request {ago(r.updated_at, now)}.</p>
              </section>
            )}
          </>
        )}
      </div>
    </Drawer>
  );
}
