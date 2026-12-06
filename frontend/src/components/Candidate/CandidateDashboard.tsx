import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, ConfigProvider, Modal, Segmented, Skeleton, Tooltip } from 'antd';
import {
    AimOutlined, ArrowRightOutlined, AudioOutlined, CalendarOutlined, CheckCircleFilled, ClockCircleOutlined,
    EditOutlined, FormOutlined, HistoryOutlined, LockOutlined, ReadOutlined, ReloadOutlined, RightOutlined,
    SafetyCertificateOutlined, SoundOutlined, ThunderboltOutlined, TrophyOutlined, WarningOutlined,
} from '@ant-design/icons';
import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip as ChartTooltip, XAxis, YAxis } from 'recharts';
import { useAuth } from '../../contexts/AuthContext';
import { normalizePortalBranding, portalAntdTheme } from '../../utils/portalTheme';
import { useTr } from '../../utils/useTr';
import ExamGoalEditor from './ExamGoalEditor';
import {
    EXAM_LABEL, NCLC_GUIDE_LEVELS, SKILLS, SKILL_ORDER, agoText, dateText, daysLeft, daysUntil, durationText,
    greeting, longDate, minutesText, nclcBandPercent, nclcMinPercent, nclcMinScore, nclcNote, nclcScalePercent,
    scoreText, scoreUnit, skillFormat, skillMilestone, skillName, skillOther, toneFor,
    type Attempt, type Goal, type Overview, type SkillKey, type SkillSummary,
} from './candidateModel';
import './Candidate.css';

/* ══════════════════════════════════════════
   EXAM SPACE — DASHBOARD (exam candidates)
   Executive readiness overview, recommended next step, 4-skill progression
   against official TCF Canada -> NCLC cutoffs, analytics, access and credits.
   Scoped under .cx.
══════════════════════════════════════════ */

const ICON: Record<SkillKey, React.ReactNode> = {
    ce: <ReadOutlined />, co: <SoundOutlined />, ee: <FormOutlined />, eo: <AudioOutlined />,
};
const CATEGORY_SKILL: Record<string, SkillKey> = {
    'Compréhension Écrite': 'ce', 'Compréhension Orale': 'co', 'Expression Écrite': 'ee', 'Expression Orale': 'eo',
};
interface TreeNode { name: string; is_assigned?: boolean; is_expired?: boolean; has_assigned_children?: boolean; available_count?: number; total_count?: number }
interface Availability { open: boolean; available: number; total: number; endsIn: number | null; ended: boolean }
type ChartMode = 'skills' | 'time';
type ResultFilter = 'all' | SkillKey;

const skillStyle = (k: SkillKey) => ({ '--sk': SKILLS[k].color, '--sk-soft': SKILLS[k].soft, '--sk-line': SKILLS[k].line } as React.CSSProperties);

/* ── Compact sparkline (shown when a skill has 2+ dated attempts) ── */
const Sparkline: React.FC<{ points: SkillSummary['trend']; color: string }> = ({ points, color }) => {
    if (points.length < 2) return null;
    const w = 112, h = 32, pad = 3;
    const xs = points.map((_, i) => pad + (i * (w - pad * 2)) / (points.length - 1));
    const ys = points.map(p => h - pad - ((p.percent ?? 0) / 100) * (h - pad * 2));
    const d = xs.map((x, i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${ys[i].toFixed(1)}`).join(' ');
    return (
        <svg className="cx-spark" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img" aria-label="Recent scores">
            <path d={`${d} L${xs[xs.length - 1]},${h} L${xs[0]},${h} Z`} fill={color} opacity="0.1" />
            <path d={d} fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <circle cx={xs[xs.length - 1]} cy={ys[ys.length - 1]} r="2.8" fill={color} />
        </svg>
    );
};

/* ── Graduated NCLC 4 -> 10 readiness track ── */
const NclcScale: React.FC<{ value: number | null; target: number | null; below4?: boolean }> = ({ value, target, below4 }) => {
    const pos = (n: number) => `${((Math.min(10, Math.max(3, n)) - 3) / 7) * 100}%`;
    const fillWidth = value != null ? pos(value) : below4 ? '7%' : '0%';
    return (
        <div className="cx-scale" aria-hidden="true">
            <div className="cx-scale-track">
                {(value != null || below4) && <span className="cx-scale-fill" style={{ width: fillWidth }} />}
                {target != null && <span className="cx-scale-target" style={{ left: pos(target) }} />}
            </div>
            <div className="cx-scale-ticks">
                {[4, 5, 6, 7, 8, 9, 10].map(n => (
                    <span key={n} className={target === n ? 'is-target' : value === n ? 'is-here' : ''} style={{ left: pos(n) }}>
                        {n}
                    </span>
                ))}
            </div>
        </div>
    );
};

/* ── Skill-by-skill benchmark bar chart (clear even with 1–4 results) ── */
const SkillComparison: React.FC<{
    skills: Record<SkillKey, SkillSummary>;
    target: number | null;
    availability: Record<SkillKey, Availability>;
    onOpenSkill: (k: SkillKey) => void;
}> = ({ skills, target, availability, onOpenSkill }) => {
    const { tr, lang } = useTr();
    const goalBand = target ?? 7;
    const refPct = nclcBandPercent(goalBand);
    const axisTicks = [
        { pct: 0, label: '0', cls: 'is-start', band: null as number | null },
        { pct: 35, label: 'NCLC 4', cls: 'is-mid', band: 4 as number | null },
        { pct: 65, label: 'NCLC 7', cls: 'is-mid', band: 7 as number | null },
        { pct: 95, label: 'NCLC 10', cls: 'is-end', band: 10 as number | null },
    ];

    return (
        <div className="cx-comp">
            <div className="cx-comp-note">
                <span>
                    {target
                        ? tr(`All four skills aligned on the official NCLC scale · vertical line marks your NCLC ${target} target.`, `Les quatre compétences sont alignées sur l’échelle officielle NCLC · le repère indique votre objectif NCLC ${target}.`)
                        : tr('All four skills aligned on the official NCLC scale · vertical line marks NCLC 7 (Express Entry reference).', 'Les quatre compétences sont alignées sur l’échelle officielle NCLC · le repère indique le NCLC 7 (référence Entrée express).')}
                </span>
            </div>

            <div className="cx-comp-axis-top" aria-hidden="true">
                <span className="cx-comp-col-label">{tr('Skill & score', 'Compétence et score')}</span>
                <span className="cx-comp-axis-track">
                    <span
                        className="cx-comp-target-tag"
                        style={{ left: `clamp(52px, ${refPct}%, calc(100% - 56px))` }}
                    >
                        {target ? tr(`Target · NCLC ${goalBand}`, `Objectif · NCLC ${goalBand}`) : `NCLC ${goalBand}`}
                    </span>
                    <span className="cx-comp-target-stem" style={{ left: `${refPct}%` }} />
                </span>
                <span className="cx-comp-col-label is-right">{tr('Level', 'Niveau')}</span>
            </div>

            <ul className="cx-comp-list">
                {SKILL_ORDER.map(k => {
                    const s = skills[k];
                    const meta = SKILLS[k];
                    const est = s?.estimate;
                    const pct = nclcScalePercent(k, est?.score);
                    const tone = toneFor(est?.nclc, target);
                    const open = availability[k]?.open;

                    return (
                        <li key={k} style={skillStyle(k)}>
                            <button
                                type="button"
                                className="cx-comp-row"
                                disabled={!open}
                                onClick={() => onOpenSkill(k)}
                            >
                                <span className="cx-comp-id">
                                    <span className="cx-comp-icon" aria-hidden>{ICON[k]}</span>
                                    <span>
                                        <strong>{skillName(k, lang)}</strong>
                                        <em>{est ? `${scoreText(est.score, meta.max)} ${scoreUnit(meta.max)}` : tr('No result yet', 'Aucun résultat')}</em>
                                    </span>
                                </span>
                                <span className="cx-comp-bar-wrap">
                                    <span className="cx-comp-track">
                                        <span className="cx-comp-tick" style={{ left: '35%' }} aria-hidden />
                                        <span className="cx-comp-tick" style={{ left: '65%' }} aria-hidden />
                                        <span className="cx-comp-tick" style={{ left: '95%' }} aria-hidden />
                                        {pct > 0 && <span className="cx-comp-fill" style={{ width: `${pct}%` }} />}
                                        <span
                                            className="cx-comp-ref"
                                            style={{ left: `${refPct}%` }}
                                            title={`NCLC ${goalBand} (${nclcMinScore(k, goalBand)} ${scoreUnit(meta.max)})`}
                                        />
                                    </span>
                                </span>
                                <span className="cx-comp-badges">
                                    {est?.cefr && <span className="cx-level-tag">{est.cefr}</span>}
                                    <span className={`cx-nclc is-${tone} cx-comp-nclc`}>
                                        {est ? (est.nclc != null ? `NCLC ${est.nclc}` : '< NCLC 4') : tr('Pending', 'À faire')}
                                    </span>
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ul>

            <div className="cx-comp-axis-foot" aria-hidden="true">
                <span className="cx-comp-axis-spacer" />
                <span className="cx-comp-axis-ticks">
                    {axisTicks.map(t => (
                        <span
                            key={t.label}
                            className={`cx-comp-axis-tick ${t.cls}${t.band === goalBand ? ' is-target' : ''}`}
                            style={{ left: `${t.pct}%` }}
                        >
                            {t.label}
                        </span>
                    ))}
                </span>
                <span className="cx-comp-axis-spacer" />
            </div>
        </div>
    );
};

interface ChartPoint { t: number; v: number; score: number; skill: SkillKey }

const ChartTip: React.FC<{ active?: boolean; payload?: { payload: ChartPoint }[] }> = ({ active, payload }) => {
    const { lang, locale } = useTr();
    if (!active || !payload?.length) return null;
    const p = payload[0].payload;
    const s = SKILLS[p.skill];
    return (
        <div className="cx-chart-tip">
            <span className="cx-dot" style={{ background: s.color }} />
            <div>
                <strong>{skillName(p.skill, lang)} · {p.v}%</strong>
                <span>{scoreText(p.score, s.max)} {scoreUnit(s.max)} · {dateText(new Date(p.t).toISOString(), true, locale)}</span>
            </div>
        </div>
    );
};

const ProgressChart: React.FC<{ skills: SkillSummary[]; target: number | null }> = ({ skills, target }) => {
    const { tr, lang, locale } = useTr();
    const [hidden, setHidden] = useState<SkillKey[]>([]);
    const series = skills
        .filter(s => s.trend.length)
        .map(s => ({ skill: s.skill, data: s.trend.map(p => ({ t: new Date(p.at).getTime(), v: p.percent, score: p.score, skill: s.skill })) }));
    const all = series.flatMap(s => s.data.map(d => d.t));
    if (all.length < 2) {
        return <div className="cx-empty-note">{tr('Your timeline curve appears after two results. Every practice counts.', 'Votre courbe chronologique apparaît après deux résultats. Chaque entraînement compte.')}</div>;
    }
    let min = Math.min(...all), max = Math.max(...all);
    if (min === max) { min -= 86_400_000; max += 86_400_000; }
    const targetAvgPct = target
        ? Math.round(SKILL_ORDER.reduce((sum, k) => sum + nclcMinPercent(k, target), 0) / SKILL_ORDER.length)
        : null;

    return (
        <>
            <div className="cx-legend" role="group" aria-label={tr('Show skills', 'Afficher les compétences')}>
                {series.map(s => {
                    const off = hidden.includes(s.skill);
                    return (
                        <button key={s.skill} type="button" className={`cx-legend-item${off ? ' is-off' : ''}`} aria-pressed={!off}
                            onClick={() => setHidden(h => (off ? h.filter(k => k !== s.skill) : [...h, s.skill]))}>
                            <span className="cx-dot" style={{ background: SKILLS[s.skill].color }} />{skillName(s.skill, lang)}
                        </button>
                    );
                })}
            </div>
            <div className="cx-chart">
                <ResponsiveContainer width="100%" height={236}>
                    <LineChart margin={{ top: 10, right: 16, bottom: 0, left: -12 }}>
                        <CartesianGrid stroke="#efebe3" vertical={false} />
                        <XAxis
                            dataKey="t"
                            type="number"
                            scale="time"
                            domain={[min, max]}
                            allowDuplicatedCategory={false}
                            padding={{ left: 16, right: 16 }}
                            tickFormatter={t => dateText(new Date(t).toISOString(), false, locale)}
                            tick={{ fontSize: 11, fill: '#788296' }}
                            axisLine={false}
                            tickLine={false}
                            minTickGap={32}
                        />
                        <YAxis
                            domain={[0, 100]}
                            ticks={[0, 25, 50, 75, 100]}
                            tickFormatter={v => `${v}%`}
                            tick={{ fontSize: 11, fill: '#788296' }}
                            axisLine={false}
                            tickLine={false}
                            width={46}
                        />
                        {targetAvgPct != null && (
                            <ReferenceLine
                                y={targetAvgPct}
                                stroke="#b45309"
                                strokeDasharray="4 4"
                                strokeOpacity={0.75}
                                label={{ value: `NCLC ${target}`, position: 'insideTopRight', fill: '#9a5b13', fontSize: 11 }}
                            />
                        )}
                        <ChartTooltip content={<ChartTip />} cursor={{ stroke: '#dcd6ca' }} />
                        {series.filter(s => !hidden.includes(s.skill)).map(s => (
                            <Line
                                key={s.skill}
                                data={s.data}
                                dataKey="v"
                                name={skillName(s.skill, lang)}
                                type="monotone"
                                stroke={SKILLS[s.skill].color}
                                strokeWidth={2.2}
                                dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                                activeDot={{ r: 6 }}
                                isAnimationActive={false}
                            />
                        ))}
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </>
    );
};

/* ══════════════════════════════════════════ */
const CandidateDashboard: React.FC = () => {
    const { apiCall, user } = useAuth();
    const { tr, lang, locale } = useTr();
    const navigate = useNavigate();
    const [data, setData] = useState<Overview | null>(null);
    const opener = user?.organization ? tr('your company', 'votre entreprise') : tr('your administrator', 'votre administrateur');
    const Opener = opener.charAt(0).toUpperCase() + opener.slice(1);
    const [tree, setTree] = useState<TreeNode[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [goalOpen, setGoalOpen] = useState(false);
    const [chartMode, setChartMode] = useState<ChartMode | null>(null);
    const [resultFilter, setResultFilter] = useState<ResultFilter>('all');

    const load = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const [ov, contentTree] = await Promise.all([apiCall('/exam-space/overview'), apiCall('/tcf/student/content-tree')]);
            if (!ov.ok) throw new Error((await ov.json().catch(() => ({}))).error || '');
            setData(await ov.json());
            setTree(contentTree.ok ? await contentTree.json() : []);
        } catch (e) {
            setError((e as Error).message || '');
        } finally {
            setLoading(false);
        }
    }, [apiCall]);

    useEffect(() => { load(); }, [load]);

    /** Per skill: is anything open, how many sections, and does access end soon. */
    const availability = useMemo(() => {
        const out = {} as Record<SkillKey, Availability>;
        SKILL_ORDER.forEach(k => {
            const node = tree.find(n => CATEGORY_SKILL[n.name] === k);
            const open = !!node && (!!node.has_assigned_children || (!!node.is_assigned && !node.is_expired)) && (node.available_count ?? 0) > 0;
            const items = data?.access.items.filter(i => i.skill === k) || [];
            const ends = items.filter(i => i.active && i.expires_at).map(i => daysLeft(i.expires_at)!).sort((a, b) => a - b);
            out[k] = {
                open,
                available: node?.available_count ?? 0,
                total: node?.total_count ?? 0,
                endsIn: open && ends.length ? ends[0] : null,
                ended: !open && items.length > 0 && items.every(i => !i.active),
            };
        });
        return out;
    }, [tree, data]);

    const firstName = user?.first_name || '';
    const goal: Goal | null = data?.goal ?? null;
    const examIn = daysUntil(goal?.exam_date);
    const target = goal?.target_nclc ?? null;

    if (loading && !data) {
        return (
            <div className="cx" aria-busy="true">
                <Skeleton active title={{ width: 260 }} paragraph={{ rows: 1 }} />
                <div className="cx-command">
                    <div className="cx-readiness is-loading"><Skeleton active paragraph={{ rows: 3 }} /></div>
                    <div className="cx-focus-card is-loading"><Skeleton active paragraph={{ rows: 3 }} /></div>
                </div>
                <div className="cx-skills">{SKILL_ORDER.map(k => <div key={k} className="cx-skill is-loading"><Skeleton active paragraph={{ rows: 4 }} /></div>)}</div>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="cx">
                <div className="cx-alert" role="alert">
                    <WarningOutlined />
                    <div><strong>{tr('Your dashboard could not be loaded.', 'Votre tableau de bord n’a pas pu être chargé.')}</strong><span>{error}</span></div>
                    <Button icon={<ReloadOutlined />} onClick={load}>{tr('Try again', 'Réessayer')}</Button>
                </div>
            </div>
        );
    }

    const skillsBy = Object.fromEntries(data.skills.map(s => [s.skill, s])) as Record<SkillKey, SkillSummary>;
    const openSkills = SKILL_ORDER.filter(k => availability[k].open).length;
    const trendedSkills = data.skills.filter(sk => sk.trend.length >= 2).length;
    const activeChart: ChartMode = chartMode ?? (trendedSkills >= 2 ? 'time' : 'skills');

    const subtitle = examIn == null
        ? tr('Practise the four exam skills under real conditions and track your NCLC readiness.', 'Entraînez-vous aux quatre compétences en conditions réelles et suivez votre niveau NCLC.')
        : examIn > 1
            ? tr(`Your exam is in ${examIn} days. Keep all four skills progressing steadily.`, `Votre examen est dans ${examIn} jours. Faites progresser les quatre compétences régulièrement.`)
            : examIn === 1
                ? tr('Your exam is tomorrow. Review calmly and rest well. Bonne chance!', 'Votre examen est demain. Relisez calmement et reposez-vous bien. Bonne chance !')
                : examIn === 0
                    ? tr('Your exam is today. Stay focused. Bonne chance!', 'Votre examen est aujourd’hui. Restez concentré. Bonne chance !')
                    : tr('Your exam date has passed. Update your goal if you are sitting it again.', 'La date de votre examen est passée. Mettez à jour votre objectif si vous le repassez.');

    const endingSoon = data.access.items.filter(i => i.active && i.expires_at && (daysLeft(i.expires_at) ?? 99) <= 7);
    const activeItems = data.access.items.filter(i => i.active);
    const endedItems = data.access.items.filter(i => !i.active);

    // Compute smart recommended next action
    const openKeys = SKILL_ORDER.filter(k => availability[k].open);
    const firstUnmeasured = openKeys.find(k => !skillsBy[k]?.estimate);
    const measuredOpen = openKeys
        .map(k => ({ key: k, summary: skillsBy[k], milestone: skillMilestone(k, skillsBy[k]?.estimate?.score, skillsBy[k]?.estimate?.nclc, target) }))
        .filter(x => x.summary?.estimate != null);

    let focusSkill: SkillKey | null = null;
    let focusBadge = '';
    let focusTitle = '';
    let focusDesc = '';
    let focusBtnLabel = '';

    if (firstUnmeasured) {
        focusSkill = firstUnmeasured;
        const skName = skillName(firstUnmeasured, lang);
        focusBadge = tr(`${data.level.skills_measured}/4 measured`, `${data.level.skills_measured}/4 évaluées`);
        focusTitle = tr(`Complete ${skName} to unlock NCLC`, `Évaluez la ${skName.toLowerCase()} pour débloquer le NCLC`);
        focusDesc = tr(
            `Take one ${skName} series (${skillFormat(firstUnmeasured, lang)}) to measure all four exam skills.`,
            `Terminez une épreuve de ${skName.toLowerCase()} (${skillFormat(firstUnmeasured, lang)}) pour obtenir votre niveau global.`
        );
        focusBtnLabel = tr(`Start ${skName}`, `Commencer · ${SKILLS[firstUnmeasured].short}`);
    } else if (measuredOpen.length > 0) {
        const bottleneck = measuredOpen.sort((a, b) => a.milestone.progressPct - b.milestone.progressPct || (a.summary.estimate?.percent ?? 0) - (b.summary.estimate?.percent ?? 0))[0];
        focusSkill = bottleneck.key;
        const meta = SKILLS[bottleneck.key];
        const skName = skillName(bottleneck.key, lang);
        const est = bottleneck.summary.estimate!;
        const ms = bottleneck.milestone;
        if (ms.reached) {
            focusBadge = tr('On target', 'Objectif atteint');
            focusTitle = tr(`Keep your ${skName} sharp`, `Maintenez votre niveau en ${skName.toLowerCase()}`);
            focusDesc = tr(
                `All measured skills meet ${ms.isTarget ? `NCLC ${ms.goalNclc}` : 'the top tier'}. Run a simulation to lock in exam-day confidence.`,
                `Vos compétences atteignent ${ms.isTarget ? `le NCLC ${ms.goalNclc}` : 'le palier maximal'}. Poursuivez vos entraînements jusqu’au jour J.`
            );
        } else {
            focusBadge = tr(`Bottleneck · ${meta.short}`, `Priorité · ${meta.short}`);
            focusTitle = tr(`Boost ${skName} to NCLC ${ms.goalNclc}`, `Viser le NCLC ${ms.goalNclc} en ${skName.toLowerCase()}`);
            focusDesc = tr(
                `Currently ${scoreText(est.score, meta.max)} ${scoreUnit(meta.max)}. Gain +${scoreText(ms.missing, meta.max)} ${meta.max === 699 ? 'pts' : 'pts /20'} to reach NCLC ${ms.goalNclc}.`,
                `Actuellement ${scoreText(est.score, meta.max)} ${scoreUnit(meta.max)}. Gagnez +${scoreText(ms.missing, meta.max)} pt(s) pour atteindre le NCLC ${ms.goalNclc}.`
            );
        }
        focusBtnLabel = tr(`Practise ${skName}`, `S’entraîner · ${meta.short}`);
    } else {
        focusBadge = tr('Access closed', 'Accès fermé');
        focusTitle = tr('No practice sections open yet', 'Aucun entraînement ouvert');
        focusDesc = tr(
            `${Opener} manages the simulations open in your preparation space.`,
            `${Opener} gère les entraînements ouverts dans votre espace.`
        );
        focusBtnLabel = tr('Open practice space', 'Voir l’espace d’entraînement');
    }

    const filteredRecent = resultFilter === 'all' ? data.recent : data.recent.filter(r => r.skill === resultFilter);
    const guideLevels = target && !NCLC_GUIDE_LEVELS.includes(target)
        ? [...NCLC_GUIDE_LEVELS, target].sort((a, b) => a - b)
        : NCLC_GUIDE_LEVELS;

    const theme = user?.organization
        ? portalAntdTheme(normalizePortalBranding(user.organization.branding), { borderRadius: 10 })
        : { token: { colorPrimary: '#183961', borderRadius: 10 } };

    return (
        <ConfigProvider theme={theme}>
            <div className="cx">
                {/* ── Header ── */}
                <header className="cx-head">
                    <div className="cx-head-text">
                        <div className="cx-overline">
                            {user?.organization ? user.organization.name : 'Learn French with Natives'} · {EXAM_LABEL[goal?.target_exam || 'tcf_canada']}
                        </div>
                        <h1 className="cx-title">{greeting(new Date(), tr)}{firstName ? `, ${firstName}` : ''}</h1>
                        <p className="cx-subtitle">{subtitle}</p>
                    </div>
                    <div className="cx-head-actions">
                        <Button icon={<AimOutlined />} onClick={() => setGoalOpen(true)}>
                            {goal?.target_nclc || goal?.exam_date ? tr('Edit goal', 'Objectif') : tr('Set goal', 'Définir l’objectif')}
                        </Button>
                        <Button icon={<TrophyOutlined />} onClick={() => navigate('/app/exam-results')}>{tr('My results', 'Mes résultats')}</Button>
                        <Button type="primary" icon={<ReadOutlined />} onClick={() => navigate('/app/exam-practice')}>{tr('Practise now', 'S’entraîner')}</Button>
                    </div>
                </header>

                {endingSoon.length > 0 && (
                    <div className="cx-notice" role="status">
                        <ClockCircleOutlined />
                        <span>
                            <strong>{tr(`${endingSoon.length} practice item${endingSoon.length === 1 ? ' closes' : 's close'} soon.`, `${endingSoon.length} entraînement${endingSoon.length === 1 ? ' se ferme' : 's se ferment'} bientôt.`)}</strong>{' '}
                            {endingSoon.slice(0, 2).map(i => `${i.name} (${dateText(i.expires_at, false, locale)})`).join(', ')}
                            {endingSoon.length > 2 ? tr(` and ${endingSoon.length - 2} more`, ` et ${endingSoon.length - 2} autre(s)`) : ''}. {tr(`Ask ${opener} if you need more time.`, `Demandez à ${opener} si vous avez besoin de plus de temps.`)}
                        </span>
                    </div>
                )}

                {/* ── Executive Readiness & Recommended Next Step ── */}
                <section className="cx-command" aria-label={tr('Exam readiness overview', 'Aperçu de préparation')}>
                    <div className="cx-readiness">
                        <div className="cx-readiness-top">
                            <div>
                                <span className="cx-block-eyebrow"><SafetyCertificateOutlined /> {tr('Estimated overall level', 'Niveau global estimé')}</span>
                                <div className="cx-readiness-headline">
                                    {data.level.nclc != null ? (
                                        <strong>NCLC {data.level.nclc}</strong>
                                    ) : data.level.below_4 ? (
                                        <strong>{tr('Below NCLC 4', 'Sous NCLC 4')}</strong>
                                    ) : (
                                        <strong>{tr(`${data.level.skills_measured} of 4 skills measured`, `${data.level.skills_measured} compétence(s) sur 4 évaluée(s)`)}</strong>
                                    )}
                                    <span className="cx-readiness-sub">
                                        {data.level.nclc != null || data.level.below_4
                                            ? tr('Based on your lowest skill', 'Déterminé par votre compétence la plus faible')
                                            : tr('Measure all four skills to unlock your overall NCLC', 'Évaluez les quatre compétences pour calculer votre niveau global')}
                                    </span>
                                </div>
                            </div>
                            <button type="button" className={`cx-target-pill${target ? ' is-set' : ''}`} onClick={() => setGoalOpen(true)}>
                                <AimOutlined />
                                <span>{target ? tr(`Target: NCLC ${target}`, `Cible : NCLC ${target}`) : tr('Set target NCLC', 'Définir une cible')}</span>
                                <EditOutlined className="cx-target-edit" />
                            </button>
                        </div>

                        <NclcScale value={data.level.nclc} target={target} below4={data.level.below_4} />

                        <div className="cx-scale-legend">
                            <span>{tr('4 Citizenship', '4 Citoyenneté')}</span>
                            <span>{tr('7 Express Entry', '7 Entrée express')}</span>
                            <span>{tr('9–10 Maximum points', '9–10 Points max')}</span>
                        </div>

                        <div className="cx-skill-pills">
                            {SKILL_ORDER.map(k => {
                                const est = skillsBy[k]?.estimate;
                                const open = availability[k].open;
                                const isWeak = focusSkill === k && data.level.skills_measured > 0;
                                const label = est
                                    ? (est.cefr || `${scoreText(est.score, SKILLS[k].max)}${SKILLS[k].max === 20 ? '/20' : ''}`)
                                    : tr('Pending', 'À faire');
                                return (
                                    <button
                                        key={k}
                                        type="button"
                                        style={skillStyle(k)}
                                        disabled={!open}
                                        className={`cx-sp-pill${est ? ' is-measured' : ''}${isWeak ? ' is-weak' : ''}`}
                                        onClick={() => navigate(`/app/exam-practice?skill=${k}`)}
                                    >
                                        <span className="cx-sp-code">{SKILLS[k].short}</span>
                                        <span className="cx-sp-val">{label}</span>
                                        {est?.nclc != null && <span className="cx-sp-nclc">N{est.nclc}</span>}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="cx-focus-card" style={focusSkill ? skillStyle(focusSkill) : undefined}>
                        <div className="cx-focus-top">
                            <span className="cx-block-eyebrow"><ThunderboltOutlined /> {tr('Recommended next step', 'Prochaine étape conseillée')}</span>
                            <span className="cx-focus-badge">{focusBadge}</span>
                        </div>
                        <h2 className="cx-focus-title">{focusTitle}</h2>
                        <p className="cx-focus-desc">{focusDesc}</p>
                        <div className="cx-focus-foot">
                            <Button
                                type="primary"
                                onClick={() => navigate(focusSkill ? `/app/exam-practice?skill=${focusSkill}` : '/app/exam-practice')}
                            >
                                {focusBtnLabel} <ArrowRightOutlined />
                            </Button>
                            <button type="button" className="cx-focus-date" onClick={() => setGoalOpen(true)}>
                                <CalendarOutlined />
                                <span>
                                    {examIn != null && examIn >= 0
                                        ? (examIn === 0 ? tr('Exam today', 'Examen aujourd’hui') : tr(`Exam in ${examIn} d`, `Examen dans ${examIn} j`))
                                        : tr('Add exam date', 'Ajouter date')}
                                </span>
                            </button>
                        </div>
                    </div>
                </section>

                {/* ── 4-Metric KPI Strip ── */}
                <section className="cx-kpi-row" aria-label={tr('Key indicators', 'Indicateurs clés')}>
                    <div className="cx-kpi">
                        <span className="cx-kpi-label"><CalendarOutlined /> {tr('Exam day', 'Jour de l’examen')}</span>
                        {examIn != null && examIn >= 0 ? (
                            <>
                                <strong className="cx-kpi-val">{examIn === 0 ? tr('Today', 'Aujourd’hui') : tr(`${examIn} days`, `${examIn} jours`)}</strong>
                                <span className="cx-kpi-meta">{longDate(goal?.exam_date, locale)}</span>
                            </>
                        ) : (
                            <>
                                <strong className="cx-kpi-val is-muted">{examIn != null ? tr('Passed', 'Passé') : tr('Not set', 'Non définie')}</strong>
                                <button type="button" className="cx-kpi-link" onClick={() => setGoalOpen(true)}>
                                    {examIn != null ? tr('Update date', 'Modifier la date') : tr('Set exam date', 'Définir une date')} <RightOutlined />
                                </button>
                            </>
                        )}
                    </div>

                    <div className="cx-kpi">
                        <span className="cx-kpi-label"><SafetyCertificateOutlined /> {tr('Skills measured', 'Compétences évaluées')}</span>
                        <strong className="cx-kpi-val">{data.level.skills_measured} <em>/ 4</em></strong>
                        <div className="cx-pips" aria-hidden="true">
                            {SKILL_ORDER.map(k => (
                                <span key={k} className={`cx-pip${skillsBy[k]?.estimate ? ' is-on' : ''}`} />
                            ))}
                        </div>
                    </div>

                    <div className="cx-kpi">
                        <span className="cx-kpi-label"><TrophyOutlined /> {tr('Simulations done', 'Épreuves terminées')}</span>
                        <strong className="cx-kpi-val">{data.activity.total}</strong>
                        <span className="cx-kpi-meta">{tr(`${data.activity.last_30_days} in last 30 days`, `${data.activity.last_30_days} sur 30 jours`)}</span>
                    </div>

                    <div className="cx-kpi">
                        <span className="cx-kpi-label"><ClockCircleOutlined /> {tr('Practice time', 'Temps d’entraînement')}</span>
                        <strong className="cx-kpi-val">{minutesText(data.activity.minutes)}</strong>
                        <span className="cx-kpi-meta">
                            {data.activity.last_at ? tr(`Last: ${agoText(data.activity.last_at, tr, locale)}`, `Dernier : ${agoText(data.activity.last_at, tr, locale)}`) : tr('No activity yet', 'Aucune activité')}
                        </span>
                    </div>
                </section>

                {/* ── Skills ── */}
                <section aria-label={tr('Your four skills', 'Vos quatre compétences')}>
                    <div className="cx-section-head">
                        <h2>{tr('Your four skills', 'Vos quatre compétences')}</h2>
                        <span>{tr(`${openSkills}/4 open to you · levels estimated from your three latest results`, `${openSkills}/4 ouvertes · niveaux estimés à partir de vos trois derniers résultats`)}</span>
                    </div>
                    <div className="cx-skills">
                        {SKILL_ORDER.map(k => {
                            const s = skillsBy[k];
                            const meta = SKILLS[k];
                            const a = availability[k];
                            const est = s?.estimate;
                            const tone = toneFor(est?.nclc, target);
                            const ms = skillMilestone(k, est?.score, est?.nclc, target);

                            return (
                                <article key={k} className={`cx-skill${a.open ? '' : ' is-locked'}`} style={skillStyle(k)}>
                                    <div className="cx-skill-top">
                                        <span className="cx-skill-icon" aria-hidden>{ICON[k]}</span>
                                        <div className="cx-skill-name">
                                            <strong>{skillName(k, lang)}</strong>
                                            <span>{skillOther(k, lang)}</span>
                                        </div>
                                        {a.open ? (
                                            a.endsIn != null && a.endsIn <= 7
                                                ? <span className="cx-state is-warn"><ClockCircleOutlined /> {a.endsIn <= 0 ? tr('Ends today', 'Se termine aujourd’hui') : tr(`${a.endsIn}d left`, `${a.endsIn} j restants`)}</span>
                                                : <span className="cx-state is-open"><CheckCircleFilled /> {tr('Open', 'Ouvert')}</span>
                                        ) : <span className="cx-state"><LockOutlined /> {a.ended ? tr('Ended', 'Terminé') : tr('Locked', 'Verrouillé')}</span>}
                                    </div>

                                    <div className="cx-skill-level">
                                        {est ? (
                                            <>
                                                <div className="cx-skill-main">
                                                    {est.cefr ? (
                                                        <>
                                                            <b>{est.cefr}</b>
                                                            <span className="cx-skill-subscore">{scoreText(est.score, meta.max)} {scoreUnit(meta.max)}</span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <b>{scoreText(est.score, meta.max)}</b>
                                                            <span className="cx-skill-subscore">{scoreUnit(meta.max)}</span>
                                                        </>
                                                    )}
                                                </div>
                                                <Sparkline points={s?.trend || []} color={meta.color} />
                                                <span className={`cx-nclc is-${tone}`}>{est.nclc != null ? `NCLC ${est.nclc}` : tr('Below NCLC 4', 'Sous NCLC 4')}</span>
                                            </>
                                        ) : (
                                            <div className="cx-skill-empty">
                                                <span className="cx-skill-none">{tr('Not assessed yet', 'Non évaluée')}</span>
                                                <span className="cx-skill-fmt">{skillFormat(k, lang)}</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="cx-skill-meter">
                                        <div className="cx-skill-meter-bar" aria-hidden="true">
                                            <span className={ms.reached ? 'is-reached' : ''} style={{ width: `${ms.progressPct}%` }} />
                                        </div>
                                        <div className="cx-skill-meter-txt">
                                            <span>
                                                {est
                                                    ? `${scoreText(est.score, meta.max)} / ${scoreText(ms.goalScore, meta.max)}`
                                                    : `${tr('Cutoff', 'Seuil')} : ${scoreText(ms.goalScore, meta.max)} ${meta.max === 699 ? 'pts' : '/20'}`}
                                            </span>
                                            <b>
                                                {ms.reached
                                                    ? tr(`NCLC ${ms.goalNclc} reached`, `NCLC ${ms.goalNclc} atteint`)
                                                    : est
                                                        ? `+${scoreText(ms.missing, meta.max)} ${tr(`to NCLC ${ms.goalNclc}`, `pour NCLC ${ms.goalNclc}`)}`
                                                        : `NCLC ${ms.goalNclc}`}
                                            </b>
                                        </div>
                                    </div>

                                    <dl className="cx-skill-facts">
                                        <div><dt>{tr('Best', 'Meilleur')}</dt><dd>{s?.best ? <>{scoreText(s.best.score, meta.max)}<em> {scoreUnit(meta.max)}</em></> : '—'}</dd></div>
                                        <div><dt>{tr('Results', 'Résultats')}</dt><dd>{s?.attempts ?? 0}</dd></div>
                                        <div><dt>{tr('Last', 'Dernier')}</dt><dd>{s?.last_at ? agoText(s.last_at, tr, locale) : '—'}</dd></div>
                                    </dl>

                                    <div className="cx-skill-foot">
                                        <span className="cx-skill-hint">
                                            {!a.open
                                                ? (a.ended ? tr('Access ended', 'Accès terminé') : tr('Not opened yet', 'Pas encore ouvert'))
                                                : a.total ? tr(`${a.available} of ${a.total} open`, `${a.available} sur ${a.total} ouvertes`) : skillFormat(k, lang)}
                                        </span>
                                        <button
                                            type="button"
                                            className="cx-skill-btn"
                                            disabled={!a.open}
                                            onClick={() => navigate(`/app/exam-practice?skill=${k}`)}
                                        >
                                            {tr('Practise', 'S’entraîner')} <ArrowRightOutlined />
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </section>

                {/* ── Progress, results, credits, access, cutoff reference ── */}
                <div className="cx-grid">
                    <div className="cx-col">
                        <section className="cx-card">
                            <div className="cx-card-head cx-card-head-wrap">
                                <div>
                                    <h2 className="cx-card-title">{tr('Performance & progress', 'Performance et progression')}</h2>
                                    <div className="cx-card-sub">
                                        {activeChart === 'skills'
                                            ? tr('Current estimated score per skill relative to the official scale', 'Score estimé actuel par compétence sur l’échelle officielle')
                                            : tr('Score of each simulation over time, as a share of the maximum', 'Score de chaque épreuve dans le temps, en part du maximum')}
                                    </div>
                                </div>
                                <Segmented
                                    size="small"
                                    value={activeChart}
                                    onChange={v => setChartMode(v as ChartMode)}
                                    options={[
                                        { value: 'skills', label: tr('By skill', 'Par compétence') },
                                        { value: 'time', label: tr('Over time', 'Dans le temps') },
                                    ]}
                                />
                            </div>
                            <div className="cx-card-body">
                                {activeChart === 'skills' ? (
                                    <SkillComparison
                                        skills={skillsBy}
                                        target={target}
                                        availability={availability}
                                        onOpenSkill={k => navigate(`/app/exam-practice?skill=${k}`)}
                                    />
                                ) : (
                                    <ProgressChart skills={data.skills} target={target} />
                                )}
                            </div>
                        </section>

                        <section className="cx-card">
                            <div className="cx-card-head cx-card-head-wrap">
                                <div>
                                    <h2 className="cx-card-title">{tr('Latest results', 'Derniers résultats')}</h2>
                                    <div className="cx-card-sub">{tr('Open any result to inspect its detailed correction', 'Ouvrez un résultat pour consulter sa correction détaillée')}</div>
                                </div>
                                <div className="cx-results-actions">
                                    {data.recent.length > 0 && (
                                        <div className="cx-filter-pills" role="group" aria-label={tr('Filter by skill', 'Filtrer par compétence')}>
                                            <button
                                                type="button"
                                                className={resultFilter === 'all' ? 'is-on' : ''}
                                                onClick={() => setResultFilter('all')}
                                            >
                                                {tr('All', 'Tout')}
                                            </button>
                                            {SKILL_ORDER.map(k => (
                                                <button
                                                    key={k}
                                                    type="button"
                                                    className={resultFilter === k ? 'is-on' : ''}
                                                    onClick={() => setResultFilter(k)}
                                                >
                                                    {SKILLS[k].short}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                    <button type="button" className="cx-link" onClick={() => navigate('/app/exam-results')}>
                                        {tr('All results', 'Tous les résultats')} <RightOutlined />
                                    </button>
                                </div>
                            </div>
                            {data.recent.length === 0 ? (
                                <div className="cx-empty">
                                    <HistoryOutlined />
                                    <strong>{tr('No result yet', 'Aucun résultat pour l’instant')}</strong>
                                    <span>{tr('Finish a practice series or simulation and your score appears here.', 'Terminez une série ou une simulation et votre score apparaîtra ici.')}</span>
                                    <Button type="primary" onClick={() => navigate('/app/exam-practice')}>{tr('Start practising', 'Commencer à s’entraîner')}</Button>
                                </div>
                            ) : filteredRecent.length === 0 ? (
                                <div className="cx-empty-note">{tr('No recent results for this skill.', 'Aucun résultat récent pour cette compétence.')}</div>
                            ) : (
                                <ul className="cx-results">
                                    {filteredRecent.map((r: Attempt) => (
                                        <li key={`${r.skill}-${r.id}`}>
                                            <button
                                                type="button"
                                                className="cx-result"
                                                style={skillStyle(r.skill)}
                                                onClick={() => navigate(`/app/exam-results?open=${r.skill}-${r.id}`)}
                                            >
                                                <span className="cx-result-icon" aria-hidden>{ICON[r.skill]}</span>
                                                <span className="cx-result-main">
                                                    <span className="cx-result-title">{r.title || skillName(r.skill, lang)}</span>
                                                    <span className="cx-result-meta">
                                                        {skillName(r.skill, lang)} · {agoText(r.at, tr, locale)}
                                                        {r.duration_seconds ? ` · ${durationText(r.duration_seconds)}` : ''}
                                                    </span>
                                                </span>
                                                <span className="cx-result-score">
                                                    <b>{scoreText(r.score, r.max)}</b><em>{scoreUnit(r.max)}</em>
                                                </span>
                                                <span className="cx-result-badges">
                                                    <span className="cx-level-tag">{r.cefr || '—'}</span>
                                                    <span className={`cx-nclc is-${toneFor(r.nclc, target)}`}>
                                                        {r.nclc != null ? `NCLC ${r.nclc}` : '< NCLC 4'}
                                                    </span>
                                                </span>
                                                <RightOutlined className="cx-chev" />
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    </div>

                    <div className="cx-col">
                        {data.credits && (
                            <section className="cx-card">
                                <div className="cx-card-head">
                                    <div>
                                        <h2 className="cx-card-title"><ThunderboltOutlined /> {tr('AI correction credits', 'Crédits de correction IA')}</h2>
                                        <div className="cx-card-sub">{tr('One credit per new writing or speaking simulation', 'Un crédit par nouvelle simulation écrite ou orale')}</div>
                                    </div>
                                </div>
                                <div className="cx-credits">
                                    {(['ee', 'eo'] as const).map(k => {
                                        const n = data.credits![k];
                                        const canStart = availability[k].open && n > 0;
                                        return (
                                            <button
                                                key={k}
                                                type="button"
                                                disabled={!canStart}
                                                className={`cx-credit cx-credit-btn${n <= 0 ? ' is-empty' : ''}`}
                                                style={skillStyle(k)}
                                                onClick={() => navigate(`/app/exam-practice?skill=${k}`)}
                                            >
                                                <span className="cx-credit-icon" aria-hidden>{ICON[k]}</span>
                                                <div>
                                                    <b>{n}</b>
                                                    <span>{skillName(k, lang)}</span>
                                                </div>
                                                {canStart && <RightOutlined className="cx-credit-go" />}
                                            </button>
                                        );
                                    })}
                                </div>
                                {(data.credits.ee <= 0 || data.credits.eo <= 0 || data.credit_schedule?.next_renewal_at) && (
                                    <div className="cx-card-foot" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', alignItems: 'center' }}>
                                        {data.credit_schedule?.next_renewal_at ? (
                                            <span className="cx-muted">
                                                {tr(
                                                    `Next monthly refill (+${data.credit_schedule.monthly_ee} EE · +${data.credit_schedule.monthly_eo} EO): ${dateText(data.credit_schedule.next_renewal_at, true, lang === 'fr' ? 'fr-FR' : 'en-GB')} (cycle ${data.credit_schedule.cycles_granted}/${data.credit_schedule.total_cycles})`,
                                                    `Prochain renouvellement (+${data.credit_schedule.monthly_ee} EE · +${data.credit_schedule.monthly_eo} EO) : ${dateText(data.credit_schedule.next_renewal_at, true, 'fr-FR')} (mois ${data.credit_schedule.cycles_granted}/${data.credit_schedule.total_cycles})`,
                                                )}
                                            </span>
                                        ) : (data.credits.ee <= 0 || data.credits.eo <= 0) ? (
                                            <span className="cx-muted">
                                                {data.role === 'learner'
                                                    ? tr('Out of credits? Renew or upgrade your plan to add more.', 'Plus de crédits ? Renouvelez ou mettez à niveau votre formule.')
                                                    : tr(`Out of credits? ${Opener} can add more.`, `Plus de crédits ? ${Opener} peut en ajouter.`)}
                                            </span>
                                        ) : null}
                                        {data.role === 'learner' && (data.credits.ee <= 0 || data.credits.eo <= 0) && (
                                            <Button
                                                size="small"
                                                type="link"
                                                style={{ padding: 0, height: 'auto', fontWeight: 700 }}
                                                href={lang === 'fr' ? '/fr/apprendre/abonnement/' : '/learn/subscription/'}
                                            >
                                                {tr('Manage plan', 'Gérer l’abonnement')}
                                            </Button>
                                        )}
                                    </div>
                                )}
                            </section>
                        )}

                        <section className="cx-card">
                            <div className="cx-card-head">
                                <div>
                                    <h2 className="cx-card-title">{tr('Your access', 'Vos accès')}</h2>
                                    <div className="cx-card-sub">{tr(`Opened by ${opener}`, `Ouvert par ${opener}`)}</div>
                                </div>
                                <span className="cx-count">{activeItems.length}</span>
                            </div>
                            {activeItems.length === 0 ? (
                                <div className="cx-empty">
                                    <LockOutlined />
                                    <strong>{tr('Nothing is open yet', 'Rien n’est ouvert pour l’instant')}</strong>
                                    <span>{tr(`${Opener} opens the practice content included in your preparation.`, `${Opener} ouvre les entraînements inclus dans votre préparation.`)}</span>
                                </div>
                            ) : (
                                <ul className="cx-access">
                                    {activeItems.slice(0, 8).map(i => {
                                        const left = daysLeft(i.expires_at);
                                        const dest = i.skill ? `/app/exam-practice?skill=${i.skill}` : '/app/exam-practice';
                                        return (
                                            <li key={`${i.type}-${i.id}`} style={i.skill ? skillStyle(i.skill) : undefined}>
                                                <button type="button" className="cx-access-btn" onClick={() => navigate(dest)}>
                                                    <span className="cx-access-dot" aria-hidden />
                                                    <span className="cx-access-main">
                                                        <strong>{i.type === 'category' && i.skill ? tr(`All ${SKILLS[i.skill].english.toLowerCase()} practice`, `Tout l’entraînement en ${SKILLS[i.skill].french.toLowerCase()}`) : i.name}</strong>
                                                        <span>{i.skill ? skillName(i.skill, lang) : tr('Practice', 'Entraînement')}</span>
                                                    </span>
                                                    <span className={`cx-access-end${left != null && left <= 7 ? ' is-warn' : ''}`}>
                                                        {i.expires_at ? <>{tr('until', 'jusqu’au')} {dateText(i.expires_at, false, locale)}</> : tr('No end date', 'Sans date de fin')}
                                                    </span>
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                            {(activeItems.length > 8 || endedItems.length > 0) && (
                                <div className="cx-card-foot">
                                    {activeItems.length > 8 && <span>{tr(`+${activeItems.length - 8} more open`, `+${activeItems.length - 8} autre(s) ouvert(s)`)}</span>}
                                    {endedItems.length > 0 && (
                                        <Tooltip title={endedItems.slice(0, 8).map(i => `${i.name} · ${tr('ended', 'terminé le')} ${dateText(i.expires_at, true, locale)}`).join(' · ')}>
                                            <span className="cx-muted">{tr(`${endedItems.length} item${endedItems.length === 1 ? '' : 's'} ended`, `${endedItems.length} terminé(s)`)}</span>
                                        </Tooltip>
                                    )}
                                </div>
                            )}
                        </section>

                        <section className="cx-card cx-guide">
                            <div className="cx-card-head">
                                <div>
                                    <h2 className="cx-card-title"><SafetyCertificateOutlined /> {tr('TCF Canada score grid', 'Grille officielle TCF Canada')}</h2>
                                    <div className="cx-card-sub">{tr('Minimum score required per skill for each NCLC level', 'Score minimum requis par compétence pour chaque niveau NCLC')}</div>
                                </div>
                            </div>
                            <div className="cx-nclc-table-wrap">
                                <table className="cx-nclc-table">
                                    <thead>
                                        <tr>
                                            <th>NCLC</th>
                                            <th>CE <small>/699</small></th>
                                            <th>CO <small>/699</small></th>
                                            <th>EE·EO <small>/20</small></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {guideLevels.map(n => (
                                            <tr key={n} className={target === n ? 'is-target' : ''}>
                                                <td>
                                                    <span className="cx-nclc-badge">
                                                        NCLC {n}
                                                        {target === n && <AimOutlined aria-label={tr('Target', 'Objectif')} />}
                                                    </span>
                                                </td>
                                                <td>{nclcMinScore('ce', n)}</td>
                                                <td>{nclcMinScore('co', n)}</td>
                                                <td>{nclcMinScore('ee', n)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="cx-card-foot">
                                <span className="cx-muted">
                                    {target && nclcNote(target, lang)
                                        ? <><strong style={{ color: 'var(--cx-ink)' }}>NCLC {target}</strong> · {nclcNote(target, lang)}.</>
                                        : lang === 'fr'
                                            ? 'Le niveau global correspond généralement à votre compétence la plus faible.'
                                            : 'Immigration programmes generally evaluate your lowest of the four skills.'}
                                </span>
                            </div>
                        </section>
                    </div>
                </div>

                <Modal
                    open={goalOpen}
                    onCancel={() => setGoalOpen(false)}
                    footer={null}
                    destroyOnHidden
                    centered
                    width={520}
                    title={<div className="cx-modal-title"><AimOutlined /> {tr('My exam goal', 'Mon objectif d’examen')}</div>}
                    rootClassName="cx-modal"
                >
                    <p className="cx-modal-lead">{tr('Everything in your exam space is measured against this goal.', 'Tout votre espace examen se mesure à cet objectif.')}</p>
                    <ExamGoalEditor
                        goal={goal}
                        onCancel={() => setGoalOpen(false)}
                        onSaved={g => { setData(d => (d ? { ...d, goal: g } : d)); setGoalOpen(false); }}
                    />
                </Modal>
            </div>
        </ConfigProvider>
    );
};

export default CandidateDashboard;
