// 9. La machine à café: where the firm really speaks, and what its words mean.
import { chapter, end, ex, f, f2, fresque, game, l, lesson, m, m2, mute, p, paper, plate, said, scene, sp, strip, tableau, write } from './make';

export const C09 = chapter('cafe',
  plate('Novembre, 10 h 15. Dehors, le brouillard. Ici, tout le monde.', 'November, a quarter past ten. Outside, the fog. Here, everybody.'),

  scene('soupe', {
    art: 'soupe', fr: 'La touche quatre', en: 'Button number four',
    story: [
      ['Priya appuie sur « café long ». Un liquide vert coule dans le gobelet.', 'Priya presses “long coffee”. Something green runs into the cup.'],
    ],
    lines: [
      l('priya', 'C’est… vert.', 'It’s… green.', 'oh'),
      l('theo', 'Ah, la quatre, c’est la soupe.', 'Ah, number four is the soup.', 'smile'),
      l('solene', 'Depuis 2019. On s’habitue.', 'Since 2019. You get used to it.', 'calm', 'Depuis deux mille dix-neuf. On s’habitue.'),
      l('priya', 'Et pour un café ?', 'And for a coffee?', 'worry'),
      l('karim', 'Pour un café, il faut appuyer sur « thé ».', 'For a coffee, you have to press “tea”.', 'laugh'),
    ],
  }),

  lesson('amorces', 'Parler de rien',
    strip('file'),
    p('To talk about nothing is a craft. One needs a first sentence, and a question.'),
    said(
      f('**Alors**, ce week-end ?', 'So, how was the weekend?', { d: 'Monday only. On Friday: *Des projets pour ce week-end ?*' }),
      m('Il fait un temps **à ne pas mettre un chien dehors** !', 'It’s not fit for a dog out there!', { d: 'The weather: free, inexhaustible, and nobody has ever quarrelled over it.' }),
      f2('**Ça avance**, ton dossier ?', 'How’s your project coming along?', { d: '*Un dossier*: a file, then all the work that goes with it.' }),
      mute('**Et toi**, ça va ?', 'And you, how are you?', { d: 'The two words that people forget. Without them, it is an interview.' }),
    ),
  ),

  ex('amorces', {
    kind: 'choose', title: 'Et la balle revient', how: 'Somebody has begun. Choose the answer that lets the talk go on.',
    items: [
      { q: 'Alors, ce week-end ?', fr: true, options: [{ text: 'Bien.', why: 'Full stop, silence, the noise of the machine.' }, { text: 'Très calme. Et le tien ?', ok: true, why: 'Two words about you, and the ball goes back.' }, { text: 'Samedi, à 8 h, je me lève, puis…', why: 'The coffee will be cold before Sunday.' }] },
      { q: 'Quel temps !', fr: true, options: [{ text: 'M’en parle pas, je suis trempé !', ok: true, why: '*M’en parle pas*: “do not talk to me about it”, that is to say: do.' }, { text: 'C’est la météo.', why: 'Exact. And over.' }, { text: 'Il fait neuf degrés.', why: 'Are you a thermometer?' }] },
      { q: 'Tu as vu le match ?', fr: true, options: [{ text: 'Non.', why: 'One may hate football, and still be nice.' }, { text: 'Le foot, c’est nul.', why: 'Théo has gone back to his desk, sad.' }, { text: 'Non, raconte ! On a gagné ?', ok: true, why: '*Raconte !* One word, and somebody is happy.' }] },
      { q: 'Tu as l’air fatiguée.', fr: true, options: [{ text: 'Une petite nuit. Je survis !', ok: true, why: 'Light, and nobody will ask anything more.' }, { text: 'Toi aussi.', why: 'True, perhaps. But it stings.' }, { text: 'Je te raconte tout ?', why: 'At a quarter past ten, by the machine?' }] },
    ],
  }),

  fresque('cantine', 'cantine', { fr: 'Midi et demi', en: 'The canteen, on a day of fog. The words of the firm are said with the mouth full. Touch a light.' }, {
    hint: 'And at the other end of the table',
    left: [
      sp(94, 186, f2('J’ai le bilan à finir : je mange en dix minutes.', 'I have the accounts to finish: I’ve got ten minutes to eat.', { d: '*Le bilan*: the balance sheet, once a year, and a hard time for everybody. By law, one does not eat at one’s desk in France, as a rule.' })),
      sp(163, 182, m2('Quelqu’un sait qui a mangé mon yaourt ?', 'Does anyone know who ate my yoghurt?', { d: 'The great mystery of all the fridges of the world.' })),
      sp(185, 212, mute('Je suis à plat.', 'I’m completely drained.', { d: 'Like a tyre, or a battery: *à plat*. Bruno has been so since Monday.' })),
      sp(226, 190, f('Je peux m’asseoir avec vous ?', 'Can I sit with you?', { d: 'The answer is always yes. And one says *bon appétit* as one sits down.' })),
      sp(275, 200, f('Je suis charrette, je rends tout ce soir !', 'I’m swamped, I have to hand it all in tonight!', { d: 'Students of architecture used to carry their drawings on *une charrette*, a cart, and finish them on the way.' })),
    ],
    right: [
      sp(21, 197, f2('Qui fait le pont, vendredi ?', 'Who’s taking Friday off?', { d: '*Faire le pont*, “to make the bridge”: Thursday is a holiday, and one also takes the Friday.' })),
      sp(95, 203, m('Moi, je pose deux jours.', 'I’m taking two days off.', { d: '*Poser un jour*: to ask for a day’s leave.' })),
      sp(136, 204, f('Tu veux la moitié de ma mandarine ?', 'Would you like half my mandarin?', { d: 'She came by bicycle, and has not looked at her telephone for an hour.' })),
      sp(218, 204, m('Volontiers ! Tu reviens demain ?', 'I’d love some! Are you coming back tomorrow?', { d: '*Volontiers*: with pleasure. Warmer than *oui*.' })),
      sp(162, 172, f2('Je ne dis rien. Je note.', 'I’m not saying anything. I’m taking note.', { d: 'Odette has seen eleven marriages begin at this table.' })),
    ],
  }),

  ex('argot', {
    kind: 'match', title: 'Le français de la boîte', how: 'On the left, what one hears. On the right, what one would write.', start: 'Begin on the left.', wide: true,
    pairs: [
      { left: 'la boîte', right: 'l’entreprise', why: '*Une bonne boîte*: a good firm. *Une boîte* is also a tin, and a night-club. Listen to the rest.' },
      { left: 'être charrette', right: 'être très en retard', why: 'And work at night. The word comes from the students of architecture.' },
      { left: 'le boulot, le taf', right: 'le travail', why: '*Le boulot* is for everybody, *le taf* is younger.' },
      { left: 'relancer', right: 'demander encore une fois', why: '*Je relance M. Vasseur*: I remind him, politely, for the third time.' },
      { left: 'un tuyau', right: 'une information utile', why: 'A pipe, and what runs through it: a tip.' },
    ],
  }),

  lesson('sujets', 'On en parle, ou pas ?',
    strip('sujets'),
    said(
      m('Les vacances, on peut **en parler** toute l’année.', 'You can talk about holidays all year round.', { d: '*Parler **de** quelque chose*, so *en parler*.' }),
      f2('Le salaire, **ça ne se demande pas**.', 'One doesn’t ask about salary.', { d: '*Ça ne se fait pas, ça ne se dit pas*: it isn’t done.' }),
      f('**Sans indiscrétion**, tu viens d’où ?', 'If you don’t mind my asking, where are you from?', { d: 'It opens a door that the other may close. And *vraiment, d’où ?* is one question too many.' }),
      mute('**Ça ne me regarde pas**, mais…', 'It’s none of my business, but…', { d: 'Then one had better stop at the comma.' }),
      m2('**Je préfère ne pas en parler.**', 'I’d rather not talk about it.', { d: 'Polite, clear, and one owes no reason.' }),
    ),
  ),

  ex('sujets', {
    kind: 'sort', title: 'Avec quelqu’un de nouveau', how: 'First coffee with a new colleague, in France. Does one ask that?', trays: ['Yes, gladly', 'Better not'], fr: true,
    cards: [
      { front: 'Tu gagnes combien ?', back: 'How much do you earn?', tray: 1, why: 'Here, one speaks of money with one’s bank, and in a low voice.' },
      { front: 'Tu as trouvé facilement ?', back: 'Did you find it easily?', tray: 0, why: 'The best first question: everybody has got lost once.' },
      { front: 'Vous votez pour qui ?', back: 'Who do you vote for?', tray: 1, why: 'At dessert, with old friends. And even then.' },
      { front: 'Tu connais un bon resto par ici ?', back: 'Do you know a good restaurant around here?', tray: 0, why: 'You have just made a friend.' },
      { front: 'Pourquoi tu n’as pas d’enfants ?', back: 'Why don’t you have children?', tray: 1, why: 'Never. Nobody. Nowhere.' },
      { front: 'Tu fais du vélo, toi aussi ?', back: 'Do you cycle too?', tray: 0, why: 'There was a helmet on the table: one asks about what one sees.' },
    ],
  }),

  tableau('semaine', 'semaine', { fr: 'Une semaine', en: 'Priya’s diary, a week of November. *Un agenda* is a diary like this one, and not the list of a meeting. Touch a light.' }, [
    sp(130, 60, f('Je relance monsieur Vasseur, sans insister.', 'I’m following up with Mr Vasseur, without pushing.', { d: '*Relancer*: to throw the ball again.' })),
    sp(100, 144, mute('Sport ? J’ai un empêchement.', 'Sports? Something has come up.', { d: '*Un empêchement*: something that prevents one from coming. Here, a sofa.' })),
    sp(214, 82, m('Le onze novembre, c’est férié.', 'The eleventh of November is a public holiday.', { d: '*Un jour férié*. 1918, the end of the war. There are eleven in the year, thirteen in Alsace and Moselle.' })),
    sp(118, 270, f2('« Un petit café ? » : elle veut te parler.', '“A quick coffee?”: she wants to talk to you.', { d: 'A small coffee is never small.' })),
    sp(262, 166, f('Vendredi, je fais le pont !', 'On Friday, I’m taking a long weekend!', { d: 'On her diary, Priya has drawn it.' })),
    sp(180, 264, m2('Un pot, ça se prend debout, avec des chips.', 'You have office drinks standing up, with crisps.', { d: '*Un pot*: drinks at the office, for a birthday, a departure, an arrival. One brings something.' })),
  ]),

  lesson('inviter', 'Ça te dit ?',
    strip('inviter'),
    said(
      f('**Ça te dit**, un verre après le boulot ?', 'Do you fancy a drink after work?', { d: '“Does it say something to you?” No pressure.' }),
      m('**Avec plaisir !** On se retrouve où ?', 'With pleasure! Where shall we meet?', { d: '*Se retrouver*: to meet, when it is planned. By chance: *se croiser*.' }),
      f2('**Ce serait avec joie**, mais je suis prise.', 'I’d have loved to, but I’m busy.', { d: '*Être pris, prise*: not free. No need to say by whom.' }),
      mute('**C’est gentil**, une autre fois peut-être.', 'That’s kind, another time perhaps.', { d: 'Careful: *c’est gentil* often opens a no.' }),
      m2('**On remet ça** à jeudi ?', 'Shall we move it to Thursday?', { d: '*Remettre à*: to put off until. And *on remet ça !*, alone: let us do it again!' }),
    ),
  ),

  ex('inviter', {
    kind: 'order', title: 'Un verre, un jour, une heure', how: 'Invite, accept, decline, put off: one sentence each.',
    items: [
      { words: ['Ça te dirait', 'de déjeuner', 'avec nous ?'], en: 'Would you like to have lunch with us?', why: '*Ça te dirait **de*** + infinitive. The conditional is softer still.' },
      { words: ['Volontiers,', 'à quelle heure', 'vous partez ?'], en: 'Gladly, what time are you leaving?', why: '*À quelle heure* goes before the subject here.' },
      { words: ['J’aurais', 'bien aimé,', 'mais je rentre.'], en: 'I’d have liked to, but I’m going home.', why: '*J’aurais bien aimé*: a regret, and it is a no.' },
      { words: ['Ce n’est que', 'partie', 'remise !'], en: 'We’ll do it another time!', why: '*Partie remise*: the game is only put off.' },
    ],
  }),

  paper('pot', {
    look: 'mail', head: 'It has been sent to everybody at 11.02. At 11.03, the crisps were bought.', hint: 'Touch a line: an invitation has its own grammar.',
    parts: [
      { cls: 'bar', items: [{ fr: 'Nouveau message' }] },
      { cls: 'heads', items: [
        { fr: 'De : Bruno Lemoine' }, { fr: 'À : tous' },
        { fr: 'Objet : 50 ans, déjà !', en: 'Subject: 50 already!', means: 'In France, one organises one’s own *pot*. One brings the cake oneself.' },
      ] },
      { cls: 'text', items: [
        { fr: 'Je vous convie à un petit verre jeudi à 17 h 30.', en: 'I invite you to a little drink on Thursday at 5.30.', means: '*Convier*: to invite, with a bow tie. *Petit* is there for modesty: there will be sixty people.' },
        { fr: 'Pas de cravate, et pas de cadeau.', en: 'No tie, and no present.', means: 'He means it. But an envelope is going round all the same: *une cagnotte*.' },
        { fr: 'Merci de me dire si vous venez, pour les chips.', en: 'Please let me know if you are coming, for the crisps.', means: '***Merci de*** + infinitive: please do. A polite order.' },
        { fr: 'PS : la machine sera débranchée. Il y aura du vrai café.', en: 'P.S. The machine will be unplugged. There will be real coffee.', means: 'Thirty-one answers in four minutes. A record.' },
      ] },
    ],
  }),

  ex('refuser', {
    kind: 'type', title: 'Gentiment, c’est non', how: 'A no in the conditional hurts nobody. Put the verbs in it.',
    items: [
      { q: 'Je ___ avec plaisir, mais je travaille.', verb: 'venir', answers: ['viendrais'], why: '*Je viendrais*: the conditional, one *d* and the endings of the imparfait.' },
      { q: 'J’___ bien aimé rester.', verb: 'avoir', answers: ['aurais'], why: '*J’aurais aimé*: a regret about the past.' },
      { q: 'On ___ se voir jeudi ?', verb: 'pouvoir', answers: ['pourrait'], why: '*On pourrait*, with two *r*’s: a proposal, and not an order.' },
      { q: 'Ça me ___ plaisir, une autre fois.', verb: 'faire', answers: ['ferait'], why: '*Ça me ferait plaisir*: it would make me happy.' },
      { q: 'Il ___ mieux qu’on reporte.', verb: 'valoir', answers: ['vaudrait'], why: '*Il vaudrait mieux que* + subjunctive: we had better.' },
    ],
  }),

  scene('dej', {
    art: 'dej', fr: 'Une assiette et une boîte', en: 'One plate and one box',
    story: [
      ['Karim ne demande jamais rien. Aujourd’hui, il lève la main, comme à l’école.', 'Karim never asks anything. Today, he puts up his hand, as in school.'],
    ],
    lines: [
      l('karim', 'Sans indiscrétion… ça sent quoi ?', 'If you don’t mind my asking… what smells like that?', 'talk'),
      l('priya', 'Le curry de ma mère. Par téléphone.', 'My mother’s curry. By telephone.', 'smile'),
      l('karim', 'Tu m’en laisses une bouchée ?', 'Will you leave me a mouthful?', 'smirk'),
      l('priya', 'Échange contre ta mandarine.', 'In exchange for your mandarin.', 'smirk'),
      l('karim', 'C’est du vol. J’accepte.', 'That’s robbery. I accept.', 'laugh'),
    ],
  }),

  lesson('partir', 'Partir sans disparaître',
    strip('partir'),
    p('To leave without a word is *filer à l’anglaise*, “to run off the English way”, and a small crime.'),
    said(
      f('**Bonne soirée**, à demain !', 'Have a good evening, see you tomorrow!', { d: '*Bonne soirée* on leaving. *Bonsoir*, mostly on arriving.' }),
      m('Allez, **bon courage** !', 'Right, good luck with it all!', { d: 'To those who stay. *Bonne chance* is for an examination.' }),
      m2('**J’y vais**, je suis à la bourre !', 'I’m off, I’m running late!', { d: '*À la bourre*: late, among friends.' }),
      f2('**Bonne continuation** !', 'All the best!', { d: 'Only to somebody one will not see again. Not to a colleague on a Tuesday.' }),
    ),
  ),

  ex('partir', {
    kind: 'fill', title: 'Le bon « bon »', how: 'What do they say at the door? Finish their goodbyes.',
    items: [
      { text: ['Il est 18 h : bonne [soirée] !', 'On est vendredi : bon [week-end] !'], en: ['It’s 6 p.m.: have a good evening!', 'It’s Friday: have a good weekend!'], extra: ['nuit'] },
      { text: ['Tu restes finir ? Bon [courage] !', 'Tu pars en Crète ? Bonnes [vacances] !'], en: ['Are you staying to finish? Hang in there!', 'You’re going to Crete? Have a good holiday!'], extra: ['chance'] },
      { text: ['Tu es malade ? Bon [rétablissement] !', 'Tu quittes la boîte ? Bonne [continuation] !'], en: ['Are you ill? Get well soon!', 'You’re leaving the firm? All the best!'], extra: ['appétit'] },
    ],
  }),

  write('ecrire', 'Votre tour à la machine', 'Somebody new is waiting for a coffee, alone. Go up to them: four sentences, and at least one question.', {
    key: 'cafe-amorce',
    lines: [{ ask: 'Pour commencer', ph: 'Alors, vous… ?' }, { ask: 'Un mot de vous', ph: 'Moi, je…' }, { ask: 'Inviter', ph: 'Ça vous dit de… ?' }, { ask: 'Pour finir', ph: 'Allez, bon…' }],
    model: [
      ['Alors, vous avez trouvé facilement ?', 'So, did you find it easily?'],
      ['Moi, le premier jour, je me suis perdue deux fois.', 'On my first day, I got lost twice.'],
      ['Ça vous dit de déjeuner avec nous ?', 'Would you like to have lunch with us?'],
      ['Allez, bon courage, et évitez la touche quatre !', 'Right, good luck, and stay away from button four!'],
    ],
    tip: 'Say it aloud, once, to the kettle. It never judges.',
  }),

  game('gobelet', 'La machine a compris', 'Say the same thing in plain French. If you are right, the machine gives a coffee. If you are wrong… it is green.', 6, {
    rounds: [
      { who: 'theo', ...m2('Je suis à la bourre !', 'I’m running late!'), q: '', options: ['Je suis en retard.', 'Je suis en vacances.', 'Je suis malade.'], ok: 0, why: '*À la bourre*: late, and running.' },
      { who: 'solene', ...f2('J’ai du pain sur la planche.', 'I have a lot on my plate.'), q: '', options: ['Je fais des sandwichs.', 'J’ai beaucoup de travail.', 'J’ai très faim.'], ok: 1, why: '“Bread on the board”: a great deal to do.' },
      { who: 'karim', ...m('Elle tourne au ralenti, cette boîte.', 'Business is slow in this firm.'), q: '', options: ['L’ascenseur est lent.', 'La machine est en panne.', 'L’entreprise a peu de travail.'], ok: 2, why: '*Tourner au ralenti*: like an engine that is idling.' },
      { who: 'lin', ...f('J’ai eu un bon tuyau.', 'I’ve had a good tip.'), q: '', options: ['On m’a donné une bonne information.', 'On a réparé l’évier.', 'J’ai acheté une pipe.'], ok: 0, why: '*Un tuyau*: a pipe, and a tip.' },
      { who: 'bruno', ...m('Je suis au bout du rouleau.', 'I’m at the end of my tether.'), q: '', options: ['Il n’y a plus de papier.', 'Je suis épuisé.', 'J’ai fini mon travail.'], ok: 1, why: '“At the end of the roll”: no strength left. Offer him a chair.' },
      { who: 'helene', ...f2('On remet ça quand vous voulez.', 'Let’s do it again whenever you like.'), q: '', options: ['Je range tout.', 'Je refuse.', 'Je veux bien recommencer.'], ok: 2, why: '*Remettre ça*: to do it again. Hélène has just drunk a coffee with everybody. A first.' },
    ],
  }),
  end,
);
