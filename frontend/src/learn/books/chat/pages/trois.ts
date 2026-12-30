// Chapters 9 to 12: food, school, games, and the party.
import { chapter, play, w } from './make';
import { NUMBERS } from './un';

const FOOD = [
  w('le pain', 'bread', 'pain'), w('le fromage', 'cheese', 'fromage'), w('le lait', 'milk', 'lait'), w('l’eau', 'water', 'eau'), w('une pomme', 'an apple', 'pomme'), w('la fraise', 'the strawberry', 'fraise'),
  w('un œuf', 'an egg', 'oeuf'), w('la soupe', 'soup', 'soupe'), w('un croissant', 'a croissant', 'croissant'), w('une glace', 'an ice cream', 'glace'), w('le gâteau', 'the cake', 'gateau'), w('la confiture', 'jam', 'confiture'),
];
const [PAIN, FROMAGE, LAIT, EAU, POMME, FRAISE, OEUF, SOUPE, CROISSANT, GLACE, GATEAU, CONFITURE] = FOOD;
export const MANGER = chapter('manger', {
  line: 'Filou est derrière les pommes !', there: 'Filou is behind the apples!',
  story: 'It is market day. Amina is buying bread and cheese. Someone at the stall has smelled the cheese too…',
  words: { fr: 'J’ai faim !', en: 'I’m hungry! Touch what you would like.', words: FOOD },
  talk: {
    fr: 'Au marché', en: 'Amina buys the bread.',
    stage: { back: 'marche', cast: [{ who: 'seller', x: 216, s: 0.72, left: [60, 90] }, { who: 'amina', x: 62, right: [90, 110] }], front: [['table', 128, 96, 84], ['pain', 136, 78, 42], ['fromage', 170, 84, 32]] },
    lines: [
      { who: 'seller', fr: 'Qu’est-ce que je vous sers ?', en: 'What can I get you?' },
      { who: 'amina', fr: 'Je voudrais du pain, s’il vous plaît.', en: 'I would like some bread, please.' },
      { who: 'seller', fr: 'Voilà ! Et avec ceci ?', en: 'Here you are! Anything else?' },
      { who: 'amina', fr: 'Merci beaucoup !', en: 'Thank you very much!' },
    ],
  },
  secret: {
    kind: 'magic', title: 'Le mot magique', en: 'Choose something, then say the magic word.',
    ask: 'Je voudrais', askEn: 'I would like', please: w('S’il vous plaît !', 'please', '', 's’il vous plaît'), thanks: w('Merci beaucoup !', 'thank you very much', ''),
    foods: [POMME, CROISSANT, GLACE, OEUF, w('un gâteau', 'a cake', 'gateau', 'le gâteau'), w('une fraise', 'a strawberry', 'fraise', 'la fraise')],
    keep: 'S’il vous plaît is for a grown-up you do not know. To a friend, say s’il te plaît.',
  },
  games: [
    play('stick', { onto: 'panier', rounds: [PAIN, FROMAGE, POMME, LAIT, FRAISE, OEUF], more: [SOUPE, GLACE] }, ['Le panier', 'Listen, then put it in the basket.']),
    play('hear', { rounds: [CROISSANT, EAU, GLACE, CONFITURE, SOUPE, GATEAU], more: [PAIN, LAIT, FROMAGE], show: 6 }, ['Écoute et trouve', 'Listen, then touch what you hear.']),
    play('spell', { words: [{ pre: 'le ', word: 'pain', en: 'bread', pic: 'pain' }, { pre: 'le ', word: 'lait', en: 'milk', pic: 'lait' }, { pre: 'une ', word: 'pomme', en: 'an apple', pic: 'pomme' }, { pre: 'une ', word: 'glace', en: 'an ice cream', pic: 'glace' }, { pre: 'la ', word: 'soupe', en: 'soup', pic: 'soupe' }] }),
  ],
  prize: w('une glace', 'an ice cream', 'glace'),
});

const SCHOOL = [
  w('l’école', 'school', 'ecole'), w('un crayon', 'a pencil', 'crayon'), w('un stylo', 'a pen', 'stylo'), w('le livre', 'the book', 'livre'), w('un cahier', 'an exercise book', 'cahier'),
  w('une gomme', 'an eraser', 'gomme'), w('des ciseaux', 'scissors', 'ciseaux'), w('un sac', 'a bag', 'sac'), w('une trousse', 'a pencil case', 'trousse'),
];
const [ECOLE, CRAYON, STYLO, LIVRE, CAHIER, GOMME, CISEAUX, SAC] = SCHOOL;
const DAYS = [['lundi', 'Monday'], ['mardi', 'Tuesday'], ['mercredi', 'Wednesday'], ['jeudi', 'Thursday'], ['vendredi', 'Friday'], ['samedi', 'Saturday'], ['dimanche', 'Sunday']];
const DOES: [string, string][] = [['chaise', 'He sleeps on my chair.'], ['souris', 'He looks for a mouse.'], ['ballon', 'He runs after a balloon.'], ['lait', 'He drinks the milk.'], ['poisson', 'He says good morning to the fish.'], ['carte', 'He sits on my homework.'], ['lit', 'He rests. He is very tired.']];
export const ECOLE_ = chapter('ecole', {
  line: 'Filou est dans le sac !', there: 'Filou is in the school bag!',
  story: 'This morning, Amina’s school bag is very heavy. And now it is wriggling, right next to the teacher.',
  words: { fr: 'Les mots de l’école', en: 'School words. Touch a thing to hear its name.', words: SCHOOL },
  talk: {
    fr: 'En classe', en: 'The teacher asks for a drawing.',
    stage: { back: 'classe', cast: [{ who: 'teacher', x: 66, s: 0.7, right: [100, 120] }, { who: 'amina', x: 158, s: 0.74, right: [50, 90] }, { who: 'sam', x: 236, s: 0.74, left: [50, 90], hold: 'crayon' }] },
    lines: [
      { who: 'teacher', fr: 'Dessine un chat.', en: 'Draw a cat.' },
      { who: 'amina', fr: 'Tu as une gomme ?', en: 'Do you have an eraser?' },
      { who: 'sam', fr: 'Oui, j’en ai une dans ma trousse.', en: 'Yes, I have one in my pencil case.' },
      { who: 'amina', fr: 'Tu as un stylo bleu ?', en: 'Do you have a blue pen?' },
      { who: 'sam', fr: 'Je te prête mon crayon si tu veux.', en: 'I can lend you my pencil if you like.' },
    ],
  },
  secret: {
    kind: 'week', title: 'La semaine de Filou', en: 'Filou’s week. Touch a day to hear it.',
    days: DAYS.map(([fr, en], i) => ({ ...w(fr, en, DOES[i][0]), does: DOES[i][1] })),
    keep: 'The French week starts on lundi, and the days are written without a capital letter.',
  },
  games: [
    play('stick', { onto: 'sac', rounds: [LIVRE, CRAYON, GOMME, CAHIER, CISEAUX, STYLO], more: [w('le fromage', 'cheese', 'fromage'), w('un canard', 'a duck', 'canard')] }, ['Le sac d’école', 'Listen, then put it in the bag.']),
    play('train', { items: DAYS.map(([fr, en]) => w(fr, en, '')) }, ['Le train de la semaine', 'Touch the days in order. Monday goes first.']),
    play('shadow', { rounds: [CISEAUX, SAC, CRAYON, ECOLE, LIVRE] }),
  ],
  prize: w('un crayon', 'a pencil', 'crayon'),
});

const DO = [
  w('jouer', 'to play', 'jouer'), w('courir', 'to run', 'courir'), w('nager', 'to swim', 'nager'), w('dormir', 'to sleep', 'dormir'), w('manger', 'to eat', 'manger'),
  w('lire', 'to read', 'lire'), w('chanter', 'to sing', 'chanter'), w('écrire', 'to write', 'ecrire'), w('marcher', 'to walk', 'marcher'),
];
const [JOUER, COURIR, NAGER, DORMIR, MANGER_, LIRE, CHANTER, ECRIRE, MARCHER] = DO;
export const JOUER_ = chapter('jouer', {
  line: 'Filou est dans l’arbre !', there: 'Filou is in the tree!',
  story: 'Amina is swinging, Sam is running. Look up!',
  words: { fr: 'Je bouge, je joue', en: 'I move, I play. Touch a picture to hear what they do.', words: DO },
  talk: {
    fr: 'Au parc', en: 'What a fine day!',
    stage: { back: 'parc', cast: [{ who: 'maman', x: 52, s: 0.7, right: [70, 100] }, { who: 'sam', x: 142, right: [70, 100], legs: 'walk' }, { who: 'amina', x: 210, y: 154, left: [140, 170], right: [140, 170], legs: 'jump' }], cat: { pose: 'sit', x: 262, y: 62, s: 0.46, mood: 'look' } },
    lines: [
      { who: 'maman', fr: 'Il fait beau et chaud.', en: 'It is warm and sunny.' },
      { who: 'sam', fr: 'Tu veux venir avec nous ?', en: 'Do you want to come with us?' },
      { who: 'amina', fr: 'On y va !', en: 'Let’s go!' },
      { who: 'maman', fr: 'Attention, tu vas tomber !', en: 'Careful, you are going to fall!' },
    ],
  },
  secret: {
    kind: 'homes', title: 'J’aime, je n’aime pas', en: 'What does Filou like? Touch, and he will tell you.',
    homes: [{ name: 'J’aime', en: 'I like', tone: 'green' }, { name: 'Je n’aime pas', en: 'I don’t like', tone: 'gold' }],
    words: [{ ...MANGER_, home: 0 }, { ...NAGER, home: 1 }, { ...DORMIR, home: 0 }, { ...JOUER, home: 0 }, { ...ECRIRE, home: 1 }, { ...COURIR, home: 0 }],
    keep: 'J’aime manger. To say the opposite, put the verb between n’ and pas: je n’aime pas nager. Brrr!',
  },
  games: [
    play('hear', { rounds: [COURIR, DORMIR, MANGER_, LIRE, MARCHER, NAGER], more: [CHANTER, JOUER], show: 4 }, ['Écoute et trouve', 'Listen, then touch who is doing it.']),
    play('pairs', { words: [JOUER, CHANTER, ECRIRE, LIRE, DORMIR, COURIR] }),
    play('spell', { words: [{ pre: '', word: 'lire', en: 'to read', pic: 'lire' }, { pre: '', word: 'jouer', en: 'to play', pic: 'jouer' }, { pre: '', word: 'nager', en: 'to swim', pic: 'nager' }, { pre: '', word: 'dormir', en: 'to sleep', pic: 'dormir' }, { pre: '', word: 'manger', en: 'to eat', pic: 'manger' }] }),
  ],
  prize: w('jouer', 'to play', 'jouer'),
});

const PARTY = [
  w('la fête', 'the party', 'fete'), w('un anniversaire', 'a birthday', 'anniversaire'), w('le gâteau', 'the cake', 'gateau'), w('une bougie', 'a candle', 'bougie'), w('un cadeau', 'a present', 'cadeau'),
  w('le ballon', 'the balloon', 'ballon'), w('la musique', 'music', 'musique'), w('une carte', 'a card', 'carte'), w('une fleur', 'a flower', 'fleur'),
];
const [, , CAKE, BOUGIE, CADEAU, BALLON, MUSIQUE, CARTE, FLEUR] = PARTY;
export const FETE = chapter('fete', {
  line: 'Filou est sur le cadeau !', there: 'Filou is on the present!',
  story: 'Amina is eight today! There are flags, a cake, the whole family. Only one guest is still missing…',
  words: { fr: 'C’est la fête !', en: 'It’s party time! Touch a picture to hear the word.', words: PARTY },
  talk: {
    fr: 'Joyeux anniversaire !', en: 'The candles are lit.',
    stage: { back: 'fete', cast: [{ who: 'mamie', x: 60, s: 0.68, right: [70, 110] }, { who: 'amina', x: 150, left: [130, 160], right: [130, 160], hat: 'fete' }, { who: 'sam', x: 236, left: [70, 110], hat: 'fete' }], front: [['gateau', 116, 118, 66]], cat: { pose: 'peek', x: 274, y: 172, s: 0.6 } },
    lines: [
      { who: 'mamie', fr: 'Tout est prêt pour la fête.', en: 'Everything is ready for the party.' },
      { who: 'sam', fr: 'Joyeux anniversaire !', en: 'Happy birthday!' },
      { who: 'amina', fr: 'Merci beaucoup !', en: 'Thank you very much!' },
      { who: 'amina', fr: 'J’ai huit ans.', en: 'I am eight.' },
    ],
  },
  secret: {
    kind: 'box', title: 'Qu’est-ce que c’est ?', en: 'What is it? This present is moving all by itself.',
    lines: [
      { who: 'filou', fr: 'Me voici !', en: 'Here I am!' },
      { who: 'amina', fr: 'Je suis très contente de te voir !', en: 'I am very happy to see you!' },
      { who: 'sam', fr: 'Joyeux anniversaire !', en: 'Happy birthday!' },
    ],
    keep: 'You have looked for me twelve times, in French. Now you can play it again with a friend: où est le chat ?',
  },
  games: [
    play('count', { names: NUMBERS, rounds: [
      { pic: 'bougie', en: 'How many candles are there?', n: 8, among: [7, 8, 9] },
      { pic: 'cadeau', en: 'How many presents are there?', n: 4, among: [3, 4, 5] },
      { pic: 'fraise', en: 'How many strawberries are there?', n: 9, among: [6, 8, 9] },
      { pic: 'ballon', en: 'How many balloons are there?', n: 6, among: [5, 6, 10] },
    ] }),
    play('spot', { scene: 'fete', rounds: [CADEAU, BALLON, CAKE, FLEUR, MUSIQUE, CARTE, BOUGIE] }),
    play('reply', { rounds: [
      { who: 'mamie', fr: 'Joyeux anniversaire !', en: 'Happy birthday!', options: [w('Merci beaucoup !', 'Thank you very much!', ''), w('Au revoir !', 'Goodbye!', ''), w('J’ai mal à la tête.', 'My head hurts.', '')], ok: 0 },
      { who: 'sam', fr: 'Tu as quel âge ?', en: 'How old are you?', options: [w('Je m’appelle Amina.', 'My name is Amina.', ''), w('J’ai huit ans.', 'I am eight.', ''), w('J’aime les chats.', 'I like cats.', '')], ok: 1 },
      { who: 'maman', fr: 'Où est le chat ?', en: 'Where is the cat?', options: [w('Le chat est sous le lit.', 'The cat is under the bed.', ''), w('J’aime l’hiver.', 'I like winter.', ''), w('Joyeux anniversaire !', 'Happy birthday!', '')], ok: 0 },
      { who: 'seller', fr: 'Qu’est-ce que je vous sers ?', en: 'What can I get you?', options: [w('J’ai un chat. Le chat s’appelle Filou.', 'I have a cat. The cat’s name is Filou.', ''), w('Je me lave les mains.', 'I am washing my hands.', ''), w('Je voudrais du pain, s’il vous plaît.', 'I would like some bread, please.', '')], ok: 2 },
      { who: 'sam', fr: 'Tu as une gomme ?', en: 'Do you have an eraser?', options: [w('J’ai sept ans.', 'I am seven.', ''), w('Oui, j’en ai une dans ma trousse.', 'Yes, I have one in my pencil case.', ''), w('Il fait beau et chaud.', 'It is warm and sunny.', '')], ok: 1 },
      { who: 'sam', fr: 'Au revoir !', en: 'Goodbye!', options: [w('À bientôt !', 'See you soon!', ''), w('Bonjour !', 'Hello!', ''), w('J’ai faim !', 'I’m hungry!', '')], ok: 0 },
    ] }, ['Que dis-tu ?', 'The last game! What do you answer?']),
  ],
  prize: w('le gâteau', 'the cake', 'anniversaire'),
});
