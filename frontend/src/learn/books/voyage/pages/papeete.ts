// 12. Papeete: the end of the journey. To tell it, to give an opinion, to write the last postcard.
import { at, chapter, ex, fact, facts, game, l, paper, picture, poster, s, said, scene, stage, talk, text, visa, w, words } from './make';

export const PAPEETE = chapter('papeete',
  poster('Le bout du monde, et le début des histoires.', 'The twelfth poster. After this one there is only the plane home, and a very long evening with friends who will ask: “So, how was it?” This chapter is for that evening.'),
  stage({
    cells: [['Country', 'la France', 'French Polynesia'], ['Money', 'le franc CFP', '1 € = 119 F'], ['Time', '12 h de moins', 'than in Paris, in summer']],
    can: ['Tell a journey from beginning to end: *d’abord, ensuite, enfin*.', 'Say what you liked, and what you did not.', 'Write a postcard, with its address.', 'Leave a review that is useful to others.'],
    here: [['Ia ora na !', 'Hello!', 'In Tahitian: say “yo-rah-nah”.'], ['Māuruuru !', 'Thank you!', 'Also in Tahitian.'], ['une roulotte', 'a caravan, a food truck', 'In the evening, by the harbour, it is the best restaurant.'], ['un collier', 'a necklace', 'Of flowers when you arrive, of shells when you leave.']],
    note: ['Je connaissais cette lumière. Je l’avais imprimée en 1981.', 'I knew this light. I had printed it in 1981.'],
  }),
  words('souvenirs', {
    fr: 'Ce qui reste', en: 'What one brings home, what one sends, and what one keeps.', look: 'stamps',
    words: [
      w('la carte postale', 'postcard', 'cartepostale'), w('le timbre', 'stamp', 'timbre'), w('l’enveloppe', 'envelope', 'enveloppe'), w('la boîte aux lettres', 'letterbox', 'boitelettres'),
      w('le stylo', 'pen', 'stylo'), w('les photos', 'photographs', 'photos'), w('l’album', 'album', 'album'), w('le colis', 'parcel', 'colis'),
      w('le collier', 'necklace', 'collierfleurs'), w('la perle', 'pearl', 'perle'), w('le paréo', 'pareo, wrap', 'pareo'), w('le coquillage', 'shell', 'coquillage'),
      w('l’avis', 'opinion, review', 'avis'), w('la boussole', 'compass', 'boussole'), w('la pirogue', 'canoe', 'vaa'), w('le ukulélé', 'ukulele', 'ukulele'),
    ],
  }),
  ex('valise', {
    kind: 'fill', title: 'Dans la valise du retour', how: 'Maya writes to her sister. Choose a gap, then the words that go in it.',
    items: [{
      text: ['J’ai [un collier de coquillages] autour du cou : ici, on l’offre à ceux qui partent.', 'Pour maman, je rapporte [une perle noire], petite et toute ronde. Pour toi, [un paréo rouge] : tu le mettras à la plage.', 'J’ai aussi [trois cartes postales] que j’ai écrites, mais pas envoyées. Je n’avais plus [de timbres] !', 'Et dans mon téléphone, il y a [deux mille photos]. Prépare le café.'],
      en: ['I have a shell necklace round my neck: here, people give one to those who are leaving.', 'For Mum, I am bringing back a black pearl, small and quite round. For you, a red pareo: you will wear it on the beach.', 'I also have three postcards that I wrote but did not send. I had no stamps left!', 'And in my telephone there are two thousand photographs. Make some coffee.'],
      extra: ['un avis'],
    }],
  }),
  text('partis',
    { k: 'head', kicker: 'Grammar', text: 'On *est partis*, on *a vu*' },
    { k: 'p', text: 'A journey is told with verbs that move, and most of them take *être*. They go in pairs, which helps to remember them.' },
    { k: 'grid', cols: ['With être', 'Then you say'], widths: '9.4em 1fr', rows: [
      [['aller, venir', 'to go, to come'], ['On est *allés* à l’île d’en face.', '']],
      [['arriver, partir', 'to arrive, to leave'], ['Nous sommes *arrivés* dimanche.', '']],
      [['monter, descendre', 'to go up, to go down'], ['Je suis *descendu* au port.', '']],
      [['rester, tomber', 'to stay, to fall'], ['Maya est *tombée* à l’eau.', '']],
    ] },
    said(s('**D’abord**, on a pris le bateau.', 'First, we took the boat.'), s('**Ensuite**, on a loué des vélos.', 'Then we hired bicycles.'), s('**Tout à coup**, il a plu !', 'Suddenly, it rained!')),
    { k: 'keep', items: ['With *être*, the participle agrees: *elle est parti**e**, ils sont parti**s***. *On* for “we” takes an *s* too.', 'If you move a thing, *avoir* comes back: *J’**ai** monté les valises*.'] }),
  ex('recit', {
    kind: 'order', title: 'Raconter en quatre phrases', how: 'Put the words in order.',
    items: [
      { words: ['Nous sommes', 'partis', 'de Bruxelles.'], en: 'We left from Bruxelles.', why: '*Partir* takes *être*, and *nous* are several: *partis*.' },
      { words: ['Maya', 'est restée', 'dans l’eau.'], en: 'Maya stayed in the water.', why: '*Rester* takes *être* too, although nobody moves. Maya: *restée*.' },
      { words: ['Quand il pleuvait,', 'on jouait', 'aux cartes.'], en: 'When it rained, we used to play cards.', why: 'It happened again and again: the *imparfait*, twice.' },
      { words: ['Un matin,', 'le chapeau', 'est revenu.'], en: 'One morning, the hat came back.', why: '*Un matin*, once: the *passé composé*. *Revenir*, like *venir*, takes *être*.' },
    ],
  }),
  picture('rivage', {
    art: 'rivage', fr: 'Au bord du lagon', en: 'Hina has paddled in front of them all afternoon. Now she wants the story from the beginning.',
    spots: [at(60, 88, 'l’île', 'island'), at(14, 134, 'la boîte aux lettres', 'letterbox'), at(48, 134, 'la pirogue', 'canoe'), at(116, 96, 'le soleil', 'sun'), at(90, 160, 'le collier', 'necklace'), at(127, 186, 'la carte postale', 'postcard'), at(158, 124, 'le téléphone', 'telephone'), at(252, 116, 'la roulotte', 'food truck'), at(226, 138, 'le jus', 'juice')],
  }),
  scene('raconter', {
    fr: 'Et le meilleur souvenir ?', en: 'A year, twelve stamps, one hat lost and found.',
    lines: [
      l('hina', 'Alors, ce voyage ? Racontez-moi tout !', 'So, how was the journey? Tell me everything!'),
      l('maya', 'On est partis il y a un an, avec douze affiches.', 'We left a year ago, with twelve posters.'),
      l('hina', 'Et vous êtes allés partout ?', 'And did you go everywhere?'),
      l('joseph', 'Partout ! J’ai même perdu mon chapeau en route.', 'Everywhere! I even lost my hat on the way.'),
      l('hina', 'Et qu’est-ce qui vous a le plus plu ?', 'And what did you like most?'),
      l('joseph', 'Les gens. Sur mes affiches, il n’y en avait jamais.', 'The people. On my posters, there were never any.'),
      l('maya', 'C’est vrai ! Que des bateaux et des palmiers.', 'That’s true! Nothing but boats and palm trees.'),
      l('hina', 'Alors, monsieur, il faut les refaire.', 'Then, sir, you must make them again.'),
    ],
  }),
  text('plu',
    { k: 'head', kicker: 'Grammar', text: 'Ça m’*a plu* !' },
    { k: 'p', text: 'To give an opinion on what is over, French turns the sentence round: the thing pleases me. *Plaire* becomes *plu*.' },
    { k: 'grid', cols: ['You liked it', 'You did not'], widths: '1fr 1fr', rows: [
      [['La ville m’*a* beaucoup *plu*.', 'I liked the town a lot.'], ['Ça ne m’*a* pas trop *plu*.', 'I did not like it much.']],
      [['J’*ai adoré* les marchés.', 'I loved the markets.'], ['On *a été déçus*.', 'We were disappointed.']],
      [['C’*était* mieux que prévu.', 'It was better than expected.'], ['C’*était* un peu cher.', 'It was a little expensive.']],
    ] },
    said(s('C’était **le plus beau** jour du voyage.', 'It was the finest day of the journey.'), s('Ce que j’ai préféré, c’est la musique.', 'What I liked best was the music.')),
    { k: 'keep', items: ['Several things? *Les gens m’**ont** plu.* The verb goes with what pleased you.', '*Il a plu* is “it rained”: *pleuvoir* and *plaire* have the same participle. *Il **m’**a plu* is a compliment.'] }),
  ex('avis', {
    kind: 'pick', title: 'Alors, c’était comment ?', how: 'Choose the words that fit.',
    cards: [
      { front: 'Les marchés ? Ils ___ beaucoup plu.', hint: 'I liked them', options: ['m’a', 'm’ont', 'j’ai'], ok: 1, why: 'The markets, *ils*, pleased me: *ils m’ont plu*.' },
      { front: 'C’était ___ voyage de ma vie !', hint: 'the finest', options: ['le plus beau', 'plus beau', 'la plus belle'], ok: 0, why: '*Un voyage*, so *le plus beau voyage*.' },
      { front: 'Ce que j’ai préféré, ___ la cuisine.', hint: 'what I liked best', options: ['elle est', 'il y a', 'c’est'], ok: 2, why: '*Ce que j’ai préféré, c’est…*: the two halves always go together.' },
      { front: 'L’hôtel était bruyant. On ___ déçus.', hint: 'disappointed', options: ['avait', 'a été', 'a plu'], ok: 1, why: '*Être déçu* is to be disappointed: *on a été déçus*.' },
      { front: 'L’eau était ___ bleue que sur l’affiche.', hint: 'more', options: ['mieux', 'le plus', 'plus'], ok: 2, why: '*Plus bleue que*, bluer than. *Mieux* goes with a verb: *on voyait mieux*.' },
      { front: 'Hier, il ___ toute la journée.', hint: 'the weather', options: ['a plu', 'm’a plu', 'est plu'], ok: 0, why: 'Rain pleases nobody in particular: *il a plu*.' },
    ],
  }),
  talk('retour', {
    fr: 'Alors, raconte !', en: 'Your friends say *tu* to you, and they have all the time in the world. So they think.',
    rows: [
      { you: s('Coucou, on est rentrés !', 'Hi there, we are back!'), they: s('Alors, ce voyage ? Raconte !', 'So, how was it? Tell me!') },
      { you: s('C’était magique, du début à la fin.', 'It was magical from beginning to end.'), they: s('Qu’est-ce que tu as préféré ?', 'What did you like best?') },
      { you: s('La traversée en bateau, sans hésiter.', 'The crossing by boat, without a doubt.'), they: s('Et il a fait beau ?', 'And was the weather good?') },
      { you: s('Presque toujours. Sauf à Luxembourg !', 'Nearly always. Except in Luxembourg!'), they: s('Vous avez eu des problèmes ?', 'Did you have any trouble?') },
      { you: s('Un seul : Papi a perdu son chapeau.', 'Only one: Grandpa lost his hat.'), they: s('Oh non ! Et tu as des photos ?', 'Oh no! And have you got any pictures?') },
      { you: s('Deux mille. Assieds-toi.', 'Two thousand. Sit down.'), they: s('Euh… Je crois que j’ai un train.', 'Er… I think I have a train.') },
    ],
  }),
  ex('histoire', {
    kind: 'steps', title: 'L’après-midi de l’averse', how: 'Maya’s story is in pieces. The small words at the beginning tell you the order.',
    lines: [
      { text: 'D’abord, on a pris le bateau pour l’île d’en face.', why: '*D’abord* opens the story.' },
      { text: 'Là-bas, on a loué deux vélos.', why: '*Là-bas*, over there: on the island of the first sentence.' },
      { text: 'On roulait tranquillement quand, tout à coup, il a plu.', why: 'On the bicycles, so after hiring them. *Tout à coup*, suddenly.' },
      { text: 'Alors, on s’est abrités sous un grand arbre.', why: '*Alors*, so: because of the rain. *S’abriter* is to take shelter.' },
      { text: 'Un monsieur nous a vus et nous a invités chez lui.', why: 'He saw them under the tree.' },
      { text: 'Finalement, on y a passé tout l’après-midi.', why: '*Finalement*, in the end. *Y* is the man’s house.' },
    ],
  }),
  paper('carte', {
    look: 'postale', fr: 'La douzième carte', en: 'Joseph has sent one from every town, always to the same café. Touch a line to read it in English.',
    parts: {
      d: [['Papeete, le 5 avril', 'Papeete, the 5th of April']],
      a: [['Cher Georges,', 'Dear Georges,']],
      b: [['Un grand bonjour du bout du monde ! Nous sommes arrivés dimanche.', 'A big hello from the end of the world! We arrived on Sunday.']],
      c: [['Hier, on a fait de la pirogue. J’ai ramé pendant une heure (Maya dit : dix minutes).', 'Yesterday we went out in a canoe. I paddled for an hour (Maya says: ten minutes).']],
      e: [['L’eau était encore plus bleue que sur mon affiche.', 'The water was even bluer than on my poster.']],
      f: [['Je rentre jeudi. Garde-moi ma place près de la fenêtre !', 'I am coming home on Thursday. Keep my place by the window!']],
      g: [['Amitiés, Joseph', 'Best wishes, Joseph']],
      to: [['Georges Maes', 'Georges Maes'], ['Café du Coin', 'The Corner Café'], ['Rue de l’Horloge 12', '12, Clock Street'], ['1000 Bruxelles', 'Postcode 1000, Bruxelles'], ['BELGIQUE', 'BELGIUM']],
    },
  }),
  ex('courrier', {
    kind: 'choose', title: 'Le courrier de Georges', how: 'Georges reads the card aloud, and the whole café has questions.',
    items: [
      { q: 'Qui est Georges ?', options: [{ text: 'Un collègue de bureau.', why: 'The card goes to a café, and Joseph has *sa place* there.' }, { text: 'Un ami de café.', ok: true, why: '*Cher Georges, amitiés, garde-moi ma place*: an old friend.' }, { text: 'Le frère de Maya.', why: 'Then Joseph would write *Ton papi*.' }], fr: true },
      { q: 'Combien de temps Joseph a-t-il ramé ?', options: [{ text: 'Une heure, selon Maya.', why: 'That is what Joseph says.' }, { text: 'Toute la journée.', why: 'Even Joseph does not claim that.' }, { text: 'Dix minutes, selon Maya.', ok: true, why: '*Selon* is “according to”. We shall never know.' }], fr: true },
      { q: 'Et l’eau ?', options: [{ text: 'Il a été agréablement surpris.', ok: true, why: '*Encore plus bleue*: even bluer than on the poster.' }, { text: 'Il a été déçu.', why: 'On the contrary: *encore plus bleue*.' }, { text: 'Elle était comme sur l’affiche.', why: 'Better: *plus bleue que*, not *aussi bleue que*.' }], fr: true },
      { q: 'Que doit faire Georges ?', options: [{ text: 'Aller à l’aéroport jeudi.', why: 'On Thursday Joseph comes home, but he asks for something else.' }, { text: 'Réserver la chaise de Joseph.', ok: true, why: '*Garde-moi ma place*: keep my seat for me.' }, { text: 'Fermer la fenêtre.', why: 'The window is only where the chair stands.' }], fr: true },
    ],
  }),
  facts('contact', {
    fr: 'Garder le contact', en: 'A journey lasts longer when somebody hears about it.',
    items: [
      fact('timbre', 'Bons baisers de Papeete', 'Love from Papeete', 'What people have written on postcards for a hundred years. For friends and family only.'),
      fact('enveloppe', 'Cher, chère, bonjour, salut', 'Dear, hello, hi', '*Chère Rose* for a friend, *Chère madame* for a landlady, *Salut !* for somebody to whom you say *tu*.'),
      fact('boitelettres', 'BELGIQUE', 'the country, in capitals', 'It goes on the last line, in the language of the place where you post the card. In Belgium the number follows the street; in France it comes before.'),
      fact('avis', 'Je recommande !', 'I recommend it!', 'A good review says what was good, what was less so, and for whom. *Parfait pour les familles, un peu bruyant.*'),
      fact('photos', 'Donnez de vos nouvelles !', 'Keep in touch!', 'People mean it. One picture and one line, a month later: it will make somebody’s day.'),
    ],
  }),
  ex('pirogue', {
    kind: 'spot', title: 'Quatre étoiles', how: 'Joseph has written his first review. Six words are wrong: touch them.', mistakes: 6, miss: 'This word is fine. Look at the verbs: *être* or *avoir*? Scene or event? And who fell in?',
    text: [
      '★★★★ Promenade en pirogue',
      'Ma petite-fille et moi, nous [avons=>sommes|*Aller* takes *être*: *nous sommes allés*.] allés sur le lagon mardi matin. Il [a fait=>faisait|The scene, not an event: *il faisait beau*.] beau et l’eau (était|The scene: *l’eau était calme*. Right!) calme.',
      'On a [voir=>vu|After *avoir*, the participle: *on a vu*.] deux tortues. Notre guide nous a [raconter=>raconté|The same sound, but after *avoir* it is the participle: *raconté*.] mille histoires. Maya est [tombé=>tombée|With *être*, and for Maya: *tombée*.] à l’eau, mais elle a (ri|*Rire, j’ai ri*: right.).',
      'Ça m’a beaucoup [plaît=>plu|*Ça me plaît* today, *ça m’a plu* yesterday.]. Une étoile en moins : j’ai mal aux bras.',
    ],
  }),
  game('carte', 'La dernière carte', 'A card for Madame Rose, the neighbour who has watered the plants for a year. Joseph asks, you choose, he writes.', 8, {
    rounds: [
      { who: 'joseph', fr: 'D’abord, le lieu et la date.', en: 'First, the place and the date.', ok: 0, pick: [['Papeete, le 5 avril', ''], ['Le Papeete, 5 avril', '*Le* goes before the day, not before the town.'], ['À Papeete, en 5 avril', '*En avril*, but *le 5 avril*.']], word: 'Voilà, c’est noté.' },
      { who: 'joseph', fr: 'Bon. Et comment on commence ? Je lui dis vous.', en: 'Good. And how do we begin? I say « vous » to her.', ok: 2, pick: [['Salut Rose !', 'That is for somebody to whom one says *tu*.'], ['Cher Madame Rose,', '*Cher* is for a man.'], ['Chère Madame Rose,', '']], word: 'Chère Madame Rose… Parfait.' },
      { who: 'maya', fr: 'Dis-lui bonjour d’ici !', en: 'Say hello to her from here!', ok: 1, pick: [['Un grand bonjour à Tahiti !', 'You are greeting the island. From: *de*.'], ['Un grand bonjour de Tahiti !', ''], ['Au revoir de Tahiti !', 'You have not begun, and you are leaving?']], word: 'Ça lui fera plaisir.' },
      { who: 'joseph', fr: 'Raconte la pirogue. C’était hier.', en: 'Tell her about the canoe. It was yesterday.', ok: 1, pick: [['Hier, nous faisons de la pirogue.', '*Hier* cannot go with the present.'], ['Hier, nous avons fait de la pirogue.', ''], ['Hier, nous ferons de la pirogue.', 'That is the future. Yesterday is over.']], word: 'Et j’ai ramé une heure !' },
      { who: 'maya', fr: 'Et l’eau ? Comment était-elle ?', en: 'And the water? What was it like?', ok: 2, pick: [['L’eau était chaud.', '*L’eau* is feminine: *chaude*.'], ['L’eau est été chaude.', 'One verb too many: *était* is enough.'], ['L’eau était chaude et transparente.', '']], word: 'On voyait les poissons.' },
      { who: 'joseph', fr: 'Remercie-la : elle a arrosé mes plantes.', en: 'Thank her: she has watered my plants.', ok: 0, pick: [['Merci d’avoir arrosé les plantes !', ''], ['Merci d’avoir mangé les plantes !', '*Mangé*! Let us hope that she has not.'], ['Merci à arroser les plantes !', '*Merci de*, and here for something done: *d’avoir arrosé*.']], word: 'Un an, tous les mardis !' },
      { who: 'maya', fr: 'Et pour finir ? Gentiment, mais pas trop.', en: 'And to finish? Kindly, but not too much.', ok: 1, pick: [['Gros bisous, ma belle !', 'Rose is seventy, and it is *vous*.'], ['À très bientôt, Joseph et Maya', ''], ['Salutations distinguées', 'That is for the bank.']], word: 'À très bientôt… Signe ici, Papi.' },
      { who: 'joseph', fr: 'Il ne manque plus que l’adresse.', en: 'Only the address is missing now.', ok: 2, pick: [['BELGIQUE, 1000 Bruxelles, rue du Moulin 7, Mme Rose Claes', 'The other way round: the person first, the country last.'], ['Mme Rose Claes, la maison à côté, Bruxelles', 'The postman needs a street and a number.'], ['Mme Rose Claes, rue du Moulin 7, 1000 Bruxelles, BELGIQUE', '']], word: 'Un timbre, et hop, à la boîte !' },
    ],
  }),
  visa,
);
