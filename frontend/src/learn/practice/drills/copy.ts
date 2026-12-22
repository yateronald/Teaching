// The words of the grammar and vocabulary practice (library, page, exercises, results).
import type { DrillFormat, DrillKind, DrillSkill, ExamModel, ExamTask } from './types';

interface SkillCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: [string, string];
  intro: string;
  listTitle: string;
  crumb: string;
  back: string;
  tryTitle: string;
}

interface DrillCopy {
  skill: Record<DrillSkill, SkillCopy>;
  formatName: Record<DrillFormat, string>;
  exercise: Record<DrillKind, string>;
  allLevels: string;
  allFormats: string;
  byLevel: string;
  byFormat: string;
  none: string;
  resetFilters: string;
  seriesGroup: string;
  seeAll: (n: number) => string;
  start: string;
  again: string;
  best: (pct: number) => string;
  exercises: (n: number) => string;
  questions: (n: number) => string;
  exam: Record<ExamModel, string>;
  basis: Record<DrillSkill, string>;
  basisTitle: string;
  basisNote: string;
  tryRight: string;
  tryWrong: string;
  tryNext: string;
  tryHint: string;
  // The page of a practice.
  memo: string;
  memoClose: string;
  examples: string;
  inside: string;
  training: string;
  examRound: string;
  examRoundText: (n: number, time: string, model: string) => string;
  startPractice: string;
  startTimed: string;
  startCalm: string;
  seriesRules: string[];
  seriesTitle: string;
  loading: string;
  failed: string;
  more: string;
  // The player.
  exit: string;
  exitConfirm: string;
  check: string;
  next: string;
  previous: string;
  finish: string;
  skip: string;
  learn: string;
  right: string[];
  someWrong: (got: number, of: number) => string;
  allWrong: string;
  rightAnswer: string;
  accents: string;
  gapN: (n: number, total: number) => string;
  gapWhy: string;
  bank: string;
  huntHelp: string;
  huntFound: (n: number, total: number) => string;
  huntTries: (n: number) => string;
  huntFine: (word: string) => string;
  huntFix: (word: string) => string;
  huntShow: string;
  huntDone: (n: number, total: number) => string;
  huntMissed: string;
  placeHelp: string;
  placeHere: string;
  rankHelp: string;
  flashReady: (n: number, s: number) => string;
  flashGo: string;
  flashCalm: string;
  flashLate: string;
  flashDone: (got: number, of: number, run: number) => string;
  rounds: (n: number, total: number) => string;
  you: string;
  say: string;
  writeHere: string;
  toWrite: string;
  examIntro: string;
  examNoHelp: string;
  examTask: Record<ExamTask, { en: string; fr: string }>;
  examTime: string;
  examUp: string;
  examUpText: string;
  examSee: string;
  examEmpty: string;
  // Results.
  doneTitle: [string, string, string];
  score: string;
  time: string;
  minSec: (m: number, s: string) => string;
  sec: (s: number) => string;
  review: string;
  reviewText: string;
  mistakes: string;
  noMistakes: string;
  learned: string;
  rightOnes: (n: number) => string;
  yours: string;
  noAnswer: string;
  redo: string;
  redoDone: (got: number, of: number) => string;
  restart: string;
  nextPractice: string;
  byLevelTitle: string;
  byLevelText: string;
}

export const DRILL_COPY: Record<'en' | 'fr', DrillCopy> = {
  en: {
    skill: {
      grammar: {
        metaTitle: 'French Grammar Practice: Interactive Exercises (A1 to C2) | Learn French with Natives',
        metaDescription: 'Interactive French grammar practice from beginner to advanced: stories to complete, mistakes to hunt, sentences to rebuild, and timed questions in the TCF and TEF way.',
        eyebrow: 'Grammar · A1 to C2',
        title: ['French grammar', 'you can use'],
        intro: 'Complete a story, hunt the mistakes in an email, put each pronoun in its place. Every answer is explained, then a short exam round tells you whether you are ready.',
        listTitle: 'Grammar practice',
        crumb: 'Grammar',
        back: 'Back to grammar',
        tryTitle: 'Try one question',
      },
      vocabulary: {
        metaTitle: 'French Vocabulary Practice: Interactive Exercises (A1 to C2) | Learn French with Natives',
        metaDescription: 'Interactive French vocabulary practice from beginner to advanced: real situations, shades of meaning, words that go together, and timed questions in the TCF and TEF way.',
        eyebrow: 'Vocabulary · A1 to C2',
        title: ['French words', 'that stay with you'],
        intro: 'Learn words where you need them: at home, at the doctor’s, at a job interview. Match them, rank them, use them in a conversation, then test yourself in exam time.',
        listTitle: 'Vocabulary practice',
        crumb: 'Vocabulary',
        back: 'Back to vocabulary',
        tryTitle: 'Try one question',
      },
    },
    formatName: { workshop: 'Workshop', story: 'Story', hunt: 'Mistake hunt', exam: 'Exam series' },
    exercise: {
      cloze: 'Complete the document', hunt: 'Find the mistakes', place: 'Put the word in its place', rank: 'Put in order',
      flash: 'Quick round', odd: 'Odd one out', rewrite: 'Rewrite the sentence', table: 'Fill in the table',
      talk: 'Conversation', mcq: 'Choose the answer', order: 'Build the sentence', match: 'Match', categorize: 'Sort',
    },
    allLevels: 'All levels',
    allFormats: 'All types',
    byLevel: 'Filter by level',
    byFormat: 'Filter by type',
    none: 'Nothing here with these filters.',
    resetFilters: 'Show everything',
    seriesGroup: 'Exam series, several levels',
    seeAll: n => `See all ${n}`,
    start: 'Start',
    again: 'Practise again',
    best: pct => `Best ${pct}%`,
    exercises: n => (n === 1 ? '1 exercise' : `${n} exercises`),
    questions: n => (n === 1 ? '1 exam question' : `${n} exam questions`),
    exam: { tcf: 'TCF', tef: 'TEF' },
    basisTitle: 'What it is based on',
    basis: {
      grammar: 'Each point sits at its level in the European framework (CEFR). The exam rounds follow the structures test of the TCF tout public (18 questions, 15 minutes) and the vocabulary and structure test of the TEF (40 questions, 30 minutes).',
      vocabulary: 'Each theme sits at its level in the European framework (CEFR). The exam rounds follow the vocabulary questions of the TEF (40 questions with grammar, 30 minutes) and of the TCF tout public (18 questions, 15 minutes).',
    },
    basisNote: 'TCF Canada has no separate test for this: your grammar and your words count in the writing and speaking marks.',
    tryRight: 'Right!',
    tryWrong: 'Not this one.',
    tryNext: 'Another question',
    tryHint: 'Choose the missing word: you will see why.',
    memo: 'The point in short',
    memoClose: 'Back to the exercise',
    examples: 'Examples',
    inside: 'What you will do',
    training: 'Training, corrected as you go',
    examRound: 'Exam round',
    examRoundText: (n, time, model) => `${n} questions like the ${model}, in ${time}. Corrected at the end.`,
    startPractice: 'Start the practice',
    startTimed: 'Start in exam time',
    startCalm: 'Take my time, with corrections',
    seriesTitle: 'The rules of the exam',
    seriesRules: [
      'Four choices, one right answer.',
      'The questions go from easy to difficult.',
      'You can skip a question and come back to it.',
      'A wrong answer costs nothing: always choose one.',
    ],
    loading: 'Opening the practice…',
    failed: 'This practice could not be opened. Check your connection, then try again.',
    more: 'Practise something else',
    exit: 'Leave the practice',
    exitConfirm: 'Leave this practice? Your answers will be lost.',
    check: 'Check',
    next: 'Continue',
    previous: 'Previous',
    finish: 'See my result',
    skip: 'Skip',
    learn: 'Remember:',
    right: ['Exactly!', 'Well done!', 'That’s it!', 'Perfect!'],
    someWrong: (got, of) => `${got} out of ${of}`,
    allWrong: 'Not quite.',
    rightAnswer: 'Right answer:',
    accents: 'Right, but mind the accents:',
    gapN: (n, total) => `Gap ${n} of ${total}`,
    gapWhy: 'Tap a gap to see why.',
    bank: 'Each word is used once. Some fit nowhere.',
    huntHelp: 'Tap a word you think is wrong, then choose the correction.',
    huntFound: (n, total) => `${n} of ${total} mistakes found`,
    huntTries: n => (n === 1 ? '1 try left' : `${n} tries left`),
    huntFine: word => `“${word}” is right. Look somewhere else.`,
    huntFix: word => `How do you correct “${word}”?`,
    huntShow: 'Show me the others',
    huntDone: (n, total) => `You corrected ${n} mistakes out of ${total}.`,
    huntMissed: 'Missed',
    placeHelp: 'Choose a word, then tap the place where it goes.',
    placeHere: 'Put it here',
    rankHelp: 'Tap the words in the right order. Tap a placed word to take it back.',
    flashReady: (n, s) => `${n} sentences, ${s} seconds each. Trust your first idea.`,
    flashGo: 'Go',
    flashCalm: 'Without the clock',
    flashLate: 'Too late!',
    flashDone: (got, of, run) => `${got} out of ${of}. Longest run: ${run}.`,
    rounds: (n, total) => `${n} of ${total}`,
    you: 'You',
    say: 'What do you say?',
    writeHere: 'Write the sentence',
    toWrite: 'To write',
    examIntro: 'Now, like the exam',
    examNoHelp: 'No help and no correction until the end. If you do not know, choose anyway: a wrong answer costs nothing.',
    examTask: {
      gap: { en: 'Choose the right answer.', fr: 'Choisissez la bonne réponse.' },
      same: { en: 'Which answer can replace the words in bold?', fr: 'Quelle réponse peut remplacer les mots en gras ?' },
      situation: { en: 'Choose the right wording for the situation.', fr: 'Choisissez la formulation qui convient à la situation.' },
      error: { en: 'Which part of the sentence has a mistake?', fr: 'Quelle partie de la phrase contient une erreur ?' },
    },
    examTime: 'Time left',
    examUp: 'Time is up',
    examUpText: 'Your answers have been kept. Let’s look at them together.',
    examSee: 'See my result',
    examEmpty: 'Questions without an answer:',
    doneTitle: ['Excellent work!', 'Good, you are getting there.', 'A good start. Go over the point, then try again.'],
    score: 'Score',
    time: 'Time',
    minSec: (m, s) => `${m} min ${s}`,
    sec: s => `${s} seconds`,
    review: 'To review',
    reviewText: 'These points came back in your mistakes.',
    mistakes: 'Your mistakes, explained',
    noMistakes: 'No mistakes at all. Bravo!',
    learned: 'What you learned',
    rightOnes: n => (n === 1 ? 'Your right answer, explained' : `Your ${n} right answers, explained`),
    yours: 'You answered:',
    noAnswer: 'No answer',
    redo: 'Redo only my mistakes',
    redoDone: (got, of) => `Second try on your mistakes: ${got} out of ${of}.`,
    restart: 'Start again',
    nextPractice: 'Next practice',
    byLevelTitle: 'Level by level',
    byLevelText: 'The highest level where you still answer well shows where to work next.',
  },
  fr: {
    skill: {
      grammar: {
        metaTitle: 'Exercices de grammaire française interactifs (A1 à C2) | Learn French with Natives',
        metaDescription: 'Pratiquez la grammaire française du niveau débutant au niveau avancé : histoires à compléter, chasses aux erreurs, phrases à reconstruire et questions chronométrées comme au TCF et au TEF.',
        eyebrow: 'Grammaire · A1 à C2',
        title: ['La grammaire', 'par la pratique'],
        intro: 'Complétez une histoire, traquez les fautes d’un mail, mettez chaque pronom à sa place. Chaque réponse est expliquée, puis quelques questions d’examen vous disent si vous êtes prêt.',
        listTitle: 'Pratiquer la grammaire',
        crumb: 'Grammaire',
        back: 'Retour à la grammaire',
        tryTitle: 'Essayez une question',
      },
      vocabulary: {
        metaTitle: 'Exercices de vocabulaire français interactifs (A1 à C2) | Learn French with Natives',
        metaDescription: 'Pratiquez le vocabulaire français du niveau débutant au niveau avancé : situations réelles, nuances, mots qui vont ensemble et questions chronométrées comme au TCF et au TEF.',
        eyebrow: 'Vocabulaire · A1 à C2',
        title: ['Des mots', 'qui restent'],
        intro: 'Apprenez les mots là où vous en avez besoin : à la maison, chez le médecin, en entretien. Associez-les, classez-les, utilisez-les dans une conversation, puis testez-vous dans le temps de l’examen.',
        listTitle: 'Pratiquer le vocabulaire',
        crumb: 'Vocabulaire',
        back: 'Retour au vocabulaire',
        tryTitle: 'Essayez une question',
      },
    },
    formatName: { workshop: 'Atelier', story: 'Histoire', hunt: 'Chasse aux erreurs', exam: 'Série d’examen' },
    exercise: {
      cloze: 'Compléter le document', hunt: 'Trouver les erreurs', place: 'Placer le mot', rank: 'Remettre dans l’ordre',
      flash: 'Questions éclair', odd: 'Chercher l’intrus', rewrite: 'Réécrire la phrase', table: 'Remplir le tableau',
      talk: 'Conversation', mcq: 'Choisir la réponse', order: 'Construire la phrase', match: 'Associer', categorize: 'Classer',
    },
    allLevels: 'Tous les niveaux',
    allFormats: 'Tous les types',
    byLevel: 'Filtrer par niveau',
    byFormat: 'Filtrer par type',
    none: 'Rien ici avec ces filtres.',
    resetFilters: 'Tout afficher',
    seriesGroup: 'Séries d’examen, plusieurs niveaux',
    seeAll: n => `Voir les ${n}`,
    start: 'Commencer',
    again: 'Refaire',
    best: pct => `Record : ${pct} %`,
    exercises: n => (n === 1 ? '1 exercice' : `${n} exercices`),
    questions: n => (n === 1 ? '1 question d’examen' : `${n} questions d’examen`),
    exam: { tcf: 'TCF', tef: 'TEF' },
    basisTitle: 'Sur quoi c’est fondé',
    basis: {
      grammar: 'Chaque point correspond à son niveau dans le cadre européen (CECRL). Les questions d’examen suivent l’épreuve de maîtrise des structures de la langue du TCF tout public (18 questions, 15 minutes) et l’épreuve lexique et structure du TEF (40 questions, 30 minutes).',
      vocabulary: 'Chaque thème correspond à son niveau dans le cadre européen (CECRL). Les questions d’examen suivent les questions de lexique du TEF (40 questions avec la grammaire, 30 minutes) et du TCF tout public (18 questions, 15 minutes).',
    },
    basisNote: 'Le TCF Canada n’a pas d’épreuve séparée pour cela : la grammaire et le vocabulaire comptent dans les notes d’expression écrite et orale.',
    tryRight: 'Bravo !',
    tryWrong: 'Ce n’est pas ça.',
    tryNext: 'Une autre question',
    tryHint: 'Choisissez le mot qui manque : vous verrez pourquoi.',
    memo: 'L’essentiel',
    memoClose: 'Revenir à l’exercice',
    examples: 'Exemples',
    inside: 'Au programme',
    training: 'Entraînement, corrigé au fur et à mesure',
    examRound: 'Comme à l’examen',
    examRoundText: (n, time, model) => `${n} questions comme au ${model}, en ${time}. Correction à la fin.`,
    startPractice: 'Commencer',
    startTimed: 'Dans le temps de l’examen',
    startCalm: 'À mon rythme, avec les corrections',
    seriesTitle: 'Les règles de l’examen',
    seriesRules: [
      'Quatre choix, une seule bonne réponse.',
      'Les questions vont du plus facile au plus difficile.',
      'Vous pouvez passer une question et y revenir.',
      'Une erreur ne coûte rien : répondez toujours.',
    ],
    loading: 'Ouverture de l’exercice…',
    failed: 'Impossible d’ouvrir cet exercice. Vérifiez votre connexion, puis réessayez.',
    more: 'Continuer avec autre chose',
    exit: 'Quitter l’exercice',
    exitConfirm: 'Quitter cet exercice ? Vos réponses seront perdues.',
    check: 'Vérifier',
    next: 'Continuer',
    previous: 'Précédente',
    finish: 'Voir mon résultat',
    skip: 'Passer',
    learn: 'À retenir :',
    right: ['Exactement !', 'Bravo !', 'C’est ça !', 'Parfait !'],
    someWrong: (got, of) => `${got} sur ${of}`,
    allWrong: 'Pas tout à fait.',
    rightAnswer: 'Bonne réponse :',
    accents: 'C’est juste, mais attention aux accents :',
    gapN: (n, total) => `Trou ${n} sur ${total}`,
    gapWhy: 'Touchez un trou pour lire l’explication.',
    bank: 'Chaque mot sert une seule fois. Certains ne vont nulle part.',
    huntHelp: 'Touchez un mot qui vous semble faux, puis choisissez la correction.',
    huntFound: (n, total) => `${n} erreur${n > 1 ? 's' : ''} trouvée${n > 1 ? 's' : ''} sur ${total}`,
    huntTries: n => (n === 1 ? 'Encore 1 essai' : `Encore ${n} essais`),
    huntFine: word => `« ${word} » est juste. Cherchez ailleurs.`,
    huntFix: word => `Comment corriger « ${word} » ?`,
    huntShow: 'Montrer les autres',
    huntDone: (n, total) => `Vous avez corrigé ${n} erreur${n > 1 ? 's' : ''} sur ${total}.`,
    huntMissed: 'Oubliée',
    placeHelp: 'Choisissez un mot, puis touchez l’endroit où il va.',
    placeHere: 'Le mettre ici',
    rankHelp: 'Touchez les mots dans le bon ordre. Touchez un mot placé pour le reprendre.',
    flashReady: (n, s) => `${n} phrases, ${s} secondes chacune. Fiez-vous à votre première idée.`,
    flashGo: 'C’est parti',
    flashCalm: 'Sans chronomètre',
    flashLate: 'Trop tard !',
    flashDone: (got, of, run) => `${got} sur ${of}. Meilleure série : ${run}.`,
    rounds: (n, total) => `${n} sur ${total}`,
    you: 'Vous',
    say: 'Que répondez-vous ?',
    writeHere: 'Écrivez la phrase',
    toWrite: 'À écrire',
    examIntro: 'Et maintenant, comme à l’examen',
    examNoHelp: 'Ni aide ni correction avant la fin. Si vous ne savez pas, répondez quand même : une erreur ne coûte rien.',
    examTask: {
      gap: { en: 'Choose the right answer.', fr: 'Choisissez la bonne réponse.' },
      same: { en: 'Which answer can replace the words in bold?', fr: 'Quelle réponse peut remplacer les mots en gras ?' },
      situation: { en: 'Choose the right wording for the situation.', fr: 'Choisissez la formulation qui convient à la situation.' },
      error: { en: 'Which part of the sentence has a mistake?', fr: 'Quelle partie de la phrase contient une erreur ?' },
    },
    examTime: 'Temps restant',
    examUp: 'Le temps est écoulé',
    examUpText: 'Vos réponses sont gardées. Regardons-les ensemble.',
    examSee: 'Voir mon résultat',
    examEmpty: 'Questions sans réponse :',
    doneTitle: ['Excellent travail !', 'C’est bien, vous progressez.', 'Un bon début. Relisez l’essentiel, puis réessayez.'],
    score: 'Score',
    time: 'Temps',
    minSec: (m, s) => `${m} min ${s}`,
    sec: s => `${s} secondes`,
    review: 'À revoir',
    reviewText: 'Ces points reviennent dans vos erreurs.',
    mistakes: 'Vos erreurs, expliquées',
    noMistakes: 'Aucune erreur. Bravo !',
    learned: 'Ce que vous avez appris',
    rightOnes: n => (n === 1 ? 'Votre bonne réponse, expliquée' : `Vos ${n} bonnes réponses, expliquées`),
    yours: 'Votre réponse :',
    noAnswer: 'Sans réponse',
    redo: 'Refaire seulement mes erreurs',
    redoDone: (got, of) => `Deuxième essai sur vos erreurs : ${got} sur ${of}.`,
    restart: 'Recommencer',
    nextPractice: 'Exercice suivant',
    byLevelTitle: 'Niveau par niveau',
    byLevelText: 'Le niveau le plus haut où vous répondez encore bien vous montre où travailler ensuite.',
  },
};
