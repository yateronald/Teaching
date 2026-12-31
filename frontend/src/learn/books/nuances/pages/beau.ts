// 3. Beau, joli, laid: pink.
import { chapter, duel, end, ex, game, l, pairs, pic, plate, pr, repaint, rp, s, said, scale, scene, sh, side, text } from './make';

export default chapter('beau',
  plate('Toulouse se réveille, toute rose. Basile dit : « C’est beau. » Et c’est tout.', 'Toulouse wakes up, pink all over. Basile says: “It’s beautiful.” And that is all.'),
  scene('scene', {
    fr: 'Sur le pont', en: 'Mei takes photographs for a travel guide. Basile carries the bag.', art: 'pont',
    lines: [
      l('mei', 'Regarde ces toits roses !', 'Look at these pink roofs!', 'joy'),
      l('basile', 'C’est beau.', 'It’s beautiful.', 'smile'),
      l('mei', 'Et mon chapeau ?', 'And my hat?', 'smile'),
      l('basile', 'Beau aussi.', 'Beautiful too.', 'calm'),
      l('mei', 'Non ! Mon chapeau est joli. La vue, elle, est splendide !', 'No! My hat is pretty. The view is splendid!', 'talk'),
      l('basile', 'Splendide… C’est un beau mot.', 'Splendid… That’s a beautiful word.', 'think'),
    ],
  }),
  scale('vue', { grey: 'C’est beau.', fr: 'Devant la vue', en: 'A place, a thing, the weather: from pretty to princely.' }, [
    sh('joli', 'pretty', 2, 'c', 'Pleasant at first sight, and often small.', 'Quel **joli** petit village !', 'What a pretty little village!', 'f'),
    sh('charmant', 'charming', 3, 'c', 'Pretty, and with something more: old, quiet, a little crooked.', 'On a trouvé une auberge **charmante**.', 'We found a charming inn.', 'f2'),
    sh('superbe', 'superb', 5, 'c', 'Beautiful, and it impresses you. No *très* in front of it.', 'Vous avez une vue **superbe** !', 'You have a superb view!', 'm'),
    sh('magnifique', 'magnificent', 5, 'c', 'The true twin of *superbe*: take the one you like.', 'Ces montagnes sont **magnifiques**.', 'These mountains are magnificent.', 'm2'),
    sh('splendide', 'splendid', 6, 'c', 'Beautiful and full of light: a view, a jewel, a summer’s day.', 'Il fait un temps **splendide** !', 'The weather is glorious!', 'f'),
    sh('somptueux', 'sumptuous', 7, 's', 'Beautiful, and it cost a fortune: a palace, a gown, a feast.', 'La salle de bal est **somptueuse**.', 'The ballroom is sumptuous.', 'm2'),
  ]),
  ex('vue', {
    kind: 'pick', title: 'Une légende pour chaque photo', how: 'Mei writes the captions for her guide. Choose the word that fits.', cards: [
      { front: 'Du marbre, de l’or, trente lustres : le salon de l’ambassade est ___.', hint: 'Marble, gold and thirty chandeliers.', options: ['somptueux', 'joli', 'charmant'], ok: 0, why: 'One sees what it cost: *somptueux*.' },
      { front: 'Une petite maison aux volets bleus, un peu de travers, mais ___.', hint: 'Small, crooked, and one loves it.', options: ['somptueuse', 'charmante', 'splendide'], ok: 1, why: 'Its faults are part of it: that is charm.' },
      { front: 'Pas un nuage, la mer brille : quel temps ___ !', hint: 'Not a cloud, and the sea is shining.', options: ['joli', 'somptueux', 'splendide'], ok: 2, why: 'Of the weather, the usual strong word is *splendide*: it is full of light.' },
      { front: 'Au marché, on trouve de ___ bracelets en perles de verre.', hint: 'Little bracelets made of glass beads.', options: ['jolis', 'somptueux', 'splendides'], ok: 0, why: 'Small, light and cheap: *joli* is enough.' },
      { front: '« Superbe » a un vrai jumeau. C’est ___.', hint: 'Which word has exactly the same strength?', options: ['charmant', 'magnifique', 'joli'], ok: 1, why: 'Between *superbe* and *magnifique* there is no real difference.' },
    ],
  }),
  duel('duel', {
    fr: 'Joli ou beau ?', en: 'One pleases the eye. The other goes further in.',
    sides: [
      side('d-joli', 'joli', 'pretty', 2, 'It is **light**: it pleases, one smiles, and one walks on.', 'C’est une **jolie** chanson, toute simple.', 'It’s a pretty song, very simple.', 'f'),
      side('d-beau', 'beau', 'beautiful', 6, 'It is **deep**: it moves you, and you stay there without a word.', 'Cette musique est si **belle** que j’ai pleuré.', 'This music is so beautiful that I cried.', 'f2'),
    ],
    note: 'Before a vowel or a silent *h*, *beau* becomes *bel*: *un bel arbre, un bel homme*. In the plural, *de beaux arbres*.',
  }),
  ex('duel', {
    kind: 'type', title: 'Beau, bel ou belle ?', how: 'Write the right form of the word in brackets.', items: [
      { q: 'Quel ___ arbre !', verb: 'beau', answers: ['bel'], why: '*Arbre* is masculine and begins with a vowel: *bel*.' },
      { q: 'Toulouse est une ___ ville.', verb: 'beau', answers: ['belle'], why: '*Une ville*: feminine, *belle*.' },
      { q: 'Tu as de ___ yeux, tu sais.', verb: 'beau', answers: ['beaux'], why: 'Masculine plural, even before a vowel: *beaux*.' },
      { q: 'Il fait ___ aujourd’hui.', verb: 'beau', answers: ['beau'], why: 'For the weather, *il fait beau* never changes.' },
      { q: 'Vos photos sont vraiment ___.', verb: 'beau', answers: ['belles'], why: '*Une photo*, *des photos*: feminine plural.' },
    ],
  }),
  text('place', pic('b-place'), { k: 'head', text: 'Avant ou après le nom ?' },
    { k: 'p', text: 'The two short words, *beau* and *joli*, stand before the noun: *une jolie place*. The long ones stand after it: *une place élégante*.' },
    { k: 'p', text: '*Superbe*, *magnifique*, *splendide* and *charmant* can do both. In front, there is more feeling in the voice.' },
    said(s('On a vu une place superbe.', 'We saw a superb square.', 'm'), s('Quelle superbe place !', 'What a superb square!', 'f2'))),
  ex('place', {
    kind: 'order', title: 'Le carnet de Mei', how: 'Put the words back in order. Think of the place of each adjective.', items: [
      { words: ['Il y a', 'une', 'jolie', 'place', 'derrière l’église.'], en: 'There is a pretty square behind the church.', why: '*Jolie* is short: it stands before *place*.' },
      { words: ['J’ai dormi', 'dans', 'un hôtel', 'très', 'élégant.'], en: 'I slept in a very elegant hotel.', why: '*Élégant* stands after the noun, and *très* just before it.' },
      { words: ['C’est', 'un', 'bel', 'endroit', 'tranquille.'], en: 'It’s a beautiful, quiet place.', why: '*Bel* before the noun, *tranquille* after it: one on each side.' },
    ],
  }),
  scale('verbes', { grey: 'Je le rends plus beau.', fr: 'Rendre beau', en: 'Four verbs to make something more beautiful.' }, [
    sh('décorer', 'to decorate', 2, 'c', 'To add things: to a room, a cake, a tree.', 'On **décore** la salle pour sa fête.', 'We’re decorating the room for her party.', 'f2'),
    sh('rénover', 'to renovate', 3, 'c', 'To make something old like new: a house, a station.', 'Ils ont **rénové** la gare.', 'They have renovated the station.', 'm'),
    sh('embellir', 'to make more beautiful', 5, 'c', 'Also to tell a story better than it really was.', 'Ces fleurs **embellissent** le balcon.', 'These flowers brighten up the balcony.', 'f'),
    sh('mettre en valeur', 'to bring out', 6, 'c', 'To show the best side of a colour, a dish, a person.', 'Ce bleu **met** tes yeux **en valeur**.', 'This blue brings out your eyes.', 'm2'),
  ], pic('b-fete')),
  pairs('accords', 'Beau… mais avec ce nom ?', 'The noun chooses. Learn the two words together.', [
    pr('un beau soleil', 'un soleil **radieux**', 'radiant sunshine', 'radieux', 'radiant', 'f', 3),
    pr('une belle voix', 'une voix **envoûtante**', 'a spellbinding voice', 'envoûtant', 'spellbinding', 'm2', 4),
    pr('un beau geste', 'un geste **généreux**', 'a generous gesture', 'généreux', 'generous', 'f2', 4),
    pr('une belle carrière', 'une carrière **brillante**', 'a brilliant career', 'brillant', 'brilliant', 'm', 5),
    pr('un beau visage', 'un visage **lumineux**', 'a radiant face', 'lumineux', 'full of light', 'f', 6),
  ]),
  scale('gens', { grey: 'Il est beau. Elle est belle.', fr: 'Quelqu’un de beau', en: 'Five compliments. Take care: they are not for the same people.' }, [
    sh('mignon', 'cute, sweet', 2, 'c', 'Small and sweet: a child, a kitten, a present.', 'Il est trop **mignon**, ton petit frère !', 'Your little brother is so cute!', 'f2'),
    sh('élégant', 'elegant', 3, 'c', 'Well dressed, well said: the face has nothing to do with it.', 'Monsieur Diallo est toujours **élégant**.', 'Monsieur Diallo is always elegant.', 'f'),
    sh('séduisant', 'attractive', 4, 'c', 'It draws you in: a person, but also an idea or a price.', 'Ton idée est très **séduisante**.', 'Your idea is very attractive.', 'm'),
    sh('ravissant', 'lovely, ravishing', 6, 's', 'For a woman, a child, a dress. Very polite, a little old-fashioned.', 'Vous êtes **ravissante** ce soir.', 'You look lovely this evening.', 'm2'),
    sh('canon', 'gorgeous', 7, 'f', 'Between friends only. It never changes: *elle est canon*.', 'Il est **canon**, ton cousin !', 'Your cousin is gorgeous!', 'f2'),
  ], pic('b-gens')),
  ex('gens', {
    kind: 'match', wide: true, title: 'À chacun son compliment', how: 'Tie each person to the compliment that suits.', start: 'Touch a person on the left first.', pairs: [
      { left: 'un bébé, avec un bonnet à oreilles', right: 'Qu’il est mignon !', why: 'Small and sweet: *mignon*.' },
      { left: 'une dame, à une soirée de gala', right: 'Vous êtes ravissante.', why: 'A formal evening, and *vous*: *ravissante*.' },
      { left: 'un vieux monsieur en costume clair', right: 'Quelle élégance !', why: 'It is about the clothes and the manner, not the face.' },
      { left: 'un acteur, vu par deux copines', right: 'Il est canon !', why: 'Between friends, and strong: *canon*.' },
    ],
  }),
  ex('accords', {
    kind: 'fill', title: 'Une page du guide', how: 'Put each word back beside its noun.', items: [
      { text: ['Sous un soleil [radieux], la place se remplit. Une chanteuse à la voix [envoûtante] s’arrête près de la fontaine. Après une carrière [brillante] à l’Opéra, elle chante ici, pour rien. Quel geste [généreux] !'],
        en: ['Radiant sunshine: *un soleil radieux*.', 'A spellbinding voice: *une voix envoûtante*.', 'A brilliant career: *une carrière brillante*.', 'A generous gesture: *un geste généreux*.'], extra: ['mignonne'] },
    ],
  }),
  scale('laid', { grey: 'Ce n’est pas beau.', fr: 'Pas beau du tout', en: 'From a dull street to a monster.' }, [
    sh('quelconque', 'ordinary, nondescript', 2, 'c', 'Nothing to say about it, good or bad.', 'C’est une rue **quelconque**, sans arbres.', 'It’s a nondescript street, without trees.', 'm'),
    sh('moche', 'ugly', 4, 'f', 'The word of every day. Of an action, it means “mean”.', 'Elle est **moche**, cette lampe !', 'This lamp is ugly!', 'f2'),
    sh('laid', 'ugly', 5, 'c', 'The plain word, more often written than said. It hits hard.', 'Le bâtiment est **laid**, mais solide.', 'The building is ugly, but solid.', 'm2'),
    sh('affreux', 'hideous, awful', 6, 'c', 'So ugly that one looks away. Also of weather, or of a day.', 'Ce papier peint est **affreux** !', 'This wallpaper is hideous!', 'f'),
    sh('hideux', 'hideous, monstrous', 7, 's', 'It frightens. For the monsters of tales and films.', 'Un monstre **hideux** sortit du lac.', 'A hideous monster came out of the lake.', 'm'),
  ], pic('b-monstre')),
  ex('laid', {
    kind: 'sort', fr: true, en: true, title: 'Qui parle comme ça ?', how: 'Two friends, or the pages of a book? Listen to the finish of the words.', trays: ['Two friends', 'A book'], cards: [
      { front: 'Il est trop moche, ce pull !', back: 'moche : familier', tray: 0, why: '*Moche* is a word of conversation.' },
      { front: 'Un dragon hideux gardait la grotte.', back: 'hideux : soutenu', tray: 1, why: '*Hideux* lives in tales.' },
      { front: 'Une ravissante chapelle du douzième siècle domine le village.', back: 'ravissant : soutenu', tray: 1, why: 'One reads *ravissante*, before its noun, in a travel guide.' },
      { front: 'T’as vu le serveur ? Il est canon !', back: 'canon : familier', tray: 0, why: '*Canon* and *t’as vu* are for friends.' },
      { front: 'Le palais, somptueux, brillait de mille lumières.', back: 'somptueux : soutenu', tray: 1, why: '*Somptueux* is a glossy word: one writes it.' },
      { front: 'C’est moche, ce qu’il t’a fait.', back: 'c’est moche : c’est méchant', tray: 0, why: 'Of an action, *moche* means “mean”. Still between friends.' },
    ],
  }),
  game('rue', 'La rue à peindre', 'The street is waiting for its colours. Find the right word for each thing, and it is painted.', 6, {
    rounds: [
      { id: 'auberge', ask: 'The inn is small, old and a little crooked. One would like to stay there for ever.', options: [['charmante', 'charming'], ['somptueuse', 'sumptuous'], ['quelconque', 'nondescript']], ...s('On a trouvé une auberge **charmante**.', 'We found a charming inn.', 'f2'), why: 'Small, old, crooked: charm likes faults.' },
      { id: 'chat', ask: 'A kitten sleeps on the window sill, in a flower pot.', options: [['mignon', 'cute'], ['élégant', 'elegant'], ['somptueux', 'sumptuous']], ...s('Qu’il est mignon !', 'How cute he is!', 'f'), why: 'Small and sweet: *mignon*.' },
      { id: 'tour', ask: 'The office block: grey, square, and nobody looks at it twice. It is not even ugly.', options: [['quelconque', 'nondescript'], ['hideux', 'hideous'], ['ravissant', 'lovely']], ...s('Le bâtiment est **quelconque**.', 'The building is nondescript.', 'm2'), why: 'Nothing to say about it: *quelconque*.' },
      { id: 'palais', ask: 'The theatre: marble columns, golden statues, red carpets. It cost a fortune.', options: [['somptueux', 'sumptuous'], ['mignon', 'cute'], ['moche', 'ugly']], ...s('Le théâtre est **somptueux**.', 'The theatre is sumptuous.', 'm2'), why: 'One sees the money: *somptueux*.' },
      { id: 'lampe', ask: 'The street lamp is shaped like a flamingo. Inès shows it to a friend, and laughs.', options: [['moche', 'ugly'], ['laide', 'ugly'], ['radieuse', 'radiant']], ...s('Elle est **moche**, cette lampe !', 'This lamp is ugly!', 'f2'), why: 'Between friends, one says *moche*. *Laid* is for books.' },
      { id: 'ciel', ask: 'And above it all, not a cloud, and light everywhere.', options: [['splendide', 'glorious'], ['mignon', 'cute'], ['élégant', 'elegant']], ...s('Il fait un temps **splendide** !', 'The weather is glorious!', 'f'), why: 'Of the weather, full of light: *splendide*.' },
    ],
  }),
  repaint('guide', {
    fr: 'Basile écrit le guide', en: 'Mei is on the telephone, and Basile has finished her page. Repaint it before it is printed.', who: 'basile',
    text: [
      rp('Près du fleuve, une [belle petite maison|charmante petite maison|: *charmante*, like *belle*, can stand before the noun.] vend des glaces.', 'By the river, a charming little house sells ice cream.', 'm'),
      rp('Le soir, la vue est [très belle|superbe|: one strong word instead of two pale ones.] et le ciel, [beau|splendide|is for all that is full of light.].', 'In the evening the view is superb, and the sky splendid.', 'm'),
      rp('Seule la gare est [pas belle|quelconque|: neither ugly nor beautiful, and nobody is hurt.].', 'Only the station is nondescript.', 'm'),
    ],
  }),
  end,
);
