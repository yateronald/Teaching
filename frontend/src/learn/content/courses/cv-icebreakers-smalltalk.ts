import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Meeting a neighbour in the hallway, chatting at the coffee machine, or talking with a new classmate can feel intimidating at A1. This course gives you simple, friendly French icebreakers, easy follow-up questions, and natural ways to end a short chat warmly.',
    'Croiser un voisin dans l’escalier, discuter à la machine à café ou parler à un nouveau camarade de classe peut sembler difficile au niveau A1. Ce cours vous donne des phrases simples pour briser la glace, poser des questions faciles et conclure poliment.',
  ),
  outcomes: [
    b('Greet neighbours warmly and start a brief, friendly hallway chat', 'Saluer un voisin et lancer une petite conversation agréable'),
    b('Break the ice with new classmates or colleagues using simple questions', 'Briser la glace avec des collègues ou camarades grâce à des questions simples'),
    b('React naturally with « Moi aussi ! », « Ah bon ? », and « Et toi ? »', 'Réagir naturellement avec « Moi aussi ! », « Ah bon ? » et « Et toi ? »'),
    b('Close a small-talk exchange politely without awkwardness', 'Terminer poliment une conversation sans gêne'),
  ],
};

const C = 'cv-icebreakers-smalltalk';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['starting-a-chat-with-neighbours', 'aborder-un-voisin-sympathique'],
    b('Chatting with neighbours', 'Discuter avec ses voisins'),
    b('Greet neighbours naturally, introduce yourself simply, and comment on the weather.', 'Saluer ses voisins simplement, se présenter et parler de la météo.'),
    [
      b('Say Bonjour / Bonsoir and introduce yourself simply', 'Dire Bonjour / Bonsoir et se présenter simplement'),
      b('Ask a friendly neighbour question using vous', 'Poser une question polie à un voisin avec vous'),
      b('Use simple weather comments to break the ice', 'Utiliser la météo pour lancer la discussion'),
    ],
    13,
    [
      card(
        b('Simple hallway icebreakers', 'Briser la glace dans l’immeuble'),
        b(
          'In France, saying **Bonjour !** in the hallway or lift is the first step to good neighbourly relations. Add a short, warm line: **« Je m’appelle Sam, j’habite au troisième étage. »** or **« Il fait beau aujourd’hui ! »** Keep it short and smile.',
          'En France, dire **Bonjour !** dans l’entrée ou l’ascenseur est la base de bonnes relations. Ajoutez une phrase simple : **« Je m’appelle Sam, j’habite au troisième étage. »** ou **« Il fait beau aujourd’hui ! »** C’est court, gentil et naturel.',
        ),
        {
          table: {
            head: [b('French phrase', 'Phrase'), b('Meaning', 'Sens')],
            rows: [
              ['Bonjour ! Vous allez bien ?', b('Hello! How are you?', 'Salutation polie')],
              ['Je suis votre nouveau voisin.', b('I am your new neighbour.', 'Se présenter en arrivant')],
              ['Vous habitez à quel étage ?', b('Which floor do you live on?', 'Question simple sur l’immeuble')],
              ['Il fait beau aujourd’hui !', b('The weather is nice today!', 'Brise-glace météo positif')],
              ['Il fait froid ce matin !', b('It is cold this morning!', 'Brise-glace météo d’hiver')],
            ],
          },
          ex: [
            ['Bonjour madame ! Je m’appelle Claire, j’habite au deuxième.', 'Hello madam! My name is Claire, I live on the second floor.'],
            ['Oh, bonjour ! Il fait vraiment chaud aujourd’hui, non ?', 'Oh, hello! It is really hot today, isn’t it?'],
          ],
        },
      ),
      culture(
        b('Bonjour + vous with adult neighbours', 'Bonjour et vous avec les voisins'),
        b(
          'When speaking to adult neighbours you do not know well yet, always start with **Bonjour** (or **Bonsoir** after around 6 p.m.) and use **vous**. Saying **Bonjour !** in an elevator is polite even if you do not say anything else.',
          'Avec des voisins adultes que vous connaissez peu, commencez toujours par **Bonjour** (ou **Bonsoir** le soir) et utilisez **vous**. Dire **Bonjour !** dans l’ascenseur est déjà très apprécié.',
        ),
      ),
      flash(
        b('Neighbour icebreakers', 'Premiers mots entre voisins'),
        [
          ['Bonjour monsieur / madame !', b('Hello sir / madam!', 'salutation polie')],
          ['J’habite au premier étage.', b('I live on the first floor.', 'indiquer son étage')],
          ['Vous allez bien ?', b('Are you doing well?', 'question polie sur la forme')],
          ['Il fait beau !', b('It is nice weather!', 'commentaire météo facile')],
          ['Enchanté(e) !', b('Nice to meet you!', 'quand on se présente')],
        ],
      ),
      mc(
        P.best,
        [
          'Bonjour ! Je suis votre nouveau voisin, j’habite au deuxième étage.',
          'Salut ! Quel âge avez-vous ?',
          'Au revoir ! Je m’appelle deuxième étage.',
          'Excusez-moi, quel est votre salaire ?',
        ],
        {
          fr: 'Vous croisez votre voisine dans l’entrée pour la première fois :',
          explain: b('Starting with Bonjour ! and saying your floor is polite, clear, and A1-friendly.', 'Dire Bonjour ! et préciser son étage est poli et naturel.'),
        },
      ),
      gap(
        P.complete,
        'Bonjour madame ! Il ___ beau aujourd’hui ! Moi, c’est Léo, j’___ au quatrième étage.',
        [['fait'], ['habite']],
        {
          choices: [
            ['fait', 'est', 'va'],
            ['habite', 'suis', 'appelle'],
          ],
          explain: b('Il fait beau = weather; j’habite au… = I live on…', 'Il fait beau pour la météo ; j’habite au… pour l’étage.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Enchanté !', b('Nice to meet you!', 'ravi de faire connaissance')],
          ['Il fait beau !', b('It is nice out!', 'le soleil brille')],
          ['Vous habitez ici ?', b('Do you live here?', 'question simple à un voisin')],
          ['Très bien, merci !', b('Very well, thank you!', 'réponse positive à « Vous allez bien ? »')],
        ],
      ),
      ord(
        P.order,
        'Bonjour ! Vous habitez dans cet immeuble ?',
        {
          tr: b('Hello! Do you live in this building?', 'Bonjour ! Vous habitez dans cet immeuble ?'),
          extra: ['froid'],
          explain: b('Bonjour ! + Vous habitez + dans cet immeuble ?', 'Bonjour ! + Vous habitez + dans cet immeuble ?'),
        },
      ),
      dlg(
        b('In the building elevator', 'Dans l’ascenseur de l’immeuble'),
        b('You meet a smiling neighbour on Tuesday morning.', 'Vous croisez une voisine souriante mardi matin.'),
        [['Vous', 'm'], ['Voisine', 'f']],
        [
          [0, {
            options: [
              'Bonjour madame ! Vous allez bien ?',
              'Bonsoir madame ! Je m’appelle merci !',
              'Vous avez quel âge aujourd’hui ?',
            ],
            explain: b('Bonjour madame ! Vous allez bien ? is warm and respectful.', 'Bonjour madame ! Vous allez bien ? est poli et chaleureux.'),
          }],
          [1, 'Bonjour ! Oui, très bien merci, et vous ? Vous êtes nouveau ici ?', b('Hello! Yes, very well thanks, and you? Are you new here?', 'Bonjour ! Oui, très bien merci, et vous ? Vous êtes nouveau ici ?')],
          [0, {
            options: [
              'Oui, j’habite au troisième. Je m’appelle Paul, enchanté !',
              'Oui, je fais beau au troisième.',
              'Non, j’habite dans le beau temps.',
            ],
            explain: b('Give your floor, your first name, and Enchanté !', 'Donnez votre étage, votre prénom et dites Enchanté !'),
          }],
          [1, 'Enchantée Paul ! Moi, c’est Nadia, au premier. Bonne journée !', b('Nice to meet you Paul! I am Nadia, on the first floor. Have a nice day!', 'Enchantée Paul ! Moi, c’est Nadia, au premier. Bonne journée !')],
        ],
      ),
      mc(
        b('Which weather sentence is correct in French?', 'Quelle phrase météo est correcte en français ?'),
        [
          'Il fait froid aujourd’hui.',
          'Il est froid aujourd’hui.',
          'Il habite beau aujourd’hui.',
          'Vous faites soleil aujourd’hui.',
        ],
        {
          explain: b('French uses Il fait + weather adjective (Il fait beau, Il fait froid).', 'Le français emploie Il fait + adjectif météo (Il fait beau, Il fait froid).'),
        },
      ),
    ],
    [
      b('Start any encounter with Bonjour ! (or Bonsoir ! in the evening).', 'Commencez toujours par Bonjour ! (ou Bonsoir ! le soir).'),
      b('Introduce yourself simply: Je m’appelle…, j’habite au… étage. Enchanté(e) !', 'Présentez-vous simplement : Je m’appelle…, j’habite au… étage. Enchanté(e) !'),
      b('Use Il fait beau / froid / chaud as an easy icebreaker.', 'Utilisez Il fait beau / froid / chaud pour briser la glace.'),
    ],
    [
      ['un voisin / une voisine', b('a neighbour', 'personne qui habite à côté')],
      ['l’étage', b('the floor (of a building)', 'niveau de l’immeuble')],
      ['habiter', b('to live (somewhere)', 'résider dans un lieu')],
      ['Enchanté(e)', b('Nice to meet you', 'formule quand on rencontre quelqu’un')],
      ['Il fait beau', b('The weather is nice', 'il y a du soleil')],
    ],
  ),

  lesson(
    C,
    2,
    ['chatting-with-classmates-colleagues', 'discuter-avec-collegues-et-camarades'],
    b('With classmates & colleagues', 'Avec des camarades et collègues'),
    b('Ask easy questions at class or work, conjugate habiter, and share simple interests.', 'Poser des questions faciles en classe ou au bureau, conjuguer habiter et partager ses goûts.'),
    [
      b('Use tu naturally with classmates and peer colleagues', 'Employer tu naturellement avec des camarades ou jeunes collègues'),
      b('Conjugate habiter in the present tense', 'Conjuguer habiter au présent'),
      b('Show interest with Moi aussi ! and simple questions', 'Réagir avec Moi aussi ! et poser des questions simples'),
    ],
    13,
    [
      card(
        b('Breaking the ice at school or work', 'Parler en classe ou à la pause'),
        b(
          'At language class or during a coffee break, people often use **tu**. Easy questions: **« Tu t’appelles comment ? »**, **« Tu viens d’où ? »**, **« Tu habites près d’ici ? »**, **« Tu prends un café ? »** When you share something in common, smile and say: **« Moi aussi ! »** (Me too!) or **« Ah, super ! »**',
          'En cours ou à la pause café, on emploie souvent **tu**. Questions faciles : **« Tu t’appelles comment ? »**, **« Tu viens d’où ? »**, **« Tu habites près d’ici ? »**, **« Tu prends un café ? »** Quand vous avez un point commun, dites : **« Moi aussi ! »** ou **« Ah, super ! »**',
        ),
        {
          ex: [
            ['Tu habites à Lyon depuis longtemps ?', 'Have you lived in Lyon for a long time?'],
            ['J’aime beaucoup le cinéma. — Oh, moi aussi !', 'I really like cinema. — Oh, me too!'],
          ],
        },
      ),
      tip(
        b('Tu or vous with colleagues?', 'Tu ou vous au travail ?'),
        b(
          'Among students and classmates, **tu** is automatic. At work, young colleagues and peers often use **tu** quickly, whereas with a manager or older colleague, start with **vous** until they suggest **« On peut se tutoyer ! »**',
          'Entre étudiants, **tu** est automatique. Au bureau, les collègues du même niveau utilisent souvent **tu** rapidement ; avec un responsable, commencez par **vous** sauf s’il vous dit **« On peut se tutoyer ! »**',
        ),
      ),
      flash(
        b('Class & break phrases', 'Questions et réactions'),
        [
          ['Tu viens d’où ?', b('Where are you from?', 'demander l’origine')],
          ['Tu habites loin d’ici ?', b('Do you live far from here?', 'demander la distance')],
          ['Moi aussi !', b('Me too!', 'partager le même goût')],
          ['Moi non plus.', b('Me neither.', 'partager un goût négatif')],
          ['Tu aimes le café ?', b('Do you like coffee?', 'question simple à la pause')],
        ],
      ),
      conj(
        'habiter',
        b('present tense', 'présent'),
        [
          ['j’', 'habite'],
          ['tu', 'habites'],
          ['il / elle', 'habite'],
          ['nous', 'habitons'],
          ['vous', 'habitez'],
          ['ils / elles', 'habitent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb: note je becomes j’ before silent h (j’habite). Silent endings: -e, -es, -e, -ent.', 'Verbe régulier en -er : je devient j’ devant le h muet (j’habite). Terminaisons muettes : -e, -es, -e, -ent.'),
        },
      ),
      mc(
        P.best,
        [
          'Moi aussi ! J’adore le thé vert !',
          'Moi non plus ! J’adore le thé vert !',
          'Tu habites aussi le thé !',
          'Oui, je suis le café.',
        ],
        {
          fr: 'Votre camarade dit : « J’aime beaucoup le thé vert ! » Vous aimez le thé vert aussi :',
          explain: b('Use Moi aussi ! to agree with a positive statement (and Moi non plus for a negative one).', 'On répond Moi aussi ! à une phrase positive (et Moi non plus à une phrase négative).'),
        },
      ),
      sort(
        b('Sort into Starting a question or Warm reaction.', 'Classez : poser une question ou réagir gentiment.'),
        [b('Question', 'Question'), b('Reaction', 'Réaction')],
        [
          ['Tu viens d’où ?', 0],
          ['Tu travailles dans quel service ?', 0],
          ['Tu habites près d’ici ?', 0],
          ['Moi aussi !', 1],
          ['Ah, super !', 1],
          ['C’est vrai ? Moi non plus !', 1],
        ],
      ),
      gap(
        P.complete,
        'Salut ! Tu ___ d’où ? Moi, j’___ à côté du métro, à cinq minutes à pied.',
        [['viens'], ['habite']],
        {
          choices: [
            ['viens', 'vas', 'aimes'],
            ['habite', 'habites', 'travaille'],
          ],
          explain: b('Tu viens d’où ? = Where are you from?; j’habite = I live.', 'Tu viens d’où ? pour l’origine ; j’habite pour le logement.'),
        },
      ),
      dlg(
        b('At the coffee break', 'À la pause café'),
        b('You chat with a classmate named Sara between two lessons.', 'Vous discutez avec une camarade nommée Sara entre deux cours.'),
        [['Vous', 'f'], ['Sara', 'f2']],
        [
          [0, 'Salut Sara ! Tu prends un café ? Tu viens d’où ?', b('Hi Sara! Are you getting a coffee? Where are you from?', 'Salut Sara ! Tu prends un café ? Tu viens d’où ?')],
          [1, 'Salut ! Oui, je prends un thé. Je viens de Montréal, et toi ?', b('Hi! Yes, I am having tea. I am from Montreal, and you?', 'Salut ! Oui, je prends un thé. Je viens de Montréal, et toi ?')],
          [0, {
            options: [
              'Je viens de Madrid ! Tu habites près de l’école ?',
              'Je suis un thé ! Tu prends Madrid ?',
              'Moi non plus, j’habite Montréal.',
            ],
            explain: b('Answer where you are from and ask a simple follow-up question.', 'Répondez à votre tour puis posez une question simple.'),
          }],
          [1, 'Oui, j’habite à dix minutes à pied. J’aime beaucoup ce quartier !', b('Yes, I live ten minutes away on foot. I really like this neighbourhood!', 'Oui, j’habite à dix minutes à pied. J’aime beaucoup ce quartier !')],
        ],
      ),
      ord(
        P.order,
        'Tu habites loin d’ici ou tout près ?',
        {
          tr: b('Do you live far from here or nearby?', 'Tu habites loin d’ici ou tout près ?'),
          extra: ['suis'],
          explain: b('Tu habites + loin d’ici + ou tout près ?', 'Tu habites + loin d’ici + ou tout près ?'),
        },
      ),
    ],
    [
      b('Easy A1 questions: Tu t’appelles comment ? Tu viens d’où ? Tu habites près d’ici ?', 'Questions simples : Tu t’appelles comment ? Tu viens d’où ? Tu habites près d’ici ?'),
      b('Agree positively with Moi aussi ! and negatively with Moi non plus !', 'Répondez positivement avec Moi aussi ! et négativement avec Moi non plus !'),
      b('Conjugate habiter: j’habite, tu habites, nous habitons, vous habitez.', 'Conjuguez habiter : j’habite, tu habites, nous habitons, vous habitez.'),
    ],
    [
      ['venir de', b('to come from', 'indiquer sa ville ou son pays')],
      ['près d’ici', b('near here', 'à faible distance')],
      ['loin d’ici', b('far from here', 'à grande distance')],
      ['Moi aussi !', b('Me too!', 'pareil pour moi (positif)')],
      ['à pied', b('on foot / walking', 'en marchant')],
    ],
  ),

  lesson(
    C,
    3,
    ['keeping-small-talk-going-and-leaving', 'relancer-et-quitter-poliment'],
    b('Keeping the chat going & leaving nicely', 'Relancer la discussion et partir poliment'),
    b('Bounce questions with « Et toi ? », talk about your weekend simply, and say goodbye warmly.', 'Relancer avec « Et toi ? », parler simplement du week-end et dire au revoir chaleureusement.'),
    [
      b('Keep small talk flowing with « Et toi ? / Et vous ? »', 'Relancer facilement avec « Et toi ? / Et vous ? »'),
      b('Mention simple weekend or evening plans at A1 level', 'Parler de projets simples pour le soir ou le week-end'),
      b('Close a chat politely before walking away', 'Conclure une discussion poliment avant de partir'),
    ],
    13,
    [
      card(
        b('Bouncing the ball & wrapping up', 'Relancer et quitter poliment'),
        b(
          'To keep a conversation alive at A1, return the question simply: **Et toi ?** / **Et vous ?** Ask about simple plans: **Qu’est-ce que tu fais ce week-end ?** When you need to go, never leave without a closing phrase: **Bon, je dois y aller !**, **Ravi(e) de discuter avec toi !**, **À demain !**, or **Bonne journée !**',
          'Pour faire durer l’échange au niveau A1, renvoyez simplement la question : **Et toi ?** / **Et vous ?** Demandez : **Qu’est-ce que tu fais ce week-end ?** Quand vous devez partir, utilisez une phrase de sortie douce : **Bon, je dois y aller !**, **Ravi(e) de discuter avec toi !**, **À demain !** ou **Bonne journée !**',
        ),
        {
          ex: [
            ['Ce week-end, je vais au cinéma. Et toi, qu’est-ce que tu fais ?', 'This weekend, I am going to the cinema. And you, what are you doing?'],
            ['Bon, je dois y aller, mon bus arrive ! À demain !', 'Well, I have to go, my bus is coming! See you tomorrow!'],
          ],
        },
      ),
      trap(
        b('Avoid abruptly walking away after « Merci »', 'Ne partez pas brusquement !'),
        b(
          'In French, ending a friendly chat with just *OK, salut* can feel rushed. Adding **Bon, je dois y aller** (Well, I have to run) + **À bientôt !** or **Bonne journée !** keeps the tone warm and polite.',
          'En français, couper une discussion par un simple *OK, salut* paraît un peu sec. Ajouter **Bon, je dois y aller** puis **À bientôt !** ou **Bonne journée !** laisse une très bonne impression.',
        ),
      ),
      flash(
        b('Small talk & closings', 'Relances et au revoir'),
        [
          ['Et toi ? / Et vous ?', b('And you?', 'renvoyer la question')],
          ['Qu’est-ce que tu fais ce soir ?', b('What are you doing tonight?', 'question simple sur le programme')],
          ['Je dois y aller.', b('I have to go.', 'annoncer son départ poliment')],
          ['À demain ! / À bientôt !', b('See you tomorrow! / See you soon!', 'se quitter amicalement')],
          ['Bonne fin de journée !', b('Have a great rest of your day!', 'souhait chaleureux')],
        ],
      ),
      mc(
        P.best,
        [
          'Bon, je dois y aller, mon train part dans dix minutes ! À bientôt !',
          'Partir maintenant. Au revoir.',
          'Je n’aime pas discuter, salut.',
          'Et toi, tu dois partir demain ?',
        ],
        {
          fr: 'Vous discutez avec un collègue mais votre train arrive bientôt :',
          explain: b('Bon, je dois y aller + brief reason + À bientôt ! is polite and friendly.', 'Bon, je dois y aller + courte raison + À bientôt ! est poli et chaleureux.'),
        },
      ),
      gap(
        P.complete,
        'Ce soir, je cuisine des pâtes et je regarde un film. Et ___, qu’est-ce que tu ___ ?',
        [['toi'], ['fais']],
        {
          choices: [
            ['toi', 'vous', 'moi'],
            ['fais', 'vas', 'habites'],
          ],
          explain: b('Et toi, qu’est-ce que tu fais ? returns the question naturally.', 'Et toi, qu’est-ce que tu fais ? relance naturellement la question.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Et toi ?', b('And you? (informal)', 'pour relancer un ami ou camarade')],
          ['Je dois y aller.', b('I have to go.', 'pour annoncer son départ')],
          ['À plus tard !', b('See you later!', 'pour un au revoir amical')],
          ['Bonne soirée !', b('Have a good evening!', 'souhait en fin d’après-midi')],
        ],
      ),
      dlg(
        b('Saying goodbye after class', 'Se quitter après le cours'),
        b('Class just ended and you chat briefly with Marc before leaving.', 'Le cours vient de finir et vous discutez vite fait avec Marc avant de partir.'),
        [['Marc', 'm'], ['Vous', 'f']],
        [
          [0, 'Super cours aujourd’hui ! Qu’est-ce que tu fais ce week-end ?', b('Great class today! What are you doing this weekend?', 'Super cours aujourd’hui ! Qu’est-ce que tu fais ce week-end ?')],
          [1, {
            options: [
              'Samedi, je vais au marché avec ma sœur. Et toi ?',
              'Samedi, j’habite très bien. Au revoir.',
              'Oui, il fait chaud aujourd’hui, merci.',
            ],
            explain: b('Answer simply and bounce back with Et toi ?', 'Répondez simplement puis relancez avec Et toi ?'),
          }],
          [0, 'Moi, je joue au tennis dimanche matin !', b('I am playing tennis on Sunday morning!', 'Moi, je joue au tennis dimanche matin !')],
          [1, {
            options: [
              'Génial ! Bon, je dois y aller ! Passe un bon week-end, Marc !',
              'Non merci, bonsoir Marc !',
              'Tu dois y aller aussi, salut !',
            ],
            explain: b('React warmly (Génial !), signal leaving (je dois y aller), and wish a good weekend.', 'Réagissez (Génial !), annoncez votre départ et souhaitez un bon week-end.'),
          }],
        ],
      ),
      ord(
        P.order,
        'Bon, je dois y aller, bonne journée !',
        {
          tr: b('Well, I have to go, have a nice day!', 'Bon, je dois y aller, bonne journée !'),
          extra: ['fais'],
          explain: b('Bon, + je dois y aller, + bonne journée !', 'Bon, + je dois y aller, + bonne journée !'),
        },
      ),
      write(
        b('Write a short message to a new classmate', 'Écrire un court message à un nouveau camarade'),
        b('Write 2–3 short sentences (20–45 words) to a new classmate or colleague. Greet them, say one simple thing about yourself or your plans, ask them a question with « Et toi ? », and end warmly.', 'Écrivez 2 ou 3 phrases simples (20–45 mots) à un nouveau camarade ou collègue. Saluez-le, dites une chose simple sur vous ou vos projets, posez une question avec « Et toi ? » et terminez gentiment.'),
        20,
        45,
        [
          b('Friendly greeting', 'Salutation amicale'),
          b('One simple sentence about yourself or plans', 'Une phrase simple sur vous ou vos projets'),
          b('A follow-up question and warm closing', 'Une question de relance et un mot de fin chaleureux'),
        ],
        'Salut Lucas ! Je m’appelle Nina et j’habite près du parc. Ce week-end, je vais au cinéma avec des amis. Et toi, qu’est-ce que tu fais ? À lundi en cours !',
        { phrases: ['Je m’appelle', 'Et toi', 'À lundi'] },
      ),
    ],
    [
      b('Keep conversations going easily with Et toi ? / Et vous ?', 'Relancez facilement la discussion avec Et toi ? / Et vous ?'),
      b('Use Bon, je dois y aller before saying goodbye.', 'Annoncez votre départ avec Bon, je dois y aller.'),
      b('Finish warmly: À demain !, À bientôt !, Bonne journée !', 'Terminez chaleureusement : À demain !, À bientôt !, Bonne journée !'),
    ],
    [
      ['Et toi ?', b('And you?', 'question de relance')],
      ['ce week-end', b('this weekend', 'samedi et dimanche prochains')],
      ['Je dois y aller', b('I have to go', 'il faut que je parte')],
      ['À bientôt !', b('See you soon!', 'au revoir jusqu’à la prochaine fois')],
      ['Bonne journée !', b('Have a nice day!', 'souhait poli en journée')],
    ],
  ),
];

export default lessons;
