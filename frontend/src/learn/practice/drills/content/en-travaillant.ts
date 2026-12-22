// B1 grammar, a workshop: the gérondif (en + -ant).
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'en-travaillant',
  memo: {
    title: b('En + -ant: two actions, one person', 'En + -ant : deux actions, une seule personne'),
    body: b(
      'The **gérondif** adds a second action to the main verb. The **same person** does both.\n\nHow to build it: **en** + the nous form of the present, with **-ant** instead of -ons. Nous faisons → en fais**ant**. Three exceptions: être → en **étant**, avoir → en **ayant**, savoir → en **sachant**. It never agrees.\n\nPronouns and **ne** go between en and the verb: en **se** levant, en **ne** disant rien.\n\n**Tout en** stresses that the two actions go on together, often with surprise.\n\nAfter sans, pour, avant de: the infinitive. Sans **parler**.',
      'Le **gérondif** ajoute une seconde action au verbe principal. La **même personne** fait les deux.\n\nSa formation : **en** + la forme nous du présent, avec **-ant** à la place de -ons. Nous faisons → en fais**ant**. Trois exceptions : être → en **étant**, avoir → en **ayant**, savoir → en **sachant**. Il est invariable.\n\nLes pronoms et **ne** se placent entre en et le verbe : en **se** levant, en **ne** disant rien.\n\n**Tout en** insiste : les deux actions durent ensemble, souvent de façon étonnante.\n\nAprès sans, pour, avant de : l’infinitif. Sans **parler**.',
    ),
    table: {
      head: [b('It can say…', 'Il peut dire…'), 'Question', b('Example', 'Exemple')],
      rows: [
        [b('the way', 'la manière'), 'Comment ?', 'Il a appris en **regardant** des films.'],
        [b('the moment', 'le moment'), 'Quand ?', 'Elle chante en **cuisinant**.'],
        [b('the condition', 'la condition'), 'À quelle condition ?', 'En **partant** maintenant, tu seras à l’heure.'],
      ],
    },
    examples: [
      { fr: 'En **rentrant**, j’ai croisé Rita.', note: b('I was coming home, and I met her: one subject, je.', 'Je rentrais et je l’ai croisée : un seul sujet, je.') },
      { fr: 'Quand je suis rentré, il pleuvait.', note: b('Two subjects, je and il: no gérondif.', 'Deux sujets, je et il : pas de gérondif.') },
      { fr: 'Il répond au téléphone **tout en** conduisant !', note: b('Both at once, and it is surprising.', 'Les deux à la fois, et c’est étonnant.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('On her radio show in Strasbourg, Rosa collects good ideas. How did they do it? Match the two halves.', 'Dans son émission de radio, à Strasbourg, Rosa collectionne les bonnes idées. Comment ont-ils fait ? Associez les deux moitiés.'),
      pairs: [
        ['Elle a amélioré son accent', 'en répétant à voix haute.'],
        ['Ils ont payé leur mariage', 'en vendant leur voiture.'],
        ['Il a perdu trois kilos', 'en mangeant moins de sucre.'],
        ['Nous avons évité les bouchons', 'en prenant le tram.'],
        ['On ouvre cette boîte', 'en tirant sur l’anneau.'],
        ['Tu gagneras de la place', 'en pliant la table.'],
      ],
      learn: b('English says « by listening », French says **en écoutant**, never « par écoutant »: Elle a progressé **en écoutant** la radio.', 'Pour dire la manière avec un verbe, on emploie **en**, jamais « par » : Elle a progressé **en écoutant** la radio.'),
    },
    {
      kind: 'table', prompt: b('Find the form. Start from nous, except for the last three verbs.', 'Trouvez la forme. Partez de nous, sauf pour les trois derniers verbes.'),
      cols: ['Infinitif', b('Present', 'Présent'), b('En + …', 'En + …')],
      rows: [
        ['finir', 'nous finissons', { a: ['en finissant', 'finissant'] }],
        ['manger', 'nous mangeons', { a: ['en mangeant', 'mangeant'] }],
        ['boire', 'nous buvons', { a: ['en buvant', 'buvant'] }],
        ['prendre', 'nous prenons', { a: ['en prenant', 'prenant'] }],
        ['être', 'nous sommes', { a: ['en étant', 'étant'] }],
        ['avoir', 'nous avons', { a: ['en ayant', 'ayant'] }],
        ['savoir', 'nous savons', { a: ['en sachant', 'sachant'] }],
      ],
      why: b('Take away **-ons**, add **-ant**. Only être, avoir and savoir are irregular.', 'Enlevez **-ons**, ajoutez **-ant**. Seuls être, avoir et savoir sont irréguliers.'),
      learn: b('Do not start from the infinitive: boire gives nous **buv**ons, so en **buv**ant. « Boivant » does not exist.', 'Ne partez pas de l’infinitif : boire donne nous **buv**ons, donc en **buv**ant. « Boivant » n’existe pas.'),
    },
    {
      kind: 'categorize', prompt: b('Can you join the two actions with a gérondif?', 'Peut-on réunir les deux actions avec un gérondif ?'),
      buckets: [b('Yes: one subject', 'Oui : un seul sujet'), b('No: two subjects', 'Non : deux sujets')],
      items: [
        { text: 'Je cuisine et je chante.', bucket: 0 }, { text: 'Je cuisine et mon fils chante.', bucket: 1 },
        { text: 'Elle marche et elle téléphone.', bucket: 0 }, { text: 'Elle conduit et il dort.', bucket: 1 },
        { text: 'Tu lis et tu prends des notes.', bucket: 0 }, { text: 'Il pleut et nous marchons.', bucket: 1 },
        { text: 'Ils mangent et ils discutent.', bucket: 0 }, { text: 'Le téléphone sonne et je dors.', bucket: 1 },
      ],
      explain: b('Je chante **en cuisinant**: one person does both. With two subjects, the gérondif would give both actions to the same person.', 'Je chante **en cuisinant** : une seule personne fait les deux. Avec deux sujets, le gérondif donnerait les deux actions à la même personne.'),
      learn: b('Two people, two actions? Use **pendant que**: Je cuisine **pendant que** mon fils chante.', 'Deux personnes, deux actions ? Employez **pendant que** : Je cuisine **pendant que** mon fils chante.'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('Is the sentence right?', 'La phrase est-elle correcte ?'), choices: [b('Right', 'Correcte'), b('Wrong', 'Incorrecte')],
      items: [
        { fr: 'En sortant du bureau, j’ai vu un renard.', a: 0, why: b('One subject: je went out, je saw.', 'Un seul sujet : je suis sorti, j’ai vu.') },
        { fr: 'En sortant du bureau, il pleuvait.', a: 1, why: b('Two subjects: **Quand je suis sorti** du bureau, il pleuvait.', 'Deux sujets : **Quand je suis sorti** du bureau, il pleuvait.') },
        { fr: 'Elle travaille en écoutant de la musique.', a: 0 },
        { fr: 'Il est tombé en courir.', a: 1, why: b('En + -ant: **en courant**.', 'En + -ant : **en courant**.') },
        { fr: 'En savant la vérité, il s’est tu.', a: 1, why: b('Savoir is irregular: **en sachant**.', 'Savoir est irrégulier : **en sachant**.') },
        { fr: 'En faisant du sport, tu dormiras mieux.', a: 0, why: b('A condition: if you do sport.', 'Une condition : si tu fais du sport.') },
        { fr: 'En mangent, il regarde la télé.', a: 1, why: b('Nous mangeons → en **mangeant**.', 'Nous mangeons → en **mangeant**.') },
        { fr: 'Ils ont ri en se voyant.', a: 0, why: b('The pronoun stands between en and the verb.', 'Le pronom se place entre en et le verbe.') },
        { fr: 'Elle est partie sans disant au revoir.', a: 1, why: b('After sans, the infinitive: sans **dire** au revoir.', 'Après sans, l’infinitif : sans **dire** au revoir.') },
        { fr: 'On apprend beaucoup en voyageant.', a: 0 },
        { fr: 'Nous parlons en marchons.', a: 1, why: b('Marchons → en **marchant**.', 'Marchons → en **marchant**.') },
      ],
      learn: b('« En arrivant, mon train était parti » says that the train was arriving! Say: **Quand je suis arrivé**, mon train était parti.', 'Dans « En arrivant, mon train était parti », c’est le train qui arrive ! Dites : **Quand je suis arrivé**, mon train était parti.'),
    },
    {
      kind: 'cloze', look: 'article', prompt: b('The listeners send in their tips. Complete the page of the show.', 'Les auditeurs envoient leurs astuces. Complétez la page de l’émission.'),
      text: 'Les astuces de nos auditeurs\n\nHélène, 34 ans : « J’ai fait des économies ___ toutes mes dépenses dans un carnet. »\n\nHassan, 52 ans : « Je prépare le repas du lendemain ___ la radio. »\n\nGwen, 27 ans : « ___ dix minutes plus tôt, je trouve toujours une place assise dans le tram. »\n\nRodrigue, 41 ans : « J’ai arrêté de fumer sans ___ un gramme. Mon secret : je mâche du gingembre. »\n\nGilles, 70 ans : « Je me suis fait des amis ___ du piano à la gare. Pourtant, je joue très mal. »\n\nRosa : « Merci à tous ! Je vous ai lus ___ mon café. Il est froid maintenant, et c’est votre faute. »',
      gaps: [
        { a: 'en notant', o: ['en notant', 'en noter', 'par noter'], why: b('How? **En** + -ant gives the way she did it.', 'Comment ? **En** + -ant donne la manière.') },
        { a: 'en écoutant', o: ['en écoutant', 'en écouter', 'en écoutent'], why: b('When? At the same time: nous écoutons → en écout**ant**.', 'Quand ? En même temps : nous écoutons → en écout**ant**.') },
        { a: 'En partant', o: ['En partant', 'Partir', 'Pour partir'], why: b('A condition: if I leave ten minutes earlier, I find a seat.', 'Une condition : si je pars dix minutes plus tôt, je trouve une place.') },
        { a: 'prendre', o: ['prendre', 'prenant', 'en prenant'], why: b('**Sans** + infinitive: sans prendre un gramme.', '**Sans** + infinitif : sans prendre un gramme.') },
        { a: 'en jouant', o: ['en jouant', 'en jouer', 'jouer'], why: b('How did he make friends? **En jouant** du piano.', 'Comment s’est-il fait des amis ? **En jouant** du piano.') },
        { a: 'en buvant', o: ['en buvant', 'en boivant', 'en boire'], why: b('Nous **buv**ons → en **buv**ant.', 'Nous **buv**ons → en **buv**ant.') },
      ],
      learn: b('**En** is the only preposition followed by -ant. After all the others, use the infinitive: sans **prendre**, pour **réussir**, avant de **partir**.', '**En** est la seule préposition suivie de -ant. Après les autres, mettez l’infinitif : sans **prendre**, pour **réussir**, avant de **partir**.'),
    },
    {
      kind: 'place', prompt: b('Rosa reads the last messages on air. Each one has lost a small word: put it in its place.', 'Rosa lit les derniers messages à l’antenne. Chacun a perdu un petit mot : mettez-le à sa place.'),
      rounds: [
        { words: ['Il', 's’est', 'coupé', 'en', 'rasant'], tiles: [{ w: 'se', at: 4 }], full: 'Il s’est coupé en se rasant.', why: b('Se raser: the pronoun stands between **en** and the verb.', 'Se raser : le pronom se place entre **en** et le verbe.') },
        { words: ['On', 'apprend', 'un métier', 'en', 'pratiquant'], tiles: [{ w: 'le', at: 4 }], full: 'On apprend un métier en le pratiquant.', why: b('**Le** stands for un métier: en **le** pratiquant.', '**Le** remplace un métier : en **le** pratiquant.') },
        { words: ['En', 'pensant,', 'elle', 'rit', 'encore'], tiles: [{ w: 'y', at: 1 }], full: 'En y pensant, elle rit encore.', why: b('Penser **à** quelque chose: en **y** pensant.', 'Penser **à** quelque chose : en **y** pensant.') },
        { words: ['Vous', 'gagnerez', 'du temps', 'en', 'répondant', 'pas', 'à tous les messages'], tiles: [{ w: 'ne', at: 4 }], full: 'Vous gagnerez du temps en ne répondant pas à tous les messages.', why: b('**Ne** and **pas** surround the verb, as usual: en **ne** répondant **pas**.', '**Ne** et **pas** encadrent le verbe, comme d’habitude : en **ne** répondant **pas**.') },
        { words: ['Il', 'a dit', 'oui', 'en', 'pensant', 'non'], tiles: [{ w: 'tout', at: 3 }], full: 'Il a dit oui tout en pensant non.', why: b('**Tout** stands before en: he said one thing and thought another.', '**Tout** se place devant en : il disait une chose et en pensait une autre.') },
      ],
      learn: b('With a reflexive verb, the pronoun changes with the subject: **je** me coupe en **me** rasant, **tu** te coupes en **te** rasant.', 'Avec un verbe pronominal, le pronom change avec le sujet : **je** me coupe en **me** rasant, **tu** te coupes en **te** rasant.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it with a gérondif.', 'Dites-le avec un gérondif.'),
      rounds: [
        { from: 'Il s’est fait mal au dos : il **a porté** un piano.', start: 'Il s’est fait mal au dos en', answers: ['portant un piano'], why: b('Nous portons → en **portant**.', 'Nous portons → en **portant**.') },
        { from: '**Quand elle a ouvert** la lettre, elle a crié de joie.', start: 'Elle a crié de joie en', answers: ['ouvrant la lettre'], why: b('Nous ouvrons → en **ouvrant**. The same person opens and shouts.', 'Nous ouvrons → en **ouvrant**. La même personne ouvre et crie.') },
        { from: '**Si tu prends** le tram, tu arriveras à l’heure.', start: 'En', answers: ['prenant le tram, tu arriveras à l’heure'], why: b('A condition: si tu prends → en **prenant**.', 'Une condition : si tu prends → en **prenant**.') },
        { from: 'Elle conduit, et en même temps, elle **se maquille** !', start: 'Elle conduit tout en', answers: ['se maquillant'], why: b('**Tout en** underlines the surprise. The pronoun stays before the verb.', '**Tout en** souligne l’étonnement. Le pronom reste devant le verbe.') },
      ],
      learn: b('The gérondif has no tense of its own: il chante, il chantait, il chantera **en travaillant**. The other verb gives the time.', 'Le gérondif n’a pas de temps à lui : il chante, il chantait, il chantera **en travaillant**. C’est l’autre verbe qui donne l’époque.'),
    },
    {
      kind: 'talk', who: 'Rosa', prompt: b('You call the show, and you are on air. Answer Rosa.', 'Vous appelez l’émission et vous passez à l’antenne. Répondez à Rosa.'),
      scene: b('Tonight’s question: how do you learn a language as an adult?', 'La question de ce soir : comment apprend-on une langue à l’âge adulte ?'),
      turns: [
        { them: 'Bonsoir, on vous écoute ! Comment avez-vous appris le français ?' },
        { say: ['En parlant avec mes voisins, tous les soirs.', 'Par parler avec mes voisins, tous les soirs.', 'En parle avec mes voisins, tous les soirs.'], why: b('How? **En** + -ant: en parlant.', 'Comment ? **En** + -ant : en parlant.') },
        { them: 'Et la grammaire ? Ce n’est pas trop dur ?' },
        { say: ['Non, je la révise en faisant la vaisselle.', 'Non, je la révise en faire la vaisselle.', 'Non, je la révise en fais la vaisselle.'], why: b('Nous faisons → en **faisant**.', 'Nous faisons → en **faisant**.') },
        { them: 'Pardon ? Avec un livre à la main ?' },
        { say: ['Non, j’écoute des leçons tout en lavant les assiettes.', 'Non, j’écoute des leçons tout lavant les assiettes.', 'Non, j’écoute des leçons tout en laver les assiettes.'], why: b('**Tout en** + -ant: the two actions go on together.', '**Tout en** + -ant : les deux actions durent ensemble.') },
        { them: 'Et vous n’en avez jamais cassé ?' },
        { say: ['Si, une, en essayant de dire « écureuil » !', 'Si, une, en essayer de dire « écureuil » !', 'Si, une, sans essayant de dire « écureuil » !'], why: b('The moment of the accident: **en essayant**.', 'Le moment de l’accident : **en essayant**.') },
        { them: 'Un dernier conseil pour nos auditeurs ?' },
        { say: ['Parlez sans avoir peur : on progresse en se trompant.', 'Parlez sans ayant peur : on progresse en se trompant.', 'Parlez sans avoir peur : on progresse en se tromper.'], why: b('**Sans** + infinitive, but **en** + -ant.', '**Sans** + infinitif, mais **en** + -ant.') },
      ],
      learn: b('A proverb to keep: **C’est en forgeant qu’on devient forgeron.** You become a blacksmith by working iron: practice makes perfect.', 'Un proverbe à retenir : **C’est en forgeant qu’on devient forgeron.** On apprend un métier, ou une langue, par la pratique.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Il s’est cassé la jambe ___ du ski.', options: ['en faisant', 'en faire', 'pour faire', 'en fait'], point: b('Forming the gérondif', 'La formation du gérondif'), why: b('It says when and how it happened: **en** + -ant.', 'On dit quand et comment c’est arrivé : **en** + -ant.') },
      { task: 'same', level: 'B1', fr: '**Si vous réservez** aujourd’hui, vous paierez moins cher.', options: ['En réservant', 'Sans réserver', 'Avant de réserver', 'Pour réserver'], point: b('Condition', 'La condition'), why: b('At the start of the sentence, with a future after it, **en réservant** means if you book.', 'En tête de phrase, avec un futur ensuite, **en réservant** veut dire si vous réservez.') },
      { task: 'gap', level: 'B1', fr: 'Il est sorti sans ___ la porte.', options: ['fermer', 'fermant', 'en fermant', 'fermé'], point: b('Sans + infinitive', 'Sans + infinitif'), why: b('After **sans**, the infinitive.', 'Après **sans**, l’infinitif.') },
      { task: 'gap', level: 'B1', fr: 'Elle a terminé ses études ___ élevant ses trois enfants.', options: ['tout en', 'tout', 'en tout', 'sans'], point: b('Tout en', 'Tout en'), why: b('**Tout en** + -ant: two things at once, and it is not easy.', '**Tout en** + -ant : deux choses à la fois, et ce n’est pas facile.') },
      { task: 'error', level: 'B1', fr: '[[Il a tout promis]] [[en savant]] [[que c’était]] [[impossible]].', answer: 1, fix: 'en sachant', point: b('Irregular forms', 'Les formes irrégulières'), why: b('Savoir has an irregular form: **en sachant**. Savant is a noun or an adjective.', 'Savoir a une forme irrégulière : **en sachant**. Savant est un nom ou un adjectif.') },
      { task: 'situation', level: 'B1', fr: 'Une amie veut savoir comment vous avez trouvé votre logement. Vous répondez :', options: ['En mettant une annonce à l’université.', 'En mettre une annonce à l’université.', 'Par mettre une annonce à l’université.', 'Avec mettant une annonce à l’université.'], point: b('Saying how', 'Exprimer la manière'), why: b('How? **En** + -ant: en mettant.', 'Comment ? **En** + -ant : en mettant.') },
    ],
  },
};

export default drill;
