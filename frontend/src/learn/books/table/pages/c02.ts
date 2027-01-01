// 2. La soupe à l’oignon. Paris, four in the morning: the verbs of the kitchen; pendant, en, dans.
import { chapter, cook, custom, ex, fin, grid, h, mute, nb, open, p, pics, recipe, s, scene, seat, stock, talk, text } from './make';

const amounts = (...list: [string, string][]) => list.map(([fr, en]) => mute(fr, en));
const TIME = ['pendant', 'en', 'dans'];

export const C02 = chapter('soupe',
  open('Huit cents grammes d’oignons, trois quarts d’heure, et personne ne pleure.', 'Eight hundred grams of onions, three quarters of an hour, and nobody cries.',
    s('Lucien Morel, de Paris. À seize ans, il portait des choux aux Halles, la nuit. Le secret de sa soupe ? Il faut le lui demander.', 'Lucien Morel, from Paris. At sixteen he carried cabbages at Les Halles, at night. The secret of his soup? You have to ask him.'),
    ['the verbs of every recipe: *éplucher, émincer, mijoter*', 'to give an order in the kitchen: *remue !*, *versez*', '*pendant, en, dans*: the time it takes', 'to lay a table: *à gauche, à droite, au milieu*']),

  stock({
    fr: 'Pour la soupe, il faut…', en: 'You need… Set the number of guests.', pic: 'soupe',
    foot: 'And from the cupboard, for four: a tablespoon of oil, a tablespoon of flour, salt, pepper. No wine? Use a little more stock. Wheat and milk in it: ask about allergies.',
    steps: [
      { n: 2, who: mute('Pour deux personnes', 'for two people') }, { n: 4, who: { ...s('Pour quatre personnes', 'for four people'), say: 'Pour quatre personnes : huit cents grammes d’oignons, cinquante grammes de beurre, quinze centilitres de vin blanc, un litre vingt de bouillon, huit tranches de pain et cent cinquante grammes de comté râpé.' } },
      { n: 6, who: mute('Pour six personnes', 'for six people') }, { n: 8, who: mute('Pour huit personnes', 'for eight people') },
    ],
    items: [
      { pic: 'so-oignons', amounts: amounts(['400 g **d’oignons**', 'onions, 14 oz'], ['800 g **d’oignons**', 'onions, 1¾ lb'], ['1,2 kg **d’oignons**', 'onions, 2⅔ lb'], ['1,6 kg **d’oignons**', 'onions, 3½ lb']) },
      { pic: 'beurre', amounts: amounts(['25 g **de beurre**', 'butter, 2 tablespoons'], ['50 g **de beurre**', 'butter, 3½ tablespoons'], ['75 g **de beurre**', 'butter, 5 tablespoons'], ['100 g **de beurre**', 'butter, 7 tablespoons']) },
      { pic: 'so-vin', amounts: amounts(['8 cl **de vin blanc**', 'white wine, ⅓ cup'], ['15 cl **de vin blanc**', 'white wine, ⅔ cup'], ['25 cl **de vin blanc**', 'white wine, 1 cup'], ['30 cl **de vin blanc**', 'white wine, 1¼ cups']) },
      { pic: 'so-bouillon', amounts: amounts(['60 cl **de bouillon**', 'stock, 2½ cups'], ['1,2 litre **de bouillon**', 'stock, 5 cups'], ['1,8 litre **de bouillon**', 'stock, 7½ cups'], ['2,4 litres **de bouillon**', 'stock, 10 cups']) },
      { pic: 'so-pain', amounts: amounts(['4 tranches **de pain**', 'slices of bread, toasted'], ['8 tranches **de pain**', 'slices of bread, toasted'], ['12 tranches **de pain**', 'slices of bread, toasted'], ['16 tranches **de pain**', 'slices of bread, toasted']) },
      { pic: 'so-comte', amounts: amounts(['75 g **de comté râpé**', 'grated comté, ¾ cup'], ['150 g **de comté râpé**', 'grated comté, 1½ cups'], ['225 g **de comté râpé**', 'grated comté, 2¼ cups'], ['300 g **de comté râpé**', 'grated comté, 3 cups']) },
    ],
  }),

  pics('verbes', { fr: 'les verbes', en: 'Six verbs, and you can read almost any recipe.', cols: 2, items: [
    { pic: 'eplucher', ...s('éplucher un oignon', 'to peel an onion') }, { pic: 'emincer', ...s('émincer un oignon', 'to slice an onion finely') }, { pic: 'revenir', ...s('faire revenir les oignons', 'to fry the onions gently') },
    { pic: 'remuer', ...s('remuer la soupe', 'to stir the soup') }, { pic: 'mijoter', ...s('laisser mijoter', 'to let it simmer') }, { pic: 'gratiner', ...s('faire gratiner', 'to brown under the grill') },
  ] }),

  text('ordres',
    h('Peel, slice, stir!'),
    p('In a book, a recipe speaks to everybody: *épluchez, versez*, the form of *vous*. Lucien, in his kitchen, says *tu* to Gabin: *épluche, verse*. The verb is alone, without *tu* or *vous*.'),
    grid(['The verb', 'to Gabin', 'in the notebook'], '1.1fr 1fr 1fr',
      ['*éplucher*', '*Épluche !*', '*Épluchez !*'], ['*remuer*', '*Remue !*', '*Remuez !*'], ['*faire revenir*', '*Fais revenir !*', '*Faites revenir !*'], ['*mettre*', '*Mets !*', '*Mettez !*'], ['*attendre*', '*Attends !*', '*Attendez !*']),
    p('Verbs in *-er* lose the *s* of *tu*: *tu remues*, but *remue !* Not to do it: *Ne remue pas !*'),
    nb('Lucien says: « Remue. Remue encore. Et maintenant ? Remue. »'), ['foot', 'oignon-1', 'pelures', 'so-oignons', 'peleur']),

  ex('imperatif', { kind: 'type', title: 'Lucien gives the orders', how: 'He says *tu* to Gabin. Write the verb as he says it: one onion is peeled for each answer.', items: [
    { q: '___ les oignons, sans pleurer.', verb: 'éplucher', answers: ['Épluche'], why: 'A verb in *-er*: no *s* at the end, *épluche*.' },
    { q: '___ un peu de sel.', verb: 'ajouter', answers: ['Ajoute'], why: '*Tu ajoutes*, but *ajoute !*' },
    { q: '___ la cocotte sur le feu.', verb: 'mettre', answers: ['Mets'], why: '*Mettre* is not a verb in *-er*: it keeps its *s*, *mets*.' },
    { q: '___ revenir les oignons à feu doux.', verb: 'faire', answers: ['Fais'], why: '*Tu fais*, so *fais !* In the notebook: *faites*.' },
    { q: 'N’___ pas le bouillon.', verb: 'oublier', answers: ['oublie'], why: '*Ne… pas* goes around the order: *n’oublie pas*.' },
  ] }, ['side', 'oignon-1>pelures', 'so-oignons>pelures', 'oignon-1>pelures', 'so-oignons>pelures', 'oignon-1>pelures']),

  ex('definitions', { kind: 'match', title: 'What does the cook do?', how: 'Tie each verb to what the hands do.', start: 'Begin on the left, with the French verb.', en: true, pairs: [
    { left: 'éplucher', right: 'to take the skin off', why: '*Les épluchures* are the skins that stay on the table.' },
    { left: 'émincer', right: 'to cut into thin slices', why: '*Mince* is thin: *émincer* makes thin slices.' },
    { left: 'hacher', right: 'to cut into tiny pieces', why: '*Une hache* is an axe; *hacher* gave us *un steak haché*.' },
    { left: 'faire fondre', right: 'to melt', why: '*Fondre*, to melt: butter does it alone, you make it do it, *faire fondre*.' },
    { left: 'mijoter', right: 'to simmer', why: 'Very small bubbles, for a long time: *ça mijote*.' },
  ] }, ['desk', 'peleur', 'so-vin', 'so-pain', 'oignon-1']),

  talk('comptoir', { fr: 'Le secret de Lucien', en: 'A café that opens early. Gabin has come with the notebook under his arm.', where: 'Lucien and Gabin at the counter of a café, before dawn', lines: [
    { who: 'Gabin', ...s('Dans le cahier, Odile a écrit : « Le secret, c’est Lucien qui l’a. »', 'In the notebook Odile wrote: “It’s Lucien who has the secret.”', 'm') },
    { who: 'Lucien', ...s('Le secret ? C’est le temps. Tes oignons cuisent pendant quarante-cinq minutes, à feu doux.', 'The secret? It’s time. Your onions cook for forty-five minutes, on a low heat.', 'm2') },
    { who: 'Gabin', ...s('Et à feu vif, en dix minutes ?', 'And on a high heat, in ten minutes?', 'm') },
    { who: 'Lucien', ...s('En dix minutes, tu auras du charbon, pas une soupe.', 'In ten minutes you’ll have coal, not soup.', 'm2') },
    { who: 'Gabin', ...s('Et moi, qu’est-ce que je fais pendant ce temps-là ?', 'And me, what do I do in the meantime?', 'm') },
    { who: 'Lucien', ...s('Tu remues, et tu me racontes ta vie.', 'You stir, and you tell me the story of your life.', 'm2') },
  ] }),

  ex('secret', { kind: 'choose', title: 'What is the secret?', how: 'Read the conversation again if you need to, then answer.', items: [
    { q: 'D’après Lucien, le secret de la soupe, c’est…', fr: true, options: [{ text: 'le vin.', why: 'There is wine in it, but Lucien does not call it the secret.' }, { text: 'le temps.', ok: true, why: '*C’est le temps*: here, time. The same word also means the weather.' }, { text: 'le fromage.', why: 'There is plenty of it, but anybody can grate cheese.' }] },
    { q: 'Les oignons cuisent…', fr: true, options: [{ text: 'à feu doux.', ok: true, why: '*À feu doux*, on a low heat. The opposite is *à feu vif*.' }, { text: 'à feu vif.', why: '*À feu vif* is a high heat: *tu auras du charbon*.' }, { text: 'au four.', why: 'The oven comes at the very end, for the cheese.' }] },
    { q: '« Tu auras du charbon », ça veut dire…', fr: true, options: [{ text: 'il fera froid.', why: 'Coal can heat a house, but Lucien speaks of the onions.' }, { text: 'il faut un barbecue.', why: 'No, it is a joke: black onions look like coal.' }, { text: 'tout sera brûlé.', ok: true, why: '*Du charbon*, coal: black, dry, burnt.' }] },
    { q: 'Pendant la cuisson, Gabin doit…', fr: true, options: [{ text: 'remuer et parler.', ok: true, why: '*Tu remues, et tu me racontes ta vie.* Three quarters of an hour is long.' }, { text: 'faire la sieste.', why: 'And who would stir? Onions burn quickly.' }, { text: 'éplucher des pommes de terre.', why: 'There are no potatoes in this soup.' }] },
  ] }, ['corner', 'bol']),

  text('temps',
    h('*Pendant, en* or *dans*?'),
    p('Three small words for the time in a recipe, and English often says *in* for two of them.'),
    grid(['The word', 'What it measures', 'In the kitchen'], '.8fr 1.1fr 1.5fr',
      ['*pendant*', 'how long something goes on', ['Remuez **pendant** cinq minutes.', 'Stir for five minutes.']], ['*en*', 'the time you need to finish it', ['La soupe est prête **en** une heure.', 'It takes an hour.']], ['*dans*', 'how long from now', ['On mange **dans** dix minutes !', 'We’re eating in ten minutes.']]),
    p('*Pendant* often disappears: *laissez cuire vingt minutes*. Both are right.'),
    nb('« J’arrive dans cinq minutes », says Gabin. Lucien has known that for sixty years: it means half an hour.')),

  scene('halles', { fr: 'Les Halles, à quatre heures du matin', en: 'Paris, about 1965. All that the city eats goes through this market, at night.', low: true, items: [
    { x: 27, y: 50, ...s('un camion', 'a lorry') }, { x: 60, y: 38, ...s('un cageot de carottes', 'a crate of carrots') }, { x: 46, y: 66, ...s('un porteur', 'a porter') },
  ] }, { en: 'And the café that never closes: a soup, and one goes back to work.', items: [
    { x: 34, y: 58, ...s('un réverbère', 'a street lamp') }, { x: 44, y: 74, ...s('une charrette', 'a handcart') }, { x: 62, y: 87, ...s('un bistrot', 'a small café') },
  ] }),

  ex('pendant', { kind: 'pick', same: true, title: 'How long?', how: 'Choose the word that goes with the time. The bowls get empty.', cards: [
    { front: 'Dépêche-toi, on mange ___ cinq minutes !', hint: 'five minutes from now', options: TIME, ok: 2, why: 'Counted from now: *dans cinq minutes*.' },
    { front: 'Remuez ___ une minute, sans vous arrêter.', hint: 'it goes on for one minute', options: TIME, ok: 0, why: 'How long the action goes on: *pendant une minute*.' },
    { front: 'Il a mangé sa soupe ___ deux minutes. Il avait faim !', hint: 'it took him two minutes', options: TIME, ok: 1, why: 'The time he needed to finish: *en deux minutes*.' },
    { front: 'Le magasin ferme ___ dix minutes : vite, le pain !', hint: 'ten minutes from now', options: TIME, ok: 2, why: 'Ten minutes from now: *dans dix minutes*.' },
    { front: 'Lucien a travaillé aux Halles ___ trois ans.', hint: 'it went on for three years', options: TIME, ok: 0, why: 'It went on for three years, and it is over: *pendant trois ans*.' },
    { front: 'Avec un bon couteau, j’épluche un kilo ___ dix minutes.', hint: 'it takes ten minutes', options: TIME, ok: 1, why: 'The time that the work takes: *en dix minutes*.' },
    { front: 'Le train part ___ une heure : j’ai le temps de dîner.', hint: 'one hour from now', options: TIME, ok: 2, why: 'One hour from now: *dans une heure*.' },
    { front: 'La soupe a mijoté ___ vingt minutes.', hint: 'it went on for twenty minutes', options: TIME, ok: 0, why: 'It simmered for twenty minutes: *pendant vingt minutes*.' },
  ] }, ['band', 'bol>bol-fini', 'bol>bol-fini', 'bol>bol-fini', 'bol>bol-fini']),

  ex('souvenir', { kind: 'fill', title: 'Lucien remembers', how: 'The steam has taken some words away. Put them back.', items: [
    { text: ['J’avais seize ans. Je [portais] des cageots de choux toute la nuit.', 'À quatre heures, nous avions [faim]. Au bistrot, on nous servait une soupe [brûlante].'], en: ['I was sixteen.', 'I carried crates of cabbages all night long.', 'At four o’clock, we were hungry.', 'At the café, they served us a piping hot soup.'], extra: ['mal'] },
    { text: ['Des dames en robe du soir mangeaient à côté des [porteurs].', '[Pendant] une heure, tout le monde oubliait le froid, et tout le monde avait chaud.', 'Et puis, en 1969, le marché est [parti] à Rungis, près de Paris.'], en: ['Ladies in evening dress ate next to the porters.', 'For an hour, everybody forgot the cold, and everybody was warm.', 'And then, in 1969, the market moved to Rungis, near Paris.'], extra: ['dans'] },
  ] }, ['side', 'so-oignons', 'bol>bol-fini', 'so-vin', 'toast>c-pincee']),

  recipe('recette', { fr: 'la recette', en: 'Lucien’s soup, for four people.', from: 1, time: [['Préparation', '20 min'], ['Cuisson', '1 h 10']], steps: [
    { pic: 'so-1', ...s('Épluchez les oignons et émincez-les : de fines tranches, pas des morceaux.', 'Peel the onions and slice them: thin slices, not chunks.', 'm2') },
    { pic: 'so-2', ...s('Faites fondre le beurre avec l’huile. Ajoutez les oignons et une pincée de sel.', 'Melt the butter with the oil. Add the onions and a pinch of salt.', 'm2') },
    { pic: 'so-3', ...s('Laissez cuire quarante-cinq minutes à feu doux. Remuez souvent : ils doivent devenir bruns, pas noirs.', 'Cook for forty-five minutes on a low heat. Stir often: they must turn brown, not black.', 'm2') },
  ] }),
  recipe('recette-2', { fr: '', en: '', from: 4, steps: [
    { pic: 'so-4', ...s('Ajoutez la farine et remuez une minute. Versez le vin, puis le bouillon. Laissez mijoter vingt minutes.', 'Add the flour and stir for a minute. Pour in the wine, then the stock. Leave to simmer for twenty minutes.', 'm2') },
    { pic: 'so-5', ...s('Remplissez des bols qui vont au four. Posez le pain grillé dessus, puis le fromage râpé.', 'Fill ovenproof bowls. Lay the toast on top, then the grated cheese.', 'm2') },
    { pic: 'so-6', ...s('Mettez les bols cinq minutes sous le gril : le fromage doit dorer. Attention, c’est brûlant !', 'Put the bowls under the grill for five minutes: the cheese must turn golden. Careful, it’s burning hot!', 'm2') },
  ], tip: mute('Des bols en verre fin ? Non ! Ils cassent sous le gril.', 'Bowls of thin glass? No! They break under the grill.') }),

  cook('La soupe de nuit', 'Lucien gives the orders. Do what he says.', {
    end: 'so-servie', served: s('Une soupe à réveiller un mort !', 'A soup that would wake the dead!', 'm2'),
    rounds: [
      { say: s('Épluche huit cents grammes d’oignons.', 'Peel eight hundred grams of onions.', 'm2'), stage: 'so-planche', after: 'so-pele', opts: [
        { pic: 's-800', name: 'Scales: 800 grams', ok: true, why: '*Huit cents*: 800. Now they have no skin, and nobody is crying yet.' }, { pic: 's-80', name: 'Scales: 80 grams', why: 'This is *quatre-vingts*, 80: one onion. He said *huit cents*.' }, { pic: 's-1800', name: 'Scales: 1.8 kilos', why: '*Un kilo huit* would feed the whole street. He said *huit cents grammes*.' }] },
      { say: s('Émince-les, bien finement.', 'Slice them, nice and thin.', 'm2'), stage: 'so-pele', after: 'so-coupe', opts: [
        { pic: 'des', name: 'Onions in small cubes', why: 'These are *des petits dés*, small dice: that is *couper en dés*.' }, { pic: 'moities', name: 'Onions cut in two', why: 'Only cut in two: *coupés en deux*. It would take all night.' }, { pic: 'tranches', name: 'Onions in thin slices', ok: true, why: '*Émincer*: thin slices, which melt in the pot.' }] },
      { say: s('Fais-les revenir à feu doux. Attends qu’ils soient bien bruns.', 'Fry them gently on a low heat. Wait until they are nice and brown.', 'm2'), stage: 'so-crus', after: 'so-bruns', clock: { stages: ['so-crus', 'so-blonds', 'so-dores', 'so-bruns'], right: 3, says: ['', 'After fifteen minutes, they are soft and pale: *blonds*, fair.', 'After half an hour, they are golden: *dorés*. He said *bruns*.', 'After forty-five minutes, they are brown, and the whole street smells of it.'], early: 'Not yet: he wants them brown, *bruns*. Stir, and tell him the story of your life.', late: 'Black! *Du charbon*, said Lucien. Take other onions, and start again.', good: '*Bruns*, brown. This is where all the taste comes from.', act: ['Arrêter', 'They are ready'] } },
      { say: s('Verse un verre de vin blanc.', 'Pour in a glass of white wine.', 'm2'), stage: 'so-farine', after: 'so-vin', opts: [
        { pic: 'v-rouge', name: 'A glass of red wine', why: 'This one is red, *rouge*. He said *blanc*.' }, { pic: 'v-blanc', name: 'A glass of white wine', ok: true, why: '*Du vin blanc*. It boils, and part of the alcohol goes away with the steam, but not all of it.' }, { pic: 'v-lait', name: 'A glass of milk', why: 'It is white, but it is milk, *du lait*.' }] },
      { say: s('Ajoute le bouillon et laisse mijoter vingt minutes.', 'Add the stock and leave it to simmer for twenty minutes.', 'm2'), stage: 'so-vin', after: 'so-mijote', opts: [
        { pic: 'feu-fort', name: 'Large bubbles, twenty minutes', why: 'It is boiling hard: *ça bout à gros bouillons*. *Mijoter* wants small bubbles.' }, { pic: 'feu-petit', name: 'Small bubbles, twenty minutes', ok: true, why: '*Mijoter*: small bubbles, a low heat, and time.' }, { pic: 'feu-court', name: 'Small bubbles, two minutes', why: 'Two minutes: *deux minutes*. He said *vingt*.' }] },
      { say: s('Dans chaque bol, pose deux tranches de pain grillé.', 'In each bowl, lay two slices of toast.', 'm2'), stage: 'so-bols0', after: 'so-bols', count: { pic: 'toast', n: 2, unit: 'slices for each bowl', less: 'Not enough: he said *deux*, two slices in each bowl.', more: 'Too many: with more than two, there is no room for the soup.', good: '*Deux tranches*, two slices: they will drink the soup and hold the cheese.' } },
      { say: s('Couvre de fromage, et cinq minutes sous le gril !', 'Cover it with cheese, and five minutes under the grill!', 'm2'), stage: 'so-gril0', after: 'so-gril2', clock: { stages: ['so-gril0', 'so-gril1', 'so-gril2'], right: 2, says: ['', 'The cheese has melted, *il a fondu*, but it is still pale.', 'Golden, with brown bubbles: *doré*. Now, quickly!'], early: 'Too early: the cheese must be golden, *doré*.', late: 'Under the grill, one minute is enough to burn everything. Again!', good: '*C’est gratiné !* Take the bowls out with a thick cloth.', act: ['Sortir les bols', 'Take the bowls out'] } },
    ],
  }),

  custom('gratinee', {
    fr: 'la gratinée', en: 'the soup of the night', text: 'In the cafés around the market, everybody called it *la gratinée*. Porters had it at the end of their night’s work, and people who had been dancing had it at the end of theirs: the same bowls, the same counter.',
    items: [
      { pic: 'so-chou', name: mute('Le ventre de Paris', 'the belly of Paris'), fr: '', en: 'That is what the novelist Émile Zola called the market, in 1873. In March 1969, it moved out of the city, to Rungis. Today there is a park, and a shopping centre under the ground.' },
      { pic: 'toast', name: mute('Du pain rassis', 'stale bread'), fr: '', en: 'Bread of the day before is not thrown away: it goes into the soup, or becomes *du pain perdu*, lost bread, which English calls French toast.' },
      { pic: 'bol', name: mute('Souffler sur sa soupe', 'to blow on one’s soup'), fr: '', en: 'Parents tell children not to do it at the table. But with this one, everybody does it, Lucien first of all.' },
    ],
  }),

  seat('Mettre la table', 'Lucien tells you where things go. Touch the right place.', { end: '6', bravo: 'La table est mise !', rounds: [
    { who: 'Lucien', say: s('La fourchette, à gauche de l’assiette.', 'The fork, to the left of the plate.', 'm2'), stage: '0', after: '1', spots: [
      { x: 72, y: 62, name: 'To the right of the plate', why: 'This is the right: *à droite*. He said *à gauche*.' }, { x: 27, y: 62, name: 'To the left of the plate', ok: true, why: '*À gauche*: on the left. In France, the teeth of the fork often look down.' }, { x: 50, y: 59, name: 'On the plate', why: 'This is *dans l’assiette*, on the plate.' }] },
    { who: 'Lucien', say: s('Le couteau, à droite, la lame vers l’assiette.', 'The knife, on the right, the blade towards the plate.', 'm2'), stage: '1', after: '2', spots: [
      { x: 72, y: 62, name: 'To the right of the plate', ok: true, why: '*À droite*, on the right, and *la lame*, the blade, looks at the plate.' }, { x: 50, y: 25, name: 'Above the plate', why: 'This is *au-dessus de l’assiette*, above the plate.' }, { x: 16, y: 62, name: 'Far left', why: 'This is still the left: *à gauche*.' }] },
    { who: 'Lucien', say: s('La cuillère à soupe, à côté du couteau.', 'The soup spoon, next to the knife.', 'm2'), stage: '2', after: '3', spots: [
      { x: 16, y: 62, name: 'Next to the fork', why: 'Here it is next to the fork: *à côté de la fourchette*.' }, { x: 50, y: 59, name: 'On the plate', why: 'Not on the plate: *à côté du couteau*.' }, { x: 85, y: 62, name: 'Next to the knife', ok: true, why: '*À côté de*, next to. And *à côté du couteau*: *de* and *le* make *du*.' }] },
    { who: 'Lucien', say: s('Le verre, au-dessus du couteau.', 'The glass, above the knife.', 'm2'), stage: '3', after: '4', spots: [
      { x: 25, y: 20, name: 'Above the fork', why: 'This is *au-dessus de la fourchette*: people often put the bread there.' }, { x: 75, y: 19, name: 'Above the knife', ok: true, why: '*Au-dessus de*, above. Under would be *au-dessous de*, one letter away.' }, { x: 50, y: 59, name: 'On the plate', why: 'A glass on the plate? *Au-dessus du couteau*.' }] },
    { who: 'Lucien', say: s('Et le sel au milieu, entre les deux assiettes.', 'And the salt in the middle, between the two plates.', 'm2'), stage: '4', after: '6', spots: [
      { x: 14, y: 22, name: 'In the corner', why: 'This is *dans le coin*, in the corner.' }, { x: 92, y: 88, name: 'On the edge', why: 'This is *au bord*, on the edge: it will fall.' }, { x: 50, y: 25, name: 'Between the two plates', ok: true, why: '*Au milieu*, in the middle; *entre*, between. And here comes the soup.' }] },
  ] }),
  fin);
