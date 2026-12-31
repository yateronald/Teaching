// The words of the drawn and interactive pieces (../views): they go with the
// pages, and not with the drawings that everyone downloads.
import type { Pair } from '../../inside/types';
import type { Slot, Week } from '../views/kit';
import type { LetterBlock, Moment, Side, TaskText } from '../views/method';
import type { Drawer, Grid, SourcesText } from '../views/shared';
import { TEMPLATES } from './content/templates';
import { WORDS } from './content/words';

export const TASKS: TaskText[] = [
  { ink: 't1', name: ['Un message', 'a message'], what: 'To one or more people: an e-mail, an invitation, an answer, a request.', words: '60 to 120 words', time: '10 to 12 min', level: 'A2 to B1' },
  { ink: 't2', name: ['Un article, un récit', 'an article, a story'], what: 'You tell readers (a blog, a website, a newspaper) about an experience or an event, and you give your impressions.', words: '120 to 150 words', time: '18 to 20 min', level: 'B1 to B2' },
  { ink: 't3', name: ['Une synthèse et une opinion', 'a summary and an opinion'], what: 'You present two opposite points of view (part 1), then you give yours and you justify it (part 2).', words: '40 to 60, then 80 to 120 words', time: '25 to 28 min', level: 'B2 to C2' },
];

export const SOURCES_NOTE = 'Task 3: 120 to 180 words in all. Length of the test: France Éducation International. Numbers of words, types of text: formation-tcfcanada.com, tcfenligne.com. Always check the instructions on the day.';

/** [the sentence, the name of its button] */
export const SENTENCES: [string, string][] = [
  ['aujourd’hui · c’est · l’école', 'apostrophes'], ['c’est-à-dire · peut-être · vingt-deux', 'hyphens'], ['Je ne suis pas venu.', 'a sentence'], ['Il y a deux ans', 'il y a'],
];

export const LETTER: LetterBlock[] = [
  { name: ['Formule d’appel', 'Greeting'], role: 'You greet the reader.', friend: ['Salut Léa, · Chers amis,', 'Hi Léa, · Dear friends,'], formal: ['Madame, Monsieur, · Bonjour Madame Roy,', 'Dear Sir or Madam, · Hello Mrs Roy,'] },
  { name: ['Ouverture', 'Opening'], role: 'One sentence gives the reason for the message.', friend: ['Je t’écris pour te dire que…', 'I am writing to tell you that…'], formal: ['Je me permets de vous écrire au sujet de…', 'I am writing to you about…'] },
  { name: ['Corps', 'Body'], role: 'Every point of the prompt, one short paragraph for each.', friend: ['Voici le programme : …', 'Here is the programme: …'], formal: ['Pourriez-vous m’indiquer… ?', 'Could you tell me…?'] },
  { name: ['Action attendue', 'What you expect'], role: 'You suggest, ask for an answer, or fix a date.', friend: ['Dis-moi vite si tu viens !', 'Tell me quickly if you are coming!'], formal: ['Dans l’attente de votre réponse, …', 'Looking forward to your answer, …'] },
  { name: ['Formule finale et signature', 'Closing and name'], role: 'You take your leave, and you sign.', friend: ['À samedi ! Bises, Awa', 'See you on Saturday! Kisses, Awa'], formal: ['Cordialement, Karim Diallo', 'Regards, Karim Diallo'] },
];

export const EVENING: Moment[] = [
  { tense: 'event', fr: 'Samedi soir, je **suis allée** au marché de Noël avec ma voisine.', en: 'On Saturday evening, I went to the Christmas market with my neighbour.' },
  { tense: 'scenery', fr: 'Il **faisait** froid et les rues **sentaient** le pain d’épices.', en: 'It was cold and the streets smelled of gingerbread.' },
  { tense: 'event', fr: 'Nous **avons acheté** deux chocolats chauds.', en: 'We bought two hot chocolates.' },
  { tense: 'scenery', fr: 'Des enfants **couraient** entre les stands, une fanfare **jouait**.', en: 'Children were running between the stalls, a brass band was playing.' },
  { tense: 'event', fr: 'Soudain, la neige **a commencé** à tomber.', en: 'Suddenly, snow started to fall.' },
  { tense: 'scenery', fr: 'Tout le monde **regardait** le ciel.', en: 'Everybody was looking at the sky.' },
  { tense: 'event', fr: 'Ma voisine **m’a prise** par le bras et nous **avons dansé**.', en: 'My neighbour took me by the arm and we danced.' },
  { tense: 'scenery', fr: 'J’**étais** heureuse comme une enfant.', en: 'I was as happy as a child.' },
];

const nameOf = (id: string) => TEMPLATES.find(t => t.id === id)!.name[0];
export const SIDES: Side[] = [
  { id: 'D', name: nameOf('D'), label: 'I agree with one of them', tilt: -11, sheet: 't3m-d', first: ['Pour ma part, je rejoins l’avis de…', 'For my part, I share the view of…'], say: 'Two arguments, one example, and a condition at the end.' },
  { id: 'F', name: nameOf('F'), label: 'It depends', tilt: 0, sheet: 't3m-f', first: ['À mon avis, les deux points de vue se défendent, mais…', 'In my opinion, both points of view can be defended, but…'], say: 'An advantage, a limit, a compromise. Often the most convincing.' },
  { id: 'E', name: nameOf('E'), label: 'I disagree', tilt: 11, sheet: 't3m-e', first: ['Personnellement, je ne partage pas l’enthousiasme de…', 'Personally, I do not share the enthusiasm of…'], say: 'Two arguments against, and another solution at the end.' },
];

export const SLOTS: Slot[] = [
  { name: 'Read the three prompts', min: 2, ink: 'ref', fill: '#2a4b8d', parts: [], what: 'Underline the reader, the points to deal with, the number of words.' },
  { name: 'Task 1', min: 10, ink: 't1', fill: '#0c6850', parts: [[2, 'to plan'], [7, 'to write'], [1, 'to count']] },
  { name: 'Task 2', min: 18, ink: 't2', fill: '#e9a320', parts: [[3, 'to plan'], [13, 'to write'], [2, 'to count']] },
  { name: 'Task 3', min: 25, ink: 't3', fill: '#e05848', parts: [[5, 'to read and plan'], [18, 'to write'], [2, 'to count']] },
  { name: 'Read everything again', min: 5, ink: 'ref', fill: '#1f3158', parts: [], what: 'The list on the next page, text by text.' },
];

export const CHECKS: Pair[] = [
  ['J’ai traité tous les points de la consigne.', 'I have dealt with every point of the prompt.'],
  ['J’ai respecté le nombre de mots de chaque tâche et des deux parties de la tâche 3.', 'I have kept to the number of words of each task, and of the two parts of Task 3.'],
  ['Mon registre (tu ou vous) est le même du début à la fin.', 'My register (tu or vous) is the same from beginning to end.'],
  ['Tâche 1 : formule d’appel, formule finale et signature. Tâches 2 et 3 : un titre.', 'Task 1: greeting, closing and signature. Tasks 2 and 3: a title.'],
  ['Les verbes s’accordent avec leur sujet (ils prennent, nous sommes).', 'The verbs agree with their subject.'],
  ['Les adjectifs et les participes passés sont accordés (elle est partie).', 'The adjectives and the past participles agree.'],
  ['Tâche 2 : passé composé pour les actions, imparfait pour le décor.', 'Task 2: passé composé for the actions, imparfait for the scenery.'],
  ['Tâche 3 : aucune opinion personnelle dans la partie 1.', 'Task 3: no personal opinion in Part 1.'],
  ['Accents, majuscules et ponctuation sont corrects.', 'Accents, capital letters and punctuation are correct.'],
  ['Aucun mot n’est répété trois fois : j’ai trouvé des synonymes.', 'No word is repeated three times: I have found synonyms.'],
];

export const GRID: Grid[] = [
  { ink: 't1', name: 'Task 1', rows: [
    ['J’ai traité tous les points de la consigne', 'I have dealt with every point'], ['Mon registre est adapté et constant', 'My register suits the reader and never changes'], ['Mes formules d’appel et finales sont correctes', 'My greeting and my closing are correct']] },
  { ink: 't2', name: 'Task 2', rows: [
    ['Mon récit suit un plan clair avec un titre', 'My story has a clear plan and a title'], ['J’ai bien utilisé le passé composé et l’imparfait', 'I have used both past tenses well'], ['J’ai exprimé mes sentiments et mes impressions', 'I have said what I felt and thought']] },
  { ink: 't3', name: 'Task 3', rows: [
    ['Ma partie 1 est neutre et reformule les documents', 'My Part 1 is neutral and uses other words'], ['Ma partie 2 contient une position, 2 arguments et un exemple', 'My Part 2 has a position, 2 arguments, an example'], ['J’ai utilisé au moins 6 connecteurs différents', 'I have used at least 6 different linking words']] },
  { ink: 'ref', name: 'All three', rows: [
    ['J’ai respecté le nombre de mots des 3 tâches', 'I have kept to the number of words'], ['J’ai utilisé au moins un subjonctif et un conditionnel', 'I have used a subjunctive and a conditional'], ['J’ai relu avec la check-list', 'I have read it again with the list']] },
];

export const WEEKS: Week[] = [
  { n: 1, tasks: [[['The method', 'task-1'], ['Topics 1 to 3', 't1-1']], [['The method', 'task-2'], ['Topic 1', 't2-1']], [['The method', 'task-3']]] },
  { n: 2, tasks: [[['Topics 4 to 8', 't1-4']], [['Topics 2 to 5', 't2-2']], [['Themes 1 to 4', 't3-1']]] },
  { n: 3, tasks: [[['Topics 9 to 12', 't1-9']], [['Topics 6 to 10', 't2-6']], [['Themes 5 to 10', 't3-5']]] },
];

export const SOURCES: SourcesText = {
  list: ['France Éducation International, TCF Canada', 'formation-tcfcanada.com, Expression écrite', 'tcfenligne.com, TCF Canada expression écrite', 'tcfca.com, TCF Canada expression écrite'],
  note: 'This guide is not an official publication of the test. Check the instructions on the site of France Éducation International before the day.',
};

export const DRAWERS: Drawer[] = WORDS.map(w => ({ id: w.id, title: w.title, size: w.rows.length }));
export const template = (id: string) => TEMPLATES.find(t => t.id === id)!;
