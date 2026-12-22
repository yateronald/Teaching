// A1 vocabulary, a workshop: shops, public places, finding your way in town.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'en-ville',
  memo: {
    title: b('Shops, places, directions', 'Les magasins, les lieux, le chemin'),
    body: b(
      '**The place or the person?** Je vais **à la** boulangerie (the place), but **chez le** boulanger (the person).\n\n**The way.** Allez **tout droit** (straight on). Tournez **à gauche** or **à droite**. Prenez **la première rue**. Traversez **le pont**. Marchez **jusqu’au feu** (as far as the traffic lights), sur **le trottoir** (the pavement).\n\n**Where is it?** **En face de** (across the street from), **à côté de** (next to), **au bout de** (at the end of), **près de** (near), **loin de** (far from).\n\nOne trap: tout **droit** has no e, à **droite** has one.',
      '**Le lieu ou la personne ?** Je vais **à la** boulangerie (le lieu), mais **chez le** boulanger (la personne).\n\n**Le chemin.** Allez **tout droit**. Tournez **à gauche** ou **à droite**. Prenez **la première rue**. Traversez **le pont**. Marchez **jusqu’au feu**, sur **le trottoir**.\n\n**C’est où ?** **En face de** (de l’autre côté de la rue), **à côté de**, **au bout de** (là où la rue finit), **près de**, **loin de**.\n\nUn piège : tout **droit** n’a pas de e, à **droite** en a un.',
    ),
    table: {
      head: [b('You want to…', 'Vous voulez…'), b('Go to…', 'Allez…')],
      rows: [
        [b('post a letter, send a parcel', 'envoyer une lettre, un colis'), 'à la poste'],
        [b('buy medicine', 'acheter un médicament'), 'à la pharmacie'],
        [b('get an official document', 'demander un document officiel'), 'à la mairie'],
        [b('buy a book', 'acheter un livre'), 'à la librairie'],
        [b('borrow a book', 'emprunter un livre'), 'à la bibliothèque'],
      ],
    },
    examples: [
      { fr: 'Allez **tout droit**, puis tournez **à droite**.', note: b('Straight on, then right.', 'Tout droit : sans tourner. À droite : le contraire de à gauche.') },
      { fr: 'La banque est **en face de** la gare.', note: b('You cross the street to go from one to the other.', 'On traverse la rue pour aller de l’une à l’autre.') },
      { fr: 'Je vais **chez** le coiffeur, puis **à** la poste.', note: b('Chez + a person, à + a place.', 'Chez + une personne, à + un lieu.') },
    ],
  },
  steps: [
    {
      kind: 'match', prompt: b('Moussa has just moved to Rennes. His neighbour Nolwenn has made a treasure hunt for him in town. First, learn the places.', 'Moussa vient d’arriver à Rennes. Sa voisine Nolwenn a préparé un jeu de piste en ville pour lui. D’abord, apprenez les lieux.'),
      pairs: [
        ['la mairie', b('the town hall', 'pour se marier, pour demander un passeport')],
        ['la librairie', b('the bookshop', 'pour acheter des livres')],
        ['la bibliothèque', b('the library', 'pour emprunter des livres')],
        ['l’épicerie', b('the small food shop', 'pour acheter du riz, du lait, de l’huile')],
        ['le commissariat', b('the police station', 'le bureau de la police')],
        ['la laverie', b('the launderette', 'pour laver ses vêtements')],
      ],
      learn: b('The town hall is **la mairie** in France, **l’hôtel de ville** in Québec, and often **la maison communale** in Belgium.', 'On dit **la mairie** en France, **l’hôtel de ville** au Québec et souvent **la maison communale** en Belgique.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Three stops in ten minutes! Where does Moussa go?', 'Trois lieux en dix minutes ! Où va Moussa ?'), choices: ['à la poste', 'à la pharmacie', 'à la boulangerie'],
      items: [
        { fr: 'Il veut deux baguettes.', a: 2 },
        { fr: 'Il envoie un colis à sa mère.', a: 0, why: b('**Un colis** is a parcel.', '**Un colis** est une boîte qu’on envoie.') },
        { fr: 'Il a mal à la tête.', a: 1 },
        { fr: 'Il a besoin de timbres.', a: 0, why: b('**Un timbre** is a stamp: you stick it on a letter.', '**Un timbre** se colle sur une lettre.') },
        { fr: 'Il cherche un sirop pour la toux.', a: 1, why: b('**La toux** is a cough. The syrup is a medicine.', '**La toux** : on fait « kof, kof ». Le sirop est un médicament.') },
        { fr: 'Il commande un gâteau d’anniversaire.', a: 2, why: b('Most bakeries sell cakes too: **boulangerie-pâtisserie**.', 'La plupart des boulangers font aussi des gâteaux : **boulangerie-pâtisserie**.') },
        { fr: 'Il attend au guichet avec une lettre.', a: 0, why: b('**Le guichet** is the counter where someone helps you.', 'Au **guichet**, un employé vous aide.') },
        { fr: 'Il a besoin d’un pansement pour son doigt.', a: 1, why: b('**Un pansement** is a plaster.', '**Un pansement** se met sur une petite blessure.') },
        { fr: 'Il a envie d’un pain au chocolat.', a: 2 },
        { fr: 'Il donne une ordonnance du médecin.', a: 1 },
      ],
      learn: b('In France, you can also buy stamps in **un tabac**: **un carnet de timbres** is a small book, usually of twelve.', 'En France, on achète aussi des timbres dans **un tabac** : **un carnet de timbres** en contient souvent douze.'),
    },
    {
      kind: 'table', prompt: b('First clue: « Go and see these people! » Write the name of their shop.', 'Premier indice : « Va voir ces personnes ! » Écrivez le nom de leur magasin.'),
      cols: [b('The person', 'La personne'), b('The shop', 'Le magasin'), b('What you buy', 'Ce qu’on y achète')],
      rows: [
        ['le boulanger', 'la boulangerie', 'du pain'],
        ['le boucher', { a: ['la boucherie', 'boucherie'] }, 'de la viande'],
        ['le poissonnier', { a: ['la poissonnerie', 'poissonnerie'] }, 'du poisson'],
        ['l’épicier', { a: ['l’épicerie', 'épicerie'] }, 'du riz, de l’huile'],
        ['le pâtissier', { a: ['la pâtisserie', 'pâtisserie'] }, 'des gâteaux'],
        ['le libraire', { a: ['la librairie', 'librairie'] }, 'des livres'],
        ['le pharmacien', { a: ['la pharmacie', 'pharmacie'] }, 'des médicaments'],
      ],
      why: b('Many shops end in **-erie**, and they are all feminine: **la** boulangerie, **la** boucherie, **l’**épicerie.', 'Beaucoup de magasins finissent par **-erie**, et ces mots sont féminins : **la** boulangerie, **la** boucherie, **l’**épicerie.'),
      learn: b('**Chez** + the person, **à** + the place: **Je vais chez le boucher**, or **Je vais à la boucherie**. Both mean the same.', '**Chez** + la personne, **à** + le lieu : **Je vais chez le boucher**, ou **Je vais à la boucherie**. Le sens est le même.'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('Second clue: Nolwenn sends the way. Choose the right words.', 'Deuxième indice : Nolwenn envoie le chemin. Choisissez les bons mots.'),
      text: 'Bravo, Moussa ! Maintenant, sors de la boulangerie et va tout ___ jusqu’au feu.\n\nAu feu, tourne ___ gauche, puis ___ le pont. Attention aux vélos !\n\nPrends la deuxième ___ à droite. Elle est toute petite. Va jusqu’au ___ : après, il n’y a plus de maisons.\n\nTu es juste en ___ de l’école ? Très bien. L’indice est sous un banc, à ___ de l’arrêt de bus.\n\nSous le banc ? Il y a un vieux monsieur assis dessus !\n\nDis-lui bonjour : c’est mon père !',
      gaps: [
        { a: 'droit', o: ['droit', 'droite', 'droits'], why: b('**Tout droit**, without e: straight on. À droite is to the right.', '**Tout droit**, sans e : sans tourner. À droite, avec un e, est le contraire de à gauche.') },
        { a: 'à', o: ['à', 'en', 'de'], why: b('You turn **à** gauche, **à** droite.', 'On tourne **à** gauche, **à** droite.') },
        { a: 'traverse', o: ['traverse', 'tourne', 'marche'], why: b('**Traverser** un pont: to cross a bridge.', '**Traverser** un pont : aller de l’autre côté.') },
        { a: 'rue', o: ['rue', 'roue', 'ville'], why: b('You take **une rue** (a street). Une roue is a wheel.', 'On prend **une rue**. Une roue est ronde : un vélo en a deux.') },
        { a: 'bout', o: ['bout', 'but', 'début'], why: b('**Le bout de la rue** is where the street ends.', '**Le bout de la rue** : l’endroit où la rue finit.') },
        { a: 'face', o: ['face', 'côté', 'devant'], why: b('**En face de**: on the other side of the street from.', '**En face de** : de l’autre côté de la rue.') },
        { a: 'côté', o: ['côté', 'face', 'près'], why: b('**À côté de**: next to. Près de has no à.', '**À côté de**. On dit aussi près de, mais sans à.') },
      ],
      learn: b('**Tout droit** and **à droite** sound different: in **droit**, the t is silent; in **droite**, you hear it.', 'À l’oreille : dans tout **droit**, le t est muet ; dans à **droite**, on entend le t.'),
    },
    {
      kind: 'talk', who: 'Une passante', prompt: b('Under the bench, one word: « mairie ». Moussa is lost. Answer for him.', 'Sous le banc, un seul mot : « mairie ». Moussa est perdu. Répondez à sa place.'),
      scene: b('A woman stops in front of the pharmacy to help him. He is on foot.', 'Une dame s’arrête devant la pharmacie pour l’aider. Il est à pied.'),
      turns: [
        { them: 'Vous cherchez quelque chose ?' },
        { say: ['Oui, la mairie, s’il vous plaît.', 'Oui, la mariée, s’il vous plaît.', 'Oui, la marée, s’il vous plaît.'], why: b('**La mairie** is the town hall. La mariée is the bride, la marée is the tide.', 'On cherche **la mairie**. La mariée est la femme qui se marie, la marée est le mouvement de la mer.') },
        { them: 'La mairie ? Elle est assez loin.' },
        { say: ['C’est à combien de minutes à pied ?', 'C’est à combien de minutes au pied ?', 'C’est à combien de minutes en pieds ?'], why: b('On foot: **à pied**. But en bus, en voiture.', 'On marche : on va **à pied**. Mais on va en bus, en voiture.') },
        { them: 'Vingt-cinq minutes. Prenez plutôt le bus.' },
        { say: ['D’accord. Où est l’arrêt ?', 'D’accord. Où est l’arrivée ?', 'D’accord. Où est l’arrière ?'], why: b('The bus stops at **un arrêt** de bus. L’arrivée is the end of a trip or of a race, l’arrière is the back.', 'Le bus s’arrête à **un arrêt** de bus. L’arrivée est la fin du voyage, l’arrière est le contraire de l’avant.') },
        { them: 'Nous sommes devant la pharmacie. L’arrêt est juste en face.' },
        { say: ['Donc, je traverse la rue.', 'Donc, j’entre dans la pharmacie.', 'Donc, je tourne à gauche.'], why: b('**En face** is on the other side of the street: he crosses.', '**En face**, c’est de l’autre côté de la rue : il traverse.') },
        { them: 'Voilà ! Et descendez au troisième arrêt.' },
        { say: ['Le troisième ? Merci, bonne journée !', 'Le treizième ? Merci, bonne journée !', 'Le trentième ? Merci, bonne journée !'], why: b('**Trois**, troisième. Treize gives treizième (13th), trente gives trentième (30th).', '**Trois** donne troisième, treize donne treizième, trente donne trentième.') },
      ],
      learn: b('To ask your way: **Pardon, madame. Pour aller à la mairie, s’il vous plaît ?** Saying **bonjour** first is always welcome.', 'Pour demander son chemin : **Pardon, madame. Pour aller à la mairie, s’il vous plaît ?** Un **bonjour** au début est toujours bienvenu.'),
    },
    {
      kind: 'rank', prompt: b('What does Moussa do next? Put his trip in order.', 'Que fait Moussa ensuite ? Mettez son trajet dans l’ordre.'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'Il attend à l’arrêt de bus.', tr: 'He waits at the bus stop.' },
        { fr: 'Il monte dans le bus.', tr: 'He gets on the bus.' },
        { fr: 'Il descend au troisième arrêt.', tr: 'He gets off at the third stop.' },
        { fr: 'Il traverse la place de la mairie.', tr: 'He crosses the square in front of the town hall.' },
        { fr: 'Il entre dans la mairie.', tr: 'He goes into the town hall.' },
        { fr: 'Il trouve l’indice à l’accueil.', tr: 'He finds the clue at the front desk.' },
      ],
      why: b('Verbs in pairs: **monter** dans le bus, **descendre** du bus; **entrer** dans la mairie, **sortir** de la mairie.', 'Les verbes vont par deux : **monter** dans le bus, **descendre** du bus ; **entrer** dans la mairie, **sortir** de la mairie.'),
      learn: b('**Une place** has two common meanings: a square in town (**la place de la mairie**) and a seat (**une place libre**).', '**Une place** a deux sens courants : en ville, **la place de la mairie** ; dans le bus, **une place libre** pour s’asseoir.'),
    },
    {
      kind: 'rewrite', prompt: b('The last clue is back to front! Say the opposite of the words in bold.', 'Le dernier indice est à l’envers ! Dites le contraire des mots en gras.'),
      rounds: [
        { from: 'Tourne **à droite**.', start: 'Tourne', answers: ['à gauche'], why: b('À droite, **à gauche**.', 'Le contraire de à droite est **à gauche**.') },
        { from: 'La maison est **loin du** marché.', start: 'La maison est', answers: ['près du marché', 'à côté du marché', 'tout près du marché', 'proche du marché'], why: b('Loin de, **près de**. De + le = **du**.', 'Le contraire de loin de est **près de**. De + le = **du**.') },
        { from: 'Va **derrière** l’école.', start: 'Va', answers: ['devant l’école'], why: b('Derrière, **devant**.', 'Le contraire de derrière est **devant**.') },
        { from: 'La porte est **fermée**.', start: 'La porte est', answers: ['ouverte'], why: b('Fermé, **ouvert**. Une porte: ouvert**e**.', 'Le contraire de fermé est **ouvert**. Porte est féminin : ouvert**e**.') },
        { from: '**Sors de** l’immeuble.', answers: ['entre dans l’immeuble', 'rentre dans l’immeuble'], why: b('Sortir de, **entrer dans**.', 'Le contraire de sortir de est **entrer dans**.') },
      ],
      learn: b('**Près de** and **à côté de** both need de: près **du** parc, à côté **de la** gare. **Devant** and **derrière** need nothing: **devant la gare**.', 'Après **près** et **à côté**, il faut **de** : près **du** parc, à côté **de la** gare. Après **devant** et **derrière**, rien : **devant la gare**.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('12, rue des Lilas… but that is where Moussa lives! His neighbours are there with a cake and a little guide. Complete it. Two words are not needed.', '12, rue des Lilas… mais c’est l’adresse de Moussa ! Ses voisins l’attendent avec un gâteau et un petit guide. Complétez-le. Deux mots sont en trop.'),
      text: 'Bienvenue dans ton nouveau ___, Moussa !\n\nLe ___ : le samedi matin, sur la place. Fruits, légumes, fromages et fleurs.\n\nLa ___ : prends ton maillot de bain et ton bonnet.\n\nLe ___ : des films en français tous les soirs.\n\nLe ___ : de l’herbe, des arbres et des bancs, à cinq minutes à pied.\n\nLa ___ : tu veux voir la mer ? Saint-Malo est à une heure de train.\n\nL’___ : ouvert jour et nuit, si c’est très grave.\n\nEt au premier étage, chez Nolwenn : du café et des amis !',
      bank: ['pont', 'librairie'],
      gaps: [
        { a: 'quartier', why: b('**Le quartier** is the part of the town where you live.', '**Le quartier** est la partie de la ville où l’on habite.') },
        { a: 'marché', why: b('On Saturday morning, outside, with fruit and cheese: **le marché**.', 'Le samedi matin, dehors, avec des fruits et des fromages : **le marché**.') },
        { a: 'piscine', why: b('You need a swimsuit and a cap: **la piscine**.', 'On y nage, avec un maillot et un bonnet : **la piscine**.') },
        { a: 'cinéma', why: b('Films are shown at **le cinéma**.', 'On voit des films au **cinéma**.') },
        { a: 'parc', why: b('Grass, trees and benches: **le parc**.', 'De l’herbe, des arbres et des bancs : **le parc**.') },
        { a: 'gare', why: b('The train leaves from **la gare**.', 'Le train part de **la gare**.') },
        { a: 'hôpital', why: b('For something serious, day and night: **l’hôpital**.', 'C’est grave ? On va à **l’hôpital**, le jour ou la nuit.') },
      ],
      learn: b('**La gare** is for trains, **la station** is for the metro, **l’arrêt** is for the bus.', '**La gare**, c’est pour le train ; **la station**, pour le métro ; **l’arrêt**, pour le bus.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Il y a trop de voitures ! Marche sur le ___, pas dans la rue.', options: ['trottoir', 'tiroir', 'tapis', 'toit'], point: b('In the street', 'Dans la rue'), why: b('People walk on **le trottoir**, the pavement.', 'Les piétons marchent sur **le trottoir**.') },
      { task: 'gap', level: 'A1', fr: 'Je n’achète pas mes livres : je vais à la ___.', options: ['bibliothèque', 'librairie', 'papeterie', 'pharmacie'], point: b('Shops and public places', 'Les magasins et les lieux publics'), why: b('You borrow books at **la bibliothèque**. La librairie sells them.', 'On emprunte les livres à **la bibliothèque**. On les achète à la librairie.') },
      { task: 'situation', level: 'A1', fr: 'Dans la rue, vous ne trouvez pas la gare. Vous demandez à une dame :', options: ['Pardon, pour aller à la gare ?', 'Pardon, vous partez en vacances ?', 'Pardon, à quelle heure est le train ?', 'Pardon, vous êtes perdue ?'], point: b('Asking your way', 'Demander son chemin'), why: b('**Pour aller à… ?** asks for the way.', '**Pour aller à… ?** sert à demander son chemin.') },
      { task: 'same', level: 'A1', fr: 'Prenez la première rue **sur votre droite**.', options: ['à droite', 'tout droit', 'à gauche', 'au bout'], point: b('Left, right, straight on', 'À gauche, à droite, tout droit'), why: b('Sur votre droite is **à droite**. Tout droit means straight on.', 'Sur votre droite, c’est **à droite**. Tout droit, c’est sans tourner.') },
      { task: 'error', level: 'A1', fr: '[[Allez tout droite]], puis [[tournez à gauche]] : [[la poste]] est [[à côté du parc]].', answer: 0, fix: 'Allez tout droit', point: b('Left, right, straight on', 'À gauche, à droite, tout droit'), why: b('Straight on is **tout droit**, without e.', 'Sans tourner, c’est **tout droit**, sans e.') },
    ],
  },
};

export default drill;
