// A2 vocabulary, a workshop: a bank account to open, a parcel to pick up.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'a-la-banque-et-a-la-poste',
  memo: {
    title: b('Money and mail', 'L’argent et le courrier'),
    body: b(
      'At the bank: **ouvrir un compte** (to open an account), **retirer** de l’argent (to take money out), **déposer** un chèque (to put it in), **faire un virement** (to send money from one account to another).\n\nAt the post office: **envoyer un colis** (a parcel), coller **un timbre** (a stamp), send a letter **en recommandé**: the person who receives it must sign.\n\nTo pay: **par carte**, or **en espèces**, with des billets (notes) and des pièces (coins).',
      'À la banque : **ouvrir un compte**, **retirer** de l’argent (le prendre), **déposer** un chèque (le mettre sur son compte), **faire un virement** (envoyer de l’argent d’un compte à un autre).\n\nÀ la poste : **envoyer un colis** (un paquet), coller **un timbre**, envoyer une lettre **en recommandé** : la personne qui la reçoit doit signer.\n\nPour payer : **par carte**, ou **en espèces**, avec des billets et des pièces.',
    ),
    table: {
      head: ['', b('The bank', 'La banque'), b('The post office', 'La poste')],
      rows: [
        [b('You collect', 'On retire'), 'de l’argent', 'un colis'],
        [b('You see', 'On voit'), 'un conseiller', 'un facteur, une factrice'],
        [b('A code', 'Un code'), 'le code secret', 'le code postal'],
        [b('A paper', 'Un papier'), 'un reçu', 'un avis de passage'],
      ],
    },
    examples: [
      { fr: 'Je vais **retirer** 40 euros **au distributeur**.', note: b('At the cash machine.', 'La machine donne des billets.') },
      { fr: 'Elle est venue **retirer** son colis.', note: b('The same verb: to collect.', 'Le même verbe : elle vient le chercher.') },
      { fr: 'Je l’envoie **en recommandé**.', note: b('Registered post.', 'Avec une signature à l’arrivée.') },
    ],
  },
  steps: [
    {
      kind: 'match', prompt: b('Basma has just moved to Paris. Six words that she will need this week: match them.', 'Basma vient de s’installer à Paris. Voici six mots utiles pour sa semaine : associez-les à leur sens.'),
      pairs: [
        ['un colis', b('a parcel', 'un paquet qui voyage par la poste')],
        ['un timbre', b('a stamp', 'on le colle sur l’enveloppe')],
        ['un recommandé', b('a registered letter', 'une lettre qu’on reçoit contre une signature')],
        ['un distributeur', b('a cash machine', 'une machine qui donne des billets')],
        ['un virement', b('a bank transfer', 'de l’argent qui va d’un compte à un autre')],
        ['un prêt', b('a loan', 'de l’argent qu’on devra rendre à la banque')],
      ],
      learn: b('**La monnaie** is change: the coins in your pocket. Money in general is **l’argent**.', '**La monnaie**, ce sont les pièces dans votre poche. En général, on dit **l’argent** : gagner de l’argent, avoir de l’argent.'),
    },
    {
      kind: 'categorize', prompt: b('Basma has ten things to do: some at her bank, the others at the post office. Where does she go?', 'Basma a dix choses à faire : certaines à sa banque, les autres au bureau de poste. Où va-t-elle ?'),
      buckets: [b('to the bank', 'à la banque'), b('to the post office', 'à la poste')],
      items: [
        { text: 'ouvrir un compte', bucket: 0 }, { text: 'acheter des timbres', bucket: 1 },
        { text: 'retirer un colis', bucket: 1 }, { text: 'retirer deux cents euros', bucket: 0 },
        { text: 'demander un prêt', bucket: 0 }, { text: 'envoyer une lettre recommandée', bucket: 1 },
        { text: 'peser un paquet', bucket: 1 }, { text: 'faire un virement', bucket: 0 },
        { text: 'choisir un code secret', bucket: 0 }, { text: 'poster une carte de vœux', bucket: 1 },
      ],
      explain: b('One verb works in both places: **retirer** de l’argent at the bank, **retirer** un colis at the post office. In France, La Poste also has its own bank, La Banque Postale.', 'Un verbe sert aux deux endroits : on **retire** de l’argent à la banque et on **retire** un colis à la poste. En France, La Poste a aussi sa banque : La Banque Postale.'),
      learn: b('A cash machine is **un distributeur** in France, **un guichet automatique** in Québec and **un bancomat** in Switzerland.', 'En France, **un distributeur** donne des billets. Au Québec, on dit **un guichet automatique**, et en Suisse, **un bancomat**.'),
    },
    {
      kind: 'cloze', look: 'notice', title: b('Delivery notice', 'Avis de passage'),
      prompt: b('Basma finds this paper under her door. Choose the right words.', 'Basma trouve ce papier sous sa porte. Choisissez les bons mots.'),
      text: 'Madame Basma Yahia,\n\nNotre ___ est passée ce matin à 10 h 15 avec un ___ de six kilos, mais vous étiez absente.\n\nVous pouvez le ___ à partir de demain au ___ de poste de votre quartier. Apportez cet avis et une pièce d’___. Vous devrez aussi ___ un reçu.\n\n___ : Monsieur Yahia, Tunis',
      gaps: [
        { a: 'factrice', o: ['factrice', 'conseillère', 'caissière'], why: b('**La factrice**, or le facteur, brings letters and parcels to your home.', '**La factrice**, ou le facteur, apporte les lettres et les colis chez vous.') },
        { a: 'colis', o: ['colis', 'timbre', 'compte'], why: b('Six kilos: it is **un colis**. A stamp is much lighter!', 'Six kilos : c’est **un colis**. Un timbre est beaucoup plus léger !') },
        { a: 'retirer', o: ['retirer', 'coller', 'remplir'], why: b('**Retirer un colis**: to collect it.', '**Retirer un colis** : venir le chercher.') },
        { a: 'bureau', o: ['bureau', 'cabinet', 'magasin'], why: b('**Le bureau de poste**: the post office.', 'On dit **le bureau de poste**. Un cabinet est pour un médecin ou un avocat.') },
        { a: 'identité', o: ['identité', 'adresse', 'entrée'], why: b('**Une pièce d’identité** shows your name and your photo.', '**Une pièce d’identité** montre votre nom et votre photo.') },
        { a: 'signer', o: ['signer', 'coller', 'peser'], why: b('**Signer**: she writes her name to say that she has received it.', 'On **signe** pour dire qu’on a bien reçu le colis.') },
        { a: 'Expéditeur', o: ['Expéditeur', 'Facteur', 'Voyageur'], why: b('**L’expéditeur** is the person who sends.', '**L’expéditeur** est la personne qui envoie.') },
      ],
      learn: b('**Une pièce** can be a coin, a room or a play. **Une pièce d’identité** is a passport or an identity card.', '**Une pièce** : de deux euros, d’un appartement ou de théâtre. **Une pièce d’identité** : un passeport ou une carte d’identité.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Take out, put in or send?', 'Prendre, mettre ou faire partir ?'), choices: ['retirer', 'déposer', 'envoyer'],
      items: [
        { fr: 'Je n’ai plus de billets : je vais ___ 50 euros au distributeur.', a: 0 },
        { fr: 'Il faut un timbre pour ___ cette lettre à Québec.', a: 2 },
        { fr: 'Ma tante m’a donné un chèque. Je vais le ___ sur mon compte.', a: 1, why: b('**Sur** mon compte: you put it in.', '**Sur** mon compte : on le met à la banque.') },
        { fr: 'Le distributeur est vide : impossible de ___ de l’argent.', a: 0 },
        { fr: 'Votre colis est arrivé à la poste. Vous pouvez venir le ___.', a: 0, why: b('**Retirer un colis**: to collect it.', '**Retirer un colis** : venir le chercher.') },
        { fr: 'Pour ___ un paquet à vos parents au Canada, écrivez leur adresse ici.', a: 2 },
        { fr: 'Le boulanger a trop d’argent dans sa caisse : il va le ___ à la banque.', a: 1, why: b('The money goes into the bank: **déposer**.', 'L’argent entre à la banque : **déposer**.') },
        { fr: 'Tu préfères ___ un mail ou une carte postale à Yvan ?', a: 2 },
        { fr: 'J’ai reçu 100 euros en billets. Je vais les ___ sur mon compte.', a: 1 },
        { fr: 'Je n’ai pas d’argent sur moi. Je vais en ___ à la banque.', a: 0, why: b('You need some, so you take it out: **retirer**.', 'Il en faut, donc on va le prendre : **retirer**.') },
      ],
      learn: b('On the screen of a machine, you read the nouns: **un retrait** (retirer), **un dépôt** (déposer), **un virement** (virer).', 'Sur l’écran d’une machine, on lit les noms : **un retrait** (retirer), **un dépôt** (déposer), **un virement** (virer).'),
    },
    {
      kind: 'talk', who: 'M. Weber', prompt: b('Basma starts work on Monday: she needs a bank account. Answer for her.', 'Basma commence son travail lundi : il lui faut un compte. Répondez à sa place.'),
      scene: b('Mr Weber is an adviser at the bank.', 'M. Weber est conseiller à la banque.'),
      turns: [
        { them: 'Bonjour, madame. Que puis-je faire pour vous ?' },
        { say: ['Bonjour, je voudrais ouvrir un compte.', 'Bonjour, je voudrais commencer un compte.', 'Bonjour, je voudrais ouvrir un prêt.'], why: b('To open an account: **ouvrir** un compte. For un prêt, a loan, the verb is demander.', 'On **ouvre** un compte. Un prêt, on le demande.') },
        { them: 'Avec plaisir. Vous avez une pièce d’identité sur vous ?' },
        { say: ['Oui, voici mon passeport.', 'Oui, j’ai deux euros.', 'Oui, j’ai trois pièces.'], why: b('Une pièce can be a coin or a room, but **une pièce d’identité** is a document.', 'Une pièce peut être de la monnaie ou une partie de la maison. **Une pièce d’identité** est un document.') },
        { them: 'Merci. Comment allez-vous recevoir votre salaire ?' },
        { say: ['Par virement, à la fin du mois.', 'Par avion, à la fin du mois.', 'Par recommandé, à la fin du mois.'], why: b('Money that goes to an account: **par virement**. A letter goes par avion.', 'L’argent arrive sur le compte **par virement**. Une lettre part par avion.') },
        { them: 'Parfait. Votre carte arrivera dans une semaine, et le code dans une autre lettre.' },
        { say: ['D’accord. Je ne donne mon code secret à personne.', 'D’accord. Je ne donne mon code postal à personne.', 'D’accord. Je ne donne mon compte secret à personne.'], why: b('**Le code secret** goes with the card. Le code postal is part of your address, and un compte is where your money is.', '**Le code secret** va avec la carte. Le code postal est dans votre adresse, et votre argent est sur un compte.') },
      ],
      learn: b('In Québec, the secret code of a card is **le NIP**, short for numéro d’identification personnel.', 'Au Québec, le code secret de la carte s’appelle **le NIP** : numéro d’identification personnel.'),
    },
    {
      kind: 'rank', prompt: b('Basma sends a registered letter to her old landlord. Follow the letter from start to end.', 'Basma envoie une lettre recommandée à son ancien propriétaire. Suivez la lettre du début à la fin.'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'Basma écrit l’adresse sur l’enveloppe.', tr: 'Basma writes the address on the envelope.' },
        { fr: 'Elle donne la lettre à l’employé, au guichet.', tr: 'She gives the letter to the clerk, at the counter.' },
        { fr: 'La lettre voyage toute la nuit.', tr: 'The letter travels all night.' },
        { fr: 'Le facteur sonne chez le destinataire.', tr: 'The postman rings at the home of the person it is for.' },
        { fr: 'Le propriétaire signe et prend la lettre.', tr: 'The landlord signs and takes the letter.' },
        { fr: 'Il ouvre l’enveloppe et lit la lettre.', tr: 'He opens the envelope and reads the letter.' },
      ],
      why: b('With **un recommandé**, the signature comes before the letter: it proves that the person has received it.', 'Avec **un recommandé**, on signe avant de lire : la signature prouve que la lettre est arrivée.'),
      learn: b('**L’expéditeur** sends, **le destinataire** receives. On a parcel, you often see **Exp.** and **Dest.**', '**L’expéditeur** envoie, **le destinataire** reçoit. Sur un colis, on lit souvent **Exp.** et **Dest.**'),
    },
    {
      kind: 'rewrite', prompt: b('Say it with the exact verb. Its first letters are given.', 'Dites-le avec le verbe précis. Ses premières lettres sont données.'),
      rounds: [
        { from: 'J’ai **pris** cent euros au distributeur. (ret…)', start: 'J’ai', answers: ['retiré cent euros au distributeur', 'retiré 100 euros au distributeur'], why: b('**Retirer** de l’argent: to take money out.', '**Retirer** de l’argent : le prendre sur son compte.') },
        { from: 'Il a **mis** ce chèque sur son compte. (dép…)', start: 'Il a', answers: ['déposé ce chèque sur son compte'], why: b('**Déposer** un chèque: to pay it in.', '**Déposer** un chèque : le mettre sur son compte.') },
        { from: 'Vous devez **écrire votre nom et votre adresse sur** ce formulaire. (rem…)', start: 'Vous devez', answers: ['remplir ce formulaire'], why: b('**Remplir** un formulaire: to fill in a form.', '**Remplir** un formulaire : écrire dans toutes les cases.') },
        { from: 'Elle va **rendre l’argent à** son père. (remb…)', start: 'Elle va', answers: ['rembourser son père', 'rembourser l’argent à son père'], why: b('**Rembourser** quelqu’un, without à: to pay someone back.', '**Rembourser** quelqu’un, sans à : lui rendre son argent.') },
      ],
      learn: b('**Prêter** is to lend, **emprunter** is to borrow, **rembourser** is to pay back: three moments of the same story.', 'Mon amie me **prête** 20 euros. Moi, je lui **emprunte** 20 euros. Demain, je la **rembourse**.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('What was in the parcel? Complete Basma’s email to her father. Two words are not needed.', 'Qu’y avait-il dans le colis ? Complétez le mail de Basma à son père. Deux mots sont en trop.'),
      text: 'Objet : tes six kilos\n\nCher papa,\n\nJ’ai fait la ___ pendant une demi-heure à la poste et j’ai enfin ton ___. Six kilos de chaussettes ! Merci, papa, mais il ne fait pas si froid à Paris.\n\nTu as payé 45 euros de ___ d’envoi, et c’est beaucoup trop. Heureusement, j’ai maintenant un ___ en France : demain, je te fais un ___ de 45 euros. Ne dis pas non !\n\nLa prochaine fois, écris-moi une belle lettre avec un joli ___ de Tunisie. Elle entrera facilement dans ma ___ aux lettres.\n\nJe t’embrasse,\nBasma',
      bank: ['distributeur', 'pièce'],
      gaps: [
        { a: 'queue', why: b('**Faire la queue**: to stand in line.', '**Faire la queue** : attendre derrière les autres.') },
        { a: 'colis', why: b('It weighs six kilos: **un colis**.', 'Il pèse six kilos : c’est **un colis**.') },
        { a: 'frais', why: b('**Les frais d’envoi**: what it costs to send something. With this meaning, the word is always plural.', '**Les frais d’envoi** : le prix pour envoyer le colis. Avec ce sens, le mot est toujours au pluriel.') },
        { a: 'compte', why: b('She has opened **un compte**.', 'Elle a ouvert **un compte**.') },
        { a: 'virement', why: b('Money from her account to his: **un virement**.', 'L’argent passe d’un compte à un autre : **un virement**.') },
        { a: 'timbre', why: b('**Un timbre** is stuck on the envelope.', '**Un timbre** se colle sur l’enveloppe.') },
        { a: 'boîte', why: b('**La boîte aux lettres**: the letter box.', 'Les lettres arrivent dans **la boîte aux lettres**.') },
      ],
      learn: b('You pay **par** carte, **par** chèque or **par** virement, but **en** espèces or **en** liquide, with notes and coins.', 'On paie **par** carte, **par** chèque ou **par** virement, mais **en** espèces ou **en** liquide, avec des billets et des pièces.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 225,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Sur l’enveloppe, écrivez le code ___ devant le nom de la ville.', options: ['postal', 'secret', 'bancaire', 'pénal'], point: b('Words of the post office', 'Les mots de la poste'), why: b('**Le code postal** is part of the address. The code of a card is secret.', '**Le code postal** est dans l’adresse. Le code d’une carte est secret.') },
      { task: 'same', level: 'A2', fr: 'Dans ce café, on peut seulement payer **en espèces**.', options: ['avec des billets et des pièces', 'avec une carte bancaire', 'avec un chèque', 'avec un téléphone'], point: b('Ways to pay', 'Les moyens de payer'), why: b('**En espèces**, or en liquide: with notes and coins.', '**En espèces**, ou en liquide : avec des billets et des pièces.') },
      { task: 'gap', level: 'A2', fr: 'Je n’ai pas assez d’argent pour acheter cette maison : je vais demander un ___ à ma banque.', options: ['prêt', 'reçu', 'retrait', 'colis'], point: b('Words of the bank', 'Les mots de la banque'), why: b('The bank lends you money: **un prêt**.', 'La banque vous donne de l’argent, et vous le rendez plus tard : **un prêt**.') },
      { task: 'situation', level: 'A2', fr: 'Vous envoyez un document important. Vous voulez une signature à l’arrivée. Au guichet, vous dites :', options: ['Je voudrais l’envoyer en recommandé.', 'Je voudrais l’envoyer en espèces.', 'Je voudrais le déposer sur mon compte.', 'Je voudrais le retirer au distributeur.'], point: b('At the counter', 'Au guichet'), why: b('**En recommandé**: the person signs when the letter arrives.', '**En recommandé** : la personne signe quand la lettre arrive.') },
      { task: 'gap', level: 'A2', fr: 'Désolée, je n’ai qu’un billet de cinquante euros. Vous avez la ___ ?', options: ['monnaie', 'pièce', 'caisse', 'banque'], point: b('Coins and notes', 'Les pièces et les billets'), why: b('**Avoir la monnaie**: to have the right coins and notes to give back.', '**Avoir la monnaie** : pouvoir rendre les billets et les pièces nécessaires.') },
    ],
  },
};

export default drill;
