// B2 vocabulary, a workshop: law and society, from the complaint to the judgment.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'justice-et-societe',
  memo: {
    title: b('Who does what, and with which verb?', 'Qui fait quoi, et avec quel verbe ?'),
    body: b(
      'Justice words go in pairs: **porter plainte contre** someone, **saisir** a court, **commettre** an offence, **purger** a sentence, **faire appel**.\n\nWatch the small words: **accusé de** vol, **condamné à** une amende, **avoir droit à** un avocat, **avoir le droit de** parler.\n\nThree degrees in French law: **une contravention** (a parking fine), **un délit** (a theft), **un crime** (a murder). The word for all three is **une infraction**.\n\nThe end of the trial: the person is **condamné**, or **relaxé** or **acquitté**, that is, found not guilty.',
      'Les mots de la justice vont par deux : **porter plainte contre** quelqu’un, **saisir** un tribunal, **commettre** une infraction, **purger** une peine, **faire appel**.\n\nAttention aux petits mots : **accusé de** vol, **condamné à** une amende, **avoir droit à** un avocat, **avoir le droit de** parler.\n\nLe droit français connaît trois degrés : **une contravention** (un mauvais stationnement), **un délit** (un vol), **un crime** (un meurtre). Le mot qui les réunit est **une infraction**.\n\nÀ la fin du procès, la personne est **condamnée**, ou bien **relaxée** ou **acquittée**, c’est-à-dire déclarée non coupable.',
    ),
    table: {
      head: [b('Who?', 'Qui ?'), b('What do they do?', 'Que font-ils ?')],
      rows: [
        ['la victime', 'elle porte plainte, elle demande réparation'],
        ['le témoin', 'il témoigne, il raconte ce qu’il a vu'],
        ['l’avocat', 'il conseille, il défend, il plaide'],
        ['le procureur', 'il accuse au nom de la société'],
        ['le juge', 'il rend un jugement, il fixe la peine'],
      ],
    },
    examples: [
      { fr: 'Elle a **porté plainte contre** son voisin.', note: b('Contre + a person. No article before plainte.', 'Contre + une personne. Pas d’article devant plainte.') },
      { fr: 'Il a été condamné à six mois de prison **avec sursis**.', note: b('He does not go to prison, unless he offends again.', 'Il ne va pas en prison, sauf s’il recommence.') },
      { fr: 'Tous les citoyens sont **égaux** devant la loi.', note: b('Égal, égaux, égale, égales.', 'Égal, égaux, égale, égales.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('In the courtroom, everybody has a part. Who does this?', 'Au tribunal, chacun a son rôle. Qui fait cela ?'),
      buckets: ['la victime', 'l’avocat de la défense', 'le juge'],
      items: [
        { text: 'porter plainte', bucket: 0 }, { text: 'raconter son agression', bucket: 0 }, { text: 'subir un préjudice', bucket: 0 },
        { text: 'plaider pour l’accusé', bucket: 1 }, { text: 'conseiller son client', bucket: 1 }, { text: 'préparer la défense', bucket: 1 },
        { text: 'rendre un jugement', bucket: 2 }, { text: 'prononcer la peine', bucket: 2 }, { text: 'condamner à une amende', bucket: 2 },
      ],
      explain: b('The victim suffers **un préjudice** (harm) and **porte plainte**. The lawyer **plaide**. The judge **rend un jugement** and **prononce** the sentence.', 'La victime subit **un préjudice**, c’est-à-dire un dommage, et **porte plainte**. L’avocat **plaide**. Le juge **rend un jugement** et **prononce** la peine.'),
      learn: b('In French law, **un crime** is only the gravest offence, like murder. Stealing a bike is **un délit**, bad parking is **une contravention**.', 'En droit français, **un crime** est seulement l’infraction la plus grave, comme un meurtre. Voler un vélo est **un délit**, mal se garer **une contravention**.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('Fanny’s bike has been stolen. Complete her email to a friend.', 'On a volé le vélo de Fanny. Complétez son mail à un ami.'),
      text: 'Objet : mon vélo, la suite\n\nSalut Samuel,\n\nTu ne devineras jamais. Mardi, on m’a volé mon vélo devant la gare de Dijon. Je suis allée aussitôt ___ plainte au commissariat.\n\nDeux jours plus tard, je vois mon vélo en vente sur Internet, à 80 euros ! La police a retrouvé le vendeur : il est ___ d’avoir volé onze vélos. Il ___ les faits : il les aurait tous trouvés « dans un parc, un dimanche ».\n\nManque de chance pour lui, une voisine a tout vu de sa fenêtre. Elle va ___ au procès. S’il est reconnu coupable, il devra payer une ___.\n\nMon vélo, lui, reste au commissariat : c’est une pièce à ___. Et moi, je vais au travail à pied !\n\nFanny',
      gaps: [
        { a: 'porter', o: ['porter', 'poser', 'mettre'], why: b('**Porter plainte**, or déposer plainte: to report an offence officially.', '**Porter plainte**, ou déposer plainte : signaler officiellement une infraction dont on est victime.') },
        { a: 'soupçonné', o: ['soupçonné', 'douté', 'méfié'], why: b('**Être soupçonné de**: people think he did it. **Se douter** and **se méfier** cannot be used this way in the passive.', '**Être soupçonné de** : on pense qu’il est coupable. **Se douter** et **se méfier** ne s’emploient pas ainsi au passif.') },
        { a: 'nie', o: ['nie', 'renie', 'ment'], why: b('**Nier les faits**: to say that you did not do it. One **renie** a friend or a belief, and mentir takes no direct object.', '**Nier les faits** : dire qu’on n’a rien fait. On renie un ami ou une croyance, et mentir n’a pas de complément direct.') },
        { a: 'témoigner', o: ['témoigner', 'plaider', 'prouver'], why: b('She saw the theft: she is **un témoin**, she **témoigne**. Only a lawyer plaide.', 'Elle a vu le vol : elle est **témoin**, elle **témoigne**. C’est l’avocat qui plaide.') },
        { a: 'amende', o: ['amende', 'amande', 'peine'], why: b('**Une amende**: a fine. Une amande is an almond, and one **purge** une peine.', '**Une amende** : une somme à payer. Une amande, avec un a, se mange, et une peine se purge.') },
        { a: 'conviction', o: ['conviction', 'condamnation', 'conclusion'], why: b('**Une pièce à conviction**: an object kept as evidence, an exhibit.', '**Une pièce à conviction** : un objet gardé comme preuve par la justice.') },
      ],
      learn: b('**Porter plainte** is official: you go to the police. **Se plaindre** is only to complain: about the noise, the weather or your boss.', '**Porter plainte** est un acte officiel, auprès de la police. **Se plaindre**, c’est seulement dire qu’on n’est pas content : du bruit, du temps, de son chef.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Which words go together?', 'Quels mots vont ensemble ?'),
      pairs: [
        ['commettre', 'un délit'],
        ['saisir', 'le tribunal'],
        ['purger', 'une peine'],
        ['faire', 'appel'],
        ['plaider', 'non coupable'],
        ['avoir droit', 'à un avocat'],
      ],
      learn: b('**Avoir droit à** + a noun: j’ai droit **à** un avocat. **Avoir le droit de** + a verb: j’ai le droit **de** me taire.', '**Avoir droit à** + un nom : j’ai droit **à** un avocat. **Avoir le droit de** + un verbe : j’ai le droit **de** me taire.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Good or bad news for the person accused?', 'Bonne ou mauvaise nouvelle pour la personne accusée ?'), choices: [b('Good news', 'Bonne nouvelle'), b('Bad news', 'Mauvaise nouvelle')],
      items: [
        { fr: 'Il est acquitté.', a: 0, why: b('**Acquitté**: found not guilty.', '**Acquitté** : déclaré non coupable.') },
        { fr: 'Il écope de deux ans de prison.', a: 1, why: b('**Écoper de**: to get a punishment, in everyday language.', '**Écoper de** une peine : la recevoir, en langue courante.') },
        { fr: 'Elle est mise en examen.', a: 1, why: b('**Mise en examen**: the judge has serious clues against her. She is still presumed innocent.', '**Mise en examen** : le juge a des indices sérieux contre elle. Elle reste présumée innocente.') },
        { fr: 'La victime retire sa plainte.', a: 0 },
        { fr: 'Elle est mise hors de cause.', a: 0, why: b('**Mettre hors de cause**: to recognise that someone has nothing to do with it.', '**Mettre hors de cause** : reconnaître que la personne n’a rien à voir avec l’affaire.') },
        { fr: 'Il est placé en garde à vue.', a: 1, why: b('**La garde à vue**: the police hold him for questioning.', '**La garde à vue** : la police le retient pour l’interroger.') },
        { fr: 'Elle bénéficie d’un non-lieu.', a: 0, why: b('**Un non-lieu**: the judge decides that there will be no trial.', '**Un non-lieu** : le juge décide qu’il n’y aura pas de procès.') },
        { fr: 'Il est reconnu coupable.', a: 1 },
        { fr: 'Il est remis en liberté.', a: 0 },
        { fr: 'De nouvelles preuves l’accablent.', a: 1, why: b('**Accabler**: here, to weigh heavily against someone.', '**Accabler** quelqu’un : ici, montrer sa culpabilité.') },
      ],
      learn: b('Not guilty has two names: a tribunal correctionnel **relaxe** (for un délit), a cour d’assises **acquitte** (for un crime).', 'Non coupable se dit de deux façons : le tribunal correctionnel **relaxe** (pour un délit), la cour d’assises **acquitte** (pour un crime).'),
    },
    {
      kind: 'rank', prompt: b('Put the punishments in order.', 'Classez les sanctions.'),
      ends: [b('The lightest', 'La plus légère'), b('The heaviest', 'La plus lourde')],
      items: [
        { fr: 'un simple avertissement', tr: 'a simple warning' },
        { fr: 'une amende de 135 euros', tr: 'a fine of 135 euros' },
        { fr: 'six mois de prison avec sursis', tr: 'a six-month suspended sentence' },
        { fr: 'deux ans de prison ferme', tr: 'two years in prison, with no suspension' },
        { fr: 'la réclusion à perpétuité', tr: 'life imprisonment' },
      ],
      why: b('**Avec sursis**: you stay free, unless you offend again. **Ferme**: you really serve the sentence. **À perpétuité**: for life.', '**Avec sursis** : on reste libre, sauf si l’on recommence. **Ferme** : la peine est vraiment exécutée. **À perpétuité** : pour toute la vie.'),
      learn: b('**La peine** has two lives: **une peine de prison** is a sentence, **avoir de la peine** is to be sad. The first may bring the second.', '**La peine** a deux vies : **une peine de prison** est une sanction, **avoir de la peine**, c’est être triste. La première peut causer la seconde.'),
    },
    {
      kind: 'cloze', look: 'notice', prompt: b('A poster in the town hall. Put each word in its place. Two are not needed.', 'Une affiche à la mairie. Mettez chaque mot à sa place. Deux sont en trop.'),
      text: 'Permanence juridique gratuite, Dijon\n\nOn vous refuse un appartement à cause de votre nom ? C’est une ___, et la loi l’interdit.\n\nTous les candidats doivent être traités sur un pied d’___.\n\nNos conseillers sont des ___ : ils vous reçoivent sans être payés, sur leur temps libre. Ils laissent leurs ___ à la porte et vous écoutent avant de donner leur avis.\n\nVous avez ___ à trois rendez-vous par an.\n\nVos revenus sont modestes ? Demandez l’___ juridictionnelle : l’État paiera votre avocat, en totalité ou en partie.',
      bank: ['jury', 'justice'],
      gaps: [
        { a: 'discrimination', why: b('**Une discrimination**: treating someone less well because of their name, age or origin.', '**Une discrimination** : traiter quelqu’un moins bien à cause de son nom, de son âge ou de son origine.') },
        { a: 'égalité', why: b('**Sur un pied d’égalité**: in the same way, with the same rights.', '**Sur un pied d’égalité** : de la même façon, avec les mêmes droits.') },
        { a: 'bénévoles', why: b('**Un bénévole** works for others without being paid.', '**Un bénévole** travaille pour les autres sans être payé.') },
        { a: 'préjugés', why: b('**Un préjugé**: an opinion formed before you know.', '**Un préjugé** : une opinion que l’on a avant de connaître.') },
        { a: 'droit', why: b('**Avoir droit à** + a noun: to be entitled to.', '**Avoir droit à** + un nom : pouvoir demander une chose et l’obtenir.') },
        { a: 'aide', why: b('**L’aide juridictionnelle**: in France, legal aid for people with a low income.', '**L’aide juridictionnelle** : en France, elle paie l’avocat des personnes aux revenus modestes.') },
      ],
      learn: b('**Le droit** is the subject you study, **une loi** is a text voted by Parliament, **un droit** is what you can claim: le droit de vote.', '**Le droit** est la matière qu’on étudie, **une loi** est un texte voté par le Parlement, **un droit** est ce qu’on peut réclamer : le droit de vote.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it with the exact word. Its first letters are given.', 'Dites-le avec le mot précis. Ses premières lettres sont données.'),
      rounds: [
        { from: 'Elle **a dit au juge ce qu’elle avait vu**. (tém…)', start: 'Elle a', answers: ['témoigné', 'témoigné devant le juge', 'témoigné devant le tribunal', 'témoigné en justice', 'témoigné de ce qu’elle avait vu', 'témoigné au tribunal', 'témoigné au procès'], why: b('**Témoigner**: to say in court what you saw or heard.', '**Témoigner** : dire à la justice ce qu’on a vu ou entendu.') },
        { from: '**On n’a pas le droit** de filmer le procès. (int…)', start: 'Il est', answers: ['interdit de filmer le procès'], why: b('**Il est interdit de** + infinitive. The opposite: il est permis de.', '**Il est interdit de** + infinitif. Le contraire : il est permis de.') },
        { from: 'Le tribunal **l’oblige** à payer 500 euros. (cond…)', start: 'Le tribunal le', answers: ['condamne à payer 500 euros', 'condamne à payer une amende de 500 euros', 'condamne à verser 500 euros', 'condamne à 500 euros d’amende', 'condamne à une amende de 500 euros'], why: b('**Condamner à**: note the silent m. The noun is **la condamnation**.', '**Condamner à** : le m ne se prononce pas. Le nom est **la condamnation**.') },
        { from: 'Il **conteste le jugement et demande un second procès**. (fait a…)', start: 'Il', answers: ['fait appel', 'fait appel du jugement', 'fait appel de ce jugement', 'fait appel de la décision', 'fait appel et demande un second procès', 'fait appel du jugement et demande un second procès'], why: b('**Faire appel**, with no article: to ask a higher court to judge again.', '**Faire appel**, sans article : demander à une cour supérieure de juger de nouveau.') },
      ],
      learn: b('Two small words to keep: condamné **à** a punishment, **pour** an offence. Il a été condamné **à** une amende **pour** vol.', 'Deux petits mots à retenir : condamné **à** une peine, **pour** une infraction. Il a été condamné **à** une amende **pour** vol.'),
    },
    {
      kind: 'talk', who: 'Maître Vauthier', prompt: b('Stéphane has received a fine for a car parked in Dijon, on a day when he was in Luxembourg. Speak for him.', 'Stéphane a reçu une amende pour une voiture garée à Dijon, un jour où il était à Luxembourg. Parlez à sa place.'),
      scene: b('Maître Vauthier is a lawyer. Be exact: every word counts.', 'Maître Vauthier est avocate. Soyez précis : chaque mot compte.'),
      turns: [
        { them: 'Asseyez-vous, je vous écoute.' },
        { say: ['On me réclame une amende pour une infraction que je n’ai pas commise.', 'On me réclame une amende pour une effraction que je n’ai pas commise.', 'On me réclame une amende pour une interdiction que je n’ai pas commise.'], why: b('Bad parking is **une infraction**. Une effraction is a break-in, and you cannot commit une interdiction.', 'Mal se garer est **une infraction**. Une effraction, c’est forcer une porte. Et une interdiction ne se commet pas.') },
        { them: 'Pouvez-vous le démontrer ?' },
        { say: ['J’ai une preuve : mon billet de train pour Luxembourg.', 'J’ai une épreuve : mon billet de train pour Luxembourg.', 'J’ai un aveu : mon billet de train pour Luxembourg.'], why: b('**Une preuve** shows the truth. Une épreuve is a test or an ordeal, un aveu is a confession.', '**Une preuve** montre la vérité. Une épreuve est un examen ou un moment difficile, un aveu est la parole de celui qui se reconnaît coupable.') },
        { them: 'Très bien. Vous n’avez rien payé, j’espère ?' },
        { say: ['Non, j’ai préféré contester l’amende.', 'Non, j’ai préféré protester l’amende.', 'Non, j’ai préféré contrarier l’amende.'], why: b('**Contester** une décision, but protester **contre** une décision. Contrarier is to annoy someone.', '**Contester** une décision, mais protester **contre** une décision. Contrarier, c’est ennuyer quelqu’un.') },
        { them: 'Vous avez bien fait : payer, c’est reconnaître l’infraction. Quelqu’un roule sans doute avec une copie de votre plaque.' },
        { say: ['Alors je vais porter plainte contre X.', 'Alors je vais porter plainte à X.', 'Alors je vais faire plainte de X.'], why: b('**Porter plainte contre X**: against a person you cannot name.', '**Porter plainte contre X** : contre une personne dont on ne connaît pas le nom.') },
        { them: 'Exactement. Et si l’administration refuse de vous croire ?' },
        { say: ['Je ne lâcherai pas : je saisirai le tribunal.', 'Je ne lâcherai pas : je prendrai le tribunal.', 'Je ne lâcherai pas : j’attraperai le tribunal.'], why: b('**Saisir un tribunal**: to bring a case before it. Here saisir cannot be replaced by prendre.', '**Saisir un tribunal** : lui demander de juger une affaire. Ici, prendre ne peut pas remplacer saisir.') },
      ],
      learn: b('In French, a lawyer is addressed as **Maître**, man or woman. In a letter, write simply **Maître,** without Monsieur or Madame.', 'On appelle un avocat ou une avocate **Maître**. En tête d’une lettre, on écrit simplement **Maître,** sans Monsieur ni Madame.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B2', fr: 'Nul n’est censé ignorer la ___.', options: ['loi', 'peine', 'police', 'plainte'], point: b('Set phrases of the law', 'Les formules de la justice'), why: b('A famous principle: you cannot say that you did not know **la loi**.', 'Un principe célèbre : on ne peut pas dire qu’on ne connaissait pas **la loi**.') },
      { task: 'gap', level: 'B2', fr: 'Faute de preuves, l’accusée a été ___ : elle est sortie libre du tribunal.', options: ['acquittée', 'condamnée', 'détenue', 'dénoncée'], point: b('The end of a trial', 'La fin d’un procès'), why: b('No evidence, and she is free: **acquittée**, found not guilty.', 'Pas de preuves, et elle est libre : **acquittée**, c’est-à-dire déclarée non coupable.') },
      { task: 'same', level: 'B2', fr: 'Un habitant **a saisi la justice** : le coq de sa voisine chante trop tôt.', options: ['s’est adressé à un tribunal', 'a perdu son procès', 'a rendu un jugement', 'a respecté la loi'], point: b('Words that go together', 'Les mots qui vont ensemble'), why: b('**Saisir la justice**: to take the case to court.', '**Saisir la justice** : porter une affaire devant un tribunal.') },
      { task: 'same', level: 'B2', fr: 'Pour son coq trop bruyant, la voisine a **écopé d’**une amende de 68 euros.', options: ['été condamnée à', 'échappé à', 'contesté', 'été remboursée d’'], point: b('Punishments', 'Les sanctions'), why: b('**Écoper de**: to be given a punishment, in everyday French.', '**Écoper de** : recevoir une sanction, en langue courante.') },
      { task: 'situation', level: 'B2', fr: 'On vous accuse à tort d’avoir rayé une voiture. Vous répondez :', options: ['Je n’y suis pour rien.', 'Je n’y peux rien.', 'Ça ne fait rien.', 'Je n’en ai rien à faire.'], point: b('Saying that you are not responsible', 'Dire qu’on n’est pas responsable'), why: b('**Je n’y suis pour rien**: it is not my doing. Je n’y peux rien: I cannot change it. Ça ne fait rien: it does not matter.', '**Je n’y suis pour rien** : ce n’est pas ma faute. Je n’y peux rien : je ne peux rien y changer. Ça ne fait rien : ce n’est pas grave.') },
      { task: 'gap', level: 'B2', fr: 'Hommes et femmes doivent être ___ devant la loi.', options: ['égaux', 'égales', 'égals', 'égalités'], point: b('Equality', 'L’égalité'), why: b('**Égal** becomes **égaux** in the masculine plural, used for men and women together.', '**Égal** devient **égaux** au masculin pluriel, employé pour un groupe d’hommes et de femmes.') },
    ],
  },
};

export default drill;
