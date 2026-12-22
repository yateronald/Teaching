// A2 grammar, a workshop: the pronouns en (quantity, de + thing) and y (place, à + thing).
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'j-en-prends-deux-j-y-vais',
  memo: {
    title: b('Two very short words: en and y', 'Deux mots très courts : en et y'),
    body: b(
      '**En** replaces a quantity: du thé, des chaises, deux chaises. Tu veux du thé ? J’**en** veux bien. Keep the number: j’**en** prends **deux**. It also replaces de + a thing: parler **de** son travail, **en** parler.\n\n**Y** replaces the place where you are or where you go: à Nantes, en Belgique, chez Thomas. J’**y** vais. It also replaces à + a thing: penser **à** son travail, **y** penser.\n\n**Where?** Before the verb, or before the infinitive: je vais **y** aller. Negative: je **n’en** veux **pas**. In an order, after the verb: vas-**y** !',
      '**En** remplace une quantité : du thé, des chaises, deux chaises. Tu veux du thé ? J’**en** veux bien. On garde le nombre : j’**en** prends **deux**. Il remplace aussi de + une chose : parler **de** son travail, **en** parler.\n\n**Y** remplace le lieu où on est ou le lieu où on va : à Nantes, en Belgique, chez Thomas. J’**y** vais. Il remplace aussi à + une chose : penser **à** son travail, **y** penser.\n\n**Où ?** Devant le verbe, ou devant l’infinitif : je vais **y** aller. À la forme négative : je **n’en** veux **pas**. Pour un ordre, après le verbe : vas-**y** !',
    ),
    table: {
      head: ['', b('It replaces', 'Il remplace'), b('Example', 'Exemple')],
      rows: [
        ['en', b('du, de la, des, a number + a noun', 'du, de la, des, un nombre + un nom'), 'Des pommes ? J’**en** ai six.'],
        ['en', b('de + a thing', 'de + une chose'), 'Ce livre ? J’**en** ai besoin.'],
        ['y', b('a place', 'un lieu'), 'Le parc ? J’**y** cours.'],
        ['y', b('à + a thing', 'à + une chose'), 'Ce projet ? J’**y** réfléchis.'],
      ],
    },
    examples: [
      { fr: 'Du sucre ? Non merci, je **n’en** prends **pas**.', note: b('Du sucre: a quantity, en.', 'Du sucre : une quantité, en.') },
      { fr: 'La gare ? On **y** va à pied.', note: b('À la gare: a place, y.', 'À la gare : un lieu, y.') },
      { fr: 'Des places ? Il **y en a** deux.', note: b('In il y a, en stands just before **a**.', 'Dans il y a, en se place juste devant **a**.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('Look at the words after the verb. Will you replace them with en or with y?', 'Regardez les mots après le verbe. Allez-vous les remplacer par en ou par y ?'),
      buckets: ['en', 'y'],
      items: [
        { text: 'acheter des chaises', bucket: 0 }, { text: 'manger de la soupe', bucket: 0 }, { text: 'avoir trois enfants', bucket: 0 }, { text: 'avoir besoin d’un vélo', bucket: 0 }, { text: 'rêver d’un jardin', bucket: 0 },
        { text: 'habiter en Belgique', bucket: 1 }, { text: 'monter sur le toit', bucket: 1 }, { text: 'dormir chez un ami', bucket: 1 }, { text: 'réfléchir à une question', bucket: 1 }, { text: 'participer à un concours', bucket: 1 },
      ],
      explain: b('A quantity, or de + a thing: **en**. A place, or à + a thing: **y**.', 'Une quantité, ou de + une chose : **en**. Un lieu, ou à + une chose : **y**.'),
      learn: b('Do not be tricked: in j’habite **en** Belgique, en introduces a place. The pronoun is **y**: j’**y** habite.', 'Attention au piège : dans j’habite **en** Belgique, en introduit un lieu. Le pronom est donc **y** : j’**y** habite.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('In Brussels, Coralie has a new flatmate, Théo. Match her questions with his answers.', 'À Bruxelles, Coralie a un nouveau colocataire, Théo. Associez ses questions aux réponses de Théo.'),
      pairs: [
        ['Tu veux du café ?', 'Oui, j’en veux bien une tasse.'],
        ['Tu vas au marché ?', 'Oui, j’y vais à vélo.'],
        ['Tu as combien de frères ?', 'J’en ai trois.'],
        ['Tu penses au loyer ?', 'Oui, j’y pense tous les mois.'],
        ['Tu as besoin d’un sac ?', 'Non, je n’en ai pas besoin : j’ai mon panier.'],
        ['Tu restes à Bruxelles cet été ?', 'Oui, j’y reste jusqu’en août.'],
      ],
      learn: b('**J’y vais !** also means I am leaving, even without a place. **On y va ?** means shall we go?', '**J’y vais !** veut aussi dire « je pars », même si on ne parle pas d’un lieu. **On y va ?** veut dire « on part ? ».'),
    },
    {
      kind: 'place', prompt: b('Replace the words in bold: put the little words in their place.', 'Remplacez les mots en gras : mettez les petits mots à leur place.'),
      rounds: [
        { from: 'Théo achète **des tasses** tous les dimanches.', words: ['Théo', 'achète', 'tous les dimanches'], tiles: [{ w: 'en', at: 1 }], full: 'Théo en achète tous les dimanches.', why: b('Des tasses is a quantity: **en**, just before the verb.', 'Des tasses est une quantité : **en**, juste devant le verbe.') },
        { from: 'Nous n’allons pas **au marché** aujourd’hui.', words: ['Nous', 'n’', 'allons', 'pas', 'aujourd’hui'], tiles: [{ w: 'y', at: 2 }], full: 'Nous n’y allons pas aujourd’hui.', why: b('Au marché is a place: **y**, after n’ and before the verb.', 'Au marché est un lieu : **y**, après n’ et devant le verbe.') },
        { from: 'Je voudrais acheter **deux chaises**.', words: ['Je', 'voudrais', 'acheter'], tiles: [{ w: 'en', at: 2 }, { w: 'deux', at: 3 }], full: 'Je voudrais en acheter deux.', why: b('**En** before the infinitive, and the number at the end.', '**En** devant l’infinitif, et le nombre à la fin.') },
        { from: 'Tu as pensé **au dîner** ?', words: ['Tu', 'as', 'pensé'], tiles: [{ w: 'y', at: 1 }], full: 'Tu y as pensé ?', why: b('Penser **à** quelque chose: **y**, before avoir.', 'Penser **à** quelque chose : **y**, devant avoir.') },
        { from: 'Il y a **une lampe** sur la table.', words: ['Il', 'y', 'a', 'sur la table'], tiles: [{ w: 'en', at: 2 }, { w: 'une', at: 3 }], full: 'Il y en a une sur la table.', why: b('**En** stands between y and a. Une stays: it is a number.', '**En** se place entre y et a. Une reste : c’est un nombre.') },
      ],
      learn: b('**Tu as une voiture ?** Oui, j’**en** ai **une**. Non, je n’**en** ai **pas**: when the answer is no, **un** and **une** disappear.', '**Tu as une voiture ?** Oui, j’**en** ai **une**. Non, je n’**en** ai **pas** : quand on répond non, **un** et **une** disparaissent.'),
    },
    {
      kind: 'talk', who: 'Mme Claes', prompt: b('Théo must buy four chairs at the flea market, place du Jeu de Balle. He stops in front of some teapots (des théières). Answer for him.', 'Théo doit acheter quatre chaises au marché aux puces, place du Jeu de Balle. Il s’arrête devant des théières. Répondez à sa place.'),
      scene: b('Mme Claes sells old things. She knows how to talk to customers.', 'Mme Claes vend de vieux objets. Elle sait parler aux clients.'),
      turns: [
        { them: 'Bonjour, monsieur ! Mes théières vous plaisent ?' },
        { say: ['Beaucoup ! J’en prends deux.', 'Beaucoup ! Je prends deux.', 'Beaucoup ! Je les prends deux.'], why: b('A number without its noun needs **en**: j’en prends deux.', 'Un nombre sans son nom demande **en** : j’en prends deux.') },
        { them: 'Très bon choix. Vous cherchez autre chose ?' },
        { say: ['Oui, des chaises, mais vous n’en avez pas.', 'Oui, des chaises, mais vous n’avez pas.', 'Oui, des chaises, mais vous n’y avez pas.'], why: b('Pas de chaises: a quantity, **en**. Vous **n’en** avez **pas**.', 'Pas de chaises : une quantité, **en**. Vous **n’en** avez **pas**.') },
        { them: 'Mon cousin vend des meubles, au bout de la rue Haute.' },
        { say: ['Merci, je vais y aller tout de suite.', 'Merci, je vais en aller tout de suite.', 'Merci, je vais aller y tout de suite.'], why: b('A place: **y**, before the infinitive aller.', 'Un lieu : **y**, devant l’infinitif aller.') },
        { them: 'Attendez ! Pour cinquante euros, je vous laisse les quatorze théières.' },
        { say: ['Les quatorze ? Je vais y réfléchir.', 'Les quatorze ? Je vais en réfléchir.', 'Les quatorze ? Je vais les réfléchir.'], why: b('Réfléchir **à** quelque chose: **y**.', 'Réfléchir **à** quelque chose : **y**.') },
      ],
      learn: b('At the market, you hear « Vous **en** voulez combien ? ». You answer « J’**en** voudrais trois », not « Je voudrais trois ».', 'Au marché, on vous demande : « Vous **en** voulez combien ? » Répondez « J’**en** voudrais trois », et non « Je voudrais trois ».'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('En or y?', 'En ou y ?'), choices: ['en', 'y'],
      items: [
        { fr: 'Des chaises ? J’___ cherche quatre.', a: 0 },
        { fr: 'Nantes ? J’___ habite depuis dix ans.', a: 1 },
        { fr: 'Le piano ? J’___ joue tous les soirs.', a: 0, why: b('Jouer **du** piano: en.', 'Jouer **du** piano : en.') },
        { fr: 'Le tennis ? J’___ joue le samedi.', a: 1, why: b('Jouer **au** tennis: y.', 'Jouer **au** tennis : y.') },
        { fr: 'La piscine ? J’___ vais à pied.', a: 1 },
        { fr: 'Du beurre ? Non merci, je n’___ mange pas.', a: 0, why: b('Je ne mange pas **de** beurre: en.', 'Je ne mange pas **de** beurre : en.') },
        { fr: 'Tes vacances ? Tu ___ parles tout le temps !', a: 0, why: b('Parler **de** ses vacances: en.', 'Parler **de** ses vacances : en.') },
        { fr: 'Notre rendez-vous ? J’___ pense, ne t’inquiète pas.', a: 1, why: b('Penser **à** un rendez-vous: y.', 'Penser **à** un rendez-vous : y.') },
        { fr: 'Ce magasin ? On ___ trouve de tout.', a: 1, why: b('**Dans** ce magasin: a place, y.', '**Dans** ce magasin : un lieu, y.') },
        { fr: 'Des idées ? Elle ___ a toujours.', a: 0 },
        { fr: 'Ce vieux vélo ? Je n’___ ai plus besoin.', a: 0, why: b('Avoir besoin **de** ce vélo: en.', 'Avoir besoin **de** ce vélo : en.') },
      ],
      learn: b('Jouer **à** a sport or a game, jouer **de** an instrument. Le football ? J’**y** joue. La guitare ? J’**en** joue.', 'On joue **à** un sport ou à un jeu, mais on joue **d’**un instrument. Le football ? J’**y** joue. La guitare ? J’**en** joue.'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('Coralie is waiting for her chairs. Complete her messages with Théo.', 'Coralie attend ses chaises. Complétez ses messages avec Théo.'),
      text: 'Théo, tu es au marché ?\n\nOui, j’___ suis depuis neuf heures. C’est magnifique !\n\nEt les chaises ? Il nous ___ faut quatre.\n\nIl n’y ___ a plus. La vendeuse m’a donné l’adresse de son cousin. J’___ suis allé, mais c’est fermé le dimanche.\n\nTant pis, rentre.\n\nTu sais, j’ai vu des théières. J’___ ai acheté deux !\n\nDes théières ? Mais nous en avons déjà ___ !\n\nLa dame me propose les quatorze pour cinquante euros…\n\nThéo, non ! Qu’est-ce que nous allons ___ faire ?\n\nTrop tard. Je suis dans le taxi.',
      gaps: [
        { a: 'y', o: ['y', 'en', 'le'], why: b('Être **au** marché: a place, **y**.', 'Être **au** marché : un lieu, **y**.') },
        { a: 'en', o: ['en', 'les', 'y'], why: b('Il nous faut quatre **chaises**: a number, **en**.', 'Il nous faut quatre **chaises** : un nombre, **en**.') },
        { a: 'en', o: ['en', 'les', 'de'], why: b('Il n’y a plus **de** chaises: il n’y **en** a plus.', 'Il n’y a plus **de** chaises : il n’y **en** a plus.') },
        { a: 'y', o: ['y', 'en', 'la'], why: b('Aller **à** cette adresse: a place, **y**.', 'Aller **à** cette adresse : un lieu, **y**.') },
        { a: 'en', o: ['en', 'les', 'y'], why: b('Deux théières: a number, **en**.', 'Deux théières : un nombre, **en**.') },
        { a: 'une', o: ['une', 'un', 'la'], why: b('Une théière, feminine: nous en avons **une**.', 'Une théière, au féminin : nous en avons **une**.') },
        { a: 'en', o: ['en', 'les', 'de'], why: b('Faire quelque chose **de** ces théières: **en**.', 'Faire quelque chose **de** ces théières : **en**.') },
      ],
      learn: b('Two ways to say I am fed up: **J’en ai assez !** and, among friends, **J’en ai marre !**', 'Deux façons de dire qu’on ne supporte plus quelque chose : **J’en ai assez !** et, entre amis, **J’en ai marre !**'),
    },
    {
      kind: 'rewrite', prompt: b('Write the sentence again with en or y in place of the words in bold.', 'Réécrivez la phrase avec en ou y à la place des mots en gras.'),
      rounds: [
        { from: 'Elle va **chez le dentiste** demain.', answers: ['Elle y va demain.', 'Demain, elle y va.'], why: b('Chez le dentiste: a place, **y**, before the verb.', 'Chez le dentiste : un lieu, **y**, devant le verbe.') },
        { from: 'Nous avons mangé **de la soupe**.', answers: ['Nous en avons mangé.', 'On en a mangé.'], why: b('De la soupe: a quantity, **en**, before avoir.', 'De la soupe : une quantité, **en**, devant avoir.') },
        { from: 'Il y a trois **bus** par heure.', answers: ['Il y en a trois par heure.'], why: b('A number: **en** before a, and trois stays.', 'Un nombre : **en** devant a, et trois reste.') },
        { from: 'Tu as besoin **de ce dictionnaire** ?', answers: ['Tu en as besoin ?', 'Est-ce que tu en as besoin ?', 'En as-tu besoin ?'], why: b('Avoir besoin **de** quelque chose: **en**.', 'Avoir besoin **de** quelque chose : **en**.') },
        { from: 'Je vais participer **à ce concours**.', answers: ['Je vais y participer.'], why: b('Participer **à** quelque chose: **y**, before the infinitive.', 'Participer **à** quelque chose : **y**, devant l’infinitif.') },
      ],
      learn: b('À + a thing: **y**. À + a person: usually **lui** or **leur**. Je réponds à ce message, j’**y** réponds; je réponds à Thomas, je **lui** réponds.', 'À + une chose : **y**. À + une personne : en général, **lui** ou **leur**. Je réponds à ce message, j’**y** réponds ; je réponds à Thomas, je **lui** réponds.'),
    },
    {
      kind: 'hunt', look: 'ad', prompt: b('Coralie has had enough. Théo writes an advert. Find and correct his six mistakes.', 'Coralie en a assez. Théo écrit une petite annonce. Trouvez et corrigez ses six erreurs.'),
      text: 'Échange théières contre chaises\n\nVous cherchez une jolie théière ? [[J’ai quatorze]] dans ma cuisine !\n\nMoi, je cherche des chaises. [[Je n’ai pas]], et ma colocataire mange debout.\n\nJ’habite rue Haute, à Bruxelles. [[J’en suis]] tous les soirs après 18 heures.\n\nVous hésitez ? Nous [[pouvons parler en]] autour d’une tasse de thé.\n\nVous voulez les quatorze ? [[Réfléchissez-en]] bien : elles prennent beaucoup de place !\n\nEt le marché aux puces ? [[Je n’en retourne plus]], c’est promis.\n\nThéo',
      errors: [
        { o: ['J’en ai quatorze', 'J’y ai quatorze', 'Je les ai quatorze'], why: b('A number without its noun: **en**. J’**en** ai quatorze.', 'Un nombre sans son nom : **en**. J’**en** ai quatorze.') },
        { o: ['Je n’en ai pas', 'J’en n’ai pas', 'Je n’y ai pas'], why: b('Pas de chaises: **en**, after n’. Je **n’en** ai pas.', 'Pas de chaises : **en**, après n’. Je **n’en** ai pas.') },
        { o: ['J’y suis', 'Je suis y', 'Je le suis'], why: b('Être rue Haute: a place, **y**, before the verb.', 'Être rue Haute : un lieu, **y**, devant le verbe.') },
        { o: ['pouvons en parler', 'en pouvons parler', 'pouvons le parler'], why: b('Parler **de** l’échange: **en**, before the infinitive.', 'Parler **de** l’échange : **en**, devant l’infinitif.') },
        { o: ['Réfléchissez-y', 'Y réfléchissez', 'Réfléchissez-les'], why: b('Réfléchir **à** quelque chose: **y**. In an order, it stands after the verb.', 'Réfléchir **à** quelque chose : **y**. Pour un ordre, il se place après le verbe.') },
        { o: ['Je n’y retourne plus', 'Je ne retourne y plus', 'J’y ne retourne plus'], why: b('Retourner **au** marché: a place, **y**, after n’.', 'Retourner **au** marché : un lieu, **y**, après n’.') },
      ],
      learn: b('**Va !** has no s, but **vas-y !** has one, to make it easy to say. In the same way: mange, but **manges-en**.', '**Va !** s’écrit sans s, mais **vas-y !** en prend un, pour la prononciation. De même : mange, mais **manges-en**.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Vous avez des enfants ? Oui, nous ___ avons trois.', options: ['en', 'les', 'y', 'leur'], point: b('En for a quantity', 'En pour une quantité'), why: b('Trois enfants: a number, **en**. Nous **en** avons trois.', 'Trois enfants : un nombre, **en**. Nous **en** avons trois.') },
      { task: 'gap', level: 'A2', fr: 'Ce café est agréable : nous ___ déjeunons tous les vendredis.', options: ['y', 'en', 'le', 'lui'], point: b('Y for a place', 'Y pour un lieu'), why: b('Déjeuner **dans** ce café: a place, **y**.', 'Déjeuner **dans** ce café : un lieu, **y**.') },
      { task: 'same', level: 'A2', fr: '**Nous avons envie de ce voyage.**', options: ['Nous en avons envie.', 'Nous y avons envie.', 'Nous l’avons envie.', 'Nous lui avons envie.'], point: b('En for de + a thing', 'En pour de + une chose'), why: b('Avoir envie **de** quelque chose: nous **en** avons envie.', 'Avoir envie **de** quelque chose : nous **en** avons envie.') },
      { task: 'situation', level: 'A2', fr: 'Au marché, vous montrez les melons. Le vendeur demande : « Combien ? » Vous répondez :', options: ['J’en voudrais un, s’il vous plaît.', 'Je voudrais un, s’il vous plaît.', 'J’y voudrais un, s’il vous plaît.', 'Je le voudrais un, s’il vous plaît.'], point: b('En for a quantity', 'En pour une quantité'), why: b('**Un** is a number here. Without the noun, you need **en**.', '**Un** est ici un nombre. Sans le nom, il faut **en**.') },
      { task: 'error', level: 'A2', fr: '[[Le parc est]] [[tout près d’ici]] : [[nous en allons]] [[tous les soirs]].', answer: 2, fix: 'nous y allons', point: b('Y for a place', 'Y pour un lieu'), why: b('Aller **au** parc: a place, **y**.', 'Aller **au** parc : un lieu, **y**.') },
    ],
  },
};

export default drill;
