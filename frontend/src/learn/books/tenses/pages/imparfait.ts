// Hour IV: the imparfait, and the two past tenses together.
import type { Sheet } from '../../inside/types';
import { STREET } from './scenes';

const chapter = 'imparfait';

export const IMPARFAIT: Sheet[] = [
  { id: 'imparfait', chapter, opens: true, full: true, plate: { line: 'Il neigeait sur la rue des Granges.', en: 'Nothing happens, and you can see everything.' }, blocks: [] },
  {
    id: 'imparfait-story', chapter, blocks: [
      { k: 'head', kicker: 'The story', text: 'La même nuit' },
      { k: 'story', text: [
        '« C’{était|être|to be} un soir d’hiver. Il {neigeait|neiger|to snow} sur la rue des Granges. La boutique {était|être|to be} sombre ; une seule lampe {brillait|briller|to shine} sur l’établi, et quarante horloges {battaient|battre|to beat; for a clock, to tick} ensemble.',
        'J’{avais|avoir|to have; for an age, to be} vingt-quatre ans. J’{étais|être|to be} fatigué, je {pensais|penser|to think} à mon lit. La femme {portait|porter|to wear} un manteau bleu. Elle {avait|avoir|to have} de la neige dans les cheveux et elle ne {disait|dire|to say} rien. »',
      ] },
      { k: 'p', text: 'It is the same night as before. But this time no one knocks, no one comes in. Émile is painting the room.' },
      { k: 'english', text: '“It was a winter evening. It was snowing on the rue des Granges. The shop was dark; a single lamp shone on the workbench, and forty clocks were ticking together. I was twenty-four. I was tired, I was thinking of my bed. The woman was wearing a blue coat. She had snow in her hair and she was saying nothing.”' },
    ],
  },
  {
    id: 'imparfait-built', chapter, opens: true, blocks: [
      { k: 'head', text: 'The easiest tense to build' },
      { k: 'p', text: 'Take the present with *nous*. Drop *-ons*. Add the endings. It works for every verb but one.' },
      { k: 'table', ink: 'past', cols: ['', 'nous ouvrons', 'nous prenons', 'nous finissons'], rows: [
        ['je, j’', 'ouvr|ais', 'pren|ais', 'finiss|ais'],
        ['tu', 'ouvr|ais', 'pren|ais', 'finiss|ais'],
        ['il, elle, on', 'ouvr|ait', 'pren|ait', 'finiss|ait'],
        ['nous', 'ouvr|ions', 'pren|ions', 'finiss|ions'],
        ['vous', 'ouvr|iez', 'pren|iez', 'finiss|iez'],
        ['ils, elles', 'ouvr|aient', 'pren|aient', 'finiss|aient'],
      ] },
      { k: 'p', text: 'The one that refuses is *être*. Its present is *nous sommes*, so it borrows another start, *ét-*:' },
      { k: 'lines', ink: 'past', rows: [
        ['j’**étais**, tu **étais**, il **était**', 'I was, you were, he was'],
        ['nous **étions**, vous **étiez**, ils **étaient**', 'we were, you were, they were'],
      ] },
      { k: 'note', text: 'Keep the sound: nous mangeons, je mangeais; nous commençons, je commençais. But nous mangions, nous commencions.' },
    ],
  },
  {
    id: 'imparfait-uses', chapter, blocks: [
      { k: 'head', text: 'Three jobs' },
      { k: 'lines', ink: 'past', label: 'It paints the scenery', rows: [
        ['Il **faisait** nuit, les rues **étaient** vides.', 'It was dark, the streets were empty.'],
        ['Elle **avait** les yeux gris.', 'She had grey eyes.'],
      ] },
      { k: 'lines', ink: 'past', label: 'It says what you used to do', rows: [
        ['Le dimanche, on **mangeait** chez ma grand-mère.', 'On Sundays, we ate at my grandmother’s.'],
        ['Avant, je **fumais**.', 'I used to smoke.'],
      ] },
      { k: 'lines', ink: 'past', label: 'It shows what was going on', rows: [
        ['Je **dormais** quand le téléphone a sonné.', 'I was sleeping when the phone rang.'],
        ['Ils **parlaient** encore à deux heures du matin.', 'They were still talking at two in the morning.'],
      ] },
      { k: 'p', text: 'English often hides it: “we ate” can be one lunch, *on a mangé*, or every Sunday of your childhood, *on mangeait*. French always shows the difference.' },
      { k: 'note', text: 'Was doing, used to do, would do every summer: three English costumes, one imparfait.' },
    ],
  },
  {
    id: 'imparfait-street', chapter, opens: true, blocks: [
      { k: 'head', kicker: 'The two together', text: 'Paint it, then make it move' },
      { k: 'p', text: 'Touch the sentences. The imparfait **goes on**. The passé composé **happens**, once.' },
      { k: 'view', id: 'street', data: STREET },
    ],
  },
  {
    id: 'imparfait-twice', chapter, blocks: [
      { k: 'head', text: 'The same verb, twice' },
      { k: 'p', text: 'Change the tense and you change the story.' },
      { k: 'versus', heads: ['Imparfait', 'Passé composé'], inks: ['past', 'past'], rows: [
        { a: ['Quand je suis entré, ils **riaient**.', 'They were already laughing.'], b: ['Quand je suis entré, ils **ont ri**.', 'They laughed because of me.'] },
        { a: ['Je **savais** la vérité.', 'I knew the truth.'], b: ['J’**ai su** la vérité hier.', 'I found out the truth yesterday.'] },
        { a: ['Elle **avait** peur du noir.', 'She was afraid of the dark.'], b: ['Soudain, elle **a eu** peur.', 'Suddenly she got scared.'] },
        { a: ['Il **pouvait** partir.', 'He was free to leave.'], b: ['Il **a pu** partir.', 'He managed to leave.'] },
        { a: ['Il **pleuvait** ce matin-là.', 'It was raining that morning.'], b: ['Il **a plu** pendant trois jours.', 'It rained for three days, then it stopped.'] },
      ] },
      { k: 'note', text: 'The first pair can save your evening. Were they laughing before you came in, or at your hat?' },
    ],
  },
  {
    id: 'imparfait-question', chapter, opens: true, blocks: [
      { k: 'head', text: 'Two questions, no list to learn' },
      { k: 'p', text: 'When you hesitate, ask the sentence a question.' },
      { k: 'lines', ink: 'past', label: '“And then, what happened?” Passé composé', rows: [
        ['Elle **a pris** son manteau et elle **est sortie**.', 'She took her coat and went out.'],
      ] },
      { k: 'lines', ink: 'past', label: '“What was it like?” Imparfait', rows: [
        ['Dehors, il **faisait** froid et la ville **dormait**.', 'Outside it was cold and the town was asleep.'],
      ] },
      { k: 'p', text: 'Length has nothing to do with it. Thirty years can be one event, if you close the box:' },
      { k: 'lines', ink: 'past', rows: [
        ['J’**ai habité** à Lyon pendant trente ans.', 'I lived in Lyon for thirty years. (It is over.)'],
        ['J’**habitais** à Lyon quand je l’**ai rencontrée**.', 'I was living in Lyon when I met her.'],
      ] },
      { k: 'note', text: 'Pendant closes the box, so: passé composé. Tous les jours, d’habitude, à cette époque leave it open, so: imparfait.' },
    ],
  },
  {
    id: 'imparfait-ex-type', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'imparfait-type', kind: 'type', title: 'When Émile was small',
        how: 'Write the verb in the imparfait.',
        items: [
          { q: 'Quand j’___ petit, j’habitais à la campagne.', verb: 'être', answers: ['étais'], why: '*Être* is the only one that breaks the rule: *ét-*, then *-ais*.' },
          { q: 'Nous ___ le train tous les matins.', verb: 'prendre', answers: ['prenions'], why: '*Nous prenons*, so *pren-*, then *-ions*.' },
          { q: 'Mon père ___ un chapeau noir.', verb: 'porter', answers: ['portait'], why: '*Nous portons*, so *port-*, then *-ait*.' },
          { q: 'Et vous, vous ___ du sport ?', verb: 'faire', answers: ['faisiez'], why: '*Nous faisons*, so *fais-*, then *-iez*.' },
          { q: 'Les enfants ___ dans la neige.', verb: 'jouer', answers: ['jouaient'], why: 'With *ils* and *elles*: *-aient*. It sounds exactly like *-ait*.' },
          { q: 'Je ___ toujours trop vite.', verb: 'manger', answers: ['mangeais'], why: '*Nous mangeons* keeps its *e* before *a* and *o*: *je mangeais*.' },
        ],
      } },
    ],
  },
  {
    id: 'imparfait-ex-sort', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'imparfait-sort', kind: 'sort', title: 'Eight cards',
        how: 'Which tense does French need for the words in bold?',
        trays: ['Imparfait', 'Passé composé'],
        cards: [
          { front: '**It was raining.**', back: 'Il **pleuvait**.', tray: 0, why: 'What was it like outside? Scenery: imparfait.' },
          { front: '**The phone rang.**', back: 'Le téléphone **a sonné**.', tray: 1, why: 'And then? It rang. An event: passé composé.' },
          { front: 'Every Sunday, **we ate** at my grandmother’s.', back: 'Tous les dimanches, on **mangeait** chez ma grand-mère.', tray: 0, why: '“We ate” looks like one event, but *every Sunday* makes it a habit: imparfait.' },
          { front: '**She was twenty.**', back: 'Elle **avait** vingt ans.', tray: 0, why: 'An age is part of the portrait: imparfait, and with *avoir*.' },
          { front: '**I lived** in Lyon for three years, then I moved.', back: 'J’**ai habité** à Lyon pendant trois ans, puis j’ai déménagé.', tray: 1, why: 'Three years, but closed: *pendant trois ans*. The box is shut, so passé composé.' },
          { front: '**He opened** the door and **went out**.', back: 'Il **a ouvert** la porte et il **est sorti**.', tray: 1, why: 'Two events, one after the other. You could number them.' },
          { front: '**They were watching** a film when you called.', back: 'Ils **regardaient** un film quand tu as appelé.', tray: 0, why: 'It was going on when something else happened: imparfait. The call itself is *tu as appelé*.' },
          { front: 'Suddenly, **I was afraid**.', back: 'Soudain, j’**ai eu** peur.', tray: 1, why: 'Do not trust “was”. *Suddenly* makes the fear begin: it is an event.' },
        ],
      } },
    ],
  },
  {
    id: 'imparfait-ex-cross', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'imparfait-cross', kind: 'cross', story: true, title: 'The whole night',
        how: 'Touch the wrong form to cross it out.',
        items: [
          'Il [neigeait|a neigé|The scenery: it was snowing before, during and after.] et la rue [était|a été|A description of the street. Nothing happens to it.] vide. Émile [rangeait|a rangé|He was in the middle of it when the knock came.] ses outils quand on [a frappé|frappait|This is what interrupts him: an event.] à la porte. Il [a ouvert|ouvrait|And then? He opened. The next link in the chain.].',
          'Une femme [attendait|a attendu|She was already there, waiting, when the door opened.] sur le trottoir. Elle [avait|a eu|Part of the portrait: she was holding a watch. *Elle a eu* would mean she got one.] une montre à la main. Elle [a dit|disait|One sentence, said once: an event.] : « Ma montre [s’est arrêtée|s’arrêtait|It stopped, once, this morning.] ce matin. »',
        ],
      } },
    ],
  },
  {
    id: 'imparfait-minute', chapter, opens: true, blocks: [
      { k: 'head', text: 'La minute' },
      { k: 'story', text: [
        '« La femme {s’appelait|s’appeler|to be called} Jeanne. Elle {est revenue|revenir|to come back} le lendemain, puis tous les jours. Nous {nous sommes mariés|se marier|to get married} au printemps. C’{était|être|to be} ta grand-mère, Léna.',
        'On m’{a demandé|demander|to ask} cent fois de réparer la pendule. Je n’{ai jamais voulu|vouloir|to want}. Elle {marchait|marcher|to walk; for a machine, to work} très bien, tu sais : il {suffisait|suffire|to be enough} de la remonter. Mais elle {montrait|montrer|to show} l’heure où Jeanne {est entrée|entrer|to come in}, et je ne {voulais|vouloir|to want} pas perdre cette minute. »',
      ] },
      { k: 'p', text: '*Je n’ai jamais voulu*: each time they asked, I said no. *Je ne voulais pas*: that is how I felt, all those years.' },
      { k: 'english', text: '“The woman’s name was Jeanne. She came back the next day, then every day. We got married in the spring. She was your grandmother, Léna. People asked me a hundred times to repair the clock. I never would. It worked very well, you know: it only needed winding. But it showed the minute when Jeanne came in, and I did not want to lose it.”' },
    ],
  },
  {
    id: 'imparfait-keep', chapter, blocks: [
      { k: 'head', kicker: 'Keep this page', text: 'The two pasts, in four lines' },
      { k: 'keep', items: [
        'Imparfait: the *nous* form of the present, without *-ons*, plus *-ais, -ais, -ait, -ions, -iez, -aient*.',
        '“What was it like?” Imparfait. “And then?” Passé composé.',
        'A habit is an imparfait, even when English says “we ate”.',
        'A closed length of time, with *pendant*, is a passé composé, even if it lasted thirty years.',
      ] },
      { k: 'done', chapter },
      { k: 'note', sign: true, text: '« Assez parlé d’hier. Maintenant, c’est ton tour. » (Enough about yesterday. Now it is your turn.)' },
    ],
  },
];
