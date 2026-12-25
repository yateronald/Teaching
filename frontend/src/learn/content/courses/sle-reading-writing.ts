import type { CourseAbout } from '../../types';
import { b, card, dict, doc, exam, gap, lesson, mc, ord, P, pairs, sort, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'For public servants and applicants who are preparing for the two written tests of the Second Language Evaluation (SLE) in French: reading comprehension and written expression. Both are multiple-choice tests built on workplace texts. You learn to find the purpose of an email or a memo, to read between the lines of a report, to choose the word that fits a blank and to spot the error in a sentence, from level B to level C. The format and scores were checked on the Public Service Commission of Canada website in December 2026. Check them again before your test.',
    'Pour les fonctionnaires et les candidats qui préparent les deux tests écrits de l’Évaluation de langue seconde (ELS) en français : compréhension de l’écrit et expression écrite. Ce sont deux tests à choix multiples, fondés sur des textes professionnels. Vous apprenez à trouver le but d’un courriel ou d’une note, à lire entre les lignes d’un rapport, à choisir le mot manquant et à repérer une erreur, du niveau B au C. Le format et les scores ont été vérifiés sur le site de la Commission de la fonction publique du Canada en décembre 2026. Vérifiez-les de nouveau avant votre test.',
  ),
  outcomes: [
    b('Find the purpose and the key fact of a workplace text', 'Trouver le but et le fait essentiel d’un texte professionnel'),
    b('Understand what a text suggests without saying it', 'Comprendre ce qu’un texte suggère sans le dire'),
    b('Choose the right word, form or preposition in a blank', 'Choisir le bon mot, la bonne forme ou la bonne préposition'),
    b('Spot and correct the typical errors of professional writing', 'Repérer et corriger les erreurs typiques des écrits professionnels'),
  ],
};

const C = 'sle-reading-writing';
export default [
  lesson(C, 1, ['read-workplace-texts', 'lire-des-textes-professionnels'],
    b('Read workplace texts', 'Lire des textes professionnels'),
    b('Purpose, detail, implication: three ways of reading, from B to C.', 'Le but, le détail, le sous-entendu : trois façons de lire, de B à C.'),
    [b('Know the two tests and their scores', 'Connaître les deux tests et leurs scores'), b('Find why someone is writing', 'Trouver pourquoi quelqu’un écrit'), b('Read between the lines', 'Lire entre les lignes')],
    13,
    [
      exam(b('Two tests, no text to write', 'Deux tests, aucun texte à rédiger'), b('Both tests are multiple choice. The **supervised** ones are taken in a federal building, the **unsupervised** ones on your own computer. These are the scores given for the Candidate Assessment Tool. Above level C, the supervised tests can lead to an exemption (E). You cannot register by yourself: a federal department or agency invites you.', 'Les deux tests sont à choix multiples. Les tests **supervisés** se passent dans un immeuble fédéral, les tests **non supervisés** sur votre ordinateur. Voici les scores indiqués pour l’Outil d’évaluation des candidats. Au-dessus du niveau C, les tests supervisés peuvent mener à une exemption (E). On ne s’inscrit pas soi-même : c’est un ministère ou un organisme fédéral qui vous invite.'), {
        table: {
          head: [b('Test', 'Test'), b('Questions', 'Questions'), b('Time', 'Durée'), 'B', 'C'],
          rows: [
            [b('Reading, supervised', 'Test de compréhension supervisé'), b('60 (50 count)', '60 (50 comptent)'), '90 min', b('28 to 37', '28 à 37'), b('38 to 44', '38 à 44')],
            [b('Writing, supervised', 'Test d’expression supervisé'), b('65 (55 count)', '65 (55 comptent)'), '90 min', b('31 to 42', '31 à 42'), b('43 to 51', '43 à 51')],
            [b('Reading, unsupervised', 'Test de compréhension non supervisé'), '25', '45 min', b('14 to 18', '14 à 18'), b('19 to 25', '19 à 25')],
            [b('Writing, unsupervised', 'Test d’expression non supervisé'), '30', '45 min', b('17 to 23', '17 à 23'), b('24 to 30', '24 à 30')],
          ],
        },
      }),
      card(b('First, find the purpose', 'D’abord, trouvez le but'), b('Emails, memos, bulletins, extracts from reports: before the question, look for **who writes, to whom, and why**. One verb is often enough to give the purpose away.', 'Courriels, notes, bulletins, extraits de rapports : avant la question, cherchez **qui écrit, à qui, et pourquoi**. Un verbe suffit souvent à révéler le but.'), {
        ex: [
          ['Nous vous saurions gré de confirmer votre présence.', b('We would be grateful if you would confirm your attendance. (a request)', 'une demande')],
          ['Veuillez noter que le bureau sera fermé vendredi.', b('Please note that the office will be closed on Friday. (information)', 'une information')],
          ['Nous tenons à vous rappeler la date limite.', b('We wish to remind you of the deadline. (a reminder)', 'un rappel')],
          ['Nous sommes au regret de ne pouvoir donner suite à votre demande.', b('We regret that we are unable to act on your request. (a refusal)', 'un refus')],
        ],
      }),
      doc({ look: 'email', title: b('Email', 'Courriel'), text: 'Objet : Rapport trimestriel\n\nBonjour Samira,\n\nMerci pour la première version, qui est déjà très complète. Avant que je la transmette à la directrice, pourrais-tu ajouter les chiffres de septembre au tableau 2 ? Les corrections de style peuvent attendre la semaine prochaine.\n\nJe dois lui envoyer cette version jeudi à midi.\n\nÉtienne' },
        b('Why is Étienne writing?', 'Pourquoi Étienne écrit-il ?'), [
          b('To ask for missing figures', 'Pour demander des chiffres manquants'),
          b('To refuse the first version', 'Pour refuser la première version'),
          b('To put off the report by a week', 'Pour reporter le rapport d’une semaine'),
          b('To thank the director for her help', 'Pour remercier la directrice de son aide'),
        ], { explain: b('The thanks are polite; the purpose is in the question « pourrais-tu ajouter… ? ». The purpose of an email is not always in its first sentence.', 'Les remerciements sont une politesse ; le but est dans la question « pourrais-tu ajouter… ? ». Le but d’un courriel n’est pas toujours dans sa première phrase.') }),
      doc({ look: 'notice', title: b('Memo to staff', 'Note au personnel'), text: 'À compter du 3 février, les demandes de congé devront être présentées dans le nouveau système.\n\nLes demandes déjà approuvées restent valides et n’ont pas à être saisies de nouveau. Celles qui sont encore en attente devront toutefois être refaites.' },
        b('Who must make their request again?', 'Qui doit refaire sa demande ?'), [
          b('Employees who have had no answer yet', 'Les employés qui n’ont pas encore de réponse'),
          b('Employees whose leave is already approved', 'Les employés dont le congé est déjà approuvé'),
          b('All the employees of the department', 'Tous les employés du ministère'),
          b('Employees who will be on leave on February 3', 'Les employés qui seront en congé le 3 février'),
        ], { explain: b('« Celles » replaces « les demandes », and « toutefois » announces the exception. Follow the small words.', '« Celles » remplace « les demandes », et « toutefois » annonce l’exception. Suivez les petits mots.') }),
      mc(P.word, ['car', 'donc', 'pourtant', 'afin que'], {
        fr: 'La réunion de mardi est reportée, ___ notre conférencière est bloquée à Halifax par la neige.',
        explain: b('The snow is the **cause** of the change: car. « Donc » would announce a consequence.', 'La neige est la **cause** du changement : car. « Donc » annoncerait une conséquence.'),
      }),
      pairs(b('Match each expression from memos with its meaning.', 'Associez chaque expression des notes de service à son sens.'), [
        ['à compter du 3 mars', b('from March 3', 'à partir de cette date')],
        ['le cas échéant', b('if applicable', 'si cela vous concerne')],
        ['sous réserve d’approbation', b('subject to approval', 'à condition que ce soit accepté')],
        ['à défaut de réponse', b('failing a reply', 'si l’on ne reçoit rien en retour')],
        ['en vertu de la loi', b('under the law', 'parce qu’un texte officiel le prévoit')],
      ]),
      card(b('Level C: what is not written', 'Niveau C : ce qui n’est pas écrit'), b('At level C, you have to understand what is **implied** and the fine points of meaning, for example the author’s **attitude**. A single word can carry it.', 'Au niveau C, il faut saisir les **sous-entendus** et les nuances, par exemple l’**attitude** de l’auteur. Un seul mot peut la révéler.'), {
        table: {
          head: [b('In the text', 'Dans le texte'), b('What you understand', 'Ce que l’on comprend')],
          rows: [
            ['Le projet **semble** avancer.', b('The author is not sure.', 'L’auteur n’en est pas certain.')],
            ['Le ministère **aurait** reçu trois plaintes.', b('This is not confirmed.', 'Ce n’est pas confirmé.')],
            ['**À peine** dix personnes se sont inscrites.', b('The author thinks this is a low number.', 'L’auteur trouve que c’est peu.')],
            ['Le comité a **enfin** publié son rapport.', b('It took too long.', 'L’attente a été trop longue.')],
          ],
        },
      }),
      mc(P.meaning, [
        b('An agreement is expected, but not certain', 'Un accord est attendu, mais pas certain'),
        b('An agreement was signed not long ago', 'Un accord a été signé il y a peu de temps'),
        b('The negotiations have ended in failure', 'Les négociations se sont soldées par un échec'),
        b('The negotiations have not started yet', 'Les négociations n’ont pas encore commencé'),
      ], { fr: '« Selon nos informations, les négociations seraient sur le point d’aboutir. »', explain: b('The conditional « seraient » marks unconfirmed information. « Aboutir » = to succeed, to reach a result.', 'Le conditionnel « seraient » marque une information non confirmée. « Aboutir » = arriver à un résultat.') }),
      doc({ look: 'page', title: b('Extract from a report', 'Extrait d’un rapport'), text: 'Le programme de mentorat est régulièrement cité en exemple. Les chiffres invitent pourtant à la prudence : si neuf participants sur dix se disent satisfaits, à peine un sur trois a changé de poste dans l’année, alors que la mobilité était l’objectif premier. On peut se demander si la satisfaction mesure vraiment ce que l’on cherchait à obtenir.' },
        b('What does the author think of the program?', 'Que pense l’auteur du programme ?'), [
          b('People like it, but it misses its aim', 'Il plaît, mais il n’atteint pas son but'),
          b('It is a model that others should follow', 'C’est un modèle que d’autres devraient suivre'),
          b('Most of its participants are disappointed', 'Il déçoit la plupart de ses participants'),
          b('It has moved too many people to new jobs', 'Il a fait changer de poste trop de personnes'),
        ], { explain: b('« Pourtant », « à peine », « on peut se demander si »: three signals of doubt. « Si neuf participants… » does not express a condition here, but a contrast.', '« Pourtant », « à peine », « on peut se demander si » : trois signes de doute. « Si neuf participants… » n’exprime pas une condition ici, mais un contraste.') }),
      doc({ look: 'notice', title: b('Information bulletin', 'Bulletin d’information'), text: 'Le remboursement des frais de scolarité est offert aux employés permanents. Les employés nommés pour une période déterminée y ont également droit, sauf si leur contrat prend fin avant la fin du cours. Les étudiants, quant à eux, doivent s’adresser à leur établissement.' },
        b('Lina’s contract ends on June 30. Her course ends on May 15. What is true?', 'Le contrat de Lina se termine le 30 juin. Son cours se termine le 15 mai. Qu’est-ce qui est vrai ?'), [
          b('Her fees can be reimbursed', 'Ses frais peuvent être remboursés'),
          b('Her contract ends too early', 'Son contrat se termine trop tôt'),
          b('She must become permanent first', 'Elle doit d’abord devenir permanente'),
          b('She must write to her school', 'Elle doit écrire à son établissement'),
        ], { explain: b('She has a fixed-term contract, which continues after the end of the course. The exception introduced by « sauf si » does not apply to her.', 'Elle a un contrat à durée déterminée, qui continue après la fin du cours. L’exception introduite par « sauf si » ne la concerne pas.') }),
    ],
    [
      b('First the purpose, then the detail, then the attitude.', 'D’abord le but, puis le détail, puis l’attitude.'),
      b('Toutefois, sauf si, à peine: small words decide.', 'Toutefois, sauf si, à peine : les petits mots décident.'),
      b('A conditional in a report often means « not confirmed ».', 'Un conditionnel dans un rapport veut souvent dire « non confirmé ».'),
    ],
    [['donner suite à', b('to act on, to follow up on', 'répondre par une action')], ['en attente', b('pending', 'pas encore traité')], ['aboutir', b('to succeed, to reach a result', 'arriver à un résultat')], ['quant à', b('as for', 'en ce qui concerne')], ['savoir gré', b('to be grateful', 'être reconnaissant')]],
  ),

  lesson(C, 2, ['fill-the-blank', 'completer-la-phrase'],
    b('Written expression: fill in the blank', 'Expression écrite : compléter la phrase'),
    b('Prepositions, agreements, moods and pronouns, in sentences like those written at the office.', 'Prépositions, accords, modes et pronoms, dans des phrases comme on en écrit au bureau.'),
    [b('Study the sentence before you answer', 'Observer la phrase avant de répondre'), b('Make the past participle agree', 'Accorder le participe passé'), b('Choose dont, auquel or ce qui', 'Choisir dont, auquel ou ce qui')],
    13,
    [
      card(b('Four questions to ask yourself about a blank', 'Quatre questions à se poser devant un blanc'), b('Do not choose « what sounds good ». Look at the words **around** the blank.', 'Ne choisissez pas « ce qui sonne bien ». Regardez les mots **autour** du blanc.'), {
        table: {
          head: [b('Question', 'Question'), b('Example', 'Exemple')],
          rows: [
            [b('Is it a fixed expression?', 'Est-ce une expression figée ?'), 'faire **part** de, donner **suite** à'],
            [b('Which preposition does the verb want?', 'Quelle préposition le verbe demande-t-il ?'), 'répondre **à**, dépendre **de**'],
            [b('What does it agree with?', 'Avec quoi le mot s’accorde-t-il ?'), 'les données **reçues**'],
            [b('Which mood?', 'Quel mode ?'), 'afin que vous **puissiez**'],
          ],
        },
      }),
      mc(P.word, ['suite', 'lieu', 'place', 'fin'], {
        fr: 'Nous avons bien reçu votre demande et nous y donnerons ___ dans les meilleurs délais.',
        explain: b('**Donner suite à** une demande = to act on it. « Donner lieu à » = to give rise to: ce texte a donné lieu à un débat.', '**Donner suite à** une demande = la traiter. « Donner lieu à » = provoquer : ce texte a donné lieu à un débat.'),
      }),
      gap(b('Complete the email.', 'Complétez le courriel.'), 'Bonjour, je vous écris ___ sujet de votre demande du 4 mai. Il manque malheureusement deux documents, ___ vous trouverez la liste ci-dessous. Nous vous prions de nous les ___ parvenir d’ici vendredi. N’hésitez pas ___ communiquer avec moi.', ['au', 'dont', 'faire', 'à'], {
        choices: [['au', 'à', 'du'], ['dont', 'que', 'auxquels'], ['faire', 'laisser', 'rendre'], ['à', 'de', 'pour']],
        tr: 'Hello, I am writing to you about your application of May 4. Unfortunately, two documents are missing; you will find the list below. Please send them to us by Friday. Do not hesitate to contact me.',
        explain: b('La liste **de** ces documents gives **dont** la liste.', 'La liste **de** ces documents donne **dont** la liste.'),
      }),
      card(b('The past participle', 'Le participe passé'), b('With **être**, it agrees with the subject. With **avoir**, it agrees with the direct object only if that object comes **before** the verb. Reflexive verbs (se parler, s’écrire) have their own rules.', 'Avec **être**, il s’accorde avec le sujet. Avec **avoir**, il s’accorde avec le complément direct seulement si celui-ci est placé **avant** le verbe. Les verbes pronominaux (se parler, s’écrire) ont leurs propres règles.'), {
        ex: [
          ['Nous avons reçu vos commentaires.', b('We have received your comments. (object after: no agreement)', 'complément après le verbe : pas d’accord')],
          ['Les commentaires que nous avons reçus sont utiles.', b('The comments that we received are useful. (object before: agreement)', 'complément avant le verbe : accord')],
          ['La note qu’elle a rédigée est très claire.', b('The note that she wrote is very clear. (object before: agreement)', 'complément avant le verbe : accord')],
          ['Les nouvelles règles sont entrées en vigueur hier.', b('The new rules came into force yesterday. (être: agreement with the subject)', 'être : accord avec le sujet')],
        ],
      }),
      gap(b('Write the past participle.', 'Écrivez le participe passé.'), 'Les pièces que vous avez ___ (joindre) à votre courriel sont illisibles. La version que Karim nous a ___ (remettre) hier est la bonne. Nos collègues Anne et Leïla sont ___ (partir) à midi.', ['jointes', 'remise', 'parties'], {
        tr: 'The documents that you attached to your email cannot be read. The version that Karim gave us yesterday is the right one. Our colleagues Anne and Leïla left at noon.',
        explain: b('Les pièces (feminine plural) and la version (feminine) come before the verb. Anne and Leïla are the subject of être.', 'Les pièces (féminin pluriel) et la version (féminin) sont placées avant le verbe. Anne et Leïla sont le sujet du verbe être.'),
      }),
      mc(P.form, ['définisse', 'définit', 'définira', 'définirait'], {
        fr: 'Il est essentiel que chaque équipe ___ ses besoins avant le 10 juin.',
        explain: b('Necessity (il est essentiel que, il faut que) calls for the subjunctive.', 'La nécessité (il est essentiel que, il faut que) appelle le subjonctif.'),
      }),
      sort(b('Indicative or subjunctive?', 'Indicatif ou subjonctif ?'), [b('+ indicative', '+ indicatif'), b('+ subjunctive', '+ subjonctif')], [
        ['étant donné que', 0],
        ['afin que', 1],
        ['dès que', 0],
        ['bien que', 1],
        ['il est certain que', 0],
        ['il est souhaitable que', 1],
      ], { explain: b('A fact or a certainty: indicative. A purpose, a concession, a wish: subjunctive.', 'Un fait ou une certitude : indicatif. Un but, une concession, un souhait : subjonctif.') }),
      card(b('Dont, auquel, ce qui', 'Dont, auquel, ce qui'), b('Go back to the verb: its preposition chooses the pronoun.', 'Revenez au verbe : c’est sa préposition qui choisit le pronom.'), {
        ex: [
          ['Voici le dossier dont je vous ai parlé.', b('Here is the file that I told you about. (parler de)', 'parler de')],
          ['C’est un projet auquel nous tenons.', b('It is a project that matters to us. (tenir à)', 'tenir à')],
          ['Vous trouverez ci-joint ce dont vous avez besoin.', b('Please find attached what you need. (avoir besoin de)', 'avoir besoin de')],
          ['Le plan est approuvé, ce qui nous permet de commencer.', b('The plan is approved, which allows us to start. (the whole idea)', 'ce qui reprend toute l’idée')],
        ],
      }),
      mc(P.word, ['auxquelles', 'desquelles', 'dont', 'que'], {
        fr: 'Les questions ___ vous faites allusion seront traitées à la prochaine réunion.',
        explain: b('Faire allusion **à** + les questions = **auxquelles**.', 'Faire allusion **à** + les questions = **auxquelles**.'),
      }),
      mc(P.word, ['faute', 'à cause', 'en raison', 'au lieu'], {
        fr: 'La demande a été refusée, ___ d’avoir été présentée à temps.',
        explain: b('**Faute de** + infinitive = because it was not done. « À cause de » and « en raison de » are followed by a noun.', '**Faute de** + infinitif = parce que cela n’a pas été fait. « À cause de » et « en raison de » sont suivis d’un nom.'),
      }),
      ord(P.order, 'Nous vous prions de nous faire parvenir les documents manquants.', { tr: 'Please send us the missing documents.' }),
    ],
    [
      b('Look around the blank before you look at the choices.', 'Regardez autour du blanc avant de regarder les choix.'),
      b('With avoir, agreement only if the direct object comes before the verb.', 'Avec avoir, l’accord se fait seulement si le complément direct est placé avant le verbe.'),
      b('The preposition of the verb chooses dont or auquel.', 'La préposition du verbe choisit dont ou auquel.'),
    ],
    [['faire parvenir', b('to send, to forward', 'envoyer')], ['faire part de', b('to inform of, to share', 'communiquer')], ['entrer en vigueur', b('to come into force', 'commencer à s’appliquer')], ['ci-joint', b('attached, enclosed', 'dans le même envoi')], ['faire allusion à', b('to refer to, to hint at', 'parler de façon indirecte')]],
  ),

  lesson(C, 3, ['find-the-error', 'trouver-l-erreur'],
    b('Find the error, then polish the text', 'Trouver l’erreur, puis améliorer le texte'),
    b('Four quick checks to spot an error, and the clear tone of level C.', 'Quatre vérifications rapides pour repérer une erreur, et le ton clair du niveau C.'),
    [b('Check a sentence in four passes', 'Vérifier une phrase en quatre relectures'), b('Replace expressions copied from English', 'Remplacer les calques de l’anglais'), b('Write more concisely and more politely', 'Écrire avec plus de concision et de courtoisie')],
    13,
    [
      card(b('Four quick passes', 'Quatre relectures rapides'), b('In the supervised test, some questions show three parts of a text in bold. You say which one contains an error, or you choose « Aucun des choix offerts » (none of the choices offered) if there is none. Do not reread the sentence ten times at random: each pass looks for **one** thing.', 'Dans le test supervisé, certaines questions montrent trois parties d’un texte en caractères gras. Vous dites laquelle contient une erreur, ou vous choisissez « Aucun des choix offerts » s’il n’y en a pas. Ne relisez pas dix fois la phrase au hasard : à chaque relecture, cherchez **une** seule chose.'), {
        points: [
          b('**1. The verbs**: who is the subject? Which tense, which mood?', '**1. Les verbes** : quel est le sujet ? Quel temps, quel mode ?'),
          b('**2. The agreements**: adjectives and participles.', '**2. Les accords** : adjectifs et participes.'),
          b('**3. The small words**: à, de, dont, que.', '**3. Les petits mots** : à, de, dont, que.'),
          b('**4. The English behind the French**: does a French text really say this?', '**4. L’anglais derrière le français** : est-ce qu’on le dit vraiment ainsi en français ?'),
        ],
      }),
      mc(b('Which part contains an error?', 'Quelle partie contient une erreur ?'), ['a répondu', 'La plupart des employés', 'que nous avons envoyé', 'Aucun des choix offerts'], {
        fr: 'La plupart des employés a répondu au sondage que nous avons envoyé lundi.',
        explain: b('After « la plupart des » + plural noun, the verb is plural: la plupart des employés **ont** répondu.', 'Après « la plupart des » + nom pluriel, le verbe est au pluriel : la plupart des employés **ont** répondu.'),
      }),
      mc(b('Which part contains an error?', 'Quelle partie contient une erreur ?'), ['Je me rappelle de', 'je n’ai pas encore reçu', 'dont nous avons besoin', 'Aucun des choix offerts'], {
        fr: 'Je me rappelle de votre appel, mais je n’ai pas encore reçu les documents dont nous avons besoin.',
        explain: b('In careful writing: se rappeler **quelque chose**, but se souvenir **de** quelque chose. Je me rappelle votre appel.', 'Dans un texte soigné : se rappeler **quelque chose**, mais se souvenir **de** quelque chose. Je me rappelle votre appel.'),
      }),
      mc(b('Which part contains an error?', 'Quelle partie contient une erreur ?'), ['Aucun des choix offerts', 'que vous avez reçus', 'doivent être signés', 'avant le 12 juin'], {
        fr: 'Les documents que vous avez reçus hier doivent être signés avant le 12 juin.',
        explain: b('« Reçus » agrees with « les documents », placed before the verb; « signés » agrees with the subject. There is nothing to correct. In the test too, this answer can be the right one.', '« Reçus » s’accorde avec « les documents », placé avant le verbe ; « signés » s’accorde avec le sujet. Il n’y a rien à corriger. Dans le test aussi, cette réponse peut être la bonne.'),
      }),
      mc(b('Which part contains an error?', 'Quelle partie contient une erreur ?'), ['va adresser ces enjeux', 'lors de sa prochaine réunion', 'qui aura lieu à Gatineau', 'Aucun des choix offerts'], {
        fr: 'Le comité va adresser ces enjeux lors de sa prochaine réunion, qui aura lieu à Gatineau.',
        explain: b('« To address an issue » is not « adresser ». You say **aborder**, **examiner** or **traiter** a question. In French, you address a letter to someone.', '« To address an issue » ne se dit pas « adresser ». On **aborde**, on **examine** ou on **traite** une question. En français, on adresse une lettre à quelqu’un.'),
      }),
      pairs(b('Match each professional expression with its meaning.', 'Associez chaque expression professionnelle à son sens.'), [
        ['aborder un sujet', b('to bring up a subject', 'commencer à en parler')],
        ['présenter une demande', b('to submit an application', 'faire une démarche officielle')],
        ['respecter une échéance', b('to meet a deadline', 'finir à temps')],
        ['pourvoir un poste', b('to fill a position', 'trouver quelqu’un pour l’occuper')],
        ['joindre un document', b('to attach a document', 'l’ajouter à un envoi')],
      ]),
      sort(b('Correct, or to be corrected?', 'Correct ou à corriger ?'), [b('correct', 'correct'), b('to be corrected', 'à corriger')], [
        ['une lettre bien rédigée', 0],
        ['la directrice que j’ai rencontré', 1],
        ['les données reçues hier', 0],
        ['malgré que le délai est court', 1],
        ['des mesures temporaires', 0],
        ['quatre-vingts-deux demandes', 1],
      ], { explain: b('La directrice que j’ai **rencontrée**. **Bien que** le délai **soit** court. **Quatre-vingt-deux**: the s disappears when another number follows.', 'La directrice que j’ai **rencontrée**. **Bien que** le délai **soit** court. **Quatre-vingt-deux** : le s disparaît quand un autre nombre suit.') }),
      dict('Les documents que vous nous avez envoyés sont incomplets.', { voice: 'f', hint: b('Think of the agreement: what was sent?', 'Pensez à l’accord : qu’est-ce qui a été envoyé ?') }),
      card(b('Level C: clear, short, courteous', 'Niveau C : clair, court, courtois'), b('Level C also means **improving** a text: tone, clarity, brevity.', 'Le niveau C, c’est aussi savoir **améliorer** un texte : le ton, la clarté, la concision.'), {
        table: {
          head: [b('Heavy or blunt', 'Lourd ou brusque'), b('Better', 'Mieux')],
          rows: [
            ['Nous avons pris la décision de procéder à l’annulation de la réunion.', 'Nous avons annulé la réunion.'],
            ['Dû au fait que le budget est limité, …', 'Comme le budget est limité, …'],
            ['Vous avez oublié de signer.', 'Il manque votre signature.'],
          ],
        },
      }),
      mc(b('Which version would you send to a citizen?', 'Quelle version enverriez-vous à un citoyen ?'), [
        'Pour traiter votre demande, nous avons besoin de votre signature sur le formulaire ci-joint.',
        'Nous ne pouvons pas traiter votre demande, car vous n’avez pas suivi des consignes pourtant claires.',
        'On ne peut rien faire avec votre demande, désolé. Il faut tout recommencer depuis le début.',
        'L’analyse de la conformité de votre demande a permis de conclure à la non-conformité de celle-ci.',
      ], { fr: 'La demande est incomplète : le formulaire n’est pas signé.', explain: b('It says what is needed and gives the means to do it. The others blame, sound too casual, or hide the message behind heavy nouns.', 'Elle dit ce qu’il faut et donne le moyen de le faire. Les autres accusent, sont trop familières ou cachent le message derrière des noms lourds.') }),
      write(b('Write, then correct yourself (80 to 120 words)', 'Écrivez, puis corrigez-vous (80 à 120 mots)'), b('You will write no text in the test, but correcting your own text is excellent training. You must postpone a training session. Write to the participants: the change, the reason, what they have to do. Then do the four passes.', 'Vous n’écrirez aucun texte pendant le test, mais corriger son propre texte est un excellent entraînement. Vous devez reporter une formation. Écrivez aux participants : le changement, la raison, ce qu’ils doivent faire. Faites ensuite les quatre relectures.'), 80, 120, [
        b('The change in the first sentence', 'Le changement dès la première phrase'),
        b('A clear action with a date', 'Une action claire avec une date'),
        b('One subjunctive (afin que…)', 'Un subjonctif (afin que…)'),
        b('Agreements checked one by one', 'Des accords vérifiés un par un'),
      ], 'Objet : Formation du 14 mai reportée\n\nBonjour à toutes et à tous,\n\nLa formation sur la rédaction claire, prévue le 14 mai, est reportée au 28 mai, de neuf heures à midi. Notre formatrice est malade et nous préférons attendre son retour.\n\nVotre inscription reste valide : si la nouvelle date vous convient, vous n’avez rien à faire. Dans le cas contraire, je vous prie de m’en aviser avant le 21 mai, afin que je puisse offrir votre place à une autre personne.\n\nJe vous remercie de votre compréhension.\n\nMariam Diallo', { phrases: ['La formation prévue le… est reportée au…', 'Dans le cas contraire, …', 'Je vous prie de…', 'afin que je puisse…'] }),
    ],
    [
      b('One pass, one type of error.', 'Une relecture, un type d’erreur.'),
      b('« Aborder une question », « présenter une demande », « respecter une échéance »: learn the verb and the noun together.', '« Aborder une question », « présenter une demande », « respecter une échéance » : apprenez le verbe et le nom ensemble.'),
      b('A good text says what to do, without blaming.', 'Un bon texte dit quoi faire, sans accuser.'),
    ],
    [['reporter', b('to postpone', 'remettre à plus tard')], ['pourvoir un poste', b('to fill a position', 'trouver un titulaire')], ['la concision', b('brevity', 'l’art de dire beaucoup en peu de mots')], ['un calque', b('a word-for-word copy from another language', 'une traduction mot à mot')], ['aviser', b('to notify', 'informer')]],
  ),
];
