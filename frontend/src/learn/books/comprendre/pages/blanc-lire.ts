// 13. The mock reading test: the hour, thirty-nine documents, and what to do with them.
// The questions are in blanc-lu1.ts and blanc-lu2.ts.
import type { PaperData, TagData } from '../types';
import type { HourData, PassData } from '../views/hour';
import { EYE_A } from './blanc-lu1';
import { EYE_B } from './blanc-lu2';
import { board, chapter, ex, exam, plate, play, point, view } from './make';
import { CURE, TO } from './pieges-links';

export const BLANC_LIRE = chapter('blanc-lire',
  plate('Douze lecteurs, et l’heure qui tourne.', 'Twelve readers, and the hour going round.'),
  board('Une heure de lumière', 'First share out the hour. Then sit the paper. Then see what it says of you.',
    ['The hour, in seven slices', 'heure'], ['Before, now or after?', 'x-quand'], ['The documents', 'sujet'], ['The test', 'q-blanc'], ['The result', 'resultat'], ['What to do next', 'suite']),

  view('heure', 'heure', {
    title: 'L’heure, en sept parts', lead: 'In the reading paper, the clock is yours. Here is a fair way to cut it.', hint: 'Touch a slice. The further one goes, the darker it gets, and the harder the texts become.',
    parts: [
      { name: 'A1', min: 3, what: 'Questions 1 to 4: 45 seconds each', t: 'Signs, notes of three lines. Read the question, then the text, once.' },
      { name: 'A2', min: 5, what: 'Questions 5 to 10: 50 seconds each', t: 'Ads, short messages. Look at the small words: *sauf*, *à partir de*, *seulement*.' },
      { name: 'B1', min: 13, what: 'Questions 11 to 19: less than a minute and a half each', t: 'Emails, short articles. The question first: it says where to look.' },
      { name: 'B2', min: 18, what: 'Questions 20 to 29: a little less than two minutes each', t: 'Press articles. Look for the turn: *mais*, *or*, *pourtant*. The answer is often behind it.' },
      { name: 'C1', min: 11, what: 'Questions 30 to 35: a little less than two minutes each', t: 'Essays, editorials, a page of a novel. What does the author *think*?' },
      { name: 'C2', min: 7, what: 'Questions 36 to 39: a minute and three quarters each', t: 'Irony, finely shaded ideas. Cross out the absurd answers; then trust yourself.' },
      { name: 'End', min: 3, what: 'Three minutes for the empty lines', t: 'None should be left. A wrong answer takes no point away.' },
    ],
  } satisfies HourData),
  ex('quand', {
    kind: 'dial', title: 'Avant, maintenant, après ?', how: 'When does it happen? Turn the hand. Tenses do not always tell the truth.',
    items: [
      { q: 'Le train vient de partir.', at: 0, why: '*Venir de* + infinitive: a moment ago. It has gone.' },
      { q: 'Nous déménageons samedi prochain.', at: 2, why: 'A present tense, for something that is planned.' },
      { q: 'Le musée est fermé depuis mars.', at: 1, why: '*Depuis* with the present: it began before, and it is still true.' },
      { q: 'Le ministre aurait refusé.', at: 0, why: 'In the press, this conditional reports: it is said that he refused.' },
      { q: 'La salle doit rouvrir en juin.', at: 2, why: '*Devoir* + infinitive, with a date: it is due to reopen.' },
      { q: 'On est en train de repeindre l’entrée.', at: 1, why: '*Être en train de*: right now. Mind your sleeves.' },
      { q: 'La boulangerie a failli fermer.', at: 0, why: '*Faillir*: it nearly closed, and it did not.' },
      { q: 'Attendez, je descends dans cinq minutes.', at: 2, why: '*Dans cinq minutes*: five minutes from now, whatever the tense.' },
    ],
  }),

  view('sujet', 'sujet', { ex: 'blanc', art: 'pile', t: 'The documents will appear on this page, one after the other, once the test has begun.' }),
  play('q-blanc', 'blanc', 'blanc', 'Soixante minutes', 'A whole reading paper: 39 questions, from A1 to C2.', 39, {
    side: 'eye', items: [...EYE_A, ...EYE_B],
    mock: { minutes: 60, to: 'blanc-lire-resultat', begin: 'You can go back to a question as often as you like. Your sheet is kept with the book, and the clock stops when you leave these pages.' },
  } satisfies PaperData),
  view('resultat', 'resultat', { ex: 'blanc', side: 'eye', title: 'Trente-neuf lampions', lead: 'They will light up once your sheet has been handed in: one for each right answer.' }),
  view('suite', 'suite', {
    ex: 'blanc', title: 'Et maintenant ?', lead: 'This page fills up after the test. Until then, three things that cost nothing:', cure: CURE, to: TO,
    wait: ['**Read the question before the text.** You will read half as much, and twice as well.', '**Put your finger on the proof.** If you cannot, it is not the answer.', '**Keep three minutes for the empty lines.** They never earn a point by themselves.'],
    back: [
      { levels: ['A1', 'A2'], chapter: 'vite', why: 'For signs, notes and small ads.' },
      { levels: ['B1'], chapter: 'courrier', why: 'For emails and letters, and what they are really asking.' },
      { levels: ['B2'], chapter: 'articles', why: 'For the articles: the idea, the figures, and who is speaking.' },
      { levels: ['C1', 'C2'], chapter: 'textes', why: 'For essays, irony and the page of a novel.' },
    ],
    foot: 'Leave a week before you take this test again: your memory would answer for you.',
  }),

  view('passages', 'passages', {
    title: 'En trois passages', lead: 'Nobody has to work from line 1 to line 39. Go over the sheet three times.',
    rows: [
      { fr: 'Ce qui vient tout seul', when: 'up to 45 minutes', t: 'All the questions, in order. When one resists for more than two minutes, choose, note its number, and go on.' },
      { fr: 'Ce qui résiste', when: 'up to 57 minutes', t: 'The numbers you noted, the easiest first. Go back to the text, not to your memory of it.' },
      { fr: 'Ce qui reste', when: 'up to the bell', t: 'No empty line. And a look at the numbers: is the answer to 24 really on line 24?' },
    ],
    foot: 'On a screen? Before you start, ask whether one can go back to a question: it depends on the centre.',
  } satisfies PassData),
  ex('mots', {
    kind: 'pick', title: 'Un petit mot change tout', how: 'One small expression, and the sentence turns. Which answer says the same thing?',
    cards: [
      { front: 'Tous les élèves sont venus, hormis Nina.', options: ['Nina est venue seule.', 'Il ne manquait que Nina.', 'Nina les a tous invités.'], ok: 1, why: '*Hormis*: except. Everybody came but her.' },
      { front: 'Elle a à peine mangé.', options: ['Elle a mangé très peu.', 'Elle a mangé avec tristesse.', 'Elle a mangé trop vite.'], ok: 0, why: '*À peine*: hardly. *La peine* is also sorrow, but not here.' },
      { front: 'À défaut de neige, on fera du vélo.', options: ['On fera du vélo dans la neige.', 'On préfère le vélo à la neige.', 'Sans neige, on fera du vélo.'], ok: 2, why: '*À défaut de*: for want of. The bicycle takes the place of the skis.' },
      { front: 'Il est parti sans que je m’en aperçoive.', options: ['Je ne l’ai pas vu partir.', 'Il est parti sans me voir.', 'Il est parti malgré moi.'], ok: 0, why: '*S’apercevoir de*: to notice. It is I who noticed nothing.' },
      { front: 'L’exercice est on ne peut plus simple.', options: ['Il n’est plus du tout simple.', 'Il est extrêmement simple.', 'Il pourrait être plus simple.'], ok: 1, why: '*On ne peut plus* + adjective: one cannot be more so. It looks like *ne… plus*, and it means the opposite.' },
      { front: 'Pour peu qu’il pleuve, la route est coupée.', options: ['Il pleut peu sur cette route.', 'La route est coupée, même sans pluie.', 'Une petite pluie suffit à couper la route.'], ok: 2, why: '*Pour peu que* + subjunctive: it takes very little. But a little rain is needed.' },
      { front: 'Il dormira dehors, quitte à avoir froid.', options: ['Il sortira du froid pour dormir.', 'Il veut bien avoir froid.', 'Il rentrera dès qu’il aura froid.'], ok: 1, why: '*Quitte à*: even if it means… He accepts the risk, and he will stay out.' },
      { front: 'Elle ne sort plus guère que le dimanche.', options: ['Elle sort presque uniquement le dimanche.', 'Elle ne sort jamais le dimanche.', 'Elle sort tous les jours, sauf le dimanche.'], ok: 0, why: '*Ne… guère que*: hardly ever except. Sunday is the one day that is left.' },
    ],
  }, 'crayons'),
  view('emporter', 'tag', {
    art: 'sablier',
    items: [['The question first,', 'then the text, with a finger.'], ['Two minutes, no more:', 'note the number, and go on.'], ['The proof', 'is a line one can underline.'], ['Three minutes', 'for the empty lines.']],
    line: exam('Il vous reste trois minutes.', 'You have three minutes left.'),
  } satisfies TagData),
  point,
);
