import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Handle everyday phone and internet moments in French with confidence. Ask for the Wi-Fi password, find a power socket for your charger, mute notifications, send voice notes, and manage apps effortlessly.',
    'Gérez vos appareils et vos applis en français sans difficulté. Demandez le mot de passe du Wi-Fi, trouvez une prise pour votre chargeur, passez en mode silencieux et envoyez des messages vocaux.',
  ),
  outcomes: [
    b('Ask politely for the Wi-Fi network name (le réseau) and password (le mot de passe)', 'Demander poliment le nom du réseau et le mot de passe du Wi-Fi'),
    b('Say your battery is low/dead, borrow a charger, and plug in at a wall socket', 'Dire que la batterie est faible, emprunter un chargeur et brancher sur une prise'),
    b('Answer, hang up, mute calls, and switch to airplane mode', 'Décrocher, raccrocher, couper la sonnerie et activer le mode avion'),
    b('Send voice notes (un vocal), download apps, and share links naturally', 'Envoyer un message vocal, télécharger une appli et partager un lien'),
  ],
};

const C = 'bg-phone-wifi-apps';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['wifi-code-and-charging', 'code-wifi-et-batterie'],
    b('Wi-Fi passwords & charging up', 'Code Wi-Fi et batterie'),
    b('Ask for the Wi-Fi code in a café or hotel and get your phone charged before the battery dies.', 'Demander le code Wi-Fi au café ou à l’hôtel et recharger son téléphone avant la panne de batterie.'),
    [
      b('Ask for le mot de passe du Wi-Fi and le nom du réseau', 'Demander le mot de passe du Wi-Fi et le nom du réseau'),
      b('Explain low battery using n’avoir plus de batterie or être déchargé', 'Signaler une batterie faible ou déchargée'),
      b('Distinguish le chargeur (charger), le câble (cable), and la prise (wall outlet)', 'Distinguer le chargeur, le câble et la prise électrique'),
    ],
    13,
    [
      card(
        b('Getting online & finding power', 'Se connecter et recharger'),
        b(
          'In a café or coworking space, ask: **Quel est le mot de passe du Wi-Fi, s’il vous plaît ?** (What is the Wi-Fi password?) and look for **le réseau** (the network). If your battery drops to 3%, say **Je n’ai presque plus de batterie** or **Mon téléphone est déchargé**, then look for **une prise** (a power socket) to **brancher votre chargeur** (plug in your charger).',
          'Au café ou à l’hôtel, demandez : **Quel est le mot de passe du Wi-Fi, s’il vous plaît ?** et sélectionnez **le réseau**. Si votre batterie chute, dites **Je n’ai presque plus de batterie** ou **Mon téléphone est déchargé**, puis cherchez **une prise** pour **brancher votre chargeur**.',
        ),
        {
          table: {
            head: [b('French', 'Français'), b('Meaning', 'Sens')],
            rows: [
              ['le mot de passe (le code Wi-Fi)', b('the password / Wi-Fi code', 'suite de caractères pour accéder')],
              ['le réseau', b('the network', 'nom du Wi-Fi affiché')],
              ['se connecter à', b('to connect / log in to', 'entrer sur le réseau')],
              ['le chargeur / le câble', b('charger / cable', 'adaptateur et fil de charge')],
              ['une prise (électrique)', b('a wall socket / outlet', 'prise murale')],
            ],
          },
          ex: [
            ['Excusez-moi, vous avez le code Wi-Fi, s’il vous plaît ?', 'Excuse me, do you have the Wi-Fi code, please?'],
            ['Est-ce qu’il y a une prise près de cette table pour recharger mon portable ?', 'Is there a socket near this table to charge my mobile?'],
          ],
        },
      ),
      tip(
        b('« Oui-fi » and portable vs. téléphone', 'Prononcer « Wi-Fi » et nommer le téléphone'),
        b(
          'In France, **le Wi-Fi** is usually pronounced *oui-fi* (like *oui* + *fi*), though in Québec you also hear *waï-faï*. For “mobile phone”, locals commonly say **un portable** or **un téléphone** (or **un cellulaire** in Québec).',
          'En France, **le Wi-Fi** se prononce le plus souvent « oui-fi », alors qu’au Québec on entend aussi « waï-faï ». Pour le téléphone mobile, on dit souvent **un portable** ou **un téléphone** (et **un cellulaire** au Québec).',
        ),
      ),
      flash(
        b('Wi-Fi & charging words', 'Wi-Fi et recharge'),
        [
          ['le mot de passe', b('the password', 'code secret de connexion')],
          ['le réseau', b('the network', 'nom du point Wi-Fi')],
          ['être déchargé', b('to be out of battery', 'ne plus avoir d’énergie')],
          ['le chargeur', b('the charger', 'appareil pour recharger')],
          ['la prise', b('the power socket / outlet', 'prise murale')],
        ],
      ),
      pairs(
        P.match,
        [
          ['se connecter au Wi-Fi', b('to connect to Wi-Fi', 'rejoindre le réseau internet')],
          ['le mot de passe', b('the password', 'code confidentiel')],
          ['brancher le chargeur', b('to plug in the charger', 'mettre le chargeur dans la prise')],
          ['n’avoir plus de batterie', b('to be out of battery', 'batterie à 0 %')],
          ['la prise murale', b('wall outlet / socket', 'prise dans le mur')],
        ],
      ),
      mc(
        P.best,
        [
          'Excusez-moi, est-ce qu’il y a une prise par ici ?',
          'Excusez-moi, est-ce que le réseau est déchargé ?',
          'Je veux brancher le mot de passe, s’il vous plaît.',
          'Où est la batterie du Wi-Fi ?',
        ],
        {
          fr: 'Votre téléphone indique 2 % de batterie dans un train ou un café. Que demandez-vous ?',
          explain: b('To plug in your charger, ask for une prise (a power outlet).', 'Pour recharger son appareil, on cherche une prise électrique.'),
        },
      ),
      mc(
        b('What does « Mon portable est presque déchargé » mean?', 'Que signifie « Mon portable est presque déchargé » ?'),
        [
          b('My mobile phone is almost out of battery.', 'Mon téléphone n’a presque plus de batterie.'),
          b('My mobile phone is connected to the fast network.', 'Mon téléphone est connecté au réseau rapide.'),
          b('I forgot my Wi-Fi password at home.', 'J’ai oublié mon code Wi-Fi à la maison.'),
          b('My charger is brand new.', 'Mon chargeur est tout neuf.'),
        ],
        {
          explain: b('déchargé means drained / out of battery.', 'déchargé signifie que la batterie est vide ou presque vide.'),
        },
      ),
      gap(
        P.complete,
        'Je n’ai plus de ___. Est-ce que je peux ___ mon chargeur sur cette ___ et avoir le ___ de passe du Wi-Fi ?',
        [['batterie'], ['brancher'], ['prise'], ['mot']],
        {
          choices: [
            ['batterie', 'réseau', 'prise'],
            ['brancher', 'décharger', 'télécharger'],
            ['prise', 'carte', 'batterie'],
            ['mot', 'code', 'nom'],
          ],
          tr: 'I’m out of battery. Can I plug my charger into this outlet and have the Wi-Fi password?',
          explain: b('plus de batterie (out of battery), brancher sur une prise (plug into outlet), mot de passe (password).', 'plus de batterie, brancher sur une prise, mot de passe.'),
        },
      ),
      ord(
        P.order,
        'Quel est le mot de passe du Wi-Fi, s’il vous plaît ?',
        {
          tr: 'What is the Wi-Fi password, please?',
          extra: ['qui'],
          explain: b('Quel est (masc. before le mot) + le mot de passe du Wi-Fi, s’il vous plaît ?', 'Quel est + le mot de passe du Wi-Fi, s’il vous plaît ?'),
        },
      ),
    ],
    [
      b('Ask politely: Quel est le mot de passe du Wi-Fi, s’il vous plaît ?', 'Question clé : Quel est le mot de passe du Wi-Fi, s’il vous plaît ?'),
      b('Power phrases: je n’ai plus de batterie, mon téléphone est déchargé, brancher sur une prise.', 'Batterie : je n’ai plus de batterie, mon téléphone est déchargé, brancher sur une prise.'),
      b('Use se connecter à for logging onto a network (se connecter au réseau).', 'On utilise se connecter à pour rejoindre un réseau (se connecter au réseau).'),
    ],
    [
      ['le mot de passe', b('password', 'code secret d’accès')],
      ['le réseau', b('network', 'réseau Wi-Fi ou mobile')],
      ['se connecter', b('to connect / log in', 'accéder à internet')],
      ['le chargeur', b('charger', 'appareil pour recharger')],
      ['la prise', b('power socket / outlet', 'prise électrique murale')],
    ],
  ),

  lesson(
    C,
    2,
    ['calls-voicemail-and-mute', 'appels-messagerie-et-silencieux'],
    b('Calls, notifications & mute mode', 'Appels, sonnerie et mode silencieux'),
    b('Answer or hang up calls, silence your phone during meetings, and handle missed calls cleanly.', 'Décrocher, raccrocher, couper la sonnerie en réunion et rappeler après un appel manqué.'),
    [
      b('Use appeler, répondre, décrocher, raccrocher, and rappeler accurately', 'Employer appeler, répondre, décrocher, raccrocher et rappeler sans erreur'),
      b('Put a phone on silent (en silencieux), vibrate (vibreur), or airplane mode (mode avion)', 'Mettre son téléphone en silencieux, sur vibreur ou en mode avion'),
      b('Avoid the « appeler à quelqu’un » trap', 'Éviter l’erreur « appeler à quelqu’un »'),
    ],
    13,
    [
      card(
        b('Managing phone calls & sound', 'Gérer les appels et le son'),
        b(
          'When your phone rings (**il sonne**), you **décrochez** (pick up) or **répondez**, and at the end you **raccrochez** (hang up). If you see **un appel manqué** (missed call), you **rappelez** (call back) or check **la messagerie vocale** (voicemail). Before class or a movie, **baissez le volume** (turn down the volume) or put your phone **en silencieux** or **en mode avion**.',
          'Quand le téléphone **sonne**, on **décroche** (ou on **répond**), puis on **raccroche** à la fin. En cas d’**appel manqué**, on **rappelle** ou on écoute **la messagerie vocale**. Avant un cours ou un film, **baissez le volume** ou passez **en silencieux** / **en mode avion**.',
        ),
        {
          ex: [
            ['Désolé, j’ai raté ton appel ! Je te rappelle dans cinq minutes.', 'Sorry, I missed your call! I’ll call you back in five minutes.'],
            ['Merci de mettre vos téléphones en mode silencieux pendant la réunion.', 'Please put your phones on silent during the meeting.'],
          ],
        },
      ),
      trap(
        b('Appeler takes a direct person—never à!', 'Appeler quelqu’un : jamais de « à » !'),
        b(
          'Say **J’appelle Paul** and **Je t’appelle ce soir** (never *J’appelle à Paul*!). By contrast, **répondre** DOES take **à**: **Je réponds à Paul**, **Je réponds au téléphone**.',
          'Dites **J’appelle Paul** et **Je t’appelle ce soir** (jamais *J’appelle à Paul* !). En revanche, **répondre** prend bien **à** : **Je réponds à Paul**, **Je réponds au téléphone**.',
        ),
      ),
      flash(
        b('Calls & phone settings', 'Appels et réglages du son'),
        [
          ['décrocher / raccrocher', b('to pick up / hang up', 'prendre l’appel / terminer l’appel')],
          ['rappeler', b('to call back', 'téléphoner en retour')],
          ['un appel manqué', b('a missed call', 'appel auquel on n’a pas répondu')],
          ['en silencieux', b('on silent mode', 'sans sonnerie')],
          ['le mode avion', b('airplane mode', 'mode qui coupe les connexions')],
        ],
      ),
      sort(
        b('Sort into Making/taking calls or Silencing/ending.', 'Classez : Passer/prendre un appel ou Couper le son/terminer.'),
        [b('Making / taking calls', 'Appeler / répondre'), b('Silencing / ending', 'Couper / terminer')],
        [
          ['décrocher', 0],
          ['raccrocher', 1],
          ['rappeler un ami', 0],
          ['mettre en silencieux', 1],
          ['répondre au téléphone', 0],
          ['activer le mode avion', 1],
        ],
      ),
      mc(
        P.form,
        [
          'J’appelle Marc',
          'J’appelle à Marc',
          'Je rappelle à Marc',
          'Je sonne Marc',
        ],
        {
          fr: 'Je dois parler à mon collègue : ___ tout de suite.',
          explain: b('appeler takes a direct object with no preposition: J’appelle Marc.', 'appeler se construit directement sans « à » : J’appelle Marc.'),
        },
      ),
      pairs(
        P.match,
        [
          ['baisser le volume', b('to turn down the volume', 'diminuer le son')],
          ['le vibreur', b('vibrate mode', 'le téléphone vibre sans sonner')],
          ['la messagerie vocale', b('voicemail', 'boîte des messages laissés')],
          ['raccrocher', b('to hang up', 'couper la communication')],
          ['les notifications', b('notifications', 'alertes des applis sur l’écran')],
        ],
      ),
      gap(
        P.complete,
        'Excuse-moi, je n’ai pas ___ ton appel parce que mon téléphone était en ___. Je te ___ dès que je sors.',
        [['entendu'], ['silencieux'], ['rappelle']],
        {
          choices: [
            ['entendu', 'raccroché', 'branché'],
            ['silencieux', 'chargeur', 'écran'],
            ['rappelle', 'réponds', 'décroche'],
          ],
          tr: 'Sorry, I didn’t hear your call because my phone was on silent. I’ll call you back as soon as I leave.',
          explain: b('entendu (heard), en silencieux (on silent), je te rappelle (I call you back).', 'entendu, en silencieux, je te rappelle (sans préposition devant te).'),
        },
      ),
      ord(
        P.order,
        'Je mets mon téléphone en silencieux pendant la réunion.',
        {
          tr: 'I put my phone on silent during the meeting.',
          extra: ['rappelle'],
          explain: b('Je mets mon téléphone + en silencieux + pendant la réunion.', 'Je mets mon téléphone + en silencieux + pendant la réunion.'),
        },
      ),
    ],
    [
      b('appeler takes no preposition (J’appelle Léa), whereas répondre takes à (Je réponds à Léa).', 'appeler est direct (J’appelle Léa), tandis que répondre prend à (Je réponds à Léa).'),
      b('Call verbs: décrocher (answer), raccrocher (hang up), rappeler (call back).', 'Verbes d’appel : décrocher, raccrocher, rappeler.'),
      b('Sound settings: en silencieux (silent), sur vibreur (vibrate), en mode avion (airplane mode), baisser le volume.', 'Réglages : en silencieux, sur vibreur, en mode avion, baisser le volume.'),
    ],
    [
      ['décrocher', b('to pick up / answer', 'prendre un appel')],
      ['raccrocher', b('to hang up', 'terminer un appel')],
      ['rappeler', b('to call back', 'rappeler après un appel manqué')],
      ['en silencieux', b('on silent', 'sans bruit ni sonnerie')],
      ['le mode avion', b('airplane mode', 'coupure réseau en vol ou réunion')],
    ],
  ),

  lesson(
    C,
    3,
    ['voice-notes-and-everyday-apps', 'messages-vocaux-et-applis'],
    b('Voice notes & everyday apps', 'Messages vocaux et applis'),
    b('Send voice notes, download and update apps, share links, and ask for tech help cleanly.', 'Envoyer un message vocal, télécharger ou mettre à jour une appli et partager un lien.'),
    [
      b('Use core app verbs: télécharger, ouvrir, mettre à jour, partager, supprimer', 'Employer les verbes des applis : télécharger, ouvrir, mettre à jour, partager, supprimer'),
      b('Send and reply to voice notes (un message vocal / un vocal)', 'Envoyer et écouter un message vocal'),
      b('Write a practical short message asking for Wi-Fi, a charger, or app help', 'Écrire un court message pratique sur le Wi-Fi, la batterie ou une appli'),
    ],
    13,
    [
      card(
        b('Everyday smartphone actions', 'Les gestes des applis au quotidien'),
        b(
          'On your phone, you **téléchargez une appli** (download an app, short for *une application*), **activez** or **désactivez** notifications, **mettez l’appli à jour** (update it), and **partagez un lien** (share a link). When typing takes too long while walking, tap the microphone and **envoyez un message vocal** (send a voice note)!',
          'Sur votre téléphone, vous **téléchargez une appli** (abréviation d’*application*), **activez** ou **désactivez** les alertes, **mettez l’appli à jour** et **partagez un lien**. Quand vous marchez, appuyez sur le micro pour **envoyer un message vocal** !',
        ),
        {
          ex: [
            ['Tu peux m’envoyer l’adresse par message ou me partager le lien ?', 'Can you send me the address by text or share the link with me?'],
            ['L’appli ne marche plus : il faut peut-être la mettre à jour.', 'The app isn’t working anymore: maybe it needs an update.'],
          ],
        },
      ),
      culture(
        b('« Je t’envoie un vocal ! »', 'Les vocaux et textos en français'),
        b(
          'In everyday French, voice notes are hugely popular among friends and roommates—often called simply **un vocal** (« Je t’envoie un vocal ! »). In texts, you’ll also see quick shortcuts like **msg** (message), **rdv** (rendez-vous), and **bcp** (beaucoup).',
          'En français courant, les notes audio sont très populaires : on dit simplement **un vocal** (« Je t’envoie un vocal ! »). Par SMS, on croise souvent **msg** (message), **rdv** (rendez-vous) et **bcp** (beaucoup).',
        ),
      ),
      mc(
        P.best,
        [
          'télécharger',
          'raccrocher',
          'décharger',
          'sonner',
        ],
        {
          fr: 'Pour utiliser les vélos de la ville, vous devez d’abord ___ l’application sur votre téléphone.',
          explain: b('Installing a new app from the store is télécharger (to download).', 'Installer une appli sur son téléphone commence par la télécharger.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un message vocal', b('a voice note', 'message audio enregistré')],
          ['partager un lien', b('to share a link', 'envoyer une adresse web')],
          ['mettre à jour', b('to update', 'installer la nouvelle version')],
          ['une capture d’écran', b('a screenshot', 'photo de ce qu’on voit à l’écran')],
          ['supprimer', b('to delete / remove', 'effacer un fichier ou message')],
        ],
      ),
      dlg(
        b('Café Wi-Fi & a quick voice note', 'Wi-Fi au café et message vocal'),
        b('You arrive at a café with low battery and need to message a friend.', 'Vous arrivez au café avec peu de batterie et devez prévenir un ami.'),
        [['Vous', 'f'], ['Serveur', 'm']],
        [
          [0, 'Bonjour ! Est-ce que vous avez le code Wi-Fi, s’il vous plaît ?', 'Hello! Do you have the Wi-Fi code, please?'],
          [1, 'Oui bien sûr, le réseau s’appelle « Café du Coin » et le mot de passe est écrit sur votre ticket.', 'Yes of course, the network is called “Café du Coin” and the password is printed on your receipt.'],
          [0, {
            options: [
              'Merci ! Et est-ce qu’il y a une prise pour brancher mon chargeur ?',
              'Merci ! Je raccroche le réseau tout de suite.',
              'D’accord, je mets le serveur en mode avion.',
            ],
            explain: b('Ask politely for a wall socket using une prise pour brancher mon chargeur.', 'Demandez poliment une prise électrique avec une prise pour brancher mon chargeur.'),
          }],
          [1, 'Oui, il y en a une juste sous la table près de la fenêtre !', 'Yes, there is one right under the table near the window!'],
          [0, {
            options: [
              'Parfait ! Je vais me connecter et envoyer un message vocal à mon ami.',
              'Super, je télécharge le café sur la prise.',
              'Merci, j’ai supprimé le Wi-Fi sur le ticket.',
            ],
            explain: b('Connect to Wi-Fi (me connecter) and send a voice note (envoyer un message vocal).', 'Se connecter puis envoyer un message vocal est parfaitement naturel.'),
          }],
        ],
      ),
      gap(
        P.complete,
        'Je ne peux pas écrire maintenant : je t’envoie un ___ vocal. Et n’oublie pas de ___ l’appli à ___ !',
        [['message'], ['mettre'], ['jour']],
        {
          choices: [
            ['message', 'mot', 'réseau'],
            ['mettre', 'brancher', 'baisser'],
            ['jour', 'nuit', 'silencieux'],
          ],
          tr: 'I can’t type right now: I’m sending you a voice message. And don’t forget to update the app!',
          explain: b('message vocal = voice note; mettre à jour = to update.', 'message vocal = note audio ; mettre à jour = actualiser l’appli.'),
        },
      ),
      ord(
        P.order,
        'Je t’envoie un message vocal sur l’application.',
        {
          tr: 'I’m sending you a voice note on the app.',
          extra: ['chargeur'],
          explain: b('Je t’envoie + un message vocal + sur l’application.', 'Je t’envoie + un message vocal + sur l’application.'),
        },
      ),
      write(
        b('Ask for Wi-Fi, power, or send an update', 'Demandez le Wi-Fi, une prise ou écrivez à un ami'),
        b('Write 3 sentences (20–45 words) combining at least three phone/tech expressions: ask for the Wi-Fi password, mention your battery/charger, and say you will send a voice note or text.', 'Écrivez 3 phrases (20–45 mots) avec au moins trois mots du téléphone : demandez le mot de passe du Wi-Fi, parlez de votre batterie/chargeur et dites que vous allez envoyer un vocal ou un message.'),
        20,
        45,
        [
          b('Ask politely for le mot de passe du Wi-Fi', 'Demander poliment le mot de passe du Wi-Fi'),
          b('Mention battery or charger (batterie, déchargé, chargeur, prise)', 'Parler de batterie, chargeur ou prise'),
          b('Include an app or messaging action (message vocal, appli, partager)', 'Mentionner une action de messagerie ou d’appli'),
        ],
        'Excusez-moi, quel est le mot de passe du Wi-Fi, s’il vous plaît ? Mon téléphone est presque déchargé et j’ai besoin de brancher mon chargeur. Ensuite, je dois envoyer un message vocal à mon ami.',
        { phrases: ['mot de passe du Wi-Fi', 'déchargé', 'brancher mon chargeur', 'envoyer un message vocal'] },
      ),
    ],
    [
      b('Key app verbs: télécharger (download), mettre à jour (update), partager un lien (share a link), supprimer (delete).', 'Verbes clés : télécharger, mettre à jour, partager un lien, supprimer.'),
      b('Say un message vocal or simply un vocal for a voice note.', 'On dit un message vocal ou familièrement un vocal.'),
      b('Take a screenshot = faire une capture d’écran.', 'Une copie d’écran se dit une capture d’écran.'),
    ],
    [
      ['télécharger', b('to download', 'installer depuis internet')],
      ['un message vocal', b('a voice note', 'enregistrement audio envoyé en chat')],
      ['mettre à jour', b('to update', 'passer à la dernière version')],
      ['partager un lien', b('to share a link', 'envoyer une adresse web')],
      ['une capture d’écran', b('a screenshot', 'image capturée de l’écran')],
    ],
  ),
];

export default lessons;
