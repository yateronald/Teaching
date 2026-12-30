// The words of the drawn and interactive pieces (../views.tsx, ../scenes.tsx):
// they go with the pages, and not with the drawings that everyone downloads.
import type { IfsText, Job, PlatformText, QueStart, SoonText } from '../scenes';
import type { HouseText, SinceText, StreetText, WheelText } from '../views';

export const PLATFORM: Record<'today' | 'jeanne', PlatformText> = {
  today: {
    moments: [
      { train: 'here', tab: 'va partir', fr: 'Le train **va partir**.', en: 'The train is about to leave.', say: 'Nine minutes past eight. Run!', minute: 9 },
      { train: 'going', tab: 'part', fr: 'Le train **part**.', en: 'The train is leaving.', say: 'Ten past eight. Too late to jump on.', minute: 10 },
      { train: 'gone', tab: 'vient de partir', fr: 'Le train **vient de partir**.', en: 'The train has just left.', say: 'Eleven minutes past eight. Its lights are still there.', minute: 11 },
    ],
  },
  jeanne: {
    lead: 'Quand Jeanne est arrivée à la gare,',
    moments: [
      { train: 'going', tab: 'partait', fr: 'le train **partait**.', en: 'When Jeanne arrived at the station, the train was leaving.', say: 'It is moving as she comes in.' },
      { train: 'here', tab: 'est parti', fr: 'le train **est parti**.', en: 'When Jeanne arrived at the station, the train left.', say: 'First she arrives, then it leaves.' },
      { train: 'gone', tab: 'était parti', fr: 'le train **était parti**.', en: 'When Jeanne arrived at the station, the train had left.', say: 'It was over before she came: the true story.' },
    ],
  },
};

/** {as it is written|as it is said} */
export const OLD_PAGE: string[] = [
  'L’hiver suivant, une femme {entra|est entrée} dans la boutique. Elle {vit|a vu} la pendule, {lut|a lu} les douze noms et {voulut|a voulu} l’acheter.',
  'L’horloger {refusa|a refusé}. Elle {revint|est revenue} le lendemain, puis tous les jours. Ils {se marièrent|se sont mariés} au printemps.',
];

export const SOON: SoonText[] = [
  { id: 'cup', before: 'Elle **va tomber**.', after: 'Elle **vient de tomber**.', en: ['It is about to fall.', 'It has just fallen.'], what: 'la tasse' },
  { id: 'alarm', before: 'Il **va sonner**.', after: 'Il **vient de sonner**.', en: ['It is about to go off.', 'It has just gone off.'], what: 'le réveil' },
  { id: 'balloon', before: 'Il **va éclater**.', after: 'Il **vient d’éclater**.', en: ['It is about to burst.', 'It has just burst.'], what: 'le ballon' },
];

export const JOBS: Job[] = [
  { by: 9, who: 'Léna', done: '**aura ciré** l’établi.', not: '**n’aura pas encore ciré** l’établi.', en: ['will have polished the workbench', 'will not yet have polished the workbench'] },
  { by: 10, who: 'Léna', done: '**aura lavé** la vitrine.', not: '**n’aura pas encore lavé** la vitrine.', en: ['will have washed the shop window', 'will not yet have washed the shop window'] },
  { by: 11, who: 'Tom', done: '**aura acheté** le pain.', not: '**n’aura pas encore acheté** le pain.', en: ['will have bought the bread', 'will not yet have bought the bread'] },
  { by: 12, who: 'Tom', done: '**aura mis** la table.', not: '**n’aura pas encore mis** la table.', en: ['will have laid the table', 'will not yet have laid the table'] },
  { by: 12, who: 'Émile', done: '**sera arrivé**.', not: '**ne sera pas encore arrivé**.', en: ['will have arrived', 'will not yet have arrived'] },
];

export const IFS: IfsText = {
  doors: [
    { name: 'It may happen', first: 'présent', then: 'futur', say: 'The door is open.' },
    { name: 'Only a dream', first: 'imparfait', then: 'conditionnel présent', say: 'The door is not real. One can still look.' },
    { name: 'Too late', first: 'plus-que-parfait', then: 'conditionnel passé', say: 'The door is locked, and the key is lost.' },
  ],
  list: [
    { tab: 'avoir le temps', rows: [
      { a: 'Si j’**ai** le temps,', b: 'je **viendrai**.', en: 'If I have time, I will come.' },
      { a: 'Si j’**avais** le temps,', b: 'je **viendrais**.', en: 'If I had time, I would come.' },
      { a: 'Si j’**avais eu** le temps,', b: 'je **serais venu**.', en: 'If I had had time, I would have come.' },
    ] },
    { tab: 'pleuvoir', rows: [
      { a: 'S’il **pleut**,', b: 'on **mangera** à l’intérieur.', en: 'If it rains, we will eat indoors.' },
      { a: 'S’il **pleuvait**,', b: 'on **mangerait** à l’intérieur.', en: 'If it were raining, we would eat indoors.' },
      { a: 'S’il **avait plu**,', b: 'on **aurait mangé** à l’intérieur.', en: 'If it had rained, we would have eaten indoors.' },
    ] },
    { tab: 'partir', rows: [
      { a: 'Si tu **pars**,', b: 'je te **suivrai**.', en: 'If you leave, I will follow you.' },
      { a: 'Si tu **partais**,', b: 'je te **suivrais**.', en: 'If you left, I would follow you.' },
      { a: 'Si tu **étais parti**,', b: 'je t’**aurais suivi**.', en: 'If you had left, I would have followed you.' },
    ] },
  ],
};

export const STARTS: QueStart[] = [
  { start: 'Je veux', open: true, en: 'I want you to come.', say: 'I want it: the door opens.' },
  { start: 'Je sais', open: false, en: 'I know you are coming.', say: 'I know it: a fact. The door stays shut.' },
  { start: 'Il faut', open: true, en: 'You have to come.', say: 'It must be done: the door opens.' },
  { start: 'Je pense', open: false, en: 'I think you are coming.', say: 'I believe it: the door stays shut.' },
  { start: 'J’ai peur', open: true, en: 'I am afraid you will come.', say: 'I feel something: the door opens.' },
  { start: 'Je vois', open: false, en: 'I see you are coming.', say: 'I see it: a fact. The door stays shut.' },
  { start: 'Je doute', open: true, en: 'I doubt you will come.', say: 'I doubt it: the door opens.' },
  { start: 'Je suis sûr', open: false, en: 'I am sure you are coming.', say: 'I am sure of it: the door stays shut.' },
];

export const STREET: StreetText = {
  scene: [
    { id: 'snow', fr: 'Il **neigeait**.', en: 'It was snowing.' },
    { id: 'lamp', fr: 'Une lampe **brillait**.', en: 'A lamp was shining.' },
    { id: 'clocks', fr: 'Les horloges **battaient**.', en: 'The clocks were ticking.' },
  ],
  acts: [
    { fr: 'Quelqu’un **a frappé**.', en: 'Someone knocked.' },
    { fr: 'Émile **a ouvert** la porte.', en: 'Émile opened the door.' },
    { fr: 'Une pendule **s’est arrêtée**.', en: 'One clock stopped.' },
  ],
};

/** who, the helper, the participle, the verb */
export const BUILDER: [string, string, string, string][] = [
  ['j’', 'ai', 'fermé', 'fermer'],
  ['elle', 'a', 'fini', 'finir'],
  ['nous', 'avons', 'attendu', 'attendre'],
  ['elle', 'est', 'entrée', 'entrer'],
];

/** Where each verb is written: x, y. */
export const HOUSE: HouseText = {
  label: 'The verbs that take être: aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir, retourner, rentrer, revenir, devenir, passer.',
  words: [[46, 124, 'arriver'], [46, 113, 'venir'], [46, 164, 'partir'], [104, 164, 'aller'], [140, 122, 'entrer'], [140, 141, 'sortir'], [150, 84, 'rester'], [204, 92, 'monter'], [262, 164, 'tomber'], [193, 164, 'descendre'], [166, 46, 'naître'], [166, 62, 'mourir']],
  more: ['also: retourner,', 'rentrer, revenir,', 'devenir, passer'],
};

export const SINCE: SinceText = { label: 'A line that starts on Monday and reaches now: Léna travaille ici depuis lundi.', words: ['lundi', 'je travaille ici', 'maintenant'] };

// Start|ending. In the present, the endings between ( ) are written and not heard.
export const PRESENT_WHEEL: WheelText = {
  ink: 'now', caption: 'The pale letters are written, not heard.',
  verbs: [
    { verb: 'parler', forms: ['parl|(e)', 'parl|(es)', 'parl|(e)', 'parl|on(s)', 'parl|e(z)', 'parl|(ent)'] },
    { verb: 'ouvrir', j: true, forms: ['ouvr|(e)', 'ouvr|(es)', 'ouvr|(e)', 'ouvr|on(s)', 'ouvr|e(z)', 'ouvr|(ent)'] },
    { verb: 'finir', forms: ['fin|i(s)', 'fin|i(s)', 'fin|i(t)', 'fin|isson(s)', 'fin|isse(z)', 'fin|iss(ent)'] },
    { verb: 'attendre', j: true, forms: ['atten|(ds)', 'atten|(ds)', 'atten|(d)', 'attend|on(s)', 'attend|e(z)', 'attend|(ent)'] },
  ],
};
export const FUTURE_WHEEL: WheelText = {
  ink: 'next', caption: 'The start is the infinitive. Only the ending turns.',
  verbs: [
    { verb: 'parler', forms: ['parler|ai', 'parler|as', 'parler|a', 'parler|ons', 'parler|ez', 'parler|ont'] },
    { verb: 'finir', forms: ['finir|ai', 'finir|as', 'finir|a', 'finir|ons', 'finir|ez', 'finir|ont'] },
    { verb: 'prendre', forms: ['prendr|ai', 'prendr|as', 'prendr|a', 'prendr|ons', 'prendr|ez', 'prendr|ont'] },
    { verb: 'ouvrir', j: true, forms: ['ouvrir|ai', 'ouvrir|as', 'ouvrir|a', 'ouvrir|ons', 'ouvrir|ez', 'ouvrir|ont'] },
  ],
};

export const CONDITIONAL_WHEEL: WheelText = {
  ink: 'if', caption: 'The start of the future, the endings of the imparfait.',
  verbs: [
    { verb: 'parler', forms: ['parler|ais', 'parler|ais', 'parler|ait', 'parler|ions', 'parler|iez', 'parler|aient'] },
    { verb: 'être', forms: ['ser|ais', 'ser|ais', 'ser|ait', 'ser|ions', 'ser|iez', 'ser|aient'] },
    { verb: 'avoir', j: true, forms: ['aur|ais', 'aur|ais', 'aur|ait', 'aur|ions', 'aur|iez', 'aur|aient'] },
    { verb: 'pouvoir', forms: ['pourr|ais', 'pourr|ais', 'pourr|ait', 'pourr|ions', 'pourr|iez', 'pourr|aient'] },
  ],
};
export const SUBJUNCTIVE_WHEEL: WheelText = {
  ink: 'if', que: true, caption: 'Finir: ils finissent, so finiss-, and the endings turn.',
  verbs: [
    { verb: 'finir', forms: ['finiss|e', 'finiss|es', 'finiss|e', 'finiss|ions', 'finiss|iez', 'finiss|ent'] },
    { verb: 'dire', forms: ['dis|e', 'dis|es', 'dis|e', 'dis|ions', 'dis|iez', 'dis|ent'] },
    { verb: 'partir', forms: ['part|e', 'part|es', 'part|e', 'part|ions', 'part|iez', 'part|ent'] },
    { verb: 'venir', forms: ['vienn|e', 'vienn|es', 'vienn|e', 'ven|ions', 'ven|iez', 'vienn|ent'] },
  ],
};
