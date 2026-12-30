// Hour XII: the subjonctif, present and past, and beside it the impératif.
import type { Sheet } from '../../inside/types';
import { STARTS, SUBJUNCTIVE_WHEEL } from './scenes';

const chapter = 'subjonctif';

export const SUBJONCTIF: Sheet[] = [
  { id: 'subjonctif', chapter, opens: true, full: true, plate: { line: 'Il faut que tu sois là.', en: 'Someone wants it. Someone else does it, perhaps.' }, blocks: [] },
  {
    id: 'subjonctif-story', chapter, blocks: [
      { k: 'head', kicker: 'The story', text: 'Samedi, onze heures' },
      { k: 'story', text: [
        '« Il faut que tout {soit|être|to be} prêt avant midi ! dit Léna. Tom, je veux que tu {ailles|aller|to go} chercher le pain et que tu {mettes|mettre|to put} la table avant qu’il {arrive|arriver|to arrive}. — Et si son train a du retard ? — J’ai plutôt peur qu’il {soit|être|to be} en avance. »',
        '« Tu crois qu’il est content de venir ? — Je sais qu’il a acheté des fleurs. — Il faudrait que quelqu’un lui {fasse|faire|to do, to make} un café. — Pas toi, Tom. Je veux qu’il {revienne|revenir|to come back} ! »',
      ] },
      { k: 'p', text: 'After *que*, seven verbs are in the subjunctive, even *arrive*, which does not show it. Two are not: *il est*, *il a acheté*.' },
      { k: 'english', text: '“Everything must be ready before noon!” says Léna. “Tom, I want you to go and get the bread, and to lay the table before he arrives.” “And if his train is late?” “I am more afraid that he will be early.” “Do you think he is glad to be coming?” “I know that he has bought flowers.” “Someone ought to make him a coffee.” “Not you, Tom. I want him to come back!”' },
    ],
  },
  {
    id: 'subjonctif-door', chapter, opens: true, blocks: [
      { k: 'head', text: 'A small door called *que*' },
      { k: 'p', text: 'The subjunctive does not say when. It says that someone wants, feels or doubts. Then a door opens behind *que*, and the verb changes its clothes. For a plain fact, the door stays shut. Touch a beginning:' },
      { k: 'view', id: 'que-door', data: STARTS },
      { k: 'p', text: 'One person only? Then no *que*, and no subjunctive: *Je veux **partir***, I want to leave. *Je veux que tu **partes***, I want you to leave.' },
      { k: 'note', text: 'English says “I want you to come”. French says « je veux que tu viennes », word for word: I want that you come.' },
    ],
  },
  {
    id: 'subjonctif-built', chapter, blocks: [
      { k: 'head', text: 'It starts from *ils*' },
      { k: 'p', text: 'Take the present with *ils*. Drop *-ent*. Add *-e, -es, -e, -ions, -iez, -ent*.' },
      { k: 'view', id: 'wheel', arg: 'subj-wheel', data: SUBJUNCTIVE_WHEEL },
      { k: 'p', text: 'Some verbs change their start with *nous* and *vous*, as they do in the present: *ils viennent, nous venons*; so *que je vienne, que nous venions*.' },
      { k: 'note', text: 'With verbs like parler, four forms out of six look like the present. You have been using it for weeks without knowing.' },
    ],
  },
  {
    id: 'subjonctif-rebels', chapter, opens: true, blocks: [
      { k: 'head', text: 'The rebels, again' },
      { k: 'p', text: 'These follow their own road, and you will need them every day. *Vouloir* comes home with *nous* and *vous*: *que nous voulions*.' },
      { k: 'table', ink: 'if', cols: ['', 'être', 'avoir', 'aller', 'faire'], rows: [
        ['que je, j’', '|sois', '|aie', '|aille', '|fasse'],
        ['que tu', '|sois', '|aies', '|ailles', '|fasses'],
        ['qu’il, elle, on', '|soit', '|ait', '|aille', '|fasse'],
        ['que nous', '|soyons', '|ayons', '|allions', '|fassions'],
        ['que vous', '|soyez', '|ayez', '|alliez', '|fassiez'],
        ['qu’ils, elles', '|soient', '|aient', '|aillent', '|fassent'],
      ] },
      { k: 'table', ink: 'if', cols: ['', '', '', ''], rows: [
        ['pouvoir', 'que je |puisse', 'savoir', 'que je |sache'],
        ['vouloir', 'que je |veuille', 'falloir', 'qu’il |faille'],
      ] },
      { k: 'note', text: 'Sois, aie, sache: you will meet them again a little further on, giving orders.' },
    ],
  },
  {
    id: 'subjonctif-who', chapter, blocks: [
      { k: 'head', text: 'Who opens the door?' },
      { k: 'lines', ink: 'if', label: 'What one wants, what has to be done', rows: [
        ['Je veux que tu **viennes**.', 'I want you to come.'],
        ['Il faut qu’on **parte**.', 'We have to leave.'],
      ] },
      { k: 'lines', ink: 'if', label: 'What one feels, what one doubts', rows: [
        ['Je suis content que tu **sois** là.', 'I am glad you are here.'],
        ['Je ne crois pas qu’il **dorme**.', 'I do not think he is asleep.'],
      ] },
      { k: 'lines', ink: 'if', label: 'Avant que, pour que, bien que, jusqu’à ce que', rows: [
        ['Bien qu’il **pleuve**, on sort.', 'Although it is raining, we are going out.'],
        ['Attends jusqu’à ce qu’elle **revienne**.', 'Wait until she comes back.'],
      ] },
      { k: 'p', text: 'And the door stays shut for facts, and for what one believes: *je sais que, je vois que, je pense que, parce que*. Even for hope: *J’espère que tu **vas** bien*.' },
    ],
  },
  {
    id: 'subjonctif-past', chapter, opens: true, blocks: [
      { k: 'head', text: 'It can look back: the subjonctif passé' },
      { k: 'p', text: 'You know the recipe by now. The helper goes to the subjunctive, *que j’aie* or *que je sois*, and the participle follows.' },
      { k: 'lines', ink: 'if', rows: [
        ['Je suis content que tu **sois venu**.', 'I am glad you came.'],
        ['Dommage qu’il **ait plu** !', 'What a pity it rained!'],
        ['Il faut que vous **ayez fini** avant midi.', 'You have to be finished before noon.'],
      ] },
      { k: 'p', text: 'There are two more, which you will only meet in books. The one to recognise is the imparfait du subjonctif. In *Il fallut qu’il **partît***, “he had to leave”, the hat on the *î* gives it away. Bow, and read on.' },
      { k: 'note', text: 'Two are enough to live in France: que tu viennes, que tu sois venu.' },
    ],
  },
  {
    id: 'subjonctif-imperatif', chapter, blocks: [
      { k: 'head', text: 'Its cousin, the order: l’impératif' },
      { k: 'p', text: 'No *que*, no subject: only the verb, for *tu*, *nous* and *vous*.' },
      { k: 'table', ink: 'if', cols: ['', 'tu', 'nous', 'vous'], rows: [
        ['regarder', 'regard|e', 'regard|ons', 'regard|ez'],
        ['finir', 'fin|is', 'fin|issons', 'fin|issez'],
        ['aller', '|va', '|allons', '|allez'],
        ['être', '|sois', '|soyons', '|soyez'],
        ['avoir', '|aie', '|ayons', '|ayez'],
        ['savoir', '|sache', '|sachons', '|sachez'],
      ] },
      { k: 'p', text: 'Verbs in *-er*, and those like *ouvrir*, lose the *-s* of *tu*: *Regarde ! Ouvre !* It comes back before *y* and *en*: *Vas-\u2060y ! Manges-\u2060en !*' },
      { k: 'p', text: 'Pronouns jump behind the verb: *Attends-\u2060moi ! Donne-\u2060la-\u2060lui !* With *ne… pas*, they go back to their place: *Ne m’attends pas.*' },
      { k: 'note', text: 'And for someone who is not in the room, the subjunctive gives the order: « Qu’il entre ! »' },
    ],
  },
  {
    id: 'subjonctif-ex-type', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'subjonctif-type', kind: 'type', title: 'What must be done',
        how: 'Write the verb in the subjunctive.',
        items: [
          { q: 'Il faut que tu ___ à l’heure.', verb: 'être', answers: ['sois'], why: '*Être* is a rebel: *que tu sois*.' },
          { q: 'Je veux que vous ___ la vérité.', verb: 'dire', answers: ['disiez'], why: '*Ils disent*, so *dis-*, then *-iez*.' },
          { q: 'J’ai peur qu’il ___ froid.', verb: 'avoir', answers: ['ait'], why: '*Avoir* is a rebel: *qu’il ait*. *Ait* and *soit* are the only two that end in *-t*.' },
          { q: 'Il faut que nous ___ le pain.', verb: 'prendre', answers: ['prenions'], why: 'With *nous*, the start is that of *nous prenons*: *pren-*, then *-ions*.' },
          { q: 'Je voudrais que tu ___ avec moi.', verb: 'venir', answers: ['viennes'], why: '*Ils viennent*, so *vienn-*, then *-es*.' },
          { q: 'Il faut qu’on ___ les courses.', verb: 'faire', answers: ['fasse'], why: '*Faire* is a rebel: *qu’on fasse*.' },
        ],
      } },
    ],
  },
  {
    id: 'subjonctif-ex-sort', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'subjonctif-sort', kind: 'sort', fr: true, title: 'Eight beginnings',
        how: 'What comes after these words?',
        trays: ['Subjonctif', 'Indicatif'],
        cards: [
          { front: '**Il faut que** tu…', back: 'Il faut que tu **viennes**.', tray: 0, why: 'A need: subjunctive.' },
          { front: '**Je sais que** tu…', back: 'Je sais que tu **viens**.', tray: 1, why: 'A fact: nothing special happens to the verb.' },
          { front: '**J’espère que** tu…', back: 'J’espère que tu **viendras**.', tray: 1, why: 'The famous exception. Hope looks like a wish, but French treats it as something that will come true.' },
          { front: '**Bien qu’**il… tard, je travaille.', back: 'Bien qu’il **soit** tard, je travaille.', tray: 0, why: '*Bien que*, “although”, always asks for the subjunctive.' },
          { front: '**Je pense qu’**il…', back: 'Je pense qu’il **est** là.', tray: 1, why: 'What one believes is said like a fact.' },
          { front: '**Je ne pense pas qu’**il…', back: 'Je ne pense pas qu’il **soit** là.', tray: 0, why: 'With *ne… pas*, belief becomes doubt: subjunctive.' },
          { front: 'Je t’explique **pour que** tu…', back: 'Je t’explique pour que tu **comprennes**.', tray: 0, why: '*Pour que*, “so that”: a goal is something one wants.' },
          { front: 'Je reste **parce qu’**il…', back: 'Je reste parce qu’il **pleut**.', tray: 1, why: 'A reason is a fact: *il pleut*, simply.' },
        ],
      } },
    ],
  },
  {
    id: 'subjonctif-ex-cross', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'subjonctif-cross', kind: 'cross', title: 'Open, or shut?',
        how: 'Touch the wrong form to cross it out.',
        items: [
          'Je veux [partir|que je parte|The same person wants and leaves: no *que*, an infinitive.] demain.',
          'Je suis triste que tu ne [puisses|peux|A feeling opens the door: *que tu puisses*.] pas venir.',
          'Elle pense que Tom [a|ait|*Penser que* says what one believes: no subjunctive.] raison.',
          'Reste ici jusqu’à ce que je [revienne|reviens|*Jusqu’à ce que*, “until”, always asks for the subjunctive.].',
          'C’est dommage que vous [soyez partis|êtes partis|*Dommage que* is a feeling, and it looks back: subjonctif passé.] si tôt.',
          'Il va pleuvoir, c’est sûr : je vois que le ciel [est|soit|One sees it: a fact.] noir.',
        ],
      } },
    ],
  },
  {
    id: 'subjonctif-ex-choose', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'subjonctif-choose', kind: 'choose', title: 'Give the order',
        how: 'Choose the right imperative.',
        items: [
          { q: 'A friend is walking too fast. You shout:', fr: true, options: [
            { text: 'Attends-moi !', ok: true, why: 'In an order, the pronoun jumps behind the verb, and *me* becomes *moi*.' },
            { text: 'M’attends !', why: 'In an order, the pronoun goes behind: *Attends-moi !*' },
          ] },
          { q: 'Tom has his hand on the clock:', fr: true, options: [
            { text: 'Ne touches pas à la pendule !', why: 'In an order, *-er* verbs lose the *-s* of *tu*: *ne touche pas*.' },
            { text: 'Ne touche pas à la pendule !', ok: true, why: '*Toucher* is an *-er* verb: no *-s* in the order.' },
          ] },
          { q: 'Your friend does not dare to go in:', fr: true, options: [
            { text: 'Vas-y !', ok: true, why: '*Va* takes its *-s* back before *y*. It is easier to say.' },
            { text: 'Va-y !', why: 'Right idea, but two vowels meet. The *-s* comes back: *Vas-y !*' },
          ] },
          { q: 'To a class that is making a noise:', fr: true, options: [
            { text: 'Êtes sages !', why: '*Être* borrows its orders from the subjunctive: *sois, soyons, soyez*.' },
            { text: 'Soyez sages !', ok: true, why: '*Être* borrows its orders from the subjunctive: *soyez*.' },
          ] },
          { q: 'Everyone is hungry, and so are you:', fr: true, options: [
            { text: 'Mangeons !', ok: true, why: '“Let’s eat!” is the *nous* form, alone.' },
            { text: 'Laissez-nous manger !', why: 'That is “Let us eat!”, said to someone who is taking your plate away.' },
          ] },
        ],
      } },
    ],
  },
  {
    id: 'subjonctif-ex-spot', chapter, opens: true, blocks: [
      { k: 'p', text: 'Tom has prepared a small speech for Émile. He has been rehearsing it since eight o’clock.' },
      { k: 'ex', ex: {
        id: 'subjonctif-spot', kind: 'spot', title: 'Tom’s speech', mistakes: 4, miss: 'No mistake in this word. Look at the verbs that come after que.',
        how: 'Four verbs are wrong. Touch them.',
        text: [
          'Cher Émile,',
          'Je suis content que vous [êtes=>soyez|A feeling, *je suis content que*, asks for the subjunctive: *que vous soyez*.] là. Je sais que vous (aimez|It is correct: after *je sais que*, a fact, no subjunctive.) les horloges, et je veux que vous [savez=>sachiez|After *je veux que*, the subjunctive of *savoir*: *que vous sachiez*. (*Sachez !* is the order.)] une chose : grâce à elles, j’apprends le français.',
          'Il faut encore que je [fais=>fasse|*Il faut que*: the subjunctive of *faire*, *que je fasse*.] des progrès avant que vous [partez=>partiez|*Avant que* asks for the subjunctive: *part-*, then *-iez*.].',
          'J’espère que vous (allez|It is correct: after *j’espère que*, no subjunctive.) rester longtemps !',
          'Tom',
        ],
      } },
    ],
  },
  {
    id: 'subjonctif-keep', chapter, blocks: [
      { k: 'head', kicker: 'Keep this page', text: 'The subjonctif, in four lines' },
      { k: 'keep', items: [
        'Someone wants, needs, feels or doubts, then *que*, then someone else: subjunctive. The same after *avant que, pour que, bien que*.',
        'The *ils* form of the present without *-ent*, plus *-e, -es, -e, -ions, -iez, -ent*.',
        '*Je sais que, je pense que, j’espère que, parce que*: no subjunctive.',
        'One person only: an infinitive. *Je veux partir.*',
      ] },
      { k: 'done', chapter },
      { k: 'note', sign: true, text: '« Mon train est à l’heure. Il faut le voir pour le croire. Tourne vite la page, il est presque midi ! » (My train is on time. You have to see it to believe it. Turn the page quickly, it is almost noon!)' },
    ],
  },
];
