// 11. Les cent: all of them together. An expression for today, a test from the whole book,
// what is known and what is left, and two indexes: by theme, and by letter.
import type { BookPages, Sheet } from '../../inside/types';
import type { CentLine, ChapterData } from '../types';
import { LIST01 } from './c01';
import { LIST02 } from './c02';
import { LIST03 } from './c03';
import { LIST04 } from './c04';
import { LIST05 } from './c05';
import { LIST06 } from './c06';
import { LIST07 } from './c07';
import { LIST08 } from './c08';
import { LIST09 } from './c09';
import { LIST10 } from './c10';
import { makers, play, voices } from './make';

const ALL = [LIST01, LIST02, LIST03, LIST04, LIST05, LIST06, LIST07, LIST08, LIST09, LIST10].flat();
/** The word under which one looks for each of them, in the order of the numbers. */
const WORDS = [
  'lapin', 'chat', 'poule', 'cafard', 'loup', 'langue', 'mouton', 'puce', 'cheval', 'coq',
  'pêche', 'pomme', 'salade', 'carotte', 'cerise', 'vin', 'oignon', 'fromage', 'assiette', 'moutarde',
  'coup de main', 'pied', 'poil', 'cœur', 'mot', 'fourmi', 'jambe', 'oreille', 'doigt', 'ventre',
  'gant', 'gant', 'poche', 'poche', 'pompe', 'chaussure', 'chapeau', 'tuque', 'ceinture', 'chemise',
  'corde', 'canard', 'lune', 'foudre', 'pluie', 'goutte d’eau', 'mer', 'rose', 'aiguille', 'pluie',
  'nuit', 'noir', 'jaune', 'rouge', 'peur', 'rose', 'main', 'carte', 'mine', 'couleur',
  'plat', 'pot', 'plomb', 'chaise', 'porte', 'savon', 'rouleau', 'huile', 'panneau', 'chandelle',
  'métro', 'pain', 'taureau', 'pouce', 'mal', 'marcher', 'yeux', 'argent', 'fauché', 'bout',
  'matinée', 'pied', 'bourre', 'pont', 'temps', 'lac', 'midi', 'hâte', 'clin d’œil', 'trente-six',
  'marre', 'pis', 'tête', 'artichaut', 'goutte d’eau', 'mieux', 'œuf', 'patate', 'ensemble', 'lettre',
];
const LINES: CentLine[] = ALL.map((e, i) => ({ n: e.n, fr: e.fr, word: WORDS[i] }));
const LETTERS = [...LINES].sort((a, b) => a.word.localeCompare(b.word, 'fr') || a.n - b.n);
const five = [0, 1, 2, 3, 4];

const { sheet, ex, play: game } = makers('cent');
const view = (name: string, id: string, data?: unknown): Sheet => sheet(name, [{ k: 'view', id, data }], true);
const sheets: Sheet[] = [
  { id: 'cent', chapter: 'cent', full: true, opens: true, plate: { line: 'Tout le monde est venu. Même le lapin.', en: 'The chair is not empty any more. A hundred expressions, all at the same table.' }, blocks: [] },
  view('jour', 'today', ALL.map(e => ({ n: e.n, fr: e.fr, lit: e.lit, en: e.en, say: e.say }))),
  sheet('lecon', [
    { k: 'head', kicker: 'Using an expression', text: 'And now, out into the world' },
    { k: 'p', text: 'Nobody learns a hundred expressions in a week. Three habits are enough.' },
    { k: 'p', text: 'First, listen. In a film, on a bus, in a queue: you will now hear one nearly every day.' },
    { k: 'p', text: 'Then use one, and only one. In a sentence, an expression is salt. Three of them are soup.' },
    { k: 'lines', rows: [
      ['J’ai la pêche, mais il pleut des cordes et je suis à la bourre.', 'Correct, and much too salty.'],
      ['Il pleut des cordes !', 'Perfect.'],
    ] },
    { k: 'p', text: 'And if you have forgotten half of it, say what you see: *c’est l’expression avec le lapin…* Somebody will finish it for you, delighted.' },
    { k: 'note', text: 'Nobody expects an expression from you. That is why it works so well.' },
  ]),
  sheet('ex-1', ex(1, { kind: 'type', title: 'Le mot qui manque', how: 'See the drawing in your head, and write the missing word. Its English name is there to help.', items: [
    { q: 'Il devait venir à midi : il m’a posé un ___ !', verb: 'rabbit', answers: ['lapin'], why: 'Number 1, of course: he never came.' },
    { q: 'Elle est toute pâle, elle va tomber dans les ___.', verb: 'apples', answers: ['pommes'], why: 'Number 12: to faint.' },
    { q: 'Prends ton parapluie, il pleut des ___.', verb: 'ropes', answers: ['cordes'], why: 'Number 41: it is pouring.' },
    { q: 'Je connais ce quartier comme ma ___.', verb: 'pocket', answers: ['poche'], why: 'Number 34: like the back of your hand.' },
    { q: 'Aïe ! J’ai encore mis les pieds dans le ___.', verb: 'dish', answers: ['plat'], why: 'Number 61: the very thing not to say.' },
    { q: 'On a encore du ___ sur la planche.', verb: 'bread', answers: ['pain'], why: 'Number 72: there is a lot to do.' },
  ] })),
  sheet('ex-2', ex(2, { kind: 'match', title: 'Tout le contraire', how: 'Join each sentence to its opposite.', wide: true, start: 'Begin with the sentence on the left.', pairs: [
    { left: 'Elle a la pêche.', right: 'Elle est au bout du rouleau.', why: 'Full of energy; no strength left.' },
    { left: 'Il dort sur ses deux oreilles.', right: 'Il passe une nuit blanche.', why: 'A very good night; no night at all.' },
    { left: 'Elle voit la vie en rose.', right: 'Elle a le cafard.', why: 'Everything is beautiful; everything is sad.' },
    { left: 'Il jette l’argent par les fenêtres.', right: 'Il se serre la ceinture.', why: 'He spends too much; he spends very little.' },
    { left: 'Vite, on est à la bourre !', right: 'Doucement, il n’y a pas le feu !', why: 'Late; no hurry.' },
  ] })),
  sheet('ex-3', ex(3, { pics: [58, 63, 13], kind: 'sort', title: 'À qui le dites-vous ?', how: 'Can you say this to anybody, or only to people you know well?', fr: true, trays: ['à tout le monde', 'à des amis'], cards: [
    { front: 'J’ai hâte de vous rencontrer.', back: 'I look forward to meeting you.', tray: 0, why: 'Warm and polite: perfect in an email.' },
    { front: 'Tu racontes des salades !', back: 'You’re making it all up!', tray: 1, why: 'Informal, and it calls somebody a liar.' },
    { front: 'Vous avez carte blanche.', back: 'You have a free hand.', tray: 0, why: 'One hears it at every level of a company.' },
    { front: 'J’ai pété les plombs.', back: 'I completely lost it.', tray: 1, why: 'Very informal: *péter* is a rude little verb.' },
    { front: 'Il vaut mieux partir avant la nuit.', back: 'We’d better leave before dark.', tray: 0, why: 'Good advice for everyone.' },
    { front: 'T’es encore à la bourre ?', back: 'Late again?', tray: 1, why: '*T’es*, and *à la bourre*: twice informal.' },
    { front: 'J’en ai marre, je rentre.', back: 'I’ve had enough, I’m going home.', tray: 1, why: 'Informal: true perhaps, but not in a meeting.' },
    { front: 'Nous avons du pain sur la planche.', back: 'We have our work cut out.', tray: 0, why: 'Good at the office, to a colleague or to the head.' },
  ] })),
  sheet('ex-4', ex(4, { pics: [1, 12, 77], kind: 'spot', title: 'Le lapin s’excuse', how: 'At last, a letter from the rabbit. Five words are wrong: touch them.', mistakes: 5, miss: 'Nothing wrong with this one. Think of the drawings.', text: [
    'Cher ami, pardon pour hier soir ! Je ne voulais pas te poser un [canard=>lapin|A rabbit should know.]. Sur la route, j’avais une faim de [mouton=>loup|The wolf is the hungry one. The sheep is what we come back to.], et je suis tombé dans les [poires=>pommes|One falls into the apples.].',
    'J’ai passé une nuit [bleue=>blanche|The fear is blue, the night is white.]. S’il te plaît, ne me fais pas la (tête|This one is right: he does not want you to sulk.) !',
    'Demain, je t’invite, même si ça coûte [le nez=>les yeux|Both eyes, please.] de la tête.',
  ] })),
  sheet('ex-5', ex(5, { kind: 'fill', title: 'Le dîner des cent', how: 'Six expressions are missing. Choose a gap, then the words that go in it.', items: [
    { text: ['Ce soir, le lapin reçoit tout le monde. Le loup a [une faim de loup], bien sûr, et le chat a encore [un chat dans la gorge].', 'La poule raconte [des salades] : elle dit qu’elle aura bientôt des dents !'], en: ['Tonight, the rabbit has everybody to dinner. The wolf could eat a horse, of course, and the cat has a frog in its throat again.', 'The hen is telling stories: she says that she will soon have teeth!'] },
    { text: ['À minuit, le coq est [dans la lune], et le mouton dort [sur ses deux oreilles].', 'Le lapin, lui, a encore [du pain sur la planche] : il fait la vaisselle. Mais personne ne lui a posé de lapin, et il est très content.'], en: ['At midnight, the cockerel is daydreaming, and the sheep is fast asleep.', 'The rabbit still has work to do: it is washing up. But nobody has stood it up, and it is very happy.'] },
  ] })),
  sheet('jeu-1', [game(6, play('name', 'Dix dessins, dix expressions', 'The colours have gone. What does one say? Find the right words, and the drawing is printed again.', { rounds: [
    { n: 14, en: 'It is too late, it is over.', options: ['les carottes sont cuites', 'la moutarde me monte au nez', 'raconter des salades'] },
    { n: 26, en: 'To have pins and needles in your legs.', options: ['avoir des fourmis dans les jambes', 'prendre ses jambes à son cou', 'avoir le cafard'] },
    { n: 49, en: 'To look for something impossible to find.', options: ['chercher une aiguille dans une botte de foin', 'chercher midi à quatorze heures', 'trouver chaussure à son pied'] },
    { n: 37, en: 'To take the blame for somebody else.', options: ['porter le chapeau', 'prendre des gants', 'se serrer la ceinture'] },
    { n: 8, en: 'To make somebody suspicious.', options: ['mettre la puce à l’oreille', 'dormir sur ses deux oreilles', 'mon petit doigt m’a dit'] },
    { n: 67, en: 'To have no strength left.', options: ['être au bout du rouleau', 'joindre les deux bouts', 'avoir un mot sur le bout de la langue'] },
    { n: 43, en: 'To be daydreaming.', options: ['être dans la lune', 'avoir le coup de foudre', 'envoyer quelqu’un sur les roses'] },
    { n: 90, en: 'Almost never.', options: ['tous les trente-six du mois', 'en un clin d’œil', 'faire la grasse matinée'] },
    { n: 97, en: 'To have a problem to settle with somebody.', options: ['avoir un œuf à peler', 's’occuper de ses oignons', 'tourner autour du pot'] },
    { n: 78, en: 'To spend a lot, for nothing.', options: ['jeter l’argent par les fenêtres', 'coûter les yeux de la tête', 'jeter de l’huile sur le feu'] },
  ] }))], true),
  sheet('jeu-2', [game(7, play('strip', 'Le premier rendez-vous', 'A love story in six pictures. Put the captions back, one after the other.', { rounds: [
    { n: 44, fr: 'Lundi, au marché : le coup de foudre !', en: 'Monday, at the market: love at first sight!' },
    { n: 88, fr: 'Toute la semaine, j’ai eu hâte.', en: 'All week, I couldn’t wait.' },
    { n: 85, fr: 'Samedi, je suis arrivé en avance, et j’ai tué le temps.', en: 'On Saturday I arrived early, and killed time.' },
    { n: 1, fr: 'Vingt heures, vingt-deux heures… On m’avait posé un lapin.', en: 'Eight o’clock, ten o’clock… I had been stood up.' },
    { n: 52, fr: 'Tout le dimanche, j’ai broyé du noir.', en: 'All Sunday, I felt miserable.' },
    { n: 92, fr: 'Et puis, tant pis ! Il y a d’autres marchés.', en: 'Oh well, never mind! There are other markets.' },
  ], extra: ['Il pleuvait des cordes, mais j’étais heureux.', 'J’ai fait la grasse matinée.'] }))], true),
  view('reste', 'left'),
  ...five.map(i => view(`t-${i + 1}`, 'themes', LINES.slice(i * 20, i * 20 + 20))),
  ...five.map(i => view(`l-${i + 1}`, 'letters', LETTERS.slice(i * 20, i * 20 + 20))),
  sheet('fin', [{ k: 'done', chapter: 'cent' }], true),
];
export const CENT: BookPages['chapters'][number] = { id: 'cent', sheets, data: { ...voices(sheets), list: [] } satisfies ChapterData };
