import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Modern 2026 TEF Listening (40 questions in 40 minutes, single-play tunnel format, zero negative marking) tests real B1 Francophone workplace audio in Canada and Europe. This course trains you to catch exact action owners in morning stand-ups, spot HR leave and hybrid-work conditions, decode manager voicemails, and track polite disagreement without falling for outdated schedule traps.',
    'L’épreuve modernisée de compréhension orale du TEF 2026 (40 questions en 40 minutes, format tunnel en écoute unique, zéro point négatif) évalue des situations professionnelles B1 du Canada et d’Europe. Ce cours vous entraîne à identifier qui fait quoi en briefing, repérer les règles de congés et télétravail, comprendre les messages vocaux et suivre les désaccords courtois.',
  ),
  outcomes: [
    b('Identify exact task owners and handovers during fast office briefings', 'Repérer responsables précis et passations de dossiers lors de briefings rapides'),
    b('Catch mandatory HR leave notice periods, medical-note thresholds, and hybrid rules', 'Saisir délais de préavis RH, seuils de justificatif médical et règles de télétravail'),
    b('Track final meeting dates, times, and deliverables in manager voicemails', 'Noter dates, heures et livrables finaux dans les messages vocaux de responsables'),
    b('Separate polite praise from real budget or timeline objections in meetings', 'Distinguer félicitations polies et véritables objections de budget ou de délai en réunion'),
  ],
};

const C = 'tef26-co-08';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-08-l1-standups-action-owners', 'tef26-co-08-l1-briefings-et-responsables'],
    b('Daily stand-ups & action owners', 'Briefings du matin et responsables'),
    b('Track who takes over each task, who is away, and when deliverables are due in B1 office huddles.', 'Identifier qui reprend chaque tâche, qui est absent et quand rendre les livrables en réunion rapide.'),
    [
      b('Apply 2026 TEF CO single-play strategy to workplace briefings', 'Appliquer la stratégie d’écoute unique du TEF 2026 aux briefings professionnels'),
      b('Match action verbs (se charger de, prendre le relais) to the final person assigned', 'Relier les verbes d’action à la bonne personne finalement désignée'),
      b('Ignore earlier names mentioned only as absent or switched off a task', 'Écarter les collègues cités uniquement comme absents ou déchargés du dossier'),
    ],
    12,
    [
      exam(
        b('2026 TEF Listening: workplace audio & zero penalty', 'TEF CO 2026 : échanges professionnels et écoute unique'),
        b(
          'In the modernized **TEF Compréhension orale** (40 questions, 40 minutes), each clip plays **once** in tunnel mode, and wrong answers carry **zero penalty**. In B1 office briefings, two or three colleagues are often named in 20 seconds: listen for **who actually owns the task now** (*c’est X qui reprend*, *Y s’occupe de*), not the person who used to handle it.',
          'Dans le **TEF Compréhension orale** modernisé (40 questions, 40 minutes), chaque extrait passe **une seule fois** en mode tunnel et il n’y a **aucun point négatif**. Dans les briefings B1, deux ou trois prénoms défilent vite : écoutez **qui garde la tâche maintenant** (*c’est X qui reprend*, *Y s’occupe de*), pas la personne initialement prévue.',
        ),
      ),
      card(
        b('Who does what? Office delegation markers', 'Qui fait quoi ? Marqueurs de délégation'),
        b(
          'Team leads signal task owners with specific verbal bridges:\n• **Taking ownership**: *je m’occupe de*, *je prends le relais sur*, *tu te charges de*\n• **Switching owner**: *à la place de X (absent), c’est Y qui…*, *on confie plutôt… à*\n• **Deadline anchor**: *d’ici vendredi midi*, *pour demain matin au plus tard*',
          'Les responsables annoncent la répartition des tâches avec des formules précises :\n• **Prise en charge** : *je m’occupe de*, *je prends le relais sur*, *tu te charges de*\n• **Changement** : *à la place de X (absent), c’est Y qui…*, *on confie plutôt… à*\n• **Échéance** : *d’ici vendredi midi*, *pour demain matin au plus tard*',
        ),
        {
          ex: [
            ['Nadia est en formation : c’est Karim qui reprend le dossier client.', b('Nadia is in training: Karim takes over the client file.', 'Nadia est en formation : Karim reprend le dossier.')],
            ['Tu te charges d’envoyer le compte rendu avant seize heures ?', b('Are you handling sending the minutes before 4 p.m.?', 'Tu t’occupes d’envoyer le compte rendu avant 16 h ?')],
          ],
        },
      ),
      flash(
        b('Morning briefing vocabulary', 'Vocabulaire des briefings d’équipe'),
        [
          ['un point d’étape', b('a status check-in / stand-up', 'courte réunion de suivi')],
          ['se charger de', b('to take care of / handle', 'prendre la responsabilité de')],
          ['prendre le relais', b('to take over (from someone)', 'remplacer un collègue sur une tâche')],
          ['le compte rendu', b('meeting minutes / summary', 'résumé écrit d’une réunion')],
          ['le délai imparti', b('allotted deadline', 'temps maximum fixé pour livrer')],
          ['décaler une tâche', b('to push back a task', 'reporter une tâche à plus tard')],
        ],
      ),
      hear(
        'Bonjour l’équipe ! Comme Julie est en arrêt jusqu’à jeudi, c’est Sarah qui prépare les graphiques pour le client de Montréal. Quant au devis final, Marc s’en charge cet après-midi pour qu’on relise tout demain matin.',
        b('Who is responsible for preparing the final quote (devis) today?', 'Qui doit préparer le devis final aujourd’hui ?'),
        [
          b('Marc, this afternoon', 'Marc, cet après-midi'),
          b('Julie, once she returns on Thursday', 'Julie, dès son retour jeudi'),
          b('Sarah, right after the client call', 'Sarah, juste après l’appel client'),
          b('The whole team tomorrow morning', 'Toute l’équipe demain matin'),
        ],
        {
          voice: 'm',
          explain: b('Julie is off sick; Sarah prepares the charts ("les graphiques"), while Marc handles the quote ("devis") this afternoon.', 'Julie est absente ; Sarah prépare les graphiques et Marc s’occupe du devis cet après-midi.'),
        },
      ),
      hear(
        'Petit changement pour notre point d’étape : Amélie ne peut finalement pas animer la démonstration technique de quinze heures. Je prends donc le relais sur la présentation, mais j’aurai besoin que David vérifie le micro et l’écran dix minutes avant.',
        b('What will David do for the 3:00 p.m. demonstration?', 'Que fera David pour la démonstration de 15 h ?'),
        [
          b('Check the microphone and screen ten minutes early', 'Vérifier le micro et l’écran dix minutes avant'),
          b('Lead the entire technical presentation alone', 'Animer toute la démonstration technique seul'),
          b('Cancel the status meeting until next week', 'Annuler le point d’étape jusqu’à la semaine prochaine'),
          b('Ask Amélie to connect from home', 'Demander à Amélie de se connecter de chez elle'),
        ],
        {
          voice: 'f',
          explain: b('The speaker takes over leading the presentation from Amélie and asks David only to test the mic and screen.', 'La locutrice reprend l’animation à la place d’Amélie et confie à David la vérification technique.'),
        },
      ),
      sort(
        b('Sort each spoken cue by what it does in a team meeting.', 'Classez chaque réplique selon son rôle dans la réunion.'),
        [b('Takes / assigns ownership', 'Attribue la tâche'), b('Reassigns due to absence', 'Réattribue pour absence'), b('Sets deadline', 'Fixe une échéance')],
        [
          ['Je m’occupe des factures', 0],
          ['À la place de Luc en congé', 1],
          ['Pour vendredi midi dernier délai', 2],
          ['Tu te charges du devis ?', 0],
          ['Nadia reprend son dossier', 1],
          ['D’ici demain dix-sept heures', 2],
        ],
      ),
      pairs(
        P.match,
        [
          ['valider un devis', b('to approve a price quote', 'accepter officiellement un tarif proposé')],
          ['relancer un client', b('to follow up with a client', 'recontacter un client sans réponse')],
          ['l’ordre du jour', b('meeting agenda', 'liste des sujets d’une réunion')],
          ['un livrable', b('a deliverable', 'document ou travail attendu')],
          ['prendre le relais', b('to take over a task', 'continuer le travail d’un collègue')],
        ],
      ),
      gap(
        P.completeText,
        'Comme Benoît est absent aujourd’hui, Sonia ___ sur le rapport trimestriel. De son côté, Paul ___ de réserver la salle pour le ___ de demain.',
        [['prend le relais'], ['se charge'], ['point d’étape']],
        {
          choices: [
            ['prend le relais', 'laisse tomber', 'annule'],
            ['se charge', 'démissionne', 'oublie'],
            ['point d’étape', 'congé payé', 'certificat'],
          ],
          explain: b('Sonia takes over (prend le relais), Paul handles (se charge) booking the room for tomorrow’s check-in (point d’étape).', 'Sonia prend le relais, Paul se charge de réserver pour le point d’étape.'),
        },
      ),
      ord(
        P.order,
        'C’est Camille qui rédige le compte rendu avant vendredi midi.',
        {
          tr: b('Camille is the one writing the meeting minutes before Friday noon.', 'C’est Camille qui rédige le compte rendu avant vendredi midi.'),
          extra: ['jamais'],
          explain: b('Emphasis structure "C’est [nom] qui + verb" clearly highlights the task owner.', 'La tournure « C’est Camille qui… » met en avant la personne responsable.'),
        },
      ),
      conj(
        'reprendre',
        b('Present tense (taking over a file)', 'Présent (reprendre un dossier)'),
        [
          ['je', 'reprends'],
          ['tu', 'reprends'],
          ['il / elle', 'reprend'],
          ['nous', 'reprenons'],
          ['vous', 'reprenez'],
          ['ils / elles', 'reprennent'],
        ],
        {
          given: [0, 3],
          explain: b('Conjugates like prendre: -ds/-ds/-d in singular, double n in ils/elles reprennent.', 'Comme prendre : reprends, reprend, reprenons, puis deux n à ils/elles reprennent.'),
        },
      ),
      say(
        'Je prends le relais sur le dossier client jusqu’au retour de Nadia jeudi matin.',
        b('I am taking over the client file until Nadia returns on Thursday morning.', 'Je reprends ce dossier jusqu’au retour de Nadia.'),
        { tip: b('Link "retour de" smoothly without pausing before the day.', 'Enchaînez clairement le prénom et le jour de retour.') },
      ),
    ],
    [
      b('Wait until the speaker finishes naming everyone: the first name mentioned is often absent or relieved of the task.', 'Attendez la fin de l’énumération : le premier prénom cité est souvent absent ou déchargé.'),
      b('Key ownership signals: se charger de, s’occuper de, reprendre, prendre le relais.', 'Repères de responsabilité : se charger de, s’occuper de, reprendre, prendre le relais.'),
      b('No negative points in 2026 TEF CO: always select the best match before the clip timer ends.', 'Zéro point négatif au TEF CO 2026 : validez toujours la réponse la plus probable.'),
      b('Anchor every task to its exact deadline (cet après-midi, demain matin, avant vendredi midi).', 'Reliez chaque action à son échéance exacte (cet après-midi, avant vendredi midi).'),
    ],
    [
      ['un point d’étape', b('status meeting / check-in', 'réunion rapide pour faire le bilan')],
      ['prendre le relais', b('to take over from a colleague', 'remplacer quelqu’un sur une tâche')],
      ['un devis', b('a quote / cost estimate', 'document chiffrant le prix d’une prestation')],
      ['le compte rendu', b('meeting minutes', 'synthèse écrite des décisions d’une réunion')],
      ['relancer', b('to follow up with', 'contacter à nouveau après une attente')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-08-l2-hr-leave-schedule-traps', 'tef26-co-08-l2-conges-rh-et-pieges-horaires'],
    b('HR leave policies, remote work & scheduling traps', 'Congés RH, télétravail et pièges horaires'),
    b('Catch notice periods, medical-certificate rules, and compulsory office days in HR announcements.', 'Repérer délais de préavis, certificats médicaux et jours de présence obligatoires dans les notes RH.'),
    [
      b('Contrast the general HR rule against new exceptions or conditions', 'Opposer règle RH générale et nouvelles exceptions ou conditions'),
      b('Track exact lead times for vacation, sick leave, and shift swaps', 'Repérer délais exacts pour congés, arrêts maladie et échanges d’horaires'),
      b('Decode hybrid-work obligations without confusing optional and mandatory days', 'Distinguer jours flexibles et journées obligatoires au bureau en télétravail'),
    ],
    12,
    [
      trap(
        b('The "General rule vs HR condition" trap', 'Le piège « règle habituelle contre condition RH »'),
        b(
          'In HR recordings, the speaker often mentions the standard policy first (*En principe, vous choisissez vos jours…*) and then adds the decisive restriction (*à condition que*, *sauf le mercredi*, *sous réserve de l’accord de votre responsable*). TEF questions almost always test that **restriction**, not the generous opener!',
          'Dans les annonces RH, le locuteur rappelle d’abord la règle générale (*En principe…*) avant d’ajouter la condition décisive (*à condition que*, *sauf le mercredi*, *sous réserve de l’accord du responsable*). Les questions du TEF ciblent presque toujours cette **restriction** !',
        ),
      ),
      tip(
        b('Three checkpoints for HR & schedule audio', 'Trois repères pour tout audio RH'),
        b(
          '1. **How far ahead?** (*trois semaines à l’avance*, *au moins quarante-huit heures*)\n2. **Which channel?** (*portail RH*, *courriel au service paie*, *formulaire signé*)\n3. **What blocks approval?** (*chevauchement d’équipe*, *absence de justificatif médical*).',
          '1. **Quel préavis ?** (*trois semaines à l’avance*, *au moins 48 h*)\n2. **Quel canal ?** (*portail RH*, *courriel*, *formulaire*)\n3. **Qu’est-ce qui bloque ?** (*deux absences simultanées*, *justificatif manquant*).',
        ),
      ),
      flash(
        b('HR & leave vocabulary', 'Vocabulaire des ressources humaines'),
        [
          ['un congé payé', b('paid annual leave', 'jour de vacances rémunéré')],
          ['un arrêt maladie', b('sick leave', 'absence justifiée pour raison de santé')],
          ['un préavis', b('advance notice period', 'délai obligatoire pour prévenir')],
          ['un justificatif', b('supporting document / proof', 'pièce officielle prouvant une situation')],
          ['le télétravail', b('remote work', 'travail effectué hors des locaux')],
          ['un jour de récupération', b('comp time / time off in lieu', 'congé compensant des heures faites')],
        ],
      ),
      hear(
        'Chers collègues d’Ottawa, pour les congés d’été dépassant cinq jours ouvrables, toute demande doit être saisie sur le portail RH au moins trois semaines à l’avance. Un simple courriel au directeur ne suffit plus pour valider votre absence.',
        b('How must an employee request a 7-day summer vacation?', 'Comment un salarié doit-il demander 7 jours de congé d’été ?'),
        [
          b('Enter the request on the HR portal at least 3 weeks ahead', 'Saisir la demande sur le portail RH au moins 3 semaines à l’avance'),
          b('Send an informal email to the director one week ahead', 'Envoyer un simple courriel au directeur une semaine avant'),
          b('Call payroll on the morning of departure', 'Appeler la paie le matin du départ'),
          b('Wait until September to log days on the portal', 'Attendre septembre pour enregistrer les jours'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('For leave over 5 working days ("dépassant cinq jours ouvrables"), the HR portal at least 3 weeks ahead is mandatory; an email alone no longer works.', 'Au-delà de 5 jours ouvrables, il faut passer par le portail RH au moins 3 semaines avant ; un courriel ne suffit plus.'),
        },
      ),
      hear(
        'Nouvelle règle pour le travail hybride dès lundi : vous gardez deux jours de télétravail au choix, mais la présence de toute l’équipe devient obligatoire le mercredi pour la réunion générale. Aucune exception ne sera accordée sans accord écrit.',
        b('Under the new hybrid rule, what changes on Wednesdays?', 'Selon la nouvelle règle hybride, qu’est-ce qui change le mercredi ?'),
        [
          b('Everyone must work at the office unless granted written permission', 'La présence au bureau devient obligatoire sauf accord écrit'),
          b('All employees must work remotely on Wednesdays', 'Tout le monde travaille à distance le mercredi'),
          b('Employees gain a third remote day every week', 'Les salariés obtiennent un troisième jour de télétravail'),
          b('The weekly general meeting is cancelled indefinitely', 'La réunion générale hebdomadaire est supprimée'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('While two remote days remain flexible, Wednesday becomes mandatory on site ("présence obligatoire") for the general meeting.', 'Les deux jours flexibles restent acquis, mais le mercredi devient obligatoire sur place pour la réunion générale.'),
        },
      ),
      mc(
        P.read,
        [
          b('Starting from the third day of illness, a doctor’s note must be sent within 48 hours.', 'À partir du troisième jour d’absence, un certificat médical doit parvenir sous 48 h.'),
          b('A medical certificate is required even for a single half-day absence.', 'Un certificat est exigé même pour une seule demi-journée d’absence.'),
          b('Employees have two weeks to notify HR when sick.', 'Les salariés ont deux semaines pour prévenir les RH.'),
          b('Sick leave is never paid by the company.', 'Les absences maladie ne sont jamais indemnisées.'),
        ],
        {
          fr: 'Extrait du guide RH : « Toute absence pour maladie doit être signalée le matin même avant 9 h. Pour un ou deux jours isolés, aucun certificat médical n’est demandé ; au-delà de deux jours consécutifs, un arrêt signé par un médecin doit être déposé sous 48 heures. » Que faut-il retenir ?',
          explain: b('One or two consecutive days require calling in before 9 a.m. without a note; beyond 2 days ("au-delà de deux jours"), a signed medical note is due within 48 hours.', 'Pour 1 à 2 jours, il suffit de prévenir avant 9 h ; au-delà de 2 jours consécutifs, un certificat médical est exigé sous 48 h.'),
        },
      ),
      sort(
        b('Sort each HR case according to company policy.', 'Classez chaque situation selon la politique RH.'),
        [b('Allowed without extra approval', 'Autorisé directement'), b('Requires advance portal / written sign-off', 'Exige portail ou accord écrit'), b('Not accepted', 'Refusé')],
        [
          ['Poser 1 jour de maladie avant 9 h', 0],
          ['Demander 10 jours de congé sur le portail 4 semaines avant', 1],
          ['Envoyer un simple texto pour 2 semaines de vacances', 2],
          ['Choisir lundi et jeudi en télétravail', 0],
          ['Manquer la réunion du mercredi avec accord écrit', 1],
          ['Déposer un arrêt médical après 15 jours de retard', 2],
        ],
      ),
      gap(
        P.completeText,
        'En cas de ___ de plus de cinq jours, respectez un ___ de trois semaines sur le ___ interne afin d’éviter tout refus.',
        [['congé'], ['préavis'], ['portail']],
        {
          choices: [
            ['congé', 'télétravail', 'salaire'],
            ['préavis', 'horaire', 'certificat'],
            ['portail', 'bureau', 'courrier'],
          ],
          explain: b('Leave (congé), advance notice (préavis), internal HR portal (portail).', 'Congé de plus de cinq jours, préavis de trois semaines, portail interne.'),
        },
      ),
      ord(
        P.order,
        'Toute absence doit être signalée aux ressources humaines avant neuf heures.',
        {
          tr: b('Every absence must be reported to Human Resources before nine o’clock.', 'Toute absence doit être signalée aux ressources humaines avant neuf heures.'),
          extra: ['toujours'],
          explain: b('Passive obligation structure: Toute absence + doit être signalée + aux ressources humaines + avant neuf heures.', 'Structure passive : Toute absence doit être signalée + destinataire + heure limite.'),
        },
      ),
      pairs(
        P.match,
        [
          ['poser un jour', b('to book a day off', 'demander une journée de congé')],
          ['le supérieur hiérarchique', b('line manager / direct supervisor', 'responsable direct d’un salarié')],
          ['à temps partiel', b('part-time', 'horaire réduit par rapport au temps plein')],
          ['le solde de congés', b('remaining leave balance', 'nombre de jours encore disponibles')],
          ['sous réserve de', b('subject to (approval)', 'à condition d’obtenir')],
        ],
      ),
      dict(
        'Merci de déposer votre demande de congé sur le portail avant vendredi.',
        {
          voice: 'f2',
          hint: b('Watch silent -e on demande and congé.', 'Attention à la terminaison de demande et à l’accent de congé.'),
        },
      ),
    ],
    [
      b('Always catch the restriction word (sauf, à condition que, au-delà de, ne suffit plus) after the opener.', 'Repérez toujours le mot restrictif (sauf, à condition que, au-delà de, ne suffit plus).'),
      b('Distinguish 1-2 day illness notice from multi-day medical-certificate deadlines.', 'Distinguez le simple signalement matinal de l’exigence d’un certificat médical.'),
      b('Track compulsory office days vs flexible remote days on hybrid policies.', 'Séparez jours flexibles de télétravail et journées obligatoires sur site.'),
      b('Check the required submission channel: HR portal vs email vs manager’s written sign-off.', 'Vérifiez le canal imposé : portail RH, courriel ou accord écrit.'),
    ],
    [
      ['un jour ouvrable', b('a working day (Mon-Fri/Sat depending on code)', 'jour normalement travaillé')],
      ['un arrêt maladie', b('sick leave / doctor’s off-work note', 'congé prescrit pour maladie')],
      ['saisir une demande', b('to enter / submit a request online', 'enregistrer une demande dans un logiciel')],
      ['un chevauchement', b('an overlap (of dates/schedules)', 'période où deux événements coïncident')],
      ['le solde', b('remaining balance (of days/hours)', 'ce qu’il reste à utiliser')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-08-l3-voicemails-meeting-roleplay', 'tef26-co-08-l3-messages-vocaux-et-reunion'],
    b('Manager voicemails & live meeting simulation', 'Messages vocaux et simulation de réunion'),
    b('Catch fast reschedules in voicemails and navigate live HR calls and team meetings.', 'Saisir les reports dans les messages vocaux et réagir dans un appel RH ou une réunion d’équipe.'),
    [
      b('Capture rescheduled dates, times, and extra instructions in 40-second voicemails', 'Noter nouvelles dates, heures et consignes ajoutées dans un message vocal de 40 s'),
      b('Follow multi-turn HR onboarding calls without missing conditions', 'Suivre un appel RH en plusieurs tours sans manquer une condition'),
      b('Track polite objections and compromises during team steering meetings', 'Repérer objections courtoises et compromis en réunion de projet'),
    ],
    13,
    [
      card(
        b('Two traps inside every manager voicemail', 'Deux pièges dans tout message vocal de responsable'),
        b(
          'Managers speak fast on voicemail and make two moves TEF loves:\n1. **Date/time reversal**: *La réunion de mardi 10 h passe finalement à mercredi 14 h 30.*\n2. **Split instruction**: *Ne touche pas au budget, en revanche ajoute deux graphiques.* Never confuse what stays unchanged with what must be modified!',
          'Un responsable sur messagerie enchaîne deux pièges classiques :\n1. **Changement de créneau** : *La réunion de mardi 10 h passe à mercredi 14 h 30.*\n2. **Double consigne** : *Ne touche pas au budget, en revanche ajoute deux graphiques.* Ne confondez pas ce qui reste fixe et ce qu’il faut modifier !',
        ),
        {
          ex: [
            ['Garde la même salle, mais avance notre appel d’une demi-heure.', b('Keep the same room, but move our call 30 minutes earlier.', 'Même salle, horaire avancé de 30 minutes.')],
            ['Ne modifie pas les tarifs, ajoute juste les délais de livraison.', b('Do not change the prices, just add the delivery times.', 'Tarifs inchangés, seuls les délais sont ajoutés.')],
          ],
        },
      ),
      hear(
        'Bonjour Amélie, c’est Benoît. Le client de Québec vient de décaler notre visioconférence de mardi matin à mercredi quatorze heures trente. Ne modifie pas le budget, mais ajoute deux diapositives sur le service après-vente avant demain midi.',
        b('What must Amélie change before tomorrow noon?', 'Que doit modifier Amélie avant demain midi ?'),
        [
          b('Add two slides on after-sales service while keeping the budget unchanged', 'Ajouter deux diapositives sur le service après-vente sans toucher au budget'),
          b('Recalculate the entire project budget for Tuesday morning', 'Refaire tout le budget pour mardi matin'),
          b('Cancel the video call with the Québec client', 'Annuler la visioconférence avec le client de Québec'),
          b('Move her slides directly to Thursday evening', 'Reporter ses diapositives à jeudi soir'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('The call shifts to Wednesday at 2:30 p.m.; Benoît explicitly says "Ne modifie pas le budget" and asks only for two slides on after-sales service.', 'L’appel passe à mercredi 14 h 30 ; Benoît demande de ne pas toucher au budget et d’ajouter deux diapositives sur le SAV.'),
        },
      ),
      hear(
        'Attention à toute l’équipe : ce vendredi dès dix-huit heures, la maintenance informatique coupe l’accès au serveur partagé pour le week-end. Pensez donc à enregistrer vos factures sur votre ordinateur avant dix-sept heures trente, sinon vous attendrez lundi matin.',
        b('Why should employees save their invoices locally before 5:30 p.m. Friday?', 'Pourquoi enregistrer les factures en local avant vendredi 17 h 30 ?'),
        [
          b('Because IT maintenance cuts shared-server access from 6:00 p.m. all weekend', 'Parce que la maintenance coupe l’accès au serveur partagé dès 18 h pour le week-end'),
          b('Because the office closes permanently on Friday evening', 'Parce que l’entreprise ferme définitivement vendredi soir'),
          b('Because invoices are automatically deleted every Monday morning', 'Parce que toutes les factures sont effacées lundi matin'),
          b('Because IT is replacing everyone’s personal laptop', 'Parce que l’informatique remplace tous les ordinateurs personnels'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('Shared-server maintenance starts Friday at 6:00 p.m. through the weekend, blocking access until Monday morning.', 'La coupure du serveur partagé dure tout le week-end à partir de 18 h le vendredi.'),
        },
      ),
      dlg(
        b('HR phone call: onboarding & leave carry-over', 'Appel RH : intégration et report de congés'),
        b('Phone call with Karine from HR in Montreal. Listen carefully: the text appears after the call.', 'Appel avec Karine des RH à Montréal. Écoutez bien avant de choisir.'),
        [['Karine (RH)', 'f'], ['Vous', 'm']],
        [
          [0, 'Bonjour ! Je vous appelle pour confirmer votre prise de poste lundi 4 mai à neuf heures au neuvième étage.', 'Hello! I am calling to confirm your start date on Monday May 4 at 9 a.m. on the ninth floor.'],
          [0, 'Pour votre badge, apportez une pièce d’identité ; votre contrat signé nous est déjà bien parvenu par courriel.', 'For your badge, bring an ID; your signed contract has already reached us by email.'],
          [1, {
            options: [
              'Parfait ! Dois-je aussi déposer un relevé bancaire ou l’avez-vous déjà reçu ?',
              'D’accord, je vous rapporte le contrat papier que je n’ai pas encore signé.',
              'Très bien, je me présenterai au deuxième étage à treize heures.',
            ],
            explain: b('She confirmed she already has your signed contract and gave 9:00 a.m. on the 9th floor; asking about banking details fits naturally.', 'Le contrat est déjà reçu et l’accueil est à 9 h au 9e étage : vérifier les coordonnées bancaires est logique.'),
          }],
          [0, 'Nous avons déjà votre relevé bancaire. Dernier point : vos deux jours de formation sécurité ont lieu mardi et mercredi matin, en présentiel obligatoire.', 'We already have your bank details. One last thing: your two security-training mornings are Tuesday and Wednesday, mandatory in person.'],
          [1, {
            options: [
              'C’est noté : je serai bien sur place mardi et mercredi matin avant de passer en mode hybride.',
              'Parfait, je suivrai donc ces deux formations depuis chez moi en visioconférence.',
              'D’accord, je commencerai le travail seulement jeudi prochain.',
            ],
            explain: b('Security training on Tuesday and Wednesday mornings requires mandatory in-person attendance ("en présentiel obligatoire").', 'Les formations de mardi et mercredi matin sont obligatoires en présentiel.'),
          }],
        ],
        true,
      ),
      dlg(
        b('Project meeting: resolving a tight deadline', 'Réunion projet : gérer un délai serré'),
        b('In-person steering meeting between a director and a project lead.', 'Réunion entre un directeur et une cheffe de projet.'),
        [['Directeur', 'm2'], ['Cheffe de projet', 'f2']],
        [
          [0, 'Élodie, le service commercial aimerait avancer la sortie du catalogue au vingt-cinq mai.', 'Élodie, sales would like to move the catalogue launch up to May 25.'],
          [1, 'Je comprends l’urgence, toutefois l’imprimeur annonce encore dix jours de délai après validation finale.', 'I understand the urgency; however, the printer still needs ten days after final approval.'],
          [0, {
            options: [
              'D’accord, gardons le cinq juin pour le papier, mais publions la version numérique dès le vingt-cinq mai.',
              'Impossible, annulons complètement l’impression papier et le catalogue numérique.',
              'Très bien, l’imprimeur devra livrer sans aucune validation finale.',
            ],
            explain: b('Splitting digital release (May 25) from print (June 5) solves the printer bottleneck.', 'Publier la version en ligne le 25 mai et garder le papier pour le 5 juin concilie les deux contraintes.'),
          }],
        ],
        false,
      ),
      dict(
        'La réunion prévue mardi matin est finalement reportée à jeudi quatorze heures.',
        {
          voice: 'm',
          hint: b('Notice feminine past participle agreement on prévue and reportée.', 'Attention à l’accord féminin de prévue et reportée avec réunion.'),
        },
      ),
      gap(
        P.completeText,
        'Je suis ___ sur l’urgence du lancement ; ___ , les délais d’impression nous obligent à publier d’abord en ligne et ___ la version papier.',
        [['d’accord'], ['toutefois'], ['décaler']],
        {
          choices: [
            ['d’accord', 'opposé', 'absent'],
            ['toutefois', 'ensuite', 'depuis'],
            ['décaler', 'effacer', 'refuser'],
          ],
          explain: b('Agree on urgency (d’accord), pivot with toutefois, push back print version (décaler).', 'Accord sur l’urgence, charnière toutefois, décaler le format papier.'),
        },
      ),
      ord(
        P.order,
        'Ne vaudrait-il pas mieux reporter la livraison au début du mois prochain ?',
        {
          tr: b('Wouldn’t it be better to postpone delivery until the start of next month?', 'Ne vaudrait-il pas mieux reporter la livraison au début du mois prochain ?'),
          extra: ['jamais'],
          explain: b('Polite diplomatic suggestion in meetings: Ne vaudrait-il pas mieux + infinitive?', 'Tournure courtoise de proposition en réunion : Ne vaudrait-il pas mieux + infinitif ?'),
        },
      ),
      say(
        'Je comprends l’urgence du dossier, mais ce délai me semble trop court sans renfort.',
        b('I understand how urgent the file is, but this deadline seems too tight without backup.', 'Je comprends l’urgence, mais le délai est trop court sans aide.'),
      ),
      hear(
        'Lors de la réunion d’équipe, Claire pensait demander des heures supplémentaires pour finir le site web. Finalement, les deux chefs de service ont convenu qu’il vaut mieux confier la mise en page à un graphiste indépendant dès lundi.',
        b('What did the two department heads finally decide for the website?', 'Qu’ont finalement décidé les deux chefs de service pour le site web ?'),
        [
          b('To hire a freelance graphic designer starting Monday', 'De confier la mise en page à un graphiste indépendant dès lundi'),
          b('To pay the internal team for weekend overtime', 'De payer des heures supplémentaires à l’équipe interne'),
          b('To let Claire finish the entire layout alone next month', 'De laisser Claire refaire seule la mise en page le mois prochain'),
          b('To abandon the website redesign for this year', 'D’abandonner la refonte du site cette année'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('"Finalement" signals the actual decision: bringing in an external freelancer on Monday instead of paying overtime.', '« Finalement » introduit la décision retenue : faire appel à un graphiste indépendant dès lundi.'),
        },
      ),
      conj(
        'transmettre',
        b('Present tense (forwarding HR or project files)', 'Présent (transmettre un dossier)'),
        [
          ['je', 'transmets'],
          ['tu', 'transmets'],
          ['il / elle', 'transmet'],
          ['nous', 'transmettons'],
          ['vous', 'transmettez'],
          ['ils / elles', 'transmettent'],
        ],
        {
          given: [0, 3],
          explain: b('Like mettre: single t in singular (il transmet), double tt in plural (nous transmettons, ils transmettent).', 'Comme mettre : un seul t au singulier (il transmet), deux t au pluriel (ils transmettent).'),
        },
      ),
    ],
    [
      b('In voicemails, list "what changes" separately from "what stays unchanged" (e.g., budget fixed, add two slides).', 'Sur messagerie, séparez ce qui change de ce qui reste inchangé.'),
      b('Listen for "finalement", "en revanche", and "ne modifie pas" to avoid stale first-sentence traps.', 'Guettez « finalement », « en revanche » et « ne modifie pas » pour éviter les vieux créneaux.'),
      b('In meetings, speakers often suggest compromises using "Ne vaudrait-il pas mieux…" or splitting deliverables.', 'En réunion, les compromis passent souvent par « Ne vaudrait-il pas mieux… » ou un découpage en phases.'),
      b('Keep track of mandatory vs optional items on onboarding calls (badge ID, in-person safety days).', 'Notez les éléments obligatoires dans les appels RH (pièce d’identité, journées en présentiel).'),
    ],
    [
      ['une diapositive', b('a presentation slide', 'page visuelle d’un diaporama')],
      ['en présentiel', b('in person / on site', 'physiquement sur le lieu de travail')],
      ['un relevé bancaire', b('bank account details / RIB', 'document donnant les coordonnées bancaires')],
      ['un graphiste indépendant', b('a freelance graphic designer', 'prestataire externe non salarié')],
      ['une maintenance', b('system maintenance', 'intervention technique sur le réseau')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-08-l4-disagreement-clinic', 'tef26-co-08-l4-desaccords-et-negociations'],
    b('Office negotiations & polite disagreement clinic', 'Négociations et désaccords courtois'),
    b('Decode diplomatic refusals, budget trade-offs, and counter-proposals in B1 Francophone offices.', 'Décoder refus polis, arbitrages budgétaires et contre-propositions dans le monde du travail.'),
    [
      b('Recognize polite French refusal frames disguised as praise', 'Reconnaître un refus poli dissimulé derrière des compliments'),
      b('Separate rejected demands from accepted counter-offers (en revanche, plutôt)', 'Distinguer demande rejetée et contre-offre acceptée (en revanche, plutôt)'),
      b('Track exact resource trade-offs in team budget and training discussions', 'Suivre les compromis sur le budget, le matériel et la formation'),
    ],
    13,
    [
      trap(
        b('Polite French "No": praise first, refusal second', 'Le « non » poli au bureau : compliment puis refus'),
        b(
          'In Francophone offices, managers rarely say *« C’est hors de question ! »* out loud. They say: *« C’est une piste très intéressante, mais sur le plan budgétaire… »* or *« Je salue votre initiative, sauf que… »*. If you stop listening after *intéressante*, you pick the exact opposite answer!',
          'En contexte professionnel francophone, on dit rarement *« Non, jamais ! »*. On entend plutôt : *« C’est une idée très intéressante, mais sur le plan budgétaire… »* ou *« Je salue votre initiative, sauf que… »*. Si vous vous arrêtez au compliment initial, vous choisissez l’option inverse !',
        ),
      ),
      hear(
        'Je salue votre souplesse, Élodie, mais si tout le service prend son vendredi en télétravail, l’accueil des partenaires reste complètement vide. Je propose plutôt d’alterner une semaine sur deux entre les deux pôles afin de garder une présence continue.',
        b('What solution does the speaker propose regarding Friday remote work?', 'Quelle solution l’intervenant propose-t-il pour le télétravail du vendredi ?'),
        [
          b('Have the two teams alternate Fridays every other week so reception stays staffed', 'Alterner le vendredi une semaine sur deux entre les deux pôles pour assurer l’accueil'),
          b('Ban remote work completely for every day of the week', 'Supprimer totalement le télétravail toute la semaine'),
          b('Allow everyone in the department to work from home every Friday', 'Laisser tout le service travailler de chez soi chaque vendredi'),
          b('Close partner reception permanently on Fridays', 'Fermer définitivement l’accueil des partenaires le vendredi'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('"Je salue" softens the refusal of all-Friday remote work; "plutôt d’alterner une semaine sur deux" introduces the concrete compromise.', '« Je salue… mais » écarte le télétravail généralisé le vendredi et propose l’alternance une semaine sur deux.'),
        },
      ),
      hear(
        'Nous ne pouvons malheureusement pas accorder de prime exceptionnelle ce trimestre. En revanche, la direction accepte de financer intégralement votre certification d’anglais professionnel dès septembre, avec deux heures de cours libérées chaque semaine sur votre temps de travail.',
        b('What does management agree to offer the employee?', 'Qu’accepte finalement d’offrir la direction au salarié ?'),
        [
          b('Full funding for an English certification plus two paid study hours weekly', 'Le financement complet d’une certification d’anglais et deux heures libérées par semaine'),
          b('An exceptional cash bonus paid this quarter', 'Une prime exceptionnelle versée dès ce trimestre'),
          b('Paid language classes only outside working hours at employee cost', 'Des cours hors temps de travail à la charge du salarié'),
          b('Both a cash bonus and two extra weeks of paid vacation', 'Une prime financière ainsi que deux semaines de congés en plus'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('The bonus is refused ("ne pouvons pas accorder"), while "En revanche" introduces full training funding + 2 released work hours per week.', 'La prime est refusée ; « En revanche » introduit la prise en charge de la formation et deux heures hebdomadaires libérées.'),
        },
      ),
      hear(
        'L’achat immédiat de douze nouveaux ordinateurs dépasse largement notre enveloppe trimestrielle. Remplaçons d’abord les six postes de l’équipe technique qui ralentissent le plus, et reportons les six autres équipements à l’exercice comptable de janvier.',
        b('How will the company handle replacing its computers?', 'Comment l’entreprise va-t-elle gérer le renouvellement des ordinateurs ?'),
        [
          b('Replace the 6 slowest technical computers now and postpone the other 6 to January', 'Remplacer d’abord 6 postes techniques maintenant et reporter les 6 autres à janvier'),
          b('Buy all twelve computers immediately despite the budget limit', 'Acheter les douze ordinateurs immédiatement malgré le budget'),
          b('Cancel computer upgrades for both teams this year and next', 'Annuler tout renouvellement de matériel cette année et l’an prochain'),
          b('Give six new computers to management only', 'Attribuer six ordinateurs neufs uniquement à la direction'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('Splitting into two phases (6 urgent units now, 6 in January) stays within the quarterly budget.', 'Le remplacement en deux vagues (6 postes prioritaires maintenant, 6 en janvier) respecte l’enveloppe budgétaire.'),
        },
      ),
      dict(
        'Nous ne pouvons pas valider cette prime, en revanche nous finançons votre formation.',
        {
          voice: 'f',
          hint: b('Watch plural ending on pouvons and finançons (with ç).', 'Attention à la cédille de finançons et au pluriel pouvons.'),
        },
      ),
      sort(
        b('Sort each spoken office phrase by its communicative stance.', 'Classez chaque formule selon l’intention du locuteur.'),
        [b('Polite refusal / objection', 'Refus courtois / réserve'), b('Counter-proposal / trade-off', 'Contre-proposition'), b('Full agreement', 'Accord total')],
        [
          ['Ce délai paraît difficile à tenir', 0],
          ['En revanche, nous proposons un étalement', 1],
          ['Je valide votre plan sans réserve', 2],
          ['Votre idée séduit, mais le coût bloque', 0],
          ['Plutôt que d’embaucher, formons en interne', 1],
          ['C’est exactement la ligne retenue par tous', 2],
        ],
      ),
      gap(
        P.completeText,
        'Je ___ votre proposition très claire ; ___ , pour éviter toute surcharge, je suggère ___ de découper le chantier en deux phases.',
        [['salue'], ['toutefois'], ['plutôt']],
        {
          choices: [
            ['salue', 'refuse', 'reporte'],
            ['toutefois', 'ensuite', 'auparavant'],
            ['plutôt', 'jamais', 'guère'],
          ],
          explain: b('Saluer (acknowledge politely) + toutefois (contrast) + plutôt (propose an alternative).', 'Compliment initial (salue) + réserve (toutefois) + alternative (plutôt).'),
        },
      ),
      ord(
        P.order,
        'Je propose de reporter cet achat au prochain trimestre par prudence budgétaire.',
        {
          tr: b('I propose postponing this purchase to next quarter out of budget caution.', 'Je propose de reporter cet achat au prochain trimestre par prudence budgétaire.'),
          extra: ['aucun'],
          explain: b('Je propose de + infinitive + object + future period + reason (par prudence budgétaire).', 'Structure : Je propose de + infinitif + objet + moment + justification.'),
        },
      ),
      pairs(
        P.match,
        [
          ['à titre exceptionnel', b('on a one-off / exceptional basis', 'pour cette fois seulement, hors règle')],
          ['l’enveloppe budgétaire', b('budget allocation / allowance', 'somme maximale prévue pour un projet')],
          ['trouver un terrain d’entente', b('to find common ground', 'parvenir à un accord acceptable pour tous')],
          ['libérer des heures', b('to free up paid work hours', 'accorder du temps pris sur l’horaire normal')],
          ['sur le plan budgétaire', b('from a budget standpoint', 'du point de vue financier')],
        ],
      ),
      say(
        'Sur le principe je vous rejoins, toutefois notre budget actuel ne permet pas cette dépense.',
        b('In principle I agree with you; however, our current budget does not allow this expense.', 'Sur le principe je suis d’accord, mais notre budget ne le permet pas.'),
      ),
      mc(
        P.read,
        [
          b('Employees keep their current office space but gain quieter acoustic booths.', 'Les salariés gardent leurs bureaux actuels mais obtiennent des cabines acoustiques.'),
          b('Management agreed to rent a whole second floor immediately.', 'La direction a accepté de louer un deuxième étage tout de suite.'),
          b('The request for quieter call zones was rejected with no alternative.', 'La demande de zones calmes a été refusée sans aucune compensation.'),
          b('All phone calls are banned in the building.', 'Tous les appels téléphoniques sont interdits dans l’immeuble.'),
        ],
        {
          fr: 'Note de synthèse RH : « Faute de place disponible pour agrandir les bureaux cette année, l’entreprise ne peut pas créer de salles individuelles. En revanche, quatre cabines acoustiques insonorisées seront installées dès mai pour passer les appels au calme. » Quel compromis est retenu ?',
          explain: b('No new individual offices this year, but management installs four soundproof booths ("cabines acoustiques") as an alternative.', 'Pas de bureaux individuels faute d’espace, mais installation de quatre cabines acoustiques dès mai.'),
        },
      ),
    ],
    [
      b('Listen past polite praise ("Je salue", "C’est intéressant"): "mais / sauf que / toutefois" carries the refusal.', 'Ne vous arrêtez pas aux compliments initiaux : écoutez ce qui suit mais / sauf que / toutefois.'),
      b('Look for "en revanche" and "plutôt" to identify what the company actually offers instead.', 'Repérez « en revanche » et « plutôt » pour identifier la contre-proposition réelle.'),
      b('Budget and staffing limits often lead to phased rollouts (half now, half next quarter).', 'Les contraintes de budget mènent souvent à un déploiement en deux étapes.'),
      b('Check whether training hours or benefits are paid on work time ("heures libérées") or outside work.', 'Vérifiez si les heures accordées sont prises sur le temps de travail ou en dehors.'),
    ],
    [
      ['une prime exceptionnelle', b('a one-off bonus', 'somme d’argent versée en plus du salaire')],
      ['un exercice comptable', b('a fiscal / financial year', 'période annuelle de gestion financière')],
      ['à titre exceptionnel', b('as a one-time exception', 'en dehors de la règle habituelle')],
      ['un pôle', b('a team unit / hub', 'équipe regroupant une activité précise')],
      ['insonorisé', b('soundproofed', 'qui bloque les bruits extérieurs')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-08-l5-devoir-note-tef', 'tef26-co-08-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Workplace Audio', 'Devoir noté type TEF : audio professionnel'),
    b('Complete a timed B1 TEF assessment across stand-ups, HR leave policies, manager voicemails, union-HR talks, and a multi-detail capstone briefing.', 'Réussir un devoir noté chronométré type TEF B1 sur briefings, congés RH, messagerie, négociation et synthèse finale.'),
    [
      b('Pass 6 single-play timed B1 workplace listening items with zero blank answers', 'Réussir 6 écoutes chronométrées B1 en environnement professionnel sans omission'),
      b('Catch last-second supplier shifts, split leave policies, and phased office moves', 'Repérer reports de livraison, congés fractionnés et déménagements par vagues'),
      b('Synthesize three simultaneous operational updates in the final capstone briefing', 'Synthétiser trois consignes simultanées dans l’audio final'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: B1 Workplace Listening', 'Devoir noté type TEF : compréhension orale B1 au travail'),
        b(
          '**TEF B1 Assignment Rules**: Play each clip **once**, stay calm under the **40-second timer**, watch for **final action owners**, **new times**, and **conditions**. Remember: **zero negative marking** in 2026 TEF CO, so validate an answer on every item.',
          '**Règles du devoir TEF B1** : écoutez chaque extrait **une seule fois**, gardez votre calme face au **chrono de 40 s**, repérez **responsable final**, **nouvel horaire** et **conditions**. Zéro point négatif au TEF 2026 : répondez à chaque question.',
        ),
      ),
      hear(
        'Petit changement pour le contrôle de sécurité : l’audit prévu lundi est finalement avancé à vendredi matin neuf heures. Julie se charge de mettre à jour la liste des accès, tandis que Karim vérifie nos sauvegardes automatiques d’ici jeudi soir.',
        b('What is Karim’s exact assignment before the audit?', 'Quelle est la mission exacte de Karim avant l’audit ?'),
        [
          b('Check automatic backups before Thursday evening', 'Vérifier les sauvegardes automatiques d’ici jeudi soir'),
          b('Update the building access list on Monday morning', 'Mettre à jour la liste des accès lundi matin'),
          b('Postpone the security audit to next Monday', 'Reporter l’audit de sécurité à lundi prochain'),
          b('Lead the inspection alone on Friday at 9 a.m.', 'Diriger seul l’inspection vendredi à 9 h'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('The audit moves earlier to Friday morning; Julie updates the access list, while Karim checks automatic backups by Thursday evening.', 'L’audit est avancé à vendredi ; Julie gère la liste des accès et Karim vérifie les sauvegardes avant jeudi soir.'),
        },
      ),
      hear(
        'Note des ressources humaines : à compter du premier octobre, le congé de second parent passe à vingt-huit jours et peut être fractionné en deux périodes distinctes, sous réserve de prévenir votre responsable au moins un mois avant chaque départ.',
        b('What condition applies to splitting the second-parent leave?', 'Quelle condition s’applique au fractionnement du congé de second parent ?'),
        [
          b('Notify your manager at least one month before each leave period', 'Prévenir son responsable au moins un mois avant chaque période'),
          b('Take all twenty-eight days in one single unbroken block', 'Prendre les vingt-huit jours en une seule période continue'),
          b('Submit the request only two days before leaving', 'Envoyer la demande seulement deux jours avant le départ'),
          b('Wait until December before requesting any fraction', 'Attendre décembre pour demander une partie du congé'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('The 28-day leave can be split into two periods provided ("sous réserve de") you notify your manager at least 1 month before each period.', 'Le congé est fractionnable en deux périodes à condition de prévenir son responsable au moins un mois avant chaque départ.'),
        },
      ),
      hear(
        'Bonjour Thomas, ici Lucas du service achats. Le fournisseur de Montréal vient d’appeler : notre livraison prévue mercredi après-midi arrivera finalement jeudi matin à sept heures au quai B. Préviens l’équipe de réception pour éviter que la palette reste dehors.',
        b('When and where will the Montreal supplier actually deliver?', 'Quand et où le fournisseur de Montréal livrera-t-il réellement ?'),
        [
          b('Thursday morning at 7:00 a.m. at loading dock B', 'Jeudi matin à 7 h au quai B'),
          b('Wednesday afternoon as originally scheduled', 'Mercredi après-midi comme prévu au départ'),
          b('Thursday afternoon at dock A', 'Jeudi après-midi au quai A'),
          b('Next Monday morning at the main reception desk', 'Lundi matin prochain à l’accueil principal'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('"Finalement jeudi matin à sept heures au quai B" overrides the earlier Wednesday afternoon schedule.', 'La livraison est déplacée à jeudi matin 7 h au quai B.'),
        },
      ),
      hear(
        'Sur la question des repas, la direction comprend le souhait d’avoir une cantine interne, mais les travaux coûteraient trop cher cette année. En revanche, elle accepte d’augmenter de vingt pour cent la valeur des titres-restaurant dès la paie de novembre.',
        b('What did management decide about employee meals?', 'Qu’a décidé la direction concernant les repas des salariés ?'),
        [
          b('To keep meal vouchers and raise their value by 20 % in November', 'De maintenir les titres-restaurant et d’augmenter leur valeur de 20 % en novembre'),
          b('To open a brand-new internal cafeteria right away', 'D’ouvrir immédiatement une nouvelle cantine interne'),
          b('To cut meal support completely starting this November', 'De supprimer toute aide repas dès novembre'),
          b('To let workers pay full renovation costs themselves', 'De faire financer les travaux de cantine par les salariés'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('Too expensive to build a cafeteria this year; instead ("En revanche"), meal vouchers rise by 20 % on November payroll.', 'Pas de cantine interne cette année ; en revanche, hausse de 20 % de la valeur des titres-restaurant dès novembre.'),
        },
      ),
      hear(
        'Le déménagement vers nos nouveaux locaux du troisième étage se déroulera en trois vagues : la comptabilité s’installe lundi, le marketing mercredi et le pôle informatique vendredi. Merci d’étiqueter vos cartons avec votre numéro de poste dès demain soir.',
        b('When does the marketing team move to the third floor?', 'Quand le service marketing déménage-t-il au troisième étage ?'),
        [
          b('On Wednesday', 'Mercredi'),
          b('On Monday along with accounting', 'Lundi en même temps que la comptabilité'),
          b('On Friday with the IT team', 'Vendredi avec le pôle informatique'),
          b('Tomorrow evening after labelling boxes', 'Demain soir après l’étiquetage des cartons'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('Three waves: accounting Monday, marketing Wednesday, IT Friday; tomorrow evening is only the deadline to label boxes.', 'Trois vagues : comptabilité lundi, marketing mercredi, informatique vendredi ; demain soir concerne l’étiquetage.'),
        },
      ),
      gap(
        P.completeText,
        'Les salariés peuvent ___ ce congé en deux périodes. Par ailleurs, la livraison attendue est déplacée au ___ B, tandis que les titres-restaurant offrent une ___ au projet de cantine.',
        [['fractionner'], ['quai'], ['alternative']],
        {
          choices: [
            ['fractionner', 'supprimer', 'refuser'],
            ['quai', 'délai', 'congé'],
            ['alternative', 'facture', 'absence'],
          ],
          explain: b('Fractionner (split leave), quai B (dock B), alternative (alternative to a canteen).', 'Fractionner le congé, quai B, alternative financière au projet de cantine.'),
        },
      ),
      ord(
        P.order,
        'Veuillez transmettre vos notes de frais avant le vingt-cinq du mois.',
        {
          tr: b('Please submit your expense reports before the twenty-fifth of the month.', 'Veuillez transmettre vos notes de frais avant le vingt-cinq du mois.'),
          extra: ['jamais'],
          explain: b('Polite imperative "Veuillez + infinitive" followed by object and cutoff date.', 'Formule polie « Veuillez + infinitif » suivie de l’objet et de l’échéance.'),
        },
      ),
      conj(
        'convenir',
        b('Present tense (agreeing on terms or dates)', 'Présent (convenir d’une règle ou date)'),
        [
          ['je', 'conviens'],
          ['tu', 'conviens'],
          ['il / elle', 'convient'],
          ['nous', 'convenons'],
          ['vous', 'convenez'],
          ['ils / elles', 'conviennent'],
        ],
        {
          given: [0, 3],
          explain: b('Conjugates like venir: single n in nous convenons / vous convenez, double nn in ils conviennent.', 'Comme venir : un n avec nous/vous, deux n à ils/elles conviennent.'),
        },
      ),
      dict(
        'Le fournisseur livrera finalement jeudi matin au quai numéro deux.',
        {
          voice: 'm2',
          hint: b('Watch future tense livrera and exact dock wording.', 'Attention au futur livrera et au mot quai.'),
        },
      ),
      hear(
        'Point hebdomadaire du lundi : vos notes de frais doivent être déposées avant le vingt-cinq pour un remboursement sur la paie du mois. Par ailleurs, mardi reste finalement télétravaillé pour tout le service afin de préparer le salon professionnel, sauf pour Nadia qui accueille le livreur à neuf heures au rez-de-chaussée.',
        b('Capstone check: Who must come to the office on Tuesday despite the general remote-work day?', 'Synthèse : qui doit se rendre au bureau mardi malgré la journée de télétravail ?'),
        [
          b('Only Nadia, to receive the delivery at 9:00 a.m. on the ground floor', 'Uniquement Nadia, pour accueillir le livreur à 9 h au rez-de-chaussée'),
          b('The entire department, to prepare for the trade fair on site', 'Tout le service, pour préparer le salon sur place'),
          b('Nobody, because the building stays closed all Tuesday', 'Personne, car les locaux restent fermés mardi'),
          b('Only staff submitting expense reports after the 25th', 'Uniquement les salariés déposant des notes de frais après le 25'),
        ],
        {
          voice: 'f2',
          timer: 50,
          explain: b('Everyone works remotely on Tuesday except ("sauf pour") Nadia, who meets the delivery driver at 9 a.m. downstairs.', 'Tout le service télétravaille mardi, sauf Nadia qui réceptionne la livraison à 9 h au rez-de-chaussée.'),
        },
      ),
    ],
    [
      b('Listen past the first date or name: "finalement", "avancé à", and "sauf pour" identify the real answer.', 'Allez au bout de l’audio : « finalement », « avancé à » et « sauf pour » donnent la vraie réponse.'),
      b('Check exact notice periods on HR changes (one month ahead, 25th of the month, by Thursday evening).', 'Vérifiez chaque échéance RH avec précision (un mois avant, le 25, d’ici jeudi soir).'),
      b('Separate rejected options (internal cafeteria) from the active alternative (+20 % meal vouchers).', 'Distinguez l’option écartée (cantine) de la compensation réelle (+20 % sur les titres-restaurant).'),
      b('Confirm every MCQ before moving forward: 2026 TEF CO has no penalty for wrong guesses.', 'Validez chaque question : aucune pénalité au TEF CO 2026.'),
    ],
    [
      ['fractionner', b('to split into separate periods', 'diviser un congé en plusieurs fois')],
      ['un quai de livraison', b('loading dock / bay', 'zone où les camions déchargent')],
      ['une note de frais', b('an expense report', 'demande de remboursement de frais professionnels')],
      ['étiqueter', b('to label', 'coller une étiquette d’identification')],
      ['les sauvegardes', b('data backups', 'copies de sécurité des fichiers')],
    ],
  ),
];

export default lessons;
