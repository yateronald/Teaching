// Bilingual copy & Goal definitions for the Guided Study-Path Platform.
import { b, type CategoryId, type Level, type T } from '../types';
import { COURSES } from '../catalog';
import { CATEGORIES } from '../categories';
import { GAMES } from '../games/meta';
import { TOTAL_ACADEMY_ITEMS } from './builder';

const N_COURSES = COURSES.length;
const N_ITEMS = TOTAL_ACADEMY_ITEMS;
/** Everything to practise: all but the courses, the games and the placement test. */
const N_LABS = TOTAL_ACADEMY_ITEMS - COURSES.length - GAMES.length - 1;
import type { GoalMeta, StudyGoalId, StudyStepKind } from './types';

export const GOALS: GoalMeta[] = [
  {
    id: 'complete',
    badge: b('A1 → C2 · All 4 skills', 'A1 → C2 · 4 compétences'),
    title: b('Complete French', 'Français complet'),
    shortTitle: b('Complete French', 'Français complet'),
    subtitle: b(
      'Step-by-step progression combining courses, dialogues, reading texts & dictations.',
      'Progression pas à pas mêlant cours, dialogues, lectures audio et dictées.',
    ),
    image: 'goal-complete',
    photo: 'scene-greetings',
  },
  {
    id: 'tcf',
    badge: b('NCLC 7+ · Express Entry', 'NCLC 7+ · Immigration'),
    title: b('TCF Canada', 'TCF Canada'),
    shortTitle: b('TCF Canada', 'TCF Canada'),
    subtitle: b(
      'Practise timed comprehension and the three TCF Canada tasks in writing and speaking.',
      'Travaillez la compréhension chronométrée et les trois tâches du TCF Canada à l’écrit et à l’oral.',
    ),
    image: 'goal-tcf',
    photo: 'course-tcf2-b1-canada-themes',
  },
  {
    id: 'tef',
    badge: b('NCLC 7+ · Express Entry', 'NCLC 7+ · Immigration'),
    title: b('TEF Canada', 'TEF Canada'),
    shortTitle: b('TEF Canada', 'TEF Canada'),
    subtitle: b(
      'Practise TEF Canada comprehension and the Section A and B tasks in writing and speaking.',
      'Travaillez la compréhension et les sections A et B du TEF Canada à l’écrit et à l’oral.',
    ),
    image: 'goal-tef',
    photo: 'course-settling-in-canada',
  },
  {
    id: 'diploma',
    badge: b('DELF & DALF prep · A1–C2', 'Préparation DELF & DALF · A1–C2'),
    title: b('DELF & DALF Prep', 'Préparation DELF / DALF'),
    shortTitle: b('DELF / DALF', 'DELF / DALF'),
    subtitle: b(
      'Master official exam structures, argumentation, grammar precision and spelling.',
      'Maîtrisez les épreuves officielles, l’argumentation, la grammaire et l’orthographe.',
    ),
    image: 'goal-diploma',
    photo: 'text-library',
  },
  {
    id: 'fluency',
    badge: b('Real French · Audio first', 'Vrai français · Audio'),
    title: b('Daily Fluency Studio', 'Aisance au quotidien'),
    shortTitle: b('Daily Fluency', 'Aisance orale'),
    subtitle: b(
      'Train your ear, follow native dialogues, read real stories and sharpen your spelling.',
      'Entraînez votre oreille, suivez des dialogues natifs, lisez et perfectionnez l’écrit.',
    ),
    image: 'goal-fluency',
    photo: 'cat-listening',
  },
];

export const LEGACY_EXAM_GOAL: GoalMeta = {
  id: 'exams',
  badge: b('Previous study path', 'Ancien parcours'),
  title: b('TCF & TEF Canada', 'TCF et TEF Canada'),
  shortTitle: b('TCF & TEF', 'TCF et TEF'),
  subtitle: b('Combined exam study path.', 'Parcours commun de préparation aux examens.'),
  image: 'goal-tcf',
  photo: 'course-tcf2-b1-canada-themes',
};

export const goalById = (id: StudyGoalId): GoalMeta =>
  id === 'exams' ? LEGACY_EXAM_GOAL : GOALS.find(g => g.id === id) ?? GOALS[0];

export interface CourseTrackGroup {
  id: 'foundations' | 'grammar' | 'skills' | 'exams';
  title: T;
  subtitle: T;
  categories: CategoryId[];
}

/** Group related categories in the academy menu. */
export const COURSE_TRACKS: CourseTrackGroup[] = [
  {
    id: 'foundations',
    title: b('Foundations & Conversation', 'Bases & Conversation'),
    subtitle: b('Start from scratch, pronounce clearly and speak naturally.', 'Partir de zéro, bien prononcer et parler naturellement.'),
    categories: ['beginner', 'pronunciation', 'conversation', 'expressions'],
  },
  {
    id: 'grammar',
    title: b('Grammar & Spelling', 'Grammaire & Orthographe'),
    subtitle: b('Master tenses, agreements, accents and tricky homophones.', 'Maîtriser temps, accords, accents et homophones.'),
    categories: ['grammar', 'conjugation', 'verbs', 'spelling'],
  },
  {
    id: 'skills',
    title: b('Listening & Reading Courses', 'Cours d’écoute & lecture'),
    subtitle: b('Structured comprehension courses with guided strategies.', 'Cours structurés de compréhension avec stratégies guidées.'),
    categories: ['listening', 'reading'],
  },
  {
    id: 'exams',
    title: b('Exams & Career French', 'Examens & Français pro'),
    subtitle: b('TCF, TEF, DELF/DALF, school exams, and French to live, study and work in France or Canada.', 'TCF, TEF, DELF/DALF, examens scolaires, et le français pour vivre, étudier et travailler en France ou au Canada.'),
    categories: ['tcf', 'tef-quebec', 'delf-dalf', 'france', 'canada', 'france-work', 'schools', 'business'],
  },
];

export const STEP_KIND_LABEL: Record<StudyStepKind, T> = {
  course: b('Learn', 'Cours'),
  listen: b('Listen', 'Écoute'),
  read: b('Read', 'Lecture'),
  write: b('Write', 'Dictée'),
  game: b('Play', 'Jeu'),
  checkpoint: b('Checkpoint', 'Bilan'),
};

export const STUDY_COPY = {
  en: {
    bar: {
      aria: 'Free French Academy navigation',
      studyPath: 'My Path',
      byLevel: 'By Level',
      library: 'Library',
      levelTest: 'Level Test',
      progress: 'Progress',
      searchPlaceholder: `Search ${N_ITEMS} items…`,
      searchShort: 'Search',
      levelMenuTitle: 'Choose a CEFR Classroom (A1–C2)',
      levelMenuSub: 'Every level combines its guided study path, courses, listening, reading & dictations.',
      libraryMenuTitle: 'Explore the Free Library',
      libraryCourses: `${N_COURSES} structured courses (${CATEGORIES.length} paths)`,
      libraryPractice: `${N_LABS} Practice Labs`,
      libraryGames: 'French Games',
      openAllLibrary: 'Open full library explorer',
      reading: 'Reading Studio',
      listening: 'Listening Studio',
      dictation: 'Dictation Studio',
      allPractice: 'All Practice Studios',
    },
    search: {
      title: 'Search the Free Academy',
      placeholder: 'Search courses, dictations, dialogues, reading, grammar, TCF…',
      all: 'All',
      courses: 'Courses',
      dictations: 'Dictations',
      listening: 'Listening',
      reading: 'Reading',
      drills: 'Grammar & vocabulary',
      games: 'Games',
      allLevels: 'All levels',
      results: (n: number) => `${n} result${n === 1 ? '' : 's'}`,
      empty: 'No activity matches that search. Try a simpler French or English keyword.',
      reset: 'Clear filters',
      tip: 'Press Esc to close · Use ↑ ↓ and Enter to open',
      close: 'Close search',
    },
    finder: {
      eyebrow: 'Free French Study Academy · A1 to C2',
      freePill: 'Start free · First module of every path',
      title: ['Follow one clear French path,', 'not a maze of links.'],
      sub: `Pick your goal and level in 15 seconds. We organize our ${N_ITEMS} courses, dialogues, audio texts and dictations into a structured module-by-module roadmap.`,
      step1: 'Step 1 · Choose your goal',
      step2: 'Step 2 · Pick your starting level',
      notSure: 'Not sure? Take the 10-min Level Test',
      startCta: 'Confirm & open my roadmap',
      activeLabel: 'Active Study Path',
      changePath: 'Change goal or level',
      levelCount: (n: number) => `${n} activities`,
    },
    roadmap: {
      switchNext: (next: Level) => `Start Level ${next} Path`,
      openClassroom: (lv: Level) => `Open ${lv} Classroom`,
      masteryTitle: 'You are on the C2 Mastery Path',
      masteryDesc: 'Refine nuance, idiomatic listening and literary precision, or practise live with a native French teacher.',
      dailyBoostEyebrow: '3-Minute Break',
      dailyBoostCta: 'Play now',
      freePracticeTitle: 'Prefer unguided practice?',
    },
    library: {
      eyebrow: 'Optional Free Library',
      title: `Browse all ${N_ITEMS} activities anytime`,
      sub: 'Everything in our academy is organized into four clean pillars—open any resource directly whenever you want extra practice.',
      searchBtn: 'Instant search',
      tabCourses: 'Courses',
      tabPractice: 'Practice Studios',
      tabLevels: 'By CEFR Level',
      tabGames: 'Daily Games',
      openTrack: 'Open track',
      openStudio: 'Open studio',
      allCoursesHint: `Filter all ${N_COURSES} courses by level or keyword:`,
      openLevel: (lv: Level) => `Open ${lv} path & resources`,
    },
    levelPage: {
      tabPath: (lv: Level) => `${lv} Study Path`,
      tabBrowse: (lv: Level) => `All ${lv} Resources`,
      setActive: (lv: Level) => `Set ${lv} as my active path`,
      isActive: (lv: Level) => `Active path · ${lv}`,
      goalSwitch: 'Study goal:',
      totalActivities: (n: number) => `${n} activities at this level`,
      subAll: 'Everything',
      subCourses: 'Courses',
      subDictations: 'Dictations',
      subListening: 'Listening',
      subReading: 'Reading',
      subDrills: 'Grammar & vocabulary',
      subExam: 'TCF / TEF Ladder',
      showMore: (n: number) => `Show ${n} more`,
      showFewer: 'Show fewer',
    },
  },
  fr: {
    bar: {
      aria: 'Navigation de l’académie gratuite de français',
      studyPath: 'Mon parcours',
      byLevel: 'Niveaux',
      library: 'Bibliothèque',
      levelTest: 'Test',
      progress: 'Progrès',
      searchPlaceholder: 'Rechercher…',
      searchShort: 'Chercher',
      levelMenuTitle: 'Choisir une salle par niveau CECR (A1–C2)',
      levelMenuSub: 'Chaque niveau réunit son parcours guidé, ses cours, écoutes, lectures et dictées.',
      libraryMenuTitle: 'Explorer la bibliothèque libre',
      libraryCourses: `${N_COURSES} cours structurés (${CATEGORIES.length} parcours)`,
      libraryPractice: `${N_LABS} ateliers pratiques`,
      libraryGames: 'Jeux de français',
      openAllLibrary: 'Ouvrir toute la bibliothèque',
      reading: 'Atelier de lecture',
      listening: 'Atelier d’écoute',
      dictation: 'Atelier de dictée',
      allPractice: 'Tous les ateliers pratiques',
    },
    search: {
      title: 'Rechercher dans l’académie gratuite',
      placeholder: 'Cours, dictées, dialogues, lecture, grammaire, TCF…',
      all: 'Tout',
      courses: 'Cours',
      dictations: 'Dictées',
      listening: 'Écoute',
      reading: 'Lecture',
      drills: 'Grammaire et vocabulaire',
      games: 'Jeux',
      allLevels: 'Tous niveaux',
      results: (n: number) => `${n} résultat${n > 1 ? 's' : ''}`,
      empty: 'Aucune activité ne correspond. Essayez un mot-clé plus simple en français ou en anglais.',
      reset: 'Réinitialiser',
      tip: 'Échap pour fermer · ↑ ↓ et Entrée pour ouvrir',
      close: 'Fermer la recherche',
    },
    finder: {
      eyebrow: 'Académie gratuite de français · A1 à C2',
      freePill: 'Commencez gratuitement · 1er module de chaque parcours',
      title: ['Suivez un vrai parcours guidé,', 'sans jamais vous perdre.'],
      sub: `Choisissez votre objectif et votre niveau en 15 secondes. Nous organisons nos ${N_ITEMS} cours, dialogues, textes audio et dictées en modules progressifs prêts à suivre.`,
      step1: 'Étape 1 · Choisissez votre objectif',
      step2: 'Étape 2 · Choisissez votre niveau de départ',
      notSure: 'Pas sûr ? Faire le test de niveau (10 min)',
      startCta: 'Valider et ouvrir mon parcours',
      activeLabel: 'Parcours actif',
      changePath: 'Changer d’objectif ou de niveau',
      levelCount: (n: number) => `${n} activités`,
    },
    roadmap: {
      switchNext: (next: Level) => `Démarrer le parcours ${next}`,
      openClassroom: (lv: Level) => `Ouvrir la salle ${lv}`,
      masteryTitle: 'Vous suivez le parcours Maîtrise C2',
      masteryDesc: 'Affinez les nuances, l’oral rapide et la précision stylistique, ou pratiquez en direct avec un professeur natif.',
      dailyBoostEyebrow: 'Pause 3 minutes',
      dailyBoostCta: 'Jouer',
      freePracticeTitle: 'Envie de pratique libre ?',
    },
    library: {
      eyebrow: 'Bibliothèque libre',
      title: `Explorez nos ${N_ITEMS} activités à tout moment`,
      sub: 'Toute l’académie est rangée en quatre pôles limpides : ouvrez directement n’importe quelle ressource pour vous entraîner librement.',
      searchBtn: 'Recherche instantanée',
      tabCourses: 'Cours',
      tabPractice: 'Ateliers pratiques',
      tabLevels: 'Par niveau CECR',
      tabGames: 'Jeux quotidiens',
      openTrack: 'Ouvrir le parcours',
      openStudio: 'Ouvrir l’atelier',
      allCoursesHint: `Filtrer les ${N_COURSES} cours par niveau ou mot-clé :`,
      openLevel: (lv: Level) => `Ouvrir le parcours & contenus ${lv}`,
    },
    levelPage: {
      tabPath: (lv: Level) => `Parcours guidé ${lv}`,
      tabBrowse: (lv: Level) => `Toutes les ressources ${lv}`,
      setActive: (lv: Level) => `Choisir ${lv} comme parcours actif`,
      isActive: (lv: Level) => `Parcours actif · ${lv}`,
      goalSwitch: 'Objectif :',
      totalActivities: (n: number) => `${n} activités à ce niveau`,
      subAll: 'Tout voir',
      subCourses: 'Cours',
      subDictations: 'Dictées',
      subListening: 'Écoute',
      subReading: 'Lecture',
      subDrills: 'Grammaire et vocabulaire',
      subExam: 'TCF / TEF',
      showMore: (n: number) => `Afficher ${n} de plus`,
      showFewer: 'Réduire',
    },
  },
} as const;
