// Configuration → Free trial:
// 1) what every new website account receives at sign-up (days, exam parts, AI corrections)
// 2) the emails sent before a trial, an offered access or a plan ends
// Each card is saved on its own; the server checks every value again.
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { Alert, App, Button, InputNumber, Select, Skeleton, Switch } from 'antd';
import { useAuth } from '../../../contexts/AuthContext';
import { call, fmtDate } from '../../Org/orgModel';
import { ALL_SERIES, plural } from './offers/offersModel';

type Skill = 'ce' | 'co' | 'ee' | 'eo';
interface TrialConfig { on: boolean; days: number; ce: number; co: number; ee: number; eo: number }
type NoticeKind = 'trial' | 'gift' | 'plan';
type Notices = Record<NoticeKind, { on: boolean; days: number }>;

interface TrialAnswer {
  ready: boolean;
  config: TrialConfig;
  updated_at: string | null; updated_by: string | null;
  notices: Notices;
  notices_updated_at: string | null; notices_updated_by: string | null;
  /** null until the database update 054 has been run. */
  stats: { given: number; running: number; customers: number; refused_30d: number } | null;
  notices_sent_30d: Record<NoticeKind, number> | null;
  limits: { days: number; credits: number; notice_days: number; all_series: number; attempts: number };
  series: Record<'ce' | 'co', { free: number; more: number }>;
}

/** null: the field was emptied (nothing is saved until it holds a number). */
type Draft = Omit<TrialConfig, 'days' | Skill> & Record<'days' | Skill, number | null>;
type NoticeDraft = Record<NoticeKind, { on: boolean; days: number | null }>;

const SKILLS: { key: Skill; title: string; kind: 'series' | 'credits' }[] = [
  { key: 'ce', title: 'Reading (CE)', kind: 'series' },
  { key: 'co', title: 'Listening (CO)', kind: 'series' },
  { key: 'ee', title: 'Writing (EE)', kind: 'credits' },
  { key: 'eo', title: 'Speaking (EO)', kind: 'credits' },
];
const NOTICES: { key: NoticeKind; title: string; text: string }[] = [
  { key: 'trial', title: 'End of a free trial', text: 'Invites the person to choose a plan.' },
  { key: 'gift', title: 'End of an offered access', text: 'Days or exam series given by the team, and days exchanged for points.' },
  { key: 'plan', title: 'End of a paid plan', text: 'Invites the person to extend it. The new days are added after the current ones.' },
];

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const errorText = (e: unknown) => {
  const x = e as { message?: string; code?: string } | null;
  return x?.code === 'NOT_READY'
    ? 'The database update for the free trial (054) has not been run yet.'
    : x?.message || 'Could not save. Check your connection and try again.';
};
const list = (parts: string[]) => (parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`);

/** What a new account receives, in one sentence. */
function trialSentence(d: Draft): string {
  const series = (n: number | null, name: string) => (n ? `${n >= ALL_SERIES ? `every ${name} series` : plural(n, `more ${name} series`, `more ${name} series`)}` : '');
  const parts = [
    'every course',
    series(d.ce, 'reading'),
    series(d.co, 'listening'),
    d.ee ? plural(d.ee, 'writing correction') : '',
    d.eo ? plural(d.eo, 'speaking correction') : '',
  ].filter(Boolean);
  return `${plural(d.days || 0, 'day')} with ${list(parts)}.`;
}

function Row({ title, text, children, htmlFor }: { title: string; text: ReactNode; children: ReactNode; htmlFor?: string }) {
  return (
    <div className="oc-row">
      <div className="oc-row-text">
        <strong>{htmlFor ? <label htmlFor={htmlFor}>{title}</label> : title}</strong>
        <span>{text}</span>
      </div>
      <div className="oc-row-set">{children}</div>
    </div>
  );
}

export default function FreeTrialSettings({ coursesFree }: { coursesFree: boolean }) {
  const { apiCall } = useAuth();
  const { message, modal } = App.useApp();
  const [data, setData] = useState<TrialAnswer | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [notices, setNotices] = useState<NoticeDraft | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [problem, setProblem] = useState('');
  const [noticeProblem, setNoticeProblem] = useState('');
  const [saving, setSaving] = useState<'trial' | 'notices' | null>(null);

  const keep = useCallback((a: TrialAnswer, part?: 'trial' | 'notices') => {
    setData(a);
    if (part !== 'notices') setDraft(a.config);
    if (part !== 'trial') setNotices(a.notices);
  }, []);
  const load = useCallback(() => {
    setError(null);
    call<TrialAnswer>(apiCall, '/admin/learners/trial').then(a => keep(a), (e: unknown) => setError(errorText(e)));
  }, [apiCall, keep]);
  useEffect(() => { load(); }, [load]);

  if (error) return <Alert type="error" showIcon message={error} action={<Button size="small" onClick={load}>Retry</Button>} />;
  if (!data || !draft || !notices) {
    return (
      <div className="oc-stack">
        <div className="oc-card"><Skeleton active paragraph={{ rows: 6 }} /></div>
        <div className="oc-card"><Skeleton active paragraph={{ rows: 3 }} /></div>
      </div>
    );
  }

  const { limits, series } = data;
  const stats = data.stats || { given: 0, running: 0, customers: 0, refused_30d: 0 };
  const set = (patch: Partial<Draft>) => { setProblem(''); setDraft(d => (d ? { ...d, ...patch } : d)); };
  const sent = data.notices_sent_30d || { trial: 0, gift: 0, plan: 0 };
  const setNotice = (k: NoticeKind, patch: Partial<NoticeDraft[NoticeKind]>) => {
    setNoticeProblem('');
    setNotices(n => (n ? { ...n, [k]: { ...n[k], ...patch } } : n));
  };
  const changed = (at: string | null, by: string | null) => (at ? `Last changed ${fmtDate(at, 'en-CA')}${by ? ` by ${by}` : ''}` : 'Never changed');

  const trialProblem = (d: Draft): string => {
    if (!d.days || d.days < 1 || d.days > limits.days) return `Choose between 1 and ${limits.days} days.`;
    for (const s of SKILLS) if (d[s.key] === null) return `${s.title}: enter a number, or turn it off.`;
    return '';
  };

  const saveTrial = () => {
    const p = trialProblem(draft);
    if (p) { setProblem(p); return; }
    const turningOn = draft.on && !data.config.on;
    const turningOff = !draft.on && data.config.on;
    const send = async () => {
      setSaving('trial');
      try {
        keep(await call<TrialAnswer>(apiCall, '/admin/learners/trial', 'PUT', draft), 'trial');
        message.success(draft.on ? (turningOn ? 'The free trial is on for new accounts' : 'Free trial saved') : 'The free trial is off for new accounts');
      } catch (e) {
        setProblem(errorText(e));
      } finally {
        setSaving(null);
      }
    };
    if (!draft.on && !turningOff) { void send(); return; }
    modal.confirm({
      className: 'ol-modal',
      width: 520,
      title: turningOff ? 'Stop the free trial for new accounts?' : turningOn ? 'Give this free trial to every new account?' : 'Save the new free trial?',
      content: turningOff
        ? <p style={{ margin: '8px 0 0' }}>New accounts will be free accounts. The trials already running go on until their date.</p>
        : (
          <div style={{ display: 'grid', gap: 8, marginTop: 8 }}>
            <p style={{ margin: 0 }}><strong>{trialSentence(draft)}</strong></p>
            <p style={{ margin: 0 }}>It starts by itself when the account is created, and an email says what is included and until when. Accounts that exist today do not change{stats.running > 0 ? ', and the trials already running keep what they were given' : ''}.</p>
          </div>
        ),
      okText: turningOff ? 'Stop the free trial' : turningOn ? 'Turn on' : 'Save',
      onOk: send,
    });
  };

  const saveNotices = async () => {
    for (const n of NOTICES) {
      const days = notices[n.key].days;
      if (!days || days < 1 || days > limits.notice_days) { setNoticeProblem(`${n.title}: choose between 1 and ${limits.notice_days} days.`); return; }
    }
    setSaving('notices');
    try {
      keep(await call<TrialAnswer>(apiCall, '/admin/learners/trial/notices', 'PUT', notices), 'notices');
      message.success('Emails saved');
    } catch (e) {
      setNoticeProblem(errorText(e));
    } finally {
      setSaving(null);
    }
  };

  const seriesPick = (key: 'ce' | 'co', title: string) => {
    const more = series[key].more;
    const value = draft[key];
    const mode = value === 0 ? 'off' : value === ALL_SERIES ? 'all' : 'some';
    return (
      <Row key={key} title={title}
        text={`${more ? `Up to ${more}` : 'No'} series after the ${series[key].free || 2} free ones, ${limits.attempts} attempts each.`}>
        <Select value={mode} disabled={!more && !value} style={{ width: 172 }} aria-label={title}
          onChange={m => set({ [key]: m === 'off' ? 0 : m === 'all' ? ALL_SERIES : Math.min(3, more) || 1 })}
          options={[{ value: 'off', label: 'Not included' }, { value: 'some', label: 'A number of series' }, { value: 'all', label: 'Every series' }]} />
        {mode === 'some' && (
          <InputNumber min={1} max={Math.max(1, more)} precision={0} value={value} onChange={v => set({ [key]: v })} addonAfter="series" style={{ width: 130 }} aria-label={`${title}: number of series`} />
        )}
      </Row>
    );
  };
  const creditPick = (key: 'ee' | 'eo', title: string) => {
    const value = draft[key];
    return (
      <Row key={key} title={title}
        text={value === 0 ? 'Closed during the trial.' : 'Every subject opens. One credit is one test corrected by the AI.'}>
        <Select value={value === 0 ? 'off' : 'on'} style={{ width: 172 }} aria-label={title}
          onChange={m => set({ [key]: m === 'off' ? 0 : 1 })}
          options={[{ value: 'off', label: 'Not included' }, { value: 'on', label: 'A number of credits' }]} />
        {value !== 0 && (
          <InputNumber min={1} max={limits.credits} precision={0} value={value} onChange={v => set({ [key]: v })} addonAfter={value === 1 ? 'credit' : 'credits'} style={{ width: 130 }} aria-label={`${title}: number of AI credits`} />
        )}
      </Row>
    );
  };

  const dirty = !same(draft, data.config);
  const noticesDirty = !same(notices, data.notices);
  const n = (v: number) => v.toLocaleString('en-US');

  return (
    <div className="oc-stack">
      {!data.ready && <Alert type="warning" showIcon message="The database update for the free trial (054) has not been run yet. The settings can be saved after it." />}

      <section className="oc-card" aria-label="Free trial for new accounts">
        <div className="oc-card-head">
          <div>
            <h3>Free trial for new accounts</h3>
            <p>Starts by itself at sign-up, by email or with Google. No card, and nothing to pay at the end.</p>
          </div>
          <span className={`oc-status ${data.config.on ? 'is-green' : 'is-slate'}`}><i aria-hidden />{data.config.on ? 'On' : 'Off'}</span>
        </div>
        <div className="oc-rows">
          <Row title="Give a free trial at sign-up" htmlFor="oc-trial-on" text={draft.on ? 'Every new account receives it, with an email.' : 'New accounts are free accounts, as today.'}>
            <Switch id="oc-trial-on" checked={draft.on} disabled={!data.ready} onChange={on => set({ on })} checkedChildren="On" unCheckedChildren="Off" />
          </Row>
          <Row title="Length" text={`From 1 to ${limits.days} days, counted from the hour of the sign-up.`}>
            <InputNumber min={1} max={limits.days} precision={0} value={draft.days} onChange={days => set({ days })} addonAfter={draft.days === 1 ? 'day' : 'days'} style={{ width: 130 }} aria-label="Length of the trial in days" />
          </Row>
          <Row title="Courses" text={coursesFree ? 'The courses are free for everyone today, so the trial adds the exam parts only.' : 'Every course from A1 to C2, always part of the trial.'}>
            <span className="oc-row-fixed">Included</span>
          </Row>
          {SKILLS.map(s => (s.kind === 'series' ? seriesPick(s.key as 'ce' | 'co', s.title) : creditPick(s.key as 'ee' | 'eo', s.title)))}
        </div>
        <div className="oc-note">
          <strong>What a new account receives: </strong>{draft.on ? trialProblem(draft) || trialSentence(draft) : 'nothing more than a free account, while the trial is off.'}
          <span>One trial per person: the same email inbox or WhatsApp number never receives a second one. AI credits left at the end are taken back, unless the person holds a plan with the Exam Simulator.</span>
        </div>
        <div className="oc-figures">
          <div><strong>{n(stats.running)}</strong><span>Running now</span></div>
          <div><strong>{n(stats.given)}</strong><span>Given in total</span></div>
          <div><strong>{n(stats.customers)}</strong><span>Bought a plan afterwards</span></div>
          <div><strong>{n(stats.refused_30d)}</strong><span>Trials refused, 30 days</span></div>
        </div>
        <div className="oc-card-foot">
          {problem ? <span className="oc-problem" role="alert">{problem}</span> : <span className="oc-changed">{dirty ? 'Changes not saved yet' : changed(data.updated_at, data.updated_by)}</span>}
          <div className="oc-foot-actions">
            {dirty && <Button onClick={() => { setDraft(data.config); setProblem(''); }}>Cancel</Button>}
            <Button type="primary" disabled={!dirty || !data.ready} loading={saving === 'trial'} onClick={saveTrial}>Save</Button>
          </div>
        </div>
      </section>

      <section className="oc-card" aria-label="Emails before the end">
        <div className="oc-card-head">
          <div>
            <h3>Emails before the end</h3>
            <p>One email per person and per end date, with a button to the plans. Nobody is written to when a plan renews by itself or when another access takes over.</p>
          </div>
        </div>
        <div className="oc-rows">
          {NOTICES.map(x => (
            <Row key={x.key} title={x.title} htmlFor={`oc-notice-${x.key}`}
              text={<>{x.text} {sent[x.key] > 0 && `${plural(sent[x.key], 'email')} in the last 30 days.`}</>}>
              {notices[x.key].on && (
                <InputNumber min={1} max={limits.notice_days} precision={0} value={notices[x.key].days} onChange={days => setNotice(x.key, { days })}
                  addonAfter={notices[x.key].days === 1 ? 'day before' : 'days before'} style={{ width: 160 }} aria-label={`${x.title}: days before`} />
              )}
              <Switch id={`oc-notice-${x.key}`} checked={notices[x.key].on} disabled={!data.ready} onChange={on => setNotice(x.key, { on, ...(on && !notices[x.key].days ? { days: 1 } : {}) })} checkedChildren="On" unCheckedChildren="Off" />
            </Row>
          ))}
        </div>
        <div className="oc-card-foot">
          {noticeProblem ? <span className="oc-problem" role="alert">{noticeProblem}</span> : <span className="oc-changed">{noticesDirty ? 'Changes not saved yet' : changed(data.notices_updated_at, data.notices_updated_by)}</span>}
          <div className="oc-foot-actions">
            {noticesDirty && <Button onClick={() => { setNotices(data.notices); setNoticeProblem(''); }}>Cancel</Button>}
            <Button type="primary" disabled={!noticesDirty || !data.ready} loading={saving === 'notices'} onClick={() => void saveNotices()}>Save</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
