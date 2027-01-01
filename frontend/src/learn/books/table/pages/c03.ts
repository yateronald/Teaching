// 3. L’alloco. Aya’s open-air restaurant in Abidjan: trop, assez, pas assez.
import { chapter, cook, custom, ex, fin, grid, h, mute, open, p, phrases, pics, recipe, s, scene, seat, stock, talk, text } from './make';

const amounts = (...list: [string, string][]) => list.map(([fr, en]) => mute(fr, en));

export const C03 = chapter('alloco',
  open('Vos bananes plantains sont toutes noires ? Parfait. C’est le bon moment.', 'Have your plantains gone all black? Perfect. This is the right moment.',
    s('Aya Kouassi, d’Abidjan. Au marché, elle choisit les bananes dont personne ne veut : ce sont les meilleures.', 'Aya Kouassi, from Abidjan. At the market she picks the bananas that nobody wants: they are the best ones.'),
    ['*trop*, *assez*, *pas assez*: is it right yet?', 'how ripe, how hot, how salty', '*plus… plus…*: the blacker, the sweeter', 'to say that it is good, and mean it']),

  stock({
    fr: 'Pour l’alloco, il faut…', en: 'You need… Set the number of guests.', pic: 'alloco',
    foot: 'Peanut oil is usual in Abidjan. If somebody is allergic to peanuts, choose sunflower oil. Wash your hands after the chilli, and keep children away from the hot oil.',
    steps: [
      { n: 2, who: mute('Pour deux personnes', 'for two people') }, { n: 4, who: { ...s('Pour quatre personnes', 'for four people'), say: 'Pour quatre personnes : quatre bananes plantains bien mûres, un demi-litre d’huile, quatre tomates, un oignon, un piment et du sel.' } },
      { n: 6, who: mute('Pour six personnes', 'for six people') }, { n: 8, who: mute('Pour huit personnes', 'for eight people') },
    ],
    items: [
      { pic: 'al-bananes', amounts: amounts(['2 **bananes plantains**', 'plantains, very ripe'], ['4 **bananes plantains**', 'plantains, very ripe'], ['6 **bananes plantains**', 'plantains, very ripe'], ['8 **bananes plantains**', 'plantains, very ripe']) },
      { pic: 'al-huile', amounts: amounts(['50 cl **d’huile**', 'oil for frying, 2 cups'], ['50 cl **d’huile**', 'oil for frying, 2 cups'], ['75 cl **d’huile**', 'oil for frying, 3 cups'], ['75 cl **d’huile**', 'oil for frying, 3 cups']) },
      { pic: 'al-tomates', amounts: amounts(['2 **tomates**', 'tomatoes'], ['4 **tomates**', 'tomatoes'], ['6 **tomates**', 'tomatoes'], ['8 **tomates**', 'tomatoes']) },
      { pic: 'al-oignon', amounts: amounts(['1 petit **oignon**', 'small onion'], ['1 **oignon**', 'onion'], ['2 **oignons**', 'onions'], ['2 **oignons**', 'onions']) },
      { pic: 'al-piment', amounts: amounts(['½ **piment**', 'chilli, or none at all'], ['1 **piment**', 'chilli, or none at all'], ['1 **piment**', 'chilli, or none at all'], ['2 **piments**', 'chillies, or none at all']) },
      { pic: 'al-sel', amounts: amounts(['1 pincée **de sel**', 'salt, 1 pinch'], ['2 pincées **de sel**', 'salt, 2 pinches'], ['3 pincées **de sel**', 'salt, 3 pinches'], ['4 pincées **de sel**', 'salt, 4 pinches']) },
    ],
  }),

  talk('appel', { fr: 'Allô, Aya ?', en: 'It is evening in Abidjan, and her kitchen is open.', where: 'Aya in front of her pan at night, and Gabin on her telephone', lines: [
    { who: 'Gabin', ...s('Mes bananes plantains sont toutes noires. Je les jette ?', 'My plantains have gone all black. Shall I throw them away?', 'm') },
    { who: 'Aya', ...s('Surtout pas ! Plus elles sont noires, plus elles sont sucrées.', 'Certainly not! The blacker they are, the sweeter they are.', 'f2') },
    { who: 'Gabin', ...s('Et l’huile ? Comment je sais si elle est assez chaude ?', 'And the oil? How do I know if it’s hot enough?', 'm') },
    { who: 'Aya', ...s('Mets un petit morceau de banane. S’il chante, c’est bon.', 'Put a little piece of plantain in. If it sings, it’s ready.', 'f2') },
    { who: 'Gabin', ...s('Il ne chante pas. Il dort.', 'It isn’t singing. It’s asleep.', 'm') },
    { who: 'Aya', ...s('Alors attends un peu. Et surtout, ne quitte pas ta casserole !', 'Then wait a little. And above all, don’t leave your pan!', 'f2') },
  ] }),

  text('trop',
    h('Too much, enough, not enough'),
    p('Three answers for the cook who asks « C’est bon ? ». Look at what comes next.'),
    grid(['', 'before an adjective', 'before a thing'], '.9fr 1.2fr 1.3fr',
      ['too, too much', ['**trop** salé', 'too salty'], ['**trop de** sel', 'too much salt']],
      ['enough', ['**assez** chaud', 'hot enough'], ['**assez d’**huile', 'enough oil']],
      ['not enough', ['**pas assez** mûr', 'not ripe enough'], ['**pas assez de** sauce', 'not enough sauce']]),
    p('Before an adjective, *assez* comes first, where English puts *enough* last: *assez chaud*, hot enough.'),
    p('After a verb, the word stays alone: *Tu manges trop.* You eat too much.'), ['foot', 'al-sel', 'al-huile', 'al-piment', 'al-sauce']),

  ex('barrer', { kind: 'cross', title: 'One word too many', how: 'Aya’s customers talk. In each sentence, cross out the words that are wrong.', items: [
    'Cette banane est [trop|trop de|*Verte* is an adjective: *trop verte*, without *de*.] verte, on ne peut pas encore la manger.',
    'Il y a [trop de|trop|*Sel* is a thing: *trop de sel*.] sel dans cette sauce, je n’arrive pas à la finir.',
    'L’huile n’est pas [assez|assez de|*Chaude* is an adjective: *assez chaude*.] chaude, attends encore un peu.',
    'On est huit : est-ce qu’on a [assez de|assez|*Chaises* are things: *assez de chaises*.] chaises ?',
    'J’ai [trop|trop de|*Mangé* is a verb: *trop mangé*, without *de*.] mangé, je ne peux plus bouger.',
  ] }, ['corner', 'al-bananes']),

  pics('mure', { fr: 'verte, jaune, noire', en: 'The same banana, from one week to the next. Aya waits for the last one, or nearly.', cols: 2, items: [
    { pic: 'al-vert', ...s('Elle est trop verte.', 'It’s too green: boil it like a potato.') }, { pic: 'al-jaune', ...s('Elle n’est pas encore assez mûre.', 'It isn’t ripe enough yet.') },
    { pic: 'al-taches', ...s('Elle est bien mûre.', 'It’s nice and ripe: go ahead.') }, { pic: 'al-noir', ...s('Elle est très sucrée.', 'It’s very sweet: Aya’s favourite.') },
  ], foot: '*Plus… plus…*: put the word twice, and the sentence climbs. *Plus elle est noire, plus elle est sucrée.*' }),

  ex('plus', { kind: 'match', wide: true, title: 'The more, the more', how: 'Tie the two halves of each sentence. Lou has checked the last one herself.', start: 'Begin on the left.', pairs: [
    { left: 'Plus la banane est noire,', right: 'plus elle est sucrée.', why: 'The blacker it is, the sweeter it is.' },
    { left: 'Plus l’huile est chaude,', right: 'plus ça cuit vite.', why: 'The hotter the oil is, the faster it cooks.' },
    { left: 'Plus tu mets de piment,', right: 'plus tu bois d’eau.', why: 'The more chilli you put in, the more water you drink.' },
    { left: 'Plus il y a de convives,', right: 'moins il en reste.', why: 'The more guests there are, the less there is left: *plus…, moins…*' },
  ] }, ['desk', 'al-tomates', 'al-piment', 'al-disque', 'al-bissap']),

  scene('maquis', { fr: 'Le maquis d’Aya', en: 'An open-air restaurant, at eight in the evening. In Abidjan, everybody calls it *un maquis*.', items: [
    { x: 40, y: 32, ...s('un poisson braisé', 'a grilled fish') }, { x: 72, y: 47, ...s('une guirlande', 'a string of lights') }, { x: 40, y: 65, ...s('une assiette d’alloco', 'a plate of alloco') },
  ], low: true }, { en: 'Aya has one hand at the oil, and one eye on the dancers.', low: true, items: [
    { x: 38, y: 30, ...s('la casserole d’huile', 'the pan of oil') }, { x: 58, y: 48, ...s('un verre de bissap', 'a glass of hibiscus drink') }, { x: 66, y: 79, ...s('deux danseurs', 'two dancers') },
  ] }),

  recipe('recette', { fr: 'la recette', en: 'Aya’s alloco, for four people, with its red sauce.', from: 1, time: [['Préparation', '15 min'], ['Cuisson', '35 min']], steps: [
    { pic: 'al-1', ...s('Commencez par la sauce. Faites revenir l’oignon et le piment. Ajoutez les tomates et laissez mijoter quinze minutes.', 'Begin with the sauce. Fry the onion and the chilli gently. Add the tomatoes and leave to simmer for fifteen minutes.', 'f2') },
    { pic: 'al-2', ...s('Épluchez les bananes. Coupez-les en rondelles épaisses, un peu en biais, et salez.', 'Peel the plantains. Cut them into thick slices, a little on the slant, and add salt.', 'f2') },
    { pic: 'al-3', ...s('Versez l’huile dans une grande casserole : un tiers, pas plus. Faites chauffer, et restez là !', 'Pour the oil into a large pan: a third, no more. Heat it, and stay there!', 'f2') },
  ] }),
  recipe('recette-2', { fr: '', en: '', from: 4, steps: [
    { pic: 'al-4', ...s('Mettez un petit morceau de banane. Il fait des bulles tout de suite ? L’huile est assez chaude.', 'Put in a small piece of plantain. Does it bubble at once? The oil is hot enough: about 170 °C, 340 °F.', 'f2') },
    { pic: 'al-5', ...s('Faites frire les rondelles en plusieurs fois, cinq minutes environ. Elles doivent être bien dorées.', 'Fry the slices in several batches, about five minutes each. They must be nice and golden.', 'f2') },
    { pic: 'al-6', ...s('Égouttez-les sur du papier absorbant. Servez tout de suite, avec la sauce.', 'Drain them on kitchen paper. Serve straight away, with the sauce.', 'f2') },
  ], tip: mute('La casserole prend feu ? Éteignez, mettez un couvercle. Jamais d’eau !', 'Fire in the pan? Turn off the heat, put a lid on it. Never water!') }),

  ex('assez', { kind: 'type', title: 'Is it ready?', how: 'Look at the English, then write *trop, trop de, assez, assez de* or *assez d’*.', items: [
    { q: 'L’huile fume ! Elle est ___ chaude.', verb: 'too', answers: ['trop'], why: 'Smoke means that it is too hot: *trop chaude*. Take it off the heat.' },
    { q: 'Il n’y a pas ___ huile dans la casserole.', verb: 'enough', answers: ['assez d’'], why: '*De* becomes *d’* before a silent h: *pas assez d’huile*.' },
    { q: 'Tu as mis ___ piment : j’ai la bouche en feu !', verb: 'too much', answers: ['trop de'], why: 'Too much of a thing: *trop de piment*.' },
    { q: 'Ces tomates sont ___ mûres pour la sauce.', verb: 'enough', answers: ['assez'], why: '*Mûres* describes the tomatoes: *assez mûres*, ripe enough.' },
    { q: 'On a ___ bananes pour tout le monde.', verb: 'enough', answers: ['assez de'], why: 'Enough of a thing: *assez de bananes*.' },
  ] }, ['side', 'al-casserole', 'al-huile', 'al-piment', 'al-tomates', 'al-sauce']),

  cook('Le chant de l’huile', 'Aya gives the orders. Look, listen, and stay near the pan.', {
    end: 'al-servi', served: s('C’est doux, hein ? Et le feu, tu l’as éteint ?', 'It’s good, isn’t it? And the heat, did you turn it off?', 'f2'),
    rounds: [
      { say: s('Prends une banane bien mûre, avec beaucoup de taches noires.', 'Take a nice ripe plantain, with lots of black spots.', 'f2'), stage: 'al-poele', after: 'al-planche', opts: [
        { pic: 'al-vert', name: 'A green plantain', why: 'Green, *verte*: it is hard, and not sweet at all.' }, { pic: 'al-jaune', name: 'A yellow plantain without a spot', why: 'Yellow, but without spots: *pas encore assez mûre*.' }, { pic: 'al-taches', name: 'A yellow plantain with black spots', ok: true, why: '*Mûre*, ripe: the black spots say that it is sweet.' }] },
      { say: s('Coupe-la en rondelles épaisses.', 'Cut it into thick slices.', 'f2'), stage: 'al-planche', after: 'al-coupees', opts: [
        { pic: 'al-biais', name: 'Thick round slices', ok: true, why: '*Des rondelles*, round slices, and *épaisses*, thick: soft inside, crisp outside.' }, { pic: 'al-long', name: 'Plantain cut lengthwise', why: 'This is cut *dans le sens de la longueur*, lengthwise.' }, { pic: 'al-minces', name: 'Very thin round slices', why: 'Round, yes, but thin: *fines*. In the oil, these become crisps.' }] },
      { say: s('Verse l’huile : un tiers de la casserole, pas plus.', 'Pour in the oil: a third of the pan, no more.', 'f2'), stage: 'al-poele', after: 'al-huilee', opts: [
        { pic: 'al-plein', name: 'A pan full of oil', why: 'Full, it runs over when the bananas go in, and it catches fire. Never!' }, { pic: 'al-tiers', name: 'A pan one third full', ok: true, why: '*Un tiers*, a third. The oil will rise, and it needs room.' }, { pic: 'al-moitie', name: 'A pan half full', why: 'This is *la moitié*, half. She said *un tiers*.' }] },
      { say: s('Mets un petit morceau. S’il chante, l’huile est assez chaude.', 'Put a little piece in. If it sings, the oil is hot enough.', 'f2'), stage: 'al-froide', after: 'al-chante', clock: { stages: ['al-froide', 'al-tiede', 'al-chante'], right: 2, says: ['It is asleep: *il dort*.', 'One or two bubbles: *l’huile est tiède*, it is warm.', 'It sings! Bubbles all around.'], early: '*Pas assez chaude !* Not hot enough: the bananas would drink the oil.', late: '*Trop chaude !* It smokes. Turn off the heat, and wait.', good: '*Assez chaude*: hot enough. Now, do not go away.', act: ['C’est assez chaud', 'It’s hot enough'] } },
      { say: s('Mets six rondelles à la fois, pas plus.', 'Put in six slices at a time, no more.', 'f2'), stage: 'al-huilee', after: 'al-pales', count: { pic: 'al-disque', n: 6, unit: 'slices at a time', less: 'There is still room: she said *six*.', more: 'Too many: *trop de rondelles*. The oil gets cold.', good: '*Six rondelles*: they have room to swim.' } },
      { say: s('Attends qu’elles soient bien dorées.', 'Wait until they are nice and golden.', 'f2'), stage: 'al-pales', after: 'al-dorees', clock: { stages: ['al-pales', 'al-blondes', 'al-dorees'], right: 2, says: ['', 'They are fair, *blondes*: turn them over.', 'Golden, *dorées*, with brown edges.'], early: 'Too early: they are still pale, and hard inside.', late: '*Brûlées !* Burnt. The sugar goes black very quickly.', good: '*Bien dorées*: nice and golden.', act: ['Les sortir', 'Take them out'] } },
      { say: s('Égoutte-les sur du papier absorbant.', 'Drain them on kitchen paper.', 'f2'), stage: 'al-dorees', after: 'al-egoutte', opts: [
        { pic: 'al-eau', name: 'A bowl of water', why: 'Water and hot oil: never together! *Du papier*, paper.' }, { pic: 'al-papier', name: 'Kitchen paper', ok: true, why: '*Égoutter*: *une goutte* is a drop. The paper drinks the oil that is too much.' }, { pic: 'al-vide', name: 'An empty bowl', why: 'In a bowl, the oil stays under them, and they go soft.' }] },
    ],
  }),

  phrases('bon', { fr: 'c’est bon !', en: 'Say it with one word, and say it at the right moment.', groups: [
    { pic: 'alloco', title: 'You love it', lines: [s('C’est délicieux !', 'It’s delicious!'), s('C’est trop bon !', 'It’s so good! (between friends)', 'm'), s('C’est doux !', 'It’s good! (in Abidjan)', 'f2')] },
    { pic: 'al-piment', title: 'It is a little too much', lines: [s('C’est un peu trop pimenté pour moi.', 'It’s a little too hot for me.', 'm')] },
    { pic: 'al-sauce', title: 'You would like more', lines: [s('Je peux avoir un peu plus de sauce ?', 'Can I have a little more sauce?')] },
  ], foot: '*Trop bon* is not a complaint: among friends, *trop* often means really. With *trop salé*, nobody smiles.' }),

  ex('tri', { kind: 'sort', fr: true, title: 'A happy customer?', how: 'Aya listens to her tables. Put each sentence in the right tray.', trays: ['Happy', 'Not happy'], cards: [
    { front: 'C’est trop bon !', back: 'It’s so good!', tray: 0, why: 'Among friends, *trop bon* means really good.' },
    { front: 'C’est trop salé.', back: 'It’s too salty.', tray: 1, why: '*Trop salé*: a real complaint. Aya brings another plate.' },
    { front: 'J’en veux encore !', back: 'I want some more!', tray: 0, why: '*Encore*, more: the best thing that one can say to a cook.' },
    { front: 'Il n’y a pas assez de sauce.', back: 'There isn’t enough sauce.', tray: 1, why: '*Pas assez de sauce*: something is missing.' },
    { front: 'C’est juste comme il faut.', back: 'It’s just right.', tray: 0, why: '*Comme il faut*, as it should be: neither too much nor too little.' },
    { front: 'Les bananes sont encore dures.', back: 'The plantains are still hard.', tray: 1, why: '*Dures*, hard: not ripe enough, or not cooked enough.' },
    { front: 'On reviendra !', back: 'We’ll come back!', tray: 0, why: '*Revenir*, to come back: they are already thinking of it.' },
    { front: 'C’est froid.', back: 'It’s cold.', tray: 1, why: '*Froid*, cold. Alloco does not wait.' },
  ] }, ['band', 'alloco>alloco-fini', 'al-bissap', 'al-poisson', 'alloco>alloco-fini']),

  custom('maquis-mots', {
    fr: 'le maquis', en: 'an open-air restaurant in Côte d’Ivoire', text: 'Tables outside, music, fish on the grill. The first ones were small and half hidden, like *le maquis*, the thick bush where one can hide. The word stayed, and now everybody eats there: students, families, the whole office.',
    items: [
      { pic: 'al-poisson', name: s('le poisson braisé', 'grilled fish', 'f2'), fr: '', en: 'Whole, over charcoal, with onion and chilli. In a *maquis*, you often choose your fish yourself.' },
      { pic: 'al-attieke', name: s('l’attiéké', 'cassava', 'f2'), fr: '', en: 'Grated cassava, steamed: it looks like couscous, and tastes a little sour. In 2024, UNESCO put the skill of making it on its list of living heritage.' },
      { pic: 'al-bissap', name: s('le bissap', 'hibiscus', 'f2'), fr: '', en: 'A drink made with hibiscus flowers, sugar and mint, served very cold. It is as dark as wine, and there is no wine in it.' },
    ],
  }),

  ex('mots', { kind: 'order', title: 'Heard at the next table', how: 'Everybody talks at once. Put the words back in order.', items: [
    { words: ['Il n’y a', 'pas', 'assez', 'de', 'chaises.'], en: 'There aren’t enough chairs.', why: '*Pas assez de*, then the thing.' },
    { words: ['Ce poisson', 'est', 'un peu', 'trop', 'cuit.'], en: 'This fish is a little overcooked.', why: '*Un peu trop*, a little too much, before the adjective *cuit*.' },
    { words: ['Plus', 'je mange,', 'plus', 'j’ai', 'faim !'], en: 'The more I eat, the hungrier I get!', why: '*Plus…, plus…*: once at the head of each half.' },
  ] }, ['corner', 'al-poisson']),

  seat('Service du soir', 'You are helping Aya tonight. Bring what each table needs.', { end: 'arbvl', bravo: 'Quel service !', rounds: [
    { who: 'Un client', say: s('Je n’ai pas assez de sauce.', 'I haven’t got enough sauce.', 'm'), stage: '0', after: 'r', opts: [
      { pic: 'al-sel', name: 'Salt', why: 'This is *du sel*. They want *de la sauce*.' }, { pic: 'al-sauce', name: 'A bowl of red sauce', ok: true, why: '*Pas assez de sauce*: you bring some more.' }, { pic: 'al-vide', name: 'An empty bowl', why: 'An empty bowl: now they really have not got enough.' }] },
    { who: 'Une cliente', say: s('C’est trop pimenté ! Il me faut quelque chose de doux.', 'It’s too hot! I need something mild.'), stage: 'r', after: 'ra', opts: [
      { pic: 'al-attieke', name: 'A plate of attiéké', ok: true, why: '*L’attiéké* calms the fire: plain food does it better than water.' }, { pic: 'al-piment', name: 'Two chillies', why: 'More chilli? She said *trop pimenté*!' }, { pic: 'al-sauce', name: 'A bowl of red sauce', why: 'The chilli is in the sauce.' }] },
    { who: 'Un client', say: s('J’ai encore soif.', 'I’m still thirsty.', 'm'), stage: 'ra', after: 'rab', opts: [
      { pic: 'alloco', name: 'A plate of alloco', why: 'That is for somebody who says *j’ai encore faim*, I am still hungry.' }, { pic: 'al-carte', name: 'The menu', why: 'He knows what he wants: something to drink.' }, { pic: 'al-bissap', name: 'A glass of bissap', ok: true, why: '*J’ai soif*, I am thirsty. *Encore*: still.' }] },
    { who: 'Une cliente', say: s('Nous sommes sept, et il y a quatre verres.', 'There are seven of us, and there are four glasses.'), want: 'Bring what is missing.', stage: 'rab', after: 'rabv', count: { pic: 'al-verre', n: 3, unit: 'glasses', less: 'Somebody still has no glass: seven people, four glasses.', more: 'Too many: there were four on the table already.', good: 'Seven less four: *trois verres*. Everybody can drink.' } },
    { who: 'Un client', say: s('C’était trop bon. L’addition, s’il vous plaît !', 'It was so good. The bill, please!', 'm'), stage: 'rabv', after: 'rabvl', opts: [
      { pic: 'al-carte', name: 'The menu', why: 'This is *la carte*, the menu. They have finished.' }, { pic: 'al-addition', name: 'The bill', ok: true, why: '*L’addition*: what you have to pay. And *trop bon* is a compliment.' }, { pic: 'al-poisson', name: 'Another fish', why: 'They have finished: *c’était*, it was.' }] },
  ] }),
  fin);
