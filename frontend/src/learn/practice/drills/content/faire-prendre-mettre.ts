// A2 vocabulary, a workshop: set phrases with faire, prendre and mettre.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'faire-prendre-mettre',
  memo: {
    title: b('Three verbs, and the noun decides', 'Trois verbes, et c’est le nom qui décide'),
    body: b(
      'English « makes » a decision, French « takes » one: **prendre** une décision. The noun chooses its verb: learn the two together, as if they were one word.\n\nOften, there is no article: **faire attention**, **faire semblant** (to pretend), **prendre froid** (to catch a cold), **prendre rendez-vous**, **prendre soin de** (to take care of).\n\nWith **se mettre**, something begins: **se mettre en colère** (to get angry), se mettre au travail.',
      'Pourquoi **prendre** une décision et **faire** un choix ? Il n’y a pas de raison : le nom choisit son verbe. Apprenez-les ensemble, comme un seul mot.\n\nSouvent, il n’y a pas d’article : **faire attention**, **faire semblant** (jouer un rôle), **prendre froid** (tomber malade à cause du froid), **prendre rendez-vous**, **prendre soin de** (s’occuper de).\n\nAvec **se mettre**, quelque chose commence : **se mettre en colère**, se mettre au travail.',
    ),
    table: {
      head: ['faire', 'prendre', 'mettre'],
      rows: [
        ['la queue, le ménage', 'une décision, un risque', 'la table'],
        ['attention, semblant', 'rendez-vous, froid', 'le réveil, la radio'],
        ['du bruit, des progrès', 'son temps, soin de', 'de l’argent de côté'],
        ['plaisir à, confiance à', 'sa retraite, une douche', 'en colère (se mettre)'],
      ],
    },
    examples: [
      { fr: '**Fais attention** : le sol est mouillé !', note: b('Be careful.', 'Regarde où tu marches.') },
      { fr: 'Elle **prend sa retraite** en juin.', note: b('She retires in June.', 'Elle arrête de travailler pour toujours.') },
      { fr: 'Tu peux **mettre la table** ?', note: b('Put the plates and glasses on it.', 'Poser les assiettes, les verres et les couverts.') },
    ],
  },
  steps: [
    {
      kind: 'match', prompt: b('Six phrases that you will hear every day. What do they mean?', 'Six expressions de tous les jours. Que veulent-elles dire ?'),
      pairs: [
        ['faire la queue', b('to stand in line', 'attendre derrière d’autres personnes')],
        ['faire semblant', b('to pretend', 'jouer un rôle, comme au théâtre')],
        ['prendre froid', b('to catch a cold', 'sortir sans manteau et tomber malade')],
        ['prendre son temps', b('not to rush', 'faire les choses sans se dépêcher')],
        ['mettre la table', b('to lay the table', 'poser les assiettes et les verres')],
        ['mettre de l’argent de côté', b('to save money', 'garder une partie de son salaire')],
      ],
      learn: b('**Faire la queue** is understood everywhere. In Belgium and in Québec, you will also hear **faire la file**.', '**Faire la queue** se comprend partout. En Belgique et au Québec, on entend aussi **faire la file**.'),
    },
    {
      kind: 'categorize', prompt: b('Which verb goes with these words?', 'Quel verbe va avec ces mots ?'),
      buckets: ['faire', 'prendre', 'mettre'],
      items: [
        { text: 'une décision', bucket: 1 }, { text: 'le ménage', bucket: 0 }, { text: 'le réveil à sept heures', bucket: 2 },
        { text: 'des progrès', bucket: 0 }, { text: 'rendez-vous', bucket: 1 }, { text: 'du sel dans la soupe', bucket: 2 },
        { text: 'une douche', bucket: 1 }, { text: 'du bruit', bucket: 0 }, { text: 'la radio plus fort', bucket: 2 },
      ],
      explain: b('**Mettre** du sel: you put it in. **Mettre** le réveil or la radio: you make a machine work. With faire and prendre, there is often no logic: learn the verb with its noun.', 'On **met** du sel : on l’ajoute. On **met** le réveil ou la radio : on fait marcher un appareil. Avec faire et prendre, il n’y a souvent pas de logique : apprenez le verbe avec son nom.'),
      learn: b('**Prendre** une décision, but **faire** un choix. The meaning is close, the verb is not the same.', '**Prendre** une décision, mais **faire** un choix. Le sens est proche, le verbe est différent.'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('Bintou and William share a flat in Québec City. Tonight, they are giving a surprise party for their neighbour. Choose the right verbs.', 'Bintou et William partagent un appartement à Québec. Ce soir, ils préparent une fête surprise pour leur voisine. Choisissez les bons verbes.'),
      text: 'William, n’oublie pas la surprise de ce soir ! Mme Beaulieu ___ sa retraite demain.\n\nJe sais ! Moi, je ___ le ménage à midi. Et après ?\n\nAprès, tu ___ la table : dix assiettes, dix verres. Et ___ attention : les assiettes de ma mère sont fragiles !\n\nPromis. Et si Mme Beaulieu ne veut pas venir ?\n\nTu vas ___ semblant d’être malade. Elle viendra tout de suite !\n\nMoi ? Mais je ___ un gros risque : elle est infirmière !\n\nJustement ! Et ___ ton réveil à cinq heures : tu dors toujours l’après-midi.',
      gaps: [
        { a: 'prend', o: ['prend', 'fait', 'met'], why: b('**Prendre sa retraite**: to retire.', '**Prendre sa retraite** : ne plus travailler, après une longue carrière.') },
        { a: 'fais', o: ['fais', 'prends', 'mets'], why: b('**Faire le ménage**: to clean the house.', '**Faire le ménage** : nettoyer la maison.') },
        { a: 'mets', o: ['mets', 'fais', 'prends'], why: b('**Mettre la table**: to lay the table.', '**Mettre la table** : poser les assiettes avant le repas.') },
        { a: 'fais', o: ['fais', 'prends', 'mets'], why: b('**Faire attention**: to be careful. No article.', 'On dit **faire attention**, sans article.') },
        { a: 'faire', o: ['faire', 'prendre', 'mettre'], why: b('**Faire semblant de** + infinitive: to pretend to.', '**Faire semblant de** + infinitif : ce n’est pas vrai, on joue.') },
        { a: 'prends', o: ['prends', 'fais', 'mets'], why: b('**Prendre un risque**: to take a risk.', '**Prendre un risque** : faire une chose qui peut mal finir.') },
        { a: 'mets', o: ['mets', 'fais', 'prends'], why: b('**Mettre son réveil** à cinq heures: to set it for five.', '**Mettre son réveil** à cinq heures : il sonnera à cinq heures.') },
      ],
      learn: b('A man who has retired is **retraité**, a woman is **retraitée**. You can also say: elle est **à la retraite**.', 'Une personne qui a pris sa retraite est **retraitée**. On dit aussi : elle est **à la retraite**.'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('William is still learning French. He writes to the guests: find and correct six wrong verbs.', 'William apprend encore le français. Il écrit aux invités : trouvez et corrigez six verbes mal choisis.'),
      text: 'Salut tout le monde,\n\nBintou et moi, nous avons [[fait]] une décision : la fête commence à sept heures, pas à huit heures.\n\nLe gâteau est arrivé et il est très beau. J’ai aussi [[fait]] rendez-vous avec un musicien : il va jouer deux chansons.\n\nNous allons [[faire]] la table à six heures, avec les belles assiettes. L’immeuble est calme, alors il ne faut pas [[prendre]] de bruit dans l’escalier. Et [[payez]] attention : la lumière du deuxième étage ne marche pas.\n\nDehors, il fait moins vingt. Habillez-vous bien, ne [[faites]] pas froid !\n\nÀ ce soir,\nWilliam',
      errors: [
        { o: ['pris', 'mis', 'eu'], why: b('English « makes » a decision, French **prend** une décision.', 'On **prend** une décision, mais on fait un choix.') },
        { o: ['pris', 'mis', 'tenu'], why: b('**Prendre rendez-vous**, with no article.', 'On dit **prendre rendez-vous**, sans article.') },
        { o: ['mettre', 'poser', 'donner'], why: b('**Mettre la table**: to put the plates on it. Faire une table: to build one.', '**Mettre la table** : poser les assiettes. Faire une table, c’est le travail du menuisier.') },
        { o: ['faire', 'mettre', 'donner'], why: b('**Faire du bruit**: to make a noise.', 'On dit **faire du bruit**.') },
        { o: ['faites', 'prenez', 'donnez'], why: b('English « pays » attention, French **fait** attention.', 'On dit **faire attention**. En français, l’attention ne se paie pas !') },
        { o: ['prenez', 'mettez', 'tenez'], why: b('**Prendre froid**: to catch a cold.', '**Prendre froid** : tomber malade à cause du froid.') },
      ],
      learn: b('**Il fait froid**: the weather. **J’ai froid**: I feel cold. **J’ai pris froid**: now I am ill. One word, three verbs.', '**Il fait froid** : c’est le temps. **J’ai froid** : c’est moi. **J’ai pris froid** : je suis malade. Un mot, trois verbes.'),
    },
    {
      kind: 'odd', prompt: b('Three words go with the same verb: faire, prendre or mettre. Which word needs another verb?', 'Trois mots vont avec le même verbe : faire, prendre ou mettre. Lequel demande un autre verbe ?'),
      rounds: [
        { words: ['la table', 'la queue', 'la vaisselle', 'la cuisine'], why: b('**Faire** la queue, la vaisselle, la cuisine, but **mettre** la table.', '**Faire** la queue, la vaisselle, la cuisine, mais **mettre** la table.') },
        { words: ['une erreur', 'l’air', 'des vacances', 'le petit déjeuner'], why: b('**Prendre** l’air (to go out for some fresh air), des vacances, le petit déjeuner, but **faire** une erreur.', '**Prendre** l’air (sortir un moment), des vacances, le petit déjeuner, mais **faire** une erreur.') },
        { words: ['rendez-vous', 'semblant', 'attention', 'confiance'], why: b('**Faire** semblant, attention, confiance, but **prendre** rendez-vous.', '**Faire** semblant, attention, confiance, mais **prendre** rendez-vous.') },
      ],
      learn: b('To trust someone: **faire confiance à** Yanis, or **avoir confiance en** Yanis. The verb changes, and so does the small word.', '**Faire confiance à** Yanis, ou **avoir confiance en** Yanis : le verbe change, et le petit mot change avec lui.'),
    },
    {
      kind: 'talk', who: 'Mme Beaulieu', prompt: b('Mme Beaulieu is at the door. William plays the sick man. Answer for him.', 'Mme Beaulieu est à la porte. William joue le malade. Répondez à sa place.'),
      scene: b('The guests are hiding in the kitchen. She must not leave!', 'Les invités sont cachés dans la cuisine. Elle ne doit pas repartir !'),
      turns: [
        { them: 'Mon pauvre William ! Qu’est-ce qui vous arrive ?' },
        { say: ['J’ai pris froid hier soir.', 'J’ai fait froid hier soir.', 'J’ai mis froid hier soir.'], why: b('**Prendre froid**: to catch a cold. Il fait froid is for the weather.', 'On dit **prendre froid**. Il fait froid : c’est pour le temps.') },
        { them: 'Vous avez vu un médecin ?' },
        { say: ['Non, je vais prendre rendez-vous demain.', 'Non, je vais faire rendez-vous demain.', 'Non, je vais mettre rendez-vous demain.'], why: b('**Prendre rendez-vous** chez le médecin.', 'On dit **prendre rendez-vous** chez le médecin.') },
        { them: 'Bien. Mais pourquoi est-ce qu’il y a dix assiettes dans le salon ?' },
        { say: ['Euh… J’ai mis la table pour demain.', 'Euh… J’ai fait la table pour demain.', 'Euh… J’ai pris la table pour demain.'], why: b('The plates are on it: he has **mis la table**.', 'Les assiettes sont posées : il a **mis la table**.') },
        { them: 'Et ces rires dans la cuisine, qu’est-ce que c’est ?' },
        { say: ['Ce n’est rien, les voisins font du bruit.', 'Ce n’est rien, les voisins prennent du bruit.', 'Ce n’est rien, les voisins mettent du bruit.'], why: b('**Faire du bruit**: to make a noise.', 'On dit **faire du bruit**.') },
        { them: 'William, je suis infirmière depuis trente-cinq ans. Vous n’êtes pas malade !' },
        { say: ['C’est vrai, je fais semblant. Surprise !', 'C’est vrai, je prends semblant. Surprise !', 'C’est vrai, je mets semblant. Surprise !'], why: b('**Faire semblant**: to pretend.', '**Faire semblant** : il joue le malade.') },
      ],
      learn: b('**Mettre** also goes with time: je **mets** une heure pour venir. It takes me an hour.', '**Mettre** s’emploie aussi pour le temps nécessaire : je **mets** une heure pour venir.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it with faire, prendre or mettre and the words in brackets.', 'Dites-le avec faire, prendre ou mettre et les mots entre parenthèses.'),
      rounds: [
        { from: 'Nous **attendons** devant le cinéma. (la queue)', start: 'Nous', answers: ['faisons la queue devant le cinéma'], why: b('**Faire la queue**: nous **faisons**.', '**Faire la queue** : nous **faisons**.') },
        { from: 'Vous devez **décider** avant lundi. (une décision)', start: 'Vous devez', answers: ['prendre une décision avant lundi'], why: b('**Prendre une décision** means décider.', '**Prendre une décision** veut dire décider.') },
        { from: 'Il **cuisine** tous les soirs. (la cuisine)', start: 'Il', answers: ['fait la cuisine tous les soirs'], why: b('**Faire la cuisine** means cuisiner.', '**Faire la cuisine** veut dire cuisiner.') },
        { from: 'Tu **t’énerves** trop vite. (en colère)', start: 'Tu', answers: ['te mets en colère trop vite', 'te mets trop vite en colère'], why: b('**Se mettre en colère**: tu **te mets** en colère.', '**Se mettre en colère** : tu **te mets** en colère.') },
      ],
      learn: b('**Se mettre à** + verb: to start. Il **se met à** neiger, elle **se met à** rire.', '**Se mettre à** + verbe veut dire commencer : il **se met à** neiger, elle **se met à** rire.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('The next day, Mme Beaulieu writes to thank them. Put each word in its place. Two are not needed.', 'Le lendemain, Mme Beaulieu les remercie. Mettez chaque mot à sa place. Deux sont en trop.'),
      text: 'Chers Bintou et William,\n\nQuelle belle soirée ! Cette surprise m’a fait grand ___. J’ai aussi fait la ___ de tous les voisins du troisième étage.\n\nMaintenant, je vais prendre mon ___ le matin, et prendre ___ de mes plantes. Et comme j’ai mis un peu d’argent de ___, je pars en voyage au printemps !\n\nWilliam, vous devez encore faire des ___ : vous jouez très mal les malades.\n\nJe vous embrasse,\nMme Beaulieu',
      bank: ['attention', 'froid'],
      gaps: [
        { a: 'plaisir', why: b('**Faire plaisir à** quelqu’un: to please someone.', '**Faire plaisir à** quelqu’un : le rendre content.') },
        { a: 'connaissance', why: b('**Faire la connaissance de** quelqu’un: to meet someone for the first time.', '**Faire la connaissance de** quelqu’un : le rencontrer pour la première fois.') },
        { a: 'temps', why: b('**Prendre son temps**: not to rush.', '**Prendre son temps** : ne pas se dépêcher.') },
        { a: 'soin', why: b('**Prendre soin de**: to take care of.', '**Prendre soin de** ses plantes : leur donner de l’eau, les regarder.') },
        { a: 'côté', why: b('**Mettre de l’argent de côté**: to save money.', '**Mettre de l’argent de côté** : ne pas tout dépenser.') },
        { a: 'progrès', why: b('**Faire des progrès**: to get better at something.', '**Faire des progrès** : devenir meilleur.') },
      ],
      learn: b('**Faire plaisir à** Yanis, **faire peur à** Yanis: no article, and **à** before the person.', '**Faire plaisir à** Yanis, **faire peur à** Yanis : pas d’article, et **à** devant la personne.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 225,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Il est très fatigué : le médecin lui a dit de ___ du repos.', options: ['prendre', 'faire', 'mettre', 'donner'], point: b('Phrases with prendre', 'Les expressions avec prendre'), why: b('**Prendre du repos**, like prendre des vacances.', 'On dit **prendre du repos**, comme prendre des vacances.') },
      { task: 'gap', level: 'A2', fr: 'Ce film a ___ peur à ma fille : elle ne veut plus dormir seule.', options: ['fait', 'pris', 'mis', 'eu'], point: b('Phrases with faire', 'Les expressions avec faire'), why: b('**Faire peur à** quelqu’un: to scare someone. The person who is scared **a** peur.', 'Un film **fait peur à** quelqu’un. La personne, elle, **a** peur.') },
      { task: 'same', level: 'A2', fr: 'Chaque mois, elle **met de l’argent de côté**.', options: ['économise', 'demande de l’argent', 'perd de l’argent', 'dépense tout'], point: b('Phrases with mettre', 'Les expressions avec mettre'), why: b('**Mettre de côté**: to keep for later, so **économiser**.', '**Mettre de côté** : garder pour plus tard, donc **économiser**.') },
      { task: 'situation', level: 'A2', fr: 'Votre amie s’excuse parce qu’elle mange lentement. Vous n’êtes pas pressé. Vous lui dites :', options: ['Prends ton temps !', 'Fais ton temps !', 'Mets ton temps !', 'Donne ton temps !'], point: b('Phrases with prendre', 'Les expressions avec prendre'), why: b('**Prends ton temps**: there is no rush.', '**Prends ton temps** : tu n’as pas besoin de te dépêcher.') },
      { task: 'error', level: 'A2', fr: '[[Quand je voyage,]] [[mon voisin]] [[fait soin]] [[de mon chat]].', answer: 2, fix: 'prend soin', point: b('Phrases with prendre', 'Les expressions avec prendre'), why: b('**Prendre soin de**: to take care of.', 'On dit **prendre soin de** quelqu’un ou d’un animal.') },
    ],
  },
};

export default drill;
