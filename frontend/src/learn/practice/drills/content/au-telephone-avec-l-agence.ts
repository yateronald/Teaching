// A1 grammar, a story: questions (est-ce que, où, quand, combien, comment, pourquoi, quel).
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'au-telephone-avec-l-agence',
  memo: {
    title: b('Asking a question', 'Poser une question'),
    body: b(
      '**The answer is yes or no**: put **est-ce que** first. Est-ce que l’appartement est libre ?\n\n**The answer is something else**: put the question word first, then est-ce que. **Où est-ce que** vous habitez ? With être, the verb can come right after the question word: **Où est** la gare ?\n\nIn everyday talk, the question word can also go at the end: Vous habitez **où** ?\n\n**Quel** changes with its noun: **quel** jour, **quelle** heure, **quels** meubles, **quelles** clés.\n\nEst-ce que becomes **est-ce qu’** before a vowel: Est-ce qu’il est là ?',
      '**La réponse est oui ou non** : commencez par **est-ce que**. Est-ce que l’appartement est libre ?\n\n**La réponse est une information** : commencez par le mot interrogatif, puis est-ce que. **Où est-ce que** vous habitez ? Avec être, le verbe peut venir juste après le mot interrogatif : **Où est** la gare ?\n\nDans la conversation, le mot interrogatif peut aussi être à la fin : Vous habitez **où** ?\n\n**Quel** change avec son nom : **quel** jour, **quelle** heure, **quels** meubles, **quelles** clés.\n\nEst-ce que devient **est-ce qu’** devant une voyelle : Est-ce qu’il est là ?',
    ),
    table: {
      head: [b('The word', 'Le mot'), b('You want to know…', 'On veut savoir…'), b('Example', 'Exemple')],
      rows: [
        ['qui', b('the person', 'la personne'), 'Qui est là ?'],
        ['qu’est-ce que', b('the thing', 'la chose'), 'Qu’est-ce que vous voulez ?'],
        ['où', b('the place', 'le lieu'), 'Où est la gare ?'],
        ['quand', b('the moment', 'le moment'), 'Quand est-ce que tu pars ?'],
        ['combien, combien de', b('the price, the number', 'le prix, le nombre'), 'Combien de clés est-ce que vous avez ?'],
        ['comment', b('the way, the description', 'la manière, la description'), 'Comment est la chambre ?'],
        ['pourquoi', b('the reason: parce que…', 'la raison : parce que…'), 'Pourquoi est-ce que tu ris ?'],
      ],
    },
    examples: [
      { fr: '**Est-ce que** vous avez un chat ?', note: b('Yes or no.', 'Oui ou non.') },
      { fr: '**Quelle** est votre adresse ?', note: b('Adresse is feminine: **quelle**.', 'Adresse est féminin : **quelle**.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'page', title: 'Mes questions pour l’agence', prompt: b('Zeina finds a job in Lyon. In an advert, she sees a lovely flat with furniture, for only 310 euros a month. Complete her list of questions.', 'Zeina trouve un travail à Lyon. Dans une annonce, elle voit un bel appartement avec des meubles, pour 310 euros par mois seulement. Complétez sa liste de questions.'),
      text: '1. ___ est l’appartement ? Près du métro ?\n\n2. Il est à ___ étage ? Au premier, au deuxième ?\n\n3. Il y a ___ de chambres ? Une ou deux ?\n\n4. ___ est-ce que je peux visiter ? Lundi, mardi ?\n\n5. ___ est-ce qu’on entre dans l’immeuble ? Avec une clé ou avec un code ?\n\n6. ___ la cuisine est moderne, oui ou non ?\n\n7. Et la grande question : ___ est-ce que ce n’est pas cher ? Parce qu’il y a un problème ?',
      gaps: [
        { a: 'Où', o: ['Où', 'Quand', 'Combien'], why: b('Près du métro is a place: **où**.', 'Près du métro, c’est un lieu : **où**.') },
        { a: 'quel', o: ['quel', 'quelle', 'combien'], why: b('Étage is masculine: **quel** étage.', 'Étage est masculin : **quel** étage.') },
        { a: 'combien', o: ['combien', 'comment', 'quelles'], why: b('A number of rooms: **combien de** chambres.', 'Un nombre de pièces : **combien de** chambres.') },
        { a: 'Quand', o: ['Quand', 'Où', 'Qui'], why: b('Lundi, mardi: a moment, **quand**.', 'Lundi, mardi : un moment, **quand**.') },
        { a: 'Comment', o: ['Comment', 'Combien', 'Quand'], why: b('With a key or with a code: the way, **comment**.', 'Avec une clé ou avec un code : la manière, **comment**.') },
        { a: 'Est-ce que', o: ['Est-ce que', 'Qu’est-ce que', 'Quelle'], why: b('The answer is yes or no: **est-ce que**.', 'La réponse est oui ou non : **est-ce que**.') },
        { a: 'pourquoi', o: ['pourquoi', 'où', 'quand'], why: b('Parce que gives a reason, so she asks **pourquoi**.', 'Parce que donne la raison : la question est **pourquoi**.') },
      ],
      learn: b('**Combien** alone asks for a price: C’est **combien** ? Before a noun, add **de**: **Combien de** chambres ?', '**Combien** tout seul demande un prix : C’est **combien** ? Devant un nom, ajoutez **de** : **Combien de** chambres ?'),
    },
    {
      kind: 'talk', who: 'Baptiste', prompt: b('Zeina calls the agency. Answer for her.', 'Zeina appelle l’agence. Répondez à sa place.'),
      scene: b('Baptiste works at the agency. He is very friendly, and in a hurry.', 'Baptiste travaille à l’agence. Il est très gentil, et très pressé.'),
      turns: [
        { them: 'Agence Bérard, bonjour !' },
        { say: ['Bonjour. Est-ce que l’appartement à 310 euros est libre ?', 'Bonjour. Qu’est-ce que l’appartement à 310 euros est libre ?', 'Bonjour. Quel l’appartement à 310 euros est libre ?'], why: b('Free or not? Yes or no: **est-ce que**.', 'Libre ou pas ? Oui ou non : **est-ce que**.') },
        { them: 'Oui, il est libre ! C’est un très bel appartement.' },
        { say: ['Très bien. Et quelle est l’adresse ?', 'Très bien. Et quel est l’adresse ?', 'Très bien. Et où est-ce l’adresse ?'], why: b('Adresse is feminine: **quelle** est l’adresse ?', 'Adresse est féminin : **quelle** est l’adresse ?') },
        { them: '8, rue des Artistes, au quatrième étage.' },
        { say: ['Quand est-ce que je peux visiter ?', 'Quand je est-ce que peux visiter ?', 'Est-ce que quand je peux visiter ?'], why: b('Question word, then est-ce que, then the sentence: **quand est-ce que** je peux…', 'Le mot interrogatif, puis est-ce que, puis la phrase : **quand est-ce que** je peux…') },
        { them: 'Demain, à 18 heures. Ah, une petite chose : il y a aussi Arthur.' },
        { say: ['Arthur ? Qui est Arthur ?', 'Arthur ? Quoi est Arthur ?', 'Arthur ? Que est Arthur ?'], why: b('You ask about somebody: **qui**.', 'La question parle d’une personne : **qui**.') },
      ],
      learn: b('On the phone, **C’est de la part de qui ?** means Who is calling? Answer with your name: **De la part de** Zeina Nasser.', 'Au téléphone, on vous demande : **C’est de la part de qui ?** Donnez votre nom : **De la part de** Zeina Nasser.'),
    },
    {
      kind: 'order', prompt: b('Baptiste has already gone! Zeina sends him a message. Build her question. One word is not needed.', 'Baptiste n’est plus au téléphone ! Zeina lui envoie un message. Construisez sa question. Un mot est en trop.'),
      words: ['Pourquoi', 'est-ce', 'que', 'le', 'loyer', 'est', 'si', 'bas'], extra: ['parce'], tr: 'Why is the rent so low?',
      explain: b('**Pourquoi** first, then **est-ce que**, then a normal sentence: le loyer est si bas.', '**Pourquoi** d’abord, puis **est-ce que**, puis une phrase normale : le loyer est si bas.'),
      learn: b('**Pourquoi** asks, **parce que** answers. Pourquoi tu ris ? **Parce que** c’est drôle. Before a vowel: **parce qu’**il est drôle.', '**Pourquoi** pose la question, **parce que** donne la réponse. Pourquoi tu ris ? **Parce que** c’est drôle. Devant une voyelle : **parce qu’**il est drôle.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('In the evening, Baptiste answers all of Zeina’s messages at once. Match each question with its answer.', 'Le soir, Baptiste répond à tous les messages de Zeina. Associez chaque question à sa réponse.'),
      pairs: [
        ['Où est la boulangerie ?', 'En face de l’immeuble.'],
        ['Quand est-ce que l’appartement est libre ?', 'Le mois prochain.'],
        ['Combien de pièces est-ce qu’il y a ?', 'Deux, avec un balcon.'],
        ['Comment est le quartier ?', 'Calme et agréable.'],
        ['Est-ce qu’il y a un ascenseur ?', 'Non, désolé.'],
        ['Qui est Arthur ?', 'Une surprise !'],
        ['Pourquoi est-ce que vous ne dites rien ?', 'Parce que je suis timide.'],
      ],
      learn: b('**Comment est** le quartier ? asks for a description. **Comment vas-tu ?** asks how somebody feels. Same word, two very different answers.', '**Comment est** le quartier ? demande une description. **Comment vas-tu ?** demande des nouvelles. Le même mot, deux réponses très différentes.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('The visit begins! Baptiste talks fast. What question do his words answer?', 'La visite commence ! Baptiste parle vite. À quelle question répond-il ?'), choices: ['Où ?', 'Quand ?', 'Combien ?'],
      items: [
        { fr: 'À côté de la boulangerie.', a: 0 },
        { fr: 'Le 1er septembre.', a: 1, why: b('A date: **quand ?**', 'Une date : **quand ?**') },
        { fr: 'Trois cent dix euros.', a: 2 },
        { fr: 'Dans deux semaines.', a: 1, why: b('**Dans** can also speak of time: in two weeks, **quand ?**', '**Dans** parle aussi du temps : dans deux semaines, **quand ?**') },
        { fr: 'Au bout de la rue.', a: 0, why: b('The end of the street is a place: **où ?**', 'Le bout de la rue, c’est un lieu : **où ?**') },
        { fr: 'Quatre chaises.', a: 2, why: b('A number: **combien ?**', 'Un nombre : **combien ?**') },
        { fr: 'Le samedi matin.', a: 1 },
        { fr: 'Chez la voisine.', a: 0, why: b('**Chez** + a person is a place: **où ?**', '**Chez** + une personne, c’est un lieu : **où ?**') },
        { fr: 'Quarante mètres carrés.', a: 2, why: b('The size, in numbers: **combien ?**', 'La surface, avec un nombre : **combien ?**') },
        { fr: 'Après les vacances.', a: 1 },
        { fr: 'Sous l’escalier.', a: 0 },
      ],
      learn: b('**Quand ?** asks for a day or a moment. For the time on the clock, ask **à quelle heure ?** À quelle heure est la visite ?', '**Quand ?** demande un jour ou un moment. Pour l’heure exacte, on dit **à quelle heure ?** À quelle heure est la visite ?'),
    },
    {
      kind: 'categorize', prompt: b('In the living room, somebody speaks: « Quelle heure est-il ? » It is Arthur, a big grey parrot! And he loves questions. Put each noun with its question word.', 'Dans le salon, quelqu’un parle : « Quelle heure est-il ? » C’est Arthur, un gros perroquet gris ! Et il adore les questions. Mettez chaque nom avec son mot interrogatif.'),
      buckets: ['Quel', 'Quelle', 'Quels', 'Quelles'],
      items: [
        { text: 'âge ?', bucket: 0 }, { text: 'jour ?', bucket: 0 }, { text: 'bruit ?', bucket: 0 },
        { text: 'surprise ?', bucket: 1 }, { text: 'couleur ?', bucket: 1 }, { text: 'ville ?', bucket: 1 },
        { text: 'fruits ?', bucket: 2 }, { text: 'voisins ?', bucket: 2 },
        { text: 'questions ?', bucket: 3 }, { text: 'chaises ?', bucket: 3 },
      ],
      explain: b('Quel is like an adjective: **quel** jour, **quelle** couleur, **quels** fruits, **quelles** questions.', 'Quel s’accorde comme un adjectif : **quel** jour, **quelle** couleur, **quels** fruits, **quelles** questions.'),
      learn: b('Quel, quelle, quels, quelles sound the same, and they also show a feeling: **Quelle surprise !** What a surprise! **Quel bruit !** What a noise!', 'Quel, quelle, quels, quelles se prononcent pareil. Avec un point d’exclamation, ils montrent une émotion : **Quelle surprise !** **Quel bruit !**'),
    },
    {
      kind: 'rewrite', prompt: b('Zeina writes to the owner, Madame Aubert. Ask the same thing with est-ce que.', 'Zeina écrit à la propriétaire, madame Aubert. Posez la même question avec est-ce que.'),
      rounds: [
        { from: 'Arthur est gentil ?', answers: ['Est-ce qu’Arthur est gentil ?'], why: b('Yes or no: **est-ce que** first, **qu’** before a vowel.', 'Oui ou non : **est-ce que** au début, **qu’** devant une voyelle.') },
        { from: 'Il mange quand ?', answers: ['Quand est-ce qu’il mange ?'], why: b('**Quand** goes first, then est-ce qu’.', '**Quand** passe au début, puis est-ce qu’.') },
        { from: 'Il dort où ?', answers: ['Où est-ce qu’il dort ?'], why: b('**Où** goes first, then est-ce qu’.', '**Où** passe au début, puis est-ce qu’.') },
        { from: 'Vous revenez quand à Lyon ?', answers: ['Quand est-ce que vous revenez à Lyon ?'], why: b('Quand + est-ce que + the sentence: vous revenez à Lyon.', 'Quand + est-ce que + la phrase : vous revenez à Lyon.') },
      ],
      learn: b('In Québec, people often add **-tu** to a yes or no question: Il est**-tu** gentil ? = Est-ce qu’il est gentil ? Here, tu does not mean you.', 'Au Québec, on entend souvent **-tu** dans une question : Il est**-tu** gentil ? = Est-ce qu’il est gentil ? Ici, tu n’est pas une personne.'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('Zeina says yes! Her sister wants to know everything. Complete the messages with the words below. Two are not needed.', 'Zeina dit oui ! Sa sœur veut tout savoir. Complétez les messages avec les mots proposés. Deux sont en trop.'),
      text: 'Alors, ___ est l’appartement ?\n\nGrand, clair et calme. Enfin, presque calme…\n\n___ il y a un problème ?\n\nOui et non. Il y a un perroquet, Arthur.\n\nUn perroquet ! ___ âge a-t-il ?\n\nQuarante ans ! Et il parle toute la journée.\n\n___ il dit ?\n\n« Quelle heure est-il ? » et « Où est Mireille ? »\n\n___ est Mireille ?\n\nMadame Aubert, la propriétaire. Elle est au Portugal pour un an, et Arthur n’aime pas l’avion.\n\nAlors, le loyer est bas ___ tu gardes Arthur ?\n\nVoilà. Il m’adore déjà !',
      bank: ['pourquoi', 'Quelle'],
      gaps: [
        { a: 'comment', why: b('Grand, clair et calme is a description: **comment**.', 'Grand, clair et calme, c’est une description : **comment**.') },
        { a: 'Est-ce qu’', why: b('The answer is oui et non: **est-ce qu’**.', 'La réponse est oui et non : **est-ce qu’**.') },
        { a: 'Quel', why: b('Âge is masculine: **quel** âge.', 'Âge est masculin : **quel** âge.') },
        { a: 'Qu’est-ce qu’', why: b('She wants to know his words, a thing: **qu’est-ce qu’**il dit ?', 'Elle veut connaître ses paroles, une chose : **qu’est-ce qu’**il dit ?') },
        { a: 'Qui', why: b('Madame Aubert is a person: **qui**.', 'Madame Aubert est une personne : **qui**.') },
        { a: 'parce que', why: b('This is the reason, not the question: **parce que**.', 'C’est la raison, pas la question : **parce que**.') },
      ],
      learn: b('In **Quel âge a-t-il ?**, the **t** has no meaning. It only separates two vowels, for the ear.', 'Dans **Quel âge a-t-il ?**, le **t** n’a pas de sens. Il sépare deux voyelles, pour l’oreille.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Vous avez ___ enfants ? Moi, j’ai deux filles.', options: ['combien d’', 'combien', 'comment', 'quelle'], point: b('Combien, combien de', 'Combien, combien de'), why: b('A number, before a noun: **combien d’**enfants.', 'Un nombre, devant un nom : **combien d’**enfants.') },
      { task: 'gap', level: 'A1', fr: '___ est votre nationalité ?', options: ['Quelle', 'Quel', 'Comment', 'Où'], point: b('Quel, quelle, quels, quelles', 'Quel, quelle, quels, quelles'), why: b('Nationalité is feminine: **quelle**.', 'Nationalité est féminin : **quelle**.') },
      { task: 'situation', level: 'A1', fr: 'Dans la rue, vous cherchez la gare. Vous demandez à une dame :', options: ['Pardon, madame, où est la gare ?', 'Pardon, madame, quand est la gare ?', 'Pardon, madame, qui est la gare ?', 'Pardon, madame, quel est la gare ?'], point: b('The right question word', 'Le bon mot interrogatif'), why: b('You look for a place: **où**.', 'Vous cherchez un lieu : **où**.') },
      { task: 'same', level: 'A1', fr: 'Le film commence **à quelle heure** ?', options: ['quand', 'où', 'comment', 'pourquoi'], point: b('The right question word', 'Le bon mot interrogatif'), why: b('The hour is a moment: **quand**.', 'L’heure est un moment : **quand**.') },
      { task: 'gap', level: 'A1', fr: '___ vous aimez le café ? Oui, beaucoup !', options: ['Est-ce que', 'Qu’est-ce que', 'Quel', 'Où'], point: b('Est-ce que or qu’est-ce que', 'Est-ce que ou qu’est-ce que'), why: b('The answer is oui: **est-ce que**. After qu’est-ce que, the answer is a thing.', 'La réponse est oui : **est-ce que**. Avec qu’est-ce que, la réponse est une chose.') },
    ],
  },
};

export default drill;
