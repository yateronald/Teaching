// 11. D’un côté, de l’autre: the little words that put two things face to face.
import { au, chapter, duets, duo, ex, fin, game, grid, h, nb, notes, open, p, pair, poster, s, sa, said, sub, text, two, words } from './make';

type Word = string | [string, string];
/** A seesaw: what sits on each end, three words for the middle; the one that balances is a plain word, the two others say why they do not. */
const swing = (a: string, b: string, en: string, why: string, ...three: Word[]) => {
  const ok = three.findIndex(x => typeof x === 'string'), word = three[ok] as string;
  return { a, b, en, why, ok, options: three.map(x => (typeof x === 'string' ? x : x[0])), no: three.map(x => (typeof x === 'string' ? '' : x[1])), say: s(`${a} ${word}${word.endsWith('’') ? '' : ' '}${b}`, en) };
};

export const cote = chapter('cote',
  open('D’un côté, un village. De l’autre, une ville. Au milieu, un pont.', 'On one side a village, on the other a city. In between, a bridge.', [
    'Join two contraries: *alors que, tandis que*',
    'Four kinds of but: *au contraire, en revanche…*',
    'Compare two people, or two cities, in a few lines',
  ]),
  words(['D’un côté', 'de l’autre'], [
    pair('la ville', 'the city', 'la campagne', 'the country', '*En ville, à la campagne*: the small word changes.'),
    pair('le bruit', 'noise', 'le silence', 'silence', '*Faire du bruit*, *garder le silence*.'),
    pair('pareil', 'the same, alike', 'différent', 'different', '*Pareil* takes *à*: *le tien est pareil au mien*. *Différent* takes *de*.', ['pareille', 'différente']),
    pair('ensemble', 'together', 'séparément', 'separately', 'At the restaurant: *Vous payez ensemble ou séparément ?*'),
    pair('un avantage', 'an advantage', 'un inconvénient', 'a drawback', 'The *in-* of *inconvénient* is no prefix here: *convénient* does not exist.'),
    pair('pour', 'for', 'contre', 'against', '*Je suis pour ! — Moi, je suis contre.*'),
    pair('en théorie', 'in theory', 'en pratique', 'in practice', 'In theory they are the same. In practice…'),
    pair('une ressemblance', 'a likeness', 'une différence', 'a difference', '*Se ressembler comme deux gouttes d’eau*: like two drops of water.'),
    pair('la majorité', 'the majority', 'la minorité', 'the minority', '*La majorité* is also the age, eighteen in France, when one becomes an adult.'),
    pair('la question', 'the question', 'la réponse', 'the answer', '*Poser une question **à** quelqu’un*, *répondre **à** une question*.'),
    pair('se rapprocher', 'to come closer', 's’éloigner', 'to move away', 'Both take a small word: *se rapprocher **de***, *s’éloigner **de***.'),
    pair('l’un', 'the one', 'l’autre', 'the other', '*L’un lit, l’autre dort.* In the feminine: *l’une, l’autre*.'),
  ]),
  duo('duo', { fr: 'Une phrase, deux côtés', en: 'The sentence begins by day and ends by night. Touch a side.', items: [
    { pic: 'mer', ...two('Elle aime la mer,', 'She likes the sea,', '**alors que** lui préfère la montagne.', 'whereas he prefers the mountains.') },
    { pic: 'bus', ...two('Lin prend le bus,', 'Lin takes the bus,', '**tandis que** Paul marche.', 'while Paul walks.') },
    { pic: 'tasse', ...two('Mon thé est froid.', 'My tea is cold.', '**En revanche**, mon café est brûlant.', 'My coffee, however, is burning hot.') },
    { pic: 'sieste', ...two('Le chien dort.', 'The dog is asleep.', 'Le chat, **lui**, fait la fête.', 'The cat is having a party.') },
    { pic: 'pluie2', ...two('**Malgré** la pluie,', 'In spite of the rain,', 'Hugo sort sans parapluie.', 'Hugo goes out without an umbrella.') },
    { pic: 'ascenseur', ...two('**Au lieu de** prendre l’ascenseur,', 'Instead of taking the lift,', 'elle monte à pied.', 'she walks up.') },
  ] }),
  ex('phrases', { kind: 'match', title: 'Face to face', how: 'Tie each sentence to the one that says the contrary.', start: 'Start on the left. Which word can be turned round?', pairs: [
    { left: 'Elle habite en ville.', right: 'Elle vit à la campagne.', why: '*En ville*, but *à la campagne*.' },
    { left: 'Ils ont payé ensemble.', right: 'Chacun a payé sa part.', why: '*Ensemble*, or *séparément*: each paid their share.' },
    { left: 'Vous avez les mêmes goûts.', right: 'Vos goûts sont différents.', why: '*Les mêmes* and *différents*.' },
    { left: 'Il a voté pour.', right: 'Il a voté contre.', why: '*Pour* and *contre* can stand alone at the end.' },
    { left: 'C’est un gros avantage.', right: 'C’est un inconvénient.', why: '*Un avantage*, *un inconvénient*.' },
    { left: 'Le bateau se rapproche.', right: 'Le bateau s’éloigne.', why: '*Se rapprocher*, *s’éloigner*.' },
  ] }),
  text('alors', h('*Alors que, tandis que*'),
    p('Two facts, one sentence: *alors que* stands in the middle and lets them look at each other. After it, a normal verb, in the indicative.'),
    said(
      s('Rose parle tout le temps, **alors que** Paul écoute.', 'Rose talks all the time, whereas Paul listens.'),
      s('Il fait nuit ici, **tandis qu’**à Tokyo le jour se lève.', 'It’s night here, while in Tokyo day is breaking.', 'm')),
    p('*Tandis que* means the same, and is a little more careful. Many people do not say its **s**: *tandi que*.'),
    sub('Say who is who'),
    p('French does not raise its voice on a word, as English does. It adds another one: *moi, toi, lui, elle, nous, vous, eux, elles*.'),
    duets([
      two('**Moi**, je me lève tôt.', 'As for me, I get up early.', '**Lui**, il se couche tard.', 'He goes to bed late.'),
      two('Mes parents, **eux**, adorent ça.', 'My parents love it.', 'Ma sœur, **elle**, déteste ça.', 'My sister hates it.'),
    ])),
  ex('eux', { kind: 'pick', title: 'And what about them?', how: 'Which small word shows who it is about?', cards: [
    { front: 'Paul aime le sel. Rose, ___, préfère le sucre.', options: ['elle', 'lui', 'eux'], ok: 0, why: '*Rose*: *elle*.' },
    { front: 'Je dors bien. ___, il se réveille à trois heures.', options: ['Moi', 'Lui', 'Il'], ok: 1, why: '*Il* cannot stand alone in front: *lui*.' },
    { front: 'Nous partons. Les voisins, ___, restent.', options: ['ils', 'elles', 'eux'], ok: 2, why: '*Les voisins*: *eux*. *Ils* cannot be used there.' },
    { front: 'Tu ris, ___ moi je pleure.', options: ['malgré', 'alors que', 'au lieu de'], ok: 1, why: '*Alors que* and a verb with its subject.' },
    { front: 'Mes sœurs travaillent, ___ que je dors.', options: ['tandis', 'malgré', 'contre'], ok: 0, why: '*Tandis que*.' },
    { front: 'Vous, vous aimez la ville. ___, je préfère la mer.', options: ['Je', 'Me', 'Moi'], ok: 2, why: '*Moi, je…*: *je* alone cannot take the weight.' },
  ] }),
  notes(
    { pic: 'cote-a', fr: 'Contrat de chat', en: 'Two copies, one for each floor', sign: 'Aurore', ask: 'Three words in red. What has Samir written in their place?', lines: [
      au('**Le jour**, le chat est chez moi, et il s’appelle Midi.', '**By day** the cat is at my place, and he’s called Midi.'),
      au('Il mange **moins** : un repas, au lieu de deux.', 'He eats **less**: one meal instead of two.'),
      au('Vous, Samir, vous parlez **peu**, alors que moi, je parle trop.', 'You, Samir, talk **little**, whereas I talk too much.'),
      au('Nous n’avons rien en commun, sauf lui !', 'We have nothing in common, except him!'),
    ] },
    { pic: 'cote-s', fr: 'Lu et approuvé', en: 'The second copy, signed', sign: 'Samir', ask: '*Lu et approuvé*, read and approved: one used to write it by hand at the bottom of every contract.', lines: [
      sa('**La nuit**, il est chez moi, et il s’appelle Minuit.', '**By night** he’s at my place, and he’s called Minuit.'),
      sa('Il court **plus** : il doit retrouver la ligne.', 'He runs **more**: he has to get his figure back.', 'Il court plusse : il doit retrouver la ligne.'),
      sa('Je parle **beaucoup**, au contraire, mais seulement par écrit.', 'On the contrary, I talk **a lot**, but only in writing.'),
      sa('En commun ? Un escalier, un chat, et bientôt un café.', 'In common? A staircase, a cat, and soon a coffee.'),
    ] },
  ),
  text('mais', h('Four kinds of but'),
    p('*Mais* always works. The others are more exact, and each has its job.'),
    grid(['', 'What it does', 'For example'], '.95fr 1.1fr 1.55fr',
      [['**au contraire**', 'on the contrary'], 'It throws out what has just been said.', '*Je ne suis pas fâché. Au contraire, je suis ravi !*'],
      [['**par contre**', 'on the other hand'], 'It adds the other side. Everyday.', '*Il danse mal. Par contre, il cuisine bien.*'],
      [['**en revanche**', 'on the other hand'], 'The same, in a careful voice.', '*La chambre est petite. En revanche, elle est claire.*'],
      [['**pourtant**', 'and yet'], 'It is surprised.', '*Il est tard. Pourtant, je n’ai pas sommeil.*']),
    p('So, after *la chambre est petite*, *au contraire* would mean that it is not small at all. When both sides are true, take *par contre* or *en revanche*.'),
    nb('*Par contre* was long forbidden by teachers. Today everybody says it, and good writers write it.')),
  ex('mais', { kind: 'choose', title: 'On the contrary?', how: 'Which one fits?', items: [
    { q: 'Vous n’êtes pas en retard. ___, vous êtes la première !', fr: true, options: [
      { text: 'Au contraire', ok: true, why: 'Late? Not at all, quite the opposite.' }, { text: 'Par contre', why: 'It would add another side. Here the idea is thrown out.' }, { text: 'Pourtant', why: 'Nothing is surprising here.' }] },
    { q: 'L’hôtel est cher. ___, le petit déjeuner est excellent.', fr: true, options: [
      { text: 'Au contraire', why: 'The hotel **is** expensive: both things are true.' }, { text: 'En revanche', ok: true, why: 'A bad side, then a good one.' }, { text: 'Malgré', why: '*Malgré* needs a noun just after it: *malgré le prix*.' }] },
    { q: 'Il a dormi dix heures. ___, il est encore fatigué.', fr: true, options: [
      { text: 'Au contraire', why: 'It does not deny that he slept.' }, { text: 'Au lieu de', why: 'It needs a verb or a noun after it.' }, { text: 'Pourtant', ok: true, why: 'After ten hours, one is surprised.' }] },
    { q: 'Je ne comprends rien aux chiffres. ___, j’adore les mots.', fr: true, options: [
      { text: 'Par contre', ok: true, why: 'Two different things, and both are true.' }, { text: 'Pourtant', why: 'There is nothing surprising in it.' }, { text: 'Au contraire', why: 'It would deny the first sentence.' }] },
  ] }),
  poster('contre', { pic: 'contre', big: ['au **contraire**', 'par **contre**'], top: s('Timide ? Au contraire !', 'Shy? Quite the opposite!'), low: s('Il danse mal. Par contre, il cuisine bien.', 'He’s a bad dancer. But he’s a good cook.', 'm'), more: [
    'It answers, and says no to what was said. It can stand alone, with an exclamation mark.',
    'It adds the other side of the same thing. It never stands alone: we are waiting for what comes next.',
  ] }),
  ex('suite', { kind: 'choose', title: 'And then?', how: 'How does the sentence go on?', items: [
    { q: 'Le film n’est pas triste. Au contraire, ___', fr: true, options: [
      { text: 'il dure trois heures.', why: 'That is another subject. *Au contraire* turns *triste* round.' }, { text: 'on rit du début à la fin.', ok: true, why: 'Sad? Quite the opposite.' }, { text: 'il est très triste.', why: 'You would be denying yourself.' }] },
    { q: 'Son appartement est minuscule. Par contre, ___', fr: true, options: [
      { text: 'il a une vue superbe.', ok: true, why: 'A bad side, then a good side.' }, { text: 'il est tout petit.', why: 'That says the same thing twice.' }, { text: 'il est immense.', why: 'It cannot be both.' }] },
    { q: 'Tout le monde est parti, sauf ___', fr: true, options: [
      { text: 'que Lin.', why: 'No *que*: *sauf* and the name.' }, { text: 'personne.', why: 'Then nobody would have stayed: *tout le monde est parti*.' }, { text: 'Lin.', ok: true, why: '*Sauf*: everybody but her.' }] },
    { q: 'Au lieu de se plaindre, ___', fr: true, options: [
      { text: 'il ferait mieux d’agir.', ok: true, why: 'One thing in the place of another.' }, { text: 'il se plaint.', why: 'Instead of complaining, he does something **else**.' }, { text: 'de travailler.', why: 'The sentence needs a verb with its subject.' }] },
  ] }),
  text('malgre', h('What follows the word?'),
    p('The meaning is close, the grammar is not.'),
    grid(['', 'Then', 'For example'], '1.4fr 1fr 1.3fr',
      [['**malgré**', 'in spite of'], 'a noun', '*malgré le bruit*'],
      [['**contrairement à**', 'unlike'], 'a noun', '*contrairement à son frère*'],
      [['**sauf**', 'except'], 'a noun', '*tous les jours, sauf le lundi*'],
      [['**au lieu de**', 'instead of'], 'a noun, an infinitive', '*au lieu de dormir*'],
      [['**bien que**', 'although'], 'a verb in the subjunctive', '*bien qu’il soit malade*'],
      [['**même si**', 'even if'], 'a verb in the indicative', '*même s’il est malade*']),
    p('*Bien que* is careful French. In everyday talk: *même si*, or two sentences, *Il est malade. Il est venu quand même.*'),
    nb('*Quand même*, at the end, is the most French of all: all the same, in spite of everything.')),
  ex('carte', { kind: 'fill', title: 'Between two cities', how: 'Rose has moved. Put the words back in her letter.', items: [
    { text: ['Ici, tout va vite, [alors que] chez nous on avait le temps.', '[Contrairement à] notre village, la ville ne dort jamais.', 'On trouve de tout, [sauf] du silence !'],
      en: ['Here everything goes fast, whereas at home we had time.', 'Unlike our village, the city never sleeps.', 'You can find everything, except silence!'], extra: ['Bien que'] },
    { text: ['[Au lieu de] prendre le métro, je traverse le parc à pied.', 'Les loyers sont chers. [En revanche], les musées sont gratuits le dimanche.', 'Je suis heureuse ici, [malgré] le bruit.'],
      en: ['Instead of taking the metro, I walk across the park.', 'Rents are high. On the other hand, museums are free on Sundays.', 'I am happy here, in spite of the noise.'], extra: ['Au contraire'] },
  ] }),
  text('portrait', h('Two people, in six lines'),
    p('You want to compare two friends, two cities, two jobs? Here is a plan that always works.'),
    said(
      s('**Les deux** ont trente ans et vivent à Lyon.', 'Both are thirty and live in Lyon.'),
      s('**L’une** est avocate, **l’autre** est musicienne.', 'One is a lawyer, the other a musician.'),
      s('Awa range tout, **alors que** Rose perd tout.', 'Awa tidies everything away, whereas Rose loses everything.'),
      s('**D’un côté**, le calme ; **de l’autre**, la fête.', 'On one side, peace and quiet; on the other, a party.'),
      s('**Autant** Awa est prudente, **autant** Rose est téméraire.', 'Awa is as careful as Rose is reckless.'),
      s('**Pourtant**, elles sont inséparables.', 'And yet they are inseparable.')),
    p('First what is alike, then what is not, and at the end a surprise.'),
    nb('*Autant… autant…* is for writing. It always makes an impression: use it once.')),
  game('balance', 'La balançoire', 'Two halves of a sentence sit on the seesaw. Which word holds them in balance?', 8, {
    rounds: [
      swing('Rose adore danser,', 'Paul déteste ça.', 'Rose loves dancing, whereas Paul hates it.', 'Two facts, face to face: *alors que*, and a verb.', ['malgré', '*Malgré* needs a noun: *malgré Paul*.'], 'alors que', ['au lieu de', '*Au lieu de* needs an infinitive.']),
      swing('Il sort', 'la pluie.', 'He goes out in spite of the rain.', '*Malgré* and a noun.', 'malgré', ['alors que', 'There is no verb after it.'], ['bien que', 'There is no verb after it.']),
      swing('Il regarde le plafond', 'travailler.', 'He looks at the ceiling instead of working.', '*Au lieu de* and an infinitive.', ['bien que', '*Bien que* needs a subject and a verb in the subjunctive.'], ['sauf', 'He does one thing in the place of another.'], 'au lieu de'),
      swing('Tout le monde dort,', 'le chat.', 'Everybody is asleep except the cat.', '*Sauf*: all but one.', ['tandis que', 'There is no verb after it.'], 'sauf', ['malgré', 'The cat keeps nobody awake here: it is left out.']),
      swing('Lin est très calme,', 'son frère.', 'Lin is very calm, unlike her brother.', '*Contrairement à* and a noun.', 'contrairement à', ['bien que', 'There is no verb after it.'], ['alors que', 'There is no verb after it: *alors que son frère est nerveux*.']),
      swing('Hugo est venu', 'il soit malade.', 'Hugo came although he is ill.', '*Soit* is a subjunctive: *bien que* asks for it.', ['alors qu’', 'It would need *il est malade*, in the indicative.'], ['malgré', '*Malgré* needs a noun: *malgré sa maladie*.'], 'bien qu’'),
      swing('Elle n’est pas fâchée.', 'elle rit !', 'She isn’t angry. On the contrary, she’s laughing!', 'Angry? Not at all: *au contraire*.', ['En revanche,', 'It would add another side. Here the idea of anger is thrown out.'], 'Au contraire,', ['Malgré', '*Malgré* needs a noun.']),
      swing('Je nage très mal.', 'je cours vite.', 'I’m a very bad swimmer. On the other hand, I run fast.', 'Both are true: a bad side, a good side.', 'En revanche,', ['Au contraire,', 'It would mean that you swim well.'], ['Sauf', '*Sauf* takes one thing out of a whole.']),
    ],
  }),
  ex('soeurs', { kind: 'spot', title: 'Two sisters', how: 'Five words do not do their job. Touch them.', mistakes: 5, miss: 'This word is right. Look at the words that join, and at what comes after them.', text: [
    'Mes deux sœurs se ressemblent, [alors que=>malgré|A noun follows, *leur âge*: *malgré*.] leur âge : on les prend (pour|*Prendre quelqu’un **pour** quelqu’un*: right.) des jumelles.',
    'Mais l’une parle sans arrêt, [malgré=>alors que|A verb follows, *l’autre se tait*: *alors que*.] l’autre se tait.',
    'Léa habite [à la=>en|*En ville*, but *à la campagne*.] ville ; Zoé, (elle|*Zoé, elle*: right.), vit à la campagne.',
    'Léa n’est pas triste d’être loin. [En revanche=>Au contraire|She is not sad, quite the opposite.], elle est ravie !',
    'Elles s’appellent tous les jours, [malgré=>sauf|All the days but one: *sauf*.] le dimanche. Le dimanche, elles se voient.',
  ] }),
  fin,
);
