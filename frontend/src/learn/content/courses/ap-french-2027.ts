import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, hear, lesson, mc, ord, P, pairs, say, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'This course is for American high-school students who take AP French Language and Culture in May 2027, the first year of the fully digital exam and of the course project. You practise reading a chart, following a report or an interview, writing an argumentative essay with three sources, presenting your project and answering recorded questions. The format was checked in December 2026 on the College Board website, AP Central: check it again with your teacher in spring 2027.',
    'Ce cours s’adresse aux lycéens américains qui passent l’AP French Language and Culture en mai 2027, première année de l’examen entièrement numérique et du projet de cours. Vous vous entraînez à lire un graphique, à suivre un reportage ou un entretien, à écrire un essai argumenté avec trois sources, à présenter votre projet et à répondre à des questions enregistrées. Le format a été vérifié en décembre 2026 sur AP Central, le site du College Board : vérifiez-le de nouveau avec votre professeur au printemps 2027.',
  ),
  outcomes: [
    b('Describe a chart and understand what a speaker implies', 'Décrire un graphique et comprendre ce qu’une personne laisse entendre'),
    b('Build an essay around ideas, with three sources', 'Construire un essai autour d’idées, avec trois sources'),
    b('Explain the values that a cultural practice reveals', 'Expliquer les valeurs que révèle une pratique culturelle'),
    b('Answer an unexpected question in 40 seconds', 'Répondre à une question imprévue en 40 secondes'),
  ],
};

const C = 'ap-french-2027';
export default [
  lesson(C, 1, ['ap-french-2027-listening-and-reading', 'ecouter-et-lire-pour-l-ap-french-2027'],
    b('Listening and reading: beyond the words', 'Écouter et lire : au-delà des mots'),
    b('Read a chart, follow instructions and hear what is not said directly.', 'Lire un graphique, suivre des consignes et entendre ce qui n’est pas dit directement.'),
    [b('See the whole exam', 'Voir l’ensemble de l’examen'), b('Put figures into words', 'Mettre des chiffres en mots'), b('Infer an attitude', 'Déduire une attitude')],
    13,
    [
      exam(b('The exam of May 6, 2027', 'L’examen du 6 mai 2027'), b('Everything happens in the Bluebook app, in about **2 hours and 30 minutes**. Each section counts for half of the score.', 'Tout se passe dans l’application Bluebook, en **2 heures 30** environ. Chaque section compte pour la moitié de la note.'), {
        table: {
          head: [b('Task', 'Tâche'), b('Time', 'Durée'), b('Weight', 'Poids')],
          rows: [
            [b('1. Project Presentation', '1. Présentation du projet'), b('3 min to prepare, 3 min to speak', '3 min de préparation, 3 min de parole'), '20 %'],
            [b('2. Project Q&A: 4 questions', '2. Quatre questions sur le projet'), b('40 seconds per answer', '40 secondes par réponse'), '15 %'],
            [b('3. Argumentative Essay: 3 sources', '3. Essai argumenté : 3 sources'), '55 min', '15 %'],
            [b('Listening: 25 questions', 'Écoute : 25 questions'), '40 min', '25 %'],
            [b('Reading: 30 questions', 'Lecture : 30 questions'), '40 min', '25 %'],
          ],
        },
      }),
      card(b('Making figures speak', 'Faire parler les chiffres'), b('Some listening and reading sets come with a chart. You do not need every number: look for **the largest, the smallest, and the change**.', 'Certaines séries d’écoute et de lecture sont accompagnées d’un graphique. Inutile de tout retenir : cherchez **le plus grand, le plus petit et le changement**.'), {
        ex: [
          ['Plus de la moitié des élèves sont d’accord.', 'More than half of the students agree.'],
          ['Un quart d’entre eux hésitent.', 'A quarter of them hesitate.'],
          ['Le nombre de concerts a doublé en cinq ans.', 'The number of concerts has doubled in five years.'],
          ['Les ventes baissent, tandis que les abonnements augmentent.', 'Sales are falling, while subscriptions are rising.'],
        ],
      }),
      doc({ title: b('Survey in a high school', 'Enquête dans un lycée'), text: 'Comment écoutez-vous le plus souvent de la musique ?\n200 lycéens de Dakar\n\nSur un téléphone | 62 %\nÀ la radio | 17 %\nEn concert ou à une fête | 14 %\nSur un ordinateur | 7 %', source: b('Figures invented for this exercise', 'Chiffres inventés pour cet exercice') },
        b('Which sentence describes the chart correctly?', 'Quelle phrase décrit correctement le tableau ?'), [
          'Plus de la moitié des élèves utilisent surtout leur téléphone.',
          'Un quart des élèves écoutent surtout la radio à la maison.',
          'L’ordinateur arrive juste derrière le téléphone portable.',
          'La plupart des élèves préfèrent la musique des concerts.',
        ], { explain: b('62 % is more than half. 17 % is less than a quarter, and the computer comes last.', '62 %, c’est plus de la moitié. 17 %, c’est moins d’un quart, et l’ordinateur arrive en dernier.') }),
      gap(P.completeText, 'En 2015, la radio ___ en tête. Aujourd’hui, elle a perdu sa place : elle est loin ___ le téléphone. Le nombre d’abonnés à un service en ligne a ___ : il est passé de deux cents à six cents. ___, les ventes de disques ont baissé.', ['arrivait', 'derrière', 'triplé', 'En revanche'], {
        choices: [['arrivait', 'arrivera', 'arriverait'], ['derrière', 'devant', 'entre'], ['triplé', 'doublé', 'diminué'], ['En revanche', 'Par exemple', 'De même']],
        tr: 'In 2015, radio came first. Today, it has lost its place: it is far behind the phone. The number of subscribers to an online service has tripled: it went from two hundred to six hundred. On the other hand, record sales have fallen.',
      }),
      pairs(b('What does each question ask you to find?', 'Que faut-il chercher pour chaque question ?'), [
        ['Quel est le but de l’article ?', b('the author’s intention', 'l’intention de l’auteur')],
        ['Que peut-on déduire de cette remarque ?', b('an idea that is not written', 'une idée qui n’est pas écrite')],
        ['À qui s’adresse cette annonce ?', b('the audience', 'le public')],
        ['Que signifie le mot « toile » dans ce texte ?', b('a meaning in context', 'un sens dans le contexte')],
      ]),
      hear('À Fort-de-France, une médiathèque prête désormais des instruments de musique comme on prête des livres. Guitares, tambours, claviers : chacun peut repartir avec un instrument pour trois semaines. L’objectif n’est pas de former des musiciens professionnels, explique l’équipe, mais de permettre à des familles d’essayer avant d’acheter.', b('What is the aim of this service?', 'Quel est le but de ce service ?'), [
        b('To let families try an instrument', 'Permettre aux familles d’essayer un instrument'),
        b('To train professional musicians', 'Former des musiciens professionnels'),
        b('To sell instruments at a low price', 'Vendre des instruments à petit prix'),
        b('To lend music books for three weeks', 'Prêter des livres de musique trois semaines'),
      ], { voice: 'f2', explain: b('« L’objectif n’est pas… mais… » : the answer comes after « mais ».', '« L’objectif n’est pas… mais… » : la réponse arrive après « mais ».') }),
      hear('Pour enregistrer votre exposé, installez-vous dans une pièce calme et faites d’abord un essai de dix secondes. Réécoutez-le : si vous entendez un écho, rapprochez-vous du micro. Ensuite seulement, lancez l’enregistrement complet. Inutile de recommencer à chaque petite erreur : corrigez-vous à voix haute et continuez.', b('What should you do after a small mistake?', 'Que faut-il faire après une petite erreur ?'), [
        b('Correct it aloud and go on', 'La corriger à voix haute et continuer'),
        b('Start the recording again', 'Recommencer l’enregistrement'),
        b('Move closer to the microphone', 'Se rapprocher du micro'),
        b('Do another ten-second test', 'Refaire un essai de dix secondes'),
      ], { voice: 'm', explain: b('All four actions are in the recording, but only one goes with « petite erreur ».', 'Les quatre actions sont dans l’enregistrement, mais une seule va avec « petite erreur ».') }),
      trap(b('A word you heard is not proof', 'Un mot entendu n’est pas une preuve'), b('Wrong options are often built with words from the document. Before you choose, say the idea again in **your own words**. If you cannot, listen or read once more for the link words: mais, en réalité, au lieu de, pourtant.', 'Les mauvaises réponses reprennent souvent des mots du document. Avant de choisir, redites l’idée avec **vos propres mots**. Si vous n’y arrivez pas, cherchez de nouveau les mots de liaison : mais, en réalité, au lieu de, pourtant.')),
      hear('On me demande souvent si je préfère chanter en français ou en fon. En réalité, je ne choisis pas. Le fon me vient quand je pense à ma grand-mère, le français quand je m’adresse à toute une salle. Certains y voient un conflit. Pour moi, ce sont deux fenêtres de la même maison.', b('What does the singer mean by « deux fenêtres »?', 'Que veut dire la chanteuse par « deux fenêtres » ?'), [
        b('Her two languages complete each other', 'Ses deux langues se complètent'),
        b('She will have to choose one language', 'Elle devra choisir une langue'),
        b('Her grandmother refuses French', 'Sa grand-mère refuse le français'),
        b('She sings only for her family', 'Elle chante seulement pour sa famille'),
      ], { voice: 'f', explain: b('Two windows, one house: the image answers those who see « un conflit ».', 'Deux fenêtres, une seule maison : l’image répond à ceux qui voient « un conflit ».') }),
      doc({ look: 'page', title: b('Short story', 'Nouvelle'), text: 'Mon père ne disait jamais qu’il aimait une chanson. Il posait sa fourchette, c’était tout.\n\nCe soir-là, quand ma sœur eut fini de chanter, la fourchette resta longtemps près de l’assiette. Personne n’osa parler. Alors ma sœur, qui avait tremblé toute la journée, se mit à sourire et demanda du pain.', source: b('Text written for this course', 'Texte écrit pour ce cours') },
        b('Why does the sister smile?', 'Pourquoi la sœur sourit-elle ?'), [
          b('She understands that her father liked the song', 'Elle comprend que son père a aimé la chanson'),
          b('She is pleased that the meal is over at last', 'Elle est contente que le repas soit enfin terminé'),
          b('She notices that her father was not listening', 'Elle remarque que son père n’écoutait pas'),
          b('She finds the silence of her family funny', 'Elle trouve le silence de sa famille amusant'),
        ], { explain: b('The first two sentences give the code: a fork put down means « I like it ».', 'Les deux premières phrases donnent le code : la fourchette posée veut dire « j’aime ».') }),
    ],
    [
      b('In a chart: the largest, the smallest, the change.', 'Dans un graphique : le plus grand, le plus petit, le changement.'),
      b('Say the idea in your own words before you choose.', 'Redites l’idée avec vos mots avant de choisir.'),
      b('The answer often follows mais or en réalité.', 'La réponse suit souvent mais ou en réalité.'),
    ],
    [['tandis que', b('while, whereas', 'alors que')], ['un abonné', b('a subscriber', 'personne qui paie chaque mois un service')], ['désormais', b('from now on', 'à partir de maintenant')], ['déduire', b('to infer', 'comprendre à partir d’indices')], ['s’adresser à', b('to speak to, to be intended for', 'parler à, être destiné à')]],
  ),

  lesson(C, 2, ['ap-french-argumentative-essay', 'l-essai-argumente-de-l-ap-french'],
    b('The argumentative essay with three sources', 'L’essai argumenté avec trois sources'),
    b('Work on one topic from the sources to the finished essay: should schools teach regional languages?', 'Travailler un sujet, des sources à l’essai terminé : l’école doit-elle enseigner les langues régionales ?'),
    [b('Read and hear three points of view', 'Lire et écouter trois points de vue'), b('Organise by ideas', 'Organiser par idées'), b('Use a source without copying it', 'Utiliser une source sans la copier')],
    13,
    [
      card(b('Three sources, one opinion: yours', 'Trois sources, une opinion : la vôtre'), b('The sources do not agree with one another. Your work is not to summarise them: it is to **defend a position** and to use all three. Build each paragraph around an idea, not a source.', 'Les sources ne sont pas d’accord entre elles. Votre travail n’est pas de les résumer, mais de **défendre une position** en les utilisant toutes les trois. Consacrez chaque paragraphe à une idée, pas à une source.'), {
        table: {
          head: [b('Weak plan', 'Plan faible'), b('Strong plan', 'Plan solide')],
          rows: [
            [b('Paragraph 1: source 1 says…', 'Paragraphe 1 : la source 1 dit…'), b('My first reason, with source 1', 'Ma première raison, avec la source 1')],
            [b('Paragraph 2: source 2 says…', 'Paragraphe 2 : la source 2 dit…'), b('My second reason, with source 2 and an example', 'Ma deuxième raison, avec la source 2 et un exemple')],
            [b('Paragraph 3: source 3 says…', 'Paragraphe 3 : la source 3 dit…'), b('The objection of source 3, and my answer', 'L’objection de la source 3, et ma réponse')],
          ],
        },
      }),
      doc({ look: 'article', title: b('Source 1: article', 'Source 1 : article'), text: 'Une porte de plus\n\nQuand une école enseigne la langue d’une région, elle ne remplace pas le français : elle ajoute une porte. Les enseignants de notre réseau constatent que les élèves comparent les mots, posent davantage de questions et parlent plus volontiers avec leurs grands-parents.\n\nUne langue que l’on n’entend plus à l’école disparaît souvent en deux générations. Avec elle s’en vont des chansons, des recettes et des noms de lieux.', source: b('Text written for this exercise', 'Texte écrit pour cet exercice') },
        b('What is the main argument?', 'Quel est l’argument principal ?'), [
          b('Teaching these languages keeps a heritage alive', 'Enseigner ces langues fait vivre un patrimoine'),
          b('French is losing its place in the schools', 'Le français perd sa place dans les écoles'),
          b('Grandparents should help in language classes', 'Les grands-parents devraient aider en classe de langue'),
          b('Bilingual students are better at every subject', 'Les élèves bilingues réussissent mieux dans toutes les matières'),
        ], { explain: b('The last two sentences show what is lost when the language is no longer taught.', 'Les deux dernières phrases montrent ce qui se perd quand la langue n’est plus enseignée.') }),
      doc({ title: b('Source 2: survey', 'Source 2 : enquête'), text: 'Faut-il proposer une langue régionale à l’école ?\n300 parents d’élèves\n\nOui, pour les volontaires | 48 %\nOui, pour tous les élèves | 16 %\nNon | 29 %\nSans opinion | 7 %', source: b('Figures invented for this exercise', 'Chiffres inventés pour cet exercice') },
        b('What can you write with this survey?', 'Que pouvez-vous écrire avec cette enquête ?'), [
          'Près des deux tiers des parents acceptent ces cours.',
          'Près de la moitié des parents refusent ces cours.',
          'Un parent sur deux veut des cours obligatoires.',
          'Les parents sans opinion forment le premier groupe.',
        ], { explain: b('48 % + 16 % = 64 %, almost two thirds. By adding two lines of a chart, you get a solid argument.', '48 % + 16 % = 64 %, presque deux tiers. En additionnant deux lignes, vous obtenez un argument solide.') }),
      hear('Je comprends l’attachement à ces langues : chez moi, on parlait corse. Mais je dirige un petit lycée. Cette année, je n’ai trouvé ni professeur de physique à plein temps, ni salle libre le vendredi. Avant d’ajouter une matière, donnons-nous les moyens d’enseigner correctement celles que nous avons déjà.', b('Source 3: what is the head teacher’s position?', 'Source 3 : quelle est la position du proviseur ?'), [
        b('Schools lack the means for it', 'Les écoles manquent de moyens pour cela'),
        b('Regional languages are of no use', 'Les langues régionales ne servent à rien'),
        b('Physics should become optional', 'La physique devrait devenir facultative'),
        b('He would like to teach Corsican', 'Il aimerait enseigner le corse'),
      ], { voice: 'm', explain: b('He first says that he understands, then « Mais » introduces his real position: the means come first.', 'Il dit d’abord qu’il comprend, puis « Mais » introduit sa vraie position : les moyens d’abord.') }),
      card(b('Bringing a source into your text', 'Faire entrer une source dans son texte'), b('Always say **where** the idea comes from, then what it **proves** for you.', 'Dites toujours **d’où** vient l’idée, puis ce qu’elle **prouve** pour vous.'), {
        ex: [
          ['Selon la source 1, une langue peut disparaître en deux générations.', 'According to source 1, a language can disappear in two generations.'],
          ['D’après l’enquête, la plupart des parents y sont favorables.', 'According to the survey, most parents are in favour of it.'],
          ['Comme le souligne le proviseur, les salles manquent.', 'As the head teacher points out, there are not enough rooms.'],
          ['Cet argument est recevable ; cependant, il existe une solution.', 'This argument is fair; however, there is a solution.'],
        ],
      }),
      mc(b('Which sentence uses source 1 best?', 'Quelle phrase utilise le mieux la source 1 ?'), [
        'Selon la source 1, l’absence d’une langue à l’école accélère sa disparition.',
        'La source 1 parle des langues et donne beaucoup d’informations intéressantes.',
        'Une langue que l’on n’entend plus à l’école disparaît souvent en deux générations.',
        'Selon la source 1, les élèves bilingues parlent moins avec leurs grands-parents.',
      ], { explain: b('To use a source well, name it, put it in your own words and respect its meaning. Here, one option copies the text without naming it, one says nothing, and one reverses the meaning.', 'Pour bien utiliser une source, nommez-la, reformulez-la et respectez son sens. Ici, une phrase copie le texte sans le nommer, une ne dit rien et une inverse le sens.') }),
      sort(b('Position, evidence or answer to an objection?', 'Position, preuve ou réponse à une objection ?'), [b('position', 'position'), b('evidence', 'preuve'), b('answer to an objection', 'réponse à une objection')], [
        ['Je suis convaincu que l’école doit proposer ces cours.', 0],
        ['À mes yeux, cet enseignement doit rester facultatif.', 0],
        ['L’enquête montre que près de trois parents sur dix s’y opposent.', 1],
        ['La source 1 note que les élèves posent plus de questions.', 1],
        ['Certes, les professeurs sont rares, mais un cours en ligne est possible.', 2],
        ['Le budget est limité, il est vrai ; on peut toutefois commencer par une heure.', 2],
      ]),
      ord(P.order, 'Bien que les moyens soient limités, ce projet reste tout à fait possible.', { tr: 'Although means are limited, this project remains entirely possible.', explain: b('bien que + subjunctive: it admits the objection before your answer.', 'bien que + subjonctif : on admet l’objection avant d’y répondre.') }),
      gap(b('Complete with the subjunctive.', 'Complétez avec le subjonctif.'), 'Il faut que chaque élève ___ (pouvoir) choisir, afin que ces langues ___ (vivre) encore demain. Bien que ce cours ___ (être) court, il a du sens.', ['puisse', 'vivent', 'soit'], { tr: 'Every student must be able to choose, so that these languages are still alive tomorrow. Although this class is short, it is worthwhile.' }),
      write(b('Essay (170 to 230 words)', 'Essai (170 à 230 mots)'), b('Should schools teach regional languages? Take a position and defend it. Use the three sources of this lesson and name them. As a reminder: source 1 (article), a language that is no longer heard at school often disappears in two generations; source 2 (survey of 300 parents), 48 % want these classes for volunteers, 16 % for all students, 29 % say no; source 3 (a head teacher), teachers and rooms are lacking.', 'L’école doit-elle enseigner les langues régionales ? Prenez position et défendez votre point de vue. Utilisez les trois sources de cette leçon et nommez-les. Pour rappel : source 1 (article), une langue que l’on n’entend plus à l’école disparaît souvent en deux générations ; source 2 (enquête auprès de 300 parents), 48 % veulent ces cours pour les volontaires, 16 % pour tous les élèves, 29 % disent non ; source 3 (un proviseur), les professeurs et les salles manquent.'), 170, 230, [
        b('A clear position in the introduction', 'Une position claire dès l’introduction'),
        b('The three sources, named and reworded', 'Les trois sources, nommées et reformulées'),
        b('One objection, and your answer', 'Une objection et votre réponse'),
        b('An example of your own', 'Un exemple personnel'),
      ], 'À l’heure où l’anglais est partout, certains se demandent si l’école doit encore enseigner les langues régionales. Pour ma part, je pense qu’elle doit les proposer, sans les imposer.\n\nD’abord, ces langues portent une mémoire. Selon la source 1, une langue absente de l’école peut s’éteindre rapidement, et avec elle des chansons et des noms de lieux. En Louisiane, mon arrière-grand-mère a cessé de parler français parce qu’on le lui interdisait en classe. Ma famille a ainsi perdu une partie de son histoire.\n\nEnsuite, cette idée répond à une vraie demande. L’enquête de la source 2 révèle que près des deux tiers des parents y sont favorables, mais que la plupart d’entre eux préfèrent un cours réservé aux volontaires. C’est justement la solution que je défends.\n\nCertes, le proviseur de la source 3 rappelle que les professeurs et les salles manquent. Son inquiétude est légitime. Cependant, plusieurs lycées pourraient partager le même enseignant, une heure par semaine, grâce à la visioconférence.\n\nEn conclusion, offrir ce choix ne retire rien au français ni aux sciences. Cela permet simplement à ceux qui le souhaitent de garder un lien avec les générations précédentes.', {
        phrases: ['Pour ma part, je pense que…', 'Selon la source 1,…', 'Certes,… Cependant,…', 'En conclusion,…'],
        modelNote: b('Each paragraph starts with an idea. The sources come after it, as proof.', 'Chaque paragraphe commence par une idée. Les sources viennent ensuite, comme preuves.'),
      }),
    ],
    [
      b('One paragraph = one idea, not one source.', 'Un paragraphe = une idée, pas une source.'),
      b('Reword, name the source, say what it proves.', 'Reformuler, nommer la source, dire ce qu’elle prouve.'),
      b('Admit an objection, then answer it: certes… cependant…', 'Admettre une objection, puis y répondre : certes… cependant…'),
    ],
    [['constater', b('to notice, to observe', 'voir et reconnaître un fait')], ['facultatif', b('optional', 'qui n’est pas obligatoire')], ['recevable', b('fair, acceptable (argument)', 'que l’on peut accepter')], ['s’opposer à', b('to be against', 'être contre')], ['certes', b('admittedly', 'il est vrai que')]],
  ),

  lesson(C, 3, ['ap-french-project-presentation-and-questions', 'presenter-son-projet-a-l-ap-french'],
    b('The project: present it, then answer', 'Le projet : présenter, puis répondre'),
    b('From research to three minutes of speech, then four questions you have never heard.', 'De la recherche à trois minutes de parole, puis quatre questions que l’on découvre.'),
    [b('Link what people do with what they believe', 'Relier ce que l’on fait et ce que l’on croit'), b('Write notes that help you speak', 'Écrire des notes qui aident à parler'), b('Answer, illustrate, compare', 'Répondre, illustrer, comparer')],
    13,
    [
      exam(b('The project, from January to May', 'Le projet, de janvier à mai'), b('For 2027, the theme comes from Unit 3, **Art and Creativity**, seen through **music**. The packet of sources is released in January.', 'Pour 2027, le thème vient de l’unité 3, **Art et créativité**, à travers **la musique**. Le dossier de sources est publié en janvier.'), {
        points: [
          b('**You choose** a French-speaking region or community and at least **three factors** to explain.', '**Vous choisissez** une région ou une communauté francophone et au moins **trois éléments** à expliquer.'),
          b('By **April 30**, you submit a short outline, the Personalized Project Reference, with a word or character limit.', 'Au plus tard le **30 avril**, vous déposez un plan court, le Personalized Project Reference, avec un nombre limité de mots ou de caractères.'),
          b('On exam day, you receive this outline on paper. You hear each question **twice**.', 'Le jour de l’examen, vous recevez ce plan imprimé. Vous entendez chaque question **deux fois**.'),
        ],
      }),
      sort(b('Product, practice or perspective?', 'Produit, pratique ou perspective ?'), [b('a product (a thing made)', 'un produit (ce que l’on crée)'), b('a practice (what people do)', 'une pratique (ce que l’on fait)'), b('a perspective (what people value)', 'une perspective (ce qui compte pour les gens)')], [
        ['un tambour en bois', 0],
        ['une chanson enregistrée en créole', 0],
        ['danser ensemble chaque samedi soir', 1],
        ['défiler en musique pendant le carnaval', 1],
        ['l’idée que la musique appartient à tous', 2],
        ['le respect de la parole des anciens', 2],
      ]),
      card(b('From « what » to « why »', 'Du « quoi » au « pourquoi »'), b('A list of facts is only a description. The examiners want to see the **link** between a thing or a habit and the values behind it.', 'Une liste de faits reste une description. Les correcteurs attendent que vous montriez le **lien** entre un objet ou une habitude et les valeurs qui se cachent derrière.'), {
        ex: [
          ['Cet instrument rappelle l’histoire des ancêtres.', 'This instrument recalls the history of the ancestors.'],
          ['Cette habitude montre que la fête se partage.', 'This habit shows that a celebration is to be shared.'],
          ['Si l’on chante en créole, c’est pour affirmer une identité.', 'If people sing in Creole, it is to assert an identity.'],
          ['Cela traduit un profond respect des anciens.', 'This expresses deep respect for the elders.'],
        ],
      }),
      hear('Mon exposé porte sur la Guadeloupe. Le gwoka se joue avec des tambours que l’on appelle les ka. Lors des soirées léwoz, les musiciens et le public forment un cercle, et chacun peut entrer pour danser ou reprendre le refrain. Personne n’a besoin d’invitation : cette ouverture révèle une valeur essentielle, le partage.', b('Which perspective does the student explain?', 'Quelle perspective l’élève explique-t-elle ?'), [
        b('Everyone has a place in the music', 'Chacun a sa place dans la musique'),
        b('Music is first of all a competition', 'La musique est d’abord une compétition'),
        b('Only the best dancers may enter', 'Seuls les meilleurs danseurs entrent'),
        b('Old songs must be modernised', 'Il faut moderniser les vieux chants'),
      ], { voice: 'f2', explain: b('Product: the drum. Practice: the circle. Perspective: sharing, announced by « révèle une valeur ».', 'Produit : le tambour. Pratique : le cercle. Perspective : le partage, annoncé par « révèle une valeur ».') }),
      gap(P.completeText, 'J’ai choisi la Guadeloupe. ___, je présenterai un instrument, puis une soirée et une valeur. Ce tambour n’est pas seulement un objet : il ___ une histoire commune. ___ un article que j’ai lu, les anciens enseignent les rythmes aux plus jeunes. Cela ___ que la transmission est essentielle.', ['D’abord', 'raconte', 'D’après', 'montre'], {
        choices: [['D’abord', 'Enfin', 'Pourtant'], ['raconte', 'ressemble', 'dépend'], ['D’après', 'Malgré', 'Sauf'], ['montre', 'cache', 'empêche']],
        tr: 'I chose Guadeloupe. First, I will present an instrument, then an evening and a value. This drum is not only an object: it tells the story of a shared past. According to an article I read, the elders teach the rhythms to the youngest. This shows that passing things on is essential.',
      }),
      mc(b('Which line of notes will help you most on exam day?', 'Quelle ligne de notes vous aidera le plus le jour de l’examen ?'), [
        'ka = tambour ; cercle léwoz ; chacun entre ; partage',
        'musique ; culture ; important ; très intéressant ; bravo',
        'introduction ; première partie ; deuxième partie ; fin',
        'Le gwoka est une musique que je trouve vraiment belle.',
      ], { explain: b('Precise key words go from the product to the value. Vague words give you nothing to say, and a full sentence uses up your limit.', 'Des mots-clés précis vont du produit à la valeur. Des mots vagues ne vous donnent rien à dire, et une phrase entière prend toute la place.') }),
      trap(b('The text learned word for word', 'Le texte appris mot à mot'), b('The official project manual asks teachers not to let students read their notes aloud or memorise the presentation word for word. A forgotten word can block you, and you do not know the questions in advance. Practise from key words, with **different sentences each time**. An answer that clearly comes from an automatic translator or an AI tool can earn no points.', 'Le manuel officiel du projet demande aux professeurs de ne pas laisser les élèves lire leurs notes ni apprendre la présentation mot à mot. Un mot oublié peut vous bloquer, et vous ne connaissez pas les questions à l’avance. Entraînez-vous à partir de mots-clés, avec des **phrases différentes à chaque fois**. Une réponse qui vient visiblement d’un traducteur automatique ou d’une IA peut ne recevoir aucun point.')),
      write(b('Opening and first factor (110 to 170 words)', 'Ouverture et premier élément (110 à 170 mots)'), b('Choose a French-speaking region that interests you. Write what you could say to open your presentation and explain the first factor. Then put the text away and say it from five key words.', 'Choisissez une région francophone qui vous intéresse. Écrivez ce que vous pourriez dire pour ouvrir la présentation et expliquer le premier élément. Rangez ensuite le texte et parlez à partir de cinq mots-clés.'), 110, 170, [
        b('The region and the reason for your choice', 'La région et la raison de votre choix'),
        b('The three factors announced', 'Les trois éléments annoncés'),
        b('A product or a practice, with a precise detail', 'Un produit ou une pratique, avec un détail précis'),
        b('The value that it reveals', 'La valeur que cela révèle'),
      ], 'Bonjour à toutes et à tous. Aujourd’hui, je vais vous parler de la musique au Sénégal. J’ai choisi ce pays parce qu’une amie de ma sœur y a grandi et m’a fait écouter de la kora. Je présenterai trois éléments : un instrument, un métier et une fête de famille.\n\nCommençons par la kora. C’est une sorte de harpe, fabriquée avec une grande calebasse et vingt et une cordes. Autrefois, les griots en jouaient pour raconter l’histoire des familles. Aujourd’hui encore, on peut les entendre lors d’un mariage ou d’un baptême.\n\nCette pratique montre que la mémoire est une richesse. On ne la garde pas seulement dans les livres : on la chante, et chaque génération la transmet à la suivante.', { phrases: ['J’ai choisi… parce que…', 'Commençons par…', 'Cette pratique montre que…'] }),
      card(b('Forty seconds: answer, illustrate, compare', 'Quarante secondes : répondre, illustrer, comparer'), b('One direct sentence, one example from your research, one link with your own community. If you have not found something, say so and offer what you know.', 'Une phrase directe, un exemple tiré de vos recherches, un lien avec votre communauté. Si vous n’avez pas trouvé une information, dites-le et proposez ce que vous savez.'), {
        ex: [
          ['Ce qui me surprend le plus, c’est le rôle du public.', 'What surprises me most is the role of the audience.'],
          ['Chez moi, au contraire, on écoute assis.', 'Where I live, by contrast, people sit and listen.'],
          ['Si j’ai bien compris, vous me demandez pourquoi cette fête compte autant.', 'If I have understood correctly, you are asking me why this celebration matters so much.'],
          ['Je n’ai pas trouvé de chiffres, mais un musicien raconte que tout le village participe.', 'I did not find any figures, but a musician says that the whole village takes part.'],
        ],
      }),
      dlg(b('Four questions about the project', 'Quatre questions sur le projet'), b('The questions are recorded: nobody will react to your answers.', 'Les questions sont enregistrées : personne ne réagira à vos réponses.'), [['Vous', 'm'], ['L’interlocutrice', 'f']], [
        [1, 'Merci pour votre présentation. Qu’est-ce qui vous a le plus étonné pendant vos recherches ?', 'Thank you for your presentation. What surprised you most during your research?'],
        [0, { options: ['Le rôle du public. Pendant un léwoz, on ne reste pas assis : on entre dans le cercle.', 'Beaucoup de choses m’ont étonné, parce que la musique est vraiment intéressante.', 'J’ai fait mes recherches en février, à la bibliothèque, avec trois camarades.'], explain: b('Name one thing, then illustrate it with a detail.', 'Citez une seule chose, puis illustrez-la par un détail.') }],
        [1, 'Voyez-vous un lien avec la musique de votre propre communauté ?', 'Do you see a link with the music of your own community?'],
        [0, { options: ['Oui. Dans mon église, tout le monde chante aussi, mais c’est la chorale qui commence.', 'Non, la musique de ma communauté est meilleure et beaucoup plus connue à l’étranger.', 'Ma communauté compte environ vingt mille habitants et deux grands lycées.'], explain: b('Give one precise similarity or difference. « Meilleure » is a judgement, not a link.', 'Citez un point commun ou une différence précise. « Meilleure » est un jugement, pas un lien.') }],
        [1, 'Les jeunes s’intéressent-ils encore à cette tradition ?', 'Are young people still interested in this tradition?'],
        [0, { options: ['D’après un article que j’ai lu, oui : certains la mélangent même avec le rap.', 'Je ne sais pas, car cette question n’était pas dans mon plan.', 'Les jeunes sont nombreux et ils aiment tous la musique, c’est bien connu.'], explain: b('Refer to your research, even with one small fact.', 'Appuyez-vous sur vos recherches, même avec un petit fait.') }],
        [1, 'Et qu’aimeriez-vous découvrir maintenant ?', 'And what would you like to discover now?'],
        [0, 'J’aimerais rencontrer un fabricant de tambours, pour comprendre comment il choisit son bois.', 'I would like to meet a drum maker, to understand how he chooses his wood.'],
      ]),
      say('Cette pratique montre que la musique se partage et se transmet.', 'This practice shows that music is shared and passed on.', { tip: b('Say it again with another subject: Cette fête montre que… Cet instrument montre que…', 'Redites-la avec un autre sujet : Cette fête montre que… Cet instrument montre que…') }),
    ],
    [
      b('Three factors, each linked to a value.', 'Trois éléments, chacun relié à une valeur.'),
      b('Notes = key words, never full sentences to read.', 'Des notes = des mots-clés, jamais des phrases à lire.'),
      b('In 40 seconds: answer, example, comparison.', 'En 40 secondes : réponse, exemple, comparaison.'),
    ],
    [['porter sur', b('to be about', 'avoir pour sujet')], ['reprendre le refrain', b('to join in the chorus', 'chanter ensemble la partie qui revient')], ['une calebasse', b('a gourd', 'gros fruit séché et vidé')], ['transmettre', b('to pass on', 'donner à la génération suivante')], ['affirmer une identité', b('to assert an identity', 'montrer qui l’on est')]],
  ),
];
