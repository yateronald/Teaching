// Hour VI: the passé simple, to be read rather than spoken.
import type { Sheet } from '../../inside/types';
import { OLD_PAGE } from './scenes';

const chapter = 'passe-simple';

export const PASSE_SIMPLE: Sheet[] = [
  { id: 'passe-simple', chapter, opens: true, full: true, plate: { line: 'Il prit sa plume et écrivit.', en: 'You will read it in every novel. You will hardly ever say it.' }, blocks: [] },
  {
    id: 'passe-simple-story', chapter, blocks: [
      { k: 'head', kicker: 'The story', text: 'Le vieux livre' },
      { k: 'story', text: [
        'Il y avait à Besançon un horloger qui aimait les mots plus que les chiffres. Un soir, il {prit|prendre|to take} une pendule, {effaça|effacer|to rub out} les douze chiffres du cadran et {écrivit|écrire|to write} à leur place les noms des douze temps.',
        'Ses voisins {rirent|rire|to laugh}, mais une petite fille {s’approcha|s’approcher|to come closer} et {demanda|demander|to ask} : « Quelle heure est-il, monsieur Vasseur ? »',
        'L’horloger {répondit|répondre|to answer} : « C’est l’heure du présent, ma petite, la seule qui soit toujours juste. »',
      ] },
      { k: 'p', text: 'It is the passé composé in its Sunday clothes.' },
      { k: 'english', text: 'There was in Besançon a clockmaker who loved words more than figures. One evening he took a clock, rubbed out the twelve figures on its dial and wrote in their place the names of the twelve tenses. His neighbours laughed, but a little girl came closer and asked, “What time is it, Mr Vasseur?” The clockmaker answered, “It is the hour of the present, my child, the only one that is always right.”' },
    ],
  },
  {
    id: 'passe-simple-when', chapter, opens: true, blocks: [
      { k: 'head', text: 'A tense for the eyes' },
      { k: 'p', text: 'Nobody says *il prit* at breakfast. But novels, tales and history books use it for events, exactly where you would say a passé composé. You need to recognise it, not to speak it.' },
      { k: 'versus', heads: ['In a book', 'Said aloud'], inks: ['past', 'past'], rows: [
        { a: ['Elle **entra** et **s’assit**.', 'She came in and sat down.'], b: ['Elle **est entrée** et elle **s’est assise**.', 'She came in and sat down.'] },
        { a: ['Louis XV **fut** roi à cinq ans.', 'Louis XV became king at five.'], b: ['Louis XV **a été** roi à cinq ans.', 'Louis XV became king at five.'] },
        { a: ['Napoléon **naquit** en Corse.', 'Napoleon was born in Corsica.'], b: ['Napoléon **est né** en Corse.', 'Napoleon was born in Corsica.'] },
      ] },
      { k: 'p', text: 'The imparfait does not change its clothes. It paints the scenery in books too: *Il neigeait. Un homme entra.*' },
      { k: 'note', text: '« Ils vécurent heureux et eurent beaucoup d’enfants. » French fairy tales end like this. Children of four understand it very well.' },
    ],
  },
  {
    id: 'passe-simple-built', chapter, blocks: [
      { k: 'head', text: 'Three sets of endings, and a small one' },
      { k: 'table', ink: 'past', cols: ['', 'parler', 'finir', 'vouloir'], rows: [
        ['je', 'parl|ai', 'fin|is', 'voul|us'],
        ['tu', 'parl|as', 'fin|is', 'voul|us'],
        ['il, elle, on', 'parl|a', 'fin|it', 'voul|ut'],
        ['nous', 'parl|âmes', 'fin|îmes', 'voul|ûmes'],
        ['vous', 'parl|âtes', 'fin|îtes', 'voul|ûtes'],
        ['ils, elles', 'parl|èrent', 'fin|irent', 'voul|urent'],
      ] },
      { k: 'p', text: 'In a real book you will meet two lines of this table above all: *il, elle* and *ils, elles*. So look for these endings:' },
      { k: 'table', ink: 'past', cols: ['', 'one', 'several'], rows: [
        ['all the -er verbs', 'il entr|a', 'ils entr|èrent'],
        ['finir, prendre, voir', 'il pr|it', 'ils pr|irent'],
        ['vouloir, lire, boire', 'il l|ut', 'ils l|urent'],
        ['venir, tenir', 'il v|int', 'ils v|inrent'],
      ] },
      { k: 'note', text: 'Two letters make the difference: il entrait, he was coming in; il entra, he came in.' },
    ],
  },
  {
    id: 'passe-simple-short', chapter, opens: true, blocks: [
      { k: 'head', text: 'Short and strange' },
      { k: 'p', text: 'The verbs one uses most are the most worn. Learn these by sight, two by two.' },
      { k: 'table', ink: 'past', cols: ['', '', '', ''], rows: [
        ['être', 'il |fut', 'avoir', 'il |eut'],
        ['faire', 'il |fit', 'voir', 'il |vit'],
        ['prendre', 'il |prit', 'mettre', 'il |mit'],
        ['dire', 'il |dit', 'écrire', 'il |écrivit'],
        ['pouvoir', 'il |put', 'savoir', 'il |sut'],
        ['devoir', 'il |dut', 'vouloir', 'il |voulut'],
        ['lire', 'il |lut', 'croire', 'il |crut'],
        ['venir', 'il |vint', 'tenir', 'il |tint'],
        ['naître', 'il |naquit', 'mourir', 'il |mourut'],
      ] },
      { k: 'p', text: 'Many look like the participle you already know: *pris, il prit*; *lu, il lut*; *voulu, il voulut*.' },
      { k: 'note', text: 'A trap: il vit is “he saw”, from voir, but also “he lives”, from vivre. The page tells you which. And il dit, il finit are the same in the present.' },
    ],
  },
  {
    id: 'passe-simple-page', chapter, blocks: [
      { k: 'head', text: 'The same page, twice' },
      { k: 'p', text: 'Another page of the old book. Touch a verb: it changes into what you would say aloud.' },
      { k: 'view', id: 'old-page', data: OLD_PAGE },
      { k: 'english', text: 'The next winter, a woman came into the shop. She saw the clock, read the twelve names and wanted to buy it. The clockmaker refused. She came back the next day, then every day. They got married in the spring.' },
      { k: 'note', text: 'A woman, a clock, the next day, then every day. Stories like to happen twice.' },
    ],
  },
  {
    id: 'passe-simple-ex-match', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'passe-simple-match', kind: 'match', title: 'Who is hiding?',
        how: 'Touch a form, then the verb it comes from.', start: 'Start with a form on the left, then its verb on the right.',
        pairs: [
          { left: 'il fut', right: 'être', why: '*Être* gives *il fut, ils furent*: “he was, they were”.' },
          { left: 'il fit', right: 'faire', why: '*Faire* gives *il fit, ils firent*. One letter away from *il fut*.' },
          { left: 'il eut', right: 'avoir', why: '*Avoir* gives *il eut, ils eurent*. It is said with one sound, like the *u* of *tu*.' },
          { left: 'il vint', right: 'venir', why: '*Venir* gives *il vint, ils vinrent*; so does *revenir, il revint*.' },
          { left: 'il vécut', right: 'vivre', why: '*Vivre* gives *il vécut*, like its participle, *vécu*.' },
          { left: 'il dut', right: 'devoir', why: '*Devoir* gives *il dut*, “he had to”, like its participle, *dû*.' },
          { left: 'il sut', right: 'savoir', why: '*Savoir* gives *il sut*, like its participle, *su*. It often means “he found out”.' },
        ],
      } },
    ],
  },
  {
    id: 'passe-simple-ex-type', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'passe-simple-type', kind: 'type', title: 'Say it aloud',
        how: 'Put the verb in the passé composé.',
        items: [
          { q: 'Elle ouvrit la lettre. → Elle ___ la lettre.', verb: 'ouvrir', answers: ['a ouvert'], why: '*Ouvrit* comes from *ouvrir*: *elle a ouvert*.' },
          { q: 'Ils partirent tôt. → Ils ___ tôt.', verb: 'partir', answers: ['sont partis'], why: '*Partir* takes *être*, and *ils* asks for an *-s*: *ils sont partis*.' },
          { q: 'Elle naquit à Dole. → Elle ___ à Dole.', verb: 'naître', answers: ['est née'], why: '*Naître* takes *être*: *elle est née*, with an *-e*.' },
          { q: 'Nous eûmes peur. → Nous ___ peur.', verb: 'avoir', answers: ['avons eu'], why: '*Eûmes* is *avoir* with *nous*: *nous avons eu*.' },
          { q: 'Ils burent un café. → Ils ___ un café.', verb: 'boire', answers: ['ont bu'], why: '*Burent* comes from *boire*: *ils ont bu*.' },
        ],
      } },
    ],
  },
  {
    id: 'passe-simple-hugo', chapter, opens: true, blocks: [
      { k: 'head', kicker: 'In a history book', text: 'Né à quelques rues d’ici' },
      { k: 'story', text: [
        'Victor Hugo {naquit|naître|to be born} à Besançon le 26 février 1802. Il {quitta|quitter|to leave} la ville avant de savoir marcher. En 1831, il {publia|publier|to publish} *Notre-Dame de Paris* : il n’avait pas trente ans.',
        'En 1851, il {dut|devoir|to have to} fuir la France et {vécut|vivre|to live} dix-neuf ans en exil. C’est là qu’il {finit|finir|to finish} *Les Misérables*. Il {revint|revenir|to come back} à Paris en 1870.',
        'Il {mourut|mourir|to die} le 22 mai 1885. Près de deux millions de personnes {suivirent|suivre|to follow} son cercueil.',
      ] },
      { k: 'p', text: 'Notice the only imparfait: *il n’avait pas trente ans*. An age is scenery.' },
      { k: 'english', text: 'Victor Hugo was born in Besançon on 26 February 1802. He left the town before he could walk. In 1831 he published Notre-Dame de Paris: he was not yet thirty. In 1851 he had to flee France, and he lived nineteen years in exile. It was there that he finished Les Misérables. He came back to Paris in 1870. He died on 22 May 1885. Nearly two million people followed his coffin.' },
    ],
  },
  {
    id: 'passe-simple-ex-choose', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'passe-simple-choose', kind: 'choose', title: 'What does the page say?',
        how: 'Choose the right translation.',
        items: [
          { q: '*Elle ne put répondre.*', options: [
            { text: 'She could not answer.', ok: true, why: '*Put* is *pouvoir*. In books, this verb can do without *pas*: *elle ne put*.' },
            { text: 'She did not put down the answer.', why: 'A false friend: *put* has nothing to do with the English word. It is *pouvoir*.' },
          ] },
          { q: '*Ce fut une longue nuit.*', options: [
            { text: 'It will be a long night.', why: '*Fut* is *être* in the passé simple. The future is *ce sera*.' },
            { text: 'It was a long night.', ok: true, why: '*Fut*: *être*, in the passé simple. You would say *Ça a été une longue nuit*.' },
          ] },
          { q: '*Quand il la vit, il s’arrêta.*', options: [
            { text: 'When he saw her, he stopped.', ok: true, why: '*Vit* is *voir* here: *la* is her, and *s’arrêta* is a passé simple too.' },
            { text: 'When he lives there, he stops.', why: '*Vit* can be *vivre* in the present. But *la* is not “there”, it is “her”, and *s’arrêta* is in the past.' },
          ] },
          { q: '*Ils durent partir sans elle.*', options: [
            { text: 'They had to leave without her.', ok: true, why: '*Durent* is *devoir* in the passé simple: *ils ont dû partir*.' },
            { text: 'They last until she leaves.', why: '*Ils durent* can be *durer*, to last. But here an infinitive follows, *partir*: it is *devoir*.' },
          ] },
          { q: '*Elle vint, elle but, elle repartit.*', options: [
            { text: 'She came, but she left again.', why: '*But* is no English word here: it is *boire*. She drank.' },
            { text: 'She came, drank and left again.', ok: true, why: '*Venir, boire, repartir*: three facts, three short verbs.' },
          ] },
        ],
      } },
    ],
  },
  {
    id: 'passe-simple-ex-cross', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'passe-simple-cross', kind: 'cross', story: true, title: 'The king who could not wait',
        how: 'Scenery or event? Touch the wrong form to cross it out.',
        items: [
          'Il [était|fut|*Il était une fois*, “once upon a time”: the classic opening of a French tale, always in the imparfait.] une fois un roi qui [détestait|détesta|What he was like, every day: scenery, so imparfait.] attendre. Un matin, il [appela|appelait|*Un matin*: the first event of the tale.] son horloger et lui [ordonna|ordonnait|And then? The next event.] d’avancer toutes les horloges du palais.',
          'L’horloger obéit. Soudain, à trois heures de l’après-midi, minuit [sonna|sonnait|*Soudain*, suddenly: it struck, once. An event.], et tout le monde se coucha. Le roi [ouvrit|ouvrait|One gesture: an event.] la fenêtre : le soleil [brillait|brilla|It was shining before he opened, and it went on: scenery.] encore. Il [comprit|comprenait|It came to him all at once: an event.] enfin, et il se mit à rire.',
        ],
      } },
    ],
  },
  {
    id: 'passe-simple-keep', chapter, blocks: [
      { k: 'head', kicker: 'Keep this page', text: 'The passé simple, in four lines' },
      { k: 'keep', items: [
        'It is the passé composé of books: one event, then another.',
        'You know it by its endings: *-a, -it, -ut, -int* for one; *-èrent, -irent, -urent, -inrent* for several.',
        'The imparfait keeps its job beside it: *Il neigeait. Un homme entra.*',
        'Read *il prit*. Say *il a pris*.',
      ] },
      { k: 'done', chapter },
      { k: 'note', sign: true, text: '« Tu as vu le nom de l’horloger ? Continue, il reste une page. » (Did you see the clockmaker’s name? Go on, there is one page left.)' },
    ],
  },
];
