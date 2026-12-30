// Hour III: the passé composé.
import type { Sheet } from '../../inside/types';
import { BUILDER, HOUSE } from './scenes';

const chapter = 'passe-compose';

export const PASSE_COMPOSE: Sheet[] = [
  { id: 'passe-compose', chapter, opens: true, full: true, plate: { line: 'Quelqu’un a frappé à la porte.', en: 'One thing happened. Then another.' }, blocks: [] },
  {
    id: 'passe-compose-story', chapter, blocks: [
      { k: 'head', kicker: 'The story', text: 'Le 12 décembre 1974' },
      { k: 'story', text: [
        '« Ce soir-là, j’{ai fermé|fermer|to close} la boutique à sept heures. J’{ai mangé|manger|to eat}, puis j’{ai remonté|remonter|to wind up (a clock)} les horloges, une par une.',
        'À minuit moins dix, quelqu’un {a frappé|frapper|to knock} à la porte. J’{ai ouvert|ouvrir|to open}. Une femme {est entrée|entrer|to come in}. Elle {a posé|poser|to put down} une montre sur l’établi, elle {a regardé|regarder|to look at} la grande pendule et elle {a souri|sourire|to smile}. À ce moment-là, la pendule {s’est arrêtée|s’arrêter|to stop}. »',
      ] },
      { k: 'p', text: 'Ten verbs, ten facts, in order. Each one is finished before the next begins.' },
      { k: 'english', text: '“That evening, I closed the shop at seven. I ate, then I wound the clocks, one by one. At ten to midnight, someone knocked at the door. I opened it. A woman came in. She put a watch down on the workbench, she looked at the tall clock and she smiled. At that moment, the clock stopped.”' },
    ],
  },
  {
    id: 'passe-compose-built', chapter, opens: true, blocks: [
      { k: 'head', text: 'How it is built' },
      { k: 'p', text: 'Two pieces. A small helper in the present, *avoir* or *être*, then the participle, which carries the meaning.' },
      { k: 'view', id: 'builder', data: BUILDER },
      { k: 'p', text: 'Many common verbs have a participle of their own. Read them aloud, in pairs:' },
      { k: 'table', ink: 'past', cols: ['', '', '', ''], rows: [
        ['ouvrir', '|ouvert', 'voir', '|vu'],
        ['prendre', '|pris', 'lire', '|lu'],
        ['mettre', '|mis', 'venir', '|venu'],
        ['faire', '|fait', 'pouvoir', '|pu'],
        ['écrire', '|écrit', 'vouloir', '|voulu'],
        ['être', '|été', 'avoir', '|eu'],
      ] },
      { k: 'note', text: 'Two English pasts for one French one: « J’ai mangé » is “I ate” and “I have eaten”.' },
    ],
  },
  {
    id: 'passe-compose-house', chapter, blocks: [
      { k: 'head', text: '*Avoir* or *être*? Look at the door' },
      { k: 'p', text: 'Most verbs take *avoir*. *Être* is for the verbs that take you through the door, up the stairs, in or out of life, and for all the *se* verbs: *je me suis levé*.' },
      { k: 'view', id: 'house', data: HOUSE },
      { k: 'p', text: 'With *être*, the participle agrees with the subject: *il est entré, elle est entrée, ils sont entrés, elles sont entrées*.' },
      { k: 'note', text: 'If you sortir something, the thing takes over: « Elle est sortie », but « Elle a sorti la montre de son sac ». The same goes for monter, descendre, rentrer, retourner and passer.' },
    ],
  },
  {
    id: 'passe-compose-words', chapter, opens: true, blocks: [
      { k: 'head', text: 'Where do the small words go?' },
      { k: 'p', text: 'They gather around the helper, because the helper is the real verb. *Ne* comes before it, *pas* just after it.' },
      { k: 'lines', ink: 'past', rows: [
        ['Je **n’ai pas dormi**.', 'I did not sleep.'],
        ['Elle **n’est jamais revenue**.', 'She never came back.'],
        ['Tu **n’as rien dit** ?', 'You said nothing?'],
      ] },
      { k: 'p', text: 'Short adverbs slip into the same place:' },
      { k: 'lines', ink: 'past', rows: [
        ['J’**ai bien dormi**.', 'I slept well.'],
        ['On **a trop mangé**.', 'We ate too much.'],
        ['Vous **avez déjà fini** ?', 'Have you finished already?'],
      ] },
      { k: 'p', text: 'Words for time and place stay outside, at the beginning or at the end: *Hier, j’ai vu Karim. J’ai vu Karim hier.*' },
      { k: 'note', text: '“I have lived here for ten years”: no passé composé! You still live here. « J’habite ici depuis dix ans. »' },
    ],
  },
  {
    id: 'passe-compose-ex-match', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'passe-compose-match', kind: 'match', title: 'Tie the thread',
        how: 'Touch a verb, then its participle.', start: 'Start with a verb on the left, then its participle on the right.',
        pairs: [
          { left: 'prendre', right: 'pris', why: '*Prendre, pris*; so do *apprendre, appris* and *comprendre, compris*.' },
          { left: 'pouvoir', right: 'pu', why: '*Pouvoir, pu*. Do not mix it up with *plu*, from *pleuvoir* or *plaire*.' },
          { left: 'mettre', right: 'mis', why: '*Mettre, mis*; so does *promettre, promis*.' },
          { left: 'être', right: 'été', why: '*Être, été*, and its helper is *avoir*: *j’ai été malade*.' },
          { left: 'avoir', right: 'eu', why: '*Avoir, eu*. Two letters, one sound: like the *u* of *tu*.' },
          { left: 'offrir', right: 'offert', why: '*Offrir, offert*, like *ouvrir, ouvert*.' },
          { left: 'recevoir', right: 'reçu', why: '*Recevoir, reçu*. The cedilla keeps the *s* sound before *u*.' },
        ],
      } },
    ],
  },
  {
    id: 'passe-compose-ex-cross', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'passe-compose-cross', kind: 'cross', title: 'Cross one out',
        how: 'Touch the wrong word to cross it out.',
        items: [
          'Une femme [est|a|*Entrer*: she goes through the door. The verb takes *être*, and *entrée* agrees with her.] entrée.',
          'Elle [a|est|*Poser* moves an object, not the person. Like most verbs, it takes *avoir*.] posé une montre sur l’établi.',
          'Nous [sommes|avons|*Arriver* is one of the door verbs: *être*. *Arrivés* takes an *-s* for *nous*.] arrivés en retard.',
          'Elle [a|est|A trap. She takes something out: *sortir* has an object here, *la clé*, so it takes *avoir*.] sorti la clé de sa poche.',
          'Les aiguilles [se sont|s’ont|*S’arrêter* is a *se* verb. They all take *être*.] arrêtées.',
          'Il [a|est|*Pleuvoir* goes nowhere: it takes *avoir*. *Il a plu* is “it rained”.] plu toute la nuit.',
        ],
      } },
    ],
  },
  {
    id: 'passe-compose-ex-order', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'passe-compose-order', kind: 'order', title: 'Put the pieces back',
        how: 'Touch the pieces in the right order.',
        items: [
          { words: ['Je', 'n’ai', 'pas', 'dormi', 'cette nuit.'], en: 'I did not sleep last night.', why: '*Ne* and *pas* hold the helper, *ai*. The participle waits outside.' },
          { words: ['Elle', 'n’est', 'jamais', 'revenue', 'à Lyon.'], en: 'She never came back to Lyon.', why: '*Jamais* takes the place of *pas*, right after the helper *est*.' },
          { words: ['Ils', 'se sont', 'bien', 'amusés', 'hier soir.'], en: 'They had a good time last night.', why: '*Bien* is short: it slips in after the helper. *Hier soir* stays at the end.' },
        ],
      } },
    ],
  },
  {
    id: 'passe-compose-ex-type', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'passe-compose-type', kind: 'type', title: 'What did they do?',
        how: 'Write both words, the helper and the participle.',
        items: [
          { q: 'Hier, Tom ___ une montre.', verb: 'réparer', answers: ['a réparé'], why: '*Avoir*, then *-er* becomes *-é*: *il a réparé*.' },
          { q: 'Nous ___ le bus de huit heures.', verb: 'prendre', answers: ['avons pris'], why: '*Prendre* takes *avoir*, and its participle is *pris*.' },
          { q: 'Léna ___ à Besançon en mars.', verb: 'arriver', answers: ['est arrivée'], why: '*Arriver* takes *être*, and Léna is a woman: *arrivée*, with an *-e*.' },
          { q: 'Vous ___ mon message ?', verb: 'lire', answers: ['avez lu'], why: '*Lire, lu*, with *avoir*: *vous avez lu*.' },
          { q: 'Mes parents ___ hier matin.', verb: 'partir', answers: ['sont partis'], why: '*Partir* takes *être*, and *mes parents* is a plural: *partis*, with an *-s*.' },
        ],
      } },
    ],
  },
  {
    id: 'passe-compose-keep', chapter, blocks: [
      { k: 'head', kicker: 'Keep this page', text: 'The passé composé, in four lines' },
      { k: 'keep', items: [
        'It tells what happened, one finished fact after another.',
        '*Avoir* or *être* in the present, then the participle.',
        '*Être* for the door verbs and all the *se* verbs. The participle of the door verbs agrees with the subject.',
        '*Ne* and *pas* go around the helper: *je n’ai pas dormi*.',
      ] },
      { k: 'done', chapter },
      { k: 'note', sign: true, text: '« Voilà ce qui s’est passé. Mais je ne t’ai pas dit comment c’était. Tourne la page. » (That is what happened. But I have not told you what it was like. Turn the page.)' },
    ],
  },
];
