// A1 vocabulary, a workshop: metro, bus and train, from the ticket to the way out.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'prendre-le-metro',
  memo: {
    title: b('Getting around in town', 'Se déplacer en ville'),
    body: b(
      'You **take** transport: **prendre** le métro, le bus, le train.\n\nOn the way: **monter dans** le métro (to get on), **changer à** Châtelet (to change trains), **descendre à** Nation (to get off).\n\nToo late? You have **raté** the metro: you missed it.\n\n**En** métro, **en** bus, **en** voiture, but **à** pied.\n\n**Un aller simple** is one way. **Un aller-retour** is there and back.',
      'On **prend** les transports : **prendre** le métro, le bus, le train.\n\nPendant le trajet : on **monte dans** le métro, on **change à** Châtelet, on **descend à** Nation.\n\nVous arrivez trop tard ? Vous avez **raté** le métro.\n\n**En** métro, **en** bus, **en** voiture, mais **à** pied.\n\nAvec **un aller simple**, on va à Lille. Avec **un aller-retour**, on va à Lille et on revient.',
    ),
    table: {
      head: ['', b('It stops at', 'Il s’arrête à'), b('You need', 'Il faut')],
      rows: [
        ['le métro', 'une station', 'un ticket'],
        ['le bus', 'un arrêt', 'un ticket'],
        ['le train', 'une gare', 'un billet'],
        ['l’avion', 'un aéroport', 'un billet'],
      ],
    },
    examples: [
      { fr: 'J’attends le métro **sur le quai**.', note: b('On the platform.', 'Le métro s’arrête le long du quai.') },
      { fr: 'Il y a une **correspondance** à Gare de Lyon.', note: b('You leave one line and take another one.', 'On quitte une ligne et on prend une autre ligne.') },
      { fr: 'J’ai **raté** mon bus !', note: b('I missed it.', 'Le bus est parti sans moi.') },
    ],
  },
  steps: [
    {
      kind: 'match', prompt: b('Wafa has just landed in Paris. Before she takes the metro, here are six useful words.', 'Wafa vient d’arriver à Paris. Avant de prendre le métro, voici six mots utiles.'),
      pairs: [
        ['le quai', b('the platform', 'on y attend le métro')],
        ['la correspondance', b('the change of trains', 'on y change de ligne')],
        ['la sortie', b('the way out', 'par là, on va dans la rue')],
        ['le plan', b('the map', 'il montre toutes les lignes')],
        ['le guichet', b('the ticket office', 'un employé y vend des tickets')],
        ['la place', b('the seat', 'on s’assoit dessus')],
      ],
      learn: b('**Un quai**: where the metro stops, and also the street along a river. In both cases, you are **sur** le quai.', '**Un quai** : là où le métro s’arrête, et aussi la rue au bord d’un fleuve. Dans les deux cas, on est **sur** le quai.'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('Wafa writes to her friend Yann, who lives in Paris. Complete their messages.', 'Wafa écrit à son ami Yann, qui habite à Paris. Complétez leurs messages.'),
      text: 'Bonjour Yann ! Je suis à l’aéroport d’Orly. Comment je vais chez toi ?\n\nBonjour Wafa ! C’est facile. Tu achètes un ___ et tu prends la ___ 14. Tu ___ à Gare de Lyon et là, tu prends la ligne 1.\n\nD’accord, il y a une ___.\n\nOui, une seule. Attention, la ligne 1 va à La Défense ou à Château de Vincennes. Prends le métro ___ Château de Vincennes !\n\nEt après ?\n\nTu descends à la ___ Nation. J’habite à cinq minutes à ___ !',
      gaps: [
        { a: 'ticket', o: ['ticket', 'guichet', 'quai'], why: b('You buy **un ticket**. Le guichet is the place where you buy it.', 'On achète **un ticket**. Le guichet est l’endroit où on l’achète.') },
        { a: 'ligne', o: ['ligne', 'gare', 'station'], why: b('In the metro, **la ligne** has a number: la ligne 14. A station has a name.', 'Dans le métro, **la ligne** a un numéro : la ligne 14. Une station a un nom.') },
        { a: 'changes', o: ['changes', 'montes', 'rates'], why: b('She leaves line 14 for line 1: she **changes**.', 'Elle quitte la ligne 14 pour la ligne 1 : elle **change**.') },
        { a: 'correspondance', o: ['correspondance', 'réponse', 'rencontre'], why: b('Two lines for one trip: there is **une correspondance**.', 'Deux lignes pour un trajet : il y a **une correspondance**.') },
        { a: 'direction', o: ['direction', 'adresse', 'quai'], why: b('**Direction** + the name of the last station: you know which way the metro goes.', '**Direction** + le nom de la dernière station : on sait où va le métro.') },
        { a: 'station', o: ['station', 'ligne', 'direction'], why: b('The metro stops at **la station** Nation.', 'Le métro s’arrête à **la station** Nation.') },
        { a: 'pied', o: ['pied', 'marche', 'métro'], why: b('You walk: **à pied**. But: cinq minutes **de** marche.', 'On marche : **à pied**. Mais : cinq minutes **de** marche.') },
      ],
      learn: b('Look for the word **direction**: the name after it is the **last** station of the line, not the next one.', 'Cherchez le mot **direction** : le nom écrit après est la **dernière** station de la ligne, pas la prochaine.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Getting on or getting off?', 'On monte ou on descend ?'), choices: ['monter', 'descendre'],
      items: [
        { fr: 'Vite, il faut ___ dans le train !', a: 0, why: b('Monter **dans** le train.', 'Monter **dans** le train.') },
        { fr: 'Je vais ___ du bus au prochain arrêt.', a: 1, why: b('Descendre **du** bus.', 'Descendre **du** bus.') },
        { fr: 'Excusez-moi, je voudrais ___ du métro.', a: 1 },
        { fr: 'Il y a trop de monde : impossible de ___ dans ce bus !', a: 0, why: b('**Trop de monde**: too many people.', '**Trop de monde** : le bus est plein.') },
        { fr: 'Montrez votre billet avant de ___ dans l’avion.', a: 0 },
        { fr: 'Terminus ! Tout le monde doit ___.', a: 1, why: b('**Le terminus** is the end of the line: everybody gets off.', '**Le terminus** est la fin de la ligne : le métro ne va pas plus loin.') },
        { fr: 'Le taxi est là. Tu peux ___ dans la voiture.', a: 0 },
        { fr: 'Dans deux minutes, on arrive à Tunis : on va ___ du train.', a: 1 },
        { fr: 'Avec un gros vélo, on ne peut pas ___ dans ce train.', a: 0 },
        { fr: 'Attention quand vous allez ___ de la voiture !', a: 1, why: b('Descendre **de la** voiture.', 'Descendre **de la** voiture.') },
      ],
      learn: b('To get on: **monter dans** le bus. To get off: **descendre du** bus. In Québec, you also hear **débarquer** de l’autobus.', 'On **monte dans** le bus et on **descend du** bus. Au Québec, on entend aussi **débarquer** de l’autobus.'),
    },
    {
      kind: 'talk', who: 'L’employé', prompt: b('At Gare de Lyon, Wafa is looking for line 1. Answer for her.', 'À Gare de Lyon, Wafa cherche la ligne 1. Répondez à sa place.'),
      scene: b('She is going to Nation. She has her ticket, but she is a little lost.', 'Elle va à Nation. Elle a son ticket, mais elle est un peu perdue.'),
      turns: [
        { them: 'Bonjour, madame. Je peux vous aider ?' },
        { say: ['Oui, je vais à Nation. Le métro part de ce quai ?', 'Oui, je vais à Nation. Le métro part de ce guichet ?', 'Oui, je vais à Nation. Le métro part de ce billet ?'], why: b('The metro stops along **le quai**. At le guichet, you buy tickets.', 'Le métro s’arrête le long du **quai**. Au guichet, on achète des tickets.') },
        { them: 'Non, ici, c’est la direction La Défense. Nation, c’est de l’autre côté.' },
        { say: ['Ah ! Je suis sur le mauvais quai.', 'Ah ! Je suis dans la mauvaise gare.', 'Ah ! J’ai le mauvais ticket.'], why: b('The station and the ticket are fine, but the metro goes the other way: **le mauvais quai**.', 'La station et le ticket sont bons, mais le métro va dans l’autre sens : **le mauvais quai**.') },
        { them: 'Oui, mais ce n’est pas grave. L’autre quai est par là.' },
        { say: ['Merci. Il y a encore un changement ?', 'Merci. Il y a encore un échange ?', 'Merci. Il y a encore une monnaie ?'], why: b('**Un changement** is another word for une correspondance. Un échange: I give you this, you give me that.', '**Un changement** est un autre mot pour une correspondance. Un échange : je donne une chose et je reçois une autre chose.') },
        { them: 'Non, c’est direct. Et c’est à deux stations.' },
        { say: ['Alors, je descends à la deuxième station.', 'Alors, je monte à la deuxième station.', 'Alors, je tombe à la deuxième station.'], why: b('She is in the metro and she arrives: **descendre**. Tomber is to fall.', 'Elle est dans le métro et elle arrive : elle **descend**. Tomber, c’est un accident.') },
        { them: 'C’est ça. Vite, votre métro arrive !' },
        { say: ['Au revoir ! Je ne veux pas le rater.', 'Au revoir ! Je ne veux pas le perdre.', 'Au revoir ! Je ne veux pas le casser.'], why: b('To miss a metro is **rater** le métro. Perdre is to lose something, for example a ticket.', 'On **rate** un métro quand on arrive trop tard. On perd un objet, par exemple un ticket.') },
      ],
      learn: b('**C’est direct ?** A useful question on a trip: a direct train has no change.', '**C’est direct ?** Une question utile en voyage : un trajet direct est un trajet sans changement.'),
    },
    {
      kind: 'rank', prompt: b('Wafa has arrived! She tells her mother about the trip. Put it in order.', 'Wafa est arrivée ! Elle raconte son trajet à sa mère. Mettez les phrases dans l’ordre.'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'J’achète mon ticket.', tr: 'I buy my ticket.' },
        { fr: 'J’attends sur le quai.', tr: 'I wait on the platform.' },
        { fr: 'Je monte dans le métro.', tr: 'I get on the metro.' },
        { fr: 'Je descends à Nation.', tr: 'I get off at Nation.' },
        { fr: 'Je prends la sortie numéro 3 et je vois Yann dans la rue.', tr: 'I take exit number 3 and I see Yann in the street.' },
      ],
      why: b('First **monter**, then **descendre**. **La sortie** comes last: it leads to the street.', 'D’abord on **monte**, après on **descend**. **La sortie** est à la fin : elle va vers la rue.'),
      learn: b('**Sortir** gives **la sortie**, **entrer** gives **l’entrée**: two words to look for in every station.', '**Sortir** donne **la sortie**, **entrer** donne **l’entrée** : deux mots à chercher dans toutes les stations.'),
    },
    {
      kind: 'odd', prompt: b('Three words go together. Which one does not?', 'Trois mots vont ensemble. Lequel est différent ?'),
      rounds: [
        { words: ['le quai', 'le bus', 'le train', 'le taxi'], why: b('The other three take you somewhere.', 'Les trois autres sont des moyens de transport.') },
        { words: ['le billet', 'la gare', 'la station', 'l’arrêt'], why: b('The other three are places: a train, a metro or a bus stops there.', 'Les trois autres sont des lieux : un train, un métro ou un bus s’y arrête.') },
        { words: ['à pied', 'en bus', 'en voiture', 'en bateau'], why: b('No vehicle: you walk. And it is the only one with **à**.', 'Il n’y a pas de véhicule : on marche. Et c’est le seul avec **à**.') },
        { words: ['le conducteur', 'le ticket', 'le billet', 'la carte'], why: b('**Le conducteur** drives the bus or the metro: he is a person. You carry the other three with you.', '**Le conducteur** est une personne : il conduit le bus. Les trois autres sont dans votre poche.') },
      ],
      learn: b('**Un ticket** for the metro or the bus, **un billet** for the train or the plane: two words where English has one.', '**Un ticket** pour le métro ou le bus, **un billet** pour le train ou l’avion : ce n’est pas le même mot.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('Yann shows Wafa a letter from his sister, who lives in Québec City. Put each word in its place. Two are not needed.', 'Yann montre à Wafa une lettre de sa sœur, qui habite à Québec. Mettez chaque mot à sa place. Deux sont en trop.'),
      text: 'Québec, le 12 janvier\n\nCher Yann,\n\nIci, à Québec, il n’y a pas de ___ ! Je vais au travail en ___, avec la ligne 800. L’___ est devant ma maison.\n\nLe matin, il y a beaucoup de monde : je n’ai pas de ___ et je reste debout. Et quand il neige, le bus est lent et j’arrive en ___.\n\nLe samedi, avec les enfants, nous prenons le ___ sur le fleuve. Ils adorent regarder l’eau !\n\nBises,\nBéatrice',
      bank: ['heure', 'adresse'],
      gaps: [
        { a: 'métro', why: b('She takes the bus, because Québec City has no **métro**. There is one in Montréal.', 'Elle prend le bus, parce que la ville de Québec n’a pas de **métro**. Il y a un métro à Montréal.') },
        { a: 'bus', why: b('**En bus**. The next lines say « le bus est lent ».', '**En bus**. Plus bas, elle écrit : « le bus est lent ».') },
        { a: 'arrêt', why: b('The bus stops at **l’arrêt**.', 'Le bus s’arrête à **l’arrêt**.') },
        { a: 'place', why: b('No **place**, no seat: she stands. **Rester debout**: to stand.', 'Pas de **place** : elle ne peut pas s’asseoir. **Rester debout** est le contraire d’être assis.') },
        { a: 'retard', why: b('The bus is slow, so she arrives late: **en retard**.', 'Le bus est lent, donc elle arrive après l’heure : **en retard**.') },
        { a: 'bateau', why: b('On a river, you take **le bateau**.', 'Sur un fleuve, on prend **le bateau**.') },
      ],
      learn: b('In Québec, the boat that crosses the river is **le traversier**. In France, people say **le bac** or le ferry.', 'Au Québec, le bateau qui traverse le fleuve s’appelle **le traversier**. En France, on dit **le bac** ou le ferry.'),
    },
    {
      kind: 'rewrite', prompt: b('How do they travel? Say it with « en » or « à ».', 'Comment voyagent-ils ? Dites-le avec « en » ou « à ».'),
      rounds: [
        { from: 'Yann **prend le train** pour aller à Bruxelles.', start: 'Yann va à Bruxelles', answers: ['en train'], why: b('You are inside: **en** train.', 'On est à l’intérieur : **en** train.') },
        { from: 'Je **marche** pour aller à l’école.', start: 'Je vais à l’école', answers: ['à pied'], why: b('Marcher, to walk: you go **à** pied.', 'Marcher, c’est aller **à** pied.') },
        { from: 'Wafa **prend l’avion** pour aller à Tunis.', start: 'Wafa va à Tunis', answers: ['en avion'], why: b('You are inside: **en** avion.', 'On est à l’intérieur : **en** avion.') },
        { from: 'Nous **prenons la voiture** pour aller au marché.', start: 'Nous allons au marché', answers: ['en voiture'], why: b('You are inside: **en** voiture.', 'On est à l’intérieur : **en** voiture.') },
      ],
      learn: b('Inside: **en** bus, **en** avion. In the open air: **à** pied, **à** cheval, **à** vélo. You will also hear « en vélo ».', 'À l’intérieur : **en** bus, **en** avion. À l’air libre : **à** pied, **à** cheval, **à** vélo. On entend aussi « en vélo ».'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Le train pour Lyon part du ___ numéro 4.', options: ['quai', 'guichet', 'billet', 'plan'], point: b('Words of the station', 'Les mots de la gare'), why: b('The train stops along **le quai**. Le guichet sells tickets.', 'Le train s’arrête le long du **quai**. Le guichet vend des billets.') },
      { task: 'same', level: 'A1', fr: 'Pour aller à l’opéra, je dois **prendre un autre métro** à Châtelet.', options: ['changer', 'attendre', 'acheter un plan', 'rater le métro'], point: b('Changing lines', 'Changer de ligne'), why: b('To take another metro is to **changer**.', 'Prendre un autre métro, c’est **changer**.') },
      { task: 'situation', level: 'A1', fr: 'Dans le bus, vous arrivez à votre arrêt, mais il y a beaucoup de monde devant la porte. Vous dites :', options: ['Pardon, je descends ici.', 'Pardon, je monte ici.', 'Pardon, je reste ici.', 'Pardon, j’attends ici.'], point: b('Monter or descendre', 'Monter ou descendre'), why: b('You leave the bus: **je descends**.', 'Vous quittez le bus : **je descends**.') },
      { task: 'gap', level: 'A1', fr: 'Mon train est parti à huit heures et je suis arrivé à huit heures dix. J’ai ___ mon train !', options: ['raté', 'perdu', 'oublié', 'laissé'], point: b('Missing a train', 'Rater un train'), why: b('He arrived too late: **rater** son train. Perdre is for an object.', 'Il est arrivé trop tard : il a **raté** son train. On perd un objet.') },
      { task: 'situation', level: 'A1', fr: 'Vous voulez aller à Lille samedi et revenir dimanche. Au guichet, vous dites :', options: ['Un aller-retour pour Lille, s’il vous plaît.', 'Un aller simple pour Lille, s’il vous plaît.', 'Une correspondance pour Lille, s’il vous plaît.', 'Un arrêt pour Lille, s’il vous plaît.'], point: b('Buying a ticket', 'Acheter un billet'), why: b('There and back: **un aller-retour**.', 'Aller et revenir : **un aller-retour**.') },
    ],
  },
};

export default drill;
