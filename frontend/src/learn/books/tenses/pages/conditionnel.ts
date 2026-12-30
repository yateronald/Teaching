// Hour XI: the conditionnel, present and past, and the three kinds of « if ».
import type { Sheet } from '../../inside/types';
import { CONDITIONAL_WHEEL, IFS } from './scenes';

const chapter = 'conditionnel';

export const CONDITIONNEL: Sheet[] = [
  { id: 'conditionnel', chapter, opens: true, full: true, plate: { line: 'Et si elle avait pris son train ?', en: 'What would happen, if. And what would have happened.' }, blocks: [] },
  {
    id: 'conditionnel-story', chapter, blocks: [
      { k: 'head', kicker: 'The story', text: 'Avec des si' },
      { k: 'story', text: [
        '« Vendredi soir. Je {devrais|devoir|must; in the conditional, should} dormir, et je pense à Jeanne. Si sa montre avait marché, elle {aurait pris|prendre|to take} son train. Elle {n’aurait pas vu|voir|to see} ma lampe, elle {n’aurait pas frappé|frapper|to knock} à ma porte. Je {serais resté|rester|to stay} seul avec mes horloges. Et toi, Léna, tu {ne serais pas|être|to be} là pour lire cette page.',
        'Et si elle revenait demain ? Elle {regarderait|regarder|to look at} la pendule, elle {sourirait|sourire|to smile} et elle me {dirait|dire|to say} : “Émile, tu es encore en retard.” »',
      ] },
      { k: 'p', text: 'Nothing here is a fact. Hence the violet ink.' },
      { k: 'english', text: '“Friday evening. I should be sleeping, and I am thinking of Jeanne. If her watch had worked, she would have taken her train. She would not have seen my lamp, she would not have knocked at my door. I would have stayed alone with my clocks. And you, Léna, would not be here to read this page. And what if she came back tomorrow? She would look at the clock, she would smile and she would say to me, ‘Émile, you are late again.’”' },
    ],
  },
  {
    id: 'conditionnel-built', chapter, opens: true, blocks: [
      { k: 'head', text: 'Two halves you already own' },
      { k: 'p', text: 'Take the start of the futur simple, with its *r*. Add the endings of the imparfait: *-ais, -ais, -ait, -ions, -iez, -aient*.' },
      { k: 'view', id: 'wheel', arg: 'cond-wheel', data: CONDITIONAL_WHEEL },
      { k: 'p', text: 'There is no exception. If you know *je serai, j’aurai, j’irai, je pourrai*, you know *je serais, j’aurais, j’irais, je pourrais*.' },
      { k: 'note', text: 'Je viendrai, I will come. Je viendrais, I would come. One s, and the promise becomes a dream.' },
    ],
  },
  {
    id: 'conditionnel-uses', chapter, blocks: [
      { k: 'head', text: 'What it is for' },
      { k: 'lines', ink: 'if', label: 'To ask politely', rows: [
        ['Je **voudrais** un café, s’il vous plaît.', 'I would like a coffee, please.'],
        ['**Pourriez**-vous m’aider ?', 'Could you help me?'],
      ] },
      { k: 'lines', ink: 'if', label: 'To give advice, or an idea', rows: [
        ['Tu **devrais** dormir.', 'You should sleep.'],
        ['On **pourrait** manger dehors.', 'We could eat outside.'],
      ] },
      { k: 'lines', ink: 'if', label: 'To dream', rows: [
        ['J’**aimerais** vivre au bord de la mer.', 'I would love to live by the sea.'],
      ] },
      { k: 'lines', ink: 'if', label: 'To report a promise', rows: [
        ['Il a dit qu’il **viendrait**.', 'He said he would come.'],
      ] },
      { k: 'note', text: '« Je veux un café » is correct French. The waiter will remember you, and not kindly.' },
    ],
  },
  {
    id: 'conditionnel-si', chapter, opens: true, blocks: [
      { k: 'head', text: 'Three kinds of “if”' },
      { k: 'p', text: 'It may still happen, it is only a dream, or it is too late. Choose, and watch both verbs move.' },
      { k: 'view', id: 'ifs', data: IFS },
      { k: 'note', text: 'After this si, never a conditional. French children learn it in one line: les si n’aiment pas les -rais.' },
    ],
  },
  {
    id: 'conditionnel-past', chapter, blocks: [
      { k: 'head', text: 'Too late: the conditionnel passé' },
      { k: 'p', text: 'The helper goes to the conditional, *j’aurais* or *je serais*, and the participle follows. It is the tense of regrets.' },
      { k: 'lines', ink: 'if', rows: [
        ['J’**aurais aimé** la connaître.', 'I would have liked to know her.'],
        ['Elle **serait venue** avec nous.', 'She would have come with us.'],
      ] },
      { k: 'p', text: 'With *devoir* and *pouvoir*, it says “should have” and “could have”. The second verb stays in the infinitive.' },
      { k: 'lines', ink: 'if', rows: [
        ['Tu **aurais dû** m’appeler.', 'You should have called me.'],
        ['On **aurait pu** rater le train.', 'We could have missed the train.'],
      ] },
      { k: 'p', text: 'Newspapers use the conditional too, when they are not sure: *Le voleur **aurait pris** trois montres*, the thief is said to have taken three watches.' },
      { k: 'note', text: '« Tu aurais dû »: the favourite words of every family dinner.' },
    ],
  },
  {
    id: 'conditionnel-ex-type', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'conditionnel-type', kind: 'type', title: 'Politely, and in dreams',
        how: 'Write the verb in the conditionnel présent.',
        items: [
          { q: 'Bonjour, je ___ un billet pour Besançon.', verb: 'vouloir', answers: ['voudrais'], why: 'The start of the future, *voudr-*, then *-ais*.' },
          { q: 'Vous ___ me passer le sel ?', verb: 'pouvoir', answers: ['pourriez'], why: '*Pourr-*, with two *r*, then *-iez*.' },
          { q: 'À ta place, je ___ la vérité.', verb: 'dire', answers: ['dirais'], why: '*Dire* loses its *e*: *dir-*, then *-ais*. “If I were you, I would tell the truth.”' },
          { q: 'Tu ___ faire une pause.', verb: 'devoir', answers: ['devrais'], why: '*Devr-*, then *-ais*: “you should”.' },
          { q: 'Ils ___ contents de te voir.', verb: 'être', answers: ['seraient'], why: '*Ser-*, then *-aient*. It sounds like *serait*.' },
          { q: 'Avec plus de temps, nous ___.', verb: 'voyager', answers: ['voyagerions'], why: 'The whole infinitive, *voyager-*, then *-ions*.' },
        ],
      } },
    ],
  },
  {
    id: 'conditionnel-ex-sort', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'conditionnel-sort', kind: 'sort', title: 'Still possible, or too late?',
        how: 'Which conditional does French need?',
        trays: ['Conditionnel présent', 'Conditionnel passé'],
        cards: [
          { front: 'You **should sleep**.', back: 'Tu **devrais dormir**.', tray: 0, why: 'There is still time to go to bed: conditionnel présent.' },
          { front: 'You **should have slept**.', back: 'Tu **aurais dû dormir**.', tray: 1, why: 'The night is over. “Should have” is *aurais dû*, with an infinitive.' },
          { front: 'If I had money, **I would travel**.', back: 'Si j’avais de l’argent, je **voyagerais**.', tray: 0, why: 'A dream about today: *si* with the imparfait, then the conditionnel présent.' },
          { front: 'She **would have come** by train.', back: 'Elle **serait venue** en train.', tray: 1, why: '“Would have come”: it did not happen. *Venir* takes *être*: *elle serait venue*.' },
          { front: 'We **could go** to the sea.', back: 'On **pourrait aller** à la mer.', tray: 0, why: 'An idea for today: *on pourrait*, with an infinitive.' },
          { front: 'We **could have gone** to the sea.', back: 'On **aurait pu aller** à la mer.', tray: 1, why: 'The day is over, and we stayed at home: *on aurait pu*.' },
          { front: '**I would love** to see the clock.', back: 'J’**aimerais** voir la pendule.', tray: 0, why: 'A wish, now: *j’aimerais*.' },
          { front: '**I would have loved** to see the clock.', back: 'J’**aurais aimé** voir la pendule.', tray: 1, why: 'The shop is closed. The wish looks back: *j’aurais aimé*.' },
        ],
      } },
    ],
  },
  {
    id: 'conditionnel-ex-cross', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'conditionnel-cross', kind: 'cross', title: 'Both sides of si',
        how: 'Touch the wrong form to cross it out.',
        items: [
          'Si j’[avais|aurais|After *si*, the imparfait. The conditional waits in the other half: *j’apprendrais*.] le temps, j’apprendrais le violon.',
          'S’il pleut demain, nous [resterons|resterions|*Si* and the present: it may well happen, so the other half is in the future.] à la maison.',
          'Si tu m’avais appelé hier soir, je [serais venu|viendrais|Last night is over, it is too late: *si* and the plus-que-parfait, then the conditionnel passé.] tout de suite.',
          'Si on [gagnait|gagne|The other half says *achèterait*: only a dream. So, the imparfait after *si*.] au loto, on achèterait une île.',
          'Si j’[avais vu|aurais vu|Never *aurais* after this *si*. “If I had seen”: plus-que-parfait.] ce panneau, je me serais arrêté.',
          'Si tu [veux|voudrais|An open invitation: the present after *si*, the future after it.], on ira au marché.',
        ],
      } },
    ],
  },
  {
    id: 'conditionnel-ex-match', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'conditionnel-match', kind: 'match', wide: true, title: 'Finish the sentence',
        how: 'Touch an if, then its other half.', start: 'Start with an if on the left, then its other half on the right.',
        pairs: [
          { left: 'Si j’étais un oiseau,', right: 'je volerais jusqu’à la mer.', why: 'A dream: *si* and the imparfait, then the conditionnel présent.' },
          { left: 'S’il fait beau demain,', right: 'on ira se promener.', why: 'It may happen: *si* and the present, then the future.' },
          { left: 'Si j’avais su,', right: 'je n’aurais rien dit.', why: 'Too late: *si* and the plus-que-parfait, then the conditionnel passé.' },
          { left: 'Si nous habitions à Paris,', right: 'nous irions plus souvent au théâtre.', why: 'We do not live there: a dream. *Nous habitions, nous irions*.' },
          { left: 'Si elle avait pris le bon bus,', right: 'elle serait arrivée à l’heure.', why: 'She took the wrong one, and it is over: *elle serait arrivée*.' },
          { left: 'Si tu as faim,', right: 'il y a du pain sur la table.', why: 'Two presents: the bread is there, whether you are hungry or not.' },
        ],
      } },
    ],
  },
  {
    id: 'conditionnel-ex-steps', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'conditionnel-steps', kind: 'steps', title: 'The chain',
        how: 'One link brings the next. Touch the sentences in the right order.',
        lines: [
          { text: 'Si la montre de Jeanne avait marché, elle aurait pris son train.', why: 'Everything starts with the watch.' },
          { text: 'Si elle avait pris son train, elle n’aurait pas marché dans la neige.', why: 'The train comes back: *si elle avait pris*. So, no walk in the snow.' },
          { text: 'Si elle n’avait pas marché dans la neige, elle n’aurait pas vu la lampe d’Émile.', why: 'It was the walk that brought her to the lamp.' },
          { text: 'Si elle n’avait pas vu la lampe, elle n’aurait pas frappé à la porte.', why: 'Without the light, she would not have knocked.' },
          { text: 'Et si elle n’avait pas frappé, Léna ne serait pas là aujourd’hui.', why: 'The end of the chain is today: *ne serait pas là*, a conditionnel présent.' },
        ],
      } },
    ],
  },
  {
    id: 'conditionnel-keep', chapter, blocks: [
      { k: 'head', kicker: 'Keep this page', text: 'The conditionnel, in four lines' },
      { k: 'keep', items: [
        'The start of the future, the endings of the imparfait: *je serais, j’aurais, je viendrais*.',
        'Politeness, advice, ideas: *je voudrais, tu devrais, on pourrait*.',
        '*Si j’ai le temps, je viendrai. Si j’avais le temps, je viendrais. Si j’avais eu le temps, je serais venu.*',
        'Never a conditional just after this *si*.',
      ] },
      { k: 'done', chapter },
      { k: 'note', sign: true, text: '« Avec des si, on mettrait Paris en bouteille. C’est un proverbe. Viens, il reste une heure. » (With enough ifs, one could put Paris in a bottle. It is a proverb. Come, there is one hour left.)' },
    ],
  },
];
