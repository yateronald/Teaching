// Unified catalog for the Full Library (/learn/library/, /fr/apprendre/bibliotheque/):
// organizes all 744 courses into:
//   1. Real-life Topics & Themes (12 curated cross-catalog collections)
//   2. Core Language Skills (10 categories) & Exams / Career (4 categories)
//   3. Guided Learning Paths from A1 to C2
import { CATEGORIES } from './categories';
import { COURSES, courseById, pathCourses } from './catalog';
import { buildStudyPlan } from './studyPath/builder';
import { GOALS, LEGACY_EXAM_GOAL } from './studyPath/copy';
import type { GoalMeta, StudyGoalId } from './studyPath/types';
import { LEVELS, b, type CategoryId, type CourseMeta, type Lang, type T } from './types';

export type LibraryKind = 'theme' | 'skill' | 'exam' | 'path';

export interface LibraryCollection {
  id: string;
  kind: LibraryKind;
  slug: Record<Lang, string>;
  name: T;
  tagline: T;
  description: T;
  image: string;
  readonly courses: CourseMeta[];
  relatedIds: string[];
  categoryId?: CategoryId;
  goalId?: StudyGoalId;
}

const SKILL_CATEGORY_IDS: CategoryId[] = [
  'beginner',
  'grammar',
  'conjugation',
  'verbs',
  'spelling',
  'pronunciation',
  'listening',
  'reading',
  'conversation',
  'expressions',
];

const EXAM_CATEGORY_IDS: CategoryId[] = [
  'tcf',
  'tef-quebec',
  'delf-dalf',
  'france',
  'canada',
  'france-work',
  'schools',
  'business',
];

const levelWeight = (c: CourseMeta): number => {
  const first = c.levels[0] ?? 'A1';
  const i = LEVELS.indexOf(first);
  return i === -1 ? 99 : i;
};

/** Sort courses cleanly from A1 -> C2, keeping popular/core courses early within a level. */
export function sortCoursesByLevel(list: CourseMeta[]): CourseMeta[] {
  return [...list].sort((a, bCourse) => {
    const diff = levelWeight(a) - levelWeight(bCourse);
    if (diff !== 0) return diff;
    const spanDiff = a.levels.length - bCourse.levels.length;
    if (spanDiff !== 0) return spanDiff;
    if (Boolean(a.popular) !== Boolean(bCourse.popular)) return a.popular ? -1 : 1;
    return 0;
  });
}

function collectThemeCourses(categoryIds: CategoryId[], extraIds: string[], filterFn?: (c: CourseMeta) => boolean): CourseMeta[] {
  const seen = new Set<string>();
  const out: CourseMeta[] = [];
  const push = (course: CourseMeta | undefined) => {
    if (!course || seen.has(course.id)) return;
    seen.add(course.id);
    out.push(course);
  };
  for (const catId of categoryIds) {
    for (const course of COURSES) {
      if (course.category === catId) push(course);
    }
  }
  for (const id of extraIds) {
    push(courseById(id));
  }
  if (filterFn) {
    for (const course of COURSES) {
      if (filterFn(course)) push(course);
    }
  }
  return sortCoursesByLevel(out);
}

/** Lowest → highest CEFR span string (e.g. "A1 → C2" or "B1"). */
export function libraryLevelRange(list: CourseMeta[]): string {
  const present = LEVELS.filter(l => list.some(c => c.levels.includes(l)));
  if (!present.length) return 'A1';
  return present.length > 1 ? `${present[0]} → ${present[present.length - 1]}` : present[0];
}

// ── 1. Real-life Topics & Themes (12 collections) ────────────────────────────

interface ThemeSpec {
  id: string;
  slug: Record<Lang, string>;
  name: T;
  tagline: T;
  description: T;
  image: string;
  categoryIds: CategoryId[];
  courseIds: string[];
  filterFn?: (c: CourseMeta) => boolean;
  relatedIds: string[];
}

const THEME_SPECS: ThemeSpec[] = [
  {
    id: 'travel-transport',
    slug: { en: 'travel-and-transport', fr: 'voyages-et-transports' },
    name: b('Travel & Transport', 'Voyages et transports'),
    tagline: b('Airports, hotels, directions, transit and handling surprises on the road.', 'Aéroports, hôtels, itinéraires, transports et imprévus en voyage.'),
    description: b(
      'Everything you need to travel smoothly in French: book a room, follow station and airport announcements, navigate city transit, read brochures and solve real travel disruptions from A1 to C2.',
      'Tout le français utile pour voyager sereinement : réserver un hébergement, comprendre les annonces en gare et à l’aéroport, prendre les transports, lire un guide touristique et gérer les imprévus du A1 au C2.',
    ),
    image: 'course-travel-french',
    categoryIds: ['travel'],
    courseIds: [
      'travel-french', 'town-transport', 'b-describing-places', 'b-hotel', 'b-car-driving',
      'b-seasons-travel', 'b-weekend-trip', 'bg-metro-bus-bike', 'c-travel-problems',
      'l-spoken-directions', 'l-travel-airports', 'ls-hotel-station-basics',
      'r-city-brochures', 'rd-city-guides-itineraries', 'rd-travel-reviews-tips', 'ex2-travel-road-sea',
    ],
    relatedIds: ['food-cooking', 'home-daily-life', 'culture-arts-media', 'listening'],
  },
  {
    id: 'food-cooking',
    slug: { en: 'food-and-cooking', fr: 'cuisine-et-gastronomie' },
    name: b('Food, Cooking & Cafés', 'Cuisine, café et alimentation'),
    tagline: b('Menus, markets, bakeries, recipes, dietary needs and French idioms at the table.', 'Menus, marchés, boulangeries, recettes, allergies et expressions de table.'),
    description: b(
      'From ordering your morning coffee at a bakery to following recipes, discussing dietary allergies, debating culinary choices and mastering food idioms natively.',
      'De la commande au café ou à la boulangerie aux recettes de cuisine, aux régimes alimentaires, aux marchés et aux expressions françaises autour de la table.',
    ),
    image: 'course-cooking-french',
    categoryIds: ['food'],
    courseIds: [
      'food-shopping', 'cooking-french', 'b-cafe-restaurant', 'bg-bakery-patisserie',
      'bg-supermarket-aisles', 'bg-cooking-kitchen', 'bg-eating-diet-allergies',
      'c-restaurant-social', 'cv-shops-polite-requests', 'cv-hosting-dinner-table',
      'l-cafe-orders', 'ls-bakery-market-talk', 'r-menus-timetables',
      'r-instructions-recipes', 'rd-recipes-food-blogs', 'exp-hunger-thirst-table', 'exp-food-cooking-idioms',
    ],
    relatedIds: ['travel-transport', 'home-daily-life', 'culture-arts-media', 'expressions'],
  },
  {
    id: 'sport-leisure',
    slug: { en: 'sport-and-leisure', fr: 'sport-et-loisirs' },
    name: b('Sport, Clubs & Leisure', 'Sport, clubs et loisirs'),
    tagline: b('Football, running, joining a club, hobbies, match situations and sports media.', 'Football, course, inscription en club, loisirs, arbitrage et presse sportive.'),
    description: b(
      'Learn how francophones talk about sport and free time: joining a local club, coordinating teamwork on the pitch, understanding sports bulletins and expressing preferences and hobbies.',
      'Parlez de sport et de loisirs comme les francophones : vous inscrire dans un club, communiquer sur le terrain, suivre l’actualité sportive et raconter vos passions.',
    ),
    image: 'course-scene-referee',
    categoryIds: ['sport'],
    courseIds: [
      'hobbies-likes', 'b-joining-club', 'b-sports-fitness', 'bg-hobbies-free-time',
      'c-weekend-talk', 'l-culture-sports', 'ex2-sports-games-luck',
    ],
    relatedIds: ['health-wellbeing', 'social-relationships', 'nature-environment', 'conversation'],
  },
  {
    id: 'health-wellbeing',
    slug: { en: 'health-and-wellbeing', fr: 'sante-et-bien-etre' },
    name: b('Health, Medical & Wellbeing', 'Santé, médecine et bien-être'),
    tagline: b('Doctors, pharmacies, emergencies, sleep, balance and healthcare French.', 'Médecins, pharmacies, urgences, sommeil, équilibre de vie et français médical.'),
    description: b(
      'Feel prepared when health matters most: name symptoms accurately, speak with a doctor or pharmacist, handle emergencies and explore workplace and healthcare French.',
      'Soyez prêt pour chaque situation de santé : décrire des symptômes avec précision, consulter un médecin ou un pharmacien, gérer une urgence et parler bien-être.',
    ),
    image: 'course-body-health',
    categoryIds: ['wellbeing'],
    courseIds: [
      'body-health', 'b-emergencies', 'b-pets-vet', 'bg-pharmacy-remedies',
      'c-health-lifestyle', 'healthcare-french', 'l-clinic-pharmacy',
      'exp-fatigue-sleep-morning', 'exp-body-head-eyes', 'exp-body-hands-feet',
    ],
    relatedIds: ['sport-leisure', 'home-daily-life', 'work-career', 'beginner'],
  },
  {
    id: 'home-daily-life',
    slug: { en: 'home-and-daily-life', fr: 'maison-et-vie-quotidienne' },
    name: b('Home, Housing & Everyday Life', 'Maison, logement et vie pratique'),
    tagline: b('Apartments, leases, banks, post office, shopping, neighbours and daily routines.', 'Logement, baux, banque, poste, courses, voisinage et gestes du quotidien.'),
    description: b(
      'Master practical everyday French outside the classroom: renting an apartment, understanding consumer contracts, managing bank and delivery calls and resolving neighbourhood questions.',
      'Maîtrisez le français concret de la vie quotidienne : chercher un logement, lire un bail, gérer la banque ou la poste, appeler un service et échanger avec vos voisins.',
    ),
    image: 'course-everyday-life',
    categoryIds: ['community'],
    courseIds: [
      'everyday-life', 'numbers-time', 'colors-clothes', 'appointments-services',
      'b-chores', 'b-apartment-hunting', 'b-money-banking', 'bg-morning-routine',
      'bg-home-rooms-furniture', 'bg-post-bank-admin', 'bg-moving-home-setup',
      'c-neighbours', 'c-bureaucracy-claims', 'l-numbers-prices', 'l-shops-services',
      'ls-bank-delivery-calls', 'r-signs-labels', 'r-forms-notices', 'r-classified-ads',
      'r-contracts-leases', 'r-consumer-letters', 'rd-leases-consumer-rights',
      'exp-money-shopping-value', 'ex2-clothes-fashion', 'ex2-home-doors-walls',
    ],
    relatedIds: ['canada-quebec', 'food-cooking', 'social-relationships', 'beginner'],
  },
  {
    id: 'culture-arts-media',
    slug: { en: 'culture-and-arts', fr: 'culture-arts-et-medias' },
    name: b('Culture, Arts, Cinema & Press', 'Culture, arts, cinéma et médias'),
    tagline: b('Museums, films, books, poetry, radio news, literary criticism and satire.', 'Musées, cinéma, livres, poésie, radio, critique artistique et presse.'),
    description: b(
      'Explore French-speaking culture deeply: book museum visits, discuss films and theatre, follow news bulletins and journalism, and read modern and classic authors with confidence.',
      'Plongez dans la culture francophone : visiter un musée, commenter un film ou un spectacle, suivre l’actualité à la radio et savourer la littérature classique et contemporaine.',
    ),
    image: 'course-scene-archive-photo',
    categoryIds: ['culture'],
    courseIds: [
      'b-going-out', 'c-talking-culture', 'c-media-speaking', 'l-radio-news',
      'l-documentaries', 'l-press-review', 'l-film-dialogue', 'l-culture-sports',
      'l-satire-live-radio', 'ls-rapid-cinema-banter', 'r-reviews', 'r-short-stories',
      'r-modern-literature', 'r-classic-authors', 'r-poetry', 'r-philosophical-prose',
      'r-cultural-criticism', 'r-irony-satire', 'rd-cinema-arts-magazines',
      'rd-history-chronicles', 'rd-literary-criticism-c2', 'exp-history-mythology',
      'exp-literary-moliere-lafontaine', 'ex2-music-theatre-stage',
    ],
    relatedIds: ['reading', 'listening', 'study-education', 'social-relationships'],
  },
  {
    id: 'work-career',
    slug: { en: 'work-and-career', fr: 'travail-et-carriere' },
    name: b('Work, Business & Career', 'Travail, entreprise et carrière'),
    tagline: b('Emails, job interviews, meetings, client relations, workplace talks and negotiation.', 'E-mails, entretiens, réunions, relation client, gestion de projet et négociation.'),
    description: b(
      'Build real confidence for francophone workplaces: first jobs, professional emails, team briefings, customer service, handling supplier delays and leading complex negotiations.',
      'Gagnez en aisance dans le monde professionnel francophone : premiers emplois, courriels, réunions d’équipe, service client, gestion des délais et négociation.',
    ),
    image: 'cat-business',
    categoryIds: ['business'],
    courseIds: [
      'jobs-work', 'c-networking', 'cv-giving-feedback', 'l-workplace-talk',
      'l-customer-support', 'ls-team-standups-updates', 'r-workplace-docs',
      'rd-workplace-chat-emails', 'exp-work-effort-success', 'exp-business-workplace-idioms',
    ],
    relatedIds: ['business', 'technology-digital', 'canada-quebec', 'conversation'],
  },
  {
    id: 'nature-environment',
    slug: { en: 'nature-and-environment', fr: 'nature-et-environnement' },
    name: b('Nature, Weather & Environment', 'Nature, météo et environnement'),
    tagline: b('Seasons, weather reports, animals, recycling, energy and climate reporting.', 'Saisons, bulletins météo, animaux, écologie, énergie et articles climatiques.'),
    description: b(
      'Talk about the weather naturally, learn nature and animal vocabulary, discuss everyday ecological choices and analyse science and climate articles in French.',
      'Parlez de la météo avec naturel, enrichissez votre vocabulaire des animaux et de la nature, échangez sur les gestes écologiques et lisez l’actualité climatique.',
    ),
    image: 'course-scene-courtyard-compost',
    categoryIds: ['environment'],
    courseIds: [
      'weather-seasons', 'b-animals-nature', 'b-recycling-environment', 'bg-weather-clothes',
      'l-weather-traffic', 'ls-documentary-narration', 'r-popular-science',
      'rd-climate-energy-news', 'exp-weather-nature', 'exp-animals-wild-farm', 'ex2-fire-water-elements',
    ],
    relatedIds: ['travel-transport', 'sport-leisure', 'reading', 'study-education'],
  },
  {
    id: 'technology-digital',
    slug: { en: 'technology-and-digital', fr: 'technologie-et-numerique' },
    name: b('Technology & Digital Life', 'Technologie et vie numérique'),
    tagline: b('Phones, Wi-Fi, video calls, podcasts, forums and articles on AI and digital tools.', 'Téléphones, Wi-Fi, appels vidéo, podcasts, forums et actualité du numérique.'),
    description: b(
      'Handle everyday tech cleanly in French: manage mobile and Wi-Fi issues, sound clear on phone and video calls, follow tech podcasts and read digital and AI explainers.',
      'Maîtrisez le français du numérique : téléphonie, connexion Wi-Fi, visioconférences, messages vocaux, podcasts technologiques et articles sur l’intelligence artificielle.',
    ),
    image: 'course-scene-group-mute',
    categoryIds: ['technology'],
    courseIds: [
      'b-tech-internet', 'bg-phone-wifi-apps', 'cv-phone-video-calls', 'phone-french',
      'l-voicemails', 'l-podcasts', 'ls-scheduling-voicemails', 'ls-lifestyle-tech-podcasts',
      'r-blogs-opinions', 'r-social-forums', 'rd-tech-ai-explainers',
    ],
    relatedIds: ['work-career', 'study-education', 'listening', 'conversation'],
  },
  {
    id: 'study-education',
    slug: { en: 'study-and-education', fr: 'etudes-et-formation' },
    name: b('Study, Kids & Academic French', 'Études, école et français académique'),
    tagline: b('From French for kids and school parents to university lectures and research essays.', 'Du français pour les enfants et les parents d’élèves jusqu’aux conférences universitaires.'),
    description: b(
      'Navigate learning spaces in French at every age: classroom phrases, talking with teachers, giving oral presentations, understanding university lectures and writing academic syntheses.',
      'Maîtrisez le français de l’éducation à tout âge : phrases de classe, échanges avec l’école, exposés oraux, conférences universitaires et essais académiques.',
    ),
    image: 'course-scene-oral-rehearsal',
    categoryIds: ['study'],
    courseIds: [
      'kids-french', 'b-school-studies', 'school-parents', 'c-classroom-phrases',
      'l-lectures', 'l-academic-seminars', 'ls-keynotes-conferences',
      'r-essays', 'r-reports-studies', 'rd-francophone-essays', 'ex2-latin-learned-phrases',
    ],
    relatedIds: ['delf-dalf', 'culture-arts-media', 'reading', 'grammar'],
  },
  {
    id: 'social-relationships',
    slug: { en: 'social-and-relationships', fr: 'vie-sociale-et-relations' },
    name: b('Social Life, People & Emotions', 'Vie sociale, relations et émotions'),
    tagline: b('Meeting people, invitations, feelings, humour, diplomacy and real spoken exchanges.', 'Rencontres, invitations, sentiments, humour, diplomatie et français parlé.'),
    description: b(
      'Connect naturally with French speakers: break the ice, express emotions and personality, navigate polite refusals, tell funny stories and understand nuance and tact.',
      'Créez du lien naturellement en français : briser la glace, exprimer vos émotions, accepter ou refuser avec tact, raconter une anecdote et saisir l’humour.',
    ),
    image: 'cat-conversation',
    categoryIds: [],
    courseIds: [
      'first-steps', 'feelings-personality', 'b-holidays-celebrations', 'b-my-family',
      'bg-family-celebrations', 'bg-childhood-memories', 'small-talk', 'opinions-debate',
      'c-invitations', 'c-feelings', 'c-making-friends', 'c-humour', 'c-diplomatic-mediation',
      'cv-icebreakers-smalltalk', 'cv-apologies-excuses', 'cv-compliments-gratitude',
      'cv-setting-boundaries', 'ls-friends-catching-up', 'exp-emotions-anger-joy',
      'exp-love-friendship-social', 'ex2-heart-nerves-courage',
    ],
    relatedIds: ['conversation', 'expressions', 'home-daily-life', 'beginner'],
  },
  {
    id: 'canada-quebec',
    slug: { en: 'canada-and-quebec', fr: 'canada-et-quebec' },
    name: b('Canada, Québec & Immigration', 'Canada, Québec et immigration'),
    tagline: b('Québec accents, settling in Canada, regional expressions and TCF/TEF preparation.', 'Accent québécois, installation au Canada, expressions régionales et préparation TCF/TEF.'),
    description: b(
      'Prepare specifically for life and official exams in Canada and Québec: everyday Québec vocabulary, housing and administrative tasks, regional accents, francophone literature and targeted TCF/TEF training.',
      'Préparez votre vie au Canada et au Québec ainsi que vos examens officiels : français québécois du quotidien, démarches d’installation, accents francophones et entraînement TCF/TEF.',
    ),
    image: 'cat-tef',
    categoryIds: [],
    courseIds: [
      'quebec-french', 'settling-in-canada', 'quebec-mystery', 'c-francophone-codes',
      'l-quebec-accents', 'ls-francophone-varieties', 'r-francophone-lit',
      'rd-francophone-essays', 'exp-quebec-francophonie', 'ex2-regional-gems-c2',
    ],
    filterFn: (c) => (
      (c.category === 'tcf' || c.category === 'tef-quebec')
      && /canada|qu[eé]bec|ircc|immigration|citizenship|citoyennet[eé]|express|nclc|clb|know the exam|themes/i.test(`${c.id} ${typeof c.title === 'string' ? c.title : `${c.title.en} ${c.title.fr}`}`)
    ),
    relatedIds: ['tcf', 'tef-quebec', 'work-career', 'home-daily-life'],
  },
];

export const THEME_COLLECTIONS: LibraryCollection[] = THEME_SPECS.map(spec => ({
  id: spec.id,
  kind: 'theme',
  slug: spec.slug,
  name: spec.name,
  tagline: spec.tagline,
  description: spec.description,
  image: spec.image,
  courses: collectThemeCourses(spec.categoryIds, spec.courseIds, spec.filterFn),
  relatedIds: spec.relatedIds,
}));

// ── 2. Core Skills & Exam Preparation (14 categories) ────────────────────────

function makeCategoryCollection(catId: CategoryId, kind: 'skill' | 'exam', relatedIds: string[]): LibraryCollection {
  const cat = CATEGORIES.find(c => c.id === catId)!;
  return {
    id: cat.id,
    kind,
    slug: cat.slug,
    name: cat.name,
    tagline: cat.tagline,
    description: cat.description,
    image: cat.image,
    courses: sortCoursesByLevel(pathCourses(cat.id)),
    relatedIds,
    categoryId: cat.id,
  };
}

const RELATED_BY_CAT: Record<CategoryId, string[]> = {
  beginner: ['travel-transport', 'home-daily-life', 'grammar', 'pronunciation'],
  grammar: ['conjugation', 'verbs', 'spelling', 'tcf'],
  conjugation: ['verbs', 'grammar', 'spelling', 'beginner'],
  verbs: ['conjugation', 'grammar', 'expressions', 'conversation'],
  spelling: ['grammar', 'conjugation', 'reading', 'delf-dalf'],
  pronunciation: ['listening', 'conversation', 'beginner', 'expressions'],
  listening: ['conversation', 'pronunciation', 'culture-arts-media', 'travel-transport'],
  reading: ['culture-arts-media', 'expressions', 'study-education', 'delf-dalf'],
  conversation: ['social-relationships', 'expressions', 'listening', 'work-career'],
  expressions: ['conversation', 'food-cooking', 'social-relationships', 'culture-arts-media'],
  tcf: ['tef-quebec', 'canada-quebec', 'listening', 'reading'],
  'tef-quebec': ['tcf', 'canada-quebec', 'work-career', 'listening'],
  'delf-dalf': ['reading', 'grammar', 'study-education', 'tcf'],
  france: ['france-work', 'home-daily-life', 'work-career', 'tcf'],
  canada: ['canada-quebec', 'tef-quebec', 'tcf', 'work-career'],
  'france-work': ['france', 'work-career', 'study-education', 'business'],
  schools: ['delf-dalf', 'study-education', 'grammar', 'conversation'],
  business: ['work-career', 'conversation', 'tef-quebec', 'technology-digital'],
  sport: [],
  culture: [],
  travel: [],
  environment: [],
  food: [],
  technology: [],
  wellbeing: [],
  community: [],
  study: [],
};

export const SKILL_COLLECTIONS: LibraryCollection[] = SKILL_CATEGORY_IDS.map(id =>
  makeCategoryCollection(id, 'skill', RELATED_BY_CAT[id] ?? [])
);

export const EXAM_COLLECTIONS: LibraryCollection[] = EXAM_CATEGORY_IDS.map(id =>
  makeCategoryCollection(id, 'exam', RELATED_BY_CAT[id] ?? [])
);

// ── 3. Guided Learning Paths ─────────────────────────────────────────────────

const PATH_SLUG: Record<StudyGoalId, Record<Lang, string>> = {
  complete: { en: 'path-complete-french', fr: 'parcours-francais-complet' },
  exams: { en: 'path-tcf-tef-canada', fr: 'parcours-tcf-tef-canada' },
  tcf: { en: 'path-tcf-canada', fr: 'parcours-tcf-canada' },
  tef: { en: 'path-tef-canada', fr: 'parcours-tef-canada' },
  diploma: { en: 'path-delf-dalf', fr: 'parcours-delf-dalf' },
  fluency: { en: 'path-daily-fluency', fr: 'parcours-aisance-quotidienne' },
};

const PATH_DESC: Record<StudyGoalId, T> = {
  complete: b(
    'Every core course from the Complete French roadmap across levels A1 to C2: foundations, grammar, conjugation, reading, listening and everyday fluency.',
    'Tous les cours du parcours Français complet du A1 au C2 : bases, grammaire, conjugaison, lecture, écoute et aisance au quotidien.',
  ),
  exams: b(
    'Courses from the previous combined path. Find the current TCF Canada and TEF Canada paths in the related collections.',
    'Cours de l’ancien parcours commun. Retrouvez les parcours TCF Canada et TEF Canada dans les collections associées.',
  ),
  tcf: b('The TCF Canada syllabus from A1 to C2, with comprehension strategies, three writing and speaking tasks, and practice tests.', 'Le programme du TCF Canada du A1 au C2, avec stratégies de compréhension, trois tâches à l’écrit et à l’oral et tests blancs.'),
  tef: b('The TEF Canada syllabus from A1 to C2, with comprehension drills, Section A and B practice, and practice tests.', 'Le programme du TEF Canada du A1 au C2, avec exercices de compréhension, entraînements aux sections A et B et tests blancs.'),
  diploma: b(
    'Every course curated for the DELF & DALF track across levels A1 to C2: structured argumentation, synthesis writing, grammar accuracy and listening.',
    'Les cours du parcours DELF & DALF du A1 au C2 : argumentation structurée, synthèse de documents, grammaire et compréhension.',
  ),
  fluency: b(
    'All conversation, pronunciation, listening, reading and natural-expression courses from the Daily Fluency study path across A1 to C2.',
    'Tous les cours de conversation, prononciation, écoute, lecture et expressions naturelles du parcours Aisance au quotidien du A1 au C2.',
  ),
};

const PATH_RELATED: Record<StudyGoalId, string[]> = {
  complete: ['beginner', 'grammar', 'conversation', 'travel-transport'],
  exams: ['path-tcf', 'path-tef'],
  tcf: ['tcf', 'canada-quebec', 'listening'],
  tef: ['tef-quebec', 'canada-quebec', 'listening'],
  diploma: ['delf-dalf', 'reading', 'grammar', 'study-education'],
  fluency: ['conversation', 'listening', 'expressions', 'social-relationships'],
};

const pathCoursesCache = new Map<StudyGoalId, CourseMeta[]>();

function coursesForStudyGoal(goalId: StudyGoalId): CourseMeta[] {
  const cached = pathCoursesCache.get(goalId);
  if (cached) return cached;
  const seen = new Set<string>();
  const out: CourseMeta[] = [];
  for (const lv of LEVELS) {
    const plan = buildStudyPlan(goalId, lv, 'en');
    for (const mod of plan.modules) {
      for (const step of mod.steps) {
        if (step.source.type === 'course' || step.source.type === 'ladder') {
          const id = step.source.id;
          if (id && !seen.has(id)) {
            const c = courseById(id);
            if (c) {
              seen.add(id);
              out.push(c);
            }
          }
        }
      }
    }
  }
  const sorted = sortCoursesByLevel(out);
  pathCoursesCache.set(goalId, sorted);
  return sorted;
}

function makePathCollection(g: GoalMeta): LibraryCollection {
  return {
    id: `path-${g.id}`,
    kind: 'path',
    slug: PATH_SLUG[g.id],
    name: g.title,
    tagline: g.subtitle,
    description: PATH_DESC[g.id],
    image: g.image,
    get courses() {
      return coursesForStudyGoal(g.id);
    },
    relatedIds: PATH_RELATED[g.id],
    goalId: g.id,
  };
}

export const PATH_COLLECTIONS = GOALS.map(makePathCollection);

export const ALL_LIBRARY_COLLECTIONS: LibraryCollection[] = [
  ...THEME_COLLECTIONS,
  ...SKILL_COLLECTIONS,
  ...EXAM_COLLECTIONS,
  ...PATH_COLLECTIONS,
  makePathCollection(LEGACY_EXAM_GOAL),
];

export const collectionById = (id: string): LibraryCollection | undefined =>
  ALL_LIBRARY_COLLECTIONS.find(c => c.id === id);

export const collectionBySlug = (slug: string, lang: Lang): LibraryCollection | undefined =>
  ALL_LIBRARY_COLLECTIONS.find(c => c.slug[lang] === slug);
