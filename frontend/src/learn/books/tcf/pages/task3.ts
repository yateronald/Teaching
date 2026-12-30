// Chapter 6: how to sum up two opinions and defend one's own (Task 3).
import type { Block, Exercise, Pair, Sheet } from '../../inside/types';
import { SIDES, template } from './words';
import { EXAMPLE } from './content/debates';
import { PRACTICE } from './content/practice';
import { gapsOf } from './gaps';

const chapter = 'task-3';
const templatePage = (id: string): Sheet => ({ id: `t3m-${id.toLowerCase()}`, chapter, blocks: [{ k: 'view', id: 'template', arg: id, data: template(id) }] });
const doc = (i: number): Block => ({ k: 'text', look: 'doc', label: `Document ${i + 1}`, paras: [EXAMPLE.docs[i].text], who: EXAMPLE.docs[i].who });
const LINKS: [string, string, Pair, Pair][] = [
  ['Ajouter', 'to add', ['De plus · Aussi · Ensuite', 'what is more · also · then'], ['En outre · Par ailleurs · Non seulement… mais aussi', 'moreover · besides · not only… but also']],
  ['Expliquer', 'to explain', ['Parce que · Car', 'because · for'], ['En effet · Puisque · Étant donné que · Dans la mesure où', 'indeed · since · given that · insofar as']],
  ['Illustrer', 'to illustrate', ['Par exemple · Comme', 'for example · like'], ['Ainsi · C’est notamment le cas de · À titre d’exemple', 'thus · this is particularly true of · by way of example']],
  ['Conséquence', 'consequence', ['Donc · Alors', 'therefore · so'], ['C’est pourquoi · Par conséquent · Si bien que · D’où', 'that is why · consequently · so much so that · hence']],
  ['Opposer', 'to contrast', ['Mais · Par contre', 'but · on the other hand'], ['En revanche · Au contraire · Tandis que · Alors que', 'on the other hand · on the contrary · whereas · while']],
  ['Concéder', 'to concede', ['Même si', 'even if'], ['Certes… mais · Bien que + subjonctif · Il n’en reste pas moins que', 'admittedly… but · although · the fact remains that']],
  ['Condition', 'condition', ['Si', 'if'], ['À condition que + subjonctif · Pourvu que + subjonctif · À moins que', 'provided that · as long as · unless']],
  ['Conclure', 'to conclude', ['Pour finir · Enfin', 'to finish · finally'], ['En définitive · En somme · Pour conclure · Tout bien considéré', 'ultimately · in short · to conclude · all things considered']],
];

export const TASK3: Sheet[] = [
  { id: 'task-3', chapter, opens: true, full: true, plate: { line: 'Deux opinions, puis la vôtre.', en: 'Two opinions, then yours.' }, blocks: [] },
  {
    id: 't3m-two', chapter, blocks: [
      { k: 'head', kicker: 'Tâche 3', text: 'One text, two parts' },
      { k: 'p', text: 'You read two short documents that defend opposite opinions on the same topic. First, you present both points of view in your own words. Then you give your opinion and you justify it. It is the most demanding task, and the one that opens the door to levels B2 to C2.' },
      { k: 'points', mark: 'dash', items: [
        { t: '*Le titre*, 3 to 8 words, optional', d: 'It announces the topic. A short one, often a question. Avoid a title that is too long.' },
        { t: '*Partie 1, la synthèse*, 40 to 60 words', d: 'It presents the two opinions, objectively. Introduce the topic, sum up document 1, then set document 2 against it with a linking word. Avoid giving your opinion, or copying sentences.' },
        { t: '*Partie 2, l’opinion*, 80 to 120 words', d: 'It takes a position, and convinces. State your position, develop two arguments with examples, conclude. Avoid repeating the documents without adding anything.' },
      ] },
      { k: 'note', text: 'Each part has its own number of words. Respect both.' },
    ],
  },
  {
    id: 't3m-parts', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't3m-parts', kind: 'sort', fr: true, en: true, title: 'Part 1 or Part 2?', how: 'Your opinion must never slip into the summary. Where does each sentence go?', trays: ['Part 1', 'Part 2'],
        cards: [
          { front: 'Selon Marc, cette mesure coûte trop cher.', back: 'la synthèse', tray: 0, why: '*Selon Marc*: the opinion is his, not yours.' },
          { front: 'Pour ma part, je partage cette inquiétude.', back: 'l’opinion', tray: 1, why: '*Pour ma part*: here you speak for yourself.' },
          { front: 'Le second texte défend l’idée contraire.', back: 'la synthèse', tray: 0, why: 'You report what the document says, and you take no side.' },
          { front: 'Par exemple, ma sœur a changé de travail.', back: 'l’opinion', tray: 1, why: 'An example from your own life supports your argument.' },
          { front: 'Ce sujet divise l’opinion.', back: 'la synthèse', tray: 0, why: 'A neutral sentence to introduce the topic.' },
          { front: 'Il faudrait donc aider les familles.', back: 'l’opinion', tray: 1, why: 'You suggest a solution: it is your opinion.' },
          { front: 'L’auteure déplore le manque de logements.', back: 'la synthèse', tray: 0, why: '*Déplorer* tells what the author feels, not what you feel.' },
          { front: 'En définitive, je reste favorable à ce projet.', back: 'l’opinion', tray: 1, why: 'Your conclusion: it says again where you stand.' },
        ],
      } },
    ],
  },
  {
    id: 't3m-sum', chapter, blocks: [
      { k: 'head', kicker: 'Part 1', text: 'Sum up without copying' },
      { k: 'points', mark: 'number', items: [
        { t: '**Find the topic** that both documents share.' },
        { t: '**Underline each author’s opinion**, for or against, and the main argument.' },
        { t: '**Say it in other words**: synonyms, a noun instead of a verb, another way to build the sentence.' },
        { t: '**Link the two positions** with a word of contrast: *en revanche, au contraire, tandis que*.' },
      ] },
    ],
  },
  {
    id: 't3m-words', chapter, blocks: [
      { k: 'head', text: 'The same idea, other words' },
      { k: 'versus', heads: ['In the document', 'In your summary'], inks: ['t2', 't1'], rows: [
        { a: ['Le télétravail permet de gagner beaucoup de temps.', 'Remote work saves a lot of time.'], b: ['Selon l’auteur, **travailler de chez soi fait économiser un temps précieux**.', 'According to the author, working from home saves precious time.'] },
        { a: ['Les enfants passent trop de temps sur les écrans.', 'Children spend too much time on screens.'], b: ['L’auteure déplore **l’usage excessif des écrans chez les jeunes**.', 'The author deplores young people’s excessive use of screens.'] },
        { a: ['Il faut interdire les voitures en ville.', 'Cars must be banned in cities.'], b: ['Le second document plaide pour **l’interdiction de la circulation automobile en centre-ville**.', 'The second document argues for banning car traffic from city centres.'] },
        { a: ['C’est trop cher pour les familles.', 'It is too expensive for families.'], b: ['Il souligne **le coût élevé de cette mesure pour les ménages**.', 'He stresses the high cost of this measure for households.'] },
      ] },
    ],
  },
  {
    id: 't3m-words-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't3m-words', kind: 'choose', title: 'Say it differently', how: 'Choose the sentence that could stand in your Part 1.',
        items: [
          { q: '*« Les loyers sont trop chers. »*', fr: true, options: [
            { text: 'L’auteur dit que les loyers sont trop chers.', why: 'Copied: only *l’auteur dit que* is yours.' },
            { text: 'L’auteur dénonce le prix excessif des logements.', ok: true, why: '*Cher* has become *prix excessif*, *loyers* has become *logements*, and *dénonce* says what he feels.' },
            { text: 'Les loyers sont trop chers, et je suis d’accord.', why: 'Copied, and with your opinion. It belongs in Part 2.' },
          ] },
          { q: '*« On apprend mieux quand on s’amuse. »*', fr: true, options: [
            { text: 'Selon l’auteure, le jeu favorise l’apprentissage.', ok: true, why: 'Two verbs have become two nouns: *le jeu*, *l’apprentissage*.' },
            { text: 'Selon l’auteure, il ne faut pas trop s’amuser.', why: 'She says the contrary.' },
            { text: 'Selon l’auteure, on apprend mieux quand on s’amuse.', why: 'Copied word for word.' },
          ] },
          { q: '*« Les petits commerces ferment les uns après les autres. »*', fr: true, options: [
            { text: 'Il se réjouit de la fermeture des petits commerces.', why: '*Se réjouir de*: to be glad about. He is not.' },
            { text: 'Il explique que les petits commerces ferment les uns après les autres.', why: 'Copied, except for *il explique que*.' },
            { text: 'Il déplore la disparition des commerces de proximité.', ok: true, why: '*Ferment* has become *la disparition*, and *déplore* gives his feeling.' },
          ] },
        ],
      } },
    ],
  },
  {
    id: 't3m-verbs', chapter, blocks: [
      { k: 'head', text: 'Better than *dit que*' },
      { k: 'p', text: 'A precise verb shows the author’s attitude. Learn two or three in each group.' },
      { k: 'points', mark: 'dash', items: [
        { t: 'Neutral', fr: [['affirmer que · déclarer que · expliquer que', 'to state · to declare · to explain'], ['estimer que · considérer que', 'to believe · to consider']] },
        { t: 'For', fr: [['défendre · soutenir · plaider pour', 'to defend · to support · to argue for'], ['se réjouir de · être favorable à', 'to welcome · to be in favour of']] },
        { t: 'Against', fr: [['dénoncer · critiquer · déplorer', 'to denounce · to criticise · to deplore'], ['regretter que + subjonctif', 'to regret that'], ['s’opposer à · mettre en garde contre', 'to be opposed to · to warn against']] },
        { t: 'To insist', fr: [['souligner que · insister sur', 'to point out · to insist on'], ['rappeler que · mettre l’accent sur', 'to recall · to emphasise']] },
      ] },
    ],
  },
  {
    id: 't3m-verbs-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't3m-verbs', kind: 'pick', same: true, enOptions: true, title: 'What does the author feel?', how: 'Look at the verb. It tells you.',
        cards: [
          { front: 'Il se réjouit de cette réforme.', why: '*Se réjouir de*: to be glad about.', ok: 1 },
          { front: 'Elle déplore le manque de moyens.', why: '*Déplorer*: to find something sad and bad.', ok: 2 },
          { front: 'Il estime que les prix vont monter.', why: '*Estimer que*: to believe. We do not know if he likes it.', ok: 0 },
          { front: 'Elle souligne que le temps presse.', why: '*Souligner*: to underline, with a pen or with words.', ok: 3 },
          { front: 'Il met en garde contre les écrans.', why: '*Mettre en garde contre*: to warn against.', ok: 2 },
          { front: 'Elle plaide pour des classes plus petites.', why: '*Plaider pour*: to argue for, like a lawyer.', ok: 1 },
          { front: 'Il déclare que la ville va changer.', why: '*Déclarer que*: he says it, and nothing more.', ok: 0 },
          { front: 'Elle rappelle que rien n’est gratuit.', why: '*Rappeler que*: she wants us not to forget it.', ok: 3 },
        ].map(c => ({ ...c, options: ['Neutral', 'For', 'Against', 'Insisting'] })),
      } },
    ],
  },
  {
    id: 't3m-part1', chapter, blocks: [
      { k: 'head', kicker: 'Part 1', text: 'Three templates to sum up' },
      { k: 'p', text: 'Choose one, learn it by heart, and fill in the boxes with the content of the documents. The words in ink are to be written as they are.' },
      { k: 'view', id: 'template', arg: 'A', data: template('A') },
    ],
  },
  { id: 't3m-b', chapter, blocks: [{ k: 'view', id: 'template', arg: 'B', data: template('B') }, { k: 'view', id: 'template', arg: 'C', data: template('C') }] },
  {
    id: 't3m-part2', chapter, blocks: [
      { k: 'head', kicker: 'Part 2', text: 'Your opinion, in four steps' },
      { k: 'points', mark: 'number', items: [
        { t: '**Your position**, in one clear sentence.', fr: [['Pour ma part, je rejoins l’avis de…', 'For my part, I share the view of…'], ['Personnellement, je suis convaincu(e) que…', 'Personally, I am convinced that…']] },
        { t: '**A first argument**: the idea, an explanation, an example.', fr: [['Tout d’abord, … En effet, … Par exemple, …', 'First of all, … Indeed, … For example, …']] },
        { t: '**A second argument, or a concession**: admit a point of the other side.', fr: [['De plus, … · Certes, …, mais…', 'What is more, … · Admittedly, …, but…'], ['Il est vrai que…, néanmoins…', 'It is true that…, nevertheless…']] },
        { t: '**The conclusion**: say your position again, and open up.', fr: [['En définitive, … · C’est pourquoi… · Il faudrait donc…', 'All in all, … · That is why… · We should therefore…']] },
      ] },
    ],
  },
  {
    id: 't3m-side', chapter, blocks: [
      { k: 'head', text: 'Choose your side' },
      { k: 'p', text: 'Nobody marks your opinion: only the way you defend it. Tip the scales, and take the template that goes with your position.' },
      { k: 'view', id: 'scales', data: SIDES },
    ],
  },
  templatePage('D'),
  templatePage('E'),
  templatePage('F'),
  {
    id: 't3m-mood', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't3m-mood', kind: 'type', title: 'After these words, the subjunctive', how: 'Bien que, à condition que, pourvu que, regretter que: they all want it.',
        items: [
          { q: 'Bien que la vie en ville ___ chère, j’y reste.', verb: 'être', answers: ['soit'], why: '*Bien que* + subjonctif: *soit*.' },
          { q: 'J’accepte, à condition que chacun ___ participer.', verb: 'pouvoir', answers: ['puisse'], why: '*Pouvoir*: *que chacun puisse*.' },
          { q: 'Il faut essayer, pourvu que les élèves ___ le choix.', verb: 'avoir', answers: ['aient'], why: '*Avoir*: *qu’ils aient*.' },
          { q: 'Elle regrette que les jeunes ne ___ plus le journal.', verb: 'lire', answers: ['lisent'], why: '*Lire*: *qu’ils lisent*, the same as the present.' },
          { q: 'Je suis pour, à condition que l’État ___ un effort.', verb: 'faire', answers: ['fasse'], why: '*Faire*: *qu’il fasse*.' },
          { q: 'Bien que cette solution ___ du temps, elle est juste.', verb: 'prendre', answers: ['prenne'], why: '*Prendre*: *qu’elle prenne*, with two *n*.' },
        ],
      } },
    ],
  },
  {
    id: 't3m-links', chapter, blocks: [
      { k: 'head', text: 'Linking words' },
      { k: 'p', text: 'Level B1 is enough. B2 and C1 score higher. Use at least six.' },
      { k: 'grid', cols: ['', 'Level B1', 'Levels B2 and C1'], widths: '5.7em 5.5em 1fr', inline: true, rows: LINKS.map(([fr, en, b1, b2]) => [[`**${fr}**`, en], b1, b2]) },
    ],
  },
  {
    id: 't3m-links-ex', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't3m-links', kind: 'pick', title: 'Which link?', how: 'Read both halves, then choose what joins them.',
        cards: [
          { front: 'Le train est plus lent. ___, il pollue beaucoup moins.', hint: 'The train is slower. On the other hand, it pollutes much less.', options: ['Par exemple', 'En revanche', 'C’est pourquoi'], ok: 1, why: 'A drawback, then an advantage: a contrast.' },
          { front: 'Les loyers ont doublé. ___ beaucoup de familles partent.', hint: 'Rents have doubled. That is why many families are leaving.', options: ['C’est pourquoi', 'Bien que', 'Au contraire'], ok: 0, why: 'The cause, then the consequence.' },
          { front: '___, la voiture est pratique, mais elle coûte cher.', hint: 'Admittedly, the car is practical, but it is expensive.', options: ['En effet', 'Puisque', 'Certes'], ok: 2, why: '*Certes… mais*: you admit a point, then you answer it.' },
          { front: 'Il faut protéger ces plages. ___, certaines ont déjà fermé.', hint: 'These beaches must be protected. Indeed, some have already closed.', options: ['En somme', 'En effet', 'Néanmoins'], ok: 1, why: '*En effet* brings the proof of what you have just said.' },
          { front: 'J’y suis favorable, ___ l’entrée soit gratuite.', hint: 'I am in favour of it, as long as entry is free.', options: ['pourvu que', 'puisque', 'alors que'], ok: 0, why: '*Pourvu que* + subjonctif: a condition. *Soit* is the clue.' },
          { front: '___, chaque ville doit trouver son équilibre.', hint: 'In short, every city must find its own balance.', options: ['D’où', 'Tandis que', 'En somme'], ok: 2, why: '*En somme* gathers everything you have said: a conclusion.' },
        ],
      } },
    ],
  },
  {
    id: 't3m-example', chapter, blocks: [
      { k: 'head', kicker: 'A complete example', text: 'The four-day week' },
      { k: 'text', look: 'prompt', paras: [[EXAMPLE.question]] },
      doc(0), doc(1),
    ],
  },
  {
    id: 't3m-model', chapter, blocks: [
      { k: 'text', look: 'model', label: 'The model answer', foot: `Part 1: ${EXAMPLE.words[0]} words, for 40 to 60. Part 2: ${EXAMPLE.words[1]} words, for 80 to 120`, paras: [[[`**${EXAMPLE.heading[0]}**`, EXAMPLE.heading[1]]], EXAMPLE.part1, EXAMPLE.part2] },
      { k: 'note', text: 'Part 1 stays neutral. Part 2 takes a position, concedes a point (certes… néanmoins…) and ends with a condition.' },
    ],
  },
  { id: 't3-0-who', chapter, blocks: [{ k: 'ex', ex: PRACTICE['t3-0'] as Exercise }] },
  {
    id: 't3m-gaps', chapter, blocks: [
      { k: 'ex', ex: { id: 't3-0-gaps', kind: 'fill', title: 'Rebuild the model', how: 'The linking words have fallen out. Choose a gap, then the word that goes in it.', items: [gapsOf([EXAMPLE.part1]), gapsOf([EXAMPLE.part2])] } },
    ],
  },
  {
    id: 't3m-traps', chapter, blocks: [
      { k: 'head', text: 'The seven traps' },
      { k: 'points', mark: 'cross', items: [
        { t: 'Giving your opinion in Part 1.' },
        { t: 'Copying whole sentences from the documents.' },
        { t: 'Forgetting one of the two documents.' },
        { t: 'Not respecting the two ranges: 40 to 60 words, then 80 to 120.' },
        { t: 'Giving arguments with no example.' },
        { t: 'Forgetting the conclusion of Part 2.' },
        { t: 'Writing as one speaks: *c’est pas, trop bien, genre*.' },
      ] },
    ],
  },
  {
    id: 't3m-register', chapter, blocks: [
      { k: 'ex', ex: {
        id: 't3m-register', kind: 'cross', title: 'Written French, please', how: 'One form is for the street, the other for the test. Cross out the first.',
        items: [
          '[Ce n’est pas|C’est pas|In writing, the *ne* comes back.] une bonne solution.',
          'Cette idée me semble [très intéressante|trop bien|*Trop bien* is what one says to a friend.].',
          'On achète [beaucoup d’objets|plein de trucs|*Plein de trucs*: a lot of stuff. Too familiar.] inutiles.',
          'Certaines villes ont changé, [par exemple|genre|*Genre*, like the English “like”, stays in conversation.] Gand ou Oslo.',
          'Les jeunes [ont besoin d’argent|ont besoin de fric|*Le fric* is slang for money.] pour étudier.',
          '[Je ne sais pas|Je sais pas|Keep the *ne*: *je ne sais pas*.] si cette mesure suffira.',
        ],
      } },
    ],
  },
  {
    id: 't3m-done', chapter, blocks: [
      { k: 'head', kicker: 'Before you turn the page', text: 'To remember' },
      { k: 'keep', items: [
        'Part 1: two opinions, and never yours.',
        'Do not copy. Change the words, then the sentence.',
        'Part 2: a position, two arguments, one example, a conclusion.',
        'Six different linking words at least.',
      ] },
      { k: 'done', chapter },
    ],
  },
];
