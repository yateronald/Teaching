// Admin → Online courses → Support: the help desk of the learning space.
// The tickets are a table (active, unread, resolved, closed, archived, all), as
// on the Learners page; a ticket opens as its own view: the conversation as a
// thread of comments with the answer box under it, and beside it the status,
// the learner and the facts of the ticket.
// The chosen ticket is kept in the address (?ticket=10001) so a link opens it.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Alert, App, Button, ConfigProvider, Dropdown, Input, Pagination, Segmented, Select, Skeleton, Table, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  ArrowLeftOutlined, CheckCircleOutlined, CopyOutlined, DownOutlined, EyeInvisibleOutlined, FlagFilled, InboxOutlined,
  LockOutlined, ReloadOutlined, RollbackOutlined, SearchOutlined, StopOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../../../contexts/AuthContext';
import { HELP_EVENT, publishHelpCounts, type SupportArrival } from '../../../../hooks/useHelpAlerts';
import useResponsive from '../../../../hooks/useResponsive';
import { ApiError } from '../../../Org/orgModel';
import OnlineCoursesNav from '../OnlineCoursesNav';
import {
  CATEGORY_LABEL, PLAN_LABEL, ROLE_LABEL, STATUS_LABEL, VIEWS, agoOf, dayOf, stampOf, supportApi,
  type AdminMessage, type AdminThread, type AdminTicket, type AdminTicketList, type TicketPriority, type TicketStatus, type TicketView,
} from './api';
import '../OnlineLearners.css';
import './help.css';

const VIEW_LABEL: Record<TicketView, string> = {
  active: 'Active', unread: 'Unread', resolved: 'Resolved', closed: 'Closed', archived: 'Archived', all: 'All',
};
const EMPTY_TEXT: Record<TicketView, string> = {
  active: 'No ticket is waiting. New tickets appear here the moment a learner writes.',
  unread: 'Everything has been read.',
  resolved: 'No resolved ticket here. Resolved tickets stay here until you archive them.',
  closed: 'No closed ticket here.',
  archived: 'The archive is empty. Resolved and closed tickets can be moved here.',
  all: 'No ticket yet.',
};
/** The statuses an administrator sets by hand, in the order of a ticket's life. */
const SETTABLE: TicketStatus[] = ['received', 'in_progress', 'resolved', 'closed'];
const MAX = { message: 4000, note: 2000 };

const isView = (v: string | null): v is TicketView => VIEWS.includes(v as TicketView);
const idOf = (v: string | null) => {
  const m = /(\d{5,15})$/.exec(String(v || '').trim());
  return m ? Number(m[1]) : null;
};
const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]?.toUpperCase()).join('') || '?';

/** "Chrome on Windows" from what the browser said about itself. */
function deviceOf(ua?: string | null): string | null {
  if (!ua) return null;
  const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox'
    : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Browser';
  const os = /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Windows/.test(ua) ? 'Windows'
    : /Mac OS X/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : '';
  return os ? `${browser} on ${os}` : browser;
}

type ListState = 'loading' | 'ready' | 'error' | 'notReady';
type ThreadState = 'idle' | 'loading' | 'ready' | 'missing' | 'error';

export default function SupportDesk() {
  const { apiCall } = useAuth();
  const { message } = App.useApp();
  const r = useResponsive();
  const [params, setParams] = useSearchParams();

  // The session's call changes with every render of the session: kept behind one stable door.
  const door = useRef(apiCall);
  door.current = apiCall;
  const api = useMemo(() => supportApi((endpoint, options) => door.current(endpoint, options)), []);

  const view: TicketView = isView(params.get('view')) ? (params.get('view') as TicketView) : 'active';
  const openId = idOf(params.get('ticket'));

  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [list, setList] = useState<AdminTicketList | null>(null);
  const [listState, setListState] = useState<ListState>('loading');
  const [thread, setThread] = useState<AdminThread | null>(null);
  const [threadState, setThreadState] = useState<ThreadState>('idle');
  const [busy, setBusy] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());

  const patch = useCallback((change: Record<string, string | null>) => {
    setParams(prev => {
      const next = new URLSearchParams(prev);
      Object.entries(change).forEach(([k, v]) => { if (v == null || v === '') next.delete(k); else next.set(k, v); });
      return next;
    }, { replace: false });
  }, [setParams]);

  // The search waits for the end of the typing.
  useEffect(() => {
    const timer = window.setTimeout(() => { setQuery(search.trim()); setPage(1); }, 350);
    return () => window.clearTimeout(timer);
  }, [search]);

  // What the list shows now: an answer to an older question is dropped.
  const want = useRef({ key: '', view, query, category, page });
  want.current = { key: `${view}|${query}|${category}|${page}`, view, query, category, page };
  const loadList = useCallback(async (quiet = false) => {
    const asked = want.current;
    if (!quiet) setListState(s => (s === 'ready' ? s : 'loading'));
    try {
      const data = await api.list({ view: asked.view, q: asked.query, category: asked.category, page: asked.page });
      if (asked.key !== want.current.key) return;
      setList(data);
      setListState('ready');
      publishHelpCounts({ support: data.alerts.unread });
    } catch (err) {
      if (asked.key !== want.current.key) return;
      if (err instanceof ApiError && err.code === 'NOT_READY') setListState('notReady');
      else if (!quiet) setListState('error');
    }
  }, [api]);

  useEffect(() => { void loadList(); }, [loadList, view, query, category, page]);

  const opened = useRef<number | null>(null);
  opened.current = openId;
  const loadThread = useCallback(async (id: number, { quiet = false, peek = false } = {}) => {
    if (!quiet) setThreadState('loading');
    try {
      const data = await api.thread(id, peek);
      if (opened.current !== id) return;
      setThread(data);
      setThreadState('ready');
      publishHelpCounts({ support: data.alerts.unread });
      // Read now: its red number leaves the list without waiting for the next reload.
      if (data.read) setList(l => (l ? { ...l, tickets: l.tickets.map(t => (t.id === id ? { ...t, unread: 0 } : t)), alerts: data.alerts } : l));
    } catch (err) {
      if (opened.current !== id) return;
      if (err instanceof ApiError && err.code === 'NOT_READY') { setListState('notReady'); return; }
      if (!quiet) setThreadState(err instanceof ApiError && err.status === 404 ? 'missing' : 'error');
    }
  }, [api]);

  useEffect(() => {
    if (!openId) { setThread(null); setThreadState('idle'); return; }
    setThread(t => (t && t.ticket.id === openId ? t : null));
    void loadThread(openId);
  }, [openId, loadThread]);

  // Live: a learner wrote, or another administrator did something. The lists follow, and the open
  // conversation too (left unread while this tab is in the background: nobody has seen it).
  const stale = useRef(false);
  useEffect(() => {
    let timer = 0;
    const onArrive = (e: Event) => {
      const d = (e as CustomEvent<SupportArrival>).detail || ({} as SupportArrival);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { void loadList(true); }, 400);
      if (d.id && d.id === opened.current) {
        const hidden = document.visibilityState !== 'visible';
        if (hidden) stale.current = true;
        // "Mark unread" must stay unread: its own live event never reads the ticket again.
        void loadThread(d.id, { quiet: true, peek: hidden || d.kind === 'unread' });
      }
    };
    const onShow = () => {
      if (document.visibilityState !== 'visible') return;
      setNow(Date.now());
      if (stale.current && opened.current) { stale.current = false; void loadThread(opened.current, { quiet: true }); }
    };
    window.addEventListener(HELP_EVENT, onArrive);
    document.addEventListener('visibilitychange', onShow);
    // A slow reload, in case a live event was missed.
    const poll = window.setInterval(() => { setNow(Date.now()); if (document.visibilityState === 'visible') void loadList(true); }, 60_000);
    return () => {
      window.removeEventListener(HELP_EVENT, onArrive);
      document.removeEventListener('visibilitychange', onShow);
      window.clearTimeout(timer);
      window.clearInterval(poll);
    };
  }, [loadList, loadThread]);

  /** Any change to the open ticket: the server answers the conversation as it is now. */
  const act = useCallback(async (key: string, run: () => Promise<AdminThread>, done?: string): Promise<boolean> => {
    setBusy(key);
    try {
      const data = await run();
      setThread(data);
      setThreadState('ready');
      publishHelpCounts({ support: data.alerts.unread });
      if (done) message.success(done);
      void loadList(true);
      return true;
    } catch (err) {
      message.error(err instanceof ApiError ? err.message : 'The change could not be saved. Check your connection and try again.');
      return false;
    } finally {
      setBusy(null);
    }
  }, [loadList, message]);

  const counts = list?.counts || {};
  const tickets = list?.tickets || [];
  const filtered = !!(query || category);
  const empty = (
    <div className="ol-empty">
      <span className="ol-empty-ic"><InboxOutlined /></span>
      <strong>{filtered ? 'No ticket matches this search' : 'Nothing here'}</strong>
      <span>{filtered ? 'Try another word, or all topics.' : EMPTY_TEXT[view]}</span>
    </div>
  );

  const columns: ColumnsType<AdminTicket> = [
    {
      title: 'Ticket', key: 'ticket',
      render: (_, t) => (
        <div className="hd-cell">
          <div className="hd-cell-subject">
            {t.unread > 0 && <UnreadBadge n={t.unread} />}
            {t.priority === 'high' && <FlagFilled className="hd-flag" aria-label="High priority" />}
            <span>{t.subject}</span>
          </div>
          <div className="hd-cell-sub"><span className="hd-ref">{t.ref}</span> · {t.last_by === 'admin' ? 'Support: ' : ''}{t.preview || '—'}</div>
        </div>
      ),
    },
    {
      title: 'Learner', key: 'learner', width: 250,
      render: (_, t) => (
        <div className="ol-person">
          <span className="ol-avatar is-learner" aria-hidden>{initials(t.learner.name)}</span>
          <div className="ol-person-text">
            <div className="ol-person-name"><span>{t.learner.name}</span></div>
            <div className="ol-person-sub">{t.learner.email}</div>
          </div>
        </div>
      ),
    },
    { title: 'Topic', key: 'topic', width: 150, render: (_, t) => CATEGORY_LABEL[t.category] || t.category },
    {
      title: 'Status', key: 'status', width: 150,
      render: (_, t) => <div className="hd-cell-status"><StatusPill status={t.status} />{t.archived && <span className="hd-tag">Archived</span>}</div>,
    },
    {
      title: 'Last activity', key: 'last', width: 140,
      render: (_, t) => (
        <div className="ol-when" title={stampOf(t.last_at)}>
          <span>{agoOf(t.last_at, now)}</span>
          <em>{t.last_by === 'admin' ? 'by support' : 'by the learner'}</em>
        </div>
      ),
    },
  ];

  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#4f46e5', fontSize: 13, borderRadius: 8 } }}>
      <div className="ol hd">
        <header className="ol-header">
          <div>
            <div className="ol-overline">Online courses</div>
            <h1 className="ol-title">Support</h1>
            <p className="ol-subtitle">The tickets of the learners: read, answer, follow each request to its end.</p>
          </div>
          <div className="ol-header-actions">
            <OnlineCoursesNav current="support" />
          </div>
        </header>

        {listState === 'notReady' ? <NotInstalled what="Support" /> : openId ? (
          /* ── One ticket ── */
          <>
            {threadState === 'loading' && !thread && <div className="ol-panel hd-pad"><Skeleton active avatar paragraph={{ rows: 8 }} /></div>}
            {(threadState === 'missing' || threadState === 'error') && (
              <div className="ol-panel">
                <div className="ol-empty">
                  <strong>{threadState === 'missing' ? 'This ticket does not exist' : 'The conversation could not be loaded'}</strong>
                  <span>{threadState === 'missing' ? 'It may have been opened from an old link.' : 'Check your connection and try again.'}</span>
                  <div className="hd-row">
                    {threadState === 'error' && <Button type="primary" onClick={() => void loadThread(openId)}>Try again</Button>}
                    <Button onClick={() => patch({ ticket: null })}>Back to the tickets</Button>
                  </div>
                </div>
              </div>
            )}
            {thread && (threadState === 'ready' || threadState === 'loading') && (
              <TicketView key={thread.ticket.id} thread={thread} busy={busy} api={api} act={act}
                onBack={() => patch({ ticket: null })} onOpen={id => patch({ ticket: String(id) })} />
            )}
          </>
        ) : (
          /* ── The tickets ── */
          <>
            <div className="ol-nav-bar">
              <div className="ol-nav-tabs" role="tablist" aria-label="Ticket lists">
                {VIEWS.map(v => {
                  const n = counts[v] ?? 0;
                  return (
                    <button key={v} type="button" role="tab" aria-selected={view === v} className={`ol-nav-tab${view === v ? ' is-active' : ''}`}
                      onClick={() => { setPage(1); patch({ view: v === 'active' ? null : v }); }}>
                      <span>{VIEW_LABEL[v]}</span>
                      {list && <span className={`ol-nav-count${v === 'unread' && n > 0 ? ' is-alert' : ''}`}>{n}</span>}
                    </button>
                  );
                })}
              </div>
              <Button icon={<ReloadOutlined />} onClick={() => { setNow(Date.now()); void loadList(); }}>Refresh</Button>
            </div>

            <section className="ol-panel" aria-label="Tickets">
              <div className="ol-toolbar">
                <Input allowClear className="ol-search hd-search" prefix={<SearchOutlined />} placeholder="Subject, learner, email or LF-number" value={search}
                  maxLength={80} onChange={e => setSearch(e.target.value)} aria-label="Search the tickets" />
                <div className="ol-toolbar-end">
                  <Select value={category} onChange={v => { setCategory(v); setPage(1); }} aria-label="Topic" popupMatchSelectWidth={false} className="ol-filter-sel"
                    options={[{ value: '', label: 'All topics' }, ...(list?.categories || Object.keys(CATEGORY_LABEL)).map(c => ({ value: c, label: CATEGORY_LABEL[c] || c }))]} />
                  {list && <span className="ol-count">{list.total} {list.total === 1 ? 'ticket' : 'tickets'}</span>}
                </div>
              </div>

              {listState === 'error' ? (
                <div className="ol-empty">
                  <strong>The tickets could not be loaded</strong>
                  <span>Check your connection and try again.</span>
                  <Button size="small" onClick={() => void loadList()}>Try again</Button>
                </div>
              ) : r.isMobile ? (
                listState === 'loading' && !list ? <div className="hd-pad"><Skeleton active paragraph={{ rows: 6 }} /></div>
                  : tickets.length === 0 ? empty : (
                    <>
                      <div className="ol-cards">
                        {tickets.map(t => (
                          <button key={t.id} type="button" className={`ol-card hd-card${t.unread ? ' is-unread' : ''}`} onClick={() => patch({ ticket: String(t.id) })}>
                            <span className="hd-cell-subject">
                              {t.unread > 0 && <UnreadBadge n={t.unread} />}
                              {t.priority === 'high' && <FlagFilled className="hd-flag" aria-label="High priority" />}
                              <span>{t.subject}</span>
                            </span>
                            <span className="hd-cell-sub">{t.learner.name} · {t.ref} · {agoOf(t.last_at, now)}</span>
                            <span className="hd-cell-status"><StatusPill status={t.status} />{t.archived && <span className="hd-tag">Archived</span>}</span>
                          </button>
                        ))}
                      </div>
                      {list && list.total > list.pageSize && (
                        <div className="hd-pages"><Pagination simple size="small" current={list.page} pageSize={list.pageSize} total={list.total} onChange={setPage} /></div>
                      )}
                    </>
                  )
              ) : (
                <Table<AdminTicket>
                  className="ol-table hd-table"
                  rowKey="id"
                  tableLayout="fixed"
                  columns={columns}
                  dataSource={tickets}
                  loading={listState === 'loading'}
                  scroll={{ x: 940 }}
                  locale={{ emptyText: empty }}
                  onRow={t => ({
                    onClick: () => patch({ ticket: String(t.id) }),
                    onKeyDown: e => { if (e.key === 'Enter') patch({ ticket: String(t.id) }); },
                    tabIndex: 0,
                    className: `ol-row${t.unread ? ' is-unread' : ''}`,
                  })}
                  pagination={list && list.total > list.pageSize
                    ? { current: list.page, pageSize: list.pageSize, total: list.total, showSizeChanger: false, onChange: setPage }
                    : false}
                />
              )}
            </section>
          </>
        )}
      </div>
    </ConfigProvider>
  );
}

/** The page before migration 047 has run on this server. */
export function NotInstalled({ what }: { what: string }) {
  return (
    <Alert type="info" showIcon className="hd-setup"
      message={`${what} is not installed on this server yet`}
      description={(
        <>
          The tables are created by migration 047. On the server, run <code>node backend/database/run-support-feedback-migration.js</code>,
          then reload this page. Nothing else changes until then: learners simply do not see the pages yet.
        </>
      )} />
  );
}

/** The status of a ticket: a dot and a word, as the roles on the Learners page. */
export function StatusPill({ status }: { status: TicketStatus }) {
  return <span className={`ol-role-pill hd-status is-${status}`}><i aria-hidden />{STATUS_LABEL[status]}</span>;
}

function UnreadBadge({ n }: { n: number }) {
  return <span className="hd-badge" aria-label={`${n} unread ${n === 1 ? 'message' : 'messages'}`}>{n > 99 ? '99+' : n}</span>;
}

function TicketView({ thread, busy, api, act, onBack, onOpen }: {
  thread: AdminThread;
  busy: string | null;
  api: ReturnType<typeof supportApi>;
  act: (key: string, run: () => Promise<AdminThread>, done?: string) => Promise<boolean>;
  onBack: () => void;
  onOpen: (id: number) => void;
}) {
  const { message, modal } = App.useApp();
  const t = thread.ticket;
  const closed = t.status === 'closed';
  const ended = t.status === 'resolved' || closed;
  const [mode, setMode] = useState<'reply' | 'note'>('reply');
  const [text, setText] = useState({ reply: '', note: '' });
  // The "send and…" menu is closed by hand: its button is disabled while sending, and would otherwise stay open.
  const [more, setMore] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const count = thread.messages.length;

  // The newest message is at the bottom: a long conversation opens there, where the answer is
  // written, and follows a new message.
  const seen = useRef(0);
  useEffect(() => {
    const first = seen.current === 0;
    if (count && (first ? count > 3 : count > seen.current)) end.current?.scrollIntoView({ block: 'end' });
    seen.current = count;
  }, [count]);

  const body = text[mode].trim();
  const limit = mode === 'reply' ? MAX.message : MAX.note;
  const send = async (status?: 'resolved' | 'closed') => {
    if (!body || busy) return;
    const ok = mode === 'note'
      ? await act('send', () => api.note(t.id, body), 'Note saved')
      : await act('send', () => api.reply(t.id, body, status), status === 'resolved' ? 'Answer sent, ticket resolved' : status === 'closed' ? 'Answer sent, ticket closed' : 'Answer sent');
    if (ok) setText(x => ({ ...x, [mode]: '' }));
  };
  const copy = (value: string, what: string) => {
    void navigator.clipboard?.writeText(value).then(() => message.success(`${what} copied`), () => message.error('Could not copy'));
  };
  const setStatus = (status: TicketStatus) => {
    if (status === t.status || busy) return;
    if (status === 'closed') {
      modal.confirm({
        title: 'Close this ticket?',
        content: 'The learner will not be able to reply any more. You can reopen it later.',
        okText: 'Close the ticket', cancelText: 'Cancel',
        onOk: () => { void act('status', () => api.status(t.id, 'closed'), 'Ticket closed'); },
      });
      return;
    }
    void act('status', () => api.status(t.id, status), `Marked as ${STATUS_LABEL[status].toLowerCase()}`);
  };
  const who = (m: AdminMessage) => (m.role === 'learner' ? t.learner.name : m.author || 'Administrator');
  const device = deviceOf(t.context.browser);

  return (
    <div className="hd-ticket">
      <div className="hd-bar">
        <Button icon={<ArrowLeftOutlined />} onClick={onBack}>Tickets</Button>
        <div className="hd-bar-end">
          <label className="hd-set">
            <span>Status</span>
            <Select value={t.status} aria-label="Status of the ticket" disabled={!!busy} loading={busy === 'status'} popupMatchSelectWidth={false}
              onChange={setStatus}
              options={[
                ...(t.status === 'open' ? [{ value: 'open' as TicketStatus, label: <StatusOption status="open" />, disabled: true }] : []),
                ...SETTABLE.map(s => ({ value: s, label: <StatusOption status={s} /> })),
              ]} />
          </label>
          <label className="hd-set">
            <span>Priority</span>
            <Select value={t.priority} aria-label="Priority" disabled={!!busy} popupMatchSelectWidth={false}
              onChange={(p: TicketPriority) => void act('priority', () => api.priority(t.id, p))}
              options={[{ value: 'low', label: 'Low' }, { value: 'normal', label: 'Normal' }, { value: 'high', label: 'High' }]} />
          </label>
          <Tooltip title="Keep it in the unread list, for later">
            <Button icon={<EyeInvisibleOutlined />} disabled={!!busy} loading={busy === 'unread'}
              onClick={() => void act('unread', () => api.unread(t.id), 'Marked as unread').then(ok => { if (ok) onBack(); })}>Mark unread</Button>
          </Tooltip>
          {t.archived ? (
            <Button icon={<RollbackOutlined />} disabled={!!busy} loading={busy === 'archive'}
              onClick={() => void act('archive', () => api.archive(t.id, false), 'Taken out of the archive')}>Unarchive</Button>
          ) : (
            <Tooltip title={ended ? 'Move it out of the lists. The learner still sees it in their history.' : 'Only a resolved or closed ticket can be archived'}>
              <Button icon={<InboxOutlined />} disabled={!!busy || !ended} loading={busy === 'archive'}
                onClick={() => void act('archive', () => api.archive(t.id, true), 'Ticket archived')}>Archive</Button>
            </Tooltip>
          )}
        </div>
      </div>

      <div className="hd-cols">
        {/* ── The conversation ── */}
        <section className="ol-panel hd-conv" aria-label="Conversation">
          <header className="ol-panel-head hd-conv-head">
            <div>
              <h2>{t.priority === 'high' && <FlagFilled className="hd-flag" aria-label="High priority" />}{t.subject}</h2>
              <p className="hd-conv-meta">
                <button type="button" className="hd-ref is-copy" onClick={() => copy(t.ref, 'Ticket number')} title="Copy the ticket number">{t.ref} <CopyOutlined aria-hidden /></button>
                <span>{t.learner.name}</span>
                <span>{CATEGORY_LABEL[t.category] || t.category}</span>
                {t.lang && <span>{t.lang.toUpperCase()}</span>}
                {t.archived && <span className="hd-tag">Archived</span>}
              </p>
            </div>
            <StatusPill status={t.status} />
          </header>

          <ol className="hd-timeline" role="log" aria-label="Messages">
            {thread.messages.map(m => {
              if (m.kind === 'status') {
                return (
                  <li key={m.id} className={`hd-event is-${m.status || 'open'}`}>
                    <i aria-hidden />
                    {m.role === 'learner' && m.status === 'open'
                      ? <span><b>{who(m)}</b> (learner) reopened the ticket</span>
                      : <span><b>{who(m)}</b>{m.role === 'learner' ? ' (learner)' : ''} set the ticket to <b>{m.status ? STATUS_LABEL[m.status] : '—'}</b></span>}
                    <time dateTime={m.at}>{stampOf(m.at)}</time>
                  </li>
                );
              }
              const kind = m.kind === 'note' ? 'note' : m.role === 'admin' ? 'team' : 'learner';
              return (
                <li key={m.id} className={`hd-entry is-${kind}`}>
                  <span className="ol-avatar" aria-hidden>{kind === 'note' ? <LockOutlined /> : initials(who(m))}</span>
                  <div className="hd-comment">
                    <p className="hd-comment-head">
                      <b>{who(m)}</b>
                      <span>{kind === 'note' ? 'Internal note · never shown to the learner' : kind === 'team' ? 'Support' : 'Learner'}</span>
                      <time dateTime={m.at}>{stampOf(m.at)}</time>
                    </p>
                    <p className="hd-comment-body">{m.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="hd-composer" ref={end}>
            {closed ? (
              <div className="hd-closed">
                <p><StopOutlined aria-hidden /> This ticket is closed: nobody can write in it. Reopen it to answer.</p>
                <Button icon={<RollbackOutlined />} disabled={!!busy} loading={busy === 'status'}
                  onClick={() => void act('status', () => api.status(t.id, 'in_progress'), 'Ticket reopened')}>Reopen</Button>
              </div>
            ) : (
              <>
                <Segmented value={mode} onChange={v => setMode(v as 'reply' | 'note')} aria-label="What to write"
                  options={[{ value: 'reply', label: 'Reply to the learner' }, { value: 'note', label: <span><LockOutlined aria-hidden /> Internal note</span> }]} />
                <Input.TextArea value={text[mode]} maxLength={limit} autoSize={{ minRows: 4, maxRows: 12 }} className={mode === 'note' ? 'is-note' : undefined}
                  aria-label={mode === 'reply' ? 'Your answer to the learner' : 'Note for the administrators'}
                  placeholder={mode === 'reply' ? `Write your answer to ${t.learner.name}…` : 'A note for the team. The learner never sees it.'}
                  onChange={e => setText(x => ({ ...x, [mode]: e.target.value }))}
                  onKeyDown={e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); void send(); } }} />
                <div className="hd-send">
                  <span className="hd-hint">
                    {mode === 'reply'
                      ? <>Ctrl + Enter to send. {t.learner_unread > 0 ? `The learner has ${t.learner_unread} unread ${t.learner_unread === 1 ? 'update' : 'updates'}.` : 'The learner gets an email when they are not on the site.'}</>
                      : 'Only administrators see notes.'}
                    <span className="hd-counter">{text[mode].length}/{limit}</span>
                  </span>
                  {mode === 'note' ? (
                    <Button type="primary" disabled={!body || !!busy} loading={busy === 'send'} onClick={() => void send()}>Save note</Button>
                  ) : (
                    <Dropdown.Button type="primary" disabled={!body || !!busy} loading={busy === 'send'} icon={<DownOutlined aria-label="More ways to send" />} onClick={() => void send()}
                      open={more && !!body && !busy} onOpenChange={setMore}
                      menu={{
                        items: [
                          { key: 'resolved', icon: <CheckCircleOutlined />, label: 'Send and mark as resolved' },
                          { key: 'closed', icon: <StopOutlined />, label: 'Send and close the ticket' },
                        ],
                        onClick: ({ key }) => { setMore(false); void send(key as 'resolved' | 'closed'); },
                      }}>
                      Send answer
                    </Dropdown.Button>
                  )}
                </div>
              </>
            )}
          </div>
        </section>

        {/* ── The learner, and the facts of the ticket ── */}
        <aside className="hd-side">
          <section className="ol-panel hd-box" aria-label="Learner">
            <h3>Learner</h3>
            <div className="ol-person">
              <span className="ol-avatar is-learner" aria-hidden>{initials(t.learner.name)}</span>
              <div className="ol-person-text">
                <div className="ol-person-name"><span>{t.learner.name}</span></div>
                <div className="ol-person-sub">
                  <button type="button" className="ol-email-copy" onClick={() => copy(t.learner.email, 'Email')} title="Copy the email">{t.learner.email} <CopyOutlined aria-hidden /></button>
                </div>
              </div>
            </div>
            <dl className="hd-facts">
              <div><dt>Account</dt><dd>{ROLE_LABEL[t.learner.role] || t.learner.role}{t.learner.country ? ` · ${t.learner.country}` : ''}</dd></div>
              <div><dt>Member since</dt><dd>{dayOf(t.learner.since)}</dd></div>
              <div>
                <dt>Plan today</dt>
                <dd>
                  {t.learner.plans.length === 0 ? 'Free' : t.learner.plans.map(p => (
                    <span key={p.tier} className="hd-plan">{PLAN_LABEL[p.tier] || p.tier}{p.until ? ` until ${dayOf(p.until)}` : ''}</span>
                  ))}
                </dd>
              </div>
            </dl>
          </section>

          <section className="ol-panel hd-box" aria-label="This ticket">
            <h3>This ticket</h3>
            <dl className="hd-facts">
              <div><dt>Opened</dt><dd>{stampOf(t.created_at)}</dd></div>
              <div><dt>First answer</dt><dd>{t.first_reply_at ? stampOf(t.first_reply_at) : 'Not answered yet'}</dd></div>
              {t.resolved_at && <div><dt>Resolved</dt><dd>{stampOf(t.resolved_at)}</dd></div>}
              {t.closed_at && <div><dt>Closed</dt><dd>{stampOf(t.closed_at)}</dd></div>}
              {t.context.plan && <div><dt>Plan when opened</dt><dd>{PLAN_LABEL[t.context.plan] || t.context.plan}</dd></div>}
              {t.context.page && <div><dt>Written from</dt><dd className="hd-break">{t.context.page}</dd></div>}
              {device && <div><dt>Device</dt><dd title={t.context.browser || undefined}>{device}</dd></div>}
            </dl>
          </section>

          {t.learner.others.length > 0 && (
            <section className="ol-panel hd-box" aria-label="Other tickets of this learner">
              <h3>Other tickets of this learner</h3>
              <ul className="hd-others">
                {t.learner.others.map(o => {
                  const id = idOf(o.ref);
                  return (
                    <li key={o.ref}>
                      <button type="button" onClick={id ? () => onOpen(id) : undefined}>
                        <span>{o.subject}</span>
                        <small><span className="hd-ref">{o.ref}</span> · {STATUS_LABEL[o.status]} · {dayOf(o.created_at)}</small>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}

function StatusOption({ status }: { status: TicketStatus }) {
  return <span className={`hd-opt is-${status}`}><i aria-hidden />{STATUS_LABEL[status]}</span>;
}
