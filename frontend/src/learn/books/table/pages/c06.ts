// 6. La ratatouille. Nice, the market in August: the word en, prices, and how to be served.
import { chapter, cook, custom, ex, fin, grid, h, mute, nb, open, p, phrases, pics, recipe, s, scene, seat, stock, talk, text } from './make';

const amounts = (...list: [string, string][]) => list.map(([fr, en]) => mute(fr, en));

export const C06 = chapter('ratatouille',
  open('Tout l’été dans une cocotte, et une cuillère en bois.', 'The whole summer in one pot, and a wooden spoon.',
    s('Mireille Giordan vend ses légumes à Nice, sur le cours Saleya. Pour elle, une ratatouille en hiver, c’est une erreur.', 'Mireille Giordan sells her own vegetables in Nice, on the cours Saleya. For her, a ratatouille in winter is a mistake.', 'f'),
    ['the word *en*: *j’en voudrais un kilo*', 'to buy by weight, by the piece, by the bunch', 'to understand a price', 'seven colours, one pot']),

  stock({
    fr: 'Pour la ratatouille, il faut…', en: 'You need… Set the number of guests.', pic: 'ratatouille',
    foot: 'And, for four: 10 cl of olive oil, thyme, two bay leaves, a bunch of basil and salt. No meat, no milk, no egg, no gluten: it suits almost everybody.',
    steps: [
      { n: 2, who: mute('Pour deux personnes', 'for two people') }, { n: 4, who: { ...s('Pour quatre personnes', 'for four people', 'f2'), say: 'Pour quatre personnes : deux aubergines, trois courgettes, deux poivrons, huit cents grammes de tomates, deux oignons et trois gousses d’ail.' } }, { n: 8, who: mute('Pour huit personnes', 'for eight people') },
    ],
    items: [
      { pic: 'ra-aubergines', amounts: amounts(['1 **aubergine**', 'aubergine'], ['2 **aubergines**', 'aubergines'], ['4 **aubergines**', 'aubergines']) }, { pic: 'ra-courgettes', amounts: amounts(['2 **courgettes**', 'small courgettes'], ['3 **courgettes**', 'courgettes'], ['6 **courgettes**', 'courgettes']) },
      { pic: 'ra-poivrons', amounts: amounts(['1 **poivron**', 'pepper'], ['2 **poivrons**', 'peppers'], ['4 **poivrons**', 'peppers']) }, { pic: 'ra-tomates', amounts: amounts(['400 g **de tomates**', 'tomatoes, 14 oz'], ['800 g **de tomates**', 'tomatoes, 1¾ lb'], ['1,6 kg **de tomates**', 'tomatoes, 3½ lb']) },
      { pic: 'ra-oignons', amounts: amounts(['1 **oignon**', 'onion'], ['2 **oignons**', 'onions'], ['4 **oignons**', 'onions']) }, { pic: 'ra-ail', amounts: amounts(['2 gousses **d’ail**', 'cloves of garlic'], ['3 gousses **d’ail**', 'cloves of garlic'], ['6 gousses **d’ail**', 'cloves of garlic']) },
    ],
  }),

  talk('etal', { fr: 'Et avec ceci ?', en: 'Saturday, nine o’clock, in front of Mireille’s stall.', where: 'Mireille in her straw hat behind the crates, and Gabin in front of them', lines: [
    { who: 'Gabin', ...s('Bonjour madame ! Je voudrais des tomates, c’est pour une ratatouille.', 'Good morning! I’d like some tomatoes, it’s for a ratatouille.', 'm') },
    { who: 'Mireille', ...s('Ah, très bien. Vous en voulez combien ?', 'Ah, very good. How many do you want?', 'f2') },
    { who: 'Gabin', ...s('J’en voudrais un kilo, s’il vous plaît.', 'I’d like a kilo, please.', 'm') },
    { who: 'Mireille', ...s('Voilà. Et avec ceci ? Des aubergines ? Il m’en reste deux.', 'There you are. Anything else? Aubergines? I’ve got two left.', 'f2') },
    { who: 'Gabin', ...s('Je les prends. Ça fait combien ?', 'I’ll take them. How much is that?', 'm') },
    { who: 'Mireille', ...s('Quatre euros quatre-vingt-dix. Et le basilic, je vous l’offre.', 'Four euros ninety. And the basil is a present.', 'f2') },
    { who: 'Mireille', ...s('Un conseil : faites-en trop. Le lendemain, elle est encore meilleure.', 'A piece of advice: make too much. The next day, it’s even better.', 'f2') },
  ] }),

  text('en',
    h('Two letters that save time'),
    p('*Vous voulez **des tomates** ? — J’**en** voudrais un kilo.* Nobody says *tomates* twice: *en* takes its place. The number, or the weight, stays at the end.'),
    grid(['', 'for example', ''], '1fr 1.7fr 1.2fr',
      ['some', ['J’**en** prends.', 'I’ll have some.'], ''], ['a quantity', ['J’**en** prends **deux**.', 'I’ll have two.'], 'English drops it: *two*'], ['no more', ['Il n’y **en** a plus.', 'There aren’t any left.'], ''], ['an order', ['Mettez-m’**en** trois.', 'Give me three.'], 'after the verb']),
    p('But for these ones, that one, all of it, use *le, la, les*: *Ces deux aubergines ? Je **les** prends.*'),
    nb('A figure alone is not enough. *Je voudrais trois* sounds broken; *j’en voudrais trois* is French.')),

  ex('reponses', { kind: 'match', wide: true, title: 'Over the crates', how: 'Tie each question to its answer.', start: 'Begin on the left, with the question.', pairs: [
    { left: 'Combien de tomates vous faut-il ?', right: 'Il m’en faut un kilo.', why: '*En* is *de tomates*, and the weight stays at the end.' },
    { left: 'Il reste des figues ?', right: 'Non, il n’y en a plus.', why: 'No more figs: *il n’y en a plus*.' },
    { left: 'Vous prenez ces deux melons ?', right: 'Oui, je les prends.', why: '*Ces deux melons*, these two and no others: *les*.' },
    { left: 'Vous voulez un sac ?', right: 'Merci, j’en ai un.', why: '*J’en ai un*, I have one: *un sac*.' },
    { left: 'Et avec ceci ?', right: 'Ce sera tout, merci.', why: '*Et avec ceci ?* is the question of every shop: anything else?' },
  ] }, ['desk', 'ra-tomates', 'ra-poivrons', 'ra-aubergines', 'ra-ail']),

  pics('poids', { fr: 'comment ça se vend ?', en: 'By weight, by the bunch, or one at a time.', cols: 2, items: [
    { pic: 'ra-kilo', ...s('un kilo de tomates', 'a kilo of tomatoes', 'f2') }, { pic: 'ra-livre', ...s('une livre d’oignons', 'half a kilo: the old pound', 'f2') },
    { pic: 'ra-bouquet', ...s('un bouquet de basilic', 'a bunch of basil', 'f2') }, { pic: 'ra-tete', ...s('une tête d’ail', 'a head of garlic', 'f2') },
    { pic: 'ra-piece', ...s('un euro vingt la pièce', 'one euro twenty each', 'f2') }, { pic: 'ra-filet', ...s('un filet d’huile d’olive', 'a trickle of olive oil', 'f2') },
  ], foot: 'After all these, only *de* or *d’*: *un bouquet **de** basilic*, *une tête **d’**ail*.' }),

  ex('ou', { kind: 'cross', title: 'Some, or these?', how: 'Cross out the pronoun that does not fit.', items: [
    'Ces tomates sont superbes : je [les|en|These tomatoes, and all of them: *je les prends toutes*.] prends toutes.',
    'Des citrons ? Bien sûr. Vous [en|les|A quantity of lemons: *vous en voulez combien ?*] voulez combien ?',
    'Ce melon, on [le|en|This melon, the whole of it: *on le mange*.] mange en entier ce soir, il est parfait.',
    'Du basilic, il faut [en|le|Some basil: *il faut en mettre*.] mettre beaucoup, et à la fin.',
    'Des fraises en octobre ? Il n’y [en|les|*Il y en a*, *il n’y en a plus*: always *en*.] a plus, revenez au printemps !',
  ] }, ['corner', 'ra-panier']),

  scene('cours', { fr: 'Cours Saleya, 9 h', en: 'Nice. Flowers and vegetables every day but Monday. The sea is behind the houses.', low: true, items: [
    { x: 70, y: 46, ...s('les fleurs', 'the flowers', 'f2') }, { x: 78, y: 33, ...s('un panier', 'a basket', 'f2') }, { x: 52, y: 72, ...s('un chien', 'a dog', 'f2') },
  ] }, { en: 'Two friends have done their shopping. They have been here since eight.', items: [
    { x: 62, y: 45, ...s('la terrasse d’un café', 'the tables outside a café', 'f2') }, { x: 82, y: 64, ...s('un chapeau de paille', 'a straw hat', 'f2') }, { x: 66, y: 94, ...s('une caisse d’aubergines', 'a crate of aubergines', 'f2') },
  ] }),

  recipe('recette', { fr: 'la recette', en: 'Mireille’s ratatouille, for four people.', from: 1, time: [['Préparation', '30 min'], ['Cuisson', '1 h 20']], steps: [
    { pic: 'ra-1', ...s('Coupez les aubergines, les courgettes et les poivrons en gros cubes.', 'Cut the aubergines, the courgettes and the peppers into big cubes.', 'f2') },
    { pic: 'ra-2', ...s('Faites-les dorer dans l’huile d’olive, dix minutes chacun : chaque légume à son tour, jamais ensemble.', 'Brown them in olive oil, ten minutes for each: every vegetable in its turn, never together.', 'f2') },
    { pic: 'ra-3', ...s('Dans une cocotte, faites revenir les oignons. Ajoutez l’ail et les tomates, et laissez cuire quinze minutes.', 'In a heavy pot, fry the onions gently. Add the garlic and the tomatoes, and cook for fifteen minutes.', 'f2') },
  ] }),
  recipe('recette-2', { fr: '', en: '', from: 4, steps: [
    { pic: 'ra-4', ...s('Mettez tous les légumes dans la cocotte, avec le thym et le laurier. Salez.', 'Put all the vegetables into the pot, with the thyme and the bay leaves. Add salt.', 'f2') },
    { pic: 'ra-5', ...s('Couvrez, et laissez mijoter trente minutes à feu doux.', 'Cover, and leave to simmer for thirty minutes on a low heat.', 'f2') },
    { pic: 'ra-6', ...s('Ajoutez le basilic au dernier moment. Servez chaud, tiède, ou même froid.', 'Add the basil at the last moment. Serve hot, warm, or even cold.', 'f2') },
  ], tip: mute('Demain, elle sera meilleure. Alors, pourquoi en faire peu ?', 'Tomorrow it will be better. So why make a little?') }),

  ex('phrases', { kind: 'order', title: 'Too much noise!', how: 'You only heard pieces. Put the words back in order.', items: [
    { words: ['Vous', 'en', 'voulez', 'combien ?'], en: 'How many do you want?', why: '*En* comes just before the verb, and the question word waits at the end.' },
    { words: ['Mettez-m’en', 'deux', 'bien', 'mûrs.'], en: 'Give me two nice ripe ones.', why: 'In an order, *en* follows the verb: *mettez-m’en deux*.' },
    { words: ['Il n’y', 'en', 'a', 'plus', 'du tout.'], en: 'There are none left at all.', why: '*Il n’y en a plus*: *en* stands between *y* and the verb.' },
  ] }, ['side', 'ra-courgettes>ra-panier-vide', 'ra-bouquet>ra-panier-vide', 'ra-ail>ra-panier-vide', 'ra-panier']),

  cook('Une couleur après l’autre', 'Mireille speaks, you cook. She is patient, but not with short cuts.', {
    end: 'ra-servi', served: s('Ça, c’est une ratatouille ! Vous en gardez un peu pour demain ?', 'Now that is a ratatouille! Are you keeping a little for tomorrow?', 'f2'),
    rounds: [
      { say: s('Coupez les aubergines en gros cubes.', 'Cut the aubergines into big cubes.', 'f2'), stage: 'ra-s-planche', after: 'ra-s-cubes', opts: [
        { pic: 'ra-tranches', name: 'Round slices', why: 'These are *des rondelles*, round slices: good for the oven, not for her pot.' }, { pic: 'ra-cubes', name: 'Big cubes', ok: true, why: '*De gros cubes*: big, so that they keep their shape.' }, { pic: 'ra-des', name: 'Tiny cubes', why: 'These are *de petits dés*: tiny ones would melt.' }] },
      { say: s('Faites-les dorer dans l’huile d’olive.', 'Brown them in olive oil.', 'f2'), stage: 'ra-s-cubes', after: 'ra-s-raw', opts: [
        { pic: 'ra-huile', name: 'A bottle of olive oil', ok: true, why: '*L’huile d’olive*. In Nice, butter is for the tourists’ bread.' }, { pic: 'ra-beurre', name: 'Butter', why: 'This is *le beurre*. She has gone pale.' }, { pic: 'ra-eau', name: 'A jug of water', why: 'This is *l’eau*. In water, nothing gets golden.' }] },
      { say: s('Quand elles sont bien dorées, sortez-les.', 'When they are nicely golden, take them out.', 'f2'), stage: 'ra-s-raw', after: 'ra-s-gold', clock: { stages: ['ra-s-raw', 'ra-s-gold', 'ra-s-burnt'], right: 1, says: ['They are still white.', 'They are golden: *bien dorées*.', 'They are black.'], early: '*Pas encore !* They are still white.', late: '*Trop tard !* They are burnt: *elles ont brûlé*.', good: '*Dorées*, golden: *une aubergine* is feminine, so *dorées*.', act: ['Sortir les aubergines', 'Take the aubergines out'] } },
      { say: s('Et maintenant, les courgettes. Toutes seules !', 'And now the courgettes. By themselves!', 'f2'), stage: 'ra-s-gold', after: 'ra-s-cou', opts: [
        { pic: 'ra-p-tout', name: 'Every vegetable in one pan', why: 'Everything together makes water, and a grey stew.' }, { pic: 'ra-p-deux', name: 'Courgettes and peppers in one pan', why: 'The peppers must wait: she said *toutes seules*.' }, { pic: 'ra-p-cou', name: 'Courgettes alone in the pan', ok: true, why: '*Toutes seules*, all by themselves. The peppers come next.' }] },
      { say: s('Dans la cocotte, les oignons sont prêts. Mettez trois gousses d’ail.', 'In the pot, the onions are ready. Put in three cloves of garlic.', 'f2'), stage: 'ra-s-oignon', after: 'ra-s-ail', count: { pic: 'ra-gousse', n: 3, unit: 'cloves', less: 'She said *trois gousses*. You are in Nice!', more: 'Even in Nice, that is too much: *trois*.', good: '*Une gousse* is one clove; *une tête d’ail* is the whole head.' } },
      { say: s('Ajoutez les tomates, et laissez cuire quinze minutes.', 'Add the tomatoes, and cook for fifteen minutes.', 'f2'), stage: 'ra-s-ail', after: 'ra-s-tomate', opts: [
        { pic: 'ra-50', name: 'Timer: 50 minutes', why: 'This is *cinquante*, 50. She said *quinze*.' }, { pic: 'ra-5min', name: 'Timer: 5 minutes', why: 'This is *cinq*, 5. She said *quinze*.' }, { pic: 'ra-15', name: 'Timer: 15 minutes', ok: true, why: '*Quinze*, 15. Listen: *cinq, quinze, cinquante*.' }] },
      { say: s('Tous les légumes dans la cocotte, et trente minutes à feu doux.', 'All the vegetables into the pot, and thirty minutes on a low heat.', 'f2'), stage: 'ra-s-tomate', after: 'ra-s-tout', opts: [
        { pic: 'ra-doux', name: 'A small blue flame', ok: true, why: '*À feu doux*, on a low heat. *Doux* means soft.' }, { pic: 'ra-vif', name: 'A big flame', why: 'This is *à feu vif*, on a high heat. It would stick to the pot.' }, { pic: 'ra-braise', name: 'A very big flame, with smoke', why: 'That is a fire. Turn it down: *baissez le feu !*' }] },
    ],
  }),

  phrases('acheter', { fr: 'ce sera tout !', en: 'What you say in front of a stall.', groups: [
    { pic: 'ra-tomates', title: 'To choose', lines: [s('Elles sont mûres ? C’est pour ce soir.', 'Are they ripe? They’re for tonight.', 'm'), s('Un peu moins, s’il vous plaît.', 'A little less, please.', 'm')] },
    { pic: 'ra-panier', title: 'To finish', lines: [s('Ce sera tout, merci.', 'That will be all, thank you.', 'm')] },
    { pic: 'ra-840', title: 'To pay', lines: [s('Je vous dois combien ?', 'How much do I owe you?', 'm'), s('Huit euros quarante, s’il vous plaît.', 'Eight euros forty, please.', 'f2')] },
  ], foot: 'The word *euro* goes in the middle of the price, where the comma is written: 8,40 € is *huit **euros** quarante*.' }),

  ex('prix', { kind: 'choose', title: 'How much is that?', how: 'Read the labels, count a little, and choose.', items: [
    { q: '3,60 €', options: [{ text: 'trois soixante euros', why: 'The word *euros* goes in the middle.' }, { text: 'trois euros soixante', ok: true, why: '*Trois euros soixante*: the euros, then the rest.' }, { text: 'trois euros et six', why: 'After the comma, 60 is *soixante*.' }] },
    { q: 'Courgettes : 0,80 € la pièce. You take three.', options: [{ text: 'trois euros huit', why: 'That is 3,08 €. Three times 0,80 makes 2,40.' }, { text: 'quatre euros vingt', why: 'That is 4,20 €: the figures have changed places.' }, { text: 'deux euros quarante', ok: true, why: '*La pièce*, each: three times 0,80 € makes 2,40 €.' }] },
    { q: 'Tomates : 2,50 € le kilo. You take *une livre*.', options: [{ text: 'un euro vingt-cinq', ok: true, why: '*Une livre* is half a kilo, so half the price.' }, { text: 'deux euros cinquante', why: 'That is the price of a whole kilo.' }, { text: 'cinq euros', why: 'That is the price of two kilos.' }] },
    { q: 'Basilic : 1,50 €. You give 2 €. On vous rend…', options: [{ text: 'un euro cinquante', why: 'That is the price of the basil.' }, { text: 'cinquante centimes', ok: true, why: '*Rendre la monnaie*, to give change: 0,50 €.' }, { text: 'quinze centimes', why: '*Quinze* is 15. You must get 50: *cinquante*.' }] },
  ] }, ['corner', 'ra-piece']),

  custom('nice', {
    fr: 'manger dans la rue', en: 'Eating in the street, in Nice', text: '*Ratatouille* comes from *touiller*, to stir, and it was first any bad stew: soldiers called theirs *le rata*. Nice kept the word and changed the dish. While you wait for yours to cook, three things to eat standing up:',
    items: [
      { pic: 'ra-socca', name: s('la socca', 'chickpea pancake', 'f2'), fr: '', en: 'Chickpea flour, water, olive oil, a very hot oven, a lot of pepper. You eat it with your fingers, and you burn them.' },
      { pic: 'ra-bagnat', name: s('le pan-bagnat', 'the wet bread', 'f2'), fr: '', en: 'A round loaf, wet with olive oil: tomatoes, egg, olives, tuna or anchovies. It has fish, egg and gluten in it.' },
      { pic: 'ra-fleurs', name: s('les beignets de fleurs de courgette', 'courgette flower fritters', 'f2'), fr: '', en: 'Yes, the flowers, in a light batter. They are sold in the morning, still open.' },
    ],
  }),

  ex('conseils', { kind: 'fill', title: 'On the paper bag', how: 'Mireille has written her advice on it. Put the words back.', items: [
    { text: ['Coupez de gros [morceaux] : les petits fondent. Chaque légume cuit tout [seul], dans l’huile d’olive.', 'Et pas de sucre ! En août, les tomates en [ont] déjà.'], en: ['Cut big pieces: small ones melt.', 'Each vegetable cooks by itself, in olive oil.', 'And no sugar! In August, tomatoes have some already.'], extra: ['ensemble'] },
    { text: ['Vous êtes quatre ? Faites-en pour [huit]. Le lendemain, elle est encore [meilleure], froide, avec du pain.', 'Et s’il n’en [reste] pas, revenez me voir samedi !'], en: ['There are four of you? Make some for eight.', 'The next day it’s even better, cold, with bread.', 'And if there’s none left, come back and see me on Saturday!'], extra: ['meilleur'] },
  ] }, ['band', 'ra-assiette>ra-vide', 'ra-tomates', 'ra-assiette>ra-vide', 'ra-courgettes']),

  seat('À vous l’étal !', 'Mireille has gone for a coffee. For five minutes, the stall is yours.', { end: 'actb', bravo: 'Mireille vous garde !', rounds: [
    { who: 'Un client', say: s('Bonjour ! Je voudrais deux aubergines, s’il vous plaît.', 'Hello! I’d like two aubergines, please.', 'm2'), stage: '', after: 'a', count: { pic: 'ra-aub', n: 2, unit: 'aubergines', less: 'He said *deux*: one more.', more: 'He said *deux*. He lives alone.', good: '*Deux aubergines*. And you hear the *z* of *deux* before the vowel.' } },
    { who: 'Un client', say: s('Et des courgettes. Mettez-m’en trois.', 'And some courgettes. Give me three.', 'm2'), stage: 'a', after: 'ac', count: { pic: 'ra-courg', n: 3, unit: 'courgettes', less: '*Mettez-m’en trois* means: put three of them in my basket.', more: '*Trois*, not more.', good: '*Mettez-m’en trois*: *en* is *des courgettes*.' } },
    { who: 'Un client', say: s('Et un kilo de tomates bien mûres, c’est pour ce soir.', 'And a kilo of nice ripe tomatoes, they’re for tonight.', 'm2'), stage: 'ac', after: 'act', opts: [
      { pic: 'ra-vertes', name: 'Green tomatoes', why: 'These are *vertes*: good in two weeks. He said *ce soir*.' }, { pic: 'ra-ecrasees', name: 'Crushed tomatoes', why: 'These are more than ripe: they are *écrasées*, crushed.' }, { pic: 'ra-mures', name: 'Ripe red tomatoes', ok: true, why: '*Bien mûres*, nice and ripe. *Mûr* has a small hat, *sur* has none.' }] },
    { who: 'Un client', say: s('Il vous reste du basilic ?', 'Have you got any basil left?', 'm2'), want: 'Look: there is one bunch.', stage: 'act', after: 'actb', says: [
      { fr: 'Oui, il m’en reste un bouquet.', en: 'Yes, I’ve got one bunch left.', ok: true, why: '*Il m’en reste un*: *me* first, then *en*.' }, { fr: 'Oui, je reste un bouquet.', en: 'Yes, I remain a bunch.', why: 'You are not the basil. The verb needs *il*: *il m’en reste un*.' }, { fr: 'Non, il n’y en a plus.', en: 'No, there isn’t any left.', why: 'But there is one, on the right of the basket.' }] },
    { who: 'Un client', say: s('Parfait. Je vous dois combien ?', 'Perfect. How much do I owe you?', 'm2'), want: 'Two at 1,20 €, three at 0,80 €, a kilo at 2,50 €. The basil is a present.', stage: 'actb', after: 'actb', says: [
      { fr: 'Trente euros soixante-dix !', en: 'Thirty euros seventy!', why: '30,70 €? He is leaving. Listen to the order: *sept*, then *trente*.' }, { fr: 'Sept euros trente, et le basilic est offert.', en: 'Seven euros thirty, and the basil is free.', ok: true, why: '2,40 + 2,40 + 2,50 makes 7,30 €. *Offert*, given: *je vous l’offre*.' }, { fr: 'Sept heures trente, et le basilic est offert.', en: 'Half past seven, and the basil is free.', why: '*Sept heures trente* is a time: 7.30 a.m.' }] },
    { who: 'Un client', say: s('Voilà dix euros.', 'Here’s ten euros.', 'm2'), want: 'Give him his change: ten euros, less seven euros thirty.', stage: 'actb', after: 'actb', pay: { sum: 270, coins: [200, 100, 50, 20, 10], less: 'It is not enough yet: he is still waiting with his hand open.', more: 'That is too much: Mireille would lose money.', good: '*Deux euros soixante-dix* : he counts, and he smiles. *Rendre la monnaie*: to give change.' } },
  ] }),
  fin);
