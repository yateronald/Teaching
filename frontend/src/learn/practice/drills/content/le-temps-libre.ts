// A2 vocabulary, a workshop: sport, music and hobbies, and the little word after jouer and faire.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'le-temps-libre',
  memo: {
    title: b('One little word: à or de?', 'Un petit mot : à ou de ?'),
    body: b(
      '**Jouer à** + a game, or a sport with a ball or a puck. **Jouer de** + an instrument. **Faire de** + a sport or an activity.\n\nThe little word joins the article: à + le = **au**, à + les = **aux**, de + le = **du**.\n\nTo join a club: **s’inscrire à** un club. You are a beginner: **un débutant**, **une débutante**. You train with a team: **s’entraîner** avec **une équipe**.\n\nTwo words for « free »: **libre** (not busy) and **gratuit** (with nothing to pay).',
      '**Jouer à** + un jeu, ou un sport avec un ballon, une balle… **Jouer de** + un instrument. **Faire de** + un sport ou une activité.\n\nLe petit mot s’attache à l’article : à + le = **au**, à + les = **aux**, de + le = **du**.\n\nPour entrer dans un club : **s’inscrire à** un club. Vous commencez ? Vous êtes **débutant** ou **débutante**. Vous préparez un match : vous **vous entraînez** avec votre **équipe**.\n\nNe confondez pas **libre** (on n’a rien à faire) et **gratuit** (on n’a rien à payer).',
    ),
    table: {
      head: ['', b('With', 'Avec'), b('Examples', 'Exemples')],
      rows: [
        ['jouer à', b('games, ball sports', 'les jeux, les sports de balle'), 'au tennis, aux cartes, à la pétanque'],
        ['jouer de', b('instruments', 'les instruments'), 'du piano, de la guitare'],
        ['faire de', b('sports, activities', 'les sports, les activités'), 'du ski, de la natation, de l’escalade'],
      ],
    },
    examples: [
      { fr: 'Elle joue **du** violon et **au** tennis.', note: b('An instrument, then a sport with a ball.', 'Un instrument, puis un sport de balle.') },
      { fr: 'Je me suis inscrit **à** un cours de danse.', note: b('S’inscrire **à**.', 'S’inscrire **à**.') },
      { fr: 'Tu es **libre** samedi ?', note: b('Are you free on Saturday?', 'Tu n’as rien à faire samedi ?') },
    ],
  },
  steps: [
    {
      kind: 'rank', prompt: b('Brahim has just moved from Tunis to Québec City. At the leisure centre, someone asks him: « Vous faites du sport ? » Put the possible answers in order.', 'Brahim vient de quitter Tunis pour Québec. Au centre de loisirs, on lui demande : « Vous faites du sport ? » Mettez les réponses possibles dans l’ordre.'),
      ends: [b('The least often', 'Le moins souvent'), b('The most often', 'Le plus souvent')],
      items: [
        { fr: 'Je ne fais jamais de sport.', tr: 'I never do any sport.' },
        { fr: 'Je fais rarement du sport.', tr: 'I rarely do sport.' },
        { fr: 'Je fais du sport de temps en temps.', tr: 'I do sport from time to time.' },
        { fr: 'Je fais souvent du sport.', tr: 'I often do sport.' },
        { fr: 'Je fais du sport tous les jours.', tr: 'I do sport every day.' },
      ],
      why: b('**Rarement** is almost never, **de temps en temps** is a little more. After ne… jamais, du sport becomes **de** sport.', '**Rarement**, c’est presque jamais. **De temps en temps**, c’est un peu plus. Après ne… jamais, du sport devient **de** sport.'),
      learn: b('English says « I often play ». In the present, French puts the word after the verb: je joue **souvent** au tennis.', 'Au présent, **souvent** et **rarement** se placent juste après le verbe : je joue **souvent** au tennis.'),
    },
    {
      kind: 'categorize', prompt: b('Brahim reads the list of activities. Sort them.', 'Brahim lit la liste des activités. Classez-les.'),
      buckets: [b('a game', 'un jeu'), b('an instrument', 'un instrument'), b('a sport', 'un sport')],
      items: [
        { text: 'les échecs', bucket: 0 }, { text: 'la trompette', bucket: 1 }, { text: 'la natation', bucket: 2 },
        { text: 'les cartes', bucket: 0 }, { text: 'le violon', bucket: 1 }, { text: 'l’escalade', bucket: 2 },
        { text: 'les dominos', bucket: 0 }, { text: 'la batterie', bucket: 1 }, { text: 'la randonnée', bucket: 2 },
      ],
      explain: b('Now add the verb: jouer **aux** échecs, jouer **de la** trompette, faire **de la** natation. **La randonnée** is hiking, **l’escalade** is climbing.', 'Ajoutez le verbe : jouer **aux** échecs, jouer **de la** trompette, faire **de la** natation. **La randonnée** : marcher longtemps dans la nature. **L’escalade** : monter sur un rocher ou sur un mur.'),
      learn: b('**La batterie** is a drum kit, or the battery of a phone: **jouer de la** batterie, but **charger la** batterie.', '**La batterie** est un instrument, mais aussi une partie du téléphone : on **joue de la** batterie, on **charge la** batterie.'),
    },
    {
      kind: 'cloze', look: 'ad', prompt: b('Here is the poster at the entrance. Choose the right words.', 'Voici l’affiche à l’entrée. Choisissez les bons mots.'),
      text: 'CENTRE DE LOISIRS\n\nVous avez du temps ___ ? Venez nous voir !\n\nMusique : apprenez à jouer ___ la guitare ou du piano, puis entrez dans notre groupe.\n\nSport : faites ___ natation avec nous, le lundi et le jeudi.\n\nJeux : venez jouer ___ échecs le dimanche après-midi.\n\nTous les niveaux sont acceptés, même les ___. Le premier cours est un cours d’___ : vous ne payez rien.\n\n___ : du 2 au 15 septembre, à l’accueil.',
      gaps: [
        { a: 'libre', o: ['libre', 'gratuit', 'vide'], why: b('**Le temps libre**: free time. Gratuit is when you do not pay.', '**Le temps libre** : le temps sans travail. Gratuit veut dire « sans payer ».') },
        { a: 'de', o: ['de', 'à', 'sur'], why: b('An instrument: jouer **de** la guitare.', 'Un instrument : jouer **de** la guitare.') },
        { a: 'de la', o: ['de la', 'à la', 'la'], why: b('An activity: faire **de la** natation.', 'Une activité : faire **de la** natation.') },
        { a: 'aux', o: ['aux', 'des', 'les'], why: b('A game: jouer **aux** échecs.', 'Un jeu : jouer **aux** échecs.') },
        { a: 'débutants', o: ['débutants', 'spectateurs', 'gagnants'], why: b('**Un débutant** is a beginner: that is a level.', '**Un débutant** commence une activité : c’est un niveau.') },
        { a: 'essai', o: ['essai', 'examen', 'effort'], why: b('**Un cours d’essai**: you try it before you decide.', '**Un cours d’essai** : on essaie avant de choisir.') },
        { a: 'Inscriptions', o: ['Inscriptions', 'Instructions', 'Introductions'], why: b('**Les inscriptions**: the days when you can put your name on the list.', '**Les inscriptions** : les jours où on peut mettre son nom sur la liste.') },
      ],
      learn: b('**Libre**: je suis **libre** samedi, I am not busy. **Gratuit**: le concert est **gratuit**, there is nothing to pay.', '**Libre** se dit d’une personne, d’une place ou d’un moment : samedi, je suis **libre**. **Gratuit** se dit d’une chose sans prix.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Where do people do this?', 'Où fait-on cela ?'),
      pairs: [
        ['la natation', 'à la piscine'],
        ['le patin à glace', 'à la patinoire'],
        ['le tennis', 'sur un court'],
        ['le théâtre', 'sur une scène'],
        ['la lecture', 'à la bibliothèque'],
        ['la randonnée', 'en forêt ou en montagne'],
      ],
      learn: b('**Un court** de tennis is the place, **un cours** de tennis is the lesson. The sound is the same.', '**Un court** de tennis est le terrain, **un cours** de tennis est la leçon. On les prononce de la même façon.'),
    },
    {
      kind: 'flash', seconds: 7, prompt: b('Au or du?', 'Au ou du ?'), choices: ['au', 'du'],
      items: [
        { fr: 'Ma sœur joue ___ violon.', a: 1, why: b('An instrument: jouer **du** violon.', 'Un instrument : jouer **du** violon.') },
        { fr: 'Les enfants jouent ___ ballon dans le parc.', a: 0 },
        { fr: 'Nous faisons ___ vélo au bord du fleuve.', a: 1, why: b('With faire, it is **de**: faire **du** vélo.', 'Avec faire, c’est **de** : faire **du** vélo.') },
        { fr: 'Il joue ___ banjo dans un café.', a: 1 },
        { fr: 'Tu veux jouer ___ hockey avec nous ?', a: 0, why: b('A sport with a puck: jouer **au** hockey.', 'Un sport d’équipe, avec un palet : jouer **au** hockey.') },
        { fr: 'On joue ___ tennis à quatre heures ?', a: 0 },
        { fr: 'Elle fait ___ théâtre depuis deux ans.', a: 1 },
        { fr: 'Mon oncle adore jouer ___ poker.', a: 0, why: b('A game: jouer **au** poker.', 'Un jeu : jouer **au** poker.') },
        { fr: 'Qui joue ___ saxophone dans ce groupe ?', a: 1 },
        { fr: 'En janvier, ils font ___ ski près de Québec.', a: 1 },
        { fr: 'Je ne sais pas jouer ___ golf.', a: 0 },
      ],
      learn: b('**Faire de** also works with many instruments and ball sports: je fais **du** piano, je fais **du** tennis.', '**Faire de** marche aussi avec beaucoup d’instruments et de sports de balle : je fais **du** piano, je fais **du** tennis.'),
    },
    {
      kind: 'talk', who: 'L’animatrice', prompt: b('Brahim goes to the desk. Answer for him.', 'Brahim va à l’accueil. Répondez à sa place.'),
      scene: b('Brahim plays the oud, a lute of the Arab world. He would like to make friends, and to know who plays the trumpet above his flat every evening.', 'Brahim joue de l’oud, un luth du monde arabe. Il aimerait se faire des amis, et savoir qui joue de la trompette au-dessus de chez lui, tous les soirs.'),
      turns: [
        { them: 'Bonjour ! Vous cherchez une activité ?' },
        { say: ['Oui, je voudrais m’inscrire au club de musique.', 'Oui, je voudrais inscrire au club de musique.', 'Oui, je voudrais m’écrire au club de musique.'], why: b('To join a club is **s’inscrire**, with me, te, se: je voudrais **m’**inscrire. Écrire is to write.', 'Pour entrer dans un club, on **s’inscrit**, avec me, te, se : je voudrais **m’**inscrire. Écrire a un autre sens.') },
        { them: 'Très bien. Vous jouez d’un instrument ?' },
        { say: ['Oui, je joue de l’oud depuis cinq ans.', 'Oui, je joue à l’oud depuis cinq ans.', 'Oui, je joue l’oud depuis cinq ans.'], why: b('An instrument: jouer **de** l’oud.', 'Un instrument : jouer **de** l’oud.') },
        { them: 'Magnifique ! Et vous faites du sport ?' },
        { say: ['Un peu, je fais de la natation.', 'Un peu, je joue à la natation.', 'Un peu, je joue de la natation.'], why: b('Swimming is not a game: **faire de** la natation.', 'La natation n’est pas un jeu : on dit **faire de** la natation.') },
        { them: 'Le groupe de musique se réunit le mardi soir. Ça vous va ?' },
        { say: ['Parfait, je suis libre le mardi.', 'Parfait, je suis gratuit le mardi.', 'Parfait, je suis vide le mardi.'], why: b('Not busy: **libre**. Gratuit is for things that cost nothing.', 'Il n’a rien à faire : il est **libre**. Gratuit se dit d’une chose qu’on ne paie pas.') },
        { them: 'Vous allez aimer Wendy, notre trompettiste. Elle habite rue Saint-Olivier.' },
        { say: ['Moi aussi ! Et dans mon immeuble, quelqu’un joue de la trompette…', 'Moi aussi ! Et dans mon immeuble, quelqu’un joue à la trompette…', 'Moi aussi ! Et dans mon immeuble, quelqu’un joue la trompette…'], why: b('An instrument: jouer **de la** trompette.', 'Un instrument : jouer **de la** trompette.') },
      ],
      learn: b('**S’inscrire à** un cours: you put your own name on the list. The noun is **une inscription**.', '**S’inscrire à** un cours, c’est donner son nom pour y participer. Le nom est **une inscription**.'),
    },
    {
      kind: 'rewrite', prompt: b('Brahim meets the group. Say it with « jouer » or « faire » and the word in brackets.', 'Brahim rencontre le groupe. Dites-le avec « jouer » ou « faire » et le mot entre parenthèses.'),
      rounds: [
        { from: 'Wendy **est trompettiste**. (la trompette)', start: 'Wendy', answers: ['joue de la trompette', 'fait de la trompette'], why: b('An instrument: **jouer de la** trompette.', 'Un instrument : **jouer de la** trompette.') },
        { from: 'Yolanda et Bao **nagent** le lundi. (la natation)', start: 'Yolanda et Bao', answers: ['font de la natation le lundi'], why: b('**Faire de la** natation: ils **font**.', '**Faire de la** natation : ils **font**.') },
        { from: 'Nous **skions** en famille. (le ski)', start: 'Nous', answers: ['faisons du ski en famille'], why: b('De + le = **du**: faire **du** ski.', 'De + le = **du** : faire **du** ski.') },
        { from: 'Yves est **un bon joueur d’échecs**. (les échecs)', start: 'Yves joue bien', answers: ['aux échecs'], why: b('À + les = **aux**: jouer **aux** échecs.', 'À + les = **aux** : jouer **aux** échecs.') },
      ],
      learn: b('Many names of musicians end in **-iste**: pianiste, guitariste, violoniste. But drums are played by **un batteur**, **une batteuse**.', 'Beaucoup de noms de musiciens se terminent par **-iste** : pianiste, guitariste. Mais à la batterie, c’est **un batteur**, **une batteuse**.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('Two months later, Brahim writes to his brother in Tunis. Put each word in its place. Two are not needed.', 'Deux mois plus tard, Brahim écrit à son frère, à Tunis. Mettez chaque mot à sa place. Deux sont en trop.'),
      text: 'Objet : la trompette du troisième étage\n\nCher Yassine,\n\nTu te souviens de la trompette que j’entendais tous les soirs ? C’était Wendy, du club de musique ! Maintenant, je n’ai plus de problème : nous jouons ensemble. En décembre, nous allons donner notre premier ___ devant cent ___.\n\nWendy m’emmène aussi à la ___ : elle patine comme une championne, et moi, je tombe. Elle m’a même inscrit dans son ___ de hockey, « les Bleus ». Samedi, nous avons joué notre premier ___. Nous n’avons pas marqué un seul but et nous avons ___ neuf à zéro. J’ai adoré !\n\nÀ bientôt,\nBrahim',
      bank: ['gagné', 'inscription'],
      gaps: [
        { a: 'concert', why: b('Musicians **donnent un concert**.', 'Des musiciens **donnent un concert**.') },
        { a: 'spectateurs', why: b('**Les spectateurs** watch and listen.', '**Les spectateurs** regardent et écoutent.') },
        { a: 'patinoire', why: b('You skate, **patiner**, at **la patinoire**.', 'On patine à **la patinoire**.') },
        { a: 'équipe', why: b('People who play together: **une équipe**.', 'Des personnes qui jouent ensemble : **une équipe**.') },
        { a: 'match', why: b('In hockey or football, you play **un match**. In chess, it is une partie.', 'Au hockey ou au football, on joue **un match**. Aux échecs, on joue une partie.') },
        { a: 'perdu', why: b('No goal, and nine for the others: they have **perdu**. The opposite is gagner.', 'Pas un but pour eux, neuf pour les autres : ils ont **perdu**. Le contraire est gagner.') },
      ],
      learn: b('In Québec, **la fin de semaine** is the weekend. In France, people say **le week-end**: for them, la fin de semaine is rather Thursday and Friday.', 'Au Québec, **la fin de semaine**, c’est samedi et dimanche. En France, on dit **le week-end** : la fin de semaine, c’est plutôt jeudi et vendredi.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'A2', fr: 'Ma nièce joue ___ flûte dans l’orchestre de son école.', options: ['de la', 'à la', 'du', 'la'], point: b('Jouer de + instrument', 'Jouer de + instrument'), why: b('An instrument, and flûte is feminine: jouer **de la** flûte.', 'Un instrument, et flûte est féminin : jouer **de la** flûte.') },
      { task: 'gap', level: 'A2', fr: 'Le dimanche, mes grands-parents jouent ___ cartes avec leurs voisins.', options: ['aux', 'des', 'les', 'de'], point: b('Jouer à + game', 'Jouer à + jeu'), why: b('A game, in the plural: jouer **aux** cartes.', 'Un jeu, au pluriel : jouer **aux** cartes.') },
      { task: 'situation', level: 'A2', fr: 'Vous voulez entrer dans un club de photo. À l’accueil, vous dites :', options: ['Je voudrais m’inscrire, s’il vous plaît.', 'Je voudrais m’excuser, s’il vous plaît.', 'Je voudrais me décrire, s’il vous plaît.', 'Je voudrais m’écrire, s’il vous plaît.'], point: b('Joining a club', 'S’inscrire dans un club'), why: b('**S’inscrire**: to put your name down and join.', '**S’inscrire** : donner son nom pour entrer dans un club.') },
      { task: 'same', level: 'A2', fr: 'Samedi après-midi, je **n’ai rien de prévu**.', options: ['suis libre', 'suis gratuit', 'suis pris', 'suis pressé'], point: b('Free time', 'Le temps libre'), why: b('No plans: you are **libre**. **Je suis pris** means the opposite.', 'Vous n’avez pas de projet : vous êtes **libre**. **Je suis pris** veut dire le contraire.') },
      { task: 'error', level: 'A2', fr: '[[Avec son club,]] [[mon frère]] [[joue à la randonnée]] [[tous les dimanches]].', answer: 2, fix: 'fait de la randonnée', point: b('Faire de + activity', 'Faire de + activité'), why: b('An activity, not a game: **faire de la** randonnée.', 'C’est une activité, pas un jeu : **faire de la** randonnée.') },
    ],
  },
};

export default drill;
