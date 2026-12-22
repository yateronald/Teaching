// C1 grammar, a workshop: the subjunctive in relative clauses (le seul qui sache, quelqu’un qui sache).
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'le-seul-qui-sache',
  memo: {
    title: b('Does it exist, or are you still looking?', 'Cela existe, ou vous le cherchez encore ?'),
    body: b(
      'After qui, que or dont, the mood says how real the thing is.\n\n**Indicative**: the person or the thing exists, you state a fact.\n\n**Subjunctive**: you are still looking for it, or it does not exist (personne, rien, aucun). In conversation, you will also hear je cherche quelqu’un qui sait.\n\nCareful French also uses the subjunctive after **le seul**, **l’unique**, **le premier**, **le dernier**, **le plus**…, **le meilleur**. The indicative is found there too, to state a plain fact.\n\n**C’est la première fois que** is followed by the indicative.\n\nForms to know: sache, puisse, fasse, soit, ait, veuille, vienne, comprenne.',
      'Après qui, que ou dont, le mode dit si la chose est réelle.\n\n**Indicatif** : la personne ou la chose existe, on constate un fait.\n\n**Subjonctif** : on la cherche encore, ou elle n’existe pas (personne, rien, aucun). Dans la conversation, on entend aussi : je cherche quelqu’un qui sait.\n\nLa langue soignée met aussi le subjonctif après **le seul**, **l’unique**, **le premier**, **le dernier**, **le plus**…, **le meilleur**. On y trouve parfois l’indicatif, pour un simple constat.\n\n**C’est la première fois que** est suivi de l’indicatif.\n\nFormes à connaître : sache, puisse, fasse, soit, ait, veuille, vienne, comprenne.',
    ),
    table: {
      head: [b('Situation', 'Situation'), b('Mood', 'Mode'), b('Example', 'Exemple')],
      rows: [
        [b('I know this person', 'Je connais cette personne'), b('indicative', 'indicatif'), 'J’ai un ami qui **sait** jongler.'],
        [b('I am looking for one', 'J’en cherche une'), b('subjunctive', 'subjonctif'), 'Il me faut un ami qui **sache** jongler.'],
        [b('There is none', 'Il n’y en a pas'), b('subjunctive', 'subjonctif'), 'Je n’ai aucun ami qui **sache** jongler.'],
        [b('This one is unique', 'Celle-ci est unique'), b('subjunctive', 'subjonctif'), 'C’est le seul ami qui **sache** jongler.'],
      ],
    },
    examples: [
      { fr: 'Je cherche **un** hôtel qui **ait** une piscine.', note: b('Any hotel will do, if there is one: subjunctive.', 'N’importe quel hôtel, s’il en existe un : subjonctif.') },
      { fr: 'Je cherche **l’**hôtel qui **a** une piscine.', note: b('One hotel that I have heard of: indicative.', 'Un hôtel précis, dont on m’a parlé : indicatif.') },
    ],
  },
  steps: [
    {
      kind: 'flash', seconds: 9, prompt: b('Look at the verb: does this person or thing exist, or is it still to be found?', 'Observez le verbe : la personne ou la chose existe, ou elle reste à trouver ?'), choices: [b('It exists', 'Elle existe'), b('Still to be found', 'Elle reste à trouver')],
      items: [
        { fr: 'Je cherche un serrurier qui sache ouvrir ce coffre.', a: 1, why: b('**Sache** is a subjunctive: does this locksmith exist? We hope so.', '**Sache** est un subjonctif : ce serrurier existe-t-il ? On l’espère.') },
        { fr: 'Nous attendons un guide qui connaît la région.', a: 0, why: b('**Connaît** is an indicative: the guide has already been chosen.', '**Connaît** est un indicatif : le guide est déjà choisi.') },
        { fr: 'Nous voulons un guide qui connaisse la région.', a: 1, why: b('**Connaisse** is a subjunctive: we have not found one yet.', '**Connaisse** est un subjonctif : on ne l’a pas encore trouvé.') },
        { fr: 'Elle a visité une maison qui a deux jardins.', a: 0 },
        { fr: 'Elle rêve d’une maison qui ait deux jardins.', a: 1, why: b('**Ait** is a subjunctive: a dream, not an address.', '**Ait** est un subjonctif : un rêve, pas une adresse.') },
        { fr: 'Je cherche le serrurier qui sait ouvrir ce coffre.', a: 0, why: b('**Le** serrurier, and **sait** in the indicative: one person, known to exist.', '**Le** serrurier, et **sait** à l’indicatif : une personne précise, qui existe.') },
        { fr: 'J’utilise un logiciel qui fait les comptes.', a: 0 },
        { fr: 'Il me faut un logiciel qui fasse les comptes.', a: 1, why: b('**Fasse** is a subjunctive: this is what I need, not what I have.', '**Fasse** est un subjonctif : c’est ce dont j’ai besoin, pas ce que j’ai.') },
        { fr: 'Je cherche une collègue qui est partie à midi.', a: 0, why: b('**Est partie** is an indicative: she exists, I just cannot find her.', '**Est partie** est à l’indicatif : elle existe, je ne sais simplement pas où elle est.') },
        { fr: 'Je voudrais un voisin qui soit moins bruyant.', a: 1 },
      ],
      learn: b('Look at the article too. **Un** guide qui **connaisse** la région: any guide will do. **Le** guide qui **connaît** la région: one in particular.', 'Regardez aussi l’article. **Un** guide qui **connaisse** la région : n’importe lequel. **Le** guide qui **connaît** la région : un guide précis.'),
    },
    {
      kind: 'cloze', look: 'notice', prompt: b('Solange Kablan runs a small museum in Ottawa. Complete her notice in careful French: the mood must show what exists and what is still to be found.', 'Solange Kablan dirige un petit musée à Ottawa. Complétez son avis dans une langue soignée : le mode doit montrer ce qui existe et ce que l’on cherche encore.'),
      text: 'Avis de recherche\n\nLe musée Lafleur possède un coffre-fort de 1912 que nul n’arrive à ouvrir.\n\nNous n’avons retrouvé aucun document qui ___ lisible : les souris sont passées avant nous.\n\nNous avons déjà fait venir un serrurier qui ___ vingt ans d’expérience. Il est reparti au bout de trois jours, en taxi.\n\nNous cherchons donc quelqu’un qui ___ ouvrir ce coffre sans le percer. Il nous faut une personne qui ___ de la patience : le mécanisme compte neuf molettes.\n\nC’est le seul coffre du musée qui ___ encore fermé. Nous offrons donc la plus belle récompense que nous ___ jamais offerte : une entrée gratuite à vie.\n\nSolange Kablan, directrice',
      gaps: [
        { a: 'soit', o: ['soit', 'est', 'sera'], why: b('**Aucun** document: it does not exist, so the subjunctive, qui **soit** lisible.', '**Aucun** document : il n’existe pas, donc le subjonctif, qui **soit** lisible.') },
        { a: 'a', o: ['a', 'ait', 'est'], why: b('This locksmith came: he is real. Indicative, and avoir: il **a** vingt ans d’expérience.', 'Ce serrurier est venu : il existe. Indicatif, avec avoir : il **a** vingt ans d’expérience.') },
        { a: 'sache', o: ['sache', 'sait', 'savait'], why: b('Nobody has been found yet: subjunctive, qui **sache**. In conversation, you will also hear sait.', 'On n’a encore trouvé personne : subjonctif, qui **sache**. Dans la conversation, on entend aussi sait.') },
        { a: 'ait', o: ['ait', 'aie', 'a'], why: b('**Il nous faut** describes a need: subjunctive, une personne qui **ait**. Aie goes with je.', '**Il nous faut** exprime un besoin : subjonctif, une personne qui **ait**. Aie va avec je.') },
        { a: 'soit', o: ['soit', 'sois', 'soient'], why: b('After **le seul**, careful French uses the subjunctive. Le coffre is singular: qui **soit**.', 'Après **le seul**, la langue soignée met le subjonctif. Le coffre est au singulier : qui **soit**.') },
        { a: 'ayons', o: ['ayons', 'ayez', 'aient'], why: b('After **la plus belle**, the subjunctive. The subject is nous: que nous **ayons** offerte.', 'Après **la plus belle**, le subjonctif. Le sujet est nous : que nous **ayons** offerte.') },
      ],
      learn: b('After **personne**, **rien** or **aucun**, qui takes the subjunctive: Je ne vois personne qui **puisse** m’aider.', 'Après **personne**, **rien** ou **aucun**, qui est suivi du subjonctif : Je ne vois personne qui **puisse** m’aider.'),
    },
    {
      kind: 'table', prompt: b('Write the missing forms, in the present tense.', 'Écrivez les formes qui manquent, au présent.'),
      cols: [b('Verb', 'Verbe'), b('Je connais quelqu’un qui… (indicative)', 'Je connais quelqu’un qui… (indicatif)'), b('Je cherche quelqu’un qui… (subjunctive)', 'Je cherche quelqu’un qui… (subjonctif)')],
      rows: [
        ['savoir', 'sait', { a: ['sache'] }],
        ['pouvoir', { a: ['peut'] }, 'puisse'],
        ['être', 'est', { a: ['soit'] }],
        ['avoir', 'a', { a: ['ait'] }],
        ['faire', { a: ['fait'] }, 'fasse'],
        ['comprendre', 'comprend', { a: ['comprenne'] }],
        ['venir', { a: ['vient'] }, 'vienne'],
        ['vouloir', 'veut', { a: ['veuille'] }],
      ],
      why: b('For most verbs, start from ils: ils comprennent, qu’il **comprenne**. Être, avoir, savoir, pouvoir, faire, vouloir and aller have a form of their own.', 'Pour la plupart des verbes, partez de ils : ils comprennent, qu’il **comprenne**. Être, avoir, savoir, pouvoir, faire, vouloir et aller ont une forme à part.'),
      learn: b('**Savoir**, **pouvoir** and **faire** keep one stem: que je **sache**, que nous **sachions**. **Vouloir** has two: que je **veuille**, que nous **voulions**.', '**Savoir**, **pouvoir** et **faire** gardent un seul radical : que je **sache**, que nous **sachions**. **Vouloir** en a deux : que je **veuille**, que nous **voulions**.'),
    },
    {
      kind: 'categorize', prompt: b('Which mood does careful French expect after each start?', 'Quel mode la langue soignée attend-elle après chaque début ?'),
      buckets: [b('indicative', 'indicatif'), b('subjunctive', 'subjonctif')],
      items: [
        { text: 'Je connais quelqu’un qui…', bucket: 0 }, { text: 'Je travaille avec un artisan qui…', bucket: 0 }, { text: 'Voici la clé qui…', bucket: 0 },
        { text: 'C’est la première fois que…', bucket: 0 }, { text: 'Nous avons un voisin qui…', bucket: 0 },
        { text: 'Je ne connais personne qui…', bucket: 1 }, { text: 'Il n’y a rien qui…', bucket: 1 }, { text: 'Il n’existe aucun outil qui…', bucket: 1 },
        { text: 'Je n’ai pas un seul ami qui…', bucket: 1 }, { text: 'Il nous faut quelqu’un qui…', bucket: 1 },
      ],
      explain: b('It exists, and you state a fact: indicative. It does not exist, or you still need it: subjunctive.', 'La chose existe, on constate : indicatif. Elle n’existe pas, ou on en a encore besoin : subjonctif.'),
      learn: b('**Le premier qui** can take the subjunctive, but **c’est la première fois que** takes the indicative: C’est la première fois que je **viens**.', '**Le premier qui** peut demander le subjonctif, mais **c’est la première fois que** veut l’indicatif : C’est la première fois que je **viens**.'),
    },
    {
      kind: 'rewrite', prompt: b('Say it again with the start shown, and the subjunctive of careful French.', 'Redites-le avec le début proposé et le subjonctif de la langue soignée.'),
      rounds: [
        { from: 'Mon futur appartement doit avoir un balcon.', start: 'Je voudrais un appartement qui', answers: ['ait un balcon'], why: b('A flat still to be found: qui **ait** un balcon.', 'Un appartement encore à trouver : qui **ait** un balcon.') },
        { from: 'Aucun outil ne peut percer cette porte.', start: 'Il n’existe aucun outil qui', answers: ['puisse percer cette porte'], why: b('Aucun + qui + subjunctive: qui **puisse**.', 'Aucun + qui + subjonctif : qui **puisse**.') },
        { from: 'Elle seule comprend ce vieux mécanisme.', start: 'C’est la seule personne qui', answers: ['comprenne ce vieux mécanisme'], why: b('After la seule personne, careful French says qui **comprenne**.', 'Après la seule personne, la langue soignée dit qui **comprenne**.') },
        { from: 'Je n’ai jamais lu un roman aussi drôle.', start: 'C’est le roman le plus drôle que', answers: ['j’aie jamais lu', 'j’aie lu'], why: b('After le plus drôle, the past subjunctive: que j’**aie** jamais lu.', 'Après le plus drôle, le subjonctif passé : que j’**aie** jamais lu.') },
      ],
      learn: b('After **le seul** or **le plus**…, you will also hear the indicative, for a plain fact. In an exam, the subjunctive is the safe choice.', 'Après **le seul** ou **le plus**…, on entend aussi l’indicatif, pour un simple constat. À l’examen, le subjonctif est le choix le plus sûr.'),
    },
    {
      kind: 'talk', who: 'M. Kowalski', prompt: b('Solange calls a retired clockmaker. Answer for her, in careful French.', 'Solange appelle un horloger à la retraite. Répondez à sa place, dans une langue soignée.'),
      scene: b('M. Kowalski is 84. He loves two things: difficult locks and correct subjunctives.', 'M. Kowalski a 84 ans. Il aime deux choses : les serrures difficiles et les subjonctifs corrects.'),
      turns: [
        { them: 'Allô ? Si c’est pour une assurance, je raccroche.' },
        { say: ['Non. Je ne trouve personne qui sache ouvrir mon coffre.', 'Non. Je ne trouve personne qui sait ouvrir mon coffre.', 'Non. Je ne trouve personne qui savait ouvrir mon coffre.'], why: b('Personne qui + subjunctive: qui **sache**.', 'Personne qui + subjonctif : qui **sache**.') },
        { them: 'Un coffre de quelle marque ?' },
        { say: ['Un Lambert. C’est le seul modèle qui ait neuf molettes.', 'Un Lambert. C’est le seul modèle qui aie neuf molettes.', 'Un Lambert. C’est le seul modèle qui aient neuf molettes.'], why: b('Le modèle is singular, third person: qui **ait**.', 'Le modèle : troisième personne du singulier, qui **ait**.') },
        { them: 'Un Lambert ? J’en ai réparé un, en 1961.' },
        { say: ['Je parle donc à quelqu’un qui connaît ce mécanisme !', 'Je parle donc à quelqu’un qui connaisse ce mécanisme !', 'Je parle donc à quelqu’un que connaît ce mécanisme !'], why: b('He is on the line, he exists: indicative. And **qui** is the subject of the verb: qui **connaît**.', 'Il est au bout du fil, il existe : indicatif. Et **qui** est le sujet du verbe : qui **connaît**.') },
        { them: 'Ne rêvez pas. À mon âge, on ne quitte plus son fauteuil.' },
        { say: ['Il n’y a vraiment rien que je puisse faire ?', 'Il n’y a vraiment rien que je peux faire ?', 'Il n’y a vraiment rien que je pourrai faire ?'], why: b('Rien que + subjunctive: rien que je **puisse** faire.', 'Rien que + subjonctif : rien que je **puisse** faire.') },
        { them: 'Si. Apportez-moi le coffre… et une tarte au sucre.' },
        { say: ['Ce sera la meilleure que vous ayez jamais mangée !', 'Ce sera la meilleure que vous n’ayez jamais mangée !', 'Ce sera la meilleure que vous avez jamais mangé !'], why: b('After la meilleure: que vous **ayez**, and the participle agrees with la tarte. With **n’**, the sentence would say that he has never eaten it.', 'Après la meilleure : que vous **ayez**, et le participe s’accorde avec la tarte. Avec **n’**, la phrase dirait qu’il ne l’a jamais mangée.') },
      ],
      learn: b('Two traps in one: **la meilleure tarte que j’aie mangée**. The subjunctive after la meilleure, and the agreement with la tarte.', 'Deux pièges en un : **la meilleure tarte que j’aie mangée**. Le subjonctif après la meilleure, et l’accord avec la tarte.'),
    },
    {
      kind: 'order', prompt: b('M. Kowalski sees the safe at last. What does he say? One tile is not needed.', 'M. Kowalski voit enfin le coffre. Que dit-il ? Une étiquette est en trop.'),
      words: ['C’est', 'le plus beau', 'coffre', 'que', 'j’aie', 'jamais', 'vu'], extra: ['je n’aie'],
      alt: [['C’est', 'le plus beau', 'coffre', 'que', 'jamais', 'j’aie', 'vu']],
      tr: { en: 'It is the finest safe I have ever seen.', fr: 'Je n’avais encore jamais vu un coffre aussi beau.' },
      explain: b('Here **jamais** means ever, with no negative: que **j’aie** jamais vu. « Que je n’aie jamais vu » would mean that he has never seen it.', '**Jamais** a ici un sens positif, un jour dans ma vie : que **j’aie** jamais vu. « Que je n’aie jamais vu » voudrait dire qu’il ne l’a pas vu.'),
      learn: b('Without ne, **jamais** can mean ever: **Si jamais** tu passes par Ottawa, appelle-moi.', 'Sans ne, **jamais** peut avoir un sens positif : **Si jamais** tu passes par Ottawa, appelle-moi.'),
    },
    {
      kind: 'cloze', look: 'article', title: b('A safe opens in Ottawa', 'Un coffre s’ouvre à Ottawa'), prompt: b('The next day, in the newspaper. Complete the article in careful French.', 'Le lendemain, dans le journal. Complétez l’article dans une langue soignée.'),
      text: 'Hier, à 15 h 20, le coffre du musée Lafleur, fermé depuis 1921, a enfin cédé. « C’est la première fois que je ___ une serrure me résister deux heures », a reconnu M. Kowalski, 84 ans.\n\nIl n’existait pourtant aucun plan qui ___ de comprendre le mécanisme. L’horloger a travaillé à l’oreille, une part de tarte à la main. « C’est l’exercice le plus amusant qu’on m’___ proposé depuis ma retraite », dit-il.\n\nÀ l’intérieur, pas un billet : seulement un œuf en or, qui ___ une serrure minuscule.\n\nLe musée cherche maintenant un artisan qui ___ en fabriquer la clé. M. Kowalski a son idée : « Je connais une bijoutière qui n’___ peur de rien. Elle a quatre-vingt-douze ans. »',
      gaps: [
        { a: 'vois', o: ['vois', 'voie', 'verrai'], why: b('**C’est la première fois que** + indicative: que je **vois**.', '**C’est la première fois que** + indicatif : que je **vois**.') },
        { a: 'permette', o: ['permette', 'permet', 'permettra'], why: b('**Aucun** plan qui + subjunctive: qui **permette**.', '**Aucun** plan qui + subjonctif : qui **permette**.') },
        { a: 'ait', o: ['ait', 'aie', 'aient'], why: b('After **le plus amusant**, the past subjunctive. The subject is on: qu’on m’**ait** proposé.', 'Après **le plus amusant**, le subjonctif passé. Le sujet est on : qu’on m’**ait** proposé.') },
        { a: 'a', o: ['a', 'ait', 'aie'], why: b('The egg is there, everyone can see it: indicative, qui **a** une serrure.', 'L’œuf est là, tout le monde le voit : indicatif, qui **a** une serrure.') },
        { a: 'puisse', o: ['puisse', 'puissent', 'puisses'], why: b('Un artisan still to be found: subjunctive, third person singular, qui **puisse**.', 'Un artisan encore à trouver : subjonctif, troisième personne du singulier, qui **puisse**.') },
        { a: 'a', o: ['a', 'ait', 'est'], why: b('Je connais: she exists, so the indicative. And French says **avoir** peur: qui n’**a** peur de rien.', 'Je connais : elle existe, donc l’indicatif. Et l’on dit **avoir** peur : qui n’**a** peur de rien.') },
      ],
      learn: b('A set phrase built on this rule: **Cela ne me dit rien qui vaille**, I do not like the look of it. Vaille is the subjunctive of valoir.', 'Une expression bâtie sur cette règle : **Cela ne me dit rien qui vaille**, je me méfie. Vaille est le subjonctif de valoir.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 300,
    questions: [
      { task: 'situation', level: 'C1', fr: 'Votre village n’a pas d’horloger. Dans une lettre soignée, vous écrivez :', options: ['Je ne connais personne ici qui sache réparer cette horloge.', 'Je ne connais personne ici qui sait réparer cette horloge.', 'Je ne connais personne ici qui sachent réparer cette horloge.', 'Je ne connais personne ici que sache réparer cette horloge.'], point: b('Subjunctive after personne qui', 'Le subjonctif après personne qui'), why: b('Personne qui + subjunctive, in the singular: qui **sache**.', 'Personne qui + subjonctif, au singulier : qui **sache**.') },
      { task: 'gap', level: 'C1', fr: 'Je vais depuis dix ans chez un dentiste qui ne me ___ pas peur.', options: ['fait', 'fasse', 'fassent', 'font'], point: b('Indicative for what exists', 'L’indicatif pour ce qui existe'), why: b('Ten years of visits: this dentist exists. Indicative, singular: qui ne me **fait** pas peur.', 'Dix ans de visites : ce dentiste existe. Indicatif, au singulier : qui ne me **fait** pas peur.') },
      { task: 'same', level: 'C1', fr: 'Il nous faut une salle **assez grande pour accueillir** cent personnes.', options: ['qui puisse accueillir', 'qui a déjà accueilli', 'qui risque d’accueillir', 'qui refuse d’accueillir'], point: b('Subjunctive for what you need', 'Le subjonctif pour ce dont on a besoin'), why: b('A need: une salle qui **puisse** accueillir, able to hold a hundred people.', 'Un besoin : une salle qui **puisse** accueillir, donc assez grande.') },
      { task: 'error', level: 'C1', fr: '[[C’est le plus beau voyage]] [[que je n’aie jamais fait]] [[avec]] [[mes enfants]].', answer: 1, fix: 'que j’aie jamais fait', point: b('Jamais without ne', 'Jamais sans ne'), why: b('Jamais means ever here, so no **ne**: que **j’aie** jamais fait.', 'Jamais a ici un sens positif, donc sans **ne** : que **j’aie** jamais fait.') },
      { task: 'gap', level: 'C1', fr: 'C’est la première fois que je ___ à La Nouvelle-Orléans.', options: ['viens', 'vienne', 'sois venu', 'venais'], point: b('C’est la première fois que', 'C’est la première fois que'), why: b('**C’est la première fois que** + present indicative: que je **viens**.', '**C’est la première fois que** + présent de l’indicatif : que je **viens**.') },
      { task: 'situation', level: 'C1', fr: 'Vous décrivez le logement idéal, que vous n’avez pas encore trouvé. Vous écrivez :', options: ['Je cherche un appartement qui soit proche d’une école.', 'Je cherche l’appartement qui est proche de l’école.', 'Je loue un appartement qui est proche d’une école.', 'Je cherche un appartement qui était proche d’une école.'], point: b('Indicative or subjunctive after qui', 'Indicatif ou subjonctif après qui'), why: b('**Un** appartement, and the subjunctive **soit**: it is still to be found. With **le** and **est**, you would mean one flat that you already know of.', '**Un** appartement, et le subjonctif **soit** : il reste à trouver. Avec **le** et **est**, vous parleriez d’un logement que vous connaissez déjà.') },
    ],
  },
};

export default drill;
