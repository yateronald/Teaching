import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At level B1, the fide test no longer asks you only to get by: you explain, compare and defend an idea. This course uses the situations of adult life in French-speaking Switzerland: a meeting with a teacher, a change of working hours, damp in the flat, a question about your town. It is useful for people who are preparing for naturalisation or an early C permit. The format and the levels were checked in December 2026 in the official fide handbook and on the federal website of the SEM: check them again before you register.',
    'Au niveau B1, le test fide ne demande plus seulement de se débrouiller : il faut expliquer, comparer et défendre une idée. Ce cours s’appuie sur la vie adulte en Suisse romande : un entretien avec une enseignante, un changement d’horaire, de l’humidité dans l’appartement, une question sur votre commune. Il est utile à ceux qui préparent une naturalisation ou un permis C anticipé. Le format et les niveaux ont été vérifiés en décembre 2026 dans le manuel officiel fide et sur le site fédéral du SEM : vérifiez-les encore avant de vous inscrire.',
  ),
  outcomes: [
    b('Describe an experience with details and a result', 'Raconter une expérience avec des détails et un résultat'),
    b('Explain a procedure step by step', 'Expliquer une démarche étape par étape'),
    b('Weigh the pros and cons of a situation', 'Peser les avantages et les inconvénients d’une situation'),
    b('Write a firm, polite letter to the property manager (« la régie »)', 'Écrire une lettre ferme et polie à la régie'),
  ],
};

const C = 'fide-b1';
export default [
  lesson(C, 1, ['fide-b1-parents-and-school', 'fide-b1-les-parents-et-l-ecole'],
    b('Parents and school: tell and explain', 'Les parents et l’école : raconter et expliquer'),
    b('Describe an experience with details, then explain how a procedure works.', 'Raconter une expérience avec des détails, puis expliquer une démarche.'),
    [b('Know what changes at B1', 'Savoir ce qui change au B1'), b('Describe an experience from the start to the conclusion', 'Raconter une expérience du début à la conclusion'), b('Put the steps in order', 'Mettre les étapes dans l’ordre')],
    13,
    [
      exam(b('What changes at B1', 'Ce qui change au niveau B1'), b('For ordinary naturalisation, the federal rules ask for at least **B1 in speaking and A2 in writing**; a canton can ask for more. At the test, everybody starts with the A2 speaking tasks. Then, at B1, you **discuss two topics of your choice**. In listening, the A2 recordings still come with pictures; for the B1 recordings, there are none: **you answer aloud**.', 'Pour la naturalisation ordinaire, les règles fédérales demandent au minimum **le B1 à l’oral et le A2 à l’écrit** ; un canton peut demander plus. Au test, tout le monde commence par les tâches orales A2. Ensuite, au B1, vous **discutez de deux sujets au choix**. Pour la compréhension, les enregistrements de niveau A2 ont encore des images ; pour ceux de niveau B1, il n’y en a plus : **vous répondez à voix haute**.'), {
        table: {
          head: [b('Kind of topic', 'Type de sujet'), b('Example', 'Exemple')],
          rows: [
            [b('An experience', 'Une expérience'), 'Racontez la première journée d’école de votre enfant.'],
            [b('A procedure', 'Une démarche'), 'Comment inscrit-on un enfant à une activité ?'],
            [b('The pros and cons of a situation', 'Le pour et le contre d’une situation'), 'Travailler le soir : quels avantages, quels inconvénients ?'],
            [b('An imaginary situation', 'Une situation imaginaire'), 'Si vous pouviez changer une chose dans votre commune, que feriez-vous ?'],
          ],
        },
      }),
      card(b('A story in five moments', 'Une histoire en cinq moments'), b('At A2, you say what happened. At B1, you add **how you reacted, how it ended and what you learned**.', 'Au A2, on dit ce qui s’est passé. Au B1, on ajoute **sa réaction, la fin et ce que l’on a compris**.'), {
        ex: [
          ['C’était en août, mon fils entrait à l’école.', b('It was August, and my son was starting school. (situation)', 'la situation')],
          ['Le deuxième jour, il a refusé d’y aller.', b('On the second day, he refused to go. (event)', 'l’événement')],
          ['Je ne savais pas quoi faire, alors j’ai téléphoné à la maîtresse.', b('I did not know what to do, so I phoned the teacher. (reaction)', 'la réaction')],
          ['Finalement, tout s’est arrangé en deux semaines.', b('In the end, everything was sorted out in two weeks. (result)', 'le résultat')],
          ['J’ai compris qu’il ne fallait pas attendre pour demander de l’aide.', b('I understood that you should not wait to ask for help. (lesson)', 'la leçon')],
        ],
      }),
      gap(P.completeText, 'Quand nous sommes arrivés à Fribourg, mon fils ne ___ pas un mot de français. Il ___ souvent seul à la récréation. Un jour, un camarade l’___ à jouer au football. Ce soir-là, mon fils ___ rentré tout content.', ['parlait', 'était', 'a invité', 'est'], {
        choices: [['parlait', 'a parlé', 'parlera'], ['était', 'est', 'sera'], ['a invité', 'invitait', 'invitera'], ['est', 'a', 'sera']],
        tr: 'When we arrived in Fribourg, my son did not speak a word of French. He was often alone at break time. One day, a classmate invited him to play football. That evening, my son came home very happy.',
        explain: b('« souvent » : a repeated situation, imparfait. « Un jour » : an event, passé composé.', '« souvent » : une situation répétée, imparfait. « Un jour » : un événement, passé composé.'),
      }),
      hear('Bonjour monsieur, ici madame Rochat, l’enseignante de Lina. Rassurez-vous, il n’y a rien de grave. Lina travaille bien, mais depuis deux semaines, elle s’endort parfois en classe. J’aimerais vous rencontrer pour comprendre ce qui se passe et chercher une solution avec vous. Seriez-vous libre lundi, après seize heures ?', b('Why does the teacher want a meeting?', 'Pourquoi l’enseignante veut-elle un entretien ?'), [
        b('Lina seems tired in class', 'Lina semble fatiguée en classe'),
        b('Lina’s marks are falling', 'Les notes de Lina baissent'),
        b('Lina is absent on Mondays', 'Lina est absente le lundi'),
        b('Lina argues with a classmate', 'Lina se dispute avec un camarade'),
      ], { voice: 'f', explain: b('« Lina travaille bien, mais… » : the reason comes after « mais ».', '« Lina travaille bien, mais… » : la raison arrive après « mais ».') }),
      dlg(b('The meeting with the teacher', 'L’entretien avec l’enseignante'), b('You are Lina’s father. Monday, 4.15 p.m.', 'Vous êtes le père de Lina. Lundi, 16 h 15.'), [['Vous', 'm'], ['Madame Rochat', 'f']], [
        [1, 'Merci d’être venu. Comment cela se passe-t-il le soir, à la maison ?', 'Thank you for coming. How are things in the evening, at home?'],
        [0, { options: ['Elle s’endort tard, parce que son petit frère pleure beaucoup.', 'Elle est à la maison le soir, avec sa mère et son petit frère.', 'Cela se passe très bien, merci. Et vous, à la maison ?'], explain: b('Answer the real question: what could explain her tiredness?', 'Répondez à la vraie question : qu’est-ce qui peut expliquer la fatigue ?') }],
        [1, 'Je comprends mieux. En classe, elle est fatiguée et elle participe moins.', 'I understand better. In class, she is tired and takes part less.'],
        [0, { options: ['Qu’est-ce que vous nous conseillez de faire ?', 'Pourtant, ses camarades sont fatigués aussi.', 'C’est à l’école de trouver une solution, non ?'], explain: b('Ask for advice: it keeps the door open.', 'Demandez un conseil : cela garde le dialogue ouvert.') }],
        [1, 'Elle pourrait faire ses devoirs ici, après l’école, dans une salle calme.', 'She could do her homework here, after school, in a quiet room.'],
        [0, { options: ['C’est une bonne idée. Comment faut-il faire pour l’inscrire ?', 'C’est une bonne idée, mais les devoirs sont trop longs.', 'C’est une bonne idée. Je ferai donc ses devoirs ce soir.'], explain: b('Accept, then ask about the next step.', 'Acceptez, puis demandez l’étape suivante.') }],
        [1, 'Je vous donne le formulaire. On se revoit dans un mois pour faire le point ?', 'I will give you the form. Shall we meet again in a month to see how it is going?'],
        [0, 'Volontiers. Merci beaucoup de m’avoir reçu.', 'Gladly. Thank you very much for seeing me.'],
      ]),
      hear('Pour inscrire votre enfant à l’accueil parascolaire, remplissez d’abord le formulaire en ligne. Vous recevrez une confirmation, mais attention : elle ne garantit pas encore une place. Les familles dont les deux parents travaillent sont prioritaires. La réponse définitive arrive par courrier, au plus tard à la mi-juin.', b('When do parents really know if they have a place?', 'Quand les parents savent-ils vraiment s’ils ont une place ?'), [
        b('When the letter arrives', 'Quand la lettre arrive'),
        b('When the form is sent', 'Quand le formulaire est envoyé'),
        b('When they get the confirmation', 'Quand ils reçoivent la confirmation'),
        b('When both of them have a job', 'Quand ils ont tous les deux un emploi'),
      ], { voice: 'm', explain: b('The confirmation « ne garantit pas encore une place ». « Définitive » = final. « L’accueil parascolaire » = childcare outside school hours.', 'La confirmation « ne garantit pas encore une place ». « Définitive » = qui ne changera plus. « L’accueil parascolaire » = la garde des enfants en dehors des heures d’école.') }),
      card(b('Explaining a procedure', 'Expliquer une démarche'), b('« D’abord, ensuite, à la fin » is a good start. At B1, also show **what depends on what**.', '« D’abord, ensuite, à la fin », c’est un bon début. Au B1, montrez aussi **ce qui dépend de quoi**.'), {
        ex: [
          ['Avant d’inscrire un enfant, il faut choisir les jours.', 'Before registering a child, you have to choose the days.'],
          ['Une fois que le dossier est complet, on l’envoie.', 'Once the file is complete, you send it.'],
          ['Après avoir reçu la réponse, on paie la facture.', 'After receiving the answer, you pay the bill.'],
          ['S’il manque un document, la commune nous écrit.', 'If a document is missing, the commune writes to us.'],
        ],
      }),
      ord(P.order, 'Une fois que le formulaire est signé, il faut le renvoyer à l’école.', { tr: 'Once the form is signed, you have to send it back to the school.', explain: b('une fois que = when this step is finished.', 'une fois que = quand cette étape est terminée.') }),
      mc(b('« How do you register a child for a sport? » Which answer is best?', '« Comment inscrit-on un enfant à un sport ? » Quelle réponse est la meilleure ?'), [
        'On téléphone au club, puis on fait un cours d’essai avant de payer.',
        'Le sport est important pour la santé et pour le moral des enfants.',
        'Mon fils a commencé le football l’an dernier et il adore son équipe.',
        'L’inscription coûte cher, et beaucoup de familles ne sont pas contentes.',
      ], { explain: b('« Comment » asks for steps, not for an opinion or a memory. Listen to the first word of the question.', '« Comment » demande des étapes, pas un avis ni un souvenir. Écoutez bien le premier mot de la question.') }),
      say('Au début, j’avais un peu peur, mais finalement, tout s’est bien passé.', 'At first, I was a little afraid, but in the end, everything went well.'),
    ],
    [
      b('Experience: situation, event, reaction, result, lesson.', 'Expérience : situation, événement, réaction, résultat, leçon.'),
      b('Procedure: avant de, une fois que, après avoir, s’il manque.', 'Démarche : avant de, une fois que, après avoir, s’il manque.'),
      b('The first word of the question tells you what is expected.', 'Le premier mot de la question dit ce que l’on attend.'),
    ],
    [['un entretien', b('a meeting, an interview', 'rencontre pour parler d’un sujet')], ['s’arranger', b('to work out', 'aller mieux, se régler')], ['prioritaire', b('having priority', 'qui passe avant les autres')], ['faire le point', b('to take stock', 'voir où l’on en est')], ['la récréation', b('break time', 'pause à l’école')]],
  ),

  lesson(C, 2, ['fide-b1-work-pros-and-cons', 'fide-b1-travail-avantages-et-inconvenients'],
    b('Work: compare, negotiate, advise', 'Le travail : comparer, négocier, conseiller'),
    b('Compare the pros and cons, follow instructions and advise a friend by e-mail.', 'Comparer le pour et le contre, suivre des consignes et conseiller une amie par e-mail.'),
    [b('Show two sides of a situation', 'Montrer les deux côtés d’une situation'), b('Understand written instructions exactly', 'Comprendre exactement des consignes écrites'), b('Give advice with a reason', 'Donner un conseil avec une raison')],
    13,
    [
      card(b('The pros and cons, then your choice', 'Le pour et le contre, puis votre choix'), b('Do not just make a list. **Link** the two sides, then say which one matters more for you.', 'Ne faites pas seulement une liste. **Reliez** les deux côtés, puis dites lequel compte le plus pour vous.'), {
        ex: [
          ['L’avantage, c’est que je finis tôt.', 'The advantage is that I finish early.'],
          ['Par contre, je dois me lever à quatre heures.', 'On the other hand, I have to get up at four o’clock.'],
          ['D’un côté, je gagne plus ; de l’autre, je vois moins ma famille.', 'On the one hand, I earn more; on the other, I see my family less.'],
          ['Tout compte fait, ce rythme me convient.', 'All things considered, this rhythm suits me.'],
        ],
      }),
      sort(b('Advantage, disadvantage or condition?', 'Avantage, inconvénient ou condition ?'), [b('advantage', 'avantage'), b('disadvantage', 'inconvénient'), b('condition', 'condition')], [
        ['Le dimanche, on est mieux payé.', 0],
        ['Je peux aller chercher mes enfants à l’école.', 0],
        ['Le trajet dure une heure et demie.', 1],
        ['Le travail de nuit me fatigue beaucoup.', 1],
        ['J’accepte, à condition de finir à dix-sept heures.', 2],
        ['C’est d’accord, si l’entreprise paie la formation.', 2],
      ]),
      gap(P.completeText, 'Mon nouveau travail est bien payé. ___, les horaires changent chaque semaine. ___ ma femme travaille aussi, nous devons tout organiser. J’ai ___ demandé un planning un mois à l’avance.', ['Par contre', 'Comme', 'donc'], {
        choices: [['Par contre', 'Donc', 'Par exemple'], ['Comme', 'Pourtant', 'Malgré'], ['donc', 'parce que', 'car']],
        tr: 'My new job is well paid. On the other hand, the hours change every week. As my wife works too, we have to organise everything. So I have asked for a schedule one month in advance.',
      }),
      hear('Salut, c’est Dario. J’ai un petit service à te demander. Je travaille samedi, mais ma sœur se marie ce jour-là. Est-ce que tu pourrais me remplacer ? En échange, je travaillerais dimanche à ta place. La cheffe est d’accord, mais elle veut un message de nous deux avant mercredi.', b('What does the boss want?', 'Que veut la cheffe ?'), [
        b('A message from both colleagues', 'Un message des deux collègues'),
        b('An invitation to the wedding', 'Une invitation au mariage'),
        b('Dario to work on Saturday', 'Que Dario travaille samedi'),
        b('A meeting before Wednesday', 'Une réunion avant mercredi'),
      ], { voice: 'm2', explain: b('« un message de nous deux » : from Dario and from you.', '« un message de nous deux » : de Dario et de vous.') }),
      doc({ look: 'notice', title: b('Instructions for staff', 'Consignes pour le personnel'), text: 'En cas de maladie\n\n1. Téléphonez à votre responsable avant le début de votre horaire. Un message écrit ne suffit pas.\n\n2. À partir du troisième jour d’absence, envoyez un certificat médical au service du personnel.\n\n3. La veille de votre retour, prévenez votre responsable.\n\nSi vous tombez malade pendant vos vacances, annoncez-le aussi tout de suite.', source: b('Example of company rules', 'Exemple de règlement d’entreprise') },
        b('Which summary is correct?', 'Quel résumé est correct ?'), [
          b('You call first; the certificate is needed from the third day.', 'On appelle d’abord ; le certificat est demandé dès le troisième jour.'),
          b('You write first; the certificate is needed from the first day.', 'On écrit d’abord ; le certificat est demandé dès le premier jour.'),
          b('You call on the third day; the certificate is given on your return.', 'On appelle le troisième jour ; le certificat se donne au retour.'),
          b('You call first; during the holidays, there is nothing to announce.', 'On appelle d’abord ; pendant les vacances, il n’y a rien à annoncer.'),
        ], { explain: b('In this type of task, one false detail makes the whole summary wrong. Check each half of the sentence.', 'Dans ce type de tâche, un seul détail faux rend tout le résumé faux. Vérifiez chaque moitié de la phrase.') }),
      dlg(b('Asking to work fewer hours', 'Demander à baisser son taux d’activité'), b('In Switzerland, working time is given as a percentage: « le taux d’activité ».', 'En Suisse, le temps de travail s’exprime en pour cent : c’est le taux d’activité.'), [['Vous', 'f2'], ['Le responsable', 'm']], [
        [0, 'Merci de me recevoir. J’aimerais vous parler de mon taux d’activité.', 'Thank you for seeing me. I would like to talk to you about my working hours.'],
        [1, 'Je vous écoute. Actuellement, vous êtes à cent pour cent, n’est-ce pas ?', 'I am listening. At the moment, you are full-time, aren’t you?'],
        [0, { options: ['Oui. Je voudrais passer à quatre-vingts pour cent, car je commence une formation.', 'Oui, je travaille beaucoup et je suis fatiguée. Je voudrais travailler moins.', 'Oui, à cent pour cent. J’aime mon travail et mes collègues sont gentils.'], explain: b('A clear request (how much) and a reason.', 'Une demande claire (combien) et une raison.') }],
        [1, 'Quel jour voudriez-vous avoir congé ? Le vendredi m’inquiète un peu : nous avons beaucoup de livraisons.', 'Which day would you like to have off? Friday worries me a little: we have a lot of deliveries.'],
        [0, { options: ['Je comprends. Je pourrais avoir congé le lundi, qui est plus calme.', 'Je comprends. Mais les livraisons ne sont pas mon problème, vous savez.', 'Je comprends. Le vendredi est aussi le jour que je préfère prendre.'], explain: b('Show that you understand, then offer a solution.', 'Montrez que vous comprenez, puis proposez une solution.') }],
        [1, 'Le lundi, c’est possible. Et pour combien de temps ?', 'Monday is possible. And for how long?'],
        [0, { options: ['Pour un an. On pourrait faire le point après trois mois.', 'Depuis trois ans et demi, à la même place et au même poste.', 'Dès le premier mars, si vous êtes d’accord avec le lundi.'], explain: b('« Pour combien de temps ? » asks for a length of time, not a start.', '« Pour combien de temps ? » demande une durée, pas un début.') }],
        [1, 'Cela me semble raisonnable. Envoyez-moi votre demande par écrit.', 'That seems reasonable. Send me your request in writing.'],
      ]),
      doc({ look: 'ad', title: b('Two job offers', 'Deux offres d’emploi'), text: 'A. Restaurant d’entreprise cherche aide de cuisine, 60 %\nDu lundi au vendredi, de 8 h à 13 h\nPas de travail le week-end\nDébutants acceptés\n\nB. Hôtel de montagne cherche aide de cuisine, 100 %\nDe décembre à avril, week-ends compris\nLogement et repas offerts\nPremière expérience souhaitée' },
        b('Who would offer B suit best?', 'À qui l’offre B conviendrait-elle le mieux ?'), [
          b('To someone who is free in winter and needs a place to stay', 'À une personne libre en hiver qui cherche un logement'),
          b('To someone who looks after their children in the afternoon', 'À une personne qui garde ses enfants l’après-midi'),
          b('To someone who wants to work all through the year', 'À une personne qui veut travailler toute l’année'),
          b('To someone who has a match every weekend', 'À une personne qui a un match tous les week-ends'),
        ], { explain: b('The contract runs from December to April, weekends included, but housing is provided.', 'Le contrat va de décembre à avril, week-ends compris, mais le logement est fourni.') }),
      card(b('Giving advice to a friend', 'Conseiller un ami'), b('Four useful ways to start a sentence. After « à ta place », use the **conditionnel**.', 'Quatre débuts de phrase utiles. Après « à ta place », on emploie le **conditionnel**.'), {
        ex: [
          ['À ta place, je choisirais la première offre.', 'If I were you, I would choose the first offer.'],
          ['Je te conseille de téléphoner demain.', 'I advise you to phone tomorrow.'],
          ['Ce serait mieux pour les enfants.', 'It would be better for the children.'],
          ['Le seul inconvénient, c’est le trajet.', 'The only disadvantage is the journey.'],
        ],
      }),
      write(b('Your e-mail to Selam (70 to 110 words)', 'Votre e-mail à Selam (70 à 110 mots)'), b('Your friend Selam has two children at school and no experience in a kitchen. She is hesitating between two jobs as a kitchen assistant. Offer A: a company restaurant, Monday to Friday, 8 a.m. to 1 p.m., beginners accepted. Offer B: a mountain hotel, full-time, December to April, weekends included, housing and meals provided. Write to her: say which one you would choose, give two reasons, mention something good about the other offer, and offer your help.', 'Votre amie Selam a deux enfants à l’école et aucune expérience en cuisine. Elle hésite entre deux emplois d’aide de cuisine. Offre A : un restaurant d’entreprise, du lundi au vendredi, de 8 h à 13 h, débutants acceptés. Offre B : un hôtel de montagne, à plein temps, de décembre à avril, week-ends compris, logement et repas offerts. Écrivez-lui : dites laquelle vous choisiriez, donnez deux raisons, citez un point positif de l’autre offre et proposez votre aide.'), 70, 110, [
        b('A friendly opening and ending', 'Une formule amicale au début et à la fin'),
        b('Advice in the conditionnel', 'Un conseil au conditionnel'),
        b('Two reasons linked to her life', 'Deux raisons liées à sa vie'),
        b('One good point of the other offer', 'Un point positif de l’autre offre'),
      ], 'Salut Selam,\n\nMerci pour ton message. J’ai bien lu les deux offres. À ta place, je choisirais le restaurant d’entreprise, parce que tu finirais à treize heures et que tu pourrais aller chercher les enfants à l’école. En plus, on accepte les débutants.\n\nC’est vrai que l’hôtel offre le logement et un plein temps, mais c’est seulement pour l’hiver, et tu travaillerais le week-end.\n\nJe te conseille de téléphoner demain matin. Si tu veux, on peut préparer l’entretien ensemble jeudi soir.\n\nÀ bientôt,\nAmina', { phrases: ['À ta place, je choisirais…', 'C’est vrai que… mais…', 'Si tu veux, on peut…'] }),
    ],
    [
      b('Link the two sides: l’avantage, par contre, tout compte fait.', 'Reliez les deux côtés : l’avantage, par contre, tout compte fait.'),
      b('In instructions, check every detail: who, when, how.', 'Dans des consignes, vérifiez chaque détail : qui, quand, comment.'),
      b('Advice: à ta place + conditionnel; je te conseille de + infinitive.', 'Conseil : à ta place + conditionnel ; je te conseille de + infinitif.'),
    ],
    [['le taux d’activité', b('the working-time percentage (Switzerland)', 'part du temps de travail, en pour cent')], ['à condition de', b('provided that', 'seulement si')], ['la veille', b('the day before', 'le jour d’avant')], ['tout compte fait', b('all things considered', 'après avoir réfléchi à tout')], ['prévenir', b('to let know, to warn', 'informer avant')]],
  ),

  lesson(C, 3, ['fide-b1-housing-problem-and-opinion', 'fide-b1-logement-et-opinion'],
    b('A housing problem, and your opinion', 'Un problème de logement, et votre opinion'),
    b('Complain and stay polite, then say what you would change in your town.', 'Se plaindre en restant poli, puis dire ce que vous changeriez dans votre commune.'),
    [b('Report a problem with facts', 'Signaler un problème avec des faits'), b('Write a formal letter', 'Écrire une lettre formelle'), b('Say what you would change', 'Dire ce que vous changeriez')],
    13,
    [
      card(b('Firm and polite: five moves', 'Ferme et poli : cinq étapes'), b('It is easy to ignore an angry person. Precise facts call for an answer. Keep the same order on the phone and in a letter.', 'Il est facile de ne pas écouter une personne en colère. Des faits précis, eux, demandent une réponse. Gardez le même ordre au téléphone et dans une lettre.'), {
        table: {
          head: [b('Move', 'Étape'), b('Example', 'Exemple')],
          rows: [
            [b('The fact, with a date', 'Le fait, avec une date'), 'Depuis le 10 janvier, le mur de la chambre est humide.'],
            [b('The effect', 'La conséquence'), 'Nous ne pouvons plus utiliser cette pièce.'],
            [b('What you have done', 'Ce que vous avez fait'), 'J’ai déjà téléphoné deux fois.'],
            [b('What you ask for', 'Ce que vous demandez'), 'Je vous demande de faire réparer ce mur.'],
            [b('A deadline', 'Un délai'), 'Je vous remercie de me répondre d’ici au 15 février.'],
          ],
        },
      }),
      pairs(P.match, [
        ['le bail', b('the lease', 'le contrat de location')],
        ['l’état des lieux', b('the inspection of the flat', 'visite pour noter les défauts du logement')],
        ['le locataire', b('the tenant', 'personne qui paie un loyer')],
        ['la fuite d’eau', b('the water leak', 'eau qui coule où il ne faut pas')],
      ]),
      hear('Excusez-moi de vous déranger. C’est au sujet de la buanderie. Mardi, c’était mon jour, mais quelqu’un a laissé son linge dans la machine jusqu’à midi. Je ne dis pas que c’est vous ! Je voudrais seulement que chacun respecte le planning, sinon tout le monde perd du temps.', b('What does the neighbour want?', 'Que veut la voisine ?'), [
        b('Everyone to respect the timetable', 'Que chacun respecte le planning'),
        b('You to apologise to her', 'Que vous lui présentiez des excuses'),
        b('A second washing machine', 'Une deuxième machine à laver'),
        b('To change her washing day', 'Changer son jour de lessive'),
      ], { voice: 'f2', explain: b('« Je voudrais que chacun respecte… » is the request. She says clearly that she is not accusing you.', '« Je voudrais que chacun respecte… » est la demande. Elle dit clairement qu’elle ne vous accuse pas.') }),
      dlg(b('At the « régie » counter', 'Au guichet de la régie'), b('There is damp in your son’s bedroom.', 'Il y a de l’humidité dans la chambre de votre fils.'), [['Vous', 'm'], ['L’employée', 'f']], [
        [1, 'Bonjour, monsieur. Que puis-je faire pour vous ?', 'Hello, sir. What can I do for you?'],
        [0, { options: ['Bonjour, madame. Depuis trois semaines, il y a des taches d’humidité dans une chambre.', 'Bonjour, madame. Votre immeuble est en très mauvais état et personne ne fait rien.', 'Bonjour, madame. Je cherche une chambre plus grande et moins humide, s’il vous plaît.'], explain: b('A fact and a length of time. No accusation.', 'Un fait et une durée. Pas d’accusation.') }],
        [1, 'Est-ce que vous aérez bien l’appartement ? Le problème vient souvent de là.', 'Do you air the flat properly? The problem often comes from that.'],
        [0, { options: ['Oui, j’ouvre les fenêtres matin et soir, et pourtant les taches grandissent.', 'Oui, il fait froid et mon fils n’aime pas quand les fenêtres sont ouvertes.', 'Non, je ne savais pas, et d’ailleurs ce n’est pas à moi de faire cela.'], explain: b('Say what you already do. « Et pourtant » shows that the cause is somewhere else.', 'Dites ce que vous faites déjà. « Et pourtant » montre que la cause est ailleurs.') }],
        [1, 'Je note. Nous enverrons quelqu’un dès que possible.', 'I am making a note. We will send someone as soon as possible.'],
        [0, { options: ['Merci. Pourriez-vous me donner une date ? Mon fils tousse la nuit.', 'Merci beaucoup, prenez votre temps, ce n’est pas très urgent.', 'Si personne ne vient demain, je ne paie plus mon loyer.'], explain: b('Ask for a date and give the reason. A threat blocks the discussion.', 'Demandez une date et donnez la raison. Une menace bloque la discussion.') }],
        [1, 'Un spécialiste peut passer jeudi, à dix heures.', 'A specialist can come on Thursday at ten o’clock.'],
        [0, 'Parfait. Je vous enverrai aussi des photos et une confirmation par e-mail.', 'Perfect. I will also send you some photos and a confirmation by e-mail.'],
      ]),
      write(b('The letter (80 to 120 words)', 'La lettre (80 à 120 mots)'), b('The specialist came, but no work has started. Write to the « régie »: describe the problem and its effects, say what has already been done, and ask for repairs by a certain date.', 'Le spécialiste est venu, mais les travaux n’ont pas commencé. Écrivez à la régie : décrivez le problème et ses conséquences, dites ce qui a déjà été fait et demandez une réparation avant une date précise.'), 80, 120, [
        b('A polite, formal opening and ending', 'Une formule de politesse au début et à la fin'),
        b('Dates and facts', 'Des dates et des faits'),
        b('A clear request', 'Une demande claire'),
        b('A calm tone', 'Un ton calme'),
      ], 'Madame, Monsieur,\n\nJe suis locataire d’un appartement de trois pièces, à la rue du Midi 12, au deuxième étage. Depuis le 10 janvier, des taches d’humidité apparaissent sur le mur d’une chambre, alors que j’ouvre les fenêtres matin et soir.\n\nUn spécialiste est venu le 5 février, mais les travaux n’ont toujours pas commencé. Or mon fils dort dans cette pièce et il tousse de plus en plus.\n\nJe vous demande donc de faire réparer ce mur d’ici à la fin du mois. Je vous remercie de me proposer une date par écrit.\n\nMeilleures salutations\n\nTomasz Nowak', { phrases: ['Je suis locataire de…', 'Depuis le…,', 'Je vous demande donc de…', 'Je vous remercie de…'] }),
      card(b('Imagine and explain', 'Imaginer et expliquer'), b('**Si + imparfait, conditionnel.** Give the idea, then the effect, then a limit: a balanced opinion also takes the difficulties into account.', '**Si + imparfait, conditionnel.** Donnez l’idée, puis l’effet, puis une limite : un avis nuancé tient aussi compte des difficultés.'), {
        ex: [
          ['Si je pouvais changer une chose, j’ouvrirais une salle pour les jeunes.', 'If I could change one thing, I would open a room for young people.'],
          ['Ils auraient un endroit pour se retrouver.', 'They would have a place to meet.'],
          ['Bien sûr, il faudrait trouver de l’argent.', 'Of course, money would have to be found.'],
        ],
      }),
      gap(b('Complete with the imparfait or the conditionnel.', 'Complétez avec l’imparfait ou le conditionnel.'), 'Si le loyer ___ (augmenter), nous ___ (devoir) chercher un logement plus petit. Mais si ma femme ___ (trouver) un emploi ici, nous ___ (rester) dans le quartier.', ['augmentait', 'devrions', 'trouvait', 'resterions'], { tr: 'If the rent went up, we would have to look for smaller accommodation. But if my wife found a job here, we would stay in the area.', explain: b('In a hypothesis, the part that starts with « si » is never in the conditionnel: si + imparfait, then the conditionnel in the other part.', 'Dans une hypothèse, la partie qui commence par « si » n’est jamais au conditionnel : si + imparfait, puis le conditionnel dans l’autre partie.') }),
      mc(b('« Should cars be banned from the town centre? » Which answer is best?', '« Faut-il interdire les voitures au centre-ville ? » Quelle réponse est la meilleure ?'), [
        'Plutôt oui : l’air serait meilleur, mais il faudrait prévoir les livraisons.',
        'Oui, parce que je n’aime pas les voitures, et mes voisins non plus.',
        'Ça dépend des villes, des gens, des voitures et des moments de la journée.',
        'Dans ma ville, il y a des voitures, des bus, des vélos et des piétons.',
      ], { explain: b('An opinion, an effect in the conditionnel, a limit. The other answers only give a preference, avoid the question or describe the town.', 'Un avis, un effet au conditionnel, une limite. Les autres réponses donnent seulement une préférence, évitent la question ou décrivent la ville.') }),
      trap(b('A text learned by heart', 'Un texte appris par cœur'), b('The examiner asks open questions and follows your answers. A text learned by heart no longer helps you at the first « Pourquoi ? ». Prepare **ideas and true examples from your life**, and practise saying them in different words. If you lose a word, go on: « Je ne trouve pas le mot, mais c’est une chose qui sert à… »', 'L’examinateur pose des questions ouvertes et suit vos réponses. Un texte appris par cœur ne vous aide plus dès le premier « Pourquoi ? ». Préparez **des idées et de vrais exemples de votre vie**, et entraînez-vous à les dire avec des mots différents. S’il vous manque un mot, continuez : « Je ne trouve pas le mot, mais c’est une chose qui sert à… »')),
      say('Si je pouvais changer une chose dans mon quartier, j’ajouterais des arbres et des bancs.', 'If I could change one thing in my neighbourhood, I would add trees and benches.'),
    ],
    [
      b('Fact, effect, what you have done, request, deadline.', 'Fait, conséquence, démarche déjà faite, demande, délai.'),
      b('Si + imparfait, conditionnel.', 'Si + imparfait, conditionnel.'),
      b('Opinion = idea + effect + limit.', 'Opinion = idée + effet + limite.'),
    ],
    [['l’humidité', b('damp', 'eau dans l’air ou dans les murs')], ['aérer', b('to air (a room)', 'ouvrir les fenêtres pour changer l’air')], ['d’ici à', b('by (a date)', 'au plus tard à cette date')], ['la régie', b('the property management agency (Switzerland)', 'agence qui gère des immeubles, en Suisse')], ['prévoir', b('to plan for', 'penser à l’avance')]],
  ),
];
