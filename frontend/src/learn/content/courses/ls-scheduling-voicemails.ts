import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Medical clinics, repair garages, hair salons, and town halls leave fast voicemails full of paired phone digits, rescheduled dates, and required paperwork. Train yourself to verify caller names, callback numbers, changed times, and documents with zero guesswork.',
    'Cabinets médicaux, garages, salons de coiffure ou mairies laissent des messages rapides remplis de numéros en paires, de dates modifiées et de pièces à fournir. Apprenez à vérifier l’appelant, le numéro de rappel, le nouvel horaire et les documents demandés.',
  ),
  outcomes: [
    b('Decode two-digit French phone numbers including tricky 70s, 80s, and 90s', 'Décoder les numéros de téléphone à deux chiffres, y compris 70, 80 et 90'),
    b('Distinguish moved earlier (avancé), postponed (reporté), and cancelled (annulé)', 'Distinguer avancé, reporté et annulé dans un changement de rendez-vous'),
    b('Catch required documents such as carte Vitale, ordonnance, and justificatif de domicile', 'Repérer les pièces demandées : carte Vitale, ordonnance, justificatif de domicile'),
    b('Leave clear, polite callback voicemails after the beep (après le bip)', 'Laisser un message clair et complet sur répondeur après le bip'),
  ],
};

const CLINIC_VM: Doc = {
  look: 'sms',
  title: b('Voicemail transcript – Dr. Girard’s clinic', 'Transcription – Répondeur du cabinet médical'),
  text: '« Bonjour madame Morel, ici le secrétariat du docteur Girard. Nous vous appelons pour confirmer votre rendez-vous de mardi quatorze mai à dix heures trente. Merci d’apporter votre carte Vitale et les résultats de votre prise de sang. En cas d’empêchement, rappelez-nous vite au zéro un, quarante-deux, quatre-vingt-cinq, soixante-douze, onze. Bonne journée ! »',
};

const SALON_VM: Doc = {
  look: 'sms',
  title: b('Voicemail transcript – Salon Ligne Claire', 'Transcription – Répondeur du salon'),
  text: '« Bonjour ! C’est le salon Ligne Claire. Suite à un imprévu, votre rendez-vous de jeudi à seize heures est malheureusement annulé. En revanche, nous pouvons vous proposer vendredi à onze heures quinze ou samedi à neuf heures trente. Merci de rappeler avant dix-neuf heures ou de laisser votre nom et vos disponibilités après le bip ! »',
};

const MAIRIE_VM: Doc = {
  look: 'notice',
  title: b('Phone menu transcript – City Hall', 'Transcription – Standard de la mairie'),
  text: '« Bienvenue à la mairie de Dijon. Nos guichets sont ouverts du lundi au vendredi de huit heures trente à dix-sept heures, sauf le jeudi après-midi. Pour retirer votre passeport, tapez 1. N’oubliez pas votre ancienne pièce d’identité et un justificatif de domicile de moins de trois mois. Pour parler à un conseiller, tapez 3. »',
};

const C = 'ls-scheduling-voicemails';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['scheduling-voicemails-medical', 'repondeur-rendez-vous-medicaux'],
    b('Clinic voicemails & callback numbers', 'Messages médicaux et numéros de rappel'),
    b('Catch caller names, paired French phone digits, and clinic documents in medical voicemails.', 'Repérer l’appelant, les numéros de téléphone en paires et les documents médicaux demandés.'),
    [
      b('Understand how French phone numbers are spoken in five two-digit pairs', 'Comprendre les numéros français énoncés par groupes de deux chiffres'),
      b('Verify date, time, and caller name in clinic callbacks', 'Vérifier la date, l’heure et le nom du secrétariat'),
      b('Recognise key medical documents: carte Vitale, ordonnance, prise de sang', 'Identifier les documents demandés : carte Vitale, ordonnance, prise de sang'),
    ],
    13,
    [
      card(
        b('Inside a French medical voicemail', 'Anatomie d’un message médical'),
        b(
          'Medical secretaries pack four facts into 15 seconds: 1) **who calls** (**ici le secrétariat du docteur…**), 2) **which slot** (**mardi 14 mai à 10 h 30**), 3) **what to bring** (**carte Vitale**, **ordonnance** = prescription, **prise de sang** = blood test), and 4) **what to do if unavailable** (**en cas d’empêchement, rappelez-nous au…**).',
          'Un secrétariat médical donne quatre infos en quinze secondes : 1) **qui appelle** (**ici le secrétariat du docteur…**), 2) **le créneau**, 3) **les pièces à apporter** (**carte Vitale**, **ordonnance**, **prise de sang**), 4) **le numéro de rappel en cas d’empêchement**.',
        ),
        {
          ex: [
            ['Merci d’apporter votre carte Vitale et votre dernière ordonnance.', 'Please bring your health insurance card and your latest prescription.'],
            ['En cas d’empêchement, rappelez-nous au plus vite.', 'If you cannot make it, call us back as soon as possible.'],
          ],
        },
      ),
      tip(
        b('Hearing French phone digits in pairs', 'Entendre les numéros de téléphone par paires'),
        b(
          'France uses ten digits spoken as **five pairs**: `01 42 85 72 11` = *zéro un, quarante-deux, quatre-vingt-cinq, soixante-douze, onze*. Watch the 70s (**soixante-dix** + 1–9), 80s (**quatre-vingts** + 1–9), and 90s (**quatre-vingt-dix** + 1–9) so you never drop a ten!',
          'En France, les dix chiffres se disent par **cinq paires** : `01 42 85 72 11` = *zéro un, quarante-deux, quatre-vingt-cinq, soixante-douze, onze*. Restez attentif aux dizaines de 70, 80 et 90 !',
        ),
      ),
      doc(
        CLINIC_VM,
        b('What must Madame Morel bring, and which number should she call back if unavailable?', 'Que doit apporter madame Morel et à quel numéro doit-elle rappeler en cas d’empêchement ?'),
        [
          b('Her carte Vitale and blood test results; call 01 42 85 72 11.', 'Sa carte Vitale et sa prise de sang ; rappeler au 01 42 85 72 11.'),
          b('Her passport and a bill; call 01 42 85 62 11.', 'Son passeport et une facture ; rappeler au 01 42 85 62 11.'),
          b('Only her ID card; call 06 42 85 72 11.', 'Seulement sa carte d’identité ; rappeler au 06 42 85 72 11.'),
          b('Her old glasses; call 01 32 85 92 11.', 'Ses lunettes ; rappeler au 01 32 85 92 11.'),
        ],
        {
          explain: b('« votre carte Vitale et les résultats de votre prise de sang » + « zéro un, quarante-deux, quatre-vingt-cinq, soixante-douze, onze » = 01 42 85 72 11.', 'Elle doit apporter carte Vitale et prise de sang, et rappeler le 01 42 85 72 11.'),
        },
      ),
      mc(
        P.best,
        [
          '06 78 92 14 35',
          '06 68 82 14 35',
          '06 78 92 40 35',
          '06 18 92 14 35',
        ],
        {
          fr: 'Vous entendez : « Merci de me rappeler au zéro six, soixante-dix-huit, quatre-vingt-douze, quatorze, trente-cinq. » Quel est le bon numéro ?',
          explain: b('soixante-dix-huit = 78; quatre-vingt-douze = 92; quatorze = 14; trente-cinq = 35.', '78 (soixante-dix-huit), 92 (quatre-vingt-douze), 14, 35.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le cabinet médical', b('doctor’s practice / clinic', 'lieu de consultation du médecin')],
          ['la carte Vitale', b('French public health card', 'carte d’assurance maladie')],
          ['une ordonnance', b('medical prescription', 'document du médecin pour la pharmacie')],
          ['en cas d’empêchement', b('if you cannot attend', 'si vous ne pouvez pas venir')],
          ['rappeler au…', b('to call back at (number)', 'téléphoner en retour à ce numéro')],
        ],
      ),
      gap(
        P.complete,
        'Merci de confirmer votre présence et d’apporter votre ___ ainsi que votre dernière ___.',
        [['carte Vitale'], ['ordonnance']],
        {
          choices: [
            ['carte Vitale', 'carte postale', 'clé de chambre'],
            ['ordonnance', 'valise', 'monnaie'],
          ],
          explain: b('carte Vitale (health card) and ordonnance (prescription) are standard clinic items.', 'On demande presque toujours la carte Vitale et la dernière ordonnance.'),
        },
      ),
      ord(
        P.order,
        'Merci de nous rappeler avant dix-huit heures au secrétariat.',
        {
          tr: 'Please call us back at the front desk before 6 p.m.',
          extra: ['carte'],
          explain: b('Merci de + infinitive (nous rappeler) + time (avant dix-huit heures) + place.', '« Merci de nous rappeler » précède l’heure limite puis le service.'),
        },
      ),
      dlg(
        b('Calling the clinic back', 'Rappeler le secrétariat'),
        b('You call Dr. Girard’s front desk to confirm Tuesday’s visit.', 'Vous rappelez le secrétariat du docteur Girard pour confirmer votre venue.'),
        [['Secrétaire', 'f'], ['Vous', 'm2']],
        [
          [0, 'Cabinet du docteur Girard, bonjour !', 'Dr Girard’s office, hello!'],
          [1, {
            options: [
              'Bonjour madame, je vous appelle suite à votre message pour confirmer mon rendez-vous de mardi à 10 h 30.',
              'Bonjour, j’ai pris une ordonnance au marché hier.',
              'Merci, j’annule ma carte Vitale ce soir.',
            ],
            explain: b('State why you are calling (« suite à votre message ») + date and time.', 'Mentionnez « suite à votre message » et rappelez le jour et l’heure.'),
          }],
          [0, 'Très bien monsieur, c’est noté ! Vous pensez bien à votre carte Vitale ?', 'Very well sir, noted! Will you remember your carte Vitale?'],
          [1, {
            options: [
              'Oui, tout est prêt avec ma prise de sang. Bonne journée !',
              'Non, je suis au rez-de-chaussée.',
              'Oui, le train part voie quatre.',
            ],
            explain: b('Confirm you have both requested items ready.', 'Confirmez simplement que vous apportez les documents demandés.'),
          }],
        ],
      ),
    ],
    [
      b('French phone numbers are read as 5 two-digit pairs (watch 70s, 80s, 90s).', 'Les numéros français se lisent en 5 paires de deux chiffres (attention à 70, 80, 90).'),
      b('en cas d’empêchement = if something comes up / if you cannot make it.', 'en cas d’empêchement = si vous ne pouvez pas vous déplacer.'),
      b('carte Vitale = health card; ordonnance = prescription; prise de sang = blood test.', 'carte Vitale, ordonnance et prise de sang sont les pièces médicales clés.'),
    ],
    [
      ['le secrétariat', b('front desk / reception office', 'service qui gère les rendez-vous')],
      ['la carte Vitale', b('health insurance card', 'carte d’assurance maladie')],
      ['une ordonnance', b('prescription', 'papier médical pour les soins')],
      ['en cas d’empêchement', b('if unable to attend', 'si un imprévu vous empêche de venir')],
      ['suite à votre message', b('following your voicemail', 'en réponse à votre appel')],
    ],
  ),

  lesson(
    C,
    2,
    ['scheduling-voicemails-date-changes', 'repondeur-changements-horaires'],
    b('Changed dates, cancellations & callbacks', 'Dates modifiées, annulations et rappels'),
    b('Distinguish avancé (moved earlier), reporté (postponed), and annulé (cancelled) in everyday voicemails.', 'Distinguer avancé, reporté et annulé dans les messages vocaux de rendez-vous.'),
    [
      b('Never confuse avancé à (moved earlier) and reporté à (moved later)', 'Ne jamais confondre avancé à et reporté à'),
      b('Catch alternative slots proposed by salons, garages, or technicians', 'Repérer les créneaux de remplacement proposés par un commerce ou un artisan'),
      b('Understand closing deadlines such as d’ici vendredi vs à partir de vendredi', 'Distinguer d’ici vendredi et à partir de vendredi'),
    ],
    13,
    [
      card(
        b('Earlier, later, or cancelled?', 'Avancé, reporté ou annulé ?'),
        b(
          'Schedule changes hinge on three key participles: **avancé à…** means moved **earlier**, **reporté à…** / **décalé à…** means pushed **later**, and **annulé** means **cancelled** (with **maintenu** = kept as scheduled). Always listen to the end of the voicemail for alternative slots (**nous pouvons vous proposer…**) and callback deadlines (**merci de rappeler avant 19 h**).',
          'Trois mots décident de votre agenda : **avancé à…** (plus tôt), **reporté à…** / **décalé à…** (plus tard) et **annulé** (supprimé, à l’inverse de **maintenu**). Écoutez jusqu’au bout pour noter les nouveaux créneaux proposés et l’heure limite de rappel.',
        ),
        {
          ex: [
            ['Le rendez-vous de 15 h est avancé à 13 h 30.', 'The 3:00 p.m. appointment is moved earlier to 1:30 p.m.'],
            ['Suite à un imprévu, la visite est reportée à jeudi.', 'Due to an unexpected issue, the visit is postponed to Thursday.'],
          ],
        },
      ),
      flash(
        b('Rescheduling voicemail verbs', 'Mots des reports et annulations'),
        [
          ['avancé à…', b('moved earlier to…', 'déplacé à une heure ou date plus proche')],
          ['reporté à…', b('postponed / moved later to…', 'décalé à plus tard')],
          ['annulé', b('cancelled', 'supprimé complètement')],
          ['suite à un imprévu', b('due to an unexpected issue', 'à cause d’un événement non prévu')],
          ['après le bip', b('after the beep', 'après le signal du répondeur')],
        ],
      ),
      doc(
        SALON_VM,
        b('What happened to Thursday’s 4:00 p.m. appointment and what options remain?', 'Qu’arrive-t-il au rendez-vous de jeudi 16 h et que propose le salon ?'),
        [
          b('Thursday is cancelled; they offer Friday at 11:15 or Saturday at 9:30.', 'Jeudi est annulé ; ils proposent vendredi à 11 h 15 ou samedi à 9 h 30.'),
          b('Thursday is moved earlier to 11:15 on the same day.', 'Jeudi est simplement avancé à 11 h 15 le même jour.'),
          b('Thursday is kept at 16:00 unless you call before 19:00.', 'Jeudi est maintenu à 16 h sauf appel avant 19 h.'),
          b('The salon is closed all week until Monday morning.', 'Le salon reste fermé toute la semaine jusqu’à lundi.'),
        ],
        {
          explain: b('Thursday 16:00 is « malheureusement annulé », with alternatives « vendredi à onze heures quinze ou samedi à neuf heures trente ».', 'Le créneau de jeudi 16 h est annulé ; deux autres créneaux sont proposés vendredi et samedi.'),
        },
      ),
      sort(
        b('Sort each cue: Earlier / Confirmed or Postponed / Cancelled?', 'Classez : plus tôt / confirmé ou plus tard / annulé ?'),
        [b('Earlier / Confirmed', 'Plus tôt ou maintenu'), b('Later / Cancelled', 'Plus tard ou annulé')],
        [
          ['Avancé à neuf heures', 0],
          ['Reporté à la semaine prochaine', 1],
          ['Votre créneau est maintenu', 0],
          ['Malheureusement annulé', 1],
          ['Rendez-vous décalé à mardi prochain', 1],
          ['Nous vous recevons plus tôt à 14 h', 0],
        ],
      ),
      mc(
        P.best,
        [
          'Vendredi à 13 h 30',
          'Vendredi à 16 h 30',
          'Samedi à 15 h 00',
          'Le rendez-vous est annulé sans date',
        ],
        {
          fr: 'Le garagiste vous laisse ce message : « Votre contrôle technique prévu vendredi à quinze heures est avancé à treize heures trente le même jour. » Quand devez-vous venir ?',
          explain: b('avancé à = moved earlier -> Friday at 13:30 instead of 15:00.', '« Avancé à treize heures trente » place le rendez-vous plus tôt le vendredi à 13 h 30.'),
        },
      ),
      gap(
        P.complete,
        'Votre rendez-vous de mardi n’est pas annulé, il est simplement ___ à jeudi matin ; merci de laisser vos ___ après le bip.',
        [['reporté'], ['coordonnées']],
        {
          choices: [
            ['reporté', 'supprimé', 'oublié'],
            ['coordonnées', 'ordonnances', 'baguettes'],
          ],
          explain: b('reporté = postponed to Thursday; coordonnées = contact details (name & number).', '« Reporté » s’oppose à annulé, et on laisse ses « coordonnées » après le bip.'),
        },
      ),
      ord(
        P.order,
        'Le rendez-vous de vendredi est finalement reporté à lundi matin.',
        {
          tr: 'Friday’s appointment is finally postponed to Monday morning.',
          extra: ['bip'],
          explain: b('Subject (Le rendez-vous de vendredi) + est finalement reporté à + new time.', 'Sujet + « est finalement reporté à » + nouvelle date.'),
        },
      ),
      trap(
        b('Time-limit trap: d’ici vendredi vs à partir de vendredi', 'Attention : d’ici vendredi ou à partir de vendredi'),
        b(
          'In callbacks, **d’ici vendredi** means **between now and Friday** (deadline = Friday). **À partir de vendredi** means **starting Friday onward**. Mixing them up means calling after the clinic closed your slot!',
          'Sur un répondeur, **d’ici vendredi** signifie **avant vendredi au plus tard**, alors que **à partir de vendredi** veut dire **seulement dès vendredi et après**. Ne confondez pas les deux !',
        ),
      ),
    ],
    [
      b('avancé à = moved earlier; reporté / décalé à = postponed; maintenu = kept as planned.', 'avancé à = plus tôt ; reporté / décalé à = plus tard ; maintenu = confirmé tel quel.'),
      b('Always note alternative slots offered after En revanche / Nous pouvons vous proposer.', 'Notez les créneaux de remplacement après En revanche ou Nous pouvons vous proposer.'),
      b('d’ici [day] = by/before that day; à partir de [day] = starting from that day.', 'd’ici [jour] = au plus tard ce jour-là ; à partir de [jour] = dès ce jour-là.'),
    ],
    [
      ['avancé à', b('moved earlier to', 'déplacé plus tôt à')],
      ['reporté à', b('postponed to', 'remis à plus tard')],
      ['annulé', b('cancelled', 'supprimé')],
      ['vos coordonnées', b('your contact details', 'nom et numéro de rappel')],
      ['d’ici vendredi', b('by Friday at the latest', 'avant vendredi inclus')],
    ],
  ),

  lesson(
    C,
    3,
    ['scheduling-voicemails-admin-trees', 'repondeur-demarches-standard'],
    b('Admin menus, paperwork & leaving voicemails', 'Standards administratifs et messages vocaux'),
    b('Navigate town-hall phone trees, verify required ID proofs, and record a crisp callback message.', 'Suivre les menus téléphoniques, noter les pièces justificatives et laisser un message clair.'),
    [
      b('Catch automated prompts (tapez 1, horaires d’ouverture, sauf le jeudi)', 'Saisir les consignes automatiques (tapez 1, horaires, exceptions)'),
      b('Identify admin documents: pièce d’identité and justificatif de domicile', 'Repérer les justificatifs : pièce d’identité et justificatif de domicile'),
      b('Write and deliver a clear A2 voicemail with name, number, and availability', 'Rédiger un message vocal complet avec nom, numéro et disponibilités'),
    ],
    13,
    [
      card(
        b('Decoding official office recordings', 'Décoder les standards administratifs'),
        b(
          'City halls, schools, and offices open with automated menus: **Nos guichets sont ouverts de… à…, sauf…** (open from… to…, except…), **Pour [service], tapez 1**, and **N’oubliez pas votre pièce d’identité et un justificatif de domicile de moins de trois mois** (proof of address under 3 months old, such as an electricity bill or rent receipt).',
          'Mairies et services commencent par un menu vocal : **Nos guichets sont ouverts de… à…, sauf…**, **Pour…, tapez 1** et **N’oubliez pas votre pièce d’identité et un justificatif de domicile de moins de trois mois**.',
        ),
        {
          ex: [
            ['Pour prendre rendez-vous, tapez 2 ; pour parler à un conseiller, tapez 3.', 'To book an appointment, press 2; to speak to an advisor, press 3.'],
            ['Apportez un justificatif de domicile de moins de trois mois.', 'Bring a proof of address dated within the last three months.'],
          ],
        },
      ),
      doc(
        MAIRIE_VM,
        b('When are the City Hall counters closed, and which two documents are needed for a passport pickup?', 'Quand les guichets sont-ils fermés et quels deux documents faut-il pour retirer un passeport ?'),
        [
          b('Closed weekends and Thursday afternoon; bring your old ID and proof of address under 3 months old.', 'Fermés le week-end et le jeudi après-midi ; apporter l’ancienne pièce d’identité et un justificatif de moins de 3 mois.'),
          b('Closed Monday morning; bring your carte Vitale and train ticket.', 'Fermés le lundi matin ; apporter la carte Vitale et un billet de train.'),
          b('Open every day until 19:00; bring only your bank card.', 'Ouverts tous les jours jusqu’à 19 h ; apporter seulement sa carte bancaire.'),
          b('Closed all day Thursday; press 3 before arriving.', 'Fermés toute la journée du jeudi ; taper 3 avant de venir.'),
        ],
        {
          explain: b('« du lundi au vendredi… sauf le jeudi après-midi » + « ancienne pièce d’identité et un justificatif de domicile de moins de trois mois ».', 'Le jeudi après-midi est fermé (en plus du week-end) et il faut l’ancienne pièce d’identité + justificatif récent.'),
        },
      ),
      mc(
        P.best,
        [
          'Appuyer sur la touche 3',
          'Appuyer sur la touche étoile',
          'Raccrocher et rappeler jeudi',
          'Envoyer un courrier papier',
        ],
        {
          fr: 'Vous entendez : « Pour parler à un conseiller, tapez 3 ; pour réécouter ce message, tapez étoile. » Que faites-vous pour joindre quelqu’un ?',
          explain: b('« tapez 3 » = press key 3 to reach an advisor (* = star key replays).', 'Il faut appuyer sur 3 (« tapez 3 ») ; la touche étoile sert à réécouter.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une pièce d’identité', b('official ID (passport / ID card)', 'passeport ou carte nationale d’identité')],
          ['un justificatif de domicile', b('recent proof of address', 'facture récente ou quittance de loyer')],
          ['taper 1', b('to press 1 on the keypad', 'appuyer sur la touche 1')],
          ['le guichet', b('service desk / counter', 'comptoir d’accueil administratif')],
          ['de moins de trois mois', b('dated within the last 3 months', 'datant de moins de 90 jours')],
        ],
      ),
      gap(
        P.complete,
        'Pour retirer votre carte, présentez une ___ d’identité et un ___ de domicile récent.',
        [['pièce'], ['justificatif']],
        {
          choices: [
            ['pièce', 'carte', 'voiture'],
            ['justificatif', 'ascenseur', 'croissant'],
          ],
          explain: b('pièce d’identité (official ID) + justificatif de domicile (proof of address).', 'Les deux expressions fixes sont « pièce d’identité » et « justificatif de domicile ».'),
        },
      ),
      dlg(
        b('Leaving a clear voicemail after the beep', 'Laisser un message après le bip'),
        b('You reach a dental clinic’s answering machine and leave a callback request.', 'Vous tombez sur le répondeur du cabinet dentaire et laissez un message complet.'),
        [['Répondeur', 'f2'], ['Vous', 'm']],
        [
          [0, 'Vous êtes bien au cabinet dentaire Pasteur. Merci de laisser votre nom, votre numéro et l’objet de votre appel après le bip.', 'You have reached Pasteur Dental Clinic. Please leave your name, number, and reason for calling after the beep.'],
          [1, {
            options: [
              'Bonjour, ici Paul Mercier, au 06 44 12 89 30. J’appelle pour déplacer mon rendez-vous de mercredi à vendredi matin, si possible.',
              'Bonjour, tapez 1 pour le justificatif de domicile.',
              'Merci, j’ai payé sans contact hier soir.',
            ],
            explain: b('Include greeting, full name, callback number, and exact request.', 'Donnez toujours nom, numéro de rappel et objet précis de l’appel.'),
          }],
          [0, 'Merci pour votre message. Pour le réécouter, tapez 1 ; sinon, vous pouvez raccrocher.', 'Thank you for your message. To replay it, press 1; otherwise you may hang up.'],
          [1, {
            options: [
              'Merci, je reste joignable toute l’après-midi. Au revoir !',
              'D’accord, je libère la chambre avant onze heures.',
              'Oui, le train a dix minutes de retard.',
            ],
            explain: b('Adding when you can be reached (« joignable toute l’après-midi ») + Au revoir closes politely.', 'Préciser quand vous êtes joignable facilite le rappel.'),
          }],
        ],
      ),
      ord(
        P.order,
        'Veuillez rappeler pendant nos horaires d’ouverture dès demain matin.',
        {
          tr: 'Please call back during our opening hours starting tomorrow morning.',
          extra: ['étoile'],
          explain: b('Veuillez + infinitive (rappeler) + pendant nos horaires d’ouverture + time.', '« Veuillez rappeler » ouvre la consigne polie, suivi des horaires puis du moment.'),
        },
      ),
      write(
        b('Draft your callback voicemail', 'Rédigez votre message sur répondeur'),
        b('Write 30–50 words for a voicemail you leave after hearing the beep: state your full name, your phone number in digits, say you want to reschedule Tuesday’s appointment to Thursday afternoon, and confirm you have the required documents.', 'Écrivez 30 à 50 mots pour un message vocal après le bip : donnez votre nom complet, votre numéro de téléphone, demandez à reporter votre rendez-vous de mardi à jeudi après-midi et confirmez que vous avez les documents demandés.'),
        30,
        50,
        [
          b('Give full name and callback phone number', 'Donner son nom complet et son numéro de rappel'),
          b('Ask clearly to move the appointment (reporter / déplacer)', 'Demander clairement le report du rendez-vous'),
          b('Confirm documents (pièce d’identité / carte Vitale / justificatif) and close politely', 'Confirmer les documents et conclure poliment'),
        ],
        'Bonjour, ici Claire Laurent, joignable au 06 51 84 29 17. Suite à un empêchement, je souhaite reporter mon rendez-vous de mardi à jeudi après-midi, vers quinze heures. J’ai déjà préparé ma pièce d’identité et mon justificatif de domicile. Merci de me rappeler, bonne journée !',
      ),
    ],
    [
      b('Listen for sauf (except) right after opening hours to spot mid-week closures.', 'Repérez le mot sauf juste après les horaires pour noter les fermetures.'),
      b('pièce d’identité + justificatif de domicile de moins de trois mois are standard admin requirements.', 'pièce d’identité et justificatif de domicile récent reviennent dans presque toute démarche.'),
      b('In a callback voicemail, always give name, 10-digit number, exact request, and when you are reachable.', 'Dans un message vocal, donnez toujours nom, numéro, motif précis et créneau où vous joindre.'),
    ],
    [
      ['une pièce d’identité', b('official photo ID', 'carte d’identité ou passeport')],
      ['un justificatif de domicile', b('proof of address', 'facture récente prouvant l’adresse')],
      ['taper 1 / 3', b('press 1 / 3', 'appuyer sur la touche 1 ou 3')],
      ['le guichet', b('service counter', 'bureau d’accueil du public')],
      ['joignable', b('reachable by phone', 'disponible pour répondre au téléphone')],
    ],
  ),
];

export default lessons;
