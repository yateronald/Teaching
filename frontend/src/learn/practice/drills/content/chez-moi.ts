// A1 vocabulary, a workshop: rooms, furniture, where things are.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'chez-moi',
  memo: {
    title: b('The words of the home', 'Les mots de la maison'),
    body: b(
      'Learn each thing **with its room** and **with un or une**: you remember it better.\n\nTo say where something is: **sur** (on), **sous** (under), **dans** (in), **devant** (in front of), **derrière** (behind), **entre** (between), **à côté de** (next to), **au-dessus de** (above).',
      'Apprenez chaque objet **avec sa pièce** et **avec un ou une** : on retient mieux.\n\nPour dire où se trouve un objet : **sur**, **sous**, **dans**, **devant**, **derrière**, **entre**, **à côté de**, **au-dessus de**.',
    ),
    table: {
      head: [b('The room', 'La pièce'), b('Inside', 'Dedans'), b('What you do there', 'Ce qu’on y fait')],
      rows: [
        ['la cuisine', 'le four, le frigo, la casserole', 'cuisiner'],
        ['la chambre', 'le lit, l’oreiller, la couette', 'dormir'],
        ['le salon', 'le canapé, le fauteuil, le tapis', 'se reposer'],
        ['la salle de bain', 'la douche, le lavabo, le miroir', 'se laver'],
      ],
    },
    examples: [
      { fr: 'Le chat dort **sous** la table.', note: b('Under the table.', 'Le chat est par terre.') },
      { fr: 'La lampe est **à côté du** canapé.', note: b('À côté de + le = à côté **du**.', 'À côté de + le = à côté **du**.') },
      { fr: 'J’habite au **premier étage**.', note: b('One floor above the street. The ground floor is le rez-de-chaussée.', 'Un niveau au-dessus de la rue. En bas, c’est le rez-de-chaussée.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('Moving day! Send each box to its room.', 'C’est le déménagement ! Envoyez chaque carton dans sa pièce.'),
      buckets: ['la cuisine', 'la chambre', 'la salle de bain'],
      items: [
        { text: 'la casserole', bucket: 0 }, { text: 'le four', bucket: 0 }, { text: 'les assiettes', bucket: 0 },
        { text: 'l’oreiller', bucket: 1 }, { text: 'la couette', bucket: 1 }, { text: 'le pyjama', bucket: 1 },
        { text: 'le savon', bucket: 2 }, { text: 'le dentifrice', bucket: 2 }, { text: 'le shampoing', bucket: 2 },
      ],
      explain: b('Learn a thing with its room: it is easier to remember.', 'Apprenez un objet avec sa pièce : on le retient plus facilement.'),
      learn: b('Some rooms tell you what they are for: **la salle à manger**, to eat, **la salle de jeux**, to play, **la salle d’eau**, to wash.', 'Certaines pièces disent à quoi elles servent : **la salle à manger**, **la salle de jeux**, **la salle d’eau** (une petite salle de bain avec une douche).'),
    },
    {
      kind: 'match', prompt: b('Match each word with its meaning.', 'Associez chaque mot à son sens.'),
      pairs: [
        ['le canapé', b('the sofa', 'on s’y assoit à deux ou trois')],
        ['l’étagère', b('the shelf', 'on y range des livres')],
        ['le tapis', b('the rug', 'on le pose par terre')],
        ['le miroir', b('the mirror', 'on s’y regarde')],
        ['la clé', b('the key', 'elle ouvre la porte')],
        ['l’ascenseur', b('the lift', 'il monte et il descend')],
      ],
      learn: b('The apostrophe hides the gender. It is **une** étagère, but **un** ascenseur: learn them with un or une.', 'L’apostrophe cache le genre. On dit **une** étagère, mais **un** ascenseur : apprenez-les avec un ou une.'),
    },
    {
      kind: 'cloze', look: 'page', prompt: b('Sofia describes her living room. Where is everything?', 'Sofia décrit son salon. Où se trouve chaque chose ?'),
      text: 'Mon salon est petit, mais je l’adore ! Mes livres sont rangés ___ l’étagère. La lampe est ___ du canapé.\n\nIl y a un tapis bleu ___ la table et le canapé. Le chat dort par terre, ___ la table : il aime l’ombre.\n\nAu mur, ___ du canapé, il y a une grande photo de Lisbonne.\n\nEt mes clés ? J’ouvre mon sac : elles sont ___ la petite poche !',
      gaps: [
        { a: 'sur', o: ['sur', 'sous', 'entre'], why: b('The books stand **on** the shelf.', 'Les livres sont posés **sur** l’étagère.') },
        { a: 'à côté', o: ['à côté', 'sur', 'dans'], why: b('Only **à côté** goes with du: à côté **du** canapé.', 'Seul **à côté** se construit avec du : à côté **du** canapé.') },
        { a: 'entre', o: ['entre', 'sur', 'dans'], why: b('Two things, the table **and** the sofa: **entre**.', 'Deux choses, la table **et** le canapé : **entre**.') },
        { a: 'sous', o: ['sous', 'sur', 'dans'], why: b('The cat is on the floor, in the shade: **sous** la table.', 'Le chat est par terre, à l’ombre : **sous** la table.') },
        { a: 'au-dessus', o: ['au-dessus', 'sur', 'sous'], why: b('The photo is on the wall, higher than the sofa: **au-dessus du** canapé.', 'La photo est au mur, plus haut que le canapé : **au-dessus du** canapé.') },
        { a: 'dans', o: ['dans', 'sur', 'devant'], why: b('Inside the pocket: **dans**.', 'À l’intérieur de la poche : **dans**.') },
      ],
      learn: b('**Sur** touches, **au-dessus de** does not: a lamp stands **sur** la table, or hangs **au-dessus de** la table.', '**Sur** touche, **au-dessus de** ne touche pas : une lampe est posée **sur** la table, ou elle pend **au-dessus de** la table.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Which room are you in?', 'Dans quelle pièce êtes-vous ?'), choices: ['la cuisine', 'la chambre', 'la salle de bain'],
      items: [
        { fr: 'Je me brosse les dents.', a: 2 },
        { fr: 'Je fais un gâteau.', a: 0 },
        { fr: 'Je me couche à onze heures.', a: 1, why: b('**Se coucher** means to go to bed.', '**Se coucher**, c’est aller au lit.') },
        { fr: 'Je prends une douche.', a: 2 },
        { fr: 'Je fais la vaisselle.', a: 0, why: b('**Faire la vaisselle** means to wash the dishes.', '**Faire la vaisselle**, c’est laver les assiettes.') },
        { fr: 'Je fais mon lit.', a: 1 },
        { fr: 'Je coupe des légumes.', a: 0 },
        { fr: 'Je me lave les cheveux.', a: 2 },
        { fr: 'J’allume le four.', a: 0, why: b('**Le four** is the oven.', '**Le four** sert à cuire les plats.') },
        { fr: 'Je pose ma tête sur l’oreiller.', a: 1, why: b('**L’oreiller** is the pillow.', '**L’oreiller** est sur le lit.') },
      ],
      learn: b('With the body, French says **me** and **les**, not my: je **me** brosse **les** dents, je **me** lave **les** cheveux.', 'Avec le corps, on n’emploie pas mon ou mes : je **me** brosse **les** dents, je **me** lave **les** cheveux.'),
    },
    {
      kind: 'odd', prompt: b('Three words go together. Which one does not?', 'Trois mots vont ensemble. Lequel est différent ?'),
      rounds: [
        { words: ['le frigo', 'le lit', 'l’oreiller', 'la couette'], why: b('The other three are in the bedroom.', 'Les trois autres sont dans la chambre.') },
        { words: ['la fenêtre', 'la chaise', 'le fauteuil', 'le canapé'], why: b('You sit on the other three.', 'On s’assoit sur les trois autres.') },
        { words: ['le jardin', 'le salon', 'la cuisine', 'la salle de bain'], why: b('The garden is outside. The others are rooms.', 'Le jardin est dehors. Les autres sont des pièces.') },
      ],
      learn: b('You sit **sur** une chaise and **sur** un canapé, but **dans** un fauteuil: its arms are around you.', 'On s’assoit **sur** une chaise et **sur** un canapé, mais **dans** un fauteuil : ses bras vous entourent.'),
    },
    {
      kind: 'talk', who: 'L’agent', prompt: b('Sofia visits a flat. Answer for her.', 'Sofia visite un appartement. Répondez à sa place.'),
      scene: b('She wants to know the floor, the price and the furniture.', 'Elle veut connaître l’étage, le prix et les meubles.'),
      turns: [
        { them: 'Bonjour ! Vous venez pour l’appartement ?' },
        { say: ['Oui, bonjour. Il est à quel étage ?', 'Oui, bonjour. Il est à quelle étagère ?', 'Oui, bonjour. Il est à quel plafond ?'], why: b('**Un étage** is a floor of a building, une étagère is a shelf, le plafond is the ceiling.', '**Un étage** est un niveau de l’immeuble. Une étagère porte des livres, le plafond est au-dessus de nous.') },
        { them: 'Au quatrième, mais il y a un ascenseur.' },
        { say: ['Parfait. Le loyer est de combien ?', 'Parfait. Le loisir est de combien ?', 'Parfait. Le lit est de combien ?'], why: b('**Le loyer** is the money you pay each month. Un loisir is a hobby.', '**Le loyer** est l’argent qu’on paie chaque mois. Un loisir est une activité du temps libre.') },
        { them: 'Six cents euros par mois.' },
        { say: ['L’appartement est meublé ?', 'L’appartement est un meuble ?', 'L’appartement est habillé ?'], why: b('**Meublé** means with furniture. Un meuble is one piece of furniture.', '**Meublé** veut dire avec des meubles.') },
        { them: 'Oui : il y a un lit, une table et un canapé.' },
        { say: ['Très bien. Je peux visiter la salle de bain ?', 'Très bien. Je peux rendre visite à la salle de bain ?', 'Très bien. Je peux inviter la salle de bain ?'], why: b('You **visit** a place: visiter. You pay a visit to a person: rendre visite à.', 'On **visite** un lieu, mais on rend visite à une personne.') },
      ],
      learn: b('In France, the ground floor is **le rez-de-chaussée** and le premier étage is one floor up. In Québec, **le premier étage** is often the ground floor.', 'En France, on entre par **le rez-de-chaussée**, et le premier étage est au-dessus. Au Québec, **le premier étage** est souvent au niveau de la rue.'),
    },
    {
      kind: 'cloze', look: 'ad', prompt: b('Complete the advert with the words below. Two are not needed.', 'Complétez l’annonce avec les mots proposés. Deux sont en trop.'),
      text: 'À LOUER\n\nAppartement de deux ___, au troisième ___, avec ascenseur.\n\nCuisine équipée : four, ___ et lave-vaisselle.\n\nGrande ___ avec un lit double. Salle de bain avec ___.\n\nLoyer : 650 euros par ___. Libre le 1er mars.',
      bank: ['escalier', 'voisin'],
      gaps: [
        { a: 'pièces', why: b('**Une pièce** is a room. Un deux-pièces has a living room and a bedroom.', '**Une pièce** : le salon, la chambre… On ne compte ni la cuisine, ni la salle de bain.') },
        { a: 'étage', why: b('Au troisième **étage**: three floors above the street.', 'Au troisième **étage** : trois niveaux au-dessus de la rue.') },
        { a: 'frigo', why: b('It is in the kitchen, with the oven: **le frigo**.', 'Il est dans la cuisine, avec le four : **le frigo**.') },
        { a: 'chambre', why: b('There is a double bed in it: **la chambre**.', 'Il y a un lit double : c’est **la chambre**.') },
        { a: 'douche', why: b('In the bathroom: **une douche**.', 'Dans la salle de bain : **une douche**.') },
        { a: 'mois', why: b('A rent is paid each month: par **mois**.', 'Un loyer se paie chaque mois : par **mois**.') },
      ],
      learn: b('Adverts save space: **appt** is appartement, **ét.** is étage, **asc.** is ascenseur, and **cc** (charges comprises) means that the shared bills are in the rent.', 'Les annonces gagnent de la place : **appt** pour appartement, **ét.** pour étage, **asc.** pour ascenseur et **cc** pour charges comprises.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 200,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Ce jus d’orange est bien froid : il était dans le ___.', options: ['frigo', 'four', 'canapé', 'tapis'], point: b('Kitchen words', 'Les mots de la cuisine'), why: b('**Le frigo** keeps food cold. Le four is hot.', '**Le frigo** garde les aliments au froid. Le four est chaud.') },
      { task: 'gap', level: 'A1', fr: 'L’ascenseur est en panne : prenez l’___.', options: ['escalier', 'étagère', 'armoire', 'entrée'], point: b('Words of the building', 'Les mots de l’immeuble'), why: b('No lift: you go up on foot, by **l’escalier**.', 'Sans ascenseur, on monte à pied, par **l’escalier**.') },
      { task: 'situation', level: 'A1', fr: 'Vous visitez un appartement. Vous voulez savoir combien vous allez payer chaque mois. Vous demandez :', options: ['Quel est le loyer ?', 'Quelle est la surface ?', 'Quel est l’étage ?', 'Où est la cuisine ?'], point: b('Renting a flat', 'Louer un appartement'), why: b('**Le loyer** is the price you pay each month.', '**Le loyer** est la somme qu’on paie chaque mois.') },
      { task: 'same', level: 'A1', fr: 'Il y a une boulangerie **près de** chez moi.', options: ['à côté de', 'loin de', 'au-dessus de', 'à l’intérieur de'], point: b('Where things are', 'Situer dans l’espace'), why: b('**Près de** means near, like **à côté de**. Loin de is the opposite.', '**Près de** a le même sens que **à côté de**. Loin de est le contraire.') },
    ],
  },
};

export default drill;
