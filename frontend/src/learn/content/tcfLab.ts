import { TCF_LABS } from '../catalogTcfLabs';
import { b, type CourseAbout, type DocLook, type Lesson, type Step, type Voice } from '../types';
import { card, dict, doc, gap, hear, lesson, mc, ord, P, say, sort, tip, write } from './dsl';

// Correct answer first, as in the course DSL. The player shuffles the options.
type Question = [prompt: string, answer: string, b: string, c: string, d: string, feedback: string];
type Group = [label: string, first: string, second: string];
interface CaseStudy {
  audio: string;
  voice: Voice;
  phrase: string;
  contrast: [Group, Group];
  listening: Question;
  look: DocLook;
  passage: string;
  reading: Question;
  extension: Question;
  revision?: Question;
  usage: [sentence: string, answer: string, b: string, c: string, feedback: string];
  task: string;
  model: string;
}

const methods = {
  listening: b('Listen once for the situation. On replay, check the exact words that rule out your second choice.',
    'Écoutez une fois pour comprendre la situation. À la deuxième écoute, repérez les mots qui éliminent votre deuxième choix.'),
  reading: b('Identify the source and its purpose. Find the phrase that supports your answer, then check for an exception.',
    'Identifiez la source et son but. Relevez le passage qui justifie votre choix, puis vérifiez les exceptions.'),
  speaking: b('Answer aloud before reading the choices. Record yourself, listen back, then try again without your notes.',
    'Répondez à voix haute avant de lire les choix. Enregistrez-vous, réécoutez votre réponse et recommencez sans notes.'),
  writing: b('Identify the reader and the requested action. Make a plan before writing and leave time to check the register.',
    'Identifiez le destinataire et la demande. Faites un plan avant de rédiger et gardez du temps pour vérifier le registre.'),
  grammar: b('Read the whole sentence before choosing. Replace the missing phrase, then explain why the other forms fail.',
    'Lisez la phrase entière. Insérez la forme choisie, puis expliquez pourquoi les autres ne conviennent pas.'),
  tracks: b('Decide before the timer ends. Then check which single detail makes the closest alternative wrong.',
    'Décidez avant la fin du chrono. Cherchez ensuite le détail qui invalide la proposition la plus proche.'),
};

/** What the real test looks like. */
const test = {
  listening: b('In the TCF Canada, the listening test has 39 questions in 35 minutes. Each recording is played only once.',
    'Au TCF Canada, l’épreuve de compréhension orale compte 39 questions en 35 minutes. Chaque enregistrement passe une seule fois.'),
  reading: b('In the TCF Canada, the reading test has 39 questions in 60 minutes, from everyday messages to long articles.',
    'Au TCF Canada, l’épreuve de compréhension écrite compte 39 questions en 60 minutes, du message du quotidien au long article.'),
  writing: b('In the TCF Canada, the writing test has three tasks in 60 minutes: a message, a text about an experience, then two opinions to compare before giving your own.',
    'Au TCF Canada, l’épreuve d’expression écrite comprend trois tâches en 60 minutes : un message, un texte sur une expérience, puis deux opinions à comparer avant de donner la vôtre.'),
  speaking: b('In the TCF Canada, the speaking test has three tasks in 12 minutes: an interview, a role play with questions to ask, then an opinion to defend.',
    'Au TCF Canada, l’épreuve d’expression orale comprend trois tâches en 12 minutes : un entretien, un jeu de rôle où vous posez les questions, puis une opinion à défendre.'),
};

export function tcfLab(key: keyof typeof TCF_LABS, c: CaseStudy): { about: CourseAbout; lessons: Lesson[] } {
  const { meta, durations, skill } = TCF_LABS[key];
  const level = meta.levels[0];
  const oral = skill === 'speaking';
  const timed = skill === 'tracks';
  const readFirst = ['reading', 'writing', 'grammar'].includes(skill);
  const document = { look: c.look, text: c.passage };
  const timer = timed ? { timer: level === 'A2' ? 60 : 45 } : {};
  const question = ([prompt, correct, alt1, alt2, alt3, explain]: Question, mode: 'audio' | 'doc' | 'plain') => {
    const choices = [correct, alt1, alt2, alt3];
    const options = { explain, ...timer };
    const step = mode === 'audio' ? hear(c.audio, prompt, choices, { ...options, voice: c.voice })
      : mode === 'doc' ? doc(document, prompt, choices, options) : mc(prompt, choices, options);
    return { ...step, level };
  };
  const [sentence, answer, other, last, explain] = c.usage;
  const listening: Step[] = [question(c.listening, 'audio')];
  const reading: Step[] = [question(c.reading, 'doc')];
  if (skill === 'listening' || (timed && (level === 'A2' || level === 'B1'))) listening.push(question(c.extension, 'audio'));
  else if (skill === 'reading' || timed) reading.push(question(c.extension, 'doc'));
  listening.push(
    tip(b('Check the transcript', 'Vérifiez la transcription'), c.audio),
    dict(c.phrase, { prompt: b('Write the new sentence you hear.', 'Écrivez la nouvelle phrase entendue.') }),
  );
  reading.push(gap(P.complete, sentence, [answer], { choices: [[other, answer, last]], explain }));
  const lead = b('Listen for the key detail', 'Repérer l’indice à l’oral');
  const read = b('Read for evidence', 'Justifier sa lecture');
  const produce = oral ? b('Take the floor', 'Prendre la parole')
    : skill === 'writing' ? b('Write for your reader', 'Écrire pour son destinataire')
    : b('Respond in context', 'Répondre en situation');

  const listenGoal = b('Check a spoken message against its transcript and transcribe a related sentence.',
    'Vérifier le sens d’un message à l’aide de la transcription et écrire une phrase sous dictée.');
  const readGoal = b('Support an answer with the document and complete a sentence in context.',
    'Justifier une réponse à partir du document et compléter une phrase en contexte.');
  const about = { description: meta.subtitle, outcomes: [listenGoal, readGoal, meta.subtitle] };
  const first = readFirst ? reading : listening;
  first.unshift(card(meta.title, meta.subtitle, { variant: 'exam', points: [methods[skill]] }));
  const listenLesson = lesson(meta.id, readFirst ? 2 : 1, ['listening', 'ecoute'], lead, listenGoal,
    [meta.subtitle, listenGoal], durations[readFirst ? 1 : 0], listening, [methods.listening, test.listening, c.listening[5], c.phrase]);
  const readLesson = lesson(meta.id, readFirst ? 1 : 2, ['reading', 'lecture'], read, readGoal,
    [meta.subtitle, readGoal], durations[readFirst ? 0 : 1], reading, [methods.reading, test.reading, c.reading[5], explain]);

  const [[left, l1, l2], [right, r1, r2]] = c.contrast;
  const practice: Step[] = [
    sort(b('Sort the clues from the case.', 'Classez les indices de la situation.'),
      [left, right], [[l1, 0], [l2, 0], [r1, 1], [r2, 1]]),
  ];
  if (skill === 'writing' || oral || skill === 'grammar') practice.push(question(c.extension, 'plain'));
  if (c.revision) practice.push(question(c.revision, 'doc'));
  practice.push(ord(P.order, c.phrase), say(c.phrase, undefined, {
    tip: b('Listen to the rhythm, then repeat without reading.', 'Écoutez le rythme, puis répétez sans lire.'),
  }));
  const synthesis = skill === 'writing' && ['B2', 'C1', 'C2'].includes(level);
  const ranges = { A1: [12, 35], A2: [25, 50], B1: [35, 70], B2: [40, 80], C1: [45, 95], C2: [45, 100] };
  const [min, max] = synthesis ? [120, 180] : skill === 'writing' && level === 'B1' ? [120, 150]
    : skill === 'writing' && level === 'A2' ? [60, 120] : ranges[level];
  const label = oral ? b('Answer aloud, then write down your best version.', 'Répondez à voix haute, puis notez votre meilleure version.')
    : synthesis ? b('Task 3 practice', 'Entraînement à la tâche 3')
    : skill === 'writing' && level === 'B1' ? b('Task 2 practice', 'Entraînement à la tâche 2')
    : skill === 'writing' && level === 'A2' ? b('Task 1 practice', 'Entraînement à la tâche 1')
    : b('Short practice response', 'Réponse courte d’entraînement');
  // Keep the source available when a learner opens the last lesson directly.
  const task = synthesis
    ? c.task + '\n\n' + c.passage
    : c.task + '\n\n**Document**\n' + c.passage + '\n\n**Transcription**\n' + c.audio;
  practice.push(write(label, task, min, max, [
    meta.subtitle,
    synthesis ? b('Represent both views fairly before giving my own.', 'Présenter fidèlement les deux positions avant de donner mon avis.')
      : oral ? b('Answer the question directly and add a relevant detail.', 'Répondre directement et ajouter un détail pertinent.')
      : b('Include each detail requested.', 'Inclure chaque élément demandé.'),
    b('Check the tone and verb forms.', 'Vérifier le ton et les formes verbales.'),
  ], c.model, { modelNote: methods[skill] }));
  const apply = lesson(meta.id, 3, ['response', 'production'], produce, meta.subtitle, [meta.subtitle, produce],
    durations[2], practice, [methods[skill], ...(oral ? [test.speaking] : skill === 'writing' ? [test.writing] : []), c.extension[5]]);
  return { about, lessons: readFirst ? [readLesson, listenLesson, apply] : [listenLesson, readLesson, apply] };
}
