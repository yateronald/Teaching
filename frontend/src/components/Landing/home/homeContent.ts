// Every word of the home page's own sections, in English and French: the two
// ways of learning (live classes, online courses), the sentence to finish, the
// classroom, the exercise, the comparison, the TCF simulator and the closing.
// What other pages share (menu, programmes, questions, footer) stays in
// ../landingContent.ts. Hindi and Punjabi are read on top of the English
// (src/locale): keep every text here, never typed straight into a component.
import type { Lang } from '../landingContent';

export type Goal = 'exam' | 'diploma' | 'work' | 'daily' | 'child';
export type Way = 'live' | 'online' | 'both';
export const GOALS: Goal[] = ['exam', 'diploma', 'work', 'daily', 'child'];
export const WAYS: Way[] = ['live', 'online', 'both'];

/** The number of courses behind an answer (several numbers when it names two paths). */
type Counted = (first: string, second: string) => string;

interface HomeCopy {
  hero: {
    before: string; live: string; or: string; online: string; lead: string;
    liveTitle: string; liveText: string; liveCta: string; liveAlt: string;
    onlineTitle: string; onlineText: (courses: string) => string; onlineCta: string; onlineMine: string; onlineAlt: string;
    learners: string; learnersText: string; teachers: string; teachersText: string; levels: string; levelsText: string;
  };
  sentence: {
    title: string; before: string; middle: string; goalLabel: string; wayLabel: string;
    goals: Record<Goal, string>; ways: Record<Way, string>;
    live: Record<Goal, [string, string]>;
    online: Record<Exclude<Goal, 'child'>, [Counted, string]>;
    childNote: string; ctaLive: string; ctaOnline: string;
  };
  live: {
    title: string; accent: string; facts: [string, string][]; cta: string; how: string;
    roomLabel: string; roomTitle: string; teacher: string; you: string; student: string;
    steps: [string, string][]; programsTitle: string; programsText: string;
  };
  online: {
    title: string; accent: string; lead: string;
    courses: string; lessons: string; practice: string; videos: string;
    test: string; paths: (n: number) => string; pathCount: (n: number) => string;
    tryTitle: string; tryHelp: string; trySlot: string; tryBank: string; tryHint: string;
    good: string; almost: string; almostStart: string; almostOrder: string; again: string; retry: string; tryAlt: string;
  };
  compare: { title: string; live: string; online: string; rows: [string, string, string][]; price: string; priceLive: string; priceOnline: string; priceOnlineFrom: (price: string) => string };
  simulator: {
    title: string; lead: string; papers: [string, string][]; cta: string; ask: string; open: string; monthly: (price: string) => string;
    sheet: string; clb: string; level: string; criteria: [string, number][]; note: string;
  };
  reviews: { title: string };
  end: { liveTitle: string; liveText: string; onlineTitle: string; onlineText: string };
}

const en: HomeCopy = {
  hero: {
    before: 'Learn French', live: 'live with a native teacher,', or: 'or', online: 'online at your own pace.',
    lead: 'Choose one, or do both. For the TCF, the TEF, the DELF, the DALF, your job or daily life.',
    liveTitle: 'Live classes', liveText: 'On video with your teacher, one-to-one or in a small group.', liveCta: 'Book a free demo',
    liveAlt: 'Illustration of friends talking at a café table in Paris',
    onlineTitle: 'Online courses', onlineText: n => `${n} interactive courses, open day and night.`, onlineCta: 'Start for free', onlineMine: 'Open my courses',
    onlineAlt: 'Illustration of a learner listening with headphones beside the Seine',
    learners: '3,000+', learnersText: 'learners',
    teachers: '15+', teachersText: 'native-speaking teachers', levels: 'A1 to C2', levelsText: 'every level',
  },
  sentence: {
    title: 'Finish the sentence. We show you where to start.',
    before: 'I want to', middle: 'and I prefer', goalLabel: 'My goal', wayLabel: 'How I want to learn',
    goals: {
      exam: 'pass the TCF or the TEF', diploma: 'earn the DELF or the DALF', work: 'use French at work',
      daily: 'speak in daily life', child: 'help my child learn',
    },
    ways: { live: 'a teacher with me.', online: 'to study on my own.', both: 'a bit of both.' },
    live: {
      exam: ['Live TCF and TEF classes.', 'Your teacher trains you for the four papers, and corrects your speaking and your writing.'],
      diploma: ['Live DELF and DALF classes.', 'Your teacher prepares you for the four papers of your level, with full mock exams.'],
      work: ['Live business French.', 'Meetings, presentations, emails: your teacher works on the situations of your job.'],
      daily: ['Live conversation classes.', 'You speak from the first minute, and the grammar comes when you need it.'],
      child: ['Live classes for children aged 6 to 16,', 'with stories, games and activities for their age.'],
    },
    online: {
      exam: [n => `${n} TCF and TEF courses`, 'from A1 to C2, and a TCF simulator to rehearse in exam conditions.'],
      diploma: [n => `${n} DELF and DALF courses,`, 'with the grammar, listening and reading of your level.'],
      work: [n => `${n} business French courses,`, 'to follow when you have a free moment.'],
      daily: [(a, b) => `${a} beginner and ${b} conversation courses,`, 'with dialogues to hear and repeat.'],
    },
    childNote: 'For a child, we recommend a teacher: it is the best way to keep them talking.',
    ctaLive: 'Book a free demo', ctaOnline: 'See these courses',
  },
  live: {
    title: 'Live classes:', accent: 'you speak, your teacher corrects you.',
    facts: [
      ['One-to-one or small group', 'For exams, work, conversation, and children aged 6 to 16.'],
      ['Nothing to install', 'The class opens in your browser, with a shared board, documents and chat.'],
      ['Times that suit your time zone', 'You choose your days with us, and you get a reminder before class.'],
      ['Work between two classes', 'Your teacher gives you exercises, and you see your marks on the platform.'],
    ],
    cta: 'Book a free demo', how: 'How classes work',
    roomLabel: 'A live class: the teacher corrects a sentence on the shared board, and the student sees it at once.',
    roomTitle: 'French class, level A2', teacher: 'Teacher', you: 'You', student: 'Student',
    steps: [
      ['Free demo', 'You meet a teacher, who checks your level and listens to your goal.'],
      ['Your plan', 'We agree on the format, the timetable and the price. You decide after.'],
      ['First class', 'You open the link, and you speak French from the first minute.'],
    ],
    programsTitle: 'What we teach live', programsText: 'Every programme is one-to-one or in a small group, from the level you have today.',
  },
  online: {
    title: 'Online courses:', accent: 'you learn when you want.',
    lead: 'Short lessons where you listen, speak and build sentences, with the answer explained at once. The first module of every path is free.',
    courses: 'courses, from A1 to C2', lessons: 'interactive lessons', practice: 'practice activities and dictations', videos: 'courses with a video lesson',
    test: 'Test my level, 10 min', paths: n => `See the ${n} learning paths`, pathCount: n => `${n} courses`,
    tryTitle: 'Try one now: order a croissant', tryHelp: 'Touch the words to put them in the right order.',
    trySlot: 'Your sentence', tryBank: 'Words to place',
    tryHint: 'Every lesson works like this: you do something, and you see at once if it is right.',
    good: 'You can order in a bakery.', almost: 'Almost.',
    almostStart: 'Start with the person who asks: “Je”.', almostOrder: 'The verb follows “Je”, and the polite words come last.',
    again: 'Play again', retry: 'Try again', tryAlt: 'Illustration of two people greeting each other in front of a bakery',
  },
  compare: {
    title: 'Live or online? The difference in one look', live: 'Live classes', online: 'Online courses',
    rows: [
      ['How it works', 'A video class with your teacher', 'Interactive lessons you do alone'],
      ['When', 'At the times you agree with us', 'Any time, day or night'],
      ['Who corrects you', 'Your teacher, while you speak', 'The lesson itself, at once'],
      ['Best for', 'Speaking with confidence, an exam with a date', 'Vocabulary, grammar, listening, a tight budget'],
    ],
    price: 'Price', priceLive: 'Given after your free demo', priceOnline: 'The first module of every path is free',
    priceOnlineFrom: p => `First modules free, then from ${p} a month`,
  },
  simulator: {
    title: 'Take the TCF before the real TCF.',
    lead: 'The four papers with the official timing, and an estimated score at the end. You can use it with your teacher, or on your own.',
    papers: [
      ['Listening', '39 questions, 35 minutes'], ['Reading', '39 questions, 60 minutes'],
      ['Writing', '3 tasks, 60 minutes, corrected on the official grid'], ['Speaking', '3 tasks, about 12 minutes, with an AI examiner'],
    ],
    cta: 'See the exam simulator', ask: 'Ask for a demo access', open: 'Open my simulator', monthly: p => `${p} for one month`,
    sheet: 'Example: speaking, mock exam 3', clb: 'CLB 8', level: 'level B2',
    criteria: [['Task', 14], ['Coherence', 13], ['Vocabulary', 12.5], ['Grammar', 11.5], ['Pronunciation', 13]],
    note: 'A practice estimate. Only certified examiners give the official score.',
  },
  reviews: { title: 'What our students say' },
  end: {
    liveTitle: 'Meet your teacher.', liveText: 'The demo class is free, without commitment.',
    onlineTitle: 'Or open your first lesson.', onlineText: 'The first module of every path is free.',
  },
};

const fr: HomeCopy = {
  hero: {
    before: 'Apprenez le français', live: 'en direct avec un professeur natif,', or: 'ou', online: 'en ligne, à votre rythme.',
    lead: 'L’un, l’autre ou les deux. Pour le TCF, le TEF, le DELF, le DALF, votre travail ou la vie de tous les jours.',
    liveTitle: 'Cours en direct', liveText: 'En visio avec votre professeur, en individuel ou en petit groupe.', liveCta: 'Démo gratuite',
    liveAlt: 'Illustration d’amis qui discutent à la terrasse d’un café à Paris',
    onlineTitle: 'Cours en ligne', onlineText: n => `${n} cours interactifs, ouverts jour et nuit.`, onlineCta: 'Essayer gratuitement', onlineMine: 'Ouvrir mes cours',
    onlineAlt: 'Illustration d’une apprenante qui écoute avec un casque au bord de la Seine',
    learners: '3 000+', learnersText: 'apprenants',
    teachers: '15+', teachersText: 'professeurs natifs', levels: 'A1 à C2', levelsText: 'tous les niveaux',
  },
  sentence: {
    title: 'Complétez la phrase, nous vous disons par où commencer.',
    before: 'Je veux', middle: 'et je préfère', goalLabel: 'Mon objectif', wayLabel: 'Ma façon d’apprendre',
    goals: {
      exam: 'réussir le TCF ou le TEF', diploma: 'obtenir le DELF ou le DALF', work: 'parler français au travail',
      daily: 'me débrouiller au quotidien', child: 'aider mon enfant à apprendre',
    },
    ways: { live: 'avoir un professeur.', online: 'travailler à mon rythme.', both: 'faire un peu des deux.' },
    live: {
      exam: ['Des cours en direct pour le TCF et le TEF.', 'Votre professeur vous entraîne aux quatre épreuves et corrige votre oral et vos textes.'],
      diploma: ['Des cours en direct pour le DELF et le DALF.', 'Votre professeur vous prépare aux quatre épreuves de votre niveau, avec des examens blancs complets.'],
      work: ['Du français professionnel en direct.', 'Réunions, présentations, courriels : votre professeur part des situations de votre métier.'],
      daily: ['Des cours de conversation en direct.', 'Vous parlez dès la première minute, et la grammaire vient quand vous en avez besoin.'],
      child: ['Des cours en direct pour les enfants de 6 à 16 ans,', 'avec des histoires, des jeux et des activités de leur âge.'],
    },
    online: {
      exam: [n => `${n} cours pour le TCF et le TEF,`, 'du A1 au C2, et un simulateur du TCF pour vous entraîner en conditions d’examen.'],
      diploma: [n => `${n} cours pour le DELF et le DALF,`, 'avec la grammaire, l’écoute et la lecture de votre niveau.'],
      work: [n => `${n} cours de français professionnel,`, 'à suivre dès que vous avez un moment.'],
      daily: [(a, b) => `${a} cours pour débutants et ${b} cours de conversation,`, 'avec des dialogues à écouter et à répéter.'],
    },
    childNote: 'Pour un enfant, nous conseillons un professeur : c’est le meilleur moyen de le faire parler.',
    ctaLive: 'Réserver une démo gratuite', ctaOnline: 'Voir ces cours',
  },
  live: {
    title: 'Cours en direct :', accent: 'vous parlez, votre professeur vous corrige.',
    facts: [
      ['En individuel ou en petit groupe', 'Pour un examen, le travail, la conversation, et pour les enfants de 6 à 16 ans.'],
      ['Rien à installer', 'Le cours s’ouvre dans votre navigateur, avec un tableau partagé, des documents et une messagerie.'],
      ['Des horaires adaptés à votre fuseau', 'Vous choisissez vos jours avec nous et vous recevez un rappel avant le cours.'],
      ['Du travail entre deux cours', 'Votre professeur vous donne des exercices et vous voyez vos notes sur la plateforme.'],
    ],
    cta: 'Démo gratuite', how: 'Comment se passe un cours',
    roomLabel: 'Un cours en direct : la professeure corrige une phrase au tableau partagé, et l’élève le voit aussitôt.',
    roomTitle: 'Cours de français, niveau A2', teacher: 'Professeure', you: 'Vous', student: 'Élève',
    steps: [
      ['Une démo gratuite', 'Vous rencontrez un professeur, qui évalue votre niveau et écoute votre objectif.'],
      ['Votre programme', 'Nous fixons ensemble la formule, les horaires et le prix. Vous décidez ensuite.'],
      ['Votre premier cours', 'Vous ouvrez le lien et vous parlez français dès la première minute.'],
    ],
    programsTitle: 'Ce que nous enseignons en direct', programsText: 'Chaque programme se suit en individuel ou en petit groupe, à partir de votre niveau actuel.',
  },
  online: {
    title: 'Cours en ligne :', accent: 'vous apprenez quand vous voulez.',
    lead: 'Des leçons courtes où vous écoutez, parlez et construisez des phrases, avec la réponse expliquée aussitôt. Le premier module de chaque parcours est gratuit.',
    courses: 'cours, du A1 au C2', lessons: 'leçons interactives', practice: 'exercices et dictées', videos: 'cours avec une leçon en vidéo',
    test: 'Tester mon niveau, 10 min', paths: n => `Voir les ${n} parcours`, pathCount: n => `${n} cours`,
    tryTitle: 'Essayez maintenant : commandez un croissant', tryHelp: 'Touchez les mots pour les remettre dans l’ordre.',
    trySlot: 'Votre phrase', tryBank: 'Mots à placer',
    tryHint: 'Toutes les leçons marchent ainsi : vous agissez, et vous voyez aussitôt si c’est juste.',
    good: 'Vous savez commander dans une boulangerie.', almost: 'Presque.',
    almostStart: 'Commencez par la personne qui demande : « Je ».', almostOrder: 'Le verbe suit « Je », et la formule de politesse vient à la fin.',
    again: 'Rejouer', retry: 'Réessayer', tryAlt: 'Illustration de deux personnes qui se saluent devant une boulangerie',
  },
  compare: {
    title: 'En direct ou en ligne ? La différence en un coup d’œil', live: 'Cours en direct', online: 'Cours en ligne',
    rows: [
      ['Le principe', 'Un cours en visio avec votre professeur', 'Des leçons interactives à faire en autonomie'],
      ['Quand', 'Aux horaires fixés avec vous', 'À toute heure, jour et nuit'],
      ['Qui vous corrige', 'Votre professeur, pendant que vous parlez', 'La leçon elle-même, aussitôt'],
      ['Idéal pour', 'Parler avec assurance, préparer un examen à date fixe', 'Le vocabulaire, la grammaire, l’écoute, un petit budget'],
    ],
    price: 'Le prix', priceLive: 'Donné après votre démo gratuite', priceOnline: 'Le premier module de chaque parcours est gratuit',
    priceOnlineFrom: p => `Premiers modules gratuits, puis à partir de ${p} par mois`,
  },
  simulator: {
    title: 'Passez le TCF avant le vrai TCF.',
    lead: 'Les quatre épreuves avec le minutage officiel, et une estimation de votre score à la fin. Avec votre professeur ou en autonomie.',
    papers: [
      ['Écoute', '39 questions, 35 minutes'], ['Lecture', '39 questions, 60 minutes'],
      ['Écrit', '3 tâches, 60 minutes, corrigées sur la grille officielle'], ['Oral', '3 tâches, environ 12 minutes, avec un examinateur IA'],
    ],
    cta: 'Découvrir le simulateur', ask: 'Demander un accès démo', open: 'Ouvrir mon simulateur', monthly: p => `${p} pour un mois`,
    sheet: 'Exemple : expression orale, examen blanc n° 3', clb: 'NCLC 8', level: 'niveau B2',
    criteria: [['Tâche', 14], ['Cohérence', 13], ['Vocabulaire', 12.5], ['Grammaire', 11.5], ['Prononciation', 13]],
    note: 'Estimation d’entraînement. Seuls des correcteurs habilités donnent le score officiel.',
  },
  reviews: { title: 'Ce que disent nos étudiants' },
  end: {
    liveTitle: 'Rencontrez votre professeur.', liveText: 'Le cours de démonstration est gratuit et sans engagement.',
    onlineTitle: 'Ou ouvrez votre première leçon.', onlineText: 'Le premier module de chaque parcours est gratuit.',
  },
};

export const WORDS: Record<Lang, HomeCopy> = { en, fr };
