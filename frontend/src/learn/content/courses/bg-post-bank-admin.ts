import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write, conj } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Posting a parcel abroad, sending a registered letter, opening a local bank account, and asking for the right receipt all require clear administrative French. This A2 course equips you with essential phrases for the post office, bank counter, and everyday official errands.',
    'Envoyer un colis à l’étranger, poster une lettre recommandée, ouvrir un compte bancaire et demander le bon justificatif demandent un français clair et précis. Ce cours A2 vous donne les formules indispensables pour la poste, la banque et les démarches du quotidien.',
  ),
  outcomes: [
    b('Send parcels and registered letters with confidence at the post office', 'Envoyer un colis ou un courrier recommandé avec assurance au guichet'),
    b('Book an appointment and present required documents to open a bank account', 'Prendre rendez-vous et fournir les pièces pour ouvrir un compte bancaire'),
    b('Understand postal slips and sign for tracked deliveries without stress', 'Comprendre un avis de passage et signer lors d’un retrait de colis'),
    b('Ask clearly for a stamped receipt, bank details (RIB), or proof of payment', 'Demander poliment un reçu, un récépissé, un RIB ou un justificatif'),
  ],
};

const C = 'bg-post-bank-admin';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['sending-parcels-registered-mail', 'envoyer-un-colis-et-recommande'],
    b('At the post office: parcels & mail', 'À la poste : colis et courriers'),
    b('Send a parcel or a registered letter, choose tracking options, and pay postage.', 'Envoyer un colis ou une lettre recommandée, choisir les options de suivi et régler l’affranchissement.'),
    [
      b('Distinguish standard mail, tracked mail, and registered letters', 'Distinguer courrier simple, courrier suivi et lettre recommandée'),
      b('Ask about weight, shipping rates, and delivery times', 'Demander le tarif, le poids et les délais de livraison'),
      b('Complete a postal counter exchange smoothly', 'Mener un échange complet au guichet de la poste'),
    ],
    13,
    [
      card(
        b('Sending mail & parcels', 'Envoyer un courrier ou un colis'),
        b(
          'At **La Poste**, state clearly what you are sending and which level of security you need: **un colis** (parcel), **une lettre suivie** (tracked letter), or **une lettre recommandée avec accusé de réception** (registered letter with signed delivery confirmation). Ask for a box or envelope with **un emballage préaffranchi**.',
          'À **La Poste**, précisez ce que vous envoyez et le niveau de sécurité souhaité : **un colis**, **une lettre suivie**, ou **une lettre recommandée avec accusé de réception**. Demandez une boîte ou une enveloppe déjà prête avec **un emballage préaffranchi**.',
        ),
        {
          table: {
            head: [b('French term', 'Terme français'), b('Meaning', 'Sens')],
            rows: [
              ['affranchir une lettre', b('to put postage on a letter', 'mettre un timbre sur une lettre')],
              ['peser le colis', b('to weigh the parcel', 'vérifier le poids du colis')],
              ['une lettre recommandée', b('a registered letter', 'un courrier avec preuve d’envoi')],
              ['un accusé de réception', b('proof of delivery signed by recipient', 'preuve signée de la remise')],
              ['le délai de livraison', b('delivery timeframe', 'le temps prévu pour l’arrivée')],
            ],
          },
          ex: [
            ['Je voudrais envoyer ce colis en Belgique, s’il vous plaît.', 'I would like to send this parcel to Belgium, please.'],
            ['C’est pour une lettre recommandée avec accusé de réception.', 'It is for a registered letter with proof of delivery.'],
          ],
        },
      ),
      tip(
        b('Tracked vs registered mail', 'Courrier suivi ou recommandé ?'),
        b(
          'Use **courrier suivi** when you only want a tracking number online. Choose **lettre recommandée** for landlords, banks, or official cancellations, because it gives you legal proof of sending and receipt.',
          'Utilisez le **courrier suivi** pour suivre l’acheminement en ligne. Choisissez la **lettre recommandée** pour un propriétaire, une banque ou une résiliation : elle offre une valeur légale.',
        ),
      ),
      flash(
        b('Post office essentials', 'Les mots de la poste'),
        [
          ['un colis', b('a parcel / package', 'un paquet envoyé par la poste')],
          ['un timbre', b('a postage stamp', 'une vignette d’affranchissement')],
          ['une lettre recommandée', b('a registered letter', 'un envoi officiel avec suivi et signature')],
          ['l’adresse du destinataire', b('the recipient’s address', 'l’adresse de la personne qui reçoit')],
          ['les frais d’envoi', b('shipping / postage fees', 'le coût de l’expédition')],
        ],
      ),
      mc(
        P.best,
        [
          'Je voudrais envoyer cette lettre en recommandé avec accusé de réception.',
          'Je voudrais recevoir cette lettre avec un colis.',
          'Je voudrais peser l’adresse du destinataire.',
          'Je voudrais acheter un virement pour la poste.',
        ],
        {
          fr: 'Vous résiliez un abonnement et vous avez besoin d’une preuve officielle de réception :',
          explain: b('Une lettre recommandée avec accusé de réception provides official proof of delivery.', 'La lettre recommandée avec accusé de réception donne une preuve officielle de remise.'),
        },
      ),
      gap(
        P.complete,
        'Bonjour, je voudrais ___ ce colis à Lyon. Il ___ combien pour l’envoyer en tarif normal ?',
        [['envoyer'], ['coûte']],
        {
          choices: [
            ['envoyer', 'retirer', 'signer'],
            ['coûte', 'pèse', 'donne'],
          ],
          explain: b('Use envoyer (to send) and Il coûte combien… ? (How much does it cost…?).', 'On emploie envoyer et Il coûte combien… ? pour demander le tarif.'),
        },
      ),
      pairs(
        P.match,
        [
          ['affranchir', b('to pay postage / stamp', 'payer l’envoi et timbrer')],
          ['le destinataire', b('the recipient', 'la personne qui reçoit')],
          ['l’expéditeur', b('the sender', 'la personne qui envoie')],
          ['le délai de livraison', b('delivery time', 'le temps de transport')],
        ],
      ),
      ord(
        P.order,
        'Est-ce que je peux envoyer ce colis avec un suivi ?',
        {
          tr: b('Can I send this parcel with tracking?', 'Puis-je envoyer ce colis avec un suivi ?'),
          extra: ['reçu'],
          explain: b('Start with Est-ce que je peux + infinitive (envoyer) + object + avec un suivi ?', 'Commencez par Est-ce que je peux + infinitif + objet + avec un suivi ?'),
        },
      ),
      dlg(
        b('At the post office counter', 'Au guichet de la poste'),
        b('You are mailing a birthday parcel to Marseille and comparing delivery speeds.', 'Vous envoyez un colis d’anniversaire à Marseille et vous comparez les tarifs.'),
        [['Vous', 'm'], ['Employée', 'f']],
        [
          [0, {
            options: [
              'Bonjour madame, je voudrais envoyer ce colis à Marseille, s’il vous plaît.',
              'Bonjour madame, je suis un colis pour Marseille.',
              'Bonjour madame, donnez-moi votre adresse à Marseille.',
            ],
            explain: b('Je voudrais envoyer… is polite and natural at any counter.', 'Je voudrais envoyer… est la formule polie adaptée au guichet.'),
          }],
          [1, 'Bonjour ! Posez-le sur la balance, s’il vous plaît. Vous le voulez en envoi standard ou express ?', b('Hello! Put it on the scale, please. Do you want standard or express shipping?', 'Bonjour ! Posez-le sur la balance. En envoi standard ou express ?')],
          [0, {
            options: [
              'En envoi standard, mais avec un numéro de suivi, s’il vous plaît.',
              'En envoi standard, mais sans adresse sur la boîte.',
              'En express, parce que je ne veux rien payer.',
            ],
            explain: b('Asking for standard shipping with a tracking number (un numéro de suivi) is practical and clear.', 'Demander un envoi standard avec un numéro de suivi est clair et courant.'),
          }],
          [1, 'Très bien, il pèse un kilo deux cents. Ça fait neuf euros cinquante.', b('Very well, it weighs 1.2 kilos. That is nine euros fifty.', 'Très bien, il pèse 1,2 kg. Cela fait 9,50 €.')],
        ],
      ),
      mc(
        b('What does « Posez le colis sur la balance » mean?', 'Que signifie « Posez le colis sur la balance » ?'),
        [
          b('Put the parcel on the scale', 'Mettre le colis sur l’appareil qui pèse'),
          b('Write the return address on the back', 'Écrire l’adresse au dos'),
          b('Pay at the automatic machine', 'Payer à la borne automatique'),
          b('Tape the box tightly shut', 'Fermer le carton avec du ruban'),
        ],
        {
          explain: b('La balance is the scale used to weigh parcels and letters.', 'La balance sert à peser les lettres et les colis.'),
        },
      ),
    ],
    [
      b('Use Je voudrais envoyer… to start any request at the post office.', 'Utilisez Je voudrais envoyer… pour toute demande au guichet.'),
      b('une lettre recommandée avec accusé de réception provides official proof of delivery.', 'La lettre recommandée avec accusé de réception donne une preuve officielle de remise.'),
      b('l’expéditeur = sender; le destinataire = recipient.', 'l’expéditeur = qui envoie ; le destinataire = qui reçoit.'),
    ],
    [
      ['un colis', b('a parcel', 'un paquet postal')],
      ['affranchir', b('to stamp / pay postage', 'mettre un timbre ou payer l’envoi')],
      ['un numéro de suivi', b('a tracking number', 'un code pour suivre l’envoi')],
      ['le guichet', b('the counter / service desk', 'le comptoir d’accueil')],
      ['le poids', b('the weight', 'la masse d’un objet')],
    ],
  ),

  lesson(
    C,
    2,
    ['opening-a-bank-account', 'ouvrir-un-compte-bancaire'],
    b('Opening a bank account', 'Ouvrir un compte bancaire'),
    b('Book a bank appointment, present key documents, and ask for a RIB and bank card.', 'Prendre rendez-vous à la banque, présenter les pièces demandées et obtenir un RIB et une carte.'),
    [
      b('Name core banking terms: compte courant, RIB, carte bancaire', 'Nommer les éléments clés : compte courant, RIB, carte bancaire'),
      b('Name required documents: pièce d’identité, justificatif de domicile', 'Citer les justificatifs : pièce d’identité, justificatif de domicile'),
      b('Conjugate recevoir in the present tense', 'Conjuguer recevoir au présent de l’indicatif'),
    ],
    13,
    [
      card(
        b('At the bank: opening an account', 'À la banque : ouvrir un compte'),
        b(
          'To open a **compte courant** (checking account) in France, you usually book **un rendez-vous avec un conseiller** and bring **une pièce d’identité** (ID) and **un justificatif de domicile** (proof of address). Once open, you receive a **RIB** (*Relevé d’Identité Bancaire*) to share your account details for salary or bills.',
          'Pour ouvrir un **compte courant**, on prend en général **un rendez-vous avec un conseiller** et on apporte **une pièce d’identité** et **un justificatif de domicile**. Une fois le compte ouvert, vous recevez un **RIB** (*Relevé d’Identité Bancaire*) pour recevoir votre salaire ou payer vos factures.',
        ),
        {
          ex: [
            ['Je voudrais prendre rendez-vous pour ouvrir un compte courant.', 'I would like to make an appointment to open a checking account.'],
            ['Voici mon passeport et mon justificatif de domicile.', 'Here are my passport and my proof of address.'],
          ],
        },
      ),
      culture(
        b('The famous RIB in France', 'Le fameux RIB en France'),
        b(
          'In France, almost every service (employer, landlord, phone provider, electricity company) asks for your **RIB**. It is a single PDF or paper slip showing your **IBAN** and **BIC**. You can download it straight from your banking app as soon as your account is active.',
          'En France, presque tous les organismes (employeur, propriétaire, opérateur téléphonique, fournisseur d’électricité) demandent votre **RIB**. C’est un document avec votre **IBAN** et votre **BIC**, téléchargeable dès l’ouverture du compte.',
        ),
      ),
      flash(
        b('Banking vocabulary', 'Le vocabulaire de la banque'),
        [
          ['un compte courant', b('a checking account', 'un compte pour les dépenses du jour')],
          ['un justificatif de domicile', b('proof of address', 'une facture ou attestation d’adresse')],
          ['un conseiller bancaire', b('a bank advisor', 'la personne qui gère votre dossier')],
          ['un RIB', b('bank account details slip (IBAN/BIC)', 'relevé d’identité bancaire')],
          ['le code secret', b('the PIN code', 'le code confidentiel de la carte')],
        ],
      ),
      conj(
        'recevoir',
        b('present tense', 'présent'),
        [
          ['je', 'reçois'],
          ['tu', 'reçois'],
          ['il / elle', 'reçoit'],
          ['nous', 'recevons'],
          ['vous', 'recevez'],
          ['ils / elles', 'reçoivent'],
        ],
        {
          given: [0, 3],
          explain: b('Notice the cedilla ç before o (reçois, reçoit, reçoivent) and the stem change recev- for nous/vous.', 'Attention à la cédille ç devant o (reçois, reçoit, reçoivent) et au radical recev- avec nous/vous.'),
        },
      ),
      mc(
        P.best,
        [
          'Voici mon passeport, mon contrat de travail et une facture d’électricité.',
          'Voici mon colis, mon timbre et un accusé de réception.',
          'Voici ma carte postale et ma valise.',
          'Voici mon dessert et l’addition.',
        ],
        {
          fr: 'Le conseiller vous demande une pièce d’identité et un justificatif de domicile :',
          explain: b('An electricity bill (une facture d’électricité) is standard proof of address, and a passport is valid ID.', 'Une facture d’électricité sert de justificatif de domicile, et le passeport est une pièce d’identité.'),
        },
      ),
      sort(
        b('Sort into Documents to bring or Things you receive from the bank.', 'Classez : pièces à apporter ou documents remis par la banque.'),
        [b('You bring', 'Vous apportez'), b('The bank gives you', 'La banque vous remet')],
        [
          ['un passeport', 0],
          ['un justificatif de domicile', 0],
          ['un contrat de travail', 0],
          ['un RIB', 1],
          ['une carte bancaire', 1],
          ['le code secret par courrier', 1],
        ],
      ),
      gap(
        P.complete,
        'Quand est-ce que je ___ ma carte bancaire ? Et est-ce que je peux télécharger mon ___ aujourd’hui ?',
        [['reçois'], ['RIB']],
        {
          choices: [
            ['reçois', 'signe', 'paie'],
            ['RIB', 'colis', 'timbre'],
          ],
          explain: b('Je reçois = I receive; mon RIB = my bank details document.', 'Je reçois = verbe recevoir à la 1re personne ; mon RIB = Relevé d’Identité Bancaire.'),
        },
      ),
      dlg(
        b('With your bank advisor', 'Avec votre conseiller bancaire'),
        b('You are opening your first checking account and asking when your card arrives.', 'Vous ouvrez votre premier compte courant et vous demandez quand arrivera la carte.'),
        [['Conseiller', 'm'], ['Vous', 'f']],
        [
          [0, 'Bonjour madame ! Pour ouvrir votre compte, avez-vous votre pièce d’identité et un justificatif de domicile ?', b('Hello madam! To open your account, do you have your ID and proof of address?', 'Bonjour madame ! Pour ouvrir votre compte, avez-vous votre pièce d’identité et un justificatif de domicile ?')],
          [1, {
            options: [
              'Oui, voici mon passeport et ma facture d’électricité.',
              'Oui, voici mon timbre et mon colis.',
              'Non, j’ai oublié mon compte courant.',
            ],
            explain: b('A passport and utility bill satisfy ID + proof of address.', 'Le passeport et la facture d’électricité répondent exactement à la demande.'),
          }],
          [0, 'Parfait. Votre compte est ouvert ! Voici déjà votre RIB imprimé.', b('Perfect. Your account is open! Here is your printed RIB already.', 'Parfait. Votre compte est ouvert ! Voici déjà votre RIB imprimé.')],
          [1, {
            options: [
              'Merci ! Dans combien de jours est-ce que je reçois ma carte et mon code ?',
              'Merci ! Dans combien de jours est-ce que j’ouvre mon passeport ?',
              'Merci ! Combien pèse la banque aujourd’hui ?',
            ],
            explain: b('Asking Dans combien de jours est-ce que je reçois… ? is clear and natural.', 'Demander Dans combien de jours est-ce que je reçois… ? est naturel et poli.'),
          }],
        ],
      ),
      ord(
        P.order,
        'Je voudrais ouvrir un compte courant cette semaine.',
        {
          tr: b('I would like to open a checking account this week.', 'Je souhaiterais ouvrir un compte courant cette semaine.'),
          extra: ['recevoir'],
          explain: b('Je voudrais + infinitive (ouvrir) + un compte courant + cette semaine.', 'Je voudrais + infinitif (ouvrir) + un compte courant + cette semaine.'),
        },
      ),
    ],
    [
      b('Bring une pièce d’identité and un justificatif de domicile to open an account.', 'Apportez une pièce d’identité et un justificatif de domicile pour ouvrir un compte.'),
      b('Ask for your RIB (Relevé d’Identité Bancaire) to receive your salary or set up bills.', 'Demandez votre RIB pour recevoir un salaire ou régler vos factures.'),
      b('recevoir in the present: je reçois, nous recevons, ils reçoivent.', 'recevoir au présent : je reçois, nous recevons, ils reçoivent.'),
    ],
    [
      ['un compte courant', b('a checking account', 'un compte bancaire principal')],
      ['un justificatif de domicile', b('proof of address', 'un document prouvant votre adresse')],
      ['un conseiller', b('an advisor', 'le chargé de clientèle')],
      ['un RIB', b('bank account details', 'document avec IBAN et BIC')],
      ['recevoir', b('to receive', 'obtenir ce qu’on vous envoie')],
    ],
  ),

  lesson(
    C,
    3,
    ['signing-slips-asking-receipts', 'signer-un-recu-et-justificatifs'],
    b('Signing slips & asking for receipts', 'Signer un bordereau et demander un reçu'),
    b('Collect a missed parcel, sign a delivery slip, and ask politely for a receipt or proof of deposit.', 'Retirer un colis manqué, signer un bordereau et demander poliment un reçu ou une preuve de dépôt.'),
    [
      b('Understand an avis de passage (missed delivery card)', 'Comprendre un avis de passage'),
      b('Distinguish un reçu, un ticket de caisse, and un bordereau', 'Distinguer un reçu, un ticket de caisse et un bordereau'),
      b('Ask politely for a stamped receipt or confirmation', 'Demander poliment un reçu ou une attestation de dépôt'),
    ],
    13,
    [
      card(
        b('Collecting, signing & getting proof', 'Retirer, signer et demander un justificatif'),
        b(
          'If you missed the mail carrier, you find **un avis de passage** in your mailbox. Take it to the post office with **une pièce d’identité** and **signez le bordereau** (sign the slip). Whenever you pay a fee or deposit cash or a form, always ask: **« Est-ce que je peux avoir un reçu, s’il vous plaît ? »**',
          'Si vous n’étiez pas chez vous, vous trouvez **un avis de passage** dans votre boîte aux lettres. Apportez-le au bureau de poste avec **une pièce d’identité** et **signez le bordereau**. Quand vous réglez des frais ou déposez un document, demandez toujours : **« Est-ce que je peux avoir un reçu, s’il vous plaît ? »**',
        ),
        {
          ex: [
            ['J’ai reçu cet avis de passage hier pour un colis.', 'I received this missed-delivery slip yesterday for a parcel.'],
            ['Vous pouvez signer juste ici, en bas du bordereau ?', 'Can you sign right here, at the bottom of the slip?'],
            ['Est-ce que vous pouvez me donner un reçu tamponné, s’il vous plaît ?', 'Could you give me a stamped receipt, please?'],
          ],
        },
      ),
      trap(
        b('Un reçu, un ticket de caisse, or une facture ?', 'Un reçu, un ticket de caisse ou une facture ?'),
        b(
          'Do not confuse **un reçu** (a receipt confirming payment or deposit at a bank/post office/admin desk) with **un ticket de caisse** (a supermarket or shop till receipt) or **une facture** (an invoice or monthly utility bill). Never say *une recette* for receipt — **une recette** means a cooking recipe (or daily takings)!',
          'Ne confondez pas **un reçu** (preuve de paiement ou de dépôt à la banque ou à la poste), **un ticket de caisse** (dans un magasin) et **une facture** (document détaillé). Et n’utilisez jamais *une recette* pour un reçu : une recette sert à cuisiner !',
        ),
      ),
      flash(
        b('Slips & receipts', 'Bordereaux et reçus'),
        [
          ['un avis de passage', b('a missed-delivery slip', 'papier laissé par le facteur')],
          ['un bordereau', b('a delivery / dispatch slip', 'formulaire à signer au guichet')],
          ['un reçu', b('a receipt (payment/deposit proof)', 'preuve écrite d’un paiement ou dépôt')],
          ['tamponner', b('to stamp (with an official seal)', 'apposer un tampon officiel')],
          ['en bas de la page', b('at the bottom of the page', 'dans la partie inférieure')],
        ],
      ),
      mc(
        P.best,
        [
          'Est-ce que je peux avoir un reçu pour ce dépôt, s’il vous plaît ?',
          'Est-ce que je peux avoir une recette pour ce dépôt, s’il vous plaît ?',
          'Est-ce que je peux signer un avis de passage sur mon repas ?',
          'Est-ce que je peux peser le guichet, s’il vous plaît ?',
        ],
        {
          fr: 'Vous venez de déposer un chèque ou des documents importants au guichet :',
          explain: b('Un reçu is the right word for proof of deposit or payment; une recette means recipe.', 'On demande un reçu comme preuve de dépôt ; une recette désigne un plat de cuisine.'),
        },
      ),
      gap(
        P.complete,
        'J’ai trouvé cet ___ de passage dans ma boîte. Où est-ce que je dois ___ pour récupérer mon colis ?',
        [['avis'], ['signer']],
        {
          choices: [
            ['avis', 'reçu', 'timbre'],
            ['signer', 'peser', 'tamponner'],
          ],
          explain: b('un avis de passage = missed-delivery slip; signer = to sign.', 'un avis de passage est le papier du facteur ; signer signifie apposer sa signature.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un avis de passage', b('missed-delivery slip', 'papier laissé quand on est absent')],
          ['un reçu', b('receipt / proof of deposit', 'attestation remise au guichet')],
          ['un ticket de caisse', b('shop till receipt', 'petit papier donné à la caisse')],
          ['une recette', b('a cooking recipe', 'instructions pour cuisiner')],
        ],
      ),
      dlg(
        b('Picking up a missed parcel', 'Retirer un colis avec un avis de passage'),
        b('You are at the post office pickup desk with your missed-delivery card and ID.', 'Vous êtes au guichet retrait avec votre avis de passage et votre pièce d’identité.'),
        [['Vous', 'f'], ['Agent', 'm']],
        [
          [0, 'Bonjour ! Je viens retirer un colis. Voici mon avis de passage et ma carte d’identité.', b('Hello! I am here to pick up a parcel. Here are my slip and my ID card.', 'Bonjour ! Je viens retirer un colis. Voici mon avis de passage et ma carte d’identité.')],
          [1, 'Merci. Je vérifie… Oui, il est bien ici. Pouvez-vous signer dans la case en bas du bordereau ?', b('Thank you. Let me check… Yes, it is here. Can you sign in the box at the bottom of the slip?', 'Merci. Je vérifie… Oui, il est là. Pouvez-vous signer dans la case en bas du bordereau ?')],
          [0, {
            options: [
              'Bien sûr, je signe ici. Est-ce que je peux aussi avoir un reçu pour mon envoi précédent ?',
              'Bien sûr, je cuisine une recette ici.',
              'Non, je préfère signer demain par téléphone.',
            ],
            explain: b('Accepting politely and asking for un reçu is completely natural.', 'Accepter poliment puis demander un reçu est très naturel.'),
          }],
          [1, 'Avec plaisir, je vous l’imprime tout de suite. Voilà votre colis et votre reçu !', b('With pleasure, I will print it right away. Here is your parcel and your receipt!', 'Avec plaisir, je vous l’imprime tout de suite. Voici votre colis et votre reçu !')],
        ],
      ),
      ord(
        P.order,
        'Vous pouvez signer juste ici en bas du bordereau ?',
        {
          tr: b('Can you sign right here at the bottom of the slip?', 'Pouvez-vous signer juste ici en bas du bordereau ?'),
          extra: ['tampon'],
          explain: b('Follow the natural word order: Vous pouvez + signer + juste ici + en bas du bordereau ?', 'Suivez l’ordre naturel : Vous pouvez + signer + juste ici + en bas du bordereau ?'),
        },
      ),
      write(
        b('Ask a friend to pick up your parcel', 'Demander à un ami de retirer un colis'),
        b('Write a short message (30–60 words) to a friend asking if they can pick up a parcel at the post office for you. Mention the avis de passage, your ID copy or signed slip, and ask them to keep the receipt.', 'Écrivez un court message (30–60 mots) à un ami pour lui demander de retirer un colis à la poste à votre place. Mentionnez l’avis de passage, votre pièce d’identité ou procuration signée, et demandez-lui de garder le reçu.'),
        30,
        60,
        [
          b('Polite request to pick up the parcel', 'Demande polie pour retirer le colis'),
          b('Mention of the avis de passage and signature / ID', 'Mention de l’avis de passage et de la signature / pièce d’identité'),
          b('Ask to keep the receipt (le reçu)', 'Demande de garder le reçu'),
        ],
        'Salut Nadia ! Est-ce que tu pourrais passer à la poste demain pour retirer mon colis ? J’ai reçu un avis de passage, et j’ai déjà signé l’autorisation au dos avec une copie de ma carte d’identité. N’oublie pas de demander un reçu au guichet, s’il te plaît. Merci beaucoup !',
        { phrases: ['avis de passage', 'retirer mon colis', 'demander un reçu'] },
      ),
    ],
    [
      b('Bring your avis de passage and une pièce d’identité to collect missed deliveries.', 'Apportez votre avis de passage et une pièce d’identité pour retirer un colis.'),
      b('un reçu (receipt) ≠ une recette (cooking recipe).', 'un reçu (justificatif) ≠ une recette (cuisine).'),
      b('Ask politely: « Est-ce que je peux avoir un reçu tamponné, s’il vous plaît ? »', 'Demandez poliment : « Est-ce que je peux avoir un reçu tamponné, s’il vous plaît ? »'),
    ],
    [
      ['un avis de passage', b('a missed-delivery slip', 'papier laissé par le facteur')],
      ['un bordereau', b('a counter slip / form', 'formulaire à signer')],
      ['un reçu', b('a receipt', 'preuve écrite de paiement ou de dépôt')],
      ['signer', b('to sign', 'écrire sa signature')],
      ['retirer un colis', b('to pick up a parcel', 'récupérer un colis au bureau')],
    ],
  ),
];

export default lessons;
