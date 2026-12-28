// Vouchers: the side panel to make one, and the side panel of one voucher
// (its figures, its people, its payments; pause, end, edit, email again).
import { useEffect, useMemo, useState } from 'react';
import { App, Button, Checkbox, DatePicker, Drawer, Input, InputNumber, Popconfirm, Radio, Skeleton, Table, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { CopyOutlined, DeleteOutlined, EditOutlined, MailOutlined, PauseCircleOutlined, PlayCircleOutlined, StopOutlined, UserAddOutlined } from '@ant-design/icons';
import dayjs, { type Dayjs } from 'dayjs';
import { call } from '../../../Org/orgModel';
import { OfferPeoplePicker, type PickedOfferPerson } from './OfferPeople';
import { Field, PanelHead, Section, StateLabel } from './parts';
import { EmailPreviewButton, OccasionField, occasionTitle } from './OccasionParts';
import { VoucherGroupField } from './VoucherGroup';
import {
  EMPTY_GROUP, NO_OCCASION, discountText, fmtDate, groupBody, groupProblem, groupReceives, groupText, leftOutText, money, occasionBody, occasionText, offerError, plansText, plural, voucherPlans,
  type GroupCount, type GroupDraft, type Occasion, type OccasionChoice, type OfferPlan, type Voucher, type VoucherDetail,
} from './offersModel';

type ApiCall = (path: string, init?: RequestInit) => Promise<Response>;

const copy = async (text: string, done: (ok: boolean) => void) => {
  try { await navigator.clipboard.writeText(text); done(true); } catch { done(false); }
};

// ═══ New voucher ═══
interface Draft {
  occasion: OccasionChoice; name: string; message: string;
  type: 'percent' | 'fixed'; percent: number | null; amount: number | null;
  plansMode: 'all' | 'some'; plans: string[];
  /** group: the server finds the people of a group, and keeps them as the voucher's people. */
  audience: 'everyone' | 'people' | 'group'; people: PickedOfferPerson[]; group: GroupDraft; email: boolean;
  /** One offer at a time: people whose welcome voucher is still running are left out. */
  skipWelcome: boolean;
  codeMode: 'auto' | 'own'; code: string;
  start: Dayjs | null; end: Dayjs | null; maxUses: number | null; perPerson: number;
}
const EMPTY: Draft = {
  occasion: NO_OCCASION, name: '', message: '', type: 'percent', percent: 20, amount: null, plansMode: 'all', plans: [],
  audience: 'everyone', people: [], group: EMPTY_GROUP, email: true, skipWelcome: true, codeMode: 'auto', code: '',
  start: null, end: null, maxUses: null, perPerson: 1,
};

export function NewVoucherDrawer({ open, onClose, onCreated, apiCall, plans, isMobile, occasions, groups, welcomeRunning = 0 }: {
  open: boolean; onClose: () => void; onCreated: (v: VoucherDetail) => void; apiCall: ApiCall; plans: OfferPlan[]; isMobile: boolean;
  /** The days a voucher can be sent for; null: not available yet. */
  occasions: Occasion[] | null;
  /** A voucher can be given to a group of learners (false until the database update 059 has been run). */
  groups: boolean;
  /** How many learners have a welcome voucher still running (they are left out unless asked otherwise). */
  welcomeRunning?: number;
}) {
  const { message, modal } = App.useApp();
  const [d, setD] = useState<Draft>(EMPTY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  // How many learners the group holds, as it is described now (null while it is counted).
  const [groupCount, setGroupCount] = useState<GroupCount | null>(null);
  useEffect(() => { if (open) { setD(EMPTY); setError(''); setGroupCount(null); } }, [open]);
  // Sent to named people or to a group: the email exists. A code for anyone is not emailed.
  const emailed = d.audience !== 'everyone';
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD(x => ({ ...x, [k]: v }));
  const sellable = voucherPlans(plans);

  // The name follows the occasion until somebody writes one of their own.
  const pickOccasion = (v: OccasionChoice) => setD(x => {
    const titleOf = (key: string | null) => { const o = occasions?.find(i => i.key === key); return o && !o.custom ? occasionTitle(o, 'offer') : ''; };
    const own = x.name.trim() !== '' && x.name !== titleOf(x.occasion.occasion);
    return { ...x, occasion: v, name: own ? x.name : titleOf(v.occasion) };
  });
  const body = () => ({
    name: d.name.trim(),
    message: d.message.trim(),
    discount_type: d.type,
    ...(d.type === 'percent' ? { percent_off: d.percent } : { amount_off: Math.round((d.amount || 0) * 100) }),
    plan_codes: d.plansMode === 'some' ? d.plans : null,
    audience: d.audience,
    people: d.audience === 'people' ? d.people.map(x => x.value) : [],
    ...(d.audience === 'group' ? { group: groupBody(d.group) } : {}),
    ...(d.audience !== 'everyone' ? { skip_welcome: d.skipWelcome } : {}),
    send_email: d.email,
    code: d.codeMode === 'own' ? d.code : null,
    starts_at: d.start ? d.start.toISOString() : null,
    ends_at: d.end ? d.end.toISOString() : null,
    max_uses: d.maxUses,
    per_person: d.perPerson,
    ...occasionBody(emailed ? d.occasion : NO_OCCASION),
  });

  const example = useMemo(() => {
    const p = d.plansMode === 'some' ? sellable.filter(x => d.plans.includes(x.code)) : sellable;
    return p.slice(0, 4).map(x => {
      const off = d.type === 'percent' ? Math.round(x.amount * (d.percent || 0) / 100) : Math.round((d.amount || 0) * 100);
      const after = Math.max(0, x.amount - Math.min(off, x.amount));
      return { code: x.code, name: x.name.en, before: x.amount, after, currency: x.currency, tooLow: after < 100 };
    });
  }, [d.plansMode, d.plans, d.type, d.percent, d.amount, sellable]);

  const problem = (): string | null => {
    if (!d.name.trim()) return 'Give the offer a name.';
    if (emailed && d.occasion.occasion === 'custom' && !d.occasion.greeting.trim()) return 'Write the greeting of the occasion: it is the title of the email.';
    if (d.type === 'percent' && !(d.percent && d.percent >= 1 && d.percent <= 95)) return 'The percentage must be between 1 and 95.';
    if (d.type === 'fixed' && !(d.amount && d.amount >= 1)) return 'The amount must be at least US$1.';
    if (d.plansMode === 'some' && !d.plans.length) return 'Choose at least one plan.';
    if (d.audience === 'people' && !d.people.length) return 'Choose at least one person.';
    if (d.audience === 'group') { const g = groupProblem(d.group, groupCount); if (g) return g; }
    if (d.codeMode === 'own' && !/^[A-Z0-9][A-Z0-9-]{3,23}$/.test(d.code)) return 'A code has 4 to 24 letters, digits or dashes.';
    if (d.end && d.end.isBefore(dayjs())) return 'The end is already past.';
    if (d.end && d.start && !d.end.isAfter(d.start)) return 'The end must come after the start.';
    return null;
  };

  const submit = () => {
    const p = problem();
    if (p) { setError(p); return; }
    setError('');
    const inGroup = d.audience === 'group' && groupCount ? groupCount : null;
    const receive = inGroup ? groupReceives(inGroup) : 0;
    const held = inGroup?.welcome ?? 0;
    const who = inGroup ? (receive === inGroup.total ? `the ${plural(inGroup.total, 'learner')} of this group` : `${plural(receive, 'learner')} of this group`)
      : d.audience === 'people' ? plural(d.people.length, 'chosen person', 'chosen people') : 'anyone with the code';
    const occasionWords = d.occasion.occasion ? `, with the email of the occasion: ${occasionText({ occasion: d.occasion.occasion, occasion_greeting: d.occasion.greeting.trim() }, occasions)}` : '';
    modal.confirm({
      className: 'ol-modal',
      title: 'Create this voucher?',
      content: (
        <div className="so-confirm">
          <p><strong>{d.type === 'percent' ? `${d.percent}% off` : `${money(Math.round((d.amount || 0) * 100))} off`}</strong> {d.plansMode === 'all' ? 'every one-time plan' : plansText(d.plans, plans)}, for {who}.</p>
          {d.audience === 'people' && d.email && <p>Each of them receives the code by email now{d.occasion.occasion ? `, with the email of the occasion: ${occasionText({ occasion: d.occasion.occasion, occasion_greeting: d.occasion.greeting.trim() }, occasions)}` : ''}.</p>}
          {inGroup && <p>Group: {groupText(groupBody(d.group))}. It is the learners in it now: someone who joins it later is not added.</p>}
          {inGroup && held > 0 && (d.skipWelcome
            ? <p>{plural(held, 'member still has', 'members still have')} a welcome voucher running and {held === 1 ? 'is' : 'are'} left out.</p>
            : <p>{plural(held, 'member still has', 'members still have')} a welcome voucher running and {held === 1 ? 'receives' : 'receive'} this one as well.</p>)}
          {d.audience === 'people' && welcomeRunning > 0 && d.skipWelcome && <p>Anyone among them whose welcome voucher is still running is left out: you are told who.</p>}
          {d.audience !== 'everyone' && <p>They also see the offer at the top of their pages, until they use it or it ends.</p>}
          {inGroup && d.email && <p>{inGroup.emailable === receive ? 'Each of them receives' : `${plural(inGroup.emailable, 'of them receives', 'of them receive')}`} the code by email now{occasionWords}.{inGroup.emailable > 100 ? ' The emails leave one after the other, over a few minutes, and count in the emails the school can send today.' : ''}</p>}
          {inGroup && !d.email && <p>Nobody is emailed.</p>}
          {d.audience === 'everyone' && <p>Nobody is emailed: share the code yourself.</p>}
        </div>
      ),
      okText: 'Create voucher',
      onOk: async () => {
        setBusy(true);
        try {
          const out = await call<VoucherDetail>(apiCall, '/admin/offers/vouchers', 'POST', body());
          message.success(`Voucher ${out.code} created`);
          const left = leftOutText(out.left_out);
          if (left) message.info(left, 10);
          onCreated(out);
        } catch (e) {
          setError(offerError(e));
        } finally {
          setBusy(false);
        }
      },
    });
  };

  return (
    <Drawer open={open} onClose={onClose} width={isMobile ? '100%' : 560} closable={false} title={null} rootClassName="ol-drawer so-drawer" destroyOnHidden
      footer={
        <div className="so-foot">
          {error ? <span className="so-foot-error" role="alert">{error}</span> : <span />}
          <div className="so-foot-actions">
            <Button onClick={onClose}>Cancel</Button>
            <Button type="primary" loading={busy} onClick={submit}>Create voucher</Button>
          </div>
        </div>
      }>
      <PanelHead overline="Special offers" title="New voucher" sub="A code that lowers the price of one payment. The server works the price out; nobody can change it on the page." onClose={onClose} />
      <div className="so-body">
        <Section title="The offer">
          <OccasionField id="so-v-occ" list={occasions} value={d.occasion} onChange={pickOccasion}
            note={!emailed && d.occasion.occasion ? 'The occasion is for the email. A code for anyone is not emailed: under “Who can use it”, choose the people or the group to send it to.' : undefined} />
          <Field label="Name" htmlFor="so-v-name" help="People see it in the email, on the plans page and on the payment page.">
            <Input id="so-v-name" value={d.name} maxLength={80} placeholder="End of year offer" onChange={e => set('name', e.target.value)} />
          </Field>
          <Field label="Message (optional)" htmlFor="so-v-msg" help="Added to the email, in your own words.">
            <Input.TextArea id="so-v-msg" value={d.message} maxLength={1000} autoSize={{ minRows: 2, maxRows: 5 }} onChange={e => set('message', e.target.value)} />
          </Field>
        </Section>

        <Section title="Discount">
          <Radio.Group value={d.type} onChange={e => set('type', e.target.value)} optionType="button" buttonStyle="solid"
            options={[{ value: 'percent', label: 'Percentage' }, { value: 'fixed', label: 'Amount in US$' }]} />
          <div className="so-inline">
            {d.type === 'percent'
              ? <InputNumber min={1} max={95} value={d.percent} onChange={v => set('percent', v)} addonAfter="%" style={{ width: 160 }} aria-label="Percentage off" />
              : <InputNumber min={1} max={1000} step={1} precision={2} value={d.amount} onChange={v => set('amount', v)} addonBefore="US$" style={{ width: 180 }} aria-label="Amount off" />}
          </div>
        </Section>

        <Section title="Plans">
          <Radio.Group value={d.plansMode} onChange={e => set('plansMode', e.target.value)}
            options={[{ value: 'all', label: 'Every one-time plan' }, { value: 'some', label: 'Chosen plans only' }]} />
          {d.plansMode === 'some' && (
            <Checkbox.Group className="so-plan-list" value={d.plans} onChange={v => set('plans', v as string[])}
              options={sellable.map(p => ({ value: p.code, label: <span className="so-plan-opt"><span>{p.name.en}</span><small>{money(p.amount, p.currency)}</small></span> }))} />
          )}
          {example.length > 0 && (
            <table className="so-example" aria-label="Prices with this voucher">
              <tbody>
                {example.map(x => (
                  <tr key={x.code} className={x.tooLow ? 'is-low' : undefined}>
                    <td>{x.name}</td>
                    <td><s>{money(x.before, x.currency)}</s></td>
                    <td><strong>{x.tooLow ? 'Not allowed' : money(x.after, x.currency)}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <p className="so-help">Plans that renew automatically keep their price: a code only applies to one-time payments. A price never goes under US$1.</p>
        </Section>

        <Section title="Who can use it">
          <Radio.Group value={d.audience} onChange={e => set('audience', e.target.value)}
            options={[
              { value: 'everyone', label: 'Anyone who has the code' },
              { value: 'people', label: 'Chosen people only' },
              ...(groups ? [{ value: 'group', label: 'A group of learners' }] : []),
            ]} />
          {d.audience === 'group' && (
            <>
              <VoucherGroupField apiCall={apiCall} value={d.group} onChange={v => set('group', v)} onCount={setGroupCount} skipWelcome={d.skipWelcome} />
              {welcomeRunning > 0 && <Checkbox checked={d.skipWelcome} onChange={e => set('skipWelcome', e.target.checked)}>Leave out learners whose welcome voucher is still running</Checkbox>}
              <Checkbox checked={d.email} onChange={e => set('email', e.target.checked)}>Email the code to them now</Checkbox>
              <EmailPreviewButton apiCall={apiCall} isMobile={isMobile} body={() => ({ kind: 'voucher', ...body() })} />
              <p className="so-help">Website learners only: school students are chosen by name, and company accounts are managed by their company. The group is the learners in it when the voucher is created; you can add or remove people afterwards. Only these accounts can use the code, signed in.</p>
            </>
          )}
          {d.audience === 'people' && (
            <>
              <OfferPeoplePicker apiCall={apiCall} value={d.people} onChange={v => set('people', v)} welcomeNote />
              {welcomeRunning > 0 && <Checkbox checked={d.skipWelcome} onChange={e => set('skipWelcome', e.target.checked)}>Leave out people whose welcome voucher is still running</Checkbox>}
              <Checkbox checked={d.email} onChange={e => set('email', e.target.checked)}>Email the code to them now</Checkbox>
              <EmailPreviewButton apiCall={apiCall} isMobile={isMobile} body={() => ({ kind: 'voucher', ...body(), people: [] })} />
              <p className="so-help">Only these accounts can use the code, signed in. With Polar, the discount has no code of its own on Polar: it is added by our server to the payments of these people only.</p>
            </>
          )}
        </Section>

        <Section title="Code">
          <Radio.Group value={d.codeMode} onChange={e => set('codeMode', e.target.value)}
            options={[{ value: 'auto', label: 'Make a code for me' }, { value: 'own', label: 'Choose the code' }]} />
          {d.codeMode === 'own' && (
            <Input className="so-code-input" value={d.code} maxLength={24} placeholder="NEWYEAR25" aria-label="Code"
              onChange={e => set('code', e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, ''))} />
          )}
          {d.codeMode === 'auto' && <p className="so-help">8 random letters and digits, hard to guess (for example K7QP-M2XD).</p>}
        </Section>

        <Section title="Dates and limits">
          <div className="so-grid">
            <Field label="Starts">
              <DatePicker showTime={{ format: 'HH:mm' }} format="D MMM YYYY, HH:mm" value={d.start} onChange={v => set('start', v)} placeholder="Now" style={{ width: '100%' }} />
            </Field>
            <Field label="Ends (optional)">
              <DatePicker showTime={{ format: 'HH:mm' }} format="D MMM YYYY, HH:mm" value={d.end} onChange={v => set('end', v)} placeholder="No end date" style={{ width: '100%' }}
                disabledDate={x => x.isBefore(dayjs().startOf('day'))} />
            </Field>
            <Field label="Uses in all (optional)">
              <InputNumber min={1} max={1000000} value={d.maxUses} onChange={v => set('maxUses', v)} placeholder="No limit" style={{ width: '100%' }} />
            </Field>
            <Field label="Uses per person">
              <InputNumber min={1} max={20} value={d.perPerson} onChange={v => set('perPerson', v || 1)} style={{ width: '100%' }} />
            </Field>
          </div>
        </Section>
      </div>
    </Drawer>
  );
}

// ═══ One voucher ═══
const USE_STATUS: Record<VoucherDetail['uses'][number]['status'], string> = { used: 'Paid', reserved: 'Payment open', released: 'Not paid' };

export function VoucherDrawer({ id, onClose, onChanged, apiCall, plans, isMobile, occasions, welcomeRunning = 0 }: {
  id: number | null; onClose: () => void; onChanged: () => void; apiCall: ApiCall; plans: OfferPlan[]; isMobile: boolean; occasions: Occasion[] | null;
  /** How many learners have a welcome voucher still running (they are left out unless asked otherwise). */
  welcomeRunning?: number;
}) {
  const { message, modal } = App.useApp();
  const [v, setV] = useState<VoucherDetail | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState(false);
  const [adding, setAdding] = useState<PickedOfferPerson[]>([]);
  const [skipWelcome, setSkipWelcome] = useState(true);

  useEffect(() => {
    setV(null); setError(''); setEditing(false); setAdding([]); setSkipWelcome(true);
    if (!id) return;
    let live = true;
    call<VoucherDetail>(apiCall, `/admin/offers/vouchers/${id}`)
      .then(x => { if (live) setV(x); })
      .catch(e => { if (live) setError(offerError(e)); });
    return () => { live = false; };
  }, [id, apiCall]);

  const act = async (fn: () => Promise<VoucherDetail | null>, done?: string) => {
    setBusy(true);
    try {
      const out = await fn();
      if (out) setV(out);
      if (done) message.success(done);
      onChanged();
    } catch (e) {
      message.error(offerError(e));
    } finally {
      setBusy(false);
    }
  };
  // People added afterwards: the same rule as at the creation, and who was left out is said.
  const addPeople = async () => {
    if (!v || !adding.length) return;
    setBusy(true);
    try {
      const out = await call<VoucherDetail>(apiCall, `/admin/offers/vouchers/${v.id}/people`, 'POST', { people: adding.map(a => a.value), send_email: true, skip_welcome: skipWelcome });
      const left = out.left_out?.count ?? 0;
      setV(out);
      setAdding([]);
      message.success(`${plural(adding.length - left, 'person', 'people')} added and emailed`);
      const text = leftOutText(out.left_out);
      if (text) message.info(text, 10);
      onChanged();
    } catch (e) {
      message.error(offerError(e));
    } finally {
      setBusy(false);
    }
  };
  const patch = (body: Record<string, unknown>, done: string) => act(() => call<VoucherDetail>(apiCall, `/admin/offers/vouchers/${v!.id}`, 'PATCH', body), done);

  const end = () => modal.confirm({
    className: 'ol-modal',
    title: `End ${v!.code}?`,
    content: 'Nobody can use the code any more, and its discount ends on Polar too. Payments already made keep their price. This cannot be undone.',
    okText: 'End the voucher',
    okButtonProps: { danger: true },
    onOk: () => patch({ status: 'ended' }, 'Voucher ended'),
  });

  const useColumns: ColumnsType<VoucherDetail['uses'][number]> = [
    { title: 'Person', key: 'p', render: (_, x) => <span className="so-person"><strong>{x.name}</strong><small>{x.email}</small></span> },
    { title: 'Plan', key: 'o', render: (_, x) => plans.find(p => p.code === x.offer)?.name.en || x.offer || '—' },
    { title: 'Price', key: 'a', render: (_, x) => <span className="so-price"><s>{money(x.amount_before)}</s> {money(x.amount_after)}</span> },
    {
      title: 'Payment', key: 's', render: (_, x) => (
        <span className={`so-use is-${x.status}`}>{USE_STATUS[x.status]}{x.over_limit && <Tooltip title="Paid while the limit was already reached (two payment pages left open at once). The plan was given: the person paid."><em> · over the limit</em></Tooltip>}</span>
      ),
    },
    { title: 'Date', key: 'd', render: (_, x) => fmtDate(x.used_at || x.created_at, true) },
  ];

  // Everyone who can be written to has been: the people of a group who stopped these emails are not waited for.
  const toldAll = !!v && v.emailed + (v.no_email ?? 0) >= v.people;

  return (
    <Drawer open={!!id} onClose={onClose} width={isMobile ? '100%' : 620} closable={false} title={null} rootClassName="ol-drawer so-drawer" destroyOnHidden>
      {error ? (
        <><PanelHead overline="Voucher" title="Not available" onClose={onClose} /><div className="so-body"><p className="so-foot-error">{error}</p></div></>
      ) : !v ? (
        <div style={{ padding: 24 }}><Skeleton active paragraph={{ rows: 10 }} /></div>
      ) : (
        <>
          <PanelHead
            overline="Voucher"
            title={<span className="so-code-title">{v.code}
              <Tooltip title="Copy the code"><button type="button" className="so-icon-btn" aria-label="Copy the code"
                onClick={() => void copy(v.code, ok => (ok ? message.success('Code copied') : message.error('Clipboard unavailable')))}><CopyOutlined /></button></Tooltip>
            </span>}
            sub={<>{v.name} · <StateLabel state={v.state} /></>}
            onClose={onClose}
          />
          <div className="so-body">
            {v.state !== 'ended' && (
              <div className="so-actions">
                {v.status === 'paused'
                  ? <Button icon={<PlayCircleOutlined />} loading={busy} onClick={() => void patch({ status: 'active' }, 'Voucher active again')}>Resume</Button>
                  : <Button icon={<PauseCircleOutlined />} loading={busy} onClick={() => void patch({ status: 'paused' }, 'Voucher paused')}>Pause</Button>}
                <Button icon={<EditOutlined />} onClick={() => setEditing(x => !x)}>{editing ? 'Close editing' : 'Edit'}</Button>
                {v.audience === 'people' && (
                  <Button icon={<MailOutlined />} loading={busy} onClick={() => void act(async () => {
                    await call(apiCall, `/admin/offers/vouchers/${v.id}/email`, 'POST', { resend: toldAll });
                    return null;
                  }, toldAll ? 'The email is going out again to everyone' : 'The email is going out to the people not told yet')}>
                    {toldAll ? 'Email everyone again' : 'Email the others'}
                  </Button>
                )}
                <Button danger icon={<StopOutlined />} onClick={end}>End</Button>
              </div>
            )}

            {editing && <VoucherEdit v={v} plans={plans} busy={busy} occasions={occasions} apiCall={apiCall} isMobile={isMobile} onSave={body => void patch(body, 'Changes saved').then(() => setEditing(false))} />}

            <Section title="Offer">
              <dl className="so-kv">
                <dt>Discount</dt><dd><strong>{discountText(v)}</strong></dd>
                <dt>Plans</dt><dd>{plansText(v.plan_codes, plans)}</dd>
                <dt>For</dt><dd>{v.audience !== 'people' ? 'Anyone who has the code' : v.group ? plural(v.people, 'person', 'people') : plural(v.people, 'chosen person', 'chosen people')}</dd>
                {v.group && <><dt>Group</dt><dd>{groupText(v.group)}{v.group.people ? ` · ${plural(v.group.people, 'learner')} when it was made${v.group.at ? `, ${fmtDate(v.group.at)}` : ''}` : ''}{v.group.left_out ? ` · ${plural(v.group.left_out, 'member')} left out (welcome voucher still running)` : ''}</dd></>}
                <dt>Valid</dt><dd>{fmtDate(v.starts_at, true)} – {v.ends_at ? fmtDate(v.ends_at, true) : 'no end date'}</dd>
                <dt>Uses</dt><dd>{v.used}{v.max_uses ? ` of ${v.max_uses}` : ''} paid{v.held ? `, ${v.held} payment page${v.held > 1 ? 's' : ''} open` : ''} · {v.per_person} per person</dd>
                <dt>Discount given</dt><dd>{money(v.discount_total)}</dd>
                {v.audience === 'people' && occasions && <><dt>Email</dt><dd>{occasionText(v, occasions)}</dd></>}
                {v.message && <><dt>Message</dt><dd className="so-pre">{v.message}</dd></>}
                <dt>Made</dt><dd>{fmtDate(v.created_at, true)}{v.created_by_name ? ` by ${v.created_by_name}` : ''}</dd>
              </dl>
              {v.over_limit > 0 && <p className="so-help">{plural(v.over_limit, 'payment was', 'payments were')} confirmed over the limit: two payment pages were left open at the same time and both were paid.</p>}
            </Section>

            {v.polar && (
              <Section title="On Polar">
                <p className="so-line">
                  <span className={`so-state is-${v.polar.state === 'ready' ? 'active' : v.polar.state === 'error' ? 'ended' : 'scheduled'}`}><i aria-hidden />
                    {v.polar.state === 'ready' ? 'Discount ready' : v.polar.state === 'error' ? 'Not up to date' : 'Made at the first payment'}</span>
                </p>
                <p className="so-help">{v.polar.state === 'error' ? v.polar.error : 'The discount has no code on Polar: nobody can type it there. Our server adds it to the payments it opens with this voucher, for the accounts allowed to use it.'}</p>
              </Section>
            )}

            {v.audience === 'people' && (
              <Section title={`People (${v.people})`} aside={<span className="so-muted">{v.emailed} emailed{v.no_email ? ` · ${v.no_email} get no email` : ''}</span>}>
                {v.state !== 'ended' && (
                  <div className="so-add">
                    <OfferPeoplePicker apiCall={apiCall} value={adding} onChange={setAdding} exclude={v.recipients.map(r => r.id)} placeholder="Add people" welcomeNote />
                    <Button type="primary" icon={<UserAddOutlined />} disabled={!adding.length} loading={busy} onClick={() => void addPeople()}>
                      Add and email
                    </Button>
                  </div>
                )}
                {v.state !== 'ended' && welcomeRunning > 0 && adding.length > 0 && (
                  <Checkbox checked={skipWelcome} onChange={e => setSkipWelcome(e.target.checked)}>Leave out people whose welcome voucher is still running</Checkbox>
                )}
                <ul className="so-people">
                  {v.recipients.map(r => (
                    <li key={r.id}>
                      <span className="so-person"><strong>{r.name}</strong><small>{r.email}</small></span>
                      <span className="so-muted">{r.used ? `Used ${r.used}×` : r.emailed_at ? `Emailed ${fmtDate(r.emailed_at)}` : r.no_email ? <Tooltip title="This learner stopped these emails, or their address cannot be written to. They find the code on their plans page.">Gets no email</Tooltip> : 'Not emailed yet'}</span>
                      {v.state !== 'ended' && (
                        <Popconfirm title="Take this person off the list?" description="They can no longer use the code." okText="Remove" okButtonProps={{ danger: true }}
                          onConfirm={() => act(() => call<VoucherDetail>(apiCall, `/admin/offers/vouchers/${v.id}/people/${r.id}`, 'DELETE'), 'Removed from the list')}>
                          <button type="button" className="so-icon-btn" aria-label={`Remove ${r.name}`}><DeleteOutlined /></button>
                        </Popconfirm>
                      )}
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            <Section title={`Payments (${v.uses.length})`}>
              {v.uses.length === 0
                ? <p className="so-muted">No payment with this code yet.</p>
                : <Table rowKey="id" size="small" columns={useColumns} dataSource={v.uses} pagination={v.uses.length > 10 ? { pageSize: 10, size: 'small' } : false} scroll={{ x: 560 }} />}
            </Section>
          </div>
        </>
      )}
    </Drawer>
  );
}

function VoucherEdit({ v, plans, busy, onSave, occasions, apiCall, isMobile }: {
  v: Voucher; plans: OfferPlan[]; busy: boolean; onSave: (body: Record<string, unknown>) => void; occasions: Occasion[] | null; apiCall: ApiCall; isMobile: boolean;
}) {
  const [name, setName] = useState(v.name);
  const [msg, setMsg] = useState(v.message);
  const [end, setEnd] = useState<Dayjs | null>(v.ends_at ? dayjs(v.ends_at) : null);
  const [maxUses, setMaxUses] = useState<number | null>(v.max_uses);
  const [perPerson, setPerPerson] = useState(v.per_person);
  const [some, setSome] = useState(!!v.plan_codes);
  const [codes, setCodes] = useState<string[]>(v.plan_codes || []);
  const [occasion, setOccasion] = useState<OccasionChoice>({ occasion: v.occasion, greeting: v.occasion_greeting || '' });
  const emailed = v.audience === 'people';
  const noGreeting = emailed && occasion.occasion === 'custom' && !occasion.greeting.trim();
  const sellable = voucherPlans(plans);
  const words = { name: name.trim(), message: msg.trim(), ends_at: end ? end.toISOString() : null, per_person: perPerson, plan_codes: some ? codes : null };
  return (
    <Section title="Edit">
      <Field label="Name"><Input value={name} maxLength={80} onChange={e => setName(e.target.value)} /></Field>
      <Field label="Message"><Input.TextArea value={msg} maxLength={1000} autoSize={{ minRows: 2, maxRows: 5 }} onChange={e => setMsg(e.target.value)} /></Field>
      <div className="so-grid">
        <Field label="Ends">
          <DatePicker showTime={{ format: 'HH:mm' }} format="D MMM YYYY, HH:mm" value={end} onChange={setEnd} placeholder="No end date" style={{ width: '100%' }} />
        </Field>
        <Field label="Uses in all"><InputNumber min={1} max={1000000} value={maxUses} onChange={setMaxUses} placeholder="No limit" style={{ width: '100%' }} /></Field>
        <Field label="Uses per person"><InputNumber min={1} max={20} value={perPerson} onChange={x => setPerPerson(x || 1)} style={{ width: '100%' }} /></Field>
      </div>
      <Radio.Group value={some ? 'some' : 'all'} onChange={e => setSome(e.target.value === 'some')}
        options={[{ value: 'all', label: 'Every one-time plan' }, { value: 'some', label: 'Chosen plans only' }]} />
      {some && <Checkbox.Group className="so-plan-list" value={codes} onChange={x => setCodes(x as string[])} options={sellable.map(p => ({ value: p.code, label: p.name.en }))} />}
      {emailed && <OccasionField id="so-ve-occ" list={occasions} value={occasion} onChange={setOccasion} note="For the emails sent from now on. The people already emailed keep the email they received." />}
      {emailed && <EmailPreviewButton apiCall={apiCall} isMobile={isMobile} body={() => ({ kind: 'voucher', ...words, code: v.code, discount_type: v.discount_type, percent_off: v.percent_off, amount_off: v.amount_off, ...(v.group ? { audience: 'group' } : {}), ...occasionBody(occasion) })} />}
      <p className="so-help">The discount itself and the code cannot change: payments already opened keep the price they were shown. Make a new voucher instead.</p>
      <div className="so-actions">
        <Button type="primary" loading={busy} disabled={!name.trim() || noGreeting || (some && !codes.length)} onClick={() => onSave({
          ...words, max_uses: maxUses, ...(emailed && occasions ? occasionBody(occasion) : {}),
        })}>Save changes</Button>
      </div>
    </Section>
  );
}
