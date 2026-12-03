import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Upper-band TEF Reading C1 items (NCLC 9-10) test your precision on statutory contracts, regulatory decrees, university research abstracts, and public-policy briefs. Learn to dissect nested relative clauses, legal carve-outs (sous réserve de, nonobstant, sauf disposition contraire), and academic caveats rapidly under the 60-minute exam clock.',
    'Les textes de haut niveau au TEF Compréhension écrite C1 (NCLC 9-10) évaluent votre précision sur clauses juridiques, arrêtés réglementaires, résumés universitaires et notes de politique publique. Apprenez à décortiquer propositions imbriquées, dérogations (sous réserve de, nonobstant, sauf mention contraire) et réserves méthodologiques sans perdre de temps.',
  ),
  outcomes: [
    b('Locate legal exceptions and carve-outs (sous réserve de, nonobstant, sans préjudice de) immediately', 'Repérer d’emblée exceptions légales et réserves (sous réserve de, nonobstant, sans préjudice de)'),
    b('Unpack multi-clause regulatory and contractual sentences without losing the main subject', 'Décoder phrases administratives ou contractuelles à tiroirs sans perdre le sujet principal'),
    b('Separate confirmed findings from methodological limits in French academic abstracts', 'Distinguer résultats établis et limites méthodologiques dans un résumé scientifique'),
    b('Verify scope, eligibility, and exceptions across dense Canadian and French policy briefs', 'Contrôler champ d’application, conditions et dérogations dans les notes publiques canadiennes et françaises'),
  ],
};

const DOC_CLAUSE_BAIL: Doc = {
  look: 'notice',
  title: b('Code civil & logement : Cession de bail résidentiel', 'Code civil & logement : Cession de bail résidentiel'),
  text: 'Le locataire peut céder son bail à un tiers, sous réserve d’aviser le bailleur par écrit en indiquant le nom et l’adresse du cessionnaire pressenti. Le bailleur ne peut refuser d’y consentir sans motif sérieux ; toutefois, s’il invoque un motif sérieux, notamment l’insolvabilité manifeste du candidat, il doit en informer le locataire dans les quinze jours suivant la réception de l’avis, faute de quoi il est réputé avoir accepté la cession.',
};

const DOC_CLAUSE_GARANTIE: Doc = {
  look: 'letter',
  title: b('Conditions générales : Garantie légale et exclusions', 'Conditions générales : Garantie légale et exclusions'),
  text: 'Nonobstant toute clause limitative figurant sur la facture commerciale, l’appareil bénéficie de la garantie légale contre les vices cachés pendant vingt-quatre mois. Demeure toutefois exclue toute défaillance imputable à un branchement non conforme aux normes électriques en vigueur, à moins que l’acquéreur n’établisse que l’anomalie existait antérieurement à la mise en service.',
};

const DOC_ARRETE_STATIONNEMENT: Doc = {
  look: 'notice',
  title: b('Arrêté municipal n° 2026-41 : Zone piétonne centrale', 'Arrêté municipal n° 2026-41 : Zone piétonne centrale'),
  text: 'Attendu que la sécurité des écoliers et la fluidité des déplacements doux exigent de restreindre le trafic motorisé aux abords des halles, tout véhicule thermique demeure interdit d’accès entre huit heures et vingt heures, exception faite des véhicules de secours et des livraisons effectuées avant dix heures trente, pour autant que celles-ci n’entravent point la circulation des tramways.',
};

const DOC_REGLEMENT_TELETRAVAIL: Doc = {
  look: 'article',
  title: b('Accord d’entreprise : Encadrement du travail à distance', 'Accord d’entreprise : Encadrement du travail à distance'),
  text: 'Dès lors qu’un salarié justifie d’une ancienneté supérieure à six mois, il peut solliciter deux jours de télétravail hebdomadaires, sans préjudice des nécessités de service exigeant une présence ponctuelle lors des réunions plénières. Quand bien même l’accord initial aurait été conclu pour une année entière, chacune des parties conserve la faculté d’y mettre fin moyennant un préavis motivé d’un mois.',
};

const DOC_CONTRAT_EDITION: Doc = {
  look: 'letter',
  title: b('Contrat d’édition : Clause d’exploitation et reprise des droits', 'Contrat d’édition : Clause d’exploitation et reprise des droits'),
  text: 'Faute par la maison d’édition d’avoir procédé à la réimpression de l’ouvrage dans un délai de six mois à compter de l’épuisement du tirage initial, et ce en dépit d’une demande écrite de l’auteur, l’ensemble des droits cédés redevient disponible de plein droit au profit de ce dernier, sans qu’il soit besoin d’engager une action judiciaire préalable.',
};

const DOC_ETUDE_BILINGUISME: Doc = {
  look: 'page',
  title: b('Revue de psycholinguistique (Montréal) : Résumé d’étude', 'Revue de psycholinguistique (Montréal) : Résumé d’étude'),
  text: 'Menée auprès de quatre cents adultes suivis pendant cinq ans, notre étude observe une légère supériorité des locuteurs bilingues précoces dans les tâches d’alternance attentionnelle. Si cette corrélation persiste après contrôle du niveau d’études, l’ampleur de l’effet reste modérée et ne saurait être interprétée comme un lien de causalité directe, en raison d’un possible biais de recrutement des volontaires.',
};

const DOC_ETUDE_ILOTS_CHALEUR: Doc = {
  look: 'page',
  title: b('Annales d’écologie urbaine (Lyon) : Revêtements clairs', 'Annales d’écologie urbaine (Lyon) : Revêtements clairs'),
  text: 'L’application d’enrobés réfléchissants sur douze avenues lyonnaises a abaissé la température de surface de trois degrés en milieu d’après-midi durant la canicule de juillet. En revanche, les relevés nocturnes révèlent une baisse quasi nulle dans les rues étroites bordées d’immeubles hauts, où l’inertie thermique des façades neutralise en partie le gain mesuré au soleil.',
};

const DOC_ETUDE_IA_DIAGNOSTIC: Doc = {
  look: 'article',
  title: b('Méta-analyse médicale : Imagerie assistée par ordinateur', 'Méta-analyse médicale : Imagerie assistée par ordinateur'),
  text: 'Entraîné sur cent mille clichés issus de centres hospitaliers universitaires, le modèle algorithmique affiche un taux de détection de quatre-vingt-quatorze pour cent en laboratoire. Soumis toutefois à des examens provenant de cliniques rurales équipées d’appareils plus anciens, ce même outil voit sa précision chuter de dix-huit points, confirmant que le changement de cohorte et de matériel compromet la généralisation clinique.',
};

const DOC_NOTE_IRN_2026: Doc = {
  look: 'notice',
  title: b('Note réglementaire 2026 : Seuils linguistiques des titres de séjour', 'Note réglementaire 2026 : Seuils linguistiques des titres de séjour'),
  text: 'À compter du 1er janvier 2026, l’obtention d’une première carte de séjour pluriannuelle suppose l’attestation du niveau A2 dans chacune des quatre compétences, la délivrance d’une carte de résident requiert le niveau B1, et l’accès à la naturalisation exige le niveau B2. Aucune compensation entre une épreuve réussie et une épreuve inférieure au seuil n’est admise, sauf dispense médicale dûment certifiée par un praticien agréé.',
};

const DOC_RAPPORT_IA_TRAVAIL: Doc = {
  look: 'page',
  title: b('Note parlementaire : Transparence algorithmique au travail', 'Note parlementaire : Transparence algorithmique au travail'),
  text: 'Lorsque l’attribution des primes ou des horaires repose sur un outil de calcul automatisé, il incombe à l’employeur de communiquer aux représentants du personnel les critères principaux de pondération. En aucun cas un salarié ne saurait se voir opposer un rejet disciplinaire fondé exclusivement sur un score logiciel sans examen humain préalable et contradictoire.',
};

const DOC_EXAM_TAL_AUGMENTATION: Doc = {
  look: 'notice',
  title: b('Loi sur le logement (Québec) : Réponse à un avis de hausse', 'Loi sur le logement (Québec) : Réponse à un avis de hausse'),
  text: 'Tout locataire recevant un avis d’augmentation de loyer dispose d’un mois à compter de sa réception pour notifier par écrit son refus tout en demeurant dans les lieux. À défaut de réponse dans ce délai imparti, le locataire est réputé avoir accepté les nouvelles conditions proposées, à moins que l’avis initial n’omette d’indiquer le délai légal de contestation.',
};

const DOC_EXAM_DONNEES: Doc = {
  look: 'letter',
  title: b('Politique de conservation des données : Loi 25 et RGPD', 'Politique de conservation des données : Loi 25 et RGPD'),
  text: 'À l’expiration d’un délai de trois ans suivant la clôture du dossier client, les données d’identification sont supprimées de nos serveurs actifs, à l’exception des pièces comptables et factures justificatives, lesquelles demeurent archivées sous forme restreinte pendant dix ans afin de satisfaire aux obligations fiscales légales.',
};

const DOC_EXAM_RECHERCHE: Doc = {
  look: 'page',
  title: b('Cahiers économiques : Télétravail et prix périurbains', 'Cahiers économiques : Télétravail et prix périurbains'),
  text: 'L’analyse de quarante mille transactions immobilières entre 2020 et 2025 révèle une hausse de prix plus marquée dans les communes situées à plus de trente kilomètres des métropoles. Ces données ne permettent toutefois pas d’imputer à elles seules cet écart au développement du télétravail, la baisse historique des taux d’intérêt jusqu’en 2022 ayant pu amplifier simultanément la recherche de surfaces plus vastes.',
};

const DOC_EXAM_POLITIQUE_EAU: Doc = {
  look: 'article',
  title: b('Note de politique agricole : Subventions à l’irrigation sobre', 'Note de politique agricole : Subventions à l’irrigation sobre'),
  text: 'L’aide publique destinée au renouvellement des systèmes d’irrigation est subordonnée à l’installation préalable de compteurs connectés et à une baisse certifiée de vingt pour cent des prélèvements estivaux. Peuvent néanmoins bénéficier d’une dérogation partielle les exploitations maraîchères de moins de cinq hectares engagées dans une certification biologique reconnue.',
};

const DOC_EXAM_CAPSTONE_DECRET: Doc = {
  look: 'page',
  title: b('Synthèse réglementaire : Reconnaissance des qualifications étrangères', 'Synthèse réglementaire : Reconnaissance des qualifications étrangères'),
  text: 'Conformément à l’entente intergouvernementale révisée, tout professionnel formé à l’étranger peut obtenir une autorisation d’exercice provisoire dès le dépôt d’un dossier complet, sous réserve que son ordre d’accueil n’identifie aucune lacune substantielle de formation pratique. Dans l’hypothèse où une mise à niveau serait prescrite, celle-ci ne peut excéder douze mois de stage supervisé.\n\nEn cas de décision défavorable motivée, le candidat conserve la faculté d’introduire un recours administratif dans les soixante jours suivant la notification écrite, sans préjudice de son droit de saisir ultérieurement la juridiction administrative compétente si la révision échoue.',
};

const C = 'tef26-ce-17';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-17-l1-statutory-clauses-exceptions', 'tef26-ce-17-l1-clauses-juridiques-et-exceptions'],
    b('Statutory clauses, exceptions & carve-outs', 'Clauses juridiques, dérogations et réserves'),
    b('Decode legal conditionals, burden-of-proof flips, and default outcomes across leases and warranties.', 'Décoder conditions légales, renversements de charge de preuve et effets par défaut dans baux et garanties.'),
    [
      b('Master key C1 legal prepositions: sous réserve de, nonobstant, faute de quoi, à moins que', 'Maîtriser les locutions clés : sous réserve de, nonobstant, faute de quoi, à moins que'),
      b('Trace what happens by default when a party stays silent (est réputé avoir accepté)', 'Repérer l’effet juridique automatique du silence (est réputé avoir accepté)'),
      b('Track double reversals: general rule -> exception -> exception to the exception', 'Suivre la double inversion : règle générale -> exclusion -> contre-exception'),
    ],
    12,
    [
      exam(
        b('Why legal & policy clauses separate NCLC 7 from NCLC 9-10', 'Pourquoi les textes juridiques font la différence entre NCLC 7 et NCLC 9-10'),
        b(
          'In the 40-question **TEF Compréhension écrite** (60 minutes, free navigation, zero penalty), upper-C1 legal and contractual extracts hinge on **carve-out phrases**. Missing a single connector (**nonobstant**, **sous réserve de**, **faute de quoi**, **à moins que ne**) flips who wins the dispute. Always split every legal sentence into **1. Default Rule**, **2. Condition / Exception**, and **3. Consequence of Silence or Failure**.',
          'Dans les 40 questions du **TEF CE** (60 min, navigation libre, aucun point négatif), les extraits juridiques C1 reposent sur les **charnières d’exception**. Manquer un seul connecteur (**nonobstant**, **sous réserve de**, **faute de quoi**, **à moins que ne**) inverse le résultat. Découpez toujours chaque phrase en **1. Règle de base**, **2. Réserve / Exception** et **3. Effet du silence ou du défaut**.',
        ),
      ),
      card(
        b('Five essential legal hinges & what they flip', 'Cinq charnières juridiques et leur effet exact'),
        b(
          'Know how each French statutory marker shifts legal obligations:',
          'Identifiez immédiatement l’effet de chaque formule juridique :',
        ),
        {
          ex: [
            ['sous réserve de l’accord écrit', b('Allowed ONLY ON CONDITION that written approval is given.', 'Autorisé UNIQUEMENT SI l’accord écrit est obtenu.')],
            ['nonobstant toute clause contraire', b('Applies IN SPITE OF any conflicting contract line.', 'S’applique MALGRÉ toute clause contraire du contrat.')],
            ['faute de quoi il est réputé accepté', b('Failing that step, it is LEGALLY DEEMED accepted.', 'À défaut de réponse, l’accord est légalement présumé.')],
            ['à moins que l’acquéreur n’établisse…', b('Unless the buyer proves… (reverses the exclusion!).', 'Sauf si l’acheteur prouve… (annule l’exclusion !).')],
          ],
        },
      ),
      flash(
        b('C1 legal & statutory vocabulary', 'Lexique C1 des clauses et actes juridiques'),
        [
          ['nonobstant', b('notwithstanding / regardless of', 'en dépit de, malgré une règle opposée')],
          ['sous réserve de', b('subject to / provided that', 'à la condition préalable de')],
          ['être réputé + inf.', b('to be legally deemed to have…', 'être légalement considéré comme ayant…')],
          ['faute de quoi', b('failing which / otherwise', 'si cette exigence n’est pas remplie')],
          ['imputable à', b('attributable to / caused by', 'qui a pour cause directe ou responsable')],
          ['un vice caché', b('a hidden defect', 'défaut grave non visible lors de l’achat')],
        ],
      ),
      doc(
        DOC_CLAUSE_BAIL,
        b('According to this lease-transfer rule, what happens if a landlord dislikes the new candidate’s credit but replies only on day 22?', 'Selon cette règle de cession de bail, que se passe-t-il si le bailleur juge le candidat insolvable mais répond seulement le 22e jour ?'),
        [
          b('The lease transfer is legally deemed accepted because the landlord missed the 15-day notice limit.', 'La cession est légalement réputée acceptée car le bailleur a dépassé le délai de quinze jours.'),
          b('The transfer is automatically void whenever a landlord cites insolvency at any time.', 'La cession est annulée dès que le bailleur invoque l’insolvabilité à tout moment.'),
          b('The tenant must find a second candidate within fifteen days of day 22.', 'Le locataire doit trouver un autre candidat dans les quinze jours suivants.'),
          b('The landlord can refuse without giving any reason after fifteen days.', 'Le bailleur peut refuser sans motif après le quinzième jour.'),
        ],
        {
          timer: 50,
          explain: b('Even with a serious reason ("motif sérieux"), the landlord must notify the tenant within 15 days; "faute de quoi il est réputé avoir accepté".', 'Même avec un motif sérieux, le bailleur doit répondre sous 15 jours ; faute de quoi il est réputé avoir accepté.'),
        },
      ),
      doc(
        DOC_CLAUSE_GARANTIE,
        b('In what case can a buyer STILL claim the 24-month warranty despite non-compliant electrical wiring?', 'Dans quel cas l’acquéreur peut-il ENCORE faire jouer la garantie malgré un branchement non conforme ?'),
        [
          b('If the buyer proves that the defect already existed before initial commissioning.', 'S’il prouve que l’anomalie existait déjà avant la mise en service de l’appareil.'),
          b('Never: any non-compliant wiring permanently cancels all warranty rights.', 'Jamais : un branchement non conforme supprime absolument tout recours.'),
          b('Whenever the invoice includes a clause restricting legal warranty.', 'Dès lors que la facture comporte une clause limitant la garantie.'),
          b('Only during the first fifteen days after purchase.', 'Uniquement durant les quinze premiers jours suivant l’achat.'),
        ],
        {
          timer: 50,
          explain: b('Follow the double reversal: warranty applies ("nonobstant") -> wiring fault excluded ("demeure toutefois exclue") -> EXCEPT if the buyer proves pre-existing defect ("à moins que l’acquéreur n’établisse…").', 'Double bascule : l’exclusion pour branchement non conforme tombe si l’acquéreur démontre l’antériorité du défaut.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('Any contract line trying to shorten the statutory rule is overridden by law.', 'La règle légale l’emporte même si le contrat écrit le contraire.'),
          b('The seller’s invoice cancels every statutory consumer protection.', 'La facture annule automatiquement toute garantie prévue par la loi.'),
          b('Only clauses printed on the front of the invoice remain legally binding.', 'Seules les clauses imprimées au recto de la facture sont valables.'),
          b('The buyer waives all statutory rights by accepting the invoice.', 'L’acheteur renonce à ses droits légaux en acceptant la facture.'),
        ],
        {
          fr: 'Dans un texte juridique, que signifie : « Nonobstant toute stipulation contraire, le délai légal de rétractation demeure applicable » ?',
          explain: b('"Nonobstant toute stipulation contraire" means "regardless of any written contract clause to the contrary": statutory law prevails.', '« Nonobstant toute stipulation contraire » signifie que la loi s’impose malgré d’éventuelles clauses opposées.'),
        },
      ),
      pairs(
        P.match,
        [
          ['nonobstant', b('notwithstanding / despite', 'malgré, sans tenir compte de')],
          ['être réputé accepté', b('to be deemed accepted by law', 'être considéré juridiquement comme accepté')],
          ['le cessionnaire pressenti', b('the prospective assignee / new tenant', 'le candidat envisagé pour reprendre le bail')],
          ['imputable à', b('attributable to', 'causé par, attribué à')],
        ],
      ),
      sort(
        b('Sort each phrase by legal function: Introduces a condition / carve-out or States the default consequence.', 'Classez chaque locution : Pose une condition / exception ou Annonce l’effet par défaut.'),
        [b('Condition or carve-out', 'Condition ou exception'), b('Default legal consequence', 'Effet juridique par défaut')],
        [
          ['sous réserve d’un accord écrit préalable', 0],
          ['à moins que l’assuré n’apporte la preuve contraire', 0],
          ['faute de quoi la demande est réputée rejetée', 1],
          ['à défaut de contestation dans le délai imparti', 1],
          ['nonobstant toute disposition contractuelle contraire', 0],
        ],
      ),
      gap(
        P.completeText,
        '___ toute mention contraire sur le devis, la garantie s’applique pendant deux ans, ___ d’une usure normale et ___ d’apporter la facture d’origine.',
        [['Nonobstant'], ['exception faite'], ['sous réserve']],
        {
          choices: [
            ['Nonobstant', 'Imputable', 'Faute'],
            ['exception faite', 'réputée', 'antérieure'],
            ['sous réserve', 'malgré', 'en dépit'],
          ],
          explain: b('Nonobstant (notwithstanding), exception faite de (except for), sous réserve de (subject to providing).', '« Nonobstant », « exception faite de » et « sous réserve de » articulent règle, exclusion et condition.'),
        },
      ),
      ord(
        P.order,
        'Le bailleur dispose de quinze jours pour notifier son refus motivé.',
        {
          tr: b('The landlord has fifteen days to notify a reasoned refusal.', 'Le bailleur dispose de quinze jours pour notifier son refus motivé.'),
          extra: ['jamais'],
          explain: b('Le bailleur dispose de quinze jours + pour notifier + son refus motivé.', 'Structure juridique courante : « disposer d’un délai pour + infinitif ».'),
        },
      ),
      conj(
        'stipuler',
        b('Present tense (stating a statutory or contract provision)', 'Présent (énoncer une disposition contractuelle)'),
        [
          ['je', 'stipule'],
          ['tu', 'stipules'],
          ['il / elle', 'stipule'],
          ['nous', 'stipulons'],
          ['vous', 'stipulez'],
          ['ils / elles', 'stipulent'],
        ],
        {
          given: [0, 3],
          explain: b('Standard -er verb: note that a contract/article "stipule que…", whereas a person says or demands.', 'Verbe régulier du 1er groupe employé pour ce qu’énonce un contrat ou une loi.'),
        },
      ),
    ],
    [
      b('Split every legal sentence into Rule -> Exception -> Counter-exception before selecting an option.', 'Découpez toute phrase juridique en Règle -> Exception -> Contre-exception avant de répondre.'),
      b('« Faute de quoi il est réputé… » reverses inaction into a binding legal presumption.', '« Faute de quoi il est réputé… » transforme l’absence de réponse en décision juridique.'),
      b('Never confuse « à moins que… ne » (unless: negative exception!) with « afin que » (in order that).', 'Ne confondez jamais « à moins que… ne » (exception négative) avec « afin que » (but).'),
    ],
    [
      ['nonobstant', b('notwithstanding / in spite of', 'sans que cela soit empêché par')],
      ['sous réserve de', b('subject to / provided that', 'à la condition expresse de')],
      ['faute de quoi', b('failing which', 'à défaut de respecter cette exigence')],
      ['être réputé + inf.', b('to be legally deemed to…', 'être tenu pour tel en droit')],
      ['un vice caché', b('a latent / hidden defect', 'défaut grave invisible lors de la vente')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-17-l2-nested-clauses-connectors', 'tef26-ce-17-l2-phrases-complexes-et-charnieres'],
    b('Nested clauses, participles & connectors', 'Phrases à tiroirs, participes et charnières'),
    b('Parse long decrees and contracts packed with initial participles, relative pronouns (lequel, dont), and concessive links.', 'Lire sans perdre le fil des arrêtés et contrats riches en participiales, pronoms (lequel, dont) et concessions.'),
    [
      b('Read past long opening clauses (Attendu que…, Dès lors que…) to find the operative verb fast', 'Traverser les subordonnées d’ouverture (Attendu que…, Dès lors que…) pour trouver le verbe principal'),
      b('Distinguish condition (pour autant que) from concession (quand bien même) in dense texts', 'Différencier condition stricte (pour autant que) et concession hypothétique (quand bien même)'),
      b('Track antecedents of « celui-ci », « ce dernier », and « lesquelles » without ambiguity', 'Identifier sans erreur l’antécédent de « celui-ci », « ce dernier » et « lesquelles »'),
    ],
    12,
    [
      trap(
        b('Trap: Losing the main subject inside a 50-word decree', 'Piège : perdre le sujet dans une phrase de cinquante mots'),
        b(
          'Legal and policy extracts often open with long preambles (**Attendu que…**, **Faute par l’éditeur de…**) or stack restrictions (**exception faite de…, pour autant que…**). If you read word-by-word from left to right without marking **who acts** and **what is forbidden or granted**, distractors swap the subject or reverse the condition.',
          'Arrêtés et contrats commencent souvent par de longs considérants (**Attendu que…**, **Faute par…**) ou empilent des réserves (**exception faite de…, pour autant que…**). Repérez immédiatement **le verbe principal** et **l’acteur concerné**, puis vérifiez chaque réserve.',
        ),
      ),
      tip(
        b('Four high-value C1 connectors: Condition vs Concession', 'Quatre charnières C1 : Condition ou Concession'),
        b(
          '• **dès lors que + indicatif** = once / since / given that (trigger condition or cause).\n• **pour autant que + subjonctif** = provided that / insofar as (strict condition).\n• **quand bien même + conditionnel** = even if / even though (strong concession: does NOT change the main outcome!).\n• **sans qu’il soit besoin de** = without any need for (removes an extra step!).',
          '• **dès lors que + indicatif** = à partir du moment où / puisque (déclencheur ou cause).\n• **pour autant que + subjonctif** = à condition que / dans la mesure où (condition stricte).\n• **quand bien même + conditionnel** = même si (concession forte : n’annule pas le droit principal !).\n• **sans qu’il soit besoin de** = sans qu’il soit nécessaire de (supprime une formalité !).',
        ),
      ),
      flash(
        b('C1 syntax & reference connectors', 'Connecteurs et renvois syntaxiques C1'),
        [
          ['dès lors que', b('given that / as soon as', 'du moment que, à partir du moment où')],
          ['pour autant que', b('provided that / insofar as', 'à la condition que, dans la mesure où')],
          ['quand bien même', b('even though / even if', 'même si (concession hypothétique)')],
          ['sans préjudice de', b('without prejudice to / while preserving', 'sans porter atteinte à un autre droit')],
          ['de plein droit', b('automatically / as of right', 'automatiquement par l’effet de la règle')],
          ['attendu que', b('whereas / given that (legal preamble)', 'considérant que (formule d’arrêté)')],
        ],
      ),
      doc(
        DOC_ARRETE_STATIONNEMENT,
        b('At 9:45 a.m., may a delivery van enter the pedestrian zone under this municipal decree?', 'À 9 h 45, une camionnette de livraison peut-elle entrer dans la zone piétonne selon cet arrêté ?'),
        [
          b('Yes, provided it does not obstruct tramway traffic.', 'Oui, à condition qu’elle n’entrave pas la circulation des tramways.'),
          b('No, all combustion vehicles are strictly banned starting at 8:00 a.m.', 'Non, tout véhicule thermique est totalement interdit dès huit heures.'),
          b('Yes, even if it blocks the tramway tracks for ten minutes.', 'Oui, même si elle bloque les voies du tramway pendant dix minutes.'),
          b('No, deliveries are allowed only after 10:30 a.m.', 'Non, les livraisons ne sont autorisées qu’après dix heures trente.'),
        ],
        {
          timer: 50,
          explain: b('9:45 a.m. is before 10:30 a.m. (exception applies), yet "pour autant que celles-ci n’entravent point la circulation des tramways" adds an obligatory condition.', '9 h 45 précède 10 h 30, mais l’accès reste soumis à la condition de ne pas gêner les tramways (« pour autant que »).'),
        },
      ),
      doc(
        DOC_REGLEMENT_TELETRAVAIL,
        b('If an employee signed a full-year remote-work agreement four months ago, can the agreement still be ended early?', 'Si un salarié a signé un accord de télétravail pour un an il y a quatre mois, peut-on y mettre fin avant l’échéance ?'),
        [
          b('Yes, either party may end it early by giving a reasoned one-month notice.', 'Oui, chaque partie peut y mettre fin moyennant un préavis motivé d’un mois.'),
          b('No, a one-year agreement cannot be cancelled by either party before twelve months.', 'Non, l’accord annuel lie les parties pendant douze mois sans résiliation possible.'),
          b('Only the employer may terminate it, without giving any advance notice or reason.', 'Seul l’employeur peut y mettre fin, sans préavis ni justification.'),
          b('It ends automatically whenever a plenary meeting is scheduled.', 'Il prend fin automatiquement dès qu’une réunion plénière est convoquée.'),
        ],
        {
          timer: 50,
          explain: b('"Quand bien même l’accord initial aurait été conclu pour une année entière" means EVEN IF signed for a year, both parties retain the right to terminate with 1 month’s reasoned notice.', '« Quand bien même » indique que la durée annuelle n’empêche pas la résiliation avec préavis motivé d’un mois.'),
        },
      ),
      doc(
        DOC_CONTRAT_EDITION,
        b('If a book goes out of print and the publisher ignores a written request for seven months, what must the author do to recover the rights?', 'Si l’ouvrage est épuisé et que l’éditeur ignore une demande écrite pendant sept mois, que doit faire l’auteur pour récupérer ses droits ?'),
        [
          b('Nothing further: the rights revert to the author automatically without needing a court order.', 'Aucune autre démarche judiciaire : les droits lui reviennent automatiquement de plein droit.'),
          b('File a lawsuit first before claiming the rights back.', 'Saisir impérativement le tribunal avant de récupérer ses droits.'),
          b('Wait another six months after filing a formal court injunction.', 'Attendre six mois supplémentaires après une mise en justice.'),
          b('Buy back the original print run from the publisher.', 'Racheter le tirage initial à la maison d’édition.'),
        ],
        {
          timer: 50,
          explain: b('"De plein droit au profit de ce dernier" (automatically to the author, "ce dernier") + "sans qu’il soit besoin d’engager une action judiciaire préalable".', 'Les droits reviennent « de plein droit » à l’auteur (« ce dernier ») sans procédure judiciaire préalable.'),
        },
      ),
      gap(
        P.completeText,
        '___ le contrat ait été signé pour deux ans, le locataire peut résilier, ___ respecte le préavis et ___ d’obtenir l’accord écrit du garant.',
        [['Quand bien même'], ['pour autant qu’il'], ['sans qu’il soit besoin']],
        {
          choices: [
            ['Quand bien même', 'Dès lors que', 'Faute de quoi'],
            ['pour autant qu’il', 'sans préjudice', 'de plein droit'],
            ['sans qu’il soit besoin', 'en dépit', 'moyennant'],
          ],
          explain: b('Quand bien même (even though), pour autant qu’il respecte (provided he respects), sans qu’il soit besoin d’obtenir (without needing to obtain).', '« Quand bien même », « pour autant qu’il respecte » et « sans qu’il soit besoin d’obtenir » articulent concession, condition et dispense.'),
        },
      ),
      sort(
        b('Classify each C1 connector: Expresses a strict condition or Expresses concession despite a hurdle.', 'Classez chaque charnière : Exprime une condition stricte ou Exprime une concession malgré un obstacle.'),
        [b('Condition / Trigger', 'Condition / Déclencheur'), b('Concession (despite X)', 'Concession (malgré X)')],
        [
          ['pour autant que la demande soit motivée', 0],
          ['quand bien même l’accord initial prévoirait un an', 1],
          ['dès lors que l’ancienneté dépasse six mois', 0],
          ['en dépit d’une mise en demeure écrite', 1],
          ['moyennant un préavis d’un mois', 0],
        ],
      ),
      ord(
        P.order,
        'Chacune des parties conserve cette faculté moyennant un préavis motivé.',
        {
          tr: b('Each party retains this option subject to reasoned advance notice.', 'Chacune des parties conserve cette faculté moyennant un préavis motivé.'),
          extra: ['aucune'],
          explain: b('Chacune des parties + conserve cette faculté + moyennant un préavis motivé.', '« Moyennant » s’emploie sans préposition « de » ni « à » devant le nom.'),
        },
      ),
      pairs(
        P.match,
        [
          ['entraver la circulation', b('to obstruct / impede traffic', 'gêner ou bloquer le passage')],
          ['de plein droit', b('automatically by force of law', 'sans formalité supplémentaire, automatiquement')],
          ['ce dernier', b('the latter (most recent person named)', 'la dernière personne mentionnée')],
          ['l’épuisement du tirage', b('when a print run sells out', 'moment où il n’y a plus d’exemplaires en stock')],
        ],
      ),
      mc(
        P.best,
        [
          b('To "les livraisons" (the deliveries mentioned right before, feminine plural).', 'Aux « livraisons » mentionnées juste avant (féminin pluriel).'),
          b('To « les halles » (the market halls cited earlier in the preamble).', 'Aux « halles » citées au début de l’arrêté.'),
          b('To « les véhicules de secours » (emergency vehicles).', 'Aux véhicules de secours.'),
          b('To « huit heures » (8:00 a.m.).', 'À « huit heures ».'),
        ],
        {
          fr: 'Dans l’arrêté municipal (« exception faite des livraisons effectuées avant dix heures trente, pour autant que celles-ci n’entravent point… »), à quoi renvoie exactement « celles-ci » ?',
          explain: b('"Celles-ci" (feminine plural proximal pronoun) refers immediately back to "des livraisons" (not emergency vehicles, which are masculine plural "les véhicules de secours").', 'L’accord féminin pluriel de « celles-ci » désigne sans ambiguïté « les livraisons ».'),
        },
      ),
    ],
    [
      b('Check gender and number on « celles-ci », « lequel », and « ce dernier » to lock in who does what.', 'Vérifiez genre et nombre de « celles-ci », « lequel » et « ce dernier » pour éviter les confusions d’acteurs.'),
      b('« Quand bien même » introduces a concession: the main right STILL stands despite that obstacle.', '« Quand bien même » exprime une concession : le droit principal demeure valable malgré l’obstacle.'),
      b('« Sans qu’il soit besoin de » removes a requirement that distractors often pretend is mandatory.', '« Sans qu’il soit besoin de » supprime une formalité que les distracteurs présentent souvent comme obligatoire.'),
    ],
    [
      ['dès lors que', b('once / given that', 'à partir du moment où, puisque')],
      ['pour autant que', b('provided that / insofar as', 'à condition que, dans la mesure où')],
      ['quand bien même', b('even if / even though', 'même si (avec conditionnel)')],
      ['de plein droit', b('automatically / by right', 'automatiquement en vertu de la règle')],
      ['entraver', b('to hinder / obstruct', 'gêner, bloquer l’avancée de')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-17-l3-academic-abstracts', 'tef26-ce-17-l3-resumes-universitaires-methodes'],
    b('Academic abstracts: methods & caveats', 'Résumés universitaires : méthodes et limites'),
    b('Read dense scientific abstracts rapidly to distinguish tested hypotheses, effect size, and author caveats.', 'Lire vite des résumés scientifiques denses pour séparer hypothèse testée, portée des résultats et réserves.'),
    [
      b('Separate correlation from proven causation (« ne saurait être interprété comme… »)', 'Distinguer simple corrélation et causalité démontrée (« ne saurait être interprété comme… »)'),
      b('Catch qualifiers of scale and context (ampleur modérée, en partie, changement de cohorte)', 'Repérer les réserves d’échelle et de contexte (ampleur modérée, en partie, changement de cohorte)'),
      b('Spot why promising lab metrics fail or vary in real-world conditions', 'Identifier pourquoi un résultat de laboratoire varie sur le terrain'),
    ],
    13,
    [
      card(
        b('Anatomy of a French academic abstract at TEF C1', 'Structure d’un résumé scientifique au TEF C1'),
        b(
          'Research abstracts in TEF C1 follow a tight four-part arc, and questions almost always target Part 3 or Part 4:\n1. **Protocol / Sample**: *Menée auprès de 400 adultes… / Entraîné sur 100 000 clichés…*\n2. **Primary Finding**: *observe une légère supériorité / abaisse de 3 degrés…*\n3. **Contrast / Pivot**: *Si… / En revanche… / Soumis toutefois à…*\n4. **Methodological Limit**: *ne saurait être interprété comme…, en raison d’un biais de recrutement / l’inertie thermique neutralise…*',
          'Les résumés scientifiques du TEF C1 suivent un schéma en quatre temps, et la question vise presque toujours les points 3 ou 4 :\n1. **Protocole / Échantillon** : *Menée auprès de 400 adultes…*\n2. **Résultat initial** : *observe une légère supériorité…*\n3. **Pivot critique** : *Si… / En revanche… / Toutefois…*\n4. **Limite méthodologique** : *ne saurait être interprété comme…, biais de recrutement…*',
        ),
      ),
      doc(
        DOC_ETUDE_BILINGUISME,
        b('What caution do the Montreal researchers express regarding their own findings?', 'Quelle réserve les chercheurs montréalais formulent-ils sur leurs propres résultats ?'),
        [
          b('The modest correlation observed cannot prove direct causation because volunteer recruitment may have biased the sample.', 'La corrélation modérée observée ne prouve pas une causalité directe en raison d’un biais possible de recrutement.'),
          b('Bilingual adults scored significantly worse than monolinguals once education level was controlled.', 'Les bilingues ont obtenu des résultats nettement inférieurs après contrôle du niveau d’études.'),
          b('Five years of follow-up proved definitively that bilingualism causes stronger attention.', 'Cinq ans de suivi ont prouvé définitivement un lien de causalité directe.'),
          b('Education level completely erased any measurable difference between the two groups.', 'Le niveau d’études a totalement annulé toute différence mesurable entre les groupes.'),
        ],
        {
          timer: 50,
          explain: b('The link persists after controlling education ("persiste après contrôle"), yet remains modest ("ampleur modérée") and non-causal ("ne saurait être interprété comme… en raison d’un possible biais de recrutement").', 'La corrélation persiste après contrôle du niveau d’études, mais l’ampleur reste modérée sans prouver de causalité vu le biais de recrutement.'),
        },
      ),
      doc(
        DOC_ETUDE_ILOTS_CHALEUR,
        b('Where did reflective street coatings fail to deliver noticeable cooling in the Lyon study?', 'Dans quelle situation les enrobés clairs n’ont-ils guère rafraîchi la ville dans l’étude lyonnaise ?'),
        [
          b('At night inside narrow streets lined with tall buildings, due to heat retained by facades.', 'La nuit dans les rues étroites bordées d’immeubles hauts, à cause de l’inertie thermique des façades.'),
          b('At mid-afternoon on wide avenues during the July heatwave.', 'En milieu d’après-midi sur les grandes avenues durant la canicule de juillet.'),
          b('Across all twelve avenues both day and night.', 'Sur l’ensemble des douze avenues de jour comme de nuit.'),
          b('Only on streets where surface temperatures dropped by three degrees.', 'Uniquement là où la température de surface avait baissé de trois degrés.'),
        ],
        {
          timer: 45,
          explain: b('"En revanche, les relevés nocturnes révèlent une baisse quasi nulle dans les rues étroites…" caused by "l’inertie thermique des façades".', 'Le gain de 3 degrés l’après-midi s’annule presque la nuit dans les rues encaissées à cause de la chaleur stockée par les façades.'),
        },
      ),
      doc(
        DOC_ETUDE_IA_DIAGNOSTIC,
        b('Why did the diagnostic AI’s accuracy drop by eighteen percentage points in rural clinics?', 'Pourquoi la précision de l’outil d’imagerie a-t-elle chuté de dix-huit points en clinique rurale ?'),
        [
          b('Because patient cohorts and older imaging hardware differed from the university hospitals used for training.', 'Parce que la cohorte de patients et les appareils plus anciens différaient des hôpitaux universitaires d’entraînement.'),
          b('Because rural clinics submitted fewer than one hundred thousand scans per day.', 'Parce que les cliniques rurales ont fourni moins de cent mille clichés par jour.'),
          b('Because laboratory accuracy was originally eighteen percent instead of ninety-four.', 'Parce que le taux initial en laboratoire n’était que de dix-huit pour cent.'),
          b('Because university hospital radiologists rejected automated image screening.', 'Parce que les hôpitaux universitaires ont refusé d’utiliser le modèle.'),
        ],
        {
          timer: 50,
          explain: b('"Appareils plus anciens" + "le changement de cohorte et de matériel compromet la généralisation clinique" pinpoints the exact cause of the 18-point drop.', 'Le changement de population et l’ancienneté du matériel expliquent cette chute de précision hors du milieu d’entraînement.'),
        },
      ),
      dlg(
        b('Peer-review seminar: checking causal claims', 'Séminaire universitaire : vérifier la causalité'),
        b('Two graduate researchers check whether a draft abstract overstates its evidence.', 'Deux doctorants vérifient qu’un résumé ne surestime pas la portée de ses résultats.'),
        [['Léa', 'f2'], ['Thomas', 'm']],
        [
          [0, 'Thomas, si notre cohorte est composée de volontaires très motivés, peut-on écrire que le programme cause le progrès ?', 'Thomas, if our cohort consists of highly motivated volunteers, can we write that the program causes the progress?'],
          [1, 'Non, ce serait imprudent : il faut signaler le biais de recrutement et parler plutôt d’une corrélation.', 'No, that would be rash: we must flag the recruitment bias and speak of a correlation instead.'],
          [0, {
            options: [
              'Exact, ajoutons que l’effet observé demeure d’ampleur modérée et ne saurait être généralisé sans réserves.',
              'D’accord, supprimons simplement les limites de l’étude pour paraître plus convaincants.',
              'Écrivons alors que l’effet prouve une causalité absolue dans tous les pays.',
            ],
            explain: b('Academic rigor in French C1 explicitly names sample bias, modest effect size, and limits on generalization.', 'La rigueur scientifique C1 explicite biais d’échantillon, ampleur modérée et réserves de généralisation.'),
          }],
          [1, 'C’est précisément ce genre de nuance que les évaluateurs du TEF C1 cherchent après « toutefois » ou « en revanche ».', 'That is exactly the nuance TEF C1 examiners test right after "toutefois" or "en revanche".'],
        ],
      ),
      dict(
        'Cette corrélation modérée ne saurait être interprétée comme une causalité directe.',
        {
          voice: 'm2',
          hint: b('Notice feminine agreement "interprétée" with "Cette corrélation".', 'Accord féminin « interprétée » avec « Cette corrélation ».'),
        },
      ),
      sort(
        b('Sort each academic phrase: Supports the hypothesis or Introduces a methodological limitation.', 'Classez chaque formule : Confirme un résultat ou Pose une limite méthodologique.'),
        [b('Observed finding / Support', 'Résultat observé'), b('Limitation / Caveat', 'Limite ou réserve')],
        [
          ['L’écart persiste après contrôle des variables socioéconomiques.', 0],
          ['Ce protocole ne saurait prouver un lien causal direct.', 1],
          ['L’effet mesuré reste d’une ampleur particulièrement modérée.', 1],
          ['Le modèle atteint un taux de détection de 94 % sur l’échantillon test.', 0],
          ['Un biais de sélection limite la généralisation des résultats.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Si l’effet ___ après contrôle des données initiales, son ___ modérée et le changement de ___ invitent à la prudence.',
        [['persiste'], ['ampleur'], ['cohorte']],
        {
          choices: [
            ['persiste', 'compromet', 'neutralise'],
            ['ampleur', 'inertie', 'causalité'],
            ['cohorte', 'surface', 'baisse'],
          ],
          explain: b('Persiste (persists), ampleur modérée (modest magnitude, feminine!), changement de cohorte (cohort shift).', '« L’effet persiste », « ampleur modérée », « changement de cohorte ».'),
        },
      ),
      ord(
        P.order,
        'Ces résultats ne sauraient être généralisés sans de solides réserves.',
        {
          tr: b('These results cannot be generalized without strong caveats.', 'Ces résultats ne sauraient être généralisés sans de solides réserves.'),
          extra: ['toujours'],
          explain: b('Ces résultats + ne sauraient être généralisés + sans de solides réserves (literary "ne saurait" = cannot possibly).', '« Ne sauraient + infinitif » équivaut à un « ne peuvent pas » prudent et soutenu.'),
        },
      ),
      pairs(
        P.match,
        [
          ['un biais de recrutement', b('sampling / selection bias among volunteers', 'défaut lié à la manière dont les participants sont choisis')],
          ['ne saurait prouver', b('cannot possibly prove', 'ne peut absolument pas démontrer')],
          ['l’inertie thermique', b('thermal mass / slow heat release', 'tendance d’un matériau à retenir la chaleur')],
          ['la généralisation clinique', b('broader clinical applicability', 'extension fiable à d’autres patients et lieux')],
        ],
      ),
      mc(
        P.meaning,
        [
          b('It cannot reasonably be interpreted that way.', 'On ne peut raisonnablement pas l’interpréter ainsi.'),
          b('Researchers refused to learn how to interpret the chart.', 'Les chercheurs ont ignoré comment lire le graphique.'),
          b('It will definitely be interpreted that way next year.', 'Cela sera sûrement interprété ainsi l’an prochain.'),
          b('It should always be interpreted as direct proof.', 'Il faut toujours l’interpréter comme une preuve directe.'),
        ],
        {
          fr: 'Dans un article scientifique C1, que signifie le tour « Ce résultat ne saurait être interprété comme… » ?',
          explain: b('Conditional of savoir with ne without pas ("ne saurait + inf.") is the standard academic French formula for "cannot possibly / must not be".', 'Le conditionnel « ne saurait » sans « pas » signifie « ne peut en aucun cas » en français soutenu.'),
        },
      ),
    ],
    [
      b('In C1 abstracts, « Si + finding, [limitation] » always places the critical test point in the second clause.', 'Dans un résumé C1, « Si + résultat, [limite] » place toujours le vrai enjeu dans la deuxième partie.'),
      b('« Ne saurait + infinitif » (without « pas ») means « cannot possibly »: never confuse it with past lack of skill!', '« Ne saurait + infinitif » (sans « pas ») signifie « ne peut en aucun cas » en style soutenu.'),
      b('Distinguish sample correlation from proven causality, and lab accuracy from field generalization.', 'Distinguez toujours corrélation d’échantillon et causalité, ainsi que score en laboratoire et terrain réel.'),
    ],
    [
      ['ne saurait + inf.', b('cannot possibly (formal)', 'ne peut en aucun cas (style soutenu)')],
      ['un biais de sélection', b('selection bias', 'distorsion due au choix non aléatoire des cas')],
      ['l’ampleur de l’effet (f.)', b('effect size / magnitude', 'importance quantitative du phénomène mesuré')],
      ['une cohorte', b('study cohort / patient group', 'groupe de sujets suivis ensemble dans une étude')],
      ['l’inertie thermique (f.)', b('thermal inertia / heat retention', 'résistance d’un corps aux variations de température')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-17-l4-policy-briefs-regulatory-scope', 'tef26-ce-17-l4-notes-politiques-et-portee'],
    b('Policy briefs & regulatory scope', 'Notes publiques et champ d’application'),
    b('Verify who qualifies, which exemptions apply, and where responsibilities fall in 2026 policy directives.', 'Vérifier qui est visé, quelles dispenses s’appliquent et à qui incombe la preuve dans les notes publiques 2026.'),
    [
      b('Check exact rules on skill compensation, exemptions, and levels in TEF IRN 2026 policy texts', 'Vérifier les règles de non-compensation, de dispense et de seuils dans les textes TEF IRN 2026'),
      b('Understand legal responsibility phrases (il incombe à, se voir opposer un rejet)', 'Comprendre les tournures d’obligation (il incombe à, se voir opposer un rejet)'),
      b('Eliminate scope-distortion distractors (tous, uniquement, aucune exception) in policy readings', 'Écarter les distracteurs de portée abusive (tous, uniquement, sans exception) en lecture politique'),
    ],
    13,
    [
      tip(
        b('Policy scope checklist: Who, Threshold, No-Exception vs Narrow Carve-Out', 'Grille d’analyse politique : Public, Seuil et Dispense précise'),
        b(
          'Public policy notes love **strict baseline rules paired with narrow exemptions** (e.g. *aucune compensation… sauf dispense médicale agréée*). On TEF C1, watch verbs assigning legal duty:\n• **il incombe à X de…** = X has the legal duty to…\n• **se voir opposer un refus** = to be met with / subjected to a refusal.\n• **être subordonné à…** = to be strictly conditioned upon…',
          'Les notes publiques associent souvent **règle ferme et dérogation encadrée** (ex. *aucune compensation… sauf dispense médicale agréée*). Repérez les verbes d’obligation juridique :\n• **il incombe à X de…** = il revient légalement à X de…\n• **se voir opposer un refus** = subir un refus opposé par un tiers.\n• **être subordonné à…** = dépendre impérativement de…',
        ),
      ),
      doc(
        DOC_NOTE_IRN_2026,
        b('Under the 2026 French residence and citizenship language note, what happens if an applicant for a carte de résident scores B2 in reading and speaking, B1 in writing, and A2 in listening?', 'Selon cette note réglementaire 2026, que se passe-t-il si un candidat à la carte de résident obtient B2 à l’écrit et à l’oral, B1 en rédaction, mais A2 à l’écoute ?'),
        [
          b('The application fails the B1 requirement because each of the four skills must reach B1 without averaging.', 'Le dossier n’atteint pas le seuil B1 car les quatre compétences doivent atteindre B1 sans compensation entre épreuves.'),
          b('The B2 scores automatically raise the A2 listening result to a B1 average.', 'Les scores B2 compensent automatiquement le A2 à l’écoute pour valider une moyenne B1.'),
          b('Only speaking and reading count toward a carte de résident in 2026.', 'Seules l’expression orale et la lecture comptent pour la carte de résident en 2026.'),
          b('Any doctor may waive the language level for all applicants without medical cause.', 'Tout médecin peut accorder une dispense linguistique sans motif médical.'),
        ],
        {
          timer: 50,
          explain: b('The carte de résident requires B1 "dans chacune des quatre compétences", and "Aucune compensation… n’est admise" (except certified medical exemption). So A2 in listening blocks B1 eligibility.', 'Le seuil B1 est exigé dans chacune des quatre compétences et aucune compensation n’est admise (hors dispense médicale agréée).'),
        },
      ),
      doc(
        DOC_RAPPORT_IA_TRAVAIL,
        b('What constraint does this parliamentary note place on algorithmic workplace evaluations?', 'Quelle limite cette note parlementaire impose-t-elle aux outils de gestion algorithmiques ?'),
        [
          b('Disciplinary rejection cannot rest solely on an automated score without prior human adversarial review.', 'Un rejet disciplinaire ne peut reposer uniquement sur un score automatisé sans examen humain contradictoire.'),
          b('Employers may keep bonus weighting criteria completely confidential from staff representatives.', 'Les employeurs peuvent garder totalement secrets les critères de calcul des primes.'),
          b('Software tools are banned from calculating work schedules altogether.', 'Tout outil logiciel est désormais interdit pour établir les plannings.'),
          b('Employees may challenge bonuses only after an automated dismissal takes effect.', 'Un salarié ne peut contester sa prime qu’après un licenciement automatisé.'),
        ],
        {
          timer: 50,
          explain: b('"En aucun cas un salarié ne saurait se voir opposer un rejet disciplinaire fondé exclusivement sur un score logiciel sans examen humain préalable et contradictoire."', 'La note interdit toute sanction disciplinaire fondée exclusivement sur un score logiciel sans examen humain contradictoire.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The employer has the legal responsibility to disclose the weighting criteria.', 'L’employeur a l’obligation légale de communiquer les critères de pondération.'),
          b('Staff representatives must calculate the weighting criteria themselves.', 'Les représentants du personnel doivent calculer eux-mêmes les critères.'),
          b('The employer is exempt from communicating any calculation rules.', 'L’employeur est dispensé de fournir les règles de calcul.'),
          b('Employees decide individually whether software criteria apply to them.', 'Chaque salarié choisit si les critères logiciels s’appliquent à lui.'),
        ],
        {
          fr: 'Dans une note officielle, que signifie : « Il incombe à l’employeur de communiquer les critères principaux de pondération » ?',
          explain: b('"Il incombe à X de…" formally assigns a legal duty or obligation to X (not optional).', '« Il incombe à quelqu’un de… » désigne une obligation ou responsabilité qui lui revient légalement.'),
        },
      ),
      dict(
        'Il incombe à l’administration de motiver tout refus par une décision écrite.',
        {
          voice: 'f',
          hint: b('Notice "Il incombe à l’administration de…".', 'Attention à « Il incombe à l’administration de… ».'),
        },
      ),
      gap(
        P.completeText,
        'L’accès à la subvention est ___ à un audit préalable ; aucune ___ entre deux critères n’est ___, sauf dérogation agréée.',
        [['subordonné'], ['compensation'], ['admise']],
        {
          choices: [
            ['subordonné', 'opposé', 'imputable'],
            ['compensation', 'pondération', 'dispense'],
            ['admise', 'agréée', 'contradictoire'],
          ],
          explain: b('Subordonné à (conditioned upon), compensation (offsetting between criteria), admise (permitted/accepted).', '« Subordonné à », « aucune compensation n’est admise ».'),
        },
      ),
      sort(
        b('Classify each regulatory statement: Assigns a mandatory duty or Grants a bounded exemption.', 'Classez chaque énoncé : Fixe une obligation stricte ou Accorde une dérogation encadrée.'),
        [b('Mandatory duty / Prohibition', 'Obligation ou interdiction ferme'), b('Bounded exemption / Carve-out', 'Dérogation ou dispense encadrée')],
        [
          ['Il incombe à l’employeur de communiquer les critères de calcul.', 0],
          ['Sauf dispense médicale dûment certifiée par un praticien agréé.', 1],
          ['Aucune compensation entre épreuves n’est admise.', 0],
          ['Peuvent bénéficier d’une dérogation partielle les exploitations de moins de cinq hectares.', 1],
          ['En aucun cas un rejet ne saurait reposer exclusivement sur un score logiciel.', 0],
        ],
      ),
      ord(
        P.order,
        'En aucun cas une sanction ne saurait reposer sur un score automatique.',
        {
          tr: b('Under no circumstances may a sanction rest on an automated score.', 'En aucun cas une sanction ne saurait reposer sur un score automatique.'),
          extra: ['toujours'],
          explain: b('En aucun cas + une sanction + ne saurait reposer + sur un score automatique.', '« En aucun cas » en tête de phrase demande l’auxiliaire négatif « ne » sans « pas ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['il incombe à X de', b('it is X’s legal duty to', 'il appartient légalement à X de')],
          ['être subordonné à', b('to be strictly conditional upon', 'dépendre impérativement d’une condition')],
          ['un examen contradictoire', b('a hearing where both sides respond', 'procédure permettant à chacun de se défendre')],
          ['dûment certifié', b('duly certified / officially attested', 'attesté selon les formes officielles requises')],
        ],
      ),
      conj(
        'soumettre',
        b('Present tense (subjecting a file or case to rules)', 'Présent (soumettre un dossier à une règle)'),
        [
          ['je', 'soumets'],
          ['tu', 'soumets'],
          ['il / elle', 'soumet'],
          ['nous', 'soumettons'],
          ['vous', 'soumettez'],
          ['ils / elles', 'soumettent'],
        ],
        {
          given: [0, 3],
          explain: b('Follows mettre: single t in singular (je soumets, il soumet), double tt in plural (nous soumettons).', 'Suit mettre : un seul t au singulier (il soumet), deux t au pluriel (ils soumettent).'),
        },
      ),
      say(
        'Aucune compensation entre les épreuves n’est admise, sauf dispense médicale dûment certifiée.',
        b('No offsetting between test sections is allowed, except for a duly certified medical exemption.', 'Aucune compensation entre les épreuves n’est admise, sauf dispense médicale dûment certifiée.'),
        { tip: b('Pronounce the nasal in "compensation" cleanly and watch the silent p in "dûment" (no p!).', 'Prononcez nettement « compensation » et « dûment » (sans aucun p).') },
      ),
    ],
    [
      b('In TEF IRN 2026 policy rules, A2/B1/B2 thresholds apply to EACH skill independently with no averaging.', 'Dans les règles TEF IRN 2026, les niveaux A2/B1/B2 s’apprécient dans CHAQUE compétence sans compensation.'),
      b('« Il incombe à… » identifies who holds the legal burden; « se voir opposer… » marks who suffers a refusal.', '« Il incombe à… » désigne le responsable ; « se voir opposer… » indique qui subit une décision.'),
      b('« Examen contradictoire » in French law means a fair review allowing the individual to respond.', 'Un « examen contradictoire » garantit à la personne visée la possibilité de présenter ses observations.'),
    ],
    [
      ['il incombe à', b('it is incumbent upon / duty of', 'il revient obligatoirement à')],
      ['la pondération', b('weighting (of scoring criteria)', 'poids respectif attribué à chaque critère')],
      ['contradictoire (examen)', b('adversarial / hearing both sides', 'permettant le débat et la défense des deux parties')],
      ['subordonné à', b('conditional upon', 'soumis à une condition préalable')],
      ['dûment', b('duly / properly (as required)', 'selon les formes et règles exigées')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-17-l5-devoir-note-tef', 'tef26-ce-17-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Legal, Academic & Policy C1', 'Devoir noté type TEF : juridique, universitaire et politique C1'),
    b('Complete a timed C1 assessment across Québec housing law, data retention, economic research, agricultural policy, and a credential-recognition decree.', 'Réussir un devoir noté C1 sur droit du logement, conservation des données, recherche économique, politique agricole et décret de synthèse.'),
    [
      b('Solve 8 timed C1 statutory, academic, and policy items with pinpoint exception tracking', 'Résoudre 8 questions chronométrées C1 en contrôlant chaque exception et condition'),
      b('Avoid false causality and overlooked carve-outs under 50-to-65-second timers', 'Éviter pièges de causalité et exceptions oubliées en 50 à 65 secondes par document'),
      b('Cross-check nested conditions and appeal deadlines in a multi-paragraph capstone decree', 'Vérifier conditions imbriquées et délais de recours dans un texte réglementaire de synthèse'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Legal, Academic & Policy Extracts', 'Devoir noté type TEF : textes juridiques, universitaires et politiques'),
        b(
          '**TEF C1 Exam Protocol**: Free navigation and zero negative penalty apply across all 40 CE items (60 min total). For every extract below, check **default outcome vs exception**, **causal limits**, and **who bears the obligation** before committing.',
          '**Protocole TEF C1** : navigation libre et aucun point négatif sur les 40 questions de CE (60 min au total). Pour chaque extrait ci-dessous, vérifiez **règle par défaut contre exception**, **limites causales** et **porteur de l’obligation**.',
        ),
      ),
      doc(
        DOC_EXAM_TAL_AUGMENTATION,
        b('A tenant overlooks a rent-increase notice for six weeks, yet notices the letter failed to mention the one-month deadline to contest. What is the legal outcome?', 'Un locataire oublie de répondre pendant six semaines à un avis de hausse qui omettait de mentionner le délai légal d’un mois. Quelle est sa situation juridique ?'),
        [
          b('He is not automatically deemed to have accepted the rent increase because the statutory notice omitted the contestation deadline.', 'Il n’est pas réputé avoir accepté la hausse car l’avis initial omettait d’indiquer le délai légal de contestation.'),
          b('He must leave the apartment immediately for failing to respond within thirty days.', 'Il doit quitter le logement sur-le-champ faute de réponse dans les trente jours.'),
          b('His silence permanently binds him to the higher rent regardless of any defect in the notice.', 'Son silence l’engage définitivement aux nouvelles conditions malgré l’omission sur l’avis.'),
          b('He receives a one-month extension only if he pays the higher rent first.', 'Il obtient un délai d’un mois seulement s’il verse d’abord la somme augmentée.'),
        ],
        {
          timer: 50,
          explain: b('Silence normally equals acceptance ("réputé avoir accepté"), EXCEPT when the notice omits the contestation deadline ("à moins que l’avis initial n’omette d’indiquer le délai légal").', 'La règle par défaut joue uniquement si l’avis mentionnait le délai légal ; son omission bloque la présomption d’acceptation.'),
        },
      ),
      doc(
        DOC_EXAM_DONNEES,
        b('Three years after a client account closes, what remains stored by the organization and why?', 'Trois ans après la clôture d’un dossier client, que conserve l’organisme et pour quelle raison ?'),
        [
          b('Only accounting documents and supporting invoices remain in restricted archives for ten years to meet tax law.', 'Seules les pièces comptables et factures restent archivées sous accès restreint pendant dix ans pour obligations fiscales.'),
          b('All client identification data stays on active servers permanently unless the client objects.', 'Toutes les données d’identification demeurent sur les serveurs actifs pendant dix ans.'),
          b('Both identification data and invoices are completely erased at the end of year three.', 'Données d’identification et factures sont intégralement effacées dès la troisième année.'),
          b('Invoices are moved back onto active marketing servers after ten years.', 'Les factures retournent sur les serveurs actifs au bout de dix ans.'),
        ],
        {
          timer: 45,
          explain: b('Identification data is deleted after 3 years, EXCEPT ("à l’exception des") accounting files/invoices kept in restricted archive for 10 years for tax obligations.', 'Les données d’identification sont supprimées après 3 ans, à l’exception des pièces comptables archivées dix ans à des fins fiscales.'),
        },
      ),
      doc(
        DOC_EXAM_RECHERCHE,
        b('Why do the authors warn against blaming suburban home-price surges solely on remote work?', 'Pourquoi les auteurs mettent-ils en garde contre l’idée d’attribuer la hausse périurbaine au seul télétravail ?'),
        [
          b('Because historically low interest rates up to 2022 may have independently fuelled demand for larger homes.', 'Parce que la baisse historique des taux d’intérêt jusqu’en 2022 a pu stimuler parallèlement la recherche de surfaces plus grandes.'),
          b('Because home prices actually fell in towns more than thirty kilometres from major cities.', 'Parce que les prix ont en réalité reculé dans les communes situées au-delà de trente kilomètres.'),
          b('Because forty thousand property sales excluded remote workers altogether.', 'Parce que les quarante mille transactions excluaient les télétravailleurs.'),
          b('Because interest rates rose sharply between 2020 and 2022, stopping suburban purchases.', 'Parce que les taux ont fortement augmenté dès 2020, freinant les achats périurbains.'),
        ],
        {
          timer: 50,
          explain: b('"Ne permettent toutefois pas d’imputer à elles seules cet écart au développement du télétravail" points to the confounding factor: low interest rates until 2022.', 'La baisse des taux d’intérêt jusqu’en 2022 constitue un facteur explicatif concurrent empêchant d’imputer l’écart au seul télétravail.'),
        },
      ),
      doc(
        DOC_EXAM_POLITIQUE_EAU,
        b('Which farm qualifies for a partial exemption from the strict summer water-reduction preconditions?', 'Quelle exploitation peut obtenir une dérogation partielle aux conditions préalables de cette aide ?'),
        [
          b('A market-garden farm under five hectares committed to recognized organic certification.', 'Une exploitation maraîchère de moins de cinq hectares engagée dans une certification biologique reconnue.'),
          b('Any farm over five hectares that promises to install smart meters next winter.', 'Toute grande exploitation de plus de cinq hectares promettant un compteur l’hiver prochain.'),
          b('All organic farms regardless of size or crop type.', 'Toutes les fermes biologiques quelle que soit leur superficie.'),
          b('Any farm that already reduced water intake by ten percent last spring.', 'Toute exploitation ayant réduit ses prélèvements de dix pour cent au printemps.'),
        ],
        {
          timer: 45,
          explain: b('Three cumulative conditions for the exemption: market-garden ("maraîchères"), under 5 hectares ("moins de cinq hectares"), AND recognized organic certification ("certification biologique reconnue").', 'La dérogation exige cumulativement le maraîchage, moins de cinq hectares et une certification biologique reconnue.'),
        },
      ),
      dict(
        'Le candidat conserve la faculté d’introduire un recours dans les soixante jours.',
        {
          voice: 'm',
          hint: b('Watch "faculté d’introduire" and spell out "soixante jours".', 'Attention à « faculté d’introduire » et à « soixante jours ».'),
        },
      ),
      gap(
        P.completeText,
        'Cette aide est ___ à une baisse certifiée des prélèvements, ___ d’une dérogation accordée ___ d’exploitations de moins de cinq hectares.',
        [['subordonnée'], ['exception faite'], ['au profit']],
        {
          choices: [
            ['subordonnée', 'imputable', 'réputée'],
            ['exception faite', 'nonobstant', 'faute'],
            ['au profit', 'à défaut', 'en dépit'],
          ],
          explain: b('Subordonnée à (feminine agreement with "cette aide"), exception faite de (except for), au profit de (for the benefit of).', 'Accord féminin « subordonnée », suivi de « exception faite de » et « au profit d’ ».'),
        },
      ),
      ord(
        P.order,
        'Les pièces comptables demeurent archivées dix ans à des fins fiscales.',
        {
          tr: b('Accounting documents remain archived for ten years for tax purposes.', 'Les pièces comptables demeurent archivées dix ans à des fins fiscales.'),
          extra: ['jamais'],
          explain: b('Les pièces comptables + demeurent archivées + dix ans + à des fins fiscales.', 'Accord féminin pluriel « archivées » avec « Les pièces comptables ».'),
        },
      ),
      conj(
        'exclure',
        b('Present tense (excluding cases in statutory drafting)', 'Présent (exclure un cas dans un règlement)'),
        [
          ['j’', 'exclus'],
          ['tu', 'exclus'],
          ['il / elle', 'exclut'],
          ['nous', 'excluons'],
          ['vous', 'excluez'],
          ['ils / elles', 'excluent'],
        ],
        {
          given: [0, 3],
          explain: b('Careful: "il exclut" ends in -ut (unlike conclure -> il conclut too, no circumflex!). Past participle: exclu(e).', 'Attention : j’exclus, il exclut (sans accent circonflexe), nous excluons, ils excluent.'),
        },
      ),
      doc(
        DOC_EXAM_CAPSTONE_DECRET,
        b('Capstone synthesis: Which statement accurately captures ALL THREE rules on provisional licensing, remedial training, and appeals?', 'Synthèse : quelle proposition restitue fidèlement l’ensemble des règles sur l’autorisation provisoire, la mise à niveau et le recours ?'),
        [
          b('Provisional authorization applies upon complete filing unless major practical gaps exist; any required upgrade lasts at most 12 months, and an adverse decision can be appealed within 60 days before potential court review.', 'L’autorisation provisoire s’obtient dès dossier complet sauf lacune pratique substantielle ; la mise à niveau plafonne à 12 mois et un refus peut être contesté sous 60 jours avant un éventuel recours juridictionnel.'),
          b('Every foreign-trained professional must complete a mandatory 12-month supervised internship before submitting any file or appealing.', 'Tout professionnel formé à l’étranger doit obligatoirement accomplir un stage de douze mois avant de déposer un dossier.'),
          b('Filing an administrative appeal within 60 days forfeits the right to bring the matter before an administrative court later.', 'Déposer un recours administratif sous soixante jours prive le candidat du droit de saisir ensuite la justice administrative.'),
          b('Incomplete files automatically receive provisional authorization for sixty days while practical gaps are fixed.', 'Un dossier incomplet ouvre droit automatiquement à une autorisation provisoire de soixante jours.'),
        ],
        {
          timer: 65,
          explain: b('Check all three locks: 1) complete file + NO substantial practical gap ("sous réserve que… aucune lacune substantielle"), 2) upgrade capped at 12 months ("ne peut excéder douze mois"), 3) 60-day administrative appeal WITHOUT losing subsequent court access ("sans préjudice de son droit de saisir ultérieurement la juridiction").', 'Les trois verrous sont exacts : dossier complet sans lacune pratique substantielle, stage plafonné à 12 mois, et recours administratif sous 60 jours sans perte du recours juridictionnel ultérieur.'),
        },
      ),
    ],
    [
      b('On dense legal texts, verify every cumulative condition (e.g., farm type + size cap + organic certification).', 'Dans un texte réglementaire, vérifiez chaque condition cumulative (type + superficie + label).'),
      b('« À moins que… ne » and « sans préjudice de » reverse or protect secondary rights that distractors often erase.', '« À moins que… ne » et « sans préjudice de » protègent des droits secondaires que les pièges effacent.'),
      b('In academic abstracts, watch alternative explanatory factors (« ayant pu amplifier… ») blocking single-cause claims.', 'Dans les résumés scientifiques, repérez les facteurs concurrents (« ayant pu amplifier… ») qui réfutent une cause unique.'),
    ],
    [
      ['impartir / délai imparti', b('allotted / prescribed deadline', 'délai officiellement fixé par la loi ou l’avis')],
      ['imputer à', b('to attribute / ascribe (cause) to', 'attribuer la responsabilité ou la cause à')],
      ['une dérogation', b('an exemption / waiver from a rule', 'autorisation exceptionnelle de déroger à la règle')],
      ['une lacune substantielle', b('a major / material gap (in training)', 'manque important dans un parcours ou dossier')],
      ['un recours contentieux', b('a judicial / court appeal', 'action portée devant une juridiction administrative')],
    ],
  ),
];

export default lessons;
