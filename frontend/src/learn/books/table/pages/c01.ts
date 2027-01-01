// 1. Les crêpes. Brittany, February: du, de la, des; pas de; quantities.
import { chapter, cook, custom, ex, fin, grid, h, lines, mute, nb, open, p, parts, phrases, pics, recipe, s, scene, seat, stock, talk, text } from './make';

const THE = ['du', 'de la', 'de l’', 'des'];
const amounts = (...list: [string, string][]) => list.map(([fr, en]) => mute(fr, en));

export const C01 = chapter('crepes',
  open('Une pincée de sel, une noisette de beurre, et la première est toujours ratée.', 'A pinch of salt, a knob of butter, and the first one always goes wrong.',
    s('Annick Le Goff, de Douarnenez. Elle attendait un bateau. Elle est restée trois jours, et elle a fait deux cents crêpes.', 'Annick Le Goff, from Douarnenez. She was waiting for a boat. She stayed three days, and she made two hundred crêpes.'),
    ['*du, de la, de l’, des*: some flour, some eggs', '*pas de*: no flour, no eggs', 'quantities: *un litre de, une pincée de*', 'what you say when somebody offers you more']),

  stock({
    fr: 'Pour les crêpes, il faut…', en: 'You need… Set the number of guests. Wheat, eggs and milk in it: ask about allergies.', pic: 'crepes',
    steps: [
      { n: 2, who: { ...s('Pour deux personnes', 'for two people: six crêpes'), say: 'Pour deux personnes : cent vingt-cinq grammes de farine, deux œufs, vingt-cinq centilitres de lait, une cuillerée de sucre, une pincée de sel et vingt-cinq grammes de beurre.' } }, { n: 4, who: { ...s('Pour quatre personnes', 'for four people: twelve crêpes'), say: 'Pour quatre personnes : deux cent cinquante grammes de farine, quatre œufs, cinquante centilitres de lait, deux cuillerées de sucre, une pincée de sel et cinquante grammes de beurre.' } },
      { n: 6, who: { ...s('Pour six personnes', 'for six people: eighteen crêpes'), say: 'Pour six personnes : trois cent soixante-quinze grammes de farine, six œufs, soixante-quinze centilitres de lait, trois cuillerées de sucre, deux pincées de sel et soixante-quinze grammes de beurre.' } }, { n: 8, who: { ...s('Pour huit personnes', 'for eight people: twenty-four crêpes'), say: 'Pour huit personnes : cinq cents grammes de farine, huit œufs, un litre de lait, quatre cuillerées de sucre, deux pincées de sel et cent grammes de beurre.' } },
    ],
    items: [
      { pic: 'farine', amounts: amounts(['125 g **de farine**', 'flour, 1 cup'], ['250 g **de farine**', 'flour, 2 cups'], ['375 g **de farine**', 'flour, 3 cups'], ['500 g **de farine**', 'flour, 4 cups']) },
      { pic: 'oeufs', amounts: amounts(['2 **œufs**', 'eggs'], ['4 **œufs**', 'eggs'], ['6 **œufs**', 'eggs'], ['8 **œufs**', 'eggs']) },
      { pic: 'lait', amounts: amounts(['25 cl **de lait**', 'milk, 1 cup'], ['50 cl **de lait**', 'milk, 2 cups'], ['75 cl **de lait**', 'milk, 3 cups'], ['1 litre **de lait**', 'milk, 4 cups']) },
      { pic: 'sucre', amounts: amounts(['1 cuillerée **de sucre**', 'sugar, 1 tablespoon'], ['2 cuillerées **de sucre**', 'sugar, 2 tablespoons'], ['3 cuillerées **de sucre**', 'sugar, 3 tablespoons'], ['4 cuillerées **de sucre**', 'sugar, 4 tablespoons']) },
      { pic: 'sel', amounts: amounts(['1 pincée **de sel**', 'salt, 1 pinch'], ['1 pincée **de sel**', 'salt, 1 pinch'], ['2 pincées **de sel**', 'salt, 2 pinches'], ['2 pincées **de sel**', 'salt, 2 pinches']) },
      { pic: 'beurre', amounts: amounts(['25 g **de beurre**', 'butter, 2 tablespoons'], ['50 g **de beurre**', 'butter, 3½ tablespoons'], ['75 g **de beurre**', 'butter, 5 tablespoons'], ['100 g **de beurre**', 'butter, 7 tablespoons']) },
    ],
  }),

  text('un-peu',
    h('Some of it: *du, de la, de l’, des*'),
    p('In French, food does not come alone: a little word goes before it. The whole thing, which you can count: *un* or *une*. Some of it, an amount that nobody counts: *du*, *de la* or *de l’*.'),
    parts(
      { pic: 'citron|du-citron', whole: mute('**un** citron', 'a lemon'), some: { fr: '**du** citron', en: 'some lemon', v: 'f', say: 'Un citron, du citron.' } },
      { pic: 'fromage|du-fromage', whole: mute('**un** fromage', 'a cheese'), some: { fr: '**du** fromage', en: 'some cheese', v: 'f', say: 'Un fromage, du fromage.' } },
      { pic: 'tarte|de-la-tarte', whole: mute('**une** tarte', 'a tart'), some: { fr: '**de la** tarte', en: 'some tart', v: 'f', say: 'Une tarte, de la tarte.' } }),
    grid(['Before', 'say', 'for example'], '1.1fr .5fr 1.3fr',
      ['a masculine word', '*du*', '*du lait, du sucre*'], ['a feminine word', '*de la*', '*de la farine*'],
      ['a vowel or a silent h', '*de l’*', '*de l’eau, de l’huile*'], ['a plural', '*des*', '*des œufs*'])),

  ex('du', { kind: 'pick', same: true, title: 'What is on the table?', how: 'Choose the little word that goes before each thing.', cards: [
    { front: '___ farine', hint: 'flour', options: THE, ok: 1, why: '*La farine* is feminine: *de la farine*.' },
    { front: '___ lait', hint: 'milk', options: THE, ok: 0, why: '*Le lait* is masculine: *du lait*.' },
    { front: '___ œufs', hint: 'eggs', options: THE, ok: 3, why: 'Several eggs: *des œufs*. The f is not heard in the plural.' },
    { front: '___ eau', hint: 'water', options: THE, ok: 2, why: '*Eau* begins with a vowel: *de l’eau*.' },
    { front: '___ sucre', hint: 'sugar', options: THE, ok: 0, why: '*Le sucre* is masculine: *du sucre*.' },
    { front: '___ confiture', hint: 'jam', options: THE, ok: 1, why: '*La confiture* is feminine: *de la confiture*.' },
    { front: '___ huile', hint: 'oil', options: THE, ok: 2, why: 'The h of *huile* is silent, as if the word began with a vowel: *de l’huile*.' },
    { front: '___ pommes', hint: 'apples', options: THE, ok: 3, why: 'Several apples: *des pommes*.' },
    { front: '___ crème', hint: 'cream', options: THE, ok: 1, why: '*La crème* is feminine: *de la crème*.' },
    { front: '___ cidre', hint: 'cider', options: THE, ok: 0, why: '*Le cidre* is masculine: *du cidre*.' },
  ] }, ['band', 'tarte>de-la-tarte', 'citron>du-citron', 'fromage>du-fromage', 'pain>du-pain']),

  ex('entier', { kind: 'choose', title: 'The whole thing, or some of it?', how: 'After *aimer*, *adorer* and *détester*, you speak of the thing in general: *le, la, les*. Choose for each sentence.', items: [
    { q: 'Au petit déjeuner, je mange ___ pain avec du beurre.', fr: true, options: [{ text: 'du', ok: true, why: 'Some bread, not a whole loaf: *du pain*.' }, { text: 'le', why: '*Le pain* is bread in general, or one loaf that we know. Here it is some bread: *du pain*.' }, { text: 'un', why: '*Un pain* is a whole loaf. For one breakfast, that is a lot.' }] },
    { q: 'Lou adore ___ crêpes.', fr: true, options: [{ text: 'des', why: 'After *adorer*, French speaks of the thing in general: *les crêpes*.' }, { text: 'les', ok: true, why: 'All the crêpes in the world: *elle adore les crêpes*.' }, { text: 'de la', why: '*Crêpes* is a plural.' }] },
    { q: 'Je vais au marché. J’achète ___ citron pour les crêpes. Un seul, ça suffit.', fr: true, options: [{ text: 'du', why: '*Du citron* is some lemon. Here Gabin wants one, and only one: *un seul*.' }, { text: 'le', why: 'Which lemon? Nobody has spoken of it yet.' }, { text: 'un', ok: true, why: 'One lemon, which you count: *un citron*.' }] },
    { q: 'Tu veux ___ confiture sur ta crêpe ?', fr: true, options: [{ text: 'la', why: '*La confiture* would be all the jam, or a jam that we both know.' }, { text: 'de la', ok: true, why: 'Some jam: *de la confiture*.' }, { text: 'une', why: 'You do not count jam: you take some.' }] },
    { q: 'Gabin n’aime pas ___ lait, mais il en met dans la pâte.', fr: true, options: [{ text: 'le', ok: true, why: '*Aimer* takes *le, la, les*, even with *ne… pas*: *il n’aime pas le lait*.' }, { text: 'de', why: '*Pas de* means that there is none. Here Gabin speaks of milk in general: *il n’aime pas le lait*.' }, { text: 'du', why: 'After *aimer*, the thing in general: *le lait*.' }] },
  ] }, ['side', 'pain>du-pain', 'plie-4>miettes', 'citron>du-citron', 'm-verre', 'lait']),

  talk('appel', { fr: 'Allô, Annick ?', en: 'Gabin has found her number in the notebook.', where: 'Annick, in her kitchen in Douarnenez', lines: [
    { who: 'Annick', ...s('Allô ? Ah, le petit-neveu d’Odile ! Celui qui mange des pâtes tous les soirs ?', 'Hello? Ah, Odile’s great-nephew! The one who eats pasta every night?', 'f2') },
    { who: 'Gabin', ...s('Je voudrais faire vos crêpes. J’ai du lait, du sucre et du beurre, mais je n’ai pas de farine.', 'I’d like to make your crêpes. I’ve got milk, sugar and butter, but no flour.', 'm') },
    { who: 'Annick', ...s('Des crêpes sans farine ? Ça s’appelle une omelette, mon garçon.', 'Crêpes without flour? That’s an omelette, my boy.', 'f2') },
    { who: 'Gabin', ...s('Et si je rate la première ?', 'And if the first one goes wrong?', 'm') },
    { who: 'Annick', ...s('Tout le monde rate la première. On la donne au chien.', 'Everybody gets the first one wrong. It’s for the dog.', 'f2') },
    { who: 'Lou', ...s('Moi, je veux bien être le chien !', 'I don’t mind being the dog!') },
  ] }),

  ex('appel', { kind: 'choose', title: 'What did Annick say?', how: 'Read the call again if you need to, then answer.', items: [
    { q: 'Qu’est-ce que Gabin mange tous les soirs ?', fr: true, options: [{ text: 'Des crêpes.', why: 'Not yet: he has never made any.' }, { text: 'Des pâtes.', ok: true, why: '*Celui qui mange des pâtes tous les soirs*: his reputation has reached Brittany.' }, { text: 'Une omelette.', why: 'The omelette is what you get when you make crêpes without flour.' }] },
    { q: 'Qu’est-ce qui manque à Gabin ?', fr: true, options: [{ text: 'De la farine.', ok: true, why: '*Je n’ai pas de farine*, he says. *La farine manque à Gabin*: he has none.' }, { text: 'Du lait.', why: 'He has milk: *j’ai du lait, du sucre et du beurre*.' }, { text: 'Du beurre.', why: 'He has butter: *j’ai du lait, du sucre et du beurre*.' }] },
    { q: 'D’après Annick, des œufs et du lait sans farine, ça fait…', fr: true, options: [{ text: 'une crêpe.', why: 'Not without flour: Annick is quite sure of it.' }, { text: 'un gâteau.', why: 'Nobody speaks of a cake here.' }, { text: 'une omelette.', ok: true, why: '*Ça s’appelle une omelette, mon garçon.*' }] },
    { q: 'Chez Annick, pour qui est la première crêpe ?', fr: true, options: [{ text: 'Pour le cuisinier.', why: 'That is for Gabin, who has no dog.' }, { text: 'Pour le chien.', ok: true, why: '*On la donne au chien*: we give it to the dog. Lou would like to be the dog.' }, { text: 'Pour Odile.', why: 'Odile would not like it: the first one always goes wrong.' }] },
  ] }, ['corner', 'ratee']),

  text('pas-de',
    h('None of it: *pas de*'),
    p('With *ne… pas*, the four little words become one: *de*, or *d’* before a vowel.'),
    lines(['J’ai **du** lait. → Je n’ai pas **de** lait.', 'I’ve got milk. → I haven’t got any milk.'], ['Il y a **des** œufs. → Il n’y a pas **d’**œufs.', 'There are eggs. → There aren’t any eggs.']),
    p('After *c’est*, nothing changes, because you are saying what the thing is: *Ce n’est pas du lait, c’est de la crème.*'),
    h('How much of it: *un litre de*'),
    p('A quantity takes *de* too, and *du* is gone: a litre of milk is *un litre de lait*.'),
    grid(['You measure it', 'You do not'], '1fr 1fr',
      [['un kilo **de** farine', 'a kilo of flour'], ['un peu **de** sel', 'a little salt']],
      [['une douzaine **d’**œufs', 'a dozen eggs'], ['trop **de** sucre', 'too much sugar']]),
    nb('Annick says: « Un peu de beurre ? Non. Beaucoup de beurre. »')),

  pics('mesures', { fr: 'un peu de tout', en: 'A little of everything: what cooks measure with.', cols: 3, items: [
    { pic: 'm-kilo', ...s('un kilo **de** farine', 'a kilo of flour') }, { pic: 'm-litre', ...s('un litre **de** lait', 'a litre of milk') }, { pic: 'm-verre', ...s('un verre **d’**eau', 'a glass of water') },
    { pic: 'cuilleree', ...s('une cuillerée **de** sucre', 'a spoonful of sugar') }, { pic: 'pincee', ...s('une pincée **de** sel', 'a pinch of salt') }, { pic: 'noisette', ...s('une noisette **de** beurre', 'a knob of butter: the size of a hazelnut') },
    { pic: 'louche', ...s('une louche **de** pâte', 'a ladle of batter') }, { pic: 'm-morceau', ...s('un morceau **de** fromage', 'a piece of cheese') }, { pic: 'm-tranche', ...s('une tranche **de** pain', 'a slice of bread') },
  ] }),

  ex('combien', { kind: 'type', title: 'How much?', how: 'Write the missing word or words: *du, de la, de l’, des, de* or *d’*.', items: [
    { q: 'Je voudrais un litre ___ lait, s’il vous plaît.', verb: 'milk', answers: ['de'], why: 'A quantity, then *de*: *un litre de lait*.' },
    { q: 'Il n’y a pas ___ œufs dans le frigo.', verb: 'eggs', answers: ['d’'], why: 'After *pas*, *des* becomes *de*, and *d’* before a vowel: *pas d’œufs*.' },
    { q: 'Tu mets ___ sucre dans la pâte ?', verb: 'sugar', answers: ['du'], why: 'Some sugar, nobody says how much: *du sucre*.' },
    { q: 'Une pincée ___ sel, pas plus.', verb: 'salt', answers: ['de'], why: 'A pinch is a quantity: *une pincée de sel*.' },
    { q: 'Achète ___ farine : il n’y en a plus.', verb: 'flour', answers: ['de la'], why: 'Some flour, a feminine word: *de la farine*.' },
    { q: 'Ce n’est pas ___ eau, c’est du cidre !', verb: 'water', answers: ['de l’'], why: 'After *ce n’est pas*, the little word stays: *ce n’est pas de l’eau*.' },
    { q: 'Il y a trop ___ beurre ? Non, jamais.', verb: 'butter', answers: ['de'], why: '*Trop*, *beaucoup*, *assez*, *un peu* take *de*: *trop de beurre*.' },
  ] }, ['corner', 'sucre']),

  ex('liste', { kind: 'spot', title: 'Gabin’s note to Lou', how: 'He wrote it too fast, and pushed it under the door. Touch the five mistakes.', mistakes: 5, miss: 'This is right. Look at the little words: after a quantity, after *pas*, and after *aimer*.', text: [
    'Salut Lou ! Demain, je fais des crêpes. J’ai du lait et (des|Several eggs: *des œufs* is right.) œufs, mais je n’ai pas [de la=>de|After *pas*, *de la* becomes *de*: *pas de farine*.] farine.',
    'Tu peux demander à ton père un kilo [de la=>de|A quantity, then *de*: *un kilo de farine*.] farine et (de la|Some jam, and nobody says how much: *de la confiture*.) confiture ? Il me reste un peu [du=>de|*Un peu* takes *de*: *un peu de beurre*.] beurre.',
    'Je sais que tu aimes [du=>le|After *aimer*, the thing in general: *tu aimes le chocolat*.] chocolat, mais demain, ce sera sucre et citron. Et ne prends pas [des=>de|After *pas*, *des* becomes *de*: *pas de crêpes*.] crêpes avant tout le monde !',
  ] }, ['desk', 'lait', 'farine', 'oeufs', 'beurre']),

  recipe('recette', { fr: 'la recette', en: 'Annick’s crêpes, for four people: about twelve crêpes.', from: 1, time: [['Préparation', '10 min'], ['Repos', '1 h'], ['Cuisson', '30 min']], steps: [
    { pic: 'pas-1', ...s('Versez la farine dans un grand saladier, avec le sucre et le sel. Faites un puits au milieu.', 'Tip the flour into a large bowl, with the sugar and the salt. Make a well in the middle.', 'f2') },
    { pic: 'pas-2', ...s('Cassez les œufs dans le puits et mélangez doucement.', 'Break the eggs into the well and mix gently.', 'f2') },
    { pic: 'pas-3', ...s('Ajoutez le lait petit à petit, sans arrêter de mélanger. Il ne doit plus y avoir de grumeaux.', 'Add the milk little by little, and keep stirring. There must be no lumps left.', 'f2') },
  ] }),
  recipe('recette-2', { fr: '', en: '', from: 4, steps: [
    { pic: 'pas-4', ...s('Faites fondre le beurre et ajoutez-le à la pâte. Laissez reposer une heure au frais.', 'Melt the butter and add it to the batter. Leave to rest for an hour in the fridge.', 'f2') },
    { pic: 'pas-5', ...s('Faites chauffer une poêle avec une noisette de beurre. Versez une petite louche de pâte et tournez la poêle.', 'Heat a frying pan with a knob of butter. Pour in a small ladle of batter and tilt the pan round.', 'f2') },
    { pic: 'pas-6', ...s('Quand les bords sont dorés, retournez la crêpe. Laissez cuire encore une minute, et servez.', 'When the edges are golden, turn the crêpe over. Cook for one more minute, and serve.', 'f2') },
  ], tip: s('La pâte est trop épaisse ? Ajoutez un peu d’eau.', 'Is the batter too thick? Add a little water.', 'f2') }),

  scene('cuisine-annick', { fr: 'La cuisine d’Annick', en: 'The second of February, seen from the ceiling. Everybody will toss a crêpe with a coin in one hand.', low: true, items: [
    { x: 26, y: 25, ...s('la poêle', 'the frying pan') }, { x: 73, y: 42, ...s('le saladier', 'the mixing bowl') }, { x: 84, y: 66, ...s('la bouteille de cidre', 'the bottle of cider') },
  ] }, { en: 'Touch the words to hear them.', low: true, items: [
    { x: 68, y: 21, ...s('l’évier', 'the sink') }, { x: 22, y: 75, ...s('la pile de crêpes', 'the pile of crêpes') }, { x: 48, y: 41, ...s('une bolée de cidre', 'a bowl of cider') }, { x: 26, y: 47, ...s('une serviette', 'a napkin') }, { x: 30, y: 95, ...s('un tabouret', 'a stool') },
  ] }),

  pics('gestes', { fr: 'les gestes', en: 'What the hands do: six verbs that come back in every recipe.', cols: 2, items: [
    { pic: 'casser', ...s('casser un œuf', 'to break an egg') }, { pic: 'verser', ...s('verser le lait', 'to pour the milk') }, { pic: 'melanger', ...s('mélanger la pâte', 'to mix the batter') },
    { pic: 'beurrer', ...s('beurrer la poêle', 'to butter the pan') }, { pic: 'retourner', ...s('retourner la crêpe', 'to turn the crêpe over') }, { pic: 'plier', ...s('plier la crêpe', 'to fold the crêpe') },
  ] }),

  ex('ordre', { kind: 'steps', title: 'First things first', how: 'Touch the steps in the right order, from the empty bowl to the plate.', lines: [
    { text: 'Versez la farine dans un saladier.', why: 'The bowl is empty: the flour goes in first.' },
    { text: 'Cassez les œufs au milieu.', why: 'The eggs go into the well, in the middle of the flour.' },
    { text: 'Ajoutez le lait petit à petit.', why: 'The milk comes after the eggs, slowly, so that there are no lumps.' },
    { text: 'Laissez reposer la pâte une heure.', why: 'The batter is ready: now it rests, and you too.' },
    { text: 'Versez une louche de pâte dans la poêle chaude.', why: 'The pan must be hot before the batter goes in.' },
    { text: 'Retournez la crêpe.', why: 'One side is golden: over it goes.' },
    { text: 'Servez avec du sucre et du citron.', why: 'It is ready: *servez !*' },
  ] }, ['side', 'farine', 'oeufs', 'lait', 'chaude-p', 'plie-4>miettes']),

  cook('Aux fourneaux !', 'Annick is on the phone. Do what she says.', {
    end: 'servie', served: s('Elle est belle, ta crêpe ! Et la première, elle est où ?', 'What a fine crêpe! And where’s the first one?', 'f2'),
    rounds: [
      { say: s('D’abord, pèse deux cent cinquante grammes de farine.', 'First, weigh two hundred and fifty grams of flour.', 'f2'), stage: 'vide', after: 'farine', opts: [
        { pic: 'g-520', name: 'Scales: 520 grams', why: '520 is *cinq cent vingt*. She said *deux cent cinquante*.' }, { pic: 'g-250', name: 'Scales: 250 grams', ok: true, why: '*Deux cent cinquante*: 250. The well is for the eggs.' }, { pic: 'g-25', name: 'Scales: 25 grams', why: '25 is *vingt-cinq*: enough for one crêpe. She said *deux cent cinquante*.' }] },
      { say: s('Ajoute une pincée de sel.', 'Add a pinch of salt.', 'f2'), stage: 'farine', after: 'sel', opts: [
        { pic: 'pincee', name: 'Salt between two fingers', ok: true, why: '*Pincer* is to pinch: *une pincée* is what two fingers can hold.' }, { pic: 'cuilleree', name: 'A spoonful of salt', why: 'That is *une cuillerée*. The dog would not eat the first one.' }, { pic: 'poignee', name: 'A handful of salt', why: 'That is *une poignée*, a handful: as salty as the sea.' }] },
      { say: s('Maintenant, casse quatre œufs.', 'Now, break four eggs.', 'f2'), stage: 'sel', after: 'oeufs', opts: [
        { pic: 'oeufs-14', name: 'Fourteen eggs', why: 'Fourteen is *quatorze*. She said *quatre*.' }, { pic: 'oeufs-3', name: 'Three eggs', why: 'Three is *trois*. One is missing: *il manque un œuf*.' }, { pic: 'oeufs-4', name: 'Four eggs', ok: true, why: '*Quatre œufs*: the f of *œufs* is not heard.' }] },
      { say: s('Prends un demi-litre de lait.', 'Take half a litre of milk.', 'f2'), stage: 'oeufs', after: 'oeufs', opts: [
        { pic: 'l-50', name: 'A jug of 50 centilitres', ok: true, why: '*Un demi-litre* is half a litre: 50 centilitres.' }, { pic: 'l-15', name: 'A jug of 15 centilitres', why: '15 centilitres is a small glass. Half a litre is 50 centilitres.' }, { pic: 'l-100', name: 'A jug of one litre', why: 'This is a whole litre. *Demi* means half.' }] },
      { say: s('Verse le lait petit à petit, sans arrêter de mélanger.', 'Pour the milk in little by little, and keep stirring.', 'f2'), stage: 'oeufs', after: 'pate', opts: [
        { pic: 'd-un-coup', name: 'All the milk at once', why: 'All at once is *d’un seul coup*, and it makes lumps: *des grumeaux*.' }, { pic: 'sans-lait', name: 'The jug is put down', why: 'Nothing is happening here: *verse* means pour.' }, { pic: 'filet', name: 'A thin stream of milk, and the whisk', ok: true, why: '*Petit à petit*: little by little. The batter is smooth.' }] },
      { say: s('Laisse reposer la pâte une heure.', 'Leave the batter to rest for an hour.', 'f2'), stage: 'pate', after: 'repos', opts: [
        { pic: 't-10mn', name: 'Timer: ten minutes', why: 'Ten minutes is *dix minutes*. The batter wants *une heure*.' }, { pic: 't-1', name: 'Timer: one hour', ok: true, why: '*Une heure*, and in this book it is already over.' }, { pic: 't-1mn', name: 'Timer: one minute', why: 'One minute is *une minute*. She said *une heure*.' }] },
      { say: s('Mets une noisette de beurre dans la poêle.', 'Put a knob of butter in the pan.', 'f2'), stage: 'chaude', after: 'beurre', opts: [
        { pic: 'plaquette', name: 'The whole slab of butter', why: 'That is *une plaquette de beurre*, the whole slab. Even in Brittany, it is too much.' }, { pic: 'demi', name: 'Half a slab of butter', why: 'Half a slab is still too much for one crêpe.' }, { pic: 'noisette', name: 'A piece as big as a hazelnut', ok: true, why: '*Une noisette* is a hazelnut: a piece of butter of that size.' }] },
      { say: s('Verse une petite louche de pâte et tourne la poêle.', 'Pour in a small ladle of batter and tilt the pan round.', 'f2'), stage: 'beurre', after: 'crue', opts: [
        { pic: 'cuillere', name: 'A spoon of batter', why: 'This is *une cuillère*: enough for a crêpe the size of a coin.' }, { pic: 'louche', name: 'A ladle of batter', ok: true, why: '*Une louche* is a ladle. Tilt the pan, and the batter runs to the edge.' }, { pic: 'saladier', name: 'The whole bowl of batter', why: 'This is *le saladier*, the whole bowl.' }] },
      { say: s('Attends que les bords soient dorés, puis retourne la crêpe.', 'Wait until the edges are golden, then turn the crêpe over.', 'f2'), stage: 'crue', after: 'retournee', opts: [], clock: {
        stages: ['crue', 'prise', 'doree'], right: 2, says: ['', 'Elle est encore pâle: it is still pale.', 'Les bords sont dorés: the edges are golden.'].map(x => x.replace(/^([^:]+):/, '*$1*:')), early: '*Trop tôt !* Too early: the edges are not golden yet, and the crêpe tears.', late: '*Trop tard !* It is burnt: *elle est brûlée*. Start another one: the dog is happy.', good: '*Hop !* The other side takes one minute.', act: ['Retourner la crêpe', 'Turn it over'] } },
      { say: s('Plie la crêpe en quatre, et à table !', 'Fold the crêpe in four, and come and eat!', 'f2'), stage: 'retournee', after: 'servie', opts: [
        { pic: 'plie-2', name: 'A crêpe folded once', why: 'Folded once, it is *pliée en deux*.' }, { pic: 'plie-4', name: 'A crêpe folded twice, like a fan', ok: true, why: '*En quatre*: folded twice, like a fan.' }, { pic: 'roulee', name: 'A crêpe rolled up', why: 'This one is rolled: *roulée*.' }] },
    ],
  }),

  custom('chandeleur', {
    fr: 'la Chandeleur', en: 'Crêpe day, the second of February',
    text: 'On *la Chandeleur*, forty days after Christmas, families in France make crêpes. *On raconte que* if you toss one with a coin in the other hand, and it lands flat in the pan, there will be money in the house all year.',
    items: [
      { pic: 'galette', name: s('la galette de blé noir', 'buckwheat'), fr: '', en: 'Buckwheat flour, water and salt. It is savoury: with ham, egg and cheese, it is *une complète*. In the west of Brittany, many people say *une crêpe de blé noir*.' },
      { pic: 'froment', name: s('la crêpe de froment', 'wheat'), fr: '', en: 'Wheat flour, eggs and milk: the one in this chapter. It is sweet, and it comes after the other one, with butter and sugar.' },
    ],
    foot: s('Et avec ça ? Une bolée de cidre, brut ou doux.', 'And with that? A bowl of cider, dry or sweet.'),
  }),

  phrases('dire', { fr: 'encore un peu ?', en: 'What the guest says, before, during and after.', groups: [
    { pic: 'plie-4', title: 'They offer, and you want some', lines: [s('Encore une crêpe ?', 'Another crêpe?', 'm'), s('Oui, avec plaisir !', 'Yes, with pleasure!'), s('Volontiers, elles sont délicieuses.', 'I’d love one, they’re delicious.')] },
    { pic: 'miettes', title: 'They offer, and you have had enough', lines: [s('Non merci, j’ai très bien mangé.', 'No thank you, that was a very good meal.'), s('Merci, sans façon.', 'No thank you, really. (friendly)')] },
    { pic: 'passer', title: 'Something is too far away', lines: [s('Tu peux me passer le sucre, s’il te plaît ?', 'Can you pass me the sugar, please?')] },
  ], foot: 'Careful with *merci* alone: when somebody offers you a dish, it often means no.' }),

  seat('Encore une ?', 'You are a guest at Gabin’s table. Choose what you say.', { end: '0', bravo: 'Merci, c’était délicieux !', rounds: [
    { who: 'Gabin', say: s('Voilà, tout le monde est servi !', 'There, everybody has some!', 'm'), want: 'Wish them a good meal.', stage: '1', after: '1', says: [
      { fr: 'Bon appétit !', en: 'Enjoy your meal!', ok: true, v: 'f', why: '*Bon appétit !* Everybody says it, then everybody eats.' }, { fr: 'Bonne chance !', en: 'Good luck!', why: '*Bonne chance* is good luck. Have you seen the first crêpe?' }, { fr: 'Bon courage !', en: 'Hang in there!', why: '*Bon courage* is for somebody who has a hard task ahead.' }] },
    { who: 'Lou', say: s('Moi, j’ai déjà fini.', 'I’ve finished already.', 'f'), want: 'The sugar is next to her. Ask for it nicely.', stage: '1', after: '1', says: [
      { fr: 'Je te passe le sucre ?', en: 'Shall I pass you the sugar?', why: 'This offers her the sugar. You want it for yourself.' }, { fr: 'Donne le sucre.', en: 'Give the sugar.', why: 'Correct French, but it is an order. Add a question and *s’il te plaît*.' }, { fr: 'Tu peux me passer le sucre, s’il te plaît ?', en: 'Can you pass me the sugar, please?', ok: true, v: 'f', why: '*Tu peux me passer…, s’il te plaît ?* It works for the salt, the bread and the water too.' }] },
    { who: 'Gabin', say: s('Encore une crêpe ?', 'Another crêpe?', 'm'), want: 'You are still hungry. Say yes.', stage: '0', after: '1', says: [
      { fr: 'Merci, ça ira.', en: 'Thanks, I’m fine.', why: '*Merci, ça ira* means no, thank you. The crêpe goes to Lou.' }, { fr: 'Oui, avec plaisir !', en: 'Yes, with pleasure!', ok: true, v: 'f', why: '*Avec plaisir*, or *volontiers*. Careful: *merci* alone often means no.' }, { fr: 'Non, sans façon.', en: 'No, thank you, really.', why: '*Sans façon* is a friendly and clear no.' }] },
    { who: 'Gabin', say: s('Tu veux du cidre ?', 'Would you like some cider?', 'm'), want: 'No cider for you: you would like water.', stage: '1', after: '1', says: [
      { fr: 'Non merci, pas du cidre. Je veux de l’eau.', en: '', why: 'Two things to repair: *pas* **de** *cidre*, and *je veux* is a little hard. Say *je veux bien* or *je voudrais*.' }, { fr: 'Oui, de l’eau dans le cidre.', en: '', why: 'In Brittany, nobody will forgive you.' }, { fr: 'Non merci, pas de cidre pour moi. Je veux bien de l’eau.', en: 'No thanks, no cider for me. I’d be glad of some water.', ok: true, v: 'f', why: '*Pas de cidre*, then *de l’eau*. *Je veux bien* is a polite yes, please.' }] },
    { who: 'Gabin', say: s('Allez, une petite dernière ?', 'Come on, one last little one?', 'm'), want: 'You cannot eat any more. Refuse, and be kind.', stage: '0', after: '0', says: [
      { fr: 'Non merci, j’ai très bien mangé.', en: 'No thank you, that was a very good meal.', ok: true, v: 'f', why: 'The perfect answer: it refuses the crêpe and thanks the cook.' }, { fr: 'Non merci, je suis plein comme une outre.', en: '', why: 'Very familiar, and *être plein* can also mean to be drunk. Keep it for old friends.' }, { fr: 'Non, j’en ai assez.', en: '', why: '*J’en ai assez* also means I am fed up. Poor Gabin!' }] },
    { who: 'Gabin', say: s('Tu t’en vas déjà ?', 'Are you leaving already?', 'm'), want: 'Thank him for the evening.', stage: '0', after: '0', says: [
      { fr: 'De rien, c’était bon.', en: '', why: '*De rien* answers a thank you. Here, it is for you to say thank you.' }, { fr: 'Merci pour tout, c’était délicieux !', en: 'Thank you for everything, it was delicious!', ok: true, v: 'f', why: '*C’était délicieux*: you speak of a meal that is over, so in the imparfait.' }, { fr: 'Merci, c’était mangeable.', en: '', why: '*Mangeable* means that one can eat it, and no more.' }] },
  ] }),

  ex('fin', { kind: 'order', title: 'Words in the bowl', how: 'Put the words back in order.', items: [
    { words: ['Je', 'n’ai', 'pas', 'de', 'farine.'], en: 'I haven’t got any flour.', why: '*Ne… pas* goes around the verb, then *de*.' },
    { words: ['Tu veux', 'de la', 'confiture', 'sur', 'ta crêpe ?'], en: 'Would you like some jam on your crêpe?', why: 'Some jam: *de la confiture*.' },
    { words: ['La première', 'est', 'toujours', 'ratée.'], en: 'The first one always goes wrong.', why: '*Toujours* comes after the verb.' },
  ] }, ['side', 'plie-4>miettes', 'froment>miettes', 'galette>miettes', 'ratee>miettes']),
  fin);
