// Admin → Online courses → Configuration.
// Every setting of the website academy in one place, in six sections:
//   access        free or paid courses, Exam Simulator store
//   trial         the free trial of new accounts, the emails before an access ends
//   plans         plans, prices, AI credits and the payment company (Paystack or Polar)
//   certificates  final exams and pass marks
//   points        the amounts of the points program (versioned)
//   emails        learning emails (and the AI partner when the server offers it)
// The section is kept in the address (?section=…) so a link opens the right one.
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Alert, App, Button, ConfigProvider, Popconfirm, Skeleton, Switch } from 'antd';
import {
  CreditCardOutlined, ExportOutlined, FieldTimeOutlined, MailOutlined, RobotOutlined, SafetyCertificateOutlined,
  ShopOutlined, TrophyOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../../contexts/AuthContext';
import { call } from '../../Org/orgModel';
import BillingAdmin from './BillingAdmin';
import CertificatesAdmin from './CertificatesAdmin';
import CoursesModeSwitch, { type ModeInfo } from './CoursesModeSwitch';
import FreeTrialSettings from './FreeTrialSettings';
import OnlineCoursesNav from './OnlineCoursesNav';
import PointsAdmin from './points/PointsAdmin';
import './OnlineLearners.css';
import './OnlineCoursesSettings.css';

type Section = 'access' | 'trial' | 'plans' | 'certificates' | 'points' | 'emails';

const SECTIONS: { key: Section; icon: ReactNode; title: string; desc: string }[] = [
  { key: 'access', icon: <ShopOutlined />, title: 'Access & sales', desc: 'Free or paid courses, Exam Simulator store' },
  { key: 'trial', icon: <FieldTimeOutlined />, title: 'Free trial', desc: 'New accounts, emails before the end' },
  { key: 'plans', icon: <CreditCardOutlined />, title: 'Plans & pricing', desc: 'Prices, periods, AI credits, payment company' },
  { key: 'certificates', icon: <SafetyCertificateOutlined />, title: 'Certificates', desc: 'Final exams and pass marks' },
  { key: 'points', icon: <TrophyOutlined />, title: 'Points program', desc: 'Rewards for invitations and learning' },
  { key: 'emails', icon: <MailOutlined />, title: 'Learning emails', desc: 'Reminders and the weekly report' },
];
const isSection = (v: string | null): v is Section => SECTIONS.some(s => s.key === v);

export default function OnlineCoursesSettings() {
  const [params, setParams] = useSearchParams();
  const raw = params.get('section');
  const section: Section = isSection(raw) ? raw : 'access';
  const [mode, setMode] = useState<ModeInfo | null>(null);
  const { apiCall } = useAuth();

  // The mode drives the status shown next to "Access & sales" and the plans header.
  useEffect(() => {
    let alive = true;
    call<ModeInfo>(apiCall, '/admin/learners/mode').then(m => { if (alive) setMode(m); }, () => {});
    return () => { alive = false; };
  }, [apiCall]);

  const go = (key: Section) => {
    setParams(key === 'access' ? {} : { section: key }, { replace: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const current = SECTIONS.find(s => s.key === section)!;
  const status = (key: Section) => {
    if (key !== 'access' || !mode) return null;
    return `${mode.mode === 'free' ? 'Free courses' : 'Paid courses'} · ${mode.exam_sales_enabled ? 'store live' : 'demo only'}`;
  };

  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#4f46e5', fontSize: 13, borderRadius: 8 } }}>
      <div className="ol oc">
        <header className="ol-header">
          <div>
            <div className="ol-overline">Online courses</div>
            <h1 className="ol-title">Configuration</h1>
            <p className="ol-subtitle">How the website academy works: who gets access, what it costs, certificates, rewards and emails.</p>
          </div>
          <div className="ol-header-actions">
            <OnlineCoursesNav current="settings" />
            <Button icon={<ExportOutlined />} href="/learn/" target="_blank" rel="noopener noreferrer">Open Academy</Button>
          </div>
        </header>

        <div className="oc-layout">
          <nav className="oc-nav" aria-label="Configuration sections">
            {SECTIONS.map(s => (
              <button
                key={s.key}
                type="button"
                className={`oc-nav-item${s.key === section ? ' is-on' : ''}`}
                aria-current={s.key === section ? 'true' : undefined}
                onClick={() => go(s.key)}
              >
                <span className="oc-nav-ic" aria-hidden>{s.icon}</span>
                <span className="oc-nav-text">
                  <strong>{s.title}</strong>
                  <span>{status(s.key) || s.desc}</span>
                </span>
              </button>
            ))}
          </nav>

          <main className="oc-main" aria-labelledby="oc-section-title">
            <div className="oc-sec-head">
              <span className="oc-sec-ic" aria-hidden>{current.icon}</span>
              <div>
                <h2 id="oc-section-title">{current.title}</h2>
                <p>{SECTION_INTRO[section]}</p>
              </div>
            </div>

            {section === 'access' && <CoursesModeSwitch onChange={setMode} />}
            {section === 'trial' && <FreeTrialSettings coursesFree={mode?.mode === 'free'} />}
            {section === 'plans' && <BillingAdmin part="setup" learnMode={mode?.mode ?? null} />}
            {section === 'certificates' && <CertificatesAdmin part="settings" />}
            {section === 'points' && <PointsAdmin scope="rules" />}
            {section === 'emails' && <LearningEmails />}
          </main>
        </div>
      </div>
    </ConfigProvider>
  );
}

const SECTION_INTRO: Record<Section, string> = {
  access: 'Choose whether the courses are free or sold as plans, and whether Exam Simulator passes can be bought online. Changes apply to the website at once.',
  trial: 'What a new account can try before choosing a plan, and the emails that announce the end of a trial, an offered access or a plan.',
  plans: 'Prices for each plan and period, the AI credits they include, and the payment company (Paystack or Polar) used for checkout.',
  certificates: 'Turn final exams on or off and set the scores learners need for modules and certificates.',
  points: 'Points for invitations and learning, ambassador levels, holds and the rewards shop.',
  emails: 'Automatic emails that bring learners back: streak reminders, comeback emails and the Monday report.',
};

interface InsightSettings {
  settings: { reminders: 'on' | 'off'; aiChat: 'on' | 'off'; aiChatAvailable?: boolean };
  emails: { last7: { kind: string; n: number; failed: number }[]; remindersOff: number; weeklyOff: number };
  ai: { replies7: number; users7: number; today: number };
}

/** Learning emails switch (and the AI partner, only when the server still offers it). */
function LearningEmails() {
  const { apiCall } = useAuth();
  const { message } = App.useApp();
  const [data, setData] = useState<InsightSettings | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState<'reminders' | 'aiChat' | null>(null);

  const load = useCallback(() => {
    setError(null);
    call<InsightSettings>(apiCall, '/admin/learn-insights').then(setData, (e: unknown) => setError((e as Error)?.message || 'Could not load the settings.'));
  }, [apiCall]);
  useEffect(() => { load(); }, [load]);

  const toggle = async (key: 'reminders' | 'aiChat', on: boolean) => {
    setSaving(key);
    try {
      const res = await call<InsightSettings['settings']>(apiCall, '/admin/learn-insights/settings', 'PUT', { [key]: on ? 'on' : 'off' });
      setData(d => (d ? { ...d, settings: res } : d));
      message.success(key === 'reminders' ? `Learning emails ${on ? 'on' : 'off'}` : `AI partner ${on ? 'on' : 'off'}`);
    } catch (e) {
      message.error((e as Error)?.message || 'Could not save.');
    } finally {
      setSaving(null);
    }
  };

  if (error) return <Alert type="error" showIcon message={error} action={<Button size="small" onClick={load}>Retry</Button>} />;
  if (!data) return <div className="oc-card"><Skeleton active paragraph={{ rows: 4 }} /></div>;

  const on = data.settings.reminders === 'on';
  const sent = data.emails.last7.reduce((a, e) => a + e.n, 0);
  const failed = data.emails.last7.reduce((a, e) => a + e.failed, 0);

  return (
    <div className="oc-stack">
      <section className="oc-card" aria-label="Learning emails">
        <div className="oc-card-head">
          <div>
            <h3><MailOutlined /> Learning emails</h3>
            <p>Sent only to learners who did not opt out. Every email has a one-click unsubscribe.</p>
          </div>
          <span className={`oc-status ${on ? 'is-green' : 'is-slate'}`}><i aria-hidden />{on ? 'Sending' : 'Off'}</span>
        </div>
        <div className="oc-rows">
          <div className="oc-row">
            <div className="oc-row-text">
              <strong>Send learning emails</strong>
              <span>Streak reminders, comeback emails after a pause, and the Monday progress report.</span>
            </div>
            <Popconfirm
              title={on ? 'Stop sending learning emails?' : 'Start sending learning emails?'}
              description={on ? undefined : 'They go to learners who did not opt out, with a one-click unsubscribe.'}
              okText={on ? 'Stop' : 'Start'}
              onConfirm={() => toggle('reminders', !on)}
            >
              <Switch checked={on} loading={saving === 'reminders'} checkedChildren="On" unCheckedChildren="Off" aria-label="Send learning emails" />
            </Popconfirm>
          </div>
        </div>
        <div className="oc-figures">
          <div><strong>{sent.toLocaleString('en-US')}</strong><span>Sent in 7 days</span></div>
          <div><strong className={failed ? 'is-bad' : undefined}>{failed.toLocaleString('en-US')}</strong><span>Failed in 7 days</span></div>
          <div><strong>{data.emails.remindersOff.toLocaleString('en-US')}</strong><span>Turned reminders off</span></div>
          <div><strong>{data.emails.weeklyOff.toLocaleString('en-US')}</strong><span>Turned the report off</span></div>
        </div>
      </section>

      {/* The AI partner is disabled on the website (the server says so): no card, no switch. */}
      {data.settings.aiChatAvailable !== false && (
        <section className="oc-card" aria-label="AI conversation partner">
          <div className="oc-card-head">
            <div>
              <h3><RobotOutlined /> AI conversation partner</h3>
              <p>{data.ai.replies7.toLocaleString('en-US')} replies to {data.ai.users7.toLocaleString('en-US')} learners in the last 7 days.</p>
            </div>
            <Switch
              checked={data.settings.aiChat === 'on'}
              loading={saving === 'aiChat'}
              onChange={v => { void toggle('aiChat', v); }}
              checkedChildren="On"
              unCheckedChildren="Off"
              aria-label="AI conversation partner"
            />
          </div>
        </section>
      )}
    </div>
  );
}
