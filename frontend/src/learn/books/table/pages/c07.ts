// 7. Le colombo. Pointe-à-Pitre: tastes, smells, spices; a letter with a parcel; a tasting with the eyes shut.
import { chapter, cook, ex, fin, grid, h, mute, nb, open, p, phrases, pics, recipe, s, scene, seat, stock, talk, text } from './make';

const amounts = (...list: [string, string][]) => list.map(([fr, en]) => mute(fr, en));
const NOSE = ['sent', 'a un goût de', 'pique'];

export const C07 = chapter('colombo',
  open('Quatre légumes, deux cuillerées de soleil, un piment entier.', 'Four vegetables, two spoonfuls of sunshine, one whole chilli.',
    s('Eugénie Lacroix, de Pointe-à-Pitre, ancienne couturière. Elle ne mesure rien : elle goûte.', 'Eugénie Lacroix, from Pointe-à-Pitre, once a dressmaker. She measures nothing: she tastes.', 'f'),
    ['*sucré, salé, amer, acide*: to say what you taste', '*ça sent*, *ça a un goût de*, *ça pique*', 'the names of ten spices', 'a letter to a friend']),

  stock({
    fr: 'Pour le colombo, il faut…', en: 'You need… Set the number of guests.', pic: 'colombo',
    foot: 'And, for four: three cloves of garlic, thyme, a lime, three tablespoons of oil, salt. There is mustard seed in the powder: ask your guests about allergies.',
    steps: [
      { n: 2, who: mute('Pour deux personnes', 'for two people') }, { n: 4, who: { ...s('Pour quatre personnes', 'for four people', 'f2'), say: 'Pour quatre personnes : deux cuillerées de poudre à colombo, une aubergine, une christophine, du giraumon, trois pommes de terre, et un piment.' } }, { n: 8, who: mute('Pour huit personnes', 'for eight people') },
    ],
    items: [
      { pic: 'cl-poudre', amounts: amounts(['1 cuillerée **de poudre**', 'colombo powder'], ['2 cuillerées **de poudre**', 'colombo powder'], ['4 cuillerées **de poudre**', 'colombo powder']) }, { pic: 'cl-aubergine', amounts: amounts(['½ **aubergine**', 'aubergine'], ['1 **aubergine**', 'aubergine'], ['2 **aubergines**', 'aubergines']) }, { pic: 'cl-chr', amounts: amounts(['½ **christophine**', 'or a courgette'], ['1 **christophine**', 'or two courgettes'], ['2 **christophines**', 'or four courgettes']) },
      { pic: 'cl-giraumon', amounts: amounts(['200 g **de giraumon**', 'like pumpkin, 7 oz'], ['400 g **de giraumon**', 'like pumpkin, 14 oz'], ['800 g **de giraumon**', 'like pumpkin, 1¾ lb']) }, { pic: 'cl-pdt', amounts: amounts(['2 **pommes de terre**', 'potatoes'], ['3 **pommes de terre**', 'potatoes'], ['6 **pommes de terre**', 'potatoes']) }, { pic: 'cl-cives', amounts: amounts(['1 oignon, 1 **cive**', 'spring onion'], ['1 oignon, 2 **cives**', 'spring onions'], ['2 oignons, 4 **cives**', 'spring onions']) },
      { pic: 'cl-coco', amounts: amounts(['10 cl **de lait de coco**', 'if you like it'], ['20 cl **de lait de coco**', 'if you like it'], ['40 cl **de lait de coco**', 'if you like it']) }, { pic: 'cl-piment', amounts: amounts(['1 **piment**', 'whole!'], ['1 **piment**', 'whole!'], ['1 **piment**', 'whole!']) }, { pic: 'cl-riz', amounts: amounts(['150 g **de riz**', 'rice, ¾ cup'], ['300 g **de riz**', 'rice, 1½ cups'], ['600 g **de riz**', 'rice, 3 cups']) },
    ],
  }),

  talk('lettre', { look: 'letter', fr: 'Mon cher Gabin,', en: 'A parcel has come from Guadeloupe, and this was in it.', where: 'Eugénie is writing at her table, in front of the sea; the parcel is beside her', lines: [
    { who: 'Eugénie', ...s('Ici, il fait trente degrés. Chez toi, il pleut : j’ai regardé.', 'Here, it’s thirty degrees. At your place it’s raining: I looked.', 'f2') },
    { who: 'Eugénie', ...s('Je t’envoie un peu de soleil : cent grammes de poudre à colombo.', 'I’m sending you a little sunshine: a hundred grams of colombo powder.', 'f2') },
    { who: 'Eugénie', ...s('Ouvre le sachet. Ça sent la coriandre, le cumin et les vacances.', 'Open the bag. It smells of coriander, cumin and holidays.', 'f2') },
    { who: 'Eugénie', ...s('Le piment, laisse-le entier ! S’il s’ouvre, tu vas pleurer.', 'As for the chilli, leave it whole! If it opens, you’ll cry.', 'f2') },
    { who: 'Eugénie', ...s('Et goûte, tout le temps. Je t’embrasse, Eugénie.', 'And taste, all the time. With love, Eugénie.', 'f2') },
  ] }),

  text('gouts',
    h('What does it taste like?'),
    p('One question, *C’est comment ?*, and five answers on your tongue. After *c’est* and *ça*, the adjective never changes. After the name of the dish, it agrees.'),
    grid(['', 'it is…', 'the sauce is…'], '1fr 1.1fr 1.4fr',
      ['sweet', 'C’est **sucré**.', 'La sauce est **sucrée**.'], ['salty', 'C’est **salé**.', 'La sauce est **salée**.'], ['bitter', 'C’est **amer**.', 'La sauce est **amère**.'], ['sour', 'C’est **acide**.', 'La sauce est **acide**.'], ['no taste', 'C’est **fade**.', 'La sauce est **fade**.']),
    p('For heat, French has two words. *Chaud* is for the fire: careful, the plate is hot. *Piquant*, or *épicé*, is for the chilli.'),
    nb('*C’est fort !* works for a chilli, a cheese, a coffee and a joke.')),

  ex('langue', { kind: 'match', title: 'On the tip of the tongue', how: 'Tie each word to something that tastes like that.', start: 'Begin on the left.', pairs: [
    { left: 'C’est sucré', right: 'comme du miel.', why: '*Le miel*, honey: *sucré*.' }, { left: 'C’est salé', right: 'comme l’eau de mer.', why: '*L’eau de mer*, sea water: *salé*.' }, { left: 'C’est amer', right: 'comme un café sans sucre.', why: 'Black coffee: *amer*. You hear the *r*.' }, { left: 'C’est acide', right: 'comme un citron vert.', why: '*Un citron vert*, a lime: *acide*, sour.' }, { left: 'C’est fade', right: 'comme du riz sans sel.', why: 'Rice without salt has no taste: *fade*.' },
  ] }, ['desk', 'cl-canne', 'cl-lime', 'cl-cafe', 'cl-sel']),

  text('nez',
    h('With the nose'),
    p('*Sentir*, to smell, takes no *de* after it: *ça sent **le** cumin*, it smells **of** cumin. For the mouth, it is *avoir un goût de*.'),
    grid(['', ''], '1fr 1fr',
      [['Ça **sent** le cumin.', 'It smells of cumin.'], ['Ça **a un goût de** citron.', 'It tastes of lemon.']],
      [['Ça sent **bon** !', 'It smells good!'], ['C’est **bon** !', 'It tastes good!']],
      [['Ça sent **mauvais**.', 'It smells bad.'], ['Ça **pique** !', 'It’s hot: it stings!']]),
    p('After *sentir*, *bon* and *mauvais* never change: *Ta cuisine sent bon*, *ces fleurs sentent bon*.'),
    nb('*Je ne peux pas le sentir* : I cannot smell him. In real life: I can’t stand him.'), ['foot', 'sp-vanille', 'sp-cannelle', 'cl-lime', 'sp-muscade']),

  ex('nez', { kind: 'pick', same: true, title: 'Nose or tongue?', how: 'Something is cooking next door. Choose what fits in the gap.', cards: [
    { front: 'Miam ! Ça ___ bon dans l’escalier !', hint: 'from the stairs, you can only smell it', options: NOSE, ok: 0, why: '*Ça sent bon !* Nobody has tasted anything yet.' },
    { front: 'Du lait, vite ! Ce piment ___ !', hint: 'your mouth is on fire', options: NOSE, ok: 2, why: '*Piquer*, to sting: a chilli does it, and so does a wasp.' },
    { front: 'Cette eau ___ citron.', hint: 'you have just drunk some', options: NOSE, ok: 1, why: '*Avoir un goût de*, then the word alone: *un goût de citron*.' },
    { front: 'Ton manteau ___ le curry.', hint: 'everybody on the bus has noticed', options: NOSE, ok: 0, why: '*Sentir*, then *le*: *il sent le curry*.' },
    { front: 'La moutarde ___ le nez.', hint: 'too much of it, and you cry', options: NOSE, ok: 2, why: '*Ça pique le nez*, *ça pique la langue*, *ça pique les yeux*.' },
    { front: 'Cette glace ___ banane, mais elle est rose !', hint: 'surprising, on the tongue', options: NOSE, ok: 1, why: '*Elle a un goût de banane*: that is what the tongue says.' },
  ] }, ['band', 'sp-cumin', 'cl-lime', 'cl-feu', 'sp-moutarde']),

  scene('epices', { fr: 'Le marché aux épices', en: 'Pointe-à-Pitre. A sack is a colour, and a smell. Eugénie has bought here for forty years.', low: true, items: [
    { x: 19, y: 24, ...s('le curcuma', 'turmeric', 'f2') }, { x: 74, y: 22, ...s('le cumin', 'cumin', 'f2') }, { x: 30, y: 45, ...s('la coriandre', 'coriander', 'f2') }, { x: 72, y: 66, ...s('la poudre à colombo', 'colombo powder', 'f2') },
  ] }, { en: 'The dish has a hundred versions. Her powder is always weighed by the same hands.', items: [
    { x: 24, y: 64, ...s('la vanille', 'vanilla', 'f2') }, { x: 58, y: 73, ...s('la cannelle', 'cinnamon', 'f2') }, { x: 80, y: 52, ...s('les piments', 'chillies', 'f2') }, { x: 26, y: 93, ...s('la noix de muscade', 'nutmeg', 'f2') },
  ] }),

  pics('poudre', { fr: 'dans la poudre', en: 'In 1854, workers came from India. Their spices stayed.', cols: 2, items: [
    { pic: 'sp-coriandre', ...s('la coriandre', 'coriander', 'f2') }, { pic: 'sp-curcuma', ...s('le curcuma', 'turmeric', 'f2') }, { pic: 'sp-cumin', ...s('le cumin', 'cumin', 'f2') },
    { pic: 'sp-moutarde', ...s('les graines de moutarde', 'mustard seeds', 'f2') }, { pic: 'sp-fenugrec', ...s('le fenugrec', 'fenugreek', 'f2') }, { pic: 'sp-poivre', ...s('le poivre noir', 'black pepper', 'f2') },
  ], foot: 'Every family has its own mixture. Never call it a curry.' }),

  ex('trop', { kind: 'sort', fr: true, title: 'Add some, or stop!', how: 'Everybody tastes the pot. Must the cook add something, or is there already too much of it?', trays: ['Il en faut plus', 'Il y en a trop'], cards: [
    { front: 'C’est un peu fade, non ?', back: 'It’s a bit tasteless, isn’t it?', tray: 0, why: '*Fade*: no taste. Salt, lime, spice, something!' },
    { front: 'J’ai la bouche en feu !', back: 'My mouth is on fire!', tray: 1, why: 'Too much chilli: somebody has opened it.' },
    { front: 'Ça manque de sel.', back: 'It needs salt.', tray: 0, why: '*Manquer de*: there is not enough of it.' },
    { front: 'On ne sent que l’ail.', back: 'You can only taste the garlic.', tray: 1, why: '*Ne… que*, only: the garlic hides everything else.' },
    { front: 'Ça n’a aucun goût.', back: 'It has no taste at all.', tray: 0, why: '*Aucun goût*, no taste at all.' },
    { front: 'C’est beaucoup trop salé.', back: 'It’s much too salty.', tray: 1, why: '*Trop*: a little more water, and taste again. Salt is easy to add, and hard to take out.' },
    { front: 'On ne sent pas du tout la vanille.', back: 'You can’t taste the vanilla at all.', tray: 0, why: '*Pas du tout*, not at all. *Sentir* also works for taste.' },
    { front: 'C’est écœurant, tout ce sucre !', back: 'All that sugar makes you feel sick!', tray: 1, why: '*Écœurant*, sickening: far too sweet.' },
  ] }, ['side', 'cl-sel', 'cl-piment', 'sp-vanille', 'cl-cuiller', 'cl-sucre']),

  recipe('recette', { fr: 'la recette', en: 'Eugénie’s colombo de légumes, for four people.', from: 1, time: [['Préparation', '30 min'], ['Cuisson', '50 min']], steps: [
    { pic: 'cl-1', ...s('Épluchez et coupez tous les légumes en gros morceaux.', 'Peel all the vegetables, and cut them into big pieces. Keep the skin of the aubergine.', 'f2') },
    { pic: 'cl-2', ...s('Faites revenir l’oignon, les cives, l’ail et le thym dans l’huile.', 'Fry the onion, the spring onions, the garlic and the thyme gently in the oil.', 'f2') },
    { pic: 'cl-3', ...s('Ajoutez la poudre à colombo et remuez une minute, pas plus : elle brûle vite.', 'Add the colombo powder and stir for one minute, no more: it burns quickly.', 'f2') },
  ] }),
  recipe('recette-2', { fr: '', en: '', from: 4, steps: [
    { pic: 'cl-4', ...s('Ajoutez les légumes, un demi-litre d’eau et du sel.', 'Add the vegetables, half a litre of water and some salt.', 'f2') },
    { pic: 'cl-5', ...s('Posez le piment entier sur les légumes. Couvrez, et laissez mijoter trente-cinq minutes.', 'Put the whole chilli on the vegetables. Cover, and leave to simmer for thirty-five minutes.', 'f2') },
    { pic: 'cl-6', ...s('Retirez le piment. Ajoutez le lait de coco et le jus du citron vert. Servez avec le riz.', 'Take the chilli out. Add the coconut milk and the lime juice, for five minutes. Serve with the rice.', 'f2') },
  ], tip: mute('Vous avez touché le piment ? Lavez-vous les mains avant de toucher vos yeux.', 'You have touched the chilli? Wash your hands before you touch your eyes.') }),

  cook('Un piment entier', 'Eugénie speaks, you cook. Be gentle with the chilli.', {
    end: 'cl-servi', served: s('Ça sent bon jusqu’ici ! Garde-moi une assiette.', 'I can smell it from here! Keep me a plate.', 'f2'),
    rounds: [
      { say: s('Épluche la christophine, cette poire verte pleine de rides.', 'Peel the christophine, that green pear full of wrinkles.', 'f2'), stage: 'cl-s-crus', after: 'cl-s-coupe', opts: [
        { pic: 'cl-avocat', name: 'An avocado', why: 'This is *un avocat*, dark and smooth. In French, it is also a lawyer.' }, { pic: 'cl-lime', name: 'A lime', why: 'This is *un citron vert*. It will be useful at the end.' }, { pic: 'cl-chr', name: 'A christophine', ok: true, why: '*Une christophine*, or *chayote*. *Une ride* is a wrinkle.' }] },
      { say: s('Mets deux cuillerées de poudre sur les oignons.', 'Put two spoonfuls of powder on the onions.', 'f2'), stage: 'cl-s-oignon', after: 'cl-s-poudre', count: { pic: 'cl-cuiller', n: 2, unit: 'spoonfuls', less: 'One is for the neighbours: she said *deux*.', more: 'That is too strong: *deux*, she said.', good: '*Deux cuillerées*: it turns yellow, and the kitchen changes country.' } },
      { say: s('Remue une minute, puis ajoute vite les légumes.', 'Stir for a minute, then quickly add the vegetables.', 'f2'), stage: 'cl-s-t0', after: 'cl-s-legumes', clock: { stages: ['cl-s-t0', 'cl-s-t1', 'cl-s-t2'], right: 1, says: ['Ten seconds: *dix secondes*.', 'One minute: *une minute*.', 'Five minutes: *cinq minutes*. It smells burnt.'], early: '*Pas si vite !* She said *une minute*.', late: '*Ça sent le brûlé !* It smells burnt. Spices do not wait.', good: '*Une minute*: *ça sent bon*, not *ça sent le brûlé*.', act: ['Ajouter les légumes', 'Add the vegetables'] } },
      { say: s('Verse un demi-litre d’eau.', 'Pour in half a litre of water.', 'f2'), stage: 'cl-s-legumes', after: 'cl-s-eau', opts: [
        { pic: 'cl-50', name: 'A jug with 50 cl', ok: true, why: '*Un demi-litre*, half a litre: 50 cl.' }, { pic: 'cl-1l', name: 'A jug with one litre', why: 'This is *un litre*. She said *un demi-litre*, half of it.' }, { pic: 'cl-15', name: 'A small jug with 15 cl', why: '15 cl is *un petit verre*. It would stick.' }] },
      { say: s('Pose le piment sur les légumes. Entier, je t’en prie !', 'Put the chilli on the vegetables. Whole, I beg you!', 'f2'), stage: 'cl-s-eau', after: 'cl-s-piment', opts: [
        { pic: 'cl-coupe', name: 'A chilli cut into pieces', why: 'It is *coupé en morceaux*. Nobody will finish this plate.' }, { pic: 'cl-piment', name: 'A whole chilli', ok: true, why: '*Entier*, whole: it gives its perfume, and keeps its fire.' }, { pic: 'cl-moulu', name: 'Chilli powder', why: 'It is *en poudre*. You could never take it out again.' }] },
      { say: s('Couvre, et attends trente-cinq minutes.', 'Cover, and wait thirty-five minutes.', 'f2'), stage: 'cl-s-piment', after: 'cl-s-piment', opts: [
        { pic: 'cl-m45', name: 'Timer: 45 minutes', why: 'This is *quarante-cinq*. She said *trente-cinq*.' }, { pic: 'cl-m35', name: 'Timer: 35 minutes', ok: true, why: '*Trente-cinq*, 35.' }, { pic: 'cl-m25', name: 'Timer: 25 minutes', why: 'This is *vingt-cinq*. The potatoes are still hard.' }] },
      { say: s('Goûte. C’est un peu fade ? Alors, le citron vert !', 'Taste it. A bit flat? Then, the lime!', 'f2'), stage: 'cl-s-coco', after: 'cl-servi', opts: [
        { pic: 'cl-lime', name: 'A lime', ok: true, why: '*Le citron vert* wakes everything up. *Fade* is the opposite of tasty.' }, { pic: 'cl-sel', name: 'A bowl of salt', why: 'This is *le sel*. She said *le citron vert*. First one, then the other.' }, { pic: 'cl-sucre', name: 'A bowl of sugar', why: 'This is *le sucre*. In a colombo? She is putting on her glasses.' }] },
    ],
  }),

  ex('accords', { kind: 'type', title: 'Eugénie judges', how: 'She has tasted all her neighbours’ dishes. Write the adjective, and make it agree if it must.', items: [
    { q: 'La sauce de Régine est trop ___ .', verb: 'salé', answers: ['salée'], why: '*La sauce*, feminine: *salée*.' },
    { q: 'Ces mangues sont très ___ , je les achète toutes.', verb: 'sucré', answers: ['sucrées'], why: '*Ces mangues*, feminine plural: *sucrées*.' },
    { q: 'Ouvre la fenêtre, ça sent ___ !', verb: 'mauvais', answers: ['mauvais'], why: 'After *ça sent*, the adjective never changes.' },
    { q: 'Sans sucre, la confiture d’orange est ___ .', verb: 'amer', answers: ['amère'], why: 'Feminine, with an accent: *amère*. It sounds the same.' },
    { q: 'Tes citrons ne sont pas assez ___ .', verb: 'acide', answers: ['acides'], why: '*Tes citrons*, plural: *acides*.' },
  ] }, ['corner', 'cl-lettre']),

  phrases('gouter', { fr: 'tu veux goûter ?', en: 'With a spoon in your hand.', groups: [
    { pic: 'cl-cuiller', title: 'To give a taste', lines: [s('Tiens, goûte. C’est comment ?', 'Here, taste this. How is it?', 'f2')] },
    { pic: 'cl-plat', title: 'It is good', lines: [s('Hmm ! C’est parfumé, c’est doux, j’adore.', 'Mmm! It’s fragrant, it’s mild, I love it.', 'm')] },
    { pic: 'cl-feu', title: 'It is hot', lines: [s('Aïe, ça pique ! J’ai la bouche en feu.', 'Ouch, it’s hot! My mouth is on fire.', 'm')] },
  ], foot: 'Water spreads the fire; milk, bread or rice put it out.' }),

  ex('reponse', { kind: 'fill', title: 'Gabin answers', how: 'He writes back the same evening. Put the words into his letter.', items: [
    { text: ['Chère Eugénie, toute ma cuisine [sent] le cumin. Ma voisine est venue voir ce que c’était.', 'J’ai laissé le piment [entier]. Enfin, presque.'], en: ['Dear Eugénie, my whole kitchen smells of cumin.', 'My neighbour came to see what it was.', 'I left the chilli whole.', 'Well, almost.'], extra: ['goûte'] },
    { text: ['Au début, ma sauce était [fade]. J’ai ajouté ton citron vert, et elle est devenue très [bonne].', 'Lou n’a pas pleuré : elle a bu trois verres de [lait]. Je t’embrasse !'], en: ['At first my sauce was tasteless.', 'I added your lime, and it became very good.', 'Lou didn’t cry: she drank three glasses of milk.', 'With love!'], extra: ['bon'] },
  ] }, ['band', 'cl-plat>cl-fini', 'cl-lait', 'cl-feu', 'cl-plat>cl-fini']),

  seat('Les yeux fermés', 'Eugénie puts something in your spoon. Your eyes are shut: say what you taste.', { end: 'f', bravo: 'Tu as une langue en or !', rounds: [
    { who: 'Eugénie', say: s('Ferme les yeux, et goûte ça.', 'Close your eyes, and taste this.', 'f2'), want: 'It is sugar cane, cut this morning.', stage: 'c', after: 'c', says: [
      { fr: 'C’est salé.', en: 'It’s salty.', why: 'Salt is in the sea. This grows in a field.' }, { fr: 'C’est sucré.', en: 'It’s sweet.', ok: true, why: '*La canne à sucre*, sugar cane: *sucré*.' }, { fr: 'C’est amer.', en: 'It’s bitter.', why: '*Amer* is the coffee. This is what you put in it.' }] },
    { who: 'Eugénie', say: s('Et ça ? Ne fais pas cette tête !', 'And this? Don’t make that face!', 'f2'), want: 'It is half a lime.', stage: 'l', after: 'l', says: [
      { fr: 'Oh là là, c’est acide !', en: 'Oh dear, it’s sour!', ok: true, why: '*Acide*, sour. Your face had already said it.' }, { fr: 'Oh là là, c’est fade !', en: 'Oh dear, it’s tasteless!', why: '*Fade*: without any taste. A lime? Never.' }, { fr: 'Oh là là, c’est chaud !', en: 'Oh dear, it’s hot!', why: '*Chaud* is for what comes off the fire.' }] },
    { who: 'Eugénie', say: s('Celui-là, il vient de Basse-Terre.', 'This one comes from Basse-Terre.', 'f2'), want: 'It is black coffee, without sugar.', stage: 'k', after: 'k', says: [
      { fr: 'Il est très sucré.', en: 'It’s very sweet.', why: 'There is no sugar in it.' }, { fr: 'Il est amère.', en: 'It’s bitter.', why: '*Le café* is masculine: *amer*, without the *e*.' }, { fr: 'Il est amer, mais il est bon.', en: 'It’s bitter, but it’s good.', ok: true, why: '*Un café amer*: here, it is a compliment.' }] },
    { who: 'Eugénie', say: s('Attention, juste un tout petit bout…', 'Careful, just a tiny little bit…', 'f2'), want: 'It is the chilli. Quick, which glass?', stage: 'p', after: 'p', opts: [
      { pic: 'cl-eau', name: 'A glass of water', why: 'Water carries the fire everywhere in your mouth.' }, { pic: 'cl-the', name: 'A glass of hot tea', why: 'Hot, on top of that? Brave.' }, { pic: 'cl-lait', name: 'A glass of milk', ok: true, why: '*Du lait !* Its fat takes the chilli away. *Ça pique* a little less already.' }] },
    { who: 'Eugénie', say: s('Et ça, qu’est-ce que tu en penses ?', 'And this, what do you think of it?', 'f2'), want: 'Plain rice, cooked without salt.', stage: 'r', after: 'r', says: [
      { fr: 'C’est fade : ça manque de sel.', en: 'It’s tasteless: it needs salt.', ok: true, why: '*Ça manque de sel*, it needs salt. She has done it on purpose.' }, { fr: 'C’est fort : ça manque de sel.', en: 'It’s strong: it needs salt.', why: '*Fort* is a strong taste. This one has none.' }, { fr: 'C’est fade : il y a trop de sel.', en: 'It’s tasteless: there’s too much salt.', why: 'With too much salt, it would be *salé*, not *fade*.' }] },
    { who: 'Eugénie', say: s('Et mon colombo, alors ?', 'And what about my colombo?', 'f2'), want: 'Not too strong, not too mild: perfect.', stage: 'f', after: 'f', says: [
      { fr: 'Il sent mauvais, mais il est bon.', en: 'It smells bad, but it’s good.', why: 'That is for some cheeses. Not for her colombo, please.' }, { fr: 'Il est parfait : ni trop fort, ni trop doux.', en: 'It’s perfect: neither too strong nor too mild.', ok: true, why: '*Ni… ni…*, neither… nor… She pretends that she did not hear, so that you say it again.' }, { fr: 'Il a un goût de curry.', en: 'It tastes of curry.', why: 'You have said the one word that you should not say.' }] },
  ] }),
  fin);
