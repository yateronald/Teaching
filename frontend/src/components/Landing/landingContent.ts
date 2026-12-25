// Every word of the public landing page, in English and French.
//
// One typed module (instead of scattered i18n keys) so that the page, its
// pre-rendered HTML and its structured data (FAQ, courses) always say exactly
// the same thing in the same language — a requirement for rich results.

import type { TopicId } from './sitePages';

export type Lang = 'en' | 'fr';

export const SITE_URL = 'https://www.learnfrenchwithnatives.com';
export const PATHS: Record<Lang, string> = { en: '/', fr: '/fr/' };
export const CONTACT_EMAIL = 'support@learnfrenchwithnatives.com';
// The logo at the size the pages show it (40 px, sharp up to 3x screens): 4 KB
// instead of the 200 KB original.
export { default as BRAND_LOGO } from '../../assets/brand/logo-128.webp';

export interface Program {
  id: string;
  tab: string;
  exams: string;
  title: string;
  desc: string;
  includes: string[];
  levels: string;
}

export interface LandingCopy {
  meta: { title: string; description: string; ogAlt: string };
  skip: string;
  langSuggest: { text: string; link: string; dismiss: string };
  nav: { live: string; online: string; simulator: string; pricing: string; reviews: string; faq: string; signIn: string; demo: string; demoShort: string; menu: string; close: string; language: string };
  programs: { eyebrow: string; items: Program[] };
  reviews: { videos: string[]; play: string };
  faq: { title: string; more: string; items: { q: string; a: string }[] };
  finale: { login: string; trust: string };
  footer: {
    tagline: string; contactLabel: string;
    exams: string; live: string; online: string; company: string; languages: string;
    examLinks: { topic: TopicId; label: string }[];
    liveLinks: { label: string; href: string }[];
    onlineLinks: { label: string; href: string }[];
    companyLinks: { label: string; href: string; demo?: boolean }[];
    rights: string; made: string;
  };
}

// Student testimonials are quotes: they stay in the words the students used.
// `extract`: whole sentences of the same quote, for the home page.
export const QUOTES = [
  { name: 'Aarav Sharma', role: 'TEF Canada candidate', exam: 'TEF Canada', text: 'Scored CLB 9 in speaking! Classes were structured, patient, and truly native. Practice felt like real-life conversations, exactly what I needed.', extract: 'Scored CLB 9 in speaking! Classes were structured, patient, and truly native.' },
  { name: 'Priya Patel', role: 'DELF B2 graduate', exam: 'DELF B2', text: "Cleared DELF B2 on my first attempt. Mock exams and feedback were spot on. The teacher's corrections improved my fluency fast.", extract: 'Cleared DELF B2 on my first attempt. Mock exams and feedback were spot on.' },
  { name: 'Rohan Mehta', role: 'Business professional', text: 'Needed French for clients in Quebec. Flexible scheduling and industry vocabulary focus helped me present confidently in French within months.', extract: 'Flexible scheduling and industry vocabulary focus helped me present confidently in French within months.' },
  { name: 'Arjun Iyer', role: 'TCF candidate', exam: 'TCF', text: 'Clear strategies for TCF listening and speaking. My scores improved quickly thanks to targeted feedback and daily practice.' },
  { name: 'Sneha Kapoor', role: 'Student', text: 'The step-by-step curriculum and native accents made learning enjoyable. Speaking clubs boosted my confidence in just weeks!' },
];

const en: LandingCopy = {
  meta: {
    title: 'Learn French Online with Native Teachers | TEF & TCF Canada Prep',
    description: 'Learn French live with a native teacher, or online at your own pace: interactive courses, TCF and TEF Canada, DELF. Book a free demo or start for free.',
    ogAlt: 'Learn French with Natives: live classes with native teachers and online courses',
  },
  skip: 'Skip to main content',
  langSuggest: { text: 'Cette page existe aussi en français.', link: 'Voir en français', dismiss: 'Close' },
  nav: { live: 'Live classes', online: 'Online courses', simulator: 'Exam simulator', pricing: 'Prices', reviews: 'Reviews', faq: 'Questions', signIn: 'Sign in', demo: 'Book a free demo', demoShort: 'Free demo', menu: 'Open menu', close: 'Close menu', language: 'Language' },
  programs: {
    eyebrow: 'Programs',
    items: [
      {
        id: 'canada', tab: 'Immigrate to Canada', exams: 'TEF Canada · TCF Canada', title: 'TEF Canada & TCF Canada',
        desc: 'The French tests accepted by IRCC for Express Entry and Canadian citizenship. We prepare all four skills and train you until your target CLB is within reach.',
        includes: ['All four skills: listening, reading, writing, speaking', 'Full mock exams in real conditions', 'TCF simulator for speaking and writing, scored in CLB', 'Proven strategies for every task type'],
        levels: 'A2 → C1',
      },
      {
        id: 'quebec', tab: 'Settle in Québec', exams: 'TCF Québec · TEFAQ', title: 'TCF Québec & TEFAQ',
        desc: 'Québec immigration programs give spoken French the most weight, so that is where we start, with everyday Québec situations and timed practice, then the written tests if your program requires them.',
        includes: ['Intensive speaking & listening practice', 'Mock exams with timed audio', 'Everyday Québec situations', 'Personal feedback after every session'],
        levels: 'A2 → C1',
      },
      {
        id: 'diplomas', tab: 'Earn a diploma', exams: 'DELF A1–B2 · DALF C1–C2', title: 'DELF & DALF',
        desc: "Official diplomas from France's Ministry of Education, valid for life. We prepare each level in the official exam format, with full mock papers.",
        includes: ['Every level from A1 to C2', 'Official format for all four papers', 'Full mock exams with corrections', 'Writing and speaking coaching'],
        levels: 'A1 → C2',
      },
      {
        id: 'everyday', tab: 'Work & everyday French', exams: 'Business · Conversation · Kids 6–16', title: 'Business, conversation & kids',
        desc: 'Speak with confidence at work and in daily life: meetings and presentations in business French, immersive conversation practice, and playful classes for children aged 6 to 16.',
        includes: ['Business French: meetings, presentations, emails', 'Conversation: pronunciation, fluency, culture', 'Kids 6–16: stories, games, age-adapted activities', 'A schedule that fits your time zone'],
        levels: 'A1 → C2',
      },
    ],
  },
  reviews: { videos: ['Our teaching method', 'Student success stories'], play: 'Play the video' },
  faq: {
    title: 'Questions before you start',
    more: 'Still have a question? Write to us',
    items: [
      { q: 'What is the difference between live classes and online courses?', a: 'In a live class, a teacher is with you on video at a fixed time. In an online course, you follow interactive lessons alone, whenever you want.' },
      { q: 'Can I do both?', a: 'Yes. Many goals need both: live classes to speak, and online courses to practise between two classes.' },
      { q: 'Do I have to install a program for the live class?', a: 'No. The class opens in your browser. You only need a camera, a microphone and a good connection.' },
      { q: 'What can I do for free?', a: 'The demo class with a teacher, the level test, and the first module of every learning path with a free account.' },
      { q: 'I am a complete beginner. Where do I start?', a: 'With the free level test, or with the course “First Steps in French”. If you prefer to speak from day one, book the free demo class.' },
      { q: 'What is the difference between TEF Canada and TCF Canada?', a: 'Both are official French tests accepted by Immigration, Refugees and Citizenship Canada (IRCC) for Express Entry and citizenship. Their formats differ; the right choice depends on your immigration program and on test availability near you. We help you decide during your free demo.' },
      { q: 'What CLB level do I need for Express Entry?', a: 'It depends on your program. The Federal Skilled Worker Program asks for at least CLB 7 in all four skills, and Express Entry gives additional points to candidates who reach CLB 7 or higher in all four French skills. We confirm your exact target during your free demo.' },
      { q: 'How long does it take to prepare?', a: 'It depends on your starting level. Most students reach CLB 7 within 3 to 6 months of consistent training (3 to 4 sessions a week). Higher targets such as CLB 9 may take 6 to 12 months. You receive a personal roadmap after your free demo.' },
      { q: 'How does the exam simulator work?', a: 'You take the TCF Canada papers in real conditions: official timings, an AI examiner for speaking and a 60-minute clock for writing. Each speaking and writing task is corrected twice on the official grid, and you receive a CEFR level, a CLB estimate and your priorities. It is a practice estimate: official scores are awarded by certified examiners.' },
      { q: 'Are your French teachers native speakers?', a: 'Yes. Every teacher is a certified native French speaker with several years of teaching experience and specialised training for TEF, TCF, DELF and DALF.' },
      { q: 'Do you teach children?', a: 'Yes. We offer interactive live classes for children aged 6 to 16, and we teach every level from A1 to C2.' },
    ],
  },
  finale: { login: 'I already have an account', trust: 'No commitment · 100% free demo' },
  footer: {
    tagline: 'Your partner for French exam success. Native teachers, proven methods, real results.',
    contactLabel: 'Questions & support',
    exams: 'Exam preparation', live: 'Live classes', online: 'Online courses', company: 'Company', languages: 'Languages',
    examLinks: [
      { topic: 'tef-canada', label: 'TEF Canada' }, { topic: 'tcf-canada', label: 'TCF Canada' },
      { topic: 'quebec', label: 'TCF Québec & TEFAQ' }, { topic: 'delf-dalf', label: 'DELF & DALF' },
    ],
    liveLinks: [{ label: 'How it works', href: '#how' }],
    onlineLinks: [{ label: 'Plans and prices', href: '#pricing' }],
    companyLinks: [
      { label: 'Book a free demo', href: '#', demo: true }, { label: 'Student reviews', href: '#reviews' },
      { label: 'Questions and answers', href: '#faq' },
      { label: 'Contact us', href: `mailto:${CONTACT_EMAIL}` }, { label: 'Sign in', href: '/learn/sign-in/' },
    ],
    rights: 'All rights reserved.',
    made: 'Made with care for our French learners.',
  },
};

const fr: LandingCopy = {
  meta: {
    title: 'Cours de français en ligne, profs natifs | TEF & TCF Canada',
    description: 'Apprenez le français en direct avec un professeur natif, ou en ligne à votre rythme : cours interactifs, TCF et TEF Canada, DELF. Démo gratuite.',
    ogAlt: 'Learn French with Natives : cours en direct avec des professeurs natifs et cours en ligne',
  },
  skip: 'Aller au contenu principal',
  langSuggest: { text: 'This page is also available in English.', link: 'View in English', dismiss: 'Fermer' },
  nav: { live: 'Cours en direct', online: 'Cours en ligne', simulator: 'Simulateur TCF', pricing: 'Tarifs', reviews: 'Avis', faq: 'Questions', signIn: 'Se connecter', demo: 'Démo gratuite', demoShort: 'Démo', menu: 'Ouvrir le menu', close: 'Fermer le menu', language: 'Langue' },
  programs: {
    eyebrow: 'Programmes',
    items: [
      {
        id: 'canada', tab: 'Immigrer au Canada', exams: 'TEF Canada · TCF Canada', title: 'TEF Canada et TCF Canada',
        desc: 'Les tests de français acceptés par IRCC pour Entrée express et la citoyenneté canadienne. Nous préparons les quatre compétences et vous entraînons jusqu’à ce que votre NCLC cible soit à portée.',
        includes: ['Les quatre compétences : compréhension et expression, orales et écrites', 'Examens blancs complets en conditions réelles', 'Simulateur du TCF pour l’oral et l’écrit, noté en NCLC', 'Des stratégies éprouvées pour chaque type de tâche'],
        levels: 'A2 → C1',
      },
      {
        id: 'quebec', tab: 'S’installer au Québec', exams: 'TCF Québec · TEFAQ', title: 'TCF Québec et TEFAQ',
        desc: 'L’oral pèse le plus dans les programmes d’immigration du Québec : c’est par là que nous commençons, avec des situations du quotidien québécois et une pratique chronométrée, puis l’écrit si votre programme l’exige.',
        includes: ['Pratique intensive de l’oral', 'Examens blancs avec audio chronométré', 'Situations du quotidien au Québec', 'Retour personnalisé après chaque séance'],
        levels: 'A2 → C1',
      },
      {
        id: 'diplomas', tab: 'Obtenir un diplôme', exams: 'DELF A1–B2 · DALF C1–C2', title: 'DELF et DALF',
        desc: 'Les diplômes officiels du ministère français de l’Éducation, valables à vie. Nous préparons chaque niveau au format officiel, avec des sujets blancs complets.',
        includes: ['Tous les niveaux, du A1 au C2', 'Format officiel des quatre épreuves', 'Examens blancs complets et corrigés', 'Coaching en expression écrite et orale'],
        levels: 'A1 → C2',
      },
      {
        id: 'everyday', tab: 'Français pro et du quotidien', exams: 'Affaires · Conversation · Enfants 6–16 ans', title: 'Affaires, conversation et enfants',
        desc: 'Parlez avec assurance au travail et au quotidien : réunions et présentations en français des affaires, conversation immersive, et cours ludiques pour les enfants de 6 à 16 ans.',
        includes: ['Français des affaires : réunions, présentations, courriels', 'Conversation : prononciation, aisance, culture', 'Enfants 6–16 ans : histoires, jeux, activités adaptées', 'Des horaires adaptés à votre fuseau'],
        levels: 'A1 → C2',
      },
    ],
  },
  reviews: { videos: ['Notre méthode d’enseignement', 'Réussites étudiantes'], play: 'Lire la vidéo' },
  faq: {
    title: 'Vos questions avant de commencer',
    more: 'Une autre question ? Écrivez-nous',
    items: [
      { q: 'Quelle est la différence entre les cours en direct et les cours en ligne ?', a: 'Dans un cours en direct, un professeur est avec vous en visio, à une heure fixée. Dans un cours en ligne, vous suivez des leçons interactives en autonomie, quand vous voulez.' },
      { q: 'Puis-je faire les deux ?', a: 'Oui. Beaucoup d’objectifs demandent les deux : les cours en direct pour parler, et les cours en ligne pour vous entraîner entre deux séances.' },
      { q: 'Faut-il installer un logiciel pour le cours en direct ?', a: 'Non. Le cours s’ouvre dans votre navigateur. Il vous faut seulement une caméra, un micro et une bonne connexion.' },
      { q: 'Qu’est-ce qui est gratuit ?', a: 'La démo avec un professeur, le test de niveau, et le premier module de chaque parcours avec un compte gratuit.' },
      { q: 'Je suis grand débutant. Par où commencer ?', a: 'Par le test de niveau gratuit, ou par le cours « Premiers pas en français ». Si vous préférez parler dès le premier jour, réservez la démo gratuite.' },
      { q: 'Quelle est la différence entre le TEF Canada et le TCF Canada ?', a: 'Ce sont deux tests officiels de français acceptés par Immigration, Réfugiés et Citoyenneté Canada (IRCC) pour Entrée express et la citoyenneté. Leurs formats diffèrent ; le bon choix dépend de votre programme d’immigration et des sessions disponibles près de chez vous. Nous vous aidons à choisir pendant votre démo gratuite.' },
      { q: 'Quel NCLC faut-il pour Entrée express ?', a: 'Cela dépend du programme. Le Programme des travailleurs qualifiés (fédéral) exige au moins NCLC 7 dans les quatre compétences, et Entrée express accorde des points supplémentaires aux candidats qui atteignent NCLC 7 ou plus dans les quatre compétences en français. Nous confirmons votre cible exacte pendant votre démo gratuite.' },
      { q: 'Combien de temps faut-il pour se préparer ?', a: 'Cela dépend de votre niveau de départ. La plupart des étudiants atteignent NCLC 7 en 3 à 6 mois d’entraînement régulier (3 à 4 séances par semaine). Des objectifs plus élevés, comme NCLC 9, peuvent demander 6 à 12 mois. Vous recevez une feuille de route personnalisée après votre démo gratuite.' },
      { q: 'Comment fonctionne le simulateur d’examen ?', a: 'Vous passez les épreuves du TCF Canada en conditions réelles : minutage officiel, examinateur IA pour l’oral et chronomètre de 60 minutes pour l’écrit. Chaque tâche d’expression est corrigée deux fois selon la grille officielle, et vous recevez un niveau CECR, une estimation NCLC et vos priorités. Il s’agit d’une estimation d’entraînement : le score officiel est attribué par des correcteurs habilités.' },
      { q: 'Vos professeurs sont-ils des locuteurs natifs ?', a: 'Oui. Chaque professeur est un francophone natif certifié, avec plusieurs années d’expérience et une formation spécialisée pour le TEF, le TCF, le DELF et le DALF.' },
      { q: 'Accueillez-vous les enfants ?', a: 'Oui. Nous proposons des cours interactifs en direct pour les enfants de 6 à 16 ans, et nous enseignons tous les niveaux, du A1 au C2.' },
    ],
  },
  finale: { login: 'J’ai déjà un compte', trust: 'Sans engagement · Démo 100 % gratuite' },
  footer: {
    tagline: 'Votre partenaire pour réussir vos examens de français. Professeurs natifs, méthodes éprouvées, résultats réels.',
    contactLabel: 'Questions et assistance',
    exams: 'Préparation aux examens', live: 'Cours en direct', online: 'Cours en ligne', company: 'Entreprise', languages: 'Langues',
    examLinks: [
      { topic: 'tef-canada', label: 'TEF Canada' }, { topic: 'tcf-canada', label: 'TCF Canada' },
      { topic: 'quebec', label: 'TCF Québec et TEFAQ' }, { topic: 'delf-dalf', label: 'DELF et DALF' },
    ],
    liveLinks: [{ label: 'Comment ça marche', href: '#how' }],
    onlineLinks: [{ label: 'Formules et tarifs', href: '#pricing' }],
    companyLinks: [
      { label: 'Réserver une démo gratuite', href: '#', demo: true }, { label: 'Avis des étudiants', href: '#reviews' },
      { label: 'Questions fréquentes', href: '#faq' },
      { label: 'Nous contacter', href: `mailto:${CONTACT_EMAIL}` }, { label: 'Se connecter', href: '/fr/apprendre/connexion/' },
    ],
    rights: 'Tous droits réservés.',
    made: 'Conçu avec soin pour nos apprenants de français.',
  },
};

export const LANDING: Record<Lang, LandingCopy> = { en, fr };
