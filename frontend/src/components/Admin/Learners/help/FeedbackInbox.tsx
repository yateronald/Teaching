// Admin → Online courses → Feedback: what the learners think of the platform.
// On top the figures (average, not read yet, the three kinds) which also filter
// the list, the ratings by stars and the window that asks; below, every entry
// in a table as on the Learners page. A row opens to show the whole message,
// where it was sent from and the note of the team.
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { App, Button, ConfigProvider, Input, Segmented, Select, Skeleton, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  ArrowRightOutlined, BulbOutlined, CheckOutlined, CommentOutlined, FilterOutlined, MailOutlined, ReadOutlined, SearchOutlined,
  StarFilled, StarOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../../../contexts/AuthContext';
import { publishHelpCounts } from '../../../../hooks/useHelpAlerts';
import useResponsive from '../../../../hooks/useResponsive';
import { ApiError } from '../../../Org/orgModel';
import OnlineCoursesNav from '../OnlineCoursesNav';
import { NotInstalled } from './SupportDesk';
import { dayOf, feedbackApi, timeOf, type FeedbackItem, type FeedbackKind, type FeedbackList, type FeedbackStatus } from './api';
import '../OnlineLearners.css';
import './help.css';

const KIND_LABEL: Record<FeedbackKind, string> = { feedback: 'Rating', feature: 'Feature request', course: 'Course request' };
const STATUS_LABEL: Record<FeedbackStatus, string> = { new: 'New', read: 'Read', planned: 'Planned', done: 'Done', declined: 'Declined' };
const STATUSES: FeedbackStatus[] = ['new', 'read', 'planned', 'done', 'declined'];

const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]?.toUpperCase()).join('') || '?';
const pct = (n: number, of: number) => (of > 0 ? Math.round((n / of) * 100) : 0);

function Stars({ value }: { value: number }) {
  return (
    <span className="hf-stars" role="img" aria-label={`${value} of 5 stars`}>
      {[1, 2, 3, 4, 5].map(n => (n <= value ? <StarFilled key={n} className="is-on" aria-hidden /> : <StarOutlined key={n} aria-hidden />))}
    </span>
  );
}

function StatusOption({ status }: { status: FeedbackStatus }) {
  return <span className={`hd-opt is-${status}`}><i aria-hidden />{STATUS_LABEL[status]}</span>;
}

export default function FeedbackInbox() {
  const { apiCall } = useAuth();
  const { message } = App.useApp();
  const r = useResponsive();
  const door = useRef(apiCall);
  door.current = apiCall;
  const api = useMemo(() => feedbackApi((endpoint, options) => door.current(endpoint, options)), []);

  const [kind, setKind] = useState('');
  const [status, setStatus] = useState('');
  const [rating, setRating] = useState('');
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState<FeedbackList | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error' | 'notReady'>('loading');
  const [busy, setBusy] = useState<number | null>(null);
  const [open, setOpen] = useState<number[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => { setQuery(search.trim()); setPage(1); }, 350);
    return () => window.clearTimeout(timer);
  }, [search]);

  const load = useCallback(async () => {
    try {
      const list = await api.list({ kind, rating, status, q: query, page });
      setData(list);
      setState('ready');
      publishHelpCounts({ feedback: list.summary.fresh });
    } catch (err) {
      setState(err instanceof ApiError && err.code === 'NOT_READY' ? 'notReady' : 'error');
    }
  }, [api, kind, rating, status, query, page]);
  useEffect(() => { void load(); }, [load]);

  const review = async (item: FeedbackItem, change: { status?: FeedbackStatus; note?: string }) => {
    setBusy(item.id);
    try {
      const saved = await api.review(item.id, change);
      setData(d => (d ? {
        ...d,
        summary: { ...d.summary, fresh: saved.alerts.waiting },
        items: d.items.map(i => (i.id === item.id ? { ...i, status: saved.status, note: saved.note } : i)),
      } : d));
      publishHelpCounts({ feedback: saved.alerts.waiting });
      message.success('Saved');
    } catch (err) {
      message.error(err instanceof ApiError ? err.message : 'The change could not be saved. Try again.');
    } finally {
      setBusy(null);
    }
  };

  const s = data?.summary;
  const pickKind = (k: string) => { setKind(v => (v === k ? '' : k)); setPage(1); };
  const tiles: { key: string; tone: string; icon: ReactNode; label: string; value: ReactNode; sub: string; active?: boolean; onClick?: () => void }[] = s ? [
    {
      key: 'average', tone: 'amber', icon: <StarOutlined />, label: 'Average rating',
      value: s.average == null ? '—' : <>{s.average.toFixed(1)}<small> / 5</small></>,
      sub: `${s.rated} ${s.rated === 1 ? 'rating' : 'ratings'}${s.average30 != null ? ` · ${s.average30.toFixed(1)} over 30 days` : ''}`,
    },
    {
      key: 'new', tone: 'rose', icon: <MailOutlined />, label: 'Not read yet', value: s.fresh, sub: `${s.last30} received in 30 days`,
      active: status === 'new', onClick: () => { setStatus(v => (v === 'new' ? '' : 'new')); setPage(1); },
    },
    { key: 'feedback', tone: 'indigo', icon: <CommentOutlined />, label: 'Ratings', value: s.kinds.feedback, sub: 'Stars and comments', active: kind === 'feedback', onClick: () => pickKind('feedback') },
    { key: 'feature', tone: 'blue', icon: <BulbOutlined />, label: 'Feature requests', value: s.kinds.feature, sub: 'Ideas for the platform', active: kind === 'feature', onClick: () => pickKind('feature') },
    { key: 'course', tone: 'green', icon: <ReadOutlined />, label: 'Course requests', value: s.kinds.course, sub: 'Subjects to add', active: kind === 'course', onClick: () => pickKind('course') },
  ] : [];

  const statusCell = (item: FeedbackItem) => (
    <div onClick={e => e.stopPropagation()}>
      <Select size="small" className="hf-status" value={item.status} disabled={busy === item.id} aria-label="Status" popupMatchSelectWidth={false}
        onChange={(v: FeedbackStatus) => void review(item, { status: v })}
        options={STATUSES.map(x => ({ value: x, label: <StatusOption status={x} /> }))} />
    </div>
  );
  const kindCell = (item: FeedbackItem) => (
    <div className="hf-kind">
      <span>{KIND_LABEL[item.kind]}</span>
      {item.rating != null && <Stars value={item.rating} />}
    </div>
  );
  const columns: ColumnsType<FeedbackItem> = r.isMobile ? [
    {
      title: 'Feedback', key: 'entry',
      render: (_, item) => (
        <div className="hf-entry">
          <strong>{item.learner.name}</strong>
          {kindCell(item)}
          <p className={`hf-msg${item.comment ? '' : ' is-none'}`}>{item.comment || 'No comment'}</p>
          <small>{dayOf(item.created_at)}, {timeOf(item.created_at)}</small>
        </div>
      ),
    },
    { title: 'Status', key: 'status', width: 122, render: (_, item) => statusCell(item) },
  ] : [
    {
      title: 'Learner', key: 'learner', width: 240,
      render: (_, item) => (
        <div className="ol-person">
          <span className="ol-avatar is-learner" aria-hidden>{initials(item.learner.name)}</span>
          <div className="ol-person-text">
            <div className="ol-person-name"><span>{item.learner.name}</span></div>
            <div className="ol-person-sub">{item.learner.email}</div>
          </div>
        </div>
      ),
    },
    { title: 'Type', key: 'kind', width: 150, render: (_, item) => kindCell(item) },
    { title: 'Message', key: 'message', render: (_, item) => <p className={`hf-msg${item.comment ? '' : ' is-none'}`}>{item.comment || 'No comment'}</p> },
    {
      title: 'Received', key: 'when', width: 130,
      render: (_, item) => <div className="ol-when"><span>{dayOf(item.created_at)}</span><em>{timeOf(item.created_at)}</em></div>,
    },
    { title: 'Status', key: 'status', width: 140, render: (_, item) => statusCell(item) },
  ];
  const filtered = !!(kind || status || rating || query);

  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#4f46e5', fontSize: 13, borderRadius: 8 } }}>
      <div className="ol hd">
        <header className="ol-header">
          <div>
            <div className="ol-overline">Online courses</div>
            <h1 className="ol-title">Feedback</h1>
            <p className="ol-subtitle">Ratings, feature requests and course requests of the learners, to decide what to improve next.</p>
          </div>
          <div className="ol-header-actions">
            <OnlineCoursesNav current="feedback" />
          </div>
        </header>

        {state === 'notReady' && <NotInstalled what="Feedback" />}
        {state === 'loading' && <div className="ol-panel hd-pad"><Skeleton active paragraph={{ rows: 6 }} /></div>}
        {state === 'error' && (
          <div className="ol-panel">
            <div className="ol-empty">
              <strong>The feedback could not be loaded</strong>
              <span>Check your connection and try again.</span>
              <Button size="small" onClick={() => { setState('loading'); void load(); }}>Try again</Button>
            </div>
          </div>
        )}

        {state === 'ready' && data && s && (
          <>
            <section className="ol-kpis is-five" aria-label="Feedback figures">
              {tiles.map(tile => {
                const body = (
                  <>
                    <div className="ol-tile-top">
                      <span className="ol-tile-ic" aria-hidden>{tile.icon}</span>
                      {tile.onClick && <span className="ol-tile-go" aria-hidden>{tile.active ? 'Filtered' : 'Filter'} <ArrowRightOutlined /></span>}
                    </div>
                    <div className="ol-tile-body">
                      <span className="ol-tile-label">{tile.label}</span>
                      <strong className="ol-tile-val">{tile.value}</strong>
                      <span className="ol-tile-sub">{tile.sub}</span>
                    </div>
                  </>
                );
                return tile.onClick
                  ? <button key={tile.key} type="button" className={`ol-tile ol-k-${tile.tone}${tile.active ? ' is-active' : ''}`} onClick={tile.onClick} aria-pressed={!!tile.active}>{body}</button>
                  : <div key={tile.key} className={`ol-tile is-static ol-k-${tile.tone}`}>{body}</div>;
              })}
            </section>

            <div className="ol-mix-row">
              <section className="ol-mix-card" aria-label="Ratings by stars">
                <div className="ol-mix-head">
                  <h3>Ratings by stars</h3>
                  <span>of {s.rated}</span>
                </div>
                <div className="ol-meters hf-meters">
                  {[...s.stars].reverse().map(x => (
                    <div key={x.stars} className="ol-meter">
                      <span className="ol-meter-label">{x.stars} {x.stars === 1 ? 'star' : 'stars'}</span>
                      <span className="ol-meter-track" role="img" aria-label={`${x.stars} stars: ${x.n} ratings, ${pct(x.n, s.rated)}%`}>
                        {x.n > 0 && <span style={{ width: `${Math.min(100, pct(x.n, s.rated))}%` }} />}
                      </span>
                      <strong>{x.n}</strong>
                      <em>{pct(x.n, s.rated)}%</em>
                    </div>
                  ))}
                </div>
              </section>
              <section className="ol-mix-card" aria-label="The window that asks for feedback">
                <div className="ol-mix-head">
                  <h3>The window that asks for feedback</h3>
                  <span>since the start</span>
                </div>
                <dl className="hf-facts">
                  <div><dt>Times shown</dt><dd>{s.prompt.shown}</dd></div>
                  <div><dt>Learners who answered</dt><dd>{s.prompt.answered}</dd></div>
                  <div><dt>Asked not to be asked again</dt><dd>{s.prompt.opted_out}</dd></div>
                </dl>
                <p className="ol-mix-note">It appears now and then to learners who have used the platform for a while, never more than once per visit.</p>
              </section>
            </div>

            <section className="ol-panel" aria-label="Feedback entries">
              <div className="ol-toolbar">
                <Segmented value={status} onChange={v => { setStatus(v as string); setPage(1); }} aria-label="Status"
                  options={[{ value: '', label: 'All' }, ...STATUSES.map(x => ({ value: x as string, label: STATUS_LABEL[x] }))]} />
                <div className="ol-toolbar-end">
                  <Input allowClear className="ol-search" prefix={<SearchOutlined />} placeholder="Words of the comment, learner or email" value={search} maxLength={80}
                    onChange={e => setSearch(e.target.value)} aria-label="Search the feedback" />
                </div>
              </div>
              <div className="ol-filterbar">
                <span className="ol-filterbar-label"><FilterOutlined /> Filter</span>
                <Select prefix="Type" value={kind} onChange={v => { setKind(v); setPage(1); }} aria-label="Type" popupMatchSelectWidth={false}
                  className={`ol-filter-sel${kind ? ' is-set' : ''}`}
                  options={[{ value: '', label: 'All' }, ...data.kinds.map(k => ({ value: k as string, label: KIND_LABEL[k] }))]} />
                <Select prefix="Stars" value={rating} onChange={v => { setRating(v); setPage(1); }} aria-label="Stars" popupMatchSelectWidth={false}
                  className={`ol-filter-sel${rating ? ' is-set' : ''}`}
                  options={[{ value: '', label: 'Any' }, ...[5, 4, 3, 2, 1].map(n => ({ value: String(n), label: `${n} ${n === 1 ? 'star' : 'stars'}` }))]} />
                <span className="ol-count">{data.total} {data.total === 1 ? 'entry' : 'entries'}</span>
              </div>

              <Table<FeedbackItem>
                className="ol-table hf-table"
                rowKey="id"
                tableLayout="fixed"
                columns={columns}
                dataSource={data.items}
                scroll={r.isMobile ? undefined : { x: 900 }}
                locale={{
                  emptyText: (
                    <div className="ol-empty">
                      <span className="ol-empty-ic"><CommentOutlined /></span>
                      <strong>{filtered ? 'Nothing matches these filters' : 'No feedback yet'}</strong>
                      <span>{filtered ? 'Try removing one of the filters.' : 'It appears here the moment a learner sends some.'}</span>
                    </div>
                  ),
                }}
                onRow={item => ({ className: `ol-row${item.status === 'new' ? ' is-new' : ''}` })}
                expandable={{
                  expandRowByClick: true,
                  expandedRowKeys: open,
                  onExpandedRowsChange: keys => setOpen(keys as number[]),
                  expandedRowRender: item => (
                    <div className="hf-detail">
                      <p className={`hf-text${item.comment ? '' : ' is-none'}`}>{item.comment || 'No comment.'}</p>
                      <p className="hf-meta">
                        {item.learner.email} · {item.source === 'prompt' ? 'Answer to the window' : 'Sent from the Feedback page'}
                        {item.lang ? ` · ${item.lang.toUpperCase()}` : ''}{item.context.plan ? ` · plan: ${item.context.plan}` : ''}{item.context.page ? ` · ${item.context.page}` : ''}
                      </p>
                      <Note item={item} busy={busy === item.id} onSave={note => void review(item, { note })} />
                      <div className="hf-actions">
                        {item.status === 'new' && (
                          <Button size="small" icon={<CheckOutlined />} loading={busy === item.id} onClick={() => void review(item, { status: 'read' })}>Mark as read</Button>
                        )}
                        <span className="hf-hint">The learner sees “Received”, “Planned” or “Done”, never “Declined” nor your note.</span>
                      </div>
                    </div>
                  ),
                }}
                pagination={data.total > data.pageSize
                  ? { current: data.page, pageSize: data.pageSize, total: data.total, showSizeChanger: false, onChange: setPage }
                  : false}
              />
            </section>
          </>
        )}
      </div>
    </ConfigProvider>
  );
}

/** A note for the team on one entry (never shown to the learner). */
function Note({ item, busy, onSave }: { item: FeedbackItem; busy: boolean; onSave: (note: string) => void }) {
  const [text, setText] = useState(item.note);
  useEffect(() => { setText(item.note); }, [item.note]);
  const id = `hf-note-${item.id}`;
  return (
    <div className="hf-note">
      <label htmlFor={id}>Team note</label>
      <Input.TextArea id={id} value={text} maxLength={2000} autoSize={{ minRows: 2, maxRows: 6 }} placeholder="What the team decided, who follows it…"
        onChange={e => setText(e.target.value)} />
      <Button size="small" disabled={busy || text.trim() === item.note} loading={busy} onClick={() => onSave(text.trim())}>Save note</Button>
    </div>
  );
}
