// A1 grammar, a story: articles with food (un, le, du, pas de, un kilo de).
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'au-marche-de-lucas',
  memo: {
    title: b('Which little word goes with food?', 'Quel petit mot avec la nourriture ?'),
    body: b(
      '**Un, une, des**: you can count it. Un citron, des tomates.\n\n**Du, de la, de l’**: you do not count it. Du pain, de la salade, de l’eau.\n\n**Le, la, les**: the thing in general, often after aimer, adorer, détester. J’adore le fromage.\n\n**De, d’**: after a negative and after a quantity. Pas de lait, un kilo de pommes.',
      '**Un, une, des** : on peut compter. Un citron, des tomates.\n\n**Du, de la, de l’** : on ne compte pas. Du pain, de la salade, de l’eau.\n\n**Le, la, les** : la chose en général, souvent après aimer, adorer, détester. J’adore le fromage.\n\n**De, d’** : après une négation et après une quantité. Pas de lait, un kilo de pommes.',
    ),
    table: {
      head: ['', b('masculine', 'masculin'), b('feminine', 'féminin'), b('before a vowel', 'devant une voyelle'), b('plural', 'pluriel')],
      rows: [
        [b('I count', 'Je compte'), 'un', 'une', 'un, une', 'des'],
        [b('I do not count', 'Je ne compte pas'), 'du', 'de la', 'de l’', 'des'],
        [b('In general', 'En général'), 'le', 'la', 'l’', 'les'],
        [b('Negative, quantity', 'Négation, quantité'), 'de', 'de', 'd’', 'de, d’'],
      ],
    },
    examples: [
      { fr: 'Je voudrais **du** pain et **de la** confiture.', note: b('A quantity you do not count.', 'Une quantité qu’on ne compte pas.') },
      { fr: 'Il n’y a pas **de** lait.', note: b('Du lait becomes **pas de** lait.', 'Du lait devient **pas de** lait.') },
      { fr: 'Une bouteille **d’**eau, s’il vous plaît.', note: b('After a quantity: de, or d’ before a vowel.', 'Après une quantité : de, ou d’ devant une voyelle.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'sms', prompt: b('Lucas invites Emma to dinner. Complete their messages.', 'Lucas invite Emma à dîner. Complétez leurs messages.'),
      text: 'Salut Emma ! Tu viens dîner ce soir ? Je prépare ___ grande salade.\n\nAvec plaisir ! Tu vas au marché ?\n\nOui, je vais acheter ___ tomates, ___ fromage et ___ huile d’olive.\n\nMoi, j’apporte un kilo ___ pommes. Tu as du chocolat ?\n\nNon, je n’ai pas ___ chocolat.\n\nAlors j’achète une tablette. J’adore ___ chocolat !',
      gaps: [
        { a: 'une', o: ['une', 'un', 'de la'], why: b('You count it: one big salad. Salade is feminine.', 'On compte : une seule grande salade. Salade est féminin.') },
        { a: 'des', o: ['des', 'du', 'de'], why: b('Several tomatoes, in the plural: **des** tomates.', 'Plusieurs tomates, au pluriel : **des** tomates.') },
        { a: 'du', o: ['du', 'de la', 'des'], why: b('You do not count it, and fromage is masculine: **du** fromage.', 'On ne compte pas, et fromage est masculin : **du** fromage.') },
        { a: 'de l’', o: ['de l’', 'du', 'de la'], why: b('Huile starts with a vowel sound: **de l’**huile.', 'Huile commence par un son de voyelle : **de l’**huile.') },
        { a: 'de', o: ['de', 'des', 'du'], why: b('After a quantity (un kilo), always **de**.', 'Après une quantité (un kilo), toujours **de**.') },
        { a: 'de', o: ['de', 'du', 'le'], why: b('After a negative, du becomes **de**: pas de chocolat.', 'Après une négation, du devient **de** : pas de chocolat.') },
        { a: 'le', o: ['le', 'du', 'de'], why: b('Emma speaks of chocolate in general: adorer + **le**.', 'Emma parle du chocolat en général : adorer + **le**.') },
      ],
      learn: b('In front of a food, ask yourself: can I count it? Is the word feminine? Is there a quantity or a negative? With those two, it is **de**.', 'Devant un aliment, demandez-vous : est-ce que je peux compter ? Le mot est-il féminin ? Y a-t-il une quantité ou une négation ? Dans ces deux cas, c’est **de**.'),
    },
    {
      kind: 'categorize', prompt: b('Lucas empties his basket. Which word goes in front?', 'Lucas vide son panier. Quel mot met-on devant ?'),
      buckets: ['du', 'de la', 'de l’'],
      items: [
        { text: 'riz', bucket: 0 }, { text: 'beurre', bucket: 0 }, { text: 'poisson', bucket: 0 },
        { text: 'farine', bucket: 1 }, { text: 'confiture', bucket: 1 }, { text: 'viande', bucket: 1 },
        { text: 'eau', bucket: 2 }, { text: 'huile', bucket: 2 }, { text: 'ail', bucket: 2 },
      ],
      explain: b('Before a vowel, it is always **de l’**: de l’eau (feminine), de l’ail (masculine).', 'Devant une voyelle, c’est toujours **de l’** : de l’eau (féminin), de l’ail (masculin).'),
      learn: b('Learn each food with its little word: **du** riz, **de la** farine. You learn its gender at the same time.', 'Apprenez chaque aliment avec son petit mot : **du** riz, **de la** farine. Vous apprenez son genre en même temps.'),
    },
    {
      kind: 'talk', who: 'Mme Petit', prompt: b('At the market, answer for Lucas.', 'Au marché, répondez à la place de Lucas.'),
      scene: b('Mme Petit sells vegetables, herbs and cheese.', 'Mme Petit vend des légumes, des herbes et du fromage.'),
      turns: [
        { them: 'Bonjour ! Vous désirez ?' },
        { say: ['Bonjour, un kilo de tomates, s’il vous plaît.', 'Bonjour, un kilo des tomates, s’il vous plaît.', 'Bonjour, un kilo tomates, s’il vous plaît.'], why: b('A quantity is followed by **de**: un kilo de tomates.', 'Une quantité est suivie de **de** : un kilo de tomates.') },
        { them: 'Voilà. Et avec ça ?' },
        { say: ['Vous avez du basilic ?', 'Vous avez de la basilic ?', 'Vous avez de basilic ?'], why: b('Basilic is masculine, and you do not count it: **du** basilic.', 'Basilic est masculin, et on ne compte pas : **du** basilic.') },
        { them: 'Bien sûr, il est très frais. Vous aimez le fromage de chèvre ?' },
        { say: ['Oui, j’adore le fromage !', 'Oui, j’adore du fromage !', 'Oui, j’adore de fromage !'], why: b('After adorer, speak in general: **le** fromage.', 'Après adorer, on parle en général : **le** fromage.') },
        { them: 'Alors goûtez celui-ci. J’ai aussi des œufs de la ferme.' },
        { say: ['Merci, mais je ne prends pas d’œufs aujourd’hui.', 'Merci, mais je ne prends pas des œufs aujourd’hui.', 'Merci, mais je ne prends pas œufs aujourd’hui.'], why: b('Des becomes **de** after pas, and **d’** before a vowel.', 'Des devient **de** après pas, et **d’** devant une voyelle.') },
      ],
      learn: b('At the market, say how much, then **de**: **une bouteille de** lait, **une tranche de** jambon, **un peu de** persil.', 'Au marché, dites la quantité, puis **de** : **une bouteille de** lait, **une tranche de** jambon, **un peu de** persil.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Du, de la or de?', 'Du, de la ou de ?'), choices: ['du', 'de la', 'de'],
      items: [
        { fr: 'Je bois ___ café le matin.', a: 0 },
        { fr: 'Je ne bois pas ___ café le soir.', a: 2, why: b('Negative: pas **de** café.', 'Négation : pas **de** café.') },
        { fr: 'Il y a ___ salade dans le frigo.', a: 1 },
        { fr: 'Il n’y a pas ___ salade aujourd’hui.', a: 2, why: b('Negative: pas **de** salade.', 'Négation : pas **de** salade.') },
        { fr: 'Un verre ___ lait, s’il vous plaît.', a: 2, why: b('Un verre is a quantity: **de**.', 'Un verre est une quantité : **de**.') },
        { fr: 'Tu veux ___ lait dans ton thé ?', a: 0, why: b('Lait is masculine: **du** lait.', 'Lait est masculin : **du** lait.') },
        { fr: 'Elle met ___ confiture sur son pain.', a: 1, why: b('Confiture is feminine: **de la** confiture.', 'Confiture est féminin : **de la** confiture.') },
        { fr: 'Un kilo ___ carottes, s’il vous plaît.', a: 2, why: b('Un kilo is a quantity: **de**.', 'Un kilo est une quantité : **de**.') },
        { fr: 'On achète ___ poisson au marché.', a: 0, why: b('Poisson is masculine: **du** poisson.', 'Poisson est masculin : **du** poisson.') },
        { fr: 'Vous avez ___ monnaie ?', a: 1, why: b('Monnaie (small change) is feminine: **de la** monnaie.', 'Monnaie est féminin : **de la** monnaie.') },
      ],
      learn: b('**Beaucoup**, **un peu**, **assez** and **trop** work like a kilo or a glass: beaucoup **de** café, trop **de** sucre.', '**Beaucoup**, **un peu**, **assez** et **trop** marchent comme un kilo ou un verre : beaucoup **de** café, trop **de** sucre.'),
    },
    {
      kind: 'order', prompt: b('Build the sentence. One word is not needed.', 'Construisez la phrase. Un mot est en trop.'),
      words: ['Je', 'ne', 'mets', 'pas', 'de', 'sucre', 'dans', 'mon', 'café'], extra: ['du'], tr: 'I do not put sugar in my coffee.',
      explain: b('After **ne… pas**, du sucre becomes **de** sucre.', 'Après **ne… pas**, du sucre devient **de** sucre.'),
      learn: b('One exception: after **ce n’est pas**, nothing changes. Ce n’est pas **du** sucre, c’est **du** sel!', 'Une exception : après **ce n’est pas**, rien ne change. Ce n’est pas **du** sucre, c’est **du** sel !'),
    },
    {
      kind: 'odd', prompt: b('Three words take the same little word. Which one does not?', 'Trois mots prennent le même petit mot. Lequel est différent ?'),
      rounds: [
        { words: ['huile', 'pain', 'riz', 'fromage'], why: b('Du pain, du riz, du fromage, but **de l’**huile.', 'Du pain, du riz, du fromage, mais **de l’**huile.') },
        { words: ['lait', 'viande', 'farine', 'salade'], why: b('De la viande, de la farine, de la salade, but **du** lait.', 'De la viande, de la farine, de la salade, mais **du** lait.') },
        { words: ['eau', 'citrons', 'tomates', 'œufs'], why: b('You count lemons, tomatoes and eggs: des. You do not count water: **de l’**eau.', 'On compte les citrons, les tomates et les œufs : des. On ne compte pas l’eau : **de l’**eau.') },
      ],
      learn: b('With **l’**, you cannot hear the gender. Learn the word with an adjective: de l’eau **fraîche** (feminine), de l’ail **frais** (masculine).', 'Avec **l’**, on n’entend pas le genre. Apprenez le mot avec un adjectif : de l’eau **fraîche** (féminin), de l’ail **frais** (masculin).'),
    },
    {
      kind: 'rewrite', prompt: b('Lucas’s fridge is empty. Answer no.', 'Le frigo de Lucas est vide. Répondez non.'),
      rounds: [
        { from: 'Tu as du pain ?', start: 'Non, je n’ai pas', answers: ['de pain'], why: b('Pas **de** + noun.', 'Pas **de** + nom.') },
        { from: 'Il y a des œufs ?', start: 'Non, il n’y a pas', answers: ['d’œufs', 'd’oeufs'], why: b('**D’** before a vowel sound.', '**D’** devant un son de voyelle.') },
        { from: 'Tu bois de l’eau ?', start: 'Non, je ne bois pas', answers: ['d’eau'], why: b('De l’eau becomes pas **d’**eau.', 'De l’eau devient pas **d’**eau.') },
        { from: 'Tu manges une banane ?', start: 'Non, je ne mange pas', answers: ['de banane'], why: b('Une banane becomes pas **de** banane.', 'Une banane devient pas **de** banane.') },
      ],
      learn: b('The same goes for things: J’ai **une** voiture, je n’ai pas **de** voiture. Tu as **des** enfants ? Non, je n’ai pas **d’**enfants.', 'C’est pareil avec tous les noms : j’ai **une** voiture, je n’ai pas **de** voiture. Tu as **des** enfants ? Non, je n’ai pas **d’**enfants.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 200,
    questions: [
      { task: 'gap', level: 'A1', fr: 'Pour faire un gâteau, il faut ___ farine et trois œufs.', options: ['de la', 'du', 'des', 'une'], point: b('Du, de la, de l’', 'Du, de la, de l’'), why: b('Farine is feminine, and you do not count it: **de la** farine.', 'Farine est féminin, et on ne compte pas : **de la** farine.') },
      { task: 'gap', level: 'A1', fr: 'Il n’y a plus ___ lait dans le frigo.', options: ['de', 'du', 'le', 'un'], point: b('Pas de, plus de', 'Pas de, plus de'), why: b('After **ne… plus**, as after ne… pas: **de**.', 'Après **ne… plus**, comme après ne… pas : **de**.') },
      { task: 'situation', level: 'A1', fr: 'Au restaurant, vous voulez boire de l’eau. Vous dites au serveur :', options: ['Une carafe d’eau, s’il vous plaît.', 'Une carafe de l’eau, s’il vous plaît.', 'Un carafe d’eau, s’il vous plaît.', 'Une carafe eau, s’il vous plaît.'], point: b('Quantities: un kilo de, un verre de', 'Les quantités : un kilo de, un verre de'), why: b('Une carafe is a quantity, and a feminine word: une carafe **d’**eau.', 'Une carafe est une quantité, et un mot féminin : une carafe **d’**eau.') },
      { task: 'gap', level: 'A1', fr: 'Mes enfants détestent ___ légumes verts.', options: ['les', 'des', 'de', 'aux'], point: b('Le, la, les after aimer', 'Le, la, les après aimer'), why: b('After détester, you speak in general: **les** légumes.', 'Après détester, on parle en général : **les** légumes.') },
    ],
  },
};

export default drill;
