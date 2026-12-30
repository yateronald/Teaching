// Hour VII: the passé antérieur, the rarest of the twelve.
import type { Sheet } from '../../inside/types';

const chapter = 'passe-anterieur';

export const PASSE_ANTERIEUR: Sheet[] = [
  { id: 'passe-anterieur', chapter, opens: true, full: true, plate: { line: 'Quand il eut fini, il souffla la bougie.', en: 'Rare, elegant, and always in a book.' }, blocks: [] },
  {
    id: 'passe-anterieur-story', chapter, blocks: [
      { k: 'head', kicker: 'The story', text: 'La dernière page' },
      { k: 'story', text: [
        'Quand l’horloger {eut écrit|écrire|to write} le douzième nom, il {posa|poser|to put down} sa plume. Dès qu’il {eut remonté|remonter|to wind up (a clock)} la pendule, elle {se mit|se mettre à|to start} à battre. Et lorsque les douze coups {eurent sonné|sonner|to strike}, il {souffla|souffler|to blow out} sa bougie.',
        'À peine {fut-il sorti|sortir|to go out} que la neige {commença|commencer|to begin} à tomber. Sur la porte, il avait laissé un mot : « Qui connaîtra mes douze heures n’aura plus besoin de montre. »',
      ] },
      { k: 'p', text: 'The first four sentences have two steps each. The first is just finished, and the second comes at once.' },
      { k: 'english', text: 'When the clockmaker had written the twelfth name, he put down his pen. As soon as he had wound the clock, it began to tick. And when the twelve strokes had sounded, he blew out his candle. He had hardly gone out when the snow began to fall. On the door he had left a note: “Whoever knows my twelve hours will no longer need a watch.”' },
    ],
  },
  {
    id: 'passe-anterieur-built', chapter, opens: true, blocks: [
      { k: 'head', text: 'The helper puts on its Sunday clothes' },
      { k: 'p', text: 'The same two pieces again. This time the helper, *avoir* or *être*, is in the passé simple.' },
      { k: 'table', ink: 'past', cols: ['', 'finir', 'sortir'], rows: [
        ['je, j’', '|eus| fini', '|fus| sorti(e)'],
        ['tu', '|eus| fini', '|fus| sorti(e)'],
        ['il, elle, on', '|eut| fini', '|fut| sorti(e)'],
        ['nous', '|eûmes| fini', '|fûmes| sorti(e)s'],
        ['vous', '|eûtes| fini', '|fûtes| sorti(e)(s)'],
        ['ils, elles', '|eurent| fini', '|furent| sorti(e)s'],
      ] },
      { k: 'p', text: 'It hardly ever travels alone: a small word opens the way, and a passé simple follows.' },
      { k: 'lines', ink: 'past', rows: [
        ['Dès qu’elle **eut fermé** la porte, il pleura.', 'As soon as she had closed the door, he cried.'],
        ['Lorsque le roi **fut parti**, on dansa.', 'When the king had left, people danced.'],
        ['À peine **eut-il parlé** qu’on frappa.', 'He had hardly spoken when someone knocked.'],
      ] },
      { k: 'note', text: 'Also: quand, aussitôt que, après que.' },
    ],
  },
  {
    id: 'passe-anterieur-cousins', chapter, blocks: [
      { k: 'head', text: 'Two ways to have finished' },
      { k: 'p', text: 'The plus-que-parfait also means “had done”. The passé antérieur is narrower: once, just before, and then at once the next thing.' },
      { k: 'versus', heads: ['Passé antérieur', 'Plus-que-parfait'], inks: ['past', 'past'], rows: [
        { a: ['Quand il **eut dîné**, il sortit.', 'When he had dined, he went out. That evening, once.'], b: ['Quand il **avait dîné**, il sortait.', 'When he had dined, he would go out. Every evening.'] },
        { a: ['Dès que le train **fut parti**, elle rentra.', 'As soon as the train had left, she went home.'], b: ['Elle arriva trop tard : le train **était parti**.', 'She arrived too late: the train had left.'] },
      ] },
      { k: 'p', text: 'And aloud? French people go round it. When the same person does both things, they say *après avoir* or *après être*, then the participle.' },
      { k: 'lines', ink: 'past', rows: [
        ['**Après avoir dîné**, il est sorti.', 'After having dinner, he went out.'],
        ['**Après être sortie**, elle a pleuré.', 'After going out, she cried.'],
      ] },
      { k: 'note', text: 'If you ever say « dès que j’eus fini » in a café, everyone will turn round.' },
    ],
  },
  {
    id: 'passe-anterieur-ex-type', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'passe-anterieur-type', kind: 'type', title: 'Only the helper',
        how: 'The participle is there. Write avoir or être in the passé simple.',
        items: [
          { q: 'Dès qu’il ___ lu la lettre, il sortit.', verb: 'avoir', answers: ['eut'], why: '*Lire* takes *avoir*: *il eut lu*.' },
          { q: 'Quand elle ___ arrivée, tout le monde se tut.', verb: 'être', answers: ['fut'], why: '*Arriver* takes *être*: *elle fut arrivée*.' },
          { q: 'Lorsque les clients ___ partis, il ferma.', verb: 'être', answers: ['furent'], why: '*Les clients* means *ils*: *ils furent partis*.' },
          { q: 'Dès que les voisins ___ mangé, ils dansèrent.', verb: 'avoir', answers: ['eurent'], why: '*Les voisins* means *ils*: *ils eurent mangé*.' },
          { q: 'Quand nous ___ fini, la nuit tomba.', verb: 'avoir', answers: ['eûmes'], why: 'With *nous*, a hat on the *u*: *nous eûmes fini*.' },
        ],
      } },
    ],
  },
  {
    id: 'passe-anterieur-ex-order', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'passe-anterieur-order', kind: 'order', title: 'First this, then that',
        how: 'Touch the pieces in order.',
        items: [
          { words: ['Dès qu’il', 'eut fini,', 'il', 'posa', 'sa plume.'], en: 'As soon as he had finished, he put down his pen.', why: '*Dès que* opens the first step, the passé antérieur. The passé simple comes second.' },
          { words: ['Quand', 'la nuit', 'fut tombée,', 'ils rentrèrent.'], en: 'When night had fallen, they went home.', why: '*Tomber* takes *être*: *la nuit fut tombée*. Then the next thing, *ils rentrèrent*.' },
          { words: ['À peine', 'fut-elle', 'sortie', 'que', 'la pluie commença.'], en: 'She had hardly gone out when the rain began.', why: 'After *à peine*, the pronoun goes behind the helper: *fut-elle*. And “when” is *que*.' },
        ],
      } },
    ],
  },
  {
    id: 'passe-anterieur-ex-pick', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'passe-anterieur-pick', kind: 'pick', same: true, title: 'Name the tense',
        how: 'Look at the words in bold. Which tense is it?',
        cards: [
          { front: 'Quand il **eut lu** la lettre, il pâlit.', options: ['passé antérieur', 'passé simple', 'plus-que-parfait'], ok: 0, why: '*Eut* and a participle, after *quand*: passé antérieur. *Il pâlit*, he turned pale, is the passé simple.' },
          { front: 'Il **eut** très peur cette nuit-là.', options: ['passé antérieur', 'passé simple', 'plus-que-parfait'], ok: 1, why: 'A trap: *eut* stands alone, there is no participle after it. It is *avoir peur*, in the passé simple.' },
          { front: 'Elle pleurait : son train **était parti**.', options: ['passé antérieur', 'passé simple', 'plus-que-parfait'], ok: 2, why: 'The helper is in the imparfait, *était*: plus-que-parfait.' },
          { front: 'Dès que la cloche **eut sonné**, les enfants sortirent.', options: ['passé antérieur', 'passé simple', 'plus-que-parfait'], ok: 0, why: '*Dès que*, then *eut* and a participle: the bell had just rung.' },
          { front: 'La nuit **fut** longue.', options: ['passé antérieur', 'passé simple', 'plus-que-parfait'], ok: 1, why: '*Longue* is an adjective, not a participle. So *fut* is simply *être*, in the passé simple.' },
          { front: 'À peine **fut-elle entrée** que la lampe s’éteignit.', options: ['passé antérieur', 'passé simple', 'plus-que-parfait'], ok: 0, why: '*À peine… que* and *fut-elle entrée*: she had hardly come in.' },
          { front: 'Il retrouva la clé qu’il **avait perdue**.', options: ['passé antérieur', 'passé simple', 'plus-que-parfait'], ok: 2, why: 'The helper is in the imparfait, *avait*: plus-que-parfait. He had lost it some time before.' },
        ],
      } },
    ],
  },
  {
    id: 'passe-anterieur-keep', chapter, blocks: [
      { k: 'head', kicker: 'Keep this page', text: 'The passé antérieur, in four lines' },
      { k: 'keep', items: [
        'The helper in the passé simple, then the participle: *il eut fini, elle fut sortie*.',
        'Only in books, after *quand, lorsque, dès que, à peine*, beside a passé simple.',
        'One thing is just finished, and the next comes at once.',
        'Read *quand il eut dîné*. Say *après avoir dîné*.',
      ] },
      { k: 'done', chapter },
      { k: 'note', sign: true, text: '« Le livre finit là. Referme-le doucement, il est plus vieux que nous tous. Et maintenant, qu’est-ce que tu vas faire ? » (The book ends there. Close it gently, it is older than all of us. And now, what are you going to do?)' },
    ],
  },
];
