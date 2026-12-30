// Chapters 5 to 8: the house, the animals, the body, the cold.
import { chapter, play, w } from './make';

const ROOM = [
  w('la maison', 'the house', 'maison'), w('la porte', 'the door', 'porte'), w('la fenêtre', 'the window', 'fenetre'), w('la table', 'the table', 'table'), w('la chaise', 'the chair', 'chaise'),
  w('le lit', 'the bed', 'lit'), w('la lampe', 'the lamp', 'lampe'), w('le tapis', 'the rug', 'tapis'), w('le canapé', 'the sofa', 'canape'),
];
const [MAISON, PORTE, FENETRE, TABLE, CHAISE, LIT, LAMPE, TAPIS, CANAPE] = ROOM;
const PLACES = [w('sur la table', 'on the table', 'chat-sur'), w('sous le lit', 'under the bed', 'chat-sous'), w('derrière la porte', 'behind the door', 'chat-derriere'), w('devant la fenêtre', 'in front of the window', 'chat-devant')];
export const MAISON_ = chapter('maison', {
  line: 'Filou est sur le toit !', there: 'Filou is on the roof!',
  story: 'Amina has looked in every room. Where can he be?',
  words: { fr: 'Dans la maison', en: 'In the house. Touch a thing to hear its name.', words: ROOM },
  talk: {
    fr: 'Sous le lit ?', en: 'Everyone is looking for Filou.',
    stage: { back: 'chambre', cast: [{ who: 'maman', x: 62, s: 0.7, right: [40, 100] }, { who: 'sam', x: 128, right: [100, 120], mood: 'wow' }], things: [['lit', 176, 74, 108]], cat: { pose: 'sit', x: 236, y: 117, s: 0.56 } },
    lines: [
      { who: 'maman', fr: 'Où est le chat ?', en: 'Where is the cat?' },
      { who: 'sam', fr: 'Le chat est sous le lit.', en: 'The cat is under the bed.' },
      { who: 'maman', fr: 'Le chat est dessus, pas dessous.', en: 'The cat is on top of it, not under it.' },
      { who: 'filou', fr: 'Je vois tout.', en: 'I can see everything.' },
    ],
  },
  secret: {
    kind: 'where', title: 'Où est le chat ?', en: 'Send Filou somewhere: he goes at once.',
    places: [{ id: 'sur', fr: 'sur la table', en: 'on the table' }, { id: 'sous', fr: 'sous le lit', en: 'under the bed' }, { id: 'derriere', fr: 'derrière la porte', en: 'behind the door' }, { id: 'devant', fr: 'devant la fenêtre', en: 'in front of the window' }],
    keep: 'Four little words, and you will always know where I am: sur, sous, derrière, devant.',
  },
  games: [
    play('spot', { scene: 'chambre', rounds: [LIT, FENETRE, CHAISE, PORTE, TAPIS, LAMPE, TABLE, CANAPE] }),
    play('hear', { rounds: PLACES, show: 4 }, ['Où est le chat ?', 'Listen, then touch the picture where he is.']),
    play('shadow', { rounds: [CHAISE, LAMPE, MAISON, LIT, TABLE] }),
  ],
  prize: w('la lampe', 'the lamp', 'lampe'),
});

const ANIMALS = [
  w('un chien', 'a dog', 'chien'), w('un lapin', 'a rabbit', 'lapin'), w('un oiseau', 'a bird', 'oiseau'), w('un cheval', 'a horse', 'cheval'), w('la vache', 'the cow', 'vache'), w('un canard', 'a duck', 'canard'),
  w('une souris', 'a mouse', 'souris'), w('une tortue', 'a tortoise', 'tortue'), w('le cochon', 'the pig', 'cochon'), w('la girafe', 'the giraffe', 'girafe'), w('le mouton', 'the sheep', 'mouton'), w('une grenouille', 'a frog', 'grenouille'),
];
const [CHIEN, LAPIN, OISEAU, CHEVAL, VACHE, CANARD, SOURIS, TORTUE, COCHON, GIRAFE, MOUTON, GRENOUILLE] = ANIMALS;
export const ANIMAUX = chapter('animaux', {
  line: 'Filou est sur le mouton !', there: 'Filou is on the sheep!',
  story: 'Filou has gone to stay with friends: the horse, the cow, the pig and the sheep. Who is hiding him?',
  words: { fr: 'Les amis de Filou', en: 'Filou’s friends. Touch an animal to hear its name.', words: ANIMALS },
  talk: {
    fr: 'À la ferme', en: 'Grandma has a farm.',
    stage: { back: 'ferme', cast: [{ who: 'mamie', x: 138, s: 0.68, right: [60, 80] }, { who: 'amina', x: 206, s: 0.74, left: [40, 60] }, { who: 'sam', x: 264, s: 0.74, mood: 'wow' }], front: [['lapin', 6, 124, 44], ['chien', 60, 112, 58]] },
    lines: [
      { who: 'mamie', fr: 'J’ai trois lapins et deux chats.', en: 'I have three rabbits and two cats.' },
      { who: 'amina', fr: 'J’aime les chats.', en: 'I like cats.' },
      { who: 'mamie', fr: 'N’aie pas peur, le chien est gentil.', en: 'Don’t be afraid, the dog is friendly.' },
      { who: 'sam', fr: 'Je suis content !', en: 'I am happy!' },
    ],
  },
  secret: {
    kind: 'homes', title: 'Un ou une ?', en: 'Each animal has its house. Touch it, and it runs home.',
    homes: [{ name: 'un', en: 'a, for some words', tone: 'blue' }, { name: 'une', en: 'a, for the others', tone: 'red' }],
    words: [{ ...CHIEN, home: 0 }, { ...SOURIS, home: 1 }, { ...LAPIN, home: 0 }, { ...TORTUE, home: 1 }, { ...GRENOUILLE, home: 1 }, { ...CANARD, home: 0 }],
    keep: 'In French, every animal and every thing is un or une. Learn the two together: une souris, un chat!',
  },
  games: [
    play('shadow', { rounds: [LAPIN, GIRAFE, TORTUE, CANARD, CHEVAL, COCHON] }),
    play('pairs', { words: [VACHE, MOUTON, GRENOUILLE, OISEAU, SOURIS, CHIEN] }, ['Les paires', 'Turn over two cards: an animal and its name.']),
    play('spell', { words: [{ pre: 'un ', word: 'chien', en: 'a dog', pic: 'chien' }, { pre: 'la ', word: 'vache', en: 'the cow', pic: 'vache' }, { pre: 'un ', word: 'lapin', en: 'a rabbit', pic: 'lapin' }, { pre: 'un ', word: 'canard', en: 'a duck', pic: 'canard' }, { pre: 'une ', word: 'souris', en: 'a mouse', pic: 'souris' }] }),
  ],
  prize: w('un lapin', 'a rabbit', 'lapin'),
});

const BODY = [
  w('la tête', 'the head', 'tete'), w('les cheveux', 'the hair', 'cheveux'), w('les yeux', 'the eyes', 'yeux'), w('le nez', 'the nose', 'nez'), w('la bouche', 'the mouth', 'bouche'), w('les dents', 'the teeth', 'dents'),
  w('les oreilles', 'the ears', 'oreilles'), w('le bras', 'the arm', 'bras'), w('la main', 'the hand', 'main'), w('le ventre', 'the tummy', 'ventre'), w('la jambe', 'the leg', 'jambe'), w('le pied', 'the foot', 'pied'),
];
const [, CHEVEUX, YEUX, NEZ, BOUCHE, , OREILLES, , MAIN, VENTRE, , PIED] = BODY;
export const CORPS = chapter('corps', {
  line: 'Filou est dans le bain !', there: 'Filou is in the bath!',
  story: 'Amina is brushing her teeth. Cats do not like water. So what is moving in the foam?',
  words: { fr: 'De la tête aux pieds', en: 'From head to toe. Touch a word, then touch it on yourself.', words: BODY },
  talk: {
    fr: 'On joue au docteur', en: 'Sam is the doctor, and Amina is very, very ill.',
    stage: { back: 'bain', cast: [{ who: 'sam', x: 86, right: [70, 60] }, { who: 'amina', x: 214, left: [130, 210], mood: 'sad' }], things: [], cat: { pose: 'sit', x: 150, y: 172, s: 0.56, mood: 'look' } },
    lines: [
      { who: 'sam', fr: 'Bonjour !', en: 'Hello!' },
      { who: 'sam', fr: 'Où avez-vous mal exactement ?', en: 'Where does it hurt exactly?' },
      { who: 'amina', fr: 'J’ai mal à la tête.', en: 'My head hurts.' },
      { who: 'amina', fr: 'J’ai mal à la gorge.', en: 'My throat hurts.' },
      { who: 'sam', fr: 'Je me lave les mains.', en: 'I am washing my hands.' },
    ],
  },
  secret: {
    kind: 'homes', title: 'Le, la, les', en: 'Three ways to say “the”. Send each word home.',
    homes: [{ name: 'le', en: 'one', tone: 'blue' }, { name: 'la', en: 'one', tone: 'red' }, { name: 'les', en: 'two or more', tone: 'gold' }],
    words: [{ ...NEZ, home: 0 }, { ...YEUX, home: 2 }, { ...MAIN, home: 1 }, { ...OREILLES, home: 2 }, { ...PIED, home: 0 }, { ...BOUCHE, home: 1 }],
    keep: 'One nose is le nez, one mouth is la bouche. As soon as there are two or more, it is always les: les yeux, les dents.',
  },
  games: [
    play('spot', { scene: 'corps', rounds: [NEZ, MAIN, YEUX, PIED, BOUCHE, VENTRE, OREILLES, CHEVEUX] }, ['Cherche et trouve', 'Listen, then touch it on Amina.']),
    play('stick', { onto: 'bonhomme', rounds: [w('les yeux', 'the eyes', 'yeux'), w('le nez', 'the nose', 'carotte'), BOUCHE, w('le bras', 'the arm', 'bras-bois'), w('une écharpe', 'a scarf', 'echarpe'), w('un chapeau', 'a hat', 'chapeau')], more: [PIED, OREILLES] }, ['Le bonhomme de neige', 'Listen, then give the snowman what he needs.']),
    play('spell', { words: [{ pre: 'le ', word: 'nez', en: 'the nose', pic: 'nez' }, { pre: 'la ', word: 'main', en: 'the hand', pic: 'main' }, { pre: 'le ', word: 'pied', en: 'the foot', pic: 'pied' }, { pre: 'la ', word: 'tête', en: 'the head', pic: 'tete' }, { pre: 'les ', word: 'dents', en: 'the teeth', pic: 'dents' }] }),
  ],
  prize: w('la main', 'the hand: high five!', 'main'),
});

const CLOTHES = [
  w('un manteau', 'a coat', 'manteau'), w('un bonnet', 'a woolly hat', 'bonnet'), w('une écharpe', 'a scarf', 'echarpe'), w('des bottes', 'boots', 'bottes'), w('des gants', 'gloves', 'gants'),
  w('un pull', 'a jumper', 'pull'), w('une robe', 'a dress', 'robe'), w('un pantalon', 'trousers', 'pantalon'), w('un parapluie', 'an umbrella', 'parapluie'),
];
const [MANTEAU, BONNET, ECHARPE, BOTTES, GANTS, PULL, ROBE, PANTALON, PARAPLUIE] = CLOTHES;
const WEATHER = [
  w('Il fait beau.', 'It is a fine day.', 'il-fait-beau', 'il fait beau'), w('Il pleut.', 'It is raining.', 'il-pleut', 'il pleut'), w('Il neige.', 'It is snowing.', 'il-neige', 'il neige'),
  w('Il fait chaud.', 'It is hot.', 'il-fait-chaud', 'il fait chaud'), w('Il fait très froid !', 'It is very cold!', 'il-fait-froid'), w('le vent', 'the wind', 'vent'),
];
export const HABITS = chapter('habits', {
  line: 'Filou est sur le bonhomme de neige !', there: 'Filou is on the snowman!',
  story: 'It is snowing! Amina has made a snowman, with a scarf and a tall black hat. A hat that purrs…',
  words: { fr: 'Je m’habille', en: 'I get dressed. Touch what you want to wear.', words: CLOTHES },
  talk: {
    fr: 'Il va neiger !', en: 'Mum looks at the sky.',
    stage: { back: 'neige', cast: [{ who: 'maman', x: 92, s: 0.72, right: [60, 80], hold: 'manteau' }, { who: 'amina', x: 208, left: [110, 160], hat: 'bonnet' }], cat: { pose: 'peek', x: 264, y: 172, s: 0.62 } },
    lines: [
      { who: 'maman', fr: 'Prends ton manteau, il fait froid.', en: 'Take your coat, it is cold.' },
      { who: 'maman', fr: 'Regarde, il va neiger !', en: 'Look, it is going to snow!', say: 'regarde, il va neiger !' },
      { who: 'amina', fr: 'J’aime l’hiver.', en: 'I like winter.' },
      { who: 'maman', fr: 'N’oubliez pas vos gants.', en: 'Don’t forget your gloves.' },
    ],
  },
  secret: { kind: 'weather', title: 'Quel temps fait-il ?', en: 'What is the weather like? Touch a sky, and look at Amina.', words: WEATHER, keep: 'It is hot, it is raining, it is snowing: in French the weather nearly always starts with il.' },
  games: [
    play('stick', { onto: 'amina', rounds: [BOTTES, MANTEAU, ECHARPE, BONNET, GANTS], more: [PARAPLUIE, ROBE, PANTALON] }, ['Habille Amina', 'Amina is cold! Listen, then give her what she asks for.']),
    play('hear', { rounds: WEATHER, show: 4 }, ['Quel temps fait-il ?', 'Listen, then touch the right window.']),
    play('pairs', { words: [PULL, ROBE, PANTALON, PARAPLUIE, BONNET, BOTTES] }, ['Les paires', 'Turn over two cards: a word and what you wear.']),
  ],
  prize: w('un bonnet', 'a woolly hat', 'bonnet'),
});
