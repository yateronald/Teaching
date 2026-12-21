import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Button, Input, Segmented, Select, Skeleton, Tooltip } from 'antd';
import {
  AudioOutlined, BarChartOutlined, ClockCircleOutlined, DownloadOutlined, FieldTimeOutlined,
  FormOutlined, ReadOutlined, ReloadOutlined, RightOutlined, SearchOutlined, SoundOutlined,
  TeamOutlined, TrophyOutlined, WarningOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTr } from '../../utils/useTr';
import { csvCell } from '../Admin/Marketing/marketingModel';
import { SKILLS as SKILL_META, minutesText, scoreText, scoreUnit, skillName as skillLabel } from '../Candidate/candidateModel';
import { ago, call, errorText, personName, SKILLS } from './orgModel';
import type { Learner, OrgResultsOverview, Skill } from './orgModel';
import { Empty, Initials, Kpi, PageHeader } from './OrgUi';
import './Org.css';
import './OrgResults.css';

/* ══════════════════════════════════════════
   COMPANY SPACE — STUDENT RESULTS DIRECTORY
   Company-wide performance overview across CE, CO, EE and EO, with every
   learner's skill levels and exam counts. Clicking a learner opens their
   individual results dashboard and complete simulation feedback.
══════════════════════════════════════════ */

const SKILL_ICON: Record<Skill, React.ReactNode> = {
  ce: <ReadOutlined />,
  co: <SoundOutlined />,
  ee: <FormOutlined />,
  eo: <AudioOutlined />,
};

const skillStyle = (k: Skill) => ({
  '--sk': SKILL_META[k].color,
  '--sk-soft': SKILL_META[k].soft,
  '--sk-line': SKILL_META[k].line,
} as React.CSSProperties);

type ExamFilter = 'all' | 'tested' | 'untested';
type SortKey = 'recent' | 'attempts' | 'level' | 'name';

const OrgResults: React.FC = () => {
  const { apiCall } = useAuth();
  const { tr, lang } = useTr();
  const navigate = useNavigate();

  const [data, setData] = useState<OrgResultsOverview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [groupId, setGroupId] = useState<number | 'all'>('all');
  const [examFilter, setExamFilter] = useState<ExamFilter>('all');
  const [skillFilter, setSkillFilter] = useState<Skill | null>(null);
  const [sortBy, setSortBy] = useState<SortKey>('recent');

  const load = useCallback(async () => {
    setError(null);
    try {
      setData(await call<OrgResultsOverview>(apiCall, '/org/results'));
    } catch (e) {
      setError(errorText(e, tr));
    }
  }, [apiCall, tr]);

  useEffect(() => { load(); }, [load]);

  const q = query.trim().toLowerCase();

  const counts = useMemo(() => {
    const list = data?.learners || [];
    return {
      all: list.length,
      tested: list.filter(l => l.attempts > 0).length,
      untested: list.filter(l => l.attempts === 0).length,
    };
  }, [data]);

  const visible = useMemo(() => {
    const list = (data?.learners || []).filter(l => {
      if (examFilter === 'tested' && l.attempts === 0) return false;
      if (examFilter === 'untested' && l.attempts > 0) return false;
      if (groupId !== 'all' && !l.groups.some(g => g.id === groupId)) return false;
      if (skillFilter && !(l.skill_counts?.[skillFilter] || l.skills[skillFilter])) return false;
      if (q && !`${personName(l)} ${l.email} ${l.groups.map(g => g.name).join(' ')}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sortBy === 'recent') {
        const ta = a.last_practice_at ? new Date(a.last_practice_at).getTime() : 0;
        const tb = b.last_practice_at ? new Date(b.last_practice_at).getTime() : 0;
        if (tb !== ta) return tb - ta;
        return b.attempts - a.attempts;
      }
      if (sortBy === 'attempts') {
        if (b.attempts !== a.attempts) return b.attempts - a.attempts;
        return personName(a).localeCompare(personName(b));
      }
      if (sortBy === 'level') {
        const na = a.nclc ?? -1;
        const nb = b.nclc ?? -1;
        if (nb !== na) return nb - na;
        const avgA = SKILLS.reduce((s, k) => s + (a.skills[k]?.percent ?? 0), 0);
        const avgB = SKILLS.reduce((s, k) => s + (b.skills[k]?.percent ?? 0), 0);
        return avgB - avgA;
      }
      return personName(a).localeCompare(personName(b));
    });
    return sorted;
  }, [data, examFilter, groupId, skillFilter, q, sortBy]);

  const exportCsv = () => {
    const rows = (data?.learners || []).map(l => [
      l.first_name,
      l.last_name,
      l.email,
      l.is_active ? 'active' : 'deactivated',
      l.groups.map(g => g.name).join(' | '),
      l.nclc != null ? `NCLC ${l.nclc}` : l.below_4 ? '< NCLC 4' : '',
      l.attempts,
      l.total_minutes ?? 0,
      ...SKILLS.flatMap(k => {
        const sk = l.skills[k];
        return [sk?.cefr || '', sk?.score ?? '', sk?.nclc != null ? `NCLC ${sk.nclc}` : '', l.skill_counts?.[k] ?? 0];
      }),
      l.last_practice_at ? l.last_practice_at.slice(0, 10) : '',
    ]);
    const head = [
      'first_name', 'last_name', 'email', 'status', 'groups', 'overall_nclc', 'total_exams', 'practice_minutes',
      'ce_cefr', 'ce_score', 'ce_nclc', 'ce_exams',
      'co_cefr', 'co_score', 'co_nclc', 'co_exams',
      'ee_cefr', 'ee_score', 'ee_nclc', 'ee_exams',
      'eo_cefr', 'eo_score', 'eo_nclc', 'eo_exams',
      'last_exam',
    ];
    const csv = [head, ...rows].map(r => r.map(csvCell).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'student-results.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderOverallBadge = (l: Learner) => {
    if (l.nclc != null) return <span className="og-level">NCLC {l.nclc}</span>;
    if (l.below_4) return <span className="og-level is-none">&lt; NCLC 4</span>;
    const measured = l.skills_measured ?? SKILLS.filter(k => !!l.skills[k]).length;
    if (measured > 0) {
      return (
        <Tooltip title={tr(`${measured} of 4 skills measured`, `${measured} compétence(s) sur 4 évaluée(s)`)}>
          <span className="og-level is-none">{measured}/4</span>
        </Tooltip>
      );
    }
    return <span className="og-level is-none">-</span>;
  };

  const renderSkillCell = (l: Learner, k: Skill) => {
    const sk = l.skills[k];
    const count = l.skill_counts?.[k] ?? sk?.attempts ?? 0;
    if (!sk) {
      return <span className="ogr-sk-empty">-</span>;
    }
    const max = SKILL_META[k].max;
    const scoreStr = sk.score != null ? scoreText(sk.score, max) : `${sk.percent}%`;
    return (
      <div className="ogr-sk-cell" style={skillStyle(k)}>
        <span className="ogr-sk-pill">
          {sk.cefr || '-'}
          <small>{scoreStr}</small>
        </span>
        <span className="ogr-sk-sub">
          {sk.nclc != null ? `NCLC ${sk.nclc}` : tr('< NCLC 4', '< NCLC 4')}
          {count > 0 ? ` · ${count}` : ''}
        </span>
      </div>
    );
  };

  const summary = data?.summary;

  return (
    <div className="og is-company ogr">
      <PageHeader
        overline={tr('Company space', 'Espace entreprise')}
        title={tr('Student results', 'Résultats des apprenants')}
        subtitle={tr(
          'Review each learner’s CE, CO, EE and EO levels, completed exam simulations, and complete AI corrections.',
          'Consultez les niveaux CE, CO, EE et EO de chaque apprenant, ses simulations terminées et ses corrections détaillées.'
        )}
        actions={(
          <>
            <Button icon={<DownloadOutlined />} onClick={exportCsv} disabled={!data?.learners.length}>
              {tr('Export CSV', 'Exporter CSV')}
            </Button>
            <Button icon={<ReloadOutlined />} onClick={load}>
              {tr('Refresh', 'Actualiser')}
            </Button>
          </>
        )}
      />

      {error ? (
        <section className="og-card">
          <Empty
            icon={<WarningOutlined />}
            title={tr('Student results could not be loaded', 'Les résultats n’ont pas pu être chargés')}
            text={error}
            action={<Button icon={<ReloadOutlined />} onClick={load}>{tr('Try again', 'Réessayer')}</Button>}
          />
        </section>
      ) : !data || !summary ? (
        <Skeleton active paragraph={{ rows: 10 }} />
      ) : (
        <>
          {/* ── Top KPI overview ── */}
          <div className="og-kpis">
            <Kpi
              icon={<TeamOutlined />}
              label={tr('Learners with results', 'Apprenants évalués')}
              value={<>{summary.learners_with_results}<small>/ {summary.total_learners}</small></>}
              note={tr(`${summary.active_learners} active accounts`, `${summary.active_learners} compte(s) actif(s)`)}
            />
            <Kpi
              icon={<TrophyOutlined />}
              label={tr('Completed simulations', 'Simulations terminées')}
              value={summary.total_attempts}
              note={tr(`${summary.attempts_30_days} in the last 30 days`, `${summary.attempts_30_days} sur les 30 derniers jours`)}
            />
            <Kpi
              icon={<FieldTimeOutlined />}
              label={tr('Total practice time', 'Temps d’entraînement')}
              value={minutesText(summary.total_minutes)}
              note={tr('Across CE, CO, EE and EO', 'Sur CE, CO, EE et EO')}
            />
            <Kpi
              icon={<BarChartOutlined />}
              label={tr('Ready across all 4 skills', 'Évalués sur 4 compétences')}
              value={data.learners.filter(l => (l.skills_measured ?? 0) === 4).length}
              note={tr('With a full NCLC estimate', 'Avec niveau NCLC global')}
            />
          </div>

          {/* ── Interactive 4-skill company snapshot strip ── */}
          <section className="ogr-skill-strip" aria-label={tr('Performance by skill', 'Performance par compétence')}>
            {SKILLS.map(k => {
              const agg = summary.by_skill[k];
              const meta = SKILL_META[k];
              const active = skillFilter === k;
              return (
                <button
                  key={k}
                  type="button"
                  className={`ogr-sk-tile${active ? ' is-active' : ''}`}
                  style={skillStyle(k)}
                  aria-pressed={active}
                  onClick={() => setSkillFilter(active ? null : k)}
                >
                  <div className="ogr-sk-tile-top">
                    <span className="ogr-sk-icon" aria-hidden>{SKILL_ICON[k]}</span>
                    <span className="ogr-sk-label">
                      <strong>{skillLabel(k, lang)}</strong>
                      <span>
                        {tr(`${agg.learners_measured} learner${agg.learners_measured === 1 ? '' : 's'} tested`, `${agg.learners_measured} apprenant(s) évalué(s)`)}
                      </span>
                    </span>
                    <span className="ogr-sk-code">{meta.short}</span>
                  </div>
                  <div className="ogr-sk-tile-metrics">
                    <span className="ogr-sk-avg">
                      {agg.avg_score != null ? (
                        <>
                          <b>{scoreText(agg.avg_score, agg.max)}</b>
                          <em>{scoreUnit(agg.max)}</em>
                        </>
                      ) : (
                        <b>-</b>
                      )}
                    </span>
                    <span className="ogr-sk-attempts">
                      {tr(`${agg.attempts} exam${agg.attempts === 1 ? '' : 's'}`, `${agg.attempts} examen${agg.attempts === 1 ? '' : 's'}`)}
                    </span>
                  </div>
                  <div className="ogr-sk-bar">
                    <span style={{ width: `${agg.avg_percent ?? 0}%` }} />
                  </div>
                </button>
              );
            })}
          </section>

          {/* ── Student results list ── */}
          <section className="og-card">
            <div className="og-toolbar">
              <Input
                allowClear
                prefix={<SearchOutlined />}
                placeholder={tr('Search by student name, email or group', 'Rechercher par nom, email ou groupe')}
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
              <Segmented
                value={examFilter}
                onChange={v => setExamFilter(v as ExamFilter)}
                options={[
                  { value: 'all', label: `${tr('All', 'Tous')} ${counts.all}` },
                  { value: 'tested', label: `${tr('With results', 'Avec résultats')} ${counts.tested}` },
                  { value: 'untested', label: `${tr('No exams yet', 'Sans examen')} ${counts.untested}` },
                ]}
              />
              <Select
                value={groupId}
                onChange={setGroupId}
                style={{ minWidth: 160 }}
                options={[
                  { value: 'all', label: tr('All groups', 'Tous les groupes') },
                  ...data.groups.map(g => ({ value: g.id, label: `${g.name} (${g.member_count})` })),
                ]}
              />
              <Select
                value={sortBy}
                onChange={setSortBy}
                style={{ minWidth: 165 }}
                options={[
                  { value: 'recent', label: tr('Sort: Most recent exam', 'Tri : Examen récent') },
                  { value: 'attempts', label: tr('Sort: Most exams', 'Tri : Plus d’examens') },
                  { value: 'level', label: tr('Sort: Highest level', 'Tri : Meilleur niveau') },
                  { value: 'name', label: tr('Sort: Name A-Z', 'Tri : Nom A-Z') },
                ]}
              />
              {skillFilter && (
                <Button size="small" onClick={() => setSkillFilter(null)}>
                  {tr(`Clear ${SKILL_META[skillFilter].short} filter`, `Retirer le filtre ${SKILL_META[skillFilter].short}`)}
                </Button>
              )}
            </div>

            {visible.length === 0 ? (
              <Empty
                icon={<BarChartOutlined />}
                title={data.learners.length ? tr('No matching student', 'Aucun apprenant correspondant') : tr('No learners yet', 'Aucun apprenant pour l’instant')}
                text={data.learners.length
                  ? tr('Adjust your search or skill filter to view other learners.', 'Modifiez la recherche ou le filtre de compétence.')
                  : tr('Add learners to your company to start tracking their exam results and feedback.', 'Ajoutez des apprenants pour suivre leurs résultats et corrections.')}
                action={!data.learners.length ? (
                  <Button type="primary" onClick={() => navigate('/app/org/learners?add=1')}>
                    {tr('Add learners', 'Ajouter des apprenants')}
                  </Button>
                ) : undefined}
              />
            ) : (
              <div className="og-list" role="table" aria-label={tr('Student results', 'Résultats des apprenants')}>
                <div className="ogr-row is-head" role="row">
                  <span role="columnheader">{tr('Student', 'Apprenant')}</span>
                  <span role="columnheader">{tr('Overall', 'Global')}</span>
                  <span role="columnheader">CE · {tr('Read', 'Écrit')}</span>
                  <span role="columnheader">CO · {tr('Listen', 'Oral')}</span>
                  <span role="columnheader">EE · {tr('Write', 'Écrit')}</span>
                  <span role="columnheader">EO · {tr('Speak', 'Oral')}</span>
                  <span role="columnheader" style={{ textAlign: 'right' }}>{tr('Exams', 'Examens')}</span>
                  <span role="columnheader" aria-label={tr('Open', 'Ouvrir')} />
                </div>

                {visible.map(l => (
                  <div
                    key={l.id}
                    className={`ogr-row is-link${l.is_active ? '' : ' is-off'}`}
                    role="row"
                    tabIndex={0}
                    onClick={() => navigate(`/app/org/results/${l.id}`)}
                    onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate(`/app/org/results/${l.id}`); } }}
                  >
                    <div className="ogr-who" role="cell">
                      <Initials first={l.first_name} last={l.last_name} />
                      <div className="og-cell-main">
                        <strong>{personName(l)}</strong>
                        <em>{l.email}</em>
                        {l.groups.length > 0 && (
                          <div className="ogr-who-meta">
                            {l.groups.slice(0, 2).map(g => <span key={g.id} className="og-tag">{g.name}</span>)}
                            {l.groups.length > 2 && <span className="og-tag">+{l.groups.length - 2}</span>}
                          </div>
                        )}
                      </div>
                    </div>

                    <div role="cell">{renderOverallBadge(l)}</div>
                    <div className="ogr-hide-md" role="cell">{renderSkillCell(l, 'ce')}</div>
                    <div className="ogr-hide-md" role="cell">{renderSkillCell(l, 'co')}</div>
                    <div className="ogr-hide-md" role="cell">{renderSkillCell(l, 'ee')}</div>
                    <div className="ogr-hide-md" role="cell">{renderSkillCell(l, 'eo')}</div>

                    <div className="ogr-exams-col ogr-hide-md" role="cell">
                      <strong>{l.attempts} {tr(l.attempts === 1 ? 'exam' : 'exams', l.attempts === 1 ? 'examen' : 'examens')}</strong>
                      <span>
                        <ClockCircleOutlined style={{ marginRight: 4, fontSize: 10 }} />
                        {l.last_practice_at ? ago(l.last_practice_at, tr) : tr('no exam yet', 'aucun examen')}
                      </span>
                    </div>
                    <RightOutlined className="ogr-chev ogr-hide-md" />

                    {/* Mobile 4-skill compact grid */}
                    <div className="ogr-row-mobile-skills">
                      {SKILLS.map(k => {
                        const sk = l.skills[k];
                        const count = l.skill_counts?.[k] ?? 0;
                        return (
                          <div key={k} className="ogr-mobile-sk" style={skillStyle(k)}>
                            <b>{SKILL_META[k].short}</b>
                            <span>{sk?.cefr || '-'}</span>
                            <em>{count > 0 ? `${count} ${tr('ex.', 'ex.')}` : '-'}</em>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
};

export default OrgResults;
