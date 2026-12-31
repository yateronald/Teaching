// 9. Vrai et faux: false contraries, and words that are their own contrary.
import { au, chapter, duets, duo, ex, fin, game, grid, h, nb, notes, open, p, pair, poster, s, sa, sub, text, two, words } from './make';

/** What the mirror shows: a word, what it pretends is the contrary, and what it really is. */
const glass = (word: string, en: string, other: string, otherEn: string, truth: boolean, why: string) => ({ word, en, other, otherEn, ok: truth ? 0 : 1, why, options: ['Il dit vrai.', 'Il ment.'], say: two(word, '', other, '') });

/** *Plus*, when its s is heard: the voice must be told. */
const more = (a: string, aEn: string, b: string, bEn: string) => { const t = two(a, aEn, b, bEn); return { ...t, a: { ...t.a, say: t.a.fr.replace('**plus**', 'plusse') } }; };

export const vrai = chapter('vrai',
  open('Regarde bien : l’eau du lac ne dit pas la vérité.', 'Look closely: the water of the lake does not tell the truth.', [
    'Words that look negative and are not: *malin, indemne*',
    'Words with two contrary meanings: *louer, hôte, plus*',
    'Two false friends that matter: *inhabité, inflammable*',
  ]),
  words(['Vrai', 'ou faux'], [
    pair('vrai', 'true', 'faux', 'false', '*C’est vrai !*, *c’est faux !* A forged banknote: *un faux billet*.', ['vraie', 'fausse']),
    pair('la vérité', 'the truth', 'le mensonge', 'the lie', '*Dire la vérité*, but *mentir*: *il ment comme il respire*.'),
    pair('avoir raison', 'to be right', 'avoir tort', 'to be wrong', 'With *avoir*: *tu as raison*, *j’ai tort*. No *être* here.'),
    pair('sincère', 'sincere', 'hypocrite', 'two-faced', 'An *hypocrite* smiles at you, and says the contrary behind your back.'),
    pair('croire', 'to believe', 'douter', 'to doubt', '*Je le crois*, but *j’**en** doute*: *douter de* quelque chose.'),
    pair('avouer', 'to admit', 'nier', 'to deny', '*Il a tout avoué*: the question is closed. *Il nie tout*: it is not.'),
    pair('montrer', 'to show', 'cacher', 'to hide', 'The children’s game is *cache-cache*, hide-and-seek.'),
    pair('un ami', 'a friend', 'un ennemi', 'an enemy', '*Une amie, une ennemie*. *Mon meilleur ami, mon pire ennemi*.'),
    pair('le bonheur', 'happiness', 'le malheur', 'misfortune', 'Both come from the old word *heur*, luck. They have an *h* that nobody hears.'),
    pair('habité', 'lived in', 'inhabité', 'not lived in', 'Look out: English *inhabited* means *habité*. The next pages are about this.', ['habitée', 'inhabitée']),
    pair('naturel', 'natural', 'artificiel', 'artificial', 'For flowers, light, a colour. For a person: *naturel* and *poseur*.', ['naturelle', 'artificielle']),
    pair('un original', 'an original', 'une copie', 'a copy', '*Une copie* is also the sheet of paper that a pupil hands in.'),
  ]),
  duo('duo', { fr: 'Un seul mot, deux faces', en: 'The same word on both sides, and two contrary meanings! Touch a side.', items: [
    { pic: 'louer', ...two('Elle **loue** une maison à Paul.', 'She lets a house to Paul.', 'Paul **loue** une maison.', 'Paul rents a house.') },
    { pic: 'apprendre', ...two('Elle **apprend** à lire aux enfants.', 'She teaches children to read.', 'Il **apprend** à lire.', 'He is learning to read.') },
    { pic: 'hote', ...two('L’**hôte** ouvre la porte.', 'The host opens the door.', 'L’**hôte** apporte des fleurs.', 'The guest brings flowers.') },
    { pic: 'personne', ...two('une **personne**', 'one person', '**personne**', 'nobody') },
    { pic: 'plus', ...more('J’en veux **plus** !', 'I want more!', 'Je n’en veux **plus**.', 'I don’t want any more.') },
    { pic: 'terrible', ...two('C’est **terrible** !', 'It’s fantastic!', 'C’est **pas terrible**.', 'It’s not much good.') },
  ] }),
  ex('phrases', { kind: 'match', title: 'Say just the contrary', how: 'Tie each sentence to the one that says the contrary.', start: 'Start on the left. Who tells the truth?', pairs: [
    { left: 'Il dit la vérité.', right: 'Il ment.', why: '*Dire la vérité* has a one-word contrary: *mentir*.' },
    { left: 'Tu as raison.', right: 'Tu as tort.', why: 'To be right, to be wrong: with *avoir*.' },
    { left: 'Elle a tout avoué.', right: 'Elle a tout nié.', why: '*Avouer* and *nier*.' },
    { left: 'Je le crois.', right: 'J’en doute.', why: '*Croire quelque chose*, *douter **de** quelque chose*.' },
    { left: 'Il montre ses notes.', right: 'Il les cache.', why: '*Montrer* and *cacher*. They were probably bad.' },
    { left: 'C’est un original.', right: 'C’est une copie.', why: 'For a painting, it makes some difference to the price.' },
  ] }),
  text('in', h('*In-* that says no, or does not'),
    p('*Inhabité* is the most famous trap. English took the verb *inhabit*; French kept *habiter*. The four words cross over:'),
    grid(['', 'In English', 'So'], '1fr 1.05fr 1.2fr',
      ['**habité**', 'inhabited', 'people live there'],
      ['**inhabité**', 'uninhabited', 'nobody lives there'],
      ['**habitable**', 'habitable', 'one can live there'],
      ['**inhabitable**', 'uninhabitable', 'nobody could']),
    sub('This one can save your life'),
    p('*Inflammable* means that it **does** catch fire, in French as in English: the word comes from *enflammer*. The contrary has the prefix twice: *ininflammable*.'),
    sub('And here *in-* is no prefix'),
    p('*Important, intéressant, inviter, imiter, intelligent*: take the first letters away and nothing is left. They say no to nothing.'),
    nb('*Indifférent* is not the contrary of *différent*. It is said of somebody who does not care.')),
  ex('ile', { kind: 'pick', title: 'Would you live there?', how: 'Read the French, not the English.', cards: [
    { front: 'une île inhabitée', options: ['People live there.', 'Nobody lives there.', 'Nobody could live there.'], ok: 1, why: '*Habitée* is lived in; *in-* says no.' },
    { front: 'une planète habitée', options: ['People live there.', 'Nobody lives there.', 'One could live there.'], ok: 0, why: '*Habitée*: English says *inhabited*.' },
    { front: 'un produit inflammable', options: ['It cannot burn.', 'It puts out fires.', 'It burns easily.'], ok: 2, why: 'From *enflammer*: keep it far from the fire.' },
    { front: 'une maison inhabitable', options: ['Nobody could live there.', 'It is easy to live there.', 'It is to let.'], ok: 0, why: '*Habitable*, one can live there; *inhabitable*, one cannot.' },
    { front: 'Cela m’est indifférent.', options: ['I find it different.', 'It is all the same to me.', 'I hate it.'], ok: 1, why: '*Indifférent*: it does not touch me at all.' },
    { front: 'un tissu ininflammable', options: ['It burns twice as fast.', 'It is very light.', 'It does not catch fire.'], ok: 2, why: '*In-* in front of *inflammable*: here is the real contrary.' },
  ] }),
  notes(
    { pic: 'vrai-a', fr: 'Avez-vous vu Midi ?', en: 'A notice, in the hall of number 12', sign: 'Aurore', ask: 'Three words in red: their contraries are on the other page. And something else, which you knew already.', lines: [
      au('Je cherche mon chat. Il s’appelle **Midi**, et il est tout **blanc**.', 'I’m looking for my cat. He’s called **Midi** (Noon), and he’s **white** all over.'),
      au('Tous les soirs, il disparaît.', 'Every evening he disappears.'),
      au('Et il grossit, alors qu’il mange très peu.', 'And he’s getting fat, though he eats very little.'),
      au('Personne ne me croit, mais c’est **vrai** !', 'Nobody believes me, but it’s **true**!'),
    ] },
    { pic: 'vrai-s', fr: 'J’ai vu Minuit', en: 'Written underneath, that night', sign: 'Samir', ask: 'One cat, two names, two homes, and four meals a day.', lines: [
      sa('Moi aussi, j’ai un chat : **Minuit**. Il est tout **noir**, et il disparaît le matin.', 'I have a cat too: **Minuit** (Midnight). He’s **black** all over, and he disappears in the morning.'),
      sa('Tout noir ? C’est **faux** ! Ce soir, sous la lampe, j’ai vu son autre côté.', 'Black all over? That’s **false**! Tonight, under the lamp, I saw his other side.'),
      sa('Madame, nous avons le même chat.', 'Madam, we have the same cat.'),
      sa('Et je crois qu’il le sait depuis longtemps.', 'And I think he’s known for a long time.'),
    ] },
  ),
  text('double', h('Words that are their own contrary'),
    p('Some words can be read from both ends. The meaning comes from what is around them.'),
    duets([
      two('L’agence **loue** des vélos aux touristes.', 'The agency hires out bikes to tourists.', 'Les touristes **louent** des vélos.', 'The tourists hire bikes.'),
      two('Il nous **apprend** le tango.', 'He’s teaching us the tango.', 'Nous **apprenons** le tango.', 'We’re learning the tango.'),
      two('On l’a **remercié** pour son aide.', 'He was thanked for his help.', 'L’usine l’a **remercié**.', 'The factory has let him go.'),
    ]),
    p('With *louer* and *apprendre*, look for a person after *à*: *louer **à** quelqu’un*, usually to let; *apprendre quelque chose **à** quelqu’un*, to teach.'),
    p('*Un hôte* receives, or is received. In the feminine, the doubt is gone: *une hôtesse* receives, *une hôte* is a guest.'),
    nb('*Remercier un employé* is to dismiss him: very polite, and very sad.')),
  ex('double', { kind: 'choose', title: 'Which of the two?', how: 'Which way round should one read it?', items: [
    { q: '« Mon père m’a appris à nager. »', options: [
      { text: 'My father learned to swim.', why: '*M’* means *à moi*: I am the one who learned.' }, { text: 'My father taught me to swim.', ok: true, why: '*Apprendre **à** quelqu’un*: to teach.' }, { text: 'I taught my father to swim.', why: 'The father does it, *mon père a appris*.' }] },
    { q: '« Nous louons notre appartement à un étudiant. »', options: [
      { text: 'The flat is ours, he pays the rent.', ok: true, why: '*Louer **à** quelqu’un*: to let.' }, { text: 'The flat is his, we pay the rent.', why: '*Notre appartement*: it is ours.' }, { text: 'We share a flat with a student.', why: 'Sharing is *partager*.' }] },
    { q: '« Le directeur a été remercié ce matin. »', options: [
      { text: 'He said thank you to everybody.', why: '*A été remercié*: it was done **to** him.' }, { text: 'He was given a present.', why: 'Nothing is said about a present.' }, { text: 'He has lost his job.', ok: true, why: 'At work, *remercier quelqu’un* is often to dismiss him.' }] },
    { q: '« Les hôtes sont arrivés avec du vin. »', options: [
      { text: 'The guests have come.', ok: true, why: 'They arrive, and with a bottle: here they are the guests.' }, { text: 'The owners are waiting at the door.', why: 'The one who receives does not arrive.' }, { text: 'The waiters have come.', why: '*Un hôte* is not paid.' }] },
  ] }),
  poster('terrible', { pic: 'terrible', big: ['**terrible** !', 'pas **terrible**'], top: s('Ce film est terrible !', 'This film is fantastic!'), low: s('Ce film n’est pas terrible.', 'This film isn’t up to much.', 'm'), more: [
    'Among friends, with a big smile. But *un accident terrible*, *un froid terrible* are truly terrible: look at the noun.',
    '*Not terrible* would be rather good news. In French it is a complaint: they yawned, they looked at the time.',
  ] }),
  ex('avis', { kind: 'sort', title: 'Would you go?', how: 'Good reviews on one side, bad ones on the other.', trays: ['J’y vais !', 'Je reste chez moi.'], cards: [
    { front: 'Un spectacle terrible, courez-y !', back: '**terrible** : fantastic', tray: 0, why: 'They tell you to run there: it is praise.' },
    { front: 'La soupe n’était pas terrible.', back: '**pas terrible** : not much good', tray: 1, why: '*Pas terrible* always complains.' },
    { front: 'Une salle terriblement froide.', back: '**terriblement** : terribly', tray: 1, why: '*Terriblement* makes the next word stronger: very, very cold.' },
    { front: 'Le chanteur est vrai et sincère.', back: '**sincère** : he means it', tray: 0, why: 'He does not pretend: it is praise.' },
    { front: 'Tout y est faux, même les larmes.', back: '**faux** : false', tray: 1, why: 'Even the tears are false.' },
    { front: 'Quel groupe ! Un son terrible !', back: '**terrible** : fantastic', tray: 0, why: 'Of a band, in everyday talk: what a sound!' },
    { front: 'Le guide n’est pas terrible non plus.', back: '**pas terrible** : not much good', tray: 1, why: '*Non plus*: something else was bad already.' },
  ], fr: true }),
  text('plus', h('*Plus*: more, or no more?'),
    p('In writing, *ne* makes the difference. In everyday talk *ne* often disappears, and only the **s** is left to tell you.'),
    duets([
      two('J’en veux **plus**.', 'I want more. (The s is heard.)', 'J’en veux **plus**.', 'I don’t want any more. (No s.)'),
      more('Il y a **plus** de pain.', 'There’s more bread. (The s is heard.)', 'Il n’y a **plus** de pain.', 'There’s no bread left. (No s.)'),
    ].map((t, i) => (i ? t : { ...t, mute: true }))),
    p('In front of an adjective, no **s** is heard, and it still means *more*: *plus grand* (*plu*), *plus intéressant* (*pluz*).'),
    sub('*Personne* and *jamais*'),
    p('*Une personne est venue*: somebody came. *Personne n’est venu*: nobody did. Without an article, and with *ne*, the person has gone.'),
    p('*Si jamais tu viens* does not say *never*, but *if you ever come*.')),
  ex('plus', { kind: 'choose', title: 'More, or no more?', how: 'Look for ne, and for the article.', items: [
    { q: '« Je ne prends plus de sucre. »', options: [
      { text: 'I take more sugar than before.', why: 'There is a *ne*: *ne… plus*.' }, { text: 'I have stopped taking sugar.', ok: true, why: '*Ne… plus*: no longer.' }, { text: 'I have never taken sugar.', why: 'That would be *jamais*.' }] },
    { q: '« Une personne a téléphoné pour toi. »', options: [
      { text: 'Somebody rang for you.', ok: true, why: '*Une personne*, with its article: there is somebody.' }, { text: 'Nobody rang for you.', why: 'For that: *personne n’a téléphoné*.' }, { text: 'You rang somebody.', why: 'It was *pour toi*.' }] },
    { q: '« Si jamais tu passes à Lyon, appelle-moi ! »', options: [
      { text: 'You never go to Lyon.', why: 'After *si*, *jamais* is not negative.' }, { text: 'Do not call me when you are in Lyon.', why: 'On the contrary: *appelle-moi !*' }, { text: 'If you are ever in Lyon, call me.', ok: true, why: '*Si jamais*: if ever.' }] },
    { q: '« Il est plus calme que sa sœur. »', options: [
      { text: 'He is no longer calm.', why: 'There is no *ne*, and *que* compares.' }, { text: 'He is calmer than his sister.', ok: true, why: '*Plus… que*: more than. One says *plu calme*, without an *s*.' }, { text: 'His sister is calmer.', why: 'The other way round.' }] },
  ] }),
  text('cache', h('What *mal-* and *dé-* may hide'),
    p('These words look like contraries, but their other half is lost: take away the first letters, and what is left is no longer a word, or has nothing to do with it.'),
    grid(['', 'What it means', 'Its real contrary'], '.95fr 1.3fr 1.05fr',
      [['**malin**', ''], 'clever, a bit sly', '*bête, naïf*'],
      [['**déguster**', ''], 'to taste with pleasure', '*avaler*, to gulp'],
      [['**indemne**', ''], 'not hurt', '*blessé*'],
      [['**intact**', ''], 'not touched, whole', '*abîmé*, damaged'],
      [['**immense**', ''], 'huge', '*minuscule*, tiny']),
    p('*Malin* has a strange feminine, *maligne*, but many people say *maline*.'),
    sub('Not everything has a contrary'),
    p('What is the contrary of *lundi*, of *bleu*, of *chat*? There is none. *Chien* is not the contrary of *chat*, whatever the cat may think.')),
  game('miroir', 'Le miroir menteur', 'The mirror says: “Here is the contrary!” Is it true, or is it lying?', 10, {
    rounds: [
      glass('heureux', 'happy', 'malheureux', 'unhappy', true, '*Mal-* turns *heureux* round.'),
      glass('différent', 'different', 'indifférent', 'who does not care', false, '*Indifférent* is somebody who does not care. The contrary of *différent* is *pareil*.'),
      glass('chant', 'a song', 'méchant', 'unkind', false, '*Méchant* has nothing to do with singing. Its contrary is *gentil*.'),
      glass('ordre', 'order', 'désordre', 'mess', true, '*Dés-* before a vowel: *le désordre*.'),
      glass('lire', 'to read', 'délire', 'madness', false, '*Un délire* is madness, or a wild joke. Nobody can unread a book.'),
      glass('habitable', 'fit to live in', 'inhabitable', 'unfit to live in', true, '*In-* says no: nobody could live there.'),
      glass('battre', 'to beat', 'débattre', 'to debate', false, '*Débattre* is to discuss. The contrary of *battre* could be *perdre*.'),
      glass('espoir', 'hope', 'désespoir', 'despair', true, '*L’espoir* and *le désespoir*: true contraries.'),
      glass('mentir', 'to lie', 'démentir', 'to deny', false, '*Démentir* is to say that a piece of news is false. The contrary of *mentir* is *dire la vérité*.'),
      glass('content', 'pleased', 'mécontent', 'displeased', true, '*Mé-* turns *content* round.'),
    ],
  }),
  ex('chat', { kind: 'fill', title: 'The truth about the cat', how: 'Put each word back in its place.', items: [
    { text: ['Aurore dit que son chat est blanc. C’est [vrai], mais d’un seul côté.', 'Samir dit que son chat est noir. Ce n’est pas [faux] non plus.', 'Ils ont donc tous les deux [raison].'],
      en: ['Aurore says that her cat is white. It is true, but on one side only.', 'Samir says that his cat is black. That is not false either.', 'So they are both right.'], extra: ['tort'] },
    { text: ['Dans la maison, [personne] ne savait rien.', 'Le chat dîne deux fois : à minuit, il n’a [plus] faim.', 'Il n’a pas dit un seul [mensonge] : on ne lui a rien demandé !'],
      en: ['In the house nobody knew anything.', 'The cat has dinner twice: at midnight he is no longer hungry.', 'He has not told a single lie: nobody asked him anything!'], extra: ['vérité'] },
  ] }),
  fin,
);
