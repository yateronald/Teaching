// Online courses → Points: the points program for administrators.
//   Overview   totals, owed Premium days, integrity, funnel, top ambassadors, activity
//   Review     invitations held by the fraud checks (approve / reject)
//   People     every wallet (search, sort, frozen), opens one person's ledger
//   Rules      every amount of the program, saved as a new version (history, restore)
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  Alert, App, Button, Checkbox, Empty, Input, InputNumber, Popconfirm, Segmented, Skeleton, Switch, Table, Tag, Tooltip,
} from 'antd';
import {
  AlertOutlined, CheckCircleFilled, CheckOutlined, ClockCircleOutlined, CrownOutlined, DeleteOutlined, ExclamationCircleFilled,
  GiftOutlined, HistoryOutlined, InfoCircleOutlined, LockOutlined, PlayCircleOutlined, PlusOutlined, ReloadOutlined,
  RollbackOutlined, SafetyOutlined, SaveOutlined, SearchOutlined, SettingOutlined, TeamOutlined, TrophyOutlined, UndoOutlined,
  UserAddOutlined, WalletOutlined,
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../../contexts/AuthContext';
import useResponsive from '../../../../hooks/useResponsive';
import { ago, call, fmtDate } from '../../../Org/orgModel';
import PointsLearnerDrawer from './PointsLearnerDrawer';
import {
  FLAG_LABEL, KIND_LABEL, LEVELS, STATUS_TAG, changedPaths, getPath, num, pathLabel, pointsPerDay, setPath, signed,
  type Overview, type Policy, type PolicyAnswer, type ReviewRow, type Reward, type WalletsAnswer, type WalletRow,
} from './pointsModel';
import './PointsAdmin.css';

const L = 'en-CA';
const enTr = (en: string) => en;
type View = 'overview' | 'review' | 'people' | 'rules';

/** `activity`: overview, review and wallets (Learners page). `rules`: the amounts only (Configuration page). */
export default function PointsAdmin({ scope = 'all' }: { scope?: 'all' | 'activity' | 'rules' }) {
  const { apiCall } = useAuth();
  const { message } = App.useApp();
  const r = useResponsive();
  const [view, setView] = useState<View>(scope === 'rules' ? 'rules' : 'overview');
  const [ov, setOv] = useState<Overview | null>(null);
  const [ovError, setOvError] = useState<string | null>(null);
  const [person, setPerson] = useState<number | null>(null);
  const [running, setRunning] = useState(false);

  const loadOverview = useCallback(async () => {
    setOvError(null);
    try { setOv(await call<Overview>(apiCall, '/admin/learn-points/overview')); } catch (e) { setOvError((e as Error).message); }
  }, [apiCall]);
  useEffect(() => { void loadOverview(); }, [loadOverview]);

  const runNow = async () => {
    setRunning(true);
    try {
      const out = await call<Record<string, number | boolean>>(apiCall, '/admin/learn-points/run', 'POST', {});
      if (out.skipped) message.info('A pass is already running. Try again in a minute.');
      else message.success(`Done: ${num(Number(out.settled) || 0)} lines counted, ${num(Number(out.invitations) || 0)} invitation steps, ${num(Number(out.learning) || 0)} learning points.`);
      await loadOverview();
    } catch (e) { message.error((e as Error).message); } finally { setRunning(false); }
  };

  const toReview = ov?.funnel.to_review ?? 0;
  return (
    <section className="pa" aria-label="Points program">
      <div className="pa-top">
        <div className="pa-top-title">
          <span className="pa-top-ic"><TrophyOutlined /></span>
          <div>
            <h2>{scope === 'rules' ? 'Points rules' : 'Points program'}</h2>
            <p>
              {scope === 'rules'
                ? 'Every amount of the program. Each save creates a new version that you can restore.'
                : scope === 'activity'
                  ? <>Invitations and learning earn points; points become Premium days. Amounts are set in <Link to="/app/online-courses/settings?section=points">Configuration</Link>.</>
                  : 'Invitations and learning earn points; points become Premium days. Every amount is set in Rules.'}
            </p>
          </div>
        </div>
        <div className="pa-top-status">
          {ov && (
            <>
              <Tag color={ov.policy.enabled ? 'green' : 'default'} icon={ov.policy.enabled ? <CheckCircleFilled /> : <LockOutlined />}>
                {ov.policy.enabled ? 'Program on' : 'Program paused'}
              </Tag>
              <Tooltip title={ov.policy.shopMode === 'auto' ? 'Automatic: open while the courses are in Premium mode' : `Set to ${ov.policy.shopMode} in Rules`}>
                <Tag color={ov.shop.open ? 'gold' : 'default'} icon={<GiftOutlined />}>
                  {ov.shop.open ? 'Rewards open' : ov.shop.reason === 'free_mode' ? 'Rewards open with Premium' : 'Rewards closed'}
                </Tag>
              </Tooltip>
              <Tag icon={<SettingOutlined />}>Rules v{ov.policy.id}</Tag>
            </>
          )}
          {scope !== 'rules' && (
            <Tooltip title="Process holds, invitations, learning points and expiry now (also runs every 10 minutes)">
              <Button icon={<PlayCircleOutlined />} loading={running} onClick={() => void runNow()}>Run now</Button>
            </Tooltip>
          )}
        </div>
      </div>

      {scope !== 'rules' && (
        <Segmented
          className="pa-tabs"
          value={view}
          onChange={v => setView(v as View)}
          options={[
            { label: <span className="pa-tab"><WalletOutlined /> Overview</span>, value: 'overview' },
            { label: <span className="pa-tab"><SafetyOutlined /> Review{toReview > 0 && <b>{toReview}</b>}</span>, value: 'review' },
            { label: <span className="pa-tab"><TeamOutlined /> People</span>, value: 'people' },
            ...(scope === 'all' ? [{ label: <span className="pa-tab"><SettingOutlined /> Rules</span>, value: 'rules' }] : []),
          ]}
        />
      )}

      {view === 'overview' && <OverviewView ov={ov} error={ovError} reload={loadOverview} onPerson={setPerson} onReview={() => setView('review')} />}
      {view === 'review' && <ReviewView onPerson={setPerson} onChanged={loadOverview} />}
      {view === 'people' && <PeopleView onPerson={setPerson} isMobile={r.isMobile} />}
      {view === 'rules' && <RulesView onSaved={loadOverview} />}

      <PointsLearnerDrawer userId={person} onClose={() => setPerson(null)} onChanged={() => void loadOverview()} isMobile={r.isMobile} onSelect={setPerson} />
    </section>
  );
}

// ── Overview ───────────────────────────────────────────────────────────────

function Kpi({ icon, label, value, sub, tone = 'indigo' }: { icon: ReactNode; label: string; value: string; sub?: ReactNode; tone?: string }) {
  return (
    <div className={`pa-kpi is-${tone}`}>
      <span className="pa-kpi-ic">{icon}</span>
      <span className="pa-kpi-label">{label}</span>
      <strong className="pa-kpi-value">{value}</strong>
      {sub && <span className="pa-kpi-sub">{sub}</span>}
    </div>
  );
}

function OverviewView({ ov, error, reload, onPerson, onReview }: {
  ov: Overview | null; error: string | null; reload: () => Promise<void>; onPerson: (id: number) => void; onReview: () => void;
}) {
  if (error) return <Alert type="error" showIcon message="The overview could not be loaded" description={error} action={<Button onClick={() => void reload()}>Retry</Button>} />;
  if (!ov) return <div className="ol-panel" style={{ padding: 20 }}><Skeleton active paragraph={{ rows: 8 }} /></div>;
  const f = ov.funnel;
  const steps = [
    { key: 'clicks', label: 'Link visits', n: f.clicks, hint: `${num(f.links)} links created` },
    { key: 'invited', label: 'Accounts created', n: f.invited },
    { key: 'verified', label: 'Email confirmed', n: f.verified },
    { key: 'learning', label: 'Learning (lessons step)', n: f.learning },
    { key: 'module', label: 'Passed a module', n: f.module },
    { key: 'paid', label: 'Took a paid plan', n: f.paid },
  ];
  const max = Math.max(1, ...steps.map(s => s.n));
  const kindMax = Math.max(1, ...ov.byKind.map(k => Math.abs(k.points)));
  return (
    <div className="pa-stack">
      {f.to_review > 0 && (
        <Alert
          type="warning"
          showIcon
          icon={<AlertOutlined />}
          message={`${f.to_review} invitation${f.to_review === 1 ? '' : 's'} waiting for your review`}
          description="Their points stay held until you approve or reject them."
          action={<Button size="small" onClick={onReview}>Open the review</Button>}
        />
      )}
      <div className="pa-kpis">
        <Kpi tone="gold" icon={<WalletOutlined />} label="Points in wallets" value={num(ov.wallets.outstanding)}
          sub={ov.owedDays !== null ? <>≈ <b>{num(ov.owedDays)}</b> Premium days if all exchanged</> : 'No active reward'} />
        <Kpi tone="amber" icon={<ClockCircleOutlined />} label="On hold" value={num(ov.totals.pending + ov.totals.review)}
          sub={<>{num(ov.totals.review)} in review</>} />
        <Kpi tone="green" icon={<GiftOutlined />} label="Earned (all time)" value={num(ov.totals.earned)}
          sub={<>{num(ov.totals.taken_back)} taken back or expired</>} />
        <Kpi tone="indigo" icon={<CrownOutlined />} label="Exchanged" value={num(ov.totals.spent)}
          sub={<>{num(ov.totals.exchanges)} exchanges · {num(ov.totals.days_given)} days given</>} />
        <Kpi tone="slate" icon={<TeamOutlined />} label="People with points" value={num(ov.wallets.holders)}
          sub={<>{num(ov.wallets.frozen)} frozen · {num(ov.wallets.negative)} below zero</>} />
      </div>

      <div className={`pa-integrity ${ov.integrity.ok ? 'is-ok' : 'is-bad'}`}>
        {ov.integrity.ok ? <CheckCircleFilled /> : <ExclamationCircleFilled />}
        <span>
          {ov.integrity.ok
            ? 'Ledger check passed: every wallet equals the sum of its counted lines.'
            : `${ov.integrity.mismatches} wallet${ov.integrity.mismatches === 1 ? '' : 's'} differ from the ledger. Run the program once; if it stays, contact the developer.`}
        </span>
      </div>

      <div className="pa-two">
        <div className="ol-panel pa-panel">
          <div className="pa-panel-head"><h3><UserAddOutlined /> Invitation funnel</h3><span>All time</span></div>
          <ol className="pa-funnel">
            {steps.map((s, i) => {
              const prev = i > 1 ? steps[i - 1].n : null;
              return (
                <li key={s.key}>
                  <div className="pa-funnel-top">
                    <span>{s.label}</span>
                    <b>{num(s.n)}</b>
                  </div>
                  <div className="pa-bar"><i style={{ width: `${Math.max(2, Math.round((s.n / max) * 100))}%` }} /></div>
                  <small>{s.hint ?? (prev ? `${Math.round((s.n / Math.max(1, prev)) * 100)}% of the step before` : ' ')}</small>
                </li>
              );
            })}
          </ol>
          {f.rejected > 0 && <p className="pa-muted" style={{ marginTop: 10 }}>{num(f.rejected)} invitation{f.rejected === 1 ? '' : 's'} rejected.</p>}
        </div>

        <div className="ol-panel pa-panel">
          <div className="pa-panel-head"><h3><GiftOutlined /> Points by source</h3><span>Last 30 days</span></div>
          {ov.byKind.length === 0 ? <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No points in the last 30 days" /> : (
            <ul className="pa-kinds">
              {ov.byKind.map(k => (
                <li key={k.kind}>
                  <span>{KIND_LABEL[k.kind] ?? k.kind}<small>{num(k.n)} line{k.n === 1 ? '' : 's'}</small></span>
                  <div className="pa-bar is-thin"><i className={k.points < 0 ? 'is-neg' : ''} style={{ width: `${Math.max(2, Math.round((Math.abs(k.points) / kindMax) * 100))}%` }} /></div>
                  <b className={k.points < 0 ? 'is-neg' : ''}>{signed(k.points)}</b>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="pa-two">
        <div className="ol-panel pa-panel">
          <div className="pa-panel-head"><h3><TrophyOutlined /> Top ambassadors</h3><span>By friends learning</span></div>
          {ov.top.length === 0 ? <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No invitation yet" /> : (
            <Table
              size="small"
              className="pa-table"
              rowKey="id"
              dataSource={ov.top}
              pagination={false}
              scroll={{ x: 520 }}
              onRow={row => ({ onClick: () => onPerson(row.id), style: { cursor: 'pointer' } })}
              columns={[
                { title: 'Person', key: 'n', render: (_, t) => <div className="pa-what"><strong>{t.name || t.email}</strong><small>{t.email}</small></div> },
                { title: 'Invited', dataIndex: 'invited', align: 'right', width: 70 },
                { title: 'Learning', dataIndex: 'learning', align: 'right', width: 80 },
                { title: 'Paid', dataIndex: 'paid', align: 'right', width: 60 },
                { title: 'Balance', key: 'b', align: 'right', width: 90, render: (_, t) => <b>{num(t.balance)}</b> },
              ]}
            />
          )}
        </div>

        <div className="ol-panel pa-panel">
          <div className="pa-panel-head"><h3><HistoryOutlined /> Latest activity</h3><Button size="small" type="text" icon={<ReloadOutlined />} onClick={() => void reload()} aria-label="Refresh" /></div>
          {ov.recent.length === 0 ? <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Nothing yet" /> : (
            <ul className="pa-feed">
              {ov.recent.map(e => (
                <li key={e.id}>
                  <button type="button" onClick={() => onPerson(e.userId)}>
                    <span className="pa-what"><strong>{KIND_LABEL[e.kind] ?? e.kind}</strong><small>{e.name || e.email} · {ago(e.createdAt, enTr)}</small></span>
                    <Tag color={STATUS_TAG[e.status].color} style={{ margin: 0 }}>{STATUS_TAG[e.status].label}</Tag>
                    <b className={`pa-delta${e.delta < 0 ? ' is-neg' : ''}${e.status === 'cancelled' ? ' is-off' : ''}`}>{signed(e.delta)}</b>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Review queue ───────────────────────────────────────────────────────────

function ReviewView({ onPerson, onChanged }: { onPerson: (id: number) => void; onChanged: () => Promise<void> }) {
  const { apiCall } = useAuth();
  const { message, modal } = App.useApp();
  const [rows, setRows] = useState<ReviewRow[] | null>(null);
  const [busy, setBusy] = useState<number | null>(null);

  const load = useCallback(async () => {
    try { setRows((await call<{ rows: ReviewRow[] }>(apiCall, '/admin/learn-points/review')).rows); } catch (e) { message.error((e as Error).message); setRows([]); }
  }, [apiCall, message]);
  useEffect(() => { void load(); }, [load]);

  const act = async (id: number, fn: () => Promise<unknown>, done: string) => {
    setBusy(id);
    try { await fn(); message.success(done); await load(); await onChanged(); } catch (e) { message.error((e as Error).message); } finally { setBusy(null); }
  };
  const reject = (row: ReviewRow) => {
    let note = '';
    let takeBack = true;
    modal.confirm({
      title: `Reject the invitation of ${row.friend.name || row.friend.email}?`,
      icon: null,
      okText: 'Reject',
      okButtonProps: { danger: true },
      content: (
        <div style={{ display: 'grid', gap: 10 }}>
          <Input.TextArea rows={3} maxLength={200} autoFocus placeholder="Reason (kept in the history)" onChange={e => { note = e.target.value; }} />
          <Checkbox defaultChecked onChange={e => { takeBack = e.target.checked; }}>Also take back points already counted for this invitation</Checkbox>
        </div>
      ),
      onOk: () => act(row.referralId, () => call(apiCall, `/admin/learn-points/referrals/${row.referralId}/reject`, 'POST', { reason: note.trim() || 'Rejected by an administrator', takeBack }), 'Invitation rejected'),
    });
  };

  if (!rows) return <div className="ol-panel" style={{ padding: 20 }}><Skeleton active paragraph={{ rows: 6 }} /></div>;
  return (
    <div className="ol-panel pa-panel">
      <div className="pa-panel-head">
        <h3><SafetyOutlined /> Invitations held for review</h3>
        <Button size="small" icon={<ReloadOutlined />} onClick={() => void load()}>Refresh</Button>
      </div>
      <p className="pa-muted" style={{ margin: '0 0 12px' }}>
        The program holds an invitation when the friend signed in from the same network as the inviter, or when many accounts were created with one link in a day.
        Approve when you know the people (family, classmates); reject when the accounts are not genuine.
      </p>
      {rows.length === 0 ? (
        <div className="pa-clear"><CheckCircleFilled /> Nothing to review. New flagged invitations appear here.</div>
      ) : (
        <Table
          size="small"
          className="pa-table"
          rowKey="referralId"
          dataSource={rows}
          pagination={{ pageSize: 20, hideOnSinglePage: true }}
          scroll={{ x: 860 }}
          columns={[
            {
              title: 'Inviter', key: 'a', render: (_, x) => (
                <button type="button" className="pa-person" onClick={() => onPerson(x.inviter.id)}>
                  <strong>{x.inviter.name || x.inviter.email}</strong><small>{x.inviter.email} · {x.inviter.invitations} invitation{x.inviter.invitations === 1 ? '' : 's'}</small>
                </button>
              ),
            },
            {
              title: 'Friend', key: 'f', render: (_, x) => (
                <button type="button" className="pa-person" onClick={() => onPerson(x.friend.id)}>
                  <strong>{x.friend.name || x.friend.email}</strong><small>{x.friend.email} · joined {fmtDate(x.friend.createdAt, L)}</small>
                </button>
              ),
            },
            { title: 'Why', key: 'w', width: 190, render: (_, x) => <><Tag color="orange" style={{ margin: 0 }}>{FLAG_LABEL[x.flag] ?? x.flag}</Tag><small className="pa-sub">{x.flaggedAt ? ago(x.flaggedAt, enTr) : ''}</small></> },
            {
              title: 'Steps', key: 's', width: 150, render: (_, x) => (
                <span className="pa-muted">{[x.steps.lessons && 'Learning', x.steps.module && 'Module', x.steps.paid && 'Paid'].filter(Boolean).join(' · ') || 'Joined'}</span>
              ),
            },
            { title: <Tooltip title="Points waiting for this decision, for the inviter and the friend together">Held</Tooltip>, key: 'h', align: 'right', width: 80, render: (_, x) => <b>{num(x.held)}</b> },
            {
              title: '', key: 'act', align: 'right', width: 180, fixed: 'right', render: (_, x) => (
                <div className="pa-actions">
                  <Button size="small" type="primary" icon={<CheckOutlined />} loading={busy === x.referralId} onClick={() => void act(x.referralId, () => call(apiCall, `/admin/learn-points/referrals/${x.referralId}/approve`, 'POST', {}), 'Approved: the points continue their hold')}>Approve</Button>
                  <Button size="small" danger disabled={busy === x.referralId} onClick={() => reject(x)}>Reject</Button>
                </div>
              ),
            },
          ]}
        />
      )}
    </div>
  );
}

// ── People ─────────────────────────────────────────────────────────────────

type Sort = 'balance' | 'earned' | 'pending' | 'invited' | 'recent';

function PeopleView({ onPerson, isMobile }: { onPerson: (id: number) => void; isMobile: boolean }) {
  const { apiCall } = useAuth();
  const { message } = App.useApp();
  const [q, setQ] = useState('');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('balance');
  const [frozen, setFrozen] = useState(false);
  const [page, setPage] = useState(1);
  const [data, setData] = useState<WalletsAnswer | null>(null);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ sort, page: String(page), limit: '25', ...(query ? { q: query } : {}), ...(frozen ? { frozen: '1' } : {}) });
      setData(await call<WalletsAnswer>(apiCall, `/admin/learn-points/wallets?${params}`));
    } catch (e) { message.error((e as Error).message); } finally { setLoading(false); }
  }, [apiCall, message, sort, page, query, frozen]);
  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    const t = window.setTimeout(() => { setQuery(q.trim()); setPage(1); }, 300);
    return () => window.clearTimeout(t);
  }, [q]);

  return (
    <div className="ol-panel pa-panel">
      <div className="pa-toolbar">
        <Input allowClear prefix={<SearchOutlined />} placeholder="Search a name or an email" value={q} onChange={e => setQ(e.target.value)} style={{ maxWidth: 320 }} />
        <Segmented
          value={sort}
          onChange={v => { setSort(v as Sort); setPage(1); }}
          options={[
            { label: 'Balance', value: 'balance' }, { label: 'Earned', value: 'earned' }, { label: 'On hold', value: 'pending' },
            { label: 'Friends', value: 'invited' }, { label: 'Recent', value: 'recent' },
          ]}
        />
        <Checkbox checked={frozen} onChange={e => { setFrozen(e.target.checked); setPage(1); }}>Frozen only</Checkbox>
        <span className="pa-muted" style={{ marginLeft: 'auto' }}>{data ? `${num(data.total)} people` : ''}</span>
      </div>
      <Table<WalletRow>
        size="middle"
        className="pa-table"
        rowKey="id"
        loading={loading}
        dataSource={data?.rows || []}
        scroll={{ x: 820 }}
        onRow={row => ({ onClick: () => onPerson(row.id), style: { cursor: 'pointer' } })}
        pagination={{ current: page, pageSize: 25, total: data?.total || 0, showSizeChanger: false, onChange: setPage, size: isMobile ? 'small' : 'default' }}
        locale={{ emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={query ? 'Nobody matches this search' : 'Nobody has points yet'} /> }}
        columns={[
          {
            title: 'Person', key: 'p', fixed: isMobile ? undefined : 'left', width: 260, render: (_, w) => (
              <div className="pa-what">
                <strong>{w.name || w.email} {w.frozen && <Tag color="red" icon={<LockOutlined />} style={{ marginLeft: 4 }}>Frozen</Tag>}{!w.is_active && <Tag color="red">Suspended</Tag>}</strong>
                <small>{w.email}</small>
              </div>
            ),
          },
          { title: 'Balance', key: 'b', align: 'right', width: 100, render: (_, w) => <b className={`pa-delta${w.balance < 0 ? ' is-neg' : ''}`} style={{ color: w.balance >= 0 ? 'var(--ol-ink)' : undefined }}>{num(w.balance)}</b> },
          { title: 'On hold', key: 'h', align: 'right', width: 90, render: (_, w) => w.pending ? num(w.pending) : <span className="pa-muted">0</span> },
          { title: 'Earned', key: 'e', align: 'right', width: 90, render: (_, w) => num(w.earned) },
          { title: 'Exchanged', key: 's', align: 'right', width: 100, render: (_, w) => (w.spent ? num(w.spent) : <span className="pa-muted">0</span>) },
          { title: 'Friends', key: 'f', align: 'right', width: 150, render: (_, w) => <span><b>{w.invited}</b> <span className="pa-muted">invited · {w.learning} learning · {w.paid} paid</span></span> },
          { title: 'Last points', key: 'l', width: 120, render: (_, w) => (w.last_at ? <span className="pa-muted">{ago(w.last_at, enTr)}</span> : <span className="pa-muted">—</span>) },
        ]}
      />
    </div>
  );
}

// ── Rules ──────────────────────────────────────────────────────────────────

function Field({ label, help, children, days }: { label: string; help?: string; children: ReactNode; days?: string | null }) {
  return (
    <label className="pa-field">
      <span className="pa-field-label">{label}{help && <Tooltip title={help}><InfoCircleOutlined /></Tooltip>}</span>
      <span className="pa-field-input">{children}{days && <em className="pa-days">{days}</em>}</span>
    </label>
  );
}

function Group({ icon, title, sub, children, extra }: { icon: ReactNode; title: string; sub?: string; children: ReactNode; extra?: ReactNode }) {
  return (
    <section className="pa-group">
      <header>
        <span className="pa-group-ic">{icon}</span>
        <div><h4>{title}</h4>{sub && <p>{sub}</p>}</div>
        {extra && <div className="pa-group-extra">{extra}</div>}
      </header>
      <div className="pa-group-body">{children}</div>
    </section>
  );
}

function RulesView({ onSaved }: { onSaved: () => Promise<void> }) {
  const { apiCall } = useAuth();
  const { message, modal } = App.useApp();
  const [data, setData] = useState<PolicyAnswer | null>(null);
  const [draft, setDraft] = useState<Policy | null>(null);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const d = await call<PolicyAnswer>(apiCall, '/admin/learn-points/policy');
      setData(d);
      setDraft(JSON.parse(JSON.stringify(d.policy)) as Policy);
    } catch (e) { setError((e as Error).message); }
  }, [apiCall]);
  useEffect(() => { void load(); }, [load]);

  const changed = useMemo(() => (data && draft ? changedPaths(data.policy, draft) : []), [data, draft]);
  const perDay = draft ? pointsPerDay(draft) : null;
  const daysOf = (pts: number) => (perDay && pts > 0 ? `≈ ${(pts / perDay).toFixed(pts / perDay < 10 ? 1 : 0)} days` : null);

  if (error) return <Alert type="error" showIcon message="The rules could not be loaded" description={error} action={<Button onClick={() => void load()}>Retry</Button>} />;
  if (!data || !draft) return <div className="ol-panel" style={{ padding: 20 }}><Skeleton active paragraph={{ rows: 10 }} /></div>;

  const set = (path: string, value: unknown) => setDraft(d => (d ? setPath(d, path, value) : d));
  const numField = (path: string, label: string, opts: { min?: number; max?: number; step?: number; suffix?: string; help?: string; showDays?: boolean; disabled?: boolean } = {}) => {
    const v = Number(getPath(draft, path)) || 0;
    const isChanged = changed.includes(path);
    return (
      <Field label={label} help={opts.help} days={opts.showDays ? daysOf(v) : null}>
        <InputNumber
          className={isChanged ? 'pa-changed' : ''}
          min={opts.min ?? 0}
          max={opts.max ?? 100000}
          step={opts.step ?? 1}
          precision={opts.step && opts.step < 1 ? 1 : 0}
          value={v}
          disabled={opts.disabled}
          addonAfter={opts.suffix}
          onChange={x => set(path, x === null ? 0 : Number(x))}
          style={{ width: '100%' }}
        />
      </Field>
    );
  };
  const switchField = (path: string, label: string, help?: string) => (
    <Field label={label} help={help}>
      <Switch className={changed.includes(path) ? 'pa-changed' : ''} checked={!!getPath(draft, path)} onChange={v => set(path, v)} />
    </Field>
  );

  const rewards = draft.shop.rewards;
  const setReward = (i: number, patch: Partial<Reward>) => set('shop.rewards', rewards.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const addReward = () => {
    const days = 14;
    let id = `premium-${days}`;
    let k = 2;
    while (rewards.some(x => x.id === id)) id = `premium-${days}-${k++}`;
    set('shop.rewards', [...rewards, { id, days, points: Math.round((perDay ?? 35) * days), active: true }]);
  };

  const save = () => {
    modal.confirm({
      title: 'Save these rules?',
      icon: <SaveOutlined style={{ color: '#4f46e5' }} />,
      width: 520,
      okText: 'Save as a new version',
      content: (
        <div className="pa-confirm">
          <p>They apply to points earned from now on. Points already given keep their amount.</p>
          <ul>
            {changed.slice(0, 14).map(p => {
              const before = getPath(data.policy, p);
              const after = getPath(draft, p);
              const show = (v: unknown) => (typeof v === 'boolean' ? (v ? 'on' : 'off') : typeof v === 'object' ? 'edited' : String(v));
              return <li key={p}><span>{pathLabel(p)}</span><b>{show(before)} → {show(after)}</b></li>;
            })}
            {changed.length > 14 && <li><span>…and {changed.length - 14} more</span></li>}
          </ul>
          {!note.trim() && <p className="pa-muted">Tip: add a note so the history says why.</p>}
        </div>
      ),
      onOk: async () => {
        setSaving(true);
        try {
          const out = await call<{ id: number; policy: Policy; changed: string[] }>(apiCall, '/admin/learn-points/policy', 'PUT', { policy: draft, note: note.trim() });
          const adjusted = changedPaths(draft, out.policy);
          message.success(`Rules saved as version ${out.id}`);
          if (adjusted.length) message.info(`Some values were brought within their limits: ${adjusted.map(pathLabel).join(', ')}.`);
          setNote('');
          await load();
          await onSaved();
        } catch (e) { message.error((e as Error).message); } finally { setSaving(false); }
      },
    });
  };

  const restore = async (id: number) => {
    setSaving(true);
    try {
      const out = await call<{ id: number }>(apiCall, `/admin/learn-points/policy/restore/${id}`, 'POST', { note: `Restored version ${id}` });
      message.success(`Version ${id} restored (saved as version ${out.id})`);
      await load();
      await onSaved();
    } catch (e) { message.error((e as Error).message); } finally { setSaving(false); }
  };

  const tierName = draft.shop.tier === 'premium' ? 'Premium' : 'Standard';
  return (
    <div className="pa-rules">
      <div className="pa-rules-intro">
        <InfoCircleOutlined />
        <span>
          Every save creates a new version: the newest applies within a minute, older ones stay in the history below and can be restored.
          {perDay ? <> With these rewards, <b>1 {tierName} day costs about {Math.round(perDay)} points</b>: the grey hints convert points into days.</> : null}
        </span>
      </div>

      <div className="pa-groups">
        <Group icon={<SettingOutlined />} title="Program" sub="Switch the whole program, and the rewards shop.">
          {switchField('enabled', 'Program on', 'Off: nobody earns or exchanges points; balances are kept. The Terms (section 6) promise to announce an end in advance on the My points page.')}
          <Field label="Rewards shop" help="Automatic opens the shop while the courses are in Premium mode (Paid plans).">
            <Segmented
              className={changed.includes('shop.mode') ? 'pa-changed' : ''}
              value={draft.shop.mode}
              onChange={v => set('shop.mode', v)}
              options={[{ label: 'Automatic', value: 'auto' }, { label: 'Open', value: 'open' }, { label: 'Closed', value: 'closed' }]}
            />
          </Field>
          <Field label="Plan given by rewards">
            <Segmented
              className={changed.includes('shop.tier') ? 'pa-changed' : ''}
              value={draft.shop.tier}
              onChange={v => set('shop.tier', v)}
              options={[{ label: 'Premium', value: 'premium' }, { label: 'Standard', value: 'standard' }]}
            />
          </Field>
        </Group>

        <Group icon={<UserAddOutlined />} title="Invitations: points for the inviter" sub="Each step of the invited friend. Steps are counted once per friend.">
          {numField('invite.signup', 'Friend joins (email confirmed)', { showDays: true })}
          {numField('invite.lessons', 'Friend is learning (lessons step)', { showDays: true })}
          {numField('invite.module', 'Friend passes a first module', { showDays: true })}
          {numField('invite.welcome', 'Welcome points for the friend', { showDays: true, help: 'Given to the invited friend after the lessons step.' })}
          {numField('inviteMonthlyCap', 'Monthly cap per inviter', { max: 1000000, suffix: 'pts', help: 'Invitation points above this in a month are not given (0: no cap).' })}
        </Group>

        <Group icon={<SafetyOutlined />} title="What counts as a real learner" sub="The lessons step needs all of these.">
          {numField('qualify.lessons', 'Lessons completed', { min: 1, max: 50 })}
          {numField('qualify.days', 'On different days', { min: 1, max: 30 })}
          {numField('qualify.minutes', 'Study time', { max: 600, suffix: 'min' })}
          {numField('qualify.expireDays', 'Invitation expires after', { min: 14, max: 730, suffix: 'days', help: 'A friend who never reaches the lessons step by then closes the invitation.' })}
        </Group>

        <Group icon={<CrownOutlined />} title="Friend's first payment" sub="Points for the inviter, by plan and period (held longer: see Holds).">
          <div className="pa-matrix">
            <span />
            <span>1 month</span><span>3 months</span><span>1 year</span>
            {(['standard', 'premium'] as const).map(tier => (
              <div key={tier} className="pa-matrix-row">
                <b>{tier === 'premium' ? 'Premium' : 'Standard'}</b>
                {(['monthly', 'quarterly', 'yearly'] as const).map(p => {
                  const path = `paid.${tier}.${p}`;
                  const v = draft.paid[tier][p];
                  return (
                    <span key={p} className="pa-matrix-cell">
                      <InputNumber className={changed.includes(path) ? 'pa-changed' : ''} min={0} max={100000} precision={0} value={v} onChange={x => set(path, x === null ? 0 : Number(x))} style={{ width: '100%' }} />
                      {daysOf(v) && <em className="pa-days">{daysOf(v)}</em>}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
          {switchField('renewal.enabled', 'Points for renewals', 'Each later payment of the friend, for each month paid.')}
          {numField('renewal.points', 'Points per month renewed', { showDays: true, disabled: !draft.renewal.enabled })}
          {numField('renewal.months', 'During the first', { min: 1, max: 36, suffix: 'months', disabled: !draft.renewal.enabled })}
          {numField('premiumMultiplier', 'Multiplier for Premium members', { min: 1, max: 3, step: 0.1, suffix: '×', help: 'Invitation points of people who have a Premium plan are multiplied by this.' })}
        </Group>

        <Group icon={<TrophyOutlined />} title="Ambassador levels" sub="A bonus once, when this many friends are learning. Each level needs more friends than the one before.">
          {draft.bonuses.map((_, i) => (
            <div key={i} className="pa-level-row">
              <b className={`pa-level is-${i}`}>{LEVELS[i]}</b>
              {numField(`bonuses.${i}.friends`, 'Friends learning', { min: 1, max: 1000 })}
              {numField(`bonuses.${i}.points`, 'Bonus', { showDays: true })}
            </div>
          ))}
        </Group>

        <Group icon={<GiftOutlined />} title="Own learning" sub="Points for the learner's own study, with a monthly cap.">
          {switchField('learning.enabled', 'Learning points on')}
          {numField('learning.monthlyCap', 'Monthly cap', { max: 100000, suffix: 'pts', disabled: !draft.learning.enabled })}
          {numField('learning.dailyGoal', 'Daily goal reached', { max: 1000, disabled: !draft.learning.enabled })}
          {numField('learning.streak7', 'Every 7 days in a row', { max: 5000, disabled: !draft.learning.enabled })}
          {numField('learning.module', 'Module test passed', { max: 5000, disabled: !draft.learning.enabled })}
          {numField('learning.certificate', 'Certificate earned', { max: 10000, disabled: !draft.learning.enabled })}
        </Group>

        <Group icon={<LockOutlined />} title="Holds, checks and expiry" sub="Points wait before they count, so refunds and fake accounts can be caught.">
          {numField('holdDays', 'Hold before points count', { max: 90, suffix: 'days' })}
          {numField('paymentHoldDays', 'Hold for payment points', { max: 120, suffix: 'days', help: 'Longer than the refund window, so a refunded payment cancels its points before they count.' })}
          {switchField('fraud.sameNetwork', 'Same-network check', 'Hold for review when the friend signed in from the same internet address as the inviter.')}
          {numField('fraud.burstPerDay', 'Review above', { max: 1000, suffix: 'sign-ups / day', help: 'More sign-ups than this with one link in a day are held for review (0: off).' })}
          {numField('expiryMonths', 'Points expire after', { max: 60, suffix: 'months idle', help: 'Without any activity on the account (0: never). The Terms (section 6) say 12 months: update them if you change this.' })}
        </Group>

        <Group
          icon={<WalletOutlined />}
          title={`Rewards: ${tierName} days`}
          sub="What points can buy (up to 6). Days start after the person's current plan."
          extra={<Button size="small" icon={<PlusOutlined />} disabled={rewards.length >= 6} onClick={addReward}>Add a reward</Button>}
        >
          <div className={`pa-rewards${changed.some(p => p.startsWith('shop.rewards')) ? ' is-changed' : ''}`}>
            {rewards.map((rw, i) => (
              <div key={rw.id} className={`pa-reward${rw.active ? '' : ' is-off'}`}>
                <div className="pa-reward-top">
                  <code>{rw.id}</code>
                  <Switch size="small" checked={rw.active} onChange={v => setReward(i, { active: v })} />
                  <Popconfirm title="Remove this reward?" okText="Remove" onConfirm={() => set('shop.rewards', rewards.filter((_, j) => j !== i))}>
                    <Button size="small" type="text" danger icon={<DeleteOutlined />} aria-label="Remove" disabled={rewards.length <= 1} />
                  </Popconfirm>
                </div>
                <Field label="Days"><InputNumber min={1} max={365} precision={0} value={rw.days} onChange={x => setReward(i, { days: Number(x) || 1 })} style={{ width: '100%' }} /></Field>
                <Field label="Points"><InputNumber min={1} max={100000} precision={0} value={rw.points} onChange={x => setReward(i, { points: Number(x) || 1 })} style={{ width: '100%' }} /></Field>
                <span className="pa-muted">{Math.round(rw.points / Math.max(1, rw.days))} points per day</span>
              </div>
            ))}
          </div>
          {numField('shop.maxDaysPerYear', 'Max days per person per year', { max: 3650, suffix: 'days' })}
        </Group>
      </div>

      <div className={`pa-savebar${changed.length ? ' is-dirty' : ''}`}>
        <span className="pa-savebar-state">
          {changed.length ? <><b>{changed.length}</b> change{changed.length === 1 ? '' : 's'} not saved</> : <><CheckCircleFilled /> Rules v{data.id} in force</>}
        </span>
        <Input value={note} onChange={e => setNote(e.target.value)} maxLength={200} placeholder="Note for the history (why this change)" disabled={!changed.length} style={{ flex: '1 1 220px' }} />
        <Popconfirm title="Fill the form with the original values?" description="Nothing is saved until you press Save." okText="Fill" onConfirm={() => setDraft(JSON.parse(JSON.stringify(data.defaults)) as Policy)}>
          <Button icon={<RollbackOutlined />}>Defaults</Button>
        </Popconfirm>
        <Button icon={<UndoOutlined />} disabled={!changed.length} onClick={() => setDraft(JSON.parse(JSON.stringify(data.policy)) as Policy)}>Discard</Button>
        <Button type="primary" icon={<SaveOutlined />} disabled={!changed.length} loading={saving} onClick={save}>Save</Button>
      </div>

      <div className="ol-panel pa-panel">
        <div className="pa-panel-head"><h3><HistoryOutlined /> Versions</h3><span>{data.versions.length >= 30 ? 'Last 30 versions' : `${data.versions.length} ${data.versions.length === 1 ? 'version' : 'versions'}`}</span></div>
        <Table
          size="small"
          className="pa-table"
          rowKey="id"
          dataSource={data.versions}
          pagination={{ pageSize: 8, hideOnSinglePage: true, size: 'small' }}
          scroll={{ x: 720 }}
          columns={[
            { title: 'Version', key: 'v', width: 110, render: (_, v) => <span><b>v{v.id}</b> {v.id === data.id && <Tag color="green" style={{ marginLeft: 4 }}>In force</Tag>}</span> },
            { title: 'Saved', key: 'd', width: 150, render: (_, v) => <div className="pa-what"><strong>{fmtDate(v.createdAt, L)}</strong><small>{v.by || 'System (defaults)'}</small></div> },
            { title: 'Note', key: 'n', render: (_, v) => v.note || <span className="pa-muted">—</span> },
            {
              title: 'Changed', key: 'c', render: (_, v) => v.changed.length ? (
                <div className="pa-tags">
                  {v.changed.slice(0, 4).map(p => <Tag key={p} style={{ margin: 0 }}>{pathLabel(p)}</Tag>)}
                  {v.changed.length > 4 && <Tooltip title={v.changed.slice(4).map(pathLabel).join(', ')}><Tag style={{ margin: 0 }}>+{v.changed.length - 4}</Tag></Tooltip>}
                </div>
              ) : <span className="pa-muted">First version</span>,
            },
            {
              title: '', key: 'a', align: 'right', width: 110, render: (_, v) => v.id === data.id ? null : (
                <Popconfirm title={`Restore version ${v.id}?`} description="It becomes the rules in force, saved as a new version." okText="Restore" onConfirm={() => void restore(v.id)}>
                  <Button size="small" icon={<RollbackOutlined />} disabled={saving}>Restore</Button>
                </Popconfirm>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}
