// C1 vocabulary, a workshop: idioms that must not be taken literally.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'au-pied-de-la-lettre',
  memo: {
    title: b('An idiom is one word cut into pieces', 'Une expression, c’est un seul mot en plusieurs morceaux'),
    body: b(
      '**Forget the picture.** Nobody whips a cat: **avoir d’autres chats à fouetter** means to have more important things to do.\n\n**Keep the pieces.** The article, the number and the verb are frozen: **poser un lapin**, **vendre la mèche**, tomber **dans les** pommes.\n\n**Change what is alive.** The verb is conjugated and the possessive follows the person: j’ai mis de l’eau dans **mon** vin, elle a donné **sa** langue au chat.\n\n**Mind the register.** Most idioms suit a conversation. In a formal letter, use the plain word: s’évanouir, révéler, mentir.',
      '**Oubliez l’image.** Personne ne fouette de chat : **avoir d’autres chats à fouetter**, c’est avoir des choses plus importantes à faire.\n\n**Gardez les morceaux.** L’article, le nombre et le verbe sont figés : **poser un lapin**, **vendre la mèche**, tomber **dans les** pommes.\n\n**Changez ce qui vit.** Le verbe se conjugue et le possessif suit la personne : j’ai mis de l’eau dans **mon** vin, elle a donné **sa** langue au chat.\n\n**Surveillez le registre.** La plupart de ces expressions conviennent à la conversation. Dans un courrier officiel, préférez le mot simple : s’évanouir, révéler, mentir.',
    ),
    table: {
      head: [b('You hear', 'Vous entendez'), b('You understand', 'Vous comprenez')],
      rows: [
        ['mettre les points sur les i', b('to spell things out', 's’expliquer sans laisser le moindre doute')],
        ['tourner autour du pot', b('to beat about the bush', 'ne pas oser dire les choses')],
        ['mettre les pieds dans le plat', b('to put your foot in it', 'aborder un sujet gênant sans le moindre tact')],
        ['mettre la puce à l’oreille', b('to make someone suspicious', 'éveiller les soupçons')],
        ['couper la poire en deux', b('to split the difference', 'faire chacun la moitié du chemin')],
        ['mettre de l’eau dans son vin', b('to tone down your demands', 'devenir moins exigeant')],
        ['avoir du pain sur la planche', b('to have a lot to do', 'avoir beaucoup de travail')],
      ],
    },
    examples: [
      { fr: 'Il prend tout **au pied de la lettre**.', note: b('Literally. The figurative meaning is le sens figuré.', 'Mot pour mot, au sens propre et non au sens figuré.') },
      { fr: 'Je **donne ma langue au chat**.', note: b('I give up guessing: tell me the answer.', 'Je renonce à deviner : dites-moi la réponse.') },
      { fr: 'Il **n’y avait pas un chat**.', note: b('There was nobody at all.', 'Il n’y avait personne.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'sms', prompt: b('Vanessa tells a friend about her evening in Dijon. Choose the word that completes each idiom.', 'Vanessa raconte sa soirée dijonnaise à une amie. Choisissez le mot qui complète chaque expression.'),
      text: 'Alors, ton rendez-vous avec Fabrice ?\n\nIl m’a posé un ___ ! J’ai attendu une heure devant la cathédrale.\n\nIl a une excuse, au moins ?\n\nIl dit qu’il est tombé dans les ___ en descendant du bus.\n\nTu y crois, toi ?\n\nPas une seconde, c’est tiré par les ___. D’ailleurs, ce matin, sa sœur a vendu la ___ sans le vouloir : il était au match de handball.\n\nIl t’a bien roulée dans la ___ ! Tu vas lui répondre ?\n\nNon. Je déménage samedi : j’ai d’autres ___ à fouetter.',
      gaps: [
        { a: 'lapin', o: ['lapin', 'poisson', 'canard'], why: b('**Poser un lapin à quelqu’un**: to stand someone up.', '**Poser un lapin à quelqu’un** : ne pas venir au rendez-vous, sans prévenir.') },
        { a: 'pommes', o: ['pommes', 'cerises', 'choux'], why: b('**Tomber dans les pommes**: to faint. Neutral word: s’évanouir.', '**Tomber dans les pommes** : s’évanouir, perdre connaissance.') },
        { a: 'cheveux', o: ['cheveux', 'oreilles', 'pieds'], why: b('**Tiré par les cheveux**: far-fetched, hard to believe.', '**Tiré par les cheveux** : peu logique, difficile à croire.') },
        { a: 'mèche', o: ['mèche', 'laine', 'corde'], why: b('**Vendre la mèche**: to give a secret away, often without wanting to.', '**Vendre la mèche** : révéler un secret, souvent sans le vouloir.') },
        { a: 'farine', o: ['farine', 'poussière', 'moutarde'], why: b('**Rouler quelqu’un dans la farine**: to fool someone.', '**Rouler quelqu’un dans la farine** : le tromper en lui racontant une histoire.') },
        { a: 'chats', o: ['chats', 'lièvres', 'ânes'], why: b('**Avoir d’autres chats à fouetter**: to have more important things to do.', '**Avoir d’autres chats à fouetter** : avoir des choses plus importantes à faire.') },
      ],
      learn: b('Learn the verb with the picture, never the noun alone: **poser** un lapin, **vendre** la mèche, **tomber dans** les pommes.', 'Apprenez le verbe avec l’image, jamais le nom tout seul : **poser** un lapin, **vendre** la mèche, **tomber dans** les pommes.'),
    },
    {
      kind: 'categorize', prompt: b('What is this person doing?', 'Que fait cette personne ?'),
      buckets: [b('Lying or hiding', 'Elle ment ou elle cache'), b('Speaking frankly', 'Elle parle franchement'), b('Drowning in work', 'Elle a trop à faire')],
      items: [
        { text: 'raconter des salades', bucket: 0 }, { text: 'mener quelqu’un en bateau', bucket: 0 }, { text: 'cacher son jeu', bucket: 0 }, { text: 'mentir comme un arracheur de dents', bucket: 0 },
        { text: 'mettre les points sur les i', bucket: 1 }, { text: 'appeler un chat un chat', bucket: 1 }, { text: 'ne pas mâcher ses mots', bucket: 1 }, { text: 'ne pas y aller par quatre chemins', bucket: 1 },
        { text: 'avoir du pain sur la planche', bucket: 2 }, { text: 'être au four et au moulin', bucket: 2 }, { text: 'être sous l’eau', bucket: 2 }, { text: 'ne plus savoir où donner de la tête', bucket: 2 },
      ],
      explain: b('Salads, boats and hidden cards: something is being hidden. Dots on the i and straight roads: nothing is. **Être au four et au moulin** is to be in two places at once.', 'Des salades, un bateau, un jeu qu’on cache : on vous trompe. Des points sur les i, un chemin direct : on vous dit tout. **Être au four et au moulin**, c’est être à deux endroits à la fois.'),
      learn: b('**Appeler un chat un chat**: English calls a spade a spade. Same idea, other picture: look for the idea, do not translate the words.', '**Appeler un chat un chat** : l’anglais, lui, parle d’une bêche. La même idée change d’image d’une langue à l’autre : ne traduisez pas les mots.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Is it a picture, or did it really happen?', 'Est-ce une image, ou est-ce vraiment arrivé ?'), choices: [b('Literal', 'Sens propre'), b('Figurative', 'Sens figuré')],
      items: [
        { fr: 'Son téléphone est tombé à l’eau.', a: 0 },
        { fr: 'Leur projet de voyage est tombé à l’eau.', a: 1, why: b('A plan that **tombe à l’eau** fails, or never happens.', 'Un projet qui **tombe à l’eau** échoue ou ne se fait pas.') },
        { fr: 'J’ai un chat dans la gorge : impossible de chanter.', a: 1, why: b('**Un chat dans la gorge**: English has a frog in the throat.', '**Un chat dans la gorge** : une gêne qui rend la voix rauque.') },
        { fr: 'Elle a coupé la poire en deux pour le goûter des enfants.', a: 0 },
        { fr: 'Il voulait 500 euros, j’en offrais 300 : on a coupé la poire en deux.', a: 1, why: b('They met halfway: 400 euros.', 'Chacun a fait la moitié du chemin : 400 euros.') },
        { fr: 'Avec son nouveau chef, elle marche sur des œufs.', a: 1, why: b('**Marcher sur des œufs**: to tread very carefully.', '**Marcher sur des œufs** : agir avec une extrême prudence.') },
        { fr: 'Attention, tu as failli marcher sur les œufs de la cane !', a: 0 },
        { fr: 'Le vase déborde : enlève un peu d’eau.', a: 0 },
        { fr: 'Encore en retard ? C’est la goutte d’eau qui fait déborder le vase.', a: 1, why: b('The small thing too many: the last straw.', 'Le petit détail de trop, après beaucoup d’autres.') },
        { fr: 'Tu as versé trop d’eau dans ce vin : il n’a plus de goût.', a: 0 },
        { fr: 'Après deux heures de dispute, chacun a mis de l’eau dans son vin.', a: 1, why: b('**Mettre de l’eau dans son vin**: to become more moderate.', '**Mettre de l’eau dans son vin** : devenir plus modéré, moins exigeant.') },
      ],
      learn: b('An idiom is frozen. Change one small word and the picture becomes real: **tomber dans les pommes** is to faint, tomber **sur** des pommes hurts.', 'Une expression est figée. Changez un petit mot et l’image redevient réelle : **tomber dans les pommes**, c’est s’évanouir, tomber **sur** des pommes fait mal.'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('Viktor loves idioms, but he mixes up the pictures. Find and correct his seven mistakes.', 'Viktor adore les expressions, mais il mélange les images. Trouvez et corrigez ses sept erreurs.'),
      text: 'Objet : merci pour dimanche !\n\nChère Florence,\n\nMerci pour ce déjeuner en famille. Il pleuvait des [[ficelles]], mais je m’étais mis sur mon [[quarante-et-un]] et je n’ai rien regretté.\n\nJ’ai adoré bavarder avec ton père : nous passions du coq à [[la poule]], du football à l’opéra. En revanche, j’ai mis les pieds dans [[l’assiette]] quand j’ai demandé son âge à ta tante.\n\nTon frère prépare une surprise, je crois. J’ai essayé de lui tirer les [[mots]] du nez, sans succès. Je donne donc ma langue [[au chien]].\n\nPour finir, pardon d’avoir filé [[à la française]] : mon train partait à 17 heures et je n’ai pu saluer personne.\n\nÀ bientôt,\nViktor',
      errors: [
        { o: ['cordes', 'câbles', 'fils'], why: b('**Il pleut des cordes**: it is pouring.', '**Il pleut des cordes** : il pleut très fort.') },
        { o: ['trente-et-un', 'vingt-et-un', 'soixante-et-un'], why: b('**Se mettre sur son trente-et-un**: to wear your best clothes.', '**Se mettre sur son trente-et-un** : porter ses plus beaux vêtements.') },
        { o: ['l’âne', 'l’oie', 'la vache'], why: b('**Passer du coq à l’âne**: to jump from one subject to another.', '**Passer du coq à l’âne** : changer brusquement de sujet.') },
        { o: ['le plat', 'la soupe', 'le bol'], why: b('**Mettre les pieds dans le plat**: to bring up an awkward subject clumsily.', '**Mettre les pieds dans le plat** : aborder avec maladresse un sujet délicat.') },
        { o: ['vers', 'fils', 'poils'], why: b('**Tirer les vers du nez à quelqu’un**: to worm a secret out of someone.', '**Tirer les vers du nez à quelqu’un** : le faire parler par des questions habiles.') },
        { o: ['au chat', 'au loup', 'à l’oiseau'], why: b('**Donner sa langue au chat**: to give up guessing.', '**Donner sa langue au chat** : renoncer à deviner.') },
        { o: ['à l’anglaise', 'à la suisse', 'à l’italienne'], why: b('**Filer à l’anglaise**: to leave without saying goodbye.', '**Filer à l’anglaise** : partir discrètement, sans dire au revoir.') },
      ],
      learn: b('Leaving without a word is **filer à l’anglaise** in French, and to take French leave in English. Each side blames the other.', 'Partir sans un mot, c’est **filer à l’anglaise**. Les Anglais, eux, disent « partir à la française ». Chacun accuse son voisin.'),
    },
    {
      kind: 'rank', prompt: b('Five people talk about the bike they own. Who paid the least?', 'Cinq personnes parlent de leur vélo. Laquelle a payé le moins ?'),
      ends: [b('The cheapest', 'Le moins cher'), b('The most expensive', 'Le plus cher')],
      items: [
        { fr: 'Je l’ai eu à l’œil.', tr: 'I got it for free.' },
        { fr: 'Je l’ai eu pour une bouchée de pain.', tr: 'I got it for next to nothing.' },
        { fr: 'Je l’ai payé un prix raisonnable.', tr: 'I paid a reasonable price.' },
        { fr: 'Il m’a coûté assez cher.', tr: 'It was rather expensive.' },
        { fr: 'Il m’a coûté les yeux de la tête.', tr: 'It cost me an arm and a leg.' },
      ],
      why: b('**À l’œil**: for free, a familiar expression. **Pour une bouchée de pain**: very cheap. **Les yeux de la tête**: a fortune.', '**À l’œil** : gratuitement, en langue familière. **Pour une bouchée de pain** : presque pour rien. **Les yeux de la tête** : une fortune.'),
      learn: b('Three ways to say too expensive: **c’est cher** (neutral), **ça coûte les yeux de la tête** (everyday), **c’est hors de prix** (strong, but suits any register).', 'Trois façons de dire trop cher : **c’est cher** (neutre), **ça coûte les yeux de la tête** (imagé), **c’est hors de prix** (fort, mais possible partout).'),
    },
    {
      kind: 'talk', who: 'Sandrine', prompt: b('Your colleague speaks only in pictures. Show that you have understood.', 'Votre collègue ne parle qu’en images. Montrez que vous l’avez comprise.'),
      scene: b('A Monday morning at the office, in Dijon. Do not take her words literally.', 'Un lundi matin au bureau, à Dijon. Ne prenez pas ses mots au pied de la lettre.'),
      turns: [
        { them: 'Tu as cinq minutes ? Je ne vais pas y aller par quatre chemins.' },
        { say: ['Vas-y, parle franchement.', 'Tu pars déjà ? Prends un plan.', 'Rien ne presse, dis-le-moi demain.'], why: b('**Ne pas y aller par quatre chemins**: to get straight to the point.', '**Ne pas y aller par quatre chemins** : dire les choses directement.') },
        { them: 'Fabien a encore perdu le dossier. La moutarde me monte au nez !' },
        { say: ['Garde ton calme, on va le retrouver.', 'C’est normal, à Dijon, elle est très forte.', 'Tant mieux, je suis content pour toi.'], why: b('**La moutarde me monte au nez**: I am losing my temper.', '**La moutarde me monte au nez** : je commence à me mettre en colère.') },
        { them: 'Tu m’aides à tout refaire ? On a du pain sur la planche.' },
        { say: ['Bien sûr, partageons-nous le travail.', 'Non merci, j’ai déjà pris mon petit déjeuner.', 'Quelle chance, on finira tôt !'], why: b('**Avoir du pain sur la planche**: to have a lot of work ahead.', '**Avoir du pain sur la planche** : avoir beaucoup de travail devant soi.') },
        { them: 'Merci ! Au fait, le pot de Simon est une surprise : motus et bouche cousue.' },
        { say: ['Promis, je ne lui dirai rien.', 'Promis, je ne mangerai rien.', 'Promis, je le préviens ce soir.'], why: b('**Motus et bouche cousue**: not a word to anyone.', '**Motus et bouche cousue** : n’en parlez à personne.') },
        { them: 'Trop tard, peut-être : il me regarde bizarrement depuis hier.' },
        { say: ['Un détail a dû lui mettre la puce à l’oreille.', 'Un détail a dû lui mettre la mouche à l’oreille.', 'Un détail a dû lui mettre la puce dans l’œil.'], why: b('**Mettre la puce à l’oreille**: to make someone suspect something.', '**Mettre la puce à l’oreille à quelqu’un** : éveiller ses soupçons.') },
      ],
      learn: b('At the office, **un pot** is a drink with colleagues: un pot de départ. The same word hides in **tourner autour du pot** and **avoir du pot** (to be lucky).', 'Au bureau, **un pot** est un verre pris entre collègues : un pot de départ. Le même mot se cache dans **tourner autour du pot** et **avoir du pot** (de la chance).'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('A little tour of the French-speaking world. Match each local idiom with its meaning.', 'Petit tour de la francophonie. Associez chaque expression locale à son sens.'),
      pairs: [
        ['attacher sa tuque (Québec)', 'se préparer à un moment agité'],
        ['cogner des clous (Québec)', 'somnoler assis, la tête qui tombe'],
        ['se tirer une bûche (Québec)', 'prendre un siège et se joindre au groupe'],
        ['avoir un œuf à peler avec quelqu’un (Belgique)', 'avoir un désaccord à régler'],
        ['être déçu en bien (Suisse)', 'trouver mieux que ce qu’on attendait'],
        ['avoir meilleur temps de partir (Suisse)', 'avoir intérêt à partir'],
      ],
      learn: b('**Une tuque** is a woollen hat in Québec, **un bonnet** in France. **Attache ta tuque !** means: hold on tight, it is going to move.', 'Au Québec, **une tuque** est un bonnet de laine. **Attache ta tuque !** veut dire : prépare-toi, ça va secouer.'),
    },
    {
      kind: 'rewrite', prompt: b('Your turn: replace the words in bold with the idiom. One of its words is given.', 'À vous : remplacez les mots en gras par l’expression. Un de ses mots est donné.'),
      rounds: [
        { from: 'Elle **s’est évanouie**. (pommes)', start: 'Elle', answers: ['est tombée dans les pommes'], why: b('**Tomber dans les pommes**, with être and the agreement: elle est tombé**e**.', '**Tomber dans les pommes**, avec être et l’accord : elle est tombé**e**.') },
        { from: 'Fabrice **n’est pas venu au rendez-vous**. (lapin)', start: 'Fabrice m’a', answers: ['posé un lapin'], why: b('**Poser** un lapin **à** quelqu’un: il **m’**a posé un lapin.', '**Poser** un lapin **à** quelqu’un : il **m’**a posé un lapin.') },
        { from: 'Nous avons **trouvé un compromis**. (poire)', start: 'Nous avons', answers: ['coupé la poire en deux'], why: b('**Couper la poire en deux**: each gives up a half.', '**Couper la poire en deux** : chacun renonce à une moitié.') },
        { from: 'Sa sœur a **révélé le secret**. (mèche)', start: 'Sa sœur a', answers: ['vendu la mèche'], why: b('**Vendre la mèche**, always in the singular.', '**Vendre la mèche**, toujours au singulier.') },
      ],
      learn: b('What belongs to a person changes with the person: je donne **ma** langue au chat, ils ont mis de l’eau dans **leur** vin.', 'Ce qui appartient à quelqu’un change avec la personne : je donne **ma** langue au chat, ils ont mis de l’eau dans **leur** vin.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'same', level: 'C1', fr: 'Cessez de **chercher midi à quatorze heures** : la réponse est toute simple.', options: ['compliquer les choses', 'regarder l’heure', 'perdre patience', 'arriver en retard'], point: b('Idioms in context', 'Les expressions en contexte'), why: b('The answer is simple: **chercher midi à quatorze heures** is to look for difficulties where there are none.', 'La réponse est simple : **chercher midi à quatorze heures**, c’est voir des difficultés où il n’y en a pas.') },
      { task: 'gap', level: 'C1', fr: 'Accueillir les clients et préparer les colis en même temps ? On ne peut pas être au four et au ___ !', options: ['moulin', 'fourneau', 'jardin', 'magasin'], point: b('The words of an idiom', 'Les mots d’une expression'), why: b('**Être au four et au moulin**: to be in two places at once.', '**Être au four et au moulin** : être à deux endroits à la fois.') },
      { task: 'same', level: 'C1', fr: 'Il plaisante : ne **le prenez pas au pied de la lettre**.', options: ['le comprenez pas littéralement', 'lui répondez pas par écrit', 'le répétez pas à tout le monde', 'le dites pas à voix haute'], point: b('Literal and figurative', 'Sens propre et sens figuré'), why: b('**Au pied de la lettre**: literally, word for word.', '**Au pied de la lettre** : mot pour mot, au sens propre.') },
      { task: 'situation', level: 'C1', fr: 'Depuis dix minutes, un ami hésite à vous avouer quelque chose. Vous lui dites :', options: ['Arrête de tourner autour du pot.', 'Arrête de tomber dans les pommes.', 'Arrête de couper la poire en deux.', 'Arrête de mettre les points sur les i.'], point: b('The right idiom at the right time', 'La bonne expression au bon moment'), why: b('He dares not say it: he **tourne autour du pot**.', 'Il n’ose pas le dire : il **tourne autour du pot**.') },
      { task: 'gap', level: 'C1', fr: 'Pour signer l’accord, les deux camps ont dû ___ de l’eau dans leur vin.', options: ['mettre', 'jeter', 'poser', 'glisser'], point: b('The verb of an idiom', 'Le verbe d’une expression'), why: b('The verb is frozen: **mettre** de l’eau dans son vin.', 'Le verbe est figé : **mettre** de l’eau dans son vin.') },
      { task: 'same', level: 'C1', fr: 'Pour dix minutes de retard, elle **en a fait tout un fromage**.', options: ['a exagéré l’importance de l’affaire', 'a pardonné sans discuter', 'a offert le repas à tout le monde', 'a caché sa colère'], point: b('Idioms in context', 'Les expressions en contexte'), why: b('**En faire tout un fromage**: to make a mountain out of a molehill.', '**En faire tout un fromage** : donner beaucoup trop d’importance à un détail.') },
    ],
  },
};

export default drill;
