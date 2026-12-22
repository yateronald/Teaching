// C1 vocabulary, a story: a young pastry cook learns to decode a chef who never says what he means.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'ce-qu-il-veut-vraiment-dire',
  memo: {
    title: b('Three ways not to say what you mean', 'Trois façons de ne pas dire ce qu’on pense'),
    body: b(
      '**La litote** says less to mean more, often with a negation: **ce n’est pas mauvais** means it is good, sometimes very good.\n\n**L’ironie** says the opposite: **Bravo, c’est malin !** when the cake is on the floor.\n\n**L’euphémisme** softens something unpleasant: **ça laisse à désirer** means it is bad.\n\nHow can you tell? Look at **the facts** (praise after a disaster is irony), listen to **the tone** (flat, icy, too enthusiastic) and know the ready-made phrases. Some always point the same way: **c’est du propre !** is never a compliment, and **on verra** often means no.',
      '**La litote** dit moins pour faire entendre plus, souvent avec une négation : **ce n’est pas mauvais** veut dire c’est bon, parfois très bon.\n\n**L’ironie** dit le contraire de ce qu’on pense : **Bravo, c’est malin !** quand le gâteau est par terre.\n\n**L’euphémisme** adoucit une chose désagréable : **ça laisse à désirer** veut dire c’est mauvais.\n\nComment les reconnaître ? Regardez **les faits** (un éloge après un désastre est ironique), écoutez **le ton** (plat, glacial, trop enthousiaste) et retenez les formules toutes faites. Certaines vont toujours dans le même sens : **c’est du propre !** n’est jamais un compliment, et **on verra** veut souvent dire non.',
    ),
    table: {
      head: [b('He says', 'Il dit'), b('He means', 'Il veut dire')],
      rows: [
        ['Ce n’est pas mal du tout.', 'C’est très bien.'],
        ['Je ne dis pas non.', 'Avec plaisir.'],
        ['Vous n’avez pas tort.', 'Vous avez raison.'],
        ['On verra.', 'C’est sans doute non.'],
        ['Ne vous gênez pas !', 'Vous exagérez, arrêtez.'],
        ['Il ne manquait plus que ça !', 'Encore un ennui !'],
      ],
    },
    examples: [
      { fr: 'Ce n’est pas **donné**.', note: b('Litotes: it is expensive.', 'Litote : c’est cher.') },
      { fr: 'Ah, c’est du **propre** !', note: b('Irony: what a mess, or what shameful behaviour.', 'Ironie : quel désordre, ou quelle conduite honteuse.') },
      { fr: 'Il a **du caractère**.', note: b('Often a euphemism: he is not easy to live with.', 'Souvent un euphémisme : il n’est pas facile à vivre.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'page', prompt: b('Valeria, a pastry cook from Bogotá, starts work at Firmin’s restaurant in Dijon. Complete her diary.', 'Valeria, pâtissière venue de Bogota, débute au restaurant de Firmin, à Dijon. Complétez son journal.'),
      text: 'Lundi. Le chef a goûté ma crème. « Ce n’est pas mauvais », a-t-il dit, et il est parti. J’étais effondrée. « Mais réjouis-toi ! m’a dit Séverine, la serveuse. Dans sa bouche, c’est un ___. »\n\nMardi. J’ai fait tomber douze assiettes. « Ah, c’est du ___ ! » a crié le chef. Il y avait de la crème jusqu’au plafond.\n\nMercredi. Un client a posé les pieds sur une chaise. « Surtout, ne vous ___ pas ! » lui a lancé le chef, glacial. Le client l’a remercié.\n\nJeudi. J’ai proposé de mettre ma tarte au piment à la carte. « On ___ », a répondu le chef. Séverine traduit : c’est non, mais dit ___.\n\nVendredi. J’ai offert un café au chef. « Ce n’est pas de ___ », a-t-il grogné. Il en a bu trois.',
      gaps: [
        { a: 'compliment', o: ['compliment', 'reproche', 'mensonge'], why: b('Séverine tells her to be glad: from this chef, **pas mauvais** is praise.', 'Séverine lui dit de se réjouir : chez ce chef, **pas mauvais** est un éloge.') },
        { a: 'propre', o: ['propre', 'net', 'pur'], why: b('**C’est du propre !** is ironic: nothing is clean at all. One also says **c’est du joli !**', '**C’est du propre !** est ironique : justement, rien n’est propre. On dit aussi **c’est du joli !**') },
        { a: 'gênez', o: ['gênez', 'pressez', 'perdez'], why: b('**Ne vous gênez pas !** seems to give permission. In this tone, it means: how dare you?', '**Ne vous gênez pas !** semble donner une permission. Sur ce ton, cela veut dire : quel sans-gêne !') },
        { a: 'verra', o: ['verra', 'saura', 'croira'], why: b('**On verra** puts the answer off, often for ever.', '**On verra** remet la réponse à plus tard, souvent à jamais.') },
        { a: 'poliment', o: ['poliment', 'franchement', 'brutalement'], why: b('**On verra** avoids the word no: it is a polite refusal, not a frank one.', '**On verra** évite le mot non : c’est un refus poli, et non un refus franc.') },
        { a: 'refus', o: ['refus', 'rejet', 'renoncement'], why: b('**Ce n’est pas de refus**: a set phrase to accept gladly. He drank three.', '**Ce n’est pas de refus** : une formule figée pour accepter volontiers. Il en a bu trois.') },
      ],
      learn: b('In French, **pas mal** is often praise already, and **pas mal du tout** is high praise. Do not take it as a lukewarm not bad.', 'En français, **pas mal** est souvent déjà un éloge, et **pas mal du tout** en est un grand. N’y voyez pas une réponse tiède.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Séverine gives Valeria a small dictionary. What does the chef really mean?', 'Séverine offre à Valeria un petit dictionnaire. Que veut vraiment dire le chef ?'),
      pairs: [
        ['Je ne dis pas non.', 'J’accepte avec plaisir.'],
        ['Vous n’avez pas tort.', 'Vous avez raison.'],
        ['Mmm, c’est original.', 'C’est bizarre.'],
        ['Ce n’est pas donné.', 'C’est cher.'],
        ['Si vous le dites.', 'Je n’en crois rien.'],
        ['Il ne manquait plus que ça !', 'Encore un ennui !'],
        ['Vous m’en direz des nouvelles.', 'Vous allez adorer.'],
      ],
      learn: b('**On verra** promises nothing. To get a real answer, ask for a date: « Quand pourrons-nous en reparler ? »', '**On verra** ne promet rien. Pour obtenir une vraie réponse, demandez une date : « Quand pourrons-nous en reparler ? »'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('The chef speaks to Valeria. Compliment or reproach?', 'Le chef s’adresse à Valeria. Compliment ou reproche ?'), choices: [b('Compliment', 'Compliment'), b('Reproach', 'Reproche')],
      items: [
        { fr: 'Ce n’est pas bête, votre idée.', a: 0, why: b('**Pas bête**: rather clever.', '**Pas bête** : plutôt intelligent.') },
        { fr: 'Bravo, c’est malin ! Il y a du sucre partout.', a: 1, why: b('Praise after an accident is irony: **c’est malin** means how silly.', 'Un éloge après un accident est ironique : **c’est malin** veut dire c’est stupide.') },
        { fr: 'Dites donc, vous ne vous êtes pas foulée !', a: 1, why: b('**Ne pas se fouler** (familiar): to make very little effort.', '**Ne pas se fouler** (familier) : faire très peu d’efforts.') },
        { fr: 'Votre pâte n’a rien à envier à la mienne.', a: 0, why: b('**N’avoir rien à envier à**: to be just as good as.', '**N’avoir rien à envier à** : être aussi bon que.') },
        { fr: 'Il n’y a rien à redire.', a: 0, why: b('**Rien à redire**: nothing to criticise.', '**Rien à redire** : rien à critiquer.') },
        { fr: 'Trois commandes oubliées : vous avez fait fort !', a: 1, why: b('**Faire fort** is ironic here: you have outdone yourself, in the wrong way.', '**Faire fort** est ironique ici : vous vous êtes surpassée, mais en mal.') },
        { fr: 'Cette crème laisse à désirer.', a: 1 },
        { fr: 'Je ne suis pas mécontent de vous.', a: 0 },
        { fr: 'Deux heures pour une tarte ? Ne vous pressez surtout pas !', a: 1 },
        { fr: 'Je n’aurais pas fait mieux.', a: 0 },
        { fr: 'Vous claquez la porte ? Belle façon de dire bonjour !', a: 1, why: b('**Belle façon de** + infinitive, after a rude gesture: the opposite of beautiful.', '**Belle façon de** + infinitif, après un geste impoli : c’est tout le contraire d’un éloge.') },
        { fr: 'Vous n’êtes pas la première venue.', a: 0, why: b('**Le premier venu** is just anybody. Not being la première venue is to be somebody.', '**Le premier venu**, c’est n’importe qui. Ne pas être la première venue, c’est avoir de la valeur.') },
      ],
      learn: b('Praise + a bad fact = irony. **Bravo !** alone is praise. **Bravo, tu as tout cassé !** is anything but.', 'Un éloge + un fait fâcheux = de l’ironie. **Bravo !** seul est un compliment. **Bravo, tu as tout cassé !** n’en est pas un.'),
    },
    {
      kind: 'rank', prompt: b('The chef tastes five desserts by five candidates. Sort his verdicts.', 'Le chef goûte les desserts de cinq candidats. Classez ses verdicts.'),
      ends: [b('The worst dessert', 'Le pire dessert'), b('The best dessert', 'Le meilleur dessert')],
      items: [
        { fr: 'C’est immangeable.', tr: 'It cannot be eaten.' },
        { fr: 'Ça laisse à désirer.', tr: 'It leaves something to be desired.' },
        { fr: 'C’est correct, sans plus.', tr: 'It is all right, no more.' },
        { fr: 'Ce n’est pas mauvais du tout.', tr: 'It is not bad at all.' },
        { fr: 'C’est une pure merveille.', tr: 'It is an absolute marvel.' },
      ],
      why: b('**Laisser à désirer** sounds gentle but announces a poor result. **Sans plus** stops the compliment short.', '**Laisser à désirer** paraît doux, mais annonce un mauvais résultat. **Sans plus** arrête net le compliment.'),
      learn: b('Two tiny endings change everything: pas mauvais **du tout** (stronger praise), correct, **sans plus** (a disappointment).', 'Deux petites fins changent tout : pas mauvais **du tout** (l’éloge grandit), correct, **sans plus** (c’est une déception).'),
    },
    {
      kind: 'talk', who: 'Firmin', prompt: b('Valeria brings her chilli tart to the chef. Answer what he means, not what he says.', 'Valeria apporte sa tarte au piment au chef. Répondez à ce qu’il pense, et non à ce qu’il dit.'),
      scene: b('Saturday, after the last customers have left. Valeria wants her dessert on the menu.', 'Samedi, après le départ des derniers clients. Valeria veut voir son dessert à la carte.'),
      turns: [
        { them: 'Du piment dans une tarte… C’est original.' },
        { say: ['Je sens que vous avez des doutes. Goûtez-en une part.', 'Merci beaucoup ! Je savais bien que vous l’adoreriez.', 'Merci ! Je l’inscris donc à la carte dès ce soir.'], why: b('**Original**, after a silence, means strange. He is not convinced yet.', '**Original**, après un silence, veut dire bizarre. Il n’est pas encore convaincu.') },
        { them: 'Une part ? Je ne dis pas non.' },
        { say: ['Je vous la coupe tout de suite.', 'Dommage, une autre fois peut-être.', 'Pourquoi refusez-vous toujours ?'], why: b('**Je ne dis pas non**: yes, gladly.', '**Je ne dis pas non** : oui, volontiers.') },
        { them: 'Eh bien ! Vous n’avez pas eu la main légère avec le piment.' },
        { say: ['C’est trop fort ? J’en mettrai moitié moins.', 'Merci, j’ai surveillé la dose de très près.', 'C’est trop fade ? J’en mettrai deux fois plus.'], why: b('**Ne pas avoir la main légère**: to put in far too much.', '**Ne pas avoir la main légère** : en avoir mis beaucoup trop.') },
        { them: 'Ce ne serait pas une mauvaise idée.' },
        { say: ['Vous êtes d’accord, alors. J’en refais une demain.', 'Vous trouvez l’idée mauvaise ? Tant pis pour moi.', 'Vous avez raison, oublions cette mauvaise idée.'], why: b('**Pas une mauvaise idée** is a good idea, in his mouth a very good one.', '**Pas une mauvaise idée**, c’est une bonne idée, et même une excellente dans sa bouche.') },
        { them: 'Quant à la mettre à la carte… On verra.' },
        { say: ['J’ai compris : je dois encore vous convaincre.', 'Merci de votre accord, je préviens les clients !', 'Formidable, je commande les piments dès lundi !'], why: b('**On verra** is not a yes: he is still to be convinced.', '**On verra** n’est pas un oui : il reste à convaincre.') },
      ],
      learn: b('Not sure you have understood? Ask with « **Si je comprends bien, vous…** » or « **Dois-je comprendre que… ?** »', 'Un doute sur ce qu’on veut vous dire ? Vérifiez avec « **Si je comprends bien, vous…** » ou « **Dois-je comprendre que… ?** »'),
    },
    {
      kind: 'categorize', prompt: b('Valeria writes down what she hears in the kitchen. Sort her notes.', 'Valeria note ce qu’elle entend en cuisine. Classez ses notes.'),
      buckets: [b('Litotes: less to say more', 'Litote : moins pour dire plus'), b('Irony: the opposite', 'Ironie : le contraire'), b('Euphemism: softer', 'Euphémisme : plus doux')],
      items: [
        { text: 'Il n’est pas bête, ce garçon.', bucket: 0 }, { text: 'Je ne suis pas fâchée de partir.', bucket: 0 }, { text: 'Ce n’est pas la porte à côté.', bucket: 0 },
        { text: 'Bravo, tu as cassé le four !', bucket: 1 }, { text: 'Quel héros ! Il fuit une souris.', bucket: 1 }, { text: 'Charmant accueil : porte fermée !', bucket: 1 },
        { text: 'Son grand-père nous a quittés.', bucket: 2 }, { text: 'Nous devons nous séparer de vous.', bucket: 2 }, { text: 'C’est une dame d’un certain âge.', bucket: 2 },
      ],
      explain: b('Litotes often deny the opposite: **pas la porte à côté** is far away. Irony praises what it condemns. A euphemism hides a painful word: **il nous a quittés** (he died), **nous séparer de vous** (dismiss you).', 'La litote nie souvent le contraire : **pas la porte à côté**, c’est loin. L’ironie loue ce qu’elle condamne. L’euphémisme évite un mot pénible : **il nous a quittés** (il est mort), **nous séparer de vous** (vous licencier).'),
      learn: b('The most famous litotes: « **Va, je ne te hais point** » (Corneille, Le Cid). Chimène is telling Rodrigue that she loves him.', 'La plus célèbre des litotes : « **Va, je ne te hais point** » (Corneille, Le Cid). Chimène dit ainsi à Rodrigue qu’elle l’aime.'),
    },
    {
      kind: 'cloze', look: 'article', prompt: b('Two weeks later, the chef serves the tart at last, and a food critic is in the room. Complete his article. Two words are not needed.', 'Deux semaines plus tard, le chef sert enfin la tarte, et un critique est dans la salle. Complétez son article. Deux mots sont en trop.'),
      text: 'Chez Firmin, à Dijon\n\nOn ne vient pas ici pour la conversation : le patron n’est pas ___, et c’est un euphémisme. Il m’a salué d’un grognement.\n\nOn vient pour la tarte au piment de Valeria, une jeune pâtissière qui n’est pas ___ de talent. Son dessert ne ___ pas de piquant, au propre comme au figuré.\n\nÀ douze euros la part, le prix n’a rien de ___. Pourtant, personne, ce soir-là, ne s’en est ___.\n\nQuant à moi, je ne me suis pas fait ___ pour en reprendre.\n\nSylvain Fauvel',
      bank: ['coûte', 'entendre'],
      gaps: [
        { a: 'bavard', why: b('He grunts instead of speaking: **pas bavard** says it kindly.', 'Il grogne au lieu de parler : **pas bavard** le dit gentiment.') },
        { a: 'dénuée', why: b('**Ne pas être dénué de talent**: to have a lot of it.', '**Ne pas être dénué de talent** : en avoir beaucoup.') },
        { a: 'manque', why: b('**Ne pas manquer de piquant**: to be spicy, or surprising and amusing.', '**Ne pas manquer de piquant** : piquer la langue, ou surprendre et amuser.') },
        { a: 'modique', why: b('**Un prix modique** is low. **N’avoir rien de modique**: to be rather high.', '**Un prix modique** est bas. **N’avoir rien de modique**, c’est être plutôt élevé.') },
        { a: 'plaint', why: b('**Ne pas s’en plaindre**: to be quite happy with it.', '**Ne pas s’en plaindre** : en être plutôt content.') },
        { a: 'prier', why: b('**Ne pas se faire prier**: to accept at once.', '**Ne pas se faire prier** : accepter aussitôt.') },
      ],
      learn: b('**Se faire prier** is to wait until people insist. **Je ne me suis pas fait prier**: I said yes at once.', '**Se faire prier**, c’est attendre qu’on insiste. **Je ne me suis pas fait prier** : j’ai dit oui tout de suite.'),
    },
    {
      kind: 'rewrite', prompt: b('The chef has read the article. Say it his way: with a negation and the word given.', 'Le chef a lu l’article. Parlez comme lui : avec une négation et le mot donné.'),
      rounds: [
        { from: 'Cet article est **bon**. (mauvais)', start: 'Cet article', answers: ['n’est pas mauvais', 'n’est pas mauvais du tout', 'n’est pas si mauvais', 'n’est vraiment pas mauvais'], why: b('Deny the opposite: bon becomes **pas mauvais**.', 'On nie le contraire : bon devient **pas mauvais**.') },
        { from: 'Ce critique **a raison**. (tort)', start: 'Ce critique', answers: ['n’a pas tort'], why: b('**Ne pas avoir tort**: a grudging yes.', '**Ne pas avoir tort** : un oui un peu forcé.') },
        { from: 'Valeria **a beaucoup de courage**. (manque)', start: 'Valeria', answers: ['ne manque pas de courage'], why: b('**Ne pas manquer de** + a noun without an article.', '**Ne pas manquer de** + un nom sans article.') },
        { from: '**J’accepte volontiers** une autre part. (dis)', start: 'Je', answers: ['ne dis pas non à une autre part', 'ne dis pas non'], why: b('**Ne pas dire non à** quelque chose: to accept it gladly.', '**Ne pas dire non à** quelque chose : l’accepter volontiers.') },
      ],
      learn: b('At work, **ce n’est pas évident** politely says that something is difficult, and **je ne suis pas convaincu** that you disagree.', 'Au travail, **ce n’est pas évident** dit poliment que c’est difficile, et **je ne suis pas convaincu** que l’on n’est pas d’accord.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'same', level: 'C1', fr: 'Le lendemain de l’article, la salle est pleine. « **On ne va pas chômer** », soupire le chef.', options: ['Nous aurons beaucoup de travail', 'Nous fermerons de bonne heure', 'Nous perdrons notre emploi', 'Nous pourrons nous reposer'], point: b('Litotes', 'La litote'), why: b('**Ne pas chômer**: to be very busy. The room is full.', '**Ne pas chômer** : avoir beaucoup à faire. La salle est pleine.') },
      { task: 'situation', level: 'C1', fr: 'Un serveur renverse la soupe sur l’article encadré. Le chef choisit l’ironie. Il dit :', options: ['Bravo, quelle adresse !', 'Tu aurais pu faire attention.', 'Va vite chercher une éponge.', 'Ce n’est rien, ça arrive.'], point: b('Irony', 'L’ironie'), why: b('**Quelle adresse !** praises his skill, just when he has none: the opposite of what he thinks.', '**Quelle adresse !** vante son habileté au moment où il en manque : c’est le contraire de ce qu’il pense.') },
      { task: 'gap', level: 'C1', fr: '« Une remise parce que la tarte pique ? Et puis ___ encore ? » répond Séverine à un client.', options: ['quoi', 'que', 'comment', 'lequel'], point: b('Set phrases', 'Les formules toutes faites'), why: b('**Et puis quoi encore ?** is not a real question: it refuses an outrageous request.', '**Et puis quoi encore ?** n’est pas une vraie question : on refuse une demande exagérée.') },
      { task: 'same', level: 'C1', fr: 'Valeria propose un sorbet à la moutarde. « **Je demande à voir** », répond le chef.', options: ['J’ai quelques doutes', 'Je suis déjà conquis', 'Je voudrais une photo', 'Je refuse tout net'], point: b('Tone', 'Le ton'), why: b('**Demander à voir**: to wait for proof before believing. It is neither a yes nor a no.', '**Demander à voir** : attendre une preuve pour y croire. Ce n’est ni un oui ni un non.') },
      { task: 'same', level: 'C1', fr: 'Un apprenti veut savoir comment est le chef. « **Il a du caractère** », dit prudemment Séverine.', options: ['Il n’est pas facile à vivre', 'Il a beaucoup d’humour', 'Il est plutôt timide', 'Il change souvent d’avis'], point: b('Euphemisms', 'L’euphémisme'), why: b('**Prudemment** is the clue: she softens the truth.', '**Prudemment** est l’indice : elle adoucit la vérité.') },
      { task: 'gap', level: 'C1', fr: 'À la nouvelle carte : « Tarte Valeria ». Elle remercie le chef. « Pas la peine d’en faire tout un ___ », grogne-t-il.', options: ['plat', 'repas', 'menu', 'dessert'], point: b('Set phrases', 'Les formules toutes faites'), why: b('**En faire tout un plat**: to make a great fuss. For a chef, it is almost a declaration of friendship.', '**En faire tout un plat** : donner trop d’importance à une chose. Chez ce chef, c’est presque une déclaration d’amitié.') },
    ],
  },
};

export default drill;
