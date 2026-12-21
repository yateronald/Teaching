// Meetings: the online meetings our team planned with the learner, and their requests for one.
// A learner never creates a meeting: they ask for one and offer one or more times (in their own
// time zone). Our team schedules it at one of them, or suggests other times; the learner then
// confirms one (our team schedules it) or offers new times. Views, by address:
//   (nothing)        the meetings to come, in a table; Join opens 15 minutes before the start
//   ?show=requests   the learner's requests, in a table
//   ?show=past       the meetings that are over
//   ?request=<id>    one request: what was said, the times, the answer to give, its details
//   ?new=1           the form of a new request
// Built on the parts of the Support page (support.css): the same table, the same request page
// (a thread on the left, the details on the right), the same fields and status words.
// Join asks the server for a pass (a guest of that meeting, already admitted) and opens the
// meeting room with it: no code, no passcode, and the pass never goes into an address.
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  CalendarOutlined, CheckOutlined, CloseOutlined, CustomerServiceOutlined, LoadingOutlined, PlusOutlined, SafetyCertificateOutlined, VideoCameraOutlined,
} from '@ant-design/icons';
import { locale } from '../../locale/core';
import { accountPath } from '../account/paths';
import { useAccount } from '../account/store';
import { habitPath } from '../paths';
import { LearnShell, useMounted } from '../shell';
import type { Lang } from '../types';
import { EmptyState, PageHead, PageTabs } from '../workspace/Page';
import {
  DEFAULT_LIMITS, TOPICS, askForMeeting, cancelRequest, confirmTime, getMeetings, getPass, offerTimes,
  type JoinState, type LearnerMeeting, type MeetingLimits, type MeetingList, type MeetingRequest, type RequestStatus, type RequestTopic,
} from './api';
import { meetingsCopy, meetingsError, type MeetingsCopy } from './copy';
import { MEETINGS_CHANGED, setMeetingSummary } from './store';
import '../support/support.css';
import './meetings.css';

type PageState = 'loading' | 'ready' | 'signin' | 'unavailable' | 'error';
type Tab = 'upcoming' | 'requests' | 'past';
interface Me { name: string; initials: string }

const JOIN_EARLY_MS = 15 * 60 * 1000;
const deviceZone = () => {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; }
};

/** The same rule as the server (backend/services/learnMeetings.js), so the button opens on the minute. */
function joinStateAt(m: LearnerMeeting, now: number): JoinState {
  if (m.status === 'ended') return 'ended';
  if (m.status === 'active') return 'live';
  const start = Date.parse(m.scheduled_start);
  const end = Date.parse(m.scheduled_end);
  if (Number.isFinite(end) && now > end + 60 * 60 * 1000) return 'missed';
  if (Number.isFinite(start) && now >= start - JOIN_EARLY_MS) return 'open';
  return 'early';
}

// ── Dates and times ──────────────────────────────────────────────────────────

/** Dates in the reading language: French, English, or Hindi and Punjabi (read on the English pages). */
// Hindi: 15:00 like the three other languages, not « 03:00 pm », too long for the column.
const intlOf = (lang: Lang) => (lang === 'fr' ? 'fr-FR' : locale() === 'hi' ? 'hi-IN-u-hc-h23' : locale() === 'pa' ? 'pa-IN' : 'en-GB');
const fmt = (lang: Lang, o: Intl.DateTimeFormatOptions, zone?: string) => {
  try { return new Intl.DateTimeFormat(intlOf(lang), { ...o, ...(zone ? { timeZone: zone } : {}) }); } catch { return new Intl.DateTimeFormat(intlOf(lang), o); }
};
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const timeOf = (lang: Lang, iso: string | number, zone?: string) => fmt(lang, { hour: '2-digit', minute: '2-digit' }, zone).format(new Date(iso));
/** "Tuesday 22 December". */
const longDay = (lang: Lang, iso: string | number, zone?: string) => cap(fmt(lang, { weekday: 'long', day: 'numeric', month: 'long' }, zone).format(new Date(iso)));
/** "Tue 22 Dec". */
const shortDay = (lang: Lang, iso: string | number, zone?: string) => cap(fmt(lang, { weekday: 'short', day: 'numeric', month: 'short' }, zone).format(new Date(iso)).replace(/\./g, ''));
const shortDate = (lang: Lang, iso: string) => fmt(lang, { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(iso));
const minutesBetween = (a: string, b: string) => Math.max(0, Math.round((Date.parse(b) - Date.parse(a)) / 60000));
const zoneName = (zone: string) => zone.replace(/_/g, ' ');
/** "Tuesday 22 December at 15:00", in a time zone. */
/** For a sentence: "jeudi 24 décembre à 12:30" (no capital in the middle of a French sentence). */
const moment = (lang: Lang, c: MeetingsCopy, iso: string, zone?: string) =>
  c.moment(fmt(lang, { weekday: 'long', day: 'numeric', month: 'long' }, zone).format(new Date(iso)), timeOf(lang, iso, zone));
/** "Tue 22 Dec, 15:00". */
const shortMoment = (lang: Lang, iso: string, zone?: string) => `${shortDay(lang, iso, zone)}, ${timeOf(lang, iso, zone)}`;

/** "Today", "Tomorrow", "In 3 days" (calendar days on this device), or nothing after two weeks. */
function dayWord(lang: Lang, iso: string, now: number) {
  const d = new Date(iso);
  const t = new Date(now);
  const days = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() - new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime()) / 86400e3);
  if (typeof Intl.RelativeTimeFormat === 'undefined' || days < 0 || days > 14) return '';
  return cap(new Intl.RelativeTimeFormat(intlOf(lang), { numeric: 'auto' }).format(days, 'day'));
}
/** "3 min ago", "Yesterday", "12 Dec": when a request last moved. */
function agoText(lang: Lang, iso: string, now: number) {
  const then = new Date(iso).getTime();
  if (!then) return '';
  const s = Math.max(0, Math.round((now - then) / 1000));
  if (s >= 7 * 86400 || typeof Intl.RelativeTimeFormat === 'undefined') return shortDate(lang, iso);
  const rtf = new Intl.RelativeTimeFormat(intlOf(lang), { numeric: 'auto', style: 'short' });
  if (s < 60) return rtf.format(0, 'second');
  if (s < 3600) return rtf.format(-Math.floor(s / 60), 'minute');
  if (s < 86400) return rtf.format(-Math.floor(s / 3600), 'hour');
  return rtf.format(-Math.floor(s / 86400), 'day');
}
const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
/** "Today, 14:02", "Yesterday, 09:15", "12 Dec 2026, 18:40": when something was said. */
function stampOf(lang: Lang, iso: string, c: MeetingsCopy) {
  const d = new Date(iso);
  const today = new Date();
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
  const day = dayKey(d) === dayKey(today) ? c.today : dayKey(d) === dayKey(yesterday) ? c.yesterday : shortDate(lang, iso);
  return `${day}, ${timeOf(lang, iso)}`;
}

/** The offset of a time zone at an instant, in milliseconds (what the clocks there say, minus UTC). */
function zoneOffset(ts: number, zone: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(new Date(ts));
  const n = (type: string) => Number(parts.find(p => p.type === type)?.value);
  return Date.UTC(n('year'), n('month') - 1, n('day'), n('hour') % 24, n('minute'), n('second')) - ts;
}
/** A day and a time read on the clocks of a time zone, as an instant (NaN when incomplete). */
function zonedInstant(day: string, time: string, zone: string) {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
  const t = /^(\d{2}):(\d{2})$/.exec(time);
  if (!d || !t) return NaN;
  const wall = Date.UTC(+d[1], +d[2] - 1, +d[3], +t[1], +t[2]);
  try {
    const first = wall - zoneOffset(wall, zone);
    return wall - zoneOffset(first, zone);
  } catch { return NaN; }
}
/** An instant as the day and the time on the clocks of a time zone (to fill the fields again). */
function wallOf(iso: string, zone: string): { day: string; time: string } {
  try {
    const ts = Date.parse(iso);
    const local = new Date(ts + zoneOffset(ts, zone));
    const p = (n: number) => String(n).padStart(2, '0');
    const time = `${p(local.getUTCHours())}:${p(local.getUTCMinutes() - (local.getUTCMinutes() % 15))}`;
    return { day: `${local.getUTCFullYear()}-${p(local.getUTCMonth() + 1)}-${p(local.getUTCDate())}`, time };
  } catch { return { day: '', time: '' }; }
}
/** A date as the date field writes it (on this device). */
const isoDay = (ts: number) => {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
/** Every quarter of an hour of a day: "00:00" … "23:45". */
const QUARTERS = Array.from({ length: 96 }, (_, i) => `${String(Math.floor(i / 4)).padStart(2, '0')}:${String((i % 4) * 15).padStart(2, '0')}`);

// ── Status ───────────────────────────────────────────────────────────────────

/** The colours of the Support page's status (support.css): blue with us, orange for the learner, green done, grey closed. */
const REQUEST_TONE: Record<RequestStatus, string> = {
  pending: 'received', proposed: 'in_progress', confirmed: 'received', scheduled: 'resolved', declined: 'closed', cancelled: 'closed',
};
const JOIN_TONE: Record<JoinState, string> = { early: 'planned', open: 'received', live: 'resolved', ended: 'closed', missed: 'closed' };
const Status = ({ tone, children }: { tone: string; children: string }) => <span className={`tk-status is-${tone}`}>{children}</span>;

// ── The page ─────────────────────────────────────────────────────────────────

export default function MeetingsPage({ lang }: { lang: Lang }) {
  const c = meetingsCopy(lang);
  const account = useAccount();
  const user = account.user;
  const mounted = useMounted();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const here = habitPath('meetings', lang);
  const userId = user?.id ?? null;
  const composing = params.get('new') === '1';
  const requestId = Number(params.get('request')) || null;
  const show = params.get('show');
  const tab: Tab = show === 'requests' ? 'requests' : show === 'past' ? 'past' : 'upcoming';

  const [list, setList] = useState<MeetingList | null>(null);
  const [state, setState] = useState<PageState>('loading');
  const [notice, setNotice] = useState<string | null>(null);
  // The server's clock, as read on this device: Join opens on the server's minute, not the device's.
  const [skew, setSkew] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const [joining, setJoining] = useState<number | null>(null);
  const [joinError, setJoinError] = useState<{ id: number; text: string } | null>(null);

  const me: Me = useMemo(() => {
    const name = [user?.first_name, user?.last_name].filter(Boolean).join(' ').trim();
    const initials = ((user?.first_name?.[0] || '') + (user?.last_name?.[0] || '') || user?.email?.[0] || '?').toUpperCase();
    return { name: name || c.you, initials };
  }, [user, c.you]);

  const load = useCallback(async () => {
    if (!userId) return;
    try {
      const data = await getMeetings();
      const at = Date.parse(data.now);
      if (Number.isFinite(at)) setSkew(at - Date.now());
      setList(data);
      setNow(Date.now());
      setMeetingSummary(userId, {
        live: data.meetings.filter(m => m.join === 'live').length,
        upcoming: data.meetings.filter(m => m.join === 'open' || m.join === 'early').length,
        answer: data.requests.filter(r => r.status === 'proposed').length,
      });
      setState('ready');
    } catch (err) {
      const e = err as { status?: number; code?: string };
      if (e.status === 401) setState('signin');
      else if (e.code === 'NOT_READY') setState('unavailable');
      else setState(s => (s === 'ready' ? s : 'error'));
    }
  }, [userId]);

  useEffect(() => {
    if (!mounted || account.status === 'unknown') return;
    if (!userId) { setState('signin'); return; }
    void load();
  }, [mounted, account.status, userId, load]);

  // A meeting starts, moves or is answered while the page is open: the server says so at once
  // (a live event). The clock moves every 20 seconds so Join opens on time; a slow check covers
  // a browser without live events.
  useEffect(() => {
    if (!userId) return;
    const refresh = () => { void load(); };
    const tick = window.setInterval(() => setNow(Date.now()), 20 * 1000);
    const slow = window.setInterval(() => { if (document.visibilityState === 'visible') void load(); }, 90 * 1000);
    window.addEventListener(MEETINGS_CHANGED, refresh);
    return () => { window.clearInterval(tick); window.clearInterval(slow); window.removeEventListener(MEETINGS_CHANGED, refresh); };
  }, [userId, load]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 8000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const t = now + skew;
  const sorted = useMemo(() => {
    const meetings = (list?.meetings ?? []).map(m => ({ m, s: joinStateAt(m, t) }));
    const coming = meetings.filter(x => x.s === 'early' || x.s === 'open' || x.s === 'live')
      .sort((a, b) => Date.parse(a.m.scheduled_start) - Date.parse(b.m.scheduled_start));
    const past = meetings.filter(x => x.s === 'ended' || x.s === 'missed')
      .sort((a, b) => Date.parse(b.m.scheduled_start) - Date.parse(a.m.scheduled_start));
    return { coming, past };
  }, [list, t]);
  const requests = list?.requests ?? [];
  const answer = requests.filter(r => r.status === 'proposed').length;
  const open = requests.filter(r => r.status === 'pending' || r.status === 'proposed' || r.status === 'confirmed').length;
  const limits = { ...DEFAULT_LIMITS, ...(list?.limits ?? {}) };

  const join = async (m: LearnerMeeting) => {
    if (joining) return;
    setJoining(m.id);
    setJoinError(null);
    try {
      const pass = await getPass(m.id);
      navigate(`/meeting/${encodeURIComponent(pass.code)}`, {
        state: { guestToken: pass.guest_token, displayName: pass.display_name, email: pass.email, verified: true, returnTo: here },
      });
    } catch (err) {
      setJoinError({ id: m.id, text: meetingsError(c, err) });
      setJoining(null);
      void load();
    }
  };

  const seo = { title: `${c.title} · Learn French with Natives`, description: c.sub, path: here, noindex: true };
  const ready = state === 'ready' && !!list;
  const hostOf = (m: LearnerMeeting) => m.host_name || c.ourTeam;
  const requestsTab = `${here}?show=requests`;

  let body;
  if (ready && composing) {
    body = (
      <RequestForm lang={lang} c={c} limits={limits} topics={list.topics?.length ? list.topics : TOPICS} open={open} back={here}
        onSent={async id => {
          // The list is read first, so the request's page opens with it.
          await load();
          setNotice(c.sent);
          navigate(`${here}?request=${id}`, { replace: true });
        }} />
    );
  } else if (ready && requestId) {
    body = (
      <RequestView key={requestId} lang={lang} c={c} me={me} r={requests.find(r => r.id === requestId) ?? null} limits={limits}
        back={requestsTab} here={here} now={t} notice={notice}
        onChanged={async text => { setNotice(text); await load(); }}
        onRefresh={() => load()} />
    );
  } else {
    body = (
      <>
        <PageHead title={c.title} sub={c.sub}>
          {ready && <Link className="ws-btn is-primary" to={`${here}?new=1`}><PlusOutlined aria-hidden /> {c.ask}</Link>}
        </PageHead>
        {notice && <p className="tk-notice" role="status"><CheckOutlined aria-hidden /> {notice}</p>}

        {state === 'loading' && <div className="tk-skel" aria-hidden>{[0, 1, 2].map(i => <span key={i} />)}</div>}
        {state === 'error' && (
          <EmptyState icon={<CalendarOutlined />} title={c.loadError}>
            <button type="button" className="ws-btn is-primary" onClick={() => { setState('loading'); void load(); }}>{c.retry}</button>
          </EmptyState>
        )}
        {state === 'unavailable' && <EmptyState icon={<CalendarOutlined />} title={c.notReady} text={c.notReadyText} />}

        {ready && (
          <>
            <PageTabs label={c.tabsLabel} active={tab} tabs={[
              { id: 'upcoming', label: c.tabUpcoming, to: here, count: sorted.coming.length },
              answer > 0
                ? { id: 'requests', label: <>{c.tabRequests}<b className="tk-badge mtg-tab-badge" aria-label={c.answerNeeded(answer)}>{answer}</b></>, to: requestsTab }
                : { id: 'requests', label: c.tabRequests, to: requestsTab, count: requests.length },
              { id: 'past', label: c.tabPast, to: `${here}?show=past`, count: sorted.past.length },
            ]} />

            {tab === 'upcoming' && (sorted.coming.length === 0 ? (
              <EmptyState icon={<CalendarOutlined />} title={c.emptyUpcoming} text={c.emptyUpcomingText}>
                <Link className="ws-btn is-primary" to={`${here}?new=1`}><PlusOutlined aria-hidden /> {c.ask}</Link>
              </EmptyState>
            ) : (
              <>
                <MeetingTable lang={lang} c={c} rows={sorted.coming} now={t} hostOf={hostOf}
                  joining={joining} joinError={joinError} onJoin={m => void join(m)} />
                <p className="mtg-note">{c.yourTime(zoneName(deviceZone()))}</p>
              </>
            ))}

            {tab === 'requests' && (requests.length === 0 ? (
              <EmptyState icon={<CalendarOutlined />} title={c.emptyRequests} text={c.emptyRequestsText}>
                <Link className="ws-btn is-primary" to={`${here}?new=1`}><PlusOutlined aria-hidden /> {c.ask}</Link>
              </EmptyState>
            ) : <RequestTable lang={lang} c={c} rows={requests} here={here} now={t} />)}

            {tab === 'past' && (sorted.past.length === 0
              ? <EmptyState icon={<CalendarOutlined />} title={c.emptyPast} text={c.emptyPastText} />
              : <MeetingTable lang={lang} c={c} rows={sorted.past} now={t} hostOf={hostOf} joining={null} joinError={null} onJoin={() => {}} past />)}
          </>
        )}
      </>
    );
  }

  return (
    <LearnShell lang={lang} alternates={{ en: habitPath('meetings', 'en'), fr: habitPath('meetings', 'fr') }} seo={seo}>
      {state === 'signin' ? <Guest lang={lang} c={c} /> : (
        <section className="tk-page mtg-page">
          <div className="lp-wrap ws-section">{body}</div>
        </section>
      )}
    </LearnShell>
  );
}

// ── The meetings, as a table ─────────────────────────────────────────────────

function MeetingTable({ lang, c, rows, now, hostOf, joining, joinError, onJoin, past = false }: {
  lang: Lang; c: MeetingsCopy; rows: { m: LearnerMeeting; s: JoinState }[]; now: number; hostOf: (m: LearnerMeeting) => string;
  joining: number | null; joinError: { id: number; text: string } | null; onJoin: (m: LearnerMeeting) => void; past?: boolean;
}) {
  return (
    <div className="tk-list">
      <div className={`tk-table mtg-table${past ? ' is-past' : ''}`}>
        <div className="tk-thead" aria-hidden>
          <span>{c.col.meeting}</span><span>{c.col.date}</span><span>{c.col.time}</span><span>{c.col.status}</span>{!past && <span />}
        </div>
        <ul>
          {rows.map(({ m, s }) => {
            const minutes = minutesBetween(m.scheduled_start, m.scheduled_end);
            const soon = dayWord(lang, m.scheduled_start, now);
            const canJoin = s === 'live' || s === 'open';
            return (
              <li key={m.id} className={`tk-tr mtg-tr is-${s}`}>
                <span className="tk-td-subject">
                  <span className="tk-subject"><strong>{m.title}</strong></span>
                  <small>{c.withHost(hostOf(m))}{m.description ? ` · ${m.description}` : ''}</small>
                </span>
                <span className="mtg-td-date"><b>{shortDay(lang, m.scheduled_start)}</b>{!past && soon && <small>{soon}</small>}</span>
                <span className="mtg-td-time"><b>{timeOf(lang, m.scheduled_start)} – {timeOf(lang, m.scheduled_end)}</b>{minutes > 0 && <small>{c.duration(minutes)}</small>}</span>
                <span className="tk-td-status"><Status tone={JOIN_TONE[s]}>{c.state[s]}</Status></span>
                {!past && (
                  <span className="mtg-td-action">
                    {canJoin ? (
                      <button type="button" className="ws-btn is-primary" onClick={() => onJoin(m)} disabled={joining !== null}>
                        {joining === m.id ? <LoadingOutlined aria-hidden /> : <VideoCameraOutlined aria-hidden />} {joining === m.id ? c.joining : c.join}
                      </button>
                    ) : <small>{c.opensAt(timeOf(lang, Date.parse(m.scheduled_start) - JOIN_EARLY_MS))}</small>}
                  </span>
                )}
                {joinError?.id === m.id && <p className="tk-error mtg-row-error" role="alert">{joinError.text}</p>}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

// ── The requests, as a table ─────────────────────────────────────────────────

/** The time a request is about, for the list: the meeting's, the confirmed one, the suggested or the offered ones. */
function requestWhen(lang: Lang, c: MeetingsCopy, r: MeetingRequest): { main: string; more: string } {
  const zone = r.timezone;
  if (r.status === 'scheduled' && r.meeting) return { main: shortMoment(lang, r.meeting.scheduled_start, zone), more: '' };
  if ((r.status === 'confirmed' || r.status === 'scheduled') && r.confirmed_start) return { main: shortMoment(lang, r.confirmed_start, zone), more: '' };
  if (r.status === 'proposed' && r.proposed?.slots.length) {
    return { main: shortMoment(lang, r.proposed.slots[0], zone), more: c.timesSuggested(r.proposed.slots.length) };
  }
  if (!r.slots.length) return { main: '', more: '' };
  return { main: shortMoment(lang, r.slots[0], zone), more: r.slots.length > 1 ? c.timesOffered(r.slots.length) : '' };
}

function RequestTable({ lang, c, rows, here, now }: { lang: Lang; c: MeetingsCopy; rows: MeetingRequest[]; here: string; now: number }) {
  return (
    <div className="tk-list">
      <div className="tk-table mtg-table is-requests">
        <div className="tk-thead" aria-hidden>
          <span>{c.col.subject}</span><span>{c.col.number}</span><span>{c.col.when}</span><span>{c.col.updated}</span><span>{c.col.status}</span>
        </div>
        <ul>
          {rows.map(r => {
            const when = requestWhen(lang, c, r);
            const closed = r.status === 'declined' || r.status === 'cancelled';
            return (
              <li key={r.id}>
                <Link to={`${here}?request=${r.id}`} className={`tk-tr${r.status === 'proposed' ? ' is-unread' : ''}${closed ? ' is-closed' : ''}`}>
                  <span className="tk-td-subject">
                    <span className="tk-subject"><strong>{r.subject}</strong></span>
                    <small>{c.topics[r.topic] ?? r.topic}</small>
                  </span>
                  <span className="tk-td-ref">#{r.id}</span>
                  <span className="mtg-td-when"><b>{when.main}</b>{when.more && <small>{when.more}</small>}</span>
                  <time className="tk-td-when" dateTime={r.updated_at}>{agoText(lang, r.updated_at, now)}</time>
                  <span className="tk-td-status"><Status tone={REQUEST_TONE[r.status]}>{c.requestStatus[r.status]}</Status></span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

// ── One request ──────────────────────────────────────────────────────────────

type Entry =
  | { at: string; kind: 'comment'; by: 'me' | 'team'; text: string | null; label?: string; times?: string[] }
  | { at: string; kind: 'event'; tone: string; text: string };

/** What happened to a request, in order: what the learner asked, our suggestions, their answers. */
function historyOf(lang: Lang, c: MeetingsCopy, r: MeetingRequest): Entry[] {
  const zone = r.timezone;
  const out: Entry[] = [];
  // New times replace the first ones: those are listed where the learner offered them.
  out.push({ at: r.created_at, kind: 'comment', by: 'me', text: r.message || (r.retimed_at ? c.askedNoMessage : null), ...(r.retimed_at ? {} : { label: c.offeredLabel, times: r.slots }) });
  if (r.proposed) out.push({ at: r.proposed.at, kind: 'comment', by: 'team', text: r.proposed.note, label: c.suggestedLabel, times: r.proposed.slots });
  if (r.retimed_at) out.push({ at: r.retimed_at, kind: 'comment', by: 'me', text: null, label: c.newTimesLabel, times: r.slots });
  if (r.confirmed_at && r.confirmed_start) out.push({ at: r.confirmed_at, kind: 'event', tone: 'received', text: c.eventConfirmed(moment(lang, c, r.confirmed_start, zone)) });
  if (r.status === 'scheduled') {
    out.push({ at: r.handled_at || r.updated_at, kind: 'event', tone: 'resolved', text: r.meeting ? c.eventScheduled(moment(lang, c, r.meeting.scheduled_start, zone)) : c.eventScheduledShort });
  }
  if (r.status === 'declined') out.push({ at: r.handled_at || r.updated_at, kind: 'comment', by: 'team', text: r.admin_note || c.declinedDefault });
  if (r.status === 'cancelled') out.push({ at: r.updated_at, kind: 'event', tone: 'closed', text: c.eventCancelled });
  return out.sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
}

/** A list of times: the day, then the hours, in the request's time zone. */
function TimeList({ lang, times, minutes, zone, label }: { lang: Lang; times: string[]; minutes: number; zone: string; label?: string }) {
  return (
    <>
      {label && <p className="mtg-times-label">{label}</p>}
      <ul className="mtg-times">
        {times.map(s => (
          <li key={s}>
            <span>{longDay(lang, s, zone)}</span>
            <span>{timeOf(lang, s, zone)} – {timeOf(lang, Date.parse(s) + minutes * 60000, zone)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function RequestView({ lang, c, me, r, limits, back, here, now, notice, onChanged, onRefresh }: {
  lang: Lang; c: MeetingsCopy; me: Me; r: MeetingRequest | null; limits: MeetingLimits; back: string; here: string; now: number;
  notice: string | null; onChanged: (notice: string) => Promise<void>; onRefresh: () => Promise<void>;
}) {
  const goBack = { to: back, label: c.allRequests };
  const [mode, setMode] = useState<'answer' | 'offer'>('answer');
  const [picked, setPicked] = useState<string | null>(null);
  const [busy, setBusy] = useState<'confirm' | 'cancel' | 'offer' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cancelAsk, setCancelAsk] = useState(false);
  const status = r?.status;
  // A new answer from our team (or another tab) puts the page back on its first view.
  useEffect(() => { setMode('answer'); setPicked(null); setCancelAsk(false); setError(null); }, [status]);

  if (!r) {
    return (
      <>
        <PageHead title={c.notFound} back={goBack} />
        <EmptyState icon={<CalendarOutlined />} title={c.notFound}>
          <Link className="ws-btn is-primary" to={back}>{c.allRequests}</Link>
        </EmptyState>
      </>
    );
  }

  const zone = r.timezone;
  const topic = c.topics[r.topic] ?? r.topic;
  const history = historyOf(lang, c, r);
  const fail = (err: unknown) => {
    setError(meetingsError(c, err));
    setBusy(null);
    const code = (err as { code?: string }).code;
    if (code === 'NOT_PROPOSED' || code === 'NOT_OPEN' || code === 'NOT_FOUND') void onRefresh();
  };
  const confirm = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!picked) { setError(c.errChoose); return; }
    setBusy('confirm');
    setError(null);
    try { await confirmTime(r.id, picked); await onChanged(c.confirmedNotice); setBusy(null); } catch (err) { fail(err); }
  };
  const cancel = async () => {
    if (busy) return;
    setBusy('cancel');
    setError(null);
    try { await cancelRequest(r.id); await onChanged(c.cancelledNotice); setBusy(null); } catch (err) { fail(err); }
  };

  const cancelControl = (r.status === 'pending' || r.status === 'proposed' || r.status === 'confirmed') && (cancelAsk ? (
    <span className="tk-confirm" role="group" aria-label={c.cancelConfirm}>
      <span>{c.cancelConfirm}</span>
      <button type="button" className="ws-btn is-ghost" onClick={() => void cancel()} disabled={!!busy}>
        {busy === 'cancel' && <LoadingOutlined aria-hidden />} {c.cancelYes}
      </button>
      <button type="button" className="ws-btn is-quiet" onClick={() => setCancelAsk(false)} disabled={!!busy}>{c.cancelNo}</button>
    </span>
  ) : <button type="button" className="ws-btn is-quiet mtg-cancel" onClick={() => setCancelAsk(true)} disabled={!!busy}>{c.cancelRequest}</button>);

  let action;
  if (mode === 'offer' && (r.status === 'pending' || r.status === 'proposed')) {
    action = (
      <OfferTimes lang={lang} c={c} r={r} limits={limits} onBack={() => { setMode('answer'); setError(null); }}
        onSent={() => onChanged(c.timesNotice)} />
    );
  } else if (r.status === 'proposed' && r.proposed) {
    const soonest = now + 15 * 60000;
    action = (
      <form className="mtg-answer" onSubmit={confirm} noValidate>
        <h2 id="mtg-choose-h">{c.chooseTitle}</h2>
        <p>{c.chooseText}</p>
        <div className="mtg-choice" role="radiogroup" aria-labelledby="mtg-choose-h">
          {r.proposed.slots.map(s => {
            const gone = Date.parse(s) < soonest;
            return (
              <label key={s} className={`mtg-option${picked === s ? ' is-on' : ''}${gone ? ' is-gone' : ''}`}>
                <input type="radio" name="mtg-slot" value={s} checked={picked === s} disabled={gone || !!busy}
                  onChange={() => { setPicked(s); setError(null); }} />
                <span>
                  <b>{longDay(lang, s, zone)}</b>
                  <small>{timeOf(lang, s, zone)} – {timeOf(lang, Date.parse(s) + r.duration_minutes * 60000, zone)} · {zoneName(zone)}</small>
                </span>
              </label>
            );
          })}
        </div>
        {error && <p className="tk-error" role="alert">{error}</p>}
        <div className="mtg-answer-actions">
          <button type="submit" className="ws-btn is-primary" disabled={!!busy}>
            {busy === 'confirm' ? <LoadingOutlined aria-hidden /> : <CheckOutlined aria-hidden />} {busy === 'confirm' ? c.confirming : c.confirmTime}
          </button>
          <button type="button" className="ws-btn is-ghost" onClick={() => { setMode('offer'); setError(null); }} disabled={!!busy}>{c.noneWork}</button>
          {cancelControl}
        </div>
      </form>
    );
  } else {
    const text = r.status === 'pending' ? c.pendingText
      : r.status === 'confirmed' && r.confirmed_start ? c.confirmedText(moment(lang, c, r.confirmed_start, zone))
      : r.status === 'scheduled' ? c.scheduledText
      : c.closedText;
    action = (
      <div className="mtg-answer">
        <p>{text}</p>
        {error && <p className="tk-error" role="alert">{error}</p>}
        <div className="mtg-answer-actions">
          {r.status === 'pending' && <button type="button" className="ws-btn is-ghost" onClick={() => { setMode('offer'); setError(null); }} disabled={!!busy}>{c.changeTimes}</button>}
          {r.status === 'scheduled' && <Link className="ws-btn is-primary" to={here}>{c.seeMeetings}</Link>}
          {(r.status === 'declined' || r.status === 'cancelled') && <Link className="ws-btn is-primary" to={`${here}?new=1`}><PlusOutlined aria-hidden /> {c.newRequest}</Link>}
          {cancelControl}
        </div>
      </div>
    );
  }

  return (
    <>
      <PageHead title={r.subject} back={goBack} sub={c.requestSub(r.id, topic, shortDate(lang, r.created_at))}>
        {/* Beside the title only while the details panel is under the thread (narrow window). */}
        <span className="tk-head-status"><Status tone={REQUEST_TONE[r.status]}>{c.requestStatus[r.status]}</Status></span>
      </PageHead>
      {notice && <p className="tk-notice" role="status"><CheckOutlined aria-hidden /> {notice}</p>}

      <div className="tk-view">
        <article className="tk-panel tk-thread">
          <ol className="tk-timeline" aria-label={r.subject}>
            {history.map((e, i) => (e.kind === 'event' ? (
              <li key={i} className={`tk-event is-${e.tone}`}>
                <i aria-hidden />
                <span>{e.text}</span>
                <time dateTime={e.at}>{stampOf(lang, e.at, c)}</time>
              </li>
            ) : (
              <li key={i} className={`tk-entry is-${e.by === 'me' ? 'me' : 'support'}`}>
                <span className="tk-ava" aria-hidden>{e.by === 'me' ? me.initials : <CustomerServiceOutlined />}</span>
                <div className="tk-comment">
                  <p className="tk-comment-head">
                    <b>{e.by === 'me' ? me.name : c.team}</b>
                    {e.by === 'me' && me.name !== c.you && <span>{c.you}</span>}
                    <time dateTime={e.at}>{stampOf(lang, e.at, c)}</time>
                  </p>
                  <div className="mtg-comment-body">
                    {e.text && <p className="mtg-comment-text">{e.text}</p>}
                    {e.times && e.times.length > 0 && <TimeList lang={lang} times={e.times} minutes={r.duration_minutes} zone={zone} label={e.label} />}
                  </div>
                </div>
              </li>
            )))}
          </ol>
          <div className="tk-end">{action}</div>
        </article>

        <aside className="tk-panel tk-side" aria-labelledby="mtg-details-h">
          <h2 id="mtg-details-h">{c.details}</h2>
          <dl className="tk-facts">
            <div><dt>{c.facts.status}</dt><dd><Status tone={REQUEST_TONE[r.status]}>{c.requestStatus[r.status]}</Status></dd></div>
            <div><dt>{c.facts.number}</dt><dd>#{r.id}</dd></div>
            <div><dt>{c.facts.about}</dt><dd>{topic}</dd></div>
            <div><dt>{c.facts.length}</dt><dd>{c.duration(r.duration_minutes)}</dd></div>
            <div><dt>{c.facts.zone}</dt><dd>{zoneName(zone)}</dd></div>
            <div><dt>{c.facts.sent}</dt><dd>{stampOf(lang, r.created_at, c)}</dd></div>
            <div><dt>{c.facts.updated}</dt><dd>{stampOf(lang, r.updated_at, c)}</dd></div>
          </dl>
          <p className="tk-privacy"><SafetyCertificateOutlined aria-hidden /> {c.privacy}</p>
        </aside>
      </div>
    </>
  );
}

// ── Times: one line per day and hour ─────────────────────────────────────────

interface SlotRow { key: number; day: string; time: string }
let nextKey = 1;
const newRow = (day = '', time = ''): SlotRow => ({ key: nextKey++, day, time });

/** Every time zone this browser knows (with the device's own), and its offset today. */
function useZones(current: string) {
  return useMemo(() => {
    const known = (Intl as unknown as { supportedValuesOf?: (key: string) => string[] }).supportedValuesOf?.('timeZone') ?? [];
    const zones = Array.from(new Set([current, 'UTC', ...known])).filter(Boolean);
    const now = new Date();
    return zones.map(zone => {
      let offset = '';
      try {
        offset = new Intl.DateTimeFormat('en', { timeZone: zone, timeZoneName: 'shortOffset' }).formatToParts(now).find(p => p.type === 'timeZoneName')?.value || '';
      } catch { /* an old browser: the name alone */ }
      return { zone, label: `${zoneName(zone)}${offset ? ` (${offset})` : ''}` };
    }).sort((a, b) => (a.zone === current ? -1 : b.zone === current ? 1 : a.zone.localeCompare(b.zone)));
  }, [current]);
}

/**
 * The times written in the fields, checked as the server checks them: each line complete, at
 * least `leadMinutes` and at most `daysAhead` days away, never twice the same. Empty lines are
 * left out; at least one time is needed.
 */
function checkSlots(c: MeetingsCopy, rows: SlotRow[], zone: string, limits: MeetingLimits) {
  const errors: Record<number, string> = {};
  const slots: string[] = [];
  const now = Date.now();
  for (const row of rows) {
    if (!row.day && !row.time) continue;
    const at = row.day && row.time ? zonedInstant(row.day, row.time, zone) : NaN;
    if (!Number.isFinite(at)) { errors[row.key] = c.errIncomplete; continue; }
    if (at < now + limits.leadMinutes * 60000) { errors[row.key] = c.errSoon; continue; }
    if (at > now + limits.daysAhead * 86400e3) { errors[row.key] = c.errFar(limits.daysAhead); continue; }
    const iso = new Date(at).toISOString();
    if (slots.includes(iso)) { errors[row.key] = c.errSame; continue; }
    slots.push(iso);
  }
  if (!slots.length && !Object.keys(errors).length && rows[0]) errors[rows[0].key] = c.errNone;
  return { slots, errors, first: rows.find(r => errors[r.key])?.key ?? null };
}

function TimesEditor({ lang, c, id, rows, setRows, errors, setErrors, max, daysAhead }: {
  lang: Lang; c: MeetingsCopy; id: string; rows: SlotRow[]; setRows: (f: (rows: SlotRow[]) => SlotRow[]) => void;
  errors: Record<number, string>; setErrors: (f: (e: Record<number, string>) => Record<number, string>) => void; max: number; daysAhead: number;
}) {
  const today = Date.now();
  const labels = useMemo(() => new Map(QUARTERS.map(q => [q, timeOf(lang, Date.UTC(2020, 0, 1, +q.slice(0, 2), +q.slice(3)), 'UTC')])), [lang]);
  const clear = (key: number) => { if (errors[key]) setErrors(e => { const n = { ...e }; delete n[key]; return n; }); };
  const edit = (key: number, patch: Partial<SlotRow>) => { setRows(list => list.map(r => (r.key === key ? { ...r, ...patch } : r))); clear(key); };
  const add = () => {
    setRows(list => {
      // A new line starts on the day of the last one: offering several hours of one day is quick.
      const last = list[list.length - 1];
      return list.length >= max ? list : [...list, newRow(last?.day || '', '')];
    });
    window.setTimeout(() => document.querySelector<HTMLInputElement>(`#${id} .mtg-slot:last-of-type select`)?.focus(), 0);
  };
  return (
    <div className="mtg-slots" id={id}>
      <div className="mtg-slots-head" aria-hidden><span /><span>{c.day}</span><span>{c.time}</span><span /></div>
      {rows.map((row, i) => (
        <div key={row.key} className={`mtg-slot${errors[row.key] ? ' is-error' : ''}`}>
          <span className="mtg-slot-n" aria-hidden>{i + 1}</span>
          <input type="date" value={row.day} aria-label={`${c.timeN(i + 1)} · ${c.day}`} aria-invalid={!!errors[row.key]}
            min={isoDay(today)} max={isoDay(today + daysAhead * 86400e3)}
            aria-describedby={errors[row.key] ? `${id}-err-${row.key}` : undefined}
            onChange={e => edit(row.key, { day: e.target.value })} />
          <span className="tk-select">
            <select value={row.time} aria-label={`${c.timeN(i + 1)} · ${c.time}`} aria-invalid={!!errors[row.key]}
              aria-describedby={errors[row.key] ? `${id}-err-${row.key}` : undefined}
              onChange={e => edit(row.key, { time: e.target.value })}>
              <option value="">{c.chooseTimeOption}</option>
              {QUARTERS.map(q => <option key={q} value={q}>{labels.get(q)}</option>)}
            </select>
          </span>
          {rows.length > 1 ? (
            <button type="button" className="ws-btn is-quiet mtg-slot-remove" aria-label={c.removeTimeN(i + 1)}
              onClick={() => { setRows(list => list.filter(r => r.key !== row.key)); clear(row.key); }}>
              <CloseOutlined aria-hidden /><span>{c.removeTime}</span>
            </button>
          ) : <span />}
          {errors[row.key] && <p id={`${id}-err-${row.key}`} className="mtg-slot-error" role="alert">{errors[row.key]}</p>}
        </div>
      ))}
      {rows.length < max && (
        <button type="button" className="ws-btn is-ghost mtg-add" onClick={add}><PlusOutlined aria-hidden /> {c.addTime}</button>
      )}
    </div>
  );
}

function ZoneSelect({ c, id, zone, setZone, zones, mine }: {
  c: MeetingsCopy; id: string; zone: string; setZone: (z: string) => void; zones: { zone: string; label: string }[]; mine: string;
}) {
  return (
    <div className="tk-field">
      <label htmlFor={id}>{c.zone}</label>
      <span className="tk-select mtg-zone">
        <select id={id} value={zone} onChange={e => setZone(e.target.value)}>
          {zones.map(z => <option key={z.zone} value={z.zone}>{z.label}</option>)}
        </select>
      </span>
      {zone === mine && <p className="tk-help"><span>{c.zoneHint}</span></p>}
    </div>
  );
}

/** New times for a request (none of the suggested ones suits, or the learner's plans changed). */
function OfferTimes({ lang, c, r, limits, onBack, onSent }: {
  lang: Lang; c: MeetingsCopy; r: MeetingRequest; limits: MeetingLimits; onBack: () => void; onSent: () => Promise<void>;
}) {
  const mine = useMemo(deviceZone, []);
  const zones = useZones(r.timezone || mine);
  const [zone, setZone] = useState(r.timezone || mine);
  // Changing their own times starts from them; answering a suggestion starts from an empty line.
  const [rows, setRows] = useState<SlotRow[]>(() => {
    const kept = r.status === 'pending'
      ? r.slots.filter(s => Date.parse(s) > Date.now()).slice(0, limits.slotsMax).map(s => { const w = wallOf(s, r.timezone); return newRow(w.day, w.time); })
      : [];
    return kept.length ? kept : [newRow()];
  });
  const [errors, setErrors] = useState<Record<number, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const check = checkSlots(c, rows, zone, limits);
    setErrors(check.errors);
    setFormError(null);
    if (check.first !== null) return;
    setBusy(true);
    try {
      await offerTimes(r.id, { slots: check.slots, timezone: zone });
      await onSent();
    } catch (err) {
      setFormError(meetingsError(c, err));
      setBusy(false);
    }
  };

  return (
    <form className="mtg-answer" onSubmit={submit} noValidate>
      <h2>{c.offerTitle}</h2>
      <p>{c.offerText}</p>
      <ZoneSelect c={c} id="mtg-offer-zone" zone={zone} setZone={z => { setZone(z); setErrors({}); }} zones={zones} mine={mine} />
      <TimesEditor lang={lang} c={c} id="mtg-offer-times" rows={rows} setRows={setRows} errors={errors} setErrors={setErrors}
        max={limits.slotsMax} daysAhead={limits.daysAhead} />
      {formError && <p className="tk-error" role="alert">{formError}</p>}
      <div className="mtg-answer-actions">
        <button type="submit" className="ws-btn is-primary" disabled={busy}>
          {busy && <LoadingOutlined aria-hidden />} {busy ? c.sendingTimes : c.sendTimes}
        </button>
        <button type="button" className="ws-btn is-ghost" onClick={onBack} disabled={busy}>{c.cancel}</button>
      </div>
    </form>
  );
}

// ── A new request ────────────────────────────────────────────────────────────

function RequestForm({ lang, c, limits, topics, open, back, onSent }: {
  lang: Lang; c: MeetingsCopy; limits: MeetingLimits; topics: RequestTopic[]; open: number; back: string; onSent: (id: number) => Promise<void>;
}) {
  const mine = useMemo(deviceZone, []);
  const zones = useZones(mine);
  const [topic, setTopic] = useState<RequestTopic>(topics[0] ?? 'speaking');
  const [subject, setSubject] = useState('');
  const [zone, setZone] = useState(mine);
  const [duration, setDuration] = useState(limits.durations.includes(30) ? 30 : limits.durations[0] ?? 30);
  const [rows, setRows] = useState<SlotRow[]>(() => [newRow()]);
  const [slotErrors, setSlotErrors] = useState<Record<number, string>>({});
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ subject?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);
  const subjectRef = useRef<HTMLInputElement>(null);
  const full = open >= limits.pendingMax;

  useEffect(() => { subjectRef.current?.focus(); }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy || full) return;
    const next: typeof errors = {};
    if (subject.trim().length < limits.subjectMin) next.subject = c.errSubject(limits.subjectMin);
    const check = checkSlots(c, rows, zone, limits);
    setErrors(next);
    setSlotErrors(check.errors);
    if (next.subject) { subjectRef.current?.focus(); return; }
    if (check.first !== null) {
      document.querySelector<HTMLElement>('#mtg-new-times .mtg-slot.is-error input, #mtg-new-times .mtg-slot.is-error select')?.focus();
      return;
    }
    setBusy(true);
    try {
      const { request } = await askForMeeting({
        topic, subject: subject.trim(), message: message.trim(), slots: check.slots, duration_minutes: duration, timezone: zone,
      });
      await onSent(request.id);
    } catch (err) {
      const code = (err as { code?: string }).code;
      if (code === 'SUBJECT_REQUIRED') { setErrors({ subject: meetingsError(c, err) }); subjectRef.current?.focus(); }
      else setErrors({ form: meetingsError(c, err) });
      setBusy(false);
    }
  };

  return (
    <>
      <PageHead title={c.formTitle} sub={c.formSub} back={{ to: back, label: c.back }} />
      <div className="tk-view">
        <form className="tk-panel tk-form" onSubmit={submit} noValidate>
          {full && <p className="tk-error" role="alert">{c.full(limits.pendingMax)}</p>}
          <div className="tk-field">
            <label htmlFor="mtg-topic">{c.topicLabel}</label>
            <span className="tk-select">
              <select id="mtg-topic" value={topic} onChange={e => setTopic(e.target.value as RequestTopic)}>
                {topics.map(k => <option key={k} value={k}>{c.topics[k] ?? k}</option>)}
              </select>
            </span>
          </div>

          <div className="tk-field">
            <label htmlFor="mtg-subject">{c.subject} <span aria-hidden>*</span></label>
            <input id="mtg-subject" ref={subjectRef} type="text" value={subject} maxLength={limits.subjectMax} required autoComplete="off"
              placeholder={c.subjectPlaceholder} aria-invalid={!!errors.subject} aria-describedby="mtg-subject-help"
              onChange={e => { setSubject(e.target.value); if (errors.subject) setErrors(x => ({ ...x, subject: undefined })); }} />
            <p id="mtg-subject-help" className={`tk-help${errors.subject ? ' is-error' : ''}`} role={errors.subject ? 'alert' : undefined}>
              <span>{errors.subject || c.subjectHint}</span><span className="tk-counter">{subject.length}/{limits.subjectMax}</span>
            </p>
          </div>

          <fieldset className="mtg-when" aria-describedby="mtg-when-hint">
            <legend>{c.whenLegend} <span aria-hidden>*</span></legend>
            <p id="mtg-when-hint" className="tk-help"><span>{c.whenHint(limits.slotsMax)}</span></p>
            <div className="mtg-when-meta">
              <div className="tk-field">
                <label htmlFor="mtg-length">{c.length}</label>
                <span className="tk-select">
                  <select id="mtg-length" value={duration} onChange={e => setDuration(Number(e.target.value))}>
                    {limits.durations.map(m => <option key={m} value={m}>{c.duration(m)}</option>)}
                  </select>
                </span>
              </div>
              <ZoneSelect c={c} id="mtg-zone" zone={zone} setZone={z => { setZone(z); setSlotErrors({}); }} zones={zones} mine={mine} />
            </div>
            <TimesEditor lang={lang} c={c} id="mtg-new-times" rows={rows} setRows={setRows} errors={slotErrors} setErrors={setSlotErrors}
              max={limits.slotsMax} daysAhead={limits.daysAhead} />
          </fieldset>

          <div className="tk-field">
            <label htmlFor="mtg-message">{c.message} <small>({c.optional})</small></label>
            <textarea id="mtg-message" value={message} maxLength={limits.messageMax} rows={5}
              placeholder={c.messagePlaceholder} aria-describedby="mtg-message-help" onChange={e => setMessage(e.target.value)} />
            <p id="mtg-message-help" className="tk-help">
              <span>{c.messageHint}</span><span className="tk-counter">{message.length}/{limits.messageMax}</span>
            </p>
          </div>

          {errors.form && <p className="tk-error" role="alert">{errors.form}</p>}
          <div className="tk-form-actions">
            <button type="submit" className="ws-btn is-primary" disabled={busy || full}>
              {busy && <LoadingOutlined aria-hidden />} {busy ? c.sending : c.send}
            </button>
            <Link className="ws-btn is-ghost" to={back}>{c.cancel}</Link>
          </div>
        </form>

        <aside className="tk-panel tk-side">
          <h2>{c.tipsTitle}</h2>
          <ol className="tk-tips">{c.tips.map(t => <li key={t}>{t}</li>)}</ol>
          <p className="tk-privacy"><SafetyCertificateOutlined aria-hidden /> {c.privacy}</p>
        </aside>
      </div>
    </>
  );
}

// ── Signed out ───────────────────────────────────────────────────────────────

function Guest({ lang, c }: { lang: Lang; c: MeetingsCopy }) {
  const { pathname, search } = useLocation();
  const next = pathname + search;
  return (
    <section className="tk-guest">
      <div className="lp-wrap">
        <div className="tk-guest-card">
          <h1>{c.guestTitle}</h1>
          <p>{c.guestText}</p>
          <div className="lp-hero-ctas">
            <Link to={accountPath('signIn', lang, next)} className="lp-btn lp-btn-primary">{c.signIn}</Link>
            <Link to={accountPath('signUp', lang, next)} className="lp-btn lp-btn-ghost">{c.signUp}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
