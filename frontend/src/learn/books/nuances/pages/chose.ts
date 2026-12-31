// 11. Chose, gens, problème, travail, argent, voiture: caramel.
import { chapter, duel, end, ex, game, l, pairs, pic, plate, pr, repaint, rp, s, scale, scene, sh, side, three, tip, w } from './make';

export default chapter('chose',
  plate('Au marché aux puces, chaque objet a un nom. Sauf pour Basile.', 'At the flea market, every object has a name. Except for Basile.'),
  scene('scene', {
    fr: 'Un truc avec des poils', en: 'Paul sells old tools. Basile is looking for… something.', art: 'puces',
    lines: [
      l('paul', 'Vous cherchez quelque chose ?', 'Are you looking for something?', 'smile'),
      l('basile', 'Oui, un truc. Pour faire un machin.', 'Yes, a thingy. To do a whatsit.', 'calm'),
      l('paul', 'Un outil ? Un ustensile ?', 'A tool? A kitchen utensil?', 'think'),
      l('basile', 'Un bidule, avec un manche et des poils.', 'A gizmo, with a handle and bristles.', 'think'),
      l('paul', 'Un pinceau, monsieur. Quel est votre métier ?', 'A paintbrush, sir. What do you do for a living?', 'meh'),
      l('basile', 'Je vends de la peinture.', 'I sell paint.', 'worry'),
    ],
  }),
  scale('chose', { grey: 'C’est une chose.', fr: 'Du truc à l’objet', en: 'From the vaguest word to the most exact.' }, [
    sh('un truc', 'a thingy', 1, 'f', 'For everything whose name one has lost. *Un machin* and *un bidule* are its twins.', 'Passe-moi le **truc**, là !', 'Pass me that thingy, there!', 'f2'),
    sh('des affaires', 'things, belongings', 2, 'c', 'What is yours: clothes, papers, toys. Always in the plural.', 'Range tes **affaires**, on s’en va.', 'Put your things away, we’re leaving.', 'm'),
    sh('un objet', 'an object', 3, 'c', 'One can touch it, lift it, and put it on a table.', 'Cet **objet** a plus de cent ans.', 'This object is over a hundred years old.', 'f'),
    sh('un ustensile', 'a utensil', 4, 'c', 'For the kitchen: a ladle, a whisk, a sieve.', 'Il manque un **ustensile** dans ce tiroir.', 'There’s a utensil missing from this drawer.', 'f2'),
    sh('un outil', 'a tool', 5, 'c', 'For the hands at work: a hammer, a saw, a brush.', 'Il me faut un **outil** plus petit.', 'I need a smaller tool.', 'm2'),
    sh('un appareil', 'a device, a machine', 7, 'c', 'It has a plug, a motor or a screen.', 'Cet **appareil** ne marche plus.', 'This machine doesn’t work any more.', 'm'),
  ]),
  ex('chose', {
    kind: 'pick', title: 'Comment ça s’appelle ?', how: 'Put each thing in the right family.', cards: [
      { front: 'Un marteau, une scie, un pinceau : ce sont des ___.', hint: 'A hammer, a saw, a brush.', options: ['ustensiles', 'appareils', 'outils'], ok: 2, why: 'For the hands at work: *un outil*.' },
      { front: 'Une louche et un fouet : ce sont des ___ de cuisine.', hint: 'A ladle and a whisk.', options: ['ustensiles', 'affaires', 'appareils'], ok: 0, why: 'For the kitchen: *un ustensile*.' },
      { front: 'Le grille-pain fait de la fumée. Débranche cet ___ !', hint: 'The toaster is smoking. Unplug it!', options: ['ustensile', 'appareil', 'outil'], ok: 1, why: 'It has a plug: *un appareil*.' },
      { front: 'Ton sac, tes clés, ton manteau : tu as toutes tes ___ ?', hint: 'Your bag, your keys, your coat.', options: ['affaires', 'outils', 'trucs'], ok: 0, why: 'What is yours: *tes affaires*, in the plural.' },
      { front: 'Comment dit-on ? Tu sais, le ___ pour ouvrir les bouteilles !', hint: 'You have forgotten “corkscrew”.', options: ['meuble', 'truc', 'métier'], ok: 1, why: 'When the name will not come: *un truc*. It is *un tire-bouchon*.' },
    ],
  }),
  duel('duel', {
    fr: 'An ou année ?', en: 'The same twelve months: counted, or lived.',
    sides: [
      side('d-an', 'un an', 'a year (one counts)', 3, 'After a **number**: for an age, or for a length of time.', 'Cette horloge a cent **ans**.', 'This clock is a hundred years old.', 'm2'),
      side('d-annee', 'une année', 'a year (one lives it)', 6, 'With all that **fills** it: good, long, last, whole…', 'Nous avons passé une belle **année**.', 'We’ve had a wonderful year.', 'f'),
    ],
    note: 'Three other couples do the same: *jour, journée*; *soir, soirée*; *matin, matinée*. So *Bonne journée !* and *Bonne année !*',
  }),
  ex('duel', {
    kind: 'cross', title: 'Le temps qu’on compte', how: 'Is it counted, or lived? Cross out the wrong word.', items: [
      'Ma fille a huit [ans|années|An age is a number: *an*.].',
      'Il a plu toute la [journée|jour|The whole of it, from morning to night: *la journée*.].',
      'Je pars dans trois [jours|journées|After a number: *jour*.].',
      'Merci pour cette belle [soirée|soir|One has lived it: *la soirée*.] !',
      'Bonne [année|an|It is a wish for all that will fill it: *Bonne année !*] à tous !',
    ],
  }),
  three('voiture', {
    fr: 'Du garage au tribunal', en: 'One car, and three names for it.',
    rows: [
      { who: 'leo', tone: 'f', to: 'to a friend', ...s('Ma bagnole est encore en panne !', 'My motor’s broken down again!', 'm', w('une bagnole', 'a motor', 3, 'f')) },
      { who: 'jeanne', tone: 'c', to: 'to everybody', ...s('Ma voiture est au garage.', 'My car’s at the garage.', 'f', w('une voiture', 'a car', 5)) },
      { who: 'haddad', tone: 's', to: 'in court', ...s('Votre véhicule gênait la circulation.', 'Your vehicle was obstructing the traffic.', 'f2', w('un véhicule', 'a vehicle', 7, 's')) },
    ],
    note: '*Un véhicule* is any thing on wheels: a van, a bus, a tractor. *Une automobile* is for museums and insurance papers.',
  }),
  ex('voiture', {
    kind: 'sort', fr: true, en: true, title: 'Au café ou au commissariat ?', how: 'Look at the nouns: who is speaking, and where?', trays: ['At the café', 'At the police station'], cards: [
      { front: 'Mon boulot commence à six heures.', back: 'My job starts at six.', tray: 0, why: '*Un boulot* is a matt word: it is for friends.' },
      { front: 'Un individu a quitté les lieux à pied.', back: 'An individual left the premises on foot.', tray: 1, why: '*Un individu*: the police do not know him, and do not trust him.' },
      { front: 'C’est qui, ce mec ?', back: 'Who’s that guy?', tray: 0, why: '*Un mec* is a man, between friends. A woman is *une nana*.' },
      { front: 'Le conducteur du véhicule a pris la fuite.', back: 'The driver of the vehicle fled.', tray: 1, why: '*Un véhicule*: the word of reports.' },
      { front: 'File-moi ce truc !', back: 'Give me that thingy!', tray: 0, why: '*Un truc*, and *filer* for “to give”: matt, twice.' },
    ],
  }),
  scale('travail', { grey: 'J’ai un travail.', fr: 'Du boulot à la vocation', en: 'The same eight hours a day, and four ways to live them.' }, [
    sh('un boulot', 'a job', 2, 'f', 'The word of friends, for a job and for the work itself.', 'J’ai trouvé un **boulot** !', 'I’ve found a job!', 'm'),
    sh('un emploi', 'a job, employment', 3, 'c', 'With a contract: one looks for it, finds it, loses it.', 'Elle cherche un **emploi** stable.', 'She’s looking for a steady job.', 'f2'),
    sh('un métier', 'a trade, a profession', 5, 'c', 'What one has learnt to do, even without a job.', 'Boulanger, c’est un beau **métier**.', 'Being a baker is a fine trade.', 'm2'),
    sh('une vocation', 'a calling', 7, 'c', 'One was born for it, and would do it for nothing.', 'Soigner les gens, c’est sa **vocation**.', 'Caring for people is her calling.', 'f'),
  ], pic('b-travail')),
  pairs('argent', 'Quel argent ?', 'Coins, a month of work, the price of a flat: money has many names.', [
    pr('l’argent, entre amis', 'Je n’ai plus de **fric** !', 'I’m out of cash!', 'du fric', 'cash, dough', 'm', 2, 'f'),
    pr('l’argent qu’on vous rend', 'Voici votre **monnaie**.', 'Here’s your change.', 'la monnaie', 'change', 'f2', 3),
    pr('des pièces et des billets', 'Vous payez en **espèces** ?', 'Are you paying in cash?', 'en espèces', 'in cash', 'f', 4),
    pr('l’argent du travail', 'Mon **salaire** arrive le trente.', 'My salary comes in on the thirtieth.', 'un salaire', 'a salary', 'm2', 6),
    pr('l’argent pour le logement', 'Le **loyer** a encore augmenté.', 'The rent has gone up again.', 'un loyer', 'a rent', 'f2', 7),
  ]),
  scale('gens', { grey: 'Ce sont des gens.', fr: 'Ceux qu’on connaît', en: 'The deeper the colour, the closer the person.' }, [
    sh('une connaissance', 'an acquaintance', 1, 'c', 'One says hello, no more. Feminine, even for a man.', 'Paul ? C’est une **connaissance**.', 'Paul? He’s an acquaintance.', 'm2'),
    sh('un collègue', 'a colleague', 3, 'c', 'One works in the same place. For a woman: *une collègue*.', 'Mes **collègues** déjeunent ensemble.', 'My colleagues have lunch together.', 'f'),
    sh('un copain', 'a mate', 4, 'f', 'For fun. But *mon copain* alone means “my boyfriend”.', 'Je sors avec des **copains**.', 'I’m going out with some mates.', 'm'),
    sh('un ami', 'a friend', 6, 'c', 'One can ring at three in the morning.', 'C’est un **ami** d’enfance.', 'He’s a childhood friend.', 'f2'),
    sh('un proche', 'a loved one', 7, 'c', 'The family, and the friends who are almost family.', 'Elle a réuni tous ses **proches**.', 'She brought all her loved ones together.', 'f'),
  ], tip('*Les gens* are never counted. With a number, say *personnes*: *dix personnes*, not *dix gens*.', 'x'), pic('b-gens-puces')),
  ex('gens', {
    kind: 'fill', title: 'L’anniversaire de Rosa', how: 'Put the nouns back in the story.', items: [
      { text: ['Pour ses soixante ans, Rosa a invité trente [personnes]. Au premier rang, ses [proches] : ses enfants et ses sœurs. À côté, ses [collègues] du restaurant. Et là-bas ? Une vague [connaissance], qui est venue pour le gâteau.'],
        en: ['After a number: *personnes*.', 'The family: *les proches*.', 'From the same restaurant: *les collègues*.', 'One says hello, no more: *une connaissance*.'], extra: ['gens'] },
    ],
  }),
  ex('argent', {
    kind: 'match', title: 'De l’argent, mais lequel ?', how: 'Tie each kind of money to what it is.', start: 'Touch a word on the left first.', pairs: [
      { left: 'le salaire', right: 'chaque mois, pour le travail', why: 'From the person you work for: *le salaire*.' },
      { left: 'le loyer', right: 'chaque mois, pour le logement', why: 'To the owner of the flat: *le loyer*.' },
      { left: 'la monnaie', right: 'ce que le vendeur vous rend', why: '*La monnaie*: also the coins in your pocket.' },
      { left: 'le fric', right: 'l’argent, entre copains', why: 'A matt word, like *un boulot*.' },
    ],
  }),
  scale('probleme', { grey: 'On a un problème.', fr: 'Du souci au désastre', en: 'From a pebble in one’s shoe to the end of the world.' }, [
    sh('un souci', 'a (small) worry', 1, 'c', 'A small problem, said with tact. *Pas de souci !* means “no problem!”', 'On a un petit **souci** avec le four.', 'We have a small problem with the oven.', 'f'),
    sh('un contretemps', 'a hitch, a delay', 3, 's', 'Something that makes one late.', 'Excusez-moi, j’ai eu un **contretemps**.', 'I’m sorry, something came up.', 'm2'),
    sh('un obstacle', 'an obstacle', 4, 'c', 'It stands in the way, and one has to climb over it.', 'Elle a franchi tous les **obstacles**.', 'She has overcome every obstacle.', 'f2'),
    sh('une galère', 'a nightmare, a slog', 6, 'f', 'Long, tiring, and nobody helps.', 'Trouver un appartement, quelle **galère** !', 'Finding a flat is such a nightmare!', 'm'),
    sh('un désastre', 'a disaster', 7, 'c', 'Nothing can be saved.', 'Le dîner a été un **désastre**.', 'The dinner was a disaster.', 'f'),
  ], pic('b-probleme')),
  ex('probleme', {
    kind: 'steps', title: 'Un pique-nique à la campagne', how: 'Everything goes wrong, a little more each time. Put the day in order, from the smallest trouble to the worst.', lines: [
      { text: 'Tout va bien : il fait beau et on a faim.', why: 'No problem at all, for now.' },
      { text: 'Petit souci : on a oublié le sel.', why: '*Un souci* is small.' },
      { text: 'Un contretemps : le train a une heure de retard.', why: '*Un contretemps* makes one late.' },
      { text: 'Quelle galère ! On marche sous la pluie depuis deux heures.', why: '*Une galère* is long and tiring.' },
      { text: 'Un désastre : les vaches ont tout mangé, même la nappe.', why: 'Nothing can be saved: *un désastre*.' },
    ],
  }),
  game('lieux', 'Le bon mot au bon endroit', 'Every place has its words. Look at where we are, and choose the noun.', 6, {
    rounds: [
      { place: 'garage', ask: 'Léo shouts to his friend, under the car.', text: 'Ma ___ est encore en panne !', options: [['bagnole', 'motor'], ['automobile', 'motor car'], ['véhicule', 'vehicle']], ...s('Ma bagnole est encore en panne !', 'My motor’s broken down again!', 'm'), why: 'Between friends, with hands full of oil: *une bagnole*.' },
      { place: 'tribunal', ask: 'The lawyer reads the report aloud.', text: 'Votre ___ gênait la circulation.', options: [['véhicule', 'vehicle'], ['bagnole', 'motor'], ['truc', 'thingy']], ...s('Votre véhicule gênait la circulation.', 'Your vehicle was obstructing the traffic.', 'f2'), why: 'In court, a car becomes *un véhicule*.' },
      { place: 'musee', ask: 'The guide stops before a glass case.', text: 'Cet ___ a plus de cent ans.', options: [['objet', 'object'], ['emploi', 'job'], ['obstacle', 'obstacle']], ...s('Cet **objet** a plus de cent ans.', 'This object is over a hundred years old.', 'f'), why: 'One could lift it and put it on a table: *un objet*.' },
      { place: 'bar', ask: 'Léo comes in, and hugs everybody.', text: 'J’ai trouvé un ___ !', options: [['boulot', 'job'], ['loyer', 'rent'], ['souci', 'worry']], ...s('J’ai trouvé un **boulot** !', 'I’ve found a job!', 'm'), why: 'Good news for friends: *un boulot*.' },
      { place: 'cuisine', ask: 'The cook opens a drawer, and counts.', text: 'Il manque un ___ dans ce tiroir.', options: [['ustensile', 'utensil'], ['outil', 'tool'], ['appareil', 'machine']], ...s('Il manque un **ustensile** dans ce tiroir.', 'There’s a utensil missing from this drawer.', 'f2'), why: 'In a kitchen: *un ustensile*.' },
      { place: 'caisse', ask: 'The customer has paid with a big note.', text: 'Voici votre ___.', options: [['monnaie', 'change'], ['salaire', 'salary'], ['fric', 'dough']], ...s('Voici votre **monnaie**.', 'Here’s your change.', 'f2'), why: 'What the shop gives back: *la monnaie*.' },
    ],
  }),
  repaint('annonce', {
    fr: 'La petite annonce de Basile', en: 'He has bought too many things at the market. Repaint the nouns.', who: 'basile',
    text: [
      rp('À vendre : un [truc|appareil|: it has a plug and a motor.] pour le café. Il a trente [années|ans|: after a number, one counts with *an*.].', 'For sale: a machine for coffee. It is thirty years old.', 'm'),
      rp('Un seul petit [problème|souci|: it is small, and one says it with tact.] : il fait du thé.', 'Just one small problem: it makes tea.', 'm'),
      rp('Prix : dix euros, en [argent|espèces|: coins and notes.] s’il vous plaît.', 'Price: ten euros, in cash please.', 'm'),
    ],
  }),
  end,
);
