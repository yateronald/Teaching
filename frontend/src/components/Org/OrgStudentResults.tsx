import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Button, Input, Segmented, Skeleton } from 'antd';
import {
  ArrowLeftOutlined, AudioOutlined, BarChartOutlined, EyeOutlined, FileTextOutlined,
  FormOutlined, HistoryOutlined, ReadOutlined, ReloadOutlined, RightOutlined,
  SafetyCertificateOutlined, SearchOutlined, SendOutlined, SoundOutlined,
  ThunderboltOutlined, TrophyOutlined, UserOutlined, WarningOutlined,
} from '@ant-design/icons';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip as ChartTooltip, XAxis, YAxis } from 'recharts';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTr } from '../../utils/useTr';
import AttemptReview from '../Candidate/AttemptReview';
import {
  EXAM_LABEL, SKILLS as SKILL_META, SKILL_ORDER, agoText, dateText, durationText,
  minutesText, scoreText, scoreUnit, skillName as skillLabel,
  type Attempt, type Overview, type SkillKey, type SkillSummary,
} from '../Candidate/candidateModel';
import { call, errorText, personName } from './orgModel';
import { Credits, Empty } from './OrgUi';
import '../Candidate/Candidate.css';
import './Org.css';
import './OrgResults.css';

/* ══════════════════════════════════════════
   COMPANY SPACE — INDIVIDUAL STUDENT RESULTS DASHBOARD
   Executive summary across all taken exams, 4-skill cards (CE, CO, EE, EO),
   score progression chart, and complete list of exam simulations where each
   attempt opens the exact learner feedback & AI correction drawer.
══════════════════════════════════════════ */

interface StudentDetailResponse {
  learner: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    is_active: boolean;
    created_at: string;
    invitation_pending: boolean;
    groups: { id: number; name: string }[];
  };
  overview: Overview;
  results: Attempt[];
  counts?: Record<SkillKey, number>;
}

const ICON: Record<SkillKey, React.ReactNode> = {
  ce: <ReadOutlined />,
  co: <SoundOutlined />,
  ee: <FormOutlined />,
  eo: <AudioOutlined />,
};

const skillStyle = (k: SkillKey) => ({
  '--sk': SKILL_META[k].color,
  '--sk-soft': SKILL_META[k].soft,
  '--sk-line': SKILL_META[k].line,
} as React.CSSProperties);

type Filter = 'all' | SkillKey;

const Sparkline: React.FC<{ points: SkillSummary['trend']; color: string }> = ({ points, color }) => {
  if (points.length < 2) return <div className="ogr-spark is-empty" aria-hidden />;
  const w = 112;
  const h = 34;
  const pad = 3;
  const xs = points.map((_, i) => pad + (i * (w - pad * 2)) / (points.length - 1));
  const ys = points.map(p => h - pad - ((p.percent ?? 0) / 100) * (h - pad * 2));
  const d = xs.map((x, i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${ys[i].toFixed(1)}`).join(' ');
  return (
    <svg className="ogr-spark" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden>
      <path d={`${d} L${xs[xs.length - 1]},${h} L${xs[0]},${h} Z`} fill={color} opacity="0.1" />
      <path d={d} fill="none" stroke={color} strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <circle cx={xs[xs.length - 1]} cy={ys[ys.length - 1]} r="2.8" fill={color} />
    </svg>
  );
};

const NclcScale: React.FC<{ value: number | null; target: number | null }> = ({ value, target }) => {
  const pos = (n: number) => `${((Math.min(10, Math.max(3, n)) - 3) / 7) * 100}%`;
  return (
    <div aria-hidden>
      <div className="ogr-scale-track">
        {value != null && <span className="ogr-scale-fill" style={{ width: pos(value) }} />}
        {target != null && <span className="ogr-scale-target" style={{ left: pos(target) }} />}
      </div>
      <div className="ogr-scale-ticks">
        {[4, 5, 6, 7, 8, 9, 10].map(n => <span key={n} style={{ left: pos(n) }}>{n}</span>)}
      </div>
    </div>
  );
};

const ChartTip: React.FC<{ active?: boolean; payload?: { payload: { t: number; v: number; score: number; skill: SkillKey } }[] }> = ({ active, payload }) => {
  const { lang, locale } = useTr();
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  const s = SKILL_META[p.skill];
  return (
    <div className="cx-chart-tip">
      <span className="cx-dot" style={{ background: s.color }} />
      <div>
        <strong>{s.short} · {skillLabel(p.skill, lang)} ({p.v}%)</strong>
        <span>{scoreText(p.score, s.max)} {scoreUnit(s.max)} · {dateText(new Date(p.t).toISOString(), true, locale)}</span>
      </div>
    </div>
  );
};

const StudentProgressChart: React.FC<{ skills: SkillSummary[] }> = ({ skills }) => {
  const { tr, lang, locale } = useTr();
  const [hidden, setHidden] = useState<SkillKey[]>([]);
  const series = skills
    .filter(s => s.trend.length > 0)
    .map(s => ({
      skill: s.skill,
      data: s.trend.map(p => ({ t: new Date(p.at).getTime(), v: p.percent, score: p.score, skill: s.skill })),
    }));
  const allTimes = series.flatMap(s => s.data.map(d => d.t));

  if (allTimes.length < 2) {
    return (
      <div className="cx-empty-note">
        {tr(
          'The progression curve appears once this student has completed at least two exams.',
          'La courbe de progression apparaît dès que l’apprenant a terminé au moins deux examens.'
        )}
      </div>
    );
  }
  let min = Math.min(...allTimes);
  let max = Math.max(...allTimes);
  if (min === max) { min -= 86_400_000; max += 86_400_000; }

  return (
    <>
      <div className="cx-legend" role="group" aria-label={tr('Filter skills on chart', 'Filtrer les compétences')}>
        {series.map(s => {
          const off = hidden.includes(s.skill);
          return (
            <button
              key={s.skill}
              type="button"
              className={`cx-legend-item${off ? ' is-off' : ''}`}
              aria-pressed={!off}
              onClick={() => setHidden(h => (off ? h.filter(k => k !== s.skill) : [...h, s.skill]))}
            >
              <span className="cx-dot" style={{ background: SKILL_META[s.skill].color }} />
              {SKILL_META[s.skill].short} · {skillLabel(s.skill, lang)}
            </button>
          );
        })}
      </div>
      <div className="cx-chart">
        <ResponsiveContainer width="100%" height={235}>
          <LineChart margin={{ top: 10, right: 14, bottom: 0, left: -14 }}>
            <CartesianGrid stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="t"
              type="number"
              scale="time"
              domain={[min, max]}
              allowDuplicatedCategory={false}
              tickFormatter={t => dateText(new Date(t).toISOString(), false, locale)}
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
              minTickGap={28}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
              tickFormatter={v => `${v}%`}
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
              width={48}
            />
            <ChartTooltip content={<ChartTip />} cursor={{ stroke: '#e2e8f0' }} />
            {series.filter(s => !hidden.includes(s.skill)).map(s => (
              <Line
                key={s.skill}
                data={s.data}
                dataKey="v"
                name={skillLabel(s.skill, lang)}
                type="monotone"
                stroke={SKILL_META[s.skill].color}
                strokeWidth={2.2}
                dot={{ r: 3.5, strokeWidth: 1.5, fill: '#fff' }}
                activeDot={{ r: 5.5 }}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );
};

const OrgStudentResults: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { apiCall } = useAuth();
  const { tr, lang, locale } = useTr();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();

  const [data, setData] = useState<StudentDetailResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>(() => (
    SKILL_ORDER.includes(params.get('skill') as SkillKey) ? (params.get('skill') as SkillKey) : 'all'
  ));
  const [search, setSearch] = useState('');
  const [review, setReview] = useState<(Pick<Attempt, 'skill' | 'id'> & Partial<Attempt>) | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      setData(await call<StudentDetailResponse>(apiCall, `/org/learners/${id}`));
    } catch (e) {
      setError(errorText(e, tr));
    }
  }, [apiCall, id, tr]);

  useEffect(() => { load(); }, [load]);

  // Support deep link ?open=ee-12
  useEffect(() => {
    const open = params.get('open');
    const m = open?.match(/^(ce|co|ee|eo)-(\d+)$/);
    if (m) {
      const found = data?.results.find(r => r.skill === m[1] && r.id === Number(m[2]));
      setReview(found || { skill: m[1] as SkillKey, id: Number(m[2]) });
      setParams(p => { p.delete('open'); return p; }, { replace: true });
    }
  }, [params, setParams, data]);

  const counts = useMemo<Record<SkillKey, number>>(() => {
    if (data?.counts) return data.counts;
    const out: Record<SkillKey, number> = { ce: 0, co: 0, ee: 0, eo: 0 };
    (data?.results || []).forEach(r => { out[r.skill] += 1; });
    return out;
  }, [data]);

  const filteredResults = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (data?.results || []).filter(r => {
      if (filter !== 'all' && r.skill !== filter) return false;
      if (q) {
        const hay = `${r.title || ''} ${SKILL_META[r.skill].short} ${skillLabel(r.skill, lang)} ${r.cefr || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [data, filter, search, lang]);

  const learnerId = data?.learner.id;
  const endpointFor = useCallback(
    (skill: SkillKey, attemptId: number) => `/org/learners/${learnerId}/results/${skill}/${attemptId}`,
    [learnerId]
  );
  const ceImageUrlFor = useCallback(
    (questionId: number) => `/org/learners/${learnerId}/ce/questions/${questionId}/image`,
    [learnerId]
  );
  const coMediaUrlFor = useCallback(
    (questionId: number, kind: 'image' | 'audio') => `/org/learners/${learnerId}/co/questions/${questionId}/${kind}`,
    [learnerId]
  );

  if (error) {
    return (
      <div className="og is-company ogr">
        <button type="button" className="og-back" onClick={() => navigate('/app/org/results')}>
          <ArrowLeftOutlined /> {tr('All student results', 'Tous les résultats')}
        </button>
        <section className="og-card">
          <Empty
            icon={<WarningOutlined />}
            title={tr('This student’s results could not be loaded', 'Les résultats de cet apprenant n’ont pas pu être chargés')}
            text={error}
            action={<Button icon={<ReloadOutlined />} onClick={load}>{tr('Try again', 'Réessayer')}</Button>}
          />
        </section>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="og is-company ogr">
        <Skeleton active paragraph={{ rows: 12 }} />
      </div>
    );
  }

  const { learner, overview, results } = data;
  const fullName = personName(learner);
  const initials = `${learner.first_name?.[0] ?? ''}${learner.last_name?.[0] ?? ''}`.toUpperCase() || '?';
  const skillsBy = Object.fromEntries(overview.skills.map(s => [s.skill, s])) as Record<SkillKey, SkillSummary>;
  const weakest = overview.level.weakest ? SKILL_META[overview.level.weakest] : null;
  const targetNclc = overview.goal?.target_nclc ?? null;
  const totalExams = results.length;
  const credits = overview.credits || { ee: 0, eo: 0 };

  const filterOptions: { value: Filter; label: React.ReactNode }[] = [
    { value: 'all', label: <span className="cx-seg-label">{tr('All', 'Tout')} <b>{totalExams}</b></span> },
    ...SKILL_ORDER.map(k => ({
      value: k as Filter,
      label: <span className="cx-seg-label">{SKILL_META[k].short} <b>{counts[k]}</b></span>,
    })),
  ];

  return (
    <div className="og is-company ogr">
      <button type="button" className="og-back" onClick={() => navigate('/app/org/results')}>
        <ArrowLeftOutlined /> {tr('All student results', 'Tous les résultats')}
      </button>

      {/* ── Executive Student Summary Hero ── */}
      <section className="ogr-hero" aria-label={tr('Student exam summary', 'Synthèse des examens de l’apprenant')}>
        <div className="ogr-hero-block">
          <span className="ogr-hero-eyebrow">
            <UserOutlined /> {tr('Student performance report', 'Bilan individuel')}
          </span>
          <div className="ogr-student-id">
            <span className="ogr-hero-avatar" aria-hidden>{initials}</span>
            <div className="ogr-student-id-text">
              <h1 title={fullName}>{fullName}</h1>
              <span title={learner.email}>{learner.email}</span>
            </div>
          </div>
          <div className="ogr-hero-tags">
            <span className={`ogr-hero-tag${learner.is_active ? '' : ' is-off'}`}>
              {learner.is_active
                ? (learner.invitation_pending ? tr('Not signed in yet', 'Jamais connecté') : tr('Active learner', 'Apprenant actif'))
                : tr('Deactivated', 'Désactivé')}
            </span>
            {learner.groups.map(g => <span key={g.id} className="ogr-hero-tag">{g.name}</span>)}
          </div>
          <div className="ogr-hero-actions">
            <button type="button" className="ogr-hero-btn" onClick={() => navigate(`/app/org/learners/${learner.id}`)}>
              <UserOutlined /> {tr('Manage account', 'Gérer le compte')}
            </button>
            {learner.is_active && (
              <button type="button" className="ogr-hero-btn is-solid" onClick={() => navigate(`/app/org/assignments?new=1&learners=${learner.id}`)}>
                <SendOutlined /> {tr('Assign exams', 'Attribuer des examens')}
              </button>
            )}
          </div>
        </div>

        <div className="ogr-hero-block">
          <span className="ogr-hero-eyebrow">
            <SafetyCertificateOutlined /> {tr('Estimated overall level', 'Niveau global estimé')}
          </span>
          <div className="ogr-hero-level-row">
            <div className="ogr-hero-level-val">
              {overview.level.nclc != null ? (
                <>
                  <b>NCLC {overview.level.nclc}</b>
                  <span>{tr('Lowest of the four skills', 'Compétence la plus faible sur 4')}</span>
                </>
              ) : overview.level.below_4 ? (
                <>
                  <b>{tr('Below NCLC 4', 'Sous NCLC 4')}</b>
                  <span>{tr('Lowest of the four skills', 'Compétence la plus faible sur 4')}</span>
                </>
              ) : (
                <>
                  <b className="is-empty">-</b>
                  <span>{tr(`${overview.level.skills_measured} of 4 skills measured`, `${overview.level.skills_measured} compétence(s) sur 4 évaluée(s)`)}</span>
                </>
              )}
            </div>
            <div className="ogr-hero-target">
              <span>{overview.goal?.target_exam ? EXAM_LABEL[overview.goal.target_exam] : tr('Goal', 'Objectif')}</span>
              <b>{targetNclc ? `NCLC ${targetNclc}` : tr('No target set', 'Non défini')}</b>
            </div>
          </div>
          <NclcScale value={overview.level.nclc} target={targetNclc} />
          <span className="ogr-hero-note">
            {overview.level.skills_measured < 4
              ? tr('Complete simulations in all four skills (CE, CO, EE, EO) for a complete NCLC profile.', 'Complétez les 4 compétences (CE, CO, EE, EO) pour obtenir un profil NCLC complet.')
              : weakest
                ? tr(
                    `Priority focus: ${weakest.english} (${weakest.short}) currently determines the overall level.`,
                    `Priorité : ${weakest.french} (${weakest.short}) détermine actuellement le niveau global.`
                  )
                : tr('Balanced profile across all four exam skills.', 'Profil équilibré sur les quatre compétences.')}
          </span>
        </div>

        <div className="ogr-hero-block">
          <span className="ogr-hero-eyebrow">
            <TrophyOutlined /> {tr('Exam activity', 'Activité d’examen')}
          </span>
          <div className="ogr-hero-stats">
            <div className="ogr-hero-stat">
              <b>{overview.activity.total}</b>
              <span>{tr('Total exams', 'Examens passés')}</span>
            </div>
            <div className="ogr-hero-stat">
              <b>{overview.activity.last_30_days}</b>
              <span>{tr('Last 30 days', '30 derniers jours')}</span>
            </div>
            <div className="ogr-hero-stat">
              <b>{minutesText(overview.activity.minutes)}</b>
              <span>{tr('Practice time', 'Temps passé')}</span>
            </div>
            <div className="ogr-hero-stat">
              <b>{overview.activity.last_at ? agoText(overview.activity.last_at, tr, locale) : '-'}</b>
              <span>{tr('Last exam', 'Dernier examen')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4-Skill Summary Dashboard Cards (CE, CO, EE, EO) ── */}
      <section className="ogr-skills-grid" aria-label={tr('Summary across CE, CO, EE and EO', 'Résumé CE, CO, EE et EO')}>
        {SKILL_ORDER.map(k => {
          const s = skillsBy[k];
          const meta = SKILL_META[k];
          const est = s?.estimate;
          const active = filter === k;
          return (
            <button
              key={k}
              type="button"
              className={`ogr-skill-card${active ? ' is-active' : ''}`}
              style={skillStyle(k)}
              aria-pressed={active}
              onClick={() => setFilter(active ? 'all' : k)}
            >
              <div className="ogr-sk-tile-top">
                <span className="ogr-sk-icon" aria-hidden>{ICON[k]}</span>
                <span className="ogr-sk-label">
                  <strong>{skillLabel(k, lang)}</strong>
                  <span>{tr(`${s?.attempts ?? 0} simulation${(s?.attempts ?? 0) === 1 ? '' : 's'}`, `${s?.attempts ?? 0} simulation${(s?.attempts ?? 0) === 1 ? '' : 's'}`)}</span>
                </span>
                <span className="ogr-sk-code">{meta.short}</span>
              </div>

              <div className="ogr-skill-card-level">
                <div className="ogr-skill-card-grade">
                  {est ? (
                    <>
                      <b>{est.cefr}</b>
                      <span className="ogr-nclc-chip">
                        {est.nclc != null ? `NCLC ${est.nclc}` : tr('< NCLC 4', '< NCLC 4')}
                      </span>
                    </>
                  ) : (
                    <span className="is-empty">{tr('No exam yet', 'Aucun examen')}</span>
                  )}
                </div>
                <Sparkline points={s?.trend || []} color={meta.color} />
              </div>

              <dl className="ogr-skill-facts">
                <div>
                  <dt>{tr('Estimated', 'Estimé')}</dt>
                  <dd>{est ? <>{scoreText(est.score, meta.max)}<em> {scoreUnit(meta.max)}</em></> : '-'}</dd>
                </div>
                <div>
                  <dt>{tr('Best', 'Meilleur')}</dt>
                  <dd>{s?.best ? <>{scoreText(s.best.score, meta.max)}<em> {scoreUnit(meta.max)}</em></> : '-'}</dd>
                </div>
                <div>
                  <dt>{tr('Latest', 'Dernier')}</dt>
                  <dd>{s?.latest ? <>{scoreText(s.latest.score, meta.max)}<em> {scoreUnit(meta.max)}</em></> : '-'}</dd>
                </div>
              </dl>
            </button>
          );
        })}
      </section>

      {/* ── Analytics Row: Progression Curve + Skill Distribution Summary ── */}
      <div className="og-grid">
        <section className="og-card og-span-7">
          <div className="og-card-head">
            <span className="og-card-title"><BarChartOutlined /> {tr('Score progression', 'Évolution des scores')}</span>
            <span className="og-card-note">{tr('Normalized percentage across CE, CO, EE, EO', 'Score normalisé sur CE, CO, EE, EO')}</span>
          </div>
          <div className="og-card-body">
            <StudentProgressChart skills={overview.skills} />
          </div>
        </section>

        <section className="og-card og-span-5">
          <div className="og-card-head">
            <span className="og-card-title"><FileTextOutlined /> {tr('Skill readiness overview', 'État par compétence')}</span>
            <span className="og-card-note">{tr('Based on last 3 exams', 'Sur les 3 derniers examens')}</span>
          </div>
          <div className="og-card-body ogr-breakdown">
            {SKILL_ORDER.map(k => {
              const s = skillsBy[k];
              const meta = SKILL_META[k];
              const pct = s?.estimate?.percent ?? 0;
              return (
                <div key={k} className="ogr-break-row" style={skillStyle(k)}>
                  <span className="ogr-sk-code">{meta.short}</span>
                  <div className="ogr-break-main">
                    <div className="ogr-break-head">
                      <strong>{skillLabel(k, lang)}</strong>
                      <span>
                        {s?.attempts
                          ? tr(`${s.attempts} taken · last ${agoText(s.last_at, tr, locale)}`, `${s.attempts} passé(s) · dernier ${agoText(s.last_at, tr, locale)}`)
                          : tr('Not attempted', 'Non passé')}
                      </span>
                    </div>
                    <div className="ogr-sk-bar"><span style={{ width: `${pct}%` }} /></div>
                  </div>
                  <span className="ogr-break-score">
                    {s?.estimate ? `${s.estimate.cefr}${s.estimate.nclc != null ? ` · N${s.estimate.nclc}` : ''}` : '-'}
                  </span>
                </div>
              );
            })}

            <div className="ogr-meta-strip">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <ThunderboltOutlined style={{ color: 'var(--x-accent)' }} />
                {tr('Remaining AI credits:', 'Crédits IA restants :')} <Credits ee={credits.ee} eo={credits.eo} />
              </span>
              {overview.goal?.exam_date && (
                <span>
                  {tr('Exam date:', 'Date d’examen :')} <strong>{dateText(overview.goal.exam_date, true, locale)}</strong>
                </span>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* ── Complete List of Taken Exam Simulations (EE, EO, CE, CO) ── */}
      <section className="og-card">
        <div className="og-card-head">
          <span className="og-card-title">
            <HistoryOutlined /> {tr('All exam simulations & feedback', 'Toutes les simulations d’examen et corrections')}
          </span>
          <span className="og-card-note">
            {tr('Click any simulation to open full feedback', 'Cliquez sur une simulation pour ouvrir le bilan complet')}
          </span>
        </div>

        <div className="ogr-sim-toolbar">
          <Segmented<Filter> value={filter} onChange={setFilter} options={filterOptions} className="cx-filter" />
          <div className="ogr-sim-toolbar-right">
            <Input
              allowClear
              size="middle"
              style={{ width: 240 }}
              prefix={<SearchOutlined />}
              placeholder={tr('Search exam title...', 'Rechercher un examen...')}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <span className="og-muted">
              {tr(`${filteredResults.length} simulation${filteredResults.length === 1 ? '' : 's'}`, `${filteredResults.length} simulation${filteredResults.length === 1 ? '' : 's'}`)}
            </span>
          </div>
        </div>

        <div className="og-card-body is-flush">
          {filteredResults.length === 0 ? (
            <Empty
              icon={<HistoryOutlined />}
              title={results.length === 0
                ? tr('No exam simulations completed yet', 'Aucune simulation terminée pour l’instant')
                : tr('No simulation matches this filter', 'Aucune simulation ne correspond à ce filtre')}
              text={results.length === 0
                ? tr('As soon as this learner finishes a CE, CO, EE or EO exam, it will appear here with full feedback.', 'Dès que cet apprenant terminera un examen CE, CO, EE ou EO, il apparaîtra ici avec son bilan complet.')
                : tr('Try switching back to All skills or clearing the search.', 'Essayez d’afficher toutes les compétences ou d’effacer la recherche.')}
              action={filter !== 'all' || search ? (
                <Button onClick={() => { setFilter('all'); setSearch(''); }}>{tr('Show all simulations', 'Afficher toutes les simulations')}</Button>
              ) : undefined}
            />
          ) : (
            <div className="og-list" role="table" aria-label={tr('Exam simulations', 'Simulations d’examen')}>
              <div className="ogr-sim-row is-head" role="row">
                <span role="columnheader">{tr('Exam simulation', 'Simulation d’examen')}</span>
                <span role="columnheader">Date</span>
                <span role="columnheader">{tr('Duration', 'Durée')}</span>
                <span role="columnheader">Score</span>
                <span role="columnheader">{tr('Level', 'Niveau')}</span>
                <span role="columnheader" style={{ textAlign: 'right' }}>{tr('Feedback', 'Correction')}</span>
              </div>

              {filteredResults.map(r => {
                const meta = SKILL_META[r.skill];
                return (
                  <button
                    key={`${r.skill}-${r.id}`}
                    type="button"
                    className="ogr-sim-row"
                    role="row"
                    style={skillStyle(r.skill)}
                    onClick={() => setReview(r)}
                  >
                    <span className="ogr-sim-main" role="cell">
                      <span className="ogr-sk-icon" aria-hidden>{ICON[r.skill]}</span>
                      <span className="ogr-sim-title">
                        <strong>{r.title || skillLabel(r.skill, lang)}</strong>
                        <span>
                          <span className="ogr-sk-code">{meta.short}</span>
                          {skillLabel(r.skill, lang)}
                          {r.detail ? ` · ${r.detail} ${tr('correct', 'justes')}` : ''}
                        </span>
                      </span>
                    </span>

                    <span role="cell">{dateText(r.at, true, locale)}</span>
                    <span role="cell" className="og-muted">{durationText(r.duration_seconds)}</span>

                    <span className="ogr-sim-score" role="cell">
                      <span className="ogr-sim-score-num">
                        <b>{scoreText(r.score, r.max)}</b>
                        <em>{scoreUnit(r.max)}</em>
                      </span>
                      <div className="ogr-sk-bar"><span style={{ width: `${r.percent ?? 0}%` }} /></div>
                    </span>

                    <span className="ogr-sim-level" role="cell">
                      <span className="ogr-sk-pill">{r.cefr || '-'}</span>
                      {r.nclc != null && <span className="og-muted">NCLC {r.nclc}</span>}
                    </span>

                    <span className="ogr-sim-cta" role="cell">
                      <EyeOutlined /> {tr('View feedback', 'Voir le bilan')} <RightOutlined style={{ fontSize: 10 }} />
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {review && (
        <AttemptReview
          attempt={review}
          onClose={() => setReview(null)}
          endpointFor={endpointFor}
          ceImageUrlFor={ceImageUrlFor}
          coMediaUrlFor={coMediaUrlFor}
          viewer="manager"
          learnerName={fullName}
        />
      )}
    </div>
  );
};

export default OrgStudentResults;
