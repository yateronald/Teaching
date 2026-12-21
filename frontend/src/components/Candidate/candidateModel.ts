/* Exam space (exam candidates) — shared types, skill metadata and formatting. */

export type SkillKey = 'ce' | 'co' | 'ee' | 'eo';
export type ExamTarget = 'tcf_canada' | 'tcf_quebec' | 'tcf_tp';

export interface SkillMeta {
    key: SkillKey;
    english: string;
    french: string;
    short: string;
    max: number;
    unit: string;
    color: string;
    soft: string;
    line: string;
    format: string;
}

/** The four TCF skills, in exam order. Colours match the practice page. */
export const SKILLS: Record<SkillKey, SkillMeta> = {
    ce: { key: 'ce', english: 'Reading', french: 'Compréhension écrite', short: 'CE', max: 699, unit: 'pts', color: '#183961', soft: '#edf2f7', line: '#c2d1e2', format: '39 questions · 60 min' },
    co: { key: 'co', english: 'Listening', french: 'Compréhension orale', short: 'CO', max: 699, unit: 'pts', color: '#6d28d9', soft: '#f5f3ff', line: '#ddd6fe', format: '39 questions · 35 min' },
    ee: { key: 'ee', english: 'Writing', french: 'Expression écrite', short: 'EE', max: 20, unit: '/20', color: '#a83342', soft: '#fdf2f3', line: '#ecc5ca', format: '3 tasks · 60 min · AI correction' },
    eo: { key: 'eo', english: 'Speaking', french: 'Expression orale', short: 'EO', max: 20, unit: '/20', color: '#0f766e', soft: '#ecf8f4', line: '#b4e3d6', format: '3 tasks · 12 min · AI examiner' },
};
export const SKILL_ORDER: SkillKey[] = ['ce', 'co', 'ee', 'eo'];

/** Official TCF Canada -> NCLC minimum score cutoffs (mirrors backend/services/examScale.js). */
export const NCLC_MIN_SCORE: Record<SkillKey, Record<number, number>> = {
    ce: { 4: 342, 5: 375, 6: 406, 7: 453, 8: 499, 9: 524, 10: 549 },
    co: { 4: 331, 5: 369, 6: 398, 7: 458, 8: 503, 9: 523, 10: 549 },
    ee: { 4: 4, 5: 6, 6: 7, 7: 10, 8: 12, 9: 14, 10: 16 },
    eo: { 4: 4, 5: 6, 6: 7, 7: 10, 8: 12, 9: 14, 10: 16 },
};
export const NCLC_GUIDE_LEVELS = [4, 5, 7, 9, 10];

export const nclcMinScore = (skill: SkillKey, nclc: number): number => NCLC_MIN_SCORE[skill]?.[nclc] ?? 0;

export const nclcMinPercent = (skill: SkillKey, nclc: number): number =>
    Math.min(100, Math.round((nclcMinScore(skill, nclc) / SKILLS[skill].max) * 100));

/** Shared horizontal position (0-100%) for each official NCLC band across all skills. */
export const nclcBandPercent = (nclc: number): number =>
    Math.max(0, Math.min(100, 35 + (Math.max(4, Math.min(10, Math.round(nclc))) - 4) * 10));

/** Maps any raw skill score onto the shared 0 -> NCLC 10 -> max horizontal axis. */
export function nclcScalePercent(skill: SkillKey, score: number | null | undefined): number {
    if (score == null || !Number.isFinite(score) || score <= 0) return 0;
    const max = SKILLS[skill].max;
    const s = Math.max(0, Math.min(max, score));
    const knots: [number, number][] = [
        [0, 0],
        [nclcMinScore(skill, 4), 35],
        [nclcMinScore(skill, 5), 45],
        [nclcMinScore(skill, 6), 55],
        [nclcMinScore(skill, 7), 65],
        [nclcMinScore(skill, 8), 75],
        [nclcMinScore(skill, 9), 85],
        [nclcMinScore(skill, 10), 95],
        [max, 100],
    ];
    for (let i = 0; i < knots.length - 1; i++) {
        const [x0, y0] = knots[i];
        const [x1, y1] = knots[i + 1];
        if (s <= x1 || i === knots.length - 2) {
            const span = Math.max(1e-6, x1 - x0);
            const raw = y0 + ((s - x0) / span) * (y1 - y0);
            return Math.round(Math.max(1.5, Math.min(100, raw)) * 10) / 10;
        }
    }
    return 100;
}

export interface SkillMilestone {
    goalNclc: number;
    goalScore: number;
    missing: number;
    progressPct: number;
    reached: boolean;
    isTarget: boolean;
}

export function skillMilestone(
    skill: SkillKey,
    currentScore: number | null | undefined,
    currentNclc: number | null | undefined,
    targetNclc: number | null | undefined,
): SkillMilestone {
    const score = Math.max(0, Number(currentScore) || 0);
    const max = SKILLS[skill].max;
    const isTarget = targetNclc != null && targetNclc >= 4 && targetNclc <= 10;
    const goalNclc = isTarget ? targetNclc! : (currentNclc == null ? 4 : Math.min(10, currentNclc + 1));
    const goalScore = nclcMinScore(skill, goalNclc) || (max === 699 ? 342 : 4);
    const reached = isTarget
        ? (currentNclc != null && currentNclc >= goalNclc)
        : (currentNclc != null && currentNclc >= 10);
    const rawMissing = Math.max(0, goalScore - score);
    const missing = reached ? 0 : (max === 699 ? Math.round(rawMissing) : Math.round(rawMissing * 10) / 10);
    const progressPct = reached ? 100 : Math.max(0, Math.min(100, Math.round((score / goalScore) * 100)));
    return { goalNclc, goalScore, missing, progressPct, reached, isTarget };
}

export type Lang = 'en' | 'fr';
type Tr = (en: string, fr: string) => string;
/** The skill's name in the reader's language, and the other one (shown smaller). */
const SKILL_NAME: Record<SkillKey, Record<Lang, string>> = {
    ce: { en: 'Reading', fr: 'Compréhension écrite' },
    co: { en: 'Listening', fr: 'Compréhension orale' },
    ee: { en: 'Writing', fr: 'Expression écrite' },
    eo: { en: 'Speaking', fr: 'Expression orale' },
};
export const skillName = (k: SkillKey, lang: Lang = 'en') => SKILL_NAME[k][lang];
export const skillOther = (k: SkillKey, lang: Lang = 'en') => (lang === 'fr' ? SKILLS[k].english : SKILLS[k].french);
const FORMAT_FR: Record<SkillKey, string> = {
    ce: '39 questions · 60 min', co: '39 questions · 35 min',
    ee: '3 tâches · 60 min · correction IA', eo: '3 tâches · 12 min · examinateur IA',
};
export const skillFormat = (k: SkillKey, lang: Lang = 'en') => (lang === 'fr' ? FORMAT_FR[k] : SKILLS[k].format);

export const EXAM_LABEL: Record<ExamTarget, string> = {
    tcf_canada: 'TCF Canada',
    tcf_quebec: 'TCF Québec',
    tcf_tp: 'TCF Tout public',
};
export const NCLC_OPTIONS = [4, 5, 6, 7, 8, 9, 10];
/** What each NCLC level usually unlocks, for candidates aiming at Canada (English; see nclcNote). */
export const NCLC_NOTE: Record<number, string> = {
    4: 'Canadian citizenship (speaking and listening)',
    5: 'Canadian Experience Class for TEER 2–3 jobs, several provincial programmes',
    6: 'Required by some provincial nominee streams',
    7: 'Express Entry: Federal Skilled Worker minimum and French bonus points',
    8: 'A strong Express Entry language score',
    9: 'Top of the Federal Skilled Worker language grid',
    10: 'Highest Express Entry language points',
};

const NCLC_NOTE_FR: Record<number, string> = {
    4: 'Citoyenneté canadienne (oral et compréhension orale)',
    5: 'Catégorie de l’expérience canadienne pour les emplois FEER 2–3, plusieurs programmes provinciaux',
    6: 'Exigé par certains volets des programmes des candidats des provinces',
    7: 'Entrée express : minimum des travailleurs qualifiés et points bonus pour le français',
    8: 'Un score linguistique solide pour Entrée express',
    9: 'Haut de la grille linguistique des travailleurs qualifiés',
    10: 'Maximum des points linguistiques d’Entrée express',
};
export const nclcNote = (n: number, lang: Lang = 'en') => (lang === 'fr' ? NCLC_NOTE_FR[n] : NCLC_NOTE[n]);

export interface Goal { target_exam: ExamTarget; target_nclc: number | null; exam_date: string | null }

export interface Attempt {
    skill: SkillKey;
    id: number;
    title: string | null;
    at: string;
    score: number | null;
    max: number;
    percent: number | null;
    cefr: string | null;
    nclc: number | null;
    detail: string | null;
    duration_seconds: number | null;
}

interface Point { score: number; max: number; cefr: string | null; nclc: number | null; at?: string }
export interface SkillSummary {
    skill: SkillKey;
    attempts: number;
    best: Point | null;
    latest: Point | null;
    estimate: (Point & { percent: number; based_on: number }) | null;
    last_at: string | null;
    trend: { at: string; percent: number; score: number }[];
}
export interface AccessItem { type: string; id: number; name: string; skill: SkillKey | null; expires_at: string | null; assigned_at: string | null; active: boolean }
export interface CreditScheduleSummary {
    tier: 'exam' | 'premium';
    grant_mode: 'upfront' | 'monthly_drip';
    monthly_ee: number;
    monthly_eo: number;
    cycles_granted: number;
    total_cycles: number;
    cycles_remaining: number;
    last_granted_at: string | null;
    next_renewal_at: string | null;
    expires_at: string | null;
}

export interface Overview {
    role: 'candidate' | 'student' | 'learner';
    goal: Goal | null;
    credits: { ee: number; eo: number } | null;
    credit_schedule?: CreditScheduleSummary | null;
    skills: SkillSummary[];
    level: { nclc: number | null; skills_measured: number; below_4?: boolean; weakest: SkillKey | null };
    activity: { total: number; last_30_days: number; minutes: number; last_at: string | null };
    access: { active_items: number; next_end: string | null; items: AccessItem[] };
    recent: Attempt[];
}

/* ── Formatting ── */
const num = (v: number, digits = 1) => v.toLocaleString('en-GB', { maximumFractionDigits: digits });

export const scoreText = (score: number | null | undefined, max: number) =>
    score == null ? '—' : max === 699 ? `${Math.round(score)}` : num(score);
export const scoreUnit = (max: number) => (max === 699 ? '/ 699' : '/ 20');

const asDate = (iso: string) => new Date(iso.length === 10 ? `${iso}T00:00:00` : iso);

export const dateText = (iso: string | null | undefined, withYear = true, locale = 'en-GB') => {
    if (!iso) return '—';
    const d = asDate(iso);
    return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString(locale, { day: 'numeric', month: 'short', ...(withYear ? { year: 'numeric' } : {}) });
};

export const longDate = (iso: string | null | undefined, locale = 'en-GB') => {
    if (!iso) return '—';
    const d = asDate(iso);
    return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
};

const english: Tr = (en) => en;
export const agoText = (iso: string | null | undefined, tr: Tr = english, locale = 'en-GB') => {
    if (!iso) return tr('never', 'jamais');
    const days = Math.floor((Date.now() - asDate(iso).getTime()) / 86_400_000);
    if (days <= 0) return tr('today', 'aujourd’hui');
    if (days === 1) return tr('yesterday', 'hier');
    if (days < 30) return tr(`${days} days ago`, `il y a ${days} jours`);
    return dateText(iso, true, locale);
};

/** Whole days from today to a calendar date (negative when it has passed). */
export const daysUntil = (day: string | null | undefined) => {
    if (!day) return null;
    const target = asDate(day.slice(0, 10));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.round((target.getTime() - today.getTime()) / 86_400_000);
};

/** Days left before an access end date (timestamp), rounded up. */
export const daysLeft = (iso: string | null | undefined) => {
    if (!iso) return null;
    return Math.ceil((asDate(iso).getTime() - Date.now()) / 86_400_000);
};

export const durationText = (seconds: number | null | undefined, tr: Tr = english) => {
    if (!seconds || seconds <= 0) return '—';
    const m = Math.round(seconds / 60);
    if (m < 60) return tr(`${m} min`, `${m} min`);
    const h = Math.floor(m / 60);
    return m % 60 ? tr(`${h} h ${m % 60} min`, `${h} h ${m % 60} min`) : tr(`${h} h`, `${h} h`);
};

export const minutesText = (minutes: number) => (minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h ${minutes % 60 ? `${minutes % 60} min` : ''}`.trim());

export const greeting = (d = new Date(), tr: Tr = english) => (d.getHours() < 12 ? tr('Good morning', 'Bonjour') : d.getHours() < 18 ? tr('Good afternoon', 'Bonjour') : tr('Good evening', 'Bonsoir'));

/** Reached / close / below a target level. */
export const toneFor = (nclc: number | null | undefined, target: number | null | undefined): 'good' | 'fair' | 'weak' | 'none' => {
    if (nclc == null) return 'none';
    if (!target) return nclc >= 7 ? 'good' : nclc >= 5 ? 'fair' : 'weak';
    if (nclc >= target) return 'good';
    return nclc >= target - 1 ? 'fair' : 'weak';
};

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
