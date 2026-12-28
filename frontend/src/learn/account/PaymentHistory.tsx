// Payment history on the subscription page: a billing table that stays tidy with many
// payments (newest first, 8 per page). Completed payments are shown first; failed or
// abandoned checkouts sit in their own tab. Each paid row offers its PDF: our invoice
// (payment taken by Paystack) or our receipt (payment taken by Polar).
import { dateTag } from '../../locale/core';
import { useMemo, useRef, useState } from 'react';
import { DownloadOutlined, LeftOutlined, LoadingOutlined, RightOutlined } from '@ant-design/icons';
import type { Lang } from '../types';
import { formatPrice } from './billingApi';
import './payment-history.css';

export interface HistoryPayment {
  reference: string;
  amount: number;
  currency: string;
  invoice_number?: string | null;
  has_invoice?: boolean;
  /** Which PDF a paid row offers: our invoice (Paystack) or our receipt (Polar, the seller, also emails its own). */
  document?: 'invoice' | 'receipt';
  provider?: 'paystack' | 'polar';
  status: string;
  created_at: string;
  paid_at: string | null;
  renewal: boolean;
  name: { en: string | null; fr: string | null };
  premium_until: string | null;
}

/** Texts the subscription page already has (kept in one place there). */
export interface HistoryLabels {
  title: string;
  sub: string;
  renewal: string;
  paidUntil: (date: string) => string;
  invoice: string;
  receipt: string;
  status: Record<string, string>;
}

const PAGE = 8;
/** Real transactions; everything else (failed, abandoned, pending) did not go through. */
const COMPLETED = new Set(['success', 'review', 'refunded', 'disputed']);

const COPY = {
  en: {
    completed: 'Completed', other: 'Incomplete', all: 'All',
    totalPaid: 'Total paid',
    payments: (n: number) => `${n} payment${n === 1 ? '' : 's'}`,
    date: 'Date', item: 'Description', amount: 'Amount', status: 'Status', invoice: 'Invoice', receipt: 'Receipt', document: 'Document',
    noInvoice: 'No invoice', noReceipt: 'No receipt', pending: 'Pending',
    shown: (a: number, b: number, n: number) => `${a}–${b} of ${n}`,
    prev: 'Previous page', next: 'Next page', page: (p: number, n: number) => `Page ${p} of ${n}`,
    empty: 'Nothing here.',
    download: (n: string) => `Download invoice ${n}`,
    downloadReceipt: (n: string) => `Download receipt ${n}`,
    filter: 'Show payments',
  },
  fr: {
    completed: 'Effectués', other: 'Non aboutis', all: 'Tous',
    totalPaid: 'Total payé',
    payments: (n: number) => `${n} paiement${n > 1 ? 's' : ''}`,
    date: 'Date', item: 'Description', amount: 'Montant', status: 'Statut', invoice: 'Facture', receipt: 'Reçu', document: 'Document',
    noInvoice: 'Pas de facture', noReceipt: 'Pas de reçu', pending: 'En attente',
    shown: (a: number, b: number, n: number) => `${a}–${b} sur ${n}`,
    prev: 'Page précédente', next: 'Page suivante', page: (p: number, n: number) => `Page ${p} sur ${n}`,
    empty: 'Rien ici.',
    download: (n: string) => `Télécharger la facture ${n}`,
    downloadReceipt: (n: string) => `Télécharger le reçu ${n}`,
    filter: 'Afficher les paiements',
  },
} as const;

type Tab = 'completed' | 'other' | 'all';

const when = (p: HistoryPayment) => Date.parse(p.paid_at || p.created_at) || 0;
const shortDate = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleDateString(dateTag(lang, 'en-US', 'fr-CA'), { year: 'numeric', month: 'short', day: 'numeric' });
const longDate = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleDateString(dateTag(lang, 'en-CA', 'fr-CA'), { year: 'numeric', month: 'long', day: 'numeric' });

export function PaymentHistory({ payments, lang, labels, busyRef, error, onInvoice }: {
  payments: HistoryPayment[];
  lang: Lang;
  labels: HistoryLabels;
  /** The payment whose invoice is being prepared. */
  busyRef: string;
  error: string;
  onInvoice: (p: HistoryPayment) => void;
}) {
  const c = COPY[lang];
  const box = useRef<HTMLElement>(null);
  const sorted = useMemo(() => [...payments].sort((a, b) => when(b) - when(a)), [payments]);
  const groups = useMemo(() => ({
    completed: sorted.filter(p => COMPLETED.has(p.status)),
    other: sorted.filter(p => !COMPLETED.has(p.status)),
    all: sorted,
  }), [sorted]);
  const [tab, setTab] = useState<Tab>(() => (groups.completed.length ? 'completed' : 'all'));
  const [page, setPage] = useState(0);
  const rows = groups[tab];
  const pages = Math.max(1, Math.ceil(rows.length / PAGE));
  const at = Math.min(page, pages - 1);
  const shown = rows.slice(at * PAGE, at * PAGE + PAGE);

  // What was really paid, per currency (refunds excluded).
  const totals = useMemo(() => {
    const m = new Map<string, number>();
    for (const p of sorted) if (p.status === 'success') m.set(p.currency, (m.get(p.currency) ?? 0) + p.amount);
    return [...m].map(([cur, amount]) => formatPrice(amount, cur, lang));
  }, [sorted, lang]);
  const paidCount = sorted.filter(p => p.status === 'success').length;

  const tabs = (['completed', 'other', 'all'] as const).filter(k => groups[k].length > 0);
  const showTabs = groups.completed.length > 0 && groups.other.length > 0;
  const go = (n: number) => {
    setPage(n);
    const top = box.current?.getBoundingClientRect().top ?? 0;
    if (top < 80) box.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  const statusText = (s: string) => labels.status[s] || (s === 'pending' ? c.pending : s);
  const isReceipt = (p: HistoryPayment) => (p.document ?? (p.provider === 'polar' ? 'receipt' : 'invoice')) === 'receipt';
  // The last column is named after what it holds: invoices, receipts, or both.
  const withFile = sorted.filter(p => p.has_invoice);
  const lastColumn = withFile.length === 0 ? (sorted.some(isReceipt) ? c.receipt : c.invoice)
    : withFile.every(isReceipt) ? c.receipt
      : withFile.some(isReceipt) ? c.document : c.invoice;

  return (
    <section id="billing-history" className="ax-sub-box ph" ref={box}>
      <header className="ph-head">
        <div>
          <h2>{labels.title}</h2>
          <p className="ax-sub-box-desc">{labels.sub}</p>
        </div>
        {totals.length > 0 && <div className="ph-total">
          <small>{c.totalPaid}</small>
          <strong>{totals.join(' + ')}</strong>
          <span>{c.payments(paidCount)}</span>
        </div>}
      </header>

      {showTabs && <div className="ph-tabs" role="group" aria-label={c.filter}>
        {tabs.map(k => <button key={k} type="button" aria-pressed={tab === k}
          onClick={() => { setTab(k); setPage(0); }}>
          {c[k]} <span>{groups[k].length}</span>
        </button>)}
      </div>}

      {shown.length === 0 ? <p className="ph-empty">{c.empty}</p> : (
        <table className="ph-table">
          <thead>
            <tr><th scope="col">{c.date}</th><th scope="col">{c.item}</th><th scope="col" className="ph-num">{c.amount}</th>
              <th scope="col">{c.status}</th><th scope="col" className="ph-end">{lastColumn}</th></tr>
          </thead>
          <tbody>
            {shown.map(p => {
              const done = COMPLETED.has(p.status);
              const date = p.paid_at || p.created_at;
              const receipt = isReceipt(p);
              const fileLabel = (receipt ? c.downloadReceipt : c.download)(p.invoice_number || p.reference);
              return <tr key={p.reference} className={done ? undefined : 'is-muted'}>
                <td className="ph-date"><time dateTime={date} title={longDate(date, lang)}>{shortDate(date, lang)}</time></td>
                <td className="ph-item">
                  <strong>{p.name[lang] || p.name.en || 'Plan'}{p.renewal && <em className="ph-tag">{labels.renewal}</em>}</strong>
                  {(p.invoice_number || (p.status === 'success' && p.premium_until)) && <small>
                    {p.invoice_number && <code>{p.invoice_number}</code>}
                    {p.status === 'success' && p.premium_until && <span>{labels.paidUntil(longDate(p.premium_until, lang))}</span>}
                  </small>}
                </td>
                <td className="ph-num ph-amount">{formatPrice(p.amount, p.currency, lang)}</td>
                <td className="ph-state"><span className={`ph-status is-${p.status}`}>{statusText(p.status)}</span></td>
                <td className="ph-end">
                  {p.has_invoice
                    ? <button type="button" className="ph-pdf" disabled={busyRef === p.reference}
                        aria-label={fileLabel} title={fileLabel}
                        onClick={() => onInvoice(p)}>
                        {busyRef === p.reference ? <LoadingOutlined /> : <DownloadOutlined />}<span>{receipt ? labels.receipt : labels.invoice}</span>
                      </button>
                    : <span className="ph-none" title={receipt ? c.noReceipt : c.noInvoice} aria-label={receipt ? c.noReceipt : c.noInvoice}>—</span>}
                </td>
              </tr>;
            })}
          </tbody>
        </table>
      )}

      {pages > 1 && <nav className="ph-pager" aria-label={c.page(at + 1, pages)}>
        <span>{c.shown(at * PAGE + 1, Math.min(rows.length, at * PAGE + PAGE), rows.length)}</span>
        <div>
          <button type="button" aria-label={c.prev} disabled={at === 0} onClick={() => go(at - 1)}><LeftOutlined /></button>
          {Array.from({ length: pages }, (_, i) => i)
            .filter(i => pages <= 5 || i === 0 || i === pages - 1 || Math.abs(i - at) <= 1)
            .map((i, n, list) => <span key={i} className="ph-pages">
              {n > 0 && i - list[n - 1] > 1 && <i aria-hidden>…</i>}
              <button type="button" aria-current={i === at ? 'page' : undefined} onClick={() => go(i)}>{i + 1}</button>
            </span>)}
          <button type="button" aria-label={c.next} disabled={at >= pages - 1} onClick={() => go(at + 1)}><RightOutlined /></button>
        </div>
      </nav>}

      {error && <p className="ax-error" role="alert">{error}</p>}
    </section>
  );
}
