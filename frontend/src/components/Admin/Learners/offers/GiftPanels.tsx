// Gifts: the side panel to send one (days of a plan, reading and listening series, with
// what it will do before sending), and the side panel of one gift, person by person.
import { useEffect, useRef, useState } from 'react';
import { App, Button, Checkbox, Drawer, Input, InputNumber, Popconfirm, Radio, Select, Skeleton, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { call } from '../../../Org/orgModel';
import { OfferPeoplePicker, type PickedOfferPerson } from './OfferPeople';
import { EmailPreviewButton, OccasionField, occasionTitle } from './OccasionParts';
import {
  ALL_SERIES, AUDIENCE_LABEL, NO_OCCASION, PART_LABEL, PLAN_LABEL, SKIP_LABEL, fmtDate, occasionBody, occasionText, offerError, plural, seriesText,
  type GiftAudience, type GiftDetail, type GiftLine, type GiftPlan, type GiftPreview, type GiftScope, type Occasion, type OccasionChoice, type OffersSummary, type PlanTier, type SeriesCount,
} from './offersModel';
import { Field, PanelHead, Section } from './parts';

type ApiCall = (path: string, init?: RequestInit) => Promise<Response>;

interface Draft {
  occasion: OccasionChoice; name: string; message: string; days: number | null; audience: GiftAudience; people: PickedOfferPerson[];
  freePlan: GiftPlan; planDays: boolean; scope: GiftScope; ce: number | null; co: number | null; ee: number | null; eo: number | null; email: boolean;
}
const EMPTY: Draft = {
  occasion: NO_OCCASION, name: '', message: '', days: 3, audience: 'people', people: [],
  freePlan: 'premium', planDays: true, scope: 'both', ce: 0, co: 0, ee: 0, eo: 0, email: true,
};

const body = (d: Draft) => ({
  name: d.name.trim() || 'Gift',
  message: d.message.trim(),
  days: d.days,
  audience: d.audience,
  people: d.audience === 'people' ? d.people.map(p => p.value) : [],
  free_plan: d.freePlan,
  premium_scope: d.scope,
  plan_days: d.planDays,
  ce_series: d.ce || 0,
  co_series: d.co || 0,
  ee_credits: d.ee || 0,
  eo_credits: d.eo || 0,
  send_email: d.email,
  ...occasionBody(d.occasion),
});

type Received = { outcome: GiftLine['outcome']; tiers: PlanTier[]; reason: string | null; series: SeriesCount | null };
const daysText = (n: number) => plural(n, 'day');

/** What one person gets, with the last day of each part when it is known. */
function receivedLines(x: Received, days: number, planEnd: string | null, seriesEnd: string | null): string[] {
  if (x.outcome === 'skipped') return [SKIP_LABEL[x.reason || ''] || 'Not given'];
  if (x.outcome === 'pending') return ['Waiting'];
  const until = (d: string | null) => (d ? `, until ${fmtDate(d)}` : '');
  const out: string[] = [];
  if (x.tiers.length) {
    out.push((x.outcome === 'granted'
      ? `${daysText(days)} of ${x.tiers.map(t => PLAN_LABEL[t]).join(' + ')}`
      : `+${daysText(days)} on ${x.tiers.map(t => PART_LABEL[t]).join(' and ')}`) + until(planEnd));
  }
  if (x.series) {
    const s = seriesText(x.series);
    out.push(s[0].toUpperCase() + s.slice(1) + until(seriesEnd));
  }
  return out;
}

/** None, a number of series, or every one of them. */
function SeriesPick({ label, value, onChange, more }: { label: string; value: number | null; onChange: (v: number | null) => void; more: number }) {
  const mode = value === 0 ? 'none' : value === ALL_SERIES ? 'all' : 'some';
  return (
    <div className="so-series">
      <span>{label}</span>
      <Select value={mode} aria-label={`${label} series`} disabled={!more} style={{ width: 170 }}
        onChange={m => onChange(m === 'none' ? 0 : m === 'all' ? ALL_SERIES : Math.min(5, more))}
        options={[{ value: 'none', label: more ? 'None' : 'None to give yet' }, { value: 'some', label: 'A number of series' }, { value: 'all', label: 'Every series' }]} />
      {mode === 'some' && (
        <>
          <InputNumber min={1} max={more} value={value} onChange={onChange} style={{ width: 80 }} aria-label={`Number of ${label.toLowerCase()} series`} />
          <small>of {more}</small>
        </>
      )}
    </div>
  );
}

export function NewGiftDrawer({ open, onClose, onSent, apiCall, isMobile, there, occasions }: {
  open: boolean; onClose: () => void; onSent: (g: GiftDetail) => void; apiCall: ApiCall; isMobile: boolean;
  /** The reading and listening series there are to give; null: not available yet. */
  there: NonNullable<OffersSummary['series']> | null;
  /** The days a gift can be sent for; null: not available yet. */
  occasions: Occasion[] | null;
}) {
  const { message, modal } = App.useApp();
  const [d, setD] = useState<Draft>(EMPTY);
  const [preview, setPreview] = useState<GiftPreview | null>(null);
  const [previewing, setPreviewing] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const seq = useRef(0);
  useEffect(() => { if (open) { setD(EMPTY); setPreview(null); setError(''); } }, [open]);
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD(x => ({ ...x, [k]: v }));

  // The name follows the occasion until somebody writes one of their own.
  const pickOccasion = (v: OccasionChoice) => setD(x => {
    const titleOf = (key: string | null) => { const o = occasions?.find(i => i.key === key); return o && !o.custom ? occasionTitle(o, 'gift') : ''; };
    const own = x.name.trim() !== '' && x.name !== titleOf(x.occasion.occasion);
    return { ...x, occasion: v, name: own ? x.name : titleOf(v.occasion) };
  });

  // What the gift would do, worked out by the server each time a choice changes.
  const series: SeriesCount = { ce: d.ce || 0, co: d.co || 0 };
  const given = seriesText(series);
  const empty = d.freePlan === 'none' && !d.planDays && !given;
  const ready = !!d.days && d.days >= 1 && d.days <= 90 && (d.audience !== 'people' || d.people.length > 0) && !empty;
  // (the words of the email change nothing to the result: left out, so typing them does not ask again)
  const key = JSON.stringify({ ...body(d), name: 'Preview', message: '', send_email: true, ...occasionBody(NO_OCCASION) });
  useEffect(() => {
    if (!open || !ready) { setPreview(null); return; }
    const mine = ++seq.current;
    const t = window.setTimeout(async () => {
      setPreviewing(true);
      try {
        const out = await call<GiftPreview>(apiCall, '/admin/offers/gifts/preview', 'POST', JSON.parse(key));
        if (mine === seq.current) { setPreview(out); setError(''); }
      } catch (e) {
        if (mine === seq.current) { setPreview(null); setError(offerError(e)); }
      } finally {
        if (mine === seq.current) setPreviewing(false);
      }
    }, 350);
    return () => window.clearTimeout(t);
  }, [open, ready, key, apiCall]);

  const problem = (): string | null => {
    if (!d.name.trim()) return 'Give the gift a name: people see it in the email.';
    if (d.occasion.occasion === 'custom' && !d.occasion.greeting.trim()) return 'Write the greeting of the occasion: it is the title of the email.';
    if (!d.days || d.days < 1 || d.days > 90) return 'Choose between 1 and 90 days.';
    if (d.audience === 'people' && !d.people.length) return 'Choose at least one person.';
    if (empty) return 'Choose what the gift gives: a plan, days, or reading and listening series.';
    if (!preview || preview.counts.granted + preview.counts.extended === 0) return 'Nobody would receive anything with these choices.';
    return null;
  };

  const submit = () => {
    const p = problem();
    if (p) { setError(p); return; }
    setError('');
    const c = preview!.counts;
    modal.confirm({
      className: 'ol-modal',
      title: 'Send this gift?',
      content: (
        <div className="so-confirm">
          {d.freePlan !== 'none' && c.granted > c.only_series && <p>{plural(c.granted - c.only_series, 'free account receives', 'free accounts receive')} {daysText(d.days!)} of {PLAN_LABEL[d.freePlan]}.</p>}
          {c.extended > 0 && <p>{plural(c.extended, 'plan is', 'plans are')} extended by {daysText(d.days!)}.</p>}
          {c.series > 0 && <p>{plural(c.series, 'person receives', 'people receive')} {given} for {daysText(d.days!)}, starting now.</p>}
          {c.skipped > 0 && <p>{plural(c.skipped, 'person is', 'people are')} left out (see the list).</p>}
          <p>{!d.email ? 'Nobody is emailed.' : d.occasion.occasion ? `Each person receives the email of the occasion: ${occasionText({ occasion: d.occasion.occasion, occasion_greeting: d.occasion.greeting.trim() }, occasions)}.` : 'Each person receives the standard email.'} A plan given can be ended on the person’s page; series given can be closed there or in the gift.</p>
        </div>
      ),
      okText: 'Send the gift',
      onOk: async () => {
        setBusy(true);
        try {
          const out = await call<GiftDetail>(apiCall, '/admin/offers/gifts', 'POST', body(d));
          message.success('The gift is on its way');
          onSent(out);
        } catch (e) {
          setError(offerError(e));
        } finally {
          setBusy(false);
        }
      },
    });
  };

  const c = preview?.counts;
  return (
    <Drawer open={open} onClose={onClose} width={isMobile ? '100%' : 600} closable={false} title={null} rootClassName="ol-drawer so-drawer" destroyOnHidden
      footer={
        <div className="so-foot">
          {error ? <span className="so-foot-error" role="alert">{error}</span> : <span className="so-muted">{c ? `${plural(c.granted + c.extended, 'person receives', 'people receive')} the gift` : ''}</span>}
          <div className="so-foot-actions">
            <Button onClick={onClose}>Cancel</Button>
            <Button type="primary" loading={busy} onClick={submit}>Send the gift</Button>
          </div>
        </div>
      }>
      <PanelHead overline="Special offers" title="Send a gift" sub="Free access for free accounts, more days for those who have a plan, or exam series. Nothing is charged." onClose={onClose} />
      <div className="so-body">
        <Section title="The gift">
          <OccasionField id="so-g-occ" list={occasions} value={d.occasion} onChange={pickOccasion} />
          <Field label="Name" htmlFor="so-g-name" help={d.occasion.occasion ? 'Shown in the email, above what the person receives.' : 'The title of the email.'}>
            <Input id="so-g-name" value={d.name} maxLength={80} placeholder="A gift for the holidays" onChange={e => set('name', e.target.value)} />
          </Field>
          <Field label="Message (optional)" htmlFor="so-g-msg">
            <Input.TextArea id="so-g-msg" value={d.message} maxLength={1000} autoSize={{ minRows: 2, maxRows: 5 }} onChange={e => set('message', e.target.value)} />
          </Field>
          <Field label="Days">
            <InputNumber min={1} max={90} value={d.days} onChange={v => set('days', v)} addonAfter="days" style={{ width: 170 }} aria-label="Days" />
          </Field>
        </Section>

        <Section title="Who receives it">
          <Radio.Group className="so-radios" value={d.audience} onChange={e => set('audience', e.target.value)}
            options={(['people', 'free', 'paid', 'everyone'] as GiftAudience[]).map(a => ({ value: a, label: AUDIENCE_LABEL[a] }))} />
          {d.audience === 'people'
            ? <OfferPeoplePicker apiCall={apiCall} value={d.people} onChange={v => set('people', v)} />
            : <p className="so-help">Website learners only. School students are given days by name; company accounts are managed by their company.</p>}
        </Section>

        <Section title="What each person receives">
          <Field label="A free account gets">
            <Radio.Group className="so-radios" value={d.freePlan} onChange={e => set('freePlan', e.target.value)}
              options={[
                { value: 'premium', label: 'Premium: every course and the Exam Simulator' },
                { value: 'standard', label: 'Standard: every course, no exam' },
                { value: 'exam', label: 'Exam Simulator: every reading and listening series, no course' },
                ...(there ? [{ value: 'none', label: 'No plan: only the series chosen below' }] : []),
              ]} />
          </Field>
          {there && (
            <Field label="A person who already has a plan gets">
              <Radio.Group className="so-radios" value={d.planDays} onChange={e => set('planDays', e.target.value)}
                options={[
                  { value: true, label: 'More days on their plan' },
                  { value: false, label: 'No extra day: only the series chosen below (for Standard)' },
                ]} />
            </Field>
          )}
          {d.planDays && (
            <>
              <Field label="A Premium holder (courses and exam) gets the days on">
                <Radio.Group className="so-radios" value={d.scope} onChange={e => set('scope', e.target.value)}
                  options={[
                    { value: 'both', label: 'Both the courses and the exam' },
                    { value: 'courses', label: 'The courses only' },
                    { value: 'exam', label: 'The exam only' },
                  ]} />
              </Field>
              <p className="so-help">A Standard holder gets the days on the courses, an Exam Simulator holder on the exam. The days start when the current plan ends, so nothing is lost. A plan with no end date is left as it is.</p>
            </>
          )}
        </Section>

        <Section title="Exam: series and corrections">
          {there && (
            <Field label="Reading (CE) and listening (CO) series"
              help={`For free accounts without the Exam Simulator and for Standard holders. They open after the ${there.ce.free || there.co.free || 2} free ones, from today, for the days of the gift, with 3 attempts each. Exam Simulator and Premium holders already have every series.`}>
              <SeriesPick label="Reading" value={d.ce} onChange={v => set('ce', v)} more={there.ce.more} />
              <SeriesPick label="Listening" value={d.co} onChange={v => set('co', v)} more={there.co.more} />
            </Field>
          )}
          <Field label="Writing and speaking: extra AI corrections" help="Added only when the Exam Simulator is part of what the person receives. At 0, their email says that writing and speaking are not included.">
            <div className="so-inline">
              <InputNumber min={0} max={50} value={d.ee} onChange={v => set('ee', v)} addonBefore="Writing" style={{ width: 170 }} aria-label="Extra writing corrections" />
              <InputNumber min={0} max={50} value={d.eo} onChange={v => set('eo', v)} addonBefore="Speaking" style={{ width: 180 }} aria-label="Extra speaking corrections" />
            </div>
          </Field>
        </Section>

        <Section title="Email">
          <Checkbox checked={d.email} onChange={e => set('email', e.target.checked)}>Send each person an email that lists what is included and what is not</Checkbox>
          {d.email && <EmailPreviewButton apiCall={apiCall} isMobile={isMobile} body={() => ({ kind: 'gift', ...body(d), people: [] })} />}
        </Section>

        <Section title="Before you send" aside={previewing ? <span className="so-muted">Updating…</span> : undefined}>
          {!ready ? <p className="so-muted">{empty ? 'Choose a number of series, a plan or days.' : d.audience === 'people' ? 'Choose the people to see what each one receives.' : 'Choose the number of days.'}</p>
            : !c ? <Skeleton active paragraph={{ rows: 3 }} title={false} />
              : (
                <>
                  <table className="so-sum">
                    <tbody>
                      <tr><td>Free accounts</td><td>{c.by_plan.free}</td><td>{c.by_plan.free ? list(d.freePlan !== 'none' && `${daysText(d.days!)} of ${PLAN_LABEL[d.freePlan]}`, (d.freePlan === 'none' || d.freePlan === 'standard') && given) : ''}</td></tr>
                      {c.by_plan.trial > 0 && <tr><td>Free trial</td><td>{c.by_plan.trial}</td><td>{list(d.freePlan !== 'none' && `${daysText(d.days!)} of ${PLAN_LABEL[d.freePlan]}, ${d.freePlan === 'standard' ? 'after their trial' : 'from today, or after a trial that already opens the whole exam'}`, (d.freePlan === 'none' || d.freePlan === 'standard') && given)}</td></tr>}
                      <tr><td>Standard</td><td>{c.by_plan.standard}</td><td>{c.by_plan.standard ? list(d.planDays && `+${daysText(d.days!)} on the courses`, given) : ''}</td></tr>
                      <tr><td>Exam Simulator</td><td>{c.by_plan.exam}</td><td>{c.by_plan.exam ? list(d.planDays && `+${daysText(d.days!)} on the exam`) : ''}</td></tr>
                      <tr><td>Premium</td><td>{c.by_plan.premium}</td><td>{c.by_plan.premium ? list(d.planDays && `+${daysText(d.days!)} on ${d.scope === 'both' ? 'the courses and the exam' : d.scope === 'courses' ? 'the courses' : 'the exam'}`) : ''}</td></tr>
                      {c.skipped > 0 && <tr className="is-skip"><td>Left out</td><td>{c.skipped}</td><td>{Object.entries(c.skipped_by).map(([k, n]) => `${SKIP_LABEL[k] || k}: ${n}`).join(' · ')}</td></tr>}
                    </tbody>
                  </table>
                  {d.audience === 'people' && preview!.people.length > 0 && (
                    <ul className="so-people">
                      {preview!.people.map(p => (
                        <li key={p.id}>
                          <span className="so-person"><strong>{p.name}</strong><small>{PLAN_LABEL[p.plan]}</small></span>
                          <ReceivedCell x={p} days={d.days || 0} planEnd={p.until} seriesEnd={p.series?.until ?? null} />
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
        </Section>
      </div>
    </Drawer>
  );
}

/** The parts of a sentence that apply, or "nothing". */
const list = (...parts: (string | false | '')[]) => parts.filter(Boolean).join(', plus ') || 'Nothing';

function ReceivedCell({ x, days, planEnd, seriesEnd }: { x: Received; days: number; planEnd: string | null; seriesEnd: string | null }) {
  return (
    <span className={`so-got${x.outcome === 'skipped' ? ' so-muted' : ''}`}>
      {receivedLines(x, days, planEnd, seriesEnd).map(line => <span key={line}>{line}</span>)}
    </span>
  );
}

export function GiftDrawer({ id, onClose, apiCall, isMobile, occasions }: { id: number | null; onClose: () => void; apiCall: ApiCall; isMobile: boolean; occasions: Occasion[] | null }) {
  const [g, setG] = useState<GiftDetail | null>(null);
  const [error, setError] = useState('');
  const [closing, setClosing] = useState<number | null>(null);
  const { message } = App.useApp();
  useEffect(() => {
    setG(null); setError('');
    if (!id) return;
    let live = true;
    let timer: number | undefined;
    const load = () => call<GiftDetail>(apiCall, `/admin/offers/gifts/${id}`)
      .then(x => {
        if (!live) return;
        setG(x);
        // Still being handed out: the list follows it.
        if (x.status === 'sending') timer = window.setTimeout(() => void load(), 3000);
      })
      .catch(e => { if (live) setError(offerError(e)); });
    void load();
    return () => { live = false; window.clearTimeout(timer); };
  }, [id, apiCall]);

  // Ends, now, the series this gift opened for one person (the days of a plan are ended on their page).
  const closeSeries = async (x: GiftLine) => {
    setClosing(x.id);
    try {
      setG(await call<GiftDetail>(apiCall, `/admin/offers/gifts/${id}/people/${x.id}/end-series`, 'POST', {}));
      message.success(`${x.name}: the series are closed`);
    } catch (e) {
      message.error(offerError(e));
    } finally {
      setClosing(null);
    }
  };

  const columns: ColumnsType<GiftLine> = [
    { title: 'Person', key: 'p', render: (_, x) => <span className="so-person"><strong>{x.name}</strong><small>{x.email}</small></span> },
    {
      title: 'Received', key: 'o', render: (_, x) => (
        <>
          <ReceivedCell x={x} days={g?.days || 0} planEnd={x.ends_after} seriesEnd={x.series?.until ?? null} />
          {x.series?.ended_at && <span className="so-muted">Series closed {fmtDate(x.series.ended_at)}</span>}
          {x.series?.open && (
            <Popconfirm title={`Close ${x.name}’s series now?`} description="Their results stay saved. They are not emailed." okText="Close the series" onConfirm={() => void closeSeries(x)}>
              <Button type="link" size="small" className="so-close-series" loading={closing === x.id}>Close the series</Button>
            </Popconfirm>
          )}
        </>
      ),
    },
    { title: 'AI corrections', key: 'c', render: (_, x) => (x.ee_credits || x.eo_credits ? `${x.ee_credits} writing · ${x.eo_credits} speaking` : '') },
    { title: 'Email', key: 'e', render: (_, x) => (x.emailed_at ? fmtDate(x.emailed_at, true) : x.outcome === 'skipped' ? '' : g?.send_email ? 'Not sent' : 'Off') },
  ];

  return (
    <Drawer open={!!id} onClose={onClose} width={isMobile ? '100%' : 680} closable={false} title={null} rootClassName="ol-drawer so-drawer" destroyOnHidden>
      {error ? (
        <><PanelHead overline="Gift" title="Not available" onClose={onClose} /><div className="so-body"><p className="so-foot-error">{error}</p></div></>
      ) : !g ? (
        <div style={{ padding: 24 }}><Skeleton active paragraph={{ rows: 10 }} /></div>
      ) : (
        <>
          <PanelHead overline="Gift" title={g.name} sub={`${daysText(g.days)} · ${AUDIENCE_LABEL[g.audience]} · ${fmtDate(g.created_at, true)}${g.created_by_name ? ` by ${g.created_by_name}` : ''}`} onClose={onClose} />
          <div className="so-body">
            <Section title="Result">
              <dl className="so-kv">
                <dt>Status</dt><dd>{g.status === 'sending' ? `Being given (${g.pending} left)` : `Done ${fmtDate(g.finished_at, true)}`}</dd>
                <dt>New access opened</dt><dd>{g.granted}</dd>
                <dt>Plans extended</dt><dd>{g.extended}</dd>
                <dt>Left out</dt><dd>{g.skipped}</dd>
                <dt>Emails</dt><dd>{g.send_email ? `${g.emailed} sent` : 'Off'}</dd>
                {g.send_email && g.occasion && <><dt>Occasion</dt><dd>{occasionText(g, occasions)}</dd></>}
                <dt>Free accounts got</dt><dd>{g.free_plan === 'none' ? 'No plan' : PLAN_LABEL[g.free_plan]}</dd>
                <dt>Premium holders got</dt><dd>{!g.plan_days ? 'No extra days' : g.premium_scope === 'both' ? 'Days on the courses and the exam' : g.premium_scope === 'courses' ? 'Days on the courses only' : 'Days on the exam only'}</dd>
                {(g.ce_series > 0 || g.co_series > 0) && <><dt>Exam series</dt><dd className="so-first">{seriesText({ ce: g.ce_series, co: g.co_series })}</dd></>}
                {(g.ee_credits > 0 || g.eo_credits > 0) && <><dt>Extra AI corrections</dt><dd>{g.ee_credits} writing · {g.eo_credits} speaking</dd></>}
                {g.message && <><dt>Message</dt><dd className="so-pre">{g.message}</dd></>}
              </dl>
            </Section>
            <Section title={`People (${g.people_count})`}>
              <Table rowKey="id" size="small" columns={columns} dataSource={g.people} pagination={g.people.length > 15 ? { pageSize: 15, size: 'small' } : false} scroll={{ x: 620 }} />
            </Section>
          </div>
        </>
      )}
    </Drawer>
  );
}
