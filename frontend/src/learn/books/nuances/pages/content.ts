// 4. Content, triste, en colère, fatigué, inquiet: yellow.
import { chapter, duel, end, ex, game, l, pairs, pic, plate, pr, repaint, rp, s, scale, scene, sh, side, three, tip, w } from './make';

export default chapter('content',
  plate('À la fête du village, Basile gagne un vélo. Il est… content.', 'At the village fair, Basile wins a bicycle. He is… pleased.'),
  scene('scene', {
    fr: 'Le gros lot', en: 'Tom comes to the shop with the great news.', art: 'tombola',
    lines: [
      l('tom', 'Basile ! Tu as gagné le vélo !', 'Basile! You’ve won the bike!', 'joy'),
      l('basile', 'Ah. Je suis content.', 'Oh. I’m pleased.', 'calm'),
      l('tom', 'Content ? Moi, je serais fou de joie !', 'Pleased? Me, I’d be wild with joy!', 'oh'),
      l('basile', 'Et si on me le vole ?', 'And what if somebody steals it?', 'worry'),
      l('garance', 'Voilà, il est déjà inquiet… Quel nuancier, cet homme !', 'There, he’s worried already… What a colour chart, that man!', 'joy'),
    ],
  }),
  scale('joie', { grey: 'Je suis content.', fr: 'Du sourire au ciel', en: 'From a small nod to a leap in the air.' }, [
    sh('satisfait', 'satisfied', 2, 'c', 'The head is pleased: the work is done, and done well.', 'La cliente est **satisfaite**.', 'The customer is satisfied.', 'm2'),
    sh('joyeux', 'cheerful', 3, 'c', 'One can see it and hear it. Also in *Joyeux Noël !*', 'Rosa chante : elle est toujours **joyeuse**.', 'Rosa is singing: she’s always cheerful.', 'f'),
    sh('ravi', 'delighted', 4, 'c', 'For good news, and for a polite first meeting.', '**Ravi** de vous rencontrer !', 'Delighted to meet you!', 'm'),
    sh('heureux', 'happy', 5, 'c', 'Deep, and it lasts. *Content* is for today, *heureux* for a life.', 'Ils sont **heureux** ensemble depuis trente ans.', 'They have been happy together for thirty years.', 'f2'),
    sh('aux anges', 'over the moon', 6, 'c', '“With the angels”: the feet no longer touch the ground.', 'Elle a eu le poste : elle est **aux anges** !', 'She got the job: she’s over the moon!', 'f'),
    sh('fou de joie', 'wild with joy', 7, 'c', 'Great and sudden. For a woman: *folle de joie*.', 'Tom est **fou de joie** : il a un chien !', 'Tom is wild with joy: he’s got a dog!', 'm2'),
  ]),
  ex('joie', {
    kind: 'pick', title: 'Quelle joie, exactement ?', how: 'Read the situation, and choose the word that fits it.', cards: [
      { front: 'Enchantée, madame. ___ de vous rencontrer.', hint: 'A polite first meeting.', options: ['Folle de joie', 'Ravie', 'Joyeuse'], ok: 1, why: 'At a first meeting, one is *ravi* or *ravie*. The others would be too much.' },
      { front: 'Le client a reçu sa commande à l’heure. Il est ___.', hint: 'The parcel came on time.', options: ['satisfait', 'aux anges', 'fou de joie'], ok: 0, why: 'Everything is as it should be, no more: *satisfait*.' },
      { front: '___ anniversaire, Lou !', hint: 'What one wishes on a birthday.', options: ['Content', 'Satisfait', 'Joyeux'], ok: 2, why: 'In wishes, it is *joyeux*: *joyeux anniversaire, joyeux Noël*.' },
      { front: 'Ils vivent à la campagne depuis dix ans, et ils y sont vraiment ___.', hint: 'It is deep, and it lasts.', options: ['heureux', 'fous de joie', 'satisfaits'], ok: 0, why: 'It has lasted for ten years: *heureux*.' },
      { front: 'Le bébé est né ce matin. La grand-mère ne touche plus terre : elle est ___ !', hint: 'Her feet no longer touch the ground.', options: ['satisfaite', 'aux anges', 'joyeuse'], ok: 1, why: 'She is with the angels: *aux anges*.' },
    ],
  }),
  duel('duel', {
    fr: 'Fâché contre ou fâché avec ?', en: 'One small word, and it is not the same story.',
    sides: [
      side('d-contre', 'fâché contre', 'angry with', 5, 'It happens **now**, and tomorrow it will be over.', 'Je suis **fâché contre** toi : tu as une heure de retard !', 'I’m angry with you: you’re an hour late!', 'm'),
      side('d-avec', 'fâché avec', 'not on speaking terms with', 7, 'They have **quarrelled**: they no longer speak to each other.', 'Elle est **fâchée avec** son frère depuis dix ans.', 'She hasn’t spoken to her brother for ten years.', 'f2'),
    ],
    note: 'Each feeling has its small word: *en colère contre* somebody, *content de* somebody, *inquiet pour* somebody.',
  }),
  ex('duel', {
    kind: 'cross', title: 'Le petit mot qui suit', how: 'Cross out the wrong small word.', items: [
      'Je suis fâché [contre|avec|It is happening now: *fâché contre*.] toi : tu as mangé ma part de gâteau !',
      'Ils sont fâchés [avec|contre|They no longer speak to each other: *fâchés avec*.] leurs voisins et ne leur parlent plus depuis Noël.',
      'Pourquoi es-tu en colère [contre|avec|*En colère* always takes *contre*.] moi ?',
      'La directrice est très contente [de|avec|*Content de*: of a person, a piece of work, an idea.] votre travail.',
      'Il est onze heures et Lou n’est pas rentrée : je suis inquiet [pour|contre|One worries *for* somebody: *inquiet pour*.] elle.',
    ],
  }),
  three('plainte', {
    fr: 'Se plaindre, trois fois', en: 'The same noise, the same anger, and three finishes.',
    rows: [
      { who: 'ines', tone: 'f', to: 'to your brother', ...s('Arrête, tu m’énerves avec ta trompette !', 'Stop it, you’re getting on my nerves with your trumpet!', 'f2', w('énerver', 'to annoy', 5)) },
      { who: 'paul', tone: 'c', to: 'to a neighbour', ...s('Excusez-moi, mais votre musique me dérange.', 'Excuse me, but your music is disturbing me.', 'm2', w('déranger', 'to disturb', 3)) },
      { who: 'garance', tone: 's', to: 'in a letter', ...s('Je tiens à vous faire part de mon mécontentement.', 'I wish to inform you of my dissatisfaction.', 'f', w('le mécontentement', 'dissatisfaction', 6, 's')) },
    ],
    note: 'The more formal the sentence, the calmer it looks. In a letter, *mécontentement* is already real anger.',
  }),
  scale('colere', { grey: 'Je ne suis pas content.', fr: 'La colère monte', en: 'From a dripping tap to a slammed door.' }, [
    sh('agacé', 'irritated', 2, 'c', 'By a small thing that goes on, and on, and on.', 'Je suis **agacée** par ce petit bruit.', 'This little noise is irritating me.', 'f'),
    sh('énervé', 'worked up, annoyed', 3, 'c', 'The word of every day. It means “annoyed”, not “nervous”.', 'Ne réponds pas maintenant, tu es trop **énervé**.', 'Don’t answer now, you’re too worked up.', 'f2'),
    sh('en colère', 'angry', 5, 'c', 'The plain word for real anger.', 'Ma mère est **en colère** contre moi.', 'My mother is angry with me.', 'm'),
    sh('furieux', 'furious', 6, 'c', 'It can be seen from the other side of the street.', 'Rachid est **furieux** : on a rayé son camion !', 'Rachid is furious: somebody has scratched his van!', 'm2'),
    sh('hors de soi', 'beside oneself', 7, 's', 'It follows the person: *hors de moi, hors de lui, hors d’elle*.', 'Il était **hors de lui**, il ne trouvait plus ses mots.', 'He was beside himself, he couldn’t find his words.', 'f'),
  ], pic('b-colere')),
  ex('colere', {
    kind: 'steps', title: 'La trompette du deuxième étage', how: 'A neighbour learns the trumpet. Put Paul’s sentences in order, from the calmest to the angriest.', lines: [
      { text: 'Ce n’est rien, il apprend.', why: 'No anger at all: that is where one starts.' },
      { text: 'Ce petit bruit m’agace un peu.', why: '*Agacer* is the palest shade.' },
      { text: 'Il recommence ! Là, je suis énervé.', why: '*Énervé*: he is getting worked up.' },
      { text: 'Trois heures ! Je suis vraiment en colère.', why: '*En colère*: this is real anger.' },
      { text: 'Je suis furieux : je tape au plafond !', why: '*Furieux*: one hears it in the whole house.' },
    ],
  }),
  scale('fatigue', { grey: 'Je suis fatigué.', fr: 'Au bout du rouleau', en: 'From a yawn to the last drop of strength.' }, [
    sh('avoir sommeil', 'to be sleepy', 2, 'c', 'You need your bed, that is all. In French one *has* sleep.', 'Tu **as sommeil** ? Va te coucher.', 'Are you sleepy? Go to bed.', 'f2'),
    sh('las', 'weary', 4, 's', 'Tired of something that goes on too long. Feminine: *lasse*.', 'Je suis **las** de t’attendre.', 'I am weary of waiting for you.', 'm'),
    sh('crevé', 'dead tired', 5, 'f', '“Punctured”, like a tyre. For friends and family.', 'Je suis **crevée**, je rentre.', 'I’m dead tired, I’m going home.', 'f2'),
    sh('épuisé', 'exhausted', 7, 'c', 'Nothing is left. It is right everywhere, even at work.', 'Après le marathon, il était **épuisé**.', 'After the marathon, he was exhausted.', 'm2'),
  ], tip('*Excited* is not *excité*, which is said of a child who cannot sit still. Say *J’ai hâte !* or *Je suis impatient de partir !*', 'x'), pic('b-epuise')),
  ex('fatigue', {
    kind: 'choose', title: 'Que dit-on vraiment ?', how: 'Choose the sentence that a French person would say.', items: [
      { q: 'Tom se frotte les yeux. Il est neuf heures du soir.', fr: true, options: [
        { text: 'Il est sommeil.', why: 'In French, one *has* sleep: *il a sommeil*.' },
        { text: 'Il est épuisé.', why: 'Far too strong for a child who rubs his eyes at bedtime.' },
        { text: 'Il a sommeil.', why: 'He needs his bed, that is all.', ok: true }] },
      { q: 'Après une semaine terrible, vous parlez à votre directrice.', fr: true, options: [
        { text: 'Je suis crevé.', why: 'It says it well, but *crevé* is for your friends.' },
        { text: 'Je suis épuisé.', why: 'Strong, and right at work too.', ok: true },
        { text: 'Je suis excité.', why: 'It means that you cannot sit still.' }] },
      { q: 'You leave on holiday tomorrow, and you can’t wait.', options: [
        { text: 'J’ai hâte de partir !', why: 'That is how one says that one is excited about something.', ok: true },
        { text: 'Je suis énervé !', why: '*Énervé* means “annoyed”.' },
        { text: 'Je suis las de partir.', why: 'It means “I am tired of leaving”.' }] },
    ],
  }),
  scale('triste', { grey: 'Je suis triste.', fr: 'Quand ça ne va pas', en: 'From a party called off to the end of all hope.' }, [
    sh('déçu', 'disappointed', 2, 'c', 'You had hoped for something, and it did not come.', 'Je suis **déçu** : le concert est annulé.', 'I’m disappointed: the concert has been cancelled.', 'm'),
    sh('avoir le cafard', 'to have the blues', 3, 'f', '“To have the cockroach”: a grey day, without a real reason.', 'Le dimanche soir, j’**ai** toujours **le cafard**.', 'On Sunday evenings, I always have the blues.', 'f2'),
    sh('malheureux', 'unhappy', 5, 'c', 'The opposite of *heureux*: deep, and it lasts.', 'Il est **malheureux** dans ce travail.', 'He’s unhappy in this job.', 'f'),
    sh('bouleversé', 'deeply upset', 6, 'c', 'Turned upside down: by a death, a film, or a letter.', 'Elle est **bouleversée** par cette nouvelle.', 'She’s deeply upset by this news.', 'm2'),
    sh('désespéré', 'in despair', 7, 'c', 'No hope is left. Do not waste it on a lost umbrella.', 'Il a tout perdu, il est **désespéré**.', 'He has lost everything, he’s in despair.', 'f'),
  ], pic('b-cafard')),
  ex('triste', {
    kind: 'match', wide: true, title: 'Une histoire, un sentiment', how: 'Tie each story to what the person feels.', start: 'Touch a story on the left first.', pairs: [
      { left: 'Le pique-nique est annulé à cause de la pluie.', right: 'Les enfants sont déçus.', why: 'They had been looking forward to it: *déçus*.' },
      { left: 'C’est dimanche, il pleut, et personne n’appelle.', right: 'Il a le cafard.', why: 'A grey day, and nothing serious: *le cafard*.' },
      { left: 'Depuis des mois, elle déteste son travail.', right: 'Elle est malheureuse.', why: 'Deep, and it has lasted for months: *malheureuse*.' },
      { left: 'Elle apprend la mort d’un vieil ami.', right: 'Elle est bouleversée.', why: 'The news has turned her world upside down: *bouleversée*.' },
    ],
  }),
  pairs('peur', 'J’ai peur, mais encore ?', 'Before a concert, in the dark or for a child, one is not afraid in the same way.', [
    pr('J’ai un peu peur pour toi.', 'Je suis **inquiet** pour toi.', 'I’m worried about you.', 'inquiet', 'worried', 'm', 2),
    pr('J’ai peur avant de chanter.', 'J’ai **le trac** avant de chanter.', 'I get stage fright before I sing.', 'le trac', 'stage fright', 'f', 4),
    pr('Ce chat a peur de tout.', 'Ce chat est très **craintif**.', 'This cat is very timid.', 'craintif', 'timid', 'm2', 3),
    pr('Oh ! J’ai eu peur !', 'Oh ! Tu m’as **fait sursauter** !', 'Oh! You made me jump!', 'faire sursauter', 'to make somebody jump', 'f2', 5),
    pr('J’ai très peur des serpents.', 'Les serpents me **terrifient**.', 'Snakes terrify me.', 'terrifier', 'to terrify', 'f', 7),
  ]),
  ex('peur', {
    kind: 'fill', title: 'Le soir du concert', how: 'Put the words back in the story.', items: [
      { text: ['Huit heures moins cinq. Paul est [inquiet] : Jeanne n’est pas là. Enfin, elle arrive ! Mais elle a [le trac] et ne veut plus chanter. Soudain, un bruit la fait [sursauter]. Ce n’est que le chat du théâtre, d’habitude si [craintif], qui vient s’asseoir sur ses genoux.'],
        en: ['Paul is worried about her: *inquiet*.', 'Before going on stage: *avoir le trac*.', 'A sudden noise: *faire sursauter*.', 'A cat that is afraid of everything: *craintif*.'], extra: ['aux anges'] },
    ],
  }),
  game('quatre', 'Quatre visages', 'Read the sentence, or listen to it. Then touch the face that has exactly this shade.', 6, {
    rounds: [
      { who: 'diallo', faces: ['smile', 'bliss', 'meh', 'worry'], ...s('Monsieur Diallo est satisfait.', 'Monsieur Diallo is satisfied.', 'f2'), why: 'A small smile is enough: the head is pleased, and the feet stay on the ground.' },
      { who: 'rosa', faces: ['bliss', 'calm', 'smile', 'tired'], ...s('Rosa est aux anges !', 'Rosa is over the moon!', 'm'), why: 'Her eyes are closed, and her smile goes from ear to ear: she is with the angels.' },
      { who: 'garance', faces: ['cross', 'fury', 'sad', 'calm'], ...s('Madame Garance est agacée.', 'Madame Garance is irritated.', 'm2'), why: 'Only the eyebrows move. *Agacé* is the palest shade of anger.' },
      { who: 'rachid', faces: ['fury', 'meh', 'cross', 'sad'], ...s('Rachid est furieux !', 'Rachid is furious!', 'f'), why: 'One can hear him from the other side of the street.' },
      { who: 'lou', faces: ['sad', 'cry', 'smile', 'cross'], ...s('Lou est un peu déçue.', 'Lou is a bit disappointed.', 'f2'), why: 'She had hoped for something, but nobody has died: no tears.' },
      { who: 'paul', faces: ['tired', 'sad', 'oh', 'calm'], ...s('Paul est épuisé.', 'Paul is exhausted.', 'f'), why: 'His eyes close by themselves.' },
    ],
  }),
  repaint('journal', {
    fr: 'Le journal de Basile', en: 'Three days, three feelings, and always the same grey words. Repaint them.', who: 'basile',
    text: [
      rp('Lundi. J’ai un vélo ! Je suis [très content|fou de joie|: great and sudden, like the news.].', 'Monday. I’ve got a bike! I’m wild with joy.', 'm'),
      rp('Mardi. Plus de vélo ! Je suis [pas content|furieux|: one can see it from the other side of the street.]. J’ai cherché partout, je suis [très fatigué|épuisé|: nothing is left.].', 'Tuesday. No more bike! I’m furious. I’ve looked everywhere, I’m exhausted.', 'm'),
      rp('Mercredi. Tom l’avait pris pour faire un tour. Je suis un peu [en colère|agacé|: the palest shade of anger.], c’est tout.', 'Wednesday. Tom had taken it for a ride. I’m a little irritated, that’s all.', 'm'),
    ],
  }),
  end,
);
