// A1 vocabulary, a workshop: clothes, colours, the weather and the seasons.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'il-fait-froid-je-mets-quoi',
  memo: {
    title: b('The weather and your clothes', 'Le temps et les vêtements'),
    body: b(
      '**The weather.** Il **fait** + adjective: il fait froid, il fait beau. Il **y a** + noun: il y a des nuages, il y a de la neige. With the wind, both are correct: il y a du vent, il fait du vent. Some verbs stand alone: il **pleut**, il **neige**, il **gèle**.\n\n**The clothes.** **Mettre**: to put on. **Porter**: to wear. **Enlever**: to take off. In a shop: **essayer** (to try on), **la taille** for clothes, **la pointure** for shoes.\n\n**The seasons.** **En** été, **en** automne, **en** hiver, but **au** printemps.\n\n**The colours** come after the noun and agree with it: un pull blanc, une robe **blanche**. **Marron** and **orange** never change.',
      '**Le temps.** Il **fait** + adjectif : il fait froid, il fait beau. Il **y a** + nom : il y a des nuages, il y a de la neige. Pour le vent, on dit les deux : il y a du vent, il fait du vent. Certains verbes sont seuls : il **pleut**, il **neige**, il **gèle**.\n\n**Les vêtements.** On **met** un manteau pour sortir, on le **porte** dehors, on l’**enlève** à la maison. Au magasin, on **essaie** un vêtement. **La taille**, c’est pour les vêtements. **La pointure**, c’est pour les chaussures.\n\n**Les saisons.** **En** été, **en** automne, **en** hiver, mais **au** printemps.\n\n**Les couleurs** se placent après le nom et s’accordent : un pull blanc, une robe **blanche**. **Marron** et **orange** ne changent jamais.',
    ),
    table: {
      head: [b('The weather', 'Le temps'), b('What you put on', 'Ce qu’on met')],
      rows: [
        ['Il neige.', 'un manteau, une écharpe, un bonnet, des gants'],
        ['Il pleut.', 'un imperméable, des bottes'],
        ['Il fait frais.', 'un pull, une veste, un jean'],
        ['Il fait très chaud.', 'un short, un t-shirt, des sandales'],
      ],
    },
    examples: [
      { fr: 'Il **fait** beau, mais il **y a** du vent.', note: b('Beau is an adjective, du vent is a noun.', 'Beau est un adjectif, le vent est un nom.') },
      { fr: 'Je **mets** mes gants avant de sortir.', note: b('Mettre: the action of putting on.', 'Mettre : l’action, à ce moment-là.') },
      { fr: 'Elle **porte** une veste **verte**.', note: b('Porter: she has it on. Une veste is feminine: verte.', 'Porter : elle l’a sur elle. Veste est féminin : verte.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('Paloma leaves Rennes to work in Montréal. In January! She empties her wardrobe. Where do you wear each thing?', 'Paloma quitte Rennes pour travailler à Montréal. En janvier ! Elle vide son armoire. Où porte-t-on chaque chose ?'),
      buckets: [b('on the head', 'sur la tête'), b('on the hands', 'aux mains'), b('on the feet', 'aux pieds')],
      items: [
        { text: 'le bonnet', bucket: 0 }, { text: 'la casquette', bucket: 0 }, { text: 'le chapeau', bucket: 0 },
        { text: 'les gants', bucket: 1 }, { text: 'les moufles', bucket: 1 },
        { text: 'les chaussettes', bucket: 2 }, { text: 'les bottes', bucket: 2 }, { text: 'les baskets', bucket: 2 }, { text: 'les sandales', bucket: 2 },
      ],
      explain: b('**Les gants** have five fingers, **les moufles** (mittens) have only a thumb. **Les chaussettes** (socks) go inside **les chaussures** (shoes).', '**Les gants** ont cinq doigts, **les moufles** ont seulement un pouce. On met **les chaussettes** avant **les chaussures**.'),
      learn: b('In Québec, **un bonnet** for the winter is **une tuque**, and **des moufles** are **des mitaines**.', 'Au Québec, **un bonnet** d’hiver s’appelle **une tuque**, et **des moufles** s’appellent **des mitaines**.'),
    },
    {
      kind: 'cloze', look: 'sms', prompt: b('Nathan, her new colleague, gives her advice. Complete the messages.', 'Nathan, son nouveau collègue, lui donne des conseils. Complétez les messages.'),
      text: 'Salut Paloma ! Tu arrives lundi. Attention, ce matin, il ___ moins quinze ici !\n\nOh là là ! Qu’est-ce que je mets dans ma valise ?\n\nUn gros ___ bien long, pour sortir. Une ___ pour le cou. Et pour garder les pieds au chaud dans la neige, des ___.\n\nD’accord. Et mon ___ ?\n\nLaisse-le à Rennes ! En janvier, ici, il ne pleut pas beaucoup, il neige.\n\nEt au bureau, il fait froid aussi ?\n\nNon, il fait très chaud ! Tu arrives, tu ___ ton manteau et tu travailles.\n\nMerci ! Et à l’aéroport, comment je te reconnais ?\n\nFacile : je ___ toujours une tuque rouge !',
      gaps: [
        { a: 'fait', o: ['fait', 'est', 'a'], why: b('The temperature takes **faire**: il **fait** moins quinze.', 'Pour la température, on dit il **fait** : il fait moins quinze.') },
        { a: 'manteau', o: ['manteau', 'maillot', 'chapeau'], why: b('**Un manteau** is a coat. Un maillot de bain is for swimming.', '**Un manteau** est long et chaud. On le met sur les autres vêtements.') },
        { a: 'écharpe', o: ['écharpe', 'ceinture', 'chemise'], why: b('Around the neck: **une écharpe** (a scarf). Une ceinture holds your trousers up.', 'Autour du cou, on met **une écharpe**. Une ceinture tient le pantalon.') },
        { a: 'bottes', o: ['bottes', 'sandales', 'lunettes'], why: b('Warm feet in the snow: **des bottes**.', 'Pour marcher dans la neige : **des bottes**.') },
        { a: 'parapluie', o: ['parapluie', 'pull', 'pantalon'], why: b('Nathan speaks of rain: **un parapluie** is an umbrella.', 'Nathan parle de la pluie : **un parapluie** protège de la pluie.') },
        { a: 'enlèves', o: ['enlèves', 'mets', 'portes'], why: b('It is warm inside: you take your coat off, tu l’**enlèves**.', 'Il fait chaud à l’intérieur : on **enlève** son manteau.') },
        { a: 'porte', o: ['porte', 'fais', 'suis'], why: b('**Porter** une tuque: to wear a woolly hat.', '**Porter** une tuque : avoir ce bonnet sur la tête.') },
      ],
      learn: b('Many thin clothes keep you warmer than a thick one. In Québec, that is **s’habiller en pelures d’oignon**, like the skins of an onion.', 'Plusieurs vêtements fins tiennent plus chaud qu’un gros. Au Québec, on dit **s’habiller en pelures d’oignon**.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Paloma practises talking about the weather. What comes first?', 'Paloma s’entraîne à parler du temps. Comment commence la phrase ?'), choices: ['Il fait', 'Il y a', 'Il'],
      items: [
        { fr: '___ froid : ferme la fenêtre !', a: 0 },
        { fr: '___ pleut depuis ce matin.', a: 2, why: b('Pleuvoir is a verb: **il pleut**.', 'Pleuvoir est un verbe : **il pleut**.') },
        { fr: '___ des nuages sur la ville.', a: 1, why: b('Des nuages is a noun: **il y a**.', 'Des nuages est un nom : **il y a**.') },
        { fr: '___ beau, on mange dehors !', a: 0 },
        { fr: '___ des étoiles ce soir : le ciel est clair.', a: 1, why: b('**Une étoile** is a star. It is a noun: il y a.', '**Une étoile** brille dans le ciel, la nuit. C’est un nom : il y a.') },
        { fr: '___ neige, la rue est blanche.', a: 2 },
        { fr: '___ mauvais, je reste à la maison.', a: 0, why: b('Mauvais is an adjective: **il fait**. The opposite is il fait beau.', 'Mauvais est un adjectif : **il fait**. Le contraire est il fait beau.') },
        { fr: '___ de la neige sur les voitures.', a: 1, why: b('Here, neige is a noun: il y a **de la neige**.', 'Ici, neige est un nom : il y a **de la neige**.') },
        { fr: '___ très chaud en juillet.', a: 0 },
        { fr: '___ gèle : attention sur la route !', a: 2, why: b('Geler is a verb: **il gèle**, the water turns to ice.', 'Geler est un verbe : **il gèle**, l’eau devient de la glace.') },
        { fr: '___ un arc-en-ciel au-dessus du port !', a: 1 },
      ],
      learn: b('One test: is it an adjective? **Il fait** froid. A noun? **Il y a** des nuages. A verb? **Il** pleut, **il** neige.', 'Un test : c’est un adjectif ? **Il fait** froid. Un nom ? **Il y a** des nuages. Un verbe ? **Il** pleut, **il** neige.'),
    },
    {
      kind: 'talk', who: 'La vendeuse', prompt: b('In Rennes, Paloma needs a real coat. Answer for her.', 'À Rennes, Paloma a besoin d’un vrai manteau. Répondez à sa place.'),
      scene: b('She wants a dark coat, very warm. She takes a size 40 in clothes, and 38 in shoes.', 'Elle veut un manteau de couleur sombre, très chaud. Elle fait du 40 pour les vêtements et du 38 pour les chaussures.'),
      turns: [
        { them: 'Bonjour ! Je peux vous aider ?' },
        { say: ['Oui, je cherche un manteau d’hiver.', 'Oui, je cherche un marteau d’hiver.', 'Oui, je cherche un menteur d’hiver.'], why: b('**Un manteau** is a coat. Un marteau is a hammer, un menteur is a person who tells lies.', '**Un manteau** est un vêtement. Un marteau est un outil, un menteur ne dit pas la vérité.') },
        { them: 'Bien sûr. Quelle est votre taille ?' },
        { say: ['Je fais du quarante.', 'J’ai quarante ans.', 'Je chausse du trente-huit.'], why: b('**La taille** is the size of your clothes: je fais du 40. **Je chausse du** 38 is for shoes.', '**La taille**, c’est pour les vêtements : je fais du 40. **Je chausse du** 38, c’est pour les chaussures.') },
        { them: 'Et de quelle couleur ?' },
        { say: ['Bleu foncé, presque noir.', 'Bleu clair, presque noir.', 'Bleu long, presque noir.'], why: b('**Foncé** means dark, **clair** means light.', '**Foncé** : proche du noir. **Clair** : proche du blanc.') },
        { them: 'J’ai ce modèle. Vous voulez l’essayer ?' },
        { say: ['Oui. Où sont les cabines ?', 'Oui. Où sont les cuisines ?', 'Oui. Où sont les cabanes ?'], why: b('You try clothes on in **une cabine**. Une cabane is a little house made of wood.', 'On essaie un vêtement dans **une cabine**. Une cabane est une petite maison en bois.') },
        { them: 'Alors, il vous va bien ?' },
        { say: ['Non, il est trop petit. Vous l’avez en 42 ?', 'Non, il est trop grand. Vous l’avez en 42 ?', 'Non, il est trop cher. Vous l’avez en 42 ?'], why: b('She takes a 40 and asks for a 42: the coat is **trop petit**.', 'Elle porte du 40 et demande un 42 : le manteau est **trop petit**.') },
      ],
      learn: b('**La taille** is for clothes, **la pointure** is for shoes. To say that something suits you: **Il me va bien.**', '**La taille**, c’est pour les vêtements ; **la pointure**, pour les chaussures. Un vêtement est joli sur vous ? **Il vous va bien.**'),
    },
    {
      kind: 'table', prompt: b('Paloma matches the colours of her jumpers and her scarves. Write the colour.', 'Paloma assortit ses pulls et ses écharpes. Écrivez la couleur.'),
      cols: [b('un pull (masculine)', 'un pull (masculin)'), b('une écharpe (feminine)', 'une écharpe (féminin)')],
      rows: [
        ['noir', 'noire'],
        ['blanc', { a: ['blanche', 'une écharpe blanche'] }],
        ['vert', { a: ['verte', 'une écharpe verte'] }],
        ['gris', { a: ['grise', 'une écharpe grise'] }],
        ['violet', { a: ['violette', 'une écharpe violette'] }],
        ['rouge', { a: ['rouge', 'une écharpe rouge'] }],
        ['marron', { a: ['marron', 'une écharpe marron'] }],
      ],
      why: b('Most colours take an e: vert, **verte**. Rouge, jaune and rose already have one. Two to remember: blanc, **blanche**; violet, **violette**. **Marron** does not change.', 'La plupart des couleurs prennent un e : vert, **verte**. Rouge, jaune et rose en ont déjà un. Deux formes à retenir : blanc, **blanche** ; violet, **violette**. **Marron** ne change pas.'),
      learn: b('**Marron** (a chestnut) and **orange** (the fruit) never change: **des gants marron**, **des chaussettes orange**.', '**Marron** et **orange** sont d’abord des fruits. Ces couleurs ne changent jamais : **des gants marron, des chaussettes orange**.'),
    },
    {
      kind: 'rank', prompt: b('Paloma looks at the thermometer. Put the sentences in order.', 'Paloma regarde le thermomètre. Mettez les phrases dans l’ordre.'),
      ends: [b('The lowest temperature', 'La température la plus basse'), b('The highest temperature', 'La température la plus haute')],
      items: [
        { fr: 'Il fait très froid.', tr: 'It is very cold.' },
        { fr: 'Il fait froid.', tr: 'It is cold.' },
        { fr: 'Il fait frais.', tr: 'It is cool.' },
        { fr: 'Il fait bon.', tr: 'It is pleasantly warm.' },
        { fr: 'Il fait très chaud.', tr: 'It is very hot.' },
      ],
      why: b('**Frais** is a little cold: you take a jacket. **Il fait bon**: not cold, not hot, just right.', '**Frais**, c’est un peu froid : on prend une veste. **Il fait bon** : ni froid, ni chaud, c’est agréable.'),
      learn: b('**Il fait beau** speaks of the sun, not of the temperature. In Montréal, in January, it can be **beau** and minus twenty.', '**Il fait beau** parle du soleil, pas de la température. À Montréal, en janvier, il peut faire **beau** par moins vingt.'),
    },
    {
      kind: 'rewrite', prompt: b('Say the opposite of the words in bold.', 'Dites le contraire des mots en gras.'),
      rounds: [
        { from: 'Dehors, il fait **chaud**.', start: 'Dehors, il fait', answers: ['froid'], why: b('Chaud, **froid**.', 'Le contraire de chaud est **froid**.') },
        { from: 'Il porte une veste **claire**.', start: 'Il porte une veste', answers: ['foncée', 'sombre'], why: b('Clair, **foncé** (or sombre). Une veste: fonc**ée**.', 'Le contraire de clair est **foncé**, ou sombre. Veste est féminin : fonc**ée**.') },
        { from: 'Ce pantalon est trop **court**.', start: 'Ce pantalon est trop', answers: ['long'], why: b('Court, **long**.', 'Le contraire de court est **long**.') },
        { from: 'Je **mets** mes bottes.', start: 'J’', answers: ['enlève mes bottes', 'enlève', 'retire mes bottes', 'retire', 'je retire mes bottes', 'je retire', 'ôte mes bottes', 'ôte'], why: b('Mettre, **enlever**: j’enl**è**ve.', 'Le contraire de mettre est **enlever** : j’enl**è**ve.') },
      ],
      learn: b('**Mettre** is the action, **porter** is what follows: je **mets** mon manteau, puis je le **porte** toute la journée.', '**Mettre**, c’est l’action ; **porter**, c’est la suite : je **mets** mon manteau, puis je le **porte** toute la journée.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('First day in Montréal! Paloma writes to a friend in Rennes. Put each word in its place. Two are not needed.', 'Premier jour à Montréal ! Paloma écrit à un ami de Rennes. Mettez chaque mot à sa place. Deux sont en trop.'),
      text: 'Salut Milan,\n\nÇa y est, je suis à Montréal ! Dehors, tout est ___ : les toits, les arbres, les voitures.\n\nLe matin, je ___ quinze minutes pour m’habiller ! D’abord un t-shirt, puis deux ___, et enfin mon manteau et mon écharpe. J’ai déjà perdu un ___ dans le bus : j’ai une main chaude et une main froide.\n\nMais quelle surprise au bureau ! Il fait 23 ___ et mon collègue Nathan ___ un simple t-shirt. Moi, je ressemble à un gros ours.\n\nIci, l’___ est long. Mais au ___, en avril ou en mai, tout le monde mange dehors. J’attends !\n\nBises,\nPaloma',
      bank: ['blanche', 'saison'],
      gaps: [
        { a: 'blanc', why: b('The snow is white. After tout, the masculine: tout est **blanc**.', 'La neige est blanche. Après tout, on met le masculin : tout est **blanc**.') },
        { a: 'mets', why: b('**Mettre** + a time: to take that long. Je **mets** quinze minutes.', '**Mettre** + une durée : le temps qu’il faut pour faire quelque chose.') },
        { a: 'pulls', why: b('Over the t-shirt, under the coat: two **pulls** (jumpers).', 'Sur le t-shirt et sous le manteau : deux **pulls**.') },
        { a: 'gant', why: b('One cold hand: she has lost **un gant**.', 'Une main froide : elle a perdu **un gant**.') },
        { a: 'degrés', why: b('The temperature is given in **degrés**.', 'La température se donne en **degrés**.') },
        { a: 'porte', why: b('Nathan has it on: il **porte** un t-shirt.', 'Il a un t-shirt sur lui : il **porte** un t-shirt.') },
        { a: 'hiver', why: b('The cold season: **l’hiver**, a long one in Québec.', 'La saison froide : **l’hiver**. Au Québec, il dure longtemps.') },
        { a: 'printemps', why: b('April and May: **au printemps**, the season after the winter.', 'Avril et mai : c’est **le printemps**, la saison après l’hiver.') },
      ],
      learn: b('**En** été, **en** automne, **en** hiver: these three start with a vowel sound. But **au** printemps.', '**En** été, **en** automne, **en** hiver : ces trois mots commencent par un son de voyelle. Mais **au** printemps.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Il y a trop de soleil, je ne vois rien ! Où sont mes ___ ?', options: ['lunettes', 'chaussettes', 'gants', 'bottes'], point: b('Clothes', 'Les vêtements'), why: b('**Des lunettes de soleil** protect your eyes.', '**Des lunettes de soleil** protègent les yeux.') },
      { task: 'gap', level: 'A1', fr: 'En août, à Séville, il ___ très chaud.', options: ['fait', 'est', 'a', 'met'], point: b('Talking about the weather: il fait, il y a', 'Parler du temps : il fait, il y a'), why: b('Il **fait** + adjective: il fait chaud.', 'Il **fait** + adjectif : il fait chaud.') },
      { task: 'situation', level: 'A1', fr: 'Vous essayez une veste dans un magasin. Elle est trop petite. Vous dites :', options: ['Vous avez la taille au-dessus ?', 'Vous avez la taille en dessous ?', 'Vous avez la pointure au-dessus ?', 'Vous avez la couleur au-dessus ?'], point: b('In a clothes shop', 'Au magasin de vêtements'), why: b('You need a bigger one: **la taille au-dessus**. La pointure is for shoes.', 'Vous voulez une veste plus grande : **la taille au-dessus**. La pointure, c’est pour les chaussures.') },
      { task: 'same', level: 'A1', fr: 'Il fait chaud ici : je **retire** mon pull.', options: ['enlève', 'mets', 'lave', 'cherche'], point: b('Mettre, porter, enlever', 'Mettre, porter, enlever'), why: b('**Retirer** and **enlever** a jumper: to take it off.', '**Retirer** ou **enlever** un pull : ne plus le porter.') },
      { task: 'error', level: 'A1', fr: 'Ce soir, Mina porte [[une jupe]] [[blanc]], [[un pull gris]] et [[des bottes]].', answer: 1, fix: 'blanche', point: b('Colours: masculine and feminine', 'Les couleurs au masculin et au féminin'), why: b('Une jupe is feminine: une jupe **blanche**.', 'Jupe est féminin : une jupe **blanche**.') },
    ],
  },
};

export default drill;
