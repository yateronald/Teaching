// Choosing people for a special offer: website learners and students of the school
// (not company accounts, not the team), found by name or email, each with the plan
// they hold today, so the administrator sees what a gift will do for them.
import { useCallback, useEffect, useRef, useState } from 'react';
import { Select, Spin } from 'antd';
import { call } from '../../../Org/orgModel';
import { fmtDate, planLine, type OfferPerson } from './offersModel';

type ApiCall = (path: string, init?: RequestInit) => Promise<Response>;
export interface PickedOfferPerson { value: number; label: string }

export function OfferPeoplePicker({ apiCall, value, onChange, exclude = [], placeholder, welcomeNote = false }: {
  apiCall: ApiCall; value?: PickedOfferPerson[]; onChange?: (v: PickedOfferPerson[]) => void; exclude?: number[]; placeholder?: string;
  /** For a voucher: says who still has a welcome voucher running (they are left out unless asked otherwise). */
  welcomeNote?: boolean;
}) {
  const [options, setOptions] = useState<OfferPerson[]>([]);
  const [busy, setBusy] = useState(false);
  const seq = useRef(0);
  const timer = useRef<number | undefined>(undefined);

  const search = useCallback((q: string) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(async () => {
      const mine = ++seq.current;
      setBusy(true);
      try {
        const out = await call<{ people: OfferPerson[] }>(apiCall, `/admin/offers/people?q=${encodeURIComponent(q.trim().slice(0, 80))}`);
        if (mine === seq.current) setOptions(out.people || []);
      } catch { /* keep the last list */ } finally {
        if (mine === seq.current) setBusy(false);
      }
    }, 250);
  }, [apiCall]);

  useEffect(() => { search(''); return () => window.clearTimeout(timer.current); }, [search]);

  return (
    <Select<PickedOfferPerson[]>
      mode="multiple"
      labelInValue
      showSearch
      filterOption={false}
      value={value}
      onChange={v => onChange?.(v)}
      onSearch={search}
      placeholder={placeholder || 'Search a learner or a student by name or email'}
      notFoundContent={busy ? <Spin size="small" /> : <span className="so-none">Nobody found</span>}
      optionLabelProp="chip"
      options={options.filter(o => !exclude.includes(o.id)).map(p => ({
        value: p.id,
        chip: p.name,
        label: (
          <span className="so-person-opt">
            <span className="so-person-opt-name">{p.name}<small>{p.email}</small></span>
            <span className="so-person-opt-plan">{planLine(p)}{welcomeNote && p.welcome_until ? ` · welcome voucher until ${fmtDate(p.welcome_until)}` : ''}</span>
          </span>
        ),
      }))}
      maxTagCount="responsive"
      style={{ width: '100%' }}
      aria-label="People"
    />
  );
}
