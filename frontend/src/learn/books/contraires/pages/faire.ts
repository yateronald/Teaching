// 7. Faire et défaire: dé- and dés-, mal- and mé-, and the small words that say no.
import { au, chapter, duets, duo, ex, fin, game, grid, h, nb, notes, open, p, pair, poster, s, sa, sub, text, two, words } from './make';

type Word = string | [string, string];
/** A round of the rope: the verb without its prefix, and three knots; the true one is a plain word, the two others say why they are not. */
const knot = (root: string, en: string, enNo: string, ...three: Word[]) => {
  const ok = three.findIndex(x => typeof x === 'string');
  return { options: three.map(x => (typeof x === 'string' ? x : x[0])), no: three.map(x => (typeof x === 'string' ? '' : x[1])), ok, root, en, enNo, say: two(root, '', three[ok] as string, '') };
};

export const faire = chapter('faire',
  open('Le jour, on construit. La nuit, la mer défait tout.', 'By day one builds. At night the sea undoes it all.', [
    'Twelve verbs that undo: *brancher* and *débrancher*',
    'Words in *mal-* and in *mé-*: *malheureux, mécontent*',
    'Three small words that say no: *sans, non, anti-*',
  ]),
  words(['Fait', 'et défait'], [
    pair('faire', 'to make', 'défaire', 'to undo', 'For a knot, a bed, a suitcase: *je fais ma valise, je défais ma valise*.'),
    pair('brancher', 'to plug in', 'débrancher', 'to unplug', 'For everything that has a plug: *la télé est branchée*.'),
    pair('coller', 'to stick', 'décoller', 'to come off', 'A stamp comes off, a plane takes off: *l’avion décolle*. Then the contrary is *atterrir*.'),
    pair('plier', 'to fold', 'déplier', 'to unfold', 'For a sheet, a map, a newspaper.'),
    pair('attacher', 'to fasten', 'détacher', 'to unfasten', 'In a car or a plane: *attachez votre ceinture*.'),
    pair('charger', 'to load', 'décharger', 'to unload', 'For a lorry, but also for a phone: *mon téléphone est déchargé*, it is flat.'),
    pair('boucher', 'to block, to cork', 'déboucher', 'to unblock, to uncork', 'For a bottle, a sink, a nose: *j’ai le nez bouché*.'),
    pair('monter', 'to put together', 'démonter', 'to take apart', 'For a piece of furniture. On the stairs, the contrary of *monter* is *descendre*.'),
    pair('s’habiller', 'to get dressed', 'se déshabiller', 'to get undressed', 'Before a vowel, or an *h* that is not heard: *dés-*.'),
    pair('obéir', 'to obey', 'désobéir', 'to disobey', 'Both take *à*: *il désobéit à sa mère*.'),
    pair('emballer', 'to pack', 'déballer', 'to unpack', '*Em-* goes in, *dé-* comes out. In the same way: *embarquer, débarquer*.'),
    pair('apparaître', 'to appear', 'disparaître', 'to disappear', 'One of the few verbs in *dis-*: *mon chat a disparu*.'),
  ]),
  duo('duo', { fr: 'Tout est à refaire', en: 'Done on one side, undone on the other. Touch a side.', items: [
    { pic: 'lit', ...two('Le lit est **fait**.', 'The bed is made.', 'Le lit est **défait**.', 'The bed is unmade.') },
    { pic: 'coiffe', ...two('Il est **coiffé**.', 'His hair is combed.', 'Il est **décoiffé**.', 'His hair is a mess.') },
    { pic: 'prise', ...two('C’est **branché**.', 'It’s plugged in.', 'C’est **débranché**.', 'It’s unplugged.') },
    { pic: 'noeud', ...two('un ruban **noué**', 'a tied ribbon', 'un ruban **dénoué**', 'an untied ribbon') },
    { pic: 'chaise', ...two('une chaise **montée**', 'a chair, put together', 'une chaise **démontée**', 'a chair, in pieces') },
    { pic: 'bouteille', ...two('Elle est **bouchée**.', 'It’s corked.', 'Elle est **débouchée**.', 'It’s uncorked.') },
  ] }),
  ex('objets', { kind: 'match', title: 'What do you undo?', how: 'Tie each verb to what it needs.', start: 'Start with a verb on the left. What can you do it to?', pairs: [
    { left: 'débrancher', right: 'la télé, avant l’orage', why: 'It has a plug, *une prise*: one unplugs it.' },
    { left: 'déplier', right: 'une carte de la région', why: 'It was folded: one unfolds it.' },
    { left: 'déboucher', right: 'l’évier de la cuisine', why: 'The water does not go down any more: the sink is blocked.' },
    { left: 'démonter', right: 'une armoire trop large', why: 'It does not go through the door: it is taken apart.' },
    { left: 'décharger', right: 'le camion du boulanger', why: 'It was loaded: one takes everything out.' },
    { left: 'défaire', right: 'sa valise, en arrivant', why: '*Faire sa valise* before leaving, *défaire sa valise* on arrival.' },
  ] }),
  text('de', h('Undoing with *dé-*'),
    p('*In-* turns adjectives round. For verbs, French has *dé-*: the action is done again, backwards.'),
    grid(['', 'Before', 'For example'], '.6fr 1.05fr 1.8fr',
      [['**dé-**', ''], 'a consonant', '*défaire, débrancher, déplier*'],
      [['**dés-**', ''], 'a vowel, silent *h*', '*désobéir, désordre, déshabiller*'],
      [['**des-**', ''], 's', '*desserrer*, to loosen'],
      [['**dis-**', ''], 'a few old words', '*disparaître, discontinu*']),
    p('The *s* of *dés-* sounds like a *z*: *dé-zo-bé-ir*. In *desserrer*, the two *s* sound like the *s* of *soleil*.'),
    sub('Beware of *en-* and *em-*'),
    p('If the verb begins with *en-* or *em-*, that is often what goes: *dé-* takes its place.'),
    duets([
      two('Il m’a **encouragé**.', 'He encouraged me.', 'Il m’a **découragé**.', 'He discouraged me.'),
      two('On **embarque** à midi.', 'We board at noon.', 'On **débarque** à minuit.', 'We land at midnight.'),
    ])),
  ex('ecrire', { kind: 'type', title: 'And backwards', how: 'Write the contrary of the word in brackets.', items: [
    { q: 'Le matin elle s’habille, le soir elle se ___.', verb: 'habiller', answers: ['déshabille'], why: 'The *h* is silent: **dés-**.' },
    { q: 'Tu plies les draps ? Et moi, je les ___ !', verb: 'plier', answers: ['déplie'], why: 'Before **p**: **dé-**. *Je déplie*.' },
    { q: 'Mon téléphone est complètement ___.', verb: 'charger', answers: ['déchargé'], why: 'Before **c**: **dé-**. It has no power left.' },
    { q: 'Ce chien ___ toujours à son maître.', verb: 'obéir', answers: ['désobéit'], why: 'Before a vowel: **dés-**. *Il désobéit*.' },
    { q: 'Dans la chambre des enfants, quel ___ !', verb: 'ordre', answers: ['désordre'], why: 'Before a vowel: **dés-**. *Le désordre*, the mess.' },
    { q: 'Sous la pluie, l’affiche s’est ___.', verb: 'coller', answers: ['décollée'], why: 'Before **c**: **dé-**. *L’affiche* is feminine: **-e**.' },
  ] }),
  notes(
    { pic: 'faire-a', fr: 'Un colis pour vous', en: 'Left with a parcel, on the third floor', sign: 'Aurore', ask: 'She has come up to make peace. Four words in red: Samir turns them all round.', lines: [
      au('Vous dormiez : je laisse le colis devant la porte, sans sonner.', 'You were asleep: I’m leaving the parcel outside your door, without ringing.'),
      au('J’ai **fait** un joli nœud autour.', 'I’ve **tied** a pretty bow around it.'),
      au('L’autre jour, j’ai été **désagréable**. J’en suis **malheureuse**.', 'The other day I was **unpleasant**. I’m **unhappy** about it.'),
      au('Ne soyez plus **mécontent** : je ne joue plus à deux heures.', 'Don’t be **cross** any more: I no longer play at two o’clock.'),
    ] },
    { pic: 'faire-s', fr: 'Un réveil !', en: 'Slipped under the door of the first floor', sign: 'Samir', ask: 'What a present for somebody who sleeps by day! Peace has been made.', lines: [
      sa('J’ai **défait** le nœud avec soin. C’est un réveil !', 'I **untied** the bow with care. It’s an alarm clock!'),
      sa('Vous êtes la voisine la plus **agréable** de la maison.', 'You’re the most **pleasant** neighbour in the house.'),
      sa('Je suis **content** du cadeau, et **heureux** de faire la paix.', 'I’m **pleased** with the present, and **happy** to make peace.'),
      sa('Jouez donc à six heures du soir, pendant mon petit déjeuner !', 'Do play at six in the evening, during my breakfast!'),
    ] },
  ),
  text('mal', h('*Mal-* and *mé-*'),
    p('Two prefixes for what goes wrong. They are found in words you already know, and seldom make new ones: learn them one by one.'),
    duets([
      two('**heureux**', 'happy', '**mal**heureux', 'unhappy'),
      two('**honnête**', 'honest', '**mal**honnête', 'dishonest'),
      two('**adroit**', 'good with one’s hands', '**mal**adroit', 'clumsy'),
      two('**content**', 'pleased', '**mé**content', 'displeased'),
      two('se fier **à**', 'to trust', 'se **mé**fier **de**', 'to distrust'),
    ]),
    p('Before a vowel, *més-*: *l’entente*, getting on well; *la mésentente*, getting on badly.'),
    p('*Un malentendu* is no contrary: it is a misunderstanding. *Un malheur* is a misfortune; its contrary is *un bonheur*.'),
    nb('*Malpoli* or *impoli*? Both exist. *Malpoli* is what parents say; *impoli* is used in writing.')),
  ex('prefixe', { kind: 'pick', same: true, title: 'Which one is it?', how: 'Choose the prefix that turns the word round.', cards: [
    { front: '___content', options: ['dé-', 'dés-', 'mal-', 'mé-'], ok: 3, why: '*Mécontent*.' },
    { front: '___ordre', options: ['dé-', 'dés-', 'mal-', 'mé-'], ok: 1, why: '*Le désordre*: before a vowel, *dés-*.' },
    { front: '___adroit', options: ['dé-', 'dés-', 'mal-', 'mé-'], ok: 2, why: '*Maladroit*: clumsy.' },
    { front: '___monter un meuble', options: ['dé-', 'dés-', 'mal-', 'mé-'], ok: 0, why: '*Démonter*: before a consonant, *dé-*.' },
    { front: '___brancher la lampe', options: ['dé-', 'dés-', 'mal-', 'mé-'], ok: 0, why: '*Débrancher*: before a consonant, *dé-*.' },
    { front: '___honnête', options: ['dé-', 'dés-', 'mal-', 'mé-'], ok: 2, why: '*Malhonnête*.' },
    { front: '___agréable', options: ['dé-', 'dés-', 'mal-', 'mé-'], ok: 1, why: '*Désagréable*: before a vowel, *dés-*.' },
  ] }),
  poster('doute', { pic: 'doute', big: ['sans **doute**', 'sans **aucun** doute'], top: s('Il viendra sans doute.', 'He’ll probably come.'), low: s('Il viendra sans aucun doute.', 'He’ll come, that’s certain.', 'm'), more: [
    'Word for word: without doubt. But the words have worn out, and there **is** a doubt. Lay a place for him, and wait before you serve.',
    '*Aucun* gives the doubt back its strength, and takes it away. This time you can serve the soup.',
  ] }),
  ex('sans', { kind: 'choose', title: 'Sans is a sly little word', how: 'What does the sentence say?', items: [
    { q: '« Elle est sans doute malade. »', options: [
      { text: 'She is certainly ill.', why: 'For that: *sans **aucun** doute*.' }, { text: 'She is probably ill.', ok: true, why: '*Sans doute*: probably.' }, { text: 'She is not ill at all.', why: 'The speaker thinks that she is.' }] },
    { q: '« Rappelle-moi sans faute. »', options: [
      { text: 'Call me back, do not forget.', ok: true, why: '*Sans faute*: I count on it.' }, { text: 'Call me back, and speak well.', why: 'Nobody is looking at your grammar here.' }, { text: 'Do not call me back.', why: '*Sans* does not turn the verb round.' }] },
    { q: '« Il parle sans arrêt. »', options: [
      { text: 'He never says a word.', why: 'The contrary!' }, { text: 'He speaks slowly.', why: 'It is not about the speed.' }, { text: 'He never stops talking.', ok: true, why: '*Sans arrêt*: without a stop, all the time.' }] },
    { q: '« Tu n’es pas venu sans raison. »', options: [
      { text: 'You had a reason for coming.', ok: true, why: '*Pas* and *sans*: two negatives make a yes.' }, { text: 'You did not come.', why: '*Pas* goes with *sans raison*: the person is here.' }, { text: 'You came for no reason.', why: 'The *pas* says the contrary.' }] },
  ] }),
  text('petits', h('*Sans, non, anti-*'),
    p('When there is no contrary at all, these three make one.'),
    duets([
      two('un café **avec** sucre', 'a coffee with sugar', 'un café **sans** sucre', 'a coffee without sugar'),
      two('repas **compris**', 'meals included', 'repas **non** compris', 'meals not included'),
      two('la **violence**', 'violence', 'la **non-**violence', 'non-violence'),
    ]),
    p('After *sans*, no article when the thing is simply absent: *sans sucre, sans lunettes, sans enfants*.'),
    p('**Non** takes a hyphen with a noun: *un non-fumeur*. With an adjective, no hyphen: *une chambre non chauffée*.'),
    sub('*Anti-* is a fighter'),
    p('It does not say that the thing is missing, but that one fights it: *un antivol* (against theft: a lock for a bike), *une crème antirides*, *un mur antibruit*. A hyphen before *i*: *anti-inflammatoire*.'),
    nb('*Un sans-abri* has no roof over their head. Several of them: *des sans-abri*, without an *s*.')),
  ex('chambre', { kind: 'fill', title: 'Room to let', how: 'Put each word back in its place.', items: [
    { text: ['Chambre à louer au premier étage, [sans] cuisine, mais avec un balcon.', 'Je cherche une personne calme et [non] fumeuse.', 'Attention, l’électricité n’est pas [comprise] dans le prix.'],
      en: ['Room to let on the first floor, without a kitchen, but with a balcony.', 'I am looking for somebody quiet who does not smoke.', 'Please note: electricity is not included in the price.'], extra: ['aucun'] },
    { text: ['La maison est près de la gare : les fenêtres sont [antibruit].', 'Si vous avez un vélo, mettez un [antivol].', 'Et si vous êtes [maladroit], laissez les tasses où elles sont !'],
      en: ['The house is near the station: the windows keep the noise out.', 'If you have a bike, put a lock on it.', 'And if you are clumsy, leave the cups where they are!'], extra: ['non-fumeur'] },
  ] }),
  text('faux', h('Does it really undo?'),
    p('Many verbs begin with *dé-* and undo nothing. A simple test: take *dé-* away. Is a verb left? And is it the contrary?'),
    grid(['', 'Without dé-', 'So'], '1fr 1.1fr 1.35fr',
      [['déplier', 'to unfold'], ['plier', 'to fold'], 'a true contrary'],
      [['déjeuner', 'to have lunch'], ['jeûner', 'to fast'], 'a contrary, long ago!'],
      [['décider', 'to decide'], '~cider~', 'nothing is left'],
      [['décrire', 'to describe'], ['écrire', 'to write'], 'no contrary'],
      [['défendre', 'to defend'], ['fendre', 'to split'], 'no contrary']),
    p('*Déjeuner* did mean to break the fast, exactly like *breakfast*. Nobody thinks of it any more, and lunch has taken the word.'),
    sub('And some have moved on'),
    p('*Découvrir* is to take the cover off: *couvrir, découvrir*. From there, it has come to mean to discover. *Débarrasser la table* is to clear it, and *débarrasser quelqu’un*, to take their coat.')),
  game('corde', 'La corde à nœuds', 'Three knots, three verbs. Only one of them really undoes something: untie it.', 8, {
    rounds: [
      knot('plier', 'to fold', 'to unfold', ['déjeuner', 'To have lunch. Nobody hears a contrary in it any more.'], 'déplier', ['décider', '*Cider* is no verb.']),
      knot('brancher', 'to plug in', 'to unplug', 'débrancher', ['demander', '*Demander* is to ask: nothing is undone.'], ['dévorer', '*Dévorer* is to eat like a lion. *Vorer* does not exist.']),
      knot('charger', 'to load', 'to unload', ['détester', '*Tester* is to test: no link with *détester*, to hate.'], ['devenir', '*Devenir* is to become. Not the contrary of *venir*.'], 'décharger'),
      knot('monter', 'to put together', 'to take apart', ['dépenser', '*Dépenser* is to spend money. Not the contrary of *penser*!'], 'démonter', ['dessiner', '*Dessiner* is to draw: nothing is undone.']),
      knot('obéir', 'to obey', 'to disobey', 'désobéir', ['désirer', '*Désirer* is to want. Take *dé-* away: nothing is left.'], ['développer', '*Velopper* does not exist.']),
      knot('coiffer', 'to do somebody’s hair', 'to mess it up', ['défendre', '*Fendre* is to split: no link.'], ['dépasser', '*Dépasser* is to overtake. Not the contrary of *passer*.'], 'décoiffer'),
      knot('attacher', 'to fasten', 'to unfasten', ['décrire', '*Décrire* is to describe: not the contrary of *écrire*.'], 'détacher', ['déclarer', '*Clarer* does not exist.']),
      knot('gonfler', 'to blow up', 'to let the air out', 'dégonfler', ['décorer', '*Corer* does not exist.'], ['découper', '*Découper* is to cut up: even more than *couper*!']),
    ],
  }),
  ex('demenage', { kind: 'cross', story: true, title: 'Moving house', how: 'Hugo is moving out. Follow the story and cross out what does not fit.', items: [
    'Le matin, Hugo a [débranché|branché|The lamps are leaving with him.] les lampes et [démonté|monté|The bed would not go through the door.] le lit. Puis il a tout [emballé|déballé|He put everything in boxes.] dans des cartons.',
    'À midi, ses amis ont [chargé|déchargé|The lorry has not left yet.] le camion. À deux heures, au nouvel appartement, ils l’ont [déchargé|chargé|Now everything comes out.].',
    'Le soir, Hugo était fatigué mais [heureux|malheureux|See how it ends.]. Il a [débouché|bouché|They wanted to drink to it.] une bouteille avec eux, au milieu du [désordre|ordre|The boxes were everywhere.].',
  ] }),
  fin,
);
