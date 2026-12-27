// The words of the exam series: lists, page of a series, exam rooms, results.
import type { Lang } from '../../types';
import type { SkillId } from '../types';
import type { SeriesMeta } from './types';

interface ListCopy { metaTitle: string; metaDescription: string; title: string; intro: string; back: string }

interface SeriesCopy {
  crumb: string;
  list: Record<SkillId, ListCopy>;
  strip: Record<SkillId, string>;
  stripGo: string;
  filterLabel: string;
  filterAll: string;
  filterExercises: string;
  filterDictations: string;
  filterSpan: string;
  freeSeries: string;
  shortSeries: string;
  series: (n: number) => string;
  brevet: string;
  level: (level: string) => string;
  allExams: string;
  byExam: string;
  note: string;
  questions: (n: number) => string;
  words: (n: number) => string;
  best: (pct: number) => string;
  open: string;
  again: string;
  moreSeries: string;
  // The page of a series
  startExam: string;
  startTraining: string;
  examHow: string;
  trainingHow: string;
  trainingDictation: string;
  rulesTitle: string;
  rules: (m: SeriesMeta) => string[];
  insideTitle: string;
  points: (n: string) => string;
  opening: string;
  failed: string;
  retry: string;
  tooMany: string;
  // The rooms
  leave: string;
  leaveConfirm: string;
  question: (n: number) => string;
  questionOf: (n: number, of: number) => string;
  missingWord: (n: string) => string;
  documents: string;
  timeLeft: string;
  previous: string;
  next: string;
  map: string;
  finish: string;
  handIn: string;
  keepGoing: string;
  handInTitle: string;
  allAnswered: string;
  unanswered: (n: number) => string;
  sending: string;
  sendFailed: string;
  sendSignIn: string;
  timeUp: string;
  check: string;
  checking: string;
  seeResults: string;
  right: string;
  wrong: string;
  rightAnswer: string;
  yourAnswer: string;
  noAnswer: string;
  people: string;
  chooseFor: (title: string) => string;
  situations: string;
  dialogue: (n: number) => string;
  // Listening
  getReady: string;
  readyText: string[];
  testSound: string;
  begin: string;
  listenFirst: string;
  phaseSay: string;
  phaseRead: string;
  phaseReadAll: string;
  phasePlay: (n: number, of: number) => string;
  phasePlayOnce: string;
  phaseGap: string;
  phaseAnswer: string;
  soundStuck: string;
  heardChoices: string;
  play: string;
  pause: string;
  back5: string;
  position: string;
  transcript: string;
  hideTranscript: string;
  // Dictation
  dictationReady: string[];
  givenWords: string;
  yourText: string;
  dictFull: string;
  dictGroup: (n: number, of: number) => string;
  dictWrite: string;
  dictLast: string;
  dictReview: string;
  dictPlaceholder: string;
  replay: string;
  nextGroup: string;
  playAll: string;
  // Results
  resultTitle: string;
  trainingDone: string;
  rightCount: (got: number, of: number) => string;
  outOf: (max: number) => string;
  tcfLevel: (level: string) => string;
  tcfNclc: (nclc: string) => string;
  tcfUnder: string;
  tcfNote: string;
  delfNote: (least: number) => string;
  time: (t: string) => string;
  byLevel: string;
  byPart: string;
  corrections: string;
  all: string;
  mistakes: (n: number) => string;
  noMistake: string;
  redo: string;
  restart: string;
  nextSeries: string;
  seeDocument: string;
  toReview: string;
  yourDictation: string;
  marksLine: (right: number, words: number) => string;
  legend: { accent: string; wrong: string; missing: string; extra: string };
  traps: string;
  fullText: string;
}

export const SERIES_COPY: Record<Lang, SeriesCopy> = {
  en: {
    crumb: 'Exam series',
    list: {
      reading: { metaTitle: 'French reading tests: TCF, TEF and DELF practice papers', metaDescription: 'Full French reading papers in the format of the TCF, the TEF Canada and the DELF, with a clock, a score and every answer explained.', title: 'Reading exam series', intro: 'Full papers in the format of the TCF, the TEF and the DELF. The same number of questions and the same time as the real test, with new texts written for this site.', back: 'All reading series' },
      listening: { metaTitle: 'French listening tests with audio: TCF Canada, TEF and DELF', metaDescription: 'Full French listening papers with audio, in the format of the TCF Canada, the TEF and the DELF: a score, the transcript and every answer explained.', title: 'Listening exam series', intro: 'Full papers in the format of the TCF, the TEF and the DELF. The same number of questions and the same pace as the real test, with new recordings made for this site.', back: 'All listening series' },
      dictation: { metaTitle: 'French dictation tests with audio and correction, A1 to C2', metaDescription: 'French dictations read as in an exam: once in full, then slowly in short groups. A mark out of 20 and every trap explained.', title: 'Exam dictations', intro: 'Read as in a real exam: once in full, then in short groups, then once more. Your text is marked out of 20, and each trap is explained.', back: 'All exam dictations' },
      grammar: { metaTitle: 'French grammar tests: TCF, TEF and tests by level', metaDescription: 'French grammar series in the way of the TCF and the TEF, and series for one level, from A1 to C1: a clock, a score and the rule behind each answer.', title: 'Grammar exam series', intro: 'Find the mistake, choose the equivalent, find the right words for a situation: the tasks of the exams, with the rule behind each answer.', back: 'All grammar series' },
      vocabulary: { metaTitle: 'French vocabulary tests: TCF, TEF and tests by level', metaDescription: 'French vocabulary series in the way of the TCF and the TEF, and series for one level, from A1 to C1: a clock, a score and every answer explained.', title: 'Vocabulary exam series', intro: 'The right word, the right tone, the wrong word to spot: the tasks of the exams, with the difference between the words explained.', back: 'All vocabulary series' },
    },
    strip: {
      reading: 'Full papers in the format of the TCF, the TEF and the DELF, with the clock and a score.',
      listening: 'Full papers with audio in the format of the TCF, the TEF and the DELF, with a score.',
      dictation: 'Read as in an exam and marked out of 20.',
      grammar: 'Timed series: the tasks of the TCF and the TEF, or one level at a time.',
      vocabulary: 'Timed series: the tasks of the TCF and the TEF, or one level at a time.',
    },
    stripGo: 'See the series',
    filterLabel: 'Kinds of activities',
    filterAll: 'All',
    filterExercises: 'Interactive exercises',
    filterDictations: 'Guided dictations',
    filterSpan: 'TCF, TEF, DELF · A1–C2',
    freeSeries: 'Free series',
    shortSeries: 'More timed series',
    series: n => `Series ${n}`,
    brevet: 'Exam dictation',
    level: l => `Level ${l}`,
    allExams: 'All',
    byExam: 'Choose an exam',
    note: 'These series follow the format of the exams. They are not official papers.',
    questions: n => `${n} questions`,
    words: n => `${n} words`,
    best: pct => `Best ${pct}%`,
    open: 'Open',
    again: 'Again',
    moreSeries: 'Other series',
    startExam: 'Start the exam',
    startTraining: 'Train without the clock',
    examHow: 'Exam: with the clock, no help, the correction at the end.',
    trainingHow: 'Training: at your own pace, each answer explained at once.',
    trainingDictation: 'Training: you listen as often as you like and go on when you are ready.',
    rulesTitle: 'How it works',
    rules: m => {
      const diploma = m.exam === 'delf' || m.exam === 'dalf', listening = m.skill === 'listening';
      const score = diploma ? 'The test is marked out of 25.'
        : m.exam === 'tcf-irn' && (listening || m.skill === 'reading') ? 'Your score is estimated out of 499 points, with your level, up to B2.'
          : m.exam.startsWith('tcf') && (listening || m.skill === 'reading') ? 'Your score is estimated out of 699 points, with your level.' : 'Each right answer is worth one point.';
      if (m.skill === 'dictation') return ['The text is read once in full: just listen.', 'It is then dictated in short groups, each one read twice, with the punctuation.', 'It is read in full once more, then you have time to check your text.', 'Proper nouns are given. The dictation is marked out of 20.'];
      if (!listening) return [`${m.questions} questions in ${Math.round(m.seconds / 60)} minutes.`, 'You can move from one question to another and change your answers.', 'A wrong answer takes no points off: answer every question.', score];
      const lead = 'The recording leads: there is no pause and no going back.';
      if (!diploma) return [m.exam.startsWith('tef') ? `${m.questions} questions, from short conversations to radio programmes.` : `${m.questions} questions, from the easiest to the hardest.`, 'Each recording is played only once.', lead, score];
      if (m.level === 'C2') return ['One long recording, played twice.', 'You have time to read the questions before the first listening.', lead, 'On the exam day, you then sum it up aloud. Here you answer questions, marked out of 25.'];
      return [m.level === 'B2' || m.level === 'C1' ? 'The long recordings are played twice, the short ones only once.' : 'Each recording is played twice.', 'You have time to read the questions before the first listening.', lead, score];
    },
    insideTitle: 'In this series',
    points: n => `${n} points`,
    opening: 'Opening the series…',
    failed: 'This series did not open. Check your connection and try again.',
    retry: 'Try again',
    tooMany: 'You have opened a lot of series in a short time. Please wait a little.',
    leave: 'Leave',
    leaveConfirm: 'Leave now? Your answers will not be kept.',
    question: n => `Question ${n}`,
    questionOf: (n, of) => `Question ${n} of ${of}`,
    missingWord: n => `Missing word ${n}`,
    documents: 'Documents',
    timeLeft: 'Time left',
    previous: 'Previous',
    next: 'Next',
    map: 'All questions',
    finish: 'Finish',
    handIn: 'Hand in my paper',
    keepGoing: 'Go on with the test',
    handInTitle: 'Your paper',
    allAnswered: 'You have answered every question.',
    unanswered: n => (n === 1 ? 'One question has no answer yet.' : `${n} questions have no answer yet.`),
    sending: 'Marking your paper…',
    sendFailed: 'Your paper could not be sent. Your answers are still here: check your connection and try again.',
    sendSignIn: 'You are no longer signed in. Your answers are still here: sign in again in another tab, then come back and try again.',
    timeUp: 'The time is up: your paper was handed in as it was.',
    check: 'Check',
    checking: 'Checking…',
    seeResults: 'See my results',
    right: 'Right',
    wrong: 'Not this one',
    rightAnswer: 'Right answer',
    yourAnswer: 'Your answer',
    noAnswer: 'no answer',
    people: 'The people',
    chooseFor: title => `Who is it for? ${title}`,
    situations: 'The situations',
    dialogue: n => `Dialogue ${n}`,
    getReady: 'Before you start',
    readyText: ['Put on your headphones and choose a quiet place.', 'The recordings follow one another by themselves, as on the day of the exam. You cannot pause.'],
    testSound: 'Test the sound',
    begin: 'Begin',
    listenFirst: 'Listen',
    phaseSay: 'Listen to the instructions',
    phaseRead: 'Read the question',
    phaseReadAll: 'Read the questions',
    phasePlay: (n, of) => `Listening ${n} of ${of}`,
    phasePlayOnce: 'Listen',
    phaseGap: 'Second listening in a moment',
    phaseAnswer: 'Choose your answer',
    soundStuck: 'The recording did not arrive. Check your connection.',
    heardChoices: 'Listen to the choices, then pick one.',
    play: 'Play',
    pause: 'Pause',
    back5: 'Back 5 seconds',
    position: 'Position in the recording',
    transcript: 'Read what was said',
    hideTranscript: 'Hide the text',
    dictationReady: ['Put on your headphones and choose a quiet place.', 'The reader does not wait: write each group while it is read, then complete it at the second reading.'],
    givenWords: 'Proper nouns',
    yourText: 'Your text',
    dictFull: 'Full reading: just listen',
    dictGroup: (n, of) => `Dictation: group ${n} of ${of}`,
    dictWrite: 'Write',
    dictLast: 'Last full reading: check your text',
    dictReview: 'Read your text again, then hand it in',
    dictPlaceholder: 'Write what you hear',
    replay: 'Hear it again',
    nextGroup: 'Next group',
    playAll: 'Hear the whole text',
    resultTitle: 'Your result',
    trainingDone: 'Training finished',
    rightCount: (got, of) => `${got} right out of ${of}`,
    outOf: max => `out of ${max}`,
    tcfLevel: l => `Level ${l}`,
    tcfNclc: n => `NCLC ${n}`,
    tcfUnder: 'Below level A1',
    tcfNote: 'This is an estimate: on the day of the exam, the scale of the real test is used.',
    delfNote: least => `For the diploma, you need 50 out of 100 over the four tests, and at least ${least} out of 25 in each one.`,
    time: t => `Time: ${t}`,
    byLevel: 'By level',
    byPart: 'By part',
    corrections: 'Corrections',
    all: 'All the questions',
    mistakes: n => `My mistakes (${n})`,
    noMistake: 'No mistake in this series.',
    redo: 'Work on my mistakes',
    restart: 'Back to the series',
    nextSeries: 'Next series',
    seeDocument: 'See the document again',
    toReview: 'To review',
    yourDictation: 'Your dictation, corrected',
    marksLine: (right, words) => `${right} words right out of ${words}`,
    legend: { accent: 'accent', wrong: 'wrong word', missing: 'missing word', extra: 'word too many' },
    traps: 'The traps of this text',
    fullText: 'The text',
  },
  fr: {
    crumb: 'Séries d’examen',
    list: {
      reading: { metaTitle: 'Compréhension écrite : séries TCF, TEF et DELF', metaDescription: 'Des épreuves complètes de compréhension écrite au format du TCF, du TEF Canada et du DELF : chronomètre, score et corrigé expliqué.', title: 'Séries d’examen : lecture', intro: 'Des épreuves complètes au format du TCF, du TEF et du DELF. Le même nombre de questions et la même durée que l’épreuve, avec des textes inédits.', back: 'Toutes les séries de lecture' },
      listening: { metaTitle: 'Compréhension orale avec audio : TCF Canada, TEF et DELF', metaDescription: 'Des épreuves complètes de compréhension orale avec audio, au format du TCF Canada, du TEF et du DELF : score, transcription et corrigé expliqué.', title: 'Séries d’examen : écoute', intro: 'Des épreuves complètes au format du TCF, du TEF et du DELF. Le même nombre de questions et le même rythme que l’épreuve, avec des enregistrements inédits.', back: 'Toutes les séries d’écoute' },
      dictation: { metaTitle: 'Dictées d’examen avec audio et correction, de A1 à C2', metaDescription: 'Des dictées lues comme à l’examen : une fois en entier, puis lentement par groupes de mots. Une note sur 20 et chaque piège expliqué.', title: 'Dictées d’examen', intro: 'Lues comme à l’examen : une fois en entier, puis par groupes de mots, puis une dernière fois. Votre texte est noté sur 20 et chaque piège est expliqué.', back: 'Toutes les dictées d’examen' },
      grammar: { metaTitle: 'Tests de grammaire : TCF, TEF et séries par niveau', metaDescription: 'Des séries de grammaire à la manière du TCF et du TEF et des séries par niveau, de A1 à C1 : chronomètre, score et règle derrière chaque réponse.', title: 'Séries d’examen : grammaire', intro: 'Repérer l’erreur, choisir l’équivalent, trouver la bonne formulation : les tâches des examens, avec la règle derrière chaque réponse.', back: 'Toutes les séries de grammaire' },
      vocabulary: { metaTitle: 'Tests de vocabulaire : TCF, TEF et séries par niveau', metaDescription: 'Des séries de vocabulaire à la manière du TCF et du TEF et des séries par niveau, de A1 à C1 : chronomètre, score et corrigé expliqué.', title: 'Séries d’examen : vocabulaire', intro: 'Le mot juste, le bon registre, l’intrus à repérer : les tâches des examens, avec la différence entre les mots expliquée.', back: 'Toutes les séries de vocabulaire' },
    },
    strip: {
      reading: 'Des épreuves complètes au format du TCF, du TEF et du DELF, avec chronomètre et score.',
      listening: 'Des épreuves complètes avec audio au format du TCF, du TEF et du DELF, avec un score.',
      dictation: 'Lues comme à l’examen et notées sur 20.',
      grammar: 'Des séries chronométrées : les tâches du TCF et du TEF, ou un seul niveau à la fois.',
      vocabulary: 'Des séries chronométrées : les tâches du TCF et du TEF, ou un seul niveau à la fois.',
    },
    stripGo: 'Voir les séries',
    filterLabel: 'Types d’activités',
    filterAll: 'Tout afficher',
    filterExercises: 'Exercices interactifs',
    filterDictations: 'Dictées guidées',
    filterSpan: 'TCF, TEF, DELF · A1–C2',
    freeSeries: 'Séries gratuites',
    shortSeries: 'D’autres séries chronométrées',
    series: n => `Série ${n}`,
    brevet: 'Dictée d’examen',
    level: l => `Niveau ${l}`,
    allExams: 'Tout',
    byExam: 'Choisir un examen',
    note: 'Ces séries suivent le format des examens. Ce ne sont pas des sujets officiels.',
    questions: n => `${n} questions`,
    words: n => `${n} mots`,
    best: pct => `Record : ${pct} %`,
    open: 'Ouvrir',
    again: 'Refaire',
    moreSeries: 'Autres séries',
    startExam: 'Commencer l’examen',
    startTraining: 'S’entraîner sans chrono',
    examHow: 'Examen : avec le chronomètre, sans aide, le corrigé à la fin.',
    trainingHow: 'Entraînement : à votre rythme, chaque réponse expliquée tout de suite.',
    trainingDictation: 'Entraînement : réécoutez autant de fois que vous voulez et avancez à votre rythme.',
    rulesTitle: 'Le déroulement',
    rules: m => {
      const diploma = m.exam === 'delf' || m.exam === 'dalf', listening = m.skill === 'listening';
      const score = diploma ? 'L’épreuve est notée sur 25.'
        : m.exam === 'tcf-irn' && (listening || m.skill === 'reading') ? 'Votre score est estimé sur 499 points, avec votre niveau, jusqu’au B2.'
          : m.exam.startsWith('tcf') && (listening || m.skill === 'reading') ? 'Votre score est estimé sur 699 points, avec votre niveau.' : 'Chaque bonne réponse vaut un point.';
      if (m.skill === 'dictation') return ['Le texte est d’abord lu en entier : écoutez simplement.', 'Il est ensuite dicté par groupes de mots, lus deux fois, avec la ponctuation.', 'Il est relu une dernière fois en entier, puis vous avez le temps de vous relire.', 'Les noms propres sont donnés. La dictée est notée sur 20.'];
      if (!listening) return [`${m.questions} questions en ${Math.round(m.seconds / 60)} minutes.`, 'Vous pouvez passer d’une question à l’autre et changer vos réponses.', 'Une mauvaise réponse n’enlève pas de point : répondez à tout.', score];
      const lead = 'C’est l’enregistrement qui donne le rythme : pas de pause ni de retour en arrière.';
      if (!diploma) return [m.exam.startsWith('tef') ? `${m.questions} questions, des conversations courtes aux émissions de radio.` : `${m.questions} questions, de la plus facile à la plus difficile.`, 'Chaque enregistrement ne passe qu’une fois.', lead, score];
      if (m.level === 'C2') return ['Un long enregistrement, qui passe deux fois.', 'Vous avez le temps de lire les questions avant la première écoute.', lead, 'Le jour de l’examen, vous en faites ensuite un compte rendu oral. Ici, vous répondez à des questions, notées sur 25.'];
      return [m.level === 'B2' || m.level === 'C1' ? 'Les longs enregistrements passent deux fois, les courts une seule fois.' : 'Chaque enregistrement passe deux fois.', 'Vous avez le temps de lire les questions avant la première écoute.', lead, score];
    },
    insideTitle: 'Dans cette série',
    points: n => `${n} points`,
    opening: 'Ouverture de la série…',
    failed: 'La série ne s’est pas ouverte. Vérifiez votre connexion et réessayez.',
    retry: 'Réessayer',
    tooMany: 'Vous avez ouvert beaucoup de séries en peu de temps. Patientez un peu.',
    leave: 'Quitter',
    leaveConfirm: 'Quitter maintenant ? Vos réponses ne seront pas gardées.',
    question: n => `Question ${n}`,
    questionOf: (n, of) => `Question ${n} sur ${of}`,
    missingWord: n => `Mot manquant ${n}`,
    documents: 'Documents',
    timeLeft: 'Temps restant',
    previous: 'Précédent',
    next: 'Suivant',
    map: 'Toutes les questions',
    finish: 'Terminer',
    handIn: 'Rendre ma copie',
    keepGoing: 'Continuer l’épreuve',
    handInTitle: 'Votre copie',
    allAnswered: 'Vous avez répondu à toutes les questions.',
    unanswered: n => (n === 1 ? 'Une question est encore sans réponse.' : `${n} questions sont encore sans réponse.`),
    sending: 'Correction de votre copie…',
    sendFailed: 'Votre copie n’a pas pu être envoyée. Vos réponses sont toujours là : vérifiez votre connexion et réessayez.',
    sendSignIn: 'Votre session est terminée. Vos réponses sont toujours là : reconnectez-vous dans un autre onglet, puis revenez et réessayez.',
    timeUp: 'Le temps est écoulé : votre copie a été rendue telle quelle.',
    check: 'Vérifier',
    checking: 'Vérification…',
    seeResults: 'Voir mes résultats',
    right: 'Exact',
    wrong: 'Ce n’est pas ça',
    rightAnswer: 'Bonne réponse',
    yourAnswer: 'Votre réponse',
    noAnswer: 'pas de réponse',
    people: 'Les personnes',
    chooseFor: title => `Pour qui ? ${title}`,
    situations: 'Les situations',
    dialogue: n => `Dialogue ${n}`,
    getReady: 'Avant de commencer',
    readyText: ['Mettez votre casque et installez-vous au calme.', 'Les enregistrements s’enchaînent tout seuls, comme le jour de l’examen. La pause n’est pas possible.'],
    testSound: 'Tester le son',
    begin: 'Commencer',
    listenFirst: 'Écoutez',
    phaseSay: 'Écoutez la consigne',
    phaseRead: 'Lisez la question',
    phaseReadAll: 'Lisez les questions',
    phasePlay: (n, of) => `Écoute ${n} sur ${of}`,
    phasePlayOnce: 'Écoutez',
    phaseGap: 'Deuxième écoute dans un instant',
    phaseAnswer: 'Choisissez votre réponse',
    soundStuck: 'L’enregistrement n’est pas arrivé. Vérifiez votre connexion.',
    heardChoices: 'Écoutez les propositions, puis choisissez.',
    play: 'Écouter',
    pause: 'Pause',
    back5: 'Reculer de 5 secondes',
    position: 'Position dans l’enregistrement',
    transcript: 'Lire ce qui a été dit',
    hideTranscript: 'Masquer le texte',
    dictationReady: ['Mettez votre casque et installez-vous au calme.', 'Le lecteur n’attend pas : écrivez chaque groupe pendant la lecture, puis complétez à la deuxième.'],
    givenWords: 'Noms propres',
    yourText: 'Votre texte',
    dictFull: 'Lecture complète : écoutez simplement',
    dictGroup: (n, of) => `Dictée : groupe ${n} sur ${of}`,
    dictWrite: 'Écrivez',
    dictLast: 'Dernière lecture : vérifiez votre texte',
    dictReview: 'Relisez-vous, puis rendez votre copie',
    dictPlaceholder: 'Écrivez ce que vous entendez',
    replay: 'Réécouter',
    nextGroup: 'Groupe suivant',
    playAll: 'Écouter tout le texte',
    resultTitle: 'Votre résultat',
    trainingDone: 'Entraînement terminé',
    rightCount: (got, of) => (got < 2 ? `${got} bonne réponse sur ${of}` : `${got} bonnes réponses sur ${of}`),
    outOf: max => `sur ${max}`,
    tcfLevel: l => `Niveau ${l}`,
    tcfNclc: n => `NCLC ${n}`,
    tcfUnder: 'Au-dessous du niveau A1',
    tcfNote: 'C’est une estimation : le jour de l’examen, c’est le barème officiel qui s’applique.',
    delfNote: least => `Pour obtenir le diplôme, il faut 50 sur 100 aux quatre épreuves et au moins ${least} sur 25 à chacune.`,
    time: t => `Temps : ${t}`,
    byLevel: 'Par niveau',
    byPart: 'Par partie',
    corrections: 'Corrigé',
    all: 'Toutes les questions',
    mistakes: n => `Mes erreurs (${n})`,
    noMistake: 'Aucune erreur dans cette série.',
    redo: 'Retravailler mes erreurs',
    restart: 'Retour à la série',
    nextSeries: 'Série suivante',
    seeDocument: 'Revoir le document',
    toReview: 'À revoir',
    yourDictation: 'Votre dictée corrigée',
    marksLine: (right, words) => (right < 2 ? `${right} mot juste sur ${words}` : `${right} mots justes sur ${words}`),
    legend: { accent: 'accent', wrong: 'mot faux', missing: 'mot oublié', extra: 'mot en trop' },
    traps: 'Les pièges de ce texte',
    fullText: 'Le texte',
  },
};
