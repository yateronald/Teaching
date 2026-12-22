// C1 vocabulary, a workshop: formal verbs and the nouns they go with.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'essuyer-un-refus',
  memo: {
    title: b('In formal French, the noun chooses its verb', 'En langue soignée, c’est le nom qui choisit son verbe'),
    body: b(
      'You can say avoir un refus or faire un bilan. In a letter, a report or an exam, the exact verb is expected: **essuyer un refus**, **dresser un bilan**.\n\nMost of these verbs are not used in their first sense. One **essuie** a table, but also a failure. One **lève** a hand, but also a doubt.\n\nMany pairs have **no article**: rendre visite, tenir parole, prêter serment, prendre acte, porter atteinte. Others keep it: **un** bilan, **un** terme, **l’**espoir.\n\nMind the word that follows: rendre hommage **à**, mettre un terme **à**, prendre acte **de**, rendre compte **de**.',
      'On peut dire avoir un refus ou faire un bilan. Dans un courrier, un rapport ou un examen, on attend le verbe exact : **essuyer un refus**, **dresser un bilan**.\n\nLa plupart de ces verbes ne sont pas pris dans leur sens premier. On **essuie** une table, mais aussi un échec. On **lève** la main, mais aussi un doute.\n\nBeaucoup de ces couples n’ont **pas d’article** : rendre visite, tenir parole, prêter serment, prendre acte, porter atteinte. D’autres le gardent : **un** bilan, **un** terme, **l’**espoir.\n\nAttention au petit mot qui suit : rendre hommage **à**, mettre un terme **à**, prendre acte **de**, rendre compte **de**.',
    ),
    table: {
      head: [b('Verb', 'Verbe'), b('Its partners', 'Ses partenaires')],
      rows: [
        ['essuyer', 'un refus, un échec, des critiques, une perte'],
        ['dresser', 'un bilan, une liste, un constat, un portrait'],
        ['lever', 'un doute, une ambiguïté, une interdiction, la séance'],
        ['nourrir', 'un espoir, un projet, des soupçons'],
        ['rendre', 'hommage, visite, service, justice, compte'],
        ['tenir', 'parole, rancune, tête, compagnie, compte'],
        ['prêter', 'serment, attention, assistance, main-forte'],
      ],
    },
    examples: [
      { fr: 'Le projet a **essuyé** de vives critiques.', note: b('Essuyer: to suffer something unpleasant.', 'Essuyer : subir une chose désagréable.') },
      { fr: 'Cette note **lève** toute ambiguïté.', note: b('Lever: to remove. Soulever is the opposite: to raise.', 'Lever : faire disparaître. Soulever, au contraire, c’est faire apparaître.') },
      { fr: 'Nous **prenons acte de** votre décision.', note: b('We note it officially, without saying that we agree.', 'Nous la notons officiellement, sans dire que nous l’approuvons.') },
    ],
  },
  steps: [
    {
      kind: 'match', frBoth: true, prompt: b('Find each verb its partner.', 'Trouvez le partenaire de chaque verbe.'),
      pairs: [
        ['essuyer', 'un refus'],
        ['dresser', 'un bilan'],
        ['lever', 'une interdiction'],
        ['prêter', 'serment'],
        ['nourrir', 'un espoir'],
        ['tenir', 'parole'],
        ['honorer', 'une dette'],
      ],
      learn: b('**Essuyer** a table is to wipe it. **Essuyer** a refusal is to suffer it: in this sense, only unpleasant things follow.', '**Essuyer** une table, c’est la sécher. **Essuyer** un refus, c’est le subir : dans ce sens, le verbe n’est suivi que de choses désagréables.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('Fabiola runs a storytelling festival in Port-au-Prince. She writes to a foundation. Choose the exact verbs.', 'Fabiola dirige un festival de contes à Port-au-Prince. Elle écrit à une fondation. Choisissez les verbes exacts.'),
      text: 'Madame, Monsieur,\n\nDepuis six ans, notre festival de contes ___ un vif succès auprès des familles de Port-au-Prince.\n\nL’an dernier, nous avons ___ un refus de votre part, faute d’un dossier complet. Nous en avons ___ les leçons : vous trouverez ci-joint un budget détaillé, qui devrait ___ vos derniers doutes.\n\nNous nous engageons à vous ___ compte de chaque dépense.\n\nNous ___ l’espoir de vous compter bientôt parmi nos partenaires et vous prions d’agréer, Madame, Monsieur, nos salutations distinguées.\n\nFabiola Saintil',
      gaps: [
        { a: 'remporte', o: ['remporte', 'gagne', 'atteint'], why: b('**Remporter un succès**, une victoire, un prix. You gagne a match or money.', '**Remporter un succès**, une victoire, un prix. On gagne un match ou de l’argent.') },
        { a: 'essuyé', o: ['essuyé', 'épongé', 'balayé'], why: b('**Essuyer un refus**: to meet with a refusal. One **éponge** a debt and **balaie** an objection.', '**Essuyer un refus** : le subir. On **éponge** une dette, on **balaie** une objection.') },
        { a: 'tiré', o: ['tiré', 'sorti', 'enlevé'], why: b('**Tirer les leçons de** quelque chose: to learn from it.', '**Tirer les leçons de** quelque chose : apprendre de ses erreurs.') },
        { a: 'lever', o: ['lever', 'soulever', 'relever'], why: b('**Lever un doute**: to remove it. Soulever un doute is to raise one.', '**Lever un doute** : le faire disparaître. Soulever un doute, c’est le faire naître.') },
        { a: 'rendre', o: ['rendre', 'donner', 'faire'], why: b('**Rendre compte de**: to report on what you have done.', '**Rendre compte de** : expliquer à quelqu’un ce qu’on a fait.') },
        { a: 'nourrissons', o: ['nourrissons', 'tenons', 'élevons'], why: b('**Nourrir l’espoir de** + infinitive: a formal way to say to hope.', '**Nourrir l’espoir de** + infinitif : une façon soutenue de dire espérer.') },
      ],
      learn: b('One prefix, two opposite results: **soulever un doute** creates it, **lever un doute** removes it.', 'Un préfixe et tout s’inverse : **soulever un doute**, c’est le faire naître, **lever un doute**, c’est le faire disparaître.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('Which verb is missing?', 'Quel verbe manque ?'), choices: ['tenir', 'rendre', 'prêter'],
      items: [
        { fr: 'Il avait promis de venir : il a su ___ parole.', a: 0 },
        { fr: 'Le festival veut ___ hommage aux conteurs disparus.', a: 1 },
        { fr: 'Le ministre n’a pas voulu ___ l’oreille à ces rumeurs.', a: 2, why: b('**Prêter l’oreille à**: to be willing to listen.', '**Prêter l’oreille à** : accepter d’écouter.') },
        { fr: 'Tu ne vas pas me ___ rancune pour dix minutes de retard !', a: 0, why: b('**Tenir rancune à** quelqu’un: to bear a grudge.', '**Tenir rancune à** quelqu’un : ne pas lui pardonner.') },
        { fr: 'Qui peut nous ___ main-forte pour porter ces caisses ?', a: 2, why: b('**Prêter main-forte**: to lend a hand, a strong one.', '**Prêter main-forte** : aider, surtout pour une tâche physique ou difficile.') },
        { fr: 'Je passerai ___ visite à ma tante dimanche.', a: 1, why: b('**Rendre visite à** a person, but **visiter** a place.', '**Rendre visite à** une personne, mais **visiter** un lieu.') },
        { fr: 'Un passant s’est arrêté pour ___ assistance au blessé.', a: 2 },
        { fr: 'Elle est la seule à ___ tête au directeur.', a: 0, why: b('**Tenir tête à** quelqu’un: to stand up to someone.', '**Tenir tête à** quelqu’un : lui résister, ne pas céder.') },
        { fr: 'Reste un peu, tu vas me ___ compagnie.', a: 0 },
        { fr: 'Cette décision vient enfin ___ justice aux victimes.', a: 1, why: b('**Rendre justice à**: to recognise someone’s rights or merit.', '**Rendre justice à** : reconnaître les droits ou le mérite de quelqu’un.') },
        { fr: 'Personne ne semblait ___ attention à l’orage.', a: 2 },
        { fr: 'Pourriez-vous me ___ un petit service ?', a: 1 },
      ],
      learn: b('No article when verb and noun make a single idea: rendre **visite**, tenir **parole**, prêter **attention**. With an adjective, it often comes back: rendre **un** vibrant hommage.', 'Pas d’article quand verbe et nom forment un tout : rendre **visite**, tenir **parole**. Avec un adjectif, il revient souvent : rendre **un** vibrant hommage.'),
    },
    {
      kind: 'odd', prompt: b('Three pairs exist. Which one does not?', 'Trois couples existent. Lequel n’existe pas ?'),
      rounds: [
        { words: ['essuyer une victoire', 'essuyer un échec', 'essuyer des critiques', 'essuyer une tempête'], why: b('You only **essuie** what hurts. A victory: **remporter une victoire**.', 'On n’**essuie** que ce qui fait mal. Une victoire se **remporte**.') },
        { words: ['lever un résultat', 'lever la séance', 'lever une sanction', 'lever un obstacle'], why: b('**Lever** ends or removes something. A result: **obtenir un résultat**.', '**Lever**, c’est mettre fin ou faire disparaître. Un résultat s’**obtient**.') },
        { words: ['dresser une décision', 'dresser une liste', 'dresser un constat', 'dresser un portrait'], why: b('**Dresser** gives a list or a picture of things. A decision: **prendre une décision**.', '**Dresser**, c’est établir point par point. Une décision se **prend**.') },
        { words: ['prendre une erreur', 'prendre acte', 'prendre congé', 'prendre parti'], why: b('A mistake: **commettre une erreur**. **Prendre congé** is to say goodbye, **prendre parti** to take sides.', 'Une erreur se **commet**. **Prendre congé**, c’est dire au revoir, **prendre parti**, c’est choisir un camp.') },
      ],
      learn: b('Looking for the right verb? In the dictionary, look up the noun, not the verb: at **critique** you will find formuler, adresser, essuyer.', 'Vous cherchez le bon verbe ? Dans le dictionnaire, ouvrez l’article du nom : à **critique**, vous trouverez formuler, adresser, essuyer.'),
    },
    {
      kind: 'cloze', look: 'article', prompt: b('The festival is in the local paper. Put each verb in its place. Two are not needed.', 'Le festival est dans le journal. Mettez chaque verbe à sa place. Deux sont en trop.'),
      text: 'Les contes font salle comble\n\nPort-au-Prince. Après avoir ___ deux années difficiles, le festival de contes a ___ son record : 1 800 spectateurs en trois soirs.\n\nSamedi, une panne de courant a ___ la pagaille dans la salle. Le conteur Stanley Féquière a ___ l’occasion pour continuer dans le noir : « On n’a jamais eu besoin de lampes pour raconter. »\n\nLa directrice, Fabiola Saintil, a enfin ___ le silence sur ses projets. Avec trois écoles, elle a ___ les bases d’un festival des enfants.',
      bank: ['gagné', 'coupé'],
      gaps: [
        { a: 'traversé', why: b('**Traverser** une période difficile, une crise: to go through it.', '**Traverser** une période difficile, une crise : la vivre et en sortir.') },
        { a: 'battu', why: b('**Battre un record**: to break a record.', '**Battre un record** : faire mieux que le meilleur résultat connu.') },
        { a: 'semé', why: b('**Semer la pagaille** (everyday), la panique, le doute: to spread it.', '**Semer la pagaille** (langue courante), la panique, le doute : les répandre.') },
        { a: 'saisi', why: b('**Saisir l’occasion**: to seize the opportunity.', '**Saisir l’occasion** : en profiter aussitôt.') },
        { a: 'rompu', why: b('**Rompre le silence**: to speak at last.', '**Rompre le silence** : parler enfin.') },
        { a: 'jeté', why: b('**Jeter les bases de**: to lay the foundations of.', '**Jeter les bases de** : commencer à construire un projet.') },
      ],
      learn: b('English breaks a record, French beats it: **battre un record**. For a silence, a contract or talks, the verb is **rompre**.', 'En français, un record est un adversaire : on le **bat**. Un silence, un contrat ou des négociations se **rompent**.'),
    },
    {
      kind: 'categorize', prompt: b('Read the reports quickly: success or failure?', 'Lisez vite les rapports : réussite ou échec ?'),
      buckets: [b('It went well', 'Tout va bien'), b('It went badly', 'Ça se passe mal')],
      items: [
        { text: 'obtenir gain de cause', bucket: 0 }, { text: 'porter ses fruits', bucket: 0 }, { text: 'faire l’unanimité', bucket: 0 }, { text: 'atteindre son objectif', bucket: 0 }, { text: 'tenir ses engagements', bucket: 0 },
        { text: 'subir un revers', bucket: 1 }, { text: 'accuser un retard', bucket: 1 }, { text: 'tourner court', bucket: 1 }, { text: 'essuyer une perte', bucket: 1 }, { text: 'faire l’objet d’une plainte', bucket: 1 },
      ],
      explain: b('**Obtenir gain de cause**: to win your case. **Porter ses fruits**: to give good results. **Subir un revers**: to have a setback. **Tourner court**: to end too soon, without result.', '**Obtenir gain de cause** : l’emporter dans un conflit. **Porter ses fruits** : donner de bons résultats. **Subir un revers** : connaître un échec. **Tourner court** : s’arrêter trop tôt, sans résultat.'),
      learn: b('**Accuser** does not always accuse: **accuser réception** is to confirm that you have received something, **accuser un retard** is to be behind.', '**Accuser** n’accuse pas toujours : **accuser réception**, c’est confirmer qu’on a reçu un envoi, **accuser un retard**, c’est être en retard.'),
    },
    {
      kind: 'rewrite', prompt: b('Fabiola polishes her annual report. Replace the words in bold: the first letters are given.', 'Fabiola soigne son rapport annuel. Remplacez les mots en gras : les premières lettres sont données.'),
      rounds: [
        { from: 'Nous avons **fait** le bilan de l’année. (dr…)', start: 'Nous avons', answers: ['dressé le bilan de l’année', 'dressé un bilan de l’année'], why: b('**Dresser un bilan**: more exact than faire.', '**Dresser un bilan** : plus précis que faire.') },
        { from: 'Nos partenaires ont **fait ce qu’ils avaient promis**. (t… p…)', start: 'Nos partenaires ont', answers: ['tenu parole', 'tenu leur parole', 'tenu leurs promesses', 'tenu leur promesse'], why: b('**Tenir parole**, with no article, or tenir sa parole, tenir ses promesses.', '**Tenir parole**, sans article, ou bien tenir sa parole, tenir ses promesses.') },
        { from: 'Le musée a **arrêté** cette collaboration. (mis un t…)', start: 'Le musée a', answers: ['mis un terme à cette collaboration'], why: b('**Mettre un terme à**: the preposition à is needed.', '**Mettre un terme à** : n’oubliez pas la préposition à.') },
        { from: 'Nous **espérons** revenir. (nourrissons l’…)', start: 'Nous', answers: ['nourrissons l’espoir de revenir'], why: b('Espérer + infinitive, but nourrir l’espoir **de** + infinitive.', 'Espérer + infinitif, mais nourrir l’espoir **de** + infinitif.') },
      ],
      learn: b('Three registers for one end: **mettre un terme à** (formal), **mettre fin à** (neutral), **mettre le holà à** (everyday, to stop an abuse).', 'Trois registres pour arrêter : **mettre un terme à** (soutenu), **mettre fin à** (neutre), **mettre le holà à** (courant, contre un abus).'),
    },
    {
      kind: 'talk', who: 'Frantz Vilsaint', prompt: b('The foundation calls Fabiola. Speak for her, with the right pairs.', 'La fondation appelle Fabiola. Parlez à sa place, avec les bons couples de mots.'),
      scene: b('Frantz Vilsaint decides who gets the money. He likes precise people.', 'Frantz Vilsaint décide des subventions. Il aime les gens précis.'),
      turns: [
        { them: 'Bonjour Madame. Votre dossier est arrivé ce matin, et il est complet.' },
        { say: ['Merci d’en accuser réception si vite.', 'Merci d’en accuser le reçu si vite.', 'Merci d’en faire la réception si vite.'], why: b('**Accuser réception de**: to confirm that you have received something.', '**Accuser réception de** : confirmer qu’on a bien reçu un envoi.') },
        { them: 'Un point nous gêne : la ligne « transports » n’est pas claire.' },
        { say: ['Permettez-moi de lever cette ambiguïté.', 'Permettez-moi de soulever cette ambiguïté.', 'Permettez-moi d’élever cette ambiguïté.'], why: b('**Lever une ambiguïté**: to make things clear. Soulever would create the problem.', '**Lever une ambiguïté** : rendre les choses claires. Soulever poserait le problème au lieu de le régler.') },
        { them: 'Vous aviez aussi annoncé mille spectateurs.' },
        { say: ['Et nous avons tenu parole : ils étaient 1 800.', 'Et nous avons pris parole : ils étaient 1 800.', 'Et nous avons rendu parole : ils étaient 1 800.'], why: b('**Tenir parole**: to keep your promise. Prendre **la** parole is to start speaking.', '**Tenir parole** : faire ce qu’on a promis. Prendre **la** parole, c’est commencer à parler.') },
        { them: 'Et si nous ne payions que la moitié ?' },
        { say: ['Nous en prendrions acte et réduirions le programme.', 'Nous en prendrions action et réduirions le programme.', 'Nous en mettrions acte et réduirions le programme.'], why: b('**Prendre acte de**: to note a decision officially.', '**Prendre acte de** : noter officiellement une décision.') },
        { them: 'Rassurez-vous : c’est oui, et pour la totalité.' },
        { say: ['Merci ! Nous ferons honneur à votre confiance.', 'Merci ! Nous ferons l’honneur de votre confiance.', 'Merci ! Nous rendrons honneur de votre confiance.'], why: b('**Faire honneur à**: to prove worthy of.', '**Faire honneur à** : se montrer digne de.') },
      ],
      learn: b('**Prendre acte de** is polite but cool: I note your decision, I do not say that I approve of it.', '**Prendre acte de** est poli mais froid : je note votre décision, je ne dis pas que je l’approuve.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'C1', fr: 'Le ministre a ___ acte de la démission de son conseiller.', options: ['pris', 'fait', 'mis', 'tenu'], point: b('Pairs without an article', 'Les couples sans article'), why: b('**Prendre acte de**: to note officially. **Faire acte de** goes with candidature, présence or autorité.', '**Prendre acte de** : noter officiellement. **Faire acte de** se dit avec candidature, présence ou autorité.') },
      { task: 'same', level: 'C1', fr: 'L’équipe a **essuyé** une lourde défaite.', options: ['subi', 'évité', 'effacé', 'vengé'], point: b('Figurative verbs', 'Les verbes au sens figuré'), why: b('**Essuyer une défaite**: to suffer it.', '**Essuyer une défaite** : la subir.') },
      { task: 'gap', level: 'C1', fr: 'Par ses questions, l’avocate a ___ le doute dans l’esprit des jurés.', options: ['semé', 'récolté', 'arrosé', 'creusé'], point: b('Words that go together', 'Les mots qui vont ensemble'), why: b('**Semer le doute**: to make people hesitate.', '**Semer le doute** : faire hésiter ceux qui étaient sûrs.') },
      { task: 'error', level: 'C1', fr: '[[Le maire]] [[a tenu hommage]] [[aux bénévoles]] [[du festival]].', answer: 1, fix: 'a rendu hommage', point: b('Tenir, rendre, prêter', 'Tenir, rendre, prêter'), why: b('**Rendre hommage à**. One **tient** parole or rancune.', '**Rendre hommage à**. On **tient** parole ou rancune.') },
      { task: 'gap', level: 'C1', fr: 'Ces accusations sans preuve portent ___ à sa réputation.', options: ['atteinte', 'attaque', 'blessure', 'dégât'], point: b('Pairs without an article', 'Les couples sans article'), why: b('**Porter atteinte à**: to damage. Also: porter préjudice à.', '**Porter atteinte à** : abîmer, menacer. On dit aussi porter préjudice à.') },
      { task: 'situation', level: 'C1', fr: 'Vous confirmez à un client l’arrivée de son courrier. Vous écrivez :', options: ['Nous accusons réception de votre courrier du 3 mars.', 'Nous accusons votre courrier reçu le 3 mars.', 'Nous rendons réception de votre courrier du 3 mars.', 'On a bien eu votre lettre du 3 mars, merci !'], point: b('Formal letters', 'Les lettres officielles'), why: b('**Accuser réception de** is the set phrase. The last answer is too familiar.', '**Accuser réception de** est la formule attendue. La dernière réponse est trop familière.') },
    ],
  },
};

export default drill;
