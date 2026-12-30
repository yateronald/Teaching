// Hour II: the passé récent.
import type { Sheet } from '../../inside/types';
import { PLATFORM } from './scenes';

const chapter = 'passe-recent';

export const PASSE_RECENT: Sheet[] = [
  { id: 'passe-recent', chapter, opens: true, full: true, plate: { line: 'Le facteur vient de passer.', en: 'A moment ago. The door has hardly closed.' }, blocks: [] },
  {
    id: 'passe-recent-story', chapter, blocks: [
      { k: 'head', kicker: 'The story', text: 'Une enveloppe sous la porte' },
      { k: 'story', text: [
        'Le facteur {vient de passer|passer|to come by}. Sous la porte, il y a une grosse enveloppe. Léna {reconnaît|reconnaître|to recognise} l’écriture de son grand-père.',
        'Tom entre en courant, tout rouge. « Désolé, je {viens de rater|rater|to miss (a bus, a train)} le bus ! Tu {viens d’ouvrir|ouvrir|to open} ? — Il y a cinq minutes. Regarde, on {vient de recevoir|recevoir|to receive} une lettre d’Émile. — Qu’est-ce qu’il dit ? — Je ne sais pas encore, je {viens de la ramasser|ramasser|to pick up}. »',
        'Léna ouvre l’enveloppe. Dix pages, et un titre : « Le 12 décembre 1974 ».',
      ] },
      { k: 'english', text: 'The postman has just been. Under the door there is a thick envelope. Léna recognises her grandfather’s handwriting. Tom runs in, red in the face. “Sorry, I have just missed the bus! Have you just opened?” “Five minutes ago. Look, we have just received a letter from Émile.” “What does he say?” “I don’t know yet, I have just picked it up.” Léna opens the envelope. Ten pages, and a title: “12 December 1974”.' },
    ],
  },
  {
    id: 'passe-recent-built', chapter, opens: true, blocks: [
      { k: 'head', text: 'To come from doing it' },
      { k: 'p', text: 'Take *venir* in the present, add *de*, then the infinitive. Word for word, *je viens de manger* is “I come from eating”. It means “I have just eaten”: the plate is still warm.' },
      { k: 'table', ink: 'past', cols: ['', '', '', ''], rows: [
        ['je', '|viens| de…', 'nous', '|venons| de…'],
        ['tu', '|viens| de…', 'vous', '|venez| de…'],
        ['il, elle, on', '|vient| de…', 'ils, elles', '|viennent| de…'],
      ] },
      { k: 'lines', ink: 'past', rows: [
        ['Le film **vient de commencer**.', 'The film has just started.'],
        ['Elle **vient d’avoir** dix-huit ans.', 'She has just turned eighteen.'],
        ['Nous **venons de déménager**.', 'We have just moved house.'],
        ['Ils **viennent de se marier**.', 'They have just got married.'],
      ] },
      { k: 'p', text: 'Only *venir* changes. The second verb stays in the infinitive, whoever does it.' },
      { k: 'note', text: 'Before a vowel, de loses its e: « Il vient d’arriver. »' },
    ],
  },
  {
    id: 'passe-recent-train', chapter, blocks: [
      { k: 'head', text: 'Before, during, after' },
      { k: 'p', text: 'Three ways to speak of the same train. Two minutes separate the first from the last.' },
      { k: 'view', id: 'platform', arg: 'today', data: PLATFORM.today },
      { k: 'note', text: '« Le train vient de partir. » In a station, it is never good news.' },
    ],
  },
  {
    id: 'passe-recent-words', chapter, opens: true, blocks: [
      { k: 'head', text: 'Where do the small words go?' },
      { k: 'p', text: '*Juste* brings it even closer. It stands between *venir* and *de*.' },
      { k: 'lines', ink: 'past', rows: [
        ['Il **vient juste de** sortir.', 'He has only just gone out.'],
      ] },
      { k: 'p', text: 'Pronouns stay with the infinitive, the verb that needs them.' },
      { k: 'lines', ink: 'past', rows: [
        ['Je **viens de le voir**.', 'I have just seen him.'],
        ['Elle **vient de m’appeler**.', 'She has just called me.'],
      ] },
      { k: 'lines', ink: 'past', label: 'One small word, three meanings', rows: [
        ['Je viens **de** Lyon.', 'I come from Lyon.'],
        ['Je viens **de manger**.', 'I have just eaten.'],
        ['Je viens **manger**.', 'I am coming to eat.'],
      ] },
      { k: 'note', text: 'With an hour or a date, change tense: « J’ai mangé à midi. » Venir de already says when: just now.' },
    ],
  },
  {
    id: 'passe-recent-story-past', chapter, blocks: [
      { k: 'head', text: 'The same thing, in a story' },
      { k: 'p', text: 'When the whole story is in the past, *venir* moves to the imparfait: *je venais de*. English says “I **had** just”.' },
      { k: 'lines', ink: 'past', rows: [
        ['Je **venais de m’endormir** quand le téléphone a sonné.', 'I had just fallen asleep when the phone rang.'],
        ['Le train **venait de partir**.', 'The train had just left.'],
        ['Nous **venions de finir** le dessert.', 'We had just finished dessert.'],
      ] },
      { k: 'p', text: 'The imparfait has its own chapter, hour IV. For now, learn these forms by ear: *je venais, il venait, nous venions, ils venaient*.' },
      { k: 'p', text: 'In everyday French, these are the only two tenses you will need. ~Je suis venu de manger~ does not exist.' },
      { k: 'note', text: '« Je viens de » : now. « Je venais de » : that night.' },
    ],
  },
  {
    id: 'passe-recent-ex-type', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'passe-recent-type', kind: 'type', title: 'A minute ago',
        how: 'Venir, then de, then the infinitive.',
        items: [
          { q: 'Léna n’est pas là, elle ___.', verb: 'sortir', answers: ['vient de sortir'], why: '*Elle vient*, then *de*, then the infinitive. *Sortir* does not change.' },
          { q: 'Ils ___ une lettre.', verb: 'recevoir', answers: ['viennent de recevoir'], why: '*Ils viennent*, with a double *n*, then *de recevoir*.' },
          { q: 'La boulangerie ___.', verb: 'ouvrir', answers: ["vient d'ouvrir"], why: '*Ouvrir* starts with a vowel, so *de* becomes *d’*.' },
          { q: 'Vous ___ le train de dix heures.', verb: 'rater', answers: ['venez de rater'], why: 'With *vous*, *venir* gives *venez*.' },
          { q: 'Chut ! Il ___.', verb: 's’endormir', answers: ["vient de s'endormir"], why: 'The *s’* of *s’endormir* stays in front of its verb, after *de*.' },
        ],
      } },
    ],
  },
  {
    id: 'passe-recent-ex-choose', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'passe-recent-choose', kind: 'choose', title: 'With de, or without?',
        how: 'Choose the right translation.',
        items: [
          { q: '*Il vient dîner.*', options: [
            { text: 'He is coming to dinner.', ok: true, why: 'There is no *de*: *venir* keeps its first meaning. He is on his way.' },
            { text: 'He has just had dinner.', why: 'That is *Il vient **de** dîner*. One small word, and there is nothing left to eat.' },
          ] },
          { q: '*Je viens de Lyon.*', options: [
            { text: 'I have just been in Lyon.', why: 'To say “just”, *de* needs a verb after it: *Je viens de passer deux jours à Lyon*.' },
            { text: 'I come from Lyon.', ok: true, why: 'After *de* there is a town, not a verb: it says where you come from.' },
          ] },
          { q: 'She has just called me.', fr: true, options: [
            { text: 'Elle vient de m’appeler.', ok: true, why: 'The pronoun stands before the verb that needs it: *m’appeler*.' },
            { text: 'Elle me vient d’appeler.', why: 'She calls me: *me* belongs to *appeler*, not to *venir*. *Elle vient de m’appeler*.' },
          ] },
          { q: 'I ate at noon.', fr: true, options: [
            { text: 'Je viens de manger à midi.', why: '*Venir de* already says when: just now. With an hour, use the passé composé.' },
            { text: 'J’ai mangé à midi.', ok: true, why: 'The hour is given, so: passé composé.' },
          ] },
          { q: 'We had just eaten when he arrived.', fr: true, options: [
            { text: 'On venait de manger quand il est arrivé.', ok: true, why: 'The story is in the past, so *venir* is in the imparfait: “we **had** just”.' },
            { text: 'On vient de manger quand il est arrivé.', why: '*On vient de* is “we have just”, from now. In a story: *on venait de*.' },
          ] },
        ],
      } },
    ],
  },
  {
    id: 'passe-recent-ex-pick', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'passe-recent-pick', kind: 'pick', title: 'What has just happened?',
        how: 'Look at the scene and choose the sentence that goes with it.',
        cards: [
          { front: 'Tom a les cheveux mouillés et une serviette à la main.', hint: 'wet hair, a towel', options: ['Il va prendre une douche.', 'Il vient de prendre une douche.', 'Il est en train de prendre une douche.'], ok: 1, why: 'The hair is still wet: it is over, but only just.' },
          { front: 'La tasse est au bord de la table, et elle bouge.', hint: 'on the edge', options: ['Elle va tomber.', 'Elle vient de tomber.', 'Elle est en train de tomber.'], ok: 0, why: 'Nothing has happened yet, but you can see it coming: *elle va tomber*.' },
          { front: 'La tasse est en morceaux par terre, et il y a du café partout.', hint: 'pieces on the floor', options: ['Elle va tomber.', 'Elle vient de tomber.', 'Elle est au bord de la table.'], ok: 1, why: 'The coffee is still running on the floor: *elle vient de tomber*.' },
          { front: 'Le quai est vide. Au loin, on voit encore une lumière rouge.', hint: 'an empty platform, a red light', options: ['Le train va partir.', 'Le train vient d’arriver.', 'Le train vient de partir.'], ok: 2, why: 'The red light is the back of the train. It has just left.' },
          { front: 'Émile ferme l’enveloppe et cherche un timbre.', hint: 'a stamp', options: ['Il vient de finir sa lettre.', 'Il va commencer sa lettre.', 'Il est en train d’écrire sa lettre.'], ok: 0, why: 'You close the envelope when the letter is finished: he has just finished it.' },
          { front: 'Chut ! Léna parle au téléphone.', options: ['Elle vient de téléphoner.', 'Elle va téléphoner.', 'Elle est en train de téléphoner.'], ok: 2, why: 'It is happening now. For “in the middle of it”: *être en train de*.' },
        ],
      } },
    ],
  },
  {
    id: 'passe-recent-keep', chapter, blocks: [
      { k: 'head', kicker: 'Keep this page', text: 'The passé récent, in four lines' },
      { k: 'keep', items: [
        '*Venir* in the present, *de*, then the infinitive: *je viens de manger*, “I have just eaten”.',
        'Pronouns go with the infinitive: *je viens de le voir*.',
        'In a story: *je venais de*, “I had just”.',
        'Without *de*, another meaning: *je viens manger*, “I am coming to eat”.',
      ] },
      { k: 'done', chapter },
      { k: 'note', sign: true, text: '« Tu viens d’ouvrir mon enveloppe. Assieds-toi et lis. C’était il y a longtemps, mais je n’ai rien oublié. » (You have just opened my envelope. Sit down and read. It was a long time ago, but I have forgotten nothing.)' },
    ],
  },
];
