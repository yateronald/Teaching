// B1 vocabulary, a workshop: from the verb to its noun, on the way to the polar bears.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'du-verbe-au-nom',
  memo: {
    title: b('The ending gives you the gender', 'La fin du mot donne le genre'),
    body: b(
      'You cannot guess every noun from its verb, but there are families. The ending tells you **le** or **la**.\n\n**Feminine**, nearly always: -tion, -sion, -ure, -ance, -ée (but un musée, un lycée). **Masculine**, when the noun comes from a verb: -ment and -age.\n\nSome nouns are short, without any ending: choisir, **le choix** · partir, **le départ** · essayer, **l’essai**. They are often masculine, but not always: répondre, **la réponse**.\n\nThree traps: **un essai** (a test) and un essayage (for clothes) · **un changement** (a difference) and le change (for money) · **la location** (renting) and le loyer (the rent).',
      'On ne peut pas deviner tous les noms à partir du verbe, mais il y a des familles. La fin du mot vous dit **le** ou **la**.\n\n**Féminin**, presque toujours : -tion, -sion, -ure, -ance, -ée (mais un musée, un lycée). **Masculin**, quand le nom vient d’un verbe : -ment et -age.\n\nCertains noms sont courts, sans terminaison : choisir, **le choix** · partir, **le départ** · essayer, **l’essai**. Ils sont souvent masculins, mais pas toujours : répondre, **la réponse**.\n\nTrois pièges : **un essai** (un test) et un essayage (pour un vêtement) · **un changement** (une différence) et le change (pour l’argent) · **la location** (l’action de louer) et le loyer (la somme).',
    ),
    table: {
      head: [b('Ending', 'Fin du mot'), '', b('Examples', 'Exemples')],
      rows: [
        ['-tion, -sion', 'la', 'réserver, la réservation · décider, la décision'],
        ['-ure', 'la', 'ouvrir, l’ouverture · fermer, la fermeture'],
        ['-ée, -te', 'la', 'arriver, l’arrivée · perdre, la perte · vendre, la vente'],
        ['-ance', 'la', 'naître, la naissance · connaître, la connaissance'],
        ['-ment', 'le', 'payer, le paiement · changer, le changement'],
        ['-age', 'le', 'nettoyer, le nettoyage'],
      ],
    },
    examples: [
      { fr: 'Fermez la porte à clé **à votre départ**.', note: b('The same as: when you leave.', 'C’est-à-dire : quand vous partirez.') },
      { fr: 'Merci de **votre visite**.', note: b('Visiter, une visite: a short noun, and a feminine one.', 'Visiter, une visite : un nom court, et féminin.') },
      { fr: '**Le paiement** se fait en ligne.', note: b('Payer gives le paiement. Le péage is a road toll.', 'Payer donne le paiement. Le péage, c’est sur l’autoroute.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('Agathe runs a travel club in Saint-Boniface, in Winnipeg. She plans in verbs, but a programme needs nouns. Match them.', 'Agathe dirige un club de voyage à Saint-Boniface, à Winnipeg. Elle pense en verbes, mais un programme s’écrit avec des noms. Associez-les.'),
      pairs: [
        ['arriver', 'l’arrivée'],
        ['partir', 'le départ'],
        ['choisir', 'le choix'],
        ['essayer', 'l’essai'],
        ['ouvrir', 'l’ouverture'],
        ['répondre', 'la réponse'],
        ['attendre', 'l’attente'],
      ],
      learn: b('The noun is sometimes shorter than the verb: **choisir, le choix** · **essayer, l’essai** · **acheter, l’achat** · **crier, le cri**.', 'Le nom est parfois plus court que le verbe : **choisir, le choix** · **essayer, l’essai** · **acheter, l’achat** · **crier, le cri**.'),
    },
    {
      kind: 'cloze', look: 'notice', prompt: b('There is no road to Churchill: you go by train or by plane. Choose the nouns of the programme.', 'Aucune route ne va à Churchill : on y va en train ou en avion. Choisissez les noms du programme.'),
      text: 'VOYAGE À CHURCHILL, CHEZ LES OURS POLAIRES\n\nDimanche : ___ du train à midi, gare de Winnipeg\nMardi : ___ à Churchill, après deux nuits dans le train\nMercredi : ___ du musée, puis tour en autobus au bord de la baie\nJeudi : ___ d’un traîneau à chiens (sur roues, s’il n’y a pas de neige)\nSamedi : ___ à Winnipeg\n\n___ de programme possible en cas de mauvais temps\n\n___ auprès d’Agathe avant le 1er septembre',
      gaps: [
        { a: 'Départ', o: ['Départ', 'Partie', 'Partage'], why: b('Partir gives **le départ**. Une partie is a part, or a game.', 'Partir donne **le départ**. Une partie est un morceau, ou un jeu : une partie de cartes.') },
        { a: 'Arrivée', o: ['Arrivée', 'Arrivage', 'Arrivant'], why: b('Arriver gives **l’arrivée**. Un arrivage is a delivery of goods: fish, fruit.', 'Arriver donne **l’arrivée**. Un arrivage, ce sont des produits qui arrivent au marché.') },
        { a: 'Visite', o: ['Visite', 'Visiteur', 'Visitation'], why: b('Visiter gives **la visite**. Le visiteur is the person.', 'Visiter donne **la visite**. Le visiteur est la personne.') },
        { a: 'Essai', o: ['Essai', 'Essayage', 'Essayement'], why: b('**L’essai** of a sledge or a car. L’essayage is for clothes.', 'On fait **l’essai** d’un véhicule. L’essayage, c’est pour les vêtements.') },
        { a: 'Retour', o: ['Retour', 'Retournage', 'Retournement'], why: b('Retourner gives **le retour**. Un retournement is a sudden change.', 'Retourner donne **le retour**. Un retournement est un changement soudain.') },
        { a: 'Changement', o: ['Changement', 'Change', 'Changeage'], why: b('**Un changement** de programme. Le change is for money: un bureau de change.', '**Un changement** de programme. Le change, c’est pour l’argent : un bureau de change.') },
        { a: 'Inscription', o: ['Inscription', 'Inscrivation', 'Description'], why: b('S’inscrire gives **l’inscription**, as décrire gives la description.', 'S’inscrire donne **l’inscription**, comme décrire donne la description.') },
      ],
      learn: b('**Un essai** tests a thing: l’essai d’une voiture. **Un essayage** is for clothes, in **une cabine d’essayage**.', '**Un essai** sert à tester : l’essai d’une voiture. **Un essayage** sert à voir si un vêtement va bien, dans **une cabine d’essayage**.'),
    },
    {
      kind: 'categorize', prompt: b('Le or la? Look at the end of each noun.', 'Le ou la ? Regardez la fin de chaque nom.'),
      buckets: ['le', 'la'],
      items: [
        { text: 'paiement', bucket: 0 }, { text: 'changement', bucket: 0 }, { text: 'nettoyage', bucket: 0 }, { text: 'voyage', bucket: 0 }, { text: 'choix', bucket: 0 },
        { text: 'réservation', bucket: 1 }, { text: 'décision', bucket: 1 }, { text: 'fermeture', bucket: 1 }, { text: 'découverte', bucket: 1 }, { text: 'naissance', bucket: 1 },
      ],
      explain: b('**-ment** and **-age**: le. **-tion**, **-sion**, **-ure** and **-ance**: la. **La découverte** is feminine, like la perte and la vente.', '**-ment** et **-age** : le. **-tion**, **-sion**, **-ure** et **-ance** : la. **La découverte** est un mot féminin, comme la perte et la vente.'),
      learn: b('**-age** is masculine: le voyage, le garage. A few short words are feminine: **la page, la plage, l’image, la cage**.', '**-age** est masculin : le voyage, le garage. Quelques mots courts sont féminins : **la page, la plage, l’image, la cage**.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('How does the noun end?', 'Comment finit le nom ?'), choices: ['-tion', '-ment', '-age'],
      items: [
        { fr: 'inviter', a: 0 },
        { fr: 'déménager', a: 1, why: b('**Un déménagement**: the day when you move house.', '**Un déménagement** : le jour où l’on change de logement.') },
        { fr: 'participer', a: 0 },
        { fr: 'bricoler', a: 2, why: b('**Le bricolage**: small repairs and DIY.', '**Le bricolage** : les petits travaux que l’on fait soi-même.') },
        { fr: 'enregistrer', a: 1, why: b('**L’enregistrement** of the bags, at the airport.', '**L’enregistrement** des bagages, à l’aéroport.') },
        { fr: 'jardiner', a: 2 },
        { fr: 'atterrir', a: 2, why: b('**L’atterrissage**, with -iss- in the middle.', '**L’atterrissage**, avec -iss- au milieu.') },
        { fr: 'traduire', a: 0, why: b('**La traduction**: verbs in -duire give -duction, like produire, la production.', '**La traduction** : les verbes en -duire donnent -duction, comme produire, la production.') },
        { fr: 'remercier', a: 1, why: b('**Un remerciement**: a thank you, with an e in the middle.', '**Un remerciement** : on dit merci. Le e du milieu ne s’entend pas.') },
        { fr: 'expliquer', a: 0, why: b('**Une explication**: -qu- becomes -c-.', '**Une explication** : -qu- devient -c-.') },
        { fr: 'loger', a: 1 },
        { fr: 'repasser', a: 2, why: b('**Le repassage**: ironing.', '**Le repassage** : on enlève les plis des vêtements.') },
      ],
      learn: b('When you do not know the noun, try **-tion** first: it is the most common ending, and these nouns are feminine: **une** invitation.', 'Si vous ne connaissez pas le nom, essayez d’abord **-tion** : c’est une fin très fréquente, et elle est féminine : **une** invitation.'),
    },
    {
      kind: 'talk', who: 'Denis', prompt: b('Denis has just joined the club, and he worries a lot. Answer for Agathe.', 'Denis vient d’entrer au club et il s’inquiète beaucoup. Répondez à la place d’Agathe.'),
      scene: b('It is minus fifteen in Churchill, and the train leaves in two weeks.', 'Il fait moins quinze à Churchill, et le train part dans deux semaines.'),
      turns: [
        { them: 'Agathe ? C’est terrible, je ne trouve plus mon billet de train !' },
        { say: ['Va déclarer la perte à la gare.', 'Va déclarer la perdue à la gare.', 'Va déclarer la perdition à la gare.'], why: b('Perdre gives **la perte**. La perdition is a religious word.', 'Perdre donne **la perte**. La perdition est un mot de la religion.') },
        { them: 'D’accord. Et je préfère la couchette du bas. C’est possible ?' },
        { say: ['Oui, le changement est gratuit.', 'Oui, le change est gratuit.', 'Oui, le changeage est gratuit.'], why: b('To take another berth: **un changement**. Le change is for money.', 'Prendre une autre couchette, c’est **un changement**. Le change concerne l’argent.') },
        { them: 'Et le traîneau à chiens, je dois le payer quand ?' },
        { say: ['Le paiement se fait à l’avance.', 'Le péage se fait à l’avance.', 'La paie se fait à l’avance.'], why: b('Payer gives **le paiement**. Le péage is a road toll, la paie is the money you earn.', 'Payer donne **le paiement**. Le péage est sur l’autoroute, et la paie est le salaire.') },
        { them: 'Moins quinze ! Je n’ai pas de manteau assez chaud.' },
        { say: ['Une boutique, là-bas, propose la location de manteaux.', 'Une boutique, là-bas, propose le loyer de manteaux.', 'Une boutique, là-bas, propose la louée de manteaux.'], why: b('Louer gives **la location**. Le loyer is the money you pay for your home.', 'Louer donne **la location**. Le loyer est la somme que l’on paie pour son logement.') },
        { them: 'Tu es sûre que nous allons voir un ours ?' },
        { say: ['Je l’espère, mais ce n’est pas une promesse !', 'Je l’espère, mais ce n’est pas une promise !', 'Je l’espère, mais ce n’est pas un promis !'], why: b('Promettre gives **une promesse**. Un promis is an old word for a fiancé.', 'Promettre donne **une promesse**. Un promis ou une promise, autrefois, c’était un fiancé ou une fiancée.') },
      ],
      learn: b('**La location** is renting: a car, a coat, a flat. **Le loyer** is the money. And an English location is **un lieu**.', '**La location**, c’est l’action de louer : une voiture, un manteau. **Le loyer**, c’est la somme payée chaque mois pour un logement.'),
    },
    {
      kind: 'table', prompt: b('Write the noun. The article helps you.', 'Écrivez le nom. L’article vous aide.'),
      cols: [b('Verb', 'Verbe'), '', b('Noun', 'Nom')],
      rows: [
        ['acheter', 'un', { a: ['achat'] }],
        ['vendre', 'une', { a: ['vente'] }],
        ['nettoyer', 'un', { a: ['nettoyage', 'nettoiement'] }],
        ['réparer', 'une', { a: ['réparation'] }],
        ['fermer', 'une', { a: ['fermeture'] }],
        ['livrer', 'une', { a: ['livraison'] }],
        ['stationner', 'un', { a: ['stationnement'] }],
        ['connaître', 'une', { a: ['connaissance'] }],
      ],
      why: b('**Une livraison** ends in -aison, like une comparaison. **Une connaissance** can also be a person whom you know a little.', '**Une livraison** finit en -aison, comme une comparaison. **Une connaissance** peut aussi être une personne que l’on connaît un peu.'),
      learn: b('In Canada, a car park is **un stationnement**. In France, people say **un parking**, and le stationnement is the fact of parking.', 'Au Canada, on laisse sa voiture dans **un stationnement**. En France, on dit **un parking**, et le stationnement est l’action de se garer.'),
    },
    {
      kind: 'odd', prompt: b('Three of these nouns are made from a verb. Which one is not?', 'Trois de ces noms viennent d’un verbe. Lequel ne vient pas d’un verbe ?'),
      rounds: [
        { words: ['village', 'lavage', 'partage', 'chauffage'], why: b('Laver, partager, chauffer. **Un village** does not come from a verb.', 'Laver, partager, chauffer. **Un village** ne vient pas d’un verbe.') },
        { words: ['moment', 'logement', 'paiement', 'changement'], why: b('Loger, payer, changer. **Un moment** does not come from a French verb.', 'Loger, payer, changer. **Un moment** ne vient pas d’un verbe français.') },
        { words: ['littérature', 'ouverture', 'lecture', 'signature'], why: b('Ouvrir, lire, signer. **La littérature** does not come from a verb.', 'Ouvrir, lire, signer. **La littérature** ne vient pas d’un verbe.') },
        { words: ['journée', 'arrivée', 'entrée', 'montée'], why: b('Arriver, entrer, monter. **Une journée** comes from jour.', 'Arriver, entrer, monter. **Une journée** vient de jour.') },
      ],
      learn: b('**Lire** gives **la lecture**: reading. An English lecture is **une conférence**, or **un cours** at university.', '**Lire** donne **la lecture**, et **écrire** donne **l’écriture**. Les deux noms sont féminins, comme presque tous les noms en **-ure**.'),
    },
    {
      kind: 'cloze', look: 'article', prompt: b('Agathe tells the story in the club’s newsletter. Complete her article. Two words are not needed.', 'Agathe raconte le voyage dans le journal du club. Complétez son article. Deux mots sont en trop.'),
      text: 'UN OURS À LA GARE\n\nNotre voyage a commencé par trois heures d’___ à la gare de Winnipeg : le train était en retard.\n\nJeudi, le vent était trop fort et le guide a annoncé l’___ de la sortie. Quelle ___ ! Quinze personnes, et pas un seul ours.\n\nLe soir, sur le quai, Denis a pris une photo de sa valise. Derrière la valise, il y avait un ours, un vrai. Tout le monde a sauté dans le train, et le contrôleur a demandé la ___ immédiate des portes.\n\nDenis a déjà reçu trois ___ d’achat pour sa photo. Venez la voir samedi, à notre prochaine ___ !',
      bank: ['naissance', 'signature'],
      gaps: [
        { a: 'attente', why: b('Attendre gives **l’attente**: trois heures d’attente.', 'Attendre donne **l’attente** : trois heures d’attente.') },
        { a: 'annulation', why: b('Annuler gives **l’annulation**: the trip out did not take place.', 'Annuler donne **l’annulation** : la sortie n’a pas eu lieu.') },
        { a: 'déception', why: b('Décevoir gives **la déception**: they had hoped to see a bear.', 'Décevoir donne **la déception** : ils espéraient voir un ours.') },
        { a: 'fermeture', why: b('Fermer gives **la fermeture**: a good idea with a bear on the platform.', 'Fermer donne **la fermeture** : une bonne idée, avec un ours sur le quai.') },
        { a: 'propositions', why: b('Proposer gives **une proposition**: three people want to buy the photo.', 'Proposer donne **une proposition** : trois personnes veulent acheter la photo.') },
        { a: 'réunion', why: b('Se réunir gives **la réunion**: the members of the club meet.', 'Se réunir donne **la réunion** : les membres du club se retrouvent.') },
      ],
      learn: b('**Décevoir, la déception**: you hoped for something better. It has nothing to do with deception, which is **une tromperie**.', '**Décevoir, la déception** : on espérait mieux. **Recevoir, la réception** suit le même modèle.'),
    },
    {
      kind: 'rewrite', prompt: b('Agathe writes short, polite messages. Replace the verb with its noun.', 'Agathe écrit des messages courts et polis. Remplacez le verbe par son nom.'),
      rounds: [
        { from: 'Dites-moi ce que vous **choisissez**.', start: 'Dites-moi votre', answers: ['choix'], why: b('Choisir, **le choix**. It ends in x, even in the singular.', 'Choisir, **le choix**, avec un x même au singulier.') },
        { from: 'Merci de m’avoir **aidée**.', start: 'Merci de votre', answers: ['aide'], why: b('Aider, **une aide**. You can also say merci pour votre aide.', 'Aider, **une aide**. On dit aussi merci pour votre aide.') },
        { from: 'Appelez-moi quand vous **arriverez**.', start: 'Appelez-moi à votre', answers: ['arrivée'], why: b('Arriver, **l’arrivée**. À votre arrivée: when you arrive.', 'Arriver, **l’arrivée**. À votre arrivée : au moment où vous arriverez.') },
        { from: 'Vous avez **réussi** : bravo !', start: 'Bravo pour votre', answers: ['réussite'], why: b('Réussir, **la réussite**: a feminine noun. Un succès means the same, but it does not come from réussir.', 'Réussir, **la réussite** : un nom féminin. Un succès a le même sens, mais ne vient pas du verbe réussir.') },
        { from: 'Nous sommes tristes que Denis **parte**.', start: 'Nous sommes tristes du', answers: ['départ de Denis'], why: b('Partir, **le départ**: du départ de Denis.', 'Partir, **le départ** : du départ de Denis.') },
      ],
      learn: b('With a noun, a message is shorter and more formal: **Dès votre retour**, **À mon arrivée**, **Dans l’attente de votre réponse**.', 'Avec un nom, un message est plus court et plus soigné : **Dès votre retour**, **À mon arrivée**, **Dans l’attente de votre réponse**.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Les clients attendent l’___ du magasin devant la porte.', options: ['ouverture', 'ouvrage', 'ouvrier', 'ouvreur'], point: b('Nouns in -ure', 'Les noms en -ure'), why: b('Ouvrir gives **l’ouverture**. Un ouvrage is a book, or a piece of work.', 'Ouvrir donne **l’ouverture**. Un ouvrage est un livre ou un travail.') },
      { task: 'same', level: 'B1', fr: 'Envoyez-nous un message **dès votre arrivée**.', options: ['dès que vous arriverez', 'avant d’arriver', 'pour arriver', 'si vous arrivez'], point: b('From noun to verb', 'Du nom au verbe'), why: b('**Dès** votre arrivée: as soon as you arrive.', '**Dès** votre arrivée : aussitôt que vous serez là.') },
      { task: 'gap', level: 'B1', fr: 'Le ___ est interdit devant la caserne des pompiers.', options: ['stationnement', 'stationnage', 'stationné', 'stage'], point: b('Nouns in -ment and -age', 'Les noms en -ment et -age'), why: b('Stationner gives **le stationnement**. Un stage is a training period in a company.', 'Stationner donne **le stationnement**. Un stage est une formation dans une entreprise.') },
      { task: 'error', level: 'B1', fr: '[[Le réparation]] [[de la voiture]] [[a coûté]] [[plus cher que prévu]].', answer: 0, fix: 'La réparation', point: b('The gender of the noun', 'Le genre du nom'), why: b('Nouns in **-tion** are feminine: la réparation.', 'Les noms en **-tion** sont féminins : la réparation.') },
      { task: 'gap', level: 'B1', fr: 'Ces chercheurs ont fait une ___ importante : une plante qui soigne la fièvre.', options: ['découverte', 'couverture', 'découvreuse', 'découvrance'], point: b('Nouns in -te', 'Les noms en -te'), why: b('Découvrir gives **une découverte**. Une couverture keeps you warm in bed.', 'Découvrir donne **une découverte**. Une couverture tient chaud au lit.') },
      { task: 'gap', level: 'B1', fr: 'Après des heures de discussion, le jury a pris sa ___.', options: ['décision', 'déception', 'démission', 'division'], point: b('Nouns in -tion and -sion', 'Les noms en -tion et -sion'), why: b('Décider gives **la décision**, and you say prendre une décision.', 'Décider donne **la décision**, et on dit prendre une décision.') },
    ],
  },
};

export default drill;
