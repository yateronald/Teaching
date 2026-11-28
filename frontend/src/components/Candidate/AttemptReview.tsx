import React, { useEffect, useMemo, useState } from 'react';
import { Button, Drawer, Skeleton } from 'antd';
import {
    AudioOutlined, CheckOutlined, CloseOutlined, FileImageOutlined, FormOutlined,
    LoadingOutlined, MinusOutlined, PlayCircleOutlined, ReadOutlined, ReloadOutlined, RightOutlined, SoundOutlined,
} from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';
import { useTr } from '../../utils/useTr';
import CeDocument from '../Common/CeDocument';
import { ceDocumentHasImageSlot } from '../Common/ceDocumentModel';
import useExamGuard from '../../hooks/useExamGuard';
import ExamReport, { type EETaskExtra } from '../ExamSim/ExamReport';
import { MILESTONES, NCLC_BANDS, nclcOf, type ExamReport as Report } from '../ExamSim/examModel';
import { SKILLS, dateText, durationText, scoreText, scoreUnit, skillName, type Attempt, type SkillKey } from './candidateModel';
import './Candidate.css';

/* A completed result, read back: correction for reading/listening, the full report for writing/speaking.
   Used both by learners in Exam space and by company managers inspecting a learner's results. */

interface Props {
    attempt: Pick<Attempt, 'skill' | 'id'> & Partial<Attempt>;
    onClose: () => void;
    /** Override endpoints when a company manager reviews one of their learners. */
    endpointFor?: (skill: SkillKey, id: number) => string;
    ceImageUrlFor?: (questionId: number) => string;
    coMediaUrlFor?: (questionId: number, kind: 'image' | 'audio') => string;
    viewer?: 'learner' | 'manager';
    learnerName?: string;
}

const ICON: Record<SkillKey, React.ReactNode> = { ce: <ReadOutlined />, co: <SoundOutlined />, ee: <FormOutlined />, eo: <AudioOutlined /> };
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const OPTION_KEYS = ['A', 'B', 'C', 'D'] as const;

interface McqQuestion {
    id: number; question_order: number; question_text: string;
    option_a: string; option_b: string; option_c: string; option_d: string;
    correct_answer: string; cefr_level: string; points: number;
    has_image?: boolean; has_audio?: boolean; passage_text?: string | null; explanation?: string | null;
}
interface McqAnswer { question_id: number; selected_answer: string | null; correct_answer: string; is_correct: boolean; cefr_level: string }
interface McqCorrection {
    series_name: string; completed_at: string; time_spent_seconds: number; correct_count: number; total_questions: number;
    earned_points: number | string; total_points: number | string; is_auto_submitted: boolean;
    cefr_level?: string | null; nclc?: number | null;
    questions: McqQuestion[]; answers: McqAnswer[];
}
interface EeResult {
    report: Report | null;
    tasks: {
        task_number: number; student_answer: string; consigne?: string; title?: string | null;
        documents?: string[]; min_words: number; max_words: number; correction_text: string | null;
        score: number; level: string; positives: string[]; improvements: string[];
    }[];
    average_score: number; overall_level: string;
}
interface EoResult {
    evaluation?: Report | null;
    overall_score: number | null; overall_feedback?: string;
    tache1_score?: number | null; tache2_score?: number | null; tache3_score?: number | null;
    tache1_feedback?: string; tache2_feedback?: string; tache3_feedback?: string;
    tache2_prompt?: string | null; tache3_prompt?: string | null;
    transcript?: Array<{ role?: string; speaker?: string; text?: string; task?: number }> | null;
}

const defaultEndpoint = (skill: SkillKey, id: number) => ({
    ce: `/tcf/student/ce/attempts/${id}/correction`,
    co: `/tcf/student/co/attempts/${id}/correction`,
    ee: `/tcf/ee/simulation/${id}/result`,
    eo: `/eo-simulation/${id}`,
}[skill]);

const defaultCeImageUrl = (questionId: number) => `/tcf/student/ce/questions/${questionId}/image`;

/** The next NCLC step above a score on 20 (same rule as the server's report). */
const nextStep = (score: number): Report['global']['next'] => {
    const s = Math.round(score);
    const current = nclcOf(s) ?? 3;
    const next = NCLC_BANDS.find(b => b.nclc > current);
    return next ? { nclc: next.nclc, score: next.min, missing: Math.max(0, next.min - s), note: MILESTONES[next.nclc] ?? null } : null;
};

/** Older writing results only carry per-task scores: shape them as a report. */
const legacyEe = (r: EeResult): Report => ({
    version: 1, exam: 'tcf_canada', skill: 'ee', generatedAt: '',
    global: { score: Math.round(r.average_score), precise: r.average_score, cefr: (r.overall_level || null) as Report['global']['cefr'], nclc: nclcOf(r.average_score), next: nextStep(r.average_score), weights: { 1: 0.25, 2: 0.35, 3: 0.4 } },
    summary: { headline: r.overall_level ? `Niveau estimé ${r.overall_level}.` : 'Résultat', text: '', priorities: [], strengths: [] },
    criteria: [],
    tasks: r.tasks.map(t => ({
        n: t.task_number, title: `Tâche ${t.task_number}`, score: t.score, cefr: (t.level || null) as Report['global']['cefr'],
        words: (t.student_answer || '').trim().split(/\s+/).filter(Boolean).length, evaluated: true, criteria: [],
        strengths: t.positives || [], improvements: t.improvements || [], errors: [], adjustments: [],
    })),
    reliability: { corrections: 1, arbitrated: false },
});

/** On-demand secure image loader for CE documents or CO visuals. */
const SecureImage: React.FC<{ path: string; label?: string }> = ({ path, label }) => {
    const { token } = useAuth();
    const { tr } = useTr();
    const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle');
    const [url, setUrl] = useState<string | null>(null);
    useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
    const load = async () => {
        setState('loading');
        try {
            const api = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
            const res = await fetch(`${api}${path}`, { headers: { Authorization: `Bearer ${token}` } });
            if (!res.ok) throw new Error();
            setUrl(URL.createObjectURL(await res.blob()));
            setState('idle');
        } catch { setState('error'); }
    };
    if (url) return <img className="cx-doc" src={url} alt="" draggable={false} onContextMenu={e => e.preventDefault()} />;
    return (
        <button type="button" className="cx-doc-btn" onClick={load} disabled={state === 'loading'}>
            {state === 'loading' ? <LoadingOutlined /> : <FileImageOutlined />}
            {state === 'error'
                ? tr('The document is no longer available.', 'Le document n’est plus disponible.')
                : (label || tr('Show the document', 'Afficher le document'))}
        </button>
    );
};

/** On-demand secure audio loader for CO question clips (available in manager review). */
const SecureAudio: React.FC<{ path: string }> = ({ path }) => {
    const { token } = useAuth();
    const { tr } = useTr();
    const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle');
    const [url, setUrl] = useState<string | null>(null);
    useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
    const load = async () => {
        setState('loading');
        try {
            const api = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
            const res = await fetch(`${api}${path}`, { headers: { Authorization: `Bearer ${token}` } });
            if (!res.ok) throw new Error();
            const blob = await res.blob();
            setUrl(URL.createObjectURL(new Blob([blob], { type: 'audio/mpeg' })));
            setState('idle');
        } catch { setState('error'); }
    };
    if (url) {
        return (
            <div style={{ margin: '8px 0' }}>
                <audio controls controlsList="nodownload" preload="none" src={url} style={{ width: '100%', height: 36 }} />
            </div>
        );
    }
    return (
        <button type="button" className="cx-doc-btn" onClick={load} disabled={state === 'loading'}>
            {state === 'loading' ? <LoadingOutlined /> : <PlayCircleOutlined />}
            {state === 'error'
                ? tr('Audio clip unavailable.', 'Audio indisponible.')
                : tr('Listen to question audio', 'Écouter l’audio de la question')}
        </button>
    );
};

const previewOf = (q: McqQuestion): string => {
    const raw = (q.question_text || q.passage_text || '').replace(/\s+/g, ' ').trim();
    return raw.length > 96 ? `${raw.slice(0, 96).trimEnd()}...` : raw;
};

const McqReview: React.FC<{
    skill: 'ce' | 'co';
    data: McqCorrection;
    viewer: 'learner' | 'manager';
    ceImageUrlFor: (questionId: number) => string;
    coMediaUrlFor?: (questionId: number, kind: 'image' | 'audio') => string;
}> = ({ skill, data, viewer, ceImageUrlFor, coMediaUrlFor }) => {
    const { tr, locale } = useTr();
    const [filter, setFilter] = useState<'all' | 'wrong' | 'right'>('all');
    const [expanded, setExpanded] = useState<Set<number>>(() => new Set());
    const meta = SKILLS[skill];
    const answers = useMemo(
        () => new Map((data.answers || []).map(a => [Number(a.question_id), a])),
        [data.answers]
    );
    const byLevel = LEVELS.map(level => {
        const qs = data.questions.filter(q => q.cefr_level === level);
        const ok = qs.filter(q => answers.get(q.id)?.is_correct).length;
        return { level, total: qs.length, ok };
    }).filter(l => l.total > 0);
    const shown = useMemo(
        () => data.questions.filter(q => {
            const ok = !!answers.get(q.id)?.is_correct;
            if (filter === 'wrong') return !ok;
            if (filter === 'right') return ok;
            return true;
        }),
        [data.questions, answers, filter]
    );
    const allExpanded = shown.length > 0 && shown.every(q => expanded.has(q.id));
    const toggleOne = (id: number) => {
        setExpanded(prev => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };
    const toggleAll = () => {
        if (allExpanded) {
            setExpanded(new Set());
        } else {
            setExpanded(new Set(shown.map(q => q.id)));
        }
    };

    const earned = Number(data.earned_points) || 0;
    const totalPts = Math.round(Number(data.total_points)) || 699;
    const wrongCount = Math.max(0, data.questions.length - data.correct_count);
    const pickedLabel = viewer === 'manager'
        ? tr('Learner’s answer', 'Réponse de l’apprenant')
        : tr('Your answer', 'Votre réponse');

    return (
        <div
            className="cx-review"
            style={{ '--sk': meta.color, '--sk-soft': meta.soft, '--sk-line': meta.line } as React.CSSProperties}
        >
            <div className="cx-review-summary">
                <div className="cx-review-score">
                    <b>{Math.round(earned)}</b><span>/ {totalPts} pts</span>
                </div>
                <dl>
                    <div><dt>{tr('Correct', 'Bonnes réponses')}</dt><dd>{data.correct_count}/{data.total_questions}</dd></div>
                    <div><dt>{tr('Time', 'Durée')}</dt><dd>{durationText(data.time_spent_seconds)}</dd></div>
                    <div><dt>Date</dt><dd>{dateText(data.completed_at, true, locale)}</dd></div>
                    {data.cefr_level && <div><dt>{tr('Level', 'Niveau')}</dt><dd>{data.cefr_level}{data.nclc ? ` · NCLC ${data.nclc}` : ''}</dd></div>}
                </dl>
                {data.is_auto_submitted && (
                    <span className="cx-review-flag">
                        {tr('Submitted automatically when time ran out', 'Soumis automatiquement à la fin du temps')}
                    </span>
                )}
            </div>

            {byLevel.length > 0 && (
                <div className="cx-review-levels" aria-label={tr('Correct answers by level', 'Bonnes réponses par niveau')}>
                    {byLevel.map(l => (
                        <div key={l.level} className="cx-review-level">
                            <span className="cx-cefr-pill">{l.level}</span>
                            <div className="cx-meter"><span style={{ width: `${(l.ok / l.total) * 100}%` }} /></div>
                            <b>{l.ok}/{l.total}</b>
                        </div>
                    ))}
                </div>
            )}

            <div className="cx-review-toolbar">
                <div>
                    <h3>{tr('Question-by-question correction', 'Correction question par question')}</h3>
                    <span className="cx-review-hint">
                        {tr('Click a question to view the prompt, options and explanation', 'Cliquez sur une question pour voir l’énoncé, les réponses et l’explication')}
                    </span>
                </div>
                <div className="cx-review-controls">
                    <div className="cx-seg">
                        <button type="button" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
                            {tr('All', 'Toutes')} {data.questions.length}
                        </button>
                        <button type="button" aria-pressed={filter === 'wrong'} onClick={() => setFilter('wrong')}>
                            {tr('To review', 'À revoir')} {wrongCount}
                        </button>
                        <button type="button" aria-pressed={filter === 'right'} onClick={() => setFilter('right')}>
                            {tr('Correct', 'Justes')} {data.correct_count}
                        </button>
                    </div>
                    {shown.length > 0 && (
                        <button type="button" className="cx-expand-btn" onClick={toggleAll}>
                            {allExpanded ? tr('Collapse all', 'Tout replier') : tr('Expand all', 'Tout déplier')}
                        </button>
                    )}
                </div>
            </div>

            <ol className="cx-qs">
                {shown.map(q => {
                    const a = answers.get(q.id);
                    const options = [q.option_a, q.option_b, q.option_c, q.option_d];
                    const status = !a?.selected_answer ? 'blank' : a.is_correct ? 'ok' : 'ko';
                    const isOpen = expanded.has(q.id);
                    const preview = previewOf(q);
                    return (
                        <li key={q.id} className={`cx-q is-${status}${isOpen ? ' is-open' : ''}`}>
                            <button
                                type="button"
                                className="cx-q-trigger"
                                aria-expanded={isOpen}
                                onClick={() => toggleOne(q.id)}
                            >
                                <span className={`cx-q-state is-${status}`} aria-hidden>
                                    {status === 'ok' ? <CheckOutlined /> : status === 'ko' ? <CloseOutlined /> : <MinusOutlined />}
                                </span>
                                <span className="cx-q-no">Q{q.question_order}</span>
                                <span className="cx-cefr-pill">{q.cefr_level}</span>
                                <span className="cx-q-preview">
                                    {preview || (skill === 'co' ? tr('Audio question', 'Question audio') : tr('Reading document', 'Document écrit'))}
                                </span>
                                <span className="cx-q-chip-group">
                                    {status === 'ok' ? (
                                        <span className="cx-ans-chip is-ok">{q.correct_answer}</span>
                                    ) : (
                                        <span className="cx-ans-diff">
                                            <span className={`cx-ans-chip ${status === 'ko' ? 'is-ko' : 'is-blank'}`}>
                                                {a?.selected_answer || '-'}
                                            </span>
                                            <span className="cx-ans-arrow" aria-hidden>→</span>
                                            <span className="cx-ans-chip is-ok">{q.correct_answer}</span>
                                        </span>
                                    )}
                                    <span className="cx-q-pts">{status === 'ok' ? `+${Number(q.points)}` : '0'} pts</span>
                                    <RightOutlined className={`cx-q-chev${isOpen ? ' is-open' : ''}`} />
                                </span>
                            </button>

                            {isOpen && (
                                <div className="cx-q-body">
                                    {skill === 'ce' && q.passage_text && (
                                        <div className="cx-doc-text">
                                            <CeDocument text={q.passage_text} renderImage={q.has_image ? () => <SecureImage path={ceImageUrlFor(q.id)} /> : undefined} />
                                            {q.has_image && !ceDocumentHasImageSlot(q.passage_text) && <SecureImage path={ceImageUrlFor(q.id)} />}
                                        </div>
                                    )}
                                    {skill === 'ce' && !q.passage_text && q.has_image && <SecureImage path={ceImageUrlFor(q.id)} />}
                                    {skill === 'co' && coMediaUrlFor && (q.has_audio || q.has_image) && (
                                        <div className="cx-q-media">
                                            {q.has_audio && <SecureAudio path={coMediaUrlFor(q.id, 'audio')} />}
                                            {q.has_image && <SecureImage path={coMediaUrlFor(q.id, 'image')} label={tr('Show question image', 'Afficher l’image')} />}
                                        </div>
                                    )}
                                    {q.question_text && <p className="cx-q-text">{q.question_text}</p>}
                                    <ul className="cx-q-options">
                                        {OPTION_KEYS.map((k, i) => {
                                            const correct = q.correct_answer === k;
                                            const picked = a?.selected_answer === k;
                                            return (
                                                <li key={k} className={`${correct ? 'is-correct' : ''}${picked && !correct ? ' is-picked' : ''}`}>
                                                    <span className="cx-q-key">{k}</span>
                                                    <span className="cx-q-opt">{options[i]}</span>
                                                    {correct && (
                                                        <span className="cx-q-mark">
                                                            <CheckOutlined style={{ fontSize: 10, marginRight: 4 }} />
                                                            {picked
                                                                ? (viewer === 'manager' ? tr('Learner’s answer · Correct', 'Réponse de l’apprenant · Juste') : tr('Your answer · Correct', 'Votre réponse · Juste'))
                                                                : tr('Correct answer', 'Bonne réponse')}
                                                        </span>
                                                    )}
                                                    {picked && !correct && <span className="cx-q-mark">{pickedLabel}</span>}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                    {!a?.selected_answer && <p className="cx-q-blank">{tr('Not answered', 'Sans réponse')}</p>}
                                    {q.explanation && (
                                        <div className="cx-expl">
                                            <span>{tr('Explanation', 'Explication')}</span>
                                            <p>{q.explanation}</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
};

const AttemptReview: React.FC<Props> = ({
    attempt,
    onClose,
    endpointFor = defaultEndpoint,
    ceImageUrlFor = defaultCeImageUrl,
    coMediaUrlFor,
    viewer = 'learner',
    learnerName,
}) => {
    const { apiCall } = useAuth();
    const { tr, lang, locale } = useTr();
    const [data, setData] = useState<unknown>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [nonce, setNonce] = useState(0);
    useExamGuard(viewer === 'learner');
    const meta = SKILLS[attempt.skill];
    const url = endpointFor(attempt.skill, attempt.id);

    useEffect(() => {
        let cancelled = false;
        setLoading(true); setError(null);
        (async () => {
            try {
                const res = await apiCall(url);
                const body = await res.json().catch(() => ({}));
                if (!res.ok) throw new Error(body.error || tr('This result could not be opened.', 'Ce résultat n’a pas pu être ouvert.'));
                if (!cancelled) setData(body);
            } catch (e) {
                if (!cancelled) setError((e as Error).message);
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => { cancelled = true; };
    }, [apiCall, url, nonce, tr]);

    let body: React.ReactNode = null;
    if (!loading && !error && data) {
        if (attempt.skill === 'ce' || attempt.skill === 'co') {
            body = (
                <McqReview
                    skill={attempt.skill}
                    data={data as McqCorrection}
                    viewer={viewer}
                    ceImageUrlFor={ceImageUrlFor}
                    coMediaUrlFor={coMediaUrlFor}
                />
            );
        } else if (attempt.skill === 'ee') {
            const r = data as EeResult;
            const extras: EETaskExtra[] = (r.tasks || []).map(t => ({
                answer: t.student_answer, consigne: t.consigne, title: t.title, documents: t.documents,
                minWords: t.min_words, maxWords: t.max_words, correction: t.correction_text,
            }));
            body = <div className="xs-root xs-ee xs-embed"><ExamReport report={r.report || legacyEe(r)} eeTasks={extras} viewer={viewer} /></div>;
        } else {
            const r = data as EoResult;
            body = r.evaluation && r.evaluation.version >= 2
                ? <div className="xs-root xs-eo xs-embed"><ExamReport report={r.evaluation} viewer={viewer} /></div>
                : (
                    <div className="cx-review">
                        <div className="cx-review-summary">
                            <div className="cx-review-score"><b>{scoreText(r.overall_score, 20)}</b><span>/ 20</span></div>
                        </div>
                        {([1, 2, 3] as const).map(n => (
                            <section key={n} className="cx-legacy-task">
                                <h4>Tâche {n} · {scoreText(r[`tache${n}_score`] ?? null, 20)} / 20</h4>
                                {n === 2 && r.tache2_prompt && <p style={{ fontStyle: 'italic', color: '#64748b', marginBottom: 6 }}>{r.tache2_prompt}</p>}
                                {n === 3 && r.tache3_prompt && <p style={{ fontStyle: 'italic', color: '#64748b', marginBottom: 6 }}>{r.tache3_prompt}</p>}
                                <p>{r[`tache${n}_feedback`] || tr('No feedback for this task.', 'Aucun retour pour cette tâche.')}</p>
                            </section>
                        ))}
                        {r.overall_feedback && (
                            <section className="cx-legacy-task">
                                <h4>{tr('Overall feedback', 'Appréciation générale')}</h4>
                                <p>{r.overall_feedback}</p>
                            </section>
                        )}
                        {Array.isArray(r.transcript) && r.transcript.length > 0 && (
                            <section className="cx-legacy-task">
                                <h4>{tr('Transcript', 'Transcription')}</h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                    {r.transcript.map((turn, idx) => (
                                        <p key={idx}>
                                            <strong>{(turn.role || turn.speaker) === 'examiner' ? tr('Examiner', 'Examinateur') : (viewer === 'manager' ? tr('Learner', 'Apprenant') : tr('You', 'Vous'))}:</strong>{' '}
                                            {turn.text || ''}
                                        </p>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                );
        }
    }

    return (
        <Drawer
            open
            onClose={onClose}
            placement="right"
            width="min(920px, 100vw)"
            rootClassName="cx-drawer"
            destroyOnHidden
            closable={false}
            styles={{ body: { padding: 0 } }}
            title={(
                <div className="cx-drawer-head" style={{ '--sk': meta.color, '--sk-soft': meta.soft } as React.CSSProperties}>
                    <span className="cx-drawer-icon" aria-hidden>{ICON[attempt.skill]}</span>
                    <div>
                        <span className="cx-drawer-eyebrow">
                            {meta.short} · {skillName(attempt.skill, lang)}{learnerName ? ` · ${learnerName}` : ''}
                        </span>
                        <h2>{attempt.title || tr('Result', 'Résultat')}</h2>
                        {attempt.score != null && (
                            <span className="cx-drawer-meta">
                                {scoreText(attempt.score, meta.max)} {scoreUnit(meta.max)}
                                {attempt.cefr ? ` · ${attempt.cefr}` : ''}
                                {attempt.nclc ? ` · NCLC ${attempt.nclc}` : ''}
                                {attempt.at ? ` · ${dateText(attempt.at, true, locale)}` : ''}
                            </span>
                        )}
                    </div>
                </div>
            )}
            extra={<Button type="text" icon={<CloseOutlined />} onClick={onClose} aria-label={tr('Close', 'Fermer')} />}
        >
            <div className="cx-drawer-body">
                {loading ? <Skeleton active paragraph={{ rows: 8 }} />
                    : error ? (
                        <div className="cx-empty" role="alert">
                            <strong>{tr('This result could not be opened', 'Ce résultat n’a pas pu être ouvert')}</strong>
                            <span>{error}</span>
                            <Button icon={<ReloadOutlined />} onClick={() => setNonce(n => n + 1)}>{tr('Try again', 'Réessayer')}</Button>
                        </div>
                    ) : body}
            </div>
        </Drawer>
    );
};

export default AttemptReview;
