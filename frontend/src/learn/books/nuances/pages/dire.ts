// 6. Dire: plum.
import { chapter, duel, end, ex, game, l, pairs, pic, plate, pr, repaint, rp, s, said, scale, scene, sh, side, text, three, tip, w } from './make';

export default chapter('dire',
  plate('Au théâtre, on murmure, on avoue, on hurle. Pour Basile, tout le monde « dit ».', 'At the theatre, people murmur, confess and scream. For Basile, everybody “says”.'),
  scene('scene', {
    fr: 'Au troisième rang', en: 'Awa is late. Basile tells her what has happened in the play.', art: 'theatre',
    lines: [
      l('awa', 'Alors, que dit le roi ?', 'So, what does the king say?', 'hush'),
      l('basile', 'Il dit qu’il aime la reine.', 'He says that he loves the queen.', 'calm'),
      l('awa', 'Il le dit ? Regarde-le : il l’avoue !', 'He says it? Look at him: he’s confessing it!', 'oh'),
      l('basile', 'Et la reine dit non.', 'And the queen says no.', 'calm'),
      l('awa', 'Elle refuse, Basile. Elle hurle !', 'She refuses, Basile. She’s screaming!', 'joy'),
      l('diallo', 'Et moi, je vous supplie de vous taire.', 'And I beg you both to be quiet.', 'cross'),
    ],
  }),
  scale('volume', { grey: 'Elle dit…', fr: 'Le volume de la voix', en: 'From a breath in somebody’s ear to a scream.' }, [
    sh('chuchoter', 'to whisper', 1, 'c', 'Without the voice: at the library, or beside a baby.', 'Elle **chuchote** : le bébé dort.', 'She’s whispering: the baby’s asleep.', 'f2'),
    sh('murmurer', 'to murmur', 2, 'c', 'Low and soft: for love, for a prayer, or for a complaint.', 'Elle **murmure** une chanson.', 'She’s murmuring a song.', 'f'),
    sh('bavarder', 'to chat', 3, 'c', 'For pleasure, about everything and nothing.', 'Ils **bavardent** depuis une heure.', 'They’ve been chatting for an hour.', 'm2'),
    sh('s’exclamer', 'to exclaim', 5, 'c', 'All at once: from joy, anger or surprise. Mostly in stories.', '« Enfin ! » **s’exclame** Rosa.', '“At last!” exclaims Rosa.', 'f'),
    sh('crier', 'to shout', 6, 'c', 'From one end of the street to the other.', 'Ne **crie** pas, je t’entends très bien.', 'Don’t shout, I can hear you perfectly well.', 'm'),
    sh('hurler', 'to scream', 7, 'c', 'With the whole body, like a wolf: from pain, fear or rage.', 'Il a **hurlé** de douleur.', 'He screamed in pain.', 'f2'),
  ]),
  ex('voix', {
    kind: 'pick', title: 'Plus fort ou moins fort ?', how: 'Set the volume: choose the verb.', cards: [
      { front: 'À la bibliothèque, on ne parle pas, on ___.', hint: 'In a library.', options: ['chuchote', 'bavarde', 'crie'], ok: 0, why: 'Without the voice, so as not to disturb: *chuchoter*.' },
      { front: 'Un coup de marteau sur le doigt : il ___ de douleur.', hint: 'A hammer, and a finger.', options: ['murmure', 'bavarde', 'hurle'], ok: 2, why: 'With the whole body: *hurler de douleur*.' },
      { front: 'En terrasse, deux amies ___ pendant des heures.', hint: 'Two friends outside a café, for hours.', options: ['s’exclament', 'bavardent', 'hurlent'], ok: 1, why: 'For pleasure, about everything and nothing: *bavarder*.' },
      { front: '« Quelle bonne surprise ! » ___ Paul en ouvrant la porte.', hint: 'Joy, all at once.', options: ['s’exclame', 'bavarde', 'chuchote'], ok: 0, why: 'All at once, from joy: *s’exclamer*.' },
      { front: 'Le train part. Elle ___ son nom sur tout le quai.', hint: 'From one end of the platform to the other.', options: ['murmure', 'crie', 'chuchote'], ok: 1, why: 'He must hear her from far away: *crier*.' },
    ],
  }),
  duel('duel', {
    fr: 'Affirmer ou prétendre ?', en: 'Both say something. But do you believe them?',
    sides: [
      side('d-affirmer', 'affirmer', 'to state', 3, 'The person is **sure**, and I report it as it is.', 'Elle **affirme** que la porte était ouverte.', 'She states that the door was open.', 'f'),
      side('d-pretendre', 'prétendre', 'to claim', 6, 'The person says so, but **I have my doubts**.', 'Il **prétend** qu’il parle six langues.', 'He claims that he speaks six languages.', 'f2'),
    ],
    note: 'It is a false friend. “To pretend” is *faire semblant*: *Il fait semblant de dormir.*',
  }),
  ex('duel', {
    kind: 'choose', title: 'Vous y croyez ?', how: 'Choose the sentence that says it exactly.', items: [
      { q: 'Le témoin est formel. Tout le monde le croit.', fr: true, options: [
        { text: 'Il prétend qu’il a vu la voiture.', why: 'With *prétendre*, you say that you do not believe him.' },
        { text: 'Il affirme qu’il a vu la voiture.', why: 'He is sure, and you report it as it is.', ok: true },
        { text: 'Il fait semblant de voir la voiture.', why: 'It means that he is acting: there is no car.' }] },
      { q: 'Paul dit qu’il court le marathon. Vous avez vu ses chaussures : elles sont neuves.', fr: true, options: [
        { text: 'Il prétend qu’il court le marathon.', why: 'You have your doubts: *prétendre*.', ok: true },
        { text: 'Il affirme qu’il court le marathon.', why: 'This would hide your doubts.' },
        { text: 'Il chuchote qu’il court le marathon.', why: 'Nothing says that he lowers his voice.' }] },
      { q: 'Tom a les yeux fermés, mais il ne dort pas.', fr: true, options: [
        { text: 'Il prétend qu’il dort.', why: 'He says nothing: one cannot claim to sleep without a word.' },
        { text: 'Il affirme qu’il dort.', why: 'He would have to open his mouth.' },
        { text: 'Il fait semblant de dormir.', why: '“To pretend” is *faire semblant de*.', ok: true }] },
    ],
  }),
  scale('ensemble', { grey: 'Ils parlent.', fr: 'Parler à deux', en: 'From a pleasant hour to a slammed door.' }, [
    sh('papoter', 'to natter', 2, 'f', 'Between friends, about nothing that matters.', 'On a **papoté** tout l’après-midi.', 'We nattered all afternoon.', 'f2'),
    sh('discuter', 'to talk, to discuss', 3, 'c', 'Seriously or not. With *de*: *discuter de politique*.', 'Il faut qu’on **discute**.', 'We need to talk.', 'm'),
    sh('débattre', 'to debate', 5, 'c', 'With arguments, for and against. With *de* too.', 'Les députés **débattent** toute la nuit.', 'The members of parliament debate all night.', 'm2'),
    sh('se disputer', 'to quarrel', 7, 'c', 'With raised voices. The noun is *une dispute*.', 'Les voisins **se disputent** encore.', 'The neighbours are quarrelling again.', 'f'),
  ], pic('b-dispute')),
  text('roman', pic('b-roman'), { k: 'head', text: 'Dans un roman' },
    { k: 'p', text: 'After the words that are spoken, the verb comes first, and the person follows: *« Viens ! » crie la reine.*' },
    { k: 'p', text: 'With a pronoun, there is a hyphen, and a *t* between two vowels: *dit-il*, *murmure-t-elle*.' },
    said(s('« Je suis perdu », avoue-t-il.', '“I’m lost,” he confesses.', 'm'), s('« Par ici ! » crie-t-elle.', '“This way!” she shouts.', 'f2'))),
  scale('info', { grey: 'Je te dis que…', fr: 'Donner une information', en: 'Not stronger or weaker: each verb has its own news.', even: true }, [
    sh('raconter', 'to tell (a story)', 2, 'c', 'With a beginning and an end: a film, a day, a dream.', '**Raconte**-moi ta journée !', 'Tell me about your day!', 'f2'),
    sh('expliquer', 'to explain', 3, 'c', 'So that the other person understands.', 'Elle m’a **expliqué** la règle deux fois.', 'She explained the rule to me twice.', 'm'),
    sh('prévenir', 'to warn, to let know', 4, 'c', 'Before it happens: a danger, a visit, a delay.', '**Préviens**-moi si tu es en retard.', 'Let me know if you’re going to be late.', 'f'),
    sh('annoncer', 'to announce', 5, 'c', 'Some news, and often in front of many people.', 'Ils ont **annoncé** leur mariage.', 'They’ve announced their wedding.', 'm2'),
    sh('révéler', 'to reveal', 6, 'c', 'What was hidden until today.', 'Le journal **révèle** toute la vérité.', 'The newspaper reveals the whole truth.', 'f'),
  ], tip('One tells, explains, announces **à** somebody: *explique à ton frère*. But *prévenir* goes straight to the person: *préviens ton frère*.'), pic('b-info')),
  ex('info', {
    kind: 'cross', title: 'Avec ou sans « à » ?', how: 'Cross out what is wrong after the verb.', items: [
      'Préviens [ta sœur|à ta sœur|*Prévenir quelqu’un*: no *à*.] : le train a du retard.',
      'Explique [à ton frère|ton frère|*Expliquer quelque chose à quelqu’un*.] comment ça marche.',
      'Elle a annoncé la nouvelle [à ses parents|ses parents|*Annoncer quelque chose à quelqu’un*.] hier soir.',
      'Raconte [aux enfants|les enfants|*Raconter quelque chose à quelqu’un*: *à + les = aux*.] ton voyage en ballon.',
      'On a prévenu [les voisins|aux voisins|Again *prévenir quelqu’un*, straight to the person.] : ce soir, c’est la fête.',
    ],
  }),
  scale('secret', { grey: 'Il dit que c’est vrai.', fr: 'Du secret à l’aveu', en: 'What does not come out easily.' }, [
    sh('confier', 'to confide', 2, 'c', 'A secret, to somebody one trusts.', 'Elle m’a **confié** un secret.', 'She confided a secret to me.', 'f'),
    sh('reconnaître', 'to acknowledge', 3, 'c', '“Yes, that is true”: calmly, because one is fair.', 'Je **reconnais** que tu avais raison.', 'I acknowledge that you were right.', 'm'),
    sh('avouer', 'to confess', 5, 'c', 'What one would rather have hidden: a theft, a love, a fear.', 'Tom a **avoué** : il a mangé le gâteau.', 'Tom has confessed: he ate the cake.', 'f2'),
    sh('nier', 'to deny', 7, 'c', 'The opposite of *avouer*: “No, it was not me”.', 'Il **nie** tout, même les miettes.', 'He denies everything, even the crumbs.', 'm2'),
  ], pic('b-miettes')),
  ex('secret', {
    kind: 'order', title: 'La vérité, dans l’ordre', how: 'Put the words back in order.', items: [
      { words: ['Il', 'a avoué', 'qu’il', 'avait', 'menti.'], en: 'He confessed that he had lied.', why: '*Avouer que*, then a whole sentence.' },
      { words: ['Je', 'dois', 'reconnaître', 'que', 'c’est', 'bon.'], en: 'I must acknowledge that it’s good.', why: 'After *je dois*, the verb stays in the infinitive.' },
      { words: ['Elle', 'ne m’a', 'jamais', 'confié', 'ses soucis.'], en: 'She has never confided her worries to me.', why: '*Jamais* stands between *a* and *confié*.' },
    ],
  }),
  pairs('dire', 'Dire quoi ?', '*Dire* and a noun: there is often one verb that does it all.', [
    pr('Il m’a dit bonjour.', 'Il m’a **salué**.', 'He greeted me.', 'saluer', 'to greet', 'm', 2),
    pr('Je vous dis merci.', 'Je vous **remercie**.', 'I thank you.', 'remercier', 'to thank', 'f', 3),
    pr('Dites-le encore.', '**Répétez**, s’il vous plaît.', 'Say it again, please.', 'répéter', 'to repeat', 'f2', 4),
    pr('Il dit des mensonges.', 'Il **ment** comme il respire.', 'He lies through his teeth.', 'mentir', 'to lie', 'm2', 5),
    pr('Elle a dit non.', 'Elle a **refusé**.', 'She refused.', 'refuser', 'to refuse', 'm', 6),
  ]),
  ex('dire', {
    kind: 'type', title: 'Un seul verbe', how: 'Say it with one verb instead of two or three words. Write the form that is missing.', items: [
      { q: 'Je dis merci à Rosa : je ___ Rosa.', verb: 'remercier', answers: ['remercie'], why: '*Remercier quelqu’un*: *je remercie Rosa*.' },
      { q: 'Tu dis des mensonges : tu ___ !', verb: 'mentir', answers: ['mens'], why: '*Je mens, tu mens, il ment.*' },
      { q: 'Il dit non : il ___.', verb: 'refuser', answers: ['refuse'], why: '*Il refuse*, without an *s*.' },
      { q: 'Dis-le encore : ___ !', verb: 'répéter', answers: ['répète'], why: 'The second *é* becomes *è*: *je répète, tu répètes, répète !*' },
      { q: 'Nous disons bonjour aux acteurs : nous ___ les acteurs.', verb: 'saluer', answers: ['saluons'], why: '*Nous saluons les acteurs.*' },
    ],
  }),
  three('silence', {
    fr: 'Demander le silence', en: 'The same wish, for three pairs of ears.',
    rows: [
      { who: 'ines', tone: 'f', to: 'to your brother', ...s('Tais-toi deux minutes !', 'Be quiet for two minutes!', 'f2', w('se taire', 'to be quiet', 5)) },
      { who: 'leo', tone: 'c', to: 'to a class', ...s('Un peu de silence, s’il vous plaît.', 'A little silence, please.', 'm') },
      { who: 'diallo', tone: 's', to: 'to strangers', ...s('Auriez-vous l’amabilité de parler moins fort ?', 'Would you be so kind as to speak more quietly?', 'm2') },
    ],
    note: '*Ta gueule !* and *Ferme-la !* exist too. You will hear them: they are rude, so do not say them.',
  }),
  game('volume', 'La voix juste', 'You are the prompter. Read the stage direction, choose the verb, and listen to how the line is said.', 6, {
    rounds: [
      { who: 'mei', name: 'La reine', line: 'Où est ma couronne ?', ask: 'She is behind the curtain. The audience must not hear her.', options: [['chuchote', 'whispers', 1], ['hurle', 'screams', 5], ['annonce', 'announces', 4]], ...s('La reine chuchote : « Où est ma couronne ? »', 'The queen whispers: “Where is my crown?”', 'm'), why: 'Without the voice, because of the audience.' },
      { who: 'rachid', name: 'Le garde', line: 'Au feu !', ask: 'He runs in, out of breath. The whole castle must hear him.', options: [['hurle', 'screams', 5], ['murmure', 'murmurs', 1], ['explique', 'explains', 3]], ...s('Le garde hurle : « Au feu ! »', 'The guard screams: “Fire!”', 'f2'), why: 'There is danger, and everybody must hear.' },
      { who: 'diallo', name: 'Le vieil homme', line: 'Il était une fois un dragon…', ask: 'He sits down by the fire, and the children come closer.', options: [['raconte', 'tells', 3], ['crie', 'shouts', 5], ['nie', 'denies', 4]], ...s('Le vieil homme raconte : « Il était une fois un dragon… »', 'The old man tells his story: “Once upon a time there was a dragon…”', 'f'), why: '*Il était une fois* is how stories begin.' },
      { who: 'leo', name: 'Le roi', line: 'C’est moi qui ai perdu la clé.', ask: 'He looks at his shoes. He would rather have said nothing.', options: [['avoue', 'confesses', 2], ['bavarde', 'chats', 3], ['prévient', 'warns', 4]], ...s('Le roi avoue : « C’est moi qui ai perdu la clé. »', 'The king confesses: “It was I who lost the key.”', 'm2'), why: 'He would rather have hidden it.' },
      { who: 'haddad', name: 'La duchesse', line: 'Je n’ai rien pris !', ask: 'The letter is sticking out of her sleeve. She looks at the ceiling.', options: [['nie', 'denies', 4], ['avoue', 'confesses', 2], ['remercie', 'thanks', 3]], ...s('La duchesse nie : « Je n’ai rien pris ! »', 'The duchess denies it: “I haven’t taken anything!”', 'f'), why: '“No, it was not me”: she denies it.' },
      { who: 'awa', name: 'La servante', line: 'Nous avons gagné !', ask: 'She opens the letter, and jumps on her chair.', options: [['s’exclame', 'exclaims', 5], ['confie', 'confides', 1], ['refuse', 'refuses', 3]], ...s('La servante s’exclame : « Nous avons gagné ! »', 'The maid exclaims: “We’ve won!”', 'm'), why: 'All at once, and from joy.' },
    ],
  }),
  repaint('resume', {
    fr: 'Basile résume la pièce', en: 'He writes to Rosa what he has seen. Repaint the verbs.', who: 'basile',
    text: [
      rp('D’abord, le roi [dit|raconte|: with a beginning and an end.] son voyage.', 'First, the king tells the story of his journey.', 'm'),
      rp('Puis il [dit|avoue|: he would rather have hidden it.] qu’il a perdu la clé, et la reine [dit très fort|hurle|: with the whole body.].', 'Then he confesses that he has lost the key, and the queen screams.', 'm'),
      rp('À la fin, ils [disent|annoncent|: some news, in front of everybody.] leur mariage. Monsieur Diallo nous a [dit merci|remerciés|: one verb does it all.] d’être partis.', 'At the end, they announce their wedding. Monsieur Diallo thanked us for leaving.', 'm'),
    ],
  }),
  end,
);
