// Hour V: the plus-que-parfait.
import type { Sheet } from '../../inside/types';
import { PLATFORM } from './scenes';

const chapter = 'plus-que-parfait';

export const PLUS_QUE_PARFAIT: Sheet[] = [
  { id: 'plus-que-parfait', chapter, opens: true, full: true, plate: { line: 'Le dernier train était parti.', en: 'Already over when the story begins.' }, blocks: [] },
  {
    id: 'plus-que-parfait-story', chapter, blocks: [
      { k: 'head', kicker: 'The story', text: 'Avant minuit moins dix' },
      { k: 'story', text: [
        '« Ce soir-là, j’{avais remonté|remonter|to wind up (a clock)} toutes les horloges, sauf une : j’{avais oublié|oublier|to forget} la grande pendule. Voilà pourquoi elle s’est arrêtée.',
        'Jeanne, elle, n’avait plus l’heure : sa montre {s’était arrêtée|s’arrêter|to stop} le matin même. À la gare, le dernier train {était déjà parti|partir|to leave}. Quand j’ai ouvert ma porte, elle {avait marché|marcher|to walk} longtemps dans la neige. Elle {avait frappé|frapper|to knock} à deux autres portes, mais personne n’{avait répondu|répondre|to answer}. Et puis elle {avait vu|voir|to see} ma lampe. »',
      ] },
      { k: 'p', text: 'All this comes before the knock at the door.' },
      { k: 'english', text: '“That evening, I had wound all the clocks but one: I had forgotten the tall clock. That is why it stopped. Jeanne did not know the time any more: her watch had stopped that very morning. At the station, the last train had already left. When I opened my door, she had walked a long way in the snow. She had knocked at two other doors, but no one had answered. And then she had seen my lamp.”' },
    ],
  },
  {
    id: 'plus-que-parfait-built', chapter, opens: true, blocks: [
      { k: 'head', text: 'The same two pieces, one step back' },
      { k: 'p', text: 'You know the passé composé: a helper and a participle. Put the helper in the imparfait, and you have the plus-que-parfait.' },
      { k: 'table', ink: 'past', cols: ['', 'fermer', 'partir'], rows: [
        ['je, j’', '|avais| fermé', '|étais| parti(e)'],
        ['tu', '|avais| fermé', '|étais| parti(e)'],
        ['il, elle, on', '|avait| fermé', '|était| parti(e)'],
        ['nous', '|avions| fermé', '|étions| parti(e)s'],
        ['vous', '|aviez| fermé', '|étiez| parti(e)(s)'],
        ['ils, elles', '|avaient| fermé', '|étaient| parti(e)s'],
      ] },
      { k: 'p', text: 'Everything from hour III still holds: the same verbs take *être*, the participle agrees in the same way, and *ne… pas* goes around the helper.' },
      { k: 'lines', ink: 'past', rows: [
        ['Je **n’avais pas fermé** la porte.', 'I had not closed the door.'],
        ['Elle **s’était perdue**.', 'She had got lost.'],
      ] },
    ],
  },
  {
    id: 'plus-que-parfait-train', chapter, blocks: [
      { k: 'head', text: 'What did Jeanne see?' },
      { k: 'p', text: '*Quand Jeanne est arrivée à la gare…* Change the second verb, and look at the platform.' },
      { k: 'view', id: 'platform', arg: 'jeanne', data: PLATFORM.jeanne },
      { k: 'note', text: '« Quand je suis arrivé, elle est partie. » If you say this, you are probably the reason. « Elle était partie » : you missed her.' },
    ],
  },
  {
    id: 'plus-que-parfait-uses', chapter, opens: true, blocks: [
      { k: 'head', text: 'Three jobs' },
      { k: 'lines', ink: 'past', label: 'It says what came before', rows: [
        ['Le sol était blanc : il **avait neigé** toute la nuit.', 'The ground was white: it had snowed all night.'],
        ['Je n’**avais** jamais **vu** la mer.', 'I had never seen the sea.'],
      ] },
      { k: 'lines', ink: 'past', label: 'It reports what someone said', rows: [
        ['« J’**ai raté** le train. »', '“I have missed the train.”'],
        ['Elle a dit qu’elle **avait raté** le train.', 'She said she had missed the train.'],
      ] },
      { k: 'lines', ink: 'past', label: 'With si, it regrets', rows: [
        ['Si j’**avais su** !', 'If only I had known!'],
        ['Si seulement tu m’**avais écouté** !', 'If only you had listened to me!'],
      ] },
      { k: 'note', text: 'Si j’avais su: you say it with a sigh, looking at the ceiling. It works for everything.' },
    ],
  },
  {
    id: 'plus-que-parfait-hidden', chapter, blocks: [
      { k: 'head', text: 'When English does not tell you' },
      { k: 'p', text: '“I lost the key he **gave** me.” In English, both verbs can look the same. French likes to put them in order: he gave it first.' },
      { k: 'lines', ink: 'past', rows: [
        ['J’ai perdu la clé qu’il m’**avait donnée**.', 'I lost the key he gave me.'],
        ['Elle portait le manteau que sa mère **avait fait**.', 'She was wearing the coat her mother made.'],
      ] },
      { k: 'p', text: '*Donnée* takes an *-e* because its object, *la clé*, comes before the verb. With *avoir*, that is the only case.' },
      { k: 'p', text: 'But do not step back without a reason. When facts follow each other in order, stay in the passé composé.' },
      { k: 'lines', ink: 'past', rows: [
        ['Elle **est entrée**, elle **a posé** sa montre et elle **a souri**.', 'She came in, put down her watch and smiled.'],
      ] },
      { k: 'note', text: 'Too many plus-que-parfaits, and the story walks backwards.' },
    ],
  },
  {
    id: 'plus-que-parfait-ex-type', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'plus-que-parfait-type', kind: 'type', title: 'It was already done',
        how: 'Plus-que-parfait: write all the words.',
        items: [
          { q: 'Il faisait froid : Tom ___ la fenêtre.', verb: 'ouvrir', answers: ['avait ouvert'], why: 'The helper in the imparfait, *avait*, then *ouvert*. He opened it before, and now it is cold.' },
          { q: 'J’___ mes clés ici.', verb: 'laisser', answers: ['avais laissé'], why: '*Laisser* takes *avoir*: *j’avais laissé*.' },
          { q: 'À minuit, ils ___.', verb: 'partir', answers: ['étaient partis'], why: '*Partir* takes *être*, and *ils* asks for an *-s*: *ils étaient partis*.' },
          { q: 'Vous ___ ce livre avant de voir le film ?', verb: 'lire', answers: ['aviez lu'], why: '*Lire, lu*, with *avoir*: *vous aviez lu*.' },
          { q: 'Léna est arrivée tard : elle ___ à dix heures.', verb: 'se lever', answers: ["s'était levée"], why: 'The *se* verbs take *être*: *elle s’était levée*, with an *-e* for Léna.' },
          { q: 'Nous ___ la bonne adresse.', verb: 'ne pas noter', answers: ["n'avions pas noté"], why: '*Ne* and *pas* hold the helper: *n’avions pas*. The participle comes after.' },
        ],
      } },
    ],
  },
  {
    id: 'plus-que-parfait-ex-match', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'plus-que-parfait-match', kind: 'match', wide: true, title: 'Because of before',
        how: 'Touch an effect, then its cause.', start: 'Start with a sentence on the left, then its reason on the right.',
        pairs: [
          { left: 'Le sol était blanc.', right: 'Il avait neigé.', why: 'First the snow, then the white ground.' },
          { left: 'Elle avait faim.', right: 'Elle n’avait pas mangé.', why: '*Elle avait faim* is an imparfait: how she felt. *Elle n’avait pas mangé* says why.' },
          { left: 'Il était en retard.', right: 'Il avait raté le bus.', why: 'He missed the bus first. That is why he was late.' },
          { left: 'La porte était ouverte.', right: 'On avait oublié de la fermer.', why: 'Somebody forgot, and then the door was open. *La* is the door.' },
          { left: 'Nous étions fatigués.', right: 'Nous avions trop marché.', why: 'First the long walk, then the tired legs.' },
          { left: 'Les enfants riaient.', right: 'Tom était tombé dans la neige.', why: '*Tomber* takes *être*: *il était tombé*. He fell, and then they laughed.' },
        ],
      } },
    ],
  },
  {
    id: 'plus-que-parfait-ex-cross', chapter, opens: true, blocks: [
      { k: 'ex', ex: {
        id: 'plus-que-parfait-cross', kind: 'cross', story: true, title: 'Tom’s bad morning',
        how: 'Touch the wrong form to cross it out.',
        items: [
          'Ce matin-là, Tom [est arrivé|était arrivé|This is the story itself, its first event: passé composé.] à neuf heures. La veille, il [avait oublié|a oublié|*La veille*, the day before: one step back. That is why he is late.] de régler son réveil. Quand il [a ouvert|avait ouvert|Back to the story: now he opens the door.] la porte, Léna [avait déjà bu|a déjà bu|*Déjà*: it was done before he opened the door.] tout le café.',
          'Elle lui [a demandé|avait demandé|The next event, in order: passé composé.] pourquoi il était si fatigué. Il a répondu qu’il [n’avait pas dormi|n’a pas dormi|He speaks of the night before. After *il a répondu que*, the passé composé takes one step back.] : il [avait lu|a lu|It happened during the night, before their conversation.] les pages d’Émile jusqu’à quatre heures du matin.',
        ],
      } },
    ],
  },
  {
    id: 'plus-que-parfait-ex-choose', chapter, blocks: [
      { k: 'ex', ex: {
        id: 'plus-que-parfait-choose', kind: 'choose', title: 'What came first?',
        how: 'Choose the right translation.',
        items: [
          { q: '*Quand je suis arrivé, elle était partie.*', options: [
            { text: 'She was gone when I arrived.', ok: true, why: '*Était partie*: it was already over when you came in.' },
            { text: 'She left when I arrived.', why: 'That is *elle est partie*: you arrive, and then she leaves.' },
          ] },
          { q: 'I found the key I had lost.', fr: true, options: [
            { text: 'J’ai trouvé la clé que je perdais.', why: 'The imparfait would mean that you were losing it, again and again.' },
            { text: 'J’ai trouvé la clé que j’avais perdue.', ok: true, why: 'You lost it first, then you found it. *Perdue* agrees with *la clé*, which comes before.' },
          ] },
          { q: 'If only I had known!', fr: true, options: [
            { text: 'Si j’avais su !', ok: true, why: 'It is too late, you know it now: *si* and the plus-que-parfait.' },
            { text: 'Si je savais !', why: 'That is “If only I knew!” You still do not know.' },
          ] },
          { q: 'He took his coat and went out.', fr: true, options: [
            { text: 'Il avait pris son manteau et il était sorti.', why: 'That is “he had taken his coat and gone out”, before something else. Here the facts are simply in order.' },
            { text: 'Il a pris son manteau et il est sorti.', ok: true, why: 'Two facts, one after the other: passé composé.' },
          ] },
          { q: 'She said she had seen the film.', fr: true, options: [
            { text: 'Elle a dit qu’elle avait vu le film.', ok: true, why: 'She said: “*J’ai vu le film*.” Reported, the passé composé takes one step back.' },
            { text: 'Elle a dit qu’elle voyait le film.', why: 'The imparfait would mean that she was watching it as she spoke.' },
          ] },
        ],
      } },
    ],
  },
  {
    id: 'plus-que-parfait-watch', chapter, opens: true, blocks: [
      { k: 'head', text: 'La montre de Jeanne' },
      { k: 'story', text: [
        '« Le lendemain matin, j’{ai ouvert|ouvrir|to open} sa montre pour la réparer. Elle n’{était|être|to be} pas cassée. Jeanne {avait oublié|oublier|to forget} de la remonter, voilà tout. Elle {avait oublié|oublier|to forget} sa montre, et moi, j’{avais oublié|oublier|to forget} ma pendule. Le même jour !',
        'Je ne lui {ai rien dit|dire|to say}. Je lui {ai demandé|demander|to ask for} une semaine pour la réparation. Elle {est revenue|revenir|to come back} tous les jours, pour voir si j’{avais fini|finir|to finish}. »',
      ] },
      { k: 'p', text: 'Look at the last verb. Each day she asked: *Vous avez fini ?* Reported, it becomes *elle voulait savoir si j’avais fini*.' },
      { k: 'english', text: '“The next morning, I opened her watch to repair it. It was not broken. Jeanne had forgotten to wind it, that was all. She had forgotten her watch, and I had forgotten my clock. On the same day! I said nothing to her. I asked her for a week to repair it. She came back every day, to see if I had finished.”' },
    ],
  },
  {
    id: 'plus-que-parfait-keep', chapter, blocks: [
      { k: 'head', kicker: 'Keep this page', text: 'The plus-\u2060que-\u2060parfait, in four lines' },
      { k: 'keep', items: [
        'The helper in the imparfait, then the participle: *j’avais fermé, elle était partie*.',
        'It steps back: it was already done when something else happened.',
        'Reported: *elle a dit qu’elle avait raté le train*.',
        'Facts in order, one after the other, stay in the passé composé.',
      ] },
      { k: 'done', chapter },
      { k: 'note', sign: true, text: '« Dans le tiroir de l’établi, il y a un vieux livre. On n’y parle pas comme toi et moi. » (In the drawer of the workbench there is an old book. Nobody in it speaks like you and me.)' },
    ],
  },
];
