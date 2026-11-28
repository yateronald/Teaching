import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Coordinating schedules across cities and booking work travel in French requires crisp dates, times, and polite booking phrases. Learn how to navigate time zones, adjust meetings, reserve trains and hotels, warn of delays, and submit clean expense claims.',
    'Coordonner des horaires entre plusieurs villes et organiser un déplacement professionnel en français demande précision et politesse. Apprenez à gérer les fuseaux horaires, déplacer une réunion, réserver train et hôtel, prévenir d’un retard et déposer vos notes de frais.',
  ),
  outcomes: [
    b('Coordinate meeting slots cleanly across time zones using the 24-hour clock', 'Planifier des créneaux entre fuseaux horaires avec l’heure officielle'),
    b('Book trains and hotels and request company invoices politely', 'Réserver trains et hôtels en demandant une facture d’entreprise'),
    b('Notify hosts promptly and courteously when travel runs late', 'Prévenir vos interlocuteurs avec tact en cas de retard'),
    b('Submit receipts and clear expense claims after a business trip', 'Joindre vos justificatifs et déclarer vos notes de frais sans erreur'),
  ],
};

const C = 'bs-scheduling-travel';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['travel-timezones-meetings', 'fuseaux-horaires-et-creneaux'],
    b('Time zones & shifting meetings', 'Fuseaux horaires et modification de rendez-vous'),
    b('Propose slots across time zones and reschedule appointments politely.', 'Proposer des créneaux malgré le décalage horaire et décaler un rendez-vous poliment.'),
    [
      b('Talk clearly about time differences between cities', 'Exprimer le décalage horaire entre deux villes'),
      b('Use the 24-hour clock naturally in business invites', 'Utiliser l’horaire sur 24 heures dans les échanges pro'),
      b('Propose, confirm, or postpone a meeting smoothly', 'Proposer, confirmer ou reporter une réunion avec tact'),
    ],
    13,
    [
      card(
        b('Slots & time differences', 'Créneaux et décalage horaire'),
        b(
          'To coordinate between Paris, Montréal, or Dakar, name the reference city: **à 15 h, heure de Paris** (or **9 h, heure de Montréal**). Key verbs: **fixer un rendez-vous** (set), **confirmer** (confirm), **décaler / reporter** (move / postpone), and **annuler** (cancel).',
          'Pour coordonner entre Paris, Montréal ou Dakar, précisez toujours la ville : **à 15 h, heure de Paris** (ou **9 h, heure de Montréal**). Verbes clés : **fixer un rendez-vous**, **confirmer**, **décaler / reporter** et **annuler**.',
        ),
        {
          table: {
            head: [b('Phrase', 'Expression'), b('Use', 'Usage'), b('English', 'Sens')],
            rows: [
              ['le décalage horaire', b('Time gap', 'Écart d’heures'), b('the time difference', 'écart entre deux fuseaux')],
              ['un créneau', b('Calendar slot', 'Plage libre'), b('a time slot', 'disponibilité dans l’agenda')],
              ['décaler à jeudi', b('Shift time', 'Changer l’heure'), b('to move to Thursday', 'déplacer un rendez-vous')],
              ['en fin de matinée', b('Around 11:00–12:00', 'Vers 11 h'), b('late morning', 'fin de matinée')],
            ],
          },
          ex: [
            ['Avec six heures de décalage, 15 h à Paris correspond à 9 h à Montréal.', 'With a six-hour difference, 3 p.m. in Paris is 9 a.m. in Montreal.'],
            ['Serait-il possible de décaler notre point à demain à 14 h 30 ?', 'Would it be possible to move our catch-up to tomorrow at 2:30 p.m.?'],
          ],
        },
      ),
      tip(
        b('Use the 24-hour clock in writing', 'À l’écrit, utilisez l’horaire sur 24 h'),
        b(
          'In francophone business emails and calendar invites, write **14 h 30** or **16 h** rather than *2:30 p.m.* In speech, both *quatorze heures trente* and *deux heures et demie de l’après-midi* are heard, though 24-hour times avoid any confusion.',
          'Dans les courriels et invitations pro, écrivez **14 h 30** ou **16 h** (avec un espace avant et après **h**). À l’oral, le format 24 heures évite toute confusion entre matin et après-midi.',
        ),
      ),
      flash(
        b('Calendar vocabulary', 'Mots de l’agenda'),
        [
          ['un créneau horaire', b('a time slot', 'plage disponible dans l’agenda')],
          ['le décalage horaire', b('the time difference', 'écart entre deux villes')],
          ['décaler une réunion', b('to move / reschedule a meeting', 'changer l’heure ou le jour')],
          ['en début d’après-midi', b('early afternoon', 'vers 13 h 30 – 14 h 30')],
          ['confirmer sa présence', b('to confirm attendance', 'valider qu’on sera là')],
        ],
      ),
      mc(
        P.best,
        [
          'Serait-il possible de décaler notre réunion à mercredi à 14 heures ?',
          'Je change mercredi sans dire quand.',
          'L’agenda est cassé mardi.',
          'Nous ne regardons jamais la montre.',
        ],
        {
          fr: 'Vous avez un empêchement mardi à 10 h :',
          explain: b('Serait-il possible de décaler… à… politely proposes a new day and hour.', 'Serait-il possible de décaler… à… est poli et précis.'),
        },
      ),
      doc(
        {
          look: 'sms',
          title: b('Message — Équipe Montréal / Paris', 'Message — Équipe Montréal / Paris'),
          text: 'Claire : Salut Marc ! Je dois avancer notre appel de jeudi à 10 h, heure de Montréal (donc 16 h à Paris). Cela te convient toujours ?',
        },
        b('What time is the proposed call in Paris?', 'À quelle heure aura lieu l’appel à Paris ?'),
        [
          b('At 4:00 p.m.', 'À 16 heures'),
          b('At 10:00 a.m.', 'À 10 heures'),
          b('At 6:00 p.m.', 'À 18 heures'),
          b('At 4:00 a.m.', 'À 4 heures du matin'),
        ],
        {
          explain: b('10 h in Montreal corresponds to 16 h (4:00 p.m.) in Paris.', '10 h à Montréal correspond à 16 h à Paris.'),
        },
      ),
      gap(
        P.complete,
        'À cause du ___ horaire entre Paris et Montréal, je propose un ___ à 15 h, heure de Paris.',
        [['décalage'], ['créneau']],
        {
          choices: [
            ['décalage', 'billet', 'retard'],
            ['créneau', 'train', 'bureau'],
          ],
          explain: b('décalage horaire = time difference; un créneau = a calendar slot.', 'On parle de décalage horaire et on propose un créneau.'),
        },
      ),
      ord(
        P.order,
        'Êtes-vous disponible jeudi matin à neuf heures trente ?',
        {
          tr: 'Are you available Thursday morning at nine thirty?',
          extra: ['quand', 'hier'],
          explain: b('Standard availability check: Êtes-vous disponible + day + à + time ?', 'Formule claire pour vérifier une disponibilité.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le décalage horaire', b('the time difference', 'écart d’heures')],
          ['décaler un rendez-vous', b('to reschedule a meeting', 'changer la date')],
          ['annuler', b('to cancel', 'supprimer')],
          ['confirmer', b('to confirm', 'valider')],
          ['un créneau libre', b('a free slot', 'disponibilité')],
        ],
      ),
      conj(
        'devoir',
        b('present tense', 'présent'),
        [
          ['je', 'dois'],
          ['tu', 'dois'],
          ['il / elle', 'doit'],
          ['nous', 'devons'],
          ['vous', 'devez'],
          ['ils / elles', 'doivent'],
        ],
        {
          given: [0, 3],
          explain: b('Use je dois / nous devons when explaining why a meeting needs shifting.', 'Devoir sert à expliquer une contrainte d’agenda.'),
        },
      ),
    ],
    [
      b('Always state the city when crossing time zones: « 15 h, heure de Paris ».', 'Précisez la ville de référence dès qu’il y a un décalage horaire.'),
      b('Use the 24-hour clock in invites: « 14 h 30 », « 16 h ».', 'Écrivez les heures au format 24 h : « 14 h 30 ».'),
      b('Reschedule politely with « décaler » or « reporter ».', 'Utilisez « décaler » ou « reporter » pour changer un créneau.'),
    ],
    [
      ['un créneau', b('a time slot', 'plage horaire libre')],
      ['le décalage horaire', b('time difference', 'écart entre fuseaux')],
      ['décaler', b('to shift / reschedule', 'déplacer une heure')],
      ['reporter', b('to postpone', 'remettre à plus tard')],
      ['convenir', b('to suit (someone)', 'aller bien (horaire)')],
    ],
  ),

  lesson(
    C,
    2,
    ['travel-booking-trains-hotels', 'reserver-train-et-hebergement'],
    b('Booking business trains & hotels', 'Réserver un billet de train et un hôtel'),
    b('Reserve direct trains, hotel rooms, and company invoices accurately.', 'Réserver billets de train, chambres d’hôtel et demander les bonnes factures.'),
    [
      b('Choose round-trip, class, and flexible ticket options', 'Choisir aller-retour, classe et billet échangeable'),
      b('Book a business hotel stay and verify breakfast or Wi-Fi', 'Réserver un hôtel professionnel avec petit-déjeuner'),
      b('Request an invoice in your company’s name', 'Demander une facture au nom de l’entreprise'),
    ],
    13,
    [
      card(
        b('Smart business bookings', 'Réserver pour un déplacement pro'),
        b(
          'When booking work travel, specify flexibility and billing: **un aller-retour** (round trip) or **un aller simple** (one-way), **sans correspondance** (direct), **échangeable et remboursable**, and **une facture au nom de l’entreprise**.',
          'Pour un déplacement professionnel, précisez la souplesse et la facturation : **un aller-retour** ou **un aller simple**, **sans correspondance**, **échangeable et remboursable**, ainsi qu’**une facture au nom de l’entreprise**.',
        ),
        {
          ex: [
            ['Je voudrais un aller-retour Paris–Lyon en deuxième classe, sans correspondance.', 'I would like a round-trip Paris–Lyon ticket in second class, direct.'],
            ['Pourriez-vous établir la facture au nom de ma société ?', 'Could you issue the invoice in my company’s name?'],
          ],
        },
      ),
      culture(
        b('French rail habits for business', 'Voyager en train pro en France'),
        b(
          'High-speed **TGV** trains link Paris, Lyon, Marseille, Bordeaux, Strasbourg, and Brussels quickly. In France, **le quai** (platform) is usually displayed on station screens **20 minutes before departure**, and many companies cover **la première classe** for trips longer than two or three hours.',
          'Les **TGV** relient rapidement Paris, Lyon, Marseille, Bordeaux, Strasbourg ou Bruxelles. En gare, **le quai** s’affiche environ **20 minutes avant le départ**. De nombreuses entreprises autorisent la **1re classe** au-delà de deux ou trois heures de trajet.',
        ),
      ),
      flash(
        b('Travel booking words', 'Mots de réservation'),
        [
          ['un aller-retour', b('a round-trip ticket', 'trajet aller et retour')],
          ['sans correspondance', b('direct / no transfer', 'sans changer de train')],
          ['remboursable', b('refundable', 'qu’on peut annuler contre remboursement')],
          ['une facture', b('an invoice', 'document comptable détaillé')],
          ['le quai', b('the train platform', 'bord où s’arrête le train')],
        ],
      ),
      doc(
        {
          look: 'receipt',
          title: b('Confirmation TGV Pro — Dossier #8942', 'Confirmation TGV Pro — Dossier #8942'),
          text: 'ALLER : Mardi 14 mai — Paris Gare de Lyon 07 h 58 → Lyon Part-Dieu 09 h 56\nVoiture 12, Place 44 (1re classe, prise électrique)\nRETOUR : Mercredi 15 mai — Lyon Part-Dieu 17 h 04 → Paris Gare de Lyon 19 h 02\nTarif Pro : Échangeable et remboursable sans frais\nTOTAL TTC : 186,00 €',
        },
        b('Which condition applies to this business ticket?', 'Quelle condition s’applique à ce billet professionnel ?'),
        [
          b('It can be exchanged or refunded free of charge', 'Il est échangeable et remboursable sans frais'),
          b('It includes a hotel night', 'Il inclut une nuit d’hôtel'),
          b('It requires changing trains twice', 'Il impose deux correspondances'),
          b('It is non-refundable', 'Il n’est pas remboursable'),
        ],
        {
          explain: b('The confirmation reads « Échangeable et remboursable sans frais ».', 'Le billet indique « Échangeable et remboursable sans frais ».'),
        },
      ),
      mc(
        P.best,
        [
          'Je voudrais un aller-retour direct, échangeable et remboursable, s’il vous plaît.',
          'Donnez un train fermé sans retour.',
          'Je veux dormir sur le quai sans billet.',
          'Un billet sans place et sans heure.',
        ],
        {
          fr: 'Vous réservez un billet flexible pour voir un client :',
          explain: b('Direct = direct / sans correspondance; flexible = échangeable et remboursable.', 'Précisez aller-retour direct, échangeable et remboursable.'),
        },
      ),
      sort(
        b('Sort into Train travel or Hotel & billing.', 'Classez : trajet en train ou hôtel et facturation.'),
        [b('Train travel', 'Trajet en train'), b('Hotel & billing', 'Hôtel et facturation')],
        [
          ['sans correspondance', 0],
          ['une chambre calme', 1],
          ['le quai de départ', 0],
          ['petit-déjeuner compris', 1],
          ['en voiture 12', 0],
          ['facture avec TVA', 1],
        ],
      ),
      gap(
        P.complete,
        'Je souhaite réserver un billet ___ pour Lyon, si possible ___ correspondance.',
        [['aller-retour'], ['sans']],
        {
          choices: [
            ['aller-retour', 'hôtel', 'repas'],
            ['sans', 'sous', 'entre'],
          ],
          explain: b('aller-retour = round trip; sans correspondance = direct.', 'Un billet aller-retour sans correspondance évite les changements.'),
        },
      ),
      dlg(
        b('Checking in at the hotel', 'Arrivée à l’hôtel'),
        b('You check in for a one-night business stay in Bordeaux and ask for an invoice.', 'Vous arrivez à votre hôtel à Bordeaux pour une nuit et demandez une facture.'),
        [['Réceptionniste', 'f'], ['Vous', 'm']],
        [
          [0, 'Bonsoir Monsieur, bienvenue à l’hôtel Saint-Jean ! Vous avez une réservation ?', 'Good evening Sir, welcome to Hotel Saint-Jean! Do you have a reservation?'],
          [1, {
            options: [
              'Bonsoir ! Oui, au nom de Martin, pour une nuit avec petit-déjeuner.',
              'Non, je cherche la gare des trains.',
              'Oui, donnez la voiture 12.',
            ],
            explain: b('Give the reservation name, length of stay, and breakfast option.', 'Donnez votre nom, le nombre de nuits et l’option petit-déjeuner.'),
          }],
          [0, 'Parfait, voici votre carte de chambre au troisième étage. Le Wi-Fi est gratuit.', 'Perfect, here is your room key on the third floor. Wi-Fi is free.'],
          [1, {
            options: [
              'Merci ! Est-ce que je pourrai avoir une facture au nom de mon entreprise demain matin ?',
              'Non, je paye sans papier.',
              'Je pars maintenant sans dormir.',
            ],
            explain: b('Ask politely for une facture au nom de mon entreprise for accounting.', 'Demandez une facture au nom de votre entreprise pour la comptabilité.'),
          }],
        ],
      ),
    ],
    [
      b('Key rail terms: « aller-retour », « sans correspondance », « échangeable et remboursable ».', 'Mots du train : « aller-retour », « sans correspondance », « échangeable et remboursable ».'),
      b('On-site at French stations, check « le quai » 20 minutes before departure.', 'En gare, le quai s’affiche environ 20 minutes avant le départ.'),
      b('Always ask for « une facture au nom de l’entreprise » at checkout.', 'Demandez toujours une facture au nom de l’entreprise pour vos frais.'),
    ],
    [
      ['un aller-retour', b('a round trip', 'trajet aller et retour')],
      ['une correspondance', b('a connection / transfer', 'changement de train')],
      ['une facture', b('an invoice', 'document comptable')],
      ['le quai', b('the platform', 'voie d’embarquement')],
      ['compris', b('included', 'inclus dans le prix')],
    ],
  ),

  lesson(
    C,
    3,
    ['travel-expenses-receipts', 'notes-de-frais-et-justificatifs'],
    b('Delays, receipts & expense claims', 'Retards, justificatifs et notes de frais'),
    b('Warn clients smoothly if travel is delayed and submit complete expense claims back at work.', 'Prévenir poliment en cas de retard et déposer des notes de frais complètes.'),
    [
      b('Inform hosts calmly when a train or flight runs late', 'Avertir avec tact lorsque votre transport a du retard'),
      b('Keep the right receipts and distinguish « reçu » from « facture »', 'Conserver les bons justificatifs et distinguer reçu et facture'),
      b('Submit an expense claim cleanly to your accounting team', 'Présenter une note de frais complète au service comptable'),
    ],
    13,
    [
      card(
        b('Handling delays & expense claims', 'Imprévus de trajet et notes de frais'),
        b(
          'If transport stalls, message early: **Mon train a vingt minutes de retard ; j’arriverai vers 10 h 20, toutes mes excuses.** After the trip, gather your **justificatifs** (receipts/invoices) to file **une note de frais** (expense report) and get **remboursé**.',
          'Si le trajet prend du retard, prévenez tôt : **Mon train a vingt minutes de retard ; j’arriverai vers 10 h 20, toutes mes excuses.** Au retour, rassemblez vos **justificatifs** pour remplir **une note de frais** et être **remboursé**.',
        ),
        {
          ex: [
            ['Je vous prie d’excuser ce retard indépendant de ma volonté.', 'Please excuse this delay beyond my control.'],
            ['Voici le justificatif du repas d’affaires avec le montant de la TVA.', 'Here is the business lunch receipt showing the VAT amount.'],
          ],
        },
      ),
      trap(
        b('Don’t keep only the bank-card slip!', 'Ne gardez pas que le ticket de carte bancaire !'),
        b(
          'In France, the small card slip (*le ticket de carte bancaire*) shows the total but not the VAT (**la TVA**) or meal details. Always ask for **la note** (restaurant receipt) or **la facture**—without **un justificatif conforme**, accounting can refuse reimbursement!',
          'Le petit ticket de carte bancaire ne suffit souvent pas en comptabilité car il ne détaille pas **la TVA** ni les articles. Demandez toujours **la note** au restaurant ou **la facture** pour que votre **justificatif** soit accepté.',
        ),
      ),
      flash(
        b('Expenses & delays', 'Retards et remboursements'),
        [
          ['une note de frais', b('an expense claim / report', 'demande de remboursement pro')],
          ['un justificatif', b('a receipt / proof of expense', 'preuve papier ou PDF')],
          ['la TVA', b('VAT / sales tax', 'taxe sur la valeur ajoutée')],
          ['être remboursé', b('to be reimbursed', 'recevoir l’argent avancé')],
          ['avoir du retard', b('to be delayed / late', 'arriver après l’heure prévue')],
        ],
      ),
      mc(
        P.best,
        [
          'Bonjour, mon train a quinze minutes de retard ; j’arriverai vers 10 h 20, toutes mes excuses.',
          'Je n’arrive pas, tant pis.',
          'Le train est parti sans moi hier.',
          'Attendez jusqu’à minuit si vous voulez.',
        ],
        {
          fr: 'Vous êtes bloqué en gare avant un rendez-vous à 10 h :',
          explain: b('Give the exact delay, your new arrival time, and apologize politely.', 'Indiquez la durée du retard, la nouvelle heure d’arrivée et présentez vos excuses.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une note de frais', b('an expense claim', 'relevé des dépenses pro')],
          ['un justificatif', b('a receipt / proof', 'document de preuve')],
          ['la TVA', b('VAT (tax)', 'taxe affichée sur la facture')],
          ['être remboursé', b('to be reimbursed', 'récupérer la somme avancée')],
          ['un repas d’affaires', b('a business meal', 'déjeuner avec un client')],
        ],
      ),
      gap(
        P.complete,
        'Pour être ___, vous devez joindre tous les ___ à votre note de frais.',
        [['remboursé'], ['justificatifs']],
        {
          choices: [
            ['remboursé', 'annulé', 'logé'],
            ['justificatifs', 'horaires', 'quais'],
          ],
          explain: b('Attach all justificatifs (receipts) to get remboursé (reimbursed).', 'Il faut joindre les justificatifs pour être remboursé.'),
        },
      ),
      ord(
        P.order,
        'Voici le reçu du taxi pour ma note de frais.',
        {
          tr: 'Here is the taxi receipt for my expense claim.',
          extra: ['sans', 'billet'],
          explain: b('Voici + noun introduces the attached or handed document cleanly.', 'Voici le reçu du taxi… présente clairement la pièce jointe.'),
        },
      ),
      dlg(
        b('Calling ahead from the train', 'Prévenir depuis le train'),
        b('Your train slows down outside Lyon; you call your host Julien.', 'Votre train ralentit avant Lyon ; vous prévenez votre hôte Julien.'),
        [['Julien', 'm2'], ['Vous', 'f']],
        [
          [0, 'Allô, Julien à l’appareil ! Tout va bien pour votre trajet ?', 'Hello, Julien speaking! Is everything going well with your trip?'],
          [1, {
            options: [
              'Bonjour Julien ! Désolée, mon train a vingt minutes de retard. J’arriverai à votre bureau vers 10 h 25.',
              'Bonjour ! Je suis partie dans un autre pays.',
              'Oui, le taxi coûte cent euros.',
            ],
            explain: b('Explain the delay clearly and give your revised arrival time.', 'Annoncez clairement le retard et l’heure d’arrivée prévue.'),
          }],
          [0, 'Aucun souci, merci de m’avoir prévenu ! On commencera par un café quand vous arrivez.', 'No problem at all, thanks for letting me know! We will start with a coffee when you arrive.'],
          [1, {
            options: [
              'Merci pour votre compréhension, à tout de suite !',
              'Non, gardez le reçu pour demain.',
              'Au revoir pour toujours.',
            ],
            explain: b('Thank your host for understanding and say see you shortly.', 'Remerciez pour la compréhension et terminez par à tout de suite !'),
          }],
        ],
      ),
      write(
        b('Send your expense claim to accounting', 'Envoyez votre note de frais à la comptabilité'),
        b('Write a short message (25–55 words) to your accounting team listing two expenses from your trip to Lyon (train ticket and client lunch), confirming the receipts are attached, and asking for reimbursement.', 'Écrivez un court message (25–55 mots) au service comptable en citant deux dépenses de votre déplacement à Lyon (billet de train et déjeuner client), en précisant que les justificatifs sont joints.'),
        25,
        55,
        [
          b('Mention the trip and two expenses clearly', 'Citer le déplacement et deux dépenses précises'),
          b('Confirm that receipts or invoices are attached', 'Préciser que les justificatifs sont joints'),
          b('Close politely with a thank-you', 'Terminer poliment par un remerciement'),
        ],
        'Bonjour Sophie, suite à mon déplacement à Lyon cette semaine, je vous envoie ma note de frais. Vous trouverez en pièce jointe le justificatif du billet de train (186 €) et la note du déjeuner client (54 €). Merci d’avance pour le remboursement, bonne journée !',
        { phrases: ['suite à mon déplacement à…', 'Vous trouverez en pièce jointe…', 'le justificatif de…', 'Merci d’avance pour le remboursement'] },
      ),
    ],
    [
      b('Warn hosts early with delay + new ETA: « Mon train a vingt minutes de retard, j’arriverai vers… »', 'Prévenez dès que possible avec la durée du retard et l’heure prévue.'),
      b('Keep full receipts showing VAT (« la note » / « la facture »), not just the card slip.', 'Conservez la note détaillée avec TVA, pas uniquement le ticket de carte.'),
      b('File « une note de frais » with all « justificatifs » attached.', 'Joignez chaque justificatif à votre note de frais.'),
    ],
    [
      ['une note de frais', b('an expense claim', 'relevé des dépenses')],
      ['un justificatif', b('a receipt / proof', 'pièce comptable')],
      ['la TVA', b('VAT / sales tax', 'taxe incluse')],
      ['rembourser', b('to reimburse', 'rendre une somme avancée')],
      ['avoir du retard', b('to be delayed', 'arriver après l’heure')],
    ],
  ),
];

export default lessons;
