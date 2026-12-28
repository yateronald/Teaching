// The people of one voucher: the figures first, then the list a page at a time.
// A list may hold thousands of people, so the search, the filter and the pages are done by the
// server; the list is folded when it is long, and a figure opens it on the people it counts.
import { useEffect, useState, type ReactNode } from 'react';
import { Button, Input, Popconfirm, Table, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { DeleteOutlined, DownOutlined, SearchOutlined, UpOutlined } from '@ant-design/icons';
import { call } from '../../../Org/orgModel';
import { Section } from './parts';
import {
  PEOPLE_FILTERS, fmtDate, noEmailHelp, noEmailLabel, offerError,
  type PeopleFilter, type VoucherDetail, type VoucherPeoplePage, type VoucherPerson,
} from './offersModel';

type ApiCall = (path: string, init?: RequestInit) => Promise<Response>;

/** A list this short is shown at once; a longer one waits behind "Show the list". */
const OPEN_UP_TO = 8;
const PAGE = 10;

export function VoucherPeople({ apiCall, voucher, canEdit, isMobile, onRemove, children }: {
  apiCall: ApiCall; voucher: VoucherDetail; canEdit: boolean; isMobile: boolean;
  /** Takes a person off the list; the panel then hands a fresh `voucher`, which reloads the list. */
  onRemove: (person: VoucherPerson) => void;
  /** The line that adds people, shown above the figures. */
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(() => voucher.people <= OPEN_UP_TO);
  const [filter, setFilter] = useState<PeopleFilter>('all');
  const [q, setQ] = useState('');
  const [words, setWords] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState<VoucherPeoplePage | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [error, setError] = useState('');
  const [again, setAgain] = useState(0);

  // The search waits for the end of the typing.
  useEffect(() => {
    const t = setTimeout(() => { setWords(q.trim()); setPage(1); }, 300);
    return () => clearTimeout(t);
  }, [q]);

  useEffect(() => {
    let live = true;
    setState('loading');
    const ask = new URLSearchParams({ status: filter, page: String(page), size: String(PAGE) });
    if (words) ask.set('q', words);
    call<VoucherPeoplePage>(apiCall, `/admin/offers/vouchers/${voucher.id}/people?${ask}`)
      .then(x => { if (live) { setData(x); setState('ready'); setPage(x.page); } })
      .catch(e => { if (live) { setError(offerError(e)); setState('error'); } });
    return () => { live = false; };
  }, [apiCall, voucher, filter, page, words, again]);

  // Before the list has answered, the figures of the voucher itself.
  const noEmail = voucher.no_email ?? 0;
  const counts: Record<PeopleFilter, number | null> = data?.counts ?? {
    all: voucher.people, emailed: voucher.emailed, no_email: noEmail, waiting: Math.max(0, voucher.people - voucher.emailed - noEmail), used: null,
  };
  const pick = (f: PeopleFilter) => { setFilter(f); setPage(1); setOpen(true); };

  const columns: ColumnsType<VoucherPerson> = [
    { title: 'Person', key: 'p', render: (_, r) => <span className="so-person"><strong>{r.name}</strong><small>{r.email}</small></span> },
    {
      title: 'Voucher email', key: 's', width: isMobile ? 138 : 236, render: (_, r) => (
        <span className="so-pstat">
          {r.emailed_at ? <span>Sent {fmtDate(r.emailed_at)}</span>
            : r.no_email ? <Tooltip title={noEmailHelp(r.no_email_why)}><span className="is-off">{noEmailLabel(r.no_email_why)}</span></Tooltip>
              : <span className="is-wait">Not sent yet</span>}
          {r.used > 0 && <small>Used the code{r.used > 1 ? ` ${r.used}×` : ''}</small>}
        </span>
      ),
    },
    ...(canEdit ? [{
      title: '', key: 'x', width: 46, align: 'right' as const, render: (_: unknown, r: VoucherPerson) => (
        <Popconfirm title="Take this person off the list?" description="They can no longer use the code." okText="Remove" okButtonProps={{ danger: true }} onConfirm={() => onRemove(r)}>
          <button type="button" className="so-icon-btn" aria-label={`Remove ${r.name}`}><DeleteOutlined /></button>
        </Popconfirm>
      ),
    }] : []),
  ];

  const nobody = words ? `Nobody matches “${words}”${filter === 'all' ? '' : ' here'}.` : filter === 'all' ? 'Nobody on the list yet.' : 'Nobody here.';

  return (
    <Section title={`People (${voucher.people})`}
      aside={voucher.people > 0 && (
        <Button type="link" size="small" className="so-fold" aria-expanded={open} onClick={() => setOpen(o => !o)}>
          {open ? 'Hide the list' : 'Show the list'}{open ? <UpOutlined /> : <DownOutlined />}
        </Button>
      )}>
      {children}

      {voucher.people > 0 && (
        <div className="so-figs" role="group" aria-label="People of this voucher">
          {PEOPLE_FILTERS.map(f => (
            <button key={f.value} type="button" className={`so-fig${open && filter === f.value ? ' is-on' : ''}`} aria-pressed={open && filter === f.value}
              title={f.help} onClick={() => pick(f.value)}>
              <strong>{counts[f.value] ?? '–'}</strong>
              <span>{f.label}</span>
            </button>
          ))}
        </div>
      )}

      {open && voucher.people > 0 && (
        <div className="so-plist">
          <Input allowClear className="so-psearch" prefix={<SearchOutlined />} placeholder="Search a name or an email" value={q} maxLength={80}
            onChange={e => setQ(e.target.value)} aria-label="Search the people of this voucher" />
          {state === 'error' ? (
            <p className="so-foot-error" role="alert">{error} <Button type="link" size="small" onClick={() => setAgain(n => n + 1)}>Try again</Button></p>
          ) : (
            <Table<VoucherPerson> rowKey="id" size="small" className="so-ptable" tableLayout="fixed" columns={columns} dataSource={data?.people ?? []}
              loading={state === 'loading'} locale={{ emptyText: state === 'loading' ? ' ' : nobody }}
              pagination={data && data.total > data.size
                ? { current: data.page, pageSize: data.size, total: data.total, size: 'small', showSizeChanger: false, onChange: setPage, showTotal: (t, [a, b]) => `${a}–${b} of ${t}` }
                : false} />
          )}
        </div>
      )}
    </Section>
  );
}
