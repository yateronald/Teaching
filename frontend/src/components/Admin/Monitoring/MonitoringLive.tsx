import { useState, type ReactNode } from 'react';
import {
    DesktopOutlined, ExportOutlined, FileTextOutlined, GlobalOutlined, InfoCircleOutlined, MobileOutlined, TabletOutlined,
} from '@ant-design/icons';
import { Button, Tooltip } from 'antd';
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip as ReTooltip, XAxis, YAxis } from 'recharts';
import { CHANNEL_COLOR, CHANNEL_LABEL, countryName, type Live } from './monitoringModel';
import './MonitoringLive.css';

/* The live view: who is on the site now, and what the last half hour looked like. */

const numbers = new Intl.NumberFormat('en');
const oneDecimal = new Intl.NumberFormat('en', { maximumFractionDigits: 1 });
const shortTime = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' });
const exactTime = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
const fullTime = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'long' });

const FEED_PREVIEW = 10;
const NOW = '#4f46e5';
const EARLIER = '#c7d2fe';

const pageNames: Record<string, string> = {
    '/': 'Homepage', '/fr': 'French homepage', '/learn': 'French Academy', '/fr/apprendre': 'Académie de français',
};

function pageName(path: string) {
    const slug = path.split('/').filter(Boolean).at(-1);
    return pageNames[path] || (slug || 'Homepage')
        .replace(/[-_]+/g, ' ')
        .replace(/\b(tcf|tef|delf|dalf|nclc|[abc][12])\b/gi, part => part.toUpperCase())
        .replace(/^\S/, letter => letter.toUpperCase());
}

function share(count: number, total: number) {
    const percent = total ? count * 100 / total : 0;
    return percent > 0 && percent < 1 ? '<1%' : `${Math.round(percent)}%`;
}

/** "12s ago", "4 min ago": how long before the snapshot a page was opened. */
function ago(seconds: number) {
    if (seconds < 5) return 'just now';
    if (seconds < 60) return `${seconds}s ago`;
    return `${Math.floor(seconds / 60)} min ago`;
}

function PageLabel({ path }: { path: string }) {
    const name = pageName(path);
    const canOpen = /^\/(?!\/)[a-z0-9._~/-]*$/i.test(path);
    return (
        <span className="mon-live-page">
            {canOpen
                ? <a href={`https://www.learnfrenchwithnatives.com${path}`} target="_blank" rel="noreferrer" title={`Open ${path}`}>
                    {name}<ExportOutlined aria-hidden />
                </a>
                : <strong>{name}</strong>}
            <small title={path}>{path}</small>
        </span>
    );
}

function CountryCode({ code }: { code: string | null }) {
    return <span className="mon-live-code" aria-hidden>{!code || code === '??' ? '?' : code}</span>;
}

const deviceIcon = (name: string | null) =>
    name === 'phone' ? <MobileOutlined /> : name === 'tablet' ? <TabletOutlined /> : <DesktopOutlined />;

/** One ranked row: label, a meter of its share, and the count. */
function RankRow({ rank, label, count, total, note }: {
    rank: number; label: ReactNode; count: number; total: number; note: string;
}) {
    return (
        <li>
            <span className="mon-live-rank">{rank}</span>
            <div className="mon-live-rank-main">
                {label}
                <span className="mon-live-meter" aria-hidden><i style={{ width: `${total ? Math.min(100, count * 100 / total) : 0}%` }} /></span>
            </div>
            <div className="mon-live-rank-value"><b>{numbers.format(count)}</b><small>{note}</small></div>
        </li>
    );
}

function EmptyNote({ icon, text }: { icon: ReactNode; text: string }) {
    return <div className="mon-live-empty">{icon}<p>{text}</p></div>;
}

interface LiveProps {
    data: Live;
    /** Refreshing on its own (the figures are current). */
    auto: boolean;
    /** The last refresh failed: the figures shown are from the snapshot before. */
    refreshError: boolean;
}

export default function MonitoringLive({ data, auto, refreshError }: LiveProps) {
    const [showAll, setShowAll] = useState(false);

    const presenceReady = data.active_visitors !== null;
    const activeTotal = data.active_visitors ?? 0;
    const current = auto && !refreshError;
    const snapshot = new Date(data.as_of).getTime();
    const peak = Math.max(4, ...data.minutes.map(minute => minute.visits));
    const feed = showAll ? data.recent : data.recent.slice(0, FEED_PREVIEW);
    const anonymous = data.anonymous_views ?? 0;

    return (
        <div className="mon-body mon-live">
            {/* ── The numbers ── */}
            <section className="mon-kpis is-4" aria-label="Live figures">
                <div className="mon-kpi is-live mon-live-now">
                    <span className="mon-kpi-label">
                        <i className={`mon-live-pulse${current ? ' is-on' : ''}`} aria-hidden />
                        {current ? 'Visitors right now' : 'Visitors at last update'}
                        <Tooltip title="Visitors with a page of the site open and visible, estimated with a daily browser identifier. Visitors who ask not to be tracked are not counted here, but their page views are.">
                            <span className="mon-live-info" tabIndex={0} aria-label="About this estimate"><InfoCircleOutlined /></span>
                        </Tooltip>
                    </span>
                    <strong>{presenceReady ? numbers.format(data.active_visitors ?? 0) : '—'}</strong>
                    <small className="mon-kpi-sub">
                        {presenceReady ? 'with a page open and visible' : 'Needs migration 044 on the server'}
                    </small>
                </div>
                <div className="mon-kpi">
                    <Tooltip title="Different browsers that opened a page in the last 5 minutes.">
                        <span className="mon-kpi-label">Visitors · 5 min</span>
                    </Tooltip>
                    <strong>{numbers.format(data.visitors)}</strong>
                    <small className="mon-kpi-sub">
                        {anonymous ? `+ ${numbers.format(anonymous)} untracked page view${anonymous === 1 ? '' : 's'}` : 'opened at least one page'}
                    </small>
                </div>
                <div className="mon-kpi">
                    <span className="mon-kpi-label">Page views · 5 min</span>
                    <strong>{numbers.format(data.views)}</strong>
                    <small className="mon-kpi-sub">{share(data.views, data.views_30m)} of the last 30 minutes</small>
                </div>
                <div className="mon-kpi">
                    <span className="mon-kpi-label">Page views · 30 min</span>
                    <strong>{numbers.format(data.views_30m)}</strong>
                    <small className="mon-kpi-sub">{oneDecimal.format(data.views_30m / 30)} per minute on average</small>
                </div>
            </section>

            {/* ── The last half hour, next to who is on the site now ── */}
            <div className="mon-live-row">
                <section className="mon-card mon-chart" aria-labelledby="mon-live-trend">
                    <header>
                        <h3 id="mon-live-trend">Page views per minute</h3>
                        <span className="mon-live-legend">
                            <span><i style={{ background: NOW }} aria-hidden />Last 5 minutes</span>
                            <span><i style={{ background: EARLIER }} aria-hidden />Earlier</span>
                        </span>
                    </header>
                    <div className="mon-live-chart" role="img" aria-label={`${numbers.format(data.views_30m)} page views in the last 30 minutes, ${numbers.format(data.views)} in the last 5.`}>
                        <ResponsiveContainer width="100%" height={230}>
                            <BarChart data={data.minutes} margin={{ top: 8, right: 4, left: -14, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#eef0f4" vertical={false} />
                                <XAxis dataKey="at" tickFormatter={at => shortTime.format(new Date(at))} tick={{ fontSize: 11, fill: '#6b7280' }}
                                    minTickGap={28} tickLine={false} axisLine={false} tickMargin={6} />
                                <YAxis width={40} allowDecimals={false} domain={[0, peak]} tick={{ fontSize: 11, fill: '#6b7280' }}
                                    tickLine={false} axisLine={false} />
                                <ReTooltip
                                    cursor={{ fill: '#f1f3f9' }}
                                    labelFormatter={at => {
                                        const start = new Date(String(at));
                                        return `${shortTime.format(start)} to ${shortTime.format(start.getTime() + 60_000)}`;
                                    }}
                                    contentStyle={{ borderRadius: 12, border: '1px solid #e5e7eb', fontSize: 12 }}
                                    labelStyle={{ fontWeight: 600 }}
                                />
                                <Bar dataKey="visits" name="Page views" radius={[4, 4, 0, 0]} maxBarSize={26} isAnimationActive={false}>
                                    {data.minutes.map((m, i) => <Cell key={m.at} fill={i >= data.minutes.length - 5 ? NOW : EARLIER} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>

                <section className="mon-card mon-live-list mon-live-onscreen" aria-labelledby="mon-live-active">
                    <header>
                        <h3 id="mon-live-active">On screen now</h3>
                        <span>{presenceReady ? `${numbers.format(activeTotal)} visitor${activeTotal === 1 ? '' : 's'}` : ''}</span>
                    </header>
                    <div className="mon-live-scroll">
                        {!presenceReady ? (
                            <EmptyNote icon={<FileTextOutlined />} text="Pages open right now appear once migration 044 has run on the server." />
                        ) : data.active_pages.length ? (
                            <ol className="mon-live-ranked">
                                {data.active_pages.map((page, i) => (
                                    <RankRow key={page.path} rank={i + 1} label={<PageLabel path={page.path} />} count={page.visitors}
                                        total={activeTotal} note={page.visitors === 1 ? 'visitor' : 'visitors'} />
                                ))}
                            </ol>
                        ) : (
                            <EmptyNote icon={<FileTextOutlined />} text="Nobody has a page of the site open on screen right now." />
                        )}
                    </div>
                    {presenceReady && <p className="mon-live-foot">Pages open on a visible screen, checked every few seconds.</p>}
                </section>
            </div>

            {/* ── The last 30 minutes, side by side ── */}
            <div className="mon-grid mon-live-lists">
                <section className="mon-card mon-live-list" aria-labelledby="mon-live-pages">
                    <header>
                        <h3 id="mon-live-pages">Top pages</h3>
                        <span>page views · last 30 minutes</span>
                    </header>
                    {data.pages.length ? (
                        <ol className="mon-live-ranked">
                            {data.pages.map((page, i) => (
                                <RankRow key={page.path} rank={i + 1} label={<PageLabel path={page.path} />} count={page.visits}
                                    total={data.views_30m} note={share(page.visits, data.views_30m)} />
                            ))}
                        </ol>
                    ) : <EmptyNote icon={<FileTextOutlined />} text="No page views in the last 30 minutes." />}
                </section>

                <section className="mon-card mon-live-list" aria-labelledby="mon-live-countries">
                    <header>
                        <h3 id="mon-live-countries">Countries</h3>
                        <span>page views · last 30 minutes</span>
                    </header>
                    {data.countries.length ? (
                        <ol className="mon-live-ranked">
                            {data.countries.map((country, i) => (
                                <RankRow key={country.country} rank={i + 1} count={country.visits} total={data.views_30m}
                                    note={share(country.visits, data.views_30m)}
                                    label={(
                                        <span className="mon-live-country">
                                            <CountryCode code={country.country} />
                                            <strong>{countryName(country.country)}</strong>
                                            {country.estimated > 0 && (
                                                <Tooltip title="Placed from the browser's time zone: the visitor's network did not say.">
                                                    <small className="mon-live-tag">
                                                        {country.estimated === country.visits ? 'estimated' : `${numbers.format(country.estimated)} estimated`}
                                                    </small>
                                                </Tooltip>
                                            )}
                                        </span>
                                    )} />
                            ))}
                        </ol>
                    ) : <EmptyNote icon={<GlobalOutlined />} text="No country to show for the last 30 minutes." />}
                </section>
            </div>

            {/* ── Page by page ── */}
            <section className="mon-card mon-live-feed" aria-labelledby="mon-live-latest">
                <header>
                    <h3 id="mon-live-latest">Latest page views</h3>
                    <span>{data.recent.length ? `${numbers.format(data.recent.length)} most recent · last 30 minutes` : 'last 30 minutes'}</span>
                </header>
                {data.recent.length ? (
                    <>
                        <div className="mon-live-table">
                            <table>
                                <thead>
                                    <tr>
                                        <th scope="col">Page</th>
                                        <th scope="col">Country</th>
                                        <th scope="col">Device</th>
                                        <th scope="col">Source</th>
                                        <th scope="col">When</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {feed.map(hit => {
                                        const viewedAt = new Date(hit.viewed_at);
                                        const seconds = Math.max(0, Math.floor((snapshot - viewedAt.getTime()) / 1000));
                                        return (
                                            <tr key={hit.id}>
                                                <td><PageLabel path={hit.path} /></td>
                                                <td>
                                                    <span className="mon-live-country">
                                                        <CountryCode code={hit.country} />
                                                        <span>{countryName(hit.country)}</span>
                                                    </span>
                                                    {hit.country_from === 'timezone' && <small>estimated</small>}
                                                </td>
                                                <td>
                                                    <span className="mon-live-device">{deviceIcon(hit.device)}{hit.device || 'Unknown'}</span>
                                                    {hit.browser && <small>{hit.browser}</small>}
                                                </td>
                                                <td>
                                                    <span className="mon-live-source">
                                                        <i style={{ background: CHANNEL_COLOR[hit.channel] || '#94a3b8' }} aria-hidden />
                                                        {CHANNEL_LABEL[hit.channel] || hit.channel}
                                                    </span>
                                                    {hit.referrer_host && <small>{hit.referrer_host}</small>}
                                                </td>
                                                <td>
                                                    <time dateTime={hit.viewed_at} title={fullTime.format(viewedAt)}>
                                                        {Number.isFinite(seconds) ? ago(seconds) : exactTime.format(viewedAt)}
                                                    </time>
                                                    <small>{exactTime.format(viewedAt)}</small>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                        {data.recent.length > FEED_PREVIEW && (
                            <div className="mon-live-more">
                                <Button size="small" onClick={() => setShowAll(all => !all)}>
                                    {showAll ? 'Show fewer' : `Show all ${numbers.format(data.recent.length)}`}
                                </Button>
                            </div>
                        )}
                    </>
                ) : <EmptyNote icon={<FileTextOutlined />} text="No page views in the last 30 minutes." />}
            </section>
        </div>
    );
}
