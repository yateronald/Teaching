import type { CourseAbout } from '../../types';
import { b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'DELF Prim is an official French diploma for children. This course is for primary school children, from about age 8, who are starting French, and for the parents who help them. At secondary school age, children take DELF Junior. The sentences are short, the explanations are simple, and the child plays with two invented characters, Zoé and Adam: nobody asks for personal details. The three lessons prepare for the four parts of level A1: listen, read, write and speak. The format was checked on the France Éducation international website in December 2026. Please check it again before you register.',
    'Le DELF Prim est un diplôme officiel de français pour les enfants. Ce cours s’adresse aux enfants de l’école primaire, dès 8 ans environ, qui débutent en français, et aux parents qui les aident. À l’âge du collège, on passe le DELF junior. Les phrases sont courtes, les explications simples, et l’enfant joue avec deux personnages inventés, Zoé et Adam : aucune information personnelle n’est demandée. Les trois leçons préparent aux quatre parties du niveau A1 : écouter, lire, écrire et parler. Le format a été vérifié sur le site de France Éducation international en décembre 2026. Vérifiez-le de nouveau avant l’inscription.',
  ),
  outcomes: [
    b('Understand a short message: who, where, when', 'Comprendre un petit message : qui, où, quand'),
    b('Read a sign, a postcard and simple instructions', 'Lire une affiche, une carte postale et des consignes simples'),
    b('Fill in a form and write a postcard', 'Remplir une fiche et écrire une carte postale'),
    b('Answer questions, tell a story and play a little scene', 'Répondre à des questions, raconter une histoire et jouer une petite scène'),
  ],
};

const C = 'delf-prim';
export default [
  lesson(C, 1, ['i-listen-and-i-read', 'j-ecoute-et-je-lis'],
    b('I listen and I read', 'J’écoute et je lis'),
    b('Find who, where and when in small messages.', 'Trouver qui, où et quand dans de petits messages.'),
    [b('Listen without being afraid', 'Écouter sans avoir peur'), b('Read a sign and a postcard', 'Lire une affiche et une carte postale'), b('Understand an instruction', 'Comprendre une consigne')],
    13,
    [
      exam(b('For parents: the exam in short', 'Pour les parents : l’examen en bref'), b('DELF Prim has three levels: A1.1, A1 and A2. This course prepares for **A1**. Each part is marked out of 25. A child needs **50 out of 100**, with at least 5 in each part. From the next card on, the course speaks to your child.', 'Le DELF Prim a trois niveaux : A1.1, A1 et A2. Ce cours prépare au niveau **A1**. Chaque partie est notée sur 25. L’enfant doit avoir **50 sur 100**, avec au moins 5 dans chaque partie. À partir de la carte suivante, le cours s’adresse à votre enfant.'), {
        table: {
          head: [b('Part', 'Partie'), b('Time', 'Durée'), b('What the child does', 'Ce que fait l’enfant')],
          rows: [
            [b('Listen', 'Écouter'), '20 minutes', b('3 exercises on very short recordings', '3 exercices sur de très courts enregistrements')],
            [b('Read', 'Lire'), '30 minutes', b('4 exercises on short texts', '4 exercices sur de petits textes')],
            [b('Write', 'Écrire'), '30 minutes', b('A form, then a short message', 'Une fiche, puis un petit message')],
            [b('Speak', 'Parler'), b('5 to 7 minutes', '5 à 7 minutes'), b('3 parts with one examiner, no preparation', '3 parties avec un examinateur, sans préparation')],
          ],
        },
      }),
      card(b('Three magic questions', 'Trois questions magiques'), b('You do not need to understand every word! Look for three things: **who, where, when**. You hear each recording twice. The first time, listen. The second time, check.', 'Tu n’as pas besoin de comprendre tous les mots ! Cherche trois choses : **qui, où, quand**. Tu entends chaque enregistrement deux fois. La première fois, écoute. La deuxième fois, vérifie.'), {
        ex: [
          ['Qui parle ?', b('Who is speaking?', 'C’est Papi ? C’est la maîtresse ?')],
          ['Où est le chat ?', b('Where is the cat?', 'Dans le jardin ? Sous la table ?')],
          ['C’est quand ?', b('When is it?', 'Demain ? Samedi ?')],
        ],
      }),
      flash(b('In the school bag', 'Dans le cartable'), [
        ['un cahier', b('an exercise book', 'pour écrire')],
        ['un crayon', b('a pencil', 'pour dessiner')],
        ['une gomme', b('an eraser', 'pour effacer')],
        ['des ciseaux', b('scissors', 'pour couper')],
        ['de la colle', b('glue', 'pour coller')],
        ['une trousse', b('a pencil case', 'pour ranger les crayons')],
      ]),
      hear('Bonjour les enfants ! Demain, nous allons au zoo. Le bus part à neuf heures. Prenez une bouteille d’eau, un sandwich et un chapeau. Attention, il va faire chaud !', b('What must the children bring?', 'Que doivent apporter les enfants ?'), [
        b('A hat', 'Un chapeau'),
        b('A book', 'Un livre'),
        b('An umbrella', 'Un parapluie'),
        b('A ball', 'Un ballon'),
      ], { voice: 'f', explain: b('The teacher says: « une bouteille d’eau, un sandwich et un chapeau ». It is going to be hot!', 'La maîtresse dit : « une bouteille d’eau, un sandwich et un chapeau ». Il va faire chaud !') }),
      hear('Salut Lina, c’est Papi ! Samedi, c’est ton anniversaire. J’arrive à trois heures avec un gros gâteau au chocolat. Mamie apporte un cadeau, mais chut, c’est une surprise ! À samedi !', b('Who is bringing the cake?', 'Qui apporte le gâteau ?'), [
        b('Grandpa', 'Papi'),
        b('Grandma', 'Mamie'),
        b('Lina', 'Lina'),
        b('Mum', 'Maman'),
      ], { voice: 'm2', explain: b('Grandpa has the cake. Grandma has the present. Read the question carefully!', 'Papi a le gâteau. Mamie a le cadeau. Lis bien la question !') }),
      doc({ look: 'notice', title: b('At the swimming pool', 'À la piscine'), text: 'PISCINE DES DAUPHINS\n\nOuverte le mercredi et le samedi\nDe 14 heures à 18 heures\n\nEnfants : 2 euros\nInterdit de courir !' },
        b('What is not allowed?', 'Qu’est-ce qui est interdit ?'), [
          b('Running', 'Courir'),
          b('Swimming', 'Nager'),
          b('Coming on Saturday', 'Venir le samedi'),
          b('Coming with a friend', 'Venir avec un ami'),
        ], { explain: b('« Interdit de… » means « you must not… ».', '« Interdit de… » veut dire « tu ne dois pas… ».') }),
      doc({ look: 'letter', title: b('A postcard', 'Une carte postale'), text: 'Coucou Hugo !\n\nJe suis à la montagne avec mes cousins. Il fait froid, mais il y a du soleil. Le matin, je fais du ski. L’après-midi, nous jouons aux cartes.\n\nGros bisous,\nZoé' },
        b('What does Zoé do in the morning?', 'Que fait Zoé le matin ?'), [
          b('She goes skiing', 'Elle fait du ski'),
          b('She plays cards', 'Elle joue aux cartes'),
          b('She swims', 'Elle nage'),
          b('She sleeps', 'Elle dort'),
        ], { explain: b('« Le matin » = in the morning. « L’après-midi » = in the afternoon.', '« Le matin », c’est avant midi. « L’après-midi », c’est après midi.') }),
      sort(b('Put the words in the right box.', 'Range les mots dans la bonne boîte.'), [b('animals', 'les animaux'), b('food', 'à manger'), b('school', 'l’école')], [
        ['un lapin', 0],
        ['un gâteau', 1],
        ['une gomme', 2],
        ['un cheval', 0],
        ['une pomme', 1],
        ['un cahier', 2],
      ]),
      pairs(b('What do you use? Match.', 'Avec quoi ? Relie.'), [
        ['Colle la photo.', b('with glue', 'avec de la colle')],
        ['Découpe le papier.', b('with scissors', 'avec des ciseaux')],
        ['Dessine un chat.', b('with a pencil', 'avec un crayon')],
        ['Regarde l’image.', b('with your eyes', 'avec les yeux')],
        ['Écoute la chanson.', b('with your ears', 'avec les oreilles')],
      ]),
      gap(b('Choose the right word.', 'Choisis le bon mot.'), 'Lina a ___ stylo bleu et ___ trousse rouge. Elle ___ dans la classe.', ['un', 'une', 'est'], {
        choices: [['un', 'une', 'des'], ['une', 'un', 'des'], ['est', 'es', 'a']],
        tr: 'Lina has a blue pen and a red pencil case. She is in the classroom.',
        explain: b('un stylo, une trousse. Always learn a word with « un » or « une »!', 'un stylo, une trousse. Apprends toujours un mot avec « un » ou « une » !'),
      }),
    ],
    [
      b('Look for who, where and when.', 'Cherche qui, où et quand.'),
      b('Listen twice: the first time to understand, the second time to check.', 'Écoute deux fois : la première pour comprendre, la deuxième pour vérifier.'),
      b('« Interdit de… » = you must not.', '« Interdit de… » = tu ne dois pas.'),
    ],
    [['un chapeau', b('a hat', 'on le met sur la tête')], ['un cadeau', b('a present', 'on le donne pour un anniversaire')], ['la montagne', b('the mountains', 'c’est haut, on y fait du ski')], ['courir', b('to run', 'aller vite avec les jambes')], ['un lapin', b('a rabbit', 'un animal avec de longues oreilles')]],
  ),

  lesson(C, 2, ['i-write', 'j-ecris'],
    b('I write', 'J’écris'),
    b('Be Zoé or Adam: fill in a form, then write a postcard.', 'Tu es Zoé ou Adam : remplis une fiche, puis écris une carte postale.'),
    [b('Fill in a form', 'Remplir une fiche'), b('Write short sentences', 'Écrire de petites phrases'), b('Write a postcard in four steps', 'Écrire une carte postale en quatre étapes')],
    13,
    [
      card(b('Be someone else!', 'Tu es un personnage !'), b('In this lesson, you are not you. Choose **Zoé**: she is ten, she lives in Belgium and she loves cats. Or choose **Adam**: he is nine, he lives in Morocco and he loves football. In the exam too, your message has an **invented name**, never your real name.', 'Dans cette leçon, tu n’es pas toi. Choisis **Zoé** : elle a dix ans, elle habite en Belgique et elle adore les chats. Ou choisis **Adam** : il a neuf ans, il habite au Maroc et il adore le football. À l’examen aussi, tu signes ton message avec un **nom inventé**, jamais avec ton vrai nom.')),
      card(b('The form: small answers', 'La fiche : de petites réponses'), b('On a form, you do not write sentences. One or two words are enough.', 'Sur une fiche, tu n’écris pas de phrases. Un ou deux mots, c’est assez.'), {
        table: {
          head: [b('The form says', 'La fiche demande'), b('Zoé writes', 'Zoé écrit')],
          rows: [
            ['Prénom', 'Zoé'],
            ['Âge', '10 ans'],
            ['Pays', 'Belgique'],
            ['Animal préféré', 'le chat'],
            ['Sport préféré', 'la natation'],
          ],
        },
      }),
      pairs(b('Help Adam with his form. Match.', 'Aide Adam à remplir sa fiche. Relie.'), [
        ['Prénom', 'Adam'],
        ['Âge', 'neuf ans'],
        ['Pays', 'Maroc'],
        ['Sport préféré', 'le football'],
        ['Couleur préférée', 'le vert'],
      ], true),
      gap(b('Choose the right word. Zoé is speaking.', 'Choisis le bon mot. C’est Zoé qui parle.'), 'Je ___ Zoé. J’___ dix ans. J’___ en Belgique. J’___ les chats !', ['m’appelle', 'ai', 'habite', 'adore'], {
        choices: [['m’appelle', 'appelle', 'ai'], ['ai', 'suis', 'habite'], ['habite', 'ai', 'aime'], ['adore', 'habite', 'adores']],
        tr: 'My name is Zoé. I am ten. I live in Belgium. I love cats!',
        explain: b('In French, you « have » your age: j’ai dix ans.', 'Pour l’âge, on dit « j’ai » : j’ai dix ans.'),
      }),
      conj('avoir', b('present', 'présent'), [['j’', 'ai'], ['tu', 'as'], ['il', 'a'], ['nous', 'avons'], ['vous', 'avez'], ['elles', 'ont']], { given: [0], prompt: b('Write the verb « avoir ».', 'Écris le verbe « avoir ».'), explain: b('You use it for your age, your pets and your things: j’ai un chat.', 'Avec « avoir », tu dis ton âge et tu parles de tes animaux et de tes affaires : j’ai un chat.') }),
      card(b('A postcard in four steps', 'Une carte en quatre étapes'), b('Count on your fingers: one, two, three, four!', 'Compte sur tes doigts : un, deux, trois, quatre !'), {
        ex: [
          ['Coucou Nina !', b('1. I say hello.', '1. Je dis bonjour.')],
          ['Je suis à la mer. Il fait beau.', b('2. I give my news.', '2. Je donne des nouvelles.')],
          ['Et toi, ça va ?', b('3. I ask a question.', '3. Je pose une question.')],
          ['Bisous, à bientôt !', b('4. I say goodbye.', '4. Je dis au revoir.')],
        ],
      }),
      mc(b('How do you end a card to a friend?', 'Comment finis-tu une carte à une amie ?'), ['Bisous, à bientôt !', 'Coucou, ça va ?', 'Je suis à la mer.', 'Bonjour madame !'], { explain: b('« Bisous » means « kisses ». You write it to friends and family, not to your teacher!', '« Bisous », c’est pour les amis et la famille, pas pour la maîtresse !') }),
      ord(b('Put the words in order.', 'Remets les mots dans l’ordre.'), 'Merci pour ton invitation, Nina !', { tr: 'Thank you for your invitation, Nina!' }),
      dict('Je joue avec mon chat.', { voice: 'f2', prompt: b('Write what you hear.', 'Écris ce que tu entends.'), hint: b('Five words. Do not forget the t: you do not hear it!', 'Cinq mots. N’oublie pas le t : tu ne l’entends pas !') }),
      write(b('Your postcard (25 to 45 words)', 'Ta carte postale (25 à 45 mots)'), b('You are Zoé or Adam. You are on holiday at the seaside. Write a card to your friend Nina. Say who is with you, what the weather is like and two things you do. Ask a question.', 'Tu es Zoé ou Adam. Tu es en vacances à la mer. Écris une carte à ton amie Nina. Dis avec qui tu es, quel temps il fait et deux choses que tu fais. Pose une question.'), 25, 45, [
        b('I say hello', 'Je dis bonjour'),
        b('I talk about the weather', 'Je parle du temps'),
        b('I say two things I do', 'Je dis deux choses que je fais'),
        b('I ask a question and I say goodbye', 'Je pose une question et je dis au revoir'),
      ], 'Coucou Nina !\n\nJe suis à la mer avec mon frère. Il fait beau. Le matin, je nage. L’après-midi, nous jouons au ballon sur la plage. Je mange une glace tous les jours ! Et toi, ça va ?\n\nBisous,\nZoé', { phrases: ['Coucou Nina !', 'Je suis à la mer avec…', 'Et toi, … ?'], modelNote: b('In the exam, the message is longer: write about eight lines or more. The drawings in the exercise can help you.', 'À l’examen, le message est plus long : écris environ huit lignes, ou plus. Les dessins de l’exercice peuvent t’aider.') }),
      tip(b('The checking game', 'Le jeu de la relecture'), b('Your card is finished? Play one more minute!', 'Ta carte est finie ? Joue encore une minute !'), {
        points: [
          b('A **capital letter** at the start of each sentence.', 'Une **majuscule** au début de chaque phrase.'),
          b('A **full stop** at the end.', 'Un **point** à la fin.'),
          b('An **s** when there are two or more: les chats.', 'Un **s** quand il y en a plusieurs : les chats.'),
        ],
      }),
    ],
    [
      b('Form: one or two words. Message: small sentences.', 'La fiche : un ou deux mots. Le message : de petites phrases.'),
      b('Hello, news, question, goodbye.', 'Bonjour, nouvelles, question, au revoir.'),
      b('Sign your message with an invented name.', 'Signe ton message avec un nom inventé.'),
    ],
    [['le prénom', b('the first name', 'Zoé, Adam, Nina…')], ['le pays', b('the country', 'la Belgique, le Maroc…')], ['la natation', b('swimming', 'le sport dans l’eau')], ['coucou', b('hi', 'pour dire bonjour à un ami')], ['à bientôt', b('see you soon', 'on se voit dans quelques jours')]],
  ),

  lesson(C, 3, ['i-speak', 'je-parle'],
    b('I speak', 'Je parle'),
    b('Three little games: answer, tell a story, play a scene.', 'Trois petits jeux : répondre, raconter, jouer une scène.'),
    [b('Answer simple questions', 'Répondre à des questions simples'), b('Tell a story from drawings', 'Raconter une histoire avec des dessins'), b('Buy something in a shop', 'Acheter quelque chose dans un magasin')],
    13,
    [
      card(b('Three little games', 'Trois petits jeux'), b('You are with one examiner. It is short: five to seven minutes. **Game 1**: you answer questions. **Game 2**: you look at drawings and you tell the story. **Game 3**: you choose a scene and you play it with the examiner. Here, you play as Adam or Zoé.', 'Tu es avec un examinateur ou une examinatrice. C’est court : cinq à sept minutes. **Jeu 1** : tu réponds à des questions. **Jeu 2** : tu regardes des dessins et tu racontes l’histoire. **Jeu 3** : tu choisis une scène et tu la joues avec l’examinateur. Ici, tu joues Adam ou Zoé.')),
      card(b('Your magic sentences', 'Tes phrases magiques'), b('You do not understand? No problem! Say one of these sentences. The examiner is there to listen to you.', 'Tu ne comprends pas ? Pas de problème ! Dis une de ces phrases. L’examinateur est là pour t’écouter.'), {
        ex: [
          ['Bonjour madame ! Bonjour monsieur !', b('Hello!', 'Quand tu entres.')],
          ['Je ne comprends pas.', b('I do not understand.', 'Quand c’est difficile.')],
          ['Vous pouvez répéter, s’il vous plaît ?', b('Can you say it again, please?', 'Pour entendre encore une fois.')],
          ['Merci, au revoir !', b('Thank you, goodbye!', 'Quand tu pars.')],
        ],
      }),
      say('Pardon, vous pouvez répéter, s’il vous plaît ?', 'Sorry, can you say it again, please?', { prompt: b('Say it aloud, with a smile.', 'Dis-le à voix haute, avec un sourire.') }),
      dlg(b('Game 1: the questions', 'Jeu 1 : les questions'), b('You are Adam. Choose his answers.', 'Tu es Adam. Choisis ses réponses.'), [['Adam', 'm'], ['L’examinatrice', 'f']], [
        [1, 'Bonjour ! Comment tu t’appelles ?', 'Hello! What is your name?'],
        [0, { options: ['Bonjour madame ! Je m’appelle Adam.', 'Bonjour madame ! J’aime les frites.', 'Au revoir madame ! À demain.'], explain: b('« Comment tu t’appelles ? » asks for your name.', '« Comment tu t’appelles ? » demande ton prénom.') }],
        [1, 'Tu as quel âge, Adam ?', 'How old are you, Adam?'],
        [0, { options: ['J’ai neuf ans.', 'Je suis neuf ans.', 'Il est neuf heures.'], explain: b('For your age, say « j’ai ».', 'Pour ton âge, dis « j’ai ».') }],
        [1, 'Et qu’est-ce que tu aimes ?', 'And what do you like?'],
        [0, { options: ['J’aime le football et les frites.', 'J’habite au Maroc.', 'J’ai un frère et une sœur.'], explain: b('The question says « tu aimes ». You answer « j’aime ».', 'La question dit « tu aimes ». Tu réponds « j’aime ».') }],
        [1, 'Très bien, Adam !', 'Very good, Adam!'],
      ]),
      card(b('Game 2: four drawings, one story', 'Jeu 2 : quatre dessins, une histoire'), b('Imagine four drawings. **1.** It is morning. Zoé gets up. **2.** She eats some bread. **3.** She goes to school by bike. **4.** She plays ball with her friends. Say one sentence for each drawing.', 'Imagine quatre dessins. **1.** C’est le matin. Zoé se lève. **2.** Elle mange du pain. **3.** Elle va à l’école à vélo. **4.** Elle joue au ballon avec ses amis. Dis une phrase pour chaque dessin.'), {
        ex: [
          ['D’abord, Zoé se lève.', b('First, Zoé gets up.', 'Dessin 1')],
          ['Après, elle mange du pain.', b('Then she eats some bread.', 'Dessin 2')],
          ['Ensuite, elle va à l’école à vélo.', b('Next, she goes to school by bike.', 'Dessin 3')],
          ['Enfin, elle joue au ballon avec ses amis.', b('Finally, she plays ball with her friends.', 'Dessin 4')],
        ],
      }),
      gap(b('Tell the story. Choose the right word.', 'Raconte l’histoire. Choisis le bon mot.'), '___, Zoé se lève. Après, elle ___ du pain. Ensuite, elle ___ à l’école. ___, elle joue avec ses amis.', ['D’abord', 'mange', 'va', 'Enfin'], {
        choices: [['D’abord', 'Enfin', 'Ensuite'], ['mange', 'manges', 'manger'], ['va', 'vas', 'vais'], ['Enfin', 'D’abord', 'Hier']],
        tr: 'First, Zoé gets up. Then she eats some bread. Next, she goes to school. Finally, she plays with her friends.',
      }),
      hear('Sur le premier dessin, un garçon ouvre la porte. Sur le deuxième dessin, il voit un petit chien. Après, il donne de l’eau au chien. À la fin, le chien dort sur le lit !', b('Where is the dog at the end?', 'Où est le chien à la fin ?'), [
        b('On the bed', 'Sur le lit'),
        b('Under the bed', 'Sous le lit'),
        b('In the garden', 'Dans le jardin'),
        b('Behind the door', 'Derrière la porte'),
      ], { voice: 'f2', explain: b('« sur » = on, « sous » = under. They sound a little alike. Listen carefully!', '« sur » et « sous » se ressemblent. Écoute bien !') }),
      dlg(b('Game 3: the ice cream', 'Jeu 3 : la glace'), b('You are Zoé. You want an ice cream.', 'Tu es Zoé. Tu veux une glace.'), [['Zoé', 'f'], ['Le vendeur', 'm2']], [
        [1, 'Bonjour ! Qu’est-ce que tu veux ?', 'Hello! What would you like?'],
        [0, { options: ['Bonjour monsieur. Je voudrais une glace, s’il vous plaît.', 'Bonjour monsieur. Je suis une glace, s’il vous plaît.', 'Une glace ! Vite, vite !'], explain: b('« Je voudrais » and « s’il vous plaît » are very polite.', '« Je voudrais » et « s’il vous plaît », c’est très poli.') }],
        [1, 'D’accord. Au chocolat ou à la vanille ?', 'OK. Chocolate or vanilla?'],
        [0, { options: ['Au chocolat, s’il vous plaît.', 'Oui, monsieur, merci.', 'Non, je ne veux pas de chapeau.'], explain: b('« Ou » asks you to choose one.', '« Ou » : tu choisis une des deux.') }],
        [1, 'Voilà ta glace !', 'Here is your ice cream!'],
        [0, { options: ['Merci ! C’est combien ?', 'Merci ! Il est quelle heure ?', 'Merci ! C’est où ?'], explain: b('« C’est combien ? » asks for the price.', '« C’est combien ? » demande le prix.') }],
        [1, 'C’est deux euros.', 'It is two euros.'],
        [0, 'Voilà. Au revoir, monsieur !', 'Here you are. Goodbye!'],
      ]),
      pairs(b('Match each question with its answer.', 'Relie chaque question à sa réponse.'), [
        ['Tu as quel âge ?', 'J’ai dix ans.'],
        ['Où est ton chat ?', 'Sous la table.'],
        ['C’est combien ?', 'C’est trois euros.'],
        ['Tu aimes les fruits ?', 'Oui, surtout les fraises.'],
        ['Comment ça va ?', 'Très bien, merci.'],
      ], true),
      say('Je voudrais une glace au chocolat, s’il vous plaît.', 'I would like a chocolate ice cream, please.', { prompt: b('Your turn! Say it aloud.', 'À toi ! Dis-le à voix haute.') }),
      tip(b('For parents: ten minutes at home', 'Pour les parents : dix minutes à la maison'), b('A little every day works better than a long session on Sunday. Let your child speak to the end before you help, and correct one thing at a time.', 'Mieux vaut un peu de français chaque jour qu’une longue séance le dimanche. Laissez votre enfant parler jusqu’au bout avant de l’aider, et corrigez une seule chose à la fois.'), {
        points: [
          b('Play shop: one sells, the other buys.', 'Jouez à la marchande : l’un vend, l’autre achète.'),
          b('Open a picture book and ask: who, where, what?', 'Ouvrez un livre d’images et demandez : qui, où, quoi ?'),
          b('Ask your child to teach you three French words.', 'Demandez à votre enfant de vous apprendre trois mots de français.'),
        ],
      }),
    ],
    [
      b('Say hello, smile, and ask the examiner to repeat if you do not understand.', 'Dis bonjour, souris, et demande de répéter si tu ne comprends pas.'),
      b('D’abord, après, ensuite, enfin: your story is ready.', 'D’abord, après, ensuite, enfin : ton histoire est prête.'),
      b('« Je voudrais… s’il vous plaît » works in every shop.', '« Je voudrais… s’il vous plaît » marche dans tous les magasins.'),
    ],
    [['un dessin', b('a drawing', 'une image faite avec un crayon')], ['d’abord', b('first', 'pour commencer')], ['enfin', b('finally', 'pour finir')], ['une glace', b('an ice cream', 'c’est froid et c’est bon')], ['répéter', b('to repeat', 'dire encore une fois')]],
  ),
];
