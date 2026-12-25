import type { CourseAbout } from '../../types';
import { b, card, conj, dlg, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In the GCSE French speaking test, you talk about pictures and act out a short scene. This course is for students aged 14 to 16 who take the new AQA or Pearson Edexcel exam, in place since summer 2026. You learn to describe people, places and actions, to guess what the picture does not show, to develop an answer with a reason and a second time frame, and to answer English instructions in French. The pictures are described in words. The rules were checked on both official websites in December 2026. Ask your teacher which board you take.',
    'À l’oral du GCSE de français, on parle d’images et on joue une scène. Ce cours s’adresse aux élèves de 14 à 16 ans qui passent le nouvel examen AQA ou Pearson Edexcel, en place depuis l’été 2026. Vous apprenez à décrire les personnes, le lieu et l’action, à deviner ce que l’image ne montre pas, à développer une réponse avec une raison et un deuxième temps, et à répondre en français à une consigne en anglais. Les photos sont décrites en mots. Les règles ont été vérifiées sur les sites officiels en décembre 2026. Demandez à votre professeur quel examen vous passez.',
  ),
  outcomes: [
    b('Describe a picture: people, place, action', 'Décrire une image : les personnes, le lieu, l’action'),
    b('Say what you guess and what you think', 'Dire ce que l’on devine et ce que l’on pense'),
    b('Develop an answer with the past or the future', 'Développer une réponse avec le passé ou le futur'),
    b('Play a scene from instructions written in English', 'Jouer une scène à partir de consignes en anglais'),
  ],
};

const C = 'gcse-photo-roleplay';
export default [
  lesson(C, 1, ['describe-a-picture', 'decrire-une-image'],
    b('Describe a picture', 'Décrire une image'),
    b('Who, where, what: a simple order that always gives you something to say.', 'Qui, où, quoi : un ordre simple qui donne toujours quelque chose à dire.'),
    [b('Start with a full sentence', 'Commencer par une phrase complète'), b('Say where things are', 'Dire où sont les choses'), b('Guess and give an opinion', 'Deviner et donner son avis')],
    13,
    [
      exam(b('What your board asks', 'Ce que demande votre examen'), b('You have **15 minutes** to prepare the whole speaking test, and you may write notes. No dictionary.', 'Vous avez **15 minutes** pour préparer tout l’oral et vous pouvez écrire des notes. Pas de dictionnaire.'), {
        table: {
          head: ['', 'AQA', 'Pearson Edexcel'],
          rows: [
            [b('Pictures', 'Images'), b('Two photos: you talk about both.', 'Deux photos : on parle des deux.'), b('Two pictures: you choose one.', 'Deux images : on en choisit une.')],
            [b('What to say', 'Que dire'), b('At least one thing about each photo', 'Au moins une chose sur chaque photo'), b('The people, the place and the activity', 'Les personnes, le lieu et l’activité')],
            [b('Then', 'Ensuite'), b('A conversation on the theme', 'Une conversation sur le thème'), b('Two questions, then a conversation', 'Deux questions, puis une conversation')],
          ],
        },
      }),
      card(b('Who, where, what', 'Qui, où, quoi'), b('Use the **present tense**. Start with « Sur la photo, il y a… » or « Sur la photo, on voit… ». Then answer three questions: who, where, what are they doing?', 'Utilisez le **présent**. Commencez par « Sur la photo, il y a… » ou « Sur la photo, on voit… ». Répondez ensuite à trois questions : qui, où, que font-ils ?'), {
        ex: [
          ['Sur la photo, il y a trois jeunes.', 'In the photo there are three young people.'],
          ['Ils sont dans un parc, près d’un lac.', 'They are in a park, near a lake.'],
          ['Une fille prend une photo.', 'A girl is taking a photo.'],
          ['Au fond, on voit des arbres.', 'In the background you can see trees.'],
        ],
      }),
      card(b('Picture 1, in words', 'L’image 1, avec des mots'), b('Imagine this picture. Two adults and two children are having lunch in a garden. The father is serving some salad. The little girl is laughing. The sun is shining. On the left, a dog is sleeping under a tree. Now use it for the next two exercises.', 'Imaginez cette image. Deux adultes et deux enfants déjeunent dans un jardin. Le père sert de la salade. La petite fille rit. Le soleil brille. À gauche, un chien dort sous un arbre. Utilisez cette image pour les deux exercices suivants.')),
      sort(b('Does the sentence match picture 1?', 'La phrase correspond-elle à l’image 1 ?'), [b('yes', 'oui'), b('no', 'non')], [
        ['Il y a quatre personnes.', 0],
        ['La famille mange au restaurant.', 1],
        ['Le père sert de la salade.', 0],
        ['Il pleut.', 1],
        ['Un chien dort sous un arbre.', 0],
        ['La petite fille pleure.', 1],
      ]),
      gap(b('Complete the description of picture 1.', 'Complétez la description de l’image 1.'), 'Sur la photo, il y ___ quatre personnes. Elles sont ___ un jardin. À ___, un chien dort sous un arbre. Il fait ___.', ['a', 'dans', 'gauche', 'beau'], {
        choices: [['a', 'est', 'ont'], ['dans', 'sur', 'chez'], ['gauche', 'droite', 'milieu'], ['beau', 'bien', 'gris']],
        tr: 'In the photo there are four people. They are in a garden. On the left, a dog is sleeping under a tree. The weather is nice.',
        hint: b('In picture 1, the sun is shining and the dog is on the left.', 'Dans l’image 1, le soleil brille et le chien est du côté gauche.'),
        explain: b('« Il y a » never changes: one person or ten, it is always « il y a ».', '« Il y a » ne change jamais : une personne ou dix, c’est toujours « il y a ».'),
      }),
      card(b('Say what you guess', 'Dire ce que l’on devine'), b('A picture does not tell everything. Guess, and show that you are guessing. It gives you two or three more sentences.', 'Une image ne dit pas tout. Devinez, et montrez que vous devinez. Cela vous donne deux ou trois phrases de plus.'), {
        ex: [
          ['Ils ont l’air contents.', 'They look happy.'],
          ['C’est peut-être un anniversaire.', 'Perhaps it is a birthday.'],
          ['Je pense qu’ils sont en vacances.', 'I think they are on holiday.'],
          ['À mon avis, c’est une bonne idée de manger dehors.', 'In my opinion, it is a good idea to eat outside.'],
        ],
      }),
      hear('Sur la photo, on voit deux garçons dans une gare. Le garçon à droite porte un gros sac bleu et il regarde son téléphone. Il y a beaucoup de monde. À mon avis, ils attendent un train parce qu’ils partent en vacances.', b('Which picture is she describing?', 'Quelle image décrit-elle ?'), [
        b('Two boys waiting in a station', 'Deux garçons qui attendent dans une gare'),
        b('Two boys running on a beach', 'Deux garçons qui courent sur une plage'),
        b('Two boys reading in a library', 'Deux garçons qui lisent à la bibliothèque'),
        b('Two boys packing their bags', 'Deux garçons qui préparent leurs sacs'),
      ], { voice: 'f', explain: b('She follows the order who, where, what, then she guesses with « À mon avis ».', 'Elle suit l’ordre qui, où, quoi, puis elle devine avec « À mon avis ».') }),
      mc(b('Which is the best first sentence?', 'Quelle est la meilleure première phrase ?'), ['Sur la photo, il y a des élèves dans une cour.', 'Photo, élèves, cour, beaucoup de soleil.', 'Je suis des élèves dans la cour du collège.', 'Sur la photo, des élèves dans une grande cour.'], { explain: b('A sentence needs a verb: « il y a », « on voit », « ils jouent ». Two of the others have no verb.', 'Une phrase a besoin d’un verbe : « il y a », « on voit », « ils jouent ». Deux des autres n’en ont pas.') }),
      ord(P.order, 'Au fond, on voit une petite maison avec un jardin.', { tr: 'In the background you can see a small house with a garden.' }),
      say('Au premier plan, une fille joue de la guitare. Elle a l’air contente.', 'In the foreground, a girl is playing the guitar. She looks happy.', { tip: b('« plan » has the nasal « an »: do not say the n.', '« plan » a le son « an » : ne dites pas le n.') }),
    ],
    [
      b('Who, where, what: always in the same order.', 'Qui, où, quoi : toujours dans le même ordre.'),
      b('Every sentence has a verb in the present.', 'Chaque phrase a un verbe au présent.'),
      b('Guess with « Je pense que… » or « peut-être ».', 'Devinez avec « Je pense que… » ou « peut-être ».'),
    ],
    [['au premier plan', b('in the foreground', 'devant, sur l’image')], ['au fond', b('in the background', 'loin derrière, sur l’image')], ['avoir l’air', b('to look, to seem', 'sembler')], ['peut-être', b('perhaps', 'c’est possible')], ['il y a beaucoup de monde', b('it is crowded', 'il y a beaucoup de personnes')]],
  ),

  lesson(C, 2, ['from-the-photo-to-the-conversation', 'de-la-photo-a-la-conversation'],
    b('From the photo to the conversation', 'De la photo à la conversation'),
    b('Link two photos, then develop your answers with the past and the future.', 'Relier deux photos, puis développer ses réponses avec le passé et le futur.'),
    [b('Compare two photos simply', 'Comparer deux photos simplement'), b('Move between past, present and future', 'Passer du présent au passé et au futur'), b('Keep a conversation going', 'Faire durer une conversation')],
    13,
    [
      card(b('Two photos, one theme', 'Deux photos, un thème'), b('With AQA the two photos share a theme, for example free time. Say something about **each** photo, then link them. With Pearson Edexcel, choose the picture for which you know the most words.', 'Avec AQA, les deux photos ont un thème commun, par exemple les loisirs. Dites quelque chose sur **chaque** photo, puis reliez-les. Avec Pearson Edexcel, choisissez l’image pour laquelle vous connaissez le plus de mots.'), {
        ex: [
          ['Sur la première photo, des jeunes font du vélo.', 'In the first photo, some young people are cycling.'],
          ['Sur la deuxième photo, une famille regarde un film.', 'In the second photo, a family is watching a film.'],
          ['Les deux photos montrent des loisirs.', 'Both photos show leisure activities.'],
          ['Moi, je préfère la première, parce que j’aime être dehors.', 'I prefer the first one, because I like being outside.'],
        ],
      }),
      gap(P.completeText, 'Sur la ___ photo, des jeunes nagent dans la mer. Sur la deuxième photo, une fille ___ un livre dans sa chambre. ___ deux photos montrent des loisirs. Moi, je ___ la mer, parce que j’adore l’eau.', ['première', 'lit', 'Les', 'préfère'], {
        choices: [['première', 'premier', 'premières'], ['lit', 'lis', 'lire'], ['Les', 'La', 'Le'], ['préfère', 'préfères', 'préférer']],
        tr: 'In the first photo, some young people are swimming in the sea. In the second photo, a girl is reading a book in her bedroom. Both photos show leisure activities. I prefer the sea, because I love water.',
        explain: b('« une photo » is feminine: la première photo.', '« une photo » est féminin : la première photo.'),
      }),
      card(b('Answer, reason, another tense', 'Réponse, raison, autre temps'), b('With Pearson Edexcel, the conversation covers the past, the present and the future. With AQA, a second tense is not compulsory, but it makes your answer richer. In both cases, add one sentence about **last week** or **next year**.', 'Avec Pearson Edexcel, la conversation porte sur le passé, le présent et le futur. Avec AQA, un deuxième temps n’est pas obligatoire, mais il enrichit votre réponse. Dans les deux cas, ajoutez une phrase sur **la semaine dernière** ou **l’année prochaine**.'), {
        ex: [
          ['J’aime la cuisine, parce que c’est créatif.', b('I like cooking, because it is creative. (answer and reason)', 'réponse et raison')],
          ['Samedi dernier, j’ai préparé un gâteau.', b('Last Saturday, I made a cake. (past)', 'passé')],
          ['L’été prochain, je vais travailler dans un café.', b('Next summer, I am going to work in a café. (future)', 'futur')],
        ],
      }),
      sort(b('Past, present or future?', 'Passé, présent ou futur ?'), [b('past', 'passé'), b('present', 'présent'), b('future', 'futur')], [
        ['J’ai joué au tennis dimanche.', 0],
        ['Je vais au collège à pied.', 1],
        ['Je vais voir mes cousins.', 2],
        ['C’était amusant.', 0],
        ['Je fais mes devoirs le soir.', 1],
        ['Je vais étudier l’histoire.', 2],
      ], { explain: b('« Je vais » + a place = present. « Je vais » + a verb = future.', '« Je vais » + un lieu = présent. « Je vais » + un verbe = futur.') }),
      conj('faire', b('passé composé', 'passé composé'), [['j’', 'ai fait'], ['tu', 'as fait'], ['elle', 'a fait'], ['nous', 'avons fait'], ['vous', 'avez fait'], ['ils', 'ont fait']], { given: [0], explain: b('« fait » does not change here: only « avoir » changes.', '« fait » ne change pas ici : seul « avoir » change.') }),
      hear('D’habitude, je passe mes vacances chez mes grands-parents, à la campagne. L’année dernière, nous avons visité la Bretagne et il a plu tous les jours ! Cet été, je vais aller au Maroc avec mon meilleur ami. J’ai vraiment envie de voir le désert.', b('Where is he going this summer?', 'Où va-t-il cet été ?'), [
        b('To Morocco', 'Au Maroc'),
        b('To Brittany', 'En Bretagne'),
        b('To his grandparents’ house', 'Chez ses grands-parents'),
        b('To the seaside in France', 'Au bord de la mer, en France'),
      ], { voice: 'm2', explain: b('Three places, three times: usually, last year, this summer. The time words give you the answer.', 'Trois lieux, trois moments : d’habitude, l’année dernière, cet été. Les mots de temps donnent la réponse.') }),
      mc(b('The teacher asks: « Tu aimes ton collège ? » Which answer best shows your level?', 'Le professeur demande : « Tu aimes ton collège ? » Quelle réponse montre le mieux votre niveau ?'), [
        'Oui, surtout le dessin. Hier, nous avons peint un portrait.',
        'Oui, j’aime bien mon collège. Il est bien et je l’aime bien.',
        'Oui, j’aime mon collège. Il est très grand et très moderne.',
        'Oui, mon collège est super et les professeurs sont super.',
      ], { explain: b('An opinion, a precise example and a second tense. The other answers stay in the present and give no example.', 'Un avis, un exemple précis et un deuxième temps. Les autres réponses restent au présent et ne donnent pas d’exemple.') }),
      dlg(b('The conversation', 'La conversation'), b('The theme is free time.', 'Le thème : les loisirs.'), [['Vous', 'f'], ['Le professeur', 'm']], [
        [1, 'Qu’est-ce que tu aimes faire après le collège ?', 'What do you like doing after school?'],
        [0, { options: ['J’aime dessiner, parce que ça me détend.', 'Après le collège, il est quatre heures.', 'J’aimais mon collège l’année dernière.'], explain: b('A clear answer, then « parce que ».', 'Une réponse claire, puis « parce que ».') }],
        [1, 'Et qu’est-ce que tu as fait le week-end dernier ?', 'And what did you do last weekend?'],
        [0, { options: ['Samedi, je suis allée au marché et j’ai acheté des crayons.', 'Samedi, je vais au marché et j’achète des crayons.', 'Samedi prochain, je vais acheter des crayons.'], explain: b('The question is in the past: answer in the past.', 'La question est au passé : répondez au passé.') }],
        [1, 'Quels sont tes projets pour les vacances ?', 'What are your plans for the holidays?'],
        [0, { options: ['Je vais faire un stage de dessin avec ma cousine.', 'J’ai fait un stage de dessin avec ma cousine.', 'Mes vacances sont toujours trop courtes.'], explain: b('« Projets » announces the future: je vais + verb.', '« Projets » annonce le futur : je vais + verbe.') }],
        [1, 'Quelle bonne idée !', 'What a good idea!'],
      ]),
      say('Samedi dernier, je suis allée au cinéma avec ma sœur. C’était génial !', 'Last Saturday I went to the cinema with my sister. It was great!', { tip: b('A boy writes « allé », a girl writes « allée ». The sound is the same.', 'Un garçon écrit « allé », une fille écrit « allée ». Le son est le même.') }),
      write(b('Describe picture 2 (35 to 60 words)', 'Décrivez l’image 2 (35 à 60 mots)'), b('Imagine this picture: four friends are having a picnic in a park. They are sitting on the grass. A girl is playing the guitar and the others are listening. The weather is nice. Describe it in French, then say what you think.', 'Imaginez cette image : quatre amis font un pique-nique dans un parc. Ils sont assis dans l’herbe. Une fille joue de la guitare et les autres écoutent. Il fait beau. Décrivez-la en français, puis dites ce que vous en pensez.'), 35, 60, [
        b('The people and the place', 'Les personnes et le lieu'),
        b('Two actions in the present', 'Deux actions au présent'),
        b('Something you guess', 'Une chose que vous devinez'),
        b('Your opinion, with a reason', 'Votre avis, avec une raison'),
      ], 'Sur la photo, il y a quatre amis dans un parc. Ils font un pique-nique et une fille joue de la guitare. Il fait beau et ils ont l’air contents. À mon avis, c’est le week-end. J’aime cette photo, parce que j’adore la musique.', { phrases: ['Sur la photo, il y a…', 'Ils ont l’air…', 'À mon avis,…'] }),
    ],
    [
      b('Say something about each photo, then link them.', 'Dites quelque chose sur chaque photo, puis reliez-les.'),
      b('« Je vais » + verb = future.', '« Je vais » + verbe = futur.'),
      b('Answer, reason, another tense.', 'Réponse, raison, autre temps.'),
    ],
    [['les loisirs', b('free time activities', 'ce que l’on fait pour le plaisir')], ['avoir envie de', b('to feel like, to want to', 'vouloir')], ['un stage', b('a short course (also: work experience)', 'cours de quelques jours, ou période pour découvrir un métier')], ['se détendre', b('to relax', 'se reposer, oublier ses soucis')], ['l’été prochain', b('next summer', 'l’été qui vient')]],
  ),

  lesson(C, 3, ['the-role-play', 'le-jeu-de-role'],
    b('The role-play', 'Le jeu de rôle'),
    b('Read English instructions, answer in simple French and ask your question.', 'Lire des consignes en anglais, répondre en français simple et poser sa question.'),
    [b('Turn an instruction into a sentence', 'Transformer une consigne en phrase'), b('Choose tu or vous', 'Choisir tu ou vous'), b('Ask a clear question', 'Poser une question claire')],
    13,
    [
      exam(b('Five small tasks', 'Cinq petites tâches'), b('The card is in **English**. It gives you a scene and **five tasks**. The scene lasts between one minute and one and a half minutes. At Foundation, the **present tense** and « je voudrais » are usually enough. At Higher, prepare another tense too: the AQA sample cards often ask what you did recently, and with Pearson Edexcel one question is about the future.', 'La carte est en **anglais**. Elle donne une scène et **cinq tâches**. La scène dure entre une minute et une minute et demie. Au niveau Foundation, le **présent** et « je voudrais » suffisent en général. Au niveau Higher, préparez aussi un autre temps : dans les exemples d’AQA, on vous demande souvent ce que vous avez fait récemment, et avec Pearson Edexcel, une question porte sur le futur.'), {
        table: {
          head: ['', 'AQA', 'Pearson Edexcel'],
          rows: [
            [b('The scene', 'La scène'), b('In the sample tests: you talk to a French-speaking friend, from France, Canada or Switzerland for example.', 'Dans les exemples de sujets : on parle à un ami francophone, de France, du Canada ou de Suisse par exemple.'), b('A public place: café, shop, hotel, station, campsite…', 'Un lieu public : café, magasin, hôtel, gare, camping…')],
            [b('Your questions', 'Vos questions'), b('One question to ask', 'Une question à poser'), b('One at Foundation, two at Higher', 'Une au niveau Foundation, deux au niveau Higher')],
          ],
        },
      }),
      card(b('From the card to French', 'De la carte au français'), b('Do not translate the instruction itself. Do what it says.', 'Ne traduisez pas la consigne. Faites ce qu’elle demande.'), {
        table: {
          head: [b('On the card', 'Sur la carte'), b('You say', 'Vous dites')],
          rows: [
            [b('Say what you would like.', '« Say what you would like. » (Dites ce que vous voulez.)'), 'Je voudrais un billet pour Lyon.'],
            [b('Give a reason.', '« Give a reason. » (Donnez une raison.)'), 'Parce que c’est moins cher.'],
            [b('Say one thing you do not like.', '« Say one thing you do not like. » (Dites une chose que vous n’aimez pas.)'), 'Je n’aime pas le poisson.'],
            [b('Say what you did last weekend.', '« Say what you did last weekend. » (Dites ce que vous avez fait le week-end dernier.)'), 'Samedi, j’ai joué au tennis.'],
            [b('Ask about the price.', '« Ask about the price. » (Demandez le prix.)'), 'C’est combien ?'],
          ],
        },
      }),
      pairs(b('Match each sentence with the task on the card.', 'Associez chaque phrase à la tâche de la carte.'), [
        ['Je voudrais une chambre pour deux nuits.', b('book a room', 'réserver une chambre')],
        ['À quelle heure ferme la piscine ?', b('ask about closing time', 'demander l’heure de fermeture')],
        ['Est-ce qu’il y a un parking près d’ici ?', b('ask where you can park', 'demander où se garer')],
        ['Je ne peux pas venir, parce que je suis malade.', b('refuse and give a reason', 'refuser et donner une raison')],
        ['Ma chambre est trop froide.', b('report a problem', 'signaler un problème')],
      ]),
      mc(b('The card says: « Ask your friend what he or she does at the weekend. » What do you say?', 'La carte dit : « Ask your friend what he or she does at the weekend. » Que dites-vous ?'), ['Qu’est-ce que tu fais le week-end ?', 'Qu’est-ce que je fais le week-end ?', 'Demande ce que tu fais le week-end.', 'Qu’est-ce que tu as fait le week-end ?'], { explain: b('You ask the question directly, to « tu » and in the present: « does » is not « did ».', 'On pose la question directement, avec « tu » et au présent : « does » n’est pas « did ».') }),
      dlg(b('At the tourist office', 'À l’office de tourisme'), b('Your card: say what you want to visit, say how many you are, say why, ask a question.', 'Votre carte : dites ce que vous voulez visiter, combien vous êtes, pourquoi, et posez une question.'), [['Vous', 'f2'], ['L’employé', 'm']], [
        [1, 'Bonjour ! Je peux vous aider ?', 'Hello! Can I help you?'],
        [0, { options: ['Bonjour. Je voudrais visiter le château, s’il vous plaît.', 'Bonjour. Je suis dans le château, s’il vous plaît.', 'Salut ! Donne-moi un château, s’il te plaît.'], explain: b('« Je voudrais » + verb, and « s’il vous plaît » with an adult you do not know.', '« Je voudrais » + verbe, et « s’il vous plaît » avec un adulte que l’on ne connaît pas.') }],
        [1, 'Très bien. Vous êtes combien ?', 'Very good. How many of you are there?'],
        [0, { options: ['Nous sommes quatre : mes parents, mon frère et moi.', 'J’ai quinze ans et mon frère a douze ans.', 'C’est à quatre kilomètres de l’hôtel.'], explain: b('« Combien » + « vous êtes » = the number of people.', '« Combien » + « vous êtes » = le nombre de personnes.') }],
        [1, 'Pourquoi voulez-vous visiter ce château ?', 'Why do you want to visit this castle?'],
        [0, 'Parce que j’adore l’histoire.', 'Because I love history.'],
        [1, 'Parfait. Voici un plan.', 'Perfect. Here is a map.'],
        [0, { options: ['Merci. Est-ce qu’il y a un tarif réduit pour les élèves ?', 'Merci. Il y a un tarif réduit pour les élèves.', 'Merci beaucoup, au revoir et bonne journée.'], explain: b('Your card tells you to ask a question. « Est-ce que » turns a sentence into a question.', 'Votre carte vous dit de poser une question. « Est-ce que » transforme une phrase en question.') }],
        [1, 'Oui, c’est cinq euros avec une carte d’élève.', 'Yes, it is five euros with a student card.'],
      ]),
      hear('Bonjour ! Alors, le musée est ouvert tous les jours, sauf le mardi. L’entrée coûte huit euros, mais c’est gratuit le premier dimanche du mois. Vous voulez un plan de la ville ?', b('What does the employee ask you at the end?', 'Que vous demande l’employée à la fin ?'), [
        b('If you want a map', 'Si vous voulez un plan'),
        b('If you want a ticket', 'Si vous voulez un billet'),
        b('If you are free on Tuesday', 'Si vous êtes libre mardi'),
        b('If you are coming on Sunday', 'Si vous venez dimanche'),
      ], { voice: 'f', explain: b('In a role-play, wait for the question at the end: that is what you must answer.', 'Dans un jeu de rôle, attendez la question à la fin : c’est à elle qu’il faut répondre.') }),
      gap(b('Choose the right word. Careful: tu or vous?', 'Choisissez le bon mot. Attention : tu ou vous ?'), 'Bonjour madame, est-ce que ___ avez une table pour trois personnes, s’il ___ plaît ? Salut Théo ! Est-ce que ___ veux venir au parc avec ___ ?', ['vous', 'vous', 'tu', 'moi'], {
        choices: [['vous', 'tu', 'nous'], ['vous', 'te', 'nous'], ['tu', 'vous', 'il'], ['moi', 'je', 'toi']],
        tr: 'Hello madam, do you have a table for three, please? Hi Théo! Do you want to come to the park with me?',
        explain: b('vous with an adult you do not know, tu with a friend. Look at the verb too: avez, veux.', 'vous avec un adulte que l’on ne connaît pas, tu avec un ami. Regardez aussi le verbe : avez, veux.'),
      }),
      trap(b('The word you do not know', 'Le mot que l’on ne connaît pas'), b('The card says: « Say what you eat for lunch. » You eat a dish that you cannot name in French. Say something you **do** know: « Je mange un sandwich. » The examiner listens to your French and does not check your lunch.', 'La carte dit : « Say what you eat for lunch. » Vous mangez un plat dont vous ne connaissez pas le nom en français. Dites quelque chose que vous **savez** dire : « Je mange un sandwich. » L’examinateur écoute votre français, il ne vérifie pas votre repas.')),
      dlg(b('With a friend', 'Avec une amie'), b('Your card: say what films you like, say when you are free, say where you can meet.', 'Votre carte : dites quels films vous aimez, quand vous êtes libre et où vous pouvez vous retrouver.'), [['Vous', 'm2'], ['Chloé', 'f']], [
        [1, 'Salut ! Tu aimes quel genre de films ?', 'Hi! What kind of films do you like?'],
        [0, { options: ['J’aime les films d’action, parce que c’est passionnant.', 'J’aime le cinéma à côté de la gare, il est grand.', 'Tu aimes les films d’action avec tes copains.'], explain: b('« Quel genre » asks for a type of film.', '« Quel genre » demande un type de film.') }],
        [1, 'Moi aussi ! On va au cinéma samedi ?', 'Me too! Shall we go to the cinema on Saturday?'],
        [0, { options: ['Samedi, je ne peux pas. Dimanche, c’est possible ?', 'Samedi, c’était très bien, merci beaucoup.', 'Samedi, tu ne peux pas, tu as un match.'], explain: b('You refuse, then you suggest another day.', 'Vous refusez, puis vous proposez un autre jour.') }],
        [1, 'Dimanche, d’accord. Où est-ce qu’on se retrouve ?', 'Sunday, OK. Where shall we meet?'],
        [0, { options: ['Devant le cinéma, à deux heures et demie.', 'Avec ma sœur et son meilleur copain.', 'Parce que c’est tout près de chez moi.'], explain: b('« Où » asks for a place.', '« Où » demande un lieu.') }],
        [1, 'Parfait. À dimanche !', 'Perfect. See you on Sunday!'],
      ]),
      ord(P.order, 'À quelle heure est-ce que le film commence ?', { tr: 'What time does the film start?', alt: ['À quelle heure est-ce que commence le film ?'] }),
      say('Est-ce qu’il y a un restaurant près d’ici, s’il vous plaît ?', 'Is there a restaurant near here, please?', { tip: b('Your voice goes up at the end of the question.', 'La voix monte à la fin de la question.') }),
    ],
    [
      b('Do what the card says; do not translate the instruction.', 'Faites ce que dit la carte ; ne traduisez pas la consigne.'),
      b('Choose words you know. Your story can be invented.', 'Choisissez des mots que vous connaissez. Votre histoire peut être inventée.'),
      b('Prepare your question with « Est-ce que… ».', 'Préparez votre question avec « Est-ce que… ».'),
    ],
    [['un tarif réduit', b('a reduced price', 'un prix plus bas que le prix normal')], ['sauf', b('except', 'mais pas')], ['gratuit', b('free', 'que l’on ne paie pas')], ['se retrouver', b('to meet up', 'se donner rendez-vous')], ['l’office de tourisme', b('the tourist office', 'lieu qui aide les visiteurs')]],
  ),
];
