// 5. Grand, petit, gros, beaucoup, peu: turquoise.
import { chapter, duel, end, ex, game, l, pairs, pic, plate, pr, repaint, rp, s, said, scale, scene, sh, side, text, tip, w } from './make';

export default chapter('grand',
  plate('Le plongeoir est grand. L’eau est petite. Basile aussi, tout à coup.', 'The diving board is big. The water is small. So is Basile, all of a sudden.'),
  scene('scene', {
    fr: 'Dix mètres', en: 'Basile has made a bet. Jeanne teaches swimming, and Tom gives advice.', art: 'piscine',
    lines: [
      l('jeanne', 'Alors, tu sautes ?', 'So, are you jumping?', 'smile'),
      l('basile', 'C’est grand…', 'It’s big…', 'worry'),
      l('jeanne', 'Haut, Basile. Un plongeoir est haut !', 'High, Basile. A diving board is high!', 'joy'),
      l('basile', 'Et la piscine est petite.', 'And the pool is small.', 'worry'),
      l('tom', 'Minuscule, vue d’ici !', 'Tiny, seen from here!', 'joy'),
      l('basile', 'Merci, Tom. Vraiment, merci.', 'Thank you, Tom. Really, thank you.', 'tired'),
    ],
  }),
  scale('grand', { grey: 'C’est grand.', fr: 'Plus grand que grand', en: 'From a flat with a lot of room to a palace out of all proportion.' }, [
    sh('spacieux', 'roomy', 2, 'c', 'There is room to move: a flat, a car, a cupboard.', 'L’appartement est clair et **spacieux**.', 'The flat is light and roomy.', 'f'),
    sh('vaste', 'vast', 3, 'c', 'Wide and open: a plain, a hall, a subject.', 'La maison donne sur un **vaste** jardin.', 'The house looks onto a vast garden.', 'm2'),
    sh('énorme', 'enormous', 5, 'c', 'For everything, every day: a dog, a mistake, a success.', 'Tu as vu ce chien ? Il est **énorme** !', 'Have you seen that dog? It’s enormous!', 'f2'),
    sh('immense', 'immense', 5, 'c', 'One cannot see the end of it: the sea, a crowd, a joy.', 'Devant nous, la mer était **immense**.', 'Before us, the sea was immense.', 'f'),
    sh('gigantesque', 'gigantic', 6, 'c', 'Of a giant: far bigger than all the others of its kind.', 'Ils construisent une tour **gigantesque**.', 'They’re building a gigantic tower.', 'm'),
    sh('démesuré', 'out of all proportion', 7, 's', 'Beyond all measure, and therefore too much.', 'Son ambition est **démesurée**.', 'His ambition knows no bounds.', 'm2'),
  ]),
  ex('grand', {
    kind: 'pick', title: 'La bonne taille', how: 'How big, exactly? Choose the word that fits.', cards: [
      { front: 'À louer : trois-pièces clair et ___, près de la gare.', hint: 'An advert for a flat.', options: ['gigantesque', 'spacieux', 'démesuré'], ok: 1, why: 'There is room to move: *spacieux* is the word of all the adverts.' },
      { front: 'J’ai oublié son anniversaire. Quelle ___ bêtise !', hint: 'What a mistake!', options: ['énorme', 'vaste', 'spacieuse'], ok: 0, why: 'Of a mistake, one says *énorme*. *Vaste* is for a place or a subject.' },
      { front: 'Le désert, ___, sans une route, sans un arbre.', hint: 'One cannot see the end of it.', options: ['spacieux', 'gros', 'immense'], ok: 2, why: 'No end in sight: *immense*.' },
      { front: 'Un hôtel de mille chambres pour un village de cent habitants : un projet ___.', hint: 'It is far too much.', options: ['spacieux', 'démesuré', 'vaste'], ok: 1, why: 'Beyond all measure: *démesuré* says that it is too much.' },
      { front: 'Une vague ___ : trente mètres de haut !', hint: 'Far bigger than all the other waves.', options: ['gigantesque', 'spacieuse', 'vaste'], ok: 0, why: 'A giant among waves: *gigantesque*.' },
    ],
  }),
  duel('duel', {
    fr: 'Grand ou gros ?', en: 'Two ways to be big. Mixing them up can hurt.',
    sides: [
      side('d-grand', 'grand', 'tall, big', 3, 'It is **high** or **long**: one measures it in metres.', 'Mon frère est **grand** : il touche le plafond.', 'My brother is tall: he can touch the ceiling.', 'f2'),
      side('d-gros', 'gros', 'big, thick', 6, 'It is **round** or **thick**: one needs two arms to carry it.', 'Prends le **gros** livre, celui de mille pages.', 'Take the thick book, the one with a thousand pages.', 'm2'),
    ],
    note: 'Of a person, *gros* means “fat”, and it hurts. And *un grand homme* is a great man; *un homme grand* is a tall one.',
  }),
  ex('duel', {
    kind: 'cross', title: 'En mètres ou à deux bras ?', how: 'Cross out the wrong word.', items: [
      'Ce [gros|grand|Round and heavy: *un gros melon*.] melon pèse trois kilos !',
      'À douze ans, elle est déjà plus [grande|grosse|One measures it in centimetres: *plus grande*.] que sa mère.',
      'Je reste au lit, j’ai un [gros|grand|A cold, a problem, a mistake: they are *gros*.] rhume.',
      'Marie Curie est une [grande|grosse|A great scientist: *une grande savante*.] savante.',
      'Prends ton parapluie : il tombe de [grosses|grandes|Round, and full of water: *de grosses gouttes*.] gouttes !',
    ],
  }),
  pairs('accords', 'Grand, avec quel nom ?', 'A noise, a pain, a majority: each has its own word for “big”.', [
    pr('une grosse pluie', 'une pluie **battante**', 'driving rain', 'battant', 'driving (rain)', 'f', 3),
    pr('une grande douleur', 'une douleur **vive**', 'a sharp pain', 'vif', 'sharp', 'm2', 4),
    pr('une grande différence', 'une différence **considérable**', 'a considerable difference', 'considérable', 'considerable', 'f2', 5),
    pr('un gros bruit', 'un bruit **assourdissant**', 'a deafening noise', 'assourdissant', 'deafening', 'm', 6),
    pr('une grande majorité', 'une majorité **écrasante**', 'an overwhelming majority', 'écrasant', 'overwhelming', 'f', 7),
  ]),
  scale('petit', { grey: 'C’est petit.', fr: 'Plus petit que petit', en: 'From a narrow street to what one can no longer see.' }, [
    sh('étroit', 'narrow', 2, 'c', 'Small from side to side: a street, a bed, a shoe.', 'La rue est trop **étroite** pour mon camion.', 'The street is too narrow for my van.', 'm2'),
    sh('modeste', 'modest', 3, 'c', 'Small, and not ashamed of it: a house, a salary, a present.', 'C’est un cadeau **modeste**, mais il vient du cœur.', 'It’s a modest present, but it comes from the heart.', 'f'),
    sh('riquiqui', 'teeny, measly', 4, 'f', 'Too small, and it makes one laugh. It never changes.', 'Elles sont **riquiqui**, vos portions !', 'Your portions are measly!', 'f2'),
    sh('minuscule', 'tiny', 6, 'c', 'Hard to see. Also the small letters: *a, b, c*.', 'Son écriture est **minuscule**.', 'His handwriting is tiny.', 'm'),
    sh('microscopique', 'microscopic', 7, 'c', 'One needs a microscope, or one makes fun of somebody.', 'Il y a une tache **microscopique** sur ta manche.', 'There’s a microscopic stain on your sleeve.', 'f'),
  ], pic('b-petit')),
  ex('petit', {
    kind: 'match', wide: true, title: 'Petit comment ?', how: 'Tie each thing to the way in which it is small.', start: 'Touch a thing on the left first.', pairs: [
      { left: 'une rue où deux vélos ne peuvent pas se croiser', right: 'Elle est étroite.', why: 'Small from side to side: *étroite*.' },
      { left: 'au restaurant, trois haricots dans une assiette', right: 'C’est riquiqui !', why: 'Too small, and one laughs about it: *riquiqui*.' },
      { left: 'le salaire d’un débutant', right: 'Il est modeste.', why: 'Small, and there is no shame in it: *modeste*.' },
      { left: 'un poème écrit sur un grain de riz', right: 'Il est microscopique.', why: 'One needs a microscope to read it.' },
    ],
  }),
  ex('accords', {
    kind: 'fill', title: 'Dans le journal', how: 'Put each word back beside its noun.', items: [
      { text: ['Dimanche, sous une pluie [battante], le village a voté. Avec une majorité [écrasante], il a dit non à la piscine géante. « Entre les deux projets, la différence de prix est [considérable] », explique la maire, dans le bruit [assourdissant] des applaudissements.'],
        en: ['Driving rain: *une pluie battante*.', 'An overwhelming majority: *une majorité écrasante*.', 'A considerable difference: *une différence considérable*.', 'A deafening noise: *un bruit assourdissant*.'], extra: ['étroite'] },
    ],
  }),
  scale('beaucoup', { grey: 'Il y en a beaucoup.', fr: 'Beaucoup, beaucoup', en: 'Quantities, for a chat or for a newspaper.' }, [
    sh('pas mal de', 'quite a lot of', 2, 'f', 'Said calmly. It has nothing to do with *mal*.', 'J’ai **pas mal de** travail en ce moment.', 'I’ve got quite a lot of work at the moment.', 'm'),
    sh('plein de', 'loads of', 4, 'f', 'The word of children and friends. Never in a letter.', 'Il y a **plein de** monde à la plage !', 'There are loads of people on the beach!', 'f2'),
    sh('de nombreux', 'numerous', 4, 's', 'The *beaucoup* of newspapers. Feminine: *de nombreuses*.', '**De nombreux** visiteurs sont venus.', 'Numerous visitors came.', 'm2'),
    sh('une foule de', 'a host of', 5, 'c', 'A whole crowd: of people, of ideas, of questions.', 'J’ai **une foule de** questions à te poser.', 'I’ve got a host of questions to ask you.', 'f'),
    sh('énormément de', 'an enormous amount of', 7, 'c', 'More than *beaucoup*, and it is right everywhere.', 'Elle a **énormément de** patience.', 'She has an enormous amount of patience.', 'm'),
  ], pic('b-beaucoup')),
  ex('beaucoup', {
    kind: 'sort', fr: true, en: true, title: 'Au téléphone ou dans le journal ?', how: 'Look at how the quantity is said, and put each sentence in its place.', trays: ['On the phone', 'In the paper'], cards: [
      { front: 'J’ai plein de trucs à te raconter !', back: 'plein de : familier', tray: 0, why: '*Plein de*, and *trucs*: one is talking to a friend.' },
      { front: 'De nombreux voyageurs ont passé la nuit à la gare.', back: 'de nombreux : soutenu', tray: 1, why: '*De nombreux* is the *beaucoup* of the newspapers.' },
      { front: 'Il y a pas mal de monde, dis donc !', back: 'pas mal de : familier', tray: 0, why: '*Pas mal de*, and *dis donc*: conversation.' },
      { front: 'Le projet rencontre de nombreuses difficultés.', back: 'de nombreuses : soutenu', tray: 1, why: '*De nombreuses*, in the feminine, before *difficultés*.' },
      { front: 'Elle a plein d’idées, ta sœur.', back: 'plein d’ : familier', tray: 0, why: 'Before a vowel, *plein d’*. Still between friends.' },
      { front: 'Une foule de curieux s’était réunie devant la mairie.', back: 'une foule de curieux', tray: 1, why: '*S’était réunie* belongs to a written story: this is a report.' },
    ],
  }),
  text('peu', pic('b-peu'), { k: 'head', text: 'Peu ou un peu ?' },
    { k: 'p', text: 'The same bottle, the same water. With *un peu*, you look at what is there. With *peu*, you look at what is missing.' },
    said(s('Il reste un peu d’eau : tu en veux ?', 'There’s a little water left: would you like some?', 'f2', w('un peu de', 'a little', 2)), s('Il reste peu d’eau : fais attention.', 'There’s not much water left: be careful.', 'm2', w('peu de', 'not much', 4))),
    { k: 'p', text: 'So *très* goes with *peu*: *très peu d’eau*. One never says ~très un peu~.' }),
  ex('peu', {
    kind: 'pick', same: true, title: 'Le verre à moitié plein', how: 'Is there some, or is there not enough?', cards: [
      { front: 'Il reste ___ de temps : on peut prendre un café.', hint: 'There is time for a coffee.', options: ['un peu', 'peu'], ok: 0, why: 'One looks at the time that is there: *un peu de temps*.' },
      { front: 'Il reste ___ de temps : dépêchez-vous !', hint: 'Hurry up!', options: ['un peu', 'peu'], ok: 1, why: 'One looks at the time that is missing: *peu de temps*.' },
      { front: 'Elle a ___ d’amis ici, et elle s’ennuie.', hint: 'She is bored.', options: ['un peu', 'peu'], ok: 1, why: 'Not enough of them: *peu d’amis*.' },
      { front: 'Il parle très ___ : trois mots par jour.', hint: 'Three words a day.', options: ['un peu', 'peu'], ok: 1, why: 'After *très*, only *peu* is possible.' },
      { front: 'Tu veux ___ de sauce ? Elle est délicieuse.', hint: 'You offer some.', options: ['un peu', 'peu'], ok: 0, why: 'One offers what is there: *un peu de sauce*.' },
    ],
  }),
  scale('presque', { grey: 'Il n’y en a pas beaucoup.', fr: 'Un peu, à peine, presque pas', en: 'When it is nearly nothing.' }, [
    sh('un brin de', 'a touch of', 2, 'c', 'A blade of grass: of wind, of luck, of madness.', 'Avec **un brin de** chance, il fera beau.', 'With a touch of luck, the weather will be fine.', 'f'),
    sh('une poignée de', 'a handful of', 3, 'c', 'What one can hold in one hand: rice, or a few people.', 'Il reste **une poignée de** baigneurs.', 'There’s a handful of bathers left.', 'm'),
    sh('à peine', 'barely', 5, 'c', 'Not quite that much. It stands before the figure.', 'Il y a **à peine** deux minutes d’attente.', 'There’s barely two minutes’ wait.', 'f2'),
    sh('presque pas', 'hardly any', 6, 'c', 'With *ne*: *il n’y a presque pas de…*', 'Il n’y a **presque pas** de vagues.', 'There are hardly any waves.', 'm2'),
  ], tip('*Quelques* counts: *quelques amis*. *Un peu de* does not count: *un peu de sel*.'), pic('b-presque')),
  game('degrade', 'Le dégradé', 'The pots of paint are in the wrong order. Touch them one after the other, as you are asked.', 5, {
    rounds: [
      { ask: 'From the smallest to the biggest.', words: [['microscopique', 'microscopic'], ['minuscule', 'tiny'], ['petit', 'small'], ['grand', 'big'], ['immense', 'immense']], ...s('Devant nous, la mer était **immense**.', 'Before us, the sea was immense.', 'f'), why: 'Two words below *petit*, one above *grand*.' },
      { ask: 'From almost nothing to a great deal.', words: [['presque pas', 'hardly any'], ['un peu', 'a little'], ['pas mal', 'quite a lot'], ['beaucoup', 'a lot'], ['énormément', 'enormously']], ...s('Elle a **énormément de** patience.', 'She has an enormous amount of patience.', 'm'), why: '*Pas mal* is already more than *un peu*.' },
      { ask: 'From calm to a storm.', words: [['agacé', 'irritated'], ['énervé', 'worked up'], ['en colère', 'angry'], ['furieux', 'furious']], ...s('Rachid est **furieux** : on a rayé son camion !', 'Rachid is furious: somebody has scratched his van!', 'm2'), why: 'You have met these four in the yellow chapter.' },
      { ask: 'From the plate one pushes away to the plate one dreams of.', words: [['infect', 'foul'], ['mangeable', 'edible'], ['bon', 'good'], ['délicieux', 'delicious'], ['à tomber', 'to die for']], ...s('Sa mousse au chocolat est **à tomber** !', 'Her chocolate mousse is to die for!', 'f2'), why: 'Green and red together: from *infect* to *à tomber*.' },
      { ask: 'From the ugliest to the most beautiful.', words: [['hideux', 'monstrous'], ['moche', 'ugly'], ['quelconque', 'nondescript'], ['joli', 'pretty'], ['splendide', 'splendid']], ...s('Il fait un temps **splendide** !', 'The weather is glorious!', 'f'), why: '*Quelconque* stands in the middle: neither ugly nor beautiful.' },
    ],
  }),
  repaint('annonce', {
    fr: 'Basile vend un appartement', en: 'He helps a neighbour with an advert, and everything is big or small. Repaint it.', who: 'basile',
    text: [
      rp('À vendre : appartement clair et [grand|spacieux|: there is room to move.], avec un [grand|vaste|is for what is wide and open.] balcon sur la mer.', 'For sale: light, roomy flat, with a vast balcony over the sea.', 'm'),
      rp('Dans le jardin, il y a [beaucoup d’|une foule d’|: a whole crowd of them.]oiseaux.', 'In the garden there is a host of birds.', 'm'),
      rp('Seul problème : l’ascenseur est [petit|minuscule|: hard to see. Take the stairs.].', 'Only one problem: the lift is tiny.', 'm'),
    ],
  }),
  end,
);
