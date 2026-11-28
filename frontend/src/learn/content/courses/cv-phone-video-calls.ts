import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Answering an unknown number, dealing with choppy reception on a train, joining a video meeting with your mic muted, or leaving a clear voicemail can feel stressful in another language. This A2 course gives you crisp, everyday French for phone and video calls.',
    'Répondre à un appel inconnu, gérer une mauvaise réception dans le train, couper ou activer son micro en visio et laisser un message vocal clair demandent des réflexes précis. Ce cours A2 vous rend à l’aise au téléphone comme en visioconférence.',
  ),
  outcomes: [
    b('Open a phone or video call naturally and ask for the right person', 'Commencer un appel ou une visio naturellement et demander son interlocuteur'),
    b('Handle poor reception, echoes, or muted microphones calmly', 'Gérer une mauvaise ligne, un écho ou un micro coupé sans paniquer'),
    b('Confirm or reschedule a time slot and read French phone numbers clearly', 'Confirmer ou déplacer un créneau et dicter un numéro en paires'),
    b('Leave a structured, crisp voicemail that gets a quick callback', 'Laisser un message vocal clair et efficace'),
  ],
};

const C = 'cv-phone-video-calls';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['starting-a-call-and-bad-reception', 'ouvrir-un-appel-et-mauvaise-ligne'],
    b('Starting a call & handling bad reception', 'Ouvrir un appel et gérer une mauvaise ligne'),
    b('Answer the phone naturally, introduce yourself, and manage bad reception or muted video mics.', 'Répondre au téléphone, se présenter et gérer une coupure ou un micro coupé en visio.'),
    [
      b('Open phone calls with Allô ? C’est… à l’appareil', 'Ouvrir un appel avec Allô ? C’est… à l’appareil'),
      b('Conjugate entendre in the present tense for audio checks', 'Conjuguer entendre au présent pour vérifier le son'),
      b('Handle bad reception, echoes, and frozen screens politely', 'Signaler une coupure, un écho ou une image figée poliment'),
    ],
    13,
    [
      card(
        b('Phone openings & sound checks', 'Début d’appel et problèmes de son'),
        b(
          'Answer a personal call with **Allô ?** or a formal call with **Bonjour, Samira à l’appareil** (Samira speaking). When calling, say **Bonjour, c’est Paul. Est-ce que je peux parler à… ?** If reception breaks up or in a video call (**en visio**), say **Ça coupe !**, **Je vous entends mal**, or **Votre micro est coupé !**',
          'Répondez à un appel personnel par **Allô ?** ou plus formellement par **Bonjour, Samira à l’appareil**. Quand vous appelez, dites **Bonjour, c’est Paul. Est-ce que je peux parler à… ?** En cas de souci de réseau ou **en visio**, dites **Ça coupe !**, **Je vous entends mal** ou **Votre micro est coupé !**',
        ),
        {
          table: {
            head: [b('Phrase', 'Expression'), b('Meaning', 'Sens')],
            rows: [
              ['C’est … à l’appareil.', b('This is … speaking.', 'pour se présenter au téléphone')],
              ['Je vous entends très bien.', b('I hear you loud and clear.', 'confirmer que le son passe')],
              ['Ça coupe / La ligne est mauvaise.', b('It is breaking up / Bad line.', 'signaler une mauvaise connexion')],
              ['Votre micro est coupé !', b('You are on mute!', 'en visioconférence')],
              ['L’image est figée.', b('Your video is frozen.', 'la caméra ne bouge plus')],
            ],
          },
          ex: [
            ['Allô ? Excusez-moi, ça coupe beaucoup, je vais vous rappeler dans une minute.', 'Hello? Excuse me, it is breaking up a lot, I will call you back in a minute.'],
            ['Pardon, j’avais oublié d’allumer mon micro ! Vous m’entendez maintenant ?', 'Sorry, I forgot to turn on my mic! Can you hear me now?'],
          ],
        },
      ),
      culture(
        b('« Allô ? » & « à l’appareil »', '« Allô ? » et « à l’appareil »'),
        b(
          'In French, **Allô ?** is used **only on the phone** (or when testing a mic at the start of a video call)—never when greeting someone in person! Saying **à l’appareil** (*speaking / on the line*) sounds polite for doctors, offices, or deliveries.',
          'En français, on dit **Allô ?** **uniquement au téléphone** (ou pour tester le son en visio), jamais en face à face ! L’expression **à l’appareil** est très courante et polie avec un cabinet, une administration ou un livreur.',
        ),
      ),
      flash(
        b('Phone & video call basics', 'Téléphone et visio'),
        [
          ['Allô ?', b('Hello? (phone only)', 'uniquement pour un appel')],
          ['à l’appareil', b('speaking / on the line', 'qui répond au téléphone')],
          ['ça coupe', b('it is breaking up', 'le son s’interrompt')],
          ['couper le micro', b('to mute the microphone', 'désactiver son micro en visio')],
          ['raccrocher / rappeler', b('to hang up / to call back', 'terminer l’appel / appeler à nouveau')],
        ],
      ),
      conj(
        'entendre',
        b('present tense', 'présent'),
        [
          ['j’', 'entends'],
          ['tu', 'entends'],
          ['il / elle', 'entend'],
          ['nous', 'entendons'],
          ['vous', 'entendez'],
          ['ils / elles', 'entendent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -re verb: silent endings -s, -s, nothing (-d), and -ent (entendent).', 'Verbe régulier en -re : terminaisons -s, -s, rien (-d) et -ent (entendent).'),
        },
      ),
      mc(
        P.best,
        [
          'Pardon, je ne vous entends pas : votre micro est coupé !',
          'Pardon, votre téléphone est à l’appareil !',
          'Allô ! Vous coupez la porte ?',
          'Je vous écoute dans la boîte vocale !',
        ],
        {
          fr: 'En visioconférence, votre collègue parle mais aucun son ne sort :',
          explain: b('Votre micro est coupé ! politely tells someone they are muted.', 'Votre micro est coupé ! prévient poliment que le micro est désactivé.'),
        },
      ),
      gap(
        P.complete,
        'Allô ? Excusez-moi, je vous ___ très mal, ça ___ beaucoup dans le train !',
        [['entends'], ['coupe']],
        {
          choices: [
            ['entends', 'parle', 'rappelle'],
            ['coupe', 'fige', 'appelle'],
          ],
          explain: b('je vous entends mal = I can barely hear you; ça coupe = the signal is breaking up.', 'je vous entends mal = son faible ou haché ; ça coupe = la ligne s’interrompt.'),
        },
      ),
      pairs(
        P.match,
        [
          ['C’est Nadia à l’appareil.', b('This is Nadia speaking.', 'se présenter au téléphone')],
          ['L’image est figée.', b('The video is frozen.', 'souci vidéo en visio')],
          ['Je vous rappelle.', b('I will call you back.', 'rappeler juste après')],
          ['Ne quittez pas.', b('Hold on / stay on the line.', 'patienter sans raccrocher')],
        ],
      ),
      ord(
        P.order,
        'Excusez-moi, est-ce que vous m’entendez bien maintenant ?',
        {
          tr: b('Excuse me, can you hear me well now?', 'Excusez-moi, est-ce que vous m’entendez bien maintenant ?'),
          extra: ['coupe'],
          explain: b('Excusez-moi, + est-ce que vous m’entendez bien + maintenant ?', 'Excusez-moi, + est-ce que vous m’entendez bien + maintenant ?'),
        },
      ),
      dlg(
        b('Starting a video call', 'Lancer une visioconférence'),
        b('You join a quick video call with a tutor whose mic is muted at first.', 'Vous rejoignez un appel vidéo avec un tuteur dont le micro est d’abord coupé.'),
        [['Vous', 'f'], ['Tuteur', 'm']],
        [
          [0, {
            options: [
              'Bonjour ! Je vous vois très bien, mais je ne vous entends pas : votre micro est coupé !',
              'Allô ! Vous êtes coupé au téléphone ?',
              'Bonjour ! Vous me voyez figé sur la ligne ?',
            ],
            explain: b('Saying you see them fine but their mic is muted is clear and helpful.', 'Indiquer qu’on voit bien l’image mais que le micro est coupé est clair et utile.'),
          }],
          [1, 'Oh pardon ! Voilà, je l’ai activé ! Est-ce que ça va mieux maintenant ?', b('Oh sorry! There, I turned it on! Is it better now?', 'Oh pardon ! Voilà, je l’ai activé ! C’est mieux maintenant ?')],
          [0, {
            options: [
              'Oui, parfait, je vous entends très bien ! On peut commencer !',
              'Oui, ça coupe beaucoup, donc tout est parfait !',
              'Non, je raccroche votre micro maintenant.',
            ],
            explain: b('Confirm audio clearly with Je vous entends très bien !', 'Confirmez clairement le son avec Je vous entends très bien !'),
          }],
          [1, 'Super ! Merci de me l’avoir dit !', b('Great! Thanks for letting me know!', 'Super ! Merci de me l’avoir dit !')],
        ],
      ),
    ],
    [
      b('Say Allô ? only on calls, and C’est [Name] à l’appareil to introduce yourself.', 'Utilisez Allô ? uniquement au téléphone et C’est [Nom] à l’appareil pour vous présenter.'),
      b('Report call issues cleanly: Je vous entends mal, Ça coupe, Votre micro est coupé.', 'Signalez les soucis : Je vous entends mal, Ça coupe, Votre micro est coupé.'),
      b('entendre: j’entends, nous entendons, ils entendent.', 'entendre : j’entends, nous entendons, ils entendent.'),
    ],
    [
      ['à l’appareil', b('speaking (on the phone)', 'présent au téléphone')],
      ['entendre', b('to hear', 'percevoir un son')],
      ['ça coupe', b('it is cutting out', 'mauvaise réception')],
      ['le micro', b('the microphone', 'micro pour parler en visio')],
      ['figé(e)', b('frozen (video)', 'image bloquée')],
    ],
  ),

  lesson(
    C,
    2,
    ['confirming-a-time-slot-on-calls', 'confirmer-un-creneau-au-telephone'],
    b('Confirming a slot & phone numbers', 'Confirmer un créneau et dicter un numéro'),
    b('Agree on a date and time on the phone, send a video link, and give a French phone number in pairs.', 'Fixer ou confirmer un rendez-vous au téléphone, envoyer un lien visio et dicter un numéro par deux.'),
    [
      b('Propose, confirm, or move a time slot politely', 'Proposer, confirmer ou déplacer un créneau horaire poliment'),
      b('Read French phone numbers clearly in two-digit pairs', 'Lire un numéro de téléphone français par groupes de deux chiffres'),
      b('Sort call phrases into scheduling vs sound troubleshooting', 'Distinguer phrases d’agenda et dépannage technique'),
    ],
    13,
    [
      card(
        b('Confirming slots & video links', 'Confirmer un créneau et envoyer un lien'),
        b(
          'To arrange a call or meeting: **Je vous appelle pour confirmer notre rendez-vous de jeudi.** Ask availability: **Est-ce que mardi à quinze heures vous convient ?** / **Ça vous va ?** Confirm warmly: **Oui, ça marche très bien !** For video calls, add: **Je vous envoie le lien de la visio par e-mail.**',
          'Pour fixer ou confirmer un rendez-vous : **Je vous appelle pour confirmer notre rendez-vous de jeudi.** Demandez : **Est-ce que mardi à quinze heures vous convient ?** / **Ça vous va ?** Confirmez : **Oui, ça marche très bien !** Pour une visio : **Je vous envoie le lien de la visio par e-mail.**',
        ),
        {
          ex: [
            ['Est-ce que vendredi matin à dix heures trente vous convient ?', 'Does Friday morning at ten thirty suit you?'],
            ['Parfait, je note ce créneau et je vous envoie le lien tout de suite.', 'Perfect, I am noting down this slot and sending you the link right away.'],
          ],
        },
      ),
      tip(
        b('French phone numbers go in pairs!', 'Les numéros de téléphone en paires !'),
        b(
          'In France, 10-digit phone numbers are spoken as **five two-digit pairs**, never digit by digit! For example, `06 14 28 35 19` is read: **zéro six, quatorze, vingt-huit, trente-cinq, dix-neuf**. Saying each digit separately confuses French listeners.',
          'En France, un numéro à 10 chiffres se dit par **groupes de deux chiffres** ! Par exemple, `06 14 28 35 19` se lit : **zéro six, quatorze, vingt-huit, trente-cinq, dix-neuf**.',
        ),
      ),
      flash(
        b('Scheduling & call details', 'Rendez-vous et coordonnées'),
        [
          ['un créneau', b('a time slot', 'plage horaire libre')],
          ['Ça vous convient ?', b('Does that suit you?', 'est-ce que l’heure vous va ?')],
          ['Ça marche !', b('That works! / Sounds good!', 'accord familier et poli')],
          ['décaler un rendez-vous', b('to move / reschedule a meeting', 'changer l’heure ou le jour')],
          ['le lien de la réunion', b('the meeting link', 'adresse URL pour la visio')],
        ],
      ),
      mc(
        P.best,
        [
          'zéro six, douze, quarante-cinq, trente-huit, vingt-deux',
          'zéro, six, un, deux, quatre, cinq, trois, huit, deux, deux',
          'six cents douze, quatre cent cinquante-trois, huit cent vingt-deux',
          'zéro six cents douze quarante-cinq',
        ],
        {
          fr: 'Comment lit-on naturellement le numéro 06 12 45 38 22 en français ?',
          explain: b('Read French phone numbers in pairs of two digits: zéro six, douze, quarante-cinq, trente-huit, vingt-deux.', 'On lit les numéros français par paires : zéro six, douze, quarante-cinq, trente-huit, vingt-deux.'),
        },
      ),
      sort(
        b('Sort into Scheduling a slot or Technical / audio issue.', 'Classez : fixer un créneau ou problème technique.'),
        [b('Scheduling', 'Agenda et créneau'), b('Technical issue', 'Problème technique')],
        [
          ['Jeudi à quatorze heures, ça vous va ?', 0],
          ['On peut décaler notre appel à demain ?', 0],
          ['Je vous envoie le lien de la visio.', 0],
          ['Votre micro est coupé.', 1],
          ['Il y a de l’écho sur la ligne.', 1],
          ['L’image est complètement figée.', 1],
        ],
      ),
      gap(
        P.complete,
        'Est-ce que mercredi à seize heures vous ___ ? Sinon, on peut ___ le rendez-vous à jeudi matin.',
        [['convient'], ['décaler']],
        {
          choices: [
            ['convient', 'coupe', 'rappelle'],
            ['décaler', 'figurer', 'raccrocher'],
          ],
          explain: b('vous convient = suits you; décaler = to reschedule / move to another time.', 'vous convient = vous arrange ; décaler = déplacer à un autre moment.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Ça vous va ?', b('Does that work for you?', 'formule simple pour valider')],
          ['décaler un appel', b('to reschedule a call', 'changer la date ou l’heure')],
          ['confirmer', b('to confirm', 'valider définitivement')],
          ['noter le créneau', b('to write down the slot', 'inscrire dans son agenda')],
        ],
      ),
      dlg(
        b('Moving a call to Friday', 'Décaler un appel à vendredi'),
        b('You call a dental clinic to confirm or shift an appointment slot.', 'Vous appelez un cabinet pour déplacer un créneau de rendez-vous.'),
        [['Secrétaire', 'f2'], ['Vous', 'm']],
        [
          [0, 'Cabinet dentaire, bonjour !', b('Dental clinic, hello!', 'Cabinet dentaire, bonjour !')],
          [1, {
            options: [
              'Bonjour madame ! Je vous appelle pour décaler mon rendez-vous de demain matin, si possible.',
              'Allô ! J’ai coupé votre rendez-vous de demain dans le micro.',
              'Bonjour ! Vous êtes figée demain à quelle heure ?',
            ],
            explain: b('Je vous appelle pour décaler… clearly and politely states the reason for calling.', 'Je vous appelle pour décaler… explique calmement l’objet de l’appel.'),
          }],
          [0, 'Bien sûr. Est-ce que vendredi à onze heures trente vous convient ?', b('Of course. Does Friday at eleven thirty suit you?', 'Bien sûr. Est-ce que vendredi à 11 h 30 vous convient ?')],
          [1, {
            options: [
              'Oui, parfait, ça me convient très bien ! Je note vendredi onze heures trente.',
              'Non, vendredi est déjà décalé sur mon téléphone.',
              'Oui, je vous envoie le numéro par paires.',
            ],
            explain: b('Confirm clearly with Oui, ça me convient très bien ! and repeat the slot.', 'Confirmez clairement avec Oui, ça me convient très bien ! en répétant le créneau.'),
          }],
        ],
      ),
      ord(
        P.order,
        'Est-ce que mardi matin vous convient pour notre appel ?',
        {
          tr: b('Does Tuesday morning suit you for our call?', 'Est-ce que mardi matin vous convient pour notre appel ?'),
          extra: ['coupe'],
          explain: b('Est-ce que + mardi matin + vous convient + pour notre appel ?', 'Est-ce que + mardi matin + vous convient + pour notre appel ?'),
        },
      ),
    ],
    [
      b('Propose or confirm slots with Ça vous convient ? / Ça vous va ? / On peut décaler… ?', 'Proposez ou confirmez avec Ça vous convient ? / Ça vous va ? / On peut décaler… ?'),
      b('Read French 10-digit phone numbers in pairs (06 14 → zéro six, quatorze).', 'Lisez les numéros français par paires (06 14 → zéro six, quatorze).'),
      b('Repeat the confirmed day and time before hanging up.', 'Répétez le jour et l’heure confirmés avant de raccrocher.'),
    ],
    [
      ['convenir', b('to suit / be convenient', 'aller bien à quelqu’un')],
      ['décaler', b('to shift / reschedule', 'reporter ou avancer')],
      ['confirmer', b('to confirm', 'valider un rendez-vous')],
      ['le lien', b('the link', 'lien d’accès à la visio')],
      ['Ça marche !', b('Sounds good!', 'd’accord')],
    ],
  ),

  lesson(
    C,
    3,
    ['leaving-a-crisp-voicemail', 'laisser-un-message-vocal-clair'],
    b('Leaving a crisp voicemail', 'Laisser un message vocal clair'),
    b('Leave a structured, concise voicemail with your name, reason, and callback number.', 'Laisser un message vocal structuré et précis avec votre nom, votre motif et votre numéro.'),
    [
      b('Follow the 4-part structure of an effective French voicemail', 'Suivre les 4 étapes d’un message vocal efficace'),
      b('Distinguish appeler (call), rappeler (call back), and laisser un message', 'Distinguer appeler, rappeler et laisser un message'),
      b('Write and speak a natural 30–60 word voicemail script', 'Rédiger un message vocal clair de 30 à 60 mots'),
    ],
    13,
    [
      card(
        b('The 4-step French voicemail formula', 'Les 4 étapes d’un bon message vocal'),
        b(
          'When you reach **la messagerie vocale**, speak slowly and follow four clear steps: 1) **Greeting & name**: *Bonjour, c’est Alex Martin.* 2) **Reason**: *Je vous appelle au sujet de…* 3) **Action / callback**: *Vous pouvez me rappeler au 06…* 4) **Polite close**: *Merci beaucoup, bonne journée !*',
          'Quand vous tombez sur **la messagerie vocale**, parlez calmement en quatre étapes : 1) **Salutation et nom** : *Bonjour, c’est Alex Martin.* 2) **Motif** : *Je vous appelle au sujet de…* 3) **Rappel** : *Vous pouvez me rappeler au 06…* 4) **Fin polie** : *Merci beaucoup, bonne journée !*',
        ),
        {
          ex: [
            ['Bonjour, c’est Clara. Je vous appelle pour confirmer notre rendez-vous de demain.', 'Hello, this is Clara. I am calling to confirm our appointment tomorrow.'],
            ['N’hésitez pas à me rappeler au zéro six, vingt-quatre, dix, trente-deux, zéro cinq.', 'Feel free to call me back at 06 24 10 32 05.'],
          ],
        },
      ),
      trap(
        b('Appeler vs rappeler, and au sujet de', 'Appeler ou rappeler ?'),
        b(
          '**Appeler** = to call. **Rappeler** = to call back (return a call) or remind! Say **« Pouvez-vous me rappeler ? »** (*Can you call me back?*), and introduce your topic smoothly with **au sujet de** (*regarding / about*).',
          '**Appeler** = téléphoner. **Rappeler** = téléphoner en retour ! Dites **« Pouvez-vous me rappeler ? »**, et annoncez l’objet de l’appel avec **au sujet de**.',
        ),
      ),
      flash(
        b('Voicemail phrases', 'Phrases de messagerie'),
        [
          ['la messagerie vocale', b('voicemail', 'répondeur téléphonique')],
          ['laisser un message', b('to leave a message', 'enregistrer un message vocal')],
          ['au sujet de…', b('regarding / about…', 'à propos de…')],
          ['rappeler quelqu’un', b('to call someone back', 'répondre à un appel manqué')],
          ['joignable jusqu’à…', b('reachable until…', 'disponible par téléphone jusqu’à…')],
        ],
      ),
      mc(
        P.best,
        [
          'Bonjour, c’est Thomas. Je vous appelle au sujet de la visite de l’appartement. Vous pouvez me rappeler au 06 18 42 15 09. Merci !',
          'Allô ? Vous êtes là ? Bon, salut !',
          'Je laisse mon téléphone sur votre répondeur au sujet de demain.',
          'Rappelez-moi au sujet de mon prénom, au revoir !',
        ],
        {
          fr: 'Vous tombez sur le répondeur d’une agence immobilière :',
          explain: b('Name + reason (au sujet de) + callback number + Merci is clear and complete.', 'Nom + motif (au sujet de) + numéro de rappel + Merci est clair et complet.'),
        },
      ),
      gap(
        P.complete,
        'Bonjour, je vous ___ au sujet de votre annonce. Je suis ___ jusqu’à dix-huit heures si vous souhaitez me rappeler.',
        [['appelle'], ['joignable']],
        {
          choices: [
            ['appelle', 'rappelle', 'laisse'],
            ['joignable', 'figé', 'coupé'],
          ],
          explain: b('je vous appelle au sujet de… = I am calling regarding…; je suis joignable = I am reachable.', 'je vous appelle au sujet de… = motif ; je suis joignable = disponible pour répondre.'),
        },
      ),
      pairs(
        P.match,
        [
          ['la messagerie vocale', b('voicemail', 'boîte vocale après les sonneries')],
          ['au sujet de', b('regarding / about', 'pour préciser le thème')],
          ['joignable', b('reachable', 'qu’on peut joindre par téléphone')],
          ['me rappeler', b('to call me back', 'me téléphoner en retour')],
        ],
      ),
      dlg(
        b('Following up after a missed call', 'Rappeler après un appel manqué'),
        b('You return a call from a language school receptionist.', 'Vous rappelez la réception d’une école de langue après un message vocal.'),
        [['Réception', 'f'], ['Vous', 'm']],
        [
          [0, 'École Horizon, bonjour !', b('Horizon School, hello!', 'École Horizon, bonjour !')],
          [1, {
            options: [
              'Bonjour madame ! C’est Karim, je vous rappelle suite à votre message vocal de ce matin.',
              'Bonjour madame ! Je vous laisse un créneau sur le répondeur.',
              'Allô ! Vous coupez le numéro au sujet de quoi ?',
            ],
            explain: b('Je vous rappelle suite à votre message vocal politely explains why you are calling back.', 'Je vous rappelle suite à votre message vocal explique très bien votre appel.'),
          }],
          [0, 'Ah oui, bonjour Karim ! C’était juste pour confirmer votre horaire de mardi.', b('Oh yes, hello Karim! It was just to confirm your Tuesday time slot.', 'Ah oui, bonjour Karim ! C’était pour confirmer votre horaire de mardi.')],
          [1, {
            options: [
              'Parfait ! Mardi à dix heures, c’est confirmé pour moi. Merci beaucoup !',
              'Très bien, je suis joignable dans la messagerie vocale.',
              'Désolé, je laisse la visio sans micro mardi.',
            ],
            explain: b('Confirming the time slot directly and thanking them finishes the call cleanly.', 'Confirmer l’heure directement et remercier clôt l’appel efficacement.'),
          }],
        ],
      ),
      ord(
        P.order,
        'Vous pouvez me rappeler quand vous avez un moment ?',
        {
          tr: b('Can you call me back when you have a moment?', 'Pouvez-vous me rappeler quand vous avez un moment ?'),
          extra: ['sujet'],
          explain: b('Vous pouvez me rappeler + quand vous avez un moment ?', 'Vous pouvez me rappeler + quand vous avez un moment ?'),
        },
      ),
      write(
        b('Write a crisp voicemail script', 'Rédiger un message vocal clair'),
        b('You missed your tutor’s call and hit voicemail. Write a crisp 30–60 word voicemail giving your name, saying why you are calling (confirming or moving Friday’s lesson), sharing when you are reachable, and leaving a polite callback close.', 'Vous tombez sur le répondeur de votre professeur. Écrivez un message vocal clair (30–60 mots) en donnant votre prénom, le motif de l’appel (confirmer ou déplacer le cours de vendredi), vos horaires pour être joint, et une formule polie.'),
        30,
        60,
        [
          b('Greeting and your name clearly stated', 'Salutation et prénom indiqués'),
          b('Reason introduced clearly (au sujet de / pour)', 'Motif de l’appel précis'),
          b('Callback availability and polite closing', 'Disponibilité de rappel et fin polie'),
        ],
        'Bonjour Julie, c’est David à l’appareil. Je vous appelle au sujet de notre cours de vendredi matin : tout est confirmé pour dix heures ! Si vous avez besoin de me joindre, je suis disponible jusqu’à dix-neuf heures au 06 14 28 35 19. Merci et bonne journée !',
        { phrases: ['à l’appareil', 'au sujet de', 'bonne journée'] },
      ),
    ],
    [
      b('Structure voicemails in 4 steps: Greeting + Name, Reason (au sujet de…), Callback number/time, Close.', 'Structurez vos messages : Nom, Motif (au sujet de…), Numéro/horaire de rappel, Fin polie.'),
      b('appeler = to call; rappeler = to call back.', 'appeler = téléphoner ; rappeler = téléphoner en retour.'),
      b('Use je suis joignable jusqu’à… to show when you can answer.', 'Dites je suis joignable jusqu’à… pour indiquer vos disponibilités.'),
    ],
    [
      ['la messagerie vocale', b('voicemail', 'boîte vocale')],
      ['rappeler', b('to call back', 'téléphoner en retour')],
      ['au sujet de', b('about / regarding', 'à propos de')],
      ['joignable', b('reachable', 'qu’on peut contacter')],
      ['laisser un message', b('to leave a message', 'enregistrer un message')],
    ],
  ),
];

export default lessons;
