// After the twelfth hour: how the story ends, and all the tenses together.
import type { Sheet } from '../../inside/types';
import { VERBS } from './verbs';
import { TENSES } from '../tenses';

const chapter = 'midi';

export const MIDI: Sheet[] = [
  { id: 'midi', chapter, opens: true, full: true, plate: { line: 'Midi moins dix.', en: 'A clock that has stopped is still right, twice a day.' }, blocks: [] },
  {
    id: 'midi-story', chapter, blocks: [
      { k: 'head', kicker: 'The end of the story', text: 'La minute rendue' },
      { k: 'story', text: [
        'Léna {regarde|regarder|to look at} la grande pendule et {comprend|comprendre|to understand} : il est midi moins dix. Les aiguilles {sont|être|to be} déjà à la bonne place ! Elle {tourne|tourner|to turn} la clé, sans rien toucher d’autre, et la pendule {se remet|se remettre à|to start again} à battre. La minute de Jeanne {a duré|durer|to last} plus de cinquante ans. Elle {vient de finir|finir|to finish, to end}.',
        'À midi, les quarante horloges {sonnent|sonner|to ring, to strike} ensemble. Au douzième coup, quelqu’un {frappe|frapper|to knock} à la porte. « Je {suis|être|to be} en retard ? {demande|demander|to ask} Émile, un bouquet à la main. — Non, grand-père. Pour une fois, tu {es|être|to be} juste à l’heure. »',
      ] },
      { k: 'english', text: 'Léna looks at the tall clock and understands: it is ten to twelve. The hands are already in the right place! She turns the key, touching nothing else, and the clock begins to tick again. Jeanne’s minute lasted more than fifty years. It has just ended. At noon, the forty clocks strike together. On the twelfth stroke, someone knocks at the door. “Am I late?” asks Émile, a bunch of flowers in his hand. “No, Grandfather. For once, you are right on time.”' },
    ],
  },
  {
    id: 'midi-ex-strokes', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'midi-strokes', kind: 'pick', title: 'The twelve strokes',
        how: 'One sentence for each hour of the clock. Choose the right form.',
        cards: [
          { front: '« J’___ le français depuis un an », dit Tom.', hint: 'He is still learning it.', options: ['apprends', 'ai appris', 'apprendrai'], ok: 0, why: 'Hour I. It started before and still goes on: the present, with *depuis*.' },
          { front: 'Il y a une lettre sous la porte : le facteur ___.', options: ['va passer', 'vient de passer', 'passera'], ok: 1, why: 'Hour II. It happened a moment ago: *venir de* and the infinitive.' },
          { front: 'À minuit moins dix, quelqu’un ___ à la porte.', hint: 'Once.', options: ['frappait', 'a frappé', 'frappera'], ok: 1, why: 'Hour III. “And then, what happened?” One event: passé composé.' },
          { front: 'Quand Jeanne est entrée, il ___ depuis des heures.', options: ['neigeait', 'a neigé', 'neigera'], ok: 0, why: 'Hour IV. It was going on around her: imparfait.' },
          { front: 'Jeanne n’a pas pris le train : quand elle est arrivée, il ___.', options: ['partait souvent', 'partira', 'était déjà parti'], ok: 2, why: 'Hour V. It was already over when she arrived: plus-que-parfait.' },
          { front: 'L’horloger ___ sa plume et écrivit douze noms.', hint: 'In the old book.', options: ['prit', 'prend', 'prendra'], ok: 0, why: 'Hour VI. In a book, beside *écrivit*: *prendre* in the passé simple.' },
          { front: 'Dès qu’il ___, il souffla la bougie.', hint: 'In the old book.', options: ['finissait', 'aura fini', 'eut fini'], ok: 2, why: 'Hour VII. Just finished, and then at once the next thing: passé antérieur.' },
          { front: 'L’échelle bouge ! Attention, Tom, tu ___ !', options: ['es tombé', 'vas tomber', 'tomberais'], ok: 1, why: 'Hour VIII. You can see it coming: *aller* and the infinitive.' },
          { front: 'Quand tu ___ prête, tu remonteras la pendule.', options: ['seras', 'es', 'serais'], ok: 0, why: 'Hour IX. After *quand*, for something still to come, French says the future.' },
          { front: 'Viens samedi : à midi, nous ___ la table.', hint: 'Already done at noon.', options: ['avions mis', 'mettrions', 'aurons mis'], ok: 2, why: 'Hour X. At that moment it will be done: futur antérieur.' },
          { front: 'Si sa montre avait marché, Jeanne ___ son train.', options: ['aurait pris', 'avait pris', 'prendra'], ok: 0, why: 'Hour XI. It did not happen: *si* and the plus-que-parfait, then the conditionnel passé.' },
          { front: 'Il faut que tout ___ prêt avant midi.', options: ['est', 'soit', 'sera'], ok: 1, why: 'Hour XII. *Il faut que* opens the door: *être* in the subjunctive.' },
        ],
      } },
    ],
  },
  {
    id: 'midi-ex-letter', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'midi-letter', kind: 'fill', title: 'A letter for Jeanne',
        how: 'That evening, Émile writes. Put the verbs back in their places.',
        items: [{
          text: [
            'Chère Jeanne,',
            'La grande pendule [marche] de nouveau. Léna l’[a remontée] à midi moins dix, comme si de rien n’était. J’étais dans la rue, il [faisait] beau, et j’[avais acheté] des tulipes.',
            'Demain, je [vais reprendre] le train. Mais je [reviendrai] vite : Léna veut que je lui [apprenne] le métier. Si tu étais là, tu [sourirais].',
            'Émile',
          ],
          en: [
            'The tall clock **is working** again. It is true now.',
            'Léna **wound** it at ten to twelve. An event, finished.',
            'The weather **was** fine. The scenery.',
            'I **had bought** tulips. Before he came into the street.',
            'Tomorrow, I **am going to take** the train back. It is decided.',
            'I **will come back** soon. A promise.',
            'Léna wants me **to teach** her the trade. After *veut que*.',
            'If you were here, you **would smile**. Only imagined.',
          ],
        }],
      } },
    ],
  },
  {
    id: 'midi-rain', chapter, opens: true, blocks: [
      { k: 'head', kicker: 'Keep this page', text: 'One rain, twelve hours' },
      { k: 'grid', cols: ['What you want to say', 'What it becomes'], widths: '1fr 1.25fr', inline: true, inks: TENSES.map(t => t.ink), rows: [
        ['Now, or since then', ['Il **pleut** depuis hier.', 'I']],
        ['A moment ago', ['Il **vient de pleuvoir**.', 'II']],
        ['And then, it happened', ['Hier, il **a plu**.', 'III']],
        ['What it was like', ['Il **pleuvait** ce soir-là.', 'IV']],
        ['It was already done', ['Il **avait plu** toute la nuit.', 'V']],
        ['It happened, in a book', ['Il **plut** trois jours.', 'VI']],
        ['Just done, in a book', ['Dès qu’il **eut plu**…', 'VII']],
        ['You can see it coming', ['Il **va pleuvoir**.', 'VIII']],
        ['A forecast, a promise', ['Demain, il **pleuvra**.', 'IX']],
        ['It will be done by then', ['À midi, il **aura plu**.', 'X']],
        ['Only imagined', ['Sans ce vent, il **pleuvrait**.', 'XI']],
        ['Wanted, feared, doubted', ['J’ai peur qu’il **pleuve**.', 'XII']],
      ] },
      { k: 'note', text: 'It rains a lot in Besançon. It helps with the grammar.' },
    ],
  },
  {
    id: 'midi-verbs', chapter, blocks: [
      { k: 'head', kicker: 'Keep this page too', text: 'Every verb, every hour' },
      { k: 'view', id: 'every-verb', data: VERBS },
    ],
  },
  {
    id: 'midi-end', chapter, opens: true, blocks: [
      { k: 'head', text: 'Before you close the book' },
      { k: 'p', text: 'You came in by the present and you have been all the way round the dial. In real life nobody will ask you for the name of a tense. People will tell you what happened, what they are going to do, and what they would do if they could. You are ready to listen, and to answer.' },
      { k: 'p', text: 'If an hour is still dark, go back to it. If a mistake annoys you, press “Start again”: the exercises can be done as often as you like.' },
      { k: 'done', chapter },
      { k: 'note', sign: true, text: '« Je voulais garder une minute. Tu m’en as rendu beaucoup d’autres. » (I wanted to keep one minute. You have given me back many more.)' },
    ],
  },
];
