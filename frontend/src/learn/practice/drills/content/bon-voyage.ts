// A2 vocabulary, a story: from the station in Namur to a hotel in Winnipeg, with the wrong suitcase.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'bon-voyage',
  memo: {
    title: b('Station, airport, hotel', 'La gare, l’aéroport, l’hôtel'),
    body: b(
      'Each place has its own words: read the table column by column.\n\n**The ticket**: un aller simple (one way) or un aller-retour (return).\n\n**The bags**: **enregistrer** a big suitcase before the flight, then **récupérer** it on arrival. You keep your bagage à main with you, in the cabin.\n\n**The time**: the train is **à l’heure**, **en avance** or **en retard**. **Rater** a train is to arrive after it has left.\n\n**The hotel**: **réserver** a room, **annuler** if you cannot come, and on the last day **régler la note** (to pay).',
      'Chaque lieu a ses mots : lisez le tableau colonne par colonne.\n\n**Le billet** : un aller simple, ou un aller-retour si vous revenez.\n\n**Les bagages** : on **enregistre** une grande valise avant le vol et on la **récupère** à l’arrivée. On garde son bagage à main avec soi, en cabine.\n\n**L’heure** : le train est **à l’heure**, **en avance** ou **en retard**. Si on arrive trop tard, on **rate** son train.\n\n**L’hôtel** : on **réserve** une chambre, on peut **annuler**, et le dernier jour on **règle la note** (on paie).',
    ),
    table: {
      head: [b('Station', 'La gare'), b('Airport', 'L’aéroport'), b('Hotel', 'L’hôtel')],
      rows: [
        ['la voie, le quai', 'la porte', 'la réception'],
        ['le guichet', 'le comptoir', 'l’accueil'],
        ['monter dans le train', 'embarquer', 'arriver'],
        ['un train direct', 'un vol direct, une escale', 'une nuit, deux nuits'],
      ],
    },
    examples: [
      { fr: 'Vite, je vais **rater** mon train !', note: b('To miss a train: rater. Perdre is to lose.', 'Rater un train : arriver quand il est déjà parti.') },
      { fr: 'Désolé, l’hôtel est **complet**.', note: b('There is no room left.', 'Il n’y a plus de chambre libre.') },
      { fr: 'Je me suis trompé **de** porte.', note: b('I went to the wrong gate.', 'Je suis allé à la mauvaise porte.') },
    ],
  },
  steps: [
    {
      kind: 'match', prompt: b('Thaïs, from Namur, makes statues in snow. Next week she flies to a competition in Winnipeg. First, the words of the trip.', 'Thaïs habite à Namur. Elle fait des statues de neige et elle part à Winnipeg pour un concours. D’abord, les mots du voyage.'),
      pairs: [
        ['le quai', b('the platform', 'on y attend le train')],
        ['le guichet', b('the ticket window', 'on y achète son billet')],
        ['l’embarquement', b('boarding', 'le moment où l’on monte dans l’avion')],
        ['le décollage', b('take-off', 'l’avion quitte le sol')],
        ['l’atterrissage', b('landing', 'l’avion touche le sol')],
        ['une escale', b('a stopover', 'l’avion s’arrête en route')],
        ['le hublot', b('the window of a plane', 'on regarde les nuages à travers')],
      ],
      learn: b('**Un hublot** is the small window of a plane or a boat. The round door of a washing machine has the same name!', '**Un hublot** est la petite fenêtre d’un avion ou d’un bateau. La porte ronde du lave-linge porte le même nom !'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('Departure day. Thaïs writes to her friend Arthur. Choose the right words.', 'Le jour du départ, Thaïs écrit à son ami Arthur. Choisissez les bons mots.'),
      text: 'Arthur ! Je suis à la gare et mon train a vingt minutes de ___.\n\nOh non ! Tu vas ___ ton avion ?\n\nNon, j’ai le temps : il ___ à 13 h 40.\n\nTu as pris un ___ simple ?\n\nNon, un aller-retour : je rentre le 17 février.\n\nC’est un vol direct ?\n\nNon, il y a une ___ de trois heures à Montréal.\n\nEt tes outils ? Tu les gardes avec toi ?\n\nImpossible, les couteaux sont interdits en ___ ! Ils sont dans ma grande valise rouge.',
      gaps: [
        { a: 'retard', o: ['retard', 'tard', 'heure'], why: b('A train has twenty minutes **de retard**. Tard is not a noun: il est tard.', 'Le train a vingt minutes **de retard**. Tard s’emploie autrement : il est tard.') },
        { a: 'rater', o: ['rater', 'perdre', 'oublier'], why: b('To miss a plane: **rater** un avion. Perdre is for keys, not for planes.', '**Rater** un avion : arriver après son départ. On perd ses clés, pas un avion.') },
        { a: 'décolle', o: ['décolle', 'atterrit', 'descend'], why: b('She will take this plane: it leaves the ground, it **décolle**.', 'Elle va prendre cet avion : il quitte le sol, il **décolle**.') },
        { a: 'aller', o: ['aller', 'départ', 'chemin'], why: b('**Un aller simple**: a one-way ticket. The other choice is un aller-retour.', '**Un aller simple** : on part, et on ne revient pas avec ce billet. L’autre choix est un aller-retour.') },
        { a: 'escale', o: ['escale', 'échelle', 'étagère'], why: b('**Une escale**: the plane stops on the way. Une échelle is a ladder.', '**Une escale** : l’avion s’arrête en route. On monte sur une échelle, on range des livres sur une étagère.') },
        { a: 'cabine', o: ['cabine', 'cabinet', 'chambre'], why: b('**La cabine** is where the passengers sit. Big suitcases travel in the hold, la soute.', '**La cabine** : la partie de l’avion où sont les passagers. Les grandes valises voyagent en dessous, dans la soute.') },
      ],
      learn: b('**Rater** un train is everyday French, **manquer** un train is more formal. **Perdre** is for a thing that you cannot find.', '**Rater** un train est courant, **manquer** un train est plus soigné. On **perd** un objet : on ne sait plus où il est.'),
    },
    {
      kind: 'talk', who: 'L’agent', prompt: b('At the airport, Thaïs goes to the counter. Answer for her.', 'À l’aéroport, Thaïs va au comptoir. Répondez à sa place.'),
      scene: b('She loves looking at the clouds, and her suitcase is full of tools.', 'Elle adore regarder les nuages, et sa valise est pleine d’outils.'),
      turns: [
        { them: 'Bonjour. Vous avez des bagages ?' },
        { say: ['Oui, une valise à enregistrer.', 'Oui, une valise à inscrire.', 'Oui, une valise à vérifier.'], why: b('To check in a suitcase: **enregistrer** une valise. Vérifier is to make sure that something is right.', 'Avant le vol, on **enregistre** une valise. On inscrit une personne à un cours.') },
        { them: 'Elle pèse 26 kilos. Le maximum est de 23 kilos.' },
        { say: ['Trop lourde ? D’accord, je sors mes grosses bottes.', 'Trop large ? D’accord, je sors mes grosses bottes.', 'Trop forte ? D’accord, je sors mes grosses bottes.'], why: b('26 kilos: it is a matter of weight, so **lourde**. Large is wide.', '26 kilos : on parle du poids, donc **lourde**. Large parle de la taille.') },
        { them: 'Parfait. Vous préférez quelle place ?' },
        { say: ['Côté hublot, pour voir les nuages.', 'Côté couloir, pour voir les nuages.', 'Côté tapis, pour voir les nuages.'], why: b('**Côté hublot**: a window seat. Côté couloir is an aisle seat.', '**Côté hublot** : on voit dehors. Côté couloir, on peut se lever facilement.') },
        { them: 'Voici votre carte d’embarquement.' },
        { say: ['Merci. On embarque à quelle heure ?', 'Merci. On embauche à quelle heure ?', 'Merci. On embrasse à quelle heure ?'], why: b('**Embarquer**: to board. Embaucher is to hire, embrasser is to kiss.', '**Embarquer** : monter dans l’avion. Embaucher, c’est donner un emploi. Embrasser, c’est donner un baiser.') },
        { them: 'À 13 heures, porte 12. Bon voyage, Madame !' },
        { say: ['Merci, bonne journée !', 'Merci, bon voyage à vous !', 'Merci, bon vol à vous !'], why: b('The agent stays at the airport: wish them **une bonne journée**.', 'L’agent ne part pas, il reste à l’aéroport : souhaitez-lui **une bonne journée**.') },
      ],
      learn: b('The bag that you keep with you in the plane is **un bagage à main**. **Un sac à main** is a handbag.', 'Le bagage que l’on garde avec soi dans l’avion est **un bagage à main**. **Un sac à main** contient les clés, le téléphone, l’argent.'),
    },
    {
      kind: 'rank', prompt: b('Put the steps of the journey in order.', 'Mettez les étapes du voyage dans l’ordre.'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'Je réserve mon billet.', tr: 'I book my ticket.' },
        { fr: 'J’enregistre ma valise.', tr: 'I check in my suitcase.' },
        { fr: 'J’embarque, porte 12.', tr: 'I board at gate 12.' },
        { fr: 'L’avion décolle.', tr: 'The plane takes off.' },
        { fr: 'L’avion atterrit.', tr: 'The plane lands.' },
        { fr: 'Je récupère ma valise.', tr: 'I collect my suitcase.' },
      ],
      why: b('**Enregistrer** is at the beginning, **récupérer** at the end. Between the two, the suitcase travels without you.', 'On **enregistre** sa valise au début, on la **récupère** à la fin. Entre les deux, elle voyage sans vous.'),
      learn: b('In **atterrir** you can see **la terre**: the plane comes back to the ground. A plane that lands on the sea **amerrit**.', 'Dans **atterrir**, il y a **la terre** : l’avion revient au sol. Un avion qui se pose sur la mer **amerrit**.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('In the plane, Thaïs reads the email from her hotel again. Complete it. Two words are not needed.', 'Dans l’avion, Thaïs relit le mail de son hôtel. Complétez-le. Deux mots sont en trop.'),
      text: 'Objet : votre réservation à l’Hôtel des Deux Rivières\n\nBonjour Madame,\n\nNous confirmons votre réservation : une chambre pour une ___, du 12 au 17 février. Vous restez donc cinq ___ à Winnipeg.\n\nLe petit déjeuner est ___ dans le prix.\n\nLa chambre est ___ à partir de 15 heures. Votre avion arrive tard ? Pas de problème : la ___ est ouverte jour et nuit.\n\nVos projets changent ? Vous pouvez ___ jusqu’au 10 février.\n\nÀ bientôt !',
      bank: ['complet', 'valise'],
      gaps: [
        { a: 'personne', why: b('**Une chambre pour une personne**, or une chambre simple: a single room. For two: une chambre double.', '**Une chambre pour une personne**, ou une chambre simple. Pour deux, on demande une chambre double.') },
        { a: 'nuits', why: b('A hotel counts the **nuits**: from the 12th to the 17th, five nights.', 'Un hôtel compte les **nuits** : du 12 au 17, cela fait cinq nuits.') },
        { a: 'compris', why: b('**Compris dans le prix**: you pay nothing more for it.', '**Compris dans le prix** : vous ne payez rien de plus.') },
        { a: 'libre', why: b('**Libre**: ready for a new guest. The last one has left.', '**Libre** : le client d’avant est parti, vous pouvez entrer.') },
        { a: 'réception', why: b('**La réception**: the desk where you get your key.', '**La réception** : l’endroit où l’on vous donne la clé.') },
        { a: 'annuler', why: b('**Annuler** une réservation: to cancel it.', '**Annuler** une réservation : dire que finalement, on ne vient pas.') },
      ],
      learn: b('At a hotel, **compris** means already in the price, and **complet** means that there is no room left.', 'À l’hôtel, **compris** veut dire déjà dans le prix, et **complet** veut dire qu’il n’y a plus de chambre.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Since this morning, Thaïs has heard all these sentences. Where?', 'Depuis ce matin, Thaïs a entendu toutes ces phrases. Où ?'), choices: ['à la gare', 'à l’aéroport', 'à l’hôtel'],
      items: [
        { fr: 'Votre chambre est au troisième étage.', a: 2 },
        { fr: 'Voie 3, attention au départ !', a: 0, why: b('**Une voie** has a number: the train leaves from there.', '**La voie** a un numéro : le train part de là.') },
        { fr: 'Mettez votre ordinateur et votre ceinture dans le bac.', a: 1, why: b('At the security check: **un bac** is a tray for your things.', 'Au contrôle de sécurité, on pose ses affaires dans **un bac**.') },
        { fr: 'Embarquement immédiat, porte 12.', a: 1 },
        { fr: 'Le petit déjeuner est servi de 7 heures à 10 heures.', a: 2 },
        { fr: 'Éloignez-vous du bord du quai, s’il vous plaît.', a: 0, why: b('**Le quai** is the platform: the train is coming in.', 'On attend sur **le quai**. Le train arrive : il faut reculer.') },
        { fr: 'Voici votre clé. L’ascenseur est à droite.', a: 2 },
        { fr: 'Les valises du vol de Montréal sont sur le tapis 3.', a: 1, why: b('**Le tapis**: a rug, and also the belt that brings the suitcases.', '**Le tapis** à bagages apporte les valises aux voyageurs.') },
        { fr: 'Vous restez combien de nuits ?', a: 2 },
        { fr: 'La voiture 8 est à l’avant du train.', a: 0, why: b('For passengers, a part of a train is **une voiture**, or un wagon.', '**Une voiture** de train, c’est un wagon pour les voyageurs.') },
      ],
      learn: b('A train leaves from **une voie**, a plane from **une porte**. You get into both in the same way: **monter dans**.', 'Le train part d’**une voie**, l’avion d’**une porte**. Pour les deux, on dit **monter dans** : monter dans le train, dans l’avion.'),
    },
    {
      kind: 'order', prompt: b('In her room, Thaïs opens the red suitcase: eight pairs of socks and a speech, but no tools! She calls the airport. Build her sentence. One word is not needed.', 'Dans sa chambre, Thaïs ouvre la valise rouge : huit paires de chaussettes et un discours, mais pas d’outils ! Elle appelle l’aéroport. Construisez sa phrase. Un mot est en trop.'),
      words: ['Je', 'me', 'suis', 'trompée', 'de', 'valise'], extra: ['la'], tr: 'I took the wrong suitcase.',
      explain: b('**Se tromper de valise**: to take the wrong suitcase. Trompée has an e because Thaïs is a woman.', '**Se tromper de valise** : prendre la valise d’une autre personne. Trompée prend un e, parce que Thaïs est une femme.'),
      learn: b('**Se tromper de** + a noun without an article: **se tromper de train**, de porte, de numéro. Very useful on the phone!', '**Se tromper de** + un nom sans article : **se tromper de train**, de porte, de numéro. Très utile au téléphone !'),
    },
    {
      kind: 'rewrite', prompt: b('The other suitcase belongs to M. Toupin, in the room next door: he is the president of the jury! Thaïs tells Arthur everything. Give her the exact word.', 'L’autre valise est à M. Toupin, dans la chambre d’à côté : c’est le président du jury ! Thaïs raconte tout à Arthur. Donnez-lui le mot précis.'),
      rounds: [
        { from: 'L’avion **est parti** à l’heure. (déc…)', start: 'L’avion a', answers: ['décollé à l’heure'], why: b('For a plane, the exact verb is **décoller**: il a décollé.', 'Pour un avion, le verbe précis est **décoller** : il a décollé.') },
        { from: 'À Winnipeg, il **a touché le sol** à minuit. (att…)', start: 'À Winnipeg, il a', answers: ['atterri à minuit'], why: b('**Atterrir** has two t and two r: il a atterri.', '**Atterrir** prend deux t et deux r : il a atterri.') },
        { from: 'Heureusement, j’avais réservé : l’hôtel **n’avait plus de chambre**. (com…)', start: 'Heureusement, j’avais réservé : l’hôtel était', answers: ['complet'], why: b('No room left: the hotel is **complet**. A train can be complet too.', 'Il n’y a plus de place : l’hôtel est **complet**. Un train aussi peut être complet.') },
        { from: 'Et ce matin, j’ai **repris** ma valise ! (réc…)', start: 'Et ce matin, j’ai', answers: ['récupéré ma valise'], why: b('**Récupérer** sa valise: to get it back.', '**Récupérer** sa valise : l’avoir de nouveau.') },
      ],
      learn: b('**Récupérer** is to get something back: sa valise, un colis. It is also to rest after an effort: **J’ai besoin de récupérer.**', '**Récupérer**, c’est reprendre quelque chose : sa valise, un colis. C’est aussi se reposer après un effort : **J’ai besoin de récupérer.**'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'situation', level: 'A2', fr: 'Thaïs a gagné le deuxième prix ! C’est le dernier matin et elle veut payer l’hôtel. Elle dit :', options: ['Je voudrais régler la note, s’il vous plaît.', 'Je voudrais réserver la note, s’il vous plaît.', 'Je voudrais annuler la note, s’il vous plaît.', 'Je voudrais enregistrer la note, s’il vous plaît.'], point: b('At the hotel', 'À l’hôtel'), why: b('**Régler la note**: to pay the hotel bill.', '**Régler la note** : payer l’hôtel avant de partir.') },
      { task: 'gap', level: 'A2', fr: 'Le 17 février, elle prend son vol ___ : elle est contente de revoir la Belgique.', options: ['retour', 'arrière', 'aller', 'simple'], point: b('Tickets: one way or return', 'Les billets : aller simple, aller-retour'), why: b('She goes home: **le vol retour**. Le vol aller was the first one.', 'Elle rentre chez elle : c’est **le vol retour**. Le vol aller, c’était le premier.') },
      { task: 'gap', level: 'A2', fr: 'Dans l’avion, elle met son sac sous le siège et elle ___ sa ceinture.', options: ['attache', 'arrête', 'allume', 'appuie'], point: b('In the plane', 'Dans l’avion'), why: b('**Attacher sa ceinture**: to fasten your seat belt.', '**Attacher sa ceinture** : la fermer autour de soi avant le départ.') },
      { task: 'same', level: 'A2', fr: 'À Bruxelles, le train de 10 h 12 est **supprimé** à cause de la neige.', options: ['annulé', 'retardé', 'complet', 'réservé'], point: b('Trouble on the way', 'Les problèmes de transport'), why: b('**Supprimé**, or **annulé**: this train does not run at all. Retardé: it will come later.', '**Supprimé**, ou **annulé** : ce train ne part pas du tout. Un train retardé part plus tard.') },
      { task: 'gap', level: 'A2', fr: 'Le train suivant pour Namur part de la ___ 4 dans dix minutes.', options: ['voie', 'porte', 'rue', 'chambre'], point: b('At the station', 'À la gare'), why: b('A train leaves from **une voie**. La porte is for a plane.', 'Un train part d’**une voie**. La porte, c’est pour un avion.') },
    ],
  },
};

export default drill;
