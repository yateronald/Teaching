// A1 vocabulary, a workshop: jobs, places of work, tools.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'qui-fait-quoi',
  memo: {
    title: b('Jobs, places, tools', 'Les métiers, les lieux, les outils'),
    body: b(
      '**To say your job**, no article: Je suis **infirmière**. Il est **plombier**.\n\n**A man, a woman.** -er, **-ère**: un boulanger, une boulangère. -eur, **-euse**: un vendeur, une vendeuse. -teur, often **-trice**: un directeur, une directrice. -ien, **-ienne**: un électricien, une électricienne. Words in -e usually do not change: un ou une journaliste.\n\n**Two look-alikes.** **Le plombier** repairs taps, **le pompier** puts out fires.\n\n**To ask someone’s job**: Qu’est-ce que vous faites dans la vie ?',
      '**Pour dire son métier**, pas d’article : Je suis **infirmière**. Il est **plombier**.\n\n**Un homme, une femme.** -er, **-ère** : un boulanger, une boulangère. -eur, **-euse** : un vendeur, une vendeuse. -teur, souvent **-trice** : un directeur, une directrice. -ien, **-ienne** : un électricien, une électricienne. En général, les mots en -e ne changent pas : un ou une journaliste.\n\n**Deux mots qui se ressemblent.** **Le plombier** répare les robinets, **le pompier** éteint le feu.\n\n**Pour connaître le métier de quelqu’un** : Qu’est-ce que vous faites dans la vie ?',
    ),
    table: {
      head: [b('Who?', 'Qui ?'), b('Where?', 'Où ?'), b('With what?', 'Avec quoi ?')],
      rows: [
        ['le cuisinier', 'au restaurant', 'une casserole, un couteau'],
        ['la coiffeuse', 'au salon de coiffure', 'des ciseaux, un peigne'],
        ['la peintre', 'chez les clients', 'un pinceau, une échelle'],
        ['le menuisier', 'dans son atelier', 'du bois, un marteau'],
        ['la comptable', 'dans un bureau', 'un ordinateur'],
      ],
    },
    examples: [
      { fr: 'Ma sœur est **médecin**.', note: b('No article before the job. Médecin is the same for a man and a woman.', 'Pas d’article devant le métier. Médecin est le même mot pour un homme et une femme.') },
      { fr: 'Il travaille **dans** une usine.', note: b('Une usine is a factory.', 'Dans une usine, on fabrique des voitures, des vêtements…') },
      { fr: 'Le menuisier fait des tables **en bois**.', note: b('Un menuisier works with wood.', 'Le menuisier travaille le bois.') },
    ],
  },
  steps: [
    {
      kind: 'match', prompt: b('In Montréal, Naïma is opening a restaurant. She will need everyone! Match each person with their work.', 'À Montréal, Naïma ouvre un restaurant. Elle va avoir besoin de tout le monde ! Associez chaque personne à son travail.'),
      pairs: [
        ['le plombier', b('the plumber', 'il répare les robinets')],
        ['l’électricienne', b('the electrician', 'elle installe les lampes')],
        ['la peintre', b('the painter', 'elle met de la couleur sur les murs')],
        ['le menuisier', b('the carpenter', 'il fabrique des tables en bois')],
        ['la comptable', b('the accountant', 'elle s’occupe des factures')],
        ['le facteur', b('the postman', 'il apporte les lettres')],
        ['la serveuse', b('the waitress', 'elle apporte les plats')],
      ],
      learn: b('To give your job, leave the article out: **Je suis serveuse**, **il est facteur**. English says « a waitress ».', 'Pour donner son métier, on ne met pas d’article : **Je suis serveuse**, **il est facteur**.'),
    },
    {
      kind: 'categorize', prompt: b('Before, this place was a hairdresser’s. Now the painter works there and Naïma brings her things. What a mess! Whose is it?', 'Avant, c’était un salon de coiffure. Maintenant, la peintre y travaille et Naïma apporte ses affaires. Quel désordre ! À qui est chaque objet ?'),
      buckets: ['la coiffeuse', 'la peintre', 'la cuisinière'],
      items: [
        { text: 'le peigne', bucket: 0 }, { text: 'le sèche-cheveux', bucket: 0 }, { text: 'le shampoing', bucket: 0 },
        { text: 'le pinceau', bucket: 1 }, { text: 'l’échelle', bucket: 1 }, { text: 'le pot de peinture', bucket: 1 },
        { text: 'la casserole', bucket: 2 }, { text: 'la poêle', bucket: 2 }, { text: 'le couteau', bucket: 2 }, { text: 'la louche', bucket: 2 },
      ],
      explain: b('**Le peigne** (comb) is for hair, **le pinceau** (brush) is for paint, **la louche** (ladle) is for soup. **L’échelle** is the ladder.', '**Le peigne** sert pour les cheveux, **le pinceau** pour la peinture, **la louche** pour servir la soupe. Avec **une échelle**, on monte pour travailler en hauteur.'),
      learn: b('**Une casserole** is a saucepan, for pasta or soup. **Une poêle** is flat, for eggs. Say it « pwal ».', '**Une casserole** est haute : c’est pour la soupe. **Une poêle** est plate : c’est pour les œufs. Elle se prononce comme **poil**.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('Read Naïma’s list and choose the right words.', 'Lisez la liste de Naïma et choisissez les bons mots.'),
      text: 'À FAIRE AVANT SAMEDI\n\nL’eau : le robinet ne marche pas. Appeler le ___ !\n\nLa lumière : l’___ arrive lundi, à huit heures.\n\nLes murs : la ___ a fini la salle. Tout est jaune, c’est superbe.\n\nLes tables : elles sont prêtes. Le menuisier les apporte de son ___.\n\nLes factures : la ___ veut tout voir. Aïe !\n\nLa salle : trouver un ___ pour apporter les plats.\n\nEt en cuisine ? C’est moi : je suis ___ !',
      gaps: [
        { a: 'plombier', o: ['plombier', 'pompier', 'peintre'], why: b('Water and taps: **le plombier**. Le pompier puts out fires.', 'L’eau, les robinets : **le plombier**. Le pompier éteint le feu.') },
        { a: 'électricienne', o: ['électricienne', 'épicière', 'élève'], why: b('Lamps and light: **l’électricienne**.', 'Les lampes, la lumière : **l’électricienne**.') },
        { a: 'peintre', o: ['peintre', 'peinture', 'pointure'], why: b('**La peintre** is the person, la peinture is the paint.', '**La peintre** est la personne. La peinture est dans le pot.') },
        { a: 'atelier', o: ['atelier', 'escalier', 'hôpital'], why: b('A carpenter makes things in **un atelier**, a workshop.', '**Un atelier** : le lieu où le menuisier travaille le bois.') },
        { a: 'comptable', o: ['comptable', 'coiffeuse', 'bouchère'], why: b('She looks after the money and the bills: **la comptable**.', 'Elle s’occupe de l’argent et des factures : **la comptable**.') },
        { a: 'serveur', o: ['serveur', 'service', 'dessert'], why: b('He brings the dishes: **le serveur**. Le service is the work he does.', 'Il apporte les plats : **le serveur**. Le service est son travail.') },
        { a: 'cuisinière', o: ['cuisinière', 'cuisine', 'cuisson'], why: b('The person is **la cuisinière**. La cuisine is the room, or the art of cooking.', 'La personne, c’est **la cuisinière**. La cuisine, c’est la pièce.') },
      ],
      learn: b('**Plombier** comes from **plomb** (lead, the metal of old pipes). **Pompier** comes from **pompe** (a water pump).', '**Plombier** vient de **plomb**, le métal des vieux tuyaux. **Pompier** vient de **pompe**, pour envoyer l’eau sur le feu.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Many words end in -eur. A person or a machine?', 'Beaucoup de mots finissent par -eur. Une personne ou une machine ?'), choices: [b('a person', 'une personne'), b('a machine', 'une machine')],
      items: [
        { fr: 'Le facteur est malade aujourd’hui.', a: 0 },
        { fr: 'L’ordinateur est sur la table.', a: 1, why: b('**Un ordinateur** is a computer.', '**Un ordinateur** a un écran et un clavier.') },
        { fr: 'Le radiateur est froid.', a: 1, why: b('**Un radiateur** heats the room.', '**Un radiateur** chauffe la pièce.') },
        { fr: 'Le chauffeur attend devant l’hôtel.', a: 0, why: b('**Un chauffeur** drives a taxi, a bus or a lorry.', '**Un chauffeur** conduit un taxi, un bus ou un camion.') },
        { fr: 'L’aspirateur fait trop de bruit.', a: 1, why: b('**Un aspirateur** is a vacuum cleaner.', '**Un aspirateur** nettoie le tapis.') },
        { fr: 'Le vendeur parle trois langues.', a: 0 },
        { fr: 'Le réfrigérateur est vide.', a: 1, why: b('People often say **le frigo**, for short.', 'On dit souvent **le frigo**, c’est plus court.') },
        { fr: 'Le directeur est en réunion.', a: 0 },
        { fr: 'L’ascenseur monte au dixième étage.', a: 1 },
        { fr: 'Le coiffeur prend ses ciseaux.', a: 0 },
        { fr: 'Le distributeur n’a plus de billets.', a: 1, why: b('**Un distributeur** gives out banknotes, drinks or tickets.', '**Un distributeur** donne des billets, des boissons ou des tickets.') },
      ],
      learn: b('**-eur** names the one who does it, person or machine: **un vendeur** sells, **un aspirateur** sucks up dust.', '**-eur** désigne celui qui fait l’action, personne ou machine : **un vendeur** vend, **un aspirateur** aspire la poussière.'),
    },
    {
      kind: 'table', prompt: b('Naïma writes adverts for men and for women. Write the word for a woman.', 'Naïma écrit des annonces pour les hommes et pour les femmes. Écrivez le mot pour une femme.'),
      cols: [b('A man', 'Un homme'), b('A woman', 'Une femme')],
      rows: [
        ['un boulanger', 'une boulangère'],
        ['un cuisinier', { a: ['une cuisinière', 'cuisinière'] }],
        ['un serveur', { a: ['une serveuse', 'serveuse'] }],
        ['un vendeur', { a: ['une vendeuse', 'vendeuse'] }],
        ['un directeur', { a: ['une directrice', 'directrice'] }],
        ['un électricien', { a: ['une électricienne', 'électricienne'] }],
        ['un comptable', { a: ['une comptable', 'comptable'] }],
      ],
      why: b('-er, **-ère**; -eur, **-euse**; -teur, often **-trice**; -ien, **-ienne**. A word in -e usually stays the same: only the article changes.', '-er, **-ère** ; -eur, **-euse** ; -teur, souvent **-trice** ; -ien, **-ienne**. En général, un mot en -e ne change pas : seul l’article change.'),
      learn: b('-teur does not always become -trice: **un chanteur, une chanteuse**. A woman who writes is **une autrice**, or **une auteure**, common in Québec.', '-teur ne devient pas toujours -trice : **un chanteur, une chanteuse**. Une femme qui écrit est **une autrice**, ou **une auteure**, mot courant au Québec.'),
    },
    {
      kind: 'odd', prompt: b('A short break. Three words go together. Which one does not?', 'Une petite pause. Trois mots vont ensemble. Lequel est différent ?'),
      rounds: [
        { words: ['le salaire', 'l’atelier', 'le bureau', 'le magasin'], why: b('**Le salaire** is the money you earn. You work in the other three places.', '**Le salaire** est l’argent qu’on gagne. Les trois autres sont des lieux de travail.') },
        { words: ['la boulangerie', 'la vendeuse', 'la caissière', 'la factrice'], why: b('**La boulangerie** is a shop. The other three are people.', '**La boulangerie** est un magasin. Les trois autres sont des personnes.') },
        { words: ['le marteau', 'le médecin', 'le dentiste', 'l’infirmier'], why: b('**Le marteau** is a hammer, a tool. The other three look after your health.', '**Le marteau** est un outil. Les trois autres s’occupent de votre santé.') },
        { words: ['le client', 'le serveur', 'le cuisinier', 'le plongeur'], why: b('**Le client** eats and pays. The other three work in the restaurant.', '**Le client** mange et paie. Les trois autres travaillent au restaurant.') },
      ],
      learn: b('In a restaurant, **le plongeur** does not dive: he washes the dishes. He **fait la plonge**.', 'Au restaurant, **le plongeur** ne va pas dans la mer : il lave la vaisselle. On dit qu’il **fait la plonge**.'),
    },
    {
      kind: 'talk', who: 'Pierrot', prompt: b('Saturday, five o’clock. The restaurant opens in two hours and Pierrot, the plumber, puts his tools away. Answer for Naïma.', 'Samedi, dix-sept heures. Le restaurant ouvre dans deux heures et Pierrot, le plombier, range ses outils. Répondez à la place de Naïma.'),
      scene: b('Naïma has just cut her hand. She cannot hold a knife.', 'Naïma vient de se couper la main. Elle ne peut plus tenir un couteau.'),
      turns: [
        { them: 'Voilà, le robinet marche ! Oh, votre main !' },
        { say: ['Ce n’est pas grave, mais je dois voir une infirmière.', 'Ce n’est pas grave, mais je dois voir une bouchère.', 'Ce n’est pas grave, mais je dois voir une caissière.'], why: b('**Une infirmière** looks after a cut. Une bouchère cuts meat!', '**Une infirmière** soigne une blessure. Une bouchère coupe de la viande !') },
        { them: 'Et ce soir, qui prépare les plats ?' },
        { say: ['Personne ! Je n’ai pas d’autre cuisinier.', 'Personne ! Je n’ai pas d’autre cuisine.', 'Personne ! Je n’ai pas d’autre cousin.'], why: b('**Un cuisinier** is the person who cooks. La cuisine is the room.', '**Un cuisinier** est la personne qui prépare les plats. La cuisine est la pièce.') },
        { them: 'Moi, je peux. Avant, j’étais chef de cuisine dans un hôtel.' },
        { say: ['Vous ? Et maintenant, vous êtes plombier !', 'Vous ? Et maintenant, vous êtes pompier !', 'Vous ? Et maintenant, vous êtes sommelier !'], why: b('He repairs taps: he is **plombier**. Un sommelier chooses the wine.', 'Il répare les robinets : il est **plombier**. Un sommelier choisit le vin.') },
        { them: 'Eh oui, j’aime changer. Vous avez un tablier pour moi ?' },
        { say: ['Oui, et une toque pour votre tête.', 'Oui, et une louche pour votre tête.', 'Oui, et une poêle pour votre tête.'], why: b('**Une toque** is the tall white hat of a cook.', '**Une toque** est le grand chapeau blanc du cuisinier.') },
        { them: 'Merci. Et je gagne combien, ce soir ?' },
        { say: ['Le même salaire qu’un plombier !', 'La même salière qu’un plombier !', 'Le même salon qu’un plombier !'], why: b('**Le salaire** is the money you earn. Une salière holds the salt.', '**Le salaire** est l’argent qu’on gagne. Une salière contient le sel.') },
      ],
      learn: b('To ask about someone’s job: **Qu’est-ce que vous faites dans la vie ?** It sounds more natural than **Quel est votre métier ?**', 'Pour parler du travail avec quelqu’un : **Qu’est-ce que vous faites dans la vie ?** C’est plus naturel que **Quel est votre métier ?**'),
    },
    {
      kind: 'cloze', look: 'article', prompt: b('On Sunday, the local paper tells the story. Put each word in its place. Two are not needed.', 'Dimanche, le journal du quartier raconte la soirée. Mettez chaque mot à sa place. Deux sont en trop.'),
      text: 'UN PLOMBIER EN CUISINE\n\nSamedi, dix-neuf heures : trente ___ attendent devant le nouveau restaurant de Naïma. Ils ont très faim ! Mais la patronne a un gros pansement à la main.\n\nTout à coup, un homme sort de la cuisine avec une ___ blanche sur la tête. C’est Pierrot. Son ___ ? Plombier ! Mais pendant dix ans, il a travaillé dans un grand ___.\n\nÀ minuit, tout le monde est content. Même la ___ de notre journal a pris deux desserts.\n\nNaïma a une idée : « Le matin, Pierrot répare les robinets. Le soir, il ___ avec moi. » Ils ont signé le ___ sur une serviette en papier.',
      bank: ['usine', 'patients'],
      gaps: [
        { a: 'clients', why: b('A restaurant has **clients**. A doctor has patients.', 'Un restaurant a des **clients**. Un médecin a des patients.') },
        { a: 'toque', why: b('**Une toque** is a cook’s hat.', '**Une toque** se porte sur la tête, en cuisine.') },
        { a: 'métier', why: b('Plombier is **un métier**, a trade you learn.', 'Plombier, c’est **un métier** : un travail qu’on apprend.') },
        { a: 'hôtel', why: b('He was a cook in **un hôtel**. Une usine is feminine: une grande usine.', 'Il était cuisinier dans **un hôtel**. Usine est féminin : une grande usine.') },
        { a: 'journaliste', why: b('**Une journaliste** writes for a newspaper.', '**Une journaliste** écrit dans un journal.') },
        { a: 'cuisine', why: b('Here, **cuisine** is a verb: cuisiner, to cook.', 'Ici, **cuisine** est un verbe : cuisiner, préparer les plats.') },
        { a: 'contrat', why: b('You sign **un contrat** when you start a job.', 'On signe **un contrat** quand on commence un travail.') },
      ],
      learn: b('**Un métier** is what you learned to do, **un travail** is the job you find: **Mon métier ? Plombier. Mon travail ? Dans un restaurant !**', '**Le métier**, on l’apprend ; **le travail**, on le trouve : **Mon métier ? Plombier. Mon travail ? Dans un restaurant !**'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Il y a le feu dans l’immeuble ! Appelle les ___ !', options: ['pompiers', 'plombiers', 'peintres', 'facteurs'], point: b('Jobs', 'Les métiers'), why: b('**Les pompiers** put out fires. Les plombiers repair pipes.', '**Les pompiers** éteignent le feu. Les plombiers réparent les robinets.') },
      { task: 'gap', level: 'A1', fr: 'Elle coupe les cheveux avec des ___.', options: ['ciseaux', 'pinceaux', 'marteaux', 'gâteaux'], point: b('Tools', 'Les outils'), why: b('**Des ciseaux** (scissors) cut paper and hair. Des pinceaux are for paint.', '**Des ciseaux** coupent le papier et les cheveux. Les pinceaux servent à peindre.') },
      { task: 'situation', level: 'A1', fr: 'Vous parlez avec une nouvelle voisine. Vous voulez connaître son métier. Vous demandez :', options: ['Vous faites quoi dans la vie ?', 'Vous faites quoi ce soir ?', 'Vous habitez où, exactement ?', 'Vous avez quel âge ?'], point: b('Asking about a job', 'Demander un métier'), why: b('**Dans la vie** turns the question into a question about work.', 'Avec **dans la vie**, la question porte sur le métier.') },
      { task: 'same', level: 'A1', fr: 'La **patronne** du restaurant est très gentille.', options: ['directrice', 'cliente', 'serveuse', 'voisine'], point: b('At work: who is who?', 'Au travail : qui est qui ?'), why: b('**La patronne** runs the business. The masculine is le patron.', '**La patronne** dirige l’entreprise. Au masculin, on dit le patron.') },
      { task: 'error', level: 'A1', fr: '[[Ma voisine]] Carla est [[vendeur]] [[dans un magasin]] [[de chaussures]].', answer: 1, fix: 'vendeuse', point: b('Jobs for a man, for a woman', 'Les métiers au masculin et au féminin'), why: b('Carla is a woman: she is **vendeuse**.', 'Carla est une femme : elle est **vendeuse**.') },
    ],
  },
};

export default drill;
