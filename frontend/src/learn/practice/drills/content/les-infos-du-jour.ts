// B1 vocabulary, a workshop: the news, from the first rumour to the evening bulletin.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'les-infos-du-jour',
  memo: {
    title: b('Words to follow the news', 'Des mots pour suivre l’actualité'),
    body: b(
      '**Who receives the news?** Un lecteur reads, un auditeur listens, un téléspectateur watches.\n\n**What do journalists do?** They **mènent** une enquête, **vérifient** a piece of news, **citent** their sources, then **publient** an article or **diffusent** a report.\n\n**How sure is it?** You **confirmez** what is true, you **démentez** what is false. The conditional means that nothing is certain yet: le maire **aurait** démissionné.',
      '**Qui reçoit l’information ?** Un lecteur lit, un auditeur écoute, un téléspectateur regarde.\n\n**Que font les journalistes ?** Ils **mènent** une enquête, **vérifient** une information, **citent** leurs sources, puis **publient** un article ou **diffusent** un reportage.\n\n**Est-ce certain ?** On **confirme** ce qui est vrai, on **dément** ce qui est faux. Le conditionnel montre que rien n’est encore sûr : le maire **aurait** démissionné.',
    ),
    table: {
      head: [b('To talk about', 'Pour parler de'), b('Words you need', 'Mots utiles')],
      rows: [
        [b('the press', 'la presse'), 'la une, un titre, une brève, un quotidien, un hebdomadaire'],
        [b('radio and television', 'la radio et la télévision'), 'une station, une chaîne, une émission, en direct, une rediffusion'],
        [b('where the news comes from', 'l’origine de l’information'), 'une source, un témoin, une dépêche, un sondage'],
        [b('what is not true', 'ce qui n’est pas vrai'), 'une rumeur, une fausse nouvelle, un montage'],
      ],
    },
    examples: [
      { fr: 'Le match est diffusé **en direct**.', note: b('Live. The opposite is en différé.', 'On le voit au moment où il se joue. Le contraire est en différé.') },
      { fr: 'Tu as écouté **les infos** ?', note: b('Everyday French for les informations, les actualités.', 'Dans la langue de tous les jours : les informations, les actualités.') },
      { fr: '**Selon** une source sûre, l’usine va fermer.', note: b('Selon or d’après: you say where the news comes from.', 'Selon ou d’après : on dit d’où vient l’information.') },
    ],
  },
  steps: [
    {
      kind: 'categorize', prompt: b('Radio Bulle, in Grenoble, has a new trainee. Help him sort his vocabulary.', 'Radio Bulle, à Grenoble, accueille un stagiaire. Aidez-le à classer son vocabulaire.'),
      buckets: [b('the press', 'la presse écrite'), b('radio', 'la radio'), b('television', 'la télévision')],
      items: [
        { text: 'un lecteur', bucket: 0 }, { text: 'un quotidien', bucket: 0 }, { text: 'un hebdomadaire', bucket: 0 }, { text: 'un kiosque', bucket: 0 },
        { text: 'un auditeur', bucket: 1 }, { text: 'changer de station', bucket: 1 }, { text: 'une fréquence FM', bucket: 1 },
        { text: 'un téléspectateur', bucket: 2 }, { text: 'changer de chaîne', bucket: 2 }, { text: 'le petit écran', bucket: 2 },
      ],
      explain: b('You change **station** on the radio, **chaîne** on television. **Le petit écran** is television, le grand écran is the cinema.', 'À la radio, on change de **station** ; à la télévision, on change de **chaîne**. **Le petit écran**, c’est la télévision ; le grand écran, c’est le cinéma.'),
      learn: b('**Quotidien**: every day. **Hebdomadaire**: every week. **Mensuel**: every month. They are adjectives too: une réunion **hebdomadaire**.', '**Quotidien** : chaque jour. **Hebdomadaire** : chaque semaine. **Mensuel** : chaque mois. Ce sont aussi des adjectifs : une réunion **hebdomadaire**.'),
    },
    {
      kind: 'cloze', look: 'article', title: b('Radio Bulle, the website', 'Radio Bulle, le site'),
      prompt: b('A strange story reaches the newsroom. Choose the right words.', 'Une drôle d’histoire arrive à la rédaction. Choisissez les bons mots.'),
      text: 'Une marmotte géante dans le tram A ?\n\nUne étrange ___ circule à Grenoble depuis ce matin : une marmotte de deux mètres aurait pris le tram à l’heure de pointe.\n\nUne vidéo de six secondes a déjà été ___ dix mille fois sur les réseaux sociaux. Un ___ de dix-neuf ans affirme même qu’il a cédé sa place à l’animal.\n\nPour l’instant, rien n’est ___ : ni la police ni la mairie n’ont vu de marmotte. Notre journaliste, Eva Rinaldi, ___ l’enquête.\n\nVous étiez dans ce tram ? Écrivez à la ___ !',
      gaps: [
        { a: 'rumeur', o: ['rumeur', 'humeur', 'émission'], why: b('A story that goes round without proof: **une rumeur**. Une humeur is a mood.', 'Une histoire qui circule sans preuve : **une rumeur**. L’humeur est bonne ou mauvaise, selon les jours.') },
        { a: 'partagée', o: ['partagée', 'divisée', 'séparée'], why: b('On social media, you **partage** a video: you send it on to others.', 'Sur les réseaux sociaux, on **partage** une vidéo : on l’envoie à d’autres.') },
        { a: 'témoin', o: ['témoin', 'témoignage', 'sondage'], why: b('**Un témoin** is the person who saw. Un témoignage is what this person says.', '**Un témoin** est la personne qui a vu. Un témoignage, c’est ce qu’elle raconte.') },
        { a: 'confirmé', o: ['confirmé', 'conforme', 'confié'], why: b('Nobody can say that it is true: rien n’est **confirmé**.', 'Personne ne peut dire que c’est vrai : rien n’est **confirmé**.') },
        { a: 'mène', o: ['mène', 'amène', 'ramène'], why: b('**Mener l’enquête**: to investigate. You amène a friend, you ramène a child home.', '**Mener l’enquête** : chercher la vérité. On amène un ami, on ramène un enfant chez lui.') },
        { a: 'rédaction', o: ['rédaction', 'réduction', 'réaction'], why: b('**La rédaction**: the journalists of a newspaper or a radio station.', '**La rédaction** : l’équipe des journalistes d’un journal ou d’une radio.') },
      ],
      learn: b('In the news, the conditional means not confirmed: le voleur **aurait** quitté la ville. People say so, but nobody is sure.', 'Dans la presse, le conditionnel veut dire « pas encore confirmé » : le voleur **aurait** quitté la ville. On le dit, mais on n’en est pas sûr.'),
    },
    {
      kind: 'match', prompt: b('Words of the newsroom: match each one with its meaning.', 'Les mots de la rédaction : associez chacun à son sens.'),
      pairs: [
        ['la une', b('the front page', 'la première page du journal')],
        ['une brève', b('a news item of a few lines', 'une information en quelques lignes')],
        ['un envoyé spécial', b('a reporter sent to the scene', 'un journaliste qui part sur place')],
        ['un sondage', b('an opinion poll', 'des questions posées pour connaître l’opinion des gens')],
        ['un abonné', b('a subscriber', 'une personne qui paie pour recevoir chaque numéro')],
        ['une dépêche', b('a message from a news agency', 'un message envoyé aux journaux par une agence')],
      ],
      learn: b('News can be counted in French: **une** information, **deux** nouvelles. J’ai **une bonne nouvelle** à vous annoncer.', 'En français, on compte les nouvelles : **une** information, **deux** nouvelles. J’ai **une bonne nouvelle** à vous annoncer.'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('Each headline is about something people are saying. Is it confirmed, uncertain or denied?', 'Chaque titre parle d’une information qui circule. Est-elle confirmée, incertaine ou démentie ?'),
      choices: [b('confirmed', 'confirmée'), b('uncertain', 'incertaine'), b('denied', 'démentie')],
      items: [
        { fr: 'La police confirme l’arrestation du voleur.', a: 0 },
        { fr: 'Le voleur aurait passé la nuit dans un musée.', a: 1, why: b('Conditional: **aurait passé**. It is said, not proved.', 'Le conditionnel : **aurait passé**. On le dit, mais ce n’est pas prouvé.') },
        { fr: 'L’annulation du festival ? Une fausse nouvelle : il aura bien lieu.', a: 2, why: b('People said that the festival was cancelled. It is not true.', 'On disait que le festival était annulé. Ce n’est pas vrai.') },
        { fr: 'C’est officiel : la ligne de tram rouvre lundi.', a: 0, why: b('**C’est officiel**: the authorities have said so.', '**C’est officiel** : les responsables l’ont annoncé.') },
        { fr: 'Selon une rumeur, la piscine fermerait en mars.', a: 1, why: b('**Une rumeur** and a conditional: two signs of doubt.', '**Une rumeur** et un conditionnel : deux signes de doute.') },
        { fr: '« Non, la piscine ne fermera pas », répond la mairie.', a: 2, why: b('The town hall **dément** the closure: it says officially that the news is false.', 'La mairie **dément** la fermeture : elle dit officiellement que c’est faux.') },
        { fr: 'Le club pourrait changer d’entraîneur.', a: 1, why: b('**Pourrait**: it is only possible.', '**Pourrait** : c’est seulement possible.') },
        { fr: 'Le club a présenté son nouvel entraîneur ce matin.', a: 0 },
        { fr: 'Cette photo est un montage : la scène n’a jamais eu lieu.', a: 2, why: b('**Un montage**: a picture made from several others.', '**Un montage** : une image fabriquée avec plusieurs photos.') },
        { fr: 'Résultat définitif : Rosa Etcheverry est élue maire.', a: 0 },
      ],
      learn: b('Three verbs to spot in the news: **confirmer** (it is true), **démentir** (it is false), **prétendre** (someone says so, but the journalist doubts it).', 'Trois verbes à repérer : **confirmer** (c’est vrai), **démentir** (c’est faux), **prétendre** (quelqu’un le dit, mais le journaliste en doute).'),
    },
    {
      kind: 'talk', who: 'Un auditeur', prompt: b('The phone rings at Radio Bulle. Answer for Eva.', 'Le téléphone sonne à Radio Bulle. Répondez à la place d’Eva.'),
      scene: b('Eva is looking for the truth about the marmot. This listener seems to know a lot.', 'Eva cherche la vérité sur la marmotte. Cet auditeur semble en savoir beaucoup.'),
      turns: [
        { them: 'Allô, Radio Bulle ? J’appelle pour la marmotte du tram A. J’y étais !' },
        { say: ['Merci d’appeler. Vous avez donc été témoin de la scène ?', 'Merci d’appeler. Vous avez donc été témoignage de la scène ?', 'Merci d’appeler. Vous avez donc été sondage de la scène ?'], why: b('**Être témoin de** quelque chose: to see it happen.', '**Être témoin de** quelque chose : le voir de ses propres yeux.') },
        { them: 'Oui, et je peux tout expliquer. Vous allez publier ça tout de suite ?' },
        { say: ['Pas encore : je dois d’abord vérifier l’information.', 'Pas encore : je dois d’abord répandre l’information.', 'Pas encore : je dois d’abord démentir l’information.'], why: b('First you **vérifie**: you check. Répandre is to spread, démentir is to say that it is false.', 'On **vérifie** d’abord : on cherche si c’est vrai. Répandre, c’est faire circuler. Démentir, c’est dire que c’est faux.') },
        { them: 'Vérifiez, vérifiez ! Je vous donne même mon nom : Grégoire Vial.' },
        { say: ['Merci. Je peux vous citer dans mon article ?', 'Merci. Je peux vous réciter dans mon article ?', 'Merci. Je peux vous dicter dans mon article ?'], why: b('**Citer** quelqu’un: to quote a person. You récite a poem, you dicte a text.', '**Citer** quelqu’un : écrire ses paroles et son nom. On récite un poème, on dicte un texte.') },
        { them: 'Bien sûr ! Et ça passe quand, à la radio ?' },
        { say: ['Ce soir, en direct, au journal de 19 heures.', 'Ce soir, en vie, au journal de 19 heures.', 'Ce soir, à direct, au journal de 19 heures.'], why: b('Live is **en direct**. En vie means alive.', '**En direct** : au moment même. En vie veut dire vivant.') },
        { them: 'Alors voilà : la marmotte, c’était moi, en costume. J’allais au travail !' },
        { say: ['Ça, ça va faire la une !', 'Ça, ça va faire l’une !', 'Ça, ça va faire un une !'], why: b('**Faire la une**: to be on the front page. Always **la**, with no elision.', '**Faire la une** : être en première page. Toujours **la**, sans élision.') },
      ],
      learn: b('**La une** means page number one: that is why the a of la stays. Une photo **à la une**, une affaire qui **fait la une**.', '**La une**, c’est la page numéro un : voilà pourquoi le a de la ne disparaît pas. Une photo **à la une**, une affaire qui **fait la une**.'),
    },
    {
      kind: 'rewrite', prompt: b('Write like a journalist: replace the words in bold with one precise word. Its first letters are given.', 'Écrivez comme un journaliste : remplacez les mots en gras par un mot précis. Ses premières lettres sont données.'),
      rounds: [
        { from: 'Ce magazine **sort** chaque vendredi. (par…)', start: 'Ce magazine', answers: ['paraît chaque vendredi', 'parait chaque vendredi'], why: b('**Paraître**: said of a book or a newspaper that comes out.', '**Paraître** se dit d’un livre ou d’un journal qui sort.') },
        { from: 'La chaîne **passe** un reportage sur les loups. (dif…)', start: 'La chaîne', answers: ['diffuse un reportage sur les loups'], why: b('A channel **diffuse** a programme, a newspaper **publie** an article.', 'Une chaîne **diffuse** une émission, un journal **publie** un article.') },
        { from: 'Le ministre **dit que** cette rumeur **est fausse**. (dém…)', start: 'Le ministre', answers: ['dément cette rumeur', 'dément la rumeur'], why: b('**Démentir** une rumeur, une information. The noun is **un démenti**.', '**Démentir** une rumeur, une information. Le nom est **un démenti**.') },
        { from: 'Elle **paie chaque mois pour recevoir** ce journal. (abon…)', start: 'Elle est', answers: ['abonnée à ce journal'], why: b('**Être abonné à** a newspaper. Elle: **abonnée**.', '**Être abonné à** un journal. Avec elle : **abonnée**.') },
      ],
      learn: b('You subscribe **à** something: je m’abonne **à** ce journal, **à** cette chaîne. To stop, you **résiliez** votre abonnement.', 'On s’abonne **à** quelque chose : je m’abonne **à** ce journal, **à** cette chaîne. Pour arrêter, on **résilie** son abonnement.'),
    },
    {
      kind: 'cloze', look: 'page', title: b('Evening bulletin, 7 p.m.', 'Journal de 19 heures'),
      prompt: b('The truth goes on air. Complete the presenter’s text. Two words are not needed.', 'La vérité passe à l’antenne. Complétez le texte du présentateur. Deux mots sont en trop.'),
      text: 'Bonsoir à toutes et à tous. La marmotte du tram A n’était pas une ___ : elle existe ! Notre ___ spéciale, Eva Rinaldi, l’a retrouvée.\n\nElle s’appelle Grégoire, elle a vingt-six ans et elle distribue des publicités pour une station de ski. Ce matin-là, son costume n’entrait pas dans sa voiture.\n\nSelon un ___ réalisé cet après-midi, 62 % de nos ___, qui nous écoutent pourtant tous les jours, avaient cru à une vraie marmotte.\n\nGrégoire répondra à vos questions demain, à 8 heures, en ___. Vous dormez encore à cette heure-là ? La ___ est à midi.\n\nMerci enfin à notre ___, la conductrice du tram, qui nous a mis sur la bonne piste.',
      bank: ['lecteurs', 'chaîne'],
      gaps: [
        { a: 'fausse nouvelle', why: b('The marmot exists, so the news was not false: ce n’était pas **une fausse nouvelle**.', 'La marmotte existe : ce n’était donc pas **une fausse nouvelle**.') },
        { a: 'envoyée', why: b('**Une envoyée spéciale**: a reporter sent to where things happen.', '**Une envoyée spéciale** : une journaliste qui va sur place.') },
        { a: 'sondage', why: b('A percentage of people: the result of **un sondage**.', 'Un pourcentage de personnes : c’est le résultat d’**un sondage**.') },
        { a: 'auditeurs', why: b('They listen to the radio: **les auditeurs**. Les lecteurs read.', 'Ils écoutent la radio : ce sont **les auditeurs**. Les lecteurs lisent.') },
        { a: 'direct', why: b('**En direct**: he will answer live.', '**En direct** : il répondra au moment même.') },
        { a: 'rediffusion', why: b('**Une rediffusion**: the same programme, broadcast again.', '**Une rediffusion** : la même émission, une deuxième fois.') },
        { a: 'source', why: b('The person who gives information to a journalist is **une source**.', 'La personne qui informe un journaliste est **une source**.') },
      ],
      learn: b('Fake news has a French name: **une fausse nouvelle**, or in one word **une infox**, made from **info** and **intox**.', 'Au lieu de fake news, dites **une fausse nouvelle** ou, en un seul mot, **une infox** : c’est **info** + **intox**.'),
    },
  ],
  exam: {
    model: 'tef', seconds: 225,
    questions: [
      { task: 'gap', level: 'B1', fr: 'Le journaliste refuse de donner le nom de sa ___ : la personne qui l’a informé a peur.', options: ['source', 'cause', 'ressource', 'racine'], point: b('Where the news comes from', 'L’origine de l’information'), why: b('The person who informs a journalist: **une source**. Une ressource is something you can use: water, oil, money.', 'La personne qui informe un journaliste : **une source**. Une ressource, c’est une chose qu’on peut utiliser : l’eau, le pétrole, l’argent.') },
      { task: 'same', level: 'B1', fr: 'Ce matin, cette affaire **fait la une** de tous les journaux.', options: ['est en première page', 'est absente', 'occupe la dernière page', 'fait la publicité'], point: b('Words of the press', 'Les mots de la presse'), why: b('**Faire la une**: to be on the front page.', '**Faire la une** : être en première page.') },
      { task: 'gap', level: 'B1', fr: 'Je n’ai pas vu l’émission hier soir, mais il y a une ___ dimanche.', options: ['rediffusion', 'répétition', 'réduction', 'rédaction'], point: b('Radio and television', 'La radio et la télévision'), why: b('A programme shown again: **une rediffusion**. Actors have une répétition before a play.', 'Une émission qui passe de nouveau : **une rediffusion**. Les acteurs font une répétition avant la pièce.') },
      { task: 'same', level: 'B1', fr: 'Un site a annoncé la mort de l’acteur. Une heure plus tard, sa fille a **démenti** la nouvelle : il déjeunait avec elle.', options: ['contredit', 'confirmé', 'répandu', 'appris'], point: b('True or false news', 'Les vraies et les fausses nouvelles'), why: b('He was having lunch, so the news was false: **démentir** is to say that it is not true.', 'Il déjeunait, donc la nouvelle était fausse : **démentir**, c’est dire que ce n’est pas vrai.') },
      { task: 'situation', level: 'B1', fr: 'Un ami vous envoie une nouvelle étonnante, sans dire d’où elle vient. Vous lui écrivez :', options: ['Quelle est ta source ?', 'Quelle est ta chaîne ?', 'Quel est ton titre ?', 'Quel est ton abonnement ?'], point: b('Where the news comes from', 'L’origine de l’information'), why: b('To know where a piece of news comes from, you ask for **la source**.', 'Pour savoir d’où vient une information, on demande **la source**.') },
    ],
  },
};

export default drill;
