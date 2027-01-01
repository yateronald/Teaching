// 12. The mock listening test: the desk, the voice of the room, thirty-nine questions, and what to
// do with them. The questions are in blanc-son1.ts and blanc-son2.ts.
import type { ContrastData, LookData, PaperData, TagData, VerdictData } from '../types';
import { EAR_A } from './blanc-son1';
import { EAR_B } from './blanc-son2';
import { board, chapter, ex, exam, f, f2, m, plate, play, point, view } from './make';
import { CURE, TO } from './pieges-links';

export const BLANC_ECOUTER = chapter('blanc-ecouter',
  plate('La salle se tait. C’est à vous d’écouter.', 'The room falls silent. It is your turn to listen.'),
  board('Au tableau', 'Thirty-nine questions, thirty-five minutes, one hearing each. First the desk, then the test, then what it teaches you.',
    ['What lies on the desk', 'table'], ['What the voice will say', 'x-consignes'], ['Your answer sheet', 'feuille'], ['The test', 'q-blanc'], ['The result', 'resultat'], ['What to do next', 'suite']),

  view('table', 'look', {
    title: 'Sur la table', art: 'pupitre', lead: 'Five minutes before the start. Which of these things belong here?',
    hint: 'Touch each thing on the desk. Two of them should not be there at all, or not yet.',
    spots: [
      { at: [2, 1, 30, 58], s: exam('Votre convocation, s’il vous plaît.', 'Your exam letter, please.'), facts: [['what it says', 'l’heure, l’adresse, la salle'], ['to do', 'l’imprimer, et la relire la veille']] },
      { at: [3, 64, 25, 31], s: exam('Posez votre pièce d’identité sur la table.', 'Put your identity document on the table.'), facts: [['which one', 'celle de votre inscription'], ['to check', 'le même nom, sans une lettre de différence']] },
      { at: [32, 7, 27, 71], s: exam('Une seule case par ligne.', 'Only one box per line.'), facts: [['what it is', 'la feuille de réponses'], ['good to know', 'dans certains centres, tout se passe à l’écran']] },
      { at: [67, 6, 31, 50], s: exam('Vous entendez bien ?', 'Can you hear well?'), facts: [['what it is', 'le casque ; ailleurs, un haut-parleur'], ['to do', 'régler le son **avant** la première question']] },
      { at: [69, 60, 14, 37], s: exam('Les montres connectées restent dans les sacs.', 'Smartwatches stay in the bags.'), facts: [['the same goes for', 'le téléphone, même éteint'], ['the time', 'il y a souvent une pendule dans la salle']] },
      { at: [83, 65, 14, 33], s: exam('De l’eau ? Demandez d’abord.', 'Water? Ask first.'), facts: [['why', 'chaque centre a ses habitudes'], ['to do', 'boire avant d’entrer']] },
    ],
  } satisfies LookData),
  ex('consignes', {
    kind: 'cross', title: 'La voix de la salle', how: 'You will hear these sentences before the test. In each of them, cross out the word that does not belong there.',
    items: [
      '[Éteignez|Étendez|*Éteindre*: to switch off. *Étendre*: to hang out, like the washing.] vos téléphones, s’il vous plaît.',
      'Posez vos sacs au [fond|plafond|*Au fond*: at the back. *Le plafond* is the ceiling.] de la salle.',
      'Ne tournez pas [encore|déjà|*Pas encore*: not yet. Somebody will tell you when.] la feuille.',
      'Vous n’entendrez chaque document [qu’une|pas une|*Ne… que*: only once. *Pas une seule fois* would be never.] seule fois.',
      '[Personne|Quelqu’un|*Personne ne*…: nobody. It needs no *pas*.] ne quitte la salle avant la fin.',
      'Posez vos crayons : le temps est [écoulé|écroulé|*S’écouler*: to run out. *S’écrouler*: to fall down in a heap, like a wall.].',
    ],
  }, 'oreilles'),

  view('feuille', 'grille', { ex: 'blanc' }),
  play('q-blanc', 'blanc', 'blanc', 'Trente-cinq minutes', 'A whole listening paper: 39 questions, from A1 to C2.', 39, {
    side: 'ear', items: [...EAR_A, ...EAR_B],
    mock: { minutes: 35, to: 'blanc-ecouter-resultat', begin: 'Your sheet is kept with the book, and the clock stops when you leave these pages: nothing is lost if the soup boils over.' },
  } satisfies PaperData),
  view('resultat', 'resultat', { ex: 'blanc', side: 'ear', title: 'Trente-neuf lanternes', lead: 'They will light up once your sheet has been handed in: one for each right answer.' }),
  view('suite', 'suite', {
    ex: 'blanc', title: 'Et maintenant ?', lead: 'This page fills up after the test. Until then, three things that cost nothing:', cure: CURE, to: TO,
    wait: ['**Read the four answers before the voice begins.** They tell you what to listen for.', '**Let a lost question go.** The next one is worth as much, or more.', '**Fill every line.** An empty circle never earns a point.'],
    back: [
      { levels: ['A1', 'A2'], chapter: 'images', why: 'For questions 1 to 10: a picture, or one line and its reply.' },
      { levels: ['B1'], chapter: 'messages', why: 'For the messages and conversations of everyday life.' },
      { levels: ['B2'], chapter: 'radio', why: 'For the news, the interviews and the reports.' },
      { levels: ['C1', 'C2'], chapter: 'debats', why: 'For what is said without being said.' },
    ],
    foot: 'Leave a week before you take this test again: your memory would answer for you.',
  }),

  view('souffle', 'contrast', {
    title: 'À un son près', lead: 'One sound, and the answer is another one. Listen to both sides of each line.',
    rows: [
      { label: 'One person, or several?', a: f('Il vient demain.', 'He is coming tomorrow.'), b: f('Ils viennent demain.', 'They are coming tomorrow.'), note: 'With several people, one hears the *n* at the end of *viennent*.' },
      { label: 'Two, or twelve?', a: m('Il est deux heures.', 'It is two o’clock.'), b: m('Il est douze heures.', 'It is twelve o’clock.'), note: 'Both join *heures* with a *z*: only the vowel tells them apart.' },
      { label: 'Now, or before?', a: f('Je travaille ici.', 'I work here.'), b: f('Je travaillais ici.', 'I used to work here.'), note: 'One syllable more, and it is all over.' },
      { label: 'To have, or to know?', a: m('Vous avez tout.', 'You have everything.'), b: m('Vous savez tout.', 'You know everything.'), note: '*Vou-z-avez*, *vou-savez*: a *z*, or an *s*.' },
      { label: 'Sixty, or seventy?', a: f('Ça coûte soixante dollars.', 'It costs sixty dollars.'), b: f('Ça coûte soixante-dix dollars.', 'It costs seventy dollars.'), note: 'Wait for the word after the figure before you choose.' },
    ],
  } satisfies ContrastData),
  play('jeu-diapason', 'diapason', 'verdict', 'Laquelle des deux ?', 'The voice has said one of these two sentences. Which one?', 8, {
    art: 'diapason', labels: [], rounds: [
      { s: f('Ils viennent demain.', 'They are coming tomorrow.'), labels: [['Il vient demain.', 'He is coming tomorrow.'], ['Ils viennent demain.', 'They are coming tomorrow.']], at: 1, why: 'The *n* is heard at the end of *viennent*: there are several of them.' },
      { s: m('Vous avez tout.', 'You have everything.'), labels: [['Vous avez tout.', 'You have everything.'], ['Vous savez tout.', 'You know everything.']], at: 0, why: 'A soft *z* between the two words: *vou-z-avez*.' },
      { s: m('Il est deux heures.', 'It is two o’clock.'), labels: [['Il est deux heures.', 'It is two o’clock.'], ['Il est douze heures.', 'It is twelve o’clock.']], at: 0, why: '*Deux* has the vowel of *peu*, *douze* has the *ou* of *vous*. A *z* joins both of them to *heures*.' },
      { s: m('Attention au poison !', 'Beware of the poison!'), labels: [['Attention au poisson !', 'Mind the fish!'], ['Attention au poison !', 'Beware of the poison!']], at: 1, why: 'One *s* between two vowels says *z*: *poison*. Two of them keep the *s*: *poisson*.' },
      { s: f('Je travaillais ici.', 'I used to work here.'), labels: [['Je travaille ici.', 'I work here.'], ['Je travaillais ici.', 'I used to work here.']], at: 1, why: 'One syllable more, and it is in the past.' },
      { s: f2('Elle l’entend.', 'She can hear him.'), labels: [['Elle l’entend.', 'She can hear him.'], ['Elle l’attend.', 'She is waiting for him.']], at: 0, why: 'In *entend*, the same vowel comes twice, through the nose. *Attend* begins with an open *a*.' },
      { s: f('Ça coûte soixante-dix dollars.', 'It costs seventy dollars.'), labels: [['Ça coûte soixante dollars.', 'It costs sixty dollars.'], ['Ça coûte soixante-dix dollars.', 'It costs seventy dollars.']], at: 1, why: '*Soixante* is not the end of the number: *dix* comes after it.' },
      { s: exam('La salle est au-dessous.', 'The room is on the floor below.'), labels: [['La salle est au-dessous.', 'The room is on the floor below.'], ['La salle est au-dessus.', 'The room is on the floor above.']], at: 0, why: '*Dessous* has the *ou* of *vous*, *dessus* the *u* of *tu*. One sound, two floors.' },
    ],
  } satisfies VerdictData),
  view('emporter', 'tag', {
    art: 'casque',
    items: [['Before each recording,', 'the four answers, with the eyes.'], ['During it,', 'the sense: who, what, why. Not every word.'], ['After it,', 'one circle, and the next question.'], ['In doubt?', 'The first idea, and no regrets.']],
    line: f('Une question perdue n’est qu’une question.', 'A lost question is only one question.'),
  } satisfies TagData),
  point,
);
