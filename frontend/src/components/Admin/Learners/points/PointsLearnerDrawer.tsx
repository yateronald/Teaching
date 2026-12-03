// One person's points for administrators: wallet, adjustments, freeze,
// friends invited (with review actions) and every line of the ledger.
import { useCallback, useEffect, useState } from 'react';
import { Alert, App, Button, Drawer, Empty, Input, InputNumber, Segmented, Skeleton, Switch, Table, Tag, Tooltip } from 'antd';
import {
  CheckCircleFilled, CheckOutlined, CloseOutlined, LockOutlined, MinusOutlined, PlusOutlined, StopOutlined, UnlockOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../../../contexts/AuthContext';
import { call, fmtDate } from '../../../Org/orgModel';
import { FLAG_LABEL, KIND_LABEL, REF_STATUS, STATUS_TAG, num, signed, type LearnerPoints } from './pointsModel';
import './PointsAdmin.css';

const L = 'en-CA';
const STEP_KEYS = ['signup', 'lessons', 'module', 'paid'] as const;
const STEP_LABEL = { signup: 'Joined', lessons: 'Learning', module: 'Module', paid: 'Paid' };

export default function PointsLearnerDrawer({ userId, onClose, onChanged, isMobile, onSelect }: {
  userId: number | null; onClose: () => void; onChanged?: () => void; isMobile: boolean; onSelect?: (id: number) => void;
}) {
  const { apiCall } = useAuth();
  const { message, modal } = App.useApp();
  const [d, setD] = useState<LearnerPoints | null>(null);
  const [busy, setBusy] = useState(false);
  const [sign, setSign] = useState<'add' | 'remove'>('add');
  const [amount, setAmount] = useState<number | null>(null);
  const [reason, setReason] = useState('');
  const [tab, setTab] = useState<'history' | 'friends'>('history');

  const load = useCallback(async () => {
    if (!userId) return;
    try {
      setD(await call<LearnerPoints>(apiCall, `/admin/learn-points/learners/${userId}`));
    } catch (e) {
      message.error((e as Error).message);
    }
  }, [userId, apiCall, message]);
  useEffect(() => { setD(null); setAmount(null); setReason(''); void load(); }, [load]);

  const act = async (fn: () => Promise<unknown>, done: string) => {
    setBusy(true);
    try {
      await fn();
      message.success(done);
      await load();
      onChanged?.();
    } catch (e) {
      message.error((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  /** Asks a short note (shown in the history), then runs the action. */
  const withNote = (title: string, okText: string, run: (note: string) => Promise<unknown>, done: string, opts: { required?: boolean; danger?: boolean; placeholder?: string } = {}) => {
    let note = '';
    modal.confirm({
      title,
      icon: null,
      okText,
      okButtonProps: { danger: !!opts.danger },
      content: (
        <Input.TextArea
          autoFocus
          rows={3}
          maxLength={200}
          placeholder={opts.placeholder ?? 'Note (optional, kept in the history)'}
          onChange={e => { note = e.target.value; }}
        />
      ),
      onOk: () => {
        if (opts.required && note.trim().length < 4) {
          message.warning('Write a short reason (4 characters or more).');
          return Promise.reject(new Error('reason'));
        }
        return act(() => run(note.trim()), done);
      },
    });
  };

  const entryAction = (id: number, action: 'approve' | 'release' | 'cancel' | 'reverse', note = '') =>
    call(apiCall, `/admin/learn-points/entries/${id}/${action}`, 'POST', { note });

  const adjust = () => {
    const pts = Math.round(Number(amount) || 0);
    if (!userId || pts <= 0) { message.warning('Enter a number of points.'); return; }
    if (reason.trim().length < 4) { message.warning('Write a reason: the learner sees it in their history.'); return; }
    const delta = sign === 'add' ? pts : -pts;
    void act(async () => {
      await call(apiCall, `/admin/learn-points/learners/${userId}/adjust`, 'POST', { points: delta, reason: reason.trim() });
      setAmount(null);
      setReason('');
    }, `${signed(delta)} points saved`);
  };

  const u = d?.user;
  return (
    <Drawer
      open={!!userId}
      onClose={onClose}
      width={isMobile ? '100%' : 720}
      closable={false}
      title={null}
      rootClassName="ol-drawer pa-drawer"
      destroyOnHidden
    >
      {!d || !u ? (
        <div style={{ padding: 24 }}><Skeleton active avatar paragraph={{ rows: 10 }} /></div>
      ) : (
        <div className="pa-learner">
          <div className="pa-lh">
            <button type="button" className="ol-dclose" onClick={onClose} aria-label="Close"><CloseOutlined /></button>
            <span className="pa-lh-kicker">Points program</span>
            <h3>{u.name || u.email}</h3>
            <p>{u.email} · joined {fmtDate(u.created_at, L)}</p>
            <div className="pa-lh-balance">
              <span className="pa-coin" aria-hidden>★</span>
              <strong className={d.wallet.balance < 0 ? 'is-neg' : ''}>{num(d.wallet.balance)}</strong>
              <em>points available</em>
              {d.wallet.frozen && <Tag icon={<LockOutlined />} color="red">Frozen</Tag>}
              {!u.is_active && <Tag color="red">Suspended</Tag>}
            </div>
            <div className="pa-lh-stats">
              <div><span>On hold</span><b>{num(d.totals.pending)}</b></div>
              <div><span>In review</span><b>{num(d.totals.review)}</b></div>
              <div><span>Earned</span><b>{num(d.totals.earned)}</b></div>
              <div><span>Exchanged</span><b>{num(d.totals.spent)}</b><small>{d.totals.days} days</small></div>
            </div>
          </div>

          <div className="pa-lbody">
            {!d.integrity.ok && (
              <Alert type="error" showIcon message="Wallet and ledger differ" description={`The wallet shows ${num(d.wallet.balance)} but the counted lines add up to ${num(d.totals.ledger_balance)}. Run the program once (Overview → Run now); if it stays, contact the developer.`} />
            )}
            {d.wallet.frozen && (
              <Alert type="warning" showIcon icon={<LockOutlined />} message="Points frozen" description={`${d.wallet.frozenReason || 'No reason written'}${d.wallet.frozenAt ? ` · since ${fmtDate(d.wallet.frozenAt, L)}` : ''}. The person cannot exchange points; new points still arrive.`} />
            )}

            <div className="pa-lgrid">
              <div className="ol-dcard">
                <h4>Invitation link</h4>
                {d.code ? (
                  <div className="pa-code-row">
                    <span className="pa-code">{d.code.code}</span>
                    <span>{num(d.code.clicks)} visit{d.code.clicks === 1 ? '' : 's'} · {d.friends.length} joined · {d.friends.filter(f => f.steps.lessons && f.status !== 'rejected').length} learning</span>
                  </div>
                ) : <span className="pa-muted">No link yet (created when the person opens their dashboard).</span>}
                {d.invitedBy && (
                  <p className="pa-muted" style={{ marginTop: 8 }}>
                    Invited by{' '}
                    {onSelect ? <button type="button" className="pa-linkbtn" onClick={() => onSelect(d.invitedBy!.userId)}>{d.invitedBy.name || d.invitedBy.email}</button> : <strong>{d.invitedBy.name}</strong>}
                    {' '}({d.invitedBy.email}) · {REF_STATUS[d.invitedBy.status]?.label ?? d.invitedBy.status}
                    {d.invitedBy.flag && !d.invitedBy.reviewed ? <> · <Tag color="orange" style={{ margin: 0 }}>{FLAG_LABEL[d.invitedBy.flag] ?? d.invitedBy.flag}</Tag></> : null}
                  </p>
                )}
              </div>

              <div className="ol-dcard">
                <h4>Freeze</h4>
                <div className="pa-freeze">
                  <span className="pa-muted">{d.wallet.frozen ? 'Exchanges are blocked.' : 'Block exchanges while you check this account.'}</span>
                  <Switch
                    checked={d.wallet.frozen}
                    loading={busy}
                    checkedChildren={<LockOutlined />}
                    unCheckedChildren={<UnlockOutlined />}
                    onChange={on => {
                      if (on) withNote('Freeze the points of this person?', 'Freeze', note => call(apiCall, `/admin/learn-points/learners/${u.id}/freeze`, 'POST', { frozen: true, reason: note }), 'Points frozen', { required: true, danger: true, placeholder: 'Why (required, kept in the history)' });
                      else void act(() => call(apiCall, `/admin/learn-points/learners/${u.id}/freeze`, 'POST', { frozen: false, reason: '' }), 'Points unfrozen');
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="ol-dcard">
              <h4>Adjust the balance</h4>
              <div className="pa-adjust">
                <Segmented
                  value={sign}
                  onChange={v => setSign(v as 'add' | 'remove')}
                  options={[{ label: <span><PlusOutlined /> Add</span>, value: 'add' }, { label: <span><MinusOutlined /> Remove</span>, value: 'remove' }]}
                />
                <InputNumber min={1} max={100000} precision={0} value={amount} onChange={v => setAmount(v === null ? null : Number(v))} placeholder="Points" style={{ width: 120 }} />
                <Input value={reason} onChange={e => setReason(e.target.value)} maxLength={200} placeholder="Reason (the learner sees it)" style={{ flex: '1 1 200px' }} onPressEnter={adjust} />
                <Button type="primary" onClick={adjust} loading={busy} danger={sign === 'remove'}>Save</Button>
              </div>
              <p className="pa-muted" style={{ marginTop: 6 }}>Counted at once. A removal can make the balance negative; the person then earns it back first.</p>
            </div>

            <Segmented
              block
              value={tab}
              onChange={v => setTab(v as 'history' | 'friends')}
              options={[{ label: `History (${d.entries.length})`, value: 'history' }, { label: `Friends invited (${d.friends.length})`, value: 'friends' }]}
            />

            {tab === 'history' ? (
              <Table
                size="small"
                className="pa-table"
                rowKey="id"
                dataSource={d.entries}
                pagination={{ pageSize: 15, hideOnSinglePage: true, size: 'small' }}
                scroll={{ x: 640 }}
                locale={{ emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No points yet" /> }}
                columns={[
                  { title: 'Date', key: 'd', width: 104, render: (_, e) => <span className="pa-when">{fmtDate(e.createdAt, L)}</span> },
                  {
                    title: 'What', key: 'k', render: (_, e) => (
                      <div className="pa-what">
                        <strong>{KIND_LABEL[e.kind] ?? e.kind}{e.days ? ` · ${e.days} days` : ''}</strong>
                        <small>
                          {e.friend ? <>{e.friend.name || e.friend.email}</> : null}
                          {e.note ? <>{e.friend ? ' · ' : ''}{e.note}</> : null}
                          {e.by ? <> · by {e.by}</> : null}
                        </small>
                      </div>
                    ),
                  },
                  {
                    title: 'Status', key: 's', width: 130, render: (_, e) => (
                      <div>
                        <Tag color={STATUS_TAG[e.status].color} style={{ margin: 0 }}>{STATUS_TAG[e.status].label}</Tag>
                        {e.status === 'pending' && <small className="pa-sub">{e.availableAt ? `until ${fmtDate(e.availableAt, L)}` : 'waits for lessons'}</small>}
                      </div>
                    ),
                  },
                  { title: 'Points', key: 'p', align: 'right', width: 90, render: (_, e) => <b className={`pa-delta${e.delta < 0 ? ' is-neg' : ''}${e.status === 'cancelled' ? ' is-off' : ''}`}>{signed(e.delta)}</b> },
                  {
                    title: '', key: 'a', align: 'right', width: 150, render: (_, e) => (
                      <div className="pa-actions">
                        {e.status === 'review' && (
                          <Tooltip title="Trust this line: it continues its normal hold">
                            <Button size="small" icon={<CheckOutlined />} disabled={busy} onClick={() => void act(() => entryAction(e.id, 'approve'), 'Approved')}>Approve</Button>
                          </Tooltip>
                        )}
                        {e.status === 'pending' && (
                          <Tooltip title={e.availableAt ? 'End the hold now' : 'Count it now, without waiting'}>
                            <Button size="small" disabled={busy} onClick={() => void act(() => entryAction(e.id, 'release'), 'Released')}>Release</Button>
                          </Tooltip>
                        )}
                        {(e.status === 'pending' || e.status === 'review') && (
                          <Button size="small" danger icon={<StopOutlined />} disabled={busy} onClick={() => withNote('Cancel this line?', 'Cancel the points', note => entryAction(e.id, 'cancel', note), 'Cancelled', { danger: true })} aria-label="Cancel" />
                        )}
                        {e.status === 'available' && e.delta > 0 && !['redeem', 'reversal', 'expiry'].includes(e.kind) && (
                          <Button size="small" danger disabled={busy} onClick={() => withNote(`Take back ${num(e.delta)} points?`, 'Take back', note => entryAction(e.id, 'reverse', note), 'Taken back', { danger: true })}>Take back</Button>
                        )}
                      </div>
                    ),
                  },
                ]}
              />
            ) : (
              <Table
                size="small"
                className="pa-table"
                rowKey="referralId"
                dataSource={d.friends}
                pagination={{ pageSize: 15, hideOnSinglePage: true, size: 'small' }}
                scroll={{ x: 640 }}
                locale={{ emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No friend invited yet" /> }}
                columns={[
                  {
                    title: 'Friend', key: 'f', render: (_, f) => (
                      <div className="pa-what">
                        {onSelect ? <button type="button" className="pa-linkbtn" onClick={() => onSelect(f.userId)}>{f.name || f.email}</button> : <strong>{f.name || f.email}</strong>}
                        <small>{f.email}{!f.active ? ' · suspended' : ''} · {fmtDate(f.createdAt, L)}</small>
                      </div>
                    ),
                  },
                  {
                    title: 'Steps', key: 'st', width: 170, render: (_, f) => (
                      <div className="pa-steps">
                        {STEP_KEYS.map(k => (
                          <Tooltip key={k} title={`${STEP_LABEL[k]}${f.steps[k] ? ` · ${fmtDate(f.steps[k], L)}` : ': not yet'}`}>
                            <span className={f.steps[k] ? 'is-done' : ''}>{f.steps[k] ? <CheckCircleFilled /> : null}{STEP_LABEL[k]}</span>
                          </Tooltip>
                        ))}
                      </div>
                    ),
                  },
                  {
                    title: 'Status', key: 's', width: 150, render: (_, f) => (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                        <Tag color={REF_STATUS[f.status]?.color} style={{ margin: 0 }}>{REF_STATUS[f.status]?.label ?? f.status}</Tag>
                        {f.flag && !f.reviewed && f.status !== 'rejected' && <Tag color="orange" style={{ margin: 0 }}>{FLAG_LABEL[f.flag] ?? f.flag}</Tag>}
                        {f.flag && f.reviewed && <Tag style={{ margin: 0 }}>Reviewed</Tag>}
                      </div>
                    ),
                  },
                  { title: 'Points', key: 'p', align: 'right', width: 80, render: (_, f) => <b className="pa-delta">{signed(f.points)}</b> },
                  {
                    title: '', key: 'a', align: 'right', width: 150, render: (_, f) => f.status === 'rejected' ? <span className="pa-muted">{f.note || ''}</span> : (
                      <div className="pa-actions">
                        {f.flag && !f.reviewed && (
                          <Button size="small" icon={<CheckOutlined />} disabled={busy} onClick={() => void act(() => call(apiCall, `/admin/learn-points/referrals/${f.referralId}/approve`, 'POST', {}), 'Invitation approved')}>Approve</Button>
                        )}
                        <Button size="small" danger disabled={busy} onClick={() => withNote('Reject this invitation?', 'Reject', note => call(apiCall, `/admin/learn-points/referrals/${f.referralId}/reject`, 'POST', { reason: note || 'Rejected by an administrator', takeBack: true }), 'Invitation rejected', { danger: true, placeholder: 'Reason (kept in the history). Points on hold are cancelled, counted ones taken back.' })}>Reject</Button>
                      </div>
                    ),
                  },
                ]}
              />
            )}
          </div>
        </div>
      )}
    </Drawer>
  );
}
