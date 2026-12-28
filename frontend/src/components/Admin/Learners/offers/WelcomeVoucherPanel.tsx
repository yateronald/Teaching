// Special offers → Welcome voucher: the discount every new website account receives by itself
// at sign-up (window, then a band at the top of the learner's space until it ends, and a
// reminder on the last day). Everything is set here; the server checks every value again
// (backend/services/learnWelcome.js) and works out every price. The second card turns on the three
// emails that go with it (backend/services/learnOfferEmails.js), each with its own switch.
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { Alert, App, Button, Checkbox, DatePicker, InputNumber, Select, Skeleton, Switch } from 'antd';
import dayjs from 'dayjs';
import { call, fmtDate, type ApiCall } from '../../../Org/orgModel';
import { PLAN_LABEL, money, plural, type OfferPlan, type PlanTier } from './offersModel';
import '../OnlineCoursesSettings.css';

type EmailKey = 'email_welcome' | 'email_last_day' | 'email_payment';
type EmailKind = 'welcome' | 'last_day' | 'payment';
type EmailSwitches = Record<EmailKey, boolean>;
interface WelcomeConfig extends EmailSwitches { on: boolean; percent: number; tiers: PlanTier[]; days: number; until: string | null; last_day: boolean }
interface WelcomeAnswer {
  /** false until the database update 056 has been run. */
  ready: boolean;
  config: WelcomeConfig;
  updated_at: string | null; updated_by: string | null;
  stats: { given: number; running: number; seen: number; used: number; discount_total: number; paid_total: number } | null;
  limits: { percent_min: number; percent_max: number; days: number };
  today: string;
  ended?: number;
  /** The three emails: `ready` is false until the database update 057 has been run. Absent on an older server. */
  emails?: { ready: boolean; sent?: Partial<Record<EmailKind, number>>; daily_cap?: number };
}
/** null: the field was emptied (nothing is saved until it holds a number). */
type Draft = Omit<WelcomeConfig, 'percent' | 'days' | EmailKey> & { percent: number | null; days: number | null };

const EMAILS: { key: EmailKey; kind: EmailKind; title: string; text: string; starts: string }[] = [
  {
    key: 'email_welcome', kind: 'welcome', title: 'Welcome voucher',
    text: 'At sign-up, with the voucher: the discount, the plans, the end date and a button to the Subscription page.',
    starts: 'new accounts from now on, and those created in the last 24 hours',
  },
  {
    key: 'email_last_day', kind: 'last_day', title: 'Voucher ends tomorrow',
    text: 'About one day before the end, to those who have not used it. Not sent for a voucher of one day.',
    starts: 'vouchers that end within a day, from now on',
  },
  {
    key: 'email_payment', kind: 'payment', title: 'Unfinished payment',
    text: 'One hour after a payment page was opened and not paid, with a button back to the same plan. At most one per person in 7 days.',
    starts: 'payment pages left unpaid, starting with those of the last 12 hours',
  },
];
const voucherOf = (c: WelcomeConfig): Draft => ({ on: c.on, percent: c.percent, tiers: c.tiers, days: c.days, until: c.until, last_day: c.last_day });
const switchesOf = (c: WelcomeConfig): EmailSwitches => ({ email_welcome: !!c.email_welcome, email_last_day: !!c.email_last_day, email_payment: !!c.email_payment });

const TIERS: PlanTier[] = ['standard', 'exam', 'premium'];
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const errorText = (e: unknown) => {
  const x = e as { message?: string; code?: string } | null;
  if (x?.code === 'NOT_READY') return 'The database update for the welcome voucher (056) has not been run yet.';
  if (x?.code === 'EMAILS_NOT_READY') return 'The database update for these emails (057) has not been run yet.';
  return x?.message || 'Could not save. Check your connection and try again.';
};
const list = (parts: string[], last = 'or') => (parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} ${last} ${parts[parts.length - 1]}`);
const longDay = (day: string) => dayjs(day).format('D MMMM YYYY');

/** What a new account receives, in one sentence. */
function sentence(d: Draft): string {
  const plans = list(TIERS.filter(t => d.tiers.includes(t)).map(t => PLAN_LABEL[t]));
  return `${d.percent}% off a first ${plans} plan, to use within ${plural(d.days || 0, 'day')} of the sign-up${d.until ? ` and by ${longDay(d.until)} at the latest` : ''}.`;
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

export default function WelcomeVoucherPanel({ apiCall, plans, onChanged }: {
  apiCall: ApiCall;
  /** The price list (offers summary): an example of the prices a new account will see. */
  plans: OfferPlan[];
  /** The on/off state changed: the page shows it on its tab. */
  onChanged?: (on: boolean) => void;
}) {
  const { message, modal } = App.useApp();
  const [data, setData] = useState<WelcomeAnswer | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [problem, setProblem] = useState('');
  const [emails, setEmails] = useState<EmailSwitches | null>(null);
  const [emailProblem, setEmailProblem] = useState('');
  const [busy, setBusy] = useState<'save' | 'emails' | 'end' | null>(null);

  // Each card has its own Save: what is being typed in the other one is left as it is.
  const keep = useCallback((a: WelcomeAnswer, part?: 'voucher' | 'emails') => {
    setData(a);
    if (part !== 'emails') setDraft(voucherOf(a.config));
    if (part !== 'voucher') setEmails(switchesOf(a.config));
    onChanged?.(a.config.on);
  }, [onChanged]);
  const load = useCallback(() => {
    setError(null);
    call<WelcomeAnswer>(apiCall, '/admin/offers/welcome').then(a => keep(a), (e: unknown) => setError(errorText(e)));
  }, [apiCall, keep]);
  useEffect(() => { load(); }, [load]);

  if (error) return <Alert type="error" showIcon message={error} action={<Button size="small" onClick={load}>Retry</Button>} />;
  if (!data || !draft || !emails) {
    return (
      <div className="oc-stack">
        <div className="oc-card"><Skeleton active paragraph={{ rows: 7 }} /></div>
      </div>
    );
  }

  const { limits } = data;
  const stats = data.stats || { given: 0, running: 0, seen: 0, used: 0, discount_total: 0, paid_total: 0 };
  const set = (patch: Partial<Draft>) => { setProblem(''); setDraft(d => (d ? { ...d, ...patch } : d)); };
  const n = (v: number) => v.toLocaleString('en-US');
  const changed = data.updated_at ? `Last changed ${fmtDate(data.updated_at, 'en-CA')}${data.updated_by ? ` by ${data.updated_by}` : ''}` : 'Never changed';

  const check = (d: Draft): string => {
    if (!d.percent || d.percent < limits.percent_min || d.percent > limits.percent_max) return `Choose a discount between ${limits.percent_min} and ${limits.percent_max} percent.`;
    if (!d.tiers.length) return 'Choose at least one plan the voucher applies to.';
    if (!d.days || d.days < 1 || d.days > limits.days) return `Choose between 1 and ${limits.days} days.`;
    if (d.on && d.until && d.until < data.today) return 'The last day of the offer is already past: choose another day, or no end date.';
    return '';
  };

  // The cheapest one-time plan of each chosen kind: what the window will show, with real prices.
  const examples = TIERS.filter(t => draft.tiers.includes(t)).map(t => {
    const p = plans.filter(x => x.tier === t && x.active && !x.recurring).sort((a, b) => a.amount - b.amount)[0];
    if (!p || !draft.percent) return null;
    const off = Math.round((p.amount * draft.percent) / 100);
    return { key: t, name: p.name.en, before: money(p.amount, p.currency), after: money(p.amount - off, p.currency) };
  }).filter((x): x is { key: PlanTier; name: string; before: string; after: string } => !!x);

  const save = () => {
    const p = check(draft);
    if (p) { setProblem(p); return; }
    const turningOn = draft.on && !data.config.on;
    const turningOff = !draft.on && data.config.on;
    const send = async () => {
      setBusy('save');
      try {
        // The six fields of the voucher alone: the server leaves the email switches as they are.
        keep(await call<WelcomeAnswer>(apiCall, '/admin/offers/welcome', 'PUT', draft), 'voucher');
        message.success(draft.on ? (turningOn ? 'The welcome voucher is on for new accounts' : 'Welcome voucher saved') : 'The welcome voucher is off for new accounts');
      } catch (e) {
        setProblem(errorText(e));
      } finally {
        setBusy(null);
      }
    };
    if (!draft.on && !turningOff) { void send(); return; }
    modal.confirm({
      className: 'ol-modal',
      width: 520,
      title: turningOff ? 'Stop the welcome voucher for new accounts?' : turningOn ? 'Give this voucher to every new account?' : 'Save the new welcome voucher?',
      content: turningOff
        ? <p style={{ margin: '8px 0 0' }}>New accounts will receive no voucher. The vouchers already given can still be used until their date.</p>
        : (
          <div style={{ display: 'grid', gap: 8, marginTop: 8 }}>
            <p style={{ margin: 0 }}><strong>{sentence(draft)}</strong></p>
            <p style={{ margin: 0 }}>
              It is given by itself when the account is created, and shown in a window, then at the top of the learner's pages until it ends. Accounts that exist today receive nothing
              {stats.running > 0 ? `, and the ${plural(stats.running, 'person', 'people')} who already ${stats.running === 1 ? 'has' : 'have'} a voucher ${stats.running === 1 ? 'keeps' : 'keep'} the one they were shown` : ''}.
            </p>
          </div>
        ),
      okText: turningOff ? 'Stop the voucher' : turningOn ? 'Turn on' : 'Save',
      onOk: send,
    });
  };

  const mail = data.emails;
  const sentOf = (kind: EmailKind) => mail?.sent?.[kind] ?? 0;
  const saved = switchesOf(data.config);
  const emailsDirty = !same(emails, saved);
  const saveEmails = () => {
    const turnedOn = EMAILS.filter(x => emails[x.key] && !saved[x.key]);
    const send = async () => {
      setBusy('emails');
      try {
        // The voucher as it is saved, with the three switches.
        keep(await call<WelcomeAnswer>(apiCall, '/admin/offers/welcome', 'PUT', { ...voucherOf(data.config), ...emails }), 'emails');
        message.success('Emails saved');
      } catch (e) {
        setEmailProblem(errorText(e));
      } finally {
        setBusy(null);
      }
    };
    if (!turnedOn.length) { void send(); return; }
    modal.confirm({
      className: 'ol-modal',
      width: 520,
      title: turnedOn.length === 1 ? `Turn on the “${turnedOn[0].title}” email?` : `Turn on ${turnedOn.length} emails?`,
      content: (
        <div style={{ display: 'grid', gap: 8, marginTop: 8 }}>
          <p style={{ margin: 0 }}>The first ones leave within ten minutes, to real people:</p>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {turnedOn.map(x => <li key={x.key}><strong>{x.title}:</strong> {x.starts}.</li>)}
          </ul>
          <p style={{ margin: 0 }}>Each person receives each email once. Nobody who has paid receives them.</p>
        </div>
      ),
      okText: 'Turn on',
      onOk: send,
    });
  };

  const endGiven = () => {
    modal.confirm({
      className: 'ol-modal',
      width: 520,
      title: `End ${plural(stats.running, 'voucher')} already given?`,
      content: (
        <p style={{ margin: '8px 0 0' }}>
          {stats.running === 1 ? 'This person' : 'These people'} will no longer see the offer and cannot pay with it. This cannot be undone.
          {data.config.on ? ' The next new accounts still receive a voucher, because the offer is on.' : ''}
        </p>
      ),
      okText: 'End them',
      okButtonProps: { danger: true },
      onOk: async () => {
        setBusy('end');
        try {
          const a = await call<WelcomeAnswer>(apiCall, '/admin/offers/welcome/end', 'POST', {});
          keep(a);
          message.success(`${plural(a.ended || 0, 'voucher')} ended`);
        } catch (e) {
          message.error(errorText(e));
        } finally {
          setBusy(null);
        }
      },
    });
  };

  const dirty = !same(draft, voucherOf(data.config));
  const untilMode = draft.until ? 'date' : 'none';

  return (
    <div className="oc-stack">
      {!data.ready && <Alert type="warning" showIcon message="The database update for the welcome voucher (056) has not been run yet. The settings can be saved after it." />}
      {data.ready && data.emails && !data.emails.ready && <Alert type="warning" showIcon message="The database update for the emails (057) has not been run yet. The three emails can be turned on after it." />}

      <section className="oc-card" aria-label="Welcome voucher for new accounts">
        <div className="oc-card-head">
          <div>
            <h3>Welcome voucher for new accounts</h3>
            <p>A discount on a first plan, given by itself at sign-up (by email or with Google). The learner sees it in a window, then at the top of their pages until it ends.</p>
          </div>
          <span className={`oc-status ${data.config.on ? 'is-green' : 'is-slate'}`}><i aria-hidden />{data.config.on ? 'On' : 'Off'}</span>
        </div>
        <div className="oc-rows">
          <Row title="Give a welcome voucher at sign-up" htmlFor="so-welcome-on" text={draft.on ? 'Every new account receives it.' : 'New accounts receive no voucher.'}>
            <Switch id="so-welcome-on" checked={draft.on} disabled={!data.ready} onChange={on => set({ on })} checkedChildren="On" unCheckedChildren="Off" />
          </Row>
          <Row title="Discount" text={`From ${limits.percent_min} to ${limits.percent_max} percent of the plan's price, on one payment.`}>
            <InputNumber min={limits.percent_min} max={limits.percent_max} precision={0} value={draft.percent} onChange={percent => set({ percent })} addonAfter="%" style={{ width: 120 }} aria-label="Discount in percent" />
          </Row>
          <Row title="Plans" text="The plans the voucher can be used on. A plan that renews by itself takes no voucher.">
            <Checkbox.Group value={draft.tiers} onChange={v => set({ tiers: TIERS.filter(t => (v as string[]).includes(t)) })}
              options={TIERS.map(t => ({ value: t, label: PLAN_LABEL[t] }))} />
          </Row>
          <Row title="Valid for" text={`From 1 to ${limits.days} days, counted from the hour of the sign-up.`}>
            <InputNumber min={1} max={limits.days} precision={0} value={draft.days} onChange={days => set({ days })} addonAfter={draft.days === 1 ? 'day' : 'days'} style={{ width: 130 }} aria-label="Days the voucher lasts" />
          </Row>
          <Row title="Last day of the offer" text={draft.until
            ? `New accounts stop receiving it after ${longDay(draft.until)}, and no voucher lasts beyond that day.`
            : 'No end: every new account receives it until you turn it off.'}>
            <Select value={untilMode} style={{ width: 150 }} aria-label="Last day of the offer"
              onChange={m => set({ until: m === 'none' ? null : dayjs(data.today).add(30, 'day').format('YYYY-MM-DD') })}
              options={[{ value: 'none', label: 'No end date' }, { value: 'date', label: 'Until a day' }]} />
            {draft.until && (
              <DatePicker allowClear={false} format="D MMM YYYY" value={dayjs(draft.until)} style={{ width: 150 }}
                disabledDate={d => d.format('YYYY-MM-DD') < data.today || d.isAfter(dayjs(data.today).add(1, 'year'))}
                onChange={d => set({ until: d ? d.format('YYYY-MM-DD') : null })} aria-label="Last day of the whole offer" />
            )}
          </Row>
          <Row title="Reminder on the last day" htmlFor="so-welcome-last" text={draft.last_day
            ? 'A second window when one day is left, for those who have not used it.'
            : 'No second window: the line at the top of their pages stays until the end.'}>
            <Switch id="so-welcome-last" checked={draft.last_day} onChange={last_day => set({ last_day })} checkedChildren="On" unCheckedChildren="Off" />
          </Row>
        </div>
        <div className="oc-note">
          <strong>What a new account receives: </strong>{draft.on ? check(draft) || sentence(draft) : 'nothing, while the welcome voucher is off.'}
          {draft.on && !check(draft) && examples.length > 0 && (
            <span>For example: {examples.map(x => `${x.name} ${x.before} → ${x.after}`).join(' · ')}. The learner chooses the plan and its duration, and sees the price before and after.</span>
          )}
          <span>One voucher per person, used once: the same email inbox never receives a second one, and nobody else can use it. Accounts that exist today receive nothing.</span>
        </div>
        <div className="oc-figures">
          <div><strong>{n(stats.running)}</strong><span>Running now</span></div>
          <div><strong>{n(stats.given)}</strong><span>Given in total</span></div>
          <div><strong>{n(stats.used)}</strong><span>Used on a payment{stats.given > 0 && stats.used > 0 ? ` (${Math.round((stats.used / stats.given) * 100)}%)` : ''}</span></div>
          <div><strong>{money(stats.paid_total)}</strong><span>Paid with it · {money(stats.discount_total)} of discount</span></div>
        </div>
        <div className="oc-card-foot">
          {problem ? <span className="oc-problem" role="alert">{problem}</span> : <span className="oc-changed">{dirty ? 'Changes not saved yet' : changed}</span>}
          <div className="oc-foot-actions">
            {dirty && <Button onClick={() => { setDraft(voucherOf(data.config)); setProblem(''); }}>Cancel</Button>}
            <Button type="primary" disabled={!dirty || !data.ready} loading={busy === 'save'} onClick={save}>Save</Button>
          </div>
        </div>
      </section>

      {mail && (
        <section className="oc-card" aria-label="Emails">
          <div className="oc-card-head">
            <div>
              <h3>Emails</h3>
              <p>
                Sent by themselves, in English, once per person, with a button to the Subscription page. Nobody who has paid receives them, nor a learner
                who unsubscribed or turned the learning emails off.{typeof mail.daily_cap === 'number' ? ` At most ${n(mail.daily_cap)} leave per day, the three together.` : ''}
              </p>
            </div>
          </div>
          <div className="oc-rows">
            {EMAILS.map(x => (
              <Row key={x.key} title={x.title} htmlFor={`so-welcome-${x.kind}-email`}
                text={<>{x.text} {sentOf(x.kind) > 0 && `${plural(sentOf(x.kind), 'email')} in the last 30 days.`}</>}>
                <Switch id={`so-welcome-${x.kind}-email`} checked={emails[x.key]} disabled={!data.ready || (!mail.ready && !emails[x.key])}
                  onChange={on => { setEmailProblem(''); setEmails(e => (e ? { ...e, [x.key]: on } : e)); }} checkedChildren="On" unCheckedChildren="Off" />
              </Row>
            ))}
          </div>
          <div className="oc-card-foot">
            {emailProblem ? <span className="oc-problem" role="alert">{emailProblem}</span> : <span className="oc-changed">{emailsDirty ? 'Changes not saved yet' : changed}</span>}
            <div className="oc-foot-actions">
              {emailsDirty && <Button onClick={() => { setEmails(saved); setEmailProblem(''); }}>Cancel</Button>}
              <Button type="primary" disabled={!emailsDirty || !data.ready || !mail.ready} loading={busy === 'emails'} onClick={saveEmails}>Save</Button>
            </div>
          </div>
        </section>
      )}

      {data.ready && (
        <section className="oc-card" aria-label="Vouchers already given">
          <div className="oc-rows">
            <Row title="Vouchers already given"
              text={stats.running > 0
                ? `${plural(stats.running, 'person can', 'people can')} still use a welcome voucher. Changing the settings above does not change theirs. End them only if they were given by mistake.`
                : 'Nobody holds a welcome voucher that can still be used.'}>
              <Button danger disabled={stats.running === 0} loading={busy === 'end'} onClick={endGiven}>End the vouchers given</Button>
            </Row>
          </div>
        </section>
      )}
    </div>
  );
}
