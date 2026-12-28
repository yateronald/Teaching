// A voucher for a group of learners: the administrator describes the group (what the
// accounts hold, when they signed up, how lately they came), and sees how many learners
// are in it today. The server finds the people itself when the voucher is created: this
// form only sends the description.
import { useEffect, useRef, useState } from 'react';
import { Button, Checkbox, DatePicker, Radio, Select, Skeleton } from 'antd';
import dayjs from 'dayjs';
import { call } from '../../../Org/orgModel';
import { Field } from './parts';
import {
  GROUP_DAYS, GROUP_PLANS, GROUP_PLAN_LABEL, groupBody, groupReceives, offerError, plural,
  type GroupCount, type GroupDraft, type HeldPlan, type VoucherGroup,
} from './offersModel';

type ApiCall = (path: string, init?: RequestInit) => Promise<Response>;

const SIGNED_PRESETS = [7, 30, 90];

export function VoucherGroupField({ apiCall, value, onChange, onCount, skipWelcome = true }: {
  apiCall: ApiCall; value: GroupDraft; onChange: (g: GroupDraft) => void;
  /** Members whose welcome voucher is still running are left out (the server's rule unless told otherwise). */
  skipWelcome?: boolean;
  /** The count of the group as it is described now; null while it is being counted, or when it cannot be. */
  onCount: (c: GroupCount | null) => void;
}) {
  const [count, setCount] = useState<GroupCount | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const seq = useRef(0);
  const told = useRef(onCount);
  told.current = onCount;
  const set = <K extends keyof GroupDraft>(k: K, v: GroupDraft[K]) => onChange({ ...value, [k]: v });

  // Counted again a moment after the last change; an older answer never replaces a newer one.
  const key = JSON.stringify({ group: groupBody(value), skip_welcome: skipWelcome });
  useEffect(() => {
    const mine = ++seq.current;
    const asked = JSON.parse(key) as { group: VoucherGroup; skip_welcome: boolean };
    const group = asked.group;
    setError('');
    told.current(null);
    if (!group.plans.length) { setCount(null); setBusy(false); return undefined; }
    setBusy(true);
    const timer = window.setTimeout(async () => {
      try {
        const out = await call<GroupCount>(apiCall, '/admin/offers/groups/preview', 'POST', asked);
        if (mine !== seq.current) return;
        setCount(out);
        told.current(out);
      } catch (e) {
        if (mine !== seq.current) return;
        setCount(null);
        setError(offerError(e));
      } finally {
        if (mine === seq.current) setBusy(false);
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [key, apiCall]);

  const signedLast = (days: number) => onChange({ ...value, signedFrom: dayjs().subtract(days, 'day'), signedTo: null });
  const chosen = GROUP_PLANS.filter(p => value.plans.includes(p));
  const receive = count ? groupReceives(count) : 0;
  const held = count?.welcome ?? 0;
  const others = count ? receive - count.names.length : 0;

  return (
    <div className="so-group">
      <Field label="Accounts on">
        <Checkbox.Group className="so-group-plans" value={value.plans} onChange={v => set('plans', v as HeldPlan[])}
          options={GROUP_PLANS.map(p => ({ value: p, label: GROUP_PLAN_LABEL[p] }))} />
      </Field>

      <Field label="Signed up" help="Leave both empty for any date.">
        <div className="so-grid">
          <DatePicker value={value.signedFrom} onChange={v => set('signedFrom', v)} format="D MMM YYYY" placeholder="From any date" style={{ width: '100%' }}
            disabledDate={x => x.isAfter(dayjs().endOf('day'))} aria-label="Signed up from" />
          <DatePicker value={value.signedTo} onChange={v => set('signedTo', v)} format="D MMM YYYY" placeholder="Until today" style={{ width: '100%' }}
            disabledDate={x => x.isAfter(dayjs().endOf('day')) || (!!value.signedFrom && x.isBefore(value.signedFrom, 'day'))} aria-label="Signed up until" />
        </div>
        <div className="so-group-quick">
          {SIGNED_PRESETS.map(n => <Button key={n} type="link" size="small" onClick={() => signedLast(n)}>Last {n} days</Button>)}
          {(value.signedFrom || value.signedTo) && <Button type="link" size="small" onClick={() => onChange({ ...value, signedFrom: null, signedTo: null })}>Any date</Button>}
        </div>
      </Field>

      <Field label="Visits to the website">
        <Radio.Group className="so-radios" value={value.seen} onChange={e => set('seen', e.target.value)}
          options={[
            { value: 'any', label: 'Everyone, whenever they last came' },
            { value: 'active', label: 'Active: came in the last days' },
            { value: 'quiet', label: 'Away: have not come in the last days' },
          ]} />
        {value.seen !== 'any' && (
          <div className="so-inline">
            <Select<number> value={value.days} onChange={v => set('days', v)} style={{ width: 170 }} aria-label="Number of days"
              options={GROUP_DAYS.map(n => ({ value: n, label: `${n} days` }))} />
          </div>
        )}
      </Field>

      <div className="so-group-count" aria-live="polite">
        {error ? <p className="so-foot-error" role="alert">{error}</p>
          : !chosen.length ? <p className="so-muted">Choose at least one kind of account.</p>
            : !count ? <Skeleton active paragraph={{ rows: 2 }} title={false} />
              : (
                <>
                  <p className="so-group-total">
                    <strong>{count.over_limit ? `More than ${count.limit.toLocaleString('en-US')} learners` : plural(count.total, 'learner')}</strong>
                    {' '}{count.total === 1 && !count.over_limit ? 'is' : 'are'} in this group today{busy ? ' · updating…' : ''}
                  </p>
                  {count.total > 0 && (
                    <table className="so-sum">
                      <tbody>
                        {chosen.map(p => <tr key={p}><td>{GROUP_PLAN_LABEL[p]}</td><td>{count.by_plan[p].toLocaleString('en-US')}</td><td /></tr>)}
                      </tbody>
                    </table>
                  )}
                  {held > 0 && (
                    <p className="so-help">
                      {skipWelcome
                        ? <>{plural(held, 'of them still has', 'of them still have')} a welcome voucher running and {held === 1 ? 'is' : 'are'} left out: <strong>{plural(receive, 'learner receives', 'learners receive')}</strong> this voucher.</>
                        : <>{plural(held, 'of them still has', 'of them still have')} a welcome voucher running and {held === 1 ? 'receives' : 'receive'} this one as well.</>}
                    </p>
                  )}
                  {count.names.length > 0 && (
                    <p className="so-help">{count.names.join(', ')}{others > 0 ? ` and ${plural(others, 'other')}` : ''}.</p>
                  )}
                  {receive > 0 && count.emailable < receive && (
                    <p className="so-help">{plural(count.emailable, 'of them can', 'of them can')} be emailed: the others stopped these emails or have an address that cannot be written to. They still find the code on their plans page.</p>
                  )}
                </>
              )}
      </div>
    </div>
  );
}
