import type { CourseAbout } from '../../types';
import { b, card, dict, dlg, doc, flash, gap, hear, lesson, mc, ord, P, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'You work, or you would like to work, in other people’s homes: with an older person, with a family, or as a cleaner. In someone’s home, people speak calmly and the relationship is more personal. You have to ask before you act, understand an instruction given from the next room, and say clearly that something is wrong. This course uses short sentences, a lot of listening and short dialogues from the working day: arriving, doing the tasks, writing in the notebook. It teaches the language of the job. For care and medicines, always follow the instructions of your service.',
    'Vous travaillez, ou vous aimeriez travailler, chez des particuliers : auprès d’une personne âgée, dans une famille ou pour faire le ménage. Chez quelqu’un, on parle calmement et la relation est plus personnelle. Il faut demander avant d’agir, comprendre une consigne donnée depuis la pièce d’à côté et dire clairement qu’il y a un problème. Ce cours utilise des phrases courtes, beaucoup d’écoute et de petits dialogues de la journée : arriver, faire les tâches, écrire dans le cahier. Il enseigne la langue du métier. Pour les soins et les médicaments, suivez toujours les consignes de votre service.',
  ),
  outcomes: [
    b('Greet a person at home and speak with respect', 'Saluer une personne chez elle et lui parler avec respect'),
    b('Understand instructions for the day', 'Comprendre les consignes de la journée'),
    b('Ask someone to repeat or to show you', 'Demander de répéter ou de montrer'),
    b('Report a problem and write in the communication book', 'Signaler un problème et écrire dans le cahier de liaison'),
  ],
};

const C = 'home-care';
export default [
  lesson(C, 1, ['arriving-and-speaking-with-respect', 'arriver-et-parler-avec-respect'],
    b('Arriving at someone’s home', 'Arriver chez quelqu’un'),
    b('Ring, say who you are, ask before you act, and use respectful words.', 'Sonner, dire qui l’on est, demander avant d’agir et utiliser des mots respectueux.'),
    [b('Say who you are at the door', 'Se présenter à la porte'), b('Ask for permission', 'Demander la permission'), b('Accept a « no »', 'Accepter un « non »')],
    13,
    [
      card(b('You are in someone’s home', 'Vous êtes chez quelqu’un'), b('Before you go in: ring the bell, say your name and your job, wait for the answer. Inside: **ask first, then act**.', 'Avant d’entrer : sonnez, dites votre nom et votre métier, attendez la réponse. À l’intérieur : **demandez d’abord, faites ensuite**.'), {
        ex: [
          ['Bonjour madame, c’est l’aide à domicile.', 'Hello madam, it’s the home helper.'],
          ['Je peux entrer ?', 'May I come in?'],
          ['Vous voulez commencer par quoi ?', 'What would you like to start with?'],
          ['Je suis dans la cuisine. Appelez-moi si vous avez besoin de moi.', 'I am in the kitchen. Call me if you need me.'],
        ],
      }),
      hear('Bonjour ! Entrez, la porte est ouverte. Je suis dans le salon. Excusez-moi, je ne me lève pas, j’ai mal au genou. Et parlez un peu plus fort, s’il vous plaît : je n’entends pas très bien.', b('What does he ask you to do?', 'Que vous demande-t-il ?'), [
        b('Speak louder', 'Parler plus fort'),
        b('Open the door', 'Ouvrir la porte'),
        b('Help him get up', 'L’aider à se lever'),
        b('Come back later', 'Revenir plus tard'),
      ], { voice: 'm2', explain: b('« Je n’entends pas très bien »: speak louder and stand in front of him.', '« Je n’entends pas très bien » : parlez plus fort et mettez-vous devant lui.') }),
      trap(b('An older person is not a child', 'Une personne âgée n’est pas un enfant'), b('Say **vous**, **madame**, **monsieur**. Do not say « mamie » or « papi ». And do not say « On a bien mangé ? » when only one of you has eaten: say **« Vous avez bien mangé ? »**', 'Dites **vous**, **madame**, **monsieur**. Ne dites pas « mamie » ou « papi ». Et ne dites pas « On a bien mangé ? » quand une seule personne a mangé : dites **« Vous avez bien mangé ? »**'), {
        ex: [
          ['Vous avez bien dormi, madame ?', 'Did you sleep well, madam?'],
          ['Prenez votre temps, monsieur.', 'Take your time, sir.'],
        ],
      }),
      sort(b('Respectful or not?', 'Respectueux ou non ?'), [b('respectful', 'respectueux'), b('not respectful', 'pas respectueux')], [
        ['Je peux ouvrir les volets ?', 0],
        ['Alors mamie, ça va ?', 1],
        ['Vous préférez du thé ou du café ?', 0],
        ['Allez, vite, je suis en retard !', 1],
        ['Je vous aide à mettre votre manteau ?', 0],
        ['Finis ton assiette !', 1],
      ]),
      gap(P.completeText, 'Bonjour monsieur. Est-ce que vous ___ un café ? Je ___ ouvrir la fenêtre ? ___ votre temps, je ne suis pas pressé.', ['voulez', 'peux', 'Prenez'], {
        choices: [['voulez', 'veux', 'veulent'], ['peux', 'peut', 'pouvez'], ['Prenez', 'Prends', 'Prendre']],
        tr: 'Hello sir. Would you like a coffee? May I open the window? Take your time, I am not in a hurry.',
      }),
      dlg(b('The first visit', 'La première visite'), b('Moussa rings at Madame Marchand’s door.', 'Moussa sonne chez madame Marchand.'), [['Moussa', 'm'], ['Madame Marchand', 'f']], [
        [1, 'Oui ? Qui est là ?', 'Yes? Who is it?'],
        [0, { options: ['Bonjour madame, c’est Moussa, l’aide à domicile. Je peux entrer ?', 'Bonjour, c’est moi ! J’entre, d’accord ? Vous êtes où ?', 'Salut, c’est l’aide à domicile ! Tu peux ouvrir la porte ?'], explain: b('Your name, your job, then the question.', 'Votre nom, votre métier, puis la question.') }],
        [1, 'Entrez, entrez. Ce n’est pas Sylvie, aujourd’hui ?', 'Come in, come in. It’s not Sylvie today?'],
        [0, 'Non, elle est en vacances. Je la remplace cette semaine.', 'No, she is on holiday. I am replacing her this week.'],
        [1, 'Ah, très bien. Vous commencez par quoi ?', 'Ah, very good. What do you start with?'],
        [0, { options: ['Comme vous préférez, madame. La cuisine ou la chambre ?', 'Par le café, madame. Je suis un peu fatigué, ce matin.', 'Je ne sais pas, madame. Sylvie ne m’a rien dit du tout.'] }],
        [1, 'La cuisine, s’il vous plaît. Moi, je lis mon journal ici.', 'The kitchen, please. I’ll read my newspaper here.'],
        [0, { options: ['Très bien. Appelez-moi si vous avez besoin de moi.', 'Très bien, mais il faut bouger un peu ! Levez-vous, madame.', 'Très bien, et après, vous me donnez votre journal ?'] }],
      ]),
      pairs(b('What is each sentence for?', 'À quoi sert chaque phrase ?'), [
        ['Je peux entrer ?', b('to ask for permission', 'demander la permission')],
        ['Vous avez mal quelque part ?', b('to know if something hurts', 'savoir s’il y a une douleur')],
        ['Qu’est-ce que vous voulez manger ?', b('to choose the meal', 'choisir le repas')],
        ['Je reviens jeudi matin.', b('to say when the next visit is', 'annoncer la prochaine visite')],
        ['Vous avez bien dormi ?', b('to ask about the night', 'demander comment était la nuit')],
      ]),
      mc(P.best, [
        'D’accord, madame. On peut en reparler ce soir, si vous voulez.',
        'Si, si, il faut se laver tous les jours. Allez, on y va !',
        'Comme vous voulez, mais ce n’est vraiment pas très propre.',
        'D’accord, madame. Alors j’ai fini, je rentre chez moi.',
      ], { fr: 'La dame dit : « Non, pas de douche aujourd’hui. »', explain: b('Accept the no, but say that you can talk about it later. Then write it in the notebook.', 'Acceptez le non et laissez une possibilité pour plus tard. Puis notez-le dans le cahier.') }),
      ord(P.order, 'Est-ce que je peux ouvrir les volets ?', { tr: 'May I open the shutters?' }),
      say('Bonjour madame, c’est l’aide à domicile. Je peux entrer ?', 'Hello madam, it’s the home helper. May I come in?'),
    ],
    [
      b('Name, job, question: « C’est Moussa, l’aide à domicile. Je peux entrer ? »', 'Nom, métier, question : « C’est Moussa, l’aide à domicile. Je peux entrer ? »'),
      b('Always vous, madame, monsieur.', 'Toujours vous, madame, monsieur.'),
      b('Ask first, then act. A « no » is an answer.', 'Demandez d’abord, faites ensuite. Un « non » est une réponse.'),
    ],
    [['une aide à domicile', b('a home helper (a man: un aide à domicile)', 'personne qui aide les gens chez eux (un homme : un aide à domicile)')], ['sonner', b('to ring the bell', 'appuyer sur la sonnette')], ['les volets', b('the shutters', 'ils ferment la fenêtre, à l’extérieur')], ['j’ai besoin de vous', b('I need you', 'je ne peux pas le faire sans vous')], ['pressé', b('in a hurry', 'qui n’a pas le temps')]],
  ),

  lesson(C, 2, ['tasks-and-instructions', 'les-taches-et-les-consignes'],
    b('Tasks and instructions', 'Les tâches et les consignes'),
    b('Understand what to do, what not to do, and ask when it is not clear.', 'Comprendre ce qu’il faut faire, ce qu’il ne faut pas faire et demander quand ce n’est pas clair.'),
    [b('Name the cleaning things', 'Nommer le matériel de ménage'), b('Follow an instruction', 'Suivre une consigne'), b('Say that you did not understand', 'Dire que l’on n’a pas compris')],
    13,
    [
      card(b('Three pieces of information', 'Trois informations'), b('An instruction often says **what to do**, **with what**, **where**. Listen for these three things first, and watch for « ne… pas ».', 'Une consigne dit souvent **quoi faire**, **avec quoi**, **où**. Écoutez d’abord ces trois informations, et repérez « ne… pas ».'), {
        ex: [
          ['Passez la serpillière dans la cuisine.', 'Mop the kitchen floor.'],
          ['Changez les draps du grand lit.', 'Change the sheets on the big bed.'],
          ['Faites la poussière avec le chiffon sec.', 'Dust with the dry cloth.'],
          ['Videz la poubelle de la salle de bains.', 'Empty the bathroom bin.'],
        ],
      }),
      flash(b('The cleaning things', 'Le matériel'), [
        ['une serpillière', b('a floor cloth, a mop', 'pour laver le sol')],
        ['un seau', b('a bucket', 'pour mettre de l’eau')],
        ['un chiffon', b('a cloth, a duster', 'pour la poussière')],
        ['une éponge', b('a sponge', 'pour la table et l’évier')],
        ['des gants', b('gloves', 'pour protéger les mains')],
        ['l’évier', b('the kitchen sink', 'pour laver la vaisselle')],
      ]),
      pairs(b('Make the right pairs.', 'Formez les bonnes paires.'), [
        ['passer', 'la serpillière'],
        ['changer', 'les draps'],
        ['vider', 'la poubelle'],
        ['arroser', 'les plantes'],
        ['éteindre', 'la lumière'],
      ], true),
      hear('Bonjour Linh. Aujourd’hui, commencez par la cuisine, s’il vous plaît. Ensuite, changez les draps dans la chambre de maman. N’entrez pas dans le bureau : mon mari travaille. Les produits sont sous l’évier. Merci beaucoup !', b('Where must Linh not go?', 'Où Linh ne doit-elle pas entrer ?'), [
        b('Into the study', 'Dans le bureau'),
        b('Into the kitchen', 'Dans la cuisine'),
        b('Into the bedroom', 'Dans la chambre'),
        b('Into the living room', 'Dans le salon'),
      ], { voice: 'f', explain: b('« N’entrez pas » = do not go in. Listen for « ne… pas ».', '« N’entrez pas » = n’allez pas dans cette pièce. Écoutez bien « ne… pas ».') }),
      sort(b('Do or don’t?', 'À faire, ou à ne pas faire ?'), [b('do', 'à faire'), b('don’t', 'à ne pas faire')], [
        ['Fermez bien la porte à clé.', 0],
        ['Ne jetez pas les journaux.', 1],
        ['Laissez la lumière du couloir allumée.', 0],
        ['N’ouvrez pas à des inconnus.', 1],
        ['Pensez à arroser les plantes.', 0],
        ['Ne lavez pas ce pull à la machine.', 1],
      ]),
      gap(P.completeText, '___ la fenêtre, s’il vous plaît, il fait froid. Ne ___ pas la lampe, elle est cassée. Et ___ attention au chat !', ['Fermez', 'touchez', 'faites'], {
        choices: [['Fermez', 'Fermer', 'Fermé'], ['touchez', 'toucher', 'touché'], ['faites', 'faisez', 'faire']],
        tr: 'Close the window, please, it is cold. Do not touch the lamp, it is broken. And mind the cat!',
        explain: b('-ez for an instruction with vous. Two useful exceptions: faites and dites.', '-ez pour une consigne avec vous. Deux exceptions utiles : faites et dites.'),
      }),
      doc({ look: 'label', title: b('On the bottle', 'Sur la bouteille'), text: 'NETTOYANT POUR SOLS\n\nVerser un bouchon de produit dans un seau d’eau froide.\nPorter des gants.\nNe pas utiliser sur le parquet.\nNe jamais mélanger avec un autre produit.\nTenir hors de portée des enfants.' },
        b('Linh wants to clean the wooden floor in the living room. What must she do?', 'Linh veut laver le parquet du salon. Que doit-elle faire ?'), [
          b('Take another product', 'Prendre un autre produit'),
          b('Pour in two capfuls', 'Verser deux bouchons'),
          b('Use hot water', 'Utiliser de l’eau chaude'),
          b('Mix two products', 'Mélanger deux produits'),
        ], { explain: b('« Ne pas utiliser sur le parquet »: this product is not for wooden floors. On labels, instructions are in the infinitive.', '« Ne pas utiliser sur le parquet » : ce produit n’est pas pour le bois. Sur les étiquettes, les consignes sont à l’infinitif.') }),
      dlg(b('The blue jumper', 'Le pull bleu'), b('Linh works at Monsieur Perez’s home.', 'Linh travaille chez monsieur Perez.'), [['Linh', 'f2'], ['Monsieur Perez', 'm']], [
        [1, 'Vous pouvez laver les chemises, s’il vous plaît ? Mais pas à l’eau chaude.', 'Can you wash the shirts, please? But not in hot water.'],
        [0, { options: ['D’accord, pas à l’eau chaude. Trente degrés, c’est bien ?', 'D’accord, à l’eau chaude. Soixante degrés, c’est bien ?', 'D’accord. Vous voulez aussi un verre d’eau chaude ?'], explain: b('Repeat the key word: he hears that you understood.', 'Répétez le mot principal : il entend que vous avez compris.') }],
        [1, 'Oui, trente degrés. Et le pull bleu, à la main.', 'Yes, thirty degrees. And the blue jumper, by hand.'],
        [0, 'Pardon, je n’ai pas compris. Vous pouvez répéter ?', 'Sorry, I didn’t understand. Can you repeat?'],
        [1, 'Le pull bleu ne va pas dans la machine. Il est en laine.', 'The blue jumper does not go in the machine. It is made of wool.'],
        [0, { options: ['Ah, je comprends : je le lave à la main.', 'Ah, je comprends : je le mets en dernier.', 'Ah, je comprends : il est bleu et très joli.'] }],
        [1, 'C’est ça. Merci, Linh.', 'That’s it. Thank you, Linh.'],
        [0, 'Et où est-ce que je mets le linge propre ?', 'And where do I put the clean laundry?'],
        [1, 'Dans l’armoire de la chambre.', 'In the bedroom wardrobe.'],
      ]),
      dict('Les produits sont sous l’évier, dans la cuisine.', { voice: 'f' }),
      say('Pardon, je n’ai pas compris. Vous pouvez me montrer ?', 'Sorry, I didn’t understand. Can you show me?'),
    ],
    [
      b('Listen for: what, with what, where.', 'Écoutez : quoi, avec quoi, où.'),
      b('« Ne… pas » changes everything: repeat the instruction.', '« Ne… pas » change tout : répétez la consigne.'),
      b('« Vous pouvez répéter ? Vous pouvez me montrer ? »', '« Vous pouvez répéter ? Vous pouvez me montrer ? »'),
    ],
    [['une consigne', b('an instruction', 'ce qu’il faut faire')], ['les draps', b('the sheets', 'les tissus du lit')], ['le linge', b('the laundry, the washing', 'les vêtements, les draps et les serviettes que l’on lave')], ['mélanger', b('to mix', 'mettre ensemble')], ['à la main', b('by hand', 'sans machine')]],
  ),

  lesson(C, 3, ['problems-and-the-liaison-notebook', 'les-problemes-et-le-cahier-de-liaison'],
    b('Problems and the notebook', 'Les problèmes et le cahier'),
    b('Say what happened, tell the right person, and leave a clear note.', 'Dire ce qui s’est passé, prévenir la bonne personne et laisser un mot clair.'),
    [b('Read a communication book', 'Lire un cahier de liaison'), b('Tell what happened', 'Raconter ce qui s’est passé'), b('Call for help', 'Appeler à l’aide')],
    13,
    [
      card(b('The communication book (cahier de liaison)', 'Le cahier de liaison'), b('This notebook stays in the person’s home. The family, the nurse and your colleagues read it. Write **the day and time**, **what you did**, **what you saw**, **what must be done next**.', 'Ce cahier reste chez la personne. La famille, l’infirmière et vos collègues le lisent. Écrivez **le jour et l’heure**, **ce que vous avez fait**, **ce que vous avez vu**, **ce qu’il faut faire après**.'), {
        ex: [
          ['Madame a bien mangé à midi.', 'Madame ate well at lunch.'],
          ['Il n’y a plus de lait.', 'There is no milk left.'],
          ['Monsieur a mal au dos depuis hier.', 'Monsieur has had back pain since yesterday.'],
        ],
      }),
      doc({ look: 'notice', title: b('Notebook of Madame Marchand', 'Cahier de madame Marchand'), text: 'Mardi, 8 h 30. Petit-déjeuner : deux tartines et un thé. Toilette faite. Madame est de bonne humeur. Sylvie\n\nMardi, 12 h. Elle a mangé la moitié du poisson. Elle n’a pas voulu de dessert. Petite promenade. Moussa\n\nMardi, 18 h. Elle a mal au genou. J’ai prévenu sa fille. Demain : acheter du lait. Moussa' },
        b('Sylvie comes on Wednesday morning. What is there still to do?', 'Sylvie vient mercredi matin. Que reste-t-il à faire ?'), [
          b('Buy milk', 'Acheter du lait'),
          b('Tell the family', 'Prévenir la famille'),
          b('Cook the fish', 'Préparer le poisson'),
          b('Go for a walk', 'Faire une promenade'),
        ], { explain: b('Moussa has already told the family: « J’ai prévenu sa fille ». Only « Demain : acheter du lait » is left.', 'Moussa a déjà prévenu la famille : « J’ai prévenu sa fille ». Il reste seulement « Demain : acheter du lait ».') }),
      card(b('Saying what happened', 'Dire ce qui s’est passé'), b('Most verbs take **avoir**: elle a mangé. A few verbs of movement take **être**: elle est sortie, il est tombé. With **être**, add **e** for a woman.', 'La plupart des verbes prennent **avoir** : elle a mangé. Quelques verbes de mouvement prennent **être** : elle est sortie, il est tombé. Avec **être**, ajoutez **e** pour une femme.'), {
        ex: [
          ['J’ai fait la chambre et la salle de bains.', 'I did the bedroom and the bathroom.'],
          ['Elle est sortie dans le jardin.', 'She went out into the garden.'],
          ['Il n’a pas voulu manger.', 'He did not want to eat.'],
        ],
      }),
      gap(P.completeText, 'Ce matin, j’___ le petit-déjeuner. Madame ___ un peu de pain. Ensuite, elle ___ dans le jardin avec moi.', ['ai préparé', 'a mangé', 'est sortie'], {
        choices: [['ai préparé', 'a préparé', 'ai préparer'], ['a mangé', 'est mangée', 'ont mangé'], ['est sortie', 'a sorti', 'est sorti']],
        tr: 'This morning, I prepared breakfast. Madame ate a little bread. Then she went out into the garden with me.',
      }),
      sort(b('In the notebook, write facts. Fact or opinion?', 'Dans le cahier, écrivez des faits. Fait ou opinion ?'), [b('a fact', 'un fait'), b('an opinion', 'une opinion')], [
        ['Elle a mangé la moitié du repas.', 0],
        ['Elle est difficile.', 1],
        ['Il a refusé la douche.', 0],
        ['Il est paresseux.', 1],
        ['Elle a dormi jusqu’à dix heures.', 0],
        ['Sa fille n’est pas très gentille.', 1],
      ]),
      hear('Bonjour, c’est Karim. Ce matin, monsieur Dubois était fatigué et il n’a presque rien mangé. J’ai appelé sa fille. L’infirmière passe à dix-sept heures. Ce soir, est-ce que tu peux préparer une soupe et noter ce qu’il mange ? Merci, à demain !', b('What must you do this evening?', 'Que devez-vous faire ce soir ?'), [
        b('Make some soup', 'Faire une soupe'),
        b('Call the nurse', 'Appeler l’infirmière'),
        b('Call the family', 'Appeler la famille'),
        b('Come back at five', 'Revenir à cinq heures'),
      ], { voice: 'm', explain: b('Karim has already called Monsieur Dubois’s daughter, and the nurse is coming. Your job is to make the soup and write down what he eats.', 'Karim a déjà appelé la fille de monsieur Dubois, et l’infirmière va venir. Vous, vous devez préparer la soupe et noter ce qu’il mange.') }),
      tip(b('In an emergency', 'En cas d’urgence'), b('Call **15** or **112**. Say where you are, who is with you and what happened. Answer the questions and do not hang up first. For medicines, never decide alone: follow the doctor’s prescription and the instructions of your service. If you are not sure, call your service.', 'Appelez le **15** ou le **112**. Dites où vous êtes, qui est avec vous et ce qui s’est passé. Répondez aux questions et ne raccrochez pas en premier. Pour les médicaments, ne décidez jamais seul : suivez l’ordonnance du médecin et les consignes de votre service. En cas de doute, appelez votre service.'), {
        ex: [
          ['Je suis au douze, rue des Roses, au premier étage.', 'I am at number twelve, rue des Roses, on the first floor.'],
          ['Une dame de quatre-vingts ans est tombée.', 'An eighty-year-old lady has fallen.'],
          ['Elle parle, mais elle a très mal à la jambe.', 'She is talking, but her leg hurts a lot.'],
        ],
      }),
      dlg(b('Nobody opens the door', 'Personne n’ouvre la porte'), b('Moussa calls his service.', 'Moussa appelle son service.'), [['Moussa', 'm'], ['La responsable', 'f2']], [
        [1, 'Service d’aide à domicile, bonjour.', 'Home help service, hello.'],
        [0, { options: ['Bonjour, c’est Moussa. Je suis chez madame Marchand et elle n’ouvre pas.', 'Bonjour, c’est Moussa. Je suis chez madame Marchand et tout va bien.', 'Bonjour, il y a un problème. Vous pouvez venir tout de suite ?'], explain: b('Who, where, what: she can help at once.', 'Qui, où, quoi : elle peut aider tout de suite.') }],
        [1, 'Vous avez sonné plusieurs fois ?', 'Did you ring several times?'],
        [0, 'Oui, trois fois. J’ai aussi téléphoné, mais elle ne répond pas.', 'Yes, three times. I also phoned, but she doesn’t answer.'],
        [1, 'Est-ce que vous entendez quelque chose ?', 'Can you hear anything?'],
        [0, { options: ['Oui, j’entends la télévision, et les volets sont fermés.', 'Oui, je vous entends très bien. Et vous, ça va ?', 'Non, je n’écoute jamais la télévision au travail.'] }],
        [1, 'J’appelle sa fille, elle a les clés. Restez devant la porte.', 'I’ll call her daughter, she has the keys. Stay by the door.'],
        [0, { options: ['D’accord, je reste ici. Vous me rappelez vite ?', 'D’accord, je rentre chez moi. À demain !', 'D’accord, je casse la porte. À tout de suite !'] }],
        [1, 'Dans cinq minutes. Et si elle ne vient pas, on appelle les secours.', 'In five minutes. And if she doesn’t come, we’ll call the emergency services.'],
      ], true),
      ord(P.order, 'Il n’y a plus de savon dans la salle de bains.', { tr: 'There is no soap left in the bathroom.' }),
      write(b('Your note (25 to 45 words)', 'Votre mot (25 à 45 mots)'), b('It is Thursday, 11.30 a.m. You did the bedroom and the kitchen. Madame ate a little. She did not want to go out. Write in the notebook.', 'Nous sommes jeudi, il est 11 h 30. Vous avez fait la chambre et la cuisine. Madame a un peu mangé. Elle n’a pas voulu sortir. Écrivez dans le cahier.'), 25, 45, [
        b('The day and the time', 'Le jour et l’heure'),
        b('What you did', 'Ce que vous avez fait'),
        b('What you saw, with facts', 'Ce que vous avez vu, avec des faits'),
        b('What to do tomorrow', 'Ce qu’il faut faire demain'),
      ], 'Jeudi, 11 h 30. J’ai fait la chambre et la cuisine. Madame a mangé une soupe et un yaourt. Elle n’a pas voulu sortir, parce qu’elle a mal au genou. Demain : acheter du pain. Moussa', { phrases: ['J’ai fait…', 'Madame a mangé…', 'Elle n’a pas voulu…', 'Demain : …'] }),
      say('Bonjour, je suis chez madame Marchand et elle ne répond pas.', 'Hello, I am at Madame Marchand’s home and she is not answering.'),
    ],
    [
      b('The notebook: day, time, what I did, what I saw, what is next.', 'Le cahier : jour, heure, ce que j’ai fait, ce que j’ai vu, la suite.'),
      b('Facts, not opinions.', 'Des faits, pas des opinions.'),
      b('On the phone: who, where, what. Emergency: 15 or 112.', 'Au téléphone : qui, où, quoi. Urgence : le 15 ou le 112.'),
    ],
    [['prévenir', b('to tell, to warn', 'donner une information à quelqu’un')], ['noter', b('to write down', 'écrire')], ['tomber', b('to fall', 'aller par terre')], ['refuser', b('to refuse', 'dire non')], ['les secours', b('the emergency services', 'les pompiers, le Samu')]],
  ),
];
