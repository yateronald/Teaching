// 13. The colour chart: every shade of the book, the reader's own card, and a postcard to write.
import { chapter, end, ex, find, game, l, mine, plate, s, scene, text, write } from './make';

export default chapter('nuancier',
  plate('Toutes les couleurs sont au mur. Et Basile n’est plus gris du tout.', 'All the colours are on the wall. And Basile isn’t grey any more, not at all.'),
  scene('scene', {
    fr: 'Le nouveau', en: 'One year later, in the shop. Somebody pushes the door.', art: 'boutique',
    lines: [
      l('garance', 'Voici Paul, notre nouvel apprenti.', 'This is Paul, our new apprentice.', 'smile'),
      l('paul', 'Bonjour ! C’est bien, ici.', 'Hello! It’s nice here.', 'calm'),
      l('basile', '« Bien » ? Lumineux ? Chaleureux ?', '“Nice”? Bright? Welcoming?', 'think'),
      l('paul', 'Euh… très bien ?', 'Er… very nice?', 'worry'),
      l('basile', 'Asseyez-vous, et prenez ce nuancier.', 'Sit down, and take this colour chart.', 'joy'),
      l('garance', 'Et dire qu’il était tout gris !', 'And to think he used to be all grey!', 'love'),
    ],
  }),
  find,
  mine,
  ex('un-mot', {
    kind: 'type', title: 'De mémoire', how: 'No list this time. One word takes the place of the grey ones: its first letter is in brackets.', items: [
      { q: 'Elle est très, très contente. Elle est ___ !', verb: 'r…', answers: ['ravie', 'radieuse'], why: '*Ravi, ravie*: chapter 4.' },
      { q: 'Il dit tout bas : il ___.', verb: 'c…', answers: ['chuchote'], why: '*Chuchoter*, without the voice: chapter 6.' },
      { q: 'Il a fait une erreur : il a ___ une erreur.', verb: 'c…', answers: ['commis'], why: '*Commettre une erreur*, and *commis* like *mis*: chapter 7.' },
      { q: 'La chambre est très, très petite : elle est ___.', verb: 'm…', answers: ['minuscule', 'microscopique'], why: '*Minuscule*: chapter 5. *Microscopique* is even smaller.' },
      { q: 'J’ai vu la mer de loin : j’ai ___ la mer.', verb: 'a…', answers: ['aperçu'], why: 'From far away, or in passing: *apercevoir*, chapter 9.' },
      { q: 'Un tout petit problème, c’est un ___.', verb: 's…', answers: ['souci'], why: '*Un souci*: chapter 11.' },
    ],
  }),
  ex('melange', {
    kind: 'pick', title: 'Chaque mot chez lui', how: 'Three words, and only one fits. Is it the strength, the register, or the word beside it?', cards: [
      { front: 'Dans une lettre à la mairie : « Le bruit de la rue est ___. »', hint: 'To the town hall.', options: ['assourdissant', 'vache', 'nul'], ok: 0, why: '*Vache* and *nul* are matt words, for friends. *Un bruit assourdissant* is right everywhere: chapter 5.' },
      { front: 'Votre soupe est ___, il faudrait juste un peu de sel.', hint: 'Only a little salt is missing.', options: ['infecte', 'savoureuse', 'compétente'], ok: 1, why: '*Infecte* is far too strong, and *compétent* is for people.' },
      { front: 'Il a ___ un discours devant deux mille personnes.', hint: 'A speech.', options: ['bavardé', 'papoté', 'prononcé'], ok: 2, why: 'The partner of *un discours* is *prononcer*.' },
      { front: 'Après trente heures de voyage, elle était ___.', hint: 'Thirty hours!', options: ['épuisée', 'craintive', 'étroite'], ok: 0, why: 'So long a journey: *épuisée*.' },
      { front: 'J’ai réussi ___ votre aide. Merci encore !', hint: 'I say thank you.', options: ['à cause de', 'malgré', 'grâce à'], ok: 2, why: 'The result is good: *grâce à*.' },
      { front: 'On s’___ depuis l’école : c’est mon meilleur ami.', hint: 'My best friend, since school.', options: ['exige', 'entend bien', 'aperçoit'], ok: 1, why: 'What links two friends: *bien s’entendre*.' },
    ],
  }),
  game('repeindre', 'La carte de Rosa', 'Rosa’s postcard has lost its colours on the way. Give every grey word a better one, and the picture comes back.', 6, {
    rounds: [
      { grey: 'L’hôtel est [bon].', options: [['confortable', 'comfortable'], ['savoureux', 'tasty'], ['généreux', 'generous']], ...s('L’hôtel est **confortable**.', 'The hotel is comfortable.', 'f2'), why: 'A soup is *savoureuse*, a person is *généreuse*: a hotel is *confortable*.' },
      { grey: 'Il fait un temps [très beau].', options: [['radieux', 'glorious'], ['massacrant', 'foul'], ['mignon', 'cute']], ...s('Il fait un temps **radieux**.', 'The weather’s glorious.', 'f2'), why: '*Un temps radieux*: the sun, and nothing else.' },
      { grey: 'La mer est [belle].', options: [['splendide', 'splendid'], ['canon', 'gorgeous'], ['élégante', 'elegant']], ...s('La mer est **splendide**.', 'The sea is splendid.', 'f2'), why: '*Canon* is for people, and *élégant* for what is well dressed or well designed; *splendide*, for what takes one’s breath away.' },
      { grey: 'On mange [bien].', options: [['à merveille', 'wonderfully well'], ['de travers', 'the wrong way'], ['à peine', 'hardly']], ...s('On mange **à merveille**.', 'We’re eating wonderfully well.', 'f2'), why: 'It cannot be done better: *à merveille*.' },
      { grey: 'Hier, un dauphin [est venu] !', options: [['a surgi', 'leapt out'], ['a débarqué', 'turned up'], ['a flâné', 'strolled']], ...s('Hier, un dauphin **a surgi** !', 'Yesterday, a dolphin leapt out!', 'f2'), why: 'All at once, out of the water: *surgir*.' },
      { grey: 'On est [très contents] !', options: [['aux anges', 'over the moon'], ['hors de nous', 'beside ourselves with rage'], ['bouleversés', 'shattered']], ...s('On est **aux anges** !', 'We’re over the moon!', 'f2'), why: 'As happy as one can be: *aux anges*.' },
    ],
  }),
  text('questions', { k: 'head', text: 'Quatre questions devant un mot gris' },
    { k: 'p', text: 'You are writing, and *bon*, *faire* or *très* comes to your pen. Ask yourself:' },
    { k: 'points', mark: 'number', items: [
      { t: 'What exactly?', d: 'Good for the tongue, for the heart, or for the work? *savoureux*, *généreux*, *compétent*.' },
      { t: 'How strong?', d: 'Somewhere between *pas mauvais* and *exquis*, there is the right place.' },
      { t: 'For whom?', d: '*Génial* for a friend, *remarquable* for a letter.' },
      { t: 'With which word?', d: 'English “makes” a mistake and “gives” a speech. French says *commettre une erreur*, *prononcer un discours*.' },
    ] },
    { k: 'p', text: 'And if the grey word is right, **keep it**. A wall where every inch shouts tires the eyes: *C’est bon*, on a hot day, with a cold drink in one’s hand, is a perfect sentence.' }),
  write({
    fr: 'Votre carte postale', en: 'This card is grey from end to end. Write it again, in colour.',
    flat: ['Chère amie,', 'L’hôtel est bien. Hier, on est allés dans une belle ville et on a mangé de bonnes choses. Il y avait beaucoup de gens. Le soir, j’étais très fatigué, mais très content. Dis-moi ce que tu fais !'],
    flatEn: 'Dear friend, the hotel is nice. Yesterday we went to a beautiful town and ate good things. There were a lot of people. In the evening I was very tired, but very happy. Tell me what you’re doing!',
    model: ['Chère amie,', 'L’hôtel est confortable, et la vue, splendide. Hier, on a flâné dans une ville charmante, puis on a goûté des plats délicieux. Il y avait une foule de touristes ! Le soir, j’étais épuisé, mais aux anges. Raconte-moi ta semaine !'],
  }),
  end,
);
