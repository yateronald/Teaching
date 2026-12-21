// Days offered: the side panel to give them (with what it will do, before sending),
// and the side panel of one gift, person by person.
import { useEffect, useRef, useState } from 'react';
import { App, Button, Checkbox, Drawer, Input, InputNumber, Radio, Skeleton, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { call } from '../../../Org/orgModel';
import { OfferPeoplePicker, type PickedOfferPerson } from './OfferPeople';
import {
  AUDIENCE_LABEL, PART_LABEL, PLAN_LABEL, SKIP_LABEL, fmtDate, offerError, plural,
  type GiftAudience, type GiftDetail, type GiftLine, type GiftPreview, type GiftScope, type PlanTier,
} from './offersModel';
import { Field, PanelHead, Section } from './parts';

type ApiCall = (path: string, init?: RequestInit) => Promise<Response>;

interface Draft {
  name: string; message: string; days: number | null; audience: GiftAudience; people: PickedOfferPerson[];
  freePlan: PlanTier; scope: GiftScope; ee: number | null; eo: number | null; email: boolean;
}
const EMPTY: Draft = { name: '', message: '', days: 3, audience: 'people', people: [], freePlan: 'premium', scope: 'both', ee: 0, eo: 0, email: true };

const body = (d: Draft) => ({
  name: d.name.trim() || 'Gift',
  message: d.message.trim(),
  days: d.days,
  audience: d.audience,
  people: d.audience === 'people' ? d.people.map(p => p.value) : [],
  free_plan: d.freePlan,
  premium_scope: d.scope,
  ee_credits: d.ee || 0,
  eo_credits: d.eo || 0,
  send_email: d.email,
});

const outcomeText = (x: { outcome: GiftLine['outcome']; tiers: PlanTier[]; reason: string | null }, days: number) => {
  if (x.outcome === 'skipped') return SKIP_LABEL[x.reason || ''] || 'Not given';
  if (x.outcome === 'pending') return 'Waiting';
  const what = x.tiers.map(t => PART_LABEL[t]).join(' + ');
  return x.outcome === 'granted' ? `${days} days of ${what}` : `+${days} days on ${what}`;
};

export function NewGiftDrawer({ open, onClose, onSent, apiCall, isMobile }: {
  open: boolean; onClose: () => void; onSent: (g: GiftDetail) => void; apiCall: ApiCall; isMobile: boolean;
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

  // What the gift would do, worked out by the server each time a choice changes.
  const ready = !!d.days && d.days >= 1 && d.days <= 90 && (d.audience !== 'people' || d.people.length > 0);
  // (name and message change nothing to the result: left out, so typing them does not ask again)
  const key = JSON.stringify({ ...body(d), name: 'Preview', message: '', send_email: true });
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
    if (!d.days || d.days < 1 || d.days > 90) return 'Choose between 1 and 90 days.';
    if (d.audience === 'people' && !d.people.length) return 'Choose at least one person.';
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
      title: `Give ${d.days} days?`,
      content: (
        <div className="so-confirm">
          {c.granted > 0 && <p>{plural(c.granted, 'free account receives', 'free accounts receive')} {d.days} days of {PLAN_LABEL[d.freePlan]}.</p>}
          {c.extended > 0 && <p>{plural(c.extended, 'plan is', 'plans are')} extended by {d.days} days.</p>}
          {c.skipped > 0 && <p>{plural(c.skipped, 'person is', 'people are')} left out (see the list).</p>}
          <p>{d.email ? 'Each person receives an email.' : 'Nobody is emailed.'} This cannot be undone from here: a plan given can be ended on the person’s page.</p>
        </div>
      ),
      okText: 'Give the days',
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
            <Button type="primary" loading={busy} onClick={submit}>Give the days</Button>
          </div>
        </div>
      }>
      <PanelHead overline="Special offers" title="Give days" sub="Free access for free accounts, more days for those who have a plan. Nothing is charged." onClose={onClose} />
      <div className="so-body">
        <Section title="The gift">
          <Field label="Name" htmlFor="so-g-name" help="The title of the email.">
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
                { value: 'standard', label: 'Standard: every course' },
                { value: 'exam', label: 'Exam Simulator only' },
              ]} />
          </Field>
          <Field label="A Premium holder (courses and exam) gets the days on">
            <Radio.Group className="so-radios" value={d.scope} onChange={e => set('scope', e.target.value)}
              options={[
                { value: 'both', label: 'Both the courses and the exam' },
                { value: 'courses', label: 'The courses only' },
                { value: 'exam', label: 'The exam only' },
              ]} />
          </Field>
          <p className="so-help">A Standard holder gets the days on Standard, an Exam Simulator holder on the exam. The days start when the current plan ends, so nothing is lost. A plan with no end date is left as it is.</p>
          <Field label="Extra AI corrections (when the exam is part of the gift)">
            <div className="so-inline">
              <InputNumber min={0} max={50} value={d.ee} onChange={v => set('ee', v)} addonBefore="Writing" style={{ width: 170 }} aria-label="Extra writing corrections" />
              <InputNumber min={0} max={50} value={d.eo} onChange={v => set('eo', v)} addonBefore="Speaking" style={{ width: 180 }} aria-label="Extra speaking corrections" />
            </div>
          </Field>
          <Checkbox checked={d.email} onChange={e => set('email', e.target.checked)}>Send each person an email telling them what they received</Checkbox>
        </Section>

        <Section title="Before you send" aside={previewing ? <span className="so-muted">Updating…</span> : undefined}>
          {!ready ? <p className="so-muted">{d.audience === 'people' ? 'Choose the people to see what each one receives.' : 'Choose the number of days.'}</p>
            : !c ? <Skeleton active paragraph={{ rows: 3 }} title={false} />
              : (
                <>
                  <table className="so-sum">
                    <tbody>
                      <tr><td>Free accounts</td><td>{c.by_plan.free}</td><td>{c.by_plan.free ? `${d.days} days of ${PLAN_LABEL[d.freePlan]}` : ''}</td></tr>
                      <tr><td>Standard</td><td>{c.by_plan.standard}</td><td>{c.by_plan.standard ? `+${d.days} days on the courses` : ''}</td></tr>
                      <tr><td>Exam Simulator</td><td>{c.by_plan.exam}</td><td>{c.by_plan.exam ? `+${d.days} days on the exam` : ''}</td></tr>
                      <tr><td>Premium</td><td>{c.by_plan.premium}</td><td>{c.by_plan.premium ? `+${d.days} days on ${d.scope === 'both' ? 'the courses and the exam' : d.scope === 'courses' ? 'the courses' : 'the exam'}` : ''}</td></tr>
                      {c.skipped > 0 && <tr className="is-skip"><td>Left out</td><td>{c.skipped}</td><td>{Object.entries(c.skipped_by).map(([k, n]) => `${SKIP_LABEL[k] || k}: ${n}`).join(' · ')}</td></tr>}
                    </tbody>
                  </table>
                  {d.audience === 'people' && preview!.people.length > 0 && (
                    <ul className="so-people">
                      {preview!.people.map(p => (
                        <li key={p.id}>
                          <span className="so-person"><strong>{p.name}</strong><small>{PLAN_LABEL[p.plan]}</small></span>
                          <span className={p.outcome === 'skipped' ? 'so-muted' : undefined}>
                            {outcomeText(p, d.days || 0)}{p.until ? `, until ${fmtDate(p.until)}` : ''}
                          </span>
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

export function GiftDrawer({ id, onClose, apiCall, isMobile }: { id: number | null; onClose: () => void; apiCall: ApiCall; isMobile: boolean }) {
  const [g, setG] = useState<GiftDetail | null>(null);
  const [error, setError] = useState('');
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

  const columns: ColumnsType<GiftLine> = [
    { title: 'Person', key: 'p', render: (_, x) => <span className="so-person"><strong>{x.name}</strong><small>{x.email}</small></span> },
    { title: 'Received', key: 'o', render: (_, x) => <span className={x.outcome === 'skipped' ? 'so-muted' : undefined}>{outcomeText(x, g?.days || 0)}</span> },
    { title: 'Until', key: 'u', render: (_, x) => (x.ends_after ? fmtDate(x.ends_after) : '') },
    { title: 'AI corrections', key: 'c', render: (_, x) => (x.ee_credits || x.eo_credits ? `${x.ee_credits} writing · ${x.eo_credits} speaking` : '') },
    { title: 'Email', key: 'e', render: (_, x) => (x.emailed_at ? fmtDate(x.emailed_at, true) : x.outcome === 'skipped' ? '' : g?.send_email ? 'Not sent' : 'Off') },
  ];

  return (
    <Drawer open={!!id} onClose={onClose} width={isMobile ? '100%' : 680} closable={false} title={null} rootClassName="ol-drawer so-drawer" destroyOnHidden>
      {error ? (
        <><PanelHead overline="Days offered" title="Not available" onClose={onClose} /><div className="so-body"><p className="so-foot-error">{error}</p></div></>
      ) : !g ? (
        <div style={{ padding: 24 }}><Skeleton active paragraph={{ rows: 10 }} /></div>
      ) : (
        <>
          <PanelHead overline="Days offered" title={g.name} sub={`${g.days} days · ${AUDIENCE_LABEL[g.audience]} · ${fmtDate(g.created_at, true)}${g.created_by_name ? ` by ${g.created_by_name}` : ''}`} onClose={onClose} />
          <div className="so-body">
            <Section title="Result">
              <dl className="so-kv">
                <dt>Status</dt><dd>{g.status === 'sending' ? `Being given (${g.pending} left)` : `Done ${fmtDate(g.finished_at, true)}`}</dd>
                <dt>Free access given</dt><dd>{g.granted}</dd>
                <dt>Plans extended</dt><dd>{g.extended}</dd>
                <dt>Left out</dt><dd>{g.skipped}</dd>
                <dt>Emails</dt><dd>{g.send_email ? `${g.emailed} sent` : 'Off'}</dd>
                <dt>Free accounts got</dt><dd>{PLAN_LABEL[g.free_plan]}</dd>
                <dt>Premium holders got</dt><dd>{g.premium_scope === 'both' ? 'Courses and exam' : g.premium_scope === 'courses' ? 'Courses only' : 'Exam only'}</dd>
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
