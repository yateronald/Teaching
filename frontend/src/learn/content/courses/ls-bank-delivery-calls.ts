import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, culture, card, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Automated customer phone trees, courier calls from the street, and bank security alerts all test practical listening under mild pressure. Learn to decode keypad prompts, verify your identity calmly, catch delivery time windows and relay points, and track refund timelines in business days.',
    'Serveurs vocaux, appels du livreur devant l’immeuble et alertes de sécurité bancaire mettent votre compréhension à l’épreuve du réel. Apprenez à naviguer les touches du menu, confirmer votre identité, noter créneaux de livraison ou points relais et distinguer avoir et remboursement.',
  ),
  outcomes: [
    b('Navigate French phone trees (tapez 1 / munissez-vous de) and identity verification checks', 'Naviguer les serveurs vocaux (tapez 1 / munissez-vous de) et les contrôles d’identité'),
    b('Handle parcel delivery calls: digicode, avis de passage, point relais, and créneau horaire', 'Gérer les appels de livraison : digicode, avis de passage, point relais et créneau horaire'),
    b('Understand bank security holds (faire opposition) and card refunds vs store credit (avoir)', 'Comprendre les blocages bancaires, l’opposition et la différence entre avoir et remboursement'),
    b('Count refund timelines accurately in jours ouvrés rather than calendar days', 'Calculer sans erreur les délais de remboursement en jours ouvrés'),
  ],
};

const IVR_MENU: Doc = {
  look: 'notice',
  title: b('Phone tree transcript – Customer service', 'Transcription – Serveur vocal SAV'),
  text: 'Serveur vocal : Bienvenue au service client. Votre appel est susceptible d’être enregistré afin d’améliorer la qualité de nos services. Pour suivre une livraison, tapez 1. Pour signaler un colis endommagé ou demander un remboursement, tapez 2. Merci de vous munir de votre numéro de commande à huit chiffres.',
};

const COURIER_CALL: Doc = {
  look: 'sms',
  title: b('Courier call transcript – Outside the building', 'Transcription – Appel du livreur'),
  text: 'Livreur : Bonjour, c’est le livreur ! Je suis devant votre immeuble mais l’interphone ne répond pas et je n’ai pas le digicode.\nVous : Ah pardon ! Le code c’est le 48B12 !\nLivreur : Ah, je viens déjà de repartir pour ma tournée… Je dépose le colis au point relais de la librairie rue Victor-Hugo à partir de seize heures, ou vous pouvez reprogrammer un créneau demain matin entre neuf heures et midi.',
};

const BANK_SECURITY: Doc = {
  look: 'sms',
  title: b('Bank security call transcript – Fraud check', 'Transcription – Service sécurité bancaire'),
  text: 'Conseillère : Bonjour madame Petit, ici le service sécurité de votre banque. Un paiement en ligne de 340 euros vient d’être bloqué par mesure de précaution. Est-ce bien vous qui avez tenté cet achat ?\nCliente : Non, pas du tout !\nConseillère : Très bien, nous faisons immédiatement opposition sur votre carte et l’opération reste annulée. Vous recevrez votre nouvelle carte sous quatre jours ouvrés.',
};

const C = 'ls-bank-delivery-calls';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['bank-delivery-calls-phone-trees', 'appels-banque-sav-serveur-vocal'],
    b('Phone trees & identity verification', 'Serveurs vocaux et vérification d’identité'),
    b('Follow automated French customer-service menus and answer security verification prompts smoothly.', 'Suivre les consignes des serveurs vocaux et répondre calmement aux questions de sécurité.'),
    [
      b('Decode standard automated warnings like susceptible d’être enregistré and munissez-vous de', 'Comprendre les messages automatiques : appel enregistré, munissez-vous de…'),
      b('Catch the right keypad number for tracking, damage, or speaking to an advisor', 'Repérer la bonne touche selon son motif (suivi, colis abîmé, conseiller)'),
      b('Respond smoothly when asked for date of birth, postcode, and reference number', 'Donner sans hésiter date de naissance, code postal et numéro de dossier'),
    ],
    13,
    [
      card(
        b('Inside a French customer-service phone tree', 'Comprendre les serveurs vocaux en France'),
        b(
          'Customer support lines open fast with legal boilerplate before keypad options: **Votre appel est susceptible d’être enregistré** (your call may be recorded), **Merci de vous munir de…** (please have … ready), and **Veuillez patienter, un conseiller va prendre votre appel** (please hold, an advisor will answer). Once connected, verify your identity via **date de naissance**, **code postal**, and **numéro de commande / dossier**.',
          'Les lignes SAV commencent vite par une mention légale avant les touches : **Votre appel est susceptible d’être enregistré**, **Merci de vous munir de…** et **Veuillez patienter, un conseiller va prendre votre appel**. Ensuite, l’agent vérifie **date de naissance**, **code postal** et **numéro de commande / dossier**.',
        ),
        {
          ex: [
            ['Munissez-vous de votre numéro de dossier avant de parler au conseiller.', 'Have your case number ready before speaking to the advisor.'],
            ['Pouvez-vous confirmer votre date de naissance et votre code postal ?', 'Could you confirm your date of birth and postal code?'],
          ],
        },
      ),
      flash(
        b('Phone tree & support vocabulary', 'Lexique du serveur vocal'),
        [
          ['susceptible d’être enregistré', b('may be recorded', 'pouvant être enregistré')],
          ['se munir de', b('to have ready / bring along', 'garder à portée de main')],
          ['un conseiller', b('a customer advisor / agent', 'interlocuteur du service client')],
          ['le code postal', b('postal / ZIP code (5 digits in France)', 'numéro à 5 chiffres de la ville')],
          ['veuillez patienter', b('please hold / wait', 'merci d’attendre quelques instants')],
        ],
      ),
      doc(
        IVR_MENU,
        b('Which keypad number handles a damaged parcel, and what must you have ready?', 'Quelle touche concerne un colis abîmé et quelle information faut-il préparer ?'),
        [
          b('Press 2 for a damaged parcel or refund; have your 8-digit order number ready.', 'Taper 2 pour un colis endommagé ou un remboursement ; préparer le numéro de commande à 8 chiffres.'),
          b('Press 1 to speak directly about refunds; prepare your postcode.', 'Taper 1 pour un remboursement ; préparer son code postal.'),
          b('Press 2 only if your delivery has not arrived yet.', 'Taper 2 uniquement pour suivre une livraison en cours.'),
          b('Press 8 to record your own complaint after the tone.', 'Taper 8 pour enregistrer une réclamation.'),
        ],
        {
          explain: b('« Pour signaler un colis endommagé ou demander un remboursement, tapez 2 » + « numéro de commande à huit chiffres ».', 'La touche 2 couvre colis endommagé et remboursement, avec le numéro à 8 chiffres prêt.'),
        },
      ),
      mc(
        P.best,
        [
          'Vérifier votre identité avant de consulter votre dossier personnel',
          'Modifier votre adresse de facturation sans votre accord',
          'Vous envoyer un cadeau d’anniversaire par la poste',
          'Fermer définitivement votre compte client',
        ],
        {
          fr: 'Au téléphone, un conseiller demande : « Pouvez-vous me confirmer votre date de naissance et votre code postal ? » Pourquoi pose-t-il cette question ?',
          explain: b('Confirming DOB + postcode is the standard two-point security check on French service lines.', 'Ce double contrôle permet de vérifier votre identité avant d’accéder au compte.'),
        },
      ),
      dlg(
        b('Clearing security verification with SAV', 'Passer la vérification d’identité au SAV'),
        b('You reach an agent after waiting on hold about a missing order.', 'Vous joignez un conseiller après l’attente pour une commande en retard.'),
        [['Conseiller', 'm'], ['Vous', 'f']],
        [
          [0, 'Service client bonjour ! Vous avez votre numéro de commande sous les yeux ?', 'Customer service hello! Do you have your order number in front of you?'],
          [1, {
            options: [
              'Bonjour ! Oui, c’est le 48291053.',
              'Non, je suis en attente de validation.',
              'Oui, le train part voie quatre.',
            ],
            explain: b('Give the exact 8-digit reference number clearly.', 'Communiquez aussitôt le numéro de commande à 8 chiffres.'),
          }],
          [0, 'Merci. Pour sécurité, vous me confirmez votre code postal et votre date de naissance ?', 'Thanks. For security, can you confirm your postal code and date of birth?'],
          [1, {
            options: [
              'Bien sûr : 69003, et je suis née le 14 mars 1992.',
              'Oui, je paye sans contact, merci.',
              'Non, laissez tomber pour l’instant !',
            ],
            explain: b('Answer calmly with the 5-digit postcode and birth date.', 'Donnez calmement les deux éléments de vérification demandés.'),
          }],
        ],
      ),
      pairs(
        P.match,
        [
          ['se munir de', b('to have ready to hand', 'préparer avant l’appel')],
          ['un conseiller', b('service advisor', 'agent du service client')],
          ['un colis endommagé', b('a damaged parcel', 'paquet abîmé à la livraison')],
          ['le code postal', b('postal code', 'code à cinq chiffres du lieu')],
          ['veuillez patienter', b('please hold the line', 'merci de patienter en ligne')],
        ],
      ),
      gap(
        P.complete,
        'Pour suivre votre colis, ___ 1 et préparez votre numéro de ___ à huit chiffres.',
        [['tapez'], ['commande']],
        {
          choices: [
            ['tapez', 'mangez', 'dormez'],
            ['commande', 'valise', 'chambre'],
          ],
          explain: b('tapez 1 = press 1; numéro de commande = order number.', 'On appuie sur 1 (« tapez 1 ») avec son « numéro de commande » sous les yeux.'),
        },
      ),
      ord(
        P.order,
        'Votre appel est susceptible d’être enregistré par nos services.',
        {
          tr: 'Your call may be recorded by our department.',
          extra: ['colis'],
          explain: b('Subject (Votre appel) + est susceptible d’être enregistré + par nos services.', 'Phrase d’information légale courante en ouverture de standard.'),
        },
      ),
    ],
    [
      b('susceptible d’être enregistré = may be recorded; veuillez patienter = please hold.', 'susceptible d’être enregistré = peut être enregistré ; veuillez patienter = merci d’attendre.'),
      b('Have your numéro de commande / dossier, postcode, and birth date ready before dialling.', 'Préparez numéro de commande, code postal et date de naissance avant d’appeler.'),
      b('se munir de means “to have [something] ready with you”.', 'se munir de signifie garder un papier ou numéro à portée de main.'),
    ],
    [
      ['susceptible de', b('liable / likely to', 'pouvant éventuellement')],
      ['se munir de', b('to have ready with you', 'préparer avec soi')],
      ['un conseiller', b('customer agent', 'conseiller clientèle')],
      ['le numéro de dossier', b('case / reference number', 'référence du suivi')],
      ['veuillez patienter', b('please hold', 'merci de rester en ligne')],
    ],
  ),

  lesson(
    C,
    2,
    ['bank-delivery-calls-courier-slots', 'appels-banque-sav-livraison-colis'],
    b('Courier calls, relay points & slots', 'Appels du livreur, points relais et créneaux'),
    b('Catch door-code questions, missed-delivery notices, pickup shops, and delivery windows.', 'Comprendre les questions de digicode, l’avis de passage, le point relais et les créneaux horaires.'),
    [
      b('Understand street-level courier phrases: digicode, interphone, tournée', 'Saisir les termes du livreur : digicode, interphone, tournée'),
      b('Know what happens after a missed delivery: avis de passage vs point relais', 'Distinguer avis de passage, point relais et reprogrammation'),
      b('Confirm delivery time slots cleanly using entre [heure] et [heure]', 'Valider ou choisir un créneau horaire avec entre… et…'),
    ],
    13,
    [
      card(
        b('Handling a French parcel delivery call', 'Gérer un appel de livraison en France'),
        b(
          'Couriers phone right from the street and speak fast: **Je suis devant l’immeuble** (I’m outside your building), **l’interphone ne répond pas** (the buzzer isn’t working), and **Vous avez le digicode ?** (door keypad code). If you miss them, listen for **un avis de passage** (missed-delivery slip), **déposé en point relais** (left at a nearby partner shop), or **reprogrammer un créneau horaire** (book a new time window).',
          'Le livreur appelle souvent depuis le trottoir : **Je suis devant l’immeuble**, **l’interphone ne répond pas**, **Quel est le digicode ?**. Si vous manquez le passage, repérez **un avis de passage**, **déposé en point relais** (commerce partenaire) ou **reprogrammer un créneau horaire**.',
        ),
        {
          ex: [
            ['Le colis vous attend au point relais de la pharmacie dès 16 h.', 'Your parcel is waiting at the pharmacy pickup point from 4 p.m.'],
            ['Souhaitez-vous reprogrammer un créneau entre 9 h et 12 h ?', 'Would you like to reschedule a slot between 9 a.m. and noon?'],
          ],
        },
      ),
      flash(
        b('Delivery & courier vocabulary', 'Vocabulaire de la livraison'),
        [
          ['un créneau horaire', b('a delivery time slot / window', 'plage horaire précise de passage')],
          ['un point relais', b('local parcel pickup shop', 'commerce de quartier gardant les colis')],
          ['un avis de passage', b('missed-delivery slip', 'petite fiche laissée dans la boîte aux lettres')],
          ['le digicode', b('building keypad entry code', 'code numérique de la porte d’entrée')],
          ['reprogrammer', b('to reschedule / rebook', 'choisir une nouvelle date de livraison')],
        ],
      ),
      doc(
        COURIER_CALL,
        b('Why did the courier leave without delivering, and what are the two options now?', 'Pourquoi le livreur n’a-t-il pas pu livrer, et quelles deux solutions propose-t-il ?'),
        [
          b('The intercom failed and he lacked the door code; pick up at the Victor-Hugo bookshop after 4 p.m. or reschedule tomorrow 9–12.', 'L’interphone ne répondait pas et il n’avait pas le code ; retrait dès 16 h à la librairie rue Victor-Hugo ou nouveau créneau demain 9 h–12 h.'),
          b('The recipient refused the parcel because it arrived damaged.', 'La personne a refusé le colis parce qu’il était endommagé.'),
          b('The bookshop closed permanently, so the parcel returns to the sender today.', 'La librairie est fermée, donc le colis repart dès aujourd’hui.'),
          b('He left the parcel inside the lobby without needing any code.', 'Il a posé le colis dans le hall grâce au digicode.'),
        ],
        {
          explain: b('He had already driven off on his route (« repartir pour ma tournée ») and offered « point relais de la librairie » from 16:00 or « demain matin entre neuf heures et midi ».', 'Le livreur propose soit le retrait dès 16 h en point relais, soit une nouvelle livraison demain matin.'),
        },
      ),
      mc(
        P.best,
        [
          'Si une livraison entre 9 h et midi vous convient',
          'Si le colis coûte entre 9 et 12 euros',
          'Si vous voulez payer 9 ou 12 euros de frais',
          'Si le point relais ferme entre 9 h et midi',
        ],
        {
          fr: 'Au téléphone, la conseillère demande : « Un créneau entre neuf heures et midi demain matin vous convient-il ? » Que demande-t-elle ?',
          explain: b('un créneau = time window for the courier’s arrival.', '« Un créneau entre 9 h et midi » désigne la plage horaire de passage du livreur.'),
        },
      ),
      sort(
        b('Sort each phrase: Building access / Live attempt or Pickup shop / Rescheduling?', 'Classez : accès immeuble ou point relais / reprogrammation ?'),
        [b('Building access / Live call', 'Accès / Passage en cours'), b('Pickup shop / Rescheduling', 'Point relais / Reprogrammation')],
        [
          ['Quel est le digicode de l’entrée ?', 0],
          ['Déposé en point relais à 16 h', 1],
          ['Je sonne à l’interphone', 0],
          ['Choisir un créneau entre 14 h et 17 h', 1],
          ['Je suis en bas de l’immeuble', 0],
          ['Retirer le colis avec une pièce d’identité', 1],
        ],
      ),
      gap(
        P.complete,
        'Comme j’étais absent, le livreur a laissé un ___ de passage et déposé le colis en ___ relais près de chez moi.',
        [['avis'], ['point']],
        {
          choices: [
            ['avis', 'billet', 'repas'],
            ['point', 'train', 'salon'],
          ],
          explain: b('avis de passage (missed-delivery slip) and point relais (pickup point).', 'Les deux termes usuels sont « avis de passage » et « point relais ».'),
        },
      ),
      ord(
        P.order,
        'Le livreur propose un créneau demain matin entre neuf heures et midi.',
        {
          tr: 'The courier is offering a time slot tomorrow morning between 9 a.m. and noon.',
          extra: ['digicode'],
          explain: b('Le livreur propose un créneau + demain matin + entre neuf heures et midi.', 'Sujet + verbe + créneau + moment + plage horaire.'),
        },
      ),
      culture(
        b('Why France loves le point relais', 'La culture du point relais en France'),
        b(
          'In France, **la livraison en point relais** is often preferred over home delivery! Hundreds of neighbourhood florists, corner groceries (*épiceries*), bookshops, and dry cleaners serve as official parcel drop-offs—saving missed courier calls and keeping packages secure until you pick them up with your ID.',
          'En France, beaucoup préfèrent la **livraison en point relais** à la livraison à domicile ! Fleuristes, épiceries, librairies ou pressings de quartier gardent les colis en sécurité jusqu’à votre passage avec une pièce d’identité.',
        ),
      ),
    ],
    [
      b('digicode = keypad entry code; interphone = building buzzer; tournée = delivery route.', 'digicode = code d’entrée ; interphone = sonnette d’immeuble ; tournée = trajet du livreur.'),
      b('avis de passage = slip left when you are away; point relais = nearby partner pickup shop.', 'avis de passage = fiche d’absence ; point relais = commerce gardant le colis.'),
      b('Confirm delivery windows using créneau horaire (entre 9 h et 12 h).', 'Validez toujours la plage exacte avec créneau horaire (entre 9 h et 12 h).'),
    ],
    [
      ['un créneau horaire', b('delivery time window', 'plage horaire de passage')],
      ['un point relais', b('local pickup shop', 'commerce partenaire pour les colis')],
      ['un avis de passage', b('missed-delivery notice', 'billet laissé en cas d’absence')],
      ['le digicode', b('building entry code', 'code de la porte d’immeuble')],
      ['reprogrammer', b('to reschedule', 'fixer une nouvelle date')],
    ],
  ),

  lesson(
    C,
    3,
    ['bank-delivery-calls-refunds-security', 'appels-banque-sav-remboursements-banque'],
    b('Bank holds, refunds & business days', 'Blocages bancaires, avoirs et remboursements'),
    b('Understand security alerts, card cancellations (faire opposition), refunds vs store credit, and business days.', 'Comprendre alertes de sécurité, opposition sur carte, remboursement contre avoir et délais en jours ouvrés.'),
    [
      b('React calmly to bank fraud calls and understand faire opposition', 'Réagir vite lors d’un appel sécurité bancaire et comprendre faire opposition'),
      b('Distinguish a bank refund (remboursement) from store credit (avoir)', 'Distinguer remboursement sur le compte et avoir en magasin'),
      b('Calculate refund arrival accurately using jours ouvrés', 'Interpréter les délais exprimés en jours ouvrés'),
    ],
    13,
    [
      card(
        b('Bank security alerts & SAV refunds', 'Alertes bancaires et remboursements SAV'),
        b(
          'On a bank security call, listen for **bloqué par mesure de précaution / sécurité** (blocked as a precaution), **valider l’opération** (confirm you made the purchase), and **faire opposition** (cancel a card immediately after fraud or loss). In customer-service refund calls, distinguish **un remboursement** (money returned to your bank account) from **un avoir** (store credit only)—and check **sous cinq à sept jours ouvrés** (within 5–7 business days).',
          'Lors d’un appel bancaire, repérez **bloqué par mesure de précaution**, **valider l’opération** et **faire opposition** (bloquer la carte en cas de fraude ou perte). En SAV, distinguez bien **un remboursement** (argent rendu sur votre compte) d’**un avoir** (bon d’achat en boutique) et notez le délai en **jours ouvrés**.',
        ),
        {
          ex: [
            ['Nous faisons opposition sur votre carte dès maintenant.', 'We are cancelling your card immediately.'],
            ['Le remboursement apparaîtra sous cinq jours ouvrés.', 'The refund will appear within five business days.'],
          ],
        },
      ),
      trap(
        b('Watch the calendar: jours ouvrés vs jours calendaires', 'Attention au calendrier : jours ouvrés ou calendaires !'),
        b(
          'When a bank or merchant promises a refund **« sous cinq jours ouvrés »**, **jours ouvrés** only count **Monday through Friday**, excluding weekends and public holidays! So five business days starting Thursday afternoon means the money may arrive late the following Thursday—never count Saturday or Sunday.',
          'Quand un service annonce **« sous cinq jours ouvrés »**, on ne compte que du **lundi au vendredi** (hors week-ends et jours fériés) ! Cinq jours ouvrés à partir d’un jeudi représentent donc au moins une semaine entière.',
        ),
      ),
      doc(
        BANK_SECURITY,
        b('Why did the bank call Madame Petit, and what happens to the €340 charge?', 'Pourquoi la banque appelle-t-elle madame Petit et qu’advient-il des 340 euros ?'),
        [
          b('It blocked a suspicious €340 online payment; since she didn’t make it, the payment stays cancelled and her card is replaced in 4 business days.', 'Elle a bloqué un achat suspect de 340 € ; comme elle ne l’a pas fait, l’opération reste annulée et une nouvelle carte arrive sous 4 jours ouvrés.'),
          b('Her account is closed because she spent €340 abroad.', 'Son compte est fermé pour une dépense à l’étranger.'),
          b('She must pay €340 to receive her replacement card.', 'Elle doit verser 340 euros pour commander une autre carte.'),
          b('The bank approved the €340 payment without asking her.', 'La banque a validé les 340 euros sans prévenir.'),
        ],
        {
          explain: b('Blocked « par mesure de précaution » -> she denies it -> « opposition sur votre carte et l’opération reste annulée » + new card « sous quatre jours ouvrés ».', 'Paiement bloqué puis annulé, opposition immédiate sur la carte et réédition sous 4 jours ouvrés.'),
        },
      ),
      mc(
        P.best,
        [
          'Un bon utilisable uniquement dans ce magasin plutôt que de l’argent rendu sur votre carte',
          'Une somme versée en espèces le jour même sur votre compte',
          'Une amende bancaire en cas de retard de paiement',
          'Un code secret temporaire pour retirer des billets',
        ],
        {
          fr: 'Le vendeur vous propose « un avoir valable six mois » au lieu d’« un remboursement ». Que signifie « un avoir » ?',
          explain: b('un avoir = store credit/voucher to spend at that merchant, unlike un remboursement (cash/card refund).', 'Un avoir reste un crédit d’achat en boutique, contrairement au remboursement sur le compte.'),
        },
      ),
      pairs(
        P.match,
        [
          ['faire opposition', b('to cancel/freeze a lost or compromised card', 'bloquer définitivement une carte')],
          ['par mesure de précaution', b('as a security precaution', 'par prudence préventive')],
          ['un jour ouvré', b('a business day (Mon–Fri)', 'jour travaillé du lundi au vendredi')],
          ['un remboursement', b('money refunded to your account', 'somme restituée sur la carte')],
          ['un avoir', b('store credit / voucher', 'crédit valable uniquement dans l’enseigne')],
        ],
      ),
      dlg(
        b('Checking on a delayed refund', 'Relancer le SAV pour un remboursement'),
        b('Call support because your returned coat hasn’t been refunded yet.', 'Appelez le service client au sujet d’un retour toujours non remboursé.'),
        [['Conseillère', 'f2'], ['Vous', 'm2']],
        [
          [0, 'Bonjour ! Je vois que votre colis de retour a bien été reçu vendredi dernier.', 'Hello! I see your return parcel was received last Friday.'],
          [1, {
            options: [
              'Parfait ! Est-ce que vous pouvez me confirmer si le remboursement part bien sur ma carte, et sous combien de jours ouvrés ?',
              'Oui, je veux juste laisser un avis de passage.',
              'Non, le digicode de l’immeuble est faux.',
            ],
            explain: b('Verify both method (card refund vs store credit) and business-day timeline.', 'Vérifiez à la fois le mode de remboursement et le délai en jours ouvrés.'),
          }],
          [0, 'Oui, il s’agit bien d’un remboursement par carte, pas d’un avoir ! Le virement est parti hier : comptez trois à cinq jours ouvrés.', 'Yes, it is a card refund, not store credit! The transfer went out yesterday: allow three to five business days.'],
          [1, {
            options: [
              'Très clair, merci beaucoup pour la confirmation ! Bonne journée.',
              'D’accord, je vais faire opposition sur le livreur.',
              'Merci, tapez 2 pour un conseiller.',
            ],
            explain: b('Thank the advisor cleanly now that method and business-day window are confirmed.', 'Remerciez simplement une fois le mode et le délai confirmés.'),
          }],
        ],
      ),
      gap(
        P.complete,
        'En cas de perte de votre carte, il faut ___ opposition sans attendre ; le remboursement arrivera sous cinq jours ___.',
        [['faire'], ['ouvrés']],
        {
          choices: [
            ['faire', 'manger', 'dormir'],
            ['ouvrés', 'bleus', 'longs'],
          ],
          explain: b('faire opposition = cancel card; jours ouvrés = business days.', 'L’expression fixe est « faire opposition », et les délais bancaires comptent en « jours ouvrés ».'),
        },
      ),
      write(
        b('Write a B1 bank or SAV follow-up message', 'Rédigez un message de suivi banque ou SAV B1'),
        b('Write 45–70 words explaining either a missed parcel delivery (ask to drop at a point relais or book a new slot) OR a returned item awaiting refund (quote your order number and ask for confirmation of a card refund rather than store credit within business days).', 'Écrivez 45 à 70 mots pour expliquer au choix un passage manqué de livreur (retrait en point relais ou nouveau créneau) OU un retour en attente de remboursement (rappelez votre numéro de commande et demandez un remboursement bancaire sous jours ouvrés plutôt qu’un avoir).'),
        45,
        70,
        [
          b('Include a clear reference or order number', 'Citer un numéro de commande ou de dossier clair'),
          b('State the concrete issue (missed courier or pending refund)', 'Exposer clairement le problème rencontré'),
          b('Ask politely for the exact next step (point relais / créneau or remboursement en jours ouvrés)', 'Demander précisément la suite attendue'),
        ],
        'Bonjour, je vous contacte au sujet de la commande numéro 73910428, retournée la semaine dernière et reçue par votre entrepôt vendredi. Comme je n’ai pas encore reçu de confirmation, pouvez-vous me préciser si un remboursement sur ma carte bancaire (et non un avoir) a bien été lancé, et sous combien de jours ouvrés il apparaîtra sur mon compte ? Merci par avance.',
      ),
    ],
    [
      b('faire opposition immediately cancels a lost, stolen, or compromised bank card.', 'faire opposition bloque immédiatement une carte perdue ou piratée.'),
      b('un remboursement returns money to your card; un avoir restricts you to store credit.', 'un remboursement rend l’argent sur le compte ; un avoir reste un bon en boutique.'),
      b('jours ouvrés exclude weekends and public holidays—count Monday to Friday only.', 'jours ouvrés excluent samedis, dimanches et jours fériés.'),
    ],
    [
      ['faire opposition', b('to freeze/cancel a bank card', 'bloquer une carte sans délai')],
      ['un remboursement', b('card / bank refund', 'restitution d’argent sur le compte')],
      ['un avoir', b('store credit', 'bon valable uniquement chez le vendeur')],
      ['un jour ouvré', b('a business day (Mon–Fri)', 'jour travaillé hors week-end')],
      ['par mesure de sécurité', b('as a security precaution', 'par prudence préventive')],
    ],
  ),
];

export default lessons;
