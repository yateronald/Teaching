import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Master true B2 conversational flow and 5-minute pacing in TEF Expression Orale Section A. Instead of reading a mechanical list of questions, you will combine formal inversion, polite indirect questions, active reformulation, spontaneous follow-up probes, and clear time management across realistic phone simulations.',
    'Maîtrisez la fluidité conversationnelle B2 et la gestion des cinq minutes en section A du TEF. Au lieu de réciter une liste mécanique, vous combinerez inversion formelle, questions indirectes, reformulation active, relances spontanées et pilotage naturel du rythme au téléphone.',
  ),
  outcomes: [
    b('Vary B2 question grammar effortlessly between inversion and polite indirect stems', 'Alterner avec aisance inversion formelle et questions indirectes (j’aimerais savoir si)'),
    b('Pivot smoothly from the examiner’s answers using Si j’ai bien compris and Dans ce cas', 'Rebondir spontanément sur chaque réponse avec Si j’ai bien compris et Dans ce cas'),
    b('Handle hurried, vague, or redirecting interlocutors calmly without losing rapport', 'Gérer un interlocuteur pressé ou évasif avec tact sans rompre la fluidité de l’appel'),
    b('Pace a complete 5-minute call in three logical clusters and close with a crisp summary', 'Structurer un appel complet de cinq minutes en trois blocs thématiques et conclure avec brio'),
  ],
};

const DOC_SEJOUR_VAN: Doc = {
  look: 'ad',
  title: b('Petite annonce : Évasion Nord Vanlife Ottawa', 'Petite annonce : Évasion Nord Vanlife Ottawa'),
  text: 'ÉVASION NORD VANLIFE OTTAWA\nLocation de fourgons aménagés quatre saisons\nCuisine équipée, chauffage stationnaire et assistance routière inclus\nAppelez notre équipe pour préparer votre escapade sur mesure !',
};

const DOC_CAMP_CODAGE: Doc = {
  look: 'ad',
  title: b('Petite annonce : Académie Numérique Nantes', 'Petite annonce : Académie Numérique Nantes'),
  text: 'ACADÉMIE NUMÉRIQUE NANTES\nStage intensif création web en six semaines\nPetits groupes, suivi individuel et projets concrets en entreprise\nContactez notre conseillère pédagogique par téléphone pour évaluer votre parcours.',
};

const DOC_CLUB_TENNIS: Doc = {
  look: 'notice',
  title: b('Notice : Club Sportif Rive-Sud Montréal', 'Notice : Club Sportif Rive-Sud Montréal'),
  text: 'CLUB SPORTIF RIVE-SUD MONTRÉAL\nAccès libre aux terrains couverts, tournois amicaux et cours collectifs tout niveau\nAmbiance conviviale toute l’année\nRenseignements et inscriptions au secrétariat téléphonique.',
};

const DOC_STUDIO_PHOTO: Doc = {
  look: 'ad',
  title: b('Petite annonce : Atelier Lumière Toulouse', 'Petite annonce : Atelier Lumière Toulouse'),
  text: 'ATELIER LUMIÈRE TOULOUSE\nLocation de studio photo équipé et stages portrait le week-end\nÉclairage professionnel et fonds colorés fournis sur place\nAppelez-nous pour réserver votre créneau horaire.',
};

const DOC_EXAM_RETRAITE_ECRITURE: Doc = {
  look: 'notice',
  title: b('Annonce type TEF : Séjour Écriture & Nature en Charlevoix', 'Annonce type TEF : Séjour Écriture & Nature en Charlevoix'),
  text: 'SÉJOUR ÉCRITURE & NATURE EN CHARLEVOIX\nSemaine immersive d’ateliers créatifs au bord du fleuve\nHébergement en auberge chaleureuse et repas locaux compris\nPlaces limitées à douze participants - Appelez l’organisatrice pour toute précision.',
};

const C = 'tef26-eoa-08';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eoa-08-l1-inversion-indirect-variety', 'tef26-eoa-08-l1-inversion-et-questions-indirectes'],
    b('Breaking the checklist: inversion & indirect questions', 'Sortir de la liste : inversion et questions indirectes'),
    b('Replace repetitive Est-ce que stems with crisp formal inversion and B2 indirect questions.', 'Remplacer les Est-ce que répétitifs par des inversions élégantes et des questions indirectes B2.'),
    [
      b('Contrast three interrogative registers (rising tone, est-ce que, formal inversion / indirect)', 'Distinguer les trois registres interrogatifs et choisir la forme B2 adaptée au téléphone'),
      b('Use indirect stems (j’aimerais savoir si, savez-vous quand) without inverting word order after si', 'Maîtriser la structure des questions indirectes sans fautes d’ordre des mots'),
      b('Apply complex noun inversion cleanly on campervan rental questions', 'Construire des inversions simples et complexes fluides sur une annonce de location'),
    ],
    12,
    [
      exam(
        b('Why B2 Examiners Penalize Repetitive Checklist Questioning', 'Pourquoi le jury sanctionne les listes de questions répétitives'),
        b(
          'In TEF Section A, asking ten questions starting with *« Est-ce que… ? »* or *« Et… ? »* caps your grammar score at B1 even if your vocabulary is strong. To unlock **B2 / NCLC 7+**, alternate smoothly between **formal inversion** (*Proposez-vous… ? Le chauffage fonctionne-t-il… ?*) and **polite indirect questions** (*J’aimerais savoir si…*, *Pourriez-vous m’indiquer ce que…*).',
          'En section A, enchaîner dix questions commençant par *« Est-ce que… ? »* ou *« Et… ? »* bloque la note grammaticale en B1 même avec un bon vocabulaire. Pour atteindre **B2 / NCLC 7+**, alternez **inversion formelle** (*Proposez-vous… ? Le tarif inclut-il… ?*) et **questions indirectes polies** (*J’aimerais savoir si…*, *Pourriez-vous m’indiquer si…*).',
        ),
      ),
      card(
        b('Three clean B2 question patterns (no Est-ce que repetition)', 'Trois schémas B2 pour varier chaque question'),
        b(
          'Notice the exact grammar rule on **indirect questions**: after *si*, *quand*, or *comment*, keep normal **subject + verb** order!',
          'Retenez la règle d’or de l’**interrogation indirecte** : après *si*, *quand*, *où* ou *comment*, on conserve l’ordre **sujet + verbe** sans inversion !',
        ),
        {
          ex: [
            ['Proposez-vous une formule à la semaine pour la basse saison ?', b('Do you offer a weekly rate for the low season?', 'Inversion pronominale directe : verbe + trait d’union + vous.')],
            ['Le tarif journalier inclut-il la literie et le nécessaire de cuisine ?', b('Does the daily rate include bedding and kitchenware?', 'Inversion complexe : sujet nominal + verbe + pronom de reprise -il.')],
            ['J’aimerais savoir si le permis standard suffit pour conduire ce fourgon.', b('I would like to know whether a standard license is enough to drive this van.', 'Question indirecte : ordre sujet + verbe normal après si.')],
          ],
        },
      ),
      flash(
        b('High-level B2 question openers', 'Amorces B2 pour varier vos questions'),
        [
          ['J’aimerais savoir si…', b('I would like to know whether…', 'introduit une question fermée sur un ton poli et posé')],
          ['Pourriez-vous m’indiquer… ?', b('Could you tell me…?', 'formule de politesse au conditionnel suivie d’un mot interrogatif')],
          ['Savez-vous à partir de quand… ?', b('Do you know starting from when…?', 'vérifie une date ou un horaire sans brusquer')],
          ['Ce forfait comprend-il… ?', b('Does this package include…?', 'inversion complexe fluide avec un nom masculin singulier')],
          ['Faut-il prévoir… ?', b('Must one plan for / bring…?', 'inversion impersonnelle rapide pour vérifier une exigence')],
          ['Serait-il possible de… ?', b('Would it be possible to…?', 'demande souple au conditionnel pour vérifier une exception')],
        ],
      ),
      doc(
        DOC_SEJOUR_VAN,
        b('Which set of questions avoids repeating the Ottawa campervan ad while varying B2 grammar?', 'Quelle série évite de répéter l’annonce du fourgon tout en variant la grammaire B2 ?'),
        [
          b('Does the rate depend on the season? I would also like to know if winter tires are fitted and where pickup happens.', 'Le tarif varie-t-il selon la saison ? J’aimerais aussi savoir si les pneus d’hiver sont montés et où s’effectue la prise en main.'),
          b('Do the vans have a kitchen, stationary heater, and four-season insulation included?', 'Est-ce que les fourgons ont une cuisine équipée, un chauffage et une isolation quatre saisons ?'),
          b('Can you tell me if your team is in Ottawa and provides roadside help?', 'Pouvez-vous me dire si votre équipe est à Ottawa et inclut l’assistance ?'),
          b('How is the campervan equipped, and is this an ad for an getaway?', 'Comment le fourgon est-il aménagé et s’agit-il d’une escapade ?'),
        ],
        {
          timer: 40,
          explain: b('Kitchen, heater, four-season design, Ottawa, and roadside assistance are already printed; seasonal pricing, winter tires, and pickup address are missing.', 'Cuisine, chauffage, quatre saisons, Ottawa et assistance sont écrits ; tarifs saisonniers, pneus d’hiver et lieu de retrait manquent.'),
        },
      ),
      hear(
        'Le tarif en mai est de cent quarante dollars par jour, avec les pneus toutes saisons installés, mais la literie demeure une option à vingt-cinq dollars par séjour.',
        b('What pricing and equipment details did the Ottawa advisor give?', 'Quelles précisions tarifaires et matérielles le conseiller vient-il de donner ?'),
        [
          b('140 dollars per day in May with all-season tires included, and 25 dollars extra for bedding', 'Cent quarante dollars par jour en mai, pneus quatre saisons compris, et vingt-cinq dollars en plus pour la literie'),
          b('125 dollars per day in May including bedding, pillows, and extra snow chains', 'Cent vingt-cinq dollars par jour en mai avec literie et chaînes incluses'),
          b('40 dollars per week for all-season tires and free bedding for every stay', 'Quarante dollars par semaine pour les pneus et literie gratuite'),
          b('140 dollars per stay including four-season winter gear and free fuel', 'Cent quarante dollars pour tout le séjour avec carburant offert'),
        ],
        {
          voice: 'm',
          timer: 30,
          explain: b('Notice the three exact figures: « cent quarante dollars par jour », « pneus toutes saisons installés », and « literie… option à vingt-cinq dollars ».', 'Repérez cent quarante dollars par jour, pneus toutes saisons inclus et literie en option à vingt-cinq dollars.'),
        },
      ),
      mc(
        P.form,
        [
          b('Savez-vous si le chauffage stationnaire fonctionne de façon autonome toute la nuit ?', 'Savez-vous si le chauffage stationnaire fonctionne de façon autonome toute la nuit ?'),
          b('Savez-vous si fonctionne le chauffage stationnaire toute la nuit ?', 'Savez-vous si fonctionne le chauffage stationnaire toute la nuit ?'),
          b('Est-ce que le chauffage fonctionne-t-il toute la nuit ?', 'Est-ce que le chauffage fonctionne-t-il toute la nuit ?'),
          b('J’aimerais savoir est-ce que le chauffage marche bien ?', 'J’aimerais savoir est-ce que le chauffage marche bien ?'),
        ],
        {
          fr: 'Quelle question indirecte respecte exactement l’ordre des mots au niveau B2 ?',
          explain: b('Never combine « Est-ce que » with inversion or after « J’aimerais savoir ». Keep normal subject-verb order after « Savez-vous si ».', 'Ne jamais mélanger « Est-ce que » et inversion, ni garder « est-ce que » après « J’aimerais savoir ». '),
        },
      ),
      pairs(
        P.match,
        [
          ['Le tarif inclut-il… ?', b('Does the rate include…?', 'inversion complexe avec un sujet masculin')],
          ['J’aimerais savoir si…', b('I would like to know whether…', 'interrogation indirecte polie sans inversion')],
          ['Pourriez-vous me préciser… ?', b('Could you clarify…?', 'demande de détail exact au conditionnel')],
          ['Serait-il possible de… ?', b('Would it be possible to…?', 'vérification souple d’un aménagement ou horaire')],
          ['La caution est-elle rendue… ?', b('Is the deposit returned…?', 'inversion complexe avec reprise féminine -elle')],
        ],
      ),
      gap(
        P.completeText,
        'J’aimerais savoir ___ un âge minimal est exigé et ___ se fait le retrait du véhicule. Le kilométrage journalier ___ -il illimité ?',
        [['si'], ['où'], ['est']],
        {
          choices: [
            ['si', 'que', 'est-ce'],
            ['où', 'quel', 'combien'],
            ['est', 'sont', 'être'],
          ],
          explain: b('« J’aimerais savoir si… » (yes/no indirect), « où se fait le retrait » (location), and « Le kilométrage… est-il illimité ? » (complex inversion).', 'Respecte les trois structures : « savoir si », « où se fait » et reprise singulière « est-il ».'),
        },
      ),
      ord(
        P.order,
        'Le tarif journalier inclut-il le kilométrage illimité ?',
        {
          tr: b('Does the daily rate include unlimited mileage?', 'Le tarif journalier inclut-il le kilométrage illimité ?'),
          extra: ['est-ce'],
          explain: b('Noun subject « Le tarif journalier » + verb with reprise pronoun « inclut-il » + object.', 'Inversion complexe exacte : sujet nominal + verbe + « -il » + complément.'),
        },
      ),
      conj(
        'inclure',
        b('Present tense (checking what a rate includes)', 'Présent (vérifier ce qu’une offre comprend)'),
        [
          ['ce forfait', 'inclut'],
          ['le prix', 'inclut'],
          ['nous', 'incluons'],
          ['vous', 'incluez'],
          ['ces tarifs', 'incluent'],
        ],
        {
          given: [2, 3],
          explain: b('Watch the silent -t in 3rd singular (« inclut ») and -ent in plural (« incluent ») without a circumflex accent.', 'Attention au -t final au singulier (« inclut ») sans accent circonflexe sur le u.'),
        },
      ),
      say(
        'J’aimerais savoir si le stationnement est possible chez vous pendant notre voyage, et le forfait inclut-il une assurance pour un second conducteur ?',
        b('I would like to know if parking is available at your lot during our trip, and does the package include insurance for a second driver?', 'J’aimerais savoir si le stationnement est possible chez vous pendant notre voyage, et le forfait inclut-il une assurance pour un second conducteur ?'),
        { tip: b('Keep a clear flow: indirect "si" clause first, then a crisp "inclut-il" inversion.', 'Enchaînez naturellement la proposition indirecte puis l’inversion « inclut-il ». ') },
      ),
    ],
    [
      b('Vary question grammar across three tools: formal inversion, complex noun inversion (-il / -elle), and indirect questions.', 'Variez vos questions entre inversion directe, inversion complexe (-il / -elle) et interrogation indirecte.'),
      b('Never mix « est-ce que » inside an indirect question (*J’aimerais savoir est-ce que* is incorrect).', 'N’utilisez jamais « est-ce que » après « J’aimerais savoir » ou « Pouvez-vous me dire » ; employez « si ».'),
      b('Check subject-pronoun agreement on complex inversion: « la franchise s’applique-t-elle… ? ».', 'Accordez le pronom de reprise avec le sujet : « la caution est-elle… ? », « les frais sont-ils… ? ».'),
    ],
    [
      ['une inversion complexe', b('noun-subject + verb + pronoun question', 'tournure soutenue : « Le prix inclut-il… ? »')],
      ['la prise en main', b('vehicle handover / orientation', 'remise des clés et explication du fonctionnement')],
      ['la basse saison', b('the off-peak / low season', 'période calme où les tarifs sont souvent moins élevés')],
      ['autonome', b('self-sufficient / independent', 'qui fonctionne seul sans branchement extérieur')],
      ['un second conducteur', b('a second driver', 'autre personne inscrite sur le contrat de location')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eoa-08-l2-active-listening-followups', 'tef26-eoa-08-l2-ecoute-active-et-relances'],
    b('Active listening, reformulation & follow-up probes', 'Écoute active, reformulation et relances spontanées'),
    b('Connect questions directly to what the examiner just said using active reformulation and spontaneous follow-ups.', 'Rebondir directement sur les réponses de l’examinateur par la reformulation et les relances logiques.'),
    [
      b('Spot the robotic-checklist trap and bridge naturally with Si j’ai bien compris and Dans ce cas', 'Éviter l’effet interrogatoire policier grâce aux ponts « Si j’ai bien compris » et « Dans ce cas »'),
      b('Reformulate ambiguous answers concisely to confirm understanding before moving on', 'Reformuler brièvement une règle complexe pour la valider sans alourdir l’appel'),
      b('Sort reactive follow-up stems by conversational function (Confirm, Pivot, Clarify)', 'Classer les formules de réaction selon leur rôle : valider, enchaîner ou clarifier'),
    ],
    12,
    [
      trap(
        b('The "Police Interrogation" Trap in Section A', 'Le piège de l’interrogatoire mécanique en Section A'),
        b(
          'Even with perfect B2 grammar, your interaction mark drops if you fire ten prepared questions while ignoring the examiner’s answers! For example, if the advisor says *« Les groupes comptent huit à dix personnes »*, do **not** reply *« Ok. Quel est le prix ? »*. Instead, **react and pivot**: *« C’est un format très agréable. Dans ce cas, comment formez-vous les groupes de niveau ? »*',
          'Même avec une grammaire irréprochable, votre note d’interaction baisse si vous enchaînez dix questions préparées sans tenir compte des réponses ! Si la conseillère dit *« Les groupes comptent huit à dix personnes »*, ne dites pas *« D’accord. Quel est le prix ? »*, mais **rebondissez** : *« C’est un format idéal. Dans ce cas, comment répartissez-vous les niveaux ? »*',
        ),
      ),
      tip(
        b('The 3-part B2 reaction-and-pivot toolkit', 'La boîte à outils en 3 temps pour réagir et relancer'),
        b(
          'Before asking your next question, choose one quick reaction move depending on what you just heard:',
          'Avant d’enchaîner, choisissez une micro-réaction adaptée à ce que vous venez d’entendre :',
        ),
        {
          ex: [
            ['Si j’ai bien compris, l’accompagnement individuel a lieu chaque vendredi après-midi ?', b('If I understood correctly, individual mentoring takes place every Friday afternoon?', 'Reformule pour vérifier une information nouvelle avant de continuer.')],
            ['Puisque vous mentionnez un test d’entrée, quel niveau technique faut-il déjà maîtriser ?', b('Since you mention an entrance test, what technical level must one already master?', 'S’appuie directement sur un mot-clé que l’interlocuteur vient de prononcer.')],
            ['Dans ce cas, est-il possible de suivre le stage tout en conservant un emploi à temps partiel ?', b('In that case, is it possible to take the bootcamp while keeping a part-time job?', 'Enchaîne logiquement sur une conséquence pratique pour votre emploi du temps.')],
          ],
        },
      ),
      flash(
        b('Active listening & spontaneous pivot stems', 'Connecteurs de réaction et de relance'),
        [
          ['Si j’ai bien compris…', b('If I understood correctly…', 'vérifie votre compréhension avant de passer au point suivant')],
          ['Autrement dit…', b('In other words…', 'reformule brièvement une phrase longue ou technique')],
          ['Dans ce cas…', b('In that case…', 'tire une conséquence pratique de la réponse entendue')],
          ['Puisque vous parlez de…', b('Since you mention…', 'rebondit sur un détail précis donné par l’interlocuteur')],
          ['Cela signifie-t-il que… ?', b('Does that mean that…?', 'vérifie une implication concrète avec inversion')],
          ['C’est bon à savoir !', b('That is good to know!', 'réaction chaleureuse et naturelle après une info utile')],
        ],
      ),
      doc(
        DOC_CAMP_CODAGE,
        b('On the Nantes coding-bootcamp ad, which question targets missing admissions & schedule realities?', 'Sur l’annonce de l’Académie Numérique, quelle série cible les modalités concrètes absentes ?'),
        [
          b('Weekly schedule, prerequisites, exact tuition, funding options, and certification', 'Horaires hebdomadaires, prérequis techniques, tarif exact, financements et attestation finale'),
          b('How many weeks the course lasts and whether groups are small', 'Combien de semaines dure le stage et si les groupes sont réduits'),
          b('Whether there are real company projects and individual mentoring', 'S’il y a des projets en entreprise et un suivi individuel'),
          b('In which city the pedagogical advisor works', 'Dans quelle ville travaille la conseillère pédagogique'),
        ],
        {
          timer: 40,
          explain: b('Six weeks, small groups, mentoring, Nantes, and company projects are printed; hours per week, prerequisites, cost, funding, and diploma remain unstated.', 'Six semaines, petits groupes, suivi individuel et Nantes sont déjà écrits ; volume horaire, prérequis, coût et financement manquent.'),
        },
      ),
      hear(
        'La formation occupe trente-cinq heures par semaine en présentiel, et nous demandons déjà une petite base en logique informatique avant le démarrage.',
        b('Given what the advisor just said, which follow-up shows genuine B2 active listening?', 'Compte tenu de cette réponse, quelle relance prouve une véritable écoute active B2 ?'),
        [
          b('Si j’ai bien compris, c’est un rythme à temps plein ; organisez-vous un test pour évaluer cette base en logique ?', 'Si j’ai bien compris, c’est un rythme à temps plein ; organisez-vous un test pour évaluer cette base en logique ?'),
          b('D’accord, merci. Et combien de semaines dure la formation exactement ?', 'D’accord, merci. Et combien de semaines dure la formation exactement ?'),
          b('Est-ce que vous proposez du suivi individuel pendant les six semaines ?', 'Est-ce que vous proposez du suivi individuel pendant les six semaines ?'),
          b('Très bien. Quel est le numéro de téléphone de votre centre à Nantes ?', 'Très bien. Quel est le numéro de téléphone de votre centre à Nantes ?'),
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('Directly reformulates 35 hours as full-time (« rythme à temps plein ») and probes the prerequisite (« base en logique ») just mentioned!', 'Reformule trente-cinq heures en temps plein et rebondit sur le prérequis juste annoncé.'),
        },
      ),
      mc(
        P.best,
        [
          b('Puisque vous mentionnez des projets en entreprise, les étudiants sont-ils accompagnés pour trouver un stage ensuite ?', 'Puisque vous mentionnez des projets en entreprise, les étudiants sont-ils accompagnés pour trouver un stage ensuite ?'),
          b('Bon, passons à ma question numéro quatre sur ma feuille, quel est le tarif ?', 'Bon, passons à ma question numéro quatre sur ma feuille, quel est le tarif ?'),
          b('Ah oui, c’est super. Vous êtes situés dans quelle ville déjà ?', 'Ah oui, c’est super. Vous êtes situés dans quelle ville déjà ?'),
          b('Votre formation dure combien de semaines exactement ?', 'Votre formation dure combien de semaines exactement ?'),
        ],
        {
          fr: 'Comment enchaîner de façon naturelle après que l’interlocutrice a évoqué les projets réels ?',
          explain: b('« Puisque vous mentionnez… » creates seamless conversational cohesion instead of jumping mechanically down a script.', '« Puisque vous mentionnez… » crée une liaison fluide au lieu de lire une fiche mécanique.'),
        },
      ),
      sort(
        b('Sort each reaction by its purpose: Confirm Understanding, Pivot to a Consequence, or Show Warm Empathy.', 'Classez chaque amorce : Vérifier / Reformuler, Rebondir sur une suite ou Réagir avec chaleur.'),
        [b('Confirm / Reformulate', 'Vérifier / Reformuler'), b('Pivot to follow-up', 'Rebondir sur une suite'), b('Warm brief reaction', 'Réaction chaleureuse')],
        [
          ['Si j’ai bien compris, le test d’admission a lieu en ligne ?', 0],
          ['Dans ce cas, faut-il apporter son propre ordinateur portable ?', 1],
          ['C’est rassurant de savoir que le suivi est personnalisé !', 2],
          ['Autrement dit, aucun financement public n’est accepté ?', 0],
          ['Puisque les places sont limitées, quand clôturez-vous les dossiers ?', 1],
          ['C’est exactement ce que je recherchais, merci de me l’expliquer.', 2],
        ],
      ),
      gap(
        P.completeText,
        '___ j’ai bien compris, les ateliers se déroulent en présentiel. Dans ce ___ , le matériel informatique est-il fourni ou ___ -il apporter son propre ordinateur ?',
        [['Si'], ['cas'], ['faut']],
        {
          choices: [
            ['Si', 'Puisque', 'Quand'],
            ['cas', 'prix', 'jour'],
            ['faut', 'fait', 'peut'],
          ],
          explain: b('Cohesive sequence: « Si j’ai bien compris… », « Dans ce cas… », and impersonal inversion « faut-il apporter… ».', 'Enchaînement naturel : « Si j’ai bien compris », « Dans ce cas » et « faut-il apporter ». '),
        },
      ),
      ord(
        P.order,
        'Cela signifie-t-il que le matériel est fourni sur place ?',
        {
          tr: b('Does that mean the equipment is provided on site?', 'Cela signifie-t-il que le matériel est fourni sur place ?'),
          extra: ['est-ce'],
          explain: b('Clarifying inversion « Cela signifie-t-il que » + clause « le matériel est fourni sur place ? ».', 'Question de clarification précise : « Cela signifie-t-il que » + proposition complète.'),
        },
      ),
      conj(
        'comprendre',
        b('Passé composé & present (confirming what the caller explained)', 'Passé composé et présent (valider ce que l’on vient d’entendre)'),
        [
          ['j’ai', 'compris'],
          ['tu as', 'compris'],
          ['elle a', 'compris'],
          ['vous', 'comprenez'],
          ['ils', 'comprennent'],
        ],
        {
          given: [1, 3],
          explain: b('Past participle of comprendre is « compris » (« Si j’ai bien compris… »); present 3rd plural doubles the n (« comprennent »).', 'Participe passé « compris » indispensable dans « Si j’ai bien compris » ; double n à « comprennent ».'),
        },
      ),
      say(
        'Si j’ai bien compris, la formation dure trente-cinq heures par semaine. Dans ce cas, un emploi à temps partiel reste-t-il compatible ?',
        b('If I understood correctly, the course takes thirty-five hours per week. In that case, does a part-time job remain compatible?', 'Si j’ai bien compris, la formation dure trente-cinq heures par semaine. Dans ce cas, un emploi à temps partiel reste-t-il compatible ?'),
        { tip: b('Pause briefly between the reformulation and "Dans ce cas" to sound thoughtful and natural.', 'Marquez un léger temps de pause avant « Dans ce cas » pour montrer votre réflexion en direct.') },
      ),
    ],
    [
      b('React in 4-6 words to what you just heard before moving to your next question.', 'Réagissez toujours brièvement à la réponse obtenue avant de lancer la question suivante.'),
      b('Use « Si j’ai bien compris… » and « Cela signifie-t-il que… » to clarify rules without interrupting.', 'Utilisez « Si j’ai bien compris… » et « Cela signifie-t-il que… » pour vérifier sans couper l’interlocuteur.'),
      b('Link consecutive questions logically using « Dans ce cas… » or « Puisque vous mentionnez… ».', 'Reliez vos questions entre elles grâce à « Dans ce cas… » ou « Puisque vous mentionnez… ». '),
    ],
    [
      ['en présentiel', b('in-person / on campus', 'cours suivi physiquement dans une salle plutôt qu’à distance')],
      ['un prérequis', b('a prerequisite', 'compétence ou condition exigée avant d’entrer en formation')],
      ['autrement dit', b('in other words', 'sert à reformuler plus simplement une idée complexe')],
      ['dans ce cas', b('in that case / given that', 'introduit une question logique liée à la réponse précédente')],
      ['compatible avec', b('compatible with / feasible alongside', 'qui peut s’organiser en même temps qu’autre chose')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eoa-08-l3-handling-evasive-redirecting-callers', 'tef26-eoa-08-l3-gerer-interlocuteur-evasif'],
    b('Live call clinic: handling evasive or hurried staff', 'Appel simulé : gérer un interlocuteur pressé ou évasif'),
    b('Keep an audio phone call moving smoothly when the staff member gives rushed, ambiguous, or website-redirect replies.', 'Maintenir un appel audio fluide face à un interlocuteur pressé, imprécis ou qui renvoie vers le site web.'),
    [
      b('Respond gracefully when told "check our website" or given an unclear technical reply', 'Réagir avec courtoisie lorsqu’on vous renvoie vers un site web ou qu’on répond vaguement'),
      b('Ask politely for repetition or clarification without sounding flustered', 'Demander de répéter ou de préciser calmement sans perdre le fil de l’appel'),
      b('Navigate a live Section A call with realistic friction and tight active follow-ups', 'Mener un appel audio avec relances ciblées face aux détours d’un secrétariat'),
    ],
    13,
    [
      card(
        b('Staying calm when the examiner tests your adaptability', 'Garder le contrôle quand l’interlocuteur vous renvoie ailleurs'),
        b(
          'At B2, examiners sometimes play a **busy receptionist** (*« Tout est sur notre site »*, *« Ça dépend des formules »*) to test whether you freeze or adapt smoothly. Use polite persistence:',
          'Au niveau B2, l’examinateur joue parfois un **secrétariat pressé** (*« Regardez sur notre site »*, *« Cela dépend des cas »*) pour tester votre réactivité. Répondez avec **tact et fermeté** :',
        ),
        {
          ex: [
            ['Je comprends que vous soyez très sollicitée, mais je n’ai pas votre site sous les yeux en ce moment.', b('I understand you are very busy, though I do not have your website in front of me right now.', 'Désamorce la redirection avec politesse tout en restant au téléphone.')],
            ['Excusez-moi, pourriez-vous préciser ce que vous entendez exactement par tarif dégressif ?', b('Excuse me, could you clarify what you mean exactly by sliding-scale pricing?', 'Demande une définition concrète face à un terme flou.')],
            ['Je suis navré, la ligne a légèrement coupé : pourriez-vous me redire le montant annuel ?', b('I am sorry, the line cut out slightly: could you repeat the annual amount?', 'Gère un débit rapide ou un doute d’écoute de façon naturelle.')],
          ],
        },
      ),
      doc(
        DOC_CLUB_TENNIS,
        b('Look at the Montreal tennis club notice. Which missing practical rules matter most for a year-round player?', 'Sur la notice du Club Sportif Rive-Sud, quelles règles absentes comptent le plus avant de s’inscrire ?'),
        [
          b('Annual vs seasonal membership cost, court booking limits, guest fees, and winter heating/hours', 'Cotisation annuelle ou saisonnière, limites de réservation des terrains, tarif invités et horaires d’hiver'),
          b('Whether the club offers covered courts, tournaments, and group lessons', 'Si le club dispose de terrains couverts, de tournois amicaux et de cours collectifs'),
          b('Whether the atmosphere is welcoming all year round', 'Si l’ambiance est conviviale toute l’année'),
          b('Whether registration is handled through the phone secretariat', 'Si les inscriptions passent par le secrétariat téléphonique'),
        ],
        {
          timer: 40,
          explain: b('Covered courts, tournaments, group lessons, friendly vibe, and phone secretariat are stated; pricing tiers, booking quotas, guest fees, and hours remain unstated.', 'Terrains couverts, tournois, cours collectifs et ambiance sont déjà écrits ; cotisations, quotas de réservation, invités et horaires manquent.'),
        },
      ),
      dlg(
        b('Audio phone call: Club Sportif Rive-Sud secretariat', 'Appel téléphonique : secrétariat du Club Sportif Rive-Sud'),
        b('The secretary is rushed and tries to send you to the website. Stay polite, keep the conversation open, and get exact answers.', 'La secrétaire est pressée et tente de vous renvoyer au site. Restez courtois, relancez avec tact et obtenez des chiffres précis.'),
        [['Vous', 'm'], ['Secrétaire Nadia', 'f']],
        [
          [0, { options: ['Bonjour Madame, je vous appelle au sujet de votre notice pour le Club Sportif Rive-Sud. Auriez-vous trois minutes pour quelques renseignements ?', 'Allô, vous avez bien des terrains couverts et des tournois amicaux toute l’année ?', 'Salut Nadia, dis-moi vite combien coûte ton club de tennis à Montréal !'], explain: b('Open courteously with vous and acknowledge time constraints (« trois minutes ») right away.', 'Ouverture courtoise au vouvoiement en précisant une demande brève (« trois minutes »).') }],
          [1, 'Bonjour Monsieur. Écoutez, je suis seule à l’accueil ce matin et presque toutes nos grilles tarifaires sont déjà affichées sur notre site internet.', 'Hello Sir. Listen, I am alone at reception this morning and almost all our rate sheets are already posted on our website.'],
          [0, { options: ['Je comprends tout à fait que vous soyez très occupée, mais comme je suis en déplacement sans accès internet, pourriez-vous simplement me donner le tarif annuel pour l’accès libre ?', 'Eh bien tant pis, je vais appeler un autre club sportif qui a envie de répondre !', 'D’accord, quelle est l’adresse exacte de votre site internet s’il vous plaît ?'], explain: b('Empathize briefly (« Je comprends tout à fait… »), explain why you need the phone answer, and ask one focused question.', 'Faites preuve d’empathie, justifiez l’appel brièvement et posez une seule question ciblée.') }],
          [1, 'Bon, très rapidement alors : l’abonnement annuel s’élève à quatre cent quatre-vingts dollars, mais attention, la réservation aux heures de pointe fonctionne par crédits limités.', 'Alright, very quickly then: the annual membership is four hundred eighty dollars, though note that peak-hour booking works by limited credits.'],
          [0, { options: ['Merci beaucoup de me le préciser. Si j’ai bien compris, qu’entendez-vous par crédits limités aux heures de pointe ?', 'C’est parfait, quatre cent quatre-vingts dollars c’est noté ! Et les terrains sont bien couverts ?', 'Vous êtes vraiment rapide, c’est gentil ! Au revoir Madame !'], explain: b('Never ignore an unexplained constraint (« crédits limités »): thank her and ask directly what it means in practice.', 'Rebondissez aussitôt sur la notion floue (« crédits limités ») au lieu de la laisser passer.') }],
          [1, 'Chaque membre reçoit deux réservations par semaine entre dix-huit heures et vingt et une heures, alors que les créneaux en journée restent illimités.', 'Each member gets two bookings per week between six and nine p.m., whereas daytime slots remain unlimited.'],
          [0, { options: ['C’est parfaitement clair ainsi. Dernière question avant de vous libérer : un certificat médical ou une évaluation de niveau sont-ils exigés pour les cours collectifs ?', 'Deux créneaux le soir, ce n’est vraiment pas suffisant pour le prix demandé !', 'Et votre secrétaire est-elle toujours seule à l’accueil le matin ?'], explain: b('Signal the final question politely (« avant de vous libérer ») and check missing group-class prerequisites.', 'Annoncez la dernière question avec tact (« avant de vous libérer ») pour vérifier les prérequis des cours.') }],
        ],
        true,
      ),
      hear(
        'Le créneau du soir est effectivement très demandé, donc les membres doivent réserver au plus tôt quarante-huit heures à l’avance, et chaque invité occasionnel règle quinze dollars à l’entrée.',
        b('What booking and guest rules did the club secretary just explain?', 'Quelles règles de réservation et d’invités la secrétaire vient-elle d’indiquer ?'),
        [
          b('Book at most 48 hours ahead for evening slots, and occasional guests pay 15 dollars at entry', 'Réserver au maximum quarante-huit heures avant pour le soir, et quinze dollars par invité'),
          b('Book at least forty-eight days ahead and invite two guests free per evening', 'Réserver quarante-huit jours avant avec deux invités gratuits chaque soir'),
          b('Evening slots require no advance booking and guests enter free with an annual pass', 'Aucune réservation requise le soir et entrée gratuite pour tous les invités'),
          b('Guests pay forty-eight dollars per hour and members can book seven nights ahead', 'Les invités paient quarante-huit dollars et on réserve sept soirs à l’avance'),
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('« Au plus tôt quarante-huit heures à l’avance » sets the earliest booking window; « chaque invité occasionnel règle quinze dollars » states the guest fee.', 'Repérez « quarante-huit heures à l’avance » et « quinze dollars à l’entrée » par invité.'),
        },
      ),
      dict(
        'Je comprends que vous soyez très sollicitée, pourriez-vous simplement préciser ce dernier point ?',
        {
          voice: 'm2',
          hint: b('Watch the subjunctive « que vous soyez », feminine agreement « sollicitée », and hyphen in « pourriez-vous ».', 'Attention au subjonctif « que vous soyez », à l’accord « sollicitée » et à « pourriez-vous ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Excusez-moi, je n’ai pas très bien saisi le montant pour les invités : pourriez-vous le répéter, s’il vous plaît ?', 'Excusez-moi, je n’ai pas très bien saisi le montant pour les invités : pourriez-vous le répéter, s’il vous plaît ?'),
          b('Vous parlez beaucoup trop vite au téléphone, répétez moins vite !', 'Vous parlez beaucoup trop vite au téléphone, répétez moins vite !'),
          b('Bon, ce n’est pas grave si je n’ai pas compris le prix des invités.', 'Bon, ce n’est pas grave si je n’ai pas compris le prix des invités.'),
          b('Allez voir sur votre propre site internet et rappelez-moi plus tard.', 'Allez voir sur votre propre site internet et rappelez-moi plus tard.'),
        ],
        {
          fr: 'Vous n’avez pas bien entendu un chiffre essentiel. Quelle réaction B2 est la plus efficace et courtoise ?',
          explain: b('Politely explains the miss (« je n’ai pas très bien saisi… ») and asks for repetition without blaming the interlocutor.', 'Explique avec tact (« je n’ai pas très bien saisi ») et demande de répéter sans reproche.'),
        },
      ),
      sort(
        b('Sort each reply into Effective B2 Adaptability vs Counter-Productive Reaction.', 'Classez chaque réaction : Adaptabilité B2 efficace vs Réaction maladroite.'),
        [b('Effective B2 adaptability', 'Adaptabilité B2 efficace'), b('Counter-productive reaction', 'Réaction maladroite')],
        [
          ['Je comprends votre manque de temps ; une dernière question rapide avant de raccrocher…', 0],
          ['Si c’est sur votre site, pourquoi travaillez-vous à l’accueil téléphonique ?', 1],
          ['Qu’entendez-vous précisément par « accès restreint en haute saison » ?', 0],
          ['Je n’ai rien compris du tout mais passons à la suite.', 1],
          ['Comme je n’ai pas accès au site actuellement, pourriez-vous m’indiquer le tarif ?', 0],
          ['C’est trop compliqué, vous devriez changer de règlement.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Excusez-moi, je n’ai pas très bien ___ ce point. Qu’___ -vous exactement ___ « accès limité aux heures de pointe » ?',
        [['saisi'], ['entendez'], ['par']],
        {
          choices: [
            ['saisi', 'réservé', 'joué'],
            ['entendez', 'mettez', 'donnez'],
            ['par', 'avec', 'pour'],
          ],
          explain: b('Exact idiomatic B2 clarification: « je n’ai pas très bien saisi » and « Qu’entendez-vous par… ? ».', 'Formules B2 naturelles : « je n’ai pas très bien saisi » et « Qu’entendez-vous par… ? ».'),
        },
      ),
      ord(
        P.order,
        'Pourriez-vous préciser ce que vous entendez par là ?',
        {
          tr: b('Could you clarify what you mean by that?', 'Pourriez-vous préciser ce que vous entendez par là ?'),
          extra: ['jamais'],
          explain: b('Conditional polite request « Pourriez-vous préciser » + indirect object clause « ce que vous entendez par là ? ».', 'Tournure élégante pour faire préciser une réponse vague : « ce que vous entendez par là ».'),
        },
      ),
      say(
        'Je comprends que vous soyez très occupée, mais comme je n’ai pas le site sous les yeux, pourriez-vous simplement me préciser ce dernier détail ?',
        b('I understand you are very busy, but since I do not have the website in front of me, could you simply clarify this last detail for me?', 'Je comprends que vous soyez très occupée, mais comme je n’ai pas le site sous les yeux, pourriez-vous simplement me préciser ce dernier détail ?'),
        { tip: b('Keep your tone empathetic on "Je comprends..." and brisk on "ce dernier détail".', 'Gardez une voix bienveillante et posée pour obtenir la réponse sans braquer l’interlocutrice.') },
      ),
    ],
    [
      b('Acknowledge a busy caller’s time first (« Je comprends que vous soyez sollicitée ») before politely holding your line.', 'Reconnaissez la contrainte de l’interlocuteur avant de maintenir votre demande avec tact.'),
      b('Never let vague terms (« crédits limités », « ça dépend ») pass unexplained; ask « Qu’entendez-vous par… ? ».', 'Ne laissez jamais passer une expression floue ; demandez aussitôt « Qu’entendez-vous par… ? ».'),
      b('Signal the end kindly with « Une dernière question avant de vous libérer… » when time runs low.', 'Annoncez votre dernière question par « avant de vous libérer » pour rester courtois.'),
    ],
    [
      ['sollicité(e)', b('in high demand / very busy', 'très occupé par de nombreuses demandes en même temps')],
      ['saisir (un propos)', b('to catch / grasp what was said', 'bien entendre et comprendre une explication orale')],
      ['qu’entendez-vous par… ?', b('what do you mean by…?', 'demande polie d’explication précise d’un terme')],
      ['aux heures de pointe', b('during peak hours', 'moments de la journée où il y a le plus de monde')],
      ['vous libérer', b('to let you go / free up your time', 'terminer l’appel pour laisser la personne reprendre son travail')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eoa-08-l4-5min-pacing-clustering-closing', 'tef26-eoa-08-l4-rythme-5-min-et-synthese'],
    b('5-minute pacing, question clusters & crisp closings', 'Maîtriser les 5 minutes : blocs thématiques et clôture'),
    b('Organize a 5-minute TEF Section A call into three coherent clusters and close smoothly with a brief recap.', 'Organiser un appel de cinq minutes en trois blocs thématiques et conclure par une synthèse fluide.'),
    [
      b('Pace 5 minutes cleanly: 30-second opener, three thematic question clusters, and 30-second recap close', 'Gérer les cinq minutes en trois temps : ouverture brève, trois blocs liés et synthèse finale'),
      b('Group related questions naturally with D’une part / Par ailleurs / Dernier volet instead of scattered jumps', 'Regrouper ses questions par thèmes grâce aux transitions logiques sans sauter du coq à l’âne'),
      b('Deliver three distinct B2 spoken turns covering cluster transitions, live recap, and warm sign-off', 'Produire trois prises de parole B2 : transition thématique, reformulation de synthèse et clôture'),
    ],
    13,
    [
      tip(
        b('The 5-Minute Blueprint: 3 Clusters, Never 10 Random Jumps', 'Le plan en 5 minutes : 3 blocs logiques plutôt que 10 sauts'),
        b(
          'Jumping randomly from price to parking to cancellation to equipment feels chaotic. During your preparation minute, group your missing questions into **three crisp clusters** (e.g., **1. Booking & Rates**, **2. Equipment & Technical Rules**, **3. Cancellation & Insurance**), and signpost each shift politely!',
          'Passer sans lien du prix au parking puis à l’annulation et au matériel donne un appel décousu. Pendant la lecture du document, regroupez vos questions en **trois blocs logiques** (**1. Tarifs et créneaux**, **2. Équipement et encadrement**, **3. Annulation et assurance**) en annonçant doucement chaque transition !',
        ),
      ),
      flash(
        b('Signposting & 5-minute pacing transitions', 'Transitions pour structurer l’appel de 5 minutes'),
        [
          ['Pour commencer sur le plan pratique…', b('To start on the practical side…', 'ouvre calmement le premier bloc (tarifs, horaires, lieu)')],
          ['Sur le volet technique maintenant…', b('Turning to the technical side now…', 'passe proprement au bloc matériel ou niveau requis')],
          ['Avant d’aborder le dernier point…', b('Before moving to the final point…', 'annonce la transition vers les conditions d’annulation')],
          ['En résumé, si j’ai bien noté…', b('To sum up, if I noted everything down…', 'lance une brève synthèse de vérification à la quatrième minute')],
          ['Vous avez répondu à toutes mes questions.', b('You have answered all my questions.', 'signale naturellement que l’appel touche à sa fin')],
          ['Je ne manquerai pas de vous rappeler.', b('I will be sure to call you back.', 'clôture professionnelle si l’on compare deux offres')],
        ],
      ),
      doc(
        DOC_STUDIO_PHOTO,
        b('Looking at Atelier Lumière Toulouse, which 3-cluster plan covers EVERY missing element logically?', 'Sur l’annonce Atelier Lumière Toulouse, quel plan en trois blocs couvre logiquement tout ce qui manque ?'),
        [
          b('1. Booking hours & rates, 2. Camera/lens compatibility & assistance, 3. Deposit, insurance & cancellation', '1. Créneaux et tarifs, 2. Compatibilité technique et accompagnement, 3. Caution, assurance et annulation'),
          b('1. Whether lighting is provided, 2. Whether backdrops are colored, 3. Whether weekend portrait workshops exist', '1. Si l’éclairage est fourni, 2. S’il y a des fonds colorés, 3. S’il existe des stages le week-end'),
          b('1. City name, 2. Studio name, 3. Phone number', '1. Nom de la ville, 2. Nom du studio, 3. Numéro de téléphone'),
          b('Only asking the hourly rate and hanging up within ninety seconds', 'Demander uniquement le tarif horaire puis raccrocher au bout d’une minute trente'),
        ],
        {
          timer: 40,
          explain: b('Lighting, colored backdrops, weekend portrait workshops, and Toulouse are already printed; clustering booking/rates -> tech specs -> contract terms creates an effortless 5-minute flow.', 'Éclairage, fonds colorés, stages portrait et Toulouse sont imprimés ; regrouper créneaux -> technique -> conditions garantit un appel fluide de cinq minutes.'),
        },
      ),
      dlg(
        b('Audio phone call: structured 5-minute pacing with Atelier Lumière', 'Appel téléphonique : structurer les 5 minutes avec Atelier Lumière'),
        b('Guide the studio manager smoothly across three thematic clusters and finish with a crisp summary before closing.', 'Conduisez l’échange avec la gérante sur trois blocs logiques puis concluez par un bref récapitulatif.'),
        [['Vous', 'f'], ['Gérante Claire', 'f2']],
        [
          [0, 'Bonjour Madame, je vous appelle concernant votre annonce de location de studio photo à Toulouse. Auriez-vous quelques minutes pour faire le point sur les modalités ?', 'Hello Madam, I am calling about your photo studio rental ad in Toulouse. Do you have a few minutes to review the terms?'],
          [1, 'Bonjour Madame, oui bien sûr ! Je vous écoute avec plaisir, par quoi souhaitez-vous commencer ?', 'Hello Madam, yes of course! I am listening gladly, what would you like to start with?'],
          [0, { options: ['Pour commencer sur le plan pratique, quels sont vos tarifs à la demi-journée et quels créneaux restent disponibles ce samedi ?', 'Alors le studio possède bien des fonds colorés et un éclairage professionnel sur place ?', 'Dites-moi juste si vous êtes ouverts samedi et combien vous prenez de caution.'], explain: b('Open cluster 1 cleanly (« Pour commencer sur le plan pratique… ») linking rates and weekend availability.', 'Lance le premier bloc (« plan pratique ») en reliant tarif à la demi-journée et disponibilité.') }],
          [1, 'La demi-journée de quatre heures coûte cent trente euros, et le créneau de samedi après-midi de quatorze heures à dix-huit heures vient justement de se libérer.', 'The four-hour half-day costs one hundred thirty euros, and the Saturday afternoon slot from two to six p.m. just opened up.'],
          [0, { options: ['C’est une très bonne nouvelle ! Sur le volet technique maintenant, vos déclencheurs sont-ils compatibles avec toutes les marques d’appareils et un assistant reste-t-il joignable ?', 'Cent trente euros pour quatre heures, ce n’est pas donné ! Vous incluez les fonds colorés au moins ?', 'Samedi de quatorze heures à dix-huit heures, c’est noté. Au revoir Madame !'], explain: b('React warmly and signpost cluster 2 (« Sur le volet technique maintenant… ») to verify camera compatibility and on-site help.', 'Réaction chaleureuse puis transition nette vers le bloc technique sans redemander les fonds déjà écrits.') }],
          [1, 'Oui, nos émetteurs fonctionnent sur tous les boîtiers standard, et un technicien reste à l’accueil pour le premier réglage de lumière pendant quinze minutes.', 'Yes, our triggers work on all standard camera bodies, and a technician stays at reception for initial lighting setup for fifteen minutes.'],
          [0, { options: ['Parfait ! Dernier point sur les modalités de réservation : demandez-vous un acompte et quel est le délai pour reporter sans frais en cas d’imprévu ? Merci beaucoup pour votre accueil et bonne journée.', 'Donc le technicien reste quinze minutes, merci bien ! Je vous rappelle peut-être un jour.', 'C’est combien pour le stage portrait du week-end alors ?'], explain: b('Signpost the final cluster (« Dernier point sur les modalités… ») covering deposit + rescheduling, and close courteously.', 'Annonce le troisième bloc (acompte et report sans frais) puis conclut chaleureusement.') }],
        ],
        true,
      ),
      hear(
        'Nous demandons un acompte de trente pour cent à la réservation, remboursable intégralement si vous prévenez au moins soixante-douze heures avant le créneau prévu.',
        b('Summarize the deposit and rescheduling policy you just heard.', 'Résumez les règles d’acompte et d’annulation entendues.'),
        [
          b('30% deposit at booking, fully refundable if you cancel at least 72 hours beforehand', 'Acompte de trente pour cent à la réservation, remboursé si l’on prévient soixante-douze heures avant'),
          b('72% deposit at booking, non-refundable unless cancelled thirty days in advance', 'Acompte de soixante-douze pour cent non remboursable sauf préavis de trente jours'),
          b('No deposit required, and free cancellation up to thirty minutes before the session', 'Aucun acompte exigé et annulation gratuite jusqu’à trente minutes avant la séance'),
          b('Full payment upfront with a thirty-euro penalty for any schedule change', 'Paiement total d’avance avec pénalité de trente euros pour tout report'),
        ],
        {
          voice: 'f2',
          timer: 30,
          explain: b('« Acompte de trente pour cent » + « remboursable intégralement si vous prévenez au moins soixante-douze heures avant ».', 'Repérez trente pour cent d’acompte et le seuil exact de soixante-douze heures.'),
        },
      ),
      mc(
        P.best,
        [
          b('En résumé, si j’ai bien noté, la demi-journée est à cent trente euros avec un acompte de trente pour cent remboursable sous soixante-douze heures. Merci beaucoup pour votre aide !', 'En résumé, si j’ai bien noté, la demi-journée est à cent trente euros avec un acompte de trente pour cent remboursable sous soixante-douze heures. Merci beaucoup pour votre aide !'),
          b('Bon, je crois que j’ai déjà posé dix questions donc je dois raccrocher maintenant, au revoir.', 'Bon, je crois que j’ai déjà posé dix questions donc je dois raccrocher maintenant, au revoir.'),
          b('Pourriez-vous me relire toute l’annonce depuis le début s’il vous plaît ?', 'Pourriez-vous me relire toute l’annonce depuis le début s’il vous plaît ?'),
          b('D’accord, salut, à samedi prochain peut-être !', 'D’accord, salut, à samedi prochain peut-être !'),
        ],
        {
          fr: 'Quelle formule permet de clôturer élégamment vers la fin des cinq minutes ?',
          explain: b('A brief 2-fact recap (« En résumé, si j’ai bien noté… ») proves comprehension and gives the call a polished B2 finish.', 'Une brève synthèse finale prouve votre compréhension et achève l’appel avec naturel et maîtrise.'),
        },
      ),
      gap(
        P.completeText,
        'Sur le ___ technique maintenant, votre matériel est-il ___ avec tous les appareils ? Et ___ d’aborder le dernier point, exigez-vous un acompte ?',
        [['volet'], ['compatible'], ['avant']],
        {
          choices: [
            ['volet', 'tarif', 'contrat'],
            ['compatible', 'disponible', 'équitable'],
            ['avant', 'après', 'pendant'],
          ],
          explain: b('Natural B2 signposting: « Sur le volet technique », « compatible avec », and « avant d’aborder le dernier point ».', 'Transitions fluides : « Sur le volet technique », « compatible avec » et « avant d’aborder le dernier point ». '),
        },
      ),
      ord(
        P.order,
        'En résumé , si j’ai bien noté , l’acompte est remboursable ?',
        {
          tr: b('To sum up, if I noted it right, is the deposit refundable?', 'En résumé, si j’ai bien noté, l’acompte est remboursable ?'),
          extra: ['jamais'],
          explain: b('Recap marker « En résumé , » + polite check « si j’ai bien noté , » + rising verification question.', 'Synthèse de vérification : « En résumé , si j’ai bien noté , l’acompte est remboursable ? ».'),
        },
      ),
      say(
        'Sur le volet technique maintenant, j’aimerais savoir si vos éclairages sont compatibles avec tout type d’appareil et si une aide reste disponible sur place.',
        b('Turning to the technical side now, I would like to know whether your lighting works with any camera type and whether help stays available on site.', 'Sur le volet technique maintenant, j’aimerais savoir si vos éclairages sont compatibles avec tout type d’appareil et si une aide reste disponible sur place.'),
        { tip: b('Mark a clean transition after "maintenant" to show the examiner you organize your thoughts clearly.', 'Marquez une légère pause après « maintenant » pour rendre la transition entre deux blocs très lisible.') },
      ),
      say(
        'En résumé, si j’ai bien noté, le tarif est de cent trente euros et l’annulation reste sans frais soixante-douze heures à l’avance.',
        b('To sum up, if I noted correctly, the rate is one hundred thirty euros and cancellation stays free seventy-two hours ahead.', 'En résumé, si j’ai bien noté, le tarif est de cent trente euros et l’annulation reste sans frais soixante-douze heures à l’avance.'),
        { tip: b('Keep numbers clear and unhurried ("cent trente", "soixante-douze") during your closing recap.', 'Articulez posément les chiffres pendant la synthèse de fin d’appel.') },
      ),
      say(
        'Vous avez répondu à toutes mes questions avec beaucoup de clarté. Je vous remercie vivement et je vous souhaite une excellente fin de journée.',
        b('You have answered all my questions very clearly. Thank you warmly and I wish you an excellent rest of your day.', 'Vous avez répondu à toutes mes questions avec beaucoup de clarté. Je vous remercie vivement et je vous souhaite une excellente fin de journée.'),
        { tip: b('Speak warmly and steadily so your 5-minute ending sounds poised and authentic.', 'Gardez une voix posée et souriante sur la dernière phrase de prise de congé.') },
      ),
    ],
    [
      b('Group your 8-10 questions into 3 themed clusters during prep instead of reading a scattered list.', 'Regroupez vos questions en trois blocs thématiques dès la préparation pour éviter un appel décousu.'),
      b('Use clean signposts (« Sur le volet technique », « Dernier point sur les conditions ») between clusters.', 'Annoncez chaque bloc par une courte transition (« Sur le volet technique… », « Dernier point… »).'),
      b('Deliver a concise 15-second recap (« En résumé, si j’ai bien noté… ») right before thanking and closing.', 'Faites une brève synthèse de quinze secondes avant la formule de prise de congé finale.'),
    ],
    [
      ['un acompte', b('a down payment / booking deposit', 'somme versée d’avance pour confirmer une réservation')],
      ['sur le volet technique', b('on the technical side / aspect', 'formule élégante pour passer à un autre thème')],
      ['un créneau horaire', b('a time slot', 'tranche horaire précise réservée pour un rendez-vous')],
      ['en résumé', b('to sum up / in summary', 'introduit la synthèse brève des points importants')],
      ['sans frais', b('free of charge / at no extra cost', 'sans pénalité ni somme à payer en supplément')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eoa-08-l5-devoir-note-tef', 'tef26-eoa-08-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Full 5-Min B2 Section A Mastery', 'Devoir noté type TEF : maîtrise complète B2 en 5 minutes'),
    b('Complete your graded B2 TEF Section A assignment on a creative writing retreat in Charlevoix with full pacing control.', 'Réussir le devoir noté type TEF Section A (B2) sur un séjour d’écriture en Charlevoix avec maîtrise des 5 minutes.'),
    [
      b('Build a 3-cluster plan from a realistic notice in 60 seconds without repeating printed text', 'Construire un plan en trois blocs sous chrono sans redire ce que l’annonce précise déjà'),
      b('Respond smoothly to nuanced spoken replies using reformulation and complex inversion', 'Rebondir sur des réponses nuancées à l’aide de reformulations et d’inversions complexes'),
      b('Lead a complete 5-minute audio-only inquiry from opener to recap and warm goodbye', 'Piloter un appel audio complet jusqu’à la synthèse finale et au congé chaleureux'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: EO Section A 5-Min Mastery (B2)', 'Devoir noté type TEF : EO Section A Maîtrise des 5 min (B2)'),
        b(
          '**2026 Exam Protocol**: Review the Charlevoix writing retreat notice under timed prep, pass the **8 graded B2 items** covering listening, follow-up choice, grammar variety, and dictation (zero penalty on MCQs), then complete the **full audio-only 5-minute capstone call** demonstrating inversion, indirect questions, active listening, and recap closing.',
          '**Protocole TEF 2026** : analysez l’annonce du séjour en Charlevoix sous chrono, validez les **huit épreuves notées B2** (écoute, relances, variété grammaticale et dictée, zéro point négatif en QCM), puis réussissez l’**appel audio complet** en démontrant inversion, questions indirectes, écoute active et synthèse finale.',
        ),
      ),
      doc(
        DOC_EXAM_RETRAITE_ECRITURE,
        b('Which 3-cluster plan covers ONLY missing details from the Charlevoix writing retreat notice?', 'Quel plan en trois blocs ne demande QUE des informations absentes de l’annonce en Charlevoix ?'),
        [
          b('1. Dates, exact price & transport from Québec City, 2. Daily workshop structure & writing level, 3. Room sharing, diets & cancellation', '1. Dates, tarif exact et transport depuis Québec, 2. Déroulement des ateliers et niveau requis, 3. Chambres, régimes alimentaires et annulation'),
          b('1. Whether there are creative workshops, 2. Whether accommodation is in an inn, 3. Whether local meals are included', '1. S’il y a des ateliers créatifs, 2. Si l’hébergement est en auberge, 3. Si les repas locaux sont compris'),
          b('1. How many spots are available, 2. Where the inn faces, 3. Who to call for questions', '1. Combien de places sont prévues, 2. Où se situe le séjour, 3. Qui appeler pour des précisions'),
          b('1. Only the cost per night, 2. Only the chef’s name, 3. Only the weather forecast', '1. Uniquement le prix par nuit, 2. Uniquement le nom du chef, 3. Uniquement la météo'),
        ],
        {
          timer: 40,
          explain: b('Creative workshops, riverside inn, local meals, and max 12 participants are printed; dates, total cost, transit, daily format, level, room privacy, dietary options, and cancellation are missing.', 'Ateliers créatifs, fleuve, auberge, repas locaux et douze places sont imprimés ; tarifs, dates, transport, format, niveau et annulation manquent.'),
        },
      ),
      hear(
        'Le séjour complet revient à mille cent cinquante dollars en chambre partagée à deux, mais l’atelier reste ouvert aussi bien aux débutants motivés qu’aux auteurs confirmés.',
        b('Which statement accurately reflects the organizer’s answer?', 'Quelle affirmation résume exactement la réponse de l’organisatrice ?'),
        [
          b('1,150 dollars for a shared double room, open to both motivated beginners and experienced writers', 'Mille cent cinquante dollars en chambre partagée à deux, ouvert aux débutants motivés comme aux auteurs confirmés'),
          b('1,150 dollars for a private suite reserved strictly for published novelists', 'Mille cent cinquante dollars en chambre individuelle réservée aux auteurs déjà publiés'),
          b('150 dollars per night with mandatory manuscript screening prior to registration', 'Cent cinquante dollars par nuit avec sélection de manuscrit obligatoire'),
          b('1,050 dollars excluding accommodation and restricted to French teachers', 'Mille cinquante dollars sans hébergement et réservé aux enseignants'),
        ],
        {
          voice: 'f',
          timer: 30,
          explain: b('« Mille cent cinquante dollars en chambre partagée à deux » and « ouvert aussi bien aux débutants motivés qu’aux auteurs confirmés ».', 'Repérez mille cent cinquante dollars, chambre partagée à deux et ouverture à tous les niveaux motivés.'),
        },
      ),
      hear(
        'Nous organisons une navette depuis la gare de Québec le dimanche matin, mais attention, elle dépend d’un minimum de quatre voyageurs inscrits à l’avance.',
        b('How should a B2 caller immediately follow up on that shuttle detail?', 'Comment un candidat B2 doit-il aussitôt rebondir sur cette réponse ?'),
        [
          b('Si j’ai bien compris, le transfert n’est pas garanti automatiquement : que se passe-t-il si moins de quatre personnes s’inscrivent ?', 'Si j’ai bien compris, le transfert n’est pas garanti automatiquement : que se passe-t-il si moins de quatre personnes s’inscrivent ?'),
          b('Très bien, merci. Alors les repas locaux sont-ils vraiment servis à l’auberge ?', 'Très bien, merci. Alors les repas locaux sont-ils vraiment servis à l’auberge ?'),
          b('D’accord, c’est dimanche matin. À quelle adresse se trouve la gare de Nantes ?', 'D’accord, c’est dimanche matin. À quelle adresse se trouve la gare de Nantes ?'),
          b('C’est noté, quatre voyageurs minimum ! Au revoir Madame et bonne journée.', 'C’est noté, quatre voyageurs minimum ! Au revoir Madame et bonne journée.'),
        ],
        {
          voice: 'f2',
          timer: 30,
          explain: b('Catches the contingency (« minimum de quatre voyageurs ») right away and asks what fallback transport exists!', 'Relève immédiatement la condition de quatre inscrits pour demander la solution de repli.'),
        },
      ),
      mc(
        P.form,
        [
          b('L’hébergement en chambre individuelle entraîne-t-il un supplément, et pouvez-vous adapter les repas aux régimes végétariens ?', 'L’hébergement en chambre individuelle entraîne-t-il un supplément, et pouvez-vous adapter les repas aux régimes végétariens ?'),
          b('J’aimerais savoir est-ce que la chambre seule coûte plus cher et vous faites des plats végétariens ?', 'J’aimerais savoir est-ce que la chambre seule coûte plus cher et vous faites des plats végétariens ?'),
          b('La chambre individuelle coûte-elle plus cher et avez-vous des repas locaux ?', 'La chambre individuelle coûte-elle plus cher et avez-vous des repas locaux ?'),
          b('Est-ce que tu sais si l’hébergement en auberge est compris dans le séjour ?', 'Est-ce que tu sais si l’hébergement en auberge est compris dans le séjour ?'),
        ],
        {
          timer: 30,
          fr: 'Quelle question double associe inversion complexe correcte et politesse B2 ?',
          explain: b('Uses crisp complex inversion (« entraîne-t-il ») plus direct polite vous (« pouvez-vous adapter… »), avoiding « est-ce que » errors and « coûte-elle » typo.', 'Associe inversion complexe exacte (« entraîne-t-il ») et vouvoiement naturel sans faute d’orthographe.'),
        },
      ),
      gap(
        P.completeText,
        'Si j’ai bien ___ , vous assurez deux ateliers par jour. Dans ce ___ , reste-t-il du temps libre pour marcher au bord du fleuve, et ___ -vous les régimes allergiques ?',
        [['compris'], ['cas'], ['adaptez']],
        {
          choices: [
            ['compris', 'écrit', 'partagé'],
            ['cas', 'prix', 'jour'],
            ['adaptez', 'organisez', 'fermez'],
          ],
          explain: b('Active listening chain: « Si j’ai bien compris… », « Dans ce cas… », and « adaptez-vous les régimes… ».', 'Enchaînement naturel : « Si j’ai bien compris », « Dans ce cas » et « adaptez-vous ».'),
        },
      ),
      ord(
        P.order,
        'Pourriez-vous m’indiquer quelles sont vos conditions d’annulation ?',
        {
          tr: b('Could you tell me what your cancellation terms are?', 'Pourriez-vous m’indiquer quelles sont vos conditions d’annulation ?'),
          extra: ['est-ce'],
          explain: b('Indirect polite stem « Pourriez-vous m’indiquer » + plural feminine « quelles sont vos conditions d’annulation ? ».', 'Formule indirecte exacte avec accord féminin pluriel « quelles sont vos conditions ».'),
        },
      ),
      conj(
        'savoir',
        b('Present & conditional (polite B2 inquiry stems)', 'Présent et conditionnel (formules de politesse B2)'),
        [
          ['je', 'sais'],
          ['vous', 'savez'],
          ['on', 'saurait'],
          ['nous', 'savons'],
          ['je', 'saurais'],
        ],
        {
          given: [0, 3],
          explain: b('« Savez-vous si… ? » opens factual questions politely; conditional « saurais » appears in formal expressions (« Je ne saurais dire »).', '« Savez-vous si… ? » est l’une des meilleures ouvertures B2 ; le radical du conditionnel est saur-.'),
        },
      ),
      dict(
        'Dans ce cas, pourriez-vous m’envoyer le programme détaillé avant vendredi prochain ?',
        {
          voice: 'f',
          hint: b('Remember the comma after « Dans ce cas » and double r in « pourriez ».', 'N’oubliez pas la virgule après « Dans ce cas » ni les deux r de « pourriez ».'),
        },
      ),
      dlg(
        b('Capstone TEF EO-A Audio Phone Call: Charlevoix Writing Retreat', 'Appel noté TEF EO-A : Séjour Écriture en Charlevoix'),
        b('Lead a complete, natural B2 audio inquiry with organizer Isabelle covering rates, daily structure, shuttle contingency, dietary needs, and a crisp closing summary.', 'Menez l’appel audio B2 complet avec l’organisatrice Isabelle : tarifs, déroulement, navette, régimes alimentaires et synthèse finale.'),
        [['Vous', 'm'], ['Organisatrice Isabelle', 'f']],
        [
          [0, { options: ['Bonjour Madame, je vous appelle au sujet de votre séjour Écriture et Nature en Charlevoix. Auriez-vous quelques minutes pour me présenter les modalités pratiques ?', 'Bonjour ! Est-ce que ce séjour comprend bien des ateliers créatifs au bord du fleuve ?', 'Salut Isabelle, il reste combien de places sur tes douze participants ?'], explain: b('Open politely with vous and request a few minutes without asking details already printed.', 'Ouverture soignée au vouvoiement sans répéter le bord du fleuve ni la limite de douze places.') }],
          [1, 'Bonjour Monsieur, oui avec plaisir ! Je suis justement à mon bureau, que souhaitez-vous savoir pour préparer votre venue ?', 'Hello Sir, yes gladly! I am right at my desk, what would you like to know to prepare your trip?'],
          [0, { options: ['Pour commencer sur le plan pratique, j’aimerais savoir quelles sont les prochaines dates disponibles et ce que comprend exactement le tarif en chambre individuelle ou partagée.', 'Très bien. Et comment s’appelle votre auberge chaleureuse en Charlevoix ?', 'Donnez-moi tout de suite le prix exact et les horaires de train depuis Montréal.'], explain: b('Start cluster 1 calmly using an indirect question covering dates, single/shared room options, and exact rate.', 'Ouvre le premier bloc logistique avec souplesse : dates, types de chambres et tarif exact.') }],
          [1, 'La prochaine session a lieu du dix au seize juin pour mille cent cinquante dollars en chambre double, ou mille trois cent cinquante dollars en chambre seule, repas et ateliers compris.', 'The next session runs from June tenth to sixteenth for one thousand one hundred fifty dollars in a double room, or one thousand three hundred fifty dollars in a single room, meals and workshops included.'],
          [0, { options: ['C’est très clair, merci. Sur le déroulement des journées maintenant, combien d’heures consacrons-nous à l’écriture en groupe et adaptez-vous les menus aux allergies alimentaires ?', 'Mille trois cent cinquante dollars ! Ce séjour est réservé aux auteurs célèbres ou bien tout le monde peut venir ?', 'Donc c’est du dix au seize juin avec les repas compris, c’est bien ça ?'], explain: b('Acknowledge concisely and pivot cleanly into cluster 2 (daily workshop rhythm + dietary accommodations).', 'Réaction brève puis transition vers le deuxième bloc (rythme des ateliers et régimes alimentaires).') }],
          [1, 'Nous animons trois heures d’atelier le matin et deux heures de lecture partagée en fin d’après-midi, et notre cuisinier adapte volontiers chaque menu sur simple demande préalable.', 'We lead three hours of workshop in the morning and two hours of shared reading in late afternoon, and our chef gladly adapts every menu upon advance notice.'],
          [0, { options: ['En résumé, si j’ai bien noté, cinq heures d’encadrement par jour, repas adaptés possibles et deux options de chambre en juin. Pourriez-vous simplement m’indiquer les conditions d’annulation avant de conclure ? Merci beaucoup, bonne journée.', 'Parfait, inscrivez-moi tout de suite en chambre double même sans connaître les conditions d’annulation !', 'Très bien, je dois vraiment raccrocher le téléphone maintenant, au revoir Madame !'], explain: b('Deliver a concise mid-call summary, probe the missing cancellation clause, and maintain warm formal closure.', 'Fait une brève synthèse de contrôle, vérifie la clause d’annulation manquante et remercie avec élégance.') }],
        ],
        true,
      ),
      say(
        'En résumé, si j’ai bien noté, la session de juin inclut cinq heures d’atelier par jour avec menus adaptés. Pourriez-vous me préciser vos conditions d’annulation avant que je confirme mon inscription ? Merci beaucoup et bonne journée.',
        b('To sum up, if I noted it down right, the June session includes five workshop hours per day with adapted menus. Could you clarify your cancellation terms before I confirm my booking? Thank you very much and have a good day.', 'En résumé, si j’ai bien noté, la session de juin inclut cinq heures d’atelier par jour avec menus adaptés. Pourriez-vous me préciser vos conditions d’annulation avant que je confirme mon inscription ? Merci beaucoup et bonne journée.'),
        { tip: b('Deliver the summary clearly, pause before the final polite question, and smile through the sign-off.', 'Posez bien la synthèse avant d’enchaîner calmement sur la dernière question et les remerciements.') },
      ),
    ],
    [
      b('Maintain B2 fluency across all 5 minutes by alternating indirect stems, inversion, and active pivots.', 'Maintenez le niveau B2 tout au long des cinq minutes en variant inversions, questions indirectes et relances.'),
      b('React immediately to unexpected limits or conditions rather than moving blindly down a script.', 'Rebondissez aussitôt sur toute condition inattendue au lieu de suivre une liste rigide.'),
      b('Always close with a concise 1-sentence recap plus a warm, complete thank-you.', 'Concluez toujours par un bref récapitulatif suivi d’un remerciement complet et chaleureux.'),
    ],
    [
      ['une chambre individuelle', b('a single / private room', 'chambre occupée par une seule personne')],
      ['sur simple demande', b('simply upon request', 'sans démarche compliquée ni justificatif lourd')],
      ['les conditions d’annulation', b('cancellation policy / terms', 'règles de remboursement si l’on ne peut plus venir')],
      ['une solution de repli', b('a backup / fallback option', 'alternative prévue si le plan principal échoue')],
      ['confirmer son inscription', b('to confirm one’s registration', 'valider définitivement sa participation')],
    ],
  ),
];

export default lessons;
