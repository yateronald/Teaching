// 9. Voir, penser, savoir: moss green.
import { chapter, duel, end, ex, game, l, pairs, pic, plate, pr, repaint, rp, s, said, scale, scene, sh, side, text, tip, w } from './make';

export default chapter('voir',
  plate('Après la pluie, on observe, on devine, on reconnaît. Basile, lui, « voit un truc ».', 'After the rain, people observe, guess, recognise. Basile “sees a thing”.'),
  scene('scene', {
    fr: 'Un truc vert', en: 'Mei leads a walk in the forest. Everybody has binoculars.', art: 'foret',
    lines: [
      l('mei', 'Chut ! Vous l’avez vu ?', 'Shh! Did you see it?', 'hush'),
      l('basile', 'J’ai vu un truc vert.', 'I saw a green thing.', 'calm'),
      l('lou', 'C’est un pivert !', 'It’s a green woodpecker!', 'joy'),
      l('basile', 'Je sais bien les oiseaux, moi.', 'I know birds very well.', 'smile'),
      l('lou', 'On ne sait pas les oiseaux, Basile : on les connaît !', 'You don’t “savoir” birds, Basile: you “connaître” them!', 'cross'),
      l('basile', 'Ah bon ? Je ne savais pas.', 'Really? I didn’t know.', 'oh'),
    ],
  }),
  scale('regard', { grey: 'Elle voit…', fr: 'La force d’un regard', en: 'From one second through a door to eyes that never leave you.' }, [
    sh('entrevoir', 'to glimpse', 1, 'c', 'Badly, for a second: through a door, or through the fog.', 'J’ai **entrevu** son visage, c’est tout.', 'I glimpsed his face, that’s all.', 'f'),
    sh('apercevoir', 'to catch sight of', 2, 'c', 'From far away, or in passing.', 'On **aperçoit** la mer, là-bas !', 'You can just see the sea, over there!', 'f2'),
    sh('remarquer', 'to notice', 3, 'c', 'A detail, and the eye stops on it.', 'Tu n’as rien **remarqué** ?', 'Didn’t you notice anything?', 'm2'),
    sh('regarder', 'to look at, to watch', 4, 'c', 'On purpose. One sees without wanting to; one looks because one wants to.', '**Regarde**, un arc-en-ciel !', 'Look, a rainbow!', 'f'),
    sh('observer', 'to observe', 5, 'c', 'For a long time, and with care, as scientists do.', 'Elle **observe** les oiseaux à l’aube.', 'She observes birds at dawn.', 'm'),
    sh('dévisager', 'to stare at (a face)', 7, 'c', 'Somebody’s face, and for far too long. It is rude.', 'Arrête de **dévisager** les gens !', 'Stop staring at people!', 'f2'),
  ]),
  ex('regard', {
    kind: 'pick', title: 'Une seconde ou une heure ?', how: 'How long does the look last? Choose the verb.', cards: [
      { front: 'Le train passait vite. J’ai seulement ___ un château.', hint: 'The train was going fast.', options: ['observé', 'aperçu', 'dévisagé'], ok: 1, why: 'In passing, from far away: *apercevoir*.' },
      { front: 'Tu as ___ ? Elle a changé de lunettes.', hint: 'She has new glasses.', options: ['remarqué', 'entrevu', 'dévisagé'], ok: 0, why: 'A detail, and the eye stops on it: *remarquer*.' },
      { front: 'Dans le métro, un inconnu m’a ___ pendant dix minutes. C’était très gênant.', hint: 'A stranger, ten minutes, very awkward.', options: ['entrevue', 'aperçue', 'dévisagée'], ok: 2, why: 'A face, for too long: *dévisager*.' },
      { front: 'La nuit, ils ___ les étoiles au télescope.', hint: 'With a telescope.', options: ['observent', 'entrevoient', 'dévisagent'], ok: 0, why: 'For a long time and with care: *observer*.' },
      { front: 'La porte s’est ouverte une seconde : j’ai ___ une grande salle dorée.', hint: 'The door opened for one second.', options: ['regardé', 'observé', 'entrevu'], ok: 2, why: 'One second, through a door: *entrevoir*.' },
    ],
  }),
  duel('duel', {
    fr: 'Savoir ou connaître ?', en: 'English says “to know” twice. French never mixes them.',
    sides: [
      side('d-savoir', 'savoir', 'to know (a fact, how to)', 3, 'Before a **verb**, or before *que*, *où*, *comment*, *pourquoi*…', 'Je **sais** où elle habite.', 'I know where she lives.', 'm'),
      side('d-connaitre', 'connaître', 'to know (somebody, a place)', 6, 'Before a **noun**: a person, a town, a song.', 'Je **connais** bien sa rue.', 'I know her street well.', 'm2'),
    ],
    note: '*Savoir* takes a noun only for what one has learnt and can say: *savoir la réponse*, *savoir sa leçon*.',
  }),
  ex('duel', {
    kind: 'sort', fr: true, en: true, title: 'Le mot qui manque', how: 'Look at what comes after the gap. Which verb does it need?', trays: ['savoir', 'connaître'], cards: [
      { front: 'Tu ___ nager ?', back: 'Can you swim?', tray: 0, why: 'A verb comes after it: *savoir nager*.' },
      { front: 'Vous ___ Marseille ?', back: 'Do you know Marseille?', tray: 1, why: 'A town: *connaître*.' },
      { front: 'Elle ___ tous ses voisins.', back: 'She knows all her neighbours.', tray: 1, why: 'People: *connaître*.' },
      { front: 'Personne ne ___ pourquoi il est parti.', back: 'Nobody knows why he left.', tray: 0, why: 'Before *pourquoi*: *savoir*.' },
      { front: 'On ne ___ personne, dans cette ville.', back: 'We don’t know anybody in this town.', tray: 1, why: 'People again, even when there is nobody: *connaître*.' },
      { front: 'Je ___ que tu as raison.', back: 'I know that you’re right.', tray: 0, why: 'Before *que*: *savoir*.' },
    ],
  }),
  text('souvenir', pic('b-souvenir'), { k: 'head', text: 'Se rappeler ou se souvenir ?' },
    { k: 'p', text: 'For once, two shades that are **truly equal**. Only the grammar changes.' }, said(
      s('Je me rappelle son prénom.', 'I remember her first name.', 'm2', w('se rappeler', 'to remember', 5)),
      s('Je me souviens de son prénom.', 'I remember her first name.', 'f', w('se souvenir de', 'to remember', 5)),
      s('Je m’en souviens très bien.', 'I remember it very well.', 'f2'),
    ), { k: 'p', text: '*Se rappeler* goes straight to the thing. *Se souvenir* needs **de**: this is why one says *je me **le** rappelle*, but *je m’**en** souviens*.' }),
  ex('souvenir', {
    kind: 'cross', title: 'Des souvenirs et des mots', how: 'Cross out what is wrong after the verb.', items: [
      'Tu te rappelles [notre voyage|de notre voyage|*Se rappeler* goes straight to the thing.] à Naples ?',
      'Je me souviens [de cette odeur|cette odeur|*Se souvenir* needs *de*.] de pluie.',
      'Elle ne se souvient plus [du code|le code|*De + le = du*.] de la porte.',
      'Vous vous rappelez [le nom|du nom|Straight to the thing: *le nom*.] de cette plante ?',
      'Ce jour-là ? Je m’[en|le|*Se souvenir de quelque chose*: *je m’en souviens*.] souviens très bien !',
    ],
  }),
  scale('opinion', { grey: 'Je pense que…', fr: 'À quel point est-on sûr ?', en: 'From a polite guess to a certainty.' }, [
    sh('supposer', 'to suppose', 2, 'c', 'I do not know, but it is likely.', 'Je **suppose** que tu as faim.', 'I suppose you’re hungry.', 'f'),
    sh('croire', 'to believe', 3, 'c', 'Nearly sure. It often means “I may be wrong”.', 'Je **crois** qu’il va pleuvoir.', 'I think it’s going to rain.', 'f2'),
    sh('estimer', 'to consider', 5, 's', 'After weighing everything: a judge, an expert, a boss.', 'J’**estime** que c’est trop cher.', 'I consider that it’s too expensive.', 'm2'),
    sh('être persuadé', 'to be convinced', 7, 'c', 'Not the smallest doubt; and sometimes, one is wrong.', 'Je suis **persuadé** qu’il va venir.', 'I’m convinced that he’s going to come.', 'm'),
  ], pic('b-pluie')),
  pairs('voir', 'Voir qui, voir quoi ?', 'A doctor, a mistake, a grandmother: we do not “see” them in the same way.', [
    pr('Va voir un médecin.', '**Consulte** un médecin.', 'See a doctor.', 'consulter', 'to consult', 'f2', 2),
    pr('Je vais voir ma tante.', 'Je **rends visite à** ma tante.', 'I’m visiting my aunt.', 'rendre visite à', 'to visit (somebody)', 'm', 3),
    pr('Elle a vu l’erreur.', 'Elle a **repéré** l’erreur.', 'She spotted the mistake.', 'repérer', 'to spot', 'm2', 5),
    pr('Tu vois la différence ?', 'Tu **distingues** ces deux verts ?', 'Can you tell these two greens apart?', 'distinguer', 'to tell apart', 'f', 6),
    pr('Je ne savais pas son âge.', 'J’**ignorais** son âge.', 'I didn’t know her age.', 'ignorer', 'not to know', 'f2', 7, 's'),
  ], tip('*Visiter* is for places only: *je visite un château*, but *je rends visite à ma tante*.', 'x')),
  scale('comprendre', { grey: 'J’ai compris.', fr: 'Quand la lumière se fait', en: 'From a guess to years of practice.' }, [
    sh('deviner', 'to guess', 2, 'c', 'Without being told: an age, a present, a secret.', '**Devine** qui j’ai vu !', 'Guess who I saw!', 'f2'),
    sh('piger', 'to get it', 3, 'f', 'The *comprendre* of friends. Not for your teacher.', 'Je n’ai rien **pigé** au film.', 'I didn’t get the film at all.', 'm'),
    sh('saisir', 'to grasp', 4, 'c', 'Quickly and exactly: a joke, a name, a shade.', 'Pardon, je n’ai pas **saisi** votre nom.', 'Sorry, I didn’t catch your name.', 'f'),
    sh('se rendre compte', 'to realise', 6, 'c', 'All at once, one sees the truth. With *de* or with *que*.', 'Il **s’est rendu compte** de son erreur.', 'He realised his mistake.', 'm2'),
    sh('maîtriser', 'to master', 7, 'c', 'After years: a language, a trade, a horse.', 'Elle **maîtrise** quatre langues.', 'She has mastered four languages.', 'f'),
  ], pic('b-deviner')),
  ex('comprendre', {
    kind: 'choose', title: 'Avant, pendant, après', how: 'What has just happened? Choose the sentence that goes on.', items: [
      { q: 'Le paquet a la forme d’une guitare. Tom sourit.', fr: true, options: [
        { text: 'Il a deviné son cadeau.', why: 'Nobody has told him: *deviner*.', ok: true },
        { text: 'Il maîtrise son cadeau.', why: 'He will need a few years for that.' },
        { text: 'Il a consulté son cadeau.', why: 'One consults a doctor or a map.' }] },
      { q: 'À la caisse, Paul ouvre son sac : pas de portefeuille !', fr: true, options: [
        { text: 'Il devine qu’il l’a oublié.', why: 'He is not guessing: he can see the empty bag.' },
        { text: 'Il pige son portefeuille.', why: 'One *gets* an idea or a joke, not a wallet.' },
        { text: 'Il se rend compte qu’il l’a oublié.', why: 'All at once, he sees the truth: *se rendre compte que*.', ok: true }] },
      { q: 'Au téléphone, la ligne est mauvaise.', fr: true, options: [
        { text: 'Pardon, je n’ai pas maîtrisé votre adresse.', why: 'An address is not a trade that one learns.' },
        { text: 'Pardon, je n’ai pas saisi votre adresse.', why: 'A name, an address, a word: *saisir*.', ok: true },
        { text: 'Pardon, je n’ai rien pigé.', why: 'It is right between friends, but far too familiar here.' }] },
    ],
  }),
  ex('opinion', {
    kind: 'steps', title: 'Viendra, viendra pas ?', how: 'Lou waits for her uncle. Put her thoughts in order, from the least sure to the surest.', lines: [
      { text: 'Il viendra peut-être, je ne sais pas.', why: 'She knows nothing.' },
      { text: 'Je suppose qu’il viendra.', why: 'It is likely, no more.' },
      { text: 'Je crois bien qu’il viendra.', why: 'Nearly sure.' },
      { text: 'Je suis persuadée qu’il viendra.', why: 'Not the smallest doubt.' },
      { text: 'Il est là, je le vois !', why: 'There is nothing left to think.' },
    ],
  }),
  scale('reflechir', { grey: 'Elle pense.', fr: 'Une tête au travail', en: 'From a head in the clouds to a head in one’s hands.' }, [
    sh('rêvasser', 'to daydream', 1, 'c', 'The mind goes for a walk by itself. Teachers dislike it.', 'Elle **rêvasse** à la fenêtre.', 'She’s daydreaming at the window.', 'f'),
    sh('songer à', 'to think of', 3, 's', 'Quietly, about something that one might do.', 'Il **songe à** changer de métier.', 'He’s thinking of changing jobs.', 'm2'),
    sh('réfléchir', 'to think (hard)', 4, 'c', 'Before one answers, or before one chooses.', 'Laissez-moi **réfléchir** deux minutes.', 'Let me think for two minutes.', 'f2'),
    sh('méditer', 'to meditate', 6, 's', 'Long and deep, and often in silence.', 'Il **médite** au pied d’un arbre.', 'He’s meditating at the foot of a tree.', 'f'),
    sh('se creuser la tête', 'to rack one’s brains', 7, 'f', 'Word for word: “to dig in one’s own head”.', 'Je **me creuse la tête** depuis ce matin !', 'I’ve been racking my brains since this morning!', 'm'),
  ], pic('b-tete')),
  ex('reflechir', {
    kind: 'match', wide: true, title: 'Dans la tête des gens', how: 'Tie each person to the right verb.', start: 'Touch a person on the left first.', pairs: [
      { left: 'Il cherche un mot de sept lettres depuis une heure.', right: 'Il se creuse la tête.', why: 'The answer will not come: *se creuser la tête*.' },
      { left: 'En classe, elle regarde les nuages.', right: 'Elle rêvasse.', why: 'The mind goes for a walk: *rêvasser*.' },
      { left: 'Elle a deux offres, et doit choisir avant midi.', right: 'Elle réfléchit.', why: 'Before one chooses: *réfléchir*.' },
      { left: 'Il aimerait bien, un jour, vivre à la campagne.', right: 'Il y songe.', why: 'Something that he might do: *songer à*, so *il y songe*.' },
    ],
  }),
  game('intrus', 'L’intrus sur la branche', 'Three of these birds have something in common. Find the fourth, and it flies away.', 6, {
    rounds: [
      { words: [['deviner', 'to guess'], ['observer', 'to observe'], ['apercevoir', 'to catch sight of'], ['dévisager', 'to stare at']], hint: 'Three of them need a pair of eyes.', ...s('**Devine** qui j’ai vu !', 'Guess who I saw!', 'f2'), why: 'One guesses with one’s head: the three others look.' },
      { words: [['maîtriser', 'to master'], ['supposer', 'to suppose'], ['croire', 'to believe'], ['deviner', 'to guess']], hint: 'With three of them, one may be wrong.', ...s('Elle **maîtrise** quatre langues.', 'She has mastered four languages.', 'f'), why: 'Whoever *maîtrise* a thing has no doubts left.' },
      { words: [['estimer', 'to consider'], ['piger', 'to get it'], ['bâcler', 'to botch'], ['filer', 'to dash off']], hint: 'Three of them belong to friends.', ...s('J’**estime** que c’est trop cher.', 'I consider that it’s too expensive.', 'm2'), why: '*Estimer* is a glossy word, *soutenu*. The three others are matt.' },
      { words: [['entrevoir', 'to glimpse'], ['méditer', 'to meditate'], ['réfléchir', 'to think'], ['observer', 'to observe']], hint: 'Three of them take their time.', ...s('J’ai **entrevu** son visage, c’est tout.', 'I glimpsed his face, that’s all.', 'f'), why: '*Entrevoir* lasts one second.' },
      { words: [['se souvenir', 'to remember'], ['se rappeler', 'to remember'], ['connaître', 'to know'], ['remarquer', 'to notice']], hint: 'Look at the grammar: what comes after the verb?', ...s('Je m’en souviens très bien.', 'I remember it very well.', 'f2'), why: '*Se souvenir* needs *de*. The others go straight to the thing.' },
      { words: [['rêvasser', 'to daydream'], ['saisir', 'to grasp'], ['piger', 'to get it'], ['se rendre compte', 'to realise']], hint: 'In three of them, a light goes on.', ...s('Elle **rêvasse** à la fenêtre.', 'She’s daydreaming at the window.', 'f'), why: 'Whoever daydreams does not even look for an answer.' },
    ],
  }),
  repaint('carnet', {
    fr: 'Le carnet d’oiseaux de Basile', en: 'One day in the forest, and grey verbs everywhere. Repaint them.', who: 'basile',
    text: [
      rp('À l’aube, j’ai [vu|aperçu|: from far away, or in passing.] un oiseau vert. Je l’ai [regardé|observé|: for a long time, and with care.] pendant une heure.', 'At dawn, I caught sight of a green bird. I observed it for an hour.', 'm'),
      rp('Lou m’a dit son nom, mais je ne [sais|m’en souviens|: with *de*, and so with *en*.] plus.', 'Lou told me its name, but I don’t remember it any more.', 'm'),
      rp('Ce soir, je [vois|me rends compte|: all at once, the truth.] que c’était une feuille.', 'Tonight, I realise that it was a leaf.', 'm'),
    ],
  }),
  end,
);
