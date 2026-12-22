// B2 grammar, a mistake hunt: a cover letter, its set phrases, prepositions, agreement and moods.
import { b } from '../../../types';
import type { Drill } from '../types';

const drill: Drill = {
  id: 'la-lettre-de-motivation',
  memo: {
    title: b('Five checks for a formal letter', 'Cinq points à vérifier dans une lettre soignée'),
    body: b(
      '**Prepositions**: learn them with their word (see the table).\n\n**Mood**: subjunctive after pour que, à moins que, j’aimerais que. Indicative after j’espère que, je suis certain que, dès que. Conditional after au cas où.\n\n**Si** + imparfait, then the conditional: si vous m’**appeliez**, je viendrais.\n\n**Agreement**: je me suis **occupée** des ruches (a woman is writing), la formation que j’ai **suivie** (the object comes before avoir).\n\n**Savoir gré**: je vous **saurais** gré. The verb is savoir, not être.',
      '**Prépositions** : apprenez-les avec leur mot (voir le tableau).\n\n**Mode** : subjonctif après pour que, à moins que, j’aimerais que. Indicatif après j’espère que, je suis certain que, dès que. Conditionnel après au cas où.\n\n**Si** + imparfait, puis le conditionnel : si vous m’**appeliez**, je viendrais.\n\n**Accord** : je me suis **occupée** des ruches (c’est une femme qui écrit), la formation que j’ai **suivie** (le complément est placé avant avoir).\n\n**Savoir gré** : je vous **saurais** gré. C’est le verbe savoir, et non le verbe être.',
    ),
    table: {
      head: [b('Word', 'Mot'), b('Preposition', 'Préposition'), b('In a letter', 'Dans une lettre')],
      rows: [
        ['se permettre, remercier', '**de**', 'Je me permets **de** vous écrire.'],
        ['tenir, apprendre, être apte', '**à**', 'Je tiens **à** vous rencontrer.'],
        ['rendre compte, être responsable', '**de**', 'J’étais responsable **de** l’accueil.'],
        ['être intéressé', '**par**', 'Je suis intéressé **par** ce poste.'],
        ['confier quelque chose', '**à** quelqu’un', 'une personne **à qui** confier un projet'],
        ['des connaissances', '**en**', 'des connaissances **en** droit'],
      ],
    },
    examples: [
      { fr: 'Au cas où vous **auriez** une question, appelez-moi.', note: b('Au cas où + conditional.', 'Au cas où + conditionnel.') },
      { fr: 'C’est moi qui **ai** organisé la fête du quartier.', note: b('Qui stands for moi: the verb goes with je.', 'Qui représente moi : le verbe se conjugue avec je.') },
      { fr: 'Je vous **saurais** gré de lire ces quelques lignes.', note: b('A formal way to say that you would be grateful.', 'Une façon soignée de dire : je vous serais reconnaissant.') },
    ],
  },
  steps: [
    {
      kind: 'cloze', look: 'ad', prompt: b('Kenza, an accountant in Bordeaux, reads this advert twice. Complete it.', 'Kenza, comptable à Bordeaux, lit deux fois cette annonce. Complétez-la.'),
      text: 'Offre d’emploi\n\nL’hôtel Sainte-Colombe, à Bordeaux, cherche son apicultrice ou son apiculteur.\n\nVous serez responsable ___ dix ruches, installées sur notre toit. Il faut donc être apte ___ travailler en hauteur, même par grand vent.\n\nNous cherchons une personne ___ nous pourrons confier nos abeilles les yeux fermés. Votre goût ___ la pédagogie sera précieux : chaque samedi, des clients visitent le toit.\n\nVous rendrez compte ___ votre travail à la directrice, Mme Lacaze. Des connaissances ___ comptabilité seraient un atout.\n\nPoste à temps partiel, à pourvoir ___ 1er avril. Lettre de motivation et CV avant le 15 mars, à l’attention de Mme Lacaze.',
      gaps: [
        { a: 'de', o: ['de', 'pour', 'à'], why: b('Être responsable **de** quelque chose. English says « for », French says **de**.', 'Être responsable **de** quelque chose ou **de** quelqu’un.') },
        { a: 'à', o: ['à', 'de', 'en'], why: b('Être **apte à** + infinitive. But être capable **de**.', 'Être **apte à** + infinitif. Mais être capable **de**.') },
        { a: 'à qui', o: ['à qui', 'que', 'dont'], why: b('Confier quelque chose **à** une personne: the person **à qui** we entrust the bees.', 'Confier quelque chose **à** une personne : la personne **à qui** on confie les abeilles.') },
        { a: 'pour', o: ['pour', 'à', 'vers'], why: b('**Le goût pour** la pédagogie. You will also see le goût **de** la pédagogie.', '**Le goût pour** la pédagogie. On trouve aussi le goût **de** la pédagogie.') },
        { a: 'de', o: ['de', 'sur', 'pour'], why: b('**Rendre compte de** son travail **à** quelqu’un: to report on it.', '**Rendre compte de** son travail **à** quelqu’un : lui en faire le rapport.') },
        { a: 'en', o: ['en', 'à', 'sur'], why: b('**En** + a field, with no article: des connaissances **en** comptabilité.', '**En** + un domaine, sans article : des connaissances **en** comptabilité.') },
        { a: 'à partir du', o: ['à partir du', 'depuis le', 'pendant le'], why: b('The job starts on 1 April, still to come: **à partir du**. Depuis is for something already begun.', 'Le poste commence le 1er avril, une date à venir : **à partir du**. Depuis s’emploie pour ce qui a déjà commencé.') },
      ],
      learn: b('**Capable de**, but **apte à**: two words that mean the same can take different prepositions. Learn the pair, not the word.', '**Capable de**, mais **apte à** : deux mots de même sens n’ont pas toujours la même préposition. Retenez le couple, pas le mot seul.'),
    },
    {
      kind: 'match', frBoth: true, prompt: b('Kenza looks for the usual phrases. Put the two halves together.', 'Kenza cherche les formules d’usage. Réunissez les deux moitiés.'),
      pairs: [
        ['J’ai lu avec intérêt', 'votre offre d’emploi.'],
        ['Vous trouverez ci-joint', 'mon curriculum vitæ.'],
        ['Je suis disponible', 'dès le 1er avril.'],
        ['Je reste', 'à votre disposition.'],
        ['Dans l’attente', 'de votre réponse,'],
        ['Je vous prie d’agréer', 'mes salutations distinguées.'],
      ],
      learn: b('**À l’attention de** Mme Lacaze: she is the one who opens the letter. **À l’intention de** means made for someone.', '**À l’attention de** Mme Lacaze : c’est elle qui ouvrira la lettre. **À l’intention de** veut dire fait exprès pour quelqu’un.'),
    },
    {
      kind: 'hunt', look: 'letter', prompt: b('Kenza’s letter is ready, with eight mistakes. Find and correct them.', 'La lettre de Kenza est prête, avec huit erreurs. Trouvez-les et corrigez-les.'),
      text: 'Bordeaux, le 2 mars\n\nObjet : candidature au poste d’apicultrice\n\nMadame,\n\nVotre annonce a retenu toute mon attention, et je me permets [[à]] vous adresser ma candidature.\n\nComptable depuis neuf ans, je consacre mes week-ends aux abeilles. Les deux formations que j’ai [[suivi]] m’ont donné des bases solides. Ensuite, pendant trois ans, je me suis [[occupé]] des ruches d’un lycée. C’est moi qui [[a]] créé les visites du mercredi, et aucun élève n’a été piqué.\n\nLa comptabilité m’a aussi appris [[de]] garder mon calme, une qualité utile face à quarante mille abeilles.\n\nJe joins à cette lettre un pot de ma dernière récolte, pour que vous [[pouvez]] en juger vous-même. Si vous me [[recevriez]], je vous montrerais aussi mes comptes : il n’y manque pas un gramme de miel.\n\nJe vous [[serais]] gré de m’accorder un entretien et vous prie d’agréer, Madame, mes salutations distinguées.\n\nKenza Sadki',
      errors: [
        { o: ['de', 'pour', 'en'], why: b('**Se permettre de** + infinitive: je me permets **de** vous adresser.', '**Se permettre de** + infinitif : je me permets **de** vous adresser.') },
        { o: ['suivies', 'suivie', 'suivis'], why: b('Que stands for les deux formations, feminine plural, placed before avoir: **suivies**.', 'Que représente les deux formations, féminin pluriel, placé avant avoir : **suivies**.') },
        { o: ['occupée', 'occupés', 'occuper'], why: b('**S’occuper de**: the participle agrees with the subject, and Kenza is a woman.', '**S’occuper de** : le participe s’accorde avec le sujet, et Kenza est une femme.') },
        { o: ['ai', 'est', 'as'], why: b('Qui stands for moi, so the verb goes with je: c’est moi qui **ai** créé.', 'Qui représente moi, donc le verbe se conjugue avec je : c’est moi qui **ai** créé.') },
        { o: ['à', 'pour', 'par'], why: b('**Apprendre à** + infinitive: j’ai appris **à** garder mon calme.', '**Apprendre à** + infinitif : j’ai appris **à** garder mon calme.') },
        { o: ['puissiez', 'pourrez', 'pouviez'], why: b('**Pour que** is followed by the subjunctive: que vous **puissiez**.', '**Pour que** est suivi du subjonctif : que vous **puissiez**.') },
        { o: ['receviez', 'recevrez', 'recevez'], why: b('Je vous montrerais is a conditional: the si clause is in the **imparfait**.', 'Je vous montrerais est au conditionnel : après si, on met l’**imparfait**.') },
        { o: ['saurais', 'serai', 'aurais'], why: b('The phrase is **savoir gré**: je vous **saurais** gré. Être gré does not exist.', 'L’expression est **savoir gré** : je vous **saurais** gré. Être gré n’existe pas.') },
      ],
      learn: b('Before you sign, look for each **qui**: the verb goes with the word it stands for. C’est moi qui **ai**, c’est vous qui **avez**.', 'Avant de signer, cherchez chaque **qui** : le verbe s’accorde avec le mot qu’il représente. C’est moi qui **ai**, c’est vous qui **avez**.'),
    },
    {
      kind: 'flash', seconds: 8, prompt: b('A friend offers more sentences for the letter. Keep each one, or correct it?', 'Une amie propose d’autres phrases pour la lettre. On les garde, ou il faut les corriger ?'), choices: [b('Keep it', 'On garde'), b('Correct it', 'À corriger')],
      items: [
        { fr: 'Votre offre correspond à mon profil.', a: 0, why: b('Correspondre **à**: the sentence is right.', 'Correspondre **à** : la phrase est correcte.') },
        { fr: 'Je suis super motivée par ce boulot.', a: 1, why: b('Too familiar: je suis **très** motivée par ce **poste**.', 'Trop familier : je suis **très** motivée par ce **poste**.') },
        { fr: 'Je suis intéressée de votre offre.', a: 1, why: b('Intéressée **par** votre offre.', 'Intéressée **par** votre offre.') },
        { fr: 'Je vous remercie de votre attention.', a: 0 },
        { fr: 'Il serait utile que nous nous rencontrions.', a: 0, why: b('Il est utile que + subjunctive: que nous nous **rencontrions**.', 'Il est utile que + subjonctif : que nous nous **rencontrions**.') },
        { fr: 'J’espère que vous ayez le temps de me lire.', a: 1, why: b('Espérer que + indicative: j’espère que vous **aurez** le temps.', 'Espérer que + indicatif : j’espère que vous **aurez** le temps.') },
        { fr: 'Je reste joignable au numéro indiqué plus haut.', a: 0 },
        { fr: 'Si vous auriez un doute, appelez le lycée.', a: 1, why: b('No conditional right after si: si vous **avez** un doute.', 'Pas de conditionnel juste après si : si vous **avez** un doute.') },
        { fr: 'Je suis certaine que ce poste me convienne.', a: 1, why: b('Être certain que + indicative: me **conviendra**.', 'Être certain que + indicatif : me **conviendra**.') },
        { fr: 'Veuillez trouver ci-joint mes deux diplômes.', a: 0, why: b('**Veuillez** + infinitive: a polite order, right in a letter.', '**Veuillez** + infinitif : un ordre poli, à sa place dans une lettre.') },
      ],
      learn: b('**J’espère que** + indicative, **je souhaite que** + subjunctive. J’espère que vous **viendrez**, je souhaite que vous **veniez**.', '**J’espère que** + indicatif, **je souhaite que** + subjonctif. J’espère que vous **viendrez**, je souhaite que vous **veniez**.'),
    },
    {
      kind: 'rewrite', prompt: b('Write the sentence again with the new start. Change only what it requires.', 'Réécrivez la phrase avec le nouveau début. Ne changez que ce qu’il impose.'),
      rounds: [
        { from: 'Si vous m’appelez, je viendrai aussitôt.', start: 'Si vous m’appeliez, je', answers: ['viendrais aussitôt'], why: b('Si + imparfait, then the conditional: je **viendrais**.', 'Si + imparfait, puis le conditionnel : je **viendrais**.') },
        { from: 'Vous voyez mes ruches.', start: 'J’aimerais que vous', answers: ['voyiez mes ruches'], why: b('J’aimerais que + subjunctive: que vous **voyiez**, with y and i.', 'J’aimerais que + subjonctif : que vous **voyiez**, avec y et i.') },
        { from: 'J’ai obtenu une médaille. Elle récompense mon miel.', start: 'La médaille que', answers: ['j’ai obtenue récompense mon miel'], why: b('Que stands for la médaille, before avoir: j’ai **obtenue**.', 'Que représente la médaille, placé avant avoir : j’ai **obtenue**.') },
        { from: 'Vous m’avez répondu : je vous en remercie.', start: 'Je vous remercie de', answers: ['m’avoir répondu', 'votre réponse'], why: b('Remercier de + infinitive. The answer came first, so the past infinitive: **m’avoir répondu**. With a noun: de **votre réponse**.', 'Remercier de + infinitif. La réponse est déjà arrivée, donc l’infinitif passé : **m’avoir répondu**. Avec un nom : de **votre réponse**.') },
      ],
      learn: b('To thank someone for something done: **merci de m’avoir répondu**. For something to come: **merci de me répondre**.', 'Pour remercier d’une chose faite : **merci de m’avoir répondu**. Pour une chose à venir : **merci de me répondre**.'),
    },
    {
      kind: 'talk', who: 'Mme Lacaze', prompt: b('The phone rings. Answer for Kenza.', 'Le téléphone sonne. Répondez à la place de Kenza.'),
      scene: b('Mme Lacaze runs the hotel. She has read the letter and opened the pot.', 'Mme Lacaze dirige l’hôtel. Elle a lu la lettre et ouvert le pot.'),
      turns: [
        { them: 'Madame Sadki ? Ici Mme Lacaze, de l’hôtel Sainte-Colombe. J’ai goûté votre miel.' },
        { say: ['J’espère qu’il vous a plu.', 'J’espère qu’il vous ait plu.', 'J’espère qu’il vous est plu.'], why: b('Espérer que + indicative, and plaire takes **avoir**: il vous **a** plu.', 'Espérer que + indicatif, et plaire se conjugue avec **avoir** : il vous **a** plu.') },
        { them: 'Beaucoup. Mais pourquoi quitter la comptabilité ?' },
        { say: ['Je ne la quitte pas : je tiens à exercer les deux métiers.', 'Je ne la quitte pas : je tiens exercer les deux métiers.', 'Je ne la quitte pas : je tiens d’exercer les deux métiers.'], why: b('**Tenir à** + infinitive: to be keen to do something.', '**Tenir à** + infinitif : vouloir vraiment faire quelque chose.') },
        { them: 'Notre toit est au sixième étage. Pas de vertige ?' },
        { say: ['Aucun, à moins qu’il n’y ait une tempête.', 'Aucun, à moins qu’il n’y aura une tempête.', 'Aucun, à moins qu’il n’y a une tempête.'], why: b('**À moins que** + subjunctive: qu’il n’y **ait**. This ne is not a negative.', '**À moins que** + subjonctif : qu’il n’y **ait**. Ce ne n’est pas une négation.') },
        { them: 'Parfait. Quand commencez-vous ?' },
        { say: ['Dès que nous aurons signé le contrat.', 'Dès que nous ayons signé le contrat.', 'Dès que nous avions signé le contrat.'], why: b('**Dès que** + indicative. The signature is still to come: futur antérieur.', '**Dès que** + indicatif. La signature est à venir : futur antérieur.') },
        { them: 'Alors préparez votre combinaison : vous êtes engagée.' },
        { say: ['Je vous remercie de la confiance que vous m’accordez.', 'Je vous remercie de la confiance dont vous m’accordez.', 'Je vous remercie de la confiance à qui vous m’accordez.'], why: b('Accorder **sa confiance**: a direct object, so **que**.', 'Accorder **sa confiance** : complément direct, donc **que**.') },
      ],
      learn: b('**À moins qu’il n’y ait** une tempête: in careful French, à moins que often comes with a ne that has no negative meaning.', '**À moins qu’il n’y ait** une tempête : dans la langue soignée, à moins que est souvent suivi d’un ne qui n’a rien de négatif.'),
    },
    {
      kind: 'cloze', look: 'email', prompt: b('Mme Lacaze confirms in writing. Two words are not needed.', 'Mme Lacaze confirme par écrit. Deux mots sont en trop.'),
      text: 'Objet : votre arrivée à l’hôtel Sainte-Colombe\n\nMadame,\n\nÀ la ___ de notre conversation, j’ai le ___ de vous confirmer votre embauche. Vous prendrez vos ___ le 1er avril, à 8 heures. Ce n’est pas une plaisanterie.\n\nVous trouverez ci-___ votre contrat en deux exemplaires. Je vous ___ gré de m’en retourner un, signé, avant le 25 mars.\n\nJe me ___ à votre disposition pour toute question. ___ agréer, Madame, mes salutations distinguées.\n\nSuzanne Lacaze\n\nP.-S. : notre équipe a fini votre pot de miel. Merci d’en apporter un autre.',
      bank: ['serais', 'permets'],
      gaps: [
        { a: 'suite', why: b('**À la suite de** notre conversation: the careful form of the very common suite à.', '**À la suite de** notre conversation : la forme soignée de suite à, très courant.') },
        { a: 'plaisir', why: b('**J’ai le plaisir de** vous confirmer: the set phrase for good news.', '**J’ai le plaisir de** vous confirmer : la formule des bonnes nouvelles.') },
        { a: 'fonctions', why: b('**Prendre ses fonctions**: to start a job.', '**Prendre ses fonctions** : commencer un nouveau travail.') },
        { a: 'joint', why: b('**Ci-joint**: sent with this letter or this email.', '**Ci-joint** : envoyé avec cette lettre ou ce mail.') },
        { a: 'saurais', why: b('**Savoir gré**: je vous **saurais** gré de + infinitive.', '**Savoir gré** : je vous **saurais** gré de + infinitif.') },
        { a: 'tiens', why: b('**Se tenir à la disposition de** quelqu’un: to be ready to help.', '**Se tenir à la disposition de** quelqu’un : être prêt à l’aider.') },
        { a: 'Veuillez', why: b('**Veuillez agréer** + salutations: a very common ending for a formal letter.', '**Veuillez agréer** + des salutations : une fin très courante pour une lettre officielle.') },
      ],
      learn: b('**Dans l’attente de**… speaks of you, the writer. So go on with **je**: Dans l’attente de votre réponse, **je vous prie d’agréer**…', '**Dans l’attente de**… parle de vous, qui écrivez. Continuez donc avec **je** : Dans l’attente de votre réponse, **je vous prie d’agréer**…'),
    },
  ],
  exam: {
    model: 'tef', seconds: 270,
    questions: [
      { task: 'gap', level: 'B2', fr: 'Je souhaite mettre mon expérience ___ service de votre association.', options: ['au', 'en', 'pour', 'dans'], point: b('Prepositions in set phrases', 'Les prépositions des formules'), why: b('**Mettre** quelque chose **au service de** quelqu’un.', '**Mettre** quelque chose **au service de** quelqu’un.') },
      { task: 'gap', level: 'B2', fr: 'Les compétences que j’ai ___ au Sénégal me seront utiles ici.', options: ['acquises', 'acquis', 'acquise', 'acquérir'], point: b('Agreement of the past participle', 'L’accord du participe passé'), why: b('Que stands for les compétences, feminine plural, before avoir: **acquises**.', 'Que représente les compétences, féminin pluriel, placé avant avoir : **acquises**.') },
      { task: 'same', level: 'B2', fr: 'Je **sollicite** un entretien afin de vous présenter mon projet.', options: ['demande', 'refuse', 'prépare', 'reporte'], point: b('Formal words of a letter', 'Le vocabulaire soigné des lettres'), why: b('**Solliciter** is the formal verb for asking for a meeting, help or advice.', '**Solliciter** un entretien, une aide, un conseil : le demander, dans une langue soignée.') },
      { task: 'error', level: 'B2', fr: '[[Je suis convaincu]] que mon parcours [[réponde]] [[à vos attentes]] et [[à vos besoins]].', answer: 1, fix: 'répond', point: b('Indicative or subjunctive', 'Indicatif ou subjonctif'), why: b('Être convaincu que + indicative: mon parcours **répond**.', 'Être convaincu que + indicatif : mon parcours **répond**.') },
      { task: 'gap', level: 'B2', fr: 'Je vous laisse mon numéro au cas où vous ___ me joindre rapidement.', options: ['voudriez', 'voulez', 'vouliez', 'voudrez'], point: b('Mood after au cas où', 'Le mode après au cas où'), why: b('**Au cas où** + conditional: vous **voudriez**.', '**Au cas où** + conditionnel : vous **voudriez**.') },
      { task: 'situation', level: 'B2', fr: 'Vous demandez un rendez-vous à une directrice que vous ne connaissez pas. Vous écrivez :', options: ['Je vous serais reconnaissant de bien vouloir me recevoir.', 'Je voudrais bien que vous me recevez au plus vite.', 'Dites-moi vite quand je peux passer vous voir.', 'Ça vous dirait qu’on se voie un de ces jours ?'], point: b('Polite requests', 'Les demandes polies'), why: b('**Je vous serais reconnaissant de** + infinitive: formal and correct. In « je voudrais que vous me recevez », the verb is wrong too: **receviez**.', '**Je vous serais reconnaissant de** + infinitif : poli et correct. Dans « je voudrais que vous me recevez », le verbe est faux lui aussi : **receviez**.') },
    ],
  },
};

export default drill;
