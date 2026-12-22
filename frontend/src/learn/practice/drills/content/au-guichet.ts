// B1 vocabulary, a story: a wedding file at the town hall, from the list of papers to the signature.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'au-guichet',
  memo: {
    title: b('Words that open the counter', 'Les mots qui ouvrent le guichet'),
    body: b(
      '**Un dossier** is all the papers you hand in, **une pièce** is one of these papers, **un formulaire** is the page you fill in.\n\n**Learn the verb with its noun**: remplir un formulaire, cocher une case, fournir un justificatif, joindre une photocopie, déposer un dossier.\n\n**Two traps**: **un délai** is the time you have, not a delay. The office that **délivre** a document gives it to you officially: it does not bring it to your home.',
      '**Un dossier**, ce sont tous les papiers que vous remettez ; **une pièce** est un de ces papiers ; **un formulaire** est la page à remplir.\n\n**Apprenez le verbe avec son nom** : remplir un formulaire, cocher une case, fournir un justificatif, joindre une photocopie, déposer un dossier.\n\n**Deux pièges** : **un délai** est le temps dont on dispose, pas un retard. Le service qui **délivre** un document le donne officiellement : il ne l’apporte pas chez vous.',
    ),
    table: {
      head: [b('The office asks', 'On vous demande'), b('You show', 'Vous montrez')],
      rows: [
        [b('who you are', 'qui vous êtes'), 'une pièce d’identité : une carte d’identité, un passeport'],
        [b('where you live', 'où vous habitez'), 'un justificatif de domicile : une facture, une quittance de loyer'],
        [b('where and when you were born', 'où et quand vous êtes né'), 'un acte de naissance'],
        [b('if you have handed in your file', 'si vous avez déposé votre dossier'), 'un reçu, un récépissé'],
      ],
    },
    examples: [
      { fr: 'Votre dossier est **incomplet** : il **manque** une signature.', note: b('Il manque: something is not there.', 'Il manque : une chose n’est pas là.') },
      { fr: 'Ma carte est **périmée**, je dois la **renouveler**.', note: b('Périmé: no longer valid. The opposite is valable, or en cours de validité.', 'Périmé : qui n’est plus valable. Le contraire : en cours de validité.') },
      { fr: '**Veuillez** joindre une photocopie.', note: b('Veuillez + infinitive: the polite order of official letters.', 'Veuillez + infinitif : l’ordre poli des lettres officielles.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'notice', title: b('Grenoble town hall', 'Ville de Grenoble, service de l’état civil'),
      prompt: b('Rima and Étienne want to get married in June. First, the list of papers. Choose the right words.', 'Rima et Étienne veulent se marier en juin. D’abord, la liste des papiers. Choisissez les bons mots.'),
      text: 'VOTRE MARIAGE : LES DOCUMENTS À FOURNIR\n\n1. Une ___ d’identité en cours de validité pour chacun de vous\n\n2. Un ___ de domicile de moins de trois mois : facture d’électricité, quittance de loyer\n\n3. Une copie de votre ___ de naissance\n\n4. La liste de vos ___ : deux au minimum, quatre au maximum\n\n5. Le ___ de mariage, rempli et signé\n\nL’un de vous est étranger ? D’autres documents peuvent être demandés.\n\nVous devez prendre ___ pour déposer votre dossier. Tout dossier ___ sera refusé.',
      gaps: [
        { a: 'pièce', o: ['pièce', 'place', 'feuille'], why: b('**Une pièce d’identité**: a passport or an identity card.', '**Une pièce d’identité** : un passeport ou une carte d’identité.') },
        { a: 'justificatif', o: ['justificatif', 'justification', 'jugement'], why: b('**Un justificatif de domicile** proves your address. Une justification is an explanation, and it is feminine.', '**Un justificatif de domicile** prouve votre adresse. Une justification est une explication, et le mot est féminin.') },
        { a: 'acte', o: ['acte', 'action', 'billet'], why: b('**Un acte de naissance**: the official paper that says where and when you were born.', '**Un acte de naissance** : le papier officiel qui dit où et quand on est né.') },
        { a: 'témoins', o: ['témoins', 'témoignages', 'spectateurs'], why: b('**Les témoins** sign the register with the couple.', '**Les témoins** signent le registre avec les mariés.') },
        { a: 'formulaire', o: ['formulaire', 'format', 'formateur'], why: b('You fill in and sign **un formulaire**.', 'On remplit et on signe **un formulaire**.') },
        { a: 'rendez-vous', o: ['rendez-vous', 'réunion', 'rencontre'], why: b('**Prendre rendez-vous**: to make an appointment. No article.', '**Prendre rendez-vous** : fixer un jour et une heure. Sans article.') },
        { a: 'incomplet', o: ['incomplet', 'complet', 'incompris'], why: b('If a paper is missing, the file is **incomplet** and nobody will take it.', 'S’il manque un papier, le dossier est **incomplet**, et on ne l’accepte pas.') },
      ],
      learn: b('**Une pièce** can be a room, a coin or a play. In an office, it is a document: **une pièce d’identité**, **les pièces à fournir**.', '**Une pièce**, c’est aussi une partie d’un logement, un euro en métal ou une œuvre de théâtre. Dans un bureau, c’est un document : **les pièces à fournir**.'),
    },
    {
      kind: 'match', prompt: b('Rima empties her drawer of papers. What is each one for?', 'Rima vide son tiroir à papiers. À quoi sert chacun d’eux ?'),
      pairs: [
        ['une carte de séjour', b('the right to live in the country', 'elle donne le droit d’habiter dans le pays')],
        ['une quittance de loyer', b('proof that the rent has been paid', 'elle prouve qu’on a payé son logement')],
        ['une attestation d’hébergement', b('says that you live in someone’s home', 'elle dit qu’on habite chez quelqu’un')],
        ['un récépissé', b('proof that you have handed in a file', 'il prouve qu’on a déposé un dossier')],
        ['un livret de famille', b('given to the couple on the wedding day', 'on le remet aux mariés le jour du mariage')],
        ['un permis de conduire', b('the right to drive', 'il faut l’avoir pour prendre le volant')],
      ],
      learn: b('Proof of address: **un justificatif de domicile** in France, **une preuve de résidence** in Québec, **une attestation de domicile** in Switzerland.', 'Pour prouver son adresse : **un justificatif de domicile** en France, **une preuve de résidence** au Québec, **une attestation de domicile** en Suisse.'),
    },
    {
      kind: 'categorize', prompt: b('Town hall, Tuesday, 9 a.m. Who does what?', 'Mardi, 9 heures, à la mairie. Qui fait quoi ?'),
      buckets: [b('Rima, in front of the counter', 'Rima, devant le guichet'), b('M. Garnier, behind the counter', 'M. Garnier, derrière le guichet')],
      items: [
        { text: 'prendre un numéro', bucket: 0 }, { text: 'faire la queue', bucket: 0 }, { text: 'remplir un formulaire', bucket: 0 },
        { text: 'fournir un justificatif', bucket: 0 }, { text: 'déposer un dossier', bucket: 0 },
        { text: 'appeler le numéro suivant', bucket: 1 }, { text: 'réclamer un document manquant', bucket: 1 }, { text: 'délivrer un certificat', bucket: 1 },
        { text: 'tamponner un reçu', bucket: 1 }, { text: 'traiter une demande', bucket: 1 },
      ],
      explain: b('**Fournir**: to give what is asked. **Réclamer** a document: to ask for it because it is missing. **Tamponner**: to stamp. **Traiter** a request: to deal with it.', '**Fournir** : donner ce qui est demandé. **Réclamer** un document : le demander parce qu’il manque. **Tamponner** : mettre un tampon. **Traiter** une demande : s’en occuper.'),
      learn: b('**Délivrer** is not to deliver. The town hall **délivre** a certificate (it issues it), a shop **livre** a sofa.', 'Ne confondez pas : la mairie **délivre** un certificat (elle le donne officiellement), un magasin **livre** un canapé (il l’apporte).'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('The night before, Étienne checks everything. A proof of address must be less than three months old. Is it fine?', 'La veille du rendez-vous, Étienne vérifie tout. Un justificatif de domicile doit avoir moins de trois mois. Tout va bien ?'),
      choices: [b('it is fine', 'c’est bon'), b('there is a problem', 'il y a un problème')],
      items: [
        { fr: 'Le passeport de Rima est en cours de validité.', a: 0 },
        { fr: 'La carte d’identité d’un témoin est périmée.', a: 1, why: b('**Périmée**: its date has passed.', '**Périmée** : sa date est passée.') },
        { fr: 'Il manque une signature à la page 3.', a: 1, why: b('**Il manque**: it is not there.', '**Il manque** une signature : elle n’est pas là.') },
        { fr: 'Le nom est écrit en majuscules, comme demandé.', a: 0, why: b('**En majuscules**: in capital letters.', '**En majuscules** : A, B, C, et non a, b, c.') },
        { fr: 'La facture de gaz date d’il y a huit mois.', a: 1, why: b('More than three months: too old.', 'Plus de trois mois : elle est trop ancienne.') },
        { fr: 'Toutes les photocopies sont jointes.', a: 0, why: b('**Jointes**, from **joindre**: they are in the file.', '**Jointes**, du verbe **joindre** : elles sont dans le dossier.') },
        { fr: 'Une case obligatoire est restée vide.', a: 1, why: b('**Une case**: the small box to tick or fill in.', '**Une case** : le petit carré à cocher ou à remplir.') },
        { fr: 'La photocopie du passeport est illisible.', a: 1, why: b('**Illisible**: nobody can read it.', '**Illisible** : on ne peut pas la lire.') },
        { fr: 'Le formulaire est daté et signé.', a: 0 },
        { fr: 'La quittance de loyer est du mois dernier.', a: 0 },
      ],
      learn: b('**Périmé** is for papers, tickets and food: un passeport **périmé**, un yaourt **périmé**. A time limit is **dépassé**: le délai est **dépassé**.', '**Périmé** se dit des papiers, des billets et des aliments : un passeport **périmé**, un yaourt **périmé**. Mais un délai est **dépassé**.'),
    },
    {
      kind: 'talk', who: 'M. Garnier', prompt: b('Number 47! It is their turn. Answer for Rima.', 'Numéro 47 ! C’est leur tour. Répondez à la place de Rima.'),
      scene: b('M. Garnier takes each paper, one by one, very slowly.', 'M. Garnier prend chaque papier, l’un après l’autre, très lentement.'),
      turns: [
        { them: 'Bonjour. C’est pour quoi ?' },
        { say: ['Bonjour. Nous venons déposer un dossier de mariage.', 'Bonjour. Nous venons dépenser un dossier de mariage.', 'Bonjour. Nous venons reposer un dossier de mariage.'], why: b('**Déposer** un dossier: to hand it in. Dépenser is for money.', '**Déposer** un dossier : le donner au service. On dépense de l’argent.') },
        { them: 'Très bien. Vous avez une pièce d’identité ?' },
        { say: ['Oui, voici mon passeport et ma carte de séjour.', 'Oui, voici deux euros et un peu de monnaie.', 'Oui, nous avons un trois-pièces près du parc.'], why: b('Here **une pièce** is a document, not a coin, and not a room.', 'Ici, **une pièce** est un document : ni de la monnaie, ni une partie d’un appartement.') },
        { them: 'Merci. Il me faut aussi un justificatif de domicile.' },
        { say: ['J’ai apporté une facture d’électricité.', 'J’ai apporté une fracture d’électricité.', 'J’ai apporté une addition d’électricité.'], why: b('**Une facture**: what you must pay. Une fracture is a broken bone. L’addition is for a restaurant.', '**Une facture** dit ce que vous devez payer. Une fracture, c’est un os cassé. On demande l’addition au restaurant.') },
        { them: 'Elle est au nom de monsieur. Vous habitez chez lui ?' },
        { say: ['Oui. Il peut signer une attestation d’hébergement.', 'Oui. Il peut signer une arrestation d’hébergement.', 'Oui. Il peut signer une attention d’hébergement.'], why: b('**Une attestation**: a signed paper that says that something is true. Une arrestation is an arrest.', '**Une attestation** : un papier signé qui dit qu’une chose est vraie. Une arrestation, c’est le travail de la police.') },
        { them: 'Parfait. Mais il manque la traduction de votre acte de naissance.' },
        { say: ['Oh ! Quel est le délai pour compléter le dossier ?', 'Oh ! Quel est le retard pour compléter le dossier ?', 'Oh ! Quel est le détail pour compléter le dossier ?'], why: b('You ask how much time you have: **le délai**. Le retard is being late.', 'Vous demandez combien de temps vous avez : **le délai**. Le retard, c’est arriver après l’heure.') },
      ],
      learn: b('**Un délai** is an amount of time: vous avez **un délai de** dix jours. **Dans les délais** means on time.', '**Un délai** est une durée : vous avez **un délai de** dix jours. **Dans les délais** veut dire « à temps ».'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('Three days later, an email. Complete it. Two words are not needed.', 'Trois jours plus tard, un mail. Complétez-le. Deux mots sont en trop.'),
      text: 'Objet : votre dossier de mariage n° 2147\n\nMadame, Monsieur,\n\nNous avons bien ___ votre dossier le 3 avril.\n\nIl y ___ toutefois un document : la traduction de l’acte de naissance de Mme Ghanem. Elle doit être faite par un traducteur ___, c’est-à-dire reconnu par la justice.\n\nVous avez un ___ d’un mois pour nous l’envoyer. Vous pouvez la déposer à l’___ de la mairie, ou la ___ à votre réponse, en format PDF.\n\nSans ce document, nous ne pourrons pas ___ votre demande.\n\nCordialement,\nB. Garnier, service de l’état civil',
      bank: ['retard', 'guichet'],
      gaps: [
        { a: 'reçu', why: b('**Nous avons bien reçu**: the usual first sentence of an official reply.', '**Nous avons bien reçu** : la première phrase habituelle d’une réponse officielle.') },
        { a: 'manque', why: b('**Il y manque** un document: it is not in the file.', '**Il y manque** un document : il n’est pas dans le dossier.') },
        { a: 'assermenté', why: b('**Un traducteur assermenté** has sworn an oath: the translations are official.', '**Un traducteur assermenté** a prêté serment : ses traductions sont officielles.') },
        { a: 'délai', why: b('**Un délai d’un mois**: they have one month.', '**Un délai d’un mois** : ils ont un mois, pas plus.') },
        { a: 'accueil', why: b('**L’accueil**: the desk near the entrance. Guichet does not start with a vowel: au guichet.', '**L’accueil** se trouve près de l’entrée. Guichet ne commence pas par une voyelle : au guichet.') },
        { a: 'joindre', why: b('**Joindre** un document à un mail: to attach it.', '**Joindre** un document à un mail : l’envoyer avec le mail.') },
        { a: 'traiter', why: b('**Traiter une demande**: to deal with it.', '**Traiter une demande** : l’étudier et donner une réponse.') },
      ],
      learn: b('**Il manque** stays singular, even with a plural after it: **il manque** une photo, **il manque** deux signatures.', '**Il manque** reste au singulier, même devant un pluriel : **il manque** une photo, **il manque** deux signatures.'),
    },
    {
      kind: 'rewrite', prompt: b('Rima answers in the language of offices. Replace the words in bold. The first letters are given.', 'Rima répond dans la langue des bureaux. Remplacez les mots en gras. Les premières lettres sont données.'),
      rounds: [
        { from: 'Je peux aussi **donner** une photocopie. (four…)', start: 'Je peux aussi', answers: ['fournir une photocopie'], why: b('**Fournir** un document: to give the one that is asked for.', '**Fournir** un document : donner celui qui est demandé.') },
        { from: 'Mon ancienne carte **n’est plus valable**. (pér…)', start: 'Mon ancienne carte est', answers: ['périmée'], why: b('Carte is feminine: **périmée**, with an e.', 'Carte est un mot féminin : **périmée**, avec un e.') },
        { from: 'J’ai **ajouté** la traduction à ce message. (join…)', start: 'J’ai', answers: ['joint la traduction à ce message'], why: b('**Joindre**: j’ai **joint**, with a t.', '**Joindre** : j’ai **joint**, avec un t.') },
        { from: 'J’ai **mis une croix dans** les deux cases. (coch…)', start: 'J’ai', answers: ['coché les deux cases'], why: b('**Cocher une case**: to tick a box.', '**Cocher une case** : y mettre une croix.') },
      ],
      learn: b('To announce an attached document: **Vous trouverez ci-joint** la traduction. In an email, you can also write **en pièce jointe**.', 'Pour annoncer un document : **Vous trouverez ci-joint** la traduction. Dans un mail, on écrit aussi **en pièce jointe**.'),
    },
    {
      kind: 'rank', prompt: b('The whole adventure in five steps. Put them in order.', 'Toute l’aventure en cinq étapes. Mettez-les dans l’ordre.'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'Rima et Étienne réunissent les papiers de la liste.', tr: 'Rima and Étienne gather the papers on the list.' },
        { fr: 'Ils déposent leur dossier au guichet.', tr: 'They hand in their file at the counter.' },
        { fr: 'La mairie réclame le document manquant.', tr: 'The town hall asks for the missing document.' },
        { fr: 'Rima envoie la traduction.', tr: 'Rima sends the translation.' },
        { fr: 'Dossier complet ! On leur propose le 14 juin, à 8 h 30 du matin.', tr: 'File complete! They are offered 14 June, at 8.30 in the morning.' },
      ],
      why: b('**Réunir** les papiers, **déposer** le dossier, **compléter** le dossier: only then is it **complet**. As for the time of the wedding, nobody is perfect.', '**Réunir** les papiers, **déposer** le dossier, le **compléter** : alors seulement, il est **complet**. Quant à l’heure du mariage, personne n’est parfait.'),
      learn: b('All these steps have one name: **une démarche**, often **des démarches**. On **fait des démarches** pour obtenir un document.', 'Toutes ces étapes ont un nom : **une démarche**, souvent au pluriel. On **fait des démarches** pour obtenir un document.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 225,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Le 14 juin, à 8 h 30, Rima et Étienne ont dit oui. Puis ils ont ___ le registre.', options: ['signé', 'coché', 'dessiné', 'joint'], point: b('Verbs of paperwork', 'Les verbes des démarches'), why: b('The couple and their witnesses **signent** the register.', 'Les mariés et leurs témoins **signent** le registre.') },
      { task: 'gap', level: 'B1', fr: 'Rima veut maintenant le nom d’Étienne sur sa carte de séjour. Elle doit ___ un nouveau formulaire.', options: ['remplir', 'remplacer', 'rembourser', 'remporter'], point: b('Verbs of paperwork', 'Les verbes des démarches'), why: b('**Remplir un formulaire**: to fill it in. Remplacer is to put another one in its place.', '**Remplir un formulaire** : écrire les informations demandées. Remplacer un objet, c’est en mettre un autre à sa place.') },
      { task: 'same', level: 'B1', fr: 'Sans photo récente, la préfecture peut **rejeter** sa demande.', options: ['refuser', 'accepter', 'imprimer', 'corriger'], point: b('Yes or no from the office', 'Les réponses de l’administration'), why: b('**Rejeter une demande**: to say no to it, in official language.', '**Rejeter une demande** : la refuser, dans la langue de l’administration.') },
      { task: 'same', level: 'B1', fr: 'L’employée regarde son agenda : « Il me reste un **créneau** jeudi, à 8 h 30. »', options: ['moment libre', 'dossier urgent', 'bureau vide', 'formulaire vierge'], point: b('Making an appointment', 'Prendre rendez-vous'), why: b('**Un créneau**: a free slot in a diary.', '**Un créneau** : un moment libre dans un agenda.') },
      { task: 'situation', level: 'B1', fr: 'Deux mois plus tard, Rima n’a toujours pas de réponse. Elle écrit à la préfecture :', options: ['Pourriez-vous me dire où en est ma demande ?', 'Pourriez-vous me dire où va ma demande ?', 'Pourriez-vous me dire où est ma demande partie ?', 'Pourriez-vous me dire où j’en suis ma demande ?'], point: b('Following your file', 'Suivre son dossier'), why: b('**Où en est ma demande ?** The set question to know how far things have got.', '**Où en est ma demande ?** C’est la question à poser pour savoir si les choses avancent.') },
    ],
  },
};

export default drill;
