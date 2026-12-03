import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Button, Segmented, Skeleton, Switch, Tooltip, message } from 'antd';
import {
    AreaChartOutlined, CloudDownloadOutlined, DashboardOutlined, LineChartOutlined,
    GlobalOutlined, LockOutlined, ReadOutlined, ReloadOutlined, SafetyOutlined, ThunderboltOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../../contexts/AuthContext';
import MonitoringOverview from './MonitoringOverview';
import MonitoringMap from './MonitoringMap';
import MonitoringPerformance from './MonitoringPerformance';
import MonitoringLive from './MonitoringLive';
import MonitoringLearning from './MonitoringLearning';
import { RANGES, viewerZone, type GeoData, type Learning, type Live, type Overview, type Performance, type RangeKey } from './monitoringModel';
import './Monitoring.css';

/* ══════════════════════════════════════════
   WEBSITE MONITORING
   Who visits the public site, where from, and how fast it is for them —
   next to the health of the platform serving it.

   Only an administrator holding the monitoring key reaches this page, and the
   server checks that on every request as well.
══════════════════════════════════════════ */

type TabKey = 'overview' | 'map' | 'learning' | 'performance' | 'live';

const TABS: { key: TabKey; label: string; short?: string; icon: React.ReactNode; about: string }[] = [
    { key: 'overview', label: 'Audience', icon: <AreaChartOutlined />, about: 'Who visits the website, how they arrive and what they read.' },
    { key: 'map', label: 'Map', icon: <GlobalOutlined />, about: 'Where visitors are, country by country.' },
    { key: 'learning', label: 'Free courses', short: 'Courses', icon: <ReadOutlined />, about: 'How visitors use the free courses: lessons, scores and how far they get.' },
    { key: 'performance', label: 'Performance', short: 'Speed', icon: <ThunderboltOutlined />, about: 'How fast pages load for real visitors, and the health of the platform behind them.' },
    { key: 'live', label: 'Live', icon: <DashboardOutlined />, about: 'What is happening on the website right now.' },
];

const LIVE_REFRESH_MS = 5_000;
const clock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

const MonitoringPage: React.FC = () => {
    const { apiCall, user } = useAuth();
    const [msg, msgHolder] = message.useMessage();

    const [tab, setTab] = useState<TabKey>('overview');
    const [range, setRange] = useState<RangeKey>('7d');
    const [overview, setOverview] = useState<Overview | null>(null);
    const [performance, setPerformance] = useState<Performance | null>(null);
    const [live, setLive] = useState<Live | null>(null);
    const [geo, setGeo] = useState<GeoData | null>(null);
    const [learning, setLearning] = useState<Learning | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [denied, setDenied] = useState(false);
    const [auto, setAuto] = useState(true);
    const [refreshedAt, setRefreshedAt] = useState<Date | null>(null);
    const [liveRefreshError, setLiveRefreshError] = useState(false);
    const hasLiveSnapshot = useRef(false);
    const inFlight = useRef<AbortController | null>(null);
    // Only the latest request may fill the page: an older answer arriving late
    // (another period, another tab) is dropped.
    const latest = useRef(0);
    const anchorRef = useRef<HTMLDivElement>(null);
    const barRef = useRef<HTMLDivElement>(null);
    const [stuck, setStuck] = useState(false);

    const load = useCallback(async (which: TabKey, silent = false) => {
        if (inFlight.current && silent) return;
        inFlight.current?.abort();
        const controller = new AbortController();
        inFlight.current = controller;
        const mine = ++latest.current;
        const timeout = which === 'live' ? window.setTimeout(() => controller.abort(), 12_000) : undefined;
        if (!silent) setLoading(true);
        try {
            // Days and hours are cut in the viewer's own time zone.
            const tz = `tz=${encodeURIComponent(viewerZone)}`;
            const path = which === 'overview' ? `/monitoring/overview?range=${range}&${tz}`
                : which === 'map' ? `/monitoring/geo?range=${range}`
                : which === 'learning' ? `/monitoring/learning?range=${range}&${tz}`
                    : which === 'performance' ? `/monitoring/performance?range=${range}&${tz}`
                        : '/monitoring/live';
            const res = await apiCall(path, { signal: controller.signal });
            if (mine !== latest.current) return;
            if (!res.ok) {
                const body = await res.json().catch(() => ({}));
                if (mine !== latest.current) return;
                if (res.status === 403) {
                    setDenied(true);
                    setError(body?.error || null);
                    if (which === 'live') {
                        hasLiveSnapshot.current = false;
                        setLive(null);
                    }
                    return;
                }
                throw new Error(body?.error || `The server answered ${res.status}.`);
            }
            const data = await res.json();
            if (mine !== latest.current) return;
            if (which === 'overview') setOverview(data);
            else if (which === 'map') setGeo(data);
            else if (which === 'learning') setLearning(data);
            else if (which === 'performance') setPerformance(data);
            else {
                if (data.ready !== false && !Number.isFinite(Date.parse(data.as_of))) {
                    throw new Error('The live traffic response is unavailable.');
                }
                hasLiveSnapshot.current = data.ready !== false;
                setLive(data);
                setLiveRefreshError(false);
            }
            setRefreshedAt(new Date());
            setError(null);
            setDenied(false);
        } catch (e) {
            if (mine !== latest.current) return;
            if (which === 'live' && hasLiveSnapshot.current) {
                setLiveRefreshError(true);
            } else {
                setError((e instanceof Error && e.message) || 'Monitoring data could not be loaded.');
            }
        } finally {
            window.clearTimeout(timeout);
            if (mine === latest.current) {
                inFlight.current = null;
                setLoading(false);
            }
        }
    }, [apiCall, range]);

    useEffect(() => { load(tab); }, [load, tab]);

    // The toolbar stays pinned under the console header; it takes a shadow once
    // the page scrolls beneath it.
    useEffect(() => {
        const anchor = anchorRef.current;
        const bar = barRef.current;
        if (!anchor || !bar) return;
        let frame = 0;
        const check = () => {
            frame = 0;
            const pinAt = parseFloat(getComputedStyle(bar).top) || 0;
            setStuck(anchor.getBoundingClientRect().top < pinAt - 1);
        };
        const schedule = () => { if (!frame) frame = window.requestAnimationFrame(check); };
        check();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        return () => {
            window.cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, []);

    useEffect(() => () => {
        ++latest.current;
        inFlight.current?.abort();
    }, []);

    // Pause requests in background tabs and refresh as soon as they are shown again.
    useEffect(() => {
        if (!auto || tab !== 'live' || denied) return;
        const refreshVisible = () => {
            if (document.visibilityState === 'visible') void load('live', true);
        };
        const timer = window.setInterval(refreshVisible, LIVE_REFRESH_MS);
        document.addEventListener('visibilitychange', refreshVisible);
        return () => {
            window.clearInterval(timer);
            document.removeEventListener('visibilitychange', refreshVisible);
        };
    }, [auto, tab, denied, load]);

    const exportCsv = async () => {
        try {
            const res = await apiCall(`/monitoring/export?range=${range}&tz=${encodeURIComponent(viewerZone)}`);
            if (!res.ok) throw new Error('The export could not be prepared.');
            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `website-monitoring-${range}.csv`;
            link.click();
            URL.revokeObjectURL(url);
        } catch (e) {
            msg.error((e instanceof Error && e.message) || 'The export could not be prepared.');
        }
    };

    const activeData = { overview, performance, learning, live, map: geo }[tab];
    const notReady = activeData?.ready === false;
    const current = TABS.find(t => t.key === tab) ?? TABS[0];

    // The live state the toolbar reports: refreshing on its own, paused, or late.
    const liveState: 'on' | 'paused' | 'late' = liveRefreshError ? 'late' : auto ? 'on' : 'paused';
    const liveLabel = liveState === 'late' ? 'Refresh delayed'
        : liveState === 'on' ? `Live · every ${LIVE_REFRESH_MS / 1000}s` : 'Paused';
    const liveAt = live && live.ready !== false ? new Date(live.as_of) : null;
    const stamp = tab === 'live'
        ? (liveAt && Number.isFinite(liveAt.getTime()) ? liveAt : null)
        : refreshedAt;

    const pick = (key: TabKey) => {
        if (key === tab) return;
        setError(null);
        setRefreshedAt(null);
        setTab(key);
        // Read the new section from its top while the toolbar stays pinned.
        const anchor = anchorRef.current;
        const bar = barRef.current;
        if (anchor && bar) {
            const pinAt = parseFloat(getComputedStyle(bar).top) || 0;
            const top = anchor.getBoundingClientRect().top + window.scrollY - pinAt;
            if (window.scrollY > top) window.scrollTo({ top });
        }
    };

    // Arrow keys move between the sections, as in any tab list.
    const onTabKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
        const at = TABS.findIndex(t => t.key === tab);
        const next = event.key === 'ArrowRight' ? (at + 1) % TABS.length
            : event.key === 'ArrowLeft' ? (at - 1 + TABS.length) % TABS.length
                : event.key === 'Home' ? 0
                    : event.key === 'End' ? TABS.length - 1 : -1;
        if (next < 0) return;
        event.preventDefault();
        pick(TABS[next].key);
        document.getElementById(`mon-tab-${TABS[next].key}`)?.focus();
    };

    return (
        <div className="mon">
            {msgHolder}

            <header className="mon-head">
                <span className="mon-eyebrow"><SafetyOutlined /> Admin console · Website</span>
                <h1>Monitoring</h1>
                <p>
                    {current.about}{' '}
                    <a href="https://www.learnfrenchwithnatives.com" target="_blank" rel="noreferrer">learnfrenchwithnatives.com</a>
                </p>
            </header>

            <div ref={anchorRef} className="mon-bar-anchor" aria-hidden="true" />
            <div ref={barRef} className={`mon-bar${stuck ? ' is-stuck' : ''}`}>
                <div className="mon-tabs" role="tablist" aria-label="Monitoring sections" onKeyDown={onTabKey}>
                    {TABS.map(t => (
                        <button
                            key={t.key}
                            id={`mon-tab-${t.key}`}
                            type="button"
                            role="tab"
                            aria-selected={tab === t.key}
                            aria-controls="mon-panel"
                            tabIndex={tab === t.key ? 0 : -1}
                            className={`mon-tab${tab === t.key ? ' is-active' : ''}`}
                            onClick={() => pick(t.key)}
                            aria-label={t.label}
                        >
                            {t.icon}
                            <span className="mon-tab-label">{t.label}</span>
                            <span className="mon-tab-short" aria-hidden="true">{t.short ?? t.label}</span>
                            {t.key === 'live' && <i className={`mon-tab-dot${tab === 'live' ? ` is-${liveState}` : ''}`} aria-hidden="true" />}
                        </button>
                    ))}
                </div>

                <div className="mon-bar-tools">
                    {tab === 'live' && !denied && (
                        <span className={`mon-status is-${liveState}`} role="status">
                            <i aria-hidden="true" />{liveLabel}
                        </span>
                    )}
                    {stamp && !denied && (
                        <time className="mon-stamp" dateTime={stamp.toISOString()}>Updated {clock.format(stamp)}</time>
                    )}
                    {tab === 'live' ? (
                        <span className="mon-auto">
                            <Switch size="small" checked={auto} onChange={checked => {
                                setAuto(checked);
                                if (checked) void load('live', true);
                            }} aria-label="Refresh automatically" />
                            <span>Auto-refresh</span>
                        </span>
                    ) : (
                        <Segmented
                            value={range}
                            onChange={(value) => setRange(value as RangeKey)}
                            options={RANGES.map(r => ({ label: <Tooltip title={r.label}><span>{r.short}</span></Tooltip>, value: r.key }))}
                            aria-label="Period"
                        />
                    )}
                    <span className="mon-bar-buttons">
                        <Tooltip title="Refresh now">
                            <Button icon={<ReloadOutlined />} onClick={() => load(tab)} loading={loading} aria-label="Refresh" />
                        </Tooltip>
                        {tab !== 'live' && (
                            <Tooltip title="Download a daily summary of this period (CSV)">
                                <Button icon={<CloudDownloadOutlined />} onClick={exportCsv} aria-label="Export CSV" />
                            </Tooltip>
                        )}
                    </span>
                </div>
            </div>

            <div id="mon-panel" className="mon-panel" role="tabpanel" aria-labelledby={`mon-tab-${tab}`}>
                {denied ? (
                    <div className="mon-empty">
                        <LockOutlined />
                        <h3>Website monitoring is not open to you</h3>
                        <p>
                            {error || 'Website monitoring is not part of your access.'} Another administrator can turn it
                            on for your account from Users: edit the account and switch on "Website monitoring".
                        </p>
                    </div>
                ) : error ? (
                    <div className="mon-empty is-error">
                        <LineChartOutlined />
                        <h3>Monitoring is unavailable</h3>
                        <p>{error}</p>
                        <Button type="primary" onClick={() => load(tab)}>Try again</Button>
                    </div>
                ) : notReady ? (
                    <div className="mon-empty">
                        <LineChartOutlined />
                        <h3>Not set up yet</h3>
                        <p>
                            The monitoring tables are missing. Run the website-monitoring migration on the server, and
                            visits will start appearing here within a minute.
                        </p>
                        <code>node backend/database/run-site-monitoring-migration.js</code>
                    </div>
                ) : loading && !activeData ? (
                    <div className="mon-body" aria-busy="true">
                        <div className="mon-kpis">
                            {[0, 1, 2, 3].map(i => <div key={i} className="mon-kpi"><Skeleton active title={false} paragraph={{ rows: 2 }} /></div>)}
                        </div>
                        <div className="mon-card"><Skeleton active paragraph={{ rows: 6 }} /></div>
                        <div className="mon-grid">
                            {[0, 1].map(i => <div key={i} className="mon-card"><Skeleton active paragraph={{ rows: 4 }} /></div>)}
                        </div>
                    </div>
                ) : (
                    <>
                        {tab === 'overview' && <MonitoringOverview data={overview} />}
                        {tab === 'map' && <MonitoringMap data={geo} loading={loading} />}
                        {tab === 'learning' && <MonitoringLearning data={learning} />}
                        {tab === 'performance' && <MonitoringPerformance data={performance} />}
                        {tab === 'live' && live && <MonitoringLive data={live} auto={auto} refreshError={liveRefreshError} />}
                    </>
                )}
            </div>

            <footer className="mon-foot">
                Signed in as {user?.first_name} · visits are kept for {performance?.retention_days ?? 180} days, then deleted.
                {' '}Visitor estimates use a daily identifier.
            </footer>
        </div>
    );
};

export default MonitoringPage;
