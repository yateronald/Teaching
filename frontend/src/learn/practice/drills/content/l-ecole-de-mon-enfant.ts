// A2 vocabulary, a workshop: school seen by a parent, from the school bag to the parents' meeting.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'l-ecole-de-mon-enfant',
  memo: {
    title: b('School words, with their partners', 'Les mots de l’école, avec leurs partenaires'),
    body: b(
      'Learn each word with the verb that goes with it: **faire** ses devoirs, **signer** un mot, **aller chercher** un enfant.\n\n**In the bag** (le cartable): la trousse, la règle, les cahiers. The school and the parents write to each other in **le cahier de liaison**.\n\n**During the day**: la classe, **la récréation** in the yard (la cour), lunch at **la cantine**, then **la garderie** for the children who stay after school.\n\n**People**: un ou une élève, le maître ou la maîtresse, le directeur ou la directrice.',
      'Apprenez chaque mot avec le verbe qui l’accompagne : **faire** ses devoirs, **signer** un mot, **aller chercher** un enfant.\n\n**Dans le sac** (le cartable) : la trousse, la règle, les cahiers. L’école et les parents s’écrivent dans **le cahier de liaison**.\n\n**Dans la journée** : la classe, **la récréation** dans la cour, le repas à **la cantine**, puis **la garderie** pour les enfants qui restent après la classe.\n\n**Les personnes** : un ou une élève, le maître ou la maîtresse, le directeur ou la directrice.',
    ),
    table: {
      head: [b('You want to…', 'Vous voulez…'), b('Say', 'Dites')],
      rows: [
        [b('say that your child is ill', 'dire que votre enfant est malade'), 'Il est absent aujourd’hui.'],
        [b('take him to school, then bring him home', 'faire le trajet avec lui, matin et soir'), 'Je l’emmène à l’école. Je vais le chercher.'],
        [b('say yes to a school trip', 'accepter une sortie'), 'Je signe l’autorisation.'],
        [b('meet the teacher', 'rencontrer la maîtresse'), 'Je vais à la réunion des parents.'],
      ],
    },
    examples: [
      { fr: 'Elle a **des devoirs** pour lundi.', note: b('Homework is usually plural in French: les devoirs.', 'Le travail à faire à la maison : on l’emploie surtout au pluriel.') },
      { fr: 'Il apprend sa poésie **par cœur**.', note: b('By heart: he can say it without the book.', 'Il peut la dire sans regarder son livre.') },
      { fr: 'Elle a eu **une bonne note** : 9 sur 10.', note: b('Une note is a mark. Une marque is a brand.', 'La note dit si le travail est bon. Une marque, c’est le nom d’un produit.') },
    ],
  },
  steps: [
    {
      kind: 'match', prompt: b('Tarek lives in Toulouse. His daughter Anouk starts school tomorrow. Match each word with its meaning.', 'Tarek habite à Toulouse. Demain, sa fille Anouk entre à l’école. Associez chaque mot à son sens.'),
      pairs: [
        ['le cartable', b('the school bag', 'l’élève y met ses livres et ses cahiers')],
        ['la trousse', b('the pencil case', 'on y met les stylos et la gomme')],
        ['la maîtresse', b('the teacher, a woman', 'elle fait la classe aux enfants')],
        ['la récréation', b('break time', 'le moment où les enfants jouent dehors')],
        ['la rentrée', b('the first day back at school', 'le jour où l’école recommence')],
        ['la garderie', b('care after school hours', 'des enfants y restent quand la classe est finie')],
        ['le cahier de liaison', b('the notebook for messages', 'l’école et les parents s’y écrivent')],
      ],
      learn: b('In France, a child has **un cartable** and **une trousse**. School lists in Québec often say **un sac d’école** and **un étui à crayons**.', 'En France, un enfant a **un cartable** et **une trousse**. Au Québec, les listes des écoles disent souvent **un sac d’école** et **un étui à crayons**.'),
    },
    {
      kind: 'rank', prompt: b('Tarek wants to understand the French system. Put the schools in order.', 'Tarek veut comprendre le système français. Mettez les écoles dans l’ordre.'),
      ends: [b('The youngest', 'Les plus petits'), b('The oldest', 'Les plus grands')],
      items: [
        { fr: 'l’école maternelle', tr: 'nursery school' },
        { fr: 'l’école élémentaire', tr: 'primary school' },
        { fr: 'le collège', tr: 'middle school' },
        { fr: 'le lycée', tr: 'high school' },
        { fr: 'l’université', tr: 'university' },
      ],
      why: b('In France, **le collège** is for pupils of about 11 to 15. It is not a college: for that, say **l’université**.', 'En France, **le collège** accueille les élèves de 11 à 15 ans environ, et **le lycée** ceux de 15 à 18 ans.'),
      learn: b('In France, classes count down: at 11 you enter **la sixième**, then la cinquième… At 16, **la première**, and the last one is **la terminale**.', 'En France, les classes se comptent à l’envers : **la sixième** à 11 ans, puis la cinquième… À 16 ans, **la première**, et enfin **la terminale**.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Anouk tells her father about her day. Where does it happen?', 'Anouk raconte sa journée à son père. Où est-ce que cela se passe ?'), choices: ['à la cantine', 'dans la cour', 'en classe'],
      items: [
        { fr: 'J’ai joué au ballon avec les copains.', a: 1 },
        { fr: 'On a mangé du poisson et du riz.', a: 0 },
        { fr: 'La maîtresse a écrit la date au tableau.', a: 2, why: b('**Le tableau** is the board in the classroom.', '**Le tableau** est au mur de la classe : la maîtresse écrit dessus.') },
        { fr: 'J’ai pris un plateau, un verre et une fourchette.', a: 0, why: b('**Un plateau** is a tray: you carry your meal on it.', '**Un plateau** sert à porter son repas.') },
        { fr: 'J’ai levé la main pour répondre.', a: 2, why: b('**Lever la main**: to put your hand up before you speak.', '**Lever la main** : on demande la parole.') },
        { fr: 'On a couru, et je suis tombée sous un arbre.', a: 1 },
        { fr: 'Nous avons lu la page 12 de notre livre.', a: 2 },
        { fr: 'À la récré, on a sauté à la corde.', a: 1, why: b('**La récré**: the everyday word for la récréation.', '**La récré** : le mot courant pour la récréation.') },
        { fr: 'J’ai goûté les épinards, mais je n’ai pas fini.', a: 0, why: b('**Goûter**: to taste.', '**Goûter** un plat : en manger un peu pour voir si on l’aime.') },
        { fr: 'J’ai fait un exercice de calcul dans mon cahier.', a: 2 },
      ],
      learn: b('Learn the place with its small word: **à la** cantine, **dans la** cour, but **en** classe, without la.', 'Apprenez le lieu avec son petit mot : **à la** cantine, **dans la** cour, mais **en** classe, sans article.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('Monday evening. At the bottom of the bag, Tarek finds a message that is ten days old. Choose the right words.', 'Lundi soir. Au fond du cartable, Tarek trouve un mot qui date de dix jours. Choisissez les bons mots.'),
      text: 'Chers parents,\n\nVendredi 9 octobre, nous faisons une ___ avec la classe : nous allons à la Cité de l’espace.\n\nNous partons à 9 heures. Le bus n’attend pas : ne soyez pas ___ !\n\nIl n’y a pas de repas à la ___ ce jour-là. Votre enfant doit ___ un pique-nique et une bouteille d’eau.\n\nJe cherche aussi deux parents pour ___ les enfants.\n\nMerci de ___ l’autorisation avant le jeudi 8 octobre.\n\nMme Daurat, la ___ de votre enfant',
      gaps: [
        { a: 'sortie', o: ['sortie', 'rentrée', 'sorte'], why: b('**Une sortie** scolaire: a school trip. La rentrée is the first day of the year.', '**Une sortie** scolaire : la classe va visiter un lieu. La rentrée est le premier jour de l’année.') },
        { a: 'en retard', o: ['en retard', 'tard', 'retard'], why: b('A person is **en retard** when they arrive after the time. **Il est tard** speaks of the hour.', 'Une personne qui arrive après l’heure est **en retard**. On dit **il est tard** pour parler de l’heure.') },
        { a: 'cantine', o: ['cantine', 'cuisine', 'cour'], why: b('Children eat lunch at **la cantine**. La cuisine is where people cook.', 'À midi, les enfants mangent à **la cantine**. Dans la cuisine, on prépare les repas.') },
        { a: 'apporter', o: ['apporter', 'apprendre', 'rapporter'], why: b('**Apporter**: to bring a thing with you. Rapporter is to bring it back.', '**Apporter** : venir avec un objet. Rapporter un objet, c’est revenir avec, ou le rendre.') },
        { a: 'accompagner', o: ['accompagner', 'raconter', 'emporter'], why: b('**Accompagner** the children: to go with them. You can **emporter** a thing, not a person.', '**Accompagner** les enfants : aller avec eux. On emporte un objet, pas une personne.') },
        { a: 'signer', o: ['signer', 'soigner', 'enseigner'], why: b('**Signer**: to write your name at the bottom. Soigner is to look after a sick person.', '**Signer** : écrire son nom en bas de la page. Soigner, c’est aider un malade.') },
        { a: 'maîtresse', o: ['maîtresse', 'élève', 'patronne'], why: b('She writes to the parents about her class: she is **la maîtresse**.', 'Elle écrit aux parents et parle de sa classe : c’est **la maîtresse**.') },
      ],
      learn: b('**Merci de** + infinitive is a polite order. You will read it at school and at work: **Merci de signer ce mot.**', '**Merci de** + infinitif est un ordre poli. On le lit à l’école comme au travail : **Merci de signer ce mot.**'),
    },
    {
      kind: 'categorize', prompt: b('To write to the school, you need the right article: un or une?', 'Pour écrire à l’école, il faut le bon article : un ou une ?'),
      buckets: ['un', 'une'],
      items: [
        { text: 'cartable', bucket: 0 }, { text: 'cahier', bucket: 0 }, { text: 'tableau', bucket: 0 }, { text: 'exercice', bucket: 0 }, { text: 'bulletin', bucket: 0 },
        { text: 'réunion', bucket: 1 }, { text: 'autorisation', bucket: 1 }, { text: 'absence', bucket: 1 }, { text: 'trousse', bucket: 1 }, { text: 'gomme', bucket: 1 },
      ],
      explain: b('Look at the end of the word. **-ion** and **-ence** are nearly always feminine: une réunion, une absence. But: un avion, un silence. **Un bulletin** is a school report.', 'Regardez la fin du mot. Les noms en **-ion** et **-ence** sont presque tous féminins : une réunion, une absence. Mais : un avion, un silence. **Un bulletin** donne les notes de l’élève.'),
      learn: b('**Élève** is the same for a boy and a girl: **un** élève, **une** élève. Only the article changes.', '**Élève** s’écrit pareil pour un garçon et pour une fille : **un** élève, **une** élève. Seul l’article change.'),
    },
    {
      kind: 'talk', who: 'Mme Daurat', prompt: b('Tuesday, after school. Tarek meets the teacher. Answer for him.', 'Mardi, après la classe. Tarek rencontre la maîtresse. Répondez à sa place.'),
      scene: b('He wants to know how Anouk is doing. The teacher is kind, but precise.', 'Il veut savoir si tout va bien pour Anouk. La maîtresse est gentille, mais précise.'),
      turns: [
        { them: 'Bonsoir. Vous êtes le père d’Anouk ?' },
        { say: ['Oui, je viens pour la réunion des parents.', 'Oui, je viens pour la rentrée des parents.', 'Oui, je viens pour la récréation des parents.'], why: b('**Une réunion**: a meeting. Parents do not have a récréation, sadly.', 'À **une réunion**, on parle ensemble. La récréation, c’est pour les enfants.') },
        { them: 'Asseyez-vous. Anouk travaille bien, mais elle oublie souvent sa trousse.' },
        { say: ['Ah ? Je vais vérifier son cartable tous les soirs.', 'Ah ? Je vais vérifier son carton tous les soirs.', 'Ah ? Je vais vérifier sa cantine tous les soirs.'], why: b('The school bag is **le cartable**. Un carton is a cardboard box.', 'Le sac d’école s’appelle **le cartable**. Un carton est une boîte.') },
        { them: 'Merci. Et elle a une page à lire à la maison.' },
        { say: ['D’accord, elle va faire ses devoirs après le dîner.', 'D’accord, elle va faire son travail de maison après le dîner.', 'D’accord, elle va faire ses travaux après le dîner.'], why: b('Homework: **les devoirs**, in the plural. Des travaux are building work.', 'Le travail de l’école à faire chez soi : **les devoirs**. Faire des travaux, c’est réparer sa maison.') },
        { them: 'Elle a aussi une poésie pour jeudi.' },
        { say: ['Pas de problème, elle la sait déjà par cœur.', 'Pas de problème, elle la sait déjà avec le cœur.', 'Pas de problème, elle la sait déjà dans le cœur.'], why: b('A set phrase: savoir **par cœur**.', 'C’est une expression fixe : savoir **par cœur**.') },
        { them: 'Très bien ! Et jeudi, il n’y a pas de garderie. La classe finit à 16 heures.' },
        { say: ['Alors je viens la chercher à 16 heures.', 'Alors je viens l’apporter à 16 heures.', 'Alors je viens l’attraper à 16 heures.'], why: b('To pick up a child: **venir chercher**. Apporter is to bring a thing, attraper is to catch.', 'On **vient chercher** un enfant à l’école. On apporte un objet, et on attrape un ballon.') },
      ],
      learn: b('**Aller chercher** someone is to go and pick them up: Je vais chercher ma fille à l’école, un ami à la gare.', '**Aller chercher** quelqu’un, c’est le rejoindre pour repartir avec lui : Je vais chercher ma fille à l’école, un ami à la gare.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('Thursday morning: Anouk is ill! Complete the email. Two words are not needed.', 'Jeudi matin : Anouk est malade ! Complétez le mail de Tarek. Deux mots sont en trop.'),
      text: 'Bonjour Madame,\n\nAnouk a de la fièvre. Elle est ___ aujourd’hui et demain. Elle est triste, parce qu’elle va ___ la sortie de vendredi !\n\nEst-ce qu’une copine peut lui donner les ___ pour lundi ? Vous pouvez aussi prévenir la ___ : Anouk ne mange pas à l’école ce midi.\n\nJ’ai écrit un ___ dans son cahier de liaison. Elle sera de ___ lundi matin.\n\nMoi, je ne suis pas malade. Anouk reste avec sa grand-mère, et je peux venir avec vous vendredi. Je vais tout lui raconter !\n\nTarek',
      bank: ['présente', 'cartable'],
      gaps: [
        { a: 'absente', why: b('She is not at school: **absente**. The opposite is présente.', 'Elle n’est pas à l’école : elle est **absente**. Le contraire est présente.') },
        { a: 'manquer', why: b('**Manquer** la sortie: not to be there for it. You can also say rater.', '**Manquer** la sortie : ne pas pouvoir y aller. On dit aussi rater.') },
        { a: 'devoirs', why: b('The work to do at home for Monday: **les devoirs**.', 'Le travail à faire à la maison pour lundi : **les devoirs**.') },
        { a: 'cantine', why: b('She will not have lunch at school: tell **la cantine**.', 'Elle ne mange pas à l’école : il faut prévenir **la cantine**.') },
        { a: 'mot', why: b('**Un mot** is also a short message: écrire un mot à la maîtresse.', '**Un mot** est aussi un petit message : écrire un mot à la maîtresse.') },
        { a: 'retour', why: b('**Être de retour**: to be back.', '**Être de retour** : être revenu.') },
      ],
      learn: b('**Un mot** is a word, but also a short note: **un mot d’absence** tells the school why your child was not there.', '**Un mot**, c’est aussi un petit message écrit : **un mot d’absence** explique à l’école pourquoi l’enfant n’est pas venu.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it with the exact school word. Its first letters are given.', 'Dites-le avec le mot précis de l’école. Ses premières lettres sont données.'),
      rounds: [
        { from: 'Aujourd’hui, Anouk **n’est pas à l’école**. (abs…)', start: 'Aujourd’hui, Anouk est', answers: ['absente', 'absente de l’école'], why: b('Anouk is a girl: **absente**, with an e.', 'Anouk est une fille : **absente**, avec un e.') },
        { from: 'À midi, les enfants mangent **dans la salle à manger de l’école**. (can…)', start: 'À midi, les enfants mangent', answers: ['à la cantine', 'à la cantine de l’école'], why: b('**À la cantine**: the place where pupils eat lunch.', '**À la cantine** : le lieu où les élèves mangent à midi.') },
        { from: 'Le soir, elle fait **ses exercices pour la maîtresse**. (dev…)', start: 'Le soir, elle fait', answers: ['ses devoirs', 'les devoirs'], why: b('**Faire ses devoirs**: in the plural when you mean all the work of the evening.', '**Faire ses devoirs** : au pluriel quand on parle de tout le travail du soir.') },
        { from: 'Tarek **écrit son nom en bas de** la page. (sig…)', start: 'Tarek', answers: ['signe la page', 'signe en bas de la page', 'signe au bas de la page', 'signe le bas de la page'], why: b('**Signer** une page, un mot, un document. The noun is la signature.', '**Signer** une page, un mot, un document. Le nom est la signature.') },
      ],
      learn: b('**Manquer l’école** is to be absent. **Sécher un cours** is the familiar way to say that you skip it on purpose.', '**Manquer l’école**, c’est être absent. **Sécher un cours**, en langue familière, c’est être absent exprès.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 225,
    questions: [
      { task: 'gap', level: 'A2', fr: 'En septembre, après deux mois de vacances, c’est la ___ des classes.', options: ['rentrée', 'sortie', 'réunion', 'récréation'], point: b('The school year', 'L’année scolaire'), why: b('**La rentrée des classes**: the day when school starts again.', '**La rentrée des classes** : le jour où l’école recommence.') },
      { task: 'gap', level: 'A2', fr: 'Théo est content : il a eu une très bonne ___ en français, 18 sur 20.', options: ['note', 'marque', 'page', 'règle'], point: b('Marks and reports', 'Les notes et le bulletin'), why: b('18 sur 20 is a mark: **une note**. Une marque is a brand.', '18 sur 20, c’est **une note**. Une marque est le nom d’un produit.') },
      { task: 'same', level: 'A2', fr: 'Les parents doivent **remplir** cette fiche avant lundi.', options: ['compléter', 'acheter', 'perdre', 'corriger'], point: b('Forms and messages', 'Les fiches et les messages'), why: b('**Remplir une fiche**: to write the answers in it, like **compléter**.', '**Remplir une fiche** : écrire les réponses demandées, comme **compléter**.') },
      { task: 'situation', level: 'A2', fr: 'Votre fils a de la fièvre et il reste au lit. Vous téléphonez à l’école :', options: ['Bonjour, mon fils sera absent aujourd’hui.', 'Bonjour, mon fils sera à la garderie aujourd’hui.', 'Bonjour, mon fils sera à l’heure aujourd’hui.', 'Bonjour, mon fils sera dans la cour aujourd’hui.'], point: b('Saying that a child is absent', 'Annoncer une absence'), why: b('He stays in bed, so he is not at school: **absent**.', 'Il reste au lit, donc il n’est pas à l’école : il est **absent**.') },
      { task: 'gap', level: 'A2', fr: 'Adèle a douze ans. Cette année, elle entre en cinquième au ___.', options: ['collège', 'lycée', 'bureau', 'cahier'], point: b('Kinds of schools', 'Les types d’écoles'), why: b('At twelve, a pupil is at **le collège**. Le lycée starts at about fifteen.', 'À douze ans, on va au **collège**. Le lycée commence vers quinze ans.') },
    ],
  },
};

export default drill;
