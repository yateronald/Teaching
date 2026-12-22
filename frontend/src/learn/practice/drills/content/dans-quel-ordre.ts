// B1 grammar, a story: the plus-que-parfait, with the passé composé and the imparfait.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'dans-quel-ordre',
  memo: {
    title: b('Before the story: the plus-que-parfait', 'Avant l’histoire : le plus-que-parfait'),
    body: b(
      'In everyday French, a story in the past uses three tenses.\n\nThe **imparfait** is the scene, the **passé composé** is what happens, and the **plus-que-parfait** goes back to something that was already over at that moment.\n\nHow to build it: **avoir** or **être** in the imparfait + the past participle. J’avais **vu**. Elle était **partie**. Ils s’étaient **trompés**.\n\nUseful words: déjà, la veille, avant, pas encore.\n\nTest: was the fact already over when the other one happened? Then use the plus-que-parfait. English often says « had » there: she had left.',
      'Dans la langue courante, un récit au passé utilise trois temps.\n\nL’**imparfait** plante le décor, le **passé composé** raconte ce qui arrive, et le **plus-que-parfait** revient sur un fait déjà terminé à ce moment-là.\n\nSa formation : **avoir** ou **être** à l’imparfait + le participe passé. J’avais **vu**. Elle était **partie**. Ils s’étaient **trompés**.\n\nMots utiles : déjà, la veille, avant, pas encore.\n\nLe test : le fait était-il terminé quand l’autre est arrivé ? Alors, c’est le plus-que-parfait.',
    ),
    table: {
      head: [b('When?', 'Quand ?'), b('Tense', 'Temps'), b('Example', 'Exemple')],
      rows: [
        [b('already over', 'déjà terminé'), 'plus-que-parfait', 'Il **avait neigé** toute la nuit.'],
        [b('the scene', 'le décor'), 'imparfait', 'La rue **était** blanche.'],
        [b('what happens', 'ce qui arrive'), 'passé composé', 'Hugo **a pris** sa pelle.'],
      ],
    },
    examples: [
      { fr: 'Quand je suis arrivé, elle **était partie**.', note: b('She left first, I arrived second.', 'Elle est partie d’abord, je suis arrivé ensuite.') },
      { fr: 'Quand je suis arrivé, elle **est partie**.', note: b('I arrived first, then she left.', 'Je suis arrivé d’abord, puis elle est partie.') },
      { fr: 'J’avais faim : je n’**avais** pas **déjeuné**.', note: b('The cause comes before the situation.', 'La cause vient avant la situation.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('Gatineau, in January. It is Hugo’s first winter in Québec. When did it happen?', 'Gatineau, en janvier. C’est le premier hiver de Hugo au Québec. Quand cela s’est-il passé ?'),
      buckets: [b('Before that morning', 'Avant ce matin-là'), b('That morning', 'Ce matin-là')],
      items: [
        { text: 'Il avait neigé toute la nuit.', bucket: 0 }, { text: 'La rue était toute blanche.', bucket: 1 },
        { text: 'Hugo a mis ses bottes.', bucket: 1 }, { text: 'Il avait garé sa voiture en face.', bucket: 0 },
        { text: 'Il a pris une pelle.', bucket: 1 }, { text: 'Il s’était couché tard.', bucket: 0 },
        { text: 'Sa voisine buvait un café.', bucket: 1 }, { text: 'La ville avait posé un panneau.', bucket: 0 },
      ],
      explain: b('**Avait** or **était** + a participle: the fact was over before that morning. Careful: « était blanche » is only a description.', '**Avait** ou **était** + un participe : le fait était terminé avant ce matin-là. Attention : « était blanche » est une simple description.'),
      learn: b('**Était** has two jobs. Elle **était fatiguée**: how she was. Elle **était partie**: what she had done before.', '**Était** a deux emplois. Elle **était fatiguée** : son état. Elle **était partie** : ce qu’elle avait fait avant.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('The story begins. Choose the right tense.', 'L’histoire commence. Choisissez le bon temps.'),
      text: 'Ce matin-là, quand Hugo ___ les rideaux, il n’a pas reconnu sa rue. Il ___ toute la nuit : trente centimètres de neige couvraient les voitures.\n\nIl était déjà huit heures, et il ___ rendez-vous à neuf heures. Alors, il ___ sa pelle et il est sorti.\n\nUne heure plus tard, la voiture était enfin dégagée. Hugo, très fier, a appuyé sur sa clé. Aussitôt, de l’autre côté de la rue, une autre voiture ___.\n\nHugo a tout compris : la veille, il ___ sa voiture en face.',
      gaps: [
        { a: 'a ouvert', o: ['a ouvert', 'ouvrait', 'ouvre'], why: b('One event, that morning: passé composé.', 'Un événement, ce matin-là : passé composé.') },
        { a: 'avait neigé', o: ['avait neigé', 'neigeait', 'neige'], why: b('The snow is already on the cars: it fell before. **Plus-que-parfait**.', 'La neige est déjà sur les voitures : elle est tombée avant. **Plus-que-parfait**.') },
        { a: 'avait', o: ['avait', 'avait eu', 'a eu'], why: b('It is eight o’clock, the appointment is still to come: it describes the situation, imparfait.', 'Il est huit heures, le rendez-vous n’a pas encore eu lieu : on décrit la situation, à l’imparfait.') },
        { a: 'a pris', o: ['a pris', 'prenait', 'avait pris'], why: b('**Alors** moves the story on: passé composé, like il est sorti.', '**Alors** fait avancer l’histoire : passé composé, comme il est sorti.') },
        { a: 'a clignoté', o: ['a clignoté', 'est clignoté', 'clignotera'], why: b('**Aussitôt** (at once) brings the next event: passé composé, with **avoir**.', '**Aussitôt** amène l’événement suivant : passé composé, avec **avoir**.') },
        { a: 'avait garé', o: ['avait garé', 'était garé', 'gare'], why: b('**La veille** takes us back to the day before: plus-que-parfait. Garer takes **avoir**.', '**La veille** nous ramène au jour précédent : plus-que-parfait. Garer se conjugue avec **avoir**.') },
      ],
      learn: b('**La veille** (the day before) calls for the plus-que-parfait when the story is in the past: la veille, il **avait garé** sa voiture en face.', 'Dans un récit au passé, **la veille** appelle le plus-que-parfait : la veille, il **avait garé** sa voiture en face.'),
    },
    {
      kind: 'rank', prompt: b('The story is not told in the order of time. In what order did things really happen?', 'L’histoire n’est pas racontée dans l’ordre du temps. Dans quel ordre les faits se sont-ils vraiment passés ?'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'Hugo a garé sa voiture en face.', tr: 'Hugo parked his car across the street.' },
        { fr: 'La neige est tombée toute la nuit.', tr: 'The snow fell all night.' },
        { fr: 'Hugo a ouvert les rideaux.', tr: 'Hugo opened the curtains.' },
        { fr: 'Il a dégagé une voiture.', tr: 'He cleared a car.' },
        { fr: 'Une autre voiture a clignoté.', tr: 'Another car flashed.' },
      ],
      why: b('The story opens with the curtains. The two facts in the **plus-que-parfait** (il avait neigé, il avait garé) come before.', 'Le récit s’ouvre sur les rideaux. Les deux faits au **plus-que-parfait** (il avait neigé, il avait garé) viennent avant.'),
      learn: b('Told in the order of time, a story does not need the plus-que-parfait. It is there to **go back**.', 'Un récit qui suit l’ordre du temps se passe du plus-que-parfait. Ce temps sert à **revenir en arrière**.'),
    },
    {
      kind: 'talk', who: 'Ginette', prompt: b('The owner of the car comes out, a coffee in her hand. Answer for Hugo.', 'La propriétaire de la voiture sort, un café à la main. Répondez à la place de Hugo.'),
      scene: b('Ginette is Hugo’s neighbour. They have never spoken.', 'Ginette est la voisine de Hugo. Ils ne se sont jamais parlé.'),
      turns: [
        { them: 'Bonjour ! C’est gentil, d’avoir dégagé ma voiture !' },
        { say: ['La vôtre ? Mais je croyais que c’était la mienne !', 'La vôtre ? Mais je croyais que ce sera la mienne !', 'La vôtre ? Mais je croyais que c’est la mienne !'], why: b('What he believed at that moment, a situation: **imparfait**.', 'Ce qu’il croyait à ce moment-là, une situation : **imparfait**.') },
        { them: 'La mienne est rouge ! Ça se voit, non ?' },
        { say: ['Quand je suis sorti, la neige avait tout couvert.', 'Quand je suis sorti, la neige couvrira tout.', 'Quand je suis sorti, la neige avait tout couvrir.'], why: b('The snow came first: **avait** + participle, couvert.', 'La neige est arrivée avant : **avait** + participe, couvert.') },
        { them: 'Et la vôtre, alors ? On vous l’a volée ?' },
        { say: ['Non, je l’avais garée en face, et je ne m’en souvenais plus.', 'Non, je l’avais garée en face, et je ne m’en souviendrai plus.', 'Non, je l’étais garée en face, et je ne m’en souvenais plus.'], why: b('He parked first: **avais garée**, with avoir. Then the situation: imparfait.', 'Il s’est garé avant : **avais garée**, avec avoir. Puis la situation : imparfait.') },
        { them: 'Vous n’aviez jamais vu de neige, avant cet hiver ?' },
        { say: ['Si, mais je n’avais jamais tenu de pelle !', 'Si, mais je n’étais jamais tenu de pelle !', 'Si, mais je n’avais jamais tenir de pelle !'], why: b('Tenir takes **avoir**, and its participle is **tenu**.', 'Tenir se conjugue avec **avoir**, et son participe est **tenu**.') },
        { them: 'Venez donc prendre un café. Vous êtes tout blanc !' },
        { say: ['Volontiers ! Quand je me suis levé, je n’avais plus de café.', 'Volontiers ! Quand je m’étais levé, je n’ai plus de café.', 'Volontiers ! Quand je me levais, je n’ai plus de café.'], why: b('He got up, one event: passé composé. No coffee left, the situation: imparfait.', 'Il s’est levé, un événement : passé composé. Plus de café, la situation : imparfait.') },
      ],
      learn: b('In a conversation, the plus-que-parfait is perfect for an excuse: Pardon, je n’**avais** pas **vu** ! J’**avais oublié** !', 'Dans une conversation, le plus-que-parfait sert souvent à s’excuser : Pardon, je n’**avais** pas **vu** ! J’**avais oublié** !'),
    },
    {
      kind: 'table', prompt: b('One step further back: put these verbs in the plus-que-parfait.', 'Un pas de plus en arrière : mettez ces verbes au plus-que-parfait.'),
      cols: ['Passé composé', 'Plus-que-parfait'],
      rows: [
        ['j’ai vu', { a: ['j’avais vu', 'avais vu'] }],
        ['elle est partie', { a: ['elle était partie', 'était partie'] }],
        ['nous nous sommes trompés', { a: ['nous nous étions trompés', 'nous étions trompés', 'étions trompés'] }],
        ['ils ont pris', { a: ['ils avaient pris', 'avaient pris'] }],
        ['tu as eu', { a: ['tu avais eu', 'avais eu'] }],
        ['vous êtes venus', { a: ['vous étiez venus', 'étiez venus'] }],
      ],
      why: b('Only the first verb changes: **ai** becomes **avais**, **est** becomes **était**. The participle stays the same.', 'Seul le premier verbe change : **ai** devient **avais**, **est** devient **était**. Le participe reste le même.'),
      learn: b('The verbs être and avoir both take **avoir**: j’**avais été** malade, j’**avais eu** de la fièvre. « J’étais été » does not exist.', 'Les verbes être et avoir se conjuguent tous les deux avec **avoir** : j’**avais été** malade, j’**avais eu** de la fièvre. « J’étais été » n’existe pas.'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('Which tense does the verb need?', 'Quel temps faut-il ?'), choices: ['imparfait', 'passé composé', 'plus-que-parfait'],
      items: [
        { fr: 'Dehors, il ___ (faire) froid quand je me suis levé.', a: 0, why: b('The scene: il **faisait** froid.', 'Le décor : il **faisait** froid.') },
        { fr: 'Soudain, quelqu’un ___ (frapper) à la porte.', a: 1, why: b('**Soudain** announces an event: quelqu’un **a frappé**.', '**Soudain** annonce un événement : quelqu’un **a frappé**.') },
        { fr: 'Le train ___ (partir) depuis cinq minutes quand je suis arrivé.', a: 2, why: b('It left first: le train **était parti**.', 'Il est parti avant : le train **était parti**.') },
        { fr: 'Elle avait sommeil : la veille, elle ___ (danser) jusqu’à 3 heures.', a: 2, why: b('**La veille**: elle **avait dansé**.', '**La veille** : elle **avait dansé**.') },
        { fr: 'D’abord, nous avons lu la lettre, puis nous ___ (appeler) ma sœur.', a: 1, why: b('One event, then the next: nous **avons appelé**.', 'Un événement, puis le suivant : nous **avons appelé**.') },
        { fr: 'Quand j’étais petit, je ___ (marcher) jusqu’à l’école.', a: 0, why: b('A habit: je **marchais**.', 'Une habitude : je **marchais**.') },
        { fr: 'Quand je suis arrivé, ils ___ (dîner) sans moi : la vaisselle était faite.', a: 2, why: b('The dishes were done, so dinner was over: ils **avaient dîné**.', 'La vaisselle était faite, donc le repas était fini : ils **avaient dîné**.') },
        { fr: 'Avant, nous ___ (prendre) le bus tous les jours.', a: 0, why: b('A habit: nous **prenions**.', 'Une habitude : nous **prenions**.') },
        { fr: 'Il a ouvert la porte et il ___ (sortir).', a: 1, why: b('The next event: il **est sorti**.', 'L’événement suivant : il **est sorti**.') },
        { fr: 'Il a retrouvé les gants qu’il ___ (perdre) la veille.', a: 2, why: b('He lost them first: les gants qu’il **avait perdus**.', 'Il les a perdus avant : les gants qu’il **avait perdus**.') },
        { fr: 'Pendant que je ___ (chercher) mes gants, le bus est passé.', a: 0, why: b('An action going on: je **cherchais**.', 'Une action en cours : je **cherchais**.') },
        { fr: 'Quand elle a vu ma tête, elle ___ (éclater) de rire.', a: 1, why: b('She saw, then she laughed: elle **a éclaté** de rire.', 'Elle a vu, puis elle a ri : elle **a éclaté** de rire.') },
      ],
      learn: b('Two passés composés in a row usually follow each other: Il a ouvert la porte et il **est sorti**. For the reverse order, you need the **plus-que-parfait**.', 'Deux passés composés de suite se succèdent en général : Il a ouvert la porte et il **est sorti**. Pour l’ordre inverse, il faut le **plus-que-parfait**.'),
    },
    {
      kind: 'rewrite', prompt: b('Start with the second event: the first one goes into the plus-que-parfait.', 'Commencez par le second événement : le premier passe au plus-que-parfait.'),
      rounds: [
        { from: 'Il a perdu ses gants, puis il est rentré.', start: 'Quand il est rentré, il', answers: ['avait perdu ses gants', 'avait déjà perdu ses gants'], why: b('The gloves come first: il **avait perdu**.', 'Les gants d’abord : il **avait perdu**.') },
        { from: 'La voisine est partie, puis j’ai sonné chez elle.', start: 'Quand j’ai sonné chez elle, la voisine', answers: ['était partie', 'était déjà partie'], why: b('Partir takes être: elle **était partie**.', 'Partir se conjugue avec être : elle **était partie**.') },
        { from: 'Nous avons fini le travail, puis le soleil est revenu.', start: 'Quand le soleil est revenu, nous', answers: ['avions fini le travail', 'avions déjà fini le travail'], why: b('The work was over: nous **avions fini**.', 'Le travail était terminé : nous **avions fini**.') },
        { from: 'Les enfants se sont couchés, puis le film a commencé.', start: 'Quand le film a commencé, les enfants', answers: ['s’étaient couchés', 's’étaient déjà couchés'], why: b('Reflexive verbs take être: ils **s’étaient couchés**.', 'Les verbes pronominaux prennent être : ils **s’étaient couchés**.') },
      ],
      learn: b('**Déjà** goes between the two parts of the verb: elle était **déjà** partie. It makes the order of events very clear.', '**Déjà** se place entre l’auxiliaire et le participe : elle était **déjà** partie. Il rend l’ordre des faits très clair.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('A week later, Hugo writes to his sister. Complete his email.', 'Une semaine plus tard, Hugo écrit à sa sœur. Complétez son mail.'),
      text: 'Objet : l’hiver, épisode 2\n\nSalut Raphaëlle,\n\nCette semaine, il ___ pendant deux jours sans arrêt. Jeudi matin, ___ ma pelle et j’ai traversé la rue.\n\nEt là, surprise : ma voiture était toute propre ! Quelqu’un ___ avant moi. Sur le pare-brise, Ginette, la voisine, ___ un mot : « Chacun son tour ! »\n\nJ’ai voulu la remercier, mais quand j’ai sonné, elle ___ au travail. Alors, je lui ___ un gâteau aux noix, et le soir, nous l’avons mangé ensemble en regardant tomber la neige.\n\nElle m’a avoué une chose : le premier jour, elle ___ mon erreur tout de suite. Mais elle n’avait pas voulu ouvrir la fenêtre : il faisait trop froid !\n\nBises,\nHugo',
      gaps: [
        { a: 'a neigé', o: ['a neigé', 'neigeait', 'neigera'], why: b('**Pendant deux jours** limits the time, and it is over: passé composé.', '**Pendant deux jours** limite la durée, et c’est fini : passé composé.') },
        { a: 'j’ai pris', o: ['j’ai pris', 'je prenais', 'je prendrai'], why: b('An event, followed by another (j’ai traversé): passé composé.', 'Un événement, suivi d’un autre (j’ai traversé) : passé composé.') },
        { a: 'était passé', o: ['était passé', 'passait', 'avait passé'], why: b('The car is already clean: someone came first. Passer, meaning to come by, takes **être**.', 'La voiture est déjà propre : quelqu’un est venu avant. Passer, au sens de venir, se conjugue avec **être**.') },
        { a: 'avait laissé', o: ['avait laissé', 'laissera', 'était laissé'], why: b('The note was there before Hugo arrived: plus-que-parfait. Laisser takes **avoir**.', 'Le mot était là avant l’arrivée de Hugo : plus-que-parfait. Laisser se conjugue avec **avoir**.') },
        { a: 'était déjà partie', o: ['était déjà partie', 'était déjà parti', 'avait déjà parti'], why: b('Partir takes **être**, and the participle agrees with elle.', 'Partir se conjugue avec **être**, et le participe s’accorde avec elle.') },
        { a: 'ai préparé', o: ['ai préparé', 'préparais', 'préparerai'], why: b('**Alors** brings the next event: passé composé.', '**Alors** amène l’événement suivant : passé composé.') },
        { a: 'avait vu', o: ['avait vu', 'verra', 'était vu'], why: b('The first day comes long before this confession: plus-que-parfait, with **avoir**.', 'Le premier jour est bien avant cet aveu : plus-que-parfait, avec **avoir**.') },
      ],
      learn: b('**Passer** changes with its meaning. Je **suis passé** chez elle: I came by. J’**ai passé** une heure chez elle: I spent an hour.', '**Passer** change d’auxiliaire selon le sens. Je **suis passé** chez elle : je suis venu. J’**ai passé** une heure chez elle : j’y suis resté une heure.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Je n’ai pas pu entrer : j’___ mon badge à la maison.', options: ['avais oublié', 'oubliais', 'oublierai', 'étais oublié'], point: b('Cause that comes before', 'Une cause antérieure'), why: b('You forgot it before you reached the door: **plus-que-parfait**, with avoir.', 'L’oubli vient avant l’arrivée devant la porte : **plus-que-parfait**, avec avoir.') },
      { task: 'same', level: 'B1', fr: '**Le bateau est parti, puis nous sommes arrivés au port.**', options: ['Quand nous sommes arrivés au port, le bateau était parti.', 'Quand nous sommes arrivés au port, le bateau est parti.', 'Quand nous sommes arrivés au port, le bateau partait.', 'Quand nous arrivions au port, le bateau est parti.'], point: b('Order of events', 'L’ordre des faits'), why: b('The boat left first: **était parti**. « Est parti » would mean that it left after we arrived.', 'Le bateau est parti le premier : **était parti**. « Est parti » voudrait dire qu’il est parti après notre arrivée.') },
      { task: 'gap', level: 'B1', fr: 'Le restaurant ___ presque vide quand nous sommes entrés.', options: ['était', 'avait été', 'sera', 'est'], point: b('The scene: imparfait', 'Le décor : imparfait'), why: b('It describes the place at that moment: **imparfait**.', 'On décrit le lieu à ce moment-là : **imparfait**.') },
      { task: 'situation', level: 'B1', fr: 'Samedi, vos amis ont regardé un film sans vous, car vous connaissiez déjà l’histoire. Vous expliquez :', options: ['Je l’avais déjà vu.', 'Je le voyais déjà.', 'Je le verrai déjà.', 'Je l’étais déjà vu.'], point: b('Déjà + plus-que-parfait', 'Déjà + plus-que-parfait'), why: b('You saw it before Saturday: je l’**avais** déjà **vu**.', 'Vous l’avez vu avant samedi : je l’**avais** déjà **vu**.') },
      { task: 'error', level: 'B1', fr: '[[Quand les pompiers]] [[sont arrivés,]] [[les voisins ont déjà]] [[éteint le feu]].', answer: 2, fix: 'les voisins avaient déjà', point: b('Déjà + plus-que-parfait', 'Déjà + plus-que-parfait'), why: b('The fire was out before they arrived: **avaient déjà éteint**.', 'Le feu était éteint avant leur arrivée : **avaient déjà éteint**.') },
      { task: 'gap', level: 'B1', fr: 'Au petit déjeuner, nous avons fini la tarte que Rosa ___ la veille.', options: ['avait apportée', 'apportera', 'apporte', 'était apportée'], point: b('La veille', 'La veille'), why: b('**La veille** is the day before: plus-que-parfait. Apporter takes **avoir**.', '**La veille** est le jour d’avant : plus-que-parfait. Apporter se conjugue avec **avoir**.') },
    ],
  },
};

export default drill;
