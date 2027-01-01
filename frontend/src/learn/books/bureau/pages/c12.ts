// 12. Le toit: she leaves, she thanks, one opens the door to somebody else.
import { chapter, end, ex, f, f2, fresque, game, l, lesson, m, m2, mute, p, paper, plate, said, scene, sp, strip, tableau, write } from './make';

export const C12 = chapter('toit',
  plate('Juin, 21 h 15. Le toit est ouvert. Ce soir, tout le monde est monté.', 'June, 9.15 p.m. The roof is open. Tonight, everybody has come up.'),

  scene('juin', {
    art: 'juin', fr: 'Une semaine plus tôt', en: 'One week earlier',
    story: [
      ['Odette remplit un carton. Sa bouture est devenue un arbre.', 'Odette is filling a box. Her cutting has become a tree.'],
    ],
    lines: [
      l('priya', 'Vous déménagez ?', 'Are you moving out?', 'oh'),
      l('odette', 'Je prends ma retraite. Vendredi.', 'I’m retiring. On Friday.', 'calm'),
      l('priya', 'Et la maison, sans vous ?', 'And the firm, without you?', 'worry'),
      l('odette', 'Elle tient debout. Et vous aussi, maintenant.', 'It stands on its own feet. And so do you, now.', 'smile'),
      l('odette', 'Vendredi soir, sur le toit. Apportez un verre.', 'Friday evening, on the roof. Bring a glass.', 'smirk'),
    ],
  }),

  lesson('pot', 'Quelqu’un s’en va',
    strip('pot2'),
    said(
      m('**On fait une enveloppe** pour Odette.', 'We’re having a collection for Odette.', { d: 'An envelope goes from desk to desk. One puts in what one likes, and nobody looks.' }),
      f('**Tu as signé la carte ?**', 'Have you signed the card?', { d: 'It is passed under the table, and she has seen everything.' }),
      mute('**Vous allez nous manquer.**', 'We’re going to miss you.', { d: 'The other way round from English: *you* are the subject, for you are the one who is missing.' }),
      f2('**Bonne retraite !** Profitez bien !', 'Happy retirement! Enjoy it!', { d: '*Profiter **de***: to make the most of something.' }),
      mute('**Bonne continuation !**', 'All the best for the future!', { d: 'To somebody who changes firms. Never to somebody who retires.' }),
    ),
  ),

  ex('carte', {
    kind: 'choose', title: 'Un mot sur la carte', how: 'Four cards go round. What do you write?',
    items: [
      { q: 'For Odette.', options: [{ text: 'Vous allez nous manquer.', ok: true, why: '*Manquer **à** quelqu’un*: she is the one who will be missing.' }, { text: 'Nous allons vous manquer.', why: 'That says: you are going to miss us. Bold, on a card.' }, { text: 'Bon débarras !', why: 'Good riddance! It is said when a wardrobe leaves.' }] },
      { q: 'A colleague goes to another firm.', options: [{ text: 'Bon courage…', why: 'As if the other firm were a prison.' }, { text: 'Bonne continuation !', ok: true, why: 'The right words, for all those who go on elsewhere.' }, { text: 'Bonne retraite !', why: 'She is thirty-two.' }] },
      { q: 'A customer has been promoted.', options: [{ text: 'Enfin !', why: 'One thinks it. One does not write it.' }, { text: 'Bien joué, chef !', why: 'To a friend, at the bar.' }, { text: 'Toutes mes félicitations.', ok: true, why: '*Féliciter quelqu’un **de*** or ***pour*** quelque chose.' }] },
      { q: 'Luc has a baby daughter.', options: [{ text: 'Félicitations aux heureux parents !', ok: true, why: 'A set phrase, and a pretty one: *heureux* comes before.' }, { text: 'Bon rétablissement !', why: 'Get well soon. A baby is not a cold.' }, { text: 'Bonne journée.', why: 'And good night, above all.' }] },
    ],
  }),

  fresque('terrasse', 'terrasse', { fr: 'Le toit', en: 'Everybody is there, and the evening has lent the sun. Touch a light, and listen.' }, {
    hint: 'The name reads backwards',
    left: [
      sp(46, 218, f2('J’ai acheté le gâteau sans bon de commande !', 'I bought the cake without a purchase order!', { d: 'In sixteen months, it is the first time. She has kept the receipt, all the same.' })),
      sp(110, 222, m('Servez-vous, il en reste !', 'Help yourselves, there’s some left!', { d: '***Il en reste***: there is still some. The opposite: *il n’y en a plus*.' })),
      sp(219, 188, mute('Ne touchez à rien, ça tient.', 'Don’t touch anything, it’s holding.', { d: '*Ça tient*: it holds. Karim has put up a hundred bulbs with one roll of tape.' })),
      sp(268, 226, m2('J’ai signé ce matin : un vrai contrat !', 'I signed this morning: a real contract!', { d: 'He has bought a shirt. And he has said *vous* to Hélène twice, without practising.' })),
      sp(158, 176, mute('On trinque ? À la tienne !', 'Shall we clink glasses? Cheers!', { d: '*Trinquer*: to clink glasses. *À la tienne, à la vôtre, santé*. And one looks the other in the eye.' })),
    ],
    right: [
      sp(56, 220, m('On se marie en septembre.', 'We’re getting married in September.', { d: '*Se marier **avec***. With him, with her. It began with a mandarin.' })),
      sp(108, 220, mute('Tu avais oublié ton parapluie exprès ?', 'Did you forget your umbrella on purpose?', { d: '*Exprès*: on purpose. The *s* is not heard… nor is his answer.' })),
      sp(170, 236, f2('Et de douze.', 'And that makes twelve.', { d: '*Et d’un, et de deux…*: one counts aloud. She had noted it, in November.' })),
      sp(226, 224, f2('Mon père aurait aimé cette soirée.', 'My father would have loved this evening.', { d: '*Aurait aimé*: the conditional past, for those who are no longer there.' })),
      sp(252, 180, m2('C’est… très correct.', 'It’s… very decent.', { d: '*Très*! From M. Vasseur, it is a declaration of love.' })),
    ],
  }),

  lesson('discours', 'Un discours en cinq marches',
    strip('marches5'),
    said(
      f('**Merci à tous d’être là** ce soir.', 'Thank you all for being here tonight.', { d: 'First step: one greets. *Merci **de*** + infinitive.' }),
      mute('**Je serai brève**, c’est promis.', 'I’ll be brief, I promise.', { d: '*Bref, brève*. It is always said, and it makes everybody smile.' }),
      f('**Je me souviens de** ma première soupe.', 'I remember my first soup.', { d: 'Third step: one memory, a real one. Not ten.' }),
      m('**Je tiens à remercier** toute l’équipe.', 'I would like to thank the whole team.', { d: '*Tenir **à*** + infinitive: it matters to me.' }),
      f2('**Levons nos verres !**', 'Let’s raise our glasses!', { d: 'And one stops there. The best speeches end with a noise of glass.' }),
    ),
  ),

  ex('discours', {
    kind: 'order', title: 'Le vent dans les feuilles', how: 'The wind has mixed up the speech. Put each sentence back.',
    items: [
      { words: ['Merci à tous', 'd’être venus', 'ce soir.'], en: 'Thank you all for coming tonight.', why: '*Merci **d’être venus***: it is done, so *être* + *venu*. With an *s*: they are many.' },
      { words: ['Je tiens à', 'remercier', 'Odette.'], en: 'I would like to thank Odette.', why: '*Remercier **quelqu’un***, without *à*.' },
      { words: ['Sans elle,', 'je ne serais pas', 'là.'], en: 'Without her, I would not be here.', why: '*Sans elle*, and then the conditional: it is a hidden *si*.' },
      { words: ['Je lève', 'mon verre', 'à Odette !'], en: 'I raise my glass to Odette!', why: '*Lever son verre **à** quelqu’un*.' },
    ],
  }),

  paper('feuille', {
    look: 'discours', head: 'The sheet of Priya, folded in eight', hint: 'Touch a line. What is crossed out was for her alone.',
    parts: [
      { h: 'Pour Odette', items: [
        { fr: 'Chère Odette, chers amis,', en: 'Dear Odette, dear friends,', means: 'The person of the evening first, and then the others.' },
        { fr: '~Je ne sais pas parler en public.~', en: 'I am no good at speaking in public.', means: 'Never apologise for speaking. She has crossed it out, and she is right.' },
        { fr: 'Il pleuvait, et une seule fenêtre était éclairée.', en: 'It was raining, and only one window was lit.', means: 'The imparfait sets the scene: the rain, the light.' },
        { fr: 'Vous avez levé les yeux.', en: 'You looked up.', means: 'And then the passé composé: somebody does something, and all changes.' },
        { fr: 'Vous ne m’avez jamais dit que j’y arriverais.', en: 'You never told me that I would manage it.', means: '*Arriverais*: the future, seen from the past. *Y arriver*: to manage.' },
        { fr: 'Vous m’avez laissé la porte ouverte.', en: 'You left the door open for me.', means: '*Laisser la porte ouverte*: the real one, and the other one.' },
        { fr: 'Merci pour les clés, et pour les silences.', en: 'Thank you for the keys, and for the silences.', means: '*Merci **pour*** (or *de*) + a thing. *Merci **de*** + a verb.' },
      ] },
    ],
  }),

  ex('merci', {
    kind: 'type', title: 'Merci de quoi ?', how: 'She writes to each of them, the same night. The verb is in brackets.',
    items: [
      { q: 'Merci de m’___ , Karim.', verb: 'aider', answers: ['avoir aidée', 'avoir aidé'], why: 'It is done: *avoir* + *aidé*. With an *e*: Priya is a woman, and *m’* comes before.' },
      { q: 'Merci d’___ si tôt, Théo.', verb: 'venir', answers: ['être venu'], why: '*Venir* goes with *être*: *merci d’**être venu***.' },
      { q: 'Vous allez me ___ , Odette.', verb: 'manquer', answers: ['manquer'], why: '*Aller* + infinitive. *Vous **me** manquez*: I miss you.' },
      { q: 'Je vous ___ de votre confiance.', verb: 'remercier', answers: ['remercie'], why: '*Je vous **remercie** **de*** or ***pour** votre confiance*.' },
      { q: 'Sans vous, je ___ sous la pluie.', verb: 'être', answers: ['serais'], why: 'The conditional: *je **serais*** still down there, reading the advert.' },
    ],
  }),

  scene('parole', {
    art: 'parole', half: 0, fr: 'Quelques mots', en: 'A few words',
    story: [
      ['Priya déplie sa feuille. Le vent la prend. Tant pis : elle la connaît par cœur.', 'Priya unfolds her sheet. The wind takes it. Never mind: she knows it by heart.'],
    ],
    lines: [
      l('priya', 'Il pleuvait. Une seule fenêtre était éclairée.', 'It was raining. Only one window was lit.', 'calm'),
      l('priya', 'C’était la vôtre, Odette.', 'It was yours, Odette.', 'smile'),
      l('theo', 'On avait dit : pas de larmes !', 'We said no tears!', 'worry'),
      l('priya', 'Merci d’avoir laissé la porte ouverte.', 'Thank you for leaving the door open.', 'smile'),
      l('karim', 'À Odette !', 'To Odette!', 'laugh'),
    ],
  }),
  scene('parole-2', {
    art: 'parole', half: 1, fr: '', en: 'She puts down her cup. Silence falls. She has something to say, too', story: [],
    lines: [
      l('odette', 'J’ai une chose à avouer.', 'I have something to confess.', 'calm'),
      l('odette', 'La lampe du hall n’est pas en panne.', 'The lamp in the hall isn’t broken.', 'smirk'),
      l('karim', 'Pardon ? Je l’ai démontée onze fois !', 'Sorry? I’ve taken it apart eleven times!', 'oh'),
      l('odette', 'L’interrupteur est derrière l’accueil.', 'The switch is behind the reception desk.', 'calm'),
      l('karim', 'Depuis quand ?', 'Since when?', 'oh'),
      l('odette', 'Depuis toujours. Personne ne me l’a demandé.', 'Since always. Nobody asked me.', 'smirk'),
    ],
  }),

  lesson('promotion', 'Une plaque sur une porte',
    strip('plaque'),
    said(
      f2('**Je vous confie** le service location.', 'I’m putting you in charge of the rental service.', { d: '*Confier*: one gives what one holds dear. The page she had asked for was a good one.' }),
      f('J’accepte. **Je prends mes fonctions** lundi.', 'I accept. I start in the post on Monday.', { d: '*Prendre ses fonctions*, or *prendre son poste*: the first day.' }),
      m('**C’est mérité.**', 'You deserve it.', { d: 'The best compliment there is, in two words.' }),
      mute('**Je passe la main à** Théo pour les devis.', 'I’m handing the quotes over to Théo.', { d: '*Passer la main*: at cards, one lets the next one play.' }),
      f2('**On peut se tutoyer, maintenant ?**', 'We can say *tu* to each other now, can’t we?', { d: 'Fifteen months after the first *bonjour*. One says yes, and says *vous* by mistake for three weeks.' }),
    ),
  ),

  ex('promotion', {
    kind: 'dial', title: 'Avant, maintenant, après', how: 'Everybody is changing places. When does it happen? Set the hand.',
    items: [
      { q: 'Odette a rendu ses clés.', at: 0, why: '*A rendu*: it is done, and the board is empty.' },
      { q: 'Je suis en train de former Théo.', at: 1, why: '***Être en train de***: at this very moment.' },
      { q: 'Je prends mes fonctions lundi prochain.', at: 2, why: 'The verb is in the present, the date is not.' },
      { q: 'Théo vient de signer son contrat.', at: 0, why: '***Venir de*** + infinitive: just now, and so already past.' },
      { q: 'Il aura bientôt son propre bureau.', at: 2, why: '*Aura*: the future. *Son **propre** bureau*: one of his own.' },
      { q: 'Je m’occupe désormais des locations.', at: 1, why: '*Désormais*: from now on. It has begun.' },
      { q: 'Un nouveau collègue doit arriver sous peu.', at: 2, why: '*Sous peu*: before long. *Doit arriver*: he is expected.' },
    ],
  }),

  tableau('clefs', 'clefs', { fr: 'Les clés', en: 'Thirty years of keys, and one that opens nothing we know of. Touch a light: French hides many things under the doormat.' }, [
    sp(33, 92, m('Le dernier ferme à clé.', 'The last one out locks up.', { d: '*Fermer **à** clé*. The word is written *clé* or *clef*, and the *f* is never heard.' })),
    sp(97, 92, mute('Il y a un double chez Solène.', 'There’s a spare at Solène’s.', { d: '*Un double*: a second key, and the copy of a paper.' })),
    sp(161, 92, f2('Avec le passe, on entre partout.', 'With the master key, you can go anywhere.', { d: '*Un passe*, short for *passe-partout*. She is the only one who has it. Who had it.' })),
    sp(225, 92, m('Ils ont mis la clé sous la porte.', 'They went out of business.', { d: 'The shop is closed, the tenant has gone in the night. It is the sad one.' })),
    sp(33, 154, mute('On livre une fête clé en main.', 'We deliver a ready-to-use party.', { d: '*Clé en main*: one only has to turn the key. The motto of her new service.' })),
    sp(225, 154, f2('Samedi, je prends la clé des champs !', 'On Saturday, I’m off to be free!', { d: '*Prendre la clé des champs*: the key of the fields opens everything. This one has no label.' })),
  ]),

  ex('cles', {
    kind: 'match', title: 'Le trousseau', how: 'A bunch of keys is *un trousseau*. Join each one to what it opens.', start: 'Begin on the left, with a key.', wide: true,
    pairs: [
      { left: 'mettre la clé sous la porte', right: 'fermer son entreprise', why: 'One pushes it under the door, and one does not come back.' },
      { left: 'prendre la clé des champs', right: 'partir, enfin libre', why: 'Odette, on Saturday.' },
      { left: 'un service clé en main', right: 'Tout est prêt.', why: 'One turns the key, and it works.' },
      { left: 'un mot clé', right: 'On le tape pour chercher.', why: 'In a CV too: they are what one looks for first.' },
      { left: 'à la clé', right: 'comme récompense', why: '*Avec une prime **à la clé***: with a bonus at the end of it.' },
    ],
  }),

  scene('ballon', {
    art: 'ballon', fr: 'Le ballon', en: 'The balloon',
    story: [
      ['Les autres dansent. Près du mur, un ballon rouge tire sur sa ficelle.', 'The others are dancing. By the wall, a red balloon is pulling on its string.'],
    ],
    lines: [
      l('priya', 'Et ce ballon, sur l’enseigne, en février ?', 'And that balloon, on the sign, in February?', 'oh'),
      l('odette', 'C’était moi. Personne ne lit les annonces.', 'That was me. Nobody reads adverts.', 'calm'),
      l('odette', 'Mais tout le monde regarde les ballons.', 'But everybody looks at balloons.', 'smirk'),
      l('priya', 'Et maintenant, je le garde ?', 'And now, do I keep it?', 'smile'),
      l('odette', 'Lâchez-le. Il a fini son travail.', 'Let it go. It has done its job.', 'smile'),
    ],
  }),

  write('ecrire', 'Merci, et à bientôt', 'Somebody leaves, or somebody helped you on your first day. Write the card.', {
    key: 'toit-carte',
    lines: [{ ask: 'À qui ?', ph: 'Chère…, cher…,' }, { ask: 'Un souvenir', ph: 'Je me souviens de…' }, { ask: 'Un merci', ph: 'Merci d’avoir…' }, { ask: 'La fin', ph: 'Vous allez…' }],
    model: [
      ['Chère Odette,', 'Dear Odette,'],
      ['Je me souviens de votre sourire, derrière la vitre.', 'I remember your smile behind the window.'],
      ['Merci d’avoir gardé mon CV au sec.', 'Thank you for keeping my CV dry.'],
      ['Vous allez nous manquer. Donnez-nous des nouvelles !', 'We are going to miss you. Keep in touch!'],
    ],
    tip: 'Send it. One regrets the cards that one has not sent, and never the others.',
  }),

  lesson('accueillir', 'À vous d’ouvrir la porte',
    strip('accueil2'),
    p('Monday. A man is standing in the hall, and he is reading the plate of every door. You know that look.'),
    said(
      f('**Bienvenue parmi nous !** Je vous fais visiter ?', 'Welcome to the team! Shall I show you round?', { d: '***Faire visiter** quelque chose à quelqu’un*: to show somebody round.' }),
      m2('**Je suis un peu perdu**, je l’avoue.', 'I’m a bit lost, I admit.', { d: '*Avouer*: to confess. Whoever says it has already found half of the way.' }),
      mute('**C’est normal, au début.** On s’y fait.', 'It’s normal at first. You get used to it.', { d: '*Se faire **à** quelque chose*: to get used to it. *On **s’y** fait*.' }),
      mute('**Il n’y a pas de question bête.**', 'There’s no such thing as a silly question.', { d: 'Example: where is the switch?' }),
    ),
  ),

  ex('accueillir', {
    kind: 'cross', title: 'Bienvenue parmi nous', how: 'Cross out what you would not say to Daniel.',
    items: [
      'Bienvenue [parmi|entre|***Parmi** nous*: one more among many. *Entre nous* is for a secret.] nous !',
      'Je vous fais [visiter|visite|***Faire*** + infinitive. *Rendre visite* is for people.] les bureaux.',
      'N’hésitez pas [à|de|*Hésiter **à***, always.] me poser des questions.',
      'On déjeune [vers|pendant|***Vers** midi*: about noon. *Pendant* needs a length of time.] midi et demi.',
      'Vous allez vous y [faire|aller|***S’y faire***: to get used to it. *Allez-y*: go ahead.] , vous verrez.',
      'Au début, je ne [connaissais|savais|***Connaître** quelqu’un*, and *savoir* + a fact.] personne non plus.',
    ],
  }),

  paper('livret', {
    look: 'fiche', head: 'What Priya has written for the new one, and slipped into his folder', hint: 'Touch a line: you were there, too.',
    parts: [
      { cls: 'top', items: [{ fr: 'Ce qu’on ne m’avait pas dit' }, { fr: 'Pour Daniel, de la part de Priya' }] },
      { items: [
        { fr: 'Pour un café, appuyez sur « thé ».', en: 'For a coffee, press “tea”.', means: 'Button 4 has been soup since 2019. One gets used to it, too.' },
        { fr: 'On dit bonjour à chacun, une fois.', en: 'One says hello to each person, once.', means: 'Twice, and they wonder if you have seen them.' },
        { fr: 'Midi, c’est sacré.', en: 'Lunchtime is sacred.', means: '*C’est sacré*: one does not touch it. Come and eat with us.' },
        { fr: 'Pour Solène : le bon de commande, le rose.', en: 'For Solène: the purchase order, the pink one.', means: '*Un bon* is a paper that gives a right. She has a heart, under the pink.' },
        { fr: 'Karim ne crie pas : il parle au verre.', en: 'Karim is not shouting: he is talking to the glass.', means: 'And the glass answers.' },
        { fr: 'Relisez toujours l’adresse. Toujours.', en: 'Always check the address. Always.', means: '*Relire*: to read again. Ask me about Lille.' },
        { fr: 'L’interrupteur du hall est derrière l’accueil.', en: 'The switch for the hall is behind the reception desk.', means: 'It is the most important line of this book.' },
      ] },
    ],
  }),

  scene('daniel', {
    art: 'daniel', fr: 'Premier jour', en: 'First day',
    story: [
      ['Lundi, 8 h 55. Il fait beau. Dans le hall, la lampe est allumée.', 'Monday, 8.55. The weather is fine. In the hall, the lamp is on.'],
    ],
    lines: [
      l('daniel', 'Bonjour. Daniel Osei. C’est mon premier jour.', 'Hello. Daniel Osei. It’s my first day.', 'smile', 'Bonjour. Daniel Ossé-i. C’est mon premier jour.'),
      l('priya', 'Bienvenue, Daniel. Voici votre badge.', 'Welcome, Daniel. Here’s your badge.', 'smile'),
      l('priya', 'C’est le bon nom. J’ai vérifié.', 'It’s the right name. I checked.', 'smirk'),
      l('daniel', 'Elle est belle, cette lampe.', 'That’s a beautiful lamp.', 'calm'),
      l('priya', 'Elle a toujours marché. Il fallait demander.', 'It has always worked. You just had to ask.', 'smile'),
    ],
  }),

  game('tour', 'La visite', 'Priya is on the telephone: it is up to you to show Daniel round. At each floor, one sentence opens the door.', 6, {
    rounds: [
      { ...mute('Bienvenue ! Je vous fais visiter ?', 'Welcome! Shall I show you round?'), place: 'Le hall', room: 0, q: 'Bonjour, je suis Daniel. C’est mon premier jour.', qen: 'Hello, I’m Daniel. It’s my first day.', options: ['Vous désirez ?', 'Bienvenue ! Je vous fais visiter ?', 'C’est fermé.'], ok: 1, why: 'First *bienvenue*, and then one walks beside him.' },
      { ...mute('Votre bureau est prêt. La chaise aussi !', 'Your desk is ready. And the chair, too!'), place: 'Les bureaux', room: 3, q: 'Et moi, je m’installe où ?', qen: 'And where do I sit?', options: ['Votre bureau est prêt. La chaise aussi !', 'Où vous voulez, c’est petit.', 'On verra demain.'], ok: 0, why: 'You remember. There had been no chair.' },
      { ...mute('Dites : « Ne quittez pas, je me renseigne. »', 'Say: “Hold the line, I’ll find out.”'), place: 'Le téléphone', room: 5, q: 'Si ça sonne, et que je ne sais pas ?', qen: 'What if it rings, and I don’t know?', options: ['Ne répondez pas.', 'Raccrochez doucement.', 'Dites : « Ne quittez pas, je me renseigne. »'], ok: 2, why: '*Se renseigner*: to find out. It is a sentence that saves lives.' },
      { ...mute('Oui ! Posez les questions que personne n’ose poser.', 'Yes! Ask the questions that nobody dares to ask.'), place: 'La réunion', room: 6, q: 'Et en réunion, je peux parler ?', qen: 'And in meetings, may I speak?', options: ['Oui ! Posez les questions que personne n’ose poser.', 'Seulement en juin.', 'Le nouveau prend des notes, c’est tout.'], ok: 0, why: '*Oser* + infinitive, with no *à* and no *de*: to dare. It is the privilege of the first weeks.' },
      { ...mute('Appuyez sur « thé ». Je vous expliquerai.', 'Press “tea”. I’ll explain.'), place: 'La machine à café', room: 8, q: 'Je voudrais un café. J’appuie où ?', qen: 'I’d like a coffee. Which one do I press?', options: ['Sur le 4, évidemment.', 'Appuyez sur « thé ». Je vous expliquerai.', 'Il n’y a pas de café ici.'], ok: 1, why: '*Appuyer **sur***. The 4 is soup, and one learns it only once.' },
      { ...mute('Demain, 9 heures. Et on se tutoie ?', 'Tomorrow at 9. And shall we say tu?'), place: 'Le toit', room: 11, q: 'Merci pour la visite. On se voit demain ?', qen: 'Thanks for the tour. See you tomorrow?', options: ['Si vous êtes encore là.', 'Adieu, Daniel.', 'Demain, 9 heures. Et on se tutoie ?'], ok: 2, why: 'The tour is over. It was your first day, and you did it alone.' },
    ],
  }),
  end,
);
