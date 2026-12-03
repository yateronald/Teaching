import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At A2 on the 2026 TEF Listening exam, telephone audio makes up a large slice of short clips: automated phone trees ("tapez un, faites le dièse"), office out-of-office greetings, clinic reminders, and colleague voicemails. This course teaches you to match the exact caller goal to the right keypad key, capture extensions and callback windows on one listen, and avoid outdated hours.',
    'Au niveau A2 du TEF Compréhension orale 2026, les messages téléphoniques occupent une place centrale : serveurs vocaux (« tapez un, faites le dièse »), répondeurs de fermeture, rappels de rendez-vous et messages vocaux de collègues. Ce cours vous apprend à associer votre besoin à la bonne touche, noter poste et plage de rappel en une écoute et éviter les pièges d’horaires.',
  ),
  outcomes: [
    b('Select the exact keypad option (1, 2, 3, #, or *) in automated Francophone phone menus', 'Choisir la bonne touche (1, 2, 3, # ou *) dans un serveur vocal automatisé'),
    b('Separate extensions (postes), callback numbers, and toll-free emergency lines accurately', 'Distinguer numéro de poste, numéro de rappel et ligne d’urgence sans erreur'),
    b('Extract who called, why, and what action is expected from realistic voicemails', 'Identifier appelant, motif et action demandée dans un message vocal du quotidien'),
    b('Spot out-of-office return dates, alternate contacts, and urgent cutoffs in office greetings', 'Repérer dates de retour, collègues remplaçants et délais urgents sur un répondeur'),
  ],
};

const C = 'tef26-co-04';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-04-l1-automated-phone-menus', 'tef26-co-04-l1-serveurs-vocaux-et-touches'],
    b('Automated phone menus & keypad keys', 'Serveurs vocaux et touches du clavier'),
    b('Navigate French and Canadian automated phone trees to press the right key on the very first play.', 'Comprendre les menus téléphoniques automatisés pour appuyer sur la bonne touche dès la première écoute.'),
    [
      b('Understand standard phone menu verbs: tapez, appuyez sur, faites le, patientez', 'Reconnaître les verbes de menu : tapez, appuyez sur, faites le, patientez'),
      b('Recognise key symbols in French: la touche dièse (#) and la touche étoile (*)', 'Comprendre les touches spéciales : le dièse (#) et l’étoile (*)'),
      b('Match a caller’s specific need to the right extension instead of pressing too early', 'Relier son besoin exact à la bonne touche sans se précipiter sur l’option 1'),
    ],
    12,
    [
      exam(
        b('How TEF A2 tests automated phone menus', 'Les serveurs vocaux au TEF A2'),
        b(
          'In TEF CO Section A/B, an automated voice lists **three or four options** in 20 seconds (`Pour…, tapez un ; pour…, tapez deux…`). Remember the **single-play tunnel rule**: you cannot rewind, and there is **zero negative marking**. Read the prompt FIRST to know **why** you are calling, then wait until your exact reason matches a key!',
          'En Compréhension orale du TEF, un serveur vocal énumère **trois ou quatre choix** en 20 secondes (`Pour…, tapez un ; pour…, tapez deux…`). En **écoute unique** et **sans point négatif**, lisez toujours la question AVANT l’audio pour savoir quel service vous cherchez, puis attendez la bonne touche !',
        ),
      ),
      card(
        b('Essential French keypad & IVR phrases', 'Phrases types des serveurs vocaux'),
        b(
          'French and Québec phone systems share a small set of standard instructions:',
          'Les répondeurs français et québécois emploient toujours les mêmes consignes :',
        ),
        {
          ex: [
            ['Pour prendre rendez-vous, tapez un.', b('To book an appointment, press 1.', 'Pour fixer un rendez-vous, appuyez sur 1.')],
            ['Pour réécouter ce menu, faites l’étoile.', b('To hear this menu again, press star (*).', 'Pour entendre de nouveau les choix, tapez *.')],
            ['Pour parler à un conseiller, ne quittez pas.', b('To speak to an agent, stay on the line.', 'Pour joindre quelqu’un, restez en ligne.')],
          ],
        },
      ),
      flash(
        b('Phone menu & keypad vocabulary', 'Vocabulaire des menus téléphoniques'),
        [
          ['taper / appuyer sur', b('to press (a keypad number)', 'choisir un chiffre sur le clavier')],
          ['la touche dièse (#)', b('the pound / hash key (#)', 'touche avec le symbole #')],
          ['la touche étoile (*)', b('the star / asterisk key (*)', 'touche avec le symbole *')],
          ['rester en ligne / ne pas quitter', b('to stay on the line / hold', 'attendre sans raccrocher')],
          ['un conseiller / un préposé', b('a customer service agent', 'employé qui répond au client')],
          ['le bip sonore', b('the tone / beep', 'signal sonore avant d’enregistrer un message')],
        ],
      ),
      hear(
        'Bienvenue à la mairie de Toulouse. Pour les passeports et cartes d’identité, tapez un. Pour les inscriptions scolaires, tapez deux. Pour les permis de stationnement, tapez trois. Pour réécouter ce message, faites l’étoile.',
        b('You want to renew your residential parking permit. Which key do you press?', 'Vous souhaitez renouveler votre permis de stationnement. Sur quelle touche appuyez-vous ?'),
        [
          b('Key 3', 'La touche 3.'),
          b('Key 1', 'La touche 1.'),
          b('Key 2', 'La touche 2.'),
          b('The star key (*)', 'La touche étoile (*).'),
        ],
        {
          voice: 'f',
          timer: 25,
          explain: b('Option 1 is passports/ID, option 2 is school registration, and option 3 is parking permits ("permis de stationnement").', 'La touche 1 concerne les passeports, la 2 les écoles, et la 3 les permis de stationnement.'),
        },
      ),
      hear(
        'Bonjour, vous écoutez le service client NordTel. Pour signaler une panne internet, faites le un. Pour payer une facture ou consulter votre solde, faites le deux. Pour modifier votre forfait mobile, faites le trois. Sinon, restez en ligne.',
        b('You moved and want to add more data to your cell phone plan. What should you do?', 'Vous voulez ajouter des données à votre forfait mobile. Que faites-vous ?'),
        [
          b('Press 3', 'Taper le 3.'),
          b('Press 1', 'Taper le 1.'),
          b('Press 2', 'Taper le 2.'),
          b('Stay on the line without pressing anything', 'Rester en ligne sans rien toucher.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('"Pour modifier votre forfait mobile, faites le trois" matches changing your cell plan.', '« Pour modifier votre forfait mobile, faites le trois » correspond au changement de forfait.'),
        },
      ),
      sort(
        b('Listen to each phone prompt and sort it: Press a Keypad Key or Wait / Speak to Someone.', 'Écoutez chaque extrait et classez : Appuyer sur une touche ou Patienter / Parler à un agent.'),
        [b('Press a Keypad Key', 'Appuyer sur une touche'), b('Wait / Speak to Someone', 'Patienter / Parler à un agent')],
        [
          ['Pour la facturation, tapez deux.', 0],
          ['Ne quittez pas, un conseiller va vous répondre.', 1],
          ['Confirmez votre code postal suivi du dièse.', 0],
          ['Veuillez patienter quelques instants en ligne.', 1],
          ['Pour retourner au menu précédent, faites l’étoile.', 0],
          ['Votre appel est important pour nous, restez en ligne.', 1],
        ],
        {
          listen: true,
          explain: b('Keys (tapez, dièse, étoile) ask you to dial; "ne quittez pas", "patienter", and "restez en ligne" mean wait.', '« Tapez, dièse, étoile » demandent d’appuyer ; « ne quittez pas, patientez, restez en ligne » invitent à attendre.'),
        },
      ),
      pairs(
        P.match,
        [
          ['tapez le dièse', b('press pound / hash (#)', 'appuyer sur la touche #')],
          ['faites l’étoile', b('press star (*)', 'appuyer sur la touche *')],
          ['consulter son solde', b('to check your balance', 'voir la somme restante à payer')],
          ['signaler une panne', b('to report an outage', 'annoncer qu’un service ne marche plus')],
          ['laisser un message', b('to leave a voicemail', 'enregistrer une réponse après le bip')],
        ],
      ),
      gap(
        P.completeText,
        'Pour régler votre ___ , tapez deux. Pour parler à un ___ , ne ___ pas la ligne.',
        [['facture'], ['conseiller'], ['quittez']],
        {
          choices: [
            ['facture', 'touche', 'étoile'],
            ['conseiller', 'forfait', 'dièse'],
            ['quittez', 'tapez', 'faites'],
          ],
          explain: b('Régler votre facture (pay your bill), parler à un conseiller (speak to an advisor), ne quittez pas (stay on the line).', '« Régler votre facture », « parler à un conseiller », « ne quittez pas ».'),
        },
      ),
      ord(
        P.order,
        'Pour connaître nos horaires, appuyez sur trois.',
        {
          tr: b('To hear our opening hours, press 3.', 'Pour connaître nos horaires, appuyez sur trois.'),
          extra: ['hier'],
          explain: b('Purpose clause (Pour connaître nos horaires,) + imperative verb + number.', 'But (Pour + infinitif) + verbe à l’impératif + chiffre.'),
        },
      ),
      dict(
        'Veuillez laisser votre message après le bip sonore.',
        {
          voice: 'f2',
          hint: b('Watch "Veuillez", "votre message", and "bip sonore".', 'Attention à « Veuillez » et à l’orthographe de « sonore ».'),
        },
      ),
      say(
        'Bonjour, je souhaite parler à un conseiller pour modifier mon forfait.',
        b('Hello, I would like to speak to an advisor to change my plan.', 'Bonjour, je souhaite parler à un conseiller pour modifier mon forfait.'),
        { tip: b('Keep "conseiller" crisp with its /j/ glide before "-er".', 'Prononcez bien « con-sei-ller » sans avaler le son final.') },
      ),
    ],
    [
      b('Always read the question prompt first so you know which menu item to listen for.', 'Lisez toujours la question avant l’audio pour savoir quel service vous cherchez.'),
      b('Know the keypad vocabulary: tapez, appuyez sur, faites le, dièse (#), étoile (*).', 'Maîtrisez le vocabulaire du clavier : tapez, appuyez sur, faites le, dièse (#), étoile (*).'),
      b('"Ne quittez pas" and "restez en ligne" mean hold for a human agent without hanging up.', '« Ne quittez pas » et « restez en ligne » signifient d’attendre sans raccrocher.'),
    ],
    [
      ['la touche dièse', b('pound / hash key (#)', 'touche du symbole #')],
      ['la touche étoile', b('star / asterisk key (*)', 'touche du symbole *')],
      ['ne quittez pas', b('please hold / stay on the line', 'restez en ligne sans raccrocher')],
      ['un conseiller', b('an advisor / agent', 'personne qui aide les clients')],
      ['signaler une panne', b('to report an outage', 'prévenir d’une coupure de service')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-04-l2-callback-numbers-urgency', 'tef26-co-04-l2-rappels-numeros-et-urgence'],
    b('Callback numbers, extensions & urgency traps', 'Numéros de rappel, postes et urgences'),
    b('Catch extension numbers (postes), toll-free numbers, callback windows, and after-hours emergency instructions accurately.', 'Noter postes téléphoniques, plages de rappel, numéros sans frais et consignes d’urgence hors horaires.'),
    [
      b('Separate a main phone number from an extension ("poste 408") and a file ID ("numéro de dossier")', 'Distinguer numéro principal, numéro de poste et numéro de dossier'),
      b('Spot after-hours callbacks ("nos bureaux sont fermés, rappelez demain dès 8 h 30")', 'Repérer les heures de fermeture et d’ouverture sur un répondeur'),
      b('Notice emergency exceptions ("en cas d’urgence vitale, composez le 911 / le 15")', 'Identifier la consigne spéciale en cas d’urgence'),
    ],
    12,
    [
      trap(
        b('The three-number confusion trap', 'Le piège des trois numéros dans le même message'),
        b(
          'A realistic voicemail often packs **three numbers** inside 20 seconds: a **dossier/ticket number** (*dossier 204*), a **direct callback number or extension** (*poste 315*), and a **time limit** (*avant 16 h 30*). Label each number in your head as you hear it!',
          'Un message vocal réaliste contient souvent **trois nombres** en 20 secondes : un **numéro de dossier** (*dossier 204*), un **poste ou numéro de rappel** (*poste 315*) et une **heure limite** (*avant 16 h 30*). Étiquetez chaque chiffre dans votre tête au fil de l’écoute !',
        ),
      ),
      card(
        b('Separating phone numbers, extensions & deadlines', 'Distinguer téléphone, poste et horaire'),
        b(
          'Notice how Francophone callers group digits and announce each type of number:',
          'Observez comment les francophones annoncent chaque type de numéro au téléphone :',
        ),
        {
          table: {
            head: [b('What you hear', 'Ce qu’on entend'), b('Meaning', 'Sens'), b('Example', 'Exemple')],
            rows: [
              ['composez / rappelez au…', b('Main callback phone number', 'Numéro à rappeler'), '04 72 18 55 10 / 514-555-0148'],
              ['poste / extension…', b('Internal extension', 'Poste interne'), 'demandez le poste 412'],
              ['sans frais', b('Toll-free (1-800 / Numéro Vert)', 'Appel gratuit'), 'ligne sans frais 1-800…'],
              ['dès… / jusqu’à…', b('Callback time window', 'Plage horaire'), 'joignable dès 8 h 30'],
            ],
          },
        },
      ),
      flash(
        b('Callback & voicemail detail vocabulary', 'Vocabulaire des rappels et répondeurs'),
        [
          ['le poste (téléphonique)', b('internal extension number', 'numéro interne d’un employé')],
          ['composer un numéro', b('to dial a number', 'taper un numéro pour appeler')],
          ['être joignable', b('to be reachable by phone', 'pouvoir répondre au téléphone')],
          ['en dehors des heures d’ouverture', b('outside business hours', 'quand le bureau est fermé')],
          ['un numéro sans frais', b('a toll-free number', 'appel gratuit pour le client')],
          ['rappeler sans tarder', b('to call back right away', 'téléphoner vite, sans attendre')],
        ],
      ),
      hear(
        'Bonjour madame Tremblay, ici Martin du service technique pour votre dossier numéro quatre-cent-douze. Vous pouvez me rappeler aujourd’hui entre treize heures et seize heures trente au cinq-un-quatre, cinq-cinq-cinq, zéro-deux-soixante, poste trois-cent-dix.',
        b('Which extension should Ms Tremblay dial when calling Martin back this afternoon?', 'Quel poste Mme Tremblay doit-elle demander quand elle rappelle Martin cet après-midi ?'),
        [
          b('Extension 310, between 1:00 p.m. and 4:30 p.m.', 'Le poste 310, entre 13 h 00 et 16 h 30.'),
          b('Extension 412, between 1:00 p.m. and 4:30 p.m.', 'Le poste 412, entre 13 h 00 et 16 h 30.'),
          b('Extension 310, before noon only', 'Le poste 310, avant midi seulement.'),
          b('Extension 260, tomorrow morning', 'Le poste 260, demain matin.'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('412 is the file ("dossier") number, 0260 ends the main phone number, and 310 is Martin’s extension ("poste trois-cent-dix").', '412 est le numéro de dossier, 0260 termine le numéro principal et 310 est le poste interne.'),
        },
      ),
      hear(
        'Vous êtes bien au cabinet médical Pasteur. Nos bureaux sont actuellement fermés. Le secrétariat est ouvert du lundi au vendredi de huit heures trente à dix-huit heures. En cas d’urgence médicale grave, raccrochez et composez immédiatement le quinze.',
        b('What should someone with a serious medical emergency do after hearing this recording?', 'Que doit faire une personne en situation d’urgence médicale grave ?'),
        [
          b('Hang up right away and dial 15.', 'Raccrocher tout de suite et composer le 15.'),
          b('Wait until Monday at 8:30 a.m. to call the office.', 'Attendre lundi à 8 h 30 pour joindre le secrétariat.'),
          b('Leave a long voicemail with their file number.', 'Laisser un long message vocal avec leur numéro de dossier.'),
          b('Press 15 without hanging up.', 'Appuyer sur 15 sans raccrocher.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('In a serious medical emergency ("urgence médicale grave"), the caller must hang up ("raccrochez") and dial 15.', 'En cas d’urgence grave, la consigne est de raccrocher et de composer le 15.'),
        },
      ),
      hear(
        'Bonjour, vous avez joint la ligne d’information de Revenu Québec. Tous nos agents sont présentement occupés. Pour éviter l’attente, utilisez votre espace en ligne ou laissez votre numéro pour obtenir un rappel automatique dans quarante-cinq minutes.',
        b('What two options does the recording offer to avoid waiting on hold?', 'Quelles deux solutions le répondeur propose-t-il pour éviter d’attendre en ligne ?'),
        [
          b('Use the online account or leave a number for an automated callback in 45 minutes', 'Utiliser son espace en ligne ou laisser son numéro pour un rappel dans 45 minutes.'),
          b('Go in person to a local counter right now', 'Se déplacer immédiatement à un comptoir local.'),
          b('Hang up and call back in 45 minutes yourself', 'Raccrocher et rappeler soi-même dans 45 minutes.'),
          b('Send a paper letter with no callback option', 'Envoyer une lettre papier sans option de rappel.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('The caller can use the online portal ("espace en ligne") or leave a phone number for an automatic callback ("rappel automatique").', 'Le message propose l’espace en ligne ou le rappel automatique dans 45 minutes.'),
        },
      ),
      sort(
        b('Listen to each voicemail line and sort it: Routine Callback Info or Urgent / Immediate Action.', 'Écoutez chaque phrase et classez : Rappel normal ou Action urgente / immédiate.'),
        [b('Routine Callback Info', 'Rappel normal'), b('Urgent / Immediate Action', 'Action urgente / immédiate')],
        [
          ['Je suis joignable au bureau demain dès neuf heures.', 0],
          ['En cas d’urgence vitale, composez le neuf-un-un.', 1],
          ['Demandez le poste deux-cent-vingt en semaine.', 0],
          ['Merci de nous rappeler impérativement avant midi.', 1],
          ['Laissez vos coordonnées pour un rappel sous deux jours.', 0],
          ['Raccrochez tout de suite et appelez les secours.', 1],
        ],
        {
          listen: true,
          explain: b('Emergency numbers (911), "impérativement avant midi", and "tout de suite" indicate urgency.', '« Urgence vitale », « impérativement » et « tout de suite » signalent une urgence.'),
        },
      ),
      gap(
        P.completeText,
        'En ___ des heures d’ouverture, je reste ___ par courriel. Pour un appel urgent, ___ directement le poste quatre-cent-cinq.',
        [['dehors'], ['joignable'], ['composez']],
        {
          choices: [
            ['dehors', 'attente', 'ligne'],
            ['joignable', 'fermé', 'occupé'],
            ['composez', 'raccrochez', 'patientez'],
          ],
          explain: b('En dehors des heures (outside hours), joignable (reachable), composez (dial).', '« En dehors des heures », « joignable par courriel », « composez le poste ».'),
        },
      ),
      ord(
        P.order,
        'Merci de me rappeler avant dix-sept heures.',
        {
          tr: b('Please call me back before 5:00 p.m.', 'Merci de me rappeler avant dix-sept heures.'),
          extra: ['après'],
          explain: b('Polite request (Merci de) + pronoun (me) + infinitive (rappeler) + deadline.', 'Formule polie + pronom objet + infinitif + heure limite.'),
        },
      ),
      conj(
        'rappeler',
        b('Present tense (calling a client or office back)', 'Présent (rappeler un client ou un service)'),
        [
          ['je', 'rappelle'],
          ['tu', 'rappelles'],
          ['il / elle', 'rappelle'],
          ['nous', 'rappelons'],
          ['vous', 'rappelez'],
          ['ils / elles', 'rappellent'],
        ],
        {
          given: [0, 3],
          explain: b('Double the -l- before silent endings (je rappelle, ils rappellent), keep a single -l- for nous rappelons / vous rappelez.', 'On double le l devant une syllabe muette (je rappelle, ils rappellent), mais un seul l à nous/vous.'),
        },
      ),
      tip(
        b('Note how French vs Québec read phone numbers', 'Lire les numéros de téléphone en France vs au Québec'),
        b(
          'In **France**, ten-digit numbers are spoken in **five two-digit pairs**: `04 72 18 55 10` (*zéro quatre, soixante-douze, dix-huit, cinquante-cinq, dix*). In **Canada / Québec**, they are spoken digit by digit in **3-3-4 blocks**: `514-555-0260` (*cinq-un-quatre, cinq-cinq-cinq, zéro-deux-six-zéro* or *zéro-deux-soixante*).',
          'En **France**, les numéros à dix chiffres se disent par **paires** : `04 72 18 55 10` (*zéro quatre, soixante-douze…*). Au **Québec / Canada**, ils se disent en blocs **3-3-4** chiffre par chiffre : `514-555-0260` (*cinq-un-quatre, cinq-cinq-cinq…*).',
        ),
      ),
    ],
    [
      b('Label every number you hear: file ID ("dossier") vs extension ("poste") vs callback deadline.', 'Identifiez le rôle de chaque chiffre entendu : dossier, poste interne ou heure limite.'),
      b('"Raccrochez et composez le…" signals an urgent emergency redirect outside regular hours.', '« Raccrochez et composez le… » signale une consigne d’urgence hors horaires.'),
      b('French numbers read in two-digit pairs; Québec/Canadian numbers read in 3-3-4 groups.', 'En France on dit les numéros par paires ; au Québec en groupes de 3-3-4 chiffres.'),
    ],
    [
      ['le poste (interne)', b('phone extension', 'numéro interne d’un employé')],
      ['joignable', b('reachable by phone/email', 'qu’on peut contacter facilement')],
      ['sans frais', b('toll-free', 'appel gratuit')],
      ['composer un numéro', b('to dial a number', 'taper un numéro sur le téléphone')],
      ['raccrocher', b('to hang up', 'terminer un appel téléphonique')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-04-l3-personal-service-voicemails', 'tef26-co-04-l3-messages-vocaux-personnels-services'],
    b('Service & personal voicemails in daily life', 'Messages vocaux des services et des proches'),
    b('Catch who is calling, why, and what next step is expected in repair, delivery, friend, and clinic voicemails.', 'Comprendre qui appelle, pourquoi et la suite attendue dans les messages du garagiste, du livreur ou d’un proche.'),
    [
      b('Distinguish a simple confirmation voicemail from one requiring a return call', 'Distinguer un message de confirmation d’un message qui exige un rappel'),
      b('Catch exact delivery windows and pick-up deadlines in service voicemails', 'Repérer créneaux de passage et dates limites de retrait dans les messages'),
      b('Respond naturally in a live clinic voicemail & receptionist callback phone call', 'Répondre efficacement lors d’un appel téléphonique de confirmation de rendez-vous'),
    ],
    13,
    [
      card(
        b('The 4-question grid for every voicemail', 'La grille en 4 questions pour tout message vocal'),
        b(
          'Even at A2 speed, every voicemail answers the same four questions. Lock them in order:',
          'Même à vitesse normale, chaque message vocal répond aux mêmes quatre questions :',
        ),
        {
          ex: [
            ['Bonjour madame, ici le garage Mercier… (QUI)', b('Caller: Garage Mercier', 'Qui appelle ? Le garage Mercier.')],
            ['Votre voiture a passé le contrôle technique… (QUOI)', b('Reason: Car inspection finished', 'Pourquoi ? La révision est terminée.')],
            ['Vous pouvez la récupérer avant dix-huit heures trente… (QUAND)', b('Deadline: Pick up before 6:30 p.m.', 'Quand ? Avant 18 h 30.')],
            ['Sinon, appelez-nous pour fixer un autre créneau. (ACTION)', b('Action: Call back only if you cannot make it', 'Action : Rappeler seulement si impossible.')],
          ],
        },
      ),
      flash(
        b('Service & daily voicemail vocabulary', 'Vocabulaire des messages vocaux du quotidien'),
        [
          ['le contrôle technique / la révision', b('car inspection / tune-up', 'vérification mécanique du véhicule')],
          ['un créneau de livraison', b('a delivery time slot', 'plage horaire de passage du livreur')],
          ['sauf avis contraire de votre part', b('unless you let us know otherwise', 'si vous ne dites pas le contraire')],
          ['confirmer sa présence', b('to confirm one’s attendance', 'dire qu’on viendra bien')],
          ['être coincé dans les bouchons', b('to be stuck in traffic', 'être bloqué par la circulation')],
          ['tenir quelqu’un au courant', b('to keep someone posted', 'prévenir quelqu’un de la suite')],
        ],
      ),
      hear(
        'Bonjour monsieur Dupuis, c’est Paul du garage Saint-Laurent. Votre voiture est prête, la facture s’élève à deux-cent-quarante euros. Par contre, nous fermons exceptionnellement à dix-sept heures trente aujourd’hui pour inventaire. Merci de passer avant cette heure ou demain dès huit heures.',
        b('Why is Paul calling Mr Dupuis?', 'Pourquoi Paul appelle-t-il M. Dupuis ?'),
        [
          b('To say his car is ready and warn him the garage closes early at 5:30 p.m.', 'Pour lui dire que sa voiture est prête et que le garage ferme plus tôt, à 17 h 30.'),
          b('To postpone the car repair until tomorrow morning at 8 a.m.', 'Pour reporter la réparation de la voiture à demain matin 8 h.'),
          b('To ask permission before starting a 240-euro repair', 'Pour demander l’accord avant de faire une réparation à 240 euros.'),
          b('To inform him the garage is closed all day for inventory', 'Pour l’informer que le garage est fermé toute la journée.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('The car is already repaired ("est prête"), and today’s closing time moved earlier to 5:30 p.m. ("exceptionnellement à 17 h 30").', 'La voiture est prête, mais le garage ferme plus tôt aujourd’hui à 17 h 30 pour inventaire.'),
        },
      ),
      hear(
        'Salut, c’est Sarah ! Écoute, je suis coincée dans les bouchons sur le pont Jacques-Cartier. J’aurai sûrement vingt minutes de retard pour notre café. Commande sans moi si tu veux, je te rejoins au bistro vers seize heures vingt !',
        b('What does Sarah tell her friend to do while she is stuck in traffic?', 'Que propose Sarah à son amie pendant qu’elle est bloquée dans les bouchons ?'),
        [
          b('Go ahead and order first; Sarah will join her around 4:20 p.m.', 'Commander sans l’attendre ; elle arrivera au bistro vers 16 h 20.'),
          b('Cancel their coffee and meet tomorrow at 4:20 p.m.', 'Annuler le café et se voir demain à 16 h 20.'),
          b('Meet her near the Jacques-Cartier bridge instead', 'La retrouver près du pont Jacques-Cartier à la place.'),
          b('Wait outside the bistro until 4:40 p.m.', 'Attendre devant le bistro jusqu’à 16 h 40.'),
        ],
        {
          voice: 'f2',
          timer: 25,
          explain: b('"Commande sans moi si tu veux, je te rejoins au bistro vers seize heures vingt" means order first and she arrives around 4:20 p.m.', '« Commande sans moi, je te rejoins vers 16 h 20 » invite l’amie à commencer sans elle.'),
        },
      ),
      hear(
        'Bonjour madame, ici le service livraison ÉlectroMaison. Notre chauffeur passera livrer votre lave-linge demain matin entre neuf heures et midi. Merci de vérifier qu’une personne majeure est présente à votre domicile et de nous prévenir avant dix-huit heures si ce créneau ne convient pas.',
        b('Under what condition should the customer call ÉlectroMaison back before 6:00 p.m.?', 'Dans quel cas la cliente doit-elle rappeler ÉlectroMaison avant 18 h ?'),
        [
          b('Only if tomorrow’s 9 a.m. to noon delivery window does not work for her', 'Seulement si le créneau de demain entre 9 h et midi ne lui convient pas.'),
          b('To confirm that she wants to buy a washing machine', 'Pour confirmer qu’elle souhaite acheter un lave-linge.'),
          b('In every case, even if someone will be home tomorrow morning', 'Dans tous les cas, même si quelqu’un est présent demain matin.'),
          b('If she prefers picking up the washing machine at the store today', 'Si elle préfère venir chercher l’appareil aujourd’hui.'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('"De nous prévenir avant dix-huit heures si ce créneau ne convient pas" means call back ONLY to change the slot.', 'Elle ne doit prévenir avant 18 h que si le créneau proposé ne convient pas.'),
        },
      ),
      dlg(
        b('Phone call: confirming a dental appointment', 'Appel : confirmer un rendez-vous dentaire'),
        b('You listen to a live callback call from a dental clinic after leaving a voicemail. Listen and pick the best response.', 'Vous écoutez un appel réel du secrétariat dentaire qui vous rappelle suite à votre message vocal.'),
        [['Secrétaire', 'f'], ['Patient', 'm']],
        [
          [0, 'Bonjour monsieur, ici la clinique dentaire Plateau. Je fais suite à votre message vocal pour votre détartrage.', 'Hello sir, this is the Plateau dental clinic. I’m following up on your voicemail for your cleaning.'],
          [1, 'Bonjour madame ! Oui, je voulais savoir s’il reste une place vendredi matin ?', 'Hello! Yes, I wanted to know if there’s a spot left Friday morning?'],
          [0, 'Vendredi matin c’est complet, mais j’ai un désistement jeudi à quatorze heures quinze ou lundi à neuf heures.', 'Friday morning is full, but I have a cancellation Thursday at 2:15 p.m. or Monday at 9:00 a.m.'],
          [1, {
            options: [
              'Jeudi à quatorze heures quinze, ce serait parfait pour moi. Merci beaucoup !',
              'Vendredi matin à dix heures alors, c’est parfait.',
              'Je vais attendre votre message pour jeudi soir à vingt heures.',
            ],
            explain: b('Friday morning is full; Thursday 2:15 p.m. and Monday 9:00 a.m. are the only available slots offered.', 'Vendredi matin étant complet, seul jeudi 14 h 15 ou lundi 9 h convient.'),
          }],
          [0, 'C’est noté pour jeudi à quatorze heures quinze avec le docteur Gagnon. Pensez à apporter votre carte d’assurance maladie.', 'Booked for Thursday at 2:15 p.m. with Dr Gagnon. Remember to bring your health insurance card.'],
        ],
        true,
      ),
      dict(
        'Merci de confirmer votre rendez-vous avant demain midi.',
        {
          voice: 'f',
          hint: b('Watch "confirmer" (-er infinitive) and "rendez-vous" (with a hyphen).', 'Attention à l’infinitif « confirmer » et au trait d’union de « rendez-vous ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['un désistement', b('a last-minute cancellation opening', 'place libérée par un autre client')],
          ['faire suite à', b('to follow up on', 'répondre après un premier contact')],
          ['une personne majeure', b('an adult (18+)', 'personne âgée d’au moins dix-huit ans')],
          ['un inventaire', b('stocktaking / inventory count', 'comptage des produits du magasin')],
          ['coincé dans les bouchons', b('stuck in a traffic jam', 'bloqué sur la route')],
        ],
      ),
      gap(
        P.completeText,
        'Suite à un ___ , nous avons une place jeudi matin. Merci de nous prévenir ___ ce soir si cet horaire ne vous ___ pas.',
        [['désistement'], ['avant'], ['convient']],
        {
          choices: [
            ['désistement', 'bouchon', 'bip'],
            ['avant', 'pendant', 'sans'],
            ['convient', 'ferme', 'passe'],
          ],
          explain: b('Désistement (cancellation slot), avant ce soir (before tonight), convient (suits you).', '« Suite à un désistement », « avant ce soir », « si cet horaire ne vous convient pas ».'),
        },
      ),
      ord(
        P.order,
        'Je vous rappelle demain matin sans faute.',
        {
          tr: b('I’ll call you back tomorrow morning without fail.', 'Je vous rappelle demain matin sans faute.'),
          extra: ['hier'],
          explain: b('Subject (Je) + pronoun (vous) + verb (rappelle) + time + sans faute.', 'Sujet + pronom + verbe + moment + locution finale.'),
        },
      ),
      say(
        'Bonjour, je vous rappelle suite à votre message concernant mon rendez-vous de jeudi.',
        b('Hello, I’m calling you back regarding your message about my Thursday appointment.', 'Bonjour, je vous rappelle suite à votre message concernant mon rendez-vous de jeudi.'),
        { tip: b('Link "suite à" smoothly and stress "jeudi" clearly at the end.', 'Enchaînez « suite à » avec fluidité et prononcez nettement le jour à la fin.') },
      ),
    ],
    [
      b('Listen to every voicemail through the 4-question lens: Who? Why? When? What action?', 'Écoutez chaque message avec 4 repères : Qui ? Pourquoi ? Quand ? Quelle action ?'),
      b('Distinguish "rappelez pour confirmer" (must call) from "prévenez-nous si ce créneau ne convient pas" (call ONLY to change).', 'Distinguez « appelez pour confirmer » de « prévenez-nous si cela ne convient pas ».'),
      b('"Un désistement" in clinic or service calls means a newly opened cancellation slot.', '« Un désistement » signifie qu’une place vient de se libérer.'),
    ],
    [
      ['un désistement', b('a cancellation opening', 'place libérée suite à une annulation')],
      ['faire suite à', b('to follow up on', 'donner réponse après un message')],
      ['un créneau', b('a time window / slot', 'plage horaire prévue')],
      ['être coincé', b('to be stuck', 'être bloqué sans pouvoir avancer')],
      ['convenir à quelqu’un', b('to suit someone', 'aller bien, être pratique pour quelqu’un')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-04-l4-office-closures-holidays', 'tef26-co-04-l4-fermetures-exceptionnelles-et-repondeurs'],
    b('Out-of-office greetings & holiday closures', 'Répondeurs d’absence et fermetures fériées'),
    b('Catch exact return dates, backup contacts, and temporary holiday closures in professional answering machines.', 'Repérer dates de reprise, collègues remplaçants et fermetures exceptionnelles sur les répondeurs professionnels.'),
    [
      b('Separate the closed dates ("du 24 au 26 décembre") from the exact reopening day ("dès le 27")', 'Distinguer les jours de fermeture du jour exact de réouverture'),
      b('Track who handles urgent files while your contact is away ("en mon absence, adressez-vous à…")', 'Identifier le collègue remplaçant en cas d’absence du contact principal'),
      b('Understand job-interview and HR scheduling voicemails accurately', 'Comprendre les messages vocaux de recruteurs ou des ressources humaines'),
    ],
    13,
    [
      tip(
        b('Watch "jusqu’au… inclus" vs "de retour le…"', 'Attention à « jusqu’au… inclus » et « de retour le… »'),
        b(
          'Office greetings love testing **calendar boundaries**. If an office is closed **du jeudi premier au lundi cinq mai inclus**, when does it reopen? On **Tuesday, May 6**! Always verify whether the end date is **inclus** (still closed) or **de retour le** (back at work).',
          'Les répondeurs testent souvent la **date exacte de reprise**. Si un bureau est fermé **du 1er au 5 mai inclus**, il ne rouvre que le **mardi 6 mai** ! Vérifiez toujours si le dernier jour cité est **inclus** dans la fermeture ou le jour de **retour**.',
        ),
      ),
      flash(
        b('Out-of-office & HR voicemail terms', 'Vocabulaire des absences et messages professionnels'),
        [
          ['en mon absence', b('while I am away / out of office', 'pendant la période où je suis absent')],
          ['être de retour le…', b('to be back on (date)', 'reprendre le travail ce jour-là')],
          ['prendre la relève / remplacer', b('to take over / cover for', 's’occuper des dossiers d’un collègue absent')],
          ['un jour férié', b('a public / statutory holiday', 'journée nationale de congé')],
          ['un entretien d’embauche', b('a job interview', 'rencontre avec un employeur avant recrutement')],
          ['faire suivre un dossier', b('to forward a file', 'transmettre un document à un collègue')],
        ],
      ),
      hear(
        'Bonjour, vous êtes sur la boîte vocale de Claire Bernard, conseillère en assurance. Je suis en formation toute la semaine et je serai de retour au bureau lundi douze octobre. Pour tout sinistre urgent, contactez mon collègue David Moreau au poste deux-cent-quinze.',
        b('It is Wednesday October 7. You had a car accident today. What should you do?', 'Nous sommes mercredi 7 octobre et vous venez d’avoir un accident. Que devez-vous faire ?'),
        [
          b('Call her colleague David Moreau at extension 215.', 'Contacter son collègue David Moreau au poste 215.'),
          b('Wait until Monday October 12 when Claire returns.', 'Attendre le retour de Claire Bernard lundi 12 octobre.'),
          b('Leave a voicemail for Claire and wait for her training to end.', 'Laisser un message à Claire et attendre la fin de sa formation.'),
          b('Go to Claire’s training session in person.', 'Vous rendre en personne à la formation de Claire.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Claire is away until Oct 12, and urgent claims ("sinistre urgent") go to her colleague David Moreau at extension 215.', 'Claire revient le 12 octobre ; pour un sinistre urgent, il faut appeler David Moreau au poste 215.'),
        },
      ),
      hear(
        'Centre sportif Saint-Michel, bonjour. En raison du congé férié de la fête du Travail, nos installations seront exceptionnellement fermées ce lundi quatre septembre. La piscine et la salle de sport rouvriront aux heures normales mardi cinq septembre dès six heures trente.',
        b('When can members use the swimming pool again?', 'Quand les abonnés pourront-ils retourner à la piscine ?'),
        [
          b('On Tuesday September 5 starting at 6:30 a.m.', 'Mardi 5 septembre dès 6 h 30.'),
          b('On Monday September 4 at 6:30 a.m.', 'Lundi 4 septembre à 6 h 30.'),
          b('Only the gym opens Tuesday; the pool stays closed.', 'Seule la salle ouvre mardi ; la piscine reste fermée.'),
          b('The centre will remain closed until next Monday.', 'Le centre reste fermé jusqu’à lundi prochain.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Monday Sep 4 is the public holiday closure; both pool and gym reopen Tuesday Sep 5 at 6:30 a.m.', 'Fermé le lundi férié 4 septembre, tout rouvre normalement mardi 5 septembre dès 6 h 30.'),
        },
      ),
      hear(
        'Bonjour madame Benali, ici Sophie Lefèvre du service des ressources humaines de TechnoPlus. Nous avons bien aimé votre candidature et souhaitons vous rencontrer mercredi à dix heures pour un entretien d’embauche. Merci de confirmer ce créneau par courriel avant seize heures aujourd’hui.',
        b('What does the HR representative ask Ms Benali to do today before 4:00 p.m.?', 'Que demande la responsable RH à Mme Benali aujourd’hui avant 16 h ?'),
        [
          b('Confirm Wednesday’s 10 a.m. interview slot by email', 'Confirmer le créneau de mercredi à 10 h par courriel.'),
          b('Come to TechnoPlus offices today at 4:00 p.m.', 'Se présenter aux bureaux de TechnoPlus aujourd’hui à 16 h.'),
          b('Send a brand-new job application before Wednesday', 'Envoyer une toute nouvelle candidature avant mercredi.'),
          b('Call Sophie Lefèvre back only if she refuses the job', 'Rappeler Sophie Lefèvre seulement si elle refuse le poste.'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('"Merci de confirmer ce créneau par courriel avant seize heures aujourd’hui" specifies both method (email) and deadline (4 p.m.).', 'Elle demande de confirmer le rendez-vous de mercredi par courriel avant 16 h aujourd’hui.'),
        },
      ),
      hear(
        'Bonjour aux locataires du bâtiment B, ici votre concierge Marc-Antoine. Je suis en congé jusqu’au dimanche dix-huit inclus. Pour toute fuite d’eau ou panne de chauffage durant cette semaine, appelez directement notre plombier d’astreinte au cinq-un-quatre, cinq-cent-cinquante-cinq, zéro-neuf-zéro-un.',
        b('Until when is the building janitor away, and who handles heating issues meanwhile?', 'Jusqu’à quand le concierge est-il absent et qui gère les pannes de chauffage entre-temps ?'),
        [
          b('He is away through Sunday the 18th included; call the on-call plumber for heating or leaks.', 'Il est absent jusqu’au dimanche 18 inclus ; il faut appeler le plombier d’astreinte.'),
          b('He returns on Sunday the 18th to fix leaks himself.', 'Il revient travailler dès le dimanche 18 pour réparer les fuites.'),
          b('Tenants should wait until the 19th before reporting any water leak.', 'Les locataires doivent attendre le 19 pour signaler une fuite d’eau.'),
          b('Call the city police for heating outages this week.', 'Il faut appeler la police pour toute panne de chauffage.'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('"Jusqu’au dimanche dix-huit inclus" means he is still off on Sunday the 18th; call the on-call plumber ("plombier d’astreinte") for leaks or heating.', '« Jusqu’au dimanche 18 inclus » signifie qu’il ne revient que le 19 ; en attendant, on appelle le plombier d’astreinte.'),
        },
      ),
      sort(
        b('Listen to each office greeting phrase and sort it: Reopening / Return Date or Alternate Contact.', 'Écoutez chaque extrait et classez : Date de retour / réouverture ou Contact remplaçant.'),
        [b('Reopening / Return Date', 'Retour / Réouverture'), b('Alternate Contact', 'Contact remplaçant')],
        [
          ['Nos bureaux rouvriront mardi dès huit heures.', 0],
          ['Adressez vos demandes urgentes à ma collègue Julie.', 1],
          ['Je serai de retour au cabinet le dix-neuf mai.', 0],
          ['Notre service d’astreinte prend le relais ce week-end.', 1],
          ['L’accueil reprendra normalement après les fêtes.', 0],
          ['Pour un dépannage immédiat, contactez le plombier.', 1],
        ],
        {
          listen: true,
          explain: b('Opening dates and return dates go under Reopening; named colleagues or on-call tradespeople go under Alternate Contact.', 'Les dates de reprise vont à gauche ; collègues et services d’astreinte vont à droite.'),
        },
      ),
      dict(
        'En mon absence, veuillez contacter ma collègue au poste douze.',
        {
          voice: 'm',
          hint: b('Watch "absence" (-ence), "veuillez", and "collègue" (-ègue).', 'Attention à « absence », « veuillez » et « collègue ».'),
        },
      ),
      gap(
        P.completeText,
        'Le bureau est fermé jusqu’au mardi quinze ___ . Nous serons de ___ mercredi matin. En cas de ___ urgent, appelez notre numéro d’astreinte.',
        [['inclus'], ['retour'], ['sinistre']],
        {
          choices: [
            ['inclus', 'férié', 'absent'],
            ['retour', 'congé', 'délai'],
            ['sinistre', 'entretien', 'clavier'],
          ],
          explain: b('Jusqu’au mardi quinze inclus (through Tuesday 15th included), de retour (back), sinistre urgent (urgent claim/incident).', '« Jusqu’au 15 inclus », « de retour mercredi », « en cas de sinistre urgent ».'),
        },
      ),
      ord(
        P.order,
        'La piscine rouvrira ses portes demain matin.',
        {
          tr: b('The swimming pool will reopen its doors tomorrow morning.', 'La piscine rouvrira ses portes demain matin.'),
          extra: ['fermera'],
          explain: b('Subject (La piscine) + future (rouvrira) + object (ses portes) + time.', 'Sujet + verbe au futur + complément + moment.'),
        },
      ),
      conj(
        'pouvoir',
        b('Present tense (explaining availability & alternatives on the phone)', 'Présent (indiquer disponibilité et solutions au téléphone)'),
        [
          ['je', 'peux'],
          ['tu', 'peux'],
          ['il / elle', 'peut'],
          ['nous', 'pouvons'],
          ['vous', 'pouvez'],
          ['ils / elles', 'peuvent'],
        ],
        {
          given: [0, 3],
          explain: b('Notice the stem shift: -eu- in je peux / il peut / ils peuvent vs -ou- in nous pouvons / vous pouvez.', 'Radical en -eu- (je peux, ils peuvent), mais en -ou- avec nous pouvons / vous pouvez.'),
        },
      ),
    ],
    [
      b('Check whether a closure ends "inclus" (closed that day too) or announces "de retour le…" (reopens that day).', 'Vérifiez si la date citée est « incluse » dans la fermeture ou correspond au jour de « retour ».'),
      b('In HR voicemails, catch both the confirmation method (email vs phone) and the cutoff hour.', 'Dans les messages RH, repérez le mode de confirmation (courriel ou appel) et l’heure limite.'),
      b('"D’astreinte" or "de garde" designates the person handling emergencies while staff are away.', '« D’astreinte » ou « de garde » désigne la personne qui gère les urgences pendant les absences.'),
    ],
    [
      ['jusqu’au… inclus', b('through (date) included', 'ce dernier jour compte aussi dans la fermeture')],
      ['être en congé / en formation', b('to be on leave / in training', 'être absent du bureau')],
      ['d’astreinte', b('on standby / on emergency call', 'disponible pour gérer les urgences')],
      ['un sinistre', b('an insurance claim / accident / damage', 'accident ou dégât couvert par l’assurance')],
      ['un jour férié', b('a public holiday', 'jour férié national ou régional')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-04-l5-devoir-note-tef', 'tef26-co-04-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Voicemails & IVR', 'Devoir noté type TEF : répondeurs et menus'),
    b('Pass a timed TEF A2 listening test across phone trees, bank callbacks, driving lessons, power outages, and a multi-part municipal voicemail.', 'Réussir un devoir noté chronométré type TEF sur menus vocaux, banque, auto-école, panne de courant et messagerie municipale complète.'),
    [
      b('Solve 7 single-play phone and voicemail clips in 35-40 seconds each', 'Réussir 7 extraits de répondeurs et serveurs vocaux en 35 à 40 secondes'),
      b('Keep keypad options, extensions, and reopening dates cleanly separated under pressure', 'Distinguer touches, postes et dates de réouverture sans confusion sous chrono'),
      b('Capture holiday dates, online alternatives, and emergency contacts in the final capstone', 'Extraire dates fériées, démarche en ligne et numéro d’urgence dans la synthèse finale'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Voicemails & Phone Menus (A2)', 'Devoir noté type TEF : répondeurs et serveurs vocaux (A2)'),
        b(
          '**TEF CO 2026 Exam Rules**: Single-play audio with live countdowns (35-40 s) and **no penalty for wrong answers**. Keep track of **which number means which key**, **who you must call**, and **whether an action is mandatory or conditional**!',
          '**Règles du TEF CO 2026** : écoute unique avec chronomètre (35-40 s) et **aucun point négatif**. Notez bien **quelle touche correspond à quel service**, **qui joindre** et **si l’action est obligatoire ou conditionnelle** !',
        ),
      ),
      hear(
        'Bienvenue au centre médical des Lilas. Pour annuler ou reporter un rendez-vous existant, tapez un. Pour obtenir vos résultats d’analyses, tapez deux. Pour renouveler une ordonnance avec votre médecin, tapez trois. Pour toute autre demande, restez en ligne.',
        b('You already saw your doctor last month and just want to check your blood test results. Which key do you press?', 'Vous souhaitez simplement obtenir vos résultats d’analyse sanguine. Que devez-vous faire ?'),
        [
          b('Press 2', 'Taper le 2.'),
          b('Press 1', 'Taper le 1.'),
          b('Press 3', 'Taper le 3.'),
          b('Stay on the line without pressing a key', 'Rester en ligne sans appuyer sur une touche.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('"Pour obtenir vos résultats d’analyses, tapez deux" matches checking lab results.', '« Pour obtenir vos résultats d’analyses, tapez deux » correspond exactement à ce besoin.'),
        },
      ),
      hear(
        'Bonjour madame Diallo, ici Olivier Martin de votre agence bancaire. Il manque encore votre dernier avis d’imposition pour finaliser votre prêt auto. Pouvez-vous me le déposer sur votre espace client sécurisé avant vendredi midi, ou m’appeler au poste cinq-cent-huit si vous avez une question ?',
        b('What does the bank advisor ask Ms Diallo to do before Friday noon?', 'Que demande le conseiller bancaire à Mme Diallo avant vendredi midi ?'),
        [
          b('Upload her latest tax notice to her secure online client space', 'Déposer son dernier avis d’imposition sur son espace client sécurisé.'),
          b('Visit the bank branch in person to sign the car loan', 'Passer en agence bancaire signer le prêt auto en personne.'),
          b('Send her bank card number by text message to extension 508', 'Envoyer son numéro de carte par SMS au poste 508.'),
          b('Call extension 508 even if she has no questions at all', 'Appeler obligatoirement le poste 508 même sans question.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('She must upload her tax notice ("avis d’imposition") on the secure client space before Friday noon; extension 508 is only if she has a question.', 'Elle doit déposer son avis d’imposition sur son espace en ligne avant vendredi midi ; le poste 508 sert uniquement si elle a une question.'),
        },
      ),
      hear(
        'Bonjour Karim, c’est l’auto-école Conduite Plus. Ton moniteur Julien est malheureusement malade aujourd’hui, donc ta leçon de quatorze heures est annulée. Rappelle le secrétariat dès cet après-midi au zéro-un, quarante-deux, quatre-vingt, onze, vingt-quatre pour reprogrammer une séance gratuite dès samedi.',
        b('Why does the driving school ask Karim to call back this afternoon?', 'Pourquoi l’auto-école demande-t-elle à Karim de rappeler cet après-midi ?'),
        [
          b('His 2 p.m. lesson is cancelled because his instructor is sick, so he needs to reschedule.', 'Sa leçon de 14 h est annulée car son moniteur est malade : il doit fixer une nouvelle séance.'),
          b('He forgot to pay for today’s 2 p.m. driving lesson.', 'Il a oublié de payer sa leçon de conduite de 14 h.'),
          b('His lesson today moved to 4 p.m. with Julien.', 'Sa leçon d’aujourd’hui est simplement déplacée à 16 h avec Julien.'),
          b('He passed his driving test and can pick up his licence Saturday.', 'Il a réussi son permis et peut retirer son dossier samedi.'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('Julien is ill, so today’s 2 p.m. lesson is cancelled; Karim should call to rebook a free session starting Saturday.', 'Julien est malade : la séance d’aujourd’hui est annulée et Karim doit rappeler pour la reprogrammer dès samedi.'),
        },
      ),
      hear(
        'Vous joignez le service clientèle d’Énergie Québec. Pour une question sur votre facture ou un déménagement, appuyez sur le un : ce service est ouvert du lundi au vendredi jusqu’à dix-neuf heures. En revanche, pour signaler une panne d’électricité ou un câble dangereux, appuyez sur le neuf à toute heure.',
        b('It is Sunday night at 10 p.m. and your whole street just lost power. Which key should you press?', 'Il est dimanche soir à 22 h et tout votre quartier n’a plus d’électricité. Quelle touche choisissez-vous ?'),
        [
          b('Press 9, which operates 24 hours a day for outages', 'Appuyer sur le 9, accessible à toute heure pour les pannes.'),
          b('Press 1, for customer service inquiries', 'Appuyer sur le 1, pour le service clientèle.'),
          b('Wait until Monday morning because all lines are closed', 'Attendre lundi matin car toutes les lignes sont fermées.'),
          b('Press 1 and 9 together', 'Appuyer sur le 1 puis sur le 9.'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('Option 1 handles billing/moving on weekdays; option 9 operates at all hours ("à toute heure") for power outages ("panne d’électricité").', 'La touche 1 est réservée aux factures en semaine ; la touche 9 fonctionne à toute heure pour les pannes.'),
        },
      ),
      hear(
        'Salut, c’est Marc ! Finalement, la réunion de quartier de jeudi soir commence à dix-neuf heures trente au lieu de dix-neuf heures à la maison de la culture. Pas besoin de me rappeler si ça te va ; préviens-moi juste par SMS si tu ne peux plus venir.',
        b('What should the listener do if 7:30 p.m. on Thursday works fine for them?', 'Que doit faire l’auditeur si l’horaire de 19 h 30 jeudi lui convient ?'),
        [
          b('Nothing at all; only send an SMS if unable to attend', 'Ne rien faire du tout ; envoyer un SMS uniquement en cas d’absence.'),
          b('Call Marc right back to confirm they can come at 7:30 p.m.', 'Rappeler Marc tout de suite pour confirmer sa venue à 19 h 30.'),
          b('Arrive at 7:00 p.m. at the cultural centre anyway', 'Arriver quand même à 19 h à la maison de la culture.'),
          b('Go to Marc’s apartment instead of the cultural centre', 'Aller chez Marc plutôt qu’à la maison de la culture.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('"Pas besoin de me rappeler si ça te va" means do nothing if it works; text ONLY if you can’t come.', '« Pas besoin de me rappeler si ça te va » : on ne prévient par SMS que si on ne peut pas venir.'),
        },
      ),
      gap(
        P.completeText,
        'Pour vos résultats d’___ , tapez deux. Il manque votre avis d’___ dans votre dossier. Pour toute panne d’électricité, nos équipes restent joignables à toute ___ .',
        [['analyses'], ['imposition'], ['heure']],
        {
          choices: [
            ['analyses', 'embauches', 'horaires'],
            ['imposition', 'absence', 'astreinte'],
            ['heure', 'touche', 'place'],
          ],
          explain: b('Résultats d’analyses (lab results), avis d’imposition (tax notice), à toute heure (24/7).', '« Résultats d’analyses », « avis d’imposition » et « à toute heure ».'),
        },
      ),
      ord(
        P.order,
        'Pour signaler une panne, appuyez sur la touche neuf.',
        {
          tr: b('To report an outage, press key 9.', 'Pour signaler une panne, appuyez sur la touche neuf.'),
          extra: ['raccrochez'],
          explain: b('Purpose clause (Pour signaler une panne,) + imperative (appuyez) + sur la touche neuf.', 'But + verbe à l’impératif + complément.'),
        },
      ),
      conj(
        'appuyer',
        b('Present tense (pressing a keypad option)', 'Présent (appuyer sur une touche)'),
        [
          ['j’', 'appuie'],
          ['tu', 'appuies'],
          ['il / elle', 'appuie'],
          ['nous', 'appuyons'],
          ['vous', 'appuyez'],
          ['ils / elles', 'appuient'],
        ],
        {
          given: [0, 3],
          explain: b('Change -y- to -i- before silent endings (j’appuie, ils appuient), keep -y- in nous appuyons / vous appuyez.', 'Le y devient i devant e muet (j’appuie, ils appuient), mais reste y avec nous et vous.'),
        },
      ),
      dict(
        'Nos bureaux seront fermés lundi pour le congé férié.',
        {
          voice: 'f2',
          hint: b('Watch plural "fermés" and the acute accent on "congé férié".', 'Attention à l’accord de « fermés » et aux accents de « congé férié ».'),
        },
      ),
      hear(
        'Synthèse Ville de Québec : les comptoirs des permis et passeports sont fermés pour les fêtes du vingt-quatre décembre au deux janvier inclus. Pendant cette période, vous pouvez renouveler votre carte de bibliothèque sur notre portail web. En cas d’urgence d’aqueduc ou de déneigement, composez le trois-un-un à toute heure.',
        b('Capstone check: During the holiday closure, when do permit counters reopen and what service runs 24/7 via 311?', 'Synthèse : quand les comptoirs des permis rouvrent-ils et à quoi sert le 311 pendant la fermeture ?'),
        [
          b('Counters reopen January 3; 311 handles 24/7 water-main and snow-clearing emergencies.', 'Les comptoirs rouvrent le 3 janvier ; le 311 gère 24 h/24 les urgences d’aqueduc et de déneigement.'),
          b('Counters reopen January 2; 311 renews library cards.', 'Les comptoirs rouvrent le 2 janvier ; le 311 renouvelle les cartes de bibliothèque.'),
          b('Counters stay open December 24; 311 is closed until January 3.', 'Les comptoirs restent ouverts le 24 décembre ; le 311 est fermé jusqu’au 3 janvier.'),
          b('All online services and emergency lines shut down until January 3.', 'Tous les services en ligne et d’urgence sont coupés jusqu’au 3 janvier.'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('Closed "du 24 décembre au 2 janvier inclus" -> reopens Jan 3; library renewal is on the web portal; 311 handles water/snow emergencies.', 'Fermé jusqu’au 2 janvier inclus -> réouverture le 3 janvier ; le portail web gère les cartes de bibliothèque, et le 311 les urgences d’aqueduc et déneigement.'),
        },
      ),
    ],
    [
      b('In conditional voicemails ("si ce créneau convient, ne rappelez pas"), check whether silence means confirmation.', 'Dans les messages conditionnels (« si ça te va, ne rappelle pas »), vérifiez si vous devez agir ou non.'),
      b('Always check if a phone key operates only on weekdays or "à toute heure" (24/7).', 'Vérifiez si une ligne téléphonique répond seulement en semaine ou « à toute heure ».'),
      b('For holiday closures with "inclus", add one day to find the real reopening date.', 'Lors d’une fermeture avec « inclus », ajoutez un jour pour trouver la date de réouverture.'),
      b('Watch file requirements inside bank/admin voicemails ("il manque votre avis d’imposition").', 'Notez le document manquant et le canal exact d’envoi (« espace client sécurisé »).'),
    ],
    [
      ['un avis d’imposition', b('tax assessment notice', 'document fiscal annuel officiel')],
      ['à toute heure', b('24/7 / at any hour', 'jour et nuit, sans interruption')],
      ['un moniteur d’auto-école', b('a driving instructor', 'personne qui enseigne la conduite')],
      ['reprogrammer', b('to reschedule', 'fixer une nouvelle date')],
      ['le déneigement', b('snow clearing / plowing', 'enlèvement de la neige sur les rues')],
    ],
  ),
];

export default lessons;
