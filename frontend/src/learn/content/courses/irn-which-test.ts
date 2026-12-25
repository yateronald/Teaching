import type { CourseAbout } from '../../types';
import { b, card, dlg, doc, exam, gap, lesson, mc, ord, P, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Since 1 January 2026, France asks for a set level of French for a first multi-year residence card (A2), a first resident card (B1) and French nationality (B2). This course helps you find your level, choose a proof the prefecture accepts (TCF, TEF or a diploma) and plan each step without losing time or money. The rules were checked on the official pages in December 2026: always check your own case on service-public.gouv.fr before you pay for a test. We are an independent school, not a State service.',
    'Depuis le 1er janvier 2026, la France demande un niveau de français précis pour une première carte de séjour pluriannuelle (A2), une première carte de résident (B1) et la nationalité française (B2). Ce cours vous aide à trouver votre niveau, à choisir un justificatif accepté par la préfecture (TCF, TEF ou diplôme) et à organiser vos démarches sans perdre de temps ni d’argent. Les règles ont été contrôlées sur les pages officielles en décembre 2026 : vérifiez toujours votre situation sur service-public.gouv.fr avant de payer un test. Nous sommes une école indépendante, pas un service de l’État.',
  ),
  outcomes: [
    b('Know which level your file needs: A2, B1 or B2', 'Savoir quel niveau votre dossier demande : A2, B1 ou B2'),
    b('Tell an accepted proof from one that will be refused', 'Distinguer un justificatif accepté d’un justificatif refusé'),
    b('Check whether you also need the civic exam', 'Vérifier si vous devez aussi passer l’examen civique'),
    b('Ask a test centre for information, by phone and by email', 'Demander des renseignements à un centre d’examen, au téléphone et par courriel'),
  ],
};

const C = 'irn-which-test';
export default [
  lesson(C, 1, ['the-level-for-your-document', 'le-niveau-pour-votre-titre'],
    b('The level for your document', 'Le niveau demandé pour votre titre'),
    b('Match each application (multi-year card, resident card, nationality) with its level of French.', 'Associer chaque demande (carte pluriannuelle, carte de résident, nationalité) à son niveau de français.'),
    [b('Learn the three levels: A2, B1, B2', 'Connaître les trois niveaux : A2, B1, B2'), b('Know who does not need a proof', 'Savoir qui n’a pas besoin de justificatif'), b('Read a request from the prefecture', 'Lire une demande de la préfecture')],
    13,
    [
      card(b('Three applications, three levels', 'Trois demandes, trois niveaux'), b('Since **1 January 2026**, the level depends on what you ask for.', 'Depuis le **1er janvier 2026**, le niveau dépend de ce que vous demandez.'), {
        table: {
          head: [b('You ask for…', 'Vous demandez…'), b('Level', 'Niveau')],
          rows: [
            ['une première carte de séjour pluriannuelle', 'A2'],
            ['une première carte de résident (10 ans)', 'B1'],
            ['la nationalité française (par décret ou par mariage)', b('B2, spoken and written', 'B2, à l’oral et à l’écrit')],
          ],
        },
      }),
      mc(P.choose, ['A2', 'B1', 'B2', 'C1'], {
        fr: 'Karim vit en France depuis un an. Il demande sa première carte de séjour pluriannuelle. Quel niveau faut-il ?',
        explain: b('This is his first multi-year card: the level is A2. B1 is for a first resident card, B2 for nationality.', 'C’est sa première carte pluriannuelle : niveau A2. Le B1 est demandé pour une première carte de résident, le B2 pour la nationalité.'),
      }),
      sort(b('Which level is needed?', 'Quel niveau faut-il ?'), ['A2', 'B1', 'B2'], [
        ['une première carte de séjour pluriannuelle', 0],
        ['une première carte de résident', 1],
        ['une demande de naturalisation', 2],
        ['la nationalité française par mariage', 2],
      ]),
      card(b('What can you do at each level?', 'Que sait-on faire à chaque niveau ?'), b('A level describes what you can **do** with French, not how many grammar rules you know.', 'Un niveau décrit ce que vous savez **faire** en français, pas le nombre de règles de grammaire que vous connaissez.'), {
        points: [
          b('**A2**: talk about your family, your home, your work. Fill in a form. Understand a short message.', '**A2** : parler de sa famille, de son logement, de son travail. Remplir un formulaire. Comprendre un message court.'),
          b('**B1**: tell a story, explain a problem, give your opinion in a few sentences.', '**B1** : raconter, expliquer un problème, donner son avis en quelques phrases.'),
          b('**B2**: defend an opinion with arguments, follow a debate, write a clear and organised text.', '**B2** : défendre une opinion avec des arguments, suivre un débat, écrire un texte clair et organisé.'),
        ],
      }),
      pairs(b('Match each sentence with its level.', 'Associez chaque phrase à son niveau.'), [
        ['J’habite à Lille avec ma femme et mes deux enfants.', 'A2'],
        ['Hier, j’ai raté mon train parce que le bus était en retard.', 'B1'],
        ['Certes, le télétravail fait gagner du temps, mais il isole certains salariés.', 'B2'],
      ]),
      trap(b('Not everybody needs a proof', 'Tout le monde n’est pas concerné'), b('Look at these cases before you pay for a test.', 'Regardez ces cas avant de payer un test.'), {
        points: [
          b('**Renewal**: no language proof is asked for the same card.', '**Renouvellement** : aucun justificatif de langue n’est demandé pour la même carte.'),
          b('**Age**: for residence cards, the rule no longer applies after **65**. For nationality, there is no general age limit.', '**Âge** : pour les cartes de séjour, la règle ne s’applique plus après **65 ans**. Pour la nationalité, il n’y a pas de limite d’âge générale.'),
          b('**Category**: for the multi-year card, seasonal workers, people with subsidiary protection and stateless people are not concerned. Some resident cards are not concerned either.', '**Catégorie** : pour la carte pluriannuelle, les travailleurs saisonniers, les bénéficiaires de la protection subsidiaire et les apatrides ne sont pas concernés. Certaines cartes de résident ne sont pas concernées non plus.'),
          b('**Health**: if your health or a disability makes the test difficult or impossible, a medical certificate can give you adapted conditions or an exemption.', '**Santé** : si votre santé ou un handicap rend le test difficile ou impossible, un certificat médical peut donner droit à un aménagement ou à une dispense.'),
        ],
      }),
      doc({ look: 'letter', title: b('Letter from the prefecture', 'Courrier de la préfecture'), text: 'Madame,\n\nVous avez demandé une première carte de résident. Votre dossier est incomplet.\nIl manque le justificatif de votre niveau de français.\n\nMerci d’envoyer ce document avant le 30 juin.\n\nLe bureau du séjour' },
        b('What must she send?', 'Que doit-elle envoyer ?'), [
          b('A proof of level B1', 'Un justificatif de niveau B1'),
          b('A proof of level A2', 'Un justificatif de niveau A2'),
          b('Her old residence card', 'Son ancienne carte de séjour'),
          b('A letter from her employer', 'Une lettre de son employeur'),
        ], { explain: b('« Première carte de résident » means level B1.', '« Première carte de résident » : le niveau demandé est B1.') }),
      gap(P.complete, 'Pour une première carte de ___, il faut le niveau B1. Pour devenir ___, il faut le niveau B2.', ['résident', ['français', 'française']]),
      say('Je voudrais savoir quel niveau de français est demandé pour mon dossier.', 'I would like to know which level of French is required for my file.'),
    ],
    [
      b('First multi-year card: A2. First resident card: B1. Nationality: B2.', 'Première carte pluriannuelle : A2. Première carte de résident : B1. Nationalité : B2.'),
      b('No language proof to renew the same card.', 'Pas de justificatif de langue pour renouveler la même carte.'),
      b('Check your own case on service-public.gouv.fr.', 'Vérifiez votre cas sur service-public.gouv.fr.'),
    ],
    [['un titre de séjour', b('a residence permit', 'document qui autorise à vivre en France')], ['une carte pluriannuelle', b('a multi-year card', 'carte valable plusieurs années')], ['un justificatif', b('a supporting document, proof', 'document qui prouve quelque chose')], ['un dossier', b('a file, an application', 'ensemble des documents')]],
  ),

  lesson(C, 2, ['proofs-that-are-accepted', 'les-justificatifs-acceptes'],
    b('The proofs that are accepted', 'Les justificatifs acceptés'),
    b('Tests, diplomas, dates: know what the prefecture takes and what it refuses.', 'Tests, diplômes, dates : savoir ce que la préfecture accepte et ce qu’elle refuse.'),
    [b('Tell a test from a diploma', 'Distinguer un test d’un diplôme'), b('Check whether a certificate is still valid', 'Vérifier si une attestation est encore valable'), b('Avoid the most common refusals', 'Éviter les refus les plus fréquents')],
    13,
    [
      card(b('Two kinds of proof', 'Deux sortes de justificatifs'), b('You need **one** of these, not both.', 'Il vous faut **un seul** de ces documents, pas les deux.'), {
        table: {
          head: [b('A test', 'Un test'), b('A diploma', 'Un diplôme')],
          rows: [
            ['TCF, TEF', 'DELF, DALF, DFP…'],
            [b('gives your level on that day', 'donne votre niveau ce jour-là'), b('proves one level: you pass or you fail', 'prouve un niveau : on réussit ou on échoue')],
            [b('valid for 2 years', 'valable 2 ans'), b('valid for life', 'valable toute la vie')],
          ],
        },
      }),
      gap(P.complete, 'Un test comme le TCF est valable deux ___. Un diplôme comme le DELF est valable toute la ___.', [['ans', 'années'], 'vie']),
      card(b('Other French diplomas', 'Les autres diplômes français'), b('Did you study in France? A French diploma can be enough: **brevet**, **CAP**, **BEP**, **baccalauréat** or higher. Show the diploma itself, not a school report.', 'Vous avez étudié en France ? Un diplôme français peut suffire : **brevet**, **CAP**, **BEP**, **baccalauréat** ou plus. Présentez le diplôme lui-même, pas un bulletin scolaire.')),
      trap(b('Diplomas from other countries', 'Les diplômes d’un autre pays'), b('A **foreign diploma is not accepted**, even if you studied in French in a French-speaking country. Many people learn this too late. In that case, take a test.', 'Un **diplôme étranger n’est pas accepté**, même si vous avez étudié en français dans un pays francophone. Beaucoup de personnes l’apprennent trop tard. Dans ce cas, passez un test.')),
      sort(b('You are asking for a first resident card (B1). Will the prefecture accept this document?', 'Vous demandez une première carte de résident (B1). La préfecture va-t-elle accepter ce document ?'), [b('accepted', 'accepté'), b('not accepted', 'refusé')], [
        ['une attestation TCF IRN de niveau B1, de l’année dernière', 0],
        ['un DELF B1 obtenu en 2015', 0],
        ['un CAP obtenu à Marseille', 0],
        ['un baccalauréat sénégalais, passé en français', 1],
        ['un test gratuit sur Internet', 1],
        ['une attestation TEF de 2022', 1],
      ], { explain: b('The DELF is valid for life. The 2022 TEF is more than two years old. A foreign diploma is not accepted, even in French.', 'Le DELF est valable toute la vie. Le TEF de 2022 a plus de deux ans. Un diplôme étranger n’est pas accepté, même en français.') }),
      doc({ look: 'page', title: b('Certificate', 'Attestation'), text: 'ATTESTATION DE NIVEAU TCF IRN\n\nNom : DIALLO\nPrénom : Aïssatou\nDate de l’épreuve : 14 mars 2026\n\nCompréhension orale | B1\nCompréhension écrite | A2\nExpression orale | B1\nExpression écrite | A2\n\nNiveau global A2 | atteint\nNiveau global B1 | non atteint' },
        b('Aïssatou wants a first resident card. What should she do?', 'Aïssatou demande une première carte de résident. Que doit-elle faire ?'), [
          b('Work on reading and writing, then retake a test', 'Travailler l’écrit et repasser un test'),
          b('Send this certificate: everything is fine', 'Envoyer cette attestation : tout va bien'),
          b('Wait two years', 'Attendre deux ans'),
          b('Ask for nationality instead', 'Demander plutôt la nationalité'),
        ], { explain: b('Read the last line: she has not reached overall level B1. In the TCF IRN, overall B1 means B1 in three papers and at least a high A2 in the fourth. Reading and writing are her weak papers.', 'Lisez la dernière ligne : elle n’a pas atteint le niveau global B1. Au TCF IRN, ce niveau demande B1 dans trois épreuves et au moins le haut du niveau A2 dans la quatrième. Ses points faibles sont la lecture et l’écriture.') }),
      mc(P.choose, [
        b('No, it is more than two years old', 'Non, elle a plus de deux ans'),
        b('Yes, it is valid for life', 'Oui, elle est valable toute la vie'),
        b('Yes, until December 2027', 'Oui, jusqu’en décembre 2027'),
        b('Yes, if the level is B2', 'Oui, si le niveau est B2'),
      ], { explain: b('From May 2025 to July 2027 is more than two years: Omar must take the test again.', 'De mai 2025 à juillet 2027, il y a plus de deux ans : Omar doit repasser le test.'), fr: 'Omar a passé le TCF en mai 2025. Il dépose son dossier en juillet 2027. Son attestation est-elle valable ?' }),
      ord(P.order, 'Mon attestation est valable jusqu’au mois de mars.', { tr: 'My certificate is valid until March.' }),
    ],
    [
      b('TCF or TEF: valid for 2 years. DELF or DALF: valid for life.', 'TCF ou TEF : valable 2 ans. DELF ou DALF : valable toute la vie.'),
      b('French diplomas can be enough; foreign diplomas are not accepted.', 'Un diplôme français peut suffire ; un diplôme étranger n’est pas accepté.'),
      b('Aim for the level in all four papers; what counts is the overall level on the certificate.', 'Visez le niveau demandé dans les quatre épreuves ; c’est le niveau global de l’attestation qui compte.'),
    ],
    [['une attestation', b('a certificate, an official statement', 'document officiel qui confirme un résultat')], ['valable', b('valid', 'qui peut encore servir')], ['une épreuve', b('a paper, a part of an exam', 'partie d’un examen')], ['repasser un test', b('to take a test again', 'passer un test une nouvelle fois')]],
  ),

  lesson(C, 3, ['make-your-plan', 'organiser-ses-demarches'],
    b('Make your plan', 'Organiser ses démarches'),
    b('Choose your test, contact a centre and check whether you need the civic exam.', 'Choisir son test, contacter un centre et vérifier si l’examen civique est nécessaire.'),
    [b('Follow five steps in order', 'Suivre cinq étapes dans l’ordre'), b('Phone a test centre', 'Téléphoner à un centre d’examen'), b('Write a request for information', 'Écrire une demande de renseignements')],
    13,
    [
      card(b('Five steps', 'Cinq étapes'), b('Do them in this order: you will not pay for a test you don’t need.', 'Suivez cet ordre : vous ne paierez pas un test inutile.'), {
        points: [
          b('**1.** Find the level for your document.', '**1.** Trouvez le niveau demandé pour votre titre.'),
          b('**2.** Look at home: do you already have an accepted diploma?', '**2.** Cherchez chez vous : avez-vous déjà un diplôme accepté ?'),
          b('**3.** If not, choose a test (TCF IRN or TEF IRN) or a diploma such as the DELF.', '**3.** Sinon, choisissez un test (TCF IRN ou TEF IRN) ou un diplôme comme le DELF.'),
          b('**4.** Book early: places can go quickly and results take time.', '**4.** Réservez tôt : les places partent parfois vite et les résultats prennent du temps.'),
          b('**5.** Check whether you also need the civic exam.', '**5.** Vérifiez si vous devez aussi passer l’examen civique.'),
        ],
      }),
      tip(b('TCF or TEF?', 'TCF ou TEF ?'), b('For residence and nationality, both have the **same value**. Compare what matters to you: the nearest centre, the next date and the price. Each centre sets its own price.', 'Pour le séjour et la nationalité, les deux ont la **même valeur**. Comparez ce qui compte pour vous : le centre le plus proche, la prochaine date et le prix. Chaque centre fixe son prix.')),
      dlg(b('At the test centre', 'Au centre d’examen'), b('Ilyana phones a test centre.', 'Ilyana téléphone à un centre d’examen.'), [['Ilyana', 'f'], ['Le centre', 'm']], [
        [1, 'Centre de langues, bonjour !', 'Language centre, hello!'],
        [0, 'Bonjour. Je voudrais m’inscrire au TCF IRN, s’il vous plaît.', 'Hello. I would like to register for the TCF IRN, please.'],
        [1, 'D’accord. C’est pour quelle démarche ?', 'All right. What is it for?'],
        [0, { options: ['C’est pour une première carte de résident.', 'C’est pour mercredi matin, vers dix heures et demie.', 'C’est à côté de la gare, au deuxième étage.'], explain: b('« Démarche » = the official procedure you are doing.', '« Démarche » = ce que vous faites auprès de l’administration.') }],
        [1, 'Très bien. La prochaine session est le 12 février. Il reste quatre places.', 'Very well. The next session is on 12 February. There are four places left.'],
        [0, { options: ['Combien coûte l’inscription ?', 'Depuis quand habitez-vous ici ?', 'Vous êtes combien dans la famille ?'] }],
        [1, 'Le prix est sur notre site. Vous pouvez payer en ligne.', 'The price is on our website. You can pay online.'],
        [0, 'Qu’est-ce que je dois apporter le jour du test ?', 'What do I have to bring on the day?'],
        [1, 'Votre convocation et une pièce d’identité valide, avec photo.', 'Your test appointment letter and a valid photo ID.'],
      ], true),
      exam(b('Do you also need the civic exam?', 'Faut-il aussi l’examen civique ?'), b('The civic exam is a **different** exam: 40 multiple-choice questions in French on life in France. It is needed for a **first multi-year card**, a **first resident card** and **naturalisation**. It is not needed to renew a card, or to become French through marriage. There are exemptions (over 65 for a residence card, health reasons, some protected statuses): check your case.', 'L’examen civique est un **autre** examen : 40 questions à choix multiples, en français, sur la vie en France. Il est demandé pour une **première carte pluriannuelle**, une **première carte de résident** et la **naturalisation**. Il n’est pas demandé pour renouveler une carte, ni pour devenir français par mariage. Il existe des dispenses (plus de 65 ans pour un titre de séjour, raisons de santé, certains statuts de protection) : vérifiez votre cas.')),
      sort(b('Is the civic exam needed?', 'L’examen civique est-il demandé ?'), [b('yes', 'oui'), b('no', 'non')], [
        ['première carte de séjour pluriannuelle', 0],
        ['première carte de résident', 0],
        ['naturalisation', 0],
        ['renouvellement de la même carte', 1],
        ['nationalité par mariage', 1],
      ]),
      ord(P.order, 'Qu’est-ce que je dois apporter le jour du test ?', { tr: 'What do I have to bring on the day of the test?' }),
      write(b('Write an email (40 to 80 words)', 'Écrivez un courriel (40 à 80 mots)'), b('Write to a test centre. Say who you are, which document you are asking for, and ask at least two questions (date, price, documents to bring).', 'Écrivez à un centre d’examen. Dites qui vous êtes, quel titre vous demandez, et posez au moins deux questions (date, prix, documents à apporter).'), 40, 80, [
        b('Bonjour, + who you are', 'Bonjour, + qui vous êtes'),
        b('The document you are asking for', 'Le titre que vous demandez'),
        b('At least two clear questions', 'Au moins deux questions claires'),
        b('Thanks and signature', 'Remerciements et signature'),
      ], 'Bonjour,\n\nJe m’appelle Daniel Osei et j’habite à Tours. Je demande une première carte de résident et je dois prouver mon niveau B1. Je voudrais m’inscrire au TCF IRN dans votre centre.\n\nQuelle est la date de la prochaine session ? Combien coûte l’inscription ? Est-ce que je dois apporter une photo ?\n\nJe vous remercie de votre réponse.\n\nCordialement,\nDaniel Osei', {
        phrases: ['Je voudrais m’inscrire à…', 'Quelle est la date de… ?', 'Combien coûte… ?', 'Je vous remercie de votre réponse.'],
      }),
    ],
    [
      b('Level first, then proof, then booking.', 'D’abord le niveau, ensuite le justificatif, puis l’inscription.'),
      b('TCF and TEF have the same value: compare dates, places and prices.', 'Le TCF et le TEF ont la même valeur : comparez dates, lieux et prix.'),
      b('The civic exam is separate from the language test.', 'L’examen civique est différent du test de langue.'),
    ],
    [['s’inscrire', b('to register', 'donner son nom pour participer')], ['une session', b('a test date', 'date d’examen')], ['une convocation', b('an official invitation to attend', 'document qui donne la date, l’heure et le lieu')], ['une pièce d’identité', b('an identity document', 'carte d’identité, passeport…')]],
  ),
];
