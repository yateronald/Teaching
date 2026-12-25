import type { CourseAbout } from '../../types';
import { b, card, conj, culture, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'The fide test shows how well you manage daily life in French-speaking Switzerland: the dentist, the commune, the shop, the property manager. This course is for people who live in Switzerland and aim for level A2. You start with the oral: describe a picture, talk about your habits, telephone for an appointment. Then you read a letter, fill in a form and answer an e-mail. The format was checked in December 2026 in the official fide handbook of May 2026: check it again before you register.',
    'Le test fide montre comment vous vous débrouillez dans la vie quotidienne en Suisse romande : chez le dentiste, à la commune, au magasin, avec la régie. Ce cours s’adresse aux personnes qui vivent en Suisse et visent le niveau A2. Vous commencez par l’oral : décrire une image, parler de vos habitudes, téléphoner pour un rendez-vous. Ensuite, vous lisez une lettre, remplissez un formulaire et répondez à un e-mail. Le format a été vérifié en décembre 2026 dans le manuel officiel fide de mai 2026 : vérifiez-le encore avant de vous inscrire.',
  ),
  outcomes: [
    b('Describe a picture of daily life', 'Décrire une image de la vie quotidienne'),
    b('Make, move or cancel an appointment by phone', 'Prendre, déplacer ou annuler un rendez-vous par téléphone'),
    b('Understand prices, days and times with Swiss words', 'Comprendre les prix, les jours et les heures avec les mots suisses'),
    b('Answer a short e-mail point by point', 'Répondre à un court e-mail, point par point'),
  ],
};

const C = 'fide-a2';
export default [
  lesson(C, 1, ['fide-a2-describe-and-talk', 'fide-a2-decrire-et-parler'],
    b('Describe a picture, talk about yourself', 'Décrire une image, parler de soi'),
    b('The first and the last speaking tasks: a picture, then your daily life.', 'La première et la dernière tâche de l’oral : une image, puis votre quotidien.'),
    [b('Know the parts of the test', 'Connaître les parties du test'), b('Say where, who and what', 'Dire où, qui et quoi'), b('Talk about habits and about last weekend', 'Parler de ses habitudes et du week-end passé')],
    13,
    [
      exam(b('The fide test in one table', 'Le test fide en un tableau'), b('You do not register for a level. The oral starts with A2 tasks. Then the examiners recommend easier tasks (A1) or harder tasks (B1), but the final choice is yours. Swiss words are accepted: you lose no points for them.', 'On ne s’inscrit pas pour un niveau. L’oral commence par des tâches A2. Ensuite, les examinateurs vous conseillent des tâches plus faciles (A1) ou plus difficiles (B1), mais c’est vous qui décidez. Les mots suisses sont acceptés, sans perte de points.'), {
        table: {
          head: [b('Part', 'Partie'), b('Time', 'Durée'), b('At level A2', 'Au niveau A2')],
          rows: [
            [b('Speaking', 'Parler'), b('about 15 min', 'environ 15 min'), b('a picture, a phone call, your daily life', 'une image, un appel, votre quotidien')],
            [b('Understanding', 'Comprendre'), b('about 15 min', 'environ 15 min'), b('short recordings; you choose a picture', 'de courts enregistrements ; vous choisissez une image')],
            [b('Reading and writing', 'Lire et écrire'), '60 min', b('a letter, a form, notices, an e-mail', 'une lettre, un formulaire, des annonces, un e-mail')],
          ],
        },
      }),
      card(b('A picture in four steps', 'Une image en quatre étapes'), b('Always follow the same order: **where, who, what they are doing, what you think**. Four short sentences are enough to start.', 'Suivez toujours le même ordre : **où, qui, ce que font les gens, ce que vous pensez**. Quatre phrases courtes suffisent pour commencer.'), {
        ex: [
          ['C’est dans une buanderie.', 'It is in a laundry room.'],
          ['Il y a une dame et un jeune homme.', 'There is a lady and a young man.'],
          ['La dame montre la machine à son voisin.', 'The lady is showing the machine to her neighbour.'],
          ['Je pense que la machine ne marche pas.', 'I think that the machine is not working.'],
        ],
      }),
      gap(P.completeText, 'Sur l’image, on ___ un arrêt de bus. ___ gauche, une dame regarde l’horaire. Un homme court ___ le bus est déjà là. Je pense ___ le chauffeur va l’attendre.', ['voit', 'À', 'parce que', 'que'], {
        choices: [['voit', 'regarde', 'voir'], ['À', 'Dans', 'Sur'], ['parce que', 'pour', 'avec'], ['que', 'de', 'à']],
        tr: 'In the picture, we can see a bus stop. On the left, a lady is looking at the timetable. A man is running because the bus is already there. I think that the driver is going to wait for him.',
      }),
      mc(b('« What can you see in this picture? » Which answer is best?', '« Que voyez-vous sur cette image ? » Quelle réponse est la meilleure ?'), [
        'C’est à la poste. Une dame envoie un grand paquet.',
        'C’est une belle image. J’aime beaucoup les couleurs.',
        'La poste, la dame, le paquet, le guichet, l’argent.',
        'Je vais à la poste le lundi, après mon travail.',
      ], { explain: b('Say the place, then a person and an action. A list of words is only level A1.', 'Dites le lieu, puis une personne et une action. Une liste de mots, c’est seulement le niveau A1.') }),
      culture(b('Words you hear in French-speaking Switzerland', 'Les mots de la Suisse romande'), b('You may hear these words at the shop or at the test. For 80, it depends on the canton: **huitante** in Vaud, Fribourg and Valais, **quatre-vingts** in Geneva for example.', 'Vous pouvez entendre ces mots au magasin ou au test. Pour 80, cela dépend du canton : **huitante** dans les cantons de Vaud, de Fribourg et du Valais, **quatre-vingts** à Genève par exemple.'), {
        table: {
          head: [b('In Switzerland', 'En Suisse'), b('In France', 'En France')],
          rows: [
            ['septante (70), nonante (90)', 'soixante-dix, quatre-vingt-dix'],
            ['le déjeuner, le dîner, le souper', 'le petit-déjeuner, le déjeuner, le dîner'],
            ['un natel', 'un portable'],
            ['en action', 'en promotion'],
          ],
        },
      }),
      hear('Bonjour, monsieur. Ce natel coûte deux cent nonante-neuf francs. L’autre, à côté, est en action cette semaine : il coûte cent septante-cinq francs. La garantie est de deux ans pour les deux. Vous voulez les essayer ?', b('How much is the phone « en action »?', 'Combien coûte le natel en action ?'), [
        b('175 francs', '175 francs'),
        b('299 francs', '299 francs'),
        b('165 francs', '165 francs'),
        b('275 francs', '275 francs'),
      ], { voice: 'f', explain: b('septante-cinq = 75. « En action » means at a special price.', 'septante-cinq = 75. « En action » veut dire : à un prix spécial.') }),
      pairs(b('What does the examiner want to know?', 'Que veut savoir l’examinatrice ?'), [
        ['Qu’est-ce que vous faites le dimanche ?', b('a habit', 'une habitude')],
        ['Qu’est-ce que vous avez fait dimanche passé ?', b('an event in the past', 'un événement passé')],
        ['Qu’est-ce que vous préférez, le bus ou le vélo ?', b('a preference', 'une préférence')],
        ['Comment est-ce que vous préparez cette soupe ?', b('the steps of an action', 'les étapes d’une action')],
      ]),
      ord(P.order, 'D’abord, je coupe les légumes, puis je les mets dans l’eau.', { tr: 'First, I cut the vegetables, then I put them in the water.', explain: b('d’abord, puis, à la fin: three small words to explain how you do something.', 'd’abord, puis, à la fin : trois petits mots pour expliquer comment on fait.') }),
      dlg(b('Talking about your shopping', 'Parler de ses courses'), b('The third speaking task: a short talk with the examiner.', 'La troisième tâche de l’oral : une petite discussion avec l’examinatrice.'), [['Vous', 'm'], ['L’examinatrice', 'f']], [
        [1, 'Parlez-moi de vos courses. Où est-ce que vous achetez à manger ?', 'Tell me about your shopping. Where do you buy food?'],
        [0, { options: ['En semaine, je vais au magasin près de la gare. Le samedi, je vais au marché.', 'Oui, j’achète à manger pour ma famille, et j’achète aussi à boire le samedi.', 'Le magasin est très grand et il y a beaucoup de légumes, de fruits et de pain.'], explain: b('The question is « où »: give a place, then a second one.', 'La question est « où » : donnez un lieu, puis un deuxième.') }],
        [1, 'Et qu’est-ce que vous préférez ?', 'And which do you prefer?'],
        [0, { options: ['Je préfère le marché, parce que les légumes sont frais.', 'Je vais au marché avec ma femme et mes deux enfants.', 'Le marché est le samedi matin, de huit heures à midi.'], explain: b('A preference + parce que + a reason.', 'Une préférence + parce que + une raison.') }],
        [1, 'Qu’est-ce que vous avez fait samedi passé ?', 'What did you do last Saturday?'],
        [0, { options: ['J’ai invité des amis et nous avons mangé une fondue.', 'Je vais inviter des amis et nous allons manger une fondue.', 'J’invite souvent des amis et nous mangeons une fondue.'], explain: b('samedi passé = use the passé composé.', 'samedi passé = on utilise le passé composé.') }],
        [1, 'Merci, c’est très clair.', 'Thank you, that is very clear.'],
      ]),
      say('Samedi passé, j’ai acheté des légumes au marché et j’ai préparé une soupe.', 'Last Saturday, I bought vegetables at the market and I made a soup.'),
    ],
    [
      b('Picture: where, who, what they are doing, what I think.', 'Image : où, qui, ce qu’ils font, ce que je pense.'),
      b('Habit = present. Last Saturday = passé composé.', 'Habitude = présent. Samedi passé = passé composé.'),
      b('septante = 70, huitante = 80, nonante = 90.', 'septante = 70, huitante = 80, nonante = 90.'),
    ],
    [['une buanderie', b('a shared laundry room', 'pièce commune où l’on lave le linge')], ['l’horaire', b('the timetable', 'la liste des heures')], ['un natel', b('a mobile phone (Switzerland)', 'un téléphone portable, en Suisse')], ['en action', b('on special offer (Switzerland)', 'à un prix spécial, en Suisse')], ['samedi passé', b('last Saturday', 'le samedi avant aujourd’hui')]],
  ),

  lesson(C, 2, ['fide-a2-phone-for-an-appointment', 'fide-a2-telephoner-pour-un-rendez-vous'],
    b('Appointments by phone', 'Les rendez-vous par téléphone'),
    b('The phone task, from « bonjour » to « bonne journée »: make, move or cancel.', 'La tâche du téléphone, de « bonjour » à « bonne journée » : prendre, déplacer ou annuler.'),
    [b('Start and end a call', 'Commencer et finir un appel'), b('Give a reason', 'Donner une raison'), b('Ask the other person to repeat', 'Faire répéter')],
    13,
    [
      card(b('A call in five sentences', 'Un appel en cinq phrases'), b('At the test, the examiner plays the other person. Say **who you are** and **why you are calling** without waiting for questions.', 'Au test, l’examinatrice joue le rôle de l’autre personne. Dites **qui vous êtes** et **pourquoi vous appelez**, sans attendre les questions.'), {
        ex: [
          ['Bonjour madame, ici Ana Costa.', 'Hello madam, this is Ana Costa.'],
          ['Je vous appelle parce que mon fils a mal aux dents.', 'I am calling because my son has toothache.'],
          ['Est-ce que vous avez une place mercredi après-midi ?', 'Do you have a free slot on Wednesday afternoon?'],
          ['Donc, c’est mercredi à quinze heures trente.', 'So, it is Wednesday at half past three.'],
          ['Merci beaucoup, bonne journée !', 'Thank you very much, have a good day!'],
        ],
      }),
      dlg(b('At the dentist’s: a call', 'Appel au cabinet dentaire'), b('Your son has toothache. You call the dentist.', 'Votre fils a mal aux dents. Vous appelez le dentiste.'), [['Vous', 'f'], ['L’assistant', 'm']], [
        [1, 'Cabinet dentaire, bonjour.', 'Dental practice, hello.'],
        [0, { options: ['Bonjour, ici Ana Costa. Je voudrais un rendez-vous pour mon fils.', 'Bonjour, ici mon fils. Je suis un rendez-vous pour le dentiste.', 'Bonjour, vous êtes le dentiste ? Mon fils s’appelle Tiago.'], explain: b('Your name first, then the reason for your call.', 'D’abord votre nom, puis la raison de l’appel.') }],
        [1, 'Oui, madame. C’est pour un contrôle ou il a mal ?', 'Yes, madam. Is it for a check-up or is he in pain?'],
        [0, { options: ['Il a mal depuis hier soir. Est-ce que c’est possible aujourd’hui ?', 'Oui, c’est pour un contrôle. Il n’a pas mal, tout va très bien.', 'Il a huit ans et il va à l’école. C’est possible aujourd’hui ?'], explain: b('Your son is in pain: say so, and say since when. « Depuis hier soir » = it started yesterday evening and it goes on.', 'Votre fils a mal : dites-le, et dites depuis quand. « Depuis hier soir » = cela a commencé hier soir et cela continue.') }],
        [1, 'Aujourd’hui, c’est complet. Demain, j’ai une place à onze heures dix.', 'Today is full. Tomorrow, I have a slot at ten past eleven.'],
        [0, { options: ['D’accord, demain à onze heures dix. C’est noté, merci.', 'D’accord, aujourd’hui à onze heures dix. C’est noté, merci.', 'D’accord, demain à dix heures onze. C’est noté, merci.'], explain: b('Repeat the day and the time: it is the best way to avoid a mistake.', 'Répétez le jour et l’heure : c’est le meilleur moyen d’éviter une erreur.') }],
        [1, 'Parfait. Apportez sa carte d’assurance, s’il vous plaît. Bonne journée !', 'Perfect. Please bring his insurance card. Have a good day!'],
        [0, 'Merci, au revoir et bonne journée.', 'Thank you, goodbye and have a good day.'],
      ], true),
      gap(b('Make, move or cancel? Choose the right verb.', 'Prendre, déplacer ou annuler ? Choisissez le bon verbe.'), 'Jeudi, je dois travailler. Je voudrais ___ mon rendez-vous à vendredi. Mon amie n’a plus mal : elle veut ___ son rendez-vous. Mon mari n’a pas encore de date : il veut ___ un rendez-vous.', ['déplacer', 'annuler', 'prendre'], {
        choices: [['déplacer', 'annuler', 'prendre'], ['annuler', 'prendre', 'arriver'], ['prendre', 'annuler', 'déplacer']],
        tr: 'On Thursday, I have to work. I would like to move my appointment to Friday. My friend is no longer in pain: she wants to cancel her appointment. My husband does not have a date yet: he wants to make an appointment.',
      }),
      sort(b('When do you hear it in a call?', 'Quand entend-on cette phrase dans un appel ?'), [b('at the start', 'au début'), b('in the middle', 'au milieu'), b('at the end', 'à la fin')], [
        ['Cabinet médical, bonjour.', 0],
        ['Bonjour, ici Yonas Tesfay.', 0],
        ['Plutôt le matin ou l’après-midi ?', 1],
        ['Vendredi, ça vous convient ?', 1],
        ['Alors c’est noté, à vendredi !', 2],
        ['Bonne journée, au revoir.', 2],
      ]),
      hear('Bonjour monsieur Tesfay, ici le cabinet médical. La doctoresse Rey est malade cette semaine. Votre rendez-vous de mardi est donc annulé. Nous avons une place mardi prochain, à la même heure. Rappelez-nous avant vendredi, s’il vous plaît, pour dire si cela vous convient.', b('What must Mr Tesfay do?', 'Que doit faire monsieur Tesfay ?'), [
        b('Call back before Friday', 'Rappeler avant vendredi'),
        b('Come on Tuesday this week', 'Venir mardi cette semaine'),
        b('Look for another doctor', 'Chercher un autre médecin'),
        b('Come at a different time', 'Venir à une autre heure'),
      ], { voice: 'f2', explain: b('« Rappelez-nous avant vendredi » tells him what to do. In Switzerland, people often say « la doctoresse ».', '« Rappelez-nous avant vendredi » dit ce qu’il doit faire. En Suisse, on dit souvent « la doctoresse ».') }),
      hear('Pour votre nouveau permis, venez au guichet avec votre passeport, une photo et votre contrat de bail. Le guichet est ouvert tous les matins, sauf le mercredi. Vous ne pouvez pas payer par carte : prenez de l’argent liquide, s’il vous plaît.', b('How can you pay?', 'Comment peut-on payer ?'), [
        b('In cash', 'En argent liquide'),
        b('By card', 'Par carte'),
        b('On the internet', 'Sur internet'),
        b('With an invoice', 'Avec une facture'),
      ], { voice: 'm', explain: b('« Vous ne pouvez pas… par carte ». Listen for « ne… pas » before you choose.', '« Vous ne pouvez pas… par carte ». Écoutez bien « ne… pas » avant de choisir.') }),
      tip(b('You did not understand? Say so!', 'Vous n’avez pas compris ? Dites-le !'), b('On the phone, it is normal to ask someone to repeat, and it is part of level A2. These sentences show that you can manage. In the listening part of the test, you can also hear each recording a second time.', 'Au téléphone, il est normal de faire répéter, et cela fait partie du niveau A2. Ces phrases montrent que vous savez vous débrouiller. Dans la partie « Comprendre » du test, vous pouvez aussi écouter chaque enregistrement une deuxième fois.'), {
        ex: [
          ['Pardon, vous pouvez répéter plus lentement, s’il vous plaît ?', 'Sorry, can you repeat more slowly, please?'],
          ['C’est mardi ou jeudi ?', 'Is it Tuesday or Thursday?'],
          ['Vous pouvez épeler le nom de la rue, s’il vous plaît ?', 'Can you spell the name of the street, please?'],
        ],
      }),
      mc(P.best, [
        'Le quatorze, je travaille le matin. C’est possible après seize heures ?',
        'Le quatorze à huit heures, c’est parfait pour moi. Merci beaucoup !',
        'Je travaille le matin dans un restaurant, et j’aime bien mon travail.',
        'Non, ce n’est pas possible. Je ne veux pas venir. Au revoir, madame.',
      ], { fr: 'On vous dit : « Je vous propose le quatorze à huit heures. » Mais vous travaillez le matin.', explain: b('Explain the problem, then propose another time. A « non » alone stops the conversation.', 'Expliquez le problème, puis proposez une autre heure. Un « non » seul arrête la conversation.') }),
      conj('devoir', b('present', 'présent'), [['je', 'dois'], ['tu', 'dois'], ['il/elle', 'doit'], ['nous', 'devons'], ['vous', 'devez'], ['ils/elles', 'doivent']], { given: [0], explain: b('« Je dois » + infinitive is the easiest way to give a reason: Je dois travailler.', '« Je dois » + infinitif : c’est la façon la plus simple de donner une raison. Je dois travailler.') }),
      say('Je voudrais déplacer mon rendez-vous, parce que je dois travailler ce jour-là.', 'I would like to move my appointment, because I have to work that day.'),
    ],
    [
      b('Name, reason, question, repeat the time, goodbye.', 'Nom, raison, question, répéter l’heure, au revoir.'),
      b('prendre, déplacer, annuler un rendez-vous.', 'prendre, déplacer, annuler un rendez-vous.'),
      b('A problem + another idea: « C’est possible après seize heures ? »', 'Un problème + une autre idée : « C’est possible après seize heures ? »'),
    ],
    [['déplacer', b('to move, to reschedule', 'changer le jour ou l’heure')], ['annuler', b('to cancel', 'dire que l’on ne vient pas')], ['complet', b('full', 'sans place libre')], ['ça me convient', b('that suits me', 'c’est bien pour moi')], ['l’argent liquide', b('cash', 'les billets et les pièces')]],
  ),

  lesson(C, 3, ['fide-a2-letters-forms-emails', 'fide-a2-lettres-formulaires-e-mails'],
    b('Letters, forms and e-mails', 'Lettres, formulaires et e-mails'),
    b('Find the useful information fast, then answer an e-mail in three points.', 'Trouver vite l’information utile, puis répondre à un e-mail en trois points.'),
    [b('Read a letter from the commune', 'Lire une lettre de la commune'), b('Write questions in a form', 'Écrire des questions dans un formulaire'), b('Answer the property manager’s e-mail', 'Répondre à l’e-mail de la régie')],
    13,
    [
      card(b('Read with a question in your head', 'Lire avec une question en tête'), b('You do not have to understand every word. Read the question first, then look for **a number, a day, a place or a name** in the text.', 'Vous n’avez pas besoin de comprendre tous les mots. Lisez d’abord la question, puis cherchez dans le texte **un nombre, un jour, un lieu ou un nom**.'), {
        table: {
          head: [b('Question', 'Question'), b('Look for…', 'Cherchez…')],
          rows: [
            ['Quand ?', 'le mercredi, dès le 1er mars, jusqu’au 30 juin'],
            ['Combien ?', '15 francs, gratuit, par mois'],
            ['Où ?', 'au guichet, à la Maison de quartier'],
            ['Que faire ?', 'Merci de… / Vous devez… / Apportez…'],
          ],
        },
      }),
      doc({ look: 'letter', title: b('Letter from the commune', 'Lettre de la commune'), text: 'Chères habitantes, chers habitants,\n\nDès le 1er mars, la déchetterie change d’horaire. Elle est ouverte le mercredi de 13 h 30 à 18 h et le samedi de 8 h à 12 h.\n\nPour entrer, il faut une carte. Elle est gratuite. Vous pouvez la demander au guichet de la commune, avec une pièce d’identité.\n\nMeilleures salutations\nL’administration communale' },
        b('How do you get the card?', 'Comment obtenir la carte ?'), [
          b('You ask for it at the commune’s counter', 'On la demande au guichet de la commune'),
          b('You pay for it at the recycling centre', 'On la paie à l’entrée de la déchetterie'),
          b('You receive it by post on 1 March', 'On la reçoit par la poste le 1er mars'),
          b('You order it on the commune’s website', 'On la commande sur le site de la commune'),
        ], { explain: b('« Vous pouvez la demander au guichet » : « la » is the card.', '« Vous pouvez la demander au guichet » : « la » remplace la carte.') }),
      doc({ look: 'ad', title: b('Two notices', 'Deux annonces'), text: 'A. Cours de français, niveau A2\nLundi et jeudi, de 19 h à 20 h 30\nGarderie gratuite pour les enfants\n15 francs par cours, inscription par téléphone\n\nB. Café français\nVenez parler avec nous !\nMardi, de 14 h à 15 h 30, à la Maison de quartier\nGratuit, sans inscription' },
        b('Mirela works in the afternoon and has two small children. Which notice is for her?', 'Mirela travaille l’après-midi et a deux petits enfants. Quelle annonce est pour elle ?'), [
          'L’annonce A, parce qu’il y a une garderie le soir.',
          'L’annonce A, parce que le cours est gratuit le soir.',
          'L’annonce B, parce qu’il y a une garderie gratuite.',
          'L’annonce B, parce que le café français est le soir.',
        ], { explain: b('Check two things: the time and the children. The course costs 15 francs, but the childcare is free.', 'Vérifiez deux choses : l’heure et les enfants. Le cours coûte 15 francs, mais la garderie est gratuite.') }),
      gap(b('Complete the « Questions and remarks » box of a form.', 'Complétez la case « Questions et remarques » d’un formulaire.'), 'Je voudrais inscrire mon fils au cours de natation. Il ___ huit ans et il n’a pas ___ problème de santé. Est-ce que le cours ___ avant dix-sept heures ? Merci de me ___ par e-mail.', ['a', 'de', 'commence', 'répondre'], {
        choices: [['a', 'est', 'fait'], ['de', 'du', 'le'], ['commence', 'commencer', 'commencez'], ['répondre', 'réponds', 'répondez']],
        tr: 'I would like to register my son for the swimming course. He is eight and has no health problems. Does the course start before five o’clock? Please answer me by e-mail.',
        explain: b('avoir huit ans; ne… pas de; merci de + infinitive.', 'avoir huit ans ; ne… pas de ; merci de + infinitif.'),
      }),
      trap(b('jeudi or le jeudi?', 'jeudi ou le jeudi ?'), b('A small word changes the meaning. And never write « sur le lundi »: French uses no preposition here.', 'Un petit mot change le sens. Et n’écrivez jamais « sur le lundi » : ici, il n’y a pas de préposition.'), {
        ex: [
          ['Je viens jeudi.', b('I am coming on Thursday. (one time, this week)', 'une seule fois, cette semaine')],
          ['Je travaille le jeudi.', b('I work on Thursdays. (every week)', 'chaque semaine')],
          ['Le rendez-vous est le jeudi quatre mars.', b('The appointment is on Thursday 4 March. (one date)', 'une date précise')],
        ],
      }),
      mc(P.meaning, [
        b('It is closed every Tuesday.', 'Elle est fermée chaque mardi.'),
        b('It is closed only this Tuesday.', 'Elle est fermée seulement ce mardi.'),
        b('It was closed last Tuesday.', 'Elle était fermée mardi passé.'),
        b('It is open only on Tuesday.', 'Elle est ouverte seulement le mardi.'),
      ], { fr: 'La régie est fermée le mardi.', explain: b('le + day, without a date = every week.', 'le + jour, sans date = chaque semaine.') }),
      hear('Bonjour, ici Luca Moretti, de la régie. Un technicien vient chez vous jeudi matin, entre neuf heures et onze heures, pour contrôler le chauffage. Vous devez être à la maison. Si ce n’est pas possible, répondez à notre e-mail et proposez un autre jour.', b('Why is the technician coming?', 'Pourquoi le technicien vient-il ?'), [
        b('To check the heating', 'Pour contrôler le chauffage'),
        b('To change a window', 'Pour changer une fenêtre'),
        b('To view the empty flat', 'Pour visiter l’appartement vide'),
        b('To set up the internet', 'Pour installer internet'),
      ], { voice: 'm2', explain: b('pour + infinitive gives the purpose: pour contrôler. In Switzerland, « la régie » manages the building for the owner.', 'pour + infinitif donne le but : pour contrôler. En Suisse, la régie s’occupe de l’immeuble pour le propriétaire.') }),
      card(b('An e-mail in five lines', 'Un e-mail en cinq lignes'), b('The task gives you three points. Write one or two sentences for each point, and do not forget the first and the last line: they count too.', 'La consigne donne trois points. Écrivez une ou deux phrases pour chaque point, et n’oubliez pas la première et la dernière ligne : elles comptent aussi.'), {
        table: {
          head: [b('Line', 'Ligne'), b('Example', 'Exemple')],
          rows: [
            [b('Greeting', 'Salutation'), 'Bonjour Madame, / Bonjour Monsieur Moretti,'],
            [b('Point 1: the problem', 'Point 1 : le problème'), 'Malheureusement, je ne peux pas…, parce que…'],
            [b('Point 2: another day', 'Point 2 : un autre jour'), 'Est-ce que vous pouvez venir… ?'],
            [b('Point 3: a question', 'Point 3 : une question'), 'J’ai aussi une question : …'],
            [b('End', 'Fin'), 'Meilleures salutations'],
          ],
        },
      }),
      ord(P.order, 'Est-ce que vous pouvez venir vendredi après seize heures ?', { tr: 'Can you come on Friday after four o’clock?', alt: ['Est-ce que vous pouvez venir après seize heures vendredi ?', 'Est-ce que vendredi vous pouvez venir après seize heures ?', 'Est-ce que vendredi après seize heures vous pouvez venir ?'] }),
      write(b('Your e-mail (40 to 70 words)', 'Votre e-mail (40 à 70 mots)'), b('Answer the « régie »: you cannot be at home on Thursday morning (say why), propose another day, and ask one question about your flat.', 'Répondez à la régie : vous ne pouvez pas être à la maison jeudi matin (dites pourquoi), proposez un autre jour et posez une question sur votre appartement.'), 40, 70, [
        b('A greeting and a closing line', 'Une salutation au début et à la fin'),
        b('A reason with parce que', 'Une raison avec parce que'),
        b('Another day and a time', 'Un autre jour et une heure'),
        b('One question about the flat', 'Une question sur l’appartement'),
      ], 'Bonjour Monsieur Moretti,\n\nMerci pour votre e-mail. Malheureusement, je ne peux pas être à la maison jeudi matin, parce que je travaille jusqu’à quatorze heures. Est-ce que le technicien peut venir vendredi après seize heures ?\n\nJ’ai aussi une question : le radiateur de la chambre fait du bruit. Est-ce qu’il peut le contrôler ?\n\nMeilleures salutations\n\nNadia Haddad', { phrases: ['Malheureusement, je ne peux pas…', 'Est-ce que le technicien peut venir… ?', 'Meilleures salutations'] }),
    ],
    [
      b('Read the question first, then look for a number, a day, a place.', 'Lisez d’abord la question, puis cherchez un nombre, un jour, un lieu.'),
      b('jeudi = this Thursday. le jeudi = every Thursday.', 'jeudi = ce jeudi. le jeudi = chaque jeudi.'),
      b('E-mail: greeting, three points, « Meilleures salutations ».', 'E-mail : salutation, trois points, « Meilleures salutations ».'),
    ],
    [['la commune', b('the municipality', 'la ville ou le village et son administration')], ['la régie', b('the property management office (Switzerland)', 'bureau qui s’occupe de l’immeuble, en Suisse')], ['la déchetterie', b('the recycling centre', 'lieu où l’on apporte les déchets à trier et à recycler')], ['une garderie', b('a childcare service', 'lieu où l’on garde les enfants')], ['le chauffage', b('the heating', 'ce qui donne de la chaleur à la maison')]],
  ),
];
