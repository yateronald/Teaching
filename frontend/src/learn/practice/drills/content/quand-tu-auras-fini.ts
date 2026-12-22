// B2 grammar, a story: the futur antérieur, for what will be done first, and for a guess.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'quand-tu-auras-fini',
  memo: {
    title: b('Already done, but in the future', 'Déjà fait, mais dans l’avenir'),
    body: b(
      '**Form**: avoir or être in the future + past participle. J’ai fini → j’**aurai fini**. Elle est partie → elle **sera partie**.\n\n**Use**: of two future actions, it shows the one that is finished first. It often follows **quand, dès que, une fois que, lorsque**. It also works with a date: **d’ici** vendredi.\n\n**A guess**: it can explain something in the past that you are not sure of. Il n’est pas là : il **aura oublié**.\n\nAfter the **si** of a condition, no future: **si** tu **as fini**, but **quand** tu **auras fini**.',
      '**Forme** : avoir ou être au futur + participe passé. J’ai fini → j’**aurai fini**. Elle est partie → elle **sera partie**.\n\n**Emploi** : de deux actions futures, il montre celle qui sera terminée la première. Il suit souvent **quand, dès que, une fois que, lorsque**. Il va aussi avec une date : **d’ici** vendredi.\n\n**Une supposition** : il peut expliquer un fait passé dont on n’est pas sûr. Il n’est pas là : il **aura oublié**.\n\nAprès le **si** de condition, pas de futur : **si** tu **as fini**, mais **quand** tu **auras fini**.',
    ),
    table: {
      head: [b('Meaning', 'Sens'), b('Example', 'Exemple')],
      rows: [
        [b('finished before another action', 'terminé avant une autre action'), 'Dès que tu **auras mangé**, nous sortirons.'],
        [b('finished before a date', 'terminé avant une date'), 'Demain soir, elle **sera rentrée**.'],
        [b('a guess about the past', 'une supposition sur le passé'), 'Le bus **sera parti** en avance.'],
      ],
    },
    examples: [
      { fr: 'Quand tu **auras fini**, je **relirai** ton texte.', note: b('First finish, then read: futur antérieur, then futur simple.', 'Finir d’abord, relire ensuite : futur antérieur, puis futur simple.') },
      { fr: 'Elle ne répond pas ? Elle **aura coupé** le son.', note: b('= Elle a sans doute coupé le son.', '= Elle a sans doute coupé le son.') },
    ],
  },
  steps: [
    {
      kind: 'rank', prompt: b('In Sherbrooke, Virgile has been writing a thesis on slowness for seven years. Here is his plan: « Nous partirons à la mer quand j’aurai fini ma thèse. Je la finirai quand j’aurai parlé à ma directrice. Et je l’appellerai dès que j’aurai bu mon café. » In what order will things happen?', 'À Sherbrooke, Virgile écrit depuis sept ans une thèse sur la lenteur. Voici son plan : « Nous partirons à la mer quand j’aurai fini ma thèse. Je la finirai quand j’aurai parlé à ma directrice. Et je l’appellerai dès que j’aurai bu mon café. » Dans quel ordre tout cela aura-t-il lieu ?'),
      ends: [b('First', 'D’abord'), b('Last', 'À la fin')],
      items: [
        { fr: 'Il boira son café.', tr: 'He will drink his coffee.' },
        { fr: 'Il appellera sa directrice.', tr: 'He will call his supervisor.' },
        { fr: 'Il finira sa thèse.', tr: 'He will finish his thesis.' },
        { fr: 'Ils partiront à la mer.', tr: 'They will leave for the seaside.' },
      ],
      why: b('Each futur antérieur (**aurai bu, aurai parlé, aurai fini**) comes before the futur simple of the same sentence.', 'Chaque futur antérieur (**aurai bu, aurai parlé, aurai fini**) précède le futur simple de la même phrase.'),
      learn: b('Read the futur antérieur as « first ». Nous sortirons quand **tu auras mangé**: the meal comes first, even at the end of the sentence.', 'Le futur antérieur veut dire « d’abord ». Nous sortirons quand **tu auras mangé** : le repas vient en premier, même en fin de phrase.'),
    },
    {
      kind: 'table', prompt: b('Ivana, who lives with Virgile, knows this tense by heart. Write the futur antérieur.', 'Ivana, qui vit avec Virgile, connaît ce temps par cœur. Écrivez le futur antérieur.'),
      cols: [b('Verb', 'Verbe'), b('Start', 'Début'), b('Futur antérieur', 'Futur antérieur')],
      rows: [
        ['finir', 'quand tu …', { a: ['auras fini'] }],
        ['voir', 'quand nous …', { a: ['aurons vu'] }],
        ['prendre', 'quand j’…', { a: ['aurai pris'] }],
        ['recevoir', 'dès que vous …', { a: ['aurez reçu'] }],
        ['partir', 'dès qu’elle …', { a: ['sera partie'] }],
        ['arriver', 'une fois qu’ils …', { a: ['seront arrivés'] }],
        ['se reposer', 'une fois que je me …', { a: ['serai reposé', 'serai reposée'] }],
      ],
      why: b('**Avoir** in the future + participle. With partir, arriver and reflexive verbs: **être** in the future, and the participle agrees.', '**Avoir** au futur + participe. Avec partir, arriver et les verbes pronominaux : **être** au futur, et le participe s’accorde.'),
      learn: b('Start from the passé composé and put only its first word in the future: elle **est** partie → elle **sera** partie, j’**ai** vu → j’**aurai** vu.', 'Partez du passé composé et mettez seulement l’auxiliaire au futur : elle **est** partie → elle **sera** partie, j’**ai** vu → j’**aurai** vu.'),
    },
    {
      kind: 'cloze', look: 'notice', prompt: b('Ivana has put a plan on the fridge. Complete it.', 'Ivana a affiché un plan sur le frigo. Complétez-le.'),
      text: '**La dernière semaine**\n\nLundi. Quand tu ___ le chapitre 5, tu n’y toucheras plus.\n\nMardi. Dès que notre amie Jeanne ___ de Montréal, elle corrigera les fautes.\n\nJeudi. Tu imprimeras tout ce que tu ___, même les remerciements. Surtout les remerciements.\n\nVendredi, avant minuit. Tu déposeras ta thèse. Une fois que tu l’___, nous fêterons ça.\n\nSamedi, à l’aube. Départ pour la Gaspésie. D’ici là, j’___ les valises. Samedi soir, nous ___ au bord de la mer.',
      gaps: [
        { a: 'auras relu', o: ['auras relu', 'aurais relu', 'avais relu'], why: b('First read it again, then leave it alone: futur antérieur, tu **auras relu**.', 'D’abord relire, puis ne plus y toucher : futur antérieur, tu **auras relu**.') },
        { a: 'sera rentrée', o: ['sera rentrée', 'aura rentré', 'serait rentrée'], why: b('Rentrer takes **être** here: elle **sera rentrée**.', 'Rentrer se conjugue ici avec **être** : elle **sera rentrée**.') },
        { a: 'auras écrit', o: ['auras écrit', 'auras écrire', 'aurais écrit'], why: b('He writes first, he prints later: tu **auras écrit**, with a participle.', 'Il écrit d’abord, il imprime ensuite : tu **auras écrit**, avec un participe.') },
        { a: 'auras déposée', o: ['auras déposée', 'auras déposé', 'aurais déposée'], why: b('L’ stands for **ta thèse** and comes before avoir: the participle agrees, **déposée**.', 'L’ remplace **ta thèse** et se trouve devant avoir : le participe s’accorde, **déposée**.') },
        { a: 'aurai fait', o: ['aurai fait', 'aurais fait', 'avais fait'], why: b('**D’ici là**: the suitcases will be ready before Saturday, j’**aurai fait**.', '**D’ici là** : les valises seront prêtes avant samedi, j’**aurai fait**.') },
        { a: 'serons arrivés', o: ['serons arrivés', 'aurons arrivé', 'serions arrivés'], why: b('Finished by Saturday evening, and arriver takes **être**: nous **serons arrivés**.', 'Terminé samedi soir, et arriver se conjugue avec **être** : nous **serons arrivés**.') },
      ],
      learn: b('English says « when you have finished ». French puts the future after quand: **quand tu auras fini**.', 'Quand on parle de l’avenir, **quand** est suivi du futur : **quand tu auras fini**. D’autres langues, comme l’anglais, n’y mettent pas de futur.'),
    },
    {
      kind: 'flash', seconds: 9, prompt: b('A fact to come, or a guess about the past?', 'Un fait à venir ou une supposition sur le passé ?'), choices: [b('a fact to come', 'un fait à venir'), b('a guess', 'une supposition')],
      items: [
        { fr: 'Elle ne répond pas : elle **aura éteint** son téléphone.', a: 1, why: b('You explain her silence: elle a sans doute éteint son téléphone.', 'On explique son silence : elle a sans doute éteint son téléphone.') },
        { fr: 'Demain à midi, j’**aurai rendu** ma thèse.', a: 0, why: b('**Demain à midi** is a date to come.', '**Demain à midi** est une date à venir.') },
        { fr: 'Tes clés ? Tu les **auras laissées** au bureau.', a: 1, why: b('The keys are already lost: a guess.', 'Les clés sont déjà perdues : une supposition.') },
        { fr: 'Dans un an, nous **aurons remboursé** la voiture.', a: 0, why: b('**Dans un an** is still to come.', '**Dans un an** est encore à venir.') },
        { fr: 'Le chat est trempé : il **sera tombé** dans la baignoire.', a: 1, why: b('The cat is wet now: you guess why.', 'Le chat est mouillé maintenant : on devine pourquoi.') },
        { fr: 'Quand elle **aura lu** le texte, elle t’appellera.', a: 0 },
        { fr: 'La porte est ouverte. Quelqu’un **aura oublié** de la fermer.', a: 1, why: b('It has already happened, and you guess why.', 'C’est déjà arrivé, et on devine pourquoi.') },
        { fr: 'Une fois que tu **auras mangé**, tu te sentiras mieux.', a: 0 },
        { fr: 'Ils sont en retard. Ils **auront raté** la sortie.', a: 1 },
        { fr: 'D’ici vendredi, la neige **aura fondu**.', a: 0, why: b('**D’ici vendredi**: between now and Friday.', '**D’ici vendredi** : entre maintenant et vendredi.') },
      ],
      learn: b('For a guess about the present, the simple future of être is enough: « On sonne ? **Ce sera** le facteur. »', 'Pour une supposition sur le présent, le futur simple d’être suffit : « On sonne ? **Ce sera** le facteur. »'),
    },
    {
      kind: 'order', prompt: b('« Ma thèse est finie ! » says Virgile, for the tenth time. Build Ivana’s answer. One word is not needed.', '« Ma thèse est finie ! » annonce Virgile pour la dixième fois. Construisez la réponse d’Ivana. Un mot est en trop.'),
      words: ['Je', 'te', 'croirai', 'quand', 'tu', 'l’auras', 'imprimée'], extra: ['si'],
      alt: [['quand', 'tu', 'l’auras', 'imprimée', 'Je', 'te', 'croirai']],
      tr: 'I will believe you when you have printed it.',
      explain: b('**Quand** + futur antérieur. With si, it would be: si tu l’**as** imprimée.', '**Quand** + futur antérieur. Avec si, on dirait : si tu l’**as** imprimée.'),
      learn: b('**Quand** is sure to happen, **si** may not: **quand** tu **auras fini** (you will finish), **si** tu **as fini** (perhaps you will not).', '**Quand** annonce un fait certain, **si** une condition : **quand** tu **auras fini** (c’est sûr), **si** tu **as fini** (ce n’est pas sûr).'),
    },
    {
      kind: 'hunt', look: 'email', prompt: b('On Thursday, Virgile writes to his supervisor, Mme Juneau. Correct his six mistakes.', 'Jeudi, Virgile écrit à sa directrice de thèse, Mme Juneau. Corrigez ses six erreurs.'),
      text: 'Objet : ma thèse, enfin\n\nChère Madame,\n\nDemain à minuit, j’[[aurais]] terminé ma thèse. Oui, vous avez bien lu.\n\nDès que vous l’aurez [[lu]], nous fixerons la date de la soutenance. Si vous [[aurez]] trouvé des erreurs, je les corrigerai aussitôt. Lorsque nous nous [[aurons]] mis d’accord, je préviendrai mes parents, qui vivent à Casablanca. Une fois qu’ils [[auront]] arrivés, il sera impossible de changer la date.\n\nVous n’avez pas répondu à mon message de lundi : vous ne l’[[auraient]] pas reçu. Je vous le renvoie donc.\n\nVirgile Vasseur',
      errors: [
        { o: ['aurai', 'serai', 'aurait'], why: b('Finished before a date to come: future, j’**aurai** terminé. Aurais is a conditional.', 'Terminé avant une date à venir : futur, j’**aurai** terminé. Aurais est un conditionnel.') },
        { o: ['lue', 'lues', 'lire'], why: b('L’ stands for **ma thèse** and comes before avoir: **lue**.', 'L’ remplace **ma thèse**, placé devant avoir : **lue**.') },
        { o: ['avez', 'auriez', 'ayez'], why: b('No future after the **si** of a condition: si vous **avez** trouvé.', 'Pas de futur après le **si** de condition : si vous **avez** trouvé.') },
        { o: ['serons', 'serions', 'avons'], why: b('Se mettre d’accord is reflexive, so it takes **être**: nous nous **serons** mis d’accord.', 'Se mettre d’accord est pronominal, donc avec **être** : nous nous **serons** mis d’accord.') },
        { o: ['seront', 'seraient', 'aurons'], why: b('Arriver takes **être**, and il sera is in the future: ils **seront** arrivés.', 'Arriver se conjugue avec **être**, et il sera est au futur : ils **seront** arrivés.') },
        { o: ['aurez', 'aura', 'ayez'], why: b('A guess, with **vous**: vous ne l’**aurez** pas reçu.', 'Une supposition, avec **vous** : vous ne l’**aurez** pas reçu.') },
      ],
      learn: b('**J’aurai** or **j’aurais**? Say it with nous: nous **aurons** fini → j’**aurai** fini; nous **aurions** fini → j’**aurais** fini.', '**J’aurai** ou **j’aurais** ? Dites-le avec nous : nous **aurons** fini → j’**aurai** fini ; nous **aurions** fini → j’**aurais** fini.'),
    },
    {
      kind: 'talk', who: 'Virgile', prompt: b('Friday, 11 p.m. One hour left. Answer for Ivana, who is very calm.', 'Vendredi, 23 heures. Il reste une heure. Répondez à la place d’Ivana, qui garde son calme.'),
      scene: b('The suitcases are in the hall. Virgile is shouting from his desk.', 'Les valises sont dans l’entrée. Virgile crie depuis son bureau.'),
      turns: [
        { them: 'Ivana ! Le fichier a disparu !' },
        { say: ['Respire. Tu l’auras rangé dans un autre dossier.', 'Respire. Tu l’auras ranger dans un autre dossier.', 'Respire. Tu l’auras rangée dans un autre dossier.'], why: b('A guess: **auras** + participle. L’ is **le fichier**, masculine: **rangé**.', 'Une supposition : **auras** + participe. L’ remplace **le fichier**, masculin : **rangé**.') },
        { them: 'Et ma directrice ne répond toujours pas…' },
        { say: ['Elle sera partie à un colloque.', 'Elle aura partie à un colloque.', 'Elle sera partir à un colloque.'], why: b('Partir takes **être**: elle **sera partie** = elle est sans doute partie.', 'Partir se conjugue avec **être** : elle **sera partie** = elle est sans doute partie.') },
        { them: 'Je l’ai ! Il était dans « Recettes ». Et si je relisais tout une dernière fois ?' },
        { say: ['Alors, à minuit, tu n’auras rien envoyé.', 'Alors, à minuit, tu n’auras envoyé rien.', 'Alors, à minuit, tu ne seras rien envoyé.'], why: b('Envoyer takes **avoir**, and **rien** stands before the participle: tu n’auras **rien** envoyé.', 'Envoyer se conjugue avec **avoir**, et **rien** se place devant le participe : tu n’auras **rien** envoyé.') },
        { them: 'Tu as raison. Quand est-ce qu’on part ?' },
        { say: ['Dès que tu auras cliqué sur « Envoyer ».', 'Dès que tu aurais cliqué sur « Envoyer ».', 'Dès que tu aies cliqué sur « Envoyer ».'], why: b('**Dès que** + futur antérieur: first the click, then the sea.', '**Dès que** + futur antérieur : d’abord le clic, ensuite la mer.') },
      ],
      learn: b('Rien, jamais, déjà, tout usually stand between the two parts: tu n’auras **rien** vu, nous aurons **déjà** mangé, elle aura **tout** lu.', 'Rien, jamais, déjà, tout se placent en général entre les deux parties : tu n’auras **rien** vu, nous aurons **déjà** mangé, elle aura **tout** lu.'),
    },
    {
      kind: 'rewrite', prompt: b('In the car, Ivana thinks aloud. Say it with the futur antérieur, without the words in bold.', 'En voiture, Ivana pense à voix haute. Dites-le avec le futur antérieur, sans les mots en gras.'),
      rounds: [
        { from: 'Nous mangerons, **puis** tu dormiras un peu.', start: 'Quand nous', answers: ['aurons mangé, tu dormiras un peu'], why: b('The meal comes first: quand nous **aurons mangé**.', 'Le repas vient d’abord : quand nous **aurons mangé**.') },
        { from: 'Tes parents arriveront, **puis** nous ferons une grande fête.', start: 'Dès que tes parents', answers: ['seront arrivés, nous ferons une grande fête'], why: b('Arriver takes être: dès que tes parents **seront arrivés**.', 'Arriver se conjugue avec être : dès que tes parents **seront arrivés**.') },
        { from: 'Jeanne ne répond pas : elle a **sans doute** perdu mon numéro.', start: 'Jeanne ne répond pas : elle', answers: ['aura perdu mon numéro'], why: b('A guess about the past: elle **aura perdu**.', 'Une supposition sur le passé : elle **aura perdu**.') },
        { from: 'Ce bruit… Une valise est **probablement** tombée.', start: 'Ce bruit… Une valise', answers: ['sera tombée'], why: b('Tomber takes être: une valise **sera tombée**.', 'Tomber se conjugue avec être : une valise **sera tombée**.') },
      ],
      learn: b('**Il aura oublié** is a kind way to excuse someone: softer than **il a oublié**, which accuses.', '**Il aura oublié** excuse quelqu’un avec douceur. **Il a oublié** est une affirmation, presque un reproche.'),
    },
    {
      kind: 'cloze', look: 'letter', prompt: b('Two days later, Ivana writes a card to Jeanne. Two answers are not needed.', 'Deux jours plus tard, Ivana écrit une carte à Jeanne. Deux réponses sont en trop.'),
      text: 'Percé, le 28 avril\n\nChère Jeanne,\n\nQuand tu ___ cette carte, tu pourras la mettre sur ton frigo : la mer existe, je l’ai enfin vue.\n\nVirgile dort depuis notre arrivée. Dès qu’il se ___, je lui montrerai la mer. Madame Juneau a enfin répondu : « Une fois que les membres du jury ___ votre thèse, je vous appellerai. »\n\nNe m’écris pas : je ne trouve plus mon téléphone. Je l’___ dans la voiture.\n\nLe meilleur pour la fin. Ce matin, entre deux siestes, Virgile a ouvert un œil : il va commencer un roman. « Quand je l’___, nous ferons le tour du monde. » J’ai compté sur mes doigts. D’ici là, nous ___ la patience.\n\nBises,\nIvana',
      bank: ['seras reçu', 'aurais écrit'],
      gaps: [
        { a: 'auras reçu', why: b('Recevoir takes **avoir**: tu **auras reçu** cette carte.', 'Recevoir se conjugue avec **avoir** : tu **auras reçu** cette carte.') },
        { a: 'sera reposé', why: b('Se reposer takes **être**: il se **sera reposé**.', 'Se reposer se conjugue avec **être** : il se **sera reposé**.') },
        { a: 'auront lu', why: b('First they read, then she calls: ils **auront lu**.', 'Ils lisent d’abord, elle appelle ensuite : ils **auront lu**.') },
        { a: 'aurai laissé', why: b('A guess about the phone: je l’**aurai laissé** = je l’ai sans doute laissé.', 'Une supposition sur le téléphone : je l’**aurai laissé** = je l’ai sans doute laissé.') },
        { a: 'aurai écrit', why: b('The novel first, the journey later: quand je l’**aurai écrit**. Never a conditional here.', 'Le roman d’abord, le voyage ensuite : quand je l’**aurai écrit**. Pas de conditionnel ici.') },
        { a: 'aurons appris', why: b('**D’ici là**: finished before that day. Nous **aurons appris** la patience.', '**D’ici là** : terminé avant ce jour. Nous **aurons appris** la patience.') },
      ],
      learn: b('Two actions at the same moment: two simple futures. **Quand tu arriveras, je serai là.** Nothing needs to be finished first.', 'Deux actions au même moment : deux futurs simples. **Quand tu arriveras, je serai là.** Rien ne doit être terminé avant.'),
    },
  ],
  exam: {
    model: 'tcf', seconds: 250,
    questions: [
      { task: 'gap', level: 'B2', fr: 'Je te rendrai ton roman dès que je l’___.', options: ['aurai lu', 'aurais lu', 'avais lu', 'aie lu'], point: b('Finished before another future action', 'Terminé avant une autre action future'), why: b('First read, then give back: futur antérieur, je l’**aurai lu**.', 'D’abord lire, puis rendre : futur antérieur, je l’**aurai lu**.') },
      { task: 'gap', level: 'B2', fr: 'Dans dix ans, la plupart de ces machines ___.', options: ['auront disparu', 'auront disparues', 'avaient disparu', 'aient disparu'], point: b('Finished before a date', 'Terminé avant une date'), why: b('**Dans dix ans** looks forward: it will be done by then, **auront disparu**. With avoir, no agreement with the subject.', '**Dans dix ans** se tourne vers l’avenir : ce sera terminé, **auront disparu**. Avec avoir, pas d’accord avec le sujet.') },
      { task: 'same', level: 'B2', fr: 'Il n’est pas venu à la réunion : il **a sans doute mal noté** l’heure.', options: ['aura mal noté', 'notera mal', 'aurait dû noter', 'va mal noter'], point: b('The futur antérieur for a guess', 'Le futur antérieur de supposition'), why: b('A guess about the past: **il aura mal noté** l’heure.', 'Une supposition sur le passé : **il aura mal noté** l’heure.') },
      { task: 'error', level: 'B2', fr: '[[Quand nous]] [[aurons rentrés]], [[nous vous enverrons]] [[les photos du voyage]].', answer: 1, fix: 'serons rentrés', point: b('Avoir or être in the futur antérieur', 'Avoir ou être au futur antérieur'), why: b('Rentrer takes **être** here: quand nous **serons rentrés**.', 'Rentrer se conjugue ici avec **être** : quand nous **serons rentrés**.') },
      { task: 'situation', level: 'B2', fr: 'Une cliente attend un document que vous n’avez pas terminé. Vous lui promettez :', options: ['Vous le recevrez dès que je l’aurai terminé.', 'Vous le recevrez dès que je l’aurais terminé.', 'Vous le recevrez dès que je l’avais terminé.', 'Vous le recevrez si je l’aurai terminé.'], point: b('Dès que + futur antérieur', 'Dès que + futur antérieur'), why: b('**Dès que** + futur antérieur, as vous recevrez is in the future. After si, no future.', '**Dès que** + futur antérieur, puisque vous recevrez est au futur. Après si, pas de futur.') },
    ],
  },
};

export default drill;
