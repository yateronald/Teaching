import { dateTag } from '../../locale/core';
import { courseTier, type Tier } from '../access';
import { COURSES, courseById, coursePath } from '../catalog';
import { CATEGORIES } from '../categories';
import {
  certificateVerificationPath,
  type EarnedCertificate,
  type SectionBreakdownItem,
} from '../certificates/model';
import { GAMES, gamePath } from '../games/meta';
import { EPISODES } from '../games/story';
import { LEVEL_COPY, levelPath } from '../levels';
import { AUTOSTART, hubPath, moduleAssessmentPath, pathAssessmentPath, placementPath } from '../paths';
import {
  BADGES,
  courseDone,
  streak,
  today,
  type Progress,
  type RecentActivityKind,
} from '../progress';
import { DICTATIONS, dictationCoursePath, dictationPath } from '../practice/dictation/catalog';
import { DIALOGUES, dialoguePath } from '../practice/dialogues/meta';
import { EAR, earPath } from '../practice/ear/meta';
import { LISTENING, exercisePath, listeningPath } from '../practice/listening/catalog';
import { DRILLS, drillPath, drillsPath, levelText } from '../practice/drills/meta';
import { pctOf } from '../practice/drills/store';
import { TEXTS, readingPath, textPath } from '../practice/meta';
import { MISSIONS, missionPath } from '../practice/missions';
import { getStepCompletion, type PracticeActivitySnapshot } from '../studyPath/activityStore';
import { buildStudyPlan } from '../studyPath/builder';
import { goalById } from '../studyPath/copy';
import type { SavedStudyPath, StudyGoalId } from '../studyPath/types';
import { LEVELS, tx, type Lang, type Level } from '../types';

export interface ModuleMasteryServer {
  goal: StudyGoalId;
  level: Level;
  moduleId: string;
  moduleIndex: number;
  bestCorrect: number;
  questionCount: number;
  bestPercent: number;
  passPercent: number;
  passed: boolean;
  attemptsCount: number;
  passedAt: string | null;
  updatedAt: string | null;
}

export interface AssessmentAttemptServer {
  id: string;
  goal: StudyGoalId;
  level: Level;
  moduleId?: string;
  moduleIndex?: number;
  correct: number;
  questionCount: number;
  scorePercent: number;
  passed: boolean;
  passPercent: number;
  sectionBreakdown?: SectionBreakdownItem[] | null;
  submittedAt: string;
}

export interface DashboardApiResponse {
  progress?: Partial<Progress> | null;
  practice?: Partial<PracticeActivitySnapshot> | null;
  studyPath?: Partial<SavedStudyPath> | null;
  updatedAt?: string | null;
  dailyActivityCounts?: Record<string, number>;
  dbStats?: {
    totalEvents: number;
    lastSavedAt: string | null;
    verified: boolean;
  };
  moduleMastery?: ModuleMasteryServer[];
  moduleAttempts?: AssessmentAttemptServer[];
  finalAttempts?: AssessmentAttemptServer[];
  certificates?: EarnedCertificate[];
  settings?: {
    certificatesEnabled: boolean;
    modulePassPercent: number;
    finalPassPercent: number;
  };
}

export interface DashboardKpis {
  cefrLevel: Level;
  cefrSource: 'placement' | 'path';
  placementScorePct: number | null;
  xp: number;
  currentStreak: number;
  bestStreak: number;
  activeDays28: number;
  activeDays84: number;
  totalActivities: number;
  coursesStarted: number;
  coursesCompleted: number;
  modulesPassed: number;
  certificatesCount: number;
}

export interface ResumeTarget {
  label: string;
  subtitle: string;
  to: string;
  autostart: boolean;
}

export interface PathModuleChip {
  id: string;
  index: number;
  title: string;
  unlocked: boolean;
  passed: boolean;
  bestPercent: number | null;
  attemptsCount: number;
  stepsDone: number;
  stepsTotal: number;
}

export interface PathProgressCard {
  goal: StudyGoalId;
  level: Level;
  goalTitle: string;
  levelName: string;
  isActive: boolean;
  stepsDone: number;
  totalSteps: number;
  stepsPct: number;
  modulesPassed: number;
  totalModules: number;
  allModulesPassed: boolean;
  modulePassPercent: number;
  finalPassPercent: number;
  certificatesEnabled: boolean;
  modules: PathModuleChip[];
  certificate: EarnedCertificate | null;
  latestFinal: AssessmentAttemptServer | null;
  pathHref: string;
  finalHref: string;
}

export interface SkillPerformanceRow {
  id: 'courses' | 'reading' | 'listening' | 'dictation' | 'drills' | 'games';
  label: string;
  count: number;
  countLabel: string;
  scorePct: number | null;
  barPct: number;
  metricLabel: string;
  href: string;
}

export interface CoursePerformanceRow {
  id: string;
  title: string;
  level: string;
  categoryName: string;
  tier: Tier;
  doneCount: number;
  lessonCount: number;
  pct: number;
  avgLessonPct: number | null;
  finalPassed: boolean;
  finalBestPct: number | null;
  completed: boolean;
  lastAt: number;
  href: string;
}

export interface DictationDetailRow {
  id: string;
  title: string;
  level: Level;
  grade: number;
  pct: number;
  mode: string;
  attempts: number;
  at: number;
  href: string;
}

export interface ListeningDetailRow {
  id: string;
  kind: 'dialogue' | 'ear' | 'doc';
  kindLabel: string;
  title: string;
  level: Level;
  scoreLabel: string;
  pct: number;
  at: number;
  href: string;
}

export interface ReadingDetailRow {
  id: string;
  kind: 'text' | 'mission';
  kindLabel: string;
  title: string;
  level: Level;
  scoreLabel: string;
  pct: number;
  at: number;
  href: string;
}

/** Grammar and vocabulary practice. */
export interface DrillDetailRow {
  id: string;
  kindLabel: string;
  title: string;
  level: string;
  scoreLabel: string;
  pct: number;
  at: number;
  href: string;
}

export interface GameDetailRow {
  id: string;
  title: string;
  level: string;
  played: boolean;
  plays: number;
  bestLabel: string;
  statusLabel: string;
  at: number;
  href: string;
}

export interface CalendarDayCell {
  dateKey: string;
  active: boolean;
  count: number;
  intensity: 0 | 1 | 2 | 3 | 4;
  isToday: boolean;
  isFuture: boolean;
}

export type TimelineGroup = 'courses' | 'practice' | 'exams';

export interface TimelineEntry {
  key: string;
  rawId: string;
  kind: RecentActivityKind | 'module_quiz' | 'path_exam' | 'certificate';
  group: TimelineGroup;
  kindLabel: string;
  title: string;
  subtitle?: string;
  badgeText?: string;
  badgeTone: 'ok' | 'info' | 'warn';
  xp?: number;
  at: number;
  to: string;
}

export interface CefrLadderStep {
  level: Level;
  name: string;
  status: 'certified' | 'completed' | 'current' | 'upcoming';
  hasCert: boolean;
  coursesDone: number;
  href: string;
}

export interface VaultCertificateCard {
  cert: EarnedCertificate;
  pathTitle: string;
  sectionBreakdown: SectionBreakdownItem[];
  finalHref: string;
  verifyHref: string;
  pdfEndpoint: string;
}

export interface DbOverview {
  verified: boolean;
  lastSavedAt: string | null;
  lessonsSaved: number;
  practiceSaved: number;
  quizzesSaved: number;
  certificatesSaved: number;
  totalEvents: number;
}

export interface NextMilestoneCard {
  kicker: string;
  title: string;
  actionLabel: string;
  href: string;
}

export interface DashboardViewModel {
  kpis: DashboardKpis;
  resumeTarget: ResumeTarget;
  cefrLadder: CefrLadderStep[];
  vaultCertificates: VaultCertificateCard[];
  nextMilestone: NextMilestoneCard | null;
  pathCards: PathProgressCard[];
  skills: SkillPerformanceRow[];
  strongestSkill: SkillPerformanceRow | null;
  suggestedFocus: SkillPerformanceRow | null;
  courses: CoursePerformanceRow[];
  dictations: DictationDetailRow[];
  listening: ListeningDetailRow[];
  reading: ReadingDetailRow[];
  drills: DrillDetailRow[];
  games: GameDetailRow[];
  certificates: EarnedCertificate[];
  calendarDays: CalendarDayCell[];
  weeklyGoal: number;
  activeDaysThisWeek: number;
  activitiesThisWeek: number;
  timeline: TimelineEntry[];
  badgesEarned: number;
  badgesTotal: number;
  dbOverview: DbOverview;
  hasAnyActivity: boolean;
}

function isoToDayKey(isoOrTs: string | number | null | undefined): string | null {
  if (!isoOrTs) return null;
  const d = typeof isoOrTs === 'number' ? new Date(isoOrTs) : new Date(isoOrTs);
  if (Number.isNaN(d.getTime())) return null;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function toDayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function computeBestStreak(daySet: Set<string>): number {
  if (!daySet.size) return 0;
  const sorted = [...daySet].sort();
  let best = 0;
  let run = 0;
  let prevMs: number | null = null;
  for (const key of sorted) {
    const [y, m, d] = key.split('-').map(Number);
    if (!y || !m || !d) continue;
    const ms = Date.UTC(y, m - 1, d);
    if (prevMs !== null && ms - prevMs === 86400000) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > best) best = run;
    prevMs = ms;
  }
  return best;
}

function kindLabelFor(kind: TimelineEntry['kind'], lang: Lang): string {
  const fr = lang === 'fr';
  switch (kind) {
    case 'lesson': return fr ? 'Leçon' : 'Lesson';
    case 'final': return fr ? 'Évaluation cours' : 'Course exam';
    case 'course_test': return fr ? 'Test du cours' : 'Course test';
    case 'placement': return fr ? 'Test de niveau' : 'Level test';
    case 'text': return fr ? 'Lecture' : 'Reading';
    case 'mission': return fr ? 'Mission' : 'Mission';
    case 'dialogue': return fr ? 'Dialogue' : 'Dialogue';
    case 'ear': return fr ? 'Oreille' : 'Ear lab';
    case 'doc': return fr ? 'Écoute' : 'Listening';
    case 'dictation': return fr ? 'Dictée' : 'Dictation';
    case 'drill': return fr ? 'Grammaire et vocabulaire' : 'Grammar & vocabulary';
    case 'game': return fr ? 'Mini-jeu' : 'Mini-game';
    case 'story': return fr ? 'Histoire' : 'Story';
    case 'daily': return fr ? 'Mot du jour' : 'Daily word';
    case 'module_quiz': return fr ? 'Quiz module' : 'Module quiz';
    case 'path_exam': return fr ? 'Examen parcours' : 'Path exam';
    case 'certificate': return fr ? 'Certificat' : 'Certificate';
  }
}

function groupForKind(kind: TimelineEntry['kind']): TimelineGroup {
  if (kind === 'lesson' || kind === 'final' || kind === 'course_test') return 'courses';
  if (kind === 'placement' || kind === 'module_quiz' || kind === 'path_exam' || kind === 'certificate') return 'exams';
  return 'practice';
}

function localizedLessonTitle(lessonKey: string, lang: Lang): { title: string; course?: string; to?: string } | null {
  const match = /^(.+)-(\d+)$/.exec(lessonKey);
  if (!match) return null;
  const course = courseById(match[1]);
  if (!course) return null;
  const n = Number(match[2]);
  return {
    title: lang === 'fr' ? `${tx(course.title, lang)} · Leçon ${n}` : `${tx(course.title, lang)} · Lesson ${n}`,
    course: `${course.level}`,
    to: coursePath(course, lang),
  };
}

export function formatShortDate(tsOrIso: number | string, lang: Lang): string {
  const d = typeof tsOrIso === 'number' ? new Date(tsOrIso) : new Date(tsOrIso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString(dateTag(lang, 'en-US'), {
    day: 'numeric',
    month: 'short',
  });
}

export function formatTimeStamp(isoOrTs: number | string | null | undefined, lang: Lang): string {
  if (!isoOrTs) return '';
  const d = typeof isoOrTs === 'number' ? new Date(isoOrTs) : new Date(isoOrTs);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString(dateTag(lang, 'en-US'), {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function buildDashboardViewModel(params: {
  lang: Lang;
  progress: Progress;
  practice: PracticeActivitySnapshot;
  savedPath: SavedStudyPath;
  serverData: DashboardApiResponse | null;
  modulePassPercentFallback: number;
  finalPassPercentFallback: number;
  certificatesEnabledFallback: boolean;
}): DashboardViewModel {
  const {
    lang,
    progress: p,
    practice,
    savedPath,
    serverData,
    modulePassPercentFallback,
    finalPassPercentFallback,
    certificatesEnabledFallback,
  } = params;
  const fr = lang === 'fr';
  const modPassPct = serverData?.settings?.modulePassPercent ?? modulePassPercentFallback;
  const finalPassPct = serverData?.settings?.finalPassPercent ?? finalPassPercentFallback;
  const certsEnabled = serverData?.settings?.certificatesEnabled ?? certificatesEnabledFallback;

  const moduleMastery = serverData?.moduleMastery ?? [];
  const moduleAttempts = serverData?.moduleAttempts ?? [];
  const finalAttempts = serverData?.finalAttempts ?? [];
  const certificates = serverData?.certificates ?? [];

  // Map per (goal, level, moduleId)
  const masteryByPathMod = new Map<string, ModuleMasteryServer>();
  for (const m of moduleMastery) {
    masteryByPathMod.set(`${m.goal}:${m.level}:${m.moduleId}`, m);
  }

  // Determine all paths to display: always include active path first, plus any path with mastery, attempts, or certs
  const pathKeys: { goal: StudyGoalId; level: Level }[] = [{ goal: savedPath.goal, level: savedPath.level }];
  const seenPath = new Set([`${savedPath.goal}:${savedPath.level}`]);
  const pushPath = (g: StudyGoalId, lv: Level) => {
    const k = `${g}:${lv}`;
    if (!seenPath.has(k)) {
      seenPath.add(k);
      pathKeys.push({ goal: g, level: lv });
    }
  };
  for (const c of certificates) pushPath(c.goal, c.level);
  for (const m of moduleMastery) pushPath(m.goal, m.level);
  for (const a of finalAttempts) pushPath(a.goal, a.level);

  const snap = { progress: p, practice };

  const pathCards: PathProgressCard[] = pathKeys.map(({ goal, level }) => {
    const plan = buildStudyPlan(goal, level, lang);
    let stepsDone = 0;
    const modChips: PathModuleChip[] = [];

    for (let i = 0; i < plan.modules.length; i++) {
      const mod = plan.modules[i];
      let modStepsDone = 0;
      for (const s of mod.steps) {
        if (getStepCompletion(s, snap, lang).done) {
          stepsDone++;
          modStepsDone++;
        }
      }
      const mSrv = masteryByPathMod.get(`${goal}:${level}:${mod.id}`);
      const prevPassed = i === 0 ? true : Boolean(modChips[i - 1]?.passed);
      modChips.push({
        id: mod.id,
        index: mod.index,
        title: mod.title,
        unlocked: i === 0 ? true : prevPassed,
        passed: Boolean(mSrv?.passed),
        bestPercent: mSrv ? mSrv.bestPercent : null,
        attemptsCount: mSrv ? mSrv.attemptsCount : 0,
        stepsDone: modStepsDone,
        stepsTotal: mod.steps.length,
      });
    }

    const modulesPassed = modChips.filter(m => m.passed).length;
    const totalModules = modChips.length;
    const cert = certificates.find(c => c.goal === goal && c.level === level) ?? null;
    const latestFinal = finalAttempts.find(a => a.goal === goal && a.level === level) ?? null;
    const isActive = goal === savedPath.goal && level === savedPath.level;

    return {
      goal,
      level,
      goalTitle: tx(goalById(goal).title, lang),
      levelName: tx(LEVEL_COPY[level].name, lang),
      isActive,
      stepsDone,
      totalSteps: plan.totalSteps,
      stepsPct: plan.totalSteps > 0 ? Math.round((stepsDone * 100) / plan.totalSteps) : 0,
      modulesPassed,
      totalModules,
      allModulesPassed: totalModules > 0 && modulesPassed === totalModules,
      modulePassPercent: modPassPct,
      finalPassPercent: finalPassPct,
      certificatesEnabled: certsEnabled,
      modules: modChips,
      certificate: cert,
      latestFinal,
      pathHref: isActive ? hubPath(lang) : levelPath(level, lang),
      finalHref: pathAssessmentPath(goal, level, lang),
    };
  });

  // Courses performance breakdown
  const catName = new Map(CATEGORIES.map(c => [c.id, tx(c.name, lang)]));
  const courseRows: CoursePerformanceRow[] = [];
  let coursesCompleted = 0;

  for (const c of COURSES) {
    const doneCount = courseDone(p, c.id, c.lessonCount);
    const finalRec = p.finals[c.id];
    const courseTest = p.courseTests?.[c.id];
    if (doneCount === 0 && !finalRec && !courseTest) continue;

    let bestSum = 0;
    let bestN = 0;
    let maxAt = Math.max(finalRec?.at ?? 0, courseTest?.at ?? 0);
    for (let i = 1; i <= c.lessonCount; i++) {
      const lrec = p.lessons[`${c.id}-${i}`];
      if (lrec) {
        bestSum += lrec.best;
        bestN += 1;
        if (lrec.at > maxAt) maxAt = lrec.at;
      }
    }

    const pct = c.lessonCount > 0 ? Math.round((doneCount * 100) / c.lessonCount) : 0;
    const completed = Boolean(finalRec?.passed) || (c.lessonCount > 0 && doneCount >= c.lessonCount);
    if (completed) coursesCompleted++;

    courseRows.push({
      id: c.id,
      title: tx(c.title, lang),
      level: c.level,
      categoryName: catName.get(c.category) ?? '',
      tier: courseTier(c.id),
      doneCount,
      lessonCount: c.lessonCount,
      pct: completed && finalRec?.passed ? 100 : pct,
      avgLessonPct: bestN > 0 ? Math.round((bestSum / bestN) * 100) : null,
      finalPassed: Boolean(finalRec?.passed),
      finalBestPct: finalRec ? Math.round(finalRec.best * 100) : null,
      completed,
      lastAt: maxAt,
      href: coursePath(c, lang),
    });
  }
  courseRows.sort((a, b) => (b.lastAt - a.lastAt) || (Number(a.completed) - Number(b.completed)) || (b.pct - a.pct));

  // Practice details: Dictations
  const dictById = new Map(DICTATIONS.map(d => [d.id, d]));
  const dictationRows: DictationDetailRow[] = [];
  for (const [id, rec] of Object.entries(practice.dictations)) {
    const meta = dictById.get(id);
    if (!meta || !rec) continue;
    dictationRows.push({
      id,
      title: meta.title,
      level: meta.level,
      grade: rec.grade,
      pct: Math.round(rec.pct),
      mode: rec.mode,
      attempts: rec.attempts,
      at: rec.at,
      href: dictationCoursePath(meta, lang),
    });
  }
  dictationRows.sort((a, b) => b.at - a.at);

  // Practice details: Listening (Dialogues + Ear + Docs)
  const dlgById = new Map(DIALOGUES.map(d => [d.id, d]));
  const earByIdMap = new Map(EAR.map(e => [e.id, e]));
  const docById = new Map(LISTENING.map(l => [l.id, l]));
  const listeningRows: ListeningDetailRow[] = [];

  for (const [id, rec] of Object.entries(practice.dialogues)) {
    const meta = dlgById.get(id);
    if (!meta || !Array.isArray(rec)) continue;
    const total = Math.max(1, rec[1] || 1);
    const pct = Math.round((rec[0] * 100) / total);
    listeningRows.push({
      id: `dlg:${id}`,
      kind: 'dialogue',
      kindLabel: 'Dialogue',
      title: meta.title,
      level: meta.level,
      scoreLabel: `${rec[0]}/${total}`,
      pct,
      at: practice.dialogueAt?.[id] ?? 0,
      href: dialoguePath(meta, lang),
    });
  }
  for (const [id, score] of Object.entries(practice.ear)) {
    const meta = earByIdMap.get(id);
    if (!meta || typeof score !== 'number') continue;
    const total = Math.max(1, meta.items || 10);
    const pct = Math.min(100, Math.round((score * 100) / total));
    listeningRows.push({
      id: `ear:${id}`,
      kind: 'ear',
      kindLabel: fr ? 'Oreille' : 'Ear lab',
      title: meta.title,
      level: meta.level,
      scoreLabel: `${score}/${total}`,
      pct,
      at: practice.earAt?.[id] ?? 0,
      href: earPath(meta, lang),
    });
  }
  for (const [id, rec] of Object.entries(practice.docs)) {
    const meta = docById.get(id);
    if (!meta || !rec) continue;
    const total = Math.max(1, rec.total || 1);
    const pct = Math.round((rec.correct * 100) / total);
    listeningRows.push({
      id: `doc:${id}`,
      kind: 'doc',
      kindLabel: tx(meta.format, lang),
      title: meta.title,
      level: meta.level,
      scoreLabel: `${rec.correct}/${total}`,
      pct,
      at: rec.at ?? 0,
      href: exercisePath(meta, lang),
    });
  }
  listeningRows.sort((a, b) => (b.at - a.at) || (b.pct - a.pct));

  // Practice details: Reading (Texts + Missions)
  const textByIdMap = new Map(TEXTS.map(t => [t.id, t]));
  const missionByIdMap = new Map(MISSIONS.map(m => [m.id, m]));
  const readingRows: ReadingDetailRow[] = [];

  for (const [id, rec] of Object.entries(p.texts ?? {})) {
    const meta = textByIdMap.get(id);
    if (!meta || !rec) continue;
    const total = Math.max(1, rec.total || 1);
    const pct = Math.round((rec.best * 100) / total);
    readingRows.push({
      id: `text:${id}`,
      kind: 'text',
      kindLabel: fr ? 'Texte audio' : 'Audio text',
      title: meta.title,
      level: meta.level,
      scoreLabel: `${rec.best}/${total}`,
      pct,
      at: rec.at ?? 0,
      href: textPath(meta, lang),
    });
  }
  for (const [id, at] of Object.entries(practice.missions)) {
    const meta = missionByIdMap.get(id);
    if (!meta) continue;
    readingRows.push({
      id: `mis:${id}`,
      kind: 'mission',
      kindLabel: 'Mission',
      title: tx(meta.title, lang),
      level: meta.level,
      scoreLabel: fr ? 'Réussie' : 'Completed',
      pct: 100,
      at: Number(at) || 0,
      href: missionPath(meta, lang),
    });
  }
  readingRows.sort((a, b) => (b.at - a.at) || (b.pct - a.pct));

  // Practice details: Grammar and vocabulary
  const drillByIdMap = new Map(DRILLS.map(d => [d.id, d]));
  const drillRows: DrillDetailRow[] = [];
  for (const [id, rec] of Object.entries(practice.drills ?? {})) {
    const meta = drillByIdMap.get(id);
    if (!meta || !rec) continue;
    drillRows.push({
      id,
      kindLabel: meta.skill === 'grammar' ? (fr ? 'Grammaire' : 'Grammar') : (fr ? 'Vocabulaire' : 'Vocabulary'),
      title: meta.title,
      level: levelText(meta),
      scoreLabel: `${rec.got}/${rec.of}`,
      pct: pctOf(rec),
      at: rec.at ?? 0,
      href: drillPath(meta, lang),
    });
  }
  drillRows.sort((a, b) => (b.at - a.at) || (b.pct - a.pct));

  // Games breakdown
  const storyStars = EPISODES.reduce((sum, ep) => sum + (p.story?.[ep.id] ?? 0), 0);
  const storyDone = Object.keys(p.story ?? {}).length;
  const gameRows: GameDetailRow[] = GAMES.map(g => {
    if (g.id === 'story') {
      return {
        id: g.id,
        title: tx(g.title, lang),
        level: g.level,
        played: storyDone > 0,
        plays: storyDone,
        bestLabel: `${storyStars}/${EPISODES.length * 3} ★`,
        statusLabel: storyDone > 0
          ? (fr ? `${storyDone}/${EPISODES.length} épisodes` : `${storyDone}/${EPISODES.length} episodes`)
          : (fr ? 'Pas encore commencé' : 'Not started yet'),
        at: 0,
        href: gamePath(g, lang),
      };
    }
    if (g.id === 'daily') {
      const wins = p.daily?.wins ?? 0;
      const dStreak = p.daily?.streak ?? 0;
      const played = wins > 0 || (p.daily?.guesses?.length ?? 0) > 0;
      return {
        id: g.id,
        title: tx(g.title, lang),
        level: g.level,
        played,
        plays: wins,
        bestLabel: fr ? `${wins} victoire${wins > 1 ? 's' : ''}` : `${wins} win${wins === 1 ? '' : 's'}`,
        statusLabel: dStreak > 0
          ? (fr ? `Série : ${dStreak} j` : `${dStreak}-day streak`)
          : (fr ? 'Mot du jour' : 'Daily word'),
        at: 0,
        href: gamePath(g, lang),
      };
    }
    const rec = p.games?.[g.id];
    return {
      id: g.id,
      title: tx(g.title, lang),
      level: g.level,
      played: Boolean(rec && rec.plays > 0),
      plays: rec?.plays ?? 0,
      bestLabel: rec ? `${rec.best} pts` : '-',
      statusLabel: rec
        ? (fr ? `${rec.plays} partie${rec.plays > 1 ? 's' : ''}` : `${rec.plays} play${rec.plays === 1 ? '' : 's'}`)
        : (fr ? 'Pas encore joué' : 'Not played yet'),
      at: rec?.at ?? 0,
      href: gamePath(g, lang),
    };
  });

  // 5-Skill performance breakdown
  const allLessonVals = Object.values(p.lessons);
  const coursesAvg = allLessonVals.length > 0
    ? Math.round((allLessonVals.reduce((s, r) => s + r.best, 0) / allLessonVals.length) * 100)
    : null;
  const readingAvg = readingRows.length > 0
    ? Math.round(readingRows.reduce((s, r) => s + r.pct, 0) / readingRows.length)
    : null;
  const listeningAvg = listeningRows.length > 0
    ? Math.round(listeningRows.reduce((s, r) => s + r.pct, 0) / listeningRows.length)
    : null;
  const dictationAvgPct = dictationRows.length > 0
    ? Math.round(dictationRows.reduce((s, r) => s + r.pct, 0) / dictationRows.length)
    : null;
  const dictationAvgGrade = dictationRows.length > 0
    ? Math.round((dictationRows.reduce((s, r) => s + r.grade, 0) / dictationRows.length) * 10) / 10
    : null;
  const drillsAvg = drillRows.length > 0
    ? Math.round(drillRows.reduce((s, r) => s + r.pct, 0) / drillRows.length)
    : null;
  const gamesPlayedCount = gameRows.filter(g => g.played).length;
  const totalGamePlays = Object.values(p.games ?? {}).reduce((s, g) => s + g.plays, 0) + storyDone + (p.daily?.wins ?? 0);
  const gamesPct = GAMES.length > 0 ? Math.round((gamesPlayedCount * 100) / GAMES.length) : 0;

  const skills: SkillPerformanceRow[] = [
    {
      id: 'courses',
      label: fr ? 'Cours guidés' : 'Guided courses',
      count: allLessonVals.length,
      countLabel: fr ? `${allLessonVals.length} leçon${allLessonVals.length > 1 ? 's' : ''}` : `${allLessonVals.length} lesson${allLessonVals.length === 1 ? '' : 's'}`,
      scorePct: coursesAvg,
      barPct: coursesAvg ?? 0,
      metricLabel: coursesAvg !== null ? `${coursesAvg}%` : (fr ? 'À débuter' : 'Not started'),
      href: hubPath(lang),
    },
    {
      id: 'reading',
      label: fr ? 'Lecture' : 'Reading',
      count: readingRows.length,
      countLabel: fr ? `${readingRows.length} activité${readingRows.length > 1 ? 's' : ''}` : `${readingRows.length} item${readingRows.length === 1 ? '' : 's'}`,
      scorePct: readingAvg,
      barPct: readingAvg ?? 0,
      metricLabel: readingAvg !== null ? `${readingAvg}%` : (fr ? 'À débuter' : 'Not started'),
      href: readingPath(lang),
    },
    {
      id: 'listening',
      label: fr ? 'Écoute' : 'Listening',
      count: listeningRows.length,
      countLabel: fr ? `${listeningRows.length} exercice${listeningRows.length > 1 ? 's' : ''}` : `${listeningRows.length} item${listeningRows.length === 1 ? '' : 's'}`,
      scorePct: listeningAvg,
      barPct: listeningAvg ?? 0,
      metricLabel: listeningAvg !== null ? `${listeningAvg}%` : (fr ? 'À débuter' : 'Not started'),
      href: listeningPath(lang),
    },
    {
      id: 'dictation',
      label: fr ? 'Dictées' : 'Dictation',
      count: dictationRows.length,
      countLabel: fr ? `${dictationRows.length} dictée${dictationRows.length > 1 ? 's' : ''}` : `${dictationRows.length} dictation${dictationRows.length === 1 ? '' : 's'}`,
      scorePct: dictationAvgPct,
      barPct: dictationAvgPct ?? 0,
      metricLabel: dictationAvgGrade !== null ? `${dictationAvgGrade}/20` : (fr ? 'À débuter' : 'Not started'),
      href: dictationPath(lang),
    },
    {
      id: 'drills',
      label: fr ? 'Grammaire et vocabulaire' : 'Grammar & vocabulary',
      count: drillRows.length,
      countLabel: fr ? `${drillRows.length} exercice${drillRows.length > 1 ? 's' : ''}` : `${drillRows.length} exercise${drillRows.length === 1 ? '' : 's'}`,
      scorePct: drillsAvg,
      barPct: drillsAvg ?? 0,
      metricLabel: drillsAvg !== null ? `${drillsAvg}%` : (fr ? 'À débuter' : 'Not started'),
      href: drillsPath('grammar', lang),
    },
    {
      id: 'games',
      label: fr ? 'Jeux rapides' : 'Mini-games',
      count: totalGamePlays,
      countLabel: fr ? `${gamesPlayedCount}/${GAMES.length} jeux` : `${gamesPlayedCount}/${GAMES.length} games`,
      scorePct: gamesPlayedCount > 0 ? gamesPct : null,
      barPct: gamesPct,
      metricLabel: gamesPlayedCount > 0 ? `${gamesPlayedCount}/${GAMES.length}` : (fr ? 'À débuter' : 'Not started'),
      href: gamePath(GAMES[0], lang),
    },
  ];

  const practisedSkills = skills.filter(s => s.scorePct !== null);
  const strongestSkill = practisedSkills.length > 0
    ? [...practisedSkills].sort((a, b) => ((b.scorePct ?? 0) - (a.scorePct ?? 0)) || (b.count - a.count))[0]
    : null;
  const unstartedCore = skills.slice(0, 5).find(s => s.count === 0) ?? null;
  const suggestedFocus = practisedSkills.length > 0
    ? (unstartedCore ?? [...practisedSkills].sort((a, b) => (a.scorePct ?? 100) - (b.scorePct ?? 100))[0])
    : null;

  // Next Milestone coaching card
  const activeCard = pathCards[0];
  let nextMilestone: NextMilestoneCard | null = null;
  if (activeCard?.allModulesPassed && !activeCard.certificate && activeCard.certificatesEnabled) {
    nextMilestone = {
      kicker: fr ? 'Diplôme débloqué' : 'Diploma ready',
      title: fr ? `Examen final ${activeCard.level}` : `${activeCard.level} Final Exam`,
      actionLabel: fr ? 'Passer' : 'Take exam',
      href: activeCard.finalHref,
    };
  } else if (activeCard) {
    const nextMod = activeCard.modules.find(m => m.unlocked && !m.passed);
    if (nextMod) {
      nextMilestone = {
        kicker: fr ? 'Prochain quiz' : 'Next quiz',
        title: `${fr ? 'Module' : 'Module'} ${nextMod.index} (${activeCard.level})`,
        actionLabel: fr ? 'Ouvrir' : 'Open',
        href: moduleAssessmentPath(activeCard.goal, activeCard.level, nextMod.id, lang),
      };
    }
  }
  if (!nextMilestone && !p.placement) {
    nextMilestone = {
      kicker: fr ? 'Évaluation CECRL' : 'CEFR check',
      title: fr ? 'Confirmer votre niveau' : 'Verify your CEFR level',
      actionLabel: fr ? 'Tester' : 'Start',
      href: placementPath(lang),
    };
  }

  // Daily activity counts & 84-day (12-week, Mon..Sun) heatmap
  const localDayCounts = new Map<string, number>();
  const bumpLocalDay = (isoOrTs: string | number | null | undefined) => {
    const dk = isoToDayKey(isoOrTs);
    if (dk) localDayCounts.set(dk, (localDayCounts.get(dk) ?? 0) + 1);
  };
  for (const r of Object.values(p.lessons)) bumpLocalDay(r.at);
  for (const r of Object.values(p.finals)) bumpLocalDay(r.at);
  for (const r of Object.values(p.texts ?? {})) bumpLocalDay(r.at);
  for (const r of Object.values(p.games ?? {})) bumpLocalDay(r.at);
  if (p.placement?.at) bumpLocalDay(p.placement.at);
  for (const r of Object.values(practice.dictations)) bumpLocalDay(r.at);
  for (const r of Object.values(practice.docs)) bumpLocalDay(r.at);
  for (const at of Object.values(practice.dialogueAt ?? {})) bumpLocalDay(at);
  for (const at of Object.values(practice.earAt ?? {})) bumpLocalDay(at);
  for (const at of Object.values(practice.missions)) bumpLocalDay(at);
  for (const r of Object.values(practice.drills ?? {})) bumpLocalDay(r.at);
  for (const a of moduleAttempts) bumpLocalDay(a.submittedAt);
  for (const a of finalAttempts) bumpLocalDay(a.submittedAt);
  for (const c of certificates) bumpLocalDay(c.issuedAt);

  const serverCounts = serverData?.dailyActivityCounts ?? {};
  const activeDaySet = new Set<string>(p.days);
  const mergedDayCounts = new Map<string, number>();
  for (const dk of activeDaySet) mergedDayCounts.set(dk, 1);
  for (const [dk, cnt] of localDayCounts.entries()) {
    activeDaySet.add(dk);
    mergedDayCounts.set(dk, Math.max(mergedDayCounts.get(dk) ?? 0, cnt));
  }
  for (const [dk, cnt] of Object.entries(serverCounts)) {
    const n = Number(cnt) || 0;
    if (n > 0) {
      activeDaySet.add(dk);
      mergedDayCounts.set(dk, Math.max(mergedDayCounts.get(dk) ?? 0, n));
    }
  }
  for (const r of p.recent ?? []) {
    const dk = isoToDayKey(r.at);
    if (dk) {
      activeDaySet.add(dk);
      if ((mergedDayCounts.get(dk) ?? 0) === 0) mergedDayCounts.set(dk, 1);
    }
  }

  // Build 12 weeks (84 cells): Monday of 11 weeks ago through Sunday of this week
  const nowDate = new Date();
  nowDate.setHours(0, 0, 0, 0);
  const todayKey = today();
  const dowFromMon = (nowDate.getDay() + 6) % 7; // Mon=0..Sun=6
  const startOfThisWeek = new Date(nowDate);
  startOfThisWeek.setDate(nowDate.getDate() - dowFromMon);
  const gridStart = new Date(startOfThisWeek);
  gridStart.setDate(startOfThisWeek.getDate() - 11 * 7);

  const toIntensity = (cnt: number): 0 | 1 | 2 | 3 | 4 => {
    if (cnt <= 0) return 0;
    if (cnt === 1) return 1;
    if (cnt === 2) return 2;
    if (cnt <= 4) return 3;
    return 4;
  };

  const calendarDays: CalendarDayCell[] = Array.from({ length: 84 }, (_, i) => {
    const d = new Date(gridStart);
    d.setDate(gridStart.getDate() + i);
    const dk = toDayKey(d);
    const isFuture = d.getTime() > nowDate.getTime();
    const count = isFuture ? 0 : (mergedDayCounts.get(dk) ?? 0);
    return {
      dateKey: dk,
      active: !isFuture && (count > 0 || activeDaySet.has(dk)),
      count,
      intensity: isFuture ? 0 : toIntensity(count || (activeDaySet.has(dk) ? 1 : 0)),
      isToday: dk === todayKey,
      isFuture,
    };
  });

  const nonFutureCells = calendarDays.filter(c => !c.isFuture);
  const activeDays84 = nonFutureCells.filter(c => c.active).length;
  const activeDays28 = nonFutureCells.slice(-28).filter(c => c.active).length;
  const thisWeekCells = calendarDays.slice(-7);
  const activeDaysThisWeek = thisWeekCells.filter(c => !c.isFuture && c.active).length;
  const activitiesThisWeek = thisWeekCells.reduce((s, c) => s + c.count, 0);
  const weeklyGoal = Math.max(1, Math.min(7, Number(p.weeklyGoal) || 5));

  // CEFR Progression Ladder (A1..C2)
  const currentCefr: Level = p.placement?.level || savedPath.level;
  const currentIdx = LEVELS.indexOf(currentCefr);
  const certifiedLevels = new Set(certificates.map(c => c.level));
  const cefrLadder: CefrLadderStep[] = LEVELS.map((lvl, idx) => {
    const hasCert = certifiedLevels.has(lvl);
    const coursesDoneAtLvl = courseRows.filter(c => c.completed && (c.level === lvl || c.level.startsWith(lvl))).length;
    const status: CefrLadderStep['status'] = hasCert
      ? 'certified'
      : lvl === currentCefr
        ? 'current'
        : idx < currentIdx
          ? 'completed'
          : 'upcoming';
    return {
      level: lvl,
      name: tx(LEVEL_COPY[lvl].name, lang),
      status,
      hasCert,
      coursesDone: coursesDoneAtLvl,
      href: levelPath(lvl, lang),
    };
  });

  // Official Diplomas Vault cards (certificate + matching 4-section exam breakdown)
  const vaultCertificates: VaultCertificateCard[] = certificates.map(cert => {
    const matchingAttempt = finalAttempts.find(a => a.goal === cert.goal && a.level === cert.level && a.passed
      && a.correct === cert.correct && a.questionCount === cert.total);
    return {
      cert,
      pathTitle: tx(goalById(cert.goal).title, lang) || cert.pathTitle,
      sectionBreakdown: cert.sectionBreakdown ?? matchingAttempt?.sectionBreakdown ?? [],
      finalHref: pathAssessmentPath(cert.goal, cert.level, lang),
      verifyHref: certificateVerificationPath(cert.id),
      pdfEndpoint: `/learn/certificates/${cert.id}/pdf`,
    };
  });

  // Unified, strictly deduplicated Activity Timeline (max 20)
  const dedupTimeline = new Map<string, TimelineEntry>();
  const addTimeline = (entry: TimelineEntry) => {
    const dayKey = isoToDayKey(entry.at) || '0';
    const sig = `${entry.kind}:${entry.rawId}:${dayKey}`;
    const prev = dedupTimeline.get(sig);
    if (!prev || entry.at > prev.at || (entry.xp && !prev.xp) || (entry.badgeText && !prev.badgeText)) {
      dedupTimeline.set(sig, entry);
    }
  };

  for (const r of p.recent ?? []) {
    let title = r.title;
    let subtitle = r.subtitle;
    let to = r.path || hubPath(lang);
    if (r.kind === 'lesson') {
      const loc = localizedLessonTitle(r.id, lang);
      if (loc) {
        const cMatch = /^(.+)-(\d+)$/.exec(r.id);
        const cMeta = cMatch ? courseById(cMatch[1]) : undefined;
        if (r.title === r.id) title = loc.title;
        subtitle = cMeta ? `${tx(cMeta.title, lang)} · ${cMeta.level}` : (loc.course || subtitle);
        if (!r.path || r.path === '/learn/') to = loc.to || to;
      }
    } else if (r.kind === 'final') {
      const c = courseById(r.id);
      if (c) {
        title = tx(c.title, lang);
        subtitle = `${fr ? 'Évaluation finale' : 'Final quiz'} · ${c.level}`;
        to = coursePath(c, lang);
      }
    } else if (r.kind === 'dictation') {
      const meta = dictById.get(r.id);
      if (meta) {
        title = meta.title;
        subtitle = `${fr ? 'Dictée' : 'Dictation'} · ${meta.level}`;
        to = dictationCoursePath(meta, lang);
      }
    } else if (r.kind === 'dialogue') {
      const meta = dlgById.get(r.id);
      if (meta) {
        title = meta.title;
        subtitle = `Dialogue · ${meta.level}`;
        to = dialoguePath(meta, lang);
      }
    } else if (r.kind === 'ear') {
      const meta = earByIdMap.get(r.id);
      if (meta) {
        title = meta.title;
        subtitle = `${fr ? 'Oreille' : 'Ear lab'} · ${meta.level}`;
        to = earPath(meta, lang);
      }
    } else if (r.kind === 'doc') {
      const meta = docById.get(r.id);
      if (meta) {
        title = meta.title;
        subtitle = `${tx(meta.format, lang)} · ${meta.level}`;
        to = exercisePath(meta, lang);
      }
    } else if (r.kind === 'text') {
      const meta = textByIdMap.get(r.id);
      if (meta) {
        title = meta.title;
        subtitle = `${fr ? 'Texte audio' : 'Audio text'} · ${meta.level}`;
        to = textPath(meta, lang);
      }
    } else if (r.kind === 'mission') {
      const meta = missionByIdMap.get(r.id);
      if (meta) {
        title = tx(meta.title, lang);
        subtitle = `Mission · ${meta.level}`;
        to = missionPath(meta, lang);
      }
    } else if (r.kind === 'drill') {
      const meta = drillByIdMap.get(r.id);
      if (meta) {
        title = meta.title;
        subtitle = `${meta.skill === 'grammar' ? (fr ? 'Grammaire' : 'Grammar') : (fr ? 'Vocabulaire' : 'Vocabulary')} · ${levelText(meta)}`;
        to = drillPath(meta, lang);
      }
    } else if (r.kind === 'game' || r.kind === 'daily') {
      const gm = GAMES.find(x => x.id === r.id);
      if (gm) {
        title = tx(gm.title, lang);
        subtitle = tx(gm.tag, lang);
        to = gamePath(gm, lang);
      }
    } else if (r.kind === 'placement') {
      title = fr ? 'Test de niveau CECRL' : 'CEFR Level Test';
      subtitle = 'A1 → C1';
      to = placementPath(lang);
    }
    const badgeText = r.kind === 'dictation' && r.score !== undefined
      ? `${r.score}/20`
      : r.pct !== undefined
        ? `${r.pct}%`
        : r.score !== undefined
          ? `${r.score}`
          : undefined;
    addTimeline({
      key: `r:${r.kind}:${r.id}:${r.at}`,
      rawId: r.id,
      kind: r.kind,
      group: groupForKind(r.kind),
      kindLabel: kindLabelFor(r.kind, lang),
      title,
      subtitle,
      badgeText,
      badgeTone: r.pct !== undefined && r.pct >= 80 ? 'ok' : r.pct !== undefined && r.pct < 50 ? 'warn' : 'info',
      xp: r.xp,
      at: r.at,
      to,
    });
  }

  for (const [id, rec] of Object.entries(p.lessons)) {
    if (!rec.at) continue;
    const loc = localizedLessonTitle(id, lang);
    const pct = Math.round(rec.best * 100);
    addTimeline({
      key: `l:${id}:${rec.at}`,
      rawId: id,
      kind: 'lesson',
      group: 'courses',
      kindLabel: kindLabelFor('lesson', lang),
      title: loc?.title || id,
      subtitle: loc?.course,
      badgeText: `${pct}%`,
      badgeTone: pct >= 70 ? 'ok' : 'info',
      at: rec.at,
      to: loc?.to || hubPath(lang),
    });
  }
  for (const row of dictationRows) {
    if (!row.at) continue;
    addTimeline({
      key: `d:${row.id}:${row.at}`,
      rawId: row.id,
      kind: 'dictation',
      group: 'practice',
      kindLabel: kindLabelFor('dictation', lang),
      title: row.title,
      subtitle: row.level,
      badgeText: `${row.grade}/20`,
      badgeTone: row.pct >= 75 ? 'ok' : 'info',
      at: row.at,
      to: row.href,
    });
  }
  for (const row of listeningRows) {
    if (!row.at) continue;
    const rawId = row.id.split(':')[1] || row.id;
    addTimeline({
      key: `li:${row.id}:${row.at}`,
      rawId,
      kind: row.kind,
      group: 'practice',
      kindLabel: kindLabelFor(row.kind, lang),
      title: row.title,
      subtitle: `${row.kindLabel} · ${row.level}`,
      badgeText: row.scoreLabel,
      badgeTone: row.pct >= 80 ? 'ok' : 'info',
      at: row.at,
      to: row.href,
    });
  }
  for (const row of readingRows) {
    if (!row.at) continue;
    const rawId = row.id.split(':')[1] || row.id;
    addTimeline({
      key: `re:${row.id}:${row.at}`,
      rawId,
      kind: row.kind,
      group: 'practice',
      kindLabel: kindLabelFor(row.kind, lang),
      title: row.title,
      subtitle: `${row.kindLabel} · ${row.level}`,
      badgeText: row.kind === 'text' ? row.scoreLabel : undefined,
      badgeTone: row.pct >= 80 ? 'ok' : 'info',
      at: row.at,
      to: row.href,
    });
  }
  for (const row of drillRows) {
    if (!row.at) continue;
    addTimeline({
      key: `dr:${row.id}:${row.at}`,
      rawId: row.id,
      kind: 'drill',
      group: 'practice',
      kindLabel: kindLabelFor('drill', lang),
      title: row.title,
      subtitle: `${row.kindLabel} · ${row.level}`,
      badgeText: `${row.pct}%`,
      badgeTone: row.pct >= 80 ? 'ok' : 'info',
      at: row.at,
      to: row.href,
    });
  }
  for (const a of moduleAttempts) {
    const ms = Date.parse(a.submittedAt);
    if (!Number.isFinite(ms)) continue;
    addTimeline({
      key: `ma:${a.id}`,
      rawId: a.moduleId || a.id,
      kind: 'module_quiz',
      group: 'exams',
      kindLabel: kindLabelFor('module_quiz', lang),
      title: `${tx(goalById(a.goal).shortTitle, lang)} · ${a.level} (M${a.moduleIndex ?? '?'})`,
      badgeText: `${a.scorePercent}%`,
      badgeTone: a.passed ? 'ok' : 'warn',
      at: ms,
      to: levelPath(a.level, lang),
    });
  }
  for (const a of finalAttempts) {
    const ms = Date.parse(a.submittedAt);
    if (!Number.isFinite(ms)) continue;
    addTimeline({
      key: `fa:${a.id}`,
      rawId: `${a.goal}:${a.level}`,
      kind: 'path_exam',
      group: 'exams',
      kindLabel: kindLabelFor('path_exam', lang),
      title: `${tx(goalById(a.goal).title, lang)} · ${a.level}`,
      badgeText: `${a.scorePercent}%`,
      badgeTone: a.passed ? 'ok' : 'warn',
      at: ms,
      to: pathAssessmentPath(a.goal, a.level, lang),
    });
  }
  for (const c of certificates) {
    const ms = Date.parse(c.issuedAt);
    if (!Number.isFinite(ms)) continue;
    addTimeline({
      key: `cert:${c.id}`,
      rawId: c.id,
      kind: 'certificate',
      group: 'exams',
      kindLabel: kindLabelFor('certificate', lang),
      title: `${tx(goalById(c.goal).title, lang)} · ${c.level}`,
      subtitle: c.id,
      badgeText: `${Math.round((c.correct * 100) / Math.max(1, c.total))}%`,
      badgeTone: 'ok',
      at: ms,
      to: certificateVerificationPath(c.id),
    });
  }

  const timeline = [...dedupTimeline.values()].sort((a, b) => b.at - a.at).slice(0, 20);

  // Resume target
  let resumeTarget: ResumeTarget;
  if (p.last?.path && p.last.title) {
    const matchedCourse = COURSES.find(c =>
      p.last!.path === coursePath(c, 'en')
      || p.last!.path === coursePath(c, 'fr')
      || p.last!.path.startsWith(coursePath(c, 'en'))
      || p.last!.path.startsWith(coursePath(c, 'fr')),
    );
    const localizedTitle = matchedCourse && (
      p.last.title === tx(matchedCourse.title, 'en')
      || p.last.title === tx(matchedCourse.title, 'fr')
    )
      ? tx(matchedCourse.title, lang)
      : p.last.title;
    const rawSub = matchedCourse
      ? `${catName.get(matchedCourse.category) ?? ''}${catName.get(matchedCourse.category) ? ' · ' : ''}${matchedCourse.level}`
      : (p.last.course || '');
    const subtitle = !rawSub || rawSub.trim().toLowerCase() === localizedTitle.trim().toLowerCase()
      ? (fr ? 'Reprendre là où vous vous êtes arrêté' : 'Pick up right where you left off')
      : rawSub;
    const to = matchedCourse && (p.last.path === coursePath(matchedCourse, 'en') || p.last.path === coursePath(matchedCourse, 'fr'))
      ? coursePath(matchedCourse, lang)
      : p.last.path;
    resumeTarget = {
      label: localizedTitle,
      subtitle,
      to,
      autostart: true,
    };
  } else {
    const activePlan = buildStudyPlan(savedPath.goal, savedPath.level, lang);
    const firstNext = activePlan.modules.flatMap(m => m.steps).find(s => !getStepCompletion(s, snap, lang).done)
      ?? activePlan.modules[0]?.steps[0];
    if (firstNext) {
      resumeTarget = {
        label: firstNext.title,
        subtitle: `${tx(goalById(savedPath.goal).shortTitle, lang)} · ${savedPath.level}`,
        to: firstNext.to,
        autostart: Boolean(firstNext.autostart),
      };
    } else {
      resumeTarget = {
        label: fr ? 'Explorer le parcours' : 'Open study path',
        subtitle: `${savedPath.level}`,
        to: hubPath(lang),
        autostart: false,
      };
    }
  }

  const totalActivities =
    allLessonVals.length
    + Object.keys(p.finals).length
    + readingRows.length
    + listeningRows.length
    + dictationRows.length
    + drillRows.length
    + Object.keys(p.games ?? {}).length
    + storyDone
    + (p.daily?.wins ?? 0)
    + (p.placement ? 1 : 0);

  const modulesPassed = moduleMastery.filter(m => m.passed).length;

  const dbOverview: DbOverview = {
    verified: Boolean(serverData?.dbStats?.verified ?? serverData),
    lastSavedAt: serverData?.dbStats?.lastSavedAt ?? serverData?.updatedAt ?? null,
    lessonsSaved: allLessonVals.length + Object.keys(p.finals).length,
    practiceSaved: readingRows.length + listeningRows.length + dictationRows.length + drillRows.length,
    quizzesSaved: modulesPassed + finalAttempts.length,
    certificatesSaved: certificates.length,
    totalEvents: serverData?.dbStats?.totalEvents ?? Math.max(totalActivities + moduleAttempts.length + finalAttempts.length, timeline.length),
  };

  const kpis: DashboardKpis = {
    cefrLevel: currentCefr,
    cefrSource: p.placement ? 'placement' : 'path',
    placementScorePct: p.placement ? Math.round(p.placement.score * 100) : null,
    xp: p.xp,
    currentStreak: streak({ ...p, days: [...activeDaySet].sort() }),
    bestStreak: computeBestStreak(activeDaySet),
    activeDays28,
    activeDays84,
    totalActivities,
    coursesStarted: courseRows.length,
    coursesCompleted,
    modulesPassed,
    certificatesCount: certificates.length,
  };

  return {
    kpis,
    resumeTarget,
    cefrLadder,
    vaultCertificates,
    nextMilestone,
    pathCards,
    skills,
    strongestSkill,
    suggestedFocus,
    courses: courseRows,
    dictations: dictationRows,
    listening: listeningRows,
    reading: readingRows,
    drills: drillRows,
    games: gameRows,
    certificates,
    calendarDays,
    weeklyGoal,
    activeDaysThisWeek,
    activitiesThisWeek,
    timeline,
    badgesEarned: p.badges.filter(b => (BADGES as readonly string[]).includes(b)).length,
    badgesTotal: BADGES.length,
    dbOverview,
    hasAnyActivity: totalActivities > 0 || modulesPassed > 0 || certificates.length > 0 || p.xp > 0,
  };
}

export { AUTOSTART, placementPath };
