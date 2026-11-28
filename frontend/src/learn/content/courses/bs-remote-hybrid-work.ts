import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Working remotely in French has its own rhythm: you need fast phrases for audio glitches, screen sharing, and polite team chat updates without sounding stiff or abrupt. Across three practical lessons, master everyday video-call etiquette, crisp Slack or Teams messages, and hybrid schedule coordination.',
    'Travailler à distance en français demande des réflexes précis : savoir signaler un souci de micro, partager son écran et rédiger des messages courts mais courtois sur la messagerie d’équipe. En trois leçons concrètes, maîtrisez les codes de la visio, les échanges rapides et l’organisation du travail hybride.',
  ),
  outcomes: [
    b('Manage microphones, cameras, and screen sharing smoothly on video calls', 'Gérer micro, caméra et partage d’écran avec aisance en visioconférence'),
    b('Report audio freezes and connection drops calmly without panic', 'Signaler coupures audio et problèmes de réseau avec calme et précision'),
    b('Write brief, warm, and clear updates on Slack or Teams', 'Rédiger des messages courts, polis et efficaces sur la messagerie pro'),
    b('Coordinate remote days, availability slots, and end-of-day sign-offs', 'Organiser ses jours de télétravail, ses créneaux et sa déconnexion'),
  ],
};

const C = 'bs-remote-hybrid-work';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['remote-video-calls-tech', 'visio-et-incidents-techniques'],
    b('Video calls, mic & screen sharing', 'En visio : micro, caméra et partage d’écran'),
    b('Start video meetings smoothly, share your screen, and handle audio or connection glitches.', 'Lancer une visioconférence, partager son écran et réagir face aux soucis techniques.'),
    [
      b('Control mic, camera, and screen sharing in natural French', 'Parler de micro, caméra et partage d’écran en français courant'),
      b('Signal frozen video, echo, or missing sound politely', 'Signaler une coupure, un écho ou une image figée avec tact'),
      b('Verify that colleagues can see and hear you properly', 'Vérifier que vos collègues vous voient et vous entendent bien'),
    ],
    13,
    [
      card(
        b('Essential video-call actions', 'Les gestes essentiels en visio'),
        b(
          'In French teams, a video meeting is called **une visio** (short for *visioconférence*). Keep these everyday verbs ready: **couper son micro** (mute), **réactiver le son** (unmute), **partager son écran** (share screen), and **mettre le lien dans le chat**.',
          'En entreprise, on parle simplement d’**une visio**. Gardez ces expressions sous la main : **couper son micro**, **réactiver le son**, **partager son écran** et **mettre le lien dans le chat**.',
        ),
        {
          table: {
            head: [b('French phrase', 'Expression'), b('Situation', 'Situation'), b('Meaning', 'Sens')],
            rows: [
              ['Vous m’entendez bien ?', b('Checking audio', 'Vérifier le son'), b('Can you hear me clearly?', 'Le son passe-t-il bien ?')],
              ['Ton micro est coupé.', b('Colleague muted', 'Micro fermé'), b('You are on mute.', 'On ne t’entend pas.')],
              ['Je partage mon écran.', b('Presenting slides', 'Montrer un fichier'), b('I am sharing my screen.', 'Afficher son écran aux autres.')],
              ['Ça coupe / ça saccade.', b('Bad Wi-Fi', 'Réseau instable'), b('Your audio is breaking up.', 'La voix arrive par morceaux.')],
            ],
          },
          ex: [
            ['Pardon, tu parles mais ton micro est coupé !', 'Sorry, you are speaking but your mic is muted!'],
            ['Est-ce que vous voyez bien ma présentation ?', 'Can you all see my presentation clearly?'],
            ['Le son saccade un peu, je coupe ma caméra deux minutes.', 'The audio is lagging a bit, I am turning off my camera for two minutes.'],
          ],
        },
      ),
      tip(
        b('France & Québec terms', 'Usages en France et au Québec'),
        b(
          'In France, colleagues say **le chat** or **la messagerie** during a call. In Québec, you will also hear **le clavardage** and **la rencontre en ligne**. Everywhere, turning off video to save bandwidth is **couper sa caméra**.',
          'En France, on dit couramment **le chat** ou **la messagerie**. Au Québec, on emploie aussi **le clavardage** et **la rencontre en ligne**. Partout, éteindre la vidéo pour améliorer le débit se dit **couper sa caméra**.',
        ),
      ),
      flash(
        b('Video-call toolkit', 'Boîte à outils visio'),
        [
          ['couper son micro', b('to mute your mic', 'désactiver le son de son micro')],
          ['partager son écran', b('to share your screen', 'montrer son écran en réunion')],
          ['ça coupe / ça saccade', b('it is breaking up / lagging', 'le son ou l’image passe mal')],
          ['Vous m’entendez ?', b('Can you hear me?', 'vérifier si le son fonctionne')],
          ['rejoindre la visio', b('to join the video call', 'entrer dans la réunion en ligne')],
        ],
      ),
      mc(
        P.best,
        [
          'Est-ce que vous voyez bien mon écran ?',
          'Vous regardez ma télévision ?',
          'Mon ordinateur marche dehors ?',
          'Tu écoutes mon écran maintenant ?',
        ],
        {
          fr: 'Vous venez de lancer le partage d’écran :',
          explain: b('Use voir + mon écran to check if participants can see what you shared.', 'On demande simplement : Est-ce que vous voyez bien mon écran ?'),
        },
      ),
      gap(
        P.complete,
        'Désolé, votre micro est ___, nous ne vous ___ pas du tout.',
        [['coupé'], ['entendons']],
        {
          choices: [
            ['coupé', 'partagé', 'ouvert'],
            ['entendons', 'voyons', 'lisons'],
          ],
          explain: b('When a microphone is muted (coupé), others cannot hear you (entendons).', 'Quand le micro est coupé, les collègues ne vous entendent pas.'),
        },
      ),
      pairs(
        P.match,
        [
          ['couper son micro', b('to mute your microphone', 'fermer le son')],
          ['activer la caméra', b('to turn on the camera', 'allumer la vidéo')],
          ['partager son écran', b('to share your screen', 'afficher ses documents')],
          ['le son saccade', b('the audio is choppy', 'la voix coupe souvent')],
          ['il y a de l’écho', b('there is an echo', 'le son se répète')],
        ],
      ),
      ord(
        P.order,
        'Pouvez-vous envoyer le lien dans le chat ?',
        {
          tr: 'Can you send the link in the chat?',
          extra: ['sur', 'parler'],
          explain: b('Polite inversion Pouvez-vous + infinitive + dans le chat.', 'Question polie : Pouvez-vous + infinitif + dans le chat.'),
        },
      ),
      dlg(
        b('Starting the Monday call', 'Début de réunion du lundi'),
        b('Claire opens the weekly video call and notices two small technical issues.', 'Claire lance la réunion hebdomadaire et règle deux petits soucis techniques.'),
        [['Claire', 'f'], ['Vous', 'm']],
        [
          [0, 'Bonjour ! Bienvenue dans la visio. Tu m’entends bien ce matin ?', 'Hello! Welcome to the call. Can you hear me okay this morning?'],
          [1, {
            options: [
              'Oui, très bien ! Par contre, il y a un petit écho de mon côté.',
              'Non, je suis au bureau de poste.',
              'Oui, ferme la fenêtre du salon.',
            ],
            explain: b('Mention an audio glitch clearly with il y a un petit écho.', 'Signalez un souci audio simplement : il y a un petit écho.'),
          }],
          [0, 'D’accord, je coupe un micro inutile. Tu veux partager ton écran pour le bilan ?', 'Okay, I am muting an extra mic. Do you want to share your screen for the review?'],
          [1, {
            options: [
              'Oui, je le partage tout de suite. Est-ce que vous voyez le tableau ?',
              'Non, je mange mon écran à midi.',
              'Oui, j’ai coupé la prise électrique.',
            ],
            explain: b('Use je le partage tout de suite and check visibility.', 'Annoncez le partage puis vérifiez que le document s’affiche bien.'),
          }],
          [0, 'Parfait, c’est très clair ! On peut commencer.', 'Perfect, it is super clear! We can start.'],
        ],
      ),
      sort(
        b('Sort into Starting smoothly or Reporting a glitch.', 'Classez chaque phrase : démarrer la réunion ou signaler un incident.'),
        [b('Starting smoothly', 'Démarrer la visio'), b('Reporting a glitch', 'Signaler un incident')],
        [
          ['Je partage mon écran maintenant.', 0],
          ['Ton image est figée.', 1],
          ['On vous entend très bien.', 0],
          ['Le son coupe un peu.', 1],
          ['Tu as oublié ton micro.', 1],
          ['Vous voyez les chiffres ?', 0],
        ],
      ),
    ],
    [
      b('Say « une visio » for a video meeting and « partager son écran » for screen sharing.', 'Dites « une visio » pour la visioconférence et « partager son écran » pour montrer un document.'),
      b('Signal glitches politely: « Ton micro est coupé », « Ça saccade », « Il y a de l’écho ».', 'Signalez les soucis avec tact : « Ton micro est coupé », « Ça saccade », « Il y a de l’écho ».'),
      b('Turning off video helps poor Wi-Fi: « Je coupe ma caméra pour améliorer la connexion. »', 'Couper la caméra aide en cas de connexion faible.'),
    ],
    [
      ['une visio', b('a video call', 'réunion en ligne')],
      ['couper son micro', b('to mute oneself', 'fermer le son')],
      ['partager son écran', b('to share one’s screen', 'montrer son affichage')],
      ['saccader', b('to stutter / lag', 'couper par à-coups')],
      ['une image figée', b('a frozen video frame', 'vidéo bloquée')],
    ],
  ),

  lesson(
    C,
    2,
    ['remote-team-chat-updates', 'messagerie-d-equipe-et-statuts'],
    b('Brisk & polite team chat updates', 'Messages rapides et polis sur la messagerie'),
    b('Write short, friendly messages on Slack or Teams to check availability and confirm tasks.', 'Écrire des messages courts et courtois sur la messagerie pour demander un créneau ou confirmer une tâche.'),
    [
      b('Open chat threads politely without sounding abrupt', 'Commencer un échange sur la messagerie sans paraître brusque'),
      b('Ask if a colleague is free for a quick call', 'Demander poliment si un collègue a deux minutes'),
      b('Confirm tasks and statuses clearly with short updates', 'Confirmer une tâche ou son statut en quelques mots précis'),
    ],
    13,
    [
      card(
        b('Short, warm team messages', 'Des messages courts mais chaleureux'),
        b(
          'Team chat moves fast, yet French speakers still value courtesy. Start your first message of the day with **Bonjour** or **Salut**, keep requests clear (**Tu as deux minutes pour un point rapide ?**), and close tasks with **Je m’en occupe** or **C’est fait, merci !**',
          'Sur la messagerie d’équipe, on va droit au but tout en restant aimable. Commencez toujours votre premier message du jour par **Bonjour** ou **Salut**, formulez une demande claire (**Tu as deux minutes pour un point rapide ?**) et confirmez avec **Je m’en occupe** ou **C’est fait, merci !**',
        ),
        {
          ex: [
            ['Bonjour Léa ! Tu as cinq minutes vers 11 h pour parler du dossier client ?', 'Hi Léa! Do you have five minutes around 11 to talk about the client file?'],
            ['Bien reçu, je m’en occupe juste après ma réunion.', 'Got it, I will take care of it right after my meeting.'],
            ['Je passe en mode « Ne pas déranger » pendant une heure pour finir le rapport.', 'I am switching to Do Not Disturb for an hour to finish the report.'],
          ],
        },
      ),
      trap(
        b('Avoid the bare « Bonjour » or blunt commands', 'Évitez le « Bonjour » seul ou les ordres secs'),
        b(
          'Sending just *« Bonjour »* and waiting for a reply slows everyone down—combine greeting + question in one message! Also avoid bare imperatives like *« Envoie le fichier »*; prefer **« Peux-tu m’envoyer le fichier ? »**',
          'Envoyer uniquement *« Bonjour »* sans poser sa question fait perdre du temps : regroupez salutation et demande dans le même message ! Évitez aussi l’impératif sec (*« Envoie le fichier »*) ; préférez **« Peux-tu m’envoyer le fichier ? »**',
        ),
      ),
      flash(
        b('Chat phrases', 'Formules de messagerie'),
        [
          ['Tu as deux minutes ?', b('Do you have two minutes?', 'demander un court échange')],
          ['Je m’en occupe.', b('I am on it / I will handle it.', 'prendre une tâche en charge')],
          ['C’est noté, merci !', b('Noted, thank you!', 'confirmer la réception')],
          ['Je suis en pause déjeuner.', b('I am on my lunch break.', 'statut de pause')],
          ['Ne pas déranger', b('Do Not Disturb', 'statut concentré')],
        ],
      ),
      doc(
        {
          look: 'sms',
          title: b('Canal #équipe-projet — 11:42', 'Canal #équipe-projet — 11 h 42'),
          text: 'Thomas : Salut à tous ! Je finis la présentation pour 12 h 15 et je pars déjeuner. Je serai de retour en ligne à 13 h 30. Bon appétit !',
        },
        b('When will Thomas be back online?', 'À quelle heure Thomas sera-t-il de nouveau disponible ?'),
        [
          b('At 1:30 p.m.', 'À 13 h 30'),
          b('At 12:15 p.m.', 'À 12 h 15'),
          b('At 11:42 a.m.', 'À 11 h 42'),
          b('Tomorrow morning', 'Demain matin'),
        ],
        {
          explain: b('Thomas says he finishes at 12:15 and returns online at 13 h 30.', 'Thomas termine à 12 h 15 et revient en ligne à 13 h 30.'),
        },
      ),
      mc(
        P.best,
        [
          'Salut Emma ! Tu peux m’envoyer le lien du document quand tu as une minute ?',
          'Le document. Vite.',
          'Salut.',
          'Donne le lien tout de suite sans parler.',
        ],
        {
          fr: 'Vous écrivez à une collègue proche sur Slack :',
          explain: b('Combine a friendly greeting with a polite question in a single message.', 'Associez une salutation amicale et une question polie dans un seul message.'),
        },
      ),
      gap(
        P.complete,
        'Bonjour Léa, je ___ un peu en retard pour le point de 10 h. Je ___ dans cinq minutes.',
        [['suis'], ['me connecte']],
        {
          choices: [
            ['suis', 'ai', 'fais'],
            ['me connecte', 'partage', 'coupe'],
          ],
          explain: b('Use être en retard and se connecter for joining online.', 'On dit être en retard puis je me connecte dans cinq minutes.'),
        },
      ),
      ord(
        P.order,
        'Je m’en occupe juste après la pause déjeuner.',
        {
          tr: 'I will take care of it right after the lunch break.',
          extra: ['avant', 'suis'],
          explain: b('Je m’en occupe = I will handle it.', 'Je m’en occupe indique que vous prenez la tâche en charge.'),
        },
      ),
      conj(
        'pouvoir',
        b('present tense', 'présent'),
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
          explain: b('Use peux / pouvez to ask colleagues politely on chat.', 'Pouvoir sert à formuler des demandes polies sur la messagerie.'),
        },
      ),
    ],
    [
      b('Put your greeting and question together in one clear chat message.', 'Mettez salutation et question dans le même message pour éviter les allers-retours.'),
      b('Use « Je m’en occupe » to claim a task and « C’est noté » to acknowledge.', 'Utilisez « Je m’en occupe » pour prendre en charge une action et « C’est noté » pour confirmer.'),
      b('Announce focus time or lunch breaks briefly so teammates know when you return.', 'Indiquez vos pauses ou plages de concentration pour prévenir l’équipe.'),
    ],
    [
      ['la messagerie', b('team chat / messaging app', 'outil de discussion pro')],
      ['un point rapide', b('a quick catch-up', 'courte discussion')],
      ['je m’en occupe', b('I am on it', 'je prends la tâche')],
      ['de retour en ligne', b('back online', 'disponible à nouveau')],
      ['bon appétit', b('enjoy your meal', 'formule avant le déjeuner')],
    ],
  ),

  lesson(
    C,
    3,
    ['remote-hybrid-schedules', 'teletravail-et-organisation-hybride'],
    b('Hybrid schedules & wrapping up', 'Jours en télétravail et fin de journée'),
    b('Share your remote days, protect focus time, and sign off cleanly at the end of the day.', 'Annoncer ses jours de télétravail, protéger son emploi du temps et bien conclure sa journée.'),
    [
      b('State which days you work from home or at the office', 'Indiquer vos jours en télétravail et en présentiel'),
      b('Communicate availability and calendar blocks politely', 'Annoncer vos disponibilités et plages de concentration'),
      b('Sign off warmly at the end of a remote workday', 'Saluer votre équipe au moment de déconnecter'),
    ],
    13,
    [
      card(
        b('Balancing remote and office days', 'Organiser la semaine hybride'),
        b(
          'In hybrid companies, you alternate between **en télétravail** (from home) and **en présentiel** / **au bureau** (on-site). To stay aligned, share your week early: **Cette semaine, je suis au bureau mardi et jeudi, et en télétravail les autres jours.**',
          'En mode hybride, on alterne **en télétravail** et **en présentiel** (**au bureau**). Pour bien s’organiser, précisez vos jours : **Cette semaine, je suis au bureau mardi et jeudi, et en télétravail les autres jours.**',
        ),
        {
          ex: [
            ['Je suis en télétravail vendredi, mais je reste joignable sur la messagerie.', 'I am working remotely on Friday, but I remain reachable on chat.'],
            ['J’ai bloqué un créneau dans mon agenda pour avancer sur le dossier.', 'I blocked a slot in my calendar to make progress on the file.'],
            ['Je déconnecte pour aujourd’hui, bonne fin de journée à tous !', 'I am logging off for today, have a great rest of the day everyone!'],
          ],
        },
      ),
      culture(
        b('The right to disconnect', 'Le droit à la déconnexion'),
        b(
          'France legally recognises **le droit à la déconnexion**: outside working hours, colleagues are not expected to answer chat messages or emails. A quick **Bonne soirée !** or **Bon week-end !** when logging off keeps remote teamwork warm and respectful.',
          'En France, **le droit à la déconnexion** protège le temps hors travail : on n’attend pas de réponse le soir ou le week-end. Un simple **Bonne soirée !** ou **Bon week-end !** avant de quitter l’outil maintient un climat serein.',
        ),
      ),
      flash(
        b('Hybrid week words', 'Mots du travail hybride'),
        [
          ['en présentiel', b('on-site / in person', 'présent dans les locaux')],
          ['être joignable', b('to be reachable', 'pouvoir être contacté')],
          ['bloquer un créneau', b('to block a time slot', 'réserver une plage horaire')],
          ['déconnecter', b('to log off', 'terminer sa journée en ligne')],
          ['bonne fin de journée', b('have a great rest of your day', 'salutation de fin de journée')],
        ],
      ),
      mc(
        P.best,
        [
          'Je suis en télétravail jeudi, mais je reste joignable par téléphone et sur le chat.',
          'Je dors jeudi, ne parlez pas.',
          'Je travaille en télévision jeudi.',
          'Je reste absent tout l’année.',
        ],
        {
          fr: 'Vous informez l’équipe de votre organisation pour jeudi :',
          explain: b('Use en télétravail for remote work and rester joignable to reassure colleagues.', 'On emploie en télétravail et rester joignable pour préciser comment vous contacter.'),
        },
      ),
      pairs(
        P.match,
        [
          ['en télétravail', b('working from home', 'à distance')],
          ['en présentiel', b('at the office / in person', 'sur place')],
          ['bloquer un créneau', b('to block a calendar slot', 'réserver du temps')],
          ['être joignable', b('to be reachable', 'disponible par appel ou message')],
          ['le droit à la déconnexion', b('the right to disconnect', 'repos hors horaires')],
        ],
      ),
      gap(
        P.complete,
        'Demain, je travaille en ___ au bureau, et vendredi je suis en ___.',
        [['présentiel'], ['télétravail']],
        {
          choices: [
            ['présentiel', 'visio', 'retard'],
            ['télétravail', 'congé', 'pause'],
          ],
          explain: b('At the office = en présentiel; working remotely = en télétravail.', 'Au bureau se dit en présentiel ; depuis chez soi, en télétravail.'),
        },
      ),
      ord(
        P.order,
        'Je reste joignable par téléphone jusqu’à dix-huit heures.',
        {
          tr: 'I remain reachable by phone until 6 p.m.',
          extra: ['depuis', 'connecté'],
          explain: b('jusqu’à + hour marks when your availability ends.', 'jusqu’à indique la fin de votre disponibilité.'),
        },
      ),
      dlg(
        b('Wrapping up on Friday', 'Fin de journée le vendredi'),
        b('At 17:30 on Friday, Marc checks in with you before logging off.', 'Vendredi à 17 h 30, Marc fait un dernier point avant de déconnecter.'),
        [['Marc', 'm'], ['Vous', 'f']],
        [
          [0, 'Salut ! Tu as réussi à envoyer les notes de la réunion de ce matin ?', 'Hi! Did you manage to send the notes from this morning’s meeting?'],
          [1, {
            options: [
              'Oui, c’est fait ! Je viens de les partager dans le canal de l’équipe.',
              'Non, je suis en présentiel sur le téléphone.',
              'Oui, mon micro saccade beaucoup.',
            ],
            explain: b('Confirm completion clearly with c’est fait and say where it was shared.', 'Confirmez avec c’est fait et précisez où se trouve le document.'),
          }],
          [0, 'Super, merci beaucoup ! Tu es au bureau lundi ?', 'Great, thanks a lot! Are you in the office on Monday?'],
          [1, {
            options: [
              'Oui, je serai en présentiel lundi et mardi. Bon week-end, Marc !',
              'Non, je ferme la porte à clef.',
              'Oui, j’ai bloqué la caméra.',
            ],
            explain: b('Use en présentiel for office days and wish a good weekend.', 'Annoncez votre présence avec en présentiel et terminez par Bon week-end !'),
          }],
        ],
      ),
      write(
        b('Post your end-of-day chat update', 'Rédigez votre message de fin de journée'),
        b('Write a short message (25–50 words) in the team channel: say what task you finished today, state when you are working remotely or on-site tomorrow, and wish everyone a good evening.', 'Écrivez un court message (25–50 mots) dans le canal d’équipe : dites quelle tâche vous avez terminée aujourd’hui, précisez si vous êtes en télétravail ou au bureau demain, et souhaitez une bonne soirée.'),
        25,
        50,
        [
          b('Mention one completed task clearly', 'Indiquer clairement une tâche terminée'),
          b('State tomorrow’s remote or on-site status', 'Préciser votre présence demain (télétravail ou présentiel)'),
          b('Close warmly with a sign-off', 'Terminer par une formule chaleureuse'),
        ],
        'Bonjour à tous ! J’ai terminé la présentation client et je l’ai mise dans le dossier partagé. Demain, je serai en télétravail toute la journée, mais je reste joignable sur la messagerie. Je déconnecte maintenant, bonne soirée à toute l’équipe !',
        { phrases: ['J’ai terminé…', 'Demain, je serai en télétravail…', 'je reste joignable…', 'Bonne soirée à tous !'] },
      ),
    ],
    [
      b('Contrast « en télétravail » (remote) with « en présentiel » (in the office).', 'Distinguez « en télétravail » (à distance) et « en présentiel » (sur place).'),
      b('State your reachable hours clearly: « Je reste joignable jusqu’à 18 heures. »', 'Précisez vos horaires de disponibilité avec « jusqu’à… ».'),
      b('Always log off politely with « Bonne fin de journée » or « Bon week-end ».', 'Saluez toujours l’équipe avant de déconnecter.'),
    ],
    [
      ['en télétravail', b('working remotely', 'à distance')],
      ['en présentiel', b('on-site / in person', 'au bureau')],
      ['être joignable', b('to be reachable', 'joignable par téléphone ou message')],
      ['déconnecter', b('to log off', 'quitter la session de travail')],
      ['le droit à la déconnexion', b('right to disconnect', 'droit au repos hors horaires')],
    ],
  ),
];

export default lessons;
