// 9. Les gaufres de Liège. The fair at night: to order, to pay, septante and nonante, here or to take away.
import { chapter, cook, custom, ex, fin, grid, h, mute, nb, open, p, phrases, recipe, s, scene, seat, stock, talk, text } from './make';

const amounts = (...list: [string, string][]) => list.map(([fr, en]) => mute(fr, en));

export const C09 = chapter('gaufres',
  open('La nuit, le froid, les lumières… et du sucre qui brûle les doigts.', 'The night, the cold, the lights… and sugar that burns your fingers.',
    s('Fernand Delvaux, de Liège. Soixante-dix ans, dont cinquante derrière son fer à gaufres.', 'Fernand Delvaux, from Liège. Seventy years old, fifty of them behind his waffle iron.', 'f'),
    ['*je voudrais, je vais prendre*: to order', '*sur place* or *à emporter*: here, or to take away', '*septante, nonante*: to count in Belgium', 'to pay, and to get your change']),

  talk('comptoir', { fr: 'Trois gaufres !', en: 'Fernand’s stall, eight in the evening, two degrees.', where: 'Fernand behind his counter at night, under a red and white awning; Gabin and Lou in front, a big wheel of lights behind them', lines: [
    { who: 'Gabin', ...s('Bonsoir ! Je voudrais trois gaufres, s’il vous plaît.', 'Good evening! I’d like three waffles, please.', 'm') },
    { who: 'Fernand', ...s('Trois gaufres, c’est parti ! Attention, elles sont brûlantes.', 'Three waffles, coming up! Careful, they’re burning hot.', 'm2') },
    { who: 'Lou', ...s('Et le chocolat, il est où ?', 'And where’s the chocolate?', 'f') },
    { who: 'Fernand', ...s('Sur une gaufre de Liège ? Malheureuse ! Le sucre est dedans.', 'On a Liège waffle? Good heavens, child! The sugar’s inside.', 'm2') },
    { who: 'Fernand', ...s('Ça fait onze euros septante, s’il vous plaît.', 'That’s eleven euros seventy, please.', 'm2') },
    { who: 'Gabin', ...s('Septante ? Ah oui, soixante-dix ! Voilà douze euros, gardez la monnaie.', 'Septante? Oh yes, seventy! Here’s twelve euros, keep the change.', 'm') },
  ] }),

  text('commande',
    h('Never just “I want”'),
    p('*Je veux* is what Lou says, and Lou is seven. You have three better ways.'),
    grid(['', 'you say', ''], '1.6fr 1fr 1.1fr',
      ['**Je voudrais** une gaufre.', 'I would like', 'safe everywhere'], ['**Je vais prendre** une gaufre.', 'I’ll have', 'you have chosen'], ['Une gaufre, **s’il vous plaît**.', 'a waffle, please', 'quick, and quite polite']),
    p('Then comes the question: *C’est pour manger **ici**, ou pour **emporter** ?* In a café: *sur place*.'),
    p('At the end, *Ce sera tout ?* Say *Oui, ce sera tout, merci*, or you go home with nine waffles.'),
    nb('*Bonjour* first, always.'), ['foot', 'gf-papier', 'gf-gaufre', 'gf-papier', 'gf-gaufre']),

  ex('guichet', { kind: 'choose', title: 'What do you say?', how: 'You are in front of the counter, and there are nine people behind you.', items: [
    { q: 'You have made up your mind: two waffles.', options: [{ text: 'Je vais prendre deux gaufres.', ok: true, why: '*Je vais prendre…*, I’ll have…: your choice is made.' }, { text: 'Je vais apprendre deux gaufres.', why: '*Apprendre* is to learn. By heart?' }, { text: 'Je vais rendre deux gaufres.', why: '*Rendre* is to give back.' }] },
    { q: 'You want to eat them while you walk.', options: [{ text: 'C’est pour manger ici.', why: 'He will look for a chair, and he has none.' }, { text: 'C’est pour emporter.', ok: true, why: '*Emporter*: to take away with you.' }, { text: 'C’est pour importer.', why: '*Importer* needs a boat and some papers.' }] },
    { q: 'You need nothing else.', options: [{ text: 'C’est fini, merci.', why: 'It sounds as if you were leaving him.' }, { text: 'Tout est là, non ?', why: 'That is a reproach: something is missing.' }, { text: 'Ce sera tout, merci.', ok: true, why: '*Ce sera tout*: word for word, that will be all.' }] },
    { q: 'You have a card, and no coins.', options: [{ text: 'Je peux payer par carte ?', ok: true, why: '*Par carte*, by card; *en liquide*, in cash.' }, { text: 'Je peux payer la carte ?', why: '*La carte* is also the menu. It is not for sale.' }, { text: 'Je peux jouer aux cartes ?', why: 'With nine people behind you?' }] },
  ] }, ['corner', 'gf-gaufre>gf-papier-vide']),

  ex('file', { kind: 'order', title: 'With your mouth full', how: 'Nobody understood. Put the words back in order.', items: [
    { words: ['Il me faudrait', 'encore', 'deux', 'gaufres.'], en: 'I need two more waffles.', why: '*Encore deux*, two more: *encore* comes before the number.' },
    { words: ['Vous', 'n’auriez pas', 'une', 'serviette ?'], en: 'You wouldn’t have a napkin, would you?', why: '*Vous n’auriez pas… ?*: a question so polite that nobody says no.' },
    { words: ['Vous pouvez', 'me', 'rendre', 'la monnaie ?'], en: 'Can you give me my change?', why: '*Me* goes just before the verb that it belongs to: *me rendre*.' },
  ] }, ['corner', 'gf-papier']),

  text('nombres',
    h('Septante and nonante'),
    p('In France, seventy is sixty-ten, and ninety is four-twenty-ten. In Belgium and in Switzerland, somebody was kinder.'),
    grid(['', 'France', 'Belgium'], '.6fr 1.6fr 1.5fr',
      ['70', 'soixante-dix', '**septante**'], ['71', 'soixante et onze', '**septante et un**'], ['75', 'soixante-quinze', '**septante-cinq**'], ['80', 'quatre-vingts', 'quatre-vingts'], ['90', 'quatre-vingt-dix', '**nonante**'], ['99', 'quatre-vingt-dix-neuf', '**nonante-neuf**']),
    p('Eighty stays *quatre-vingts* in Belgium. In a few Swiss cantons, it is *huitante*.'),
    nb('Prices: the euros first, then the cents, and no small word between them. 11,70 €: *onze euros septante*.')),

  ex('chiffres', { kind: 'pick', title: 'How much, Fernand?', how: 'He says a number, and holds out his hand. Which one is it?', cards: [
    { front: 'septante-cinq', options: ['65', '75', '95'], ok: 1, why: '*Septante*, 70, and five. In Paris: *soixante-quinze*.' },
    { front: 'nonante-neuf', options: ['79', '89', '99'], ok: 2, why: '*Nonante*, 90, and nine. In Paris it takes four words: *quatre-vingt-dix-neuf*.' },
    { front: 'quatre-vingt-trois', options: ['83', '93', '423'], ok: 0, why: '80 and 3. This one is the same in Belgium and in France.' },
    { front: 'septante et un', options: ['61', '71', '81'], ok: 1, why: 'With *un*, French adds *et*: *vingt et un*, *septante et un*.' },
    { front: 'soixante et onze', options: ['61', '71', '91'], ok: 1, why: 'A French customer: sixty and eleven. It is *septante et un*.' },
    { front: 'nonante-quatre', options: ['74', '84', '94'], ok: 2, why: '*Nonante*, 90, and four. In Paris: *quatre-vingt-quatorze*.' },
  ] }, ['band', 'gf-gaufre', 'gf-papier', 'gf-bruxelles', 'gf-gaufre']),

  scene('foire', { fr: 'La foire d’octobre', en: 'It opens in October, stays until the middle of November, and fills Liège with a smell of sugar.', low: true, items: [
    { x: 50, y: 24, ...s('le manège', 'the merry-go-round', 'm2') }, { x: 72, y: 60, ...s('les ballons', 'the balloons', 'm2') },
  ] }, { en: 'Gabin and Lou are at the counter. Three people are ahead of you.', items: [
    { x: 36, y: 45, ...s('les chaises volantes', 'the flying chairs', 'm2') }, { x: 72, y: 95, ...s('la file d’attente', 'the queue', 'm2') },
  ] }),

  custom('cousines', {
    fr: 'trois gaufres', en: 'Three waffles that must not be mixed up.', text: 'The story goes that the cook of a prince-bishop of Liège, in the eighteenth century, threw lumps of sugar into his brioche dough. It is probably too pretty to be true.',
    items: [
      { pic: 'gf-gaufre', name: s('la gaufre de Liège', 'small, thick, uneven', 'm2'), fr: '', en: 'Made of a brioche dough, with grains of sugar that melt on the iron. You eat it as it is, in the street.' },
      { pic: 'gf-bruxelles', name: s('la gaufre de Bruxelles', 'large, light, rectangular', 'm2'), fr: '', en: 'Made of a batter, crisp outside, almost empty inside. This one may have sugar on it, cream, or strawberries.' },
      { pic: 'gf-fourree', name: s('la gaufre fourrée', 'flat, soft, with a filling', 'm2'), fr: '', en: 'From the north of France, around Lille: thin, oval, and filled with butter and brown sugar.' },
    ],
  }),

  stock({
    fr: 'Pour les gaufres, il faut…', en: 'You need… Set the number of waffles.', pic: 'gaufres',
    foot: 'And a pinch of salt. No waffle iron? A hot pan makes flat, ugly and delicious ones. Flour, eggs, milk: ask about allergies.',
    steps: [
      { n: 5, who: mute('Pour cinq gaufres', 'for five waffles') }, { n: 10, who: { ...s('Pour dix gaufres', 'for ten waffles', 'm2'), say: 'Pour dix gaufres : cinq cents grammes de farine, quinze centilitres de lait, vingt-cinq grammes de levure, deux œufs, deux cents grammes de beurre et deux cent cinquante grammes de sucre perlé.' } }, { n: 20, who: mute('Pour vingt gaufres', 'for twenty waffles') },
    ],
    items: [
      { pic: 'gf-farine', amounts: amounts(['250 g **de farine**', 'flour, 2 cups'], ['500 g **de farine**', 'flour, 4 cups'], ['1 kg **de farine**', 'flour, 8 cups']) }, { pic: 'gf-lait', amounts: amounts(['7,5 cl **de lait**', 'milk, 5 tablespoons'], ['15 cl **de lait**', 'milk, 10 tablespoons'], ['30 cl **de lait**', 'milk, 1¼ cups']) },
      { pic: 'gf-levure', amounts: amounts(['12 g **de levure**', 'fresh yeast'], ['25 g **de levure**', 'fresh yeast, or 8 g dry'], ['50 g **de levure**', 'fresh yeast']) }, { pic: 'gf-oeufs', amounts: amounts(['1 **œuf**', 'egg'], ['2 **œufs**', 'eggs'], ['4 **œufs**', 'eggs']) },
      { pic: 'gf-beurre', amounts: amounts(['100 g **de beurre**', 'soft butter, 7 tablespoons'], ['200 g **de beurre**', 'soft butter, 14 tablespoons'], ['400 g **de beurre**', 'soft butter, 1¾ cups']) }, { pic: 'gf-perle', amounts: amounts(['125 g **de sucre perlé**', 'pearl sugar, ⅔ cup'], ['250 g **de sucre perlé**', 'pearl sugar, 1⅓ cups'], ['500 g **de sucre perlé**', 'pearl sugar, 2⅔ cups']) },
    ],
  }),

  recipe('recette', { fr: 'la recette', en: 'Fernand’s Liège waffles: about ten.', from: 1, time: [['Préparation', '25 min'], ['Repos', '1 h 15'], ['Cuisson', '4 min']], steps: [
    { pic: 'gf-1', ...s('Faites tiédir le lait et délayez la levure dedans.', 'Warm the milk a little and stir the yeast into it.', 'm2') },
    { pic: 'gf-2', ...s('Mélangez la farine, le sel, les œufs et le lait. Pétrissez dix minutes, en ajoutant le beurre mou petit à petit.', 'Mix the flour, salt, eggs and milk. Knead for ten minutes, adding the soft butter little by little.', 'm2') },
    { pic: 'gf-3', ...s('Couvrez, puis laissez lever une heure dans un endroit chaud.', 'Cover, then let it rise for an hour in a warm place.', 'm2') },
  ] }),
  recipe('recette-2', { fr: '', en: '', from: 4, steps: [
    { pic: 'gf-4', ...s('Ajoutez le sucre perlé à la fin, sinon il fond dans la pâte.', 'Add the pearl sugar at the end, otherwise it melts into the dough.', 'm2') },
    { pic: 'gf-5', ...s('Faites dix boules et laissez-les reposer un quart d’heure.', 'Make ten balls and let them rest for a quarter of an hour.', 'm2') },
    { pic: 'gf-6', ...s('Faites-les cuire trois à quatre minutes dans un gaufrier bien chaud.', 'Cook them for three to four minutes in a very hot waffle iron.', 'm2') },
  ], tip: mute('Le sucre fondu brûle bien plus que l’eau bouillante : attendez trois minutes.', 'Melted sugar burns far worse than boiling water: wait three minutes, and keep small hands away from the iron.') }),

  cook('Le fer est chaud', 'Fernand has to answer the telephone. He gives orders with one hand.', {
    end: 'gf-servi', served: s('Pas mal ! Mais attends avant de mordre : le sucre brûle !', 'Not bad! But wait before you bite: the sugar burns!', 'm2'),
    rounds: [
      { say: s('Mets la levure dans du lait tiède. Tiède, pas bouillant !', 'Put the yeast into lukewarm milk. Lukewarm, not boiling!', 'm2'), stage: 'gf-s-lait', after: 'gf-s-levure', opts: [
        { pic: 'gf-bouillant', name: 'Milk at 100 degrees', why: 'It is *bouillant*, boiling: the yeast is dead, and so is the waffle.' }, { pic: 'gf-tiede', name: 'Milk at 35 degrees', ok: true, why: '*Tiède*: neither hot nor cold, like a bath for a baby.' }, { pic: 'gf-froid', name: 'Milk with ice in it', why: 'It is *glacé*. The yeast sleeps, and Fernand waits.' }] },
      { say: s('Maintenant, il me faut du beurre bien mou.', 'Now I need some very soft butter.', 'm2'), stage: 'gf-s-oeufs', after: 'gf-p0', opts: [
        { pic: 'gf-dur', name: 'Butter straight from the fridge', why: 'It is *dur*, hard: you will break the spoon.' }, { pic: 'gf-fondu', name: 'Melted butter', why: 'It is *fondu*, melted: the dough will be oily.' }, { pic: 'gf-mou', name: 'Soft butter', ok: true, why: '*Mou*, soft; for a thing in the feminine, *molle*: *une pâte molle*.' }] },
      { say: s('Laisse lever la pâte : elle doit doubler de volume.', 'Let the dough rise: it must double in size.', 'm2'), stage: 'gf-p0', after: 'gf-p2', clock: { stages: ['gf-p0', 'gf-p1', 'gf-p2', 'gf-p3'], right: 2, says: ['It has not moved.', 'It is growing: *elle lève*.', 'It is twice as big: *elle a doublé*.', 'It has left the bowl.'], early: '*Pas encore !* It must be twice as big.', late: 'It is on its way to the river Meuse. *Doubler*, not *tripler* !', good: '*Doubler de volume*: to become twice as big.', act: ['Arrêter', 'Stop here'] } },
      { say: s('Et le sucre ? Le perlé, évidemment !', 'And the sugar? The pearl sugar, of course!', 'm2'), stage: 'gf-p2', after: 'gf-s-sucre', opts: [
        { pic: 'gf-perle', name: 'White lumps of sugar', ok: true, why: '*Perlé*, like pearls. The lumps melt on the iron, not in the dough.' }, { pic: 'gf-poudre', name: 'Caster sugar', why: 'This is *du sucre en poudre*: it disappears into the dough.' }, { pic: 'gf-roux', name: 'Brown sugar', why: 'This is *du sucre roux*. Lovely in Lille, forbidden here.' }] },
      { say: s('Fais des boules de cent vingt grammes.', 'Make balls of a hundred and twenty grams.', 'm2'), stage: 'gf-s-sucre', after: 'gf-s-boules', opts: [
        { pic: 'gf-1kg', name: 'A ball of 1.2 kilos', why: '*Un kilo deux* ! The iron will not close.' }, { pic: 'gf-120g', name: 'A ball of 120 grams', ok: true, why: '*Cent vingt*, 120: the size of a small orange.' }, { pic: 'gf-20g', name: 'A ball of 20 grams', why: 'This is *vingt*. A waffle for a mouse.' }] },
      { say: s('Quatre minutes, pas plus ! Je veux qu’elle soit dorée.', 'Four minutes, no more! I want it golden.', 'm2'), stage: 'gf-c0', after: 'gf-c2', clock: { stages: ['gf-c0', 'gf-c1', 'gf-c2', 'gf-c3'], right: 2, says: ['It is raw: *crue*.', 'Two minutes: *trop pâle*.', 'Four minutes: *bien dorée*.', 'Nine minutes: *carbonisée*.'], early: 'Close the iron again. She wants to be *dorée*.', late: '*Carbonisée !* Even the ducks said no.', good: '*Dorée*: the sugar has turned into caramel.', act: ['Ouvrir le fer', 'Open the iron'] } },
    ],
  }),

  ex('belge', { kind: 'match', title: 'A word from Liège', how: 'The same thing has two names. Tie the Belgian word to the word that they use in Paris.', start: 'Begin with Belgium, on the left.', pairs: [
    { left: 'nonante', right: 'quatre-vingt-dix', why: 'Ninety. *Nonante euros*, and a long cold silence from the tourist.' },
    { left: 'une drache', right: 'une grosse averse', why: 'Heavy rain. There is a verb too: *il drache !*' },
    { left: 'un chicon', right: 'une endive', why: 'The white leaves that Belgium cooks with ham and cheese.' },
    { left: 'un GSM', right: 'un portable', why: 'A mobile phone.' },
    { left: 'un essuie de vaisselle', right: 'un torchon', why: 'A tea towel. *Essuyer*: to wipe, to dry.' },
  ] }, ['desk', 'gf-bruxelles', 'gf-perle', 'gf-gaufre', 'gf-5']),

  phrases('payer', { fr: 'on paie ?', en: 'For the counter, the café and the baker’s.', groups: [
    { pic: 'gf-papier', title: 'You order', lines: [s('Je vais prendre une gaufre, à emporter.', 'I’ll have a waffle, to take away.', 'f'), s('Ce sera tout, merci.', 'That’ll be all, thank you.', 'f')] },
    { pic: 'gf-heure', title: 'You wait', lines: [s('Excusez-moi, je crois que j’étais là avant vous.', 'Excuse me, I think I was before you.', 'f')] },
    { pic: 'gf-papier-vide', title: 'You pay', lines: [s('Je peux payer par carte ?', 'Can I pay by card?', 'f')] },
  ], foot: 'In Belgium, *s’il vous plaît* also means *here you are*. Fernand says it when he hands you the waffle, and he is not asking for anything.' }),

  ex('message', { kind: 'spot', title: 'Gabin’s message', how: 'He typed it with sugar on his fingers. Touch the four mistakes.', mistakes: 4, miss: 'This is right. Look for a wrong word, or a letter that is missing.', text: [
    'On est à la foire ! (Je vais prendre|This is right: *je vais prendre*, I am going to take.) des photos. Fernand m’a demandé si c’était pour [importer=>emporter|*Emporter*, to take away. *Importer* is for ships.].',
    'J’ai dit : « [Je voudrai=>Je voudrais|*Je voudrais*, with an *s*: it is the conditional, the polite form.] trois gaufres, s’il vous plaît. »',
    'Ça faisait (onze euros septante|11,70 €: this is right in Belgium.) : j’ai donné douze euros, et j’ai laissé [le monnaie=>la monnaie|*La monnaie*, the change, is feminine.].',
    'Lou (a mangé|This is right.) la moitié de [mon gaufre=>ma gaufre|*Une gaufre*, so *ma gaufre*.]. On rentre !',
  ] }, ['corner', 'gf-papier-vide']),

  seat('Et une autre !', 'Odile sends you to the counter. Listen, order, pay… and keep an eye on Lou.', { end: 'abde', bravo: 'Quatre gaufres pour trois !', rounds: [
    { who: 'Odile', say: s('On est trois. Prends une gaufre pour chacun, s’il te plaît.', 'There are three of us. Get one waffle each, please.', 'f'), stage: '', after: '', count: { pic: 'gf-gaufre', n: 3, unit: 'gaufres', less: '*Pour chacun*: one for each. Somebody is going to cry.', more: '*On est trois*: there are three of us, not more.', good: '*Une pour chacun*, one each: three waffles.' } },
    { who: 'Fernand', say: s('C’est pour manger ici, ou pour emporter ?', 'Is it to eat here, or to take away?', 'm2'), want: 'Odile and Lou are waiting next to the merry-go-round.', stage: '', after: 'abc', says: [
      { fr: 'Ici, s’il vous plaît.', en: 'Here, please.', why: 'Then Odile and Lou can wait for a long time.' }, { fr: 'Pour emporter, s’il vous plaît.', en: 'To take away, please.', ok: true, why: '*Emporter*: he wraps them in paper.' }, { fr: 'Oui, s’il vous plaît.', en: 'Yes, please.', why: 'Yes what? He offered you two things.' }] },
    { who: 'Fernand', say: s('Ça fait onze euros septante, s’il vous plaît.', 'That’s eleven euros seventy, please.', 'm2'), want: 'Put the exact money on the counter.', stage: 'abc', after: 'abc', pay: { sum: 1170, coins: [1000, 500, 200, 100, 50, 20, 10], less: 'There is something missing. *Septante*, in France, is *soixante-dix*.', more: 'That is too much. Fernand is honest: he pushes a coin back to you.', good: '*Onze euros septante*: 11,70 €, to the cent.' } },
    { who: 'Lou', say: s('Oh non… je l’ai fait tomber !', 'Oh no… I dropped it!', 'f'), want: 'One waffle is on the ground. Ask Fernand for another one.', stage: 'abd', after: 'abde', says: [
      { fr: 'Vous m’en mettez une autre, s’il vous plaît ?', en: 'Could you give me another one, please?', ok: true, why: '*Une autre*, because it is *une gaufre*. *En* stands for *gaufre*.' }, { fr: 'Vous m’en mettez un autre, s’il vous plaît ?', en: 'Could you give me another one, please? (masculine)', why: 'Almost. *Une gaufre* is feminine: *une autre*.' }, { fr: 'Vous me mettez l’autre, s’il vous plaît ?', en: 'Could you give me the other one, please?', why: '*L’autre* is the other one: the one on the ground?' }] },
    { who: 'Fernand', say: s('Trois euros nonante. Et celle-là, petite, tiens-la bien !', 'Three euros ninety. And hold on tight to that one, little one!', 'm2'), want: 'Pay for the fourth waffle.', stage: 'abde', after: 'abde', pay: { sum: 390, coins: [200, 100, 50, 20, 10], less: 'Not yet. *Nonante*: ninety cents.', more: 'Too much. *Trois euros nonante*, not *quatre*.', good: '*Trois euros nonante*, 3,90 €. Now you can count in Liège.' } },
  ] }),
  fin);
