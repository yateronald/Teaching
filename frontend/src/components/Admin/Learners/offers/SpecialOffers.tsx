// Admin → Online courses → Offers: vouchers (a code that lowers the price of one
// payment, for everyone or for chosen people), days offered (free access for free
// accounts, more days for those with a plan) and the welcome voucher of new accounts.
// Server: backend/routes/adminOffers.js.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button, ConfigProvider, Input, Segmented, Skeleton, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { GiftOutlined, PlusOutlined, ReloadOutlined, SearchOutlined, TagOutlined, UserAddOutlined } from '@ant-design/icons';
import { useAuth } from '../../../../contexts/AuthContext';
import useResponsive from '../../../../hooks/useResponsive';
import { ApiError, call } from '../../../Org/orgModel';
import OnlineCoursesNav from '../OnlineCoursesNav';
import { GiftDrawer, NewGiftDrawer } from './GiftPanels';
import { StateLabel } from './parts';
import { NewVoucherDrawer, VoucherDrawer } from './VoucherPanels';
import WelcomeVoucherPanel from './WelcomeVoucherPanel';
import {
  AUDIENCE_LABEL, discountText, fmtDate, money, offerError, plansText, plural,
  type Gift, type OffersSummary, type Voucher,
} from './offersModel';
import '../OnlineLearners.css';
import './offers.css';

type Tab = 'vouchers' | 'gifts' | 'welcome';
type StateFilter = 'active' | 'paused' | 'ended' | 'all';

export default function SpecialOffers() {
  const { apiCall } = useAuth();
  const r = useResponsive();
  const [params, setParams] = useSearchParams();
  const tab: Tab = params.get('tab') === 'gifts' ? 'gifts' : params.get('tab') === 'welcome' ? 'welcome' : 'vouchers';
  const openVoucher = Number(params.get('voucher')) || null;
  const openGift = Number(params.get('gift')) || null;
  const patch = useCallback((changes: Record<string, string | null>) => {
    setParams(p => {
      const n = new URLSearchParams(p);
      for (const [k, v] of Object.entries(changes)) { if (v === null) n.delete(k); else n.set(k, v); }
      return n;
    }, { replace: true });
  }, [setParams]);
  const setParam = useCallback((k: string, v: string | null) => patch({ [k]: v }), [patch]);

  const [summary, setSummary] = useState<OffersSummary | null>(null);
  const [vouchers, setVouchers] = useState<Voucher[] | null>(null);
  const [gifts, setGifts] = useState<Gift[] | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error' | 'notReady'>('loading');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<StateFilter>('active');
  const [q, setQ] = useState('');
  const [newVoucher, setNewVoucher] = useState(false);
  const [newGift, setNewGift] = useState(false);
  /** The welcome voucher of new accounts: on or off, once its tab has been read. */
  const [welcomeOn, setWelcomeOn] = useState<boolean | null>(null);

  const load = useCallback(async () => {
    try {
      const [s, v, g] = await Promise.all([
        call<OffersSummary>(apiCall, '/admin/offers/summary'),
        call<{ vouchers: Voucher[] }>(apiCall, '/admin/offers/vouchers'),
        call<{ gifts: Gift[] }>(apiCall, '/admin/offers/gifts'),
      ]);
      setSummary(s); setVouchers(v.vouchers); setGifts(g.gifts); setState('ready');
      if (typeof s.welcome_on === 'boolean') setWelcomeOn(s.welcome_on);
    } catch (e) {
      if (e instanceof ApiError && e.code === 'NOT_READY') { setState('notReady'); return; }
      setError(offerError(e)); setState('error');
    }
  }, [apiCall]);
  useEffect(() => { void load(); }, [load]);

  // A gift being handed out: its counts follow until it is done.
  const sending = !!gifts?.some(g => g.status === 'sending');
  useEffect(() => {
    if (!sending) return;
    const t = window.setInterval(() => void load(), 4000);
    return () => window.clearInterval(t);
  }, [sending, load]);

  const plans = useMemo(() => summary?.plans || [], [summary]);
  const shown = useMemo(() => (vouchers || []).filter(v => {
    const inState = filter === 'all' ? true : filter === 'active' ? v.state === 'active' || v.state === 'scheduled' : v.state === filter;
    const term = q.trim().toLowerCase();
    return inState && (!term || v.code.toLowerCase().includes(term) || v.name.toLowerCase().includes(term));
  }), [vouchers, filter, q]);
  const count = (f: StateFilter) => (vouchers || []).filter(v => (f === 'all' ? true : f === 'active' ? v.state === 'active' || v.state === 'scheduled' : v.state === f)).length;

  const voucherColumns: ColumnsType<Voucher> = [
    {
      title: 'Code', key: 'code', render: (_, v) => (
        <span className="so-cell-code">
          <span className="so-code">{v.code}</span>
          <small>{v.name}</small>
        </span>
      ),
    },
    { title: 'Discount', key: 'd', render: (_, v) => <strong className="so-num">{discountText(v)}</strong> },
    { title: 'Plans', key: 'p', render: (_, v) => <span className="so-muted-cell">{plansText(v.plan_codes, plans)}</span> },
    { title: 'For', key: 'a', render: (_, v) => (v.audience === 'people' ? plural(v.people, 'person', 'people') : 'Anyone with the code') },
    {
      title: 'Used', key: 'u', align: 'right', render: (_, v) => (
        <span className="so-num">{v.used}{v.max_uses ? <span className="so-muted-cell"> / {v.max_uses}</span> : null}</span>
      ),
    },
    { title: 'Ends', key: 'e', render: (_, v) => (v.ends_at ? fmtDate(v.ends_at) : <span className="so-muted-cell">No end date</span>) },
    { title: 'Status', key: 's', render: (_, v) => <StateLabel state={v.state} /> },
  ];

  const giftColumns: ColumnsType<Gift> = [
    { title: 'Gift', key: 'n', render: (_, g) => <span className="so-cell-code"><strong>{g.name}</strong><small>{fmtDate(g.created_at, true)}{g.created_by_name ? ` · ${g.created_by_name}` : ''}</small></span> },
    { title: 'Days', key: 'd', align: 'right', render: (_, g) => <strong className="so-num">{g.days}</strong> },
    { title: 'Who', key: 'a', render: (_, g) => (g.audience === 'people' ? plural(g.people_count, 'chosen person', 'chosen people') : AUDIENCE_LABEL[g.audience]) },
    {
      title: 'Result', key: 'r', render: (_, g) => (
        <span className="so-muted-cell">{[g.granted && `${g.granted} opened`, g.extended && `${g.extended} extended`, g.skipped && `${g.skipped} left out`].filter(Boolean).join(' · ') || '—'}</span>
      ),
    },
    {
      title: 'Status', key: 's', render: (_, g) => (g.status === 'sending'
        ? <span className="so-state is-scheduled"><i aria-hidden />Being given ({g.pending} left)</span>
        : <span className="so-state is-active"><i aria-hidden />Done</span>),
    },
  ];

  const tiles = summary ? [
    { key: 'v', tone: 'indigo', label: 'Active vouchers', value: String(summary.active_vouchers), sub: 'Codes that can be used today' },
    { key: 'u', tone: 'green', label: 'Payments with a voucher', value: summary.uses.toLocaleString('en-US'), sub: 'Paid with a code' },
    { key: 'm', tone: 'amber', label: 'Discount given', value: money(summary.discount_total), sub: 'Taken off those payments' },
    { key: 'g', tone: 'blue', label: 'People with a gift', value: summary.gifted_people.toLocaleString('en-US'), sub: 'Free access, days or series' },
  ] : [];

  const emptyVouchers = (
    <div className="ol-empty">
      <strong>{vouchers?.length ? 'No voucher here' : 'No voucher yet'}</strong>
      <span>{vouchers?.length ? 'Try another filter.' : 'A voucher lowers the price of one payment, for everyone or for chosen people.'}</span>
      {!vouchers?.length && <Button type="primary" icon={<PlusOutlined />} onClick={() => setNewVoucher(true)}>New voucher</Button>}
    </div>
  );

  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#4f46e5', fontSize: 13, borderRadius: 8 } }}>
      <div className="ol so">
        <header className="ol-header">
          <div>
            <div className="ol-overline">Online courses</div>
            <h1 className="ol-title">Special offers</h1>
            <p className="ol-subtitle">Vouchers that lower a price, gifts to learners, and the welcome voucher of new accounts. Every offer is recorded.</p>
          </div>
          <div className="ol-header-actions">
            <OnlineCoursesNav current="offers" />
            {state === 'ready' && <>
              <Button icon={<GiftOutlined />} onClick={() => setNewGift(true)}>Send a gift</Button>
              <Button type="primary" icon={<PlusOutlined />} onClick={() => setNewVoucher(true)}>New voucher</Button>
            </>}
          </div>
        </header>

        {state === 'notReady' ? (
          <div className="ol-panel">
            <div className="ol-empty">
              <strong>Special offers are not installed yet</strong>
              <span>Run the database update first: backend/database/run-special-offers-migration.js (052).</span>
            </div>
          </div>
        ) : state === 'error' ? (
          <div className="ol-panel">
            <div className="ol-empty">
              <strong>The offers could not be loaded</strong>
              <span>{error}</span>
              <Button onClick={() => { setState('loading'); void load(); }}>Try again</Button>
            </div>
          </div>
        ) : (
          <>
            {summary ? (
              <section className="ol-kpis" aria-label="Offer figures">
                {tiles.map(t => (
                  <div key={t.key} className={`ol-tile is-static so-tile ol-k-${t.tone}`}>
                    <div className="ol-tile-body">
                      <span className="ol-tile-label">{t.label}</span>
                      <strong className="ol-tile-val">{t.value}</strong>
                      <span className="ol-tile-sub">{t.sub}</span>
                    </div>
                  </div>
                ))}
              </section>
            ) : <div className="ol-panel" style={{ padding: 18 }}><Skeleton active paragraph={{ rows: 2 }} /></div>}

            <div className="ol-nav-bar">
              <div className="ol-nav-tabs" role="tablist" aria-label="Offers">
                <button type="button" role="tab" aria-selected={tab === 'vouchers'} className={`ol-nav-tab${tab === 'vouchers' ? ' is-active' : ''}`} onClick={() => setParam('tab', null)}>
                  <TagOutlined /><span>Vouchers</span>{vouchers && <span className="ol-nav-count">{vouchers.length}</span>}
                </button>
                <button type="button" role="tab" aria-selected={tab === 'gifts'} className={`ol-nav-tab${tab === 'gifts' ? ' is-active' : ''}`} onClick={() => setParam('tab', 'gifts')}>
                  <GiftOutlined /><span>Gifts</span>{gifts && <span className="ol-nav-count">{gifts.length}</span>}
                </button>
                <button type="button" role="tab" aria-selected={tab === 'welcome'} className={`ol-nav-tab${tab === 'welcome' ? ' is-active' : ''}`} onClick={() => setParam('tab', 'welcome')}>
                  <UserAddOutlined /><span>Welcome voucher</span>{welcomeOn !== null && <span className="ol-nav-count">{welcomeOn ? 'On' : 'Off'}</span>}
                </button>
              </div>
              <Button icon={<ReloadOutlined />} onClick={() => void load()}>Refresh</Button>
            </div>

            {tab === 'welcome' ? (
              <WelcomeVoucherPanel apiCall={apiCall} plans={plans} onChanged={setWelcomeOn} />
            ) : tab === 'vouchers' ? (
              <section className="ol-panel" aria-label="Vouchers">
                <div className="ol-toolbar">
                  <Segmented value={filter} onChange={v => setFilter(v as StateFilter)}
                    options={(['active', 'paused', 'ended', 'all'] as StateFilter[]).map(f => ({
                      value: f,
                      label: <span className="ol-seg"><span>{f === 'all' ? 'All' : f === 'active' ? 'Active' : f === 'paused' ? 'Paused' : 'Ended'}</span>{vouchers && <b>{count(f)}</b>}</span>,
                    }))} />
                  <div className="ol-toolbar-end">
                    <Input allowClear className="ol-search" prefix={<SearchOutlined />} placeholder="Search a code or a name" value={q} onChange={e => setQ(e.target.value)} aria-label="Search the vouchers" />
                  </div>
                </div>
                {!vouchers ? <div className="so-pad"><Skeleton active paragraph={{ rows: 5 }} /></div>
                  : shown.length === 0 ? emptyVouchers
                    : r.isMobile ? (
                      <div className="ol-cards">
                        {shown.map(v => (
                          <button key={v.id} type="button" className="ol-card so-card" onClick={() => setParam('voucher', String(v.id))}>
                            <span className="so-card-top"><span className="so-code">{v.code}</span><StateLabel state={v.state} /></span>
                            <strong>{discountText(v)} · {v.name}</strong>
                            <small>{v.audience === 'people' ? plural(v.people, 'person', 'people') : 'Anyone with the code'} · {v.used}{v.max_uses ? `/${v.max_uses}` : ''} used{v.ends_at ? ` · until ${fmtDate(v.ends_at)}` : ''}</small>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <Table rowKey="id" columns={voucherColumns} dataSource={shown} pagination={shown.length > 20 ? { pageSize: 20 } : false}
                        rowClassName={() => 'so-row'} onRow={v => ({ onClick: () => setParam('voucher', String(v.id)) })} />
                    )}
              </section>
            ) : (
              <section className="ol-panel" aria-label="Gifts">
                {!gifts ? <div className="so-pad"><Skeleton active paragraph={{ rows: 5 }} /></div>
                  : gifts.length === 0 ? (
                    <div className="ol-empty">
                      <strong>No gift yet</strong>
                      <span>Give a few days of free access, reading and listening series, or more days to those who have a plan.</span>
                      <Button type="primary" icon={<GiftOutlined />} onClick={() => setNewGift(true)}>Send a gift</Button>
                    </div>
                  ) : r.isMobile ? (
                    <div className="ol-cards">
                      {gifts.map(g => (
                        <button key={g.id} type="button" className="ol-card so-card" onClick={() => setParam('gift', String(g.id))}>
                          <span className="so-card-top"><strong>{g.name}</strong><span className="so-num">{g.days} days</span></span>
                          <small>{g.audience === 'people' ? plural(g.people_count, 'chosen person', 'chosen people') : AUDIENCE_LABEL[g.audience]} · {fmtDate(g.created_at)}</small>
                          <small>{g.status === 'sending' ? `Being given (${g.pending} left)` : `${g.granted} opened · ${g.extended} extended${g.skipped ? ` · ${g.skipped} left out` : ''}`}</small>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <Table rowKey="id" columns={giftColumns} dataSource={gifts} pagination={gifts.length > 20 ? { pageSize: 20 } : false}
                      rowClassName={() => 'so-row'} onRow={g => ({ onClick: () => setParam('gift', String(g.id)) })} />
                  )}
              </section>
            )}
          </>
        )}

        <NewVoucherDrawer open={newVoucher} onClose={() => setNewVoucher(false)} apiCall={apiCall} plans={plans} isMobile={r.isMobile} occasions={summary?.occasions ?? null}
          onCreated={v => { setNewVoucher(false); void load(); setParam('voucher', String(v.id)); }} />
        <VoucherDrawer id={openVoucher} onClose={() => setParam('voucher', null)} onChanged={() => void load()} apiCall={apiCall} plans={plans} isMobile={r.isMobile} occasions={summary?.occasions ?? null} />
        <NewGiftDrawer open={newGift} onClose={() => setNewGift(false)} apiCall={apiCall} isMobile={r.isMobile} there={summary?.series ?? null} occasions={summary?.occasions ?? null}
          onSent={g => { setNewGift(false); void load(); patch({ tab: 'gifts', gift: String(g.id) }); }} />
        <GiftDrawer id={openGift} onClose={() => setParam('gift', null)} apiCall={apiCall} isMobile={r.isMobile} occasions={summary?.occasions ?? null} />
      </div>
    </ConfigProvider>
  );
}
