// Online courses → Insights: how website learners learn. Funnel of the last 90
// days, retention by sign-up week, study habits, learning emails (with their
// switch), the AI partner (with its switch), invitations and countries.
// Counts only: no names, no emails (backend/routes/adminLearnInsights.js).
import { useCallback, useEffect, useState } from 'react';
import { Alert, App, Button, Card, Col, Empty, Popconfirm, Progress, Row, Skeleton, Statistic, Switch, Table, Tag, Tooltip } from 'antd';
import { InfoCircleOutlined, ReloadOutlined } from '@ant-design/icons';
import { useAuth } from '../../../contexts/AuthContext';
import { call } from '../../Org/orgModel';

interface Insights {
  generatedAt: string;
  settings: { reminders: 'on' | 'off'; aiChat: 'on' | 'off'; aiChatAvailable?: boolean };
  accounts: { total: number; last7: number; last30: number; verified: number; google: number };
  funnel: { key: string; n: number; pct: number | null }[];
  retention: { week: string; size: number; day1: number | null; week2: number | null; month: number | null }[];
  habits: {
    activeToday: number; active7: number; active30: number; avgMinutes7: number;
    goals: Record<string, number>; reasons: Record<string, number>; onboarded: number; avgWords: number; mistakesOpen: number;
  };
  emails: { last7: { kind: string; n: number; failed: number }[]; remindersOff: number; weeklyOff: number };
  referrals: { codes: number; invited: number; qualified: number; rewarded: number };
  ai: { replies7: number; users7: number; today: number };
  countries: { country: string; n: number }[];
}

const FUNNEL_LABEL: Record<string, [string, string]> = {
  signed_up: ['Signed up', 'Learner accounts created in the last 90 days'],
  started: ['Started learning', 'Completed at least one activity'],
  three_activities: ['3+ activities', 'Completed three activities or more'],
  returned: ['Came back', 'Studied on another day than the sign-up day'],
  active_week2: ['Active in week 2', 'Studied between day 7 and day 13 after sign-up'],
  module: ['Passed a module quiz', 'Validated at least one module of a study path'],
  certificate: ['Earned a certificate', 'Completed a whole path with its final exam'],
};

const REASON_LABEL: Record<string, string> = {
  exam: 'Exam (TCF, TEF, DELF, DALF)', work: 'Work', travel: 'Travel', life: 'Living in a French-speaking place', school: 'School / studies', culture: 'Pleasure / culture',
};

const pctText = (v: number | null) => (v === null ? '–' : `${v}%`);

export default function LearnerInsights() {
  const { apiCall } = useAuth();
  const { message } = App.useApp();
  const [data, setData] = useState<Insights | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState<string | null>(null);

  const load = useCallback((fresh = false) => {
    setError(null);
    call<Insights>(apiCall, `/admin/learn-insights${fresh ? '?fresh=1' : ''}`).then(setData, (e: unknown) => setError((e as Error)?.message || 'Could not load the insights.'));
  }, [apiCall]);
  useEffect(() => { load(); }, [load]);

  const toggle = async (key: 'reminders' | 'aiChat', on: boolean) => {
    setSaving(key);
    try {
      const res = await call<Insights['settings']>(apiCall, '/admin/learn-insights/settings', 'PUT', { [key]: on ? 'on' : 'off' });
      setData(d => (d ? { ...d, settings: res } : d));
      message.success(key === 'reminders' ? `Learning emails ${on ? 'on' : 'off'}` : `AI partner ${on ? 'on' : 'off'}`);
    } catch (e) {
      message.error((e as Error)?.message || 'Could not save.');
    } finally {
      setSaving(null);
    }
  };

  if (error) return <Alert type="error" showIcon message={error} action={<Button size="small" onClick={() => load(true)}>Retry</Button>} />;
  if (!data) return <Skeleton active paragraph={{ rows: 10 }} />;

  const funnelTop = data.funnel[0]?.n || 0;
  const emailsSent = data.emails.last7.reduce((a, e) => a + e.n, 0);

  return (
    <section className="ol-panel" aria-label="Learning insights">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 18 }}>Learning insights</h2>
          <span style={{ color: '#64748b', fontSize: 13 }}>Website learners only · updated {new Date(data.generatedAt).toLocaleTimeString()}</span>
        </div>
        <Button icon={<ReloadOutlined />} onClick={() => load(true)}>Refresh</Button>
      </div>

      <Row gutter={[12, 12]}>
        {[
          ['Learner accounts', data.accounts.total, `${data.accounts.last7} this week · ${data.accounts.last30} in 30 days`],
          ['Active today', data.habits.activeToday, `${data.habits.active7} in 7 days · ${data.habits.active30} in 30 days`],
          ['Minutes / active learner', data.habits.avgMinutes7, 'Average over the last 7 days'],
          ['Set up their plan', data.habits.onboarded, `${Math.round((data.habits.onboarded * 100) / Math.max(1, data.accounts.total))}% of learners`],
        ].map(([title, value, foot]) => (
          <Col xs={12} lg={6} key={String(title)}>
            <Card size="small"><Statistic title={title} value={value as number} /><div style={{ color: '#64748b', fontSize: 12 }}>{foot}</div></Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[12, 12]} style={{ marginTop: 12 }}>
        <Col xs={24} lg={14}>
          <Card size="small" title={<span>Funnel <Tooltip title="Learners who signed up in the last 90 days."><InfoCircleOutlined /></Tooltip></span>}>
            {funnelTop === 0 ? <Empty description="No sign-ups in the last 90 days" /> : data.funnel.map(f => (
              <div key={f.key} style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 13 }}>
                  <Tooltip title={FUNNEL_LABEL[f.key]?.[1]}><span>{FUNNEL_LABEL[f.key]?.[0] ?? f.key}</span></Tooltip>
                  <strong>{f.n} <span style={{ color: '#64748b', fontWeight: 400 }}>({pctText(f.pct)})</span></strong>
                </div>
                <Progress percent={f.pct ?? 0} showInfo={false} size="small" strokeColor="#183961" />
              </div>
            ))}
          </Card>
        </Col>
        <Col xs={24} lg={10}>
          <Card size="small" title={<span>Retention by sign-up week <Tooltip title="Share of each week's new learners who studied again: in their first week (days 1–7), in their second week (days 7–13) and a month later (days 28–34). '–' until the week is old enough."><InfoCircleOutlined /></Tooltip></span>}>
            <Table
              size="small"
              rowKey="week"
              pagination={false}
              dataSource={data.retention}
              locale={{ emptyText: 'No sign-ups in the last 8 weeks' }}
              columns={[
                { title: 'Week of', dataIndex: 'week' },
                { title: 'New', dataIndex: 'size', align: 'right' },
                { title: 'Week 1', dataIndex: 'day1', align: 'right', render: pctText },
                { title: 'Week 2', dataIndex: 'week2', align: 'right', render: pctText },
                { title: 'Month', dataIndex: 'month', align: 'right', render: pctText },
              ]}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[12, 12]} style={{ marginTop: 12 }}>
        <Col xs={24} md={12} lg={8}>
          <Card size="small" title="Why they learn (welcome flow)">
            {Object.keys(data.habits.reasons).length === 0 ? <Empty description="No answers yet" /> : Object.entries(data.habits.reasons).sort((a, b) => b[1] - a[1]).map(([k, n]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '3px 0' }}><span>{REASON_LABEL[k] ?? k}</span><strong>{n}</strong></div>
            ))}
            <div style={{ marginTop: 10, fontSize: 12.5, color: '#64748b' }}>
              Daily goals: {Object.entries(data.habits.goals).sort((a, b) => Number(a[0]) - Number(b[0])).map(([g, n]) => `${g} min: ${n}`).join(' · ') || '–'}
            </div>
          </Card>
        </Col>
        <Col xs={24} md={12} lg={8}>
          <Card
            size="small"
            title="Learning emails"
            extra={(
              <Popconfirm
                title={data.settings.reminders === 'on' ? 'Stop sending learning emails?' : 'Start sending learning emails?'}
                description={data.settings.reminders === 'on' ? undefined : 'Streak reminders, comeback emails and the Monday report go to learners who did not opt out. Each email has a one-click unsubscribe.'}
                onConfirm={() => toggle('reminders', data.settings.reminders !== 'on')}
              >
                <Switch checked={data.settings.reminders === 'on'} loading={saving === 'reminders'} checkedChildren="On" unCheckedChildren="Off" />
              </Popconfirm>
            )}
          >
            <div style={{ fontSize: 13, lineHeight: 1.8 }}>
              <div>Sent in 7 days: <strong>{emailsSent}</strong></div>
              {data.emails.last7.map(e => <div key={e.kind}><Tag>{e.kind}</Tag>{e.n}{e.failed ? <span style={{ color: '#a83342' }}> ({e.failed} failed)</span> : null}</div>)}
              <div>Reminders turned off by learners: <strong>{data.emails.remindersOff}</strong></div>
              <div>Weekly report turned off: <strong>{data.emails.weeklyOff}</strong></div>
            </div>
          </Card>
        </Col>
        {/* The AI partner is disabled on the website (the server says so): no card, no switch. */}
        {data.settings.aiChatAvailable !== false && <Col xs={24} md={12} lg={8}>
          <Card
            size="small"
            title="AI conversation partner"
            extra={<Switch checked={data.settings.aiChat === 'on'} loading={saving === 'aiChat'} onChange={on => { void toggle('aiChat', on); }} checkedChildren="On" unCheckedChildren="Off" />}
          >
            <div style={{ fontSize: 13, lineHeight: 1.8 }}>
              <div>Replies in 7 days: <strong>{data.ai.replies7}</strong></div>
              <div>Learners in 7 days: <strong>{data.ai.users7}</strong></div>
              <div>Replies today: <strong>{data.ai.today}</strong></div>
            </div>
          </Card>
        </Col>}
        <Col xs={24} md={12} lg={8}>
          <Card size="small" title="Words & mistakes">
            <div style={{ fontSize: 13, lineHeight: 1.8 }}>
              <div>Average words per learner with a deck: <strong>{data.habits.avgWords}</strong></div>
              <div>Mistakes waiting to be practised: <strong>{data.habits.mistakesOpen}</strong></div>
            </div>
          </Card>
        </Col>
        <Col xs={24} md={12} lg={8}>
          <Card size="small" title="Invitations">
            <div style={{ fontSize: 13, lineHeight: 1.8 }}>
              <div>Learners with an invitation link: <strong>{data.referrals.codes}</strong></div>
              <div>Friends who joined: <strong>{data.referrals.invited}</strong></div>
              <div>Qualified (3 lessons): <strong>{data.referrals.qualified}</strong></div>
              <div>Rewarded: <strong>{data.referrals.rewarded}</strong></div>
            </div>
          </Card>
        </Col>
        <Col xs={24} md={12} lg={8}>
          <Card size="small" title="Countries (learners)">
            {data.countries.length === 0 ? <Empty description="Not filled yet" /> : data.countries.map(c => (
              <div key={c.country} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '2px 0' }}><span>{c.country}</span><strong>{c.n}</strong></div>
            ))}
            <div style={{ marginTop: 8, fontSize: 12, color: '#64748b' }}>Sign-ups: {data.accounts.google} with Google · {data.accounts.verified} verified</div>
          </Card>
        </Col>
      </Row>
    </section>
  );
}
