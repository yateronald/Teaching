import { useState } from 'react';
import { ExportOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { Segmented, Tooltip } from 'antd';
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip as ReTooltip, XAxis, YAxis } from 'recharts';
import { CHANNEL_LABEL, countryName, type Live } from './monitoringModel';
import './MonitoringLive.css';

const numbers = new Intl.NumberFormat('en');
const shortTime = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' });
const exactTime = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
const fullTime = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'long' });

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

function PageLabel({ path }: { path: string }) {
    const name = pageName(path);
    const canOpen = /^\/(?!\/)[a-z0-9._~/-]*$/i.test(path);
    return (
        <div className="mon-live-page">
            {canOpen
                ? <a href={`https://www.learnfrenchwithnatives.com${path}`} target="_blank" rel="noreferrer" title={path}>
                    {name} <ExportOutlined aria-hidden />
                </a>
                : <strong>{name}</strong>}
            <small title={path}>{path}</small>
        </div>
    );
}

interface LiveProps {
    data: Live;
    auto: boolean;
    loading: boolean;
    refreshError: boolean;
    refreshSeconds: number;
}

export default function MonitoringLive({ data, auto, loading, refreshError, refreshSeconds }: LiveProps) {
    const [pageScope, setPageScope] = useState<'active' | 'views'>('active');
    const presenceReady = data.active_visitors !== null;
    const showingActive = presenceReady && pageScope === 'active';
    const pages = showingActive
        ? data.active_pages.map(page => ({ path: page.path, count: page.visitors }))
        : data.pages.map(page => ({ path: page.path, count: page.visits }));
    const total = showingActive ? data.active_visitors ?? 0 : data.views_30m;
    const snapshot = new Date(data.as_of);
    const peak = Math.max(4, ...data.minutes.map(minute => minute.visits));
    const status = refreshError ? 'Refresh delayed'
        : loading ? 'Refreshing'
            : auto ? `Refreshes every ${refreshSeconds}s` : 'Auto-refresh paused';

    return (
        <div className="mon-live">
            <header className="mon-live-heading">
                <h2>Live traffic</h2>
                <div className={`mon-live-freshness${refreshError ? ' is-delayed' : ''}`}>
                    <strong role="status">{status}</strong>
                    <time dateTime={data.as_of} title={fullTime.format(snapshot)}>
                        Updated {exactTime.format(snapshot)}
                    </time>
                </div>
            </header>

            <div className="mon-live-snapshot">
                <section className="mon-live-presence" aria-labelledby="mon-live-visitors">
                    <h3 id="mon-live-visitors">
                        {auto && !refreshError ? 'Visitors right now' : 'Visitors at last update'}
                        <Tooltip title="Estimate based on recently visible pages and a daily browser identifier. Privacy opt-outs count toward page views.">
                            <span className="mon-live-info" tabIndex={0} aria-label="About the visitor estimate"><InfoCircleOutlined /></span>
                        </Tooltip>
                    </h3>
                    <strong className="mon-live-total">{presenceReady ? numbers.format(data.active_visitors ?? 0) : '—'}</strong>
                    <p>{presenceReady ? 'Estimated from visible pages' : 'Live presence requires migration 044'}</p>
                    <dl className="mon-live-totals">
                        <div><dt>Views in 5 min</dt><dd>{numbers.format(data.views)}</dd></div>
                        <div><dt>Views in 30 min</dt><dd>{numbers.format(data.views_30m)}</dd></div>
                    </dl>
                </section>

                <section className="mon-card mon-live-trend" aria-labelledby="mon-live-trend-title">
                    <header className="mon-live-section-head">
                        <div><h3 id="mon-live-trend-title">Page views per minute</h3><p>Rolling 30 minutes</p></div>
                        <span className="mon-live-key"><i aria-hidden /> Last 5 min</span>
                    </header>
                    <div className="mon-live-chart" aria-label={`${numbers.format(data.views_30m)} page views in the last 30 minutes`}>
                        <ResponsiveContainer width="100%" height={208}>
                            <BarChart data={data.minutes} margin={{ top: 4, right: 4, left: 0, bottom: 0 }} accessibilityLayer>
                                <CartesianGrid vertical={false} stroke="#e7ecf4" />
                                <XAxis dataKey="at" tickFormatter={at => shortTime.format(new Date(at))} tick={{ fontSize: 13, fill: '#52617a' }}
                                    minTickGap={24} tickLine={false} axisLine={false} tickMargin={8} />
                                <YAxis width={35} allowDecimals={false} domain={[0, peak]} tick={{ fontSize: 13, fill: '#52617a' }}
                                    tickLine={false} axisLine={false} />
                                <ReTooltip
                                    cursor={{ fill: '#eef2f8' }}
                                    labelFormatter={at => {
                                        const start = new Date(String(at));
                                        return `${exactTime.format(start)} to ${exactTime.format(start.getTime() + 60_000)}`;
                                    }}
                                    contentStyle={{ borderRadius: 10, border: '1px solid #dce4ee', fontSize: 13, boxShadow: '0 8px 20px #17244b12' }}
                                />
                                <Bar dataKey="visits" name="Page views" radius={[4, 4, 0, 0]} maxBarSize={28} isAnimationActive={false}>
                                    {data.minutes.map((m, i) => <Cell key={m.at} fill={i >= data.minutes.length - 5 ? '#4354c5' : '#bac5ee'} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            </div>

            <div className="mon-live-insights">
                <section className="mon-card mon-live-panel" aria-labelledby="mon-live-pages">
                    <header className="mon-live-section-head">
                        <div><h3 id="mon-live-pages">{showingActive ? 'Active pages' : 'Top pages'}</h3>
                            <p>{showingActive ? 'Estimated visitors per visible page' : 'Ranked by views in the last 30 minutes'}</p></div>
                        {presenceReady && <Segmented value={pageScope} onChange={setPageScope} aria-label="Page activity window"
                            options={[{ value: 'active', label: 'Now' }, { value: 'views', label: '30 min' }]} />}
                    </header>
                    {pages.length ? <ul className="mon-live-ranked">
                        {pages.map(page => <li key={page.path}>
                            <PageLabel path={page.path} />
                            <div className="mon-live-rank-count"><strong>{numbers.format(page.count)}</strong>
                                <small>{showingActive ? (page.count === 1 ? 'visitor' : 'visitors') : share(page.count, total)}</small></div>
                            <span className="mon-live-meter" aria-hidden><i style={{ width: `${total ? page.count * 100 / total : 0}%` }} /></span>
                        </li>)}
                    </ul> : <p className="mon-live-empty">{showingActive ? 'No visible pages are reporting activity.' : 'No page views in the last 30 minutes.'}</p>}
                </section>

                <section className="mon-card mon-live-panel" aria-labelledby="mon-live-countries">
                    <header className="mon-live-section-head">
                        <div><h3 id="mon-live-countries">Views by country</h3><p>Last 30 minutes · time zone estimates marked</p></div>
                    </header>
                    {data.countries.length ? <ul className="mon-live-ranked">
                        {data.countries.map(country => <li key={country.country}>
                            <div className="mon-live-country"><span aria-hidden>{country.country === '??' ? '—' : country.country}</span>
                                <div><strong>{countryName(country.country)}</strong>
                                    {country.estimated > 0 && <small>{numbers.format(country.estimated)} estimated</small>}</div>
                            </div>
                            <div className="mon-live-rank-count"><strong>{numbers.format(country.visits)}</strong>
                                <small>{share(country.visits, data.views_30m)}</small></div>
                            <span className="mon-live-meter" aria-hidden><i style={{ width: `${data.views_30m ? country.visits * 100 / data.views_30m : 0}%` }} /></span>
                        </li>)}
                    </ul> : <p className="mon-live-empty">No country data in this window.</p>}
                </section>
            </div>

            <section className="mon-card mon-live-panel mon-live-feed" aria-labelledby="mon-live-latest">
                <header className="mon-live-section-head">
                    <div><h3 id="mon-live-latest">Latest page views</h3>
                        <p>{data.recent.length > 0 ? `${numbers.format(data.recent.length)} most recent · last 30 minutes` : 'Last 30 minutes'}</p></div>
                </header>
                {data.recent.length ? (
                    <table aria-label="Latest page views">
                        <thead><tr><th scope="col">Page</th><th scope="col">Country</th><th scope="col">Device</th><th scope="col">Source</th><th scope="col">Time</th></tr></thead>
                        <tbody>
                            {data.recent.map(hit => {
                                const viewedAt = new Date(hit.viewed_at);
                                return <tr key={hit.id}>
                                    <td><PageLabel path={hit.path} /></td>
                                    <td>{countryName(hit.country)}{hit.country_from === 'timezone' && <small>Estimated</small>}</td>
                                    <td><span className="mon-live-device">{hit.device || 'Unknown'}</span>{hit.browser && <small>{hit.browser}</small>}</td>
                                    <td>{CHANNEL_LABEL[hit.channel] || hit.channel}{hit.referrer_host && <small>{hit.referrer_host}</small>}</td>
                                    <td><time dateTime={hit.viewed_at} title={fullTime.format(viewedAt)}>{exactTime.format(viewedAt)}</time></td>
                                </tr>;
                            })}
                        </tbody>
                    </table>
                ) : <p className="mon-live-empty">No page views in the last 30 minutes.</p>}
            </section>
        </div>
    );
}
