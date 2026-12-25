// The learning paths of the free courses. Small on purpose: the home page
// imports it for its "Free courses" section without pulling in the courses.
import { b, type CategoryMeta, type Lang } from './types';
import { mediaUrl } from './mediaUrl';
import versions from './image-versions.json';
import { SITUATION_CATEGORIES } from './situationTopics';

export const LEARN_BASE: Record<Lang, string> = { en: '/learn/', fr: '/fr/apprendre/' };

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'beginner',
    slug: { en: 'beginner-french', fr: 'francais-debutant' },
    name: b('Beginner French', 'Français débutant'),
    tag: b('Start here', 'Commencez ici'),
    tagline: b('Your first words, numbers and everyday situations.', 'Vos premiers mots, les nombres et les situations du quotidien.'),
    description: b(
      'Step-by-step courses to go from zero to your first real conversations: greeting people, introducing yourself, numbers and time, family and home, shopping, cafés, transport, travel and work. Every lesson makes you listen, speak and build sentences from the first minute.',
      'Des cours progressifs pour passer de zéro à vos premières vraies conversations : saluer, vous présenter, les nombres et l’heure, la famille et la maison, les courses, le café, les transports, le voyage et le travail. Chaque leçon vous fait écouter, parler et construire des phrases dès la première minute.',
    ),
    image: 'cat-beginner',
    topic: 'online',
  },
  {
    id: 'grammar',
    slug: { en: 'french-grammar', fr: 'grammaire-francaise' },
    name: b('French Grammar', 'Grammaire française'),
    tag: b('Build accuracy', 'Gagnez en précision'),
    tagline: b('Articles, tenses and the subjunctive, without the headache.', 'Articles, temps et subjonctif, sans prise de tête.'),
    description: b(
      'The grammar points that matter most, taught the way a teacher would at the board: a clear rule, many examples heard aloud, then exercises that make you use it. From articles and the present tense to the passé composé, the conditional and the subjunctive.',
      'Les points de grammaire qui comptent vraiment, expliqués comme au tableau : une règle claire, beaucoup d’exemples écoutés, puis des exercices qui vous la font utiliser. Des articles et du présent jusqu’au passé composé, au conditionnel et au subjonctif.',
    ),
    image: 'cat-grammar',
    topic: 'online',
  },
  {
    id: 'conjugation',
    slug: { en: 'french-conjugation', fr: 'conjugaison-francaise' },
    name: b('Conjugation', 'Conjugaison'),
    tag: b('Master every tense', 'Maîtrisez tous les temps'),
    tagline: b('One course per tense: endings, irregular verbs and when to use them.', 'Un cours par temps : terminaisons, verbes irréguliers et emplois.'),
    description: b(
      'One course per tense, from the présent at A1 to the literary tenses at C2. Each course goes step by step: the regular endings, the irregular verbs and spelling traps, the auxiliary and agreement rules, then the tense in real sentences. You conjugate in tables, recognise tenses by ear, write from dictation and say the forms aloud until they come naturally.',
      'Un cours par temps, du présent au A1 jusqu’aux temps littéraires au C2. Chaque cours avance pas à pas : les terminaisons régulières, les verbes irréguliers et les pièges d’orthographe, les règles d’auxiliaire et d’accord, puis le temps dans de vraies phrases. Vous conjuguez dans des tableaux, reconnaissez les temps à l’oreille, écrivez sous la dictée et prononcez les formes jusqu’à ce qu’elles deviennent naturelles.',
    ),
    image: 'cat-conjugation',
    topic: 'online',
  },
  {
    id: 'verbs',
    slug: { en: 'french-verbs', fr: 'verbes' },
    name: b('French Verbs', 'Verbes'),
    tag: b('20 essential verbs', '20 verbes essentiels'),
    tagline: b('Learn the three groups, then work through one verb at a time.', 'Découvrez les trois groupes, puis travaillez un verbe à la fois.'),
    description: b(
      'Start with the three groups, then practise 20 essential verbs in everyday sentences. Work through the main tenses, complete conjugation tables and recognise the literary forms when you read.',
      'Commencez par les trois groupes, puis entraînez-vous à employer 20 verbes essentiels dans des phrases du quotidien. Parcourez les temps courants, complétez des tableaux et apprenez à reconnaître les formes littéraires à la lecture.',
    ),
    image: 'course-cj-bilan',
    topic: 'online',
  },
  {
    id: 'spelling',
    slug: { en: 'french-spelling', fr: 'orthographe' },
    name: b('Spelling', 'Orthographe'),
    tag: b('Write without mistakes', 'Écrire sans fautes'),
    tagline: b('Accents, homophones and agreement rules.', 'Accents, homophones et règles d’accord.'),
    description: b(
      'French spelling has rules, and the frequent mistakes can be avoided with a few reliable tests. Accents and sound-spellings at A1, homophones (a / à, et / est, son / sont…) at A2, agreement of plurals, feminines and past participles at B1, with dictations recorded by native voices.',
      'L’orthographe française a ses règles, et les fautes fréquentes s’évitent avec quelques tests fiables. Les accents et les sons écrits au A1, les homophones (a / à, et / est, son / sont…) au A2, les accords du pluriel, du féminin et du participe passé au B1, avec des dictées enregistrées par des voix natives.',
    ),
    image: 'cat-spelling',
    topic: 'online',
  },
  {
    id: 'listening',
    slug: { en: 'french-listening', fr: 'comprehension-orale' },
    name: b('Listening', 'Compréhension orale'),
    tag: b('Train your ear', 'Entraînez votre oreille'),
    tagline: b('Real-life audio, level by level, with transcripts.', 'Des audios de la vie réelle, niveau par niveau, avec transcriptions.'),
    description: b(
      'Understanding spoken French is the skill learners find hardest. Train on recordings voiced by native speakers: messages and announcements at A2, radio reports and interviews at B1. Every audio is followed by questions and its transcript.',
      'Comprendre le français parlé est la compétence la plus difficile pour les apprenants. Entraînez-vous sur des enregistrements de voix natives : messages et annonces au A2, chroniques radio et interviews au B1. Chaque audio est suivi de questions et de sa transcription.',
    ),
    image: 'cat-listening',
    topic: 'online',
  },
  {
    id: 'reading',
    slug: { en: 'french-reading', fr: 'comprehension-ecrite' },
    name: b('Reading', 'Compréhension écrite'),
    tag: b('Read with ease', 'Lisez avec aisance'),
    tagline: b('Real documents, the news and great short stories.', 'Des documents réels, l’actualité et de grandes nouvelles.'),
    description: b(
      'Reading is half of the TCF and TEF, and a daily need: signs, letters, emails, the news. Train on documents laid out like the real thing at A1 and A2, articles and headlines at B1, and short extracts of great French short stories at B2 and C1, with questions that teach you where to look.',
      'La lecture représente la moitié du TCF et du TEF, et un besoin de tous les jours : panneaux, lettres, courriels, actualité. Entraînez-vous sur des documents présentés comme les vrais au A1 et au A2, des articles et des titres au B1, et de courts extraits de grandes nouvelles françaises au B2 et au C1, avec des questions qui vous apprennent où chercher.',
    ),
    image: 'cat-reading',
    topic: 'online',
  },
  {
    id: 'pronunciation',
    slug: { en: 'french-pronunciation', fr: 'prononciation-francaise' },
    name: b('Pronunciation', 'Prononciation'),
    tag: b('Sound natural', 'Parlez naturellement'),
    tagline: b('The sounds, liaisons and melody of spoken French.', 'Les sons, les liaisons et la mélodie du français parlé.'),
    description: b(
      'Train your ear and your voice: the vowels that change meaning (u / ou, é / è), nasal sounds, the French R, silent letters, liaisons and intonation. You listen to native recordings, then speak and the page tells you what it understood.',
      'Entraînez votre oreille et votre voix : les voyelles qui changent le sens (u / ou, é / è), les nasales, le R français, les lettres muettes, les liaisons et l’intonation. Vous écoutez des enregistrements natifs, puis vous parlez et la page vous dit ce qu’elle a compris.',
    ),
    image: 'cat-pronunciation',
    topic: 'online',
  },
  {
    id: 'conversation',
    slug: { en: 'french-conversation', fr: 'conversation-en-francais' },
    name: b('Conversation', 'Conversation'),
    tag: b('Speak with confidence', 'Parlez avec assurance'),
    tagline: b('Small talk, opinions, debates and Québec French.', 'Small talk, opinions, débats et français québécois.'),
    description: b(
      'Real conversations, line by line: you pick your reply in animated dialogues, learn the phrases natives actually use, give your opinion, argue a point and discover the French spoken in Québec.',
      'De vraies conversations, réplique par réplique : vous choisissez votre réponse dans des dialogues animés, apprenez les tournures que les natifs utilisent vraiment, donnez votre avis, défendez une idée et découvrez le français parlé au Québec.',
    ),
    image: 'cat-conversation',
    topic: 'online',
  },
  {
    id: 'expressions',
    slug: { en: 'french-expressions', fr: 'expressions-francaises' },
    name: b('Expressions & Idioms', 'Expressions françaises'),
    tag: b('Sound truly native', 'Parlez comme un natif'),
    tagline: b('Everyday idioms, figurative phrases, colloquial speech and proverbs from A1 to C2.', 'Expressions imagées, locutions du quotidien, français familier et proverbes du A1 au C2.'),
    description: b(
      'Go beyond textbook French and speak the way native speakers actually talk. From essential A1–A2 expressions for hunger, fatigue, time and the body to B1–B2 idioms on food, animals, emotions, work and Québec French, up to C1–C2 media rhetoric, proverbs and literary expressions. Every lesson pairs clear explanations with native voices, dialogues and interactive exercises.',
      'Allez au-delà du français scolaire et parlez comme les francophones parlent vraiment. Des expressions essentielles A1–A2 sur la faim, la fatigue, le temps et le corps aux tournures B1–B2 sur la cuisine, les animaux, les émotions, le travail et le Québec, jusqu’aux locutions politiques, proverbes et expressions littéraires C1–C2. Chaque leçon mêle explications claires, voix natives, dialogues et exercices interactifs.',
    ),
    image: 'cat-expressions',
    topic: 'online',
  },
  {
    id: 'tcf',
    slug: { en: 'tcf-canada', fr: 'tcf-canada' },
    name: b('TCF Canada', 'TCF Canada'),
    tag: b('Exam success', 'Réussite à l’examen'),
    tagline: b('Five real courses, one per skill, each from A1 to C2.', 'Cinq vrais cours, un par compétence, chacun du A1 au C2.'),
    description: b(
      'Five levelled courses to prepare the TCF Canada, accepted by IRCC for Express Entry and citizenship: listening, reading, writing, speaking, and grammar and vocabulary. Each course has six levels, from A1 to C2: an adaptive test places you, each level teaches the French of that level with exam-style practice, and 70% unlocks the next one.',
      'Cinq cours par niveaux pour préparer le TCF Canada, reconnu par IRCC pour Entrée express et la citoyenneté : compréhension orale, compréhension écrite, expression écrite, expression orale, grammaire et vocabulaire. Chaque cours compte six niveaux, du A1 au C2 : un test adaptatif vous place, chaque niveau enseigne le français de ce niveau avec des exercices type examen, et 70 % débloque le suivant.',
    ),
    image: 'cat-tcf',
    topic: 'tcf-canada',
  },
  {
    id: 'tef-quebec',
    slug: { en: 'tef-canada-quebec', fr: 'tef-canada-quebec' },
    name: b('TEF Canada & Québec', 'TEF Canada et Québec'),
    tag: b('Immigration & residency exams', 'Examens d’immigration et résidence'),
    tagline: b('Complete TEF Canada, TEFAQ & TEF IRN 2026 training across every skill (A1 to C2).', 'Préparation complète TEF Canada, TEFAQ et TEF IRN 2026 dans chaque compétence (A1 à C2).'),
    description: b(
      'Prepare for the TEF Canada, TEFAQ (Québec), TEF IRN 2026 (France A2/B1/B2 reform), and TEF Études with progressive courses across Grammar & Lexicon, Reading (CE), Listening (CO), Writing (EE), Speaking (EO), and realistic timed exam assignments from A1 to C2.',
      'Préparez le TEF Canada, le TEFAQ (Québec), le TEF IRN 2026 (réforme France A2/B1/B2) et le TEF Études grâce à des cours progressifs en grammaire et lexique, compréhension écrite (CE), compréhension orale (CO), expression écrite (EE), expression orale (EO) et devoirs chronométrés du A1 au C2.',
    ),
    image: 'cat-tef',
    topic: 'tef-canada',
  },
  {
    id: 'delf-dalf',
    slug: { en: 'delf-dalf', fr: 'delf-dalf' },
    name: b('DELF & DALF', 'DELF et DALF'),
    tag: b('Diplomas for life', 'Des diplômes à vie'),
    tagline: b('Pass the DELF A2, B1, B2 and the DALF C1.', 'Réussir le DELF A2, B1, B2 et le DALF C1.'),
    description: b(
      'The official French diplomas never expire. Learn how each paper is marked, write the essays examiners expect, and build the structured argument that the B2 and C1 levels require.',
      'Les diplômes officiels de français sont valables à vie. Découvrez comment chaque épreuve est notée, rédigez les textes qu’attendent les examinateurs et construisez l’argumentation structurée exigée aux niveaux B2 et C1.',
    ),
    image: 'cat-delf',
    topic: 'delf-dalf',
  },
  {
    id: 'france',
    slug: { en: 'living-in-france', fr: 'vivre-en-france' },
    name: b('Living in France', 'Vivre en France'),
    tag: b('Residence & nationality', 'Séjour et nationalité'),
    tagline: b('TCF IRN, civic exam and naturalisation interview: the steps since 2026.', 'TCF IRN, examen civique et entretien de naturalisation : les étapes depuis 2026.'),
    description: b(
      'Since January 2026, a multi-year residence card, a resident card and French nationality each ask for a level of French, and often for a civic exam. Find out which level you need, train for the TCF IRN, study the five themes of the civic exam with full practice exams, and prepare your interview at the prefecture.',
      'Depuis janvier 2026, une carte de séjour pluriannuelle, une carte de résident et la nationalité française demandent chacune un niveau de français, et souvent un examen civique. Trouvez le niveau qu’il vous faut, entraînez-vous au TCF IRN, étudiez les cinq thèmes de l’examen civique avec des examens blancs complets, et préparez votre entretien à la préfecture.',
    ),
    image: 'course-civic-values',
    poster: true,
  },
  {
    id: 'canada',
    slug: { en: 'work-and-citizenship-in-canada', fr: 'travail-et-citoyennete-au-canada' },
    name: b('Work & Citizenship in Canada', 'Travail et citoyenneté au Canada'),
    tag: b('Canada & Québec', 'Canada et Québec'),
    tagline: b('Public service tests, work in Québec, OQLF exam and citizenship.', 'Fonction publique, travail au Québec, examen de l’OQLF et citoyenneté.'),
    description: b(
      'In Canada, French is useful for much more than immigration. Prepare the oral and written tests of the federal public service, learn the French of a warehouse, a kitchen or a care home in Québec, understand the Québec scale, and get ready for the OQLF exam, the values test or the citizenship test.',
      'Au Canada, le français ne sert pas seulement à immigrer. Préparez les tests oraux et écrits de la fonction publique fédérale, apprenez le français d’un entrepôt, d’une cuisine ou d’une résidence au Québec, comprenez l’échelle québécoise, et préparez l’examen de l’OQLF, l’évaluation sur les valeurs ou l’examen de citoyenneté.',
    ),
    image: 'course-canada-citizenship',
    poster: true,
    topic: 'quebec',
  },
  {
    id: 'france-work',
    slug: { en: 'study-and-work-in-france', fr: 'etudier-et-travailler-en-france' },
    name: b('Study & Work in France', 'Études et travail en France'),
    tag: b('University & jobs', 'Université et emploi'),
    tagline: b('Campus France, university methods, professional diplomas and first jobs.', 'Campus France, méthodes de l’université, diplômes professionnels et premiers emplois.'),
    description: b(
      'From the first letter to the first payslip: write your Campus France file and prepare the interview, follow a lecture, present your work, deal with the online offices, find a job, and train for the DFP diplomas or for work in a hospital, a hotel, a kitchen or a private home.',
      'De la première lettre à la première fiche de paie : rédigez votre dossier Campus France et préparez l’entretien, suivez un cours magistral, présentez vos travaux, faites vos démarches en ligne, trouvez un emploi, et préparez les diplômes DFP ou un travail à l’hôpital, à l’hôtel, en cuisine ou au domicile des personnes.',
    ),
    image: 'course-campus-france-file',
    poster: true,
    topic: 'business',
  },
  {
    id: 'schools',
    slug: { en: 'school-and-international-exams', fr: 'examens-scolaires-et-internationaux' },
    name: b('School & International Exams', 'Examens scolaires et internationaux'),
    tag: b('GCSE, AP, WASSCE, fide', 'GCSE, AP, WASSCE, fide'),
    tagline: b('GCSE, DELF Prim and Junior, WASSCE, AP French, fide and French for NGOs.', 'GCSE, DELF Prim et Junior, WASSCE, AP French, fide et français des ONG.'),
    description: b(
      'French exams for pupils and for people who live or work between several countries: the new GCSE papers, DELF Prim and DELF Junior, WASSCE in West Africa, the digital AP French exam, the Swiss fide test, and the French used by NGOs in the field. Each course trains the tasks you will really have to do.',
      'Les examens de français des élèves et de celles et ceux qui vivent ou travaillent entre plusieurs pays : les nouvelles épreuves du GCSE, le DELF Prim et le DELF Junior, le WASSCE en Afrique de l’Ouest, l’examen AP French sur ordinateur, le test suisse fide, et le français des ONG sur le terrain. Chaque cours entraîne aux tâches que vous aurez vraiment à faire.',
    ),
    image: 'course-delf-junior-b1-b2',
    poster: true,
    topic: 'delf-dalf',
  },
  {
    id: 'business',
    slug: { en: 'business-french', fr: 'francais-professionnel' },
    name: b('Business French', 'Français professionnel'),
    tag: b('For your career', 'Pour votre carrière'),
    tagline: b('Emails, job interviews and meetings in French.', 'E-mails, entretiens d’embauche et réunions en français.'),
    description: b(
      'French for work in Canada, France or anywhere French is spoken: write professional emails with the right formulas, prepare a job interview and take part in meetings with confidence.',
      'Le français du travail, au Canada, en France ou ailleurs : rédiger des e-mails professionnels avec les bonnes formules, préparer un entretien d’embauche et participer aux réunions avec assurance.',
    ),
    image: 'cat-business',
    topic: 'business',
  },
  ...SITUATION_CATEGORIES,
];

export const categoryById = (id: string) => CATEGORIES.find(c => c.id === id);
export const categoryPath = (c: CategoryMeta, lang: Lang) => `${LEARN_BASE[lang]}${c.slug[lang]}/`;
/** Generated pictures live in /public/learn/img (scripts/learn-media.mjs). */
const VERSIONS = versions as Record<string, string>;
/** Picture URL with a content version (?v=…): the server caches pictures for a year. */
export const imageUrl = (key: string, width: 640 | 1200 = 1200) =>
  mediaUrl(`/learn/img/${key}${width === 640 ? '-640' : ''}.webp${VERSIONS[key] ? `?v=${VERSIONS[key]}` : ''}`);
/** The covers of the TCF labs carry their level and their title on the left, over most of the picture. */
export const hasOwnTitle = (key: string) => key.startsWith('course-tcf-lab-');
