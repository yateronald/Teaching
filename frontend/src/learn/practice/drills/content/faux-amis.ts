// B1 vocabulary, a workshop: words that look English and mean something else.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'faux-amis',
  memo: {
    title: b('They look alike, they do not mean the same', 'Ils se ressemblent, mais leur sens est différent'),
    body: b(
      'Many French and English words look alike **and** mean the same: important, une solution. A few look alike and mean something else: those are **faux amis**.\n\nLearn them in pairs: the French word with its real meaning, and the French word that you really need. The table gives both.\n\nBe careful with the small words too: assister **à** un match, demander **à** quelqu’un, but **poser** une question.',
      'Beaucoup de mots français et anglais se ressemblent **et** ont le même sens : important, une solution. Quelques-uns se ressemblent, mais leur sens est différent : ce sont les **faux amis**.\n\nApprenez-les par deux : le mot français avec son vrai sens, et le mot dont vous avez vraiment besoin. Le tableau donne les deux.\n\nAttention aussi aux petits mots : assister **à** un match, demander **à** quelqu’un, mais **poser** une question.',
    ),
    table: {
      head: [b('In French', 'En français'), b('It means', 'Cela veut dire'), b('English word, right French', 'Mot anglais, bon mot français')],
      rows: [
        ['actuellement', b('now', 'en ce moment'), 'actually : en fait'],
        ['éventuellement', b('possibly', 'peut-être'), 'eventually : finalement'],
        ['assister à', b('to be present at', 'être présent à'), 'to assist : aider'],
        ['une librairie', b('a bookshop', 'un magasin de livres'), 'library : bibliothèque'],
        ['la monnaie', b('small change', 'des pièces'), 'money : l’argent'],
        ['rester', b('to stay', 'ne pas partir'), 'to rest : se reposer'],
        ['sensible', b('sensitive', 'qui a des émotions fortes'), 'sensible : raisonnable'],
        ['passer un examen', b('to take it', 'y participer'), 'to pass : réussir'],
      ],
    },
    examples: [
      { fr: 'Je ne **supporte** pas le bruit.', note: b('I cannot stand noise. To support a person: soutenir.', 'Le bruit m’est insupportable. Pour aider une personne : soutenir.') },
      { fr: 'J’ai passé une bonne **journée**.', note: b('A day. A journey is un voyage.', 'Du matin au soir. Aller d’un lieu à un autre, c’est un voyage.') },
      { fr: 'Il a **quitté** la salle.', note: b('He left the room. You can also quitter a town, a person or a job.', 'Il est sorti de la salle. On quitte aussi une ville, une personne, un emploi.') },
    ],
  },
  steps: [
    {
      kind: 'match', prompt: b('Adam is leaving Winnipeg to work in Toulouse. In the plane, he opens his dictionary. What do these words really mean?', 'Adam quitte Winnipeg pour travailler à Toulouse. Dans l’avion, il ouvre son dictionnaire. Que veulent vraiment dire ces mots ?'),
      pairs: [
        ['une librairie', b('a shop that sells books', 'un magasin où l’on achète des livres')],
        ['une journée', b('a day', 'le temps du matin au soir')],
        ['un car', b('a coach', 'un bus pour les longs trajets')],
        ['le raisin', b('grapes', 'le fruit qui sert à faire du vin')],
        ['une injure', b('an insult', 'un mot méchant contre quelqu’un')],
        ['une lecture', b('reading', 'l’action de lire')],
        ['la cave', b('the cellar', 'la pièce sous la maison')],
      ],
      learn: b('**Du raisin** is grapes, and raisins are **des raisins secs**. In the same way, **une prune** is a plum, and a prune is **un pruneau**.', '**Du raisin** est un fruit frais, **des raisins secs** se gardent des mois. De même, **une prune** séchée s’appelle **un pruneau**.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Adam compares the two languages. Is each word a true friend or a false one?', 'Adam compare les deux langues. Le mot est-il un vrai ou un faux ami ?'), choices: [b('True friend', 'Vrai ami'), b('False friend', 'Faux ami')],
      items: [
        { fr: 'une solution = a solution', a: 0 },
        { fr: 'blesser = to bless', a: 1, why: b('**Blesser**: to hurt. To bless is bénir.', '**Blesser** : faire mal. To bless se dit bénir.') },
        { fr: 'travailler = to travel', a: 1, why: b('**Travailler**: to work. To travel is voyager.', '**Travailler** : avoir un emploi, faire un travail. To travel se dit voyager.') },
        { fr: 'important = important', a: 0 },
        { fr: 'rester = to rest', a: 1, why: b('**Rester**: to stay. To rest is se reposer.', '**Rester** : ne pas partir. To rest se dit se reposer.') },
        { fr: 'accepter = to accept', a: 0 },
        { fr: 'demander = to demand', a: 1, why: b('**Demander** is a simple request: to ask. To demand is exiger.', '**Demander** est poli. To demand est plus fort : exiger.') },
        { fr: 'la patience = patience', a: 0 },
        { fr: 'sensible = sensible', a: 1, why: b('Same spelling! But **sensible** is sensitive. For sensible, say raisonnable.', 'Même orthographe ! Mais en français, **sensible** se dit de quelqu’un qui a des émotions fortes.') },
        { fr: 'un hôpital = a hospital', a: 0 },
        { fr: 'large = large', a: 1, why: b('**Large**: wide. For large, say grand.', '**Large** : de grande largeur. Pour large en anglais, on dit grand.') },
      ],
      learn: b('A hat on a vowel often hides an old **s**, which English has kept: **hôpital**, hospital · **forêt**, forest · **île**, isle.', 'L’accent circonflexe cache souvent un ancien **s**, que l’anglais a gardé : **hôpital**, hospital · **forêt**, forest · **île**, isle.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('Adam keeps a diary in French. Choose the words that say what he means.', 'Adam écrit son journal en français. Choisissez les mots qui disent bien ce qu’il pense.'),
      text: 'Mardi\nJ’arrive à Toulouse après dix-neuf heures de ___. Delphine, ma logeuse, me dit : « Vous êtes épuisé, allez vous ___ ! »\n\nMercredi\nJe veux emprunter des livres sans payer. On m’envoie à la ___ municipale.\n\nJeudi\nAu marché, je donne un billet de vingt euros. Le vendeur me rend la ___ en petites pièces.\n\nVendredi\nJe ___ le bureau à 18 heures et je rentre à pied.\n\nSamedi\nJ’___ à mon premier match de rugby. Je ne comprends rien, mais je crie avec tout le monde.\n\nDimanche\nJe cours trop vite au bord de la Garonne. Résultat : un genou ___.',
      gaps: [
        { a: 'voyage', o: ['voyage', 'journée', 'voyageur'], why: b('To go from Winnipeg to Toulouse is **un voyage**. Une journée is a day.', 'Aller de Winnipeg à Toulouse, c’est **un voyage**. Une journée va du matin au soir.') },
        { a: 'reposer', o: ['reposer', 'rester', 'réserver'], why: b('He is tired, he must rest: **se reposer**. Rester is to stay.', 'Il est fatigué, il doit **se reposer**. Rester, c’est ne pas partir.') },
        { a: 'bibliothèque', o: ['bibliothèque', 'librairie', 'lecture'], why: b('To borrow books, you go to **la bibliothèque**. At a librairie, you pay for them.', 'On emprunte des livres à **la bibliothèque**. À la librairie, on les achète.') },
        { a: 'monnaie', o: ['monnaie', 'change', 'caisse'], why: b('**Rendre la monnaie**: to give change. Le change is for foreign money.', '**Rendre la monnaie** : rendre la différence en pièces ou en billets. Le change, c’est pour l’argent d’un autre pays.') },
        { a: 'quitte', o: ['quitte', 'pars', 'sors'], why: b('**Quitter** un lieu: to leave it. With partir and sortir, you need de: je pars **du** bureau.', '**Quitter** un lieu, sans petit mot. Avec partir et sortir, il faut de : je pars **du** bureau.') },
        { a: 'assiste', o: ['assiste', 'attends', 'aide'], why: b('**Assister à** un match: to be there and watch. Attendre is to wait.', '**Assister à** un match : être là et regarder. Attendre, c’est rester jusqu’à ce que quelqu’un ou quelque chose arrive.') },
        { a: 'blessé', o: ['blessé', 'béni', 'injurié'], why: b('He is hurt: **blessé**. Injurier is to insult someone.', 'Il s’est fait mal : le genou est **blessé**. Injurier quelqu’un, c’est lui dire des mots méchants.') },
      ],
      learn: b('**Blesser** can hurt the body or the feelings: Ta remarque m’a **blessé**. The noun is **une blessure**.', '**Blesser** se dit du corps, mais aussi des sentiments : Ta remarque m’a **blessé**. Le nom est **une blessure**.'),
    },
    {
      kind: 'categorize', prompt: b('Adam mixes up actuellement, éventuellement and finalement. Sort the expressions by their meaning.', 'Adam confond actuellement, éventuellement et finalement. Classez les expressions selon leur sens.'),
      buckets: [b('Now', 'Maintenant'), b('Perhaps', 'Peut-être'), b('In the end', 'À la fin')],
      items: [
        { text: 'actuellement', bucket: 0 }, { text: 'en ce moment', bucket: 0 }, { text: 'à l’heure actuelle', bucket: 0 },
        { text: 'éventuellement', bucket: 1 }, { text: 'c’est possible', bucket: 1 }, { text: 'si l’occasion se présente', bucket: 1 },
        { text: 'finalement', bucket: 2 }, { text: 'pour finir', bucket: 2 }, { text: 'en fin de compte', bucket: 2 },
      ],
      explain: b('**Actuellement** comes with the present: now. **Éventuellement** leaves a doubt. **Finalement** tells how things ended.', '**Actuellement** parle du présent. **Éventuellement** laisse un doute. **Finalement** dit comment les choses se sont terminées.'),
      learn: b('**L’actualité** is the news, **les actualités** are the news on TV. The family of **actuel** always speaks of the present.', '**L’actualité**, ce sont les événements du moment. Toute la famille d’**actuel** parle du présent : actuellement, les actualités.'),
    },
    {
      kind: 'talk', who: 'Delphine', prompt: b('First dinner with Delphine’s family. Answer for Adam.', 'Premier dîner dans la famille de Delphine. Répondez à la place d’Adam.'),
      scene: b('The cassoulet is excellent, the plates are big, and everybody asks him questions.', 'Le cassoulet est excellent, les assiettes sont grandes, et tout le monde lui pose des questions.'),
      turns: [
        { them: 'Vous avez trouvé la maison facilement ?' },
        { say: ['Non, j’ai demandé mon chemin à un passant.', 'Non, j’ai exigé mon chemin à un passant.', 'Non, j’ai posé mon chemin à un passant.'], why: b('**Demander** is simply to ask. Exiger is to demand, and you **pose** a question.', '**Demander** son chemin : phrase polie de tous les jours. Exiger est très fort. Poser va avec une question.') },
        { them: 'Votre père vient vous voir à Noël ?' },
        { say: ['Non, il ne supporte pas l’avion.', 'Non, il ne soutient pas l’avion.', 'Non, il ne reste pas l’avion.'], why: b('**Ne pas supporter**: to be unable to stand something. Soutenir is to support a person or an idea.', '**Ne pas supporter** : trouver une chose trop pénible. On soutient une personne ou une idée.') },
        { them: 'Je voudrais offrir ce roman à ma mère. Où est-ce que je peux l’acheter ?' },
        { say: ['Il y a une bonne librairie près du Capitole.', 'Il y a une bonne bibliothèque près du Capitole.', 'Il y a une bonne lecture près du Capitole.'], why: b('She wants to buy it: **une librairie**. At the bibliothèque, you must bring the book back.', 'Elle veut l’acheter : il faut **une librairie**. À la bibliothèque, on doit rendre le livre.') },
        { them: 'Ma fille pleure devant tous les films, même les comédies.' },
        { say: ['Elle est très sensible.', 'Elle est très raisonnable.', 'Elle est très sensée.'], why: b('**Sensible**: sensitive. For the English word sensible, say raisonnable, or sensé.', '**Sensible** : qui a des émotions fortes. Raisonnable et sensé se disent d’une personne qui réfléchit bien.') },
        { them: 'Encore un peu de cassoulet, Adam ?' },
        { say: ['Non merci, j’ai très bien mangé.', 'Non merci, j’ai très bien achevé.', 'Non merci, je suis très bien terminé.'], why: b('The polite way to stop: **j’ai très bien mangé**. Achever is to complete a work, or to finish off an animal.', 'La façon polie de s’arrêter : **j’ai très bien mangé**. Achever, c’est finir un travail, ou tuer un animal blessé.') },
      ],
      learn: b('After a big meal, avoid **je suis plein** in France: it can mean that you are drunk. **Je n’ai plus faim, merci** is always polite.', 'Après un grand repas, évitez **je suis plein** en France : cela peut vouloir dire ivre. **Je n’ai plus faim, merci** convient partout.'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('Three months later, Adam writes to his colleagues. Seven words are too English. Correct them.', 'Trois mois plus tard, Adam écrit à ses collègues. Sept mots sont trop anglais. Corrigez-les.'),
      text: 'Objet : samedi, 19 heures\n\nBonjour à tous,\n\nVous pensiez que j’étais timide ? [[Actuellement]], j’avais seulement peur de faire des fautes !\n\nJ’ai deux bonnes nouvelles. La première fois, j’avais raté mon examen de français. Cette fois, je l’ai [[passé]], avec 16 sur 20 ! Et [[éventuellement]], après trois mois de recherche, j’ai trouvé un studio.\n\nPour fêter cela, je vous invite samedi chez Delphine. Ma sœur va [[attendre]] la fête par vidéo, depuis Winnipeg.\n\nJe voudrais vous [[demander]] une question : qui peut apporter des chaises ? Moi, j’achète le fromage au [[magazine]] du quartier.\n\nEnfin, soyez [[sensibles]] : si vous buvez du vin, rentrez en métro.\n\nAdam',
      errors: [
        { o: ['En fait', 'À présent', 'Bientôt'], why: b('He corrects a wrong idea: **en fait**, or en réalité. Actuellement means now.', 'Il corrige une idée fausse : **en fait**, ou en réalité. Actuellement veut dire en ce moment.') },
        { o: ['réussi', 'assisté', 'gagné'], why: b('The opposite of raté: this time, he **a réussi** his exam. Passer un examen is only to take it, and he took it both times.', 'Le contraire de raté : cette fois, il **a réussi** son examen. Passer un examen, c’est seulement y participer, et il l’a fait deux fois.') },
        { o: ['finalement', 'probablement', 'possiblement'], why: b('The search is over: **finalement**, or enfin. Éventuellement means perhaps.', 'La recherche est finie : **finalement**, ou enfin. Éventuellement veut dire peut-être.') },
        { o: ['assister à', 'aider', 'inviter'], why: b('To attend a party: **assister à** une fête. Attendre is to wait.', 'Être présent : **assister à** une fête. Attendre, c’est autre chose : attendre le bus.') },
        { o: ['poser', 'faire', 'répondre'], why: b('**Poser une question** à quelqu’un. You demande a thing or a service.', '**Poser une question** à quelqu’un. On demande un objet, un service, un renseignement.') },
        { o: ['magasin', 'librairie', 'marchandise'], why: b('**Un magasin** is a shop. Un magazine is something you read.', 'On fait ses courses dans **un magasin**. Un magazine se lit.') },
        { o: ['raisonnables', 'sentimentaux', 'sensationnels'], why: b('He asks them to be careful: **raisonnables**. Sensible means sensitive.', 'Il leur demande d’être prudents : **raisonnables**. Une personne sensible a des émotions fortes.') },
      ],
      learn: b('Two verbs for to ask: **poser une question**, but **demander un renseignement**, un service, l’addition.', 'On **pose** une question, mais on **demande** un renseignement, un service, l’addition. On ne dit pas demander une question.'),
    },
    {
      kind: 'table', prompt: b('Adam makes his own list. Write the right French word.', 'Adam prépare sa liste personnelle. Écrivez le bon mot français.'),
      cols: [b('In English', 'En anglais'), b('The false friend', 'Le faux ami'), b('The right word', 'Le bon mot')],
      rows: [
        ['library', 'une librairie', { a: ['une bibliothèque', 'bibliothèque', 'la bibliothèque'] }],
        ['money', 'la monnaie', { a: ['l’argent', 'argent', 'de l’argent'] }],
        ['actually', 'actuellement', { a: ['en fait', 'en réalité', 'à vrai dire', 'en vérité', 'réellement', 'vraiment'] }],
        ['to rest', 'rester', { a: ['se reposer', 'reposer'] }],
        ['to attend', 'attendre', { a: ['assister à', 'assister', 'être présent à'] }],
        ['a journey', 'une journée', { a: ['un voyage', 'voyage', 'le voyage', 'un trajet', 'trajet', 'le trajet'] }],
        ['to pass an exam', 'passer un examen', { a: ['réussir un examen', 'réussir', 'réussir à un examen', 'réussir son examen', 'être reçu à un examen'] }],
      ],
      why: b('Learn the two words together: the false friend with its real meaning, and the word that you need.', 'Apprenez les deux mots ensemble : le faux ami avec son vrai sens, et le mot dont vous avez besoin.'),
      learn: b('Long ago, **une journée** was also the distance covered in one day. English kept the distance, a journey. French kept the day.', 'Autrefois, **une journée** était aussi le chemin fait en un jour. L’anglais a gardé le chemin, journey. Le français a gardé le jour.'),
    },
    {
      kind: 'rewrite', prompt: b('Now use the false friends in their real meaning. The first letters are given.', 'Maintenant, employez les faux amis dans leur vrai sens. Les premières lettres sont données.'),
      rounds: [
        { from: 'Adam habite à Toulouse **en ce moment**. (act…)', start: 'Adam habite à Toulouse', answers: ['actuellement'], why: b('**Actuellement**: at the present time.', '**Actuellement** : maintenant, dans la période présente.') },
        { from: 'Venez seul, ou **peut-être** avec un ami. (éven…)', start: 'Venez seul, ou', answers: ['éventuellement avec un ami'], why: b('**Éventuellement**: perhaps, if it is possible.', '**Éventuellement** : si c’est possible, si vous voulez.') },
        { from: 'Il **était présent à** la réunion. (ass…)', start: 'Il a', answers: ['assisté à la réunion'], why: b('**Assister à**: do not forget à.', '**Assister à** : n’oubliez pas le petit mot à.') },
        { from: 'Il **ne sait pas** où est la sortie. (ign…)', start: 'Il', answers: ['ignore où est la sortie'], why: b('**Ignorer**: not to know. J’ignore où il est.', '**Ignorer** : ne pas savoir. J’ignore où il est.') },
      ],
      learn: b('**Ignorer** une chose is not to know it: J’ignore son nom. **Ignorer** une personne is to act as if they were not there.', '**Ignorer** une chose, c’est ne pas la savoir : J’ignore son nom. **Ignorer** une personne, c’est faire comme si elle n’était pas là.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'same', level: 'B1', fr: 'Le musée est **actuellement** fermé pour travaux.', options: ['en ce moment', 'en réalité', 'pour toujours', 'peut-être'], point: b('Actuellement, éventuellement', 'Actuellement, éventuellement'), why: b('**Actuellement** speaks of the present: en ce moment.', '**Actuellement** parle du présent : en ce moment.') },
      { task: 'gap', level: 'B1', fr: 'Elle a ___ son examen hier : elle aura les résultats dans un mois.', options: ['passé', 'réussi', 'raté', 'gagné'], point: b('Exams: passer, réussir', 'Les examens : passer, réussir'), why: b('Nobody knows the result yet: she has only taken it, **passé**.', 'Personne ne connaît encore le résultat : elle l’a seulement **passé**.') },
      { task: 'situation', level: 'B1', fr: 'Vous avez un billet de vingt euros, mais la machine prend seulement les pièces. Vous demandez au serveur :', options: ['Est-ce que vous avez de la monnaie ?', 'Est-ce que vous avez de l’argent ?', 'Est-ce que vous avez une banque ?', 'Est-ce que vous avez un billet ?'], point: b('Money words', 'Les mots de l’argent'), why: b('**De la monnaie**: coins, small change. De l’argent is money in general.', '**De la monnaie** : des pièces. De l’argent, c’est plus général.') },
      { task: 'same', level: 'B1', fr: 'Je serai là à midi, **éventuellement** avec ma sœur.', options: ['peut-être', 'finalement', 'sûrement', 'heureusement'], point: b('Actuellement, éventuellement', 'Actuellement, éventuellement'), why: b('**Éventuellement** leaves a doubt: she may come, or not.', '**Éventuellement** laisse un doute : elle viendra peut-être.') },
      { task: 'gap', level: 'B1', fr: 'Je ne ___ pas cette chaleur : je préfère l’hiver.', options: ['supporte', 'soutiens', 'aide', 'porte'], point: b('Supporter, soutenir', 'Supporter, soutenir'), why: b('**Ne pas supporter** la chaleur: to be unable to stand the heat.', '**Ne pas supporter** la chaleur : la trouver trop pénible.') },
    ],
  },
};

export default drill;
