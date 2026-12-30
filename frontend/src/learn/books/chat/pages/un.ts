// Chapters 1 to 4: hello, the numbers, the colours, the family.
import { chapter, play, w } from './make';

const HELLO = [
  w('bonjour', 'hello', 'dit-bonjour'), w('salut', 'hi', 'dit-salut'), w('au revoir', 'goodbye', 'dit-au-revoir'),
  w('merci', 'thank you', 'dit-merci'), w('oui', 'yes', 'dit-oui'), w('non', 'no', 'dit-non'),
];
export const BONJOUR = chapter('bonjour', {
  line: 'Filou est derrière le buisson !', there: 'Filou is behind the bush!',
  story: 'Amina wants to show her cat, Filou, to her new friend Sam. But where is he?',
  words: { fr: 'Les mots gentils', en: 'The kind words. Touch one to hear it.', words: HELLO },
  talk: {
    fr: 'Salut !', en: 'Amina meets Sam in the garden.',
    stage: { back: 'jardin', cast: [{ who: 'sam', x: 92, right: [118, 160] }, { who: 'amina', x: 204, left: [40, 70] }], cat: { pose: 'peek', x: 266, y: 172, s: 0.7 } },
    lines: [
      { who: 'sam', fr: 'Salut !', en: 'Hi!' },
      { who: 'sam', fr: 'Je m’appelle Sam. Et toi ?', en: 'My name is Sam. And you?' },
      { who: 'amina', fr: 'Je m’appelle Amina.', en: 'My name is Amina.' },
      { who: 'amina', fr: 'J’ai un chat. Le chat s’appelle Filou.', en: 'I have a cat. The cat’s name is Filou.' },
      { who: 'sam', fr: 'Où est ton chat ?', en: 'Where is your cat?' },
    ],
  },
  secret: {
    kind: 'homes', title: 'Bonjour ou salut ?', en: 'Who do you meet? Touch them, and they go into the right house.',
    keep: 'Bonjour is for everyone. Salut is for your friends and your family, and it says two things: hi, and bye!',
    homes: [{ name: 'Bonjour !', en: 'to grown-ups you do not know', tone: 'blue' }, { name: 'Salut !', en: 'to friends and family', tone: 'red' }],
    words: [
      { ...w('madame', 'a lady', 'dame', 'Bonjour, madame !'), home: 0 }, { ...w('Sam', 'a friend', 'sam', 'Salut !'), home: 1 }, { ...w('monsieur', 'a gentleman', 'monsieur', 'Bonjour, monsieur !'), home: 0 },
      { ...w('mon frère', 'my brother', 'frere'), home: 1 }, { ...w('ma sœur', 'my sister', 'soeur'), home: 1 },
    ],
  },
  games: [
    play('hear', { rounds: HELLO, show: 4 }),
    play('reply', { rounds: [
      { who: 'sam', fr: 'Bonjour !', en: 'Hello!', options: [w('Salut !', 'Hi!', ''), w('Au revoir !', 'Goodbye!', ''), w('Merci beaucoup !', 'Thank you very much!', '')], ok: 0 },
      { who: 'sam', fr: 'Je m’appelle Sam. Et toi ?', en: 'My name is Sam. And you?', options: [w('Au revoir !', 'Goodbye!', ''), w('Je m’appelle Amina.', 'My name is Amina.', ''), w('Merci beaucoup !', 'Thank you very much!', '')], ok: 1 },
      { who: 'maman', fr: 'Ça va ?', en: 'How are you?', options: [w('Je m’appelle Amina.', 'My name is Amina.', ''), w('Au revoir !', 'Goodbye!', ''), w('Ça va !', 'I’m fine!', '', 'ça va')], ok: 2 },
      { who: 'mamie', fr: 'Joyeux anniversaire !', en: 'Happy birthday!', options: [w('Merci beaucoup !', 'Thank you very much!', ''), w('Bonjour !', 'Hello!', ''), w('Au revoir !', 'Goodbye!', '')], ok: 0 },
      { who: 'sam', fr: 'Au revoir !', en: 'Goodbye!', options: [w('Bonjour !', 'Hello!', ''), w('À bientôt !', 'See you soon!', ''), w('Je m’appelle Amina.', 'My name is Amina.', '')], ok: 1 },
    ] }),
    play('pairs', { words: HELLO }),
  ],
  prize: w('une fleur', 'a flower', 'fleur'),
});

export const NUMBERS = ['un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'];
const DIGITS = NUMBERS.map((n, i) => w(n, ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][i], `n${i + 1}`));
export const NOMBRES = chapter('nombres', {
  line: 'Filou est derrière le trois !', there: 'Filou is behind the three!',
  story: 'Hide and seek! Amina shuts her eyes and counts to ten. Filou has already found a place…',
  words: { fr: 'Je compte jusqu’à dix', en: 'I count to ten. Touch a number to hear it.', words: DIGITS },
  talk: {
    fr: 'Tu as quel âge ?', en: 'How old are they?',
    stage: { back: 'chemin', cast: [{ who: 'sam', x: 84, right: [70, 110] }, { who: 'amina', x: 214, left: [110, 160] }], cat: { pose: 'side', x: 150, y: 172, s: 0.6 } },
    lines: [
      { who: 'sam', fr: 'Tu as quel âge ?', en: 'How old are you?' },
      { who: 'amina', fr: 'J’ai sept ans.', en: 'I am seven.' },
      { who: 'amina', fr: 'Et toi ?', en: 'And you?' },
      { who: 'sam', fr: 'J’ai huit ans.', en: 'I am eight.' },
      { who: 'sam', fr: 'Un, deux, trois, quatre, cinq…', en: 'One, two, three, four, five…', say: 'un, deux, trois, quatre, cinq' },
    ],
  },
  secret: { kind: 'age', title: 'J’ai sept ans', en: 'How many candles are on your cake?', numbers: DIGITS, keep: 'In French you do not say that you are seven. You have seven years, like seven sweets in your pocket!' },
  rhyme: {
    talk: {
      fr: 'Un, deux, trois, nous irons au bois', en: 'A rhyme to count with. Say it with them!', play: 'Listen to the rhyme',
      stage: { back: 'bois', cast: [{ who: 'sam', x: 96, right: [130, 165], legs: 'walk' }, { who: 'amina', x: 196, left: [24, 40], right: [130, 165], hold: 'cerise' }], front: [['panier', 128, 122, 56]], cat: { pose: 'sit', x: 262, y: 172, s: 0.6 } },
      lines: [
        { who: 'amina', fr: 'Un, deux, trois, nous irons au bois,', en: 'One, two, three, we will go to the wood,' },
        { who: 'sam', fr: 'Quatre, cinq, six, cueillir des cerises,', en: 'Four, five, six, to pick some cherries,' },
        { who: 'amina', fr: 'Sept, huit, neuf, dans mon panier neuf,', en: 'Seven, eight, nine, in my new basket,' },
        { who: 'sam', fr: 'Dix, onze, douze, elles seront toutes rouges.', en: 'Ten, eleven, twelve, they will all be red.' },
      ],
    },
    secret: { kind: 'cherries', title: 'Dix cerises', en: 'Ten cherries. Pick them, and count aloud!', numbers: DIGITS, keep: 'Neuf is nine, and neuf is also new: dans mon panier neuf, in my new basket.' },
  },
  games: [
    play('count', { names: NUMBERS, rounds: [
      { pic: 'ballon', en: 'How many balloons are there?', n: 3, among: [2, 3, 4] },
      { pic: 'etoile', en: 'How many stars are there?', n: 5, among: [4, 5, 6] },
      { pic: 'poisson', en: 'How many fish are there?', n: 7, among: [6, 7, 9] },
      { pic: 'fleur', en: 'How many flowers are there?', n: 10, among: [8, 9, 10] },
    ] }),
    play('train', { items: DIGITS }, ['Le petit train', 'Touch the numbers in order, from one to ten.']),
    play('hear', { rounds: [DIGITS[1], DIGITS[5], DIGITS[3], DIGITS[8], DIGITS[6], DIGITS[9]], more: [DIGITS[0], DIGITS[2], DIGITS[4], DIGITS[7]], show: 4 }, ['Écoute et trouve', 'Listen, then touch the right number.']),
  ],
  prize: w('une étoile', 'a star', 'etoile'),
});

const COLOURS = [['rouge', 'red'], ['bleu', 'blue'], ['jaune', 'yellow'], ['vert', 'green'], ['orange', 'orange'], ['rose', 'pink'], ['noir', 'black'], ['blanc', 'white'], ['marron', 'brown']].map(([fr, en]) => w(fr, en, `pot-${fr}`));
export const COULEURS = chapter('couleurs', {
  line: 'Filou est derrière le tableau !', there: 'Filou is behind the painting!',
  story: 'Amina is painting a rainbow. Oh! It has two ears…',
  words: { fr: 'Les pots de peinture', en: 'The paint pots. Touch one to hear its colour.', words: COLOURS },
  talk: {
    fr: 'Ma couleur préférée', en: 'Sam and Amina choose a colour.',
    stage: { back: 'atelier', cast: [{ who: 'sam', x: 76, right: [60, 90], hold: 'pot-rouge' }, { who: 'amina', x: 226, left: [100, 140] }], front: [['pot-bleu', 128, 140, 32], ['pot-jaune', 160, 142, 30]] },
    lines: [
      { who: 'sam', fr: 'Bravo ! Tu as choisi quelle couleur ?', en: 'Well done! Which colour did you choose?' },
      { who: 'amina', fr: 'Ma couleur préférée, c’est le bleu.', en: 'My favourite colour is blue.' },
      { who: 'sam', fr: 'C’est rouge.', en: 'This is red.' },
      { who: 'amina', fr: 'C’est bleu !', en: 'This is blue!' },
      { who: 'sam', fr: 'J’ai un ballon rouge.', en: 'I have a red ball.' },
    ],
  },
  secret: {
    kind: 'mix', title: 'Deux couleurs en font une', en: 'Two colours make a new one. Mix them!',
    mixes: [{ a: 'bleu', b: 'jaune', to: 'vert', en: 'green' }, { a: 'rouge', b: 'jaune', to: 'orange', en: 'orange' }, { a: 'rouge', b: 'blanc', to: 'rose', en: 'pink' }, { a: 'rouge', b: 'vert', to: 'marron', en: 'brown' }],
    keep: 'The colour comes after the thing: un ballon rouge is “a balloon red”.',
  },
  games: [
    play('hear', { rounds: [COLOURS[0], COLOURS[3], COLOURS[1], COLOURS[7], COLOURS[2], COLOURS[6]], more: [COLOURS[4], COLOURS[5], COLOURS[8]], show: 6 }, ['Écoute et trouve', 'Listen, then touch the right colour.']),
    play('paint', { picture: 'montgolfiere', parts: [
      { id: 'ciel', fr: 'bleu', en: 'the sky' }, { id: 'soleil', fr: 'jaune', en: 'the sun' }, { id: 'herbe', fr: 'vert', en: 'the grass' }, { id: 'gauche', fr: 'rouge', en: 'the balloon' },
      { id: 'milieu', fr: 'orange', en: 'the balloon' }, { id: 'droite', fr: 'rouge', en: 'the balloon' }, { id: 'panier', fr: 'marron', en: 'the basket' }, { id: 'fleur', fr: 'rose', en: 'the flower' },
    ] }),
    play('pairs', { words: [COLOURS[4], COLOURS[5], COLOURS[6], COLOURS[7], COLOURS[8], COLOURS[3]] }, ['Les paires', 'Turn over two cards: a colour and its pot.']),
  ],
  prize: w('un oiseau', 'a bird', 'oiseau'),
});

const FAMILY = [w('maman', 'mum', 'maman'), w('papa', 'dad', 'papa'), w('mamie', 'grandma', 'mamie'), w('papi', 'grandpa', 'papi'), w('ma sœur', 'my sister', 'soeur'), w('mon frère', 'my brother', 'frere')];
export const FAMILLE = chapter('famille', {
  line: 'Filou est dans le cadre !', there: 'Filou is in the frame!',
  story: 'Smile, everyone! But somebody is missing…',
  words: { fr: 'Ma famille', en: 'My family. Touch a picture to hear who it is.', words: FAMILY },
  talk: {
    fr: 'Voici ma famille.', en: 'Amina shows her family to Sam.',
    stage: { back: 'salon', cast: [{ who: 'frere', x: 74, s: 0.62 }, { who: 'maman', x: 146, s: 0.7, right: [30, 120], left: [30, 120], baby: true }, { who: 'amina', x: 226, left: [70, 80] }] },
    lines: [
      { who: 'amina', fr: 'Voici ma famille.', en: 'This is my family.' },
      { who: 'amina', fr: 'Je te présente mon frère.', en: 'This is my brother.' },
      { who: 'frere', fr: 'Ma sœur s’appelle Inès.', en: 'My sister’s name is Inès.' },
      { who: 'maman', fr: 'Chut, le bébé est en train de dormir.', en: 'Shh, the baby is sleeping.' },
    ],
  },
  secret: {
    kind: 'homes', title: 'Mon ou ma ?', en: 'Two ways to say “my”. Touch each one to send them home.',
    homes: [{ name: 'mon', en: 'my, for a boy or a man', tone: 'blue' }, { name: 'ma', en: 'my, for a girl or a woman', tone: 'red' }],
    words: [
      { ...w('papa', 'dad', 'papa'), home: 0 }, { ...w('maman', 'mum', 'maman'), home: 1 }, { ...w('sœur', 'sister', 'soeur', 'ma sœur'), home: 1 },
      { ...w('frère', 'brother', 'frere', 'mon frère'), home: 0 }, { ...w('mamie', 'grandma', 'mamie'), home: 1 }, { ...w('papi', 'grandpa', 'papi'), home: 0 },
    ],
    keep: 'Mon papa, ma maman: “my” changes with the word that comes after it.',
  },
  games: [
    play('hear', { rounds: FAMILY, show: 6 }, ['Écoute et trouve', 'Listen, then touch the right person.']),
    play('spell', { words: [{ pre: '', word: 'papa', en: 'dad', pic: 'papa' }, { pre: '', word: 'maman', en: 'mum', pic: 'maman' }, { pre: '', word: 'papi', en: 'grandpa', pic: 'papi' }, { pre: '', word: 'mamie', en: 'grandma', pic: 'mamie' }] }),
    play('pairs', { words: FAMILY }),
  ],
  prize: w('une carte', 'a card', 'carte'),
});
