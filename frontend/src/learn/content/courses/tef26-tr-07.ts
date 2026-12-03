import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Targeted B2-C1 clinic for TEF Études and the optional Lexique et Structure paper (40 questions in 30 minutes). Train at 45-second exam speed across high-yield collocations, deceptive paronyms, direct vs prepositional verb government (pallier quelque chose, se rappeler quelque chose, remédier à), relative pronouns (dont vs auquel), formal syntax inversions (à peine… que, encore faut-il), campus reading documents, and structured academic essay writing.',
    'Clinique diagnostique B2-C1 dédiée au TEF Études et à l’épreuve optionnelle de Lexique et structure (40 questions en 30 minutes). Entraînez-vous au rythme de 45 secondes par question sur les collocations clés, paronymes piégeux, régimes verbaux (pallier un manque, se rappeler un détail, remédier à), pronoms relatifs (dont / auquel), inversions syntaxiques, documents universitaires et rédaction académique structurée.',
  ),
  outcomes: [
    b('Solve all four Lexique et Structure question types (synonym in context, cloze, grammar selection, syntax rewrite) inside 45 seconds per item', 'Résoudre les quatre formats de Lexique et structure en moins de 45 secondes par question'),
    b('Eliminate high-frequency university grammar traps: pallier (no à), se rappeler (no de), après que + indicative, and dont vs auquel', 'Éliminer les pièges grammaticaux récurrents (pallier + COD, se rappeler + COD, après que + indicatif, dont / auquel)'),
    b('Read dense university charters, scholarship calls, and campus policies accurately under TEF Études timing', 'Lire rapidement règlements universitaires, appels à bourses et circulaires de campus'),
    b('Transfer lexical precision into a coherent 205-260 word academic opinion essay on university policy', 'Transférer cette rigueur lexicale dans une lettre argumentative universitaire de 205 à 260 mots'),
  ],
};

const DOC_CHARTE_IA_CAMPUS: Doc = {
  look: 'notice',
  title: b('Université de Sherbrooke - Charte d’intégrité des travaux écrits', 'Université de Sherbrooke - Charte d’intégrité des travaux écrits'),
  text: 'RÈGLEMENT SUR L’USAGE DES OUTILS D’AIDE À LA RÉDACTION\n• Sauf mention écrite contraire figurant au plan de cours, tout recours à un générateur de texte automatique pour rédiger une synthèse évaluée est proscrit.\n• L’étudiant demeure pleinement responsable de la véracité des sources citées et doit pouvoir soutenir oralement son raisonnement lors d’un entretien de vérification.\n• La correction orthographique simple reste autorisée pourvu qu’aucune reformulation de fond ne soit générée.',
};

const DOC_BOURSE_MOBILITE: Doc = {
  look: 'ad',
  title: b('Appel à candidatures : Bourse d’excellence Francophonie 2026', 'Appel à candidatures : Bourse d’excellence Francophonie 2026'),
  text: 'PROGRAMME DE MOBILITÉ UNIVERSITAIRE (2e CYCLE)\nAllocation forfaitaire de 4 500 € couvrant un semestre d’études ou de recherche dans un établissement partenaire.\n• Critères cumulatifs : moyenne générale minimale de 14/20, attestation B2-C1 en français et lettre d’accueil signée par un directeur de mémoire.\n• Dépôt dématérialisé impératif avant le 15 mars à 17 h ; tout dossier incomplet sera déclaré irrecevable sans relance préalable.',
};

const DOC_NEWSLETTER_ECHANGE: Doc = {
  look: 'page',
  title: b('Info Campus : Réforme des équivalences de crédits ECTS', 'Info Campus : Réforme des équivalences de crédits ECTS'),
  text: 'À L’ATTENTION DES ÉTUDIANTS EN SEMESTRE D’ÉCHANGE\nAfin de pallier les écarts de notation observés entre facultés européennes et nord-américaines, la commission pédagogique a adopté une grille de conversion transparente. Encore faut-il que chaque inscrit fasse valider son contrat d’études avant le départ, faute de quoi aucun crédit obtenu à l’étranger ne pourra être pris en compte lors de la délibération annuelle.',
};

const DOC_DEBAT_STAGE_LICENCE: Doc = {
  look: 'article',
  title: b('Débat universitaire : Stage obligatoire en licence ?', 'Débat universitaire : Stage obligatoire en licence ?'),
  text: 'Tribune étudiante : « Les universités devraient rendre obligatoire un stage en entreprise d’un semestre pour valider toute licence, quelle que soit la discipline. »\nRédigez une lettre argumentée au journal universitaire (205 à 260 mots) prenant position avec rigueur lexicale.',
};

const DOC_EXAM_MOBILITE_DIPLOMES: Doc = {
  look: 'article',
  title: b('Presse académique : Reconnaissance mutuelle des diplômes', 'Presse académique : Reconnaissance mutuelle des diplômes'),
  text: 'Si les accords bilatéraux signés cette décennie ont incontestablement facilité la mobilité étudiante, l’harmonisation des maquettes reste inachevée. À peine les universités ont-elles prorogé le dispositif commun d’accréditation que plusieurs ordres professionnels soulignent la persistance de prérequis locaux. Dresser un bilan objectif suppose donc de distinguer l’accès académique au campus du droit effectif d’exercer une profession réglementée.',
};

const C = 'tef26-tr-07';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-tr-07-l1-lexique-structure-40q-clinic', 'tef26-tr-07-l1-clinique-lexique-structure-40q'],
    b('The 40-Q / 30-Min Diagnostic & Core Collocations', 'Diagnostic 40 Q / 30 min et collocations clés'),
    b('Master the pace of the 30-minute Lexique et Structure test and lock in essential university verb-noun collocations.', 'Maîtriser le rythme des 30 minutes en Lexique et structure et fixer les collocations universitaires incontournables.'),
    [
      b('Budget 45 seconds per item across the 40 questions of Lexique et Structure without leaving blanks', 'Gérer le rythme de 45 secondes par question sur les 40 items de Lexique et structure sans laisser de vide'),
      b('Master high-frequency formal collocations (dresser un bilan, pallier une lacune, prendre acte de, relever un défi)', 'Maîtriser les collocations soutenues (dresser un bilan, pallier une lacune, prendre acte de, relever un défi)'),
      b('Extract exact prohibitions and exceptions from a university writing-integrity charter', 'Repérer interdictions et tolérances exactes dans une charte universitaire d’intégrité'),
    ],
    12,
    [
      exam(
        b('TEF Études & Lexique/Structure: 40 Questions in 30 Minutes', 'TEF Études et Lexique/structure : 40 questions en 30 minutes'),
        b(
          'Required by several Francophone universities for **TEF Études** (alongside CE, CO, and EE), the **Lexique et structure** paper packs **40 MCQs into just 30 minutes** (**45 seconds per item**, **0 negative penalty**). Items escalate from **A2-B1 vocabulary** to **C1-C2 collocations, paronyms, prepositional government, and formal syntax rewrites**.',
          'Demandée par plusieurs universités pour le **TEF Études**, l’épreuve de **Lexique et structure** enchaîne **40 QCM en seulement 30 minutes** (**45 secondes par question**, **zéro pénalité**). La difficulté monte du vocabulaire courant aux **collocations C1-C2, paronymes, prépositions verbales et réécritures syntaxiques**.',
        ),
      ),
      card(
        b('The Four Question Families in Lexique et Structure', 'Les quatre familles de questions de l’épreuve'),
        b(
          'Know each task immediately so you never waste 10 seconds decoding the prompt:',
          'Identifiez chaque format au premier coup d’œil pour gagner de précieuses secondes :',
        ),
        {
          table: {
            head: [b('Sub-part', 'Sous-partie'), b('What It Tests', 'Compétence testée')],
            rows: [
              ['1. Lexique en contexte', b('Replace an underlined word with its exact contextual synonym', 'Trouver le synonyme exact d’un mot dans sa phrase')],
              ['2. Phrases à compléter', b('Pick the single collocation, preposition, or mood form that fits', 'Choisir la collocation, préposition ou conjugaison exacte')],
              ['3. Texte lacunaire', b('Maintain cohesion, tense, and register across a short paragraph', 'Assurer cohérence, temps et registre dans un paragraphe continu')],
              ['4. Syntaxe & reformulation', b('Identify grammatical correctness, inversion, or logical equivalent', 'Repérer la phrase correcte, l’inversion ou la reformulation juste')],
            ],
          },
        },
      ),
      flash(
        b('High-yield formal collocations (Lexique)', 'Collocations formelles incontournables'),
        [
          ['pallier une lacune', b('to make up for / remedy a gap (NO à!)', 'combler un manque (sans préposition « à »)')],
          ['dresser un bilan', b('to draw up an assessment / review', 'établir un constat chiffré et synthétique')],
          ['prendre acte de', b('to formally acknowledge / take note of', 'reconnaître officiellement une décision ou situation')],
          ['porter atteinte à', b('to undermine / harm (rights, integrity)', 'nuire gravement à un principe, droit ou bien')],
          ['faire preuve de rigueur', b('to show rigor / thoroughness', 'manifester de la rigueur et du sérieux')],
          ['relever un défi', b('to rise to / meet a challenge', 'affronter et surmonter une difficulté majeure')],
        ],
      ),
      doc(
        DOC_CHARTE_IA_CAMPUS,
        b('Under this Sherbrooke University charter, what use of software tools IS still allowed for graded papers?', 'Selon cette charte universitaire, quel usage d’outil numérique reste autorisé pour un travail noté ?'),
        [
          b('Basic spell-checking, provided no substantive content or rewording is generated.', 'La correction orthographique simple, à condition qu’aucune reformulation de fond ne soit générée.'),
          b('Generating a complete draft synthesis if the student mentions it in the bibliography.', 'La génération complète d’une synthèse si l’étudiant le mentionne en note.'),
          b('Using automated text generation whenever the course syllabus does not forbid it.', 'Le recours automatique à un générateur dès que le plan de cours reste silencieux.'),
          b('Submitting unverified computer-generated references without oral verification.', 'La remise de sources générées sans pouvoir les défendre à l’oral.'),
        ],
        {
          timer: 40,
          explain: b('Rule 1 forbids automated generators unless written syllabus permission is given; Rule 3 explicitly allows basic spell-checking without content rewording.', 'La règle 3 précise que seule la correction orthographique simple sans reformulation de fond demeure permise.'),
        },
      ),
      mc(
        P.word,
        ['porté atteinte', 'pris acte', 'dressé un bilan', 'relevé un défi'],
        {
          fr: 'Le plagiat répété a gravement ___ à la crédibilité scientifique de ce laboratoire universitaire.',
          timer: 35,
          explain: b('« Porter atteinte à » (harm/undermine) takes preposition « à » and fits credibility damage; « pris acte » takes « de ».', '« Porter atteinte à la crédibilité » (nuire gravement) est la seule collocation exacte ici.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('Combler efficacement', 'Combler efficacement'),
          b('Aggraver volontairement', 'Aggraver volontairement'),
          b('Ignorer prudemment', 'Ignorer prudemment'),
          b('Prolonger indéfiniment', 'Prolonger indéfiniment'),
        ],
        {
          fr: 'Dans « Ce tutorat intensif vise à pallier les difficultés méthodologiques des primo-entrants », quel synonyme remplace exactement « pallier » ?',
          timer: 35,
          explain: b('« Pallier » means to compensate for / remedy (« combler »), NEVER to ignore or worsen.', '« Pallier » signifie compenser ou combler un manque, jamais ignorer ni prolonger.'),
        },
      ),
      pairs(
        P.match,
        [
          ['dresser', b('un bilan exhaustif de la réforme', 'un bilan exhaustif de la réforme')],
          ['prendre acte', b('de la démission du doyen', 'de la démission du doyen')],
          ['faire preuve', b('d’une grande rigueur méthodologique', 'd’une grande rigueur méthodologique')],
          ['porter atteinte', b('à la confidentialité des données', 'à la confidentialité des données')],
          ['pallier', b('une carence en équipements numériques', 'une carence en équipements numériques')],
        ],
        true,
      ),
      gap(
        P.completeText,
        'Avant de réformer le cursus, la faculté a ___ un bilan complet des abandons en première année. Elle entend ainsi ___ les lacunes initiales et permettre aux étudiants de ___ ce défi académique.',
        [['dressé'], ['pallier'], ['relever']],
        {
          choices: [
            ['dressé', 'porté', 'pris'],
            ['pallier', 'nuire', 'atteindre'],
            ['relever', 'dresser', 'subir'],
          ],
          explain: b('« Dresser un bilan », « pallier les lacunes » (direct object, no à!), and « relever ce défi ».', 'Collocations exactes : « dresser un bilan », « pallier les lacunes » (COD direct) et « relever ce défi ».'),
        },
      ),
      ord(
        P.order,
        'Ce dispositif vise à pallier les écarts dont souffrent les étudiants internationaux.',
        {
          tr: b('This program aims to make up for the gaps from which international students suffer.', 'Ce dispositif vise à pallier les écarts dont souffrent les étudiants internationaux.'),
          extra: ['auxquels'],
          explain: b('Direct object « pallier les écarts » + « dont souffrent… » (because we say « souffrir de »!).', '« Pallier les écarts » (COD direct) suivi de « dont » (souffrir de ces écarts).'),
        },
      ),
      say(
        'Avant d’adopter cette réforme universitaire, il convient de dresser un bilan rigoureux afin de pallier toute lacune.',
        b('Before adopting this university reform, it is appropriate to draw up a rigorous assessment in order to address any gap.', 'Avant d’adopter cette réforme universitaire, il convient de dresser un bilan rigoureux afin de pallier toute lacune.'),
        { tip: b('Keep « pallier toute lacune » completely direct with zero pause or extra preposition.', 'Enchaînez directement « pallier toute lacune » sans jamais ajouter « à ». ') },
      ),
    ],
    [
      b('Budget ~45 seconds per question on Lexique et Structure (40 Q / 30 min) and never leave a blank.', 'Gardez un rythme de ~45 secondes par item sur les 40 questions et ne laissez aucun vide.'),
      b('Lock core verb-noun pairs: dresser un bilan, prendre acte de, porter atteinte à, faire preuve de.', 'Mémorisez les collocations exactes et leurs prépositions précises.'),
      b('Remember « pallier » takes a direct object (« pallier un manque »), never « à ».', '« Pallier » est toujours transitif direct (« pallier un manque »), jamais « pallier à ».'),
    ],
    [
      ['pallier quelque chose', b('to remedy / make up for something (direct object)', 'compenser un manque sans préposition « à »')],
      ['dresser un bilan', b('to draw up a comprehensive review', 'établir une synthèse évaluative')],
      ['prendre acte de', b('to formally acknowledge / take note of', 'enregistrer officiellement un fait ou choix')],
      ['porter atteinte à', b('to harm / infringe upon', 'nuire à un droit, une règle ou une réputation')],
      ['proscrit', b('strictly prohibited', 'interdit formellement par un règlement')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-tr-07-l2-paronyms-prepositions-pronouns', 'tef26-tr-07-l2-paronymes-prepositions-et-pronoms'],
    b('Paronyms, Prepositional Traps & Relative Pronouns', 'Paronymes, prépositions verbales et pronoms relatifs'),
    b('Eliminate the top grammar traps in Lexique et Structure: direct vs prepositional verbs, dont vs auquel, and academic paronyms.', 'Éliminer les principaux pièges grammaticaux : régimes verbaux, dont vs auquel et paronymes académiques.'),
    [
      b('Distinguish éminent/imminent, proroger/prolonger, and perpétuer/perpétrer accurately under 40-second timing', 'Distinguer éminent/imminent, proroger/prolonger et perpétuer/perpétrer en moins de 40 secondes'),
      b('Select the exact direct/prepositional verb construction (pallier vs remédier à, se rappeler vs se souvenir de)', 'Choisir entre construction directe et prépositionnelle (pallier / remédier à, se rappeler / se souvenir de)'),
      b('Master relative pronouns (dont, auquel, ce dont, ce à quoi, parmi lesquels) in dense academic clauses', 'Maîtriser les pronoms relatifs complexes (dont, auquel, ce dont, ce à quoi, parmi lesquels)'),
    ],
    12,
    [
      trap(
        b('The Four Classic Structure Killers on TEF Études', 'Les quatre pièges grammaticaux les plus fréquents'),
        b(
          'Even advanced B2 speakers miss these four items when rushing:\n1. **pallier quelque chose** (NOT *pallier à*) vs **remédier à quelque chose**.\n2. **se rappeler quelque chose** (NOT *se rappeler de*!) vs **se souvenir de quelque chose** (hence *ce dont je me souviens* vs *ce que je me rappelle*).\n3. **dont** already contains **de** : never write *dont j’en ai parlé* or *le livre dont son auteur*!\n4. **proroger** (extend an official legal deadline/mandate) vs **prolonger** (extend physical length or duration).',
          'Même à un bon niveau B2, ces quatre points coûtent cher sous chrono :\n1. **pallier quelque chose** (jamais *pallier à*) contre **remédier à quelque chose**.\n2. **se rappeler quelque chose** (jamais *de* !) contre **se souvenir de quelque chose** (*ce que je me rappelle* / *ce dont je me souviens*).\n3. **dont** contient déjà **de** : bannissez toute redondance.\n4. **proroger** (reporter un délai officiel/mandat) contre **prolonger** (allonger dans l’espace ou le temps).',
        ),
      ),
      tip(
        b('The 10-Second Pronoun & Preposition Check', 'Le test en 10 secondes pour dont et auquel'),
        b(
          'Rebuild the verb inside the relative clause with the noun at the end:\n• *avoir besoin **de** ce document* -> **le document dont j’ai besoin**.\n• *participer **à** ce colloque* -> **le colloque auquel je participe**.\n• *ce **à quoi** je fais allusion* (allusion **à**) vs *ce **dont** il s’agit* (s’agir **de**).',
          'Reconstruisez le verbe avec sa préposition en fin de phrase :\n• *avoir besoin **de** ce document* -> **le document dont j’ai besoin**.\n• *participer **à** ce colloque* -> **le colloque auquel je participe**.\n• *ce **à quoi** je fais allusion* (faire allusion **à**) contre *ce **dont** il s’agit* (il s’agit **de**).',
        ),
      ),
      flash(
        b('Academic paronyms & pronoun pairs', 'Paronymes académiques et pronoms clés'),
        [
          ['éminent / imminent', b('distinguished, prominent / about to happen soon', 'remarquable par son rang / très proche dans le temps')],
          ['proroger / prolonger', b('extend an official deadline/term / lengthen duration/space', 'reporter une échéance légale / étendre une durée')],
          ['perpétuer / perpétrer', b('keep a tradition alive / commit a crime', 'maintenir durablement / commettre un délit ou crime')],
          ['ce dont (+ verbe avec de)', b('what / that of which (verb taking de)', 'remplace « ce de quoi » pour parler, avoir besoin, se souvenir')],
          ['ce à quoi (+ verbe avec à)', b('what / that to which (verb taking à)', 'remplace une proposition après penser à, aspirer à, veiller à')],
          ['en dépit de', b('in spite of / despite (+ noun)', 'malgré (registre soutenu suivi d’un groupe nominal)')],
        ],
      ),
      doc(
        DOC_BOURSE_MOBILITE,
        b('Under this Francophonie mobility fellowship notice, what happens if an applicant submits an incomplete file at 4:00 p.m. on March 14?', 'Selon cet appel à bourses, qu’advient-il d’un dossier incomplet déposé le 14 mars à 16 h ?'),
        [
          b('It is automatically ruled inadmissible with no prior reminder to complete it.', 'Il est automatiquement déclaré irrecevable sans aucune relance préalable.'),
          b('The committee grants an automatic extension until the end of March.', 'La commission accorde un report automatique jusqu’à fin mars.'),
          b('The applicant may submit the host supervisor’s letter after the deadline.', 'Le candidat peut envoyer la lettre du directeur de mémoire après la clôture.'),
          b('Only students below 14/20 receive an invitation to fix their file.', 'Seuls les candidats sous 14/20 reçoivent une relance de dossier.'),
        ],
        {
          timer: 40,
          explain: b('Cumulative criteria + final sentence: « tout dossier incomplet sera déclaré irrecevable sans relance préalable ».', 'Même déposé avant le 15 mars à 17 h, un dossier incomplet reste « irrecevable sans relance préalable ».'),
        },
      ),
      mc(
        P.word,
        ['proroger', 'prolonger', 'perpétrer', 'abroger'],
        {
          fr: 'En raison d’une panne du portail universitaire, le rectorat a décidé de ___ de quarante-huit heures le délai légal de dépôt des mémoires.',
          timer: 35,
          explain: b('Extending an official administrative or legal deadline takes « proroger un délai ».', 'On emploie « proroger » pour reporter une échéance administrative ou un mandat officiel.'),
        },
      ),
      mc(
        P.form,
        ['ce à quoi', 'ce dont', 'ce que', 'lequel'],
        {
          fr: 'Obtenir une publication dans une revue internationale est exactement ___ aspirent la plupart des doctorants.',
          timer: 35,
          explain: b('Verb is « aspirer à quelque chose », so the neuter relative pronoun is « ce à quoi ».', 'On aspire **à** quelque chose : d’où le pronom neutre « ce à quoi ».'),
        },
      ),
      sort(
        b('Classify each sentence: Standard TEF Structure vs Prepositional / Pronoun Error.', 'Classez : Syntaxe TEF conforme ou Faute de préposition / pronom.'),
        [b('Standard TEF structure', 'Syntaxe conforme'), b('Preposition / pronoun error', 'Faute de préposition / pronom')],
        [
          ['Ce programme cherche à pallier les inégalités d’accès aux ressources documentaires.', 0],
          ['Ce programme cherche à pallier aux inégalités d’accès aux ressources documentaires.', 1],
          ['Je me rappelle parfaitement les consignes énoncées lors de la rentrée.', 0],
          ['Je me rappelle parfaitement des consignes énoncées lors de la rentrée.', 1],
          ['Voici la bourse d’études à laquelle cet étudiant a postulé cet hiver.', 0],
          ['Le colloque dont j’y ai assisté portait sur l’architecture urbaine.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Cet ___ juriste a souligné l’urgence de ___ au manque d’encadrement, rappelant aux candidats ___ la commission attendait exactement d’eux.',
        [['éminent'], ['remédier'], ['ce que']],
        {
          choices: [
            ['éminent', 'imminent', 'irrecevable'],
            ['remédier', 'pallier', 'perpétuer'],
            ['ce que', 'ce dont', 'ce à quoi'],
          ],
          explain: b('« Éminent juriste » (distinguished); « remédier au manque » (takes à, unlike pallier!); « attendre quelque chose de quelqu’un » -> « ce que ».', '« Éminent juriste », « remédier à » (préposition à obligatoire ici) et « ce que la commission attendait ».'),
        },
      ),
      ord(
        P.order,
        'La méthode dont dépend la fiabilité de cette enquête exige beaucoup de rigueur.',
        {
          tr: b('The method on which the reliability of this survey depends requires great rigor.', 'La méthode dont dépend la fiabilité de cette enquête exige beaucoup de rigueur.'),
          extra: ['auquel'],
          explain: b('« Dépendre de » -> relative pronoun « dont » with stylistic subject-verb inversion « dont dépend la fiabilité ».', '« Dépendre de » appelle « dont », suivi de l’inversion élégante « dont dépend la fiabilité ».'),
        },
      ),
      conj(
        'valoir',
        b('Present tense (important academic verb: being worth / applying)', 'Présent (valoir : attention au -x aux 1re et 2e personnes !)'),
        [
          ['je', 'vaux'],
          ['tu', 'vaux'],
          ['il / elle', 'vaut'],
          ['nous', 'valons'],
          ['vous', 'valez'],
          ['ils / elles', 'valent'],
        ],
        {
          given: [0, 3],
          explain: b('Singular ends in -x, -x, -t (je vaux, tu vaux, il vaut); plural reverts to val- (nous valons, ils valent).', 'Singulier en -x, -x, -t (je vaux, il vaut) et pluriel régulier en val- (nous valons, ils valent).'),
        },
      ),
    ],
    [
      b('Contrast verbs carefully: pallier + COD vs remédier à; se rappeler + COD vs se souvenir de.', 'Opérez toujours la distinction : pallier + COD / remédier à ; se rappeler + COD / se souvenir de.'),
      b('Use the verb’s preposition to select dont (de) vs auquel / ce à quoi (à).', 'Retrouvez la préposition du verbe pour choisir entre dont (de) et auquel / ce à quoi (à).'),
      b('Distinguish academic paronyms immediately: éminent vs imminent, proroger (deadline) vs prolonger (duration).', 'Maîtrisez les paronymes universitaires : éminent/imminent et proroger/prolonger.'),
    ],
    [
      ['irrecevable', b('inadmissible / rejected on formal grounds', 'rejeté d’office pour non-conformité aux critères')],
      ['proroger un délai', b('to extend an official legal deadline', 'reporter officiellement une date limite réglementaire')],
      ['un chercheur éminent', b('a distinguished / eminent scholar', 'spécialiste reconnu et respecté dans sa discipline')],
      ['remédier à une carence', b('to remedy a shortage / deficiency', 'apporter un remède à un manque (avec préposition à)')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-tr-07-l3-syntax-inversion-campus-reading', 'tef26-tr-07-l3-inversion-syntaxique-et-lecture-campus'],
    b('Syntax Inversion, Mood Triggers & Campus Reading', 'Inversions syntaxiques, modes verbaux et lecture académique'),
    b('Decode formal syntax inversions, subjunctive vs indicative triggers, and university administrative briefings.', 'Maîtriser inversions formelles, subjonctif contre indicatif et documents administratifs universitaires.'),
    [
      b('Apply formal TEF inversions accurately: à peine… que, encore faut-il, aussi convient-il de', 'Manier les inversions formelles du TEF : à peine… que, encore faut-il, aussi convient-il de'),
      b('Avoid the classic mood trap: avant que (+ subjunctive) vs après que (+ indicative!)', 'Éviter le piège classique des modes : avant que (+ subjonctif) contre après que (+ indicatif !)'),
      b('Extract exact prerequisites from campus exchange newsletters and registrar audio updates', 'Extraire prérequis exacts et délais dans une circulaire d’échange et une annonce de scolarité'),
    ],
    13,
    [
      card(
        b('High-Scoring Syntax Inversions & Mood Rules', 'Inversions formelles et concordance des modes'),
        b(
          'TEF Lexique & Structure Section 4 heavily tests formal sentence rewrites:\n• **À peine + inverted auxiliary + que**: *À peine le cours avait-il débuté que…* (Hardly had… when…).\n• **Aussi + inversion** (= *donc / par conséquent*): *Aussi convient-il de vérifier chaque source.*\n• **Encore faut-il que + subjonctif**: *Encore faut-il qu’il obtienne son visa à temps.*\n• **Avant que (+ ne explétif) + subjonctif** vs **Après que + indicatif**: *Après qu’il **a remis** son rapport* (NOT *ait remis* in strict normative TEF grammar!).',
          'La 4e sous-partie de Lexique et structure évalue directement la syntaxe écrite :\n• **À peine + auxiliaire inversé + que** : *À peine la session avait-elle commencé que…*\n• **Aussi + inversion** (= *par conséquent*) : *Aussi convient-il de vérifier chaque référence.*\n• **Encore faut-il que + subjonctif** : *Encore faut-il qu’il reçoive sa validation.*\n• **Avant que + subjonctif** contre **Après que + indicatif** : *Après qu’il **a déposé** son mémoire* (indicatif normatif !).',
        ),
        {
          ex: [
            ['À peine les inscriptions ont-elles ouvert que le séminaire affichait complet.', 'Hardly had registration opened when the seminar was completely full.'],
            ['Après que le jury a délibéré, les notes définitives sont publiées en ligne.', 'After the board has deliberated, final grades are published online.'],
          ],
        },
      ),
      doc(
        DOC_NEWSLETTER_ECHANGE,
        b('According to this campus newsletter on ECTS credit conversion, what is strictly required for credits earned abroad to count toward the annual degree decision?', 'Selon cette circulaire d’échange, quelle condition stricte garantit la prise en compte des crédits obtenus à l’étranger ?'),
        [
          b('Having the learning agreement approved before departure.', 'Faire valider son contrat d’études avant le départ.'),
          b('Completing all exams under European grading curves exclusively.', 'Passer tous les examens exclusivement selon le barème européen.'),
          b('Requesting conversion approval after the annual academic deliberation.', 'Demander la validation de conversion après la délibération annuelle.'),
          b('Enrolling in at least two North American faculties simultaneously.', 'S’inscrire simultanément dans deux facultés nord-américaines.'),
        ],
        {
          timer: 40,
          explain: b('« Encore faut-il que chaque inscrit fasse valider son contrat d’études avant le départ, faute de quoi aucun crédit… ne pourra être pris en compte. »', 'La validation préalable du contrat d’études avant le départ conditionne toute reconnaissance de crédits.'),
        },
      ),
      hear(
        'Attention aux candidats à la bourse : la remise prévue le douze avril à seize heures est reportée au quatorze avril à midi pile en raison d’un jour férié. De plus, votre relevé de notes doit porter le cachet officiel de la scolarité.',
        b('What exact deadline and document requirement did the university registrar announce?', 'Quelle nouvelle date limite et quelle exigence documentaire le secrétariat vient-il d’annoncer ?'),
        [
          b('April 14 at noon sharp, and the transcript must carry the registrar’s official stamp', 'Le 14 avril à midi pile, avec le cachet officiel de la scolarité sur le relevé de notes'),
          b('April 12 at 4:00 p.m., with an informal screenshot of student grades', 'Le 12 avril à 16 h, avec une simple capture d’écran des notes'),
          b('April 14 at 4:00 p.m., without needing any official stamp', 'Le 14 avril à 16 h, sans aucun cachet administratif requis'),
          b('April 12 at noon sharp because of a public holiday in May', 'Le 12 avril à midi pile en raison d’un jour férié en mai'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('Listen for the date override (« reporte la date limite au quatorze avril à midi pile ») plus official stamp requirement (« cachet officiel de votre scolarité »).', 'Repérez le report au 14 avril à midi et l’exigence du cachet officiel de la scolarité.'),
        },
      ),
      mc(
        P.form,
        [
          b('Aussi les étudiants devront-ils déposer leur rapport quarante-huit heures avant la soutenance.', 'Aussi les étudiants devront-ils déposer leur rapport quarante-huit heures avant la soutenance.'),
          b('Aussi les étudiants ils devront déposer leur rapport quarante-huit heures avant la soutenance.', 'Aussi les étudiants ils devront déposer leur rapport quarante-huit heures avant la soutenance.'),
          b('Aussi devront déposer les étudiants leur rapport quarante-huit heures avant la soutenance.', 'Aussi devront déposer les étudiants leur rapport quarante-huit heures avant la soutenance.'),
          b('Aussi est-ce que les étudiants devront déposer leur rapport quarante-huit heures avant.', 'Aussi est-ce que les étudiants devront déposer leur rapport quarante-huit heures avant.'),
        ],
        {
          fr: 'Quelle phrase emploie correctement l’adverbe formel « Aussi » en tête de proposition (= par conséquent) ?',
          timer: 40,
          explain: b('Logical « Aussi » at the head of a clause triggers formal subject-pronoun inversion: « Aussi les étudiants devront-ils… ».', '« Aussi » (= donc) en tête de phrase impose l’inversion : « Aussi les étudiants devront-ils… ».'),
        },
      ),
      mc(
        P.form,
        [
          b('Après que le conseil pédagogique a approuvé le programme, le calendrier définitif est diffusé.', 'Après que le conseil pédagogique a approuvé le programme, le calendrier définitif est diffusé.'),
          b('Après que le conseil pédagogique ait approuvé le programme, le calendrier définitif est diffusé.', 'Après que le conseil pédagogique ait approuvé le programme, le calendrier définitif est diffusé.'),
          b('Avant que le conseil pédagogique a approuvé le programme, le calendrier définitif est diffusé.', 'Avant que le conseil pédagogique a approuvé le programme, le calendrier définitif est diffusé.'),
          b('Bien que le conseil pédagogique a approuvé le programme, le calendrier est resté secret.', 'Bien que le conseil pédagogique a approuvé le programme, le calendrier est resté secret.'),
        ],
        {
          fr: 'Laquelle de ces quatre phrases respecte la norme grammaticale stricte du TEF sur les conjonctions temporelles et concessives ?',
          timer: 40,
          explain: b('Normative French grammar pairs « après que » with the **indicative** (« a approuvé »), whereas « avant que » and « bien que » take the **subjunctive**.', 'Norme TEF stricte : « après que » régit l’indicatif (« a approuvé »), contrairement à « avant que » et « bien que » (subjonctif).'),
        },
      ),
      dict(
        'À peine la plateforme universitaire avait-elle ouvert ses inscriptions que les places étaient déjà pourvues.',
        {
          voice: 'm',
          hint: b('Watch complex inversion « avait-elle ouvert » and plural feminine « pourvues » matching « les places ».', 'Attention à l’inversion « avait-elle ouvert » et à l’accord « pourvues » avec « les places ».'),
        },
      ),
      gap(
        P.completeText,
        '___ le jury se réunisse pour délibérer, chaque candidat doit transmettre son mémoire. ___ faut-il que les annexes ___ conformes aux normes bibliographiques.',
        [['Avant que'], ['Encore'], ['soient']],
        {
          choices: [
            ['Avant que', 'Après que', 'Depuis que'],
            ['Encore', 'Aussi', 'À peine'],
            ['soient', 'sont', 'seront'],
          ],
          explain: b('« Avant que » triggers subjunctive « se réunisse »; « Encore faut-il que » also requires subjunctive « soient ».', '« Avant que » + subjonctif (« se réunisse ») et « Encore faut-il que » + subjonctif (« soient »).'),
        },
      ),
      ord(
        P.order,
        'À peine le rapport a-t-il été publié que la réforme a suscité des débats.',
        {
          tr: b('Hardly had the report been published when the reform sparked debates.', 'À peine le rapport a-t-il été publié que la réforme a suscité des débats.'),
          extra: ['quand'],
          explain: b('« À peine… que » (NEVER « quand »!) with passive inversion « le rapport a-t-il été publié ».', 'Corrélation stricte « À peine… que » (jamais « quand ») avec inversion « le rapport a-t-il été publié ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['avant que + …', b('subjonctif (action non encore accomplie)', 'subjonctif (action antérieure à un fait futur)')],
          ['après que + …', b('indicatif (fait déjà accompli selon la norme)', 'indicatif (fait réalisé selon la norme écrite)')],
          ['encore faut-il que + …', b('subjonctif (condition indispensable)', 'subjonctif exprimant une condition essentielle')],
          ['aussi (+ inversion)', b('donc / par conséquent en début de phrase', 'par conséquent en registre formel')],
          ['faute de (+ nom)', b('en l’absence de / par manque de', 'à défaut de, par manque d’un élément')],
        ],
      ),
      say(
        'Encore faut-il que chaque étudiant fasse valider son contrat pédagogique avant de quitter le campus.',
        b('Even so, each student still needs to have their learning agreement approved before leaving campus.', 'Encore faut-il que chaque étudiant fasse valider son contrat pédagogique avant de quitter le campus.'),
        { tip: b('Hit the subjunctive « fasse » cleanly after « Encore faut-il que ».', 'Détachez nettement le subjonctif « fasse » après « Encore faut-il que ». ') },
      ),
    ],
    [
      b('Invert after initial « À peine… que » and « Aussi » (meaning therefore) in formal academic sentences.', 'Maîtrisez les inversions après « À peine… que » et « Aussi » (= par conséquent) en début de phrase.'),
      b('In strict TEF Structure items, pair « après que » with indicative and « avant que / bien que / encore faut-il que » with subjunctive.', 'Dans les tests de structure, « après que » prend l’indicatif ; « avant que » et « encore faut-il que » exigent le subjonctif.'),
      b('Always check prerequisite clauses like « faute de quoi » in university mobility rules.', 'Repérez les clauses restrictives (« faute de quoi », « sauf mention contraire ») dans les textes universitaires.'),
    ],
    [
      ['faute de quoi', b('failing which / otherwise', 'sinon, en l’absence de cette démarche')],
      ['une soutenance', b('an oral thesis / dissertation defense', 'présentation orale d’un mémoire devant un jury')],
      ['le rectorat', b('university presidency / administration', 'direction générale d’une université ou académie')],
      ['un primo-entrant', b('a first-year / newly enrolled student', 'étudiant entrant pour la première fois à l’université')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-tr-07-l4-academic-writing-workshop', 'tef26-tr-07-l4-atelier-redaction-academique'],
    b('Academic Argumentation & TEF Études Writing', 'Argumentation académique et rédaction TEF Études'),
    b('Apply your lexical and structural precision inside a full 205-260 word academic letter on mandatory university internships.', 'Réinvestir précision lexicale et syntaxe dans une lettre universitaire structurée de 205 à 260 mots sur le stage obligatoire.'),
    [
      b('Build a nuanced three-part thesis on mandatory undergraduate internships without extreme claims', 'Construire une thèse nuancée sur le stage obligatoire en licence sans outrance'),
      b('Replace informal student phrasing and calques with exact French academic register', 'Remplacer tournures familières et calques par un registre universitaire soigné'),
      b('Write a 205-260 word academic letter weaving collocations, inversions, and prepositional accuracy', 'Rédiger une lettre universitaire de 205 à 260 mots intégrant collocations, inversions et régimes verbaux justes'),
    ],
    13,
    [
      tip(
        b('From 40-Q Accuracy to 205-260 Word Academic Authority', 'De la précision des QCM à la maîtrise de l’écrit académique'),
        b(
          'When universities require **TEF Études Expression Écrite** alongside **Lexique et structure**, examiners reward the **exact same habits**: direct object **pallier** (never *pallier à*), clean **concessions** (*Force est de reconnaître*, *Encore faut-il que + subj.*), and **zero Anglophone calques** (never write *faire du sens*, *supporter une idée*, or *appliquer pour une bourse* : write **avoir du sens**, **soutenir une idée**, **postuler à une bourse**!).',
          'Quand l’université demande l’**Expression écrite** en plus de **Lexique et structure**, les correcteurs récompensent exactement les mêmes acquis : **pallier** sans *à*, concessions soignées (**Force est de reconnaître**, **Encore faut-il que**) et **zéro calque de l’anglais** (bannissez *supporter une idée* ou *appliquer pour un stage* : écrivez **soutenir**, **postuler à**).',
        ),
      ),
      doc(
        DOC_DEBAT_STAGE_LICENCE,
        b('Which plan delivers balanced B2-C1 academic nuance on making a one-semester corporate internship mandatory for every bachelor’s degree?', 'Quel plan apporte la nuance académique B2-C1 la plus solide sur le stage obligatoire en licence ?'),
        [
          b('Concede employability benefits, argue that network gaps hurt modest students and basic research fields differ, and propose an optional credit-bearing track with strong career-office support.', 'Reconnaître l’apport pour l’insertion, montrer que l’inégalité de réseau et les disciplines de recherche pure compliquent l’obligation, puis proposer une voie optionnelle valorisée et accompagnée.'),
          b('Claim internships waste everyone’s time and universities should ban corporate partnerships altogether.', 'Affirmer que les stages sont inutiles et que l’université doit bannir tout lien avec les entreprises.'),
          b('Write three identical paragraphs saying young graduates need work experience to earn money.', 'Répéter en trois paragraphes que les jeunes diplômés ont besoin d’expérience pour gagner leur vie.'),
          b('Support mandatory internships for every single student without noting any obstacle or discipline gap.', 'Approuver l’obligation uniforme sans relever aucune limite disciplinaire ni sociale.'),
        ],
        {
          timer: 40,
          explain: b('Balanced academic prose acknowledges employability gains while identifying social-network equity and pure-research differences.', 'Une argumentation solide reconnaît l’insertion professionnelle tout en pointant l’inégalité des réseaux et la spécificité de la recherche.'),
        },
      ),
      sort(
        b('Classify these essay phrases: Academic Register Ready vs Anglophone Calque / Too Casual.', 'Classez : Registre académique exact ou Calque / tournure trop familière.'),
        [b('Academic French register', 'Registre académique exact'), b('Calque / casual error', 'Calque ou faute de registre')],
        [
          ['Postuler à un stage exige souvent de mobiliser un réseau professionnel préalable.', 0],
          ['Appliquer pour un stage devient super dur quand on connaît personne dans le coin.', 1],
          ['Cette réforme vise à pallier le décalage entre théorie académique et pratique.', 0],
          ['Cette réforme fait beaucoup de sens pour supporter les jeunes étudiants.', 1],
          ['Encore faut-il que chaque étudiant bénéficie d’un encadrement pédagogique réel.', 0],
          ['En bref, les facs doivent absolument changer tout ça dès l’année prochaine.', 1],
        ],
      ),
      gap(
        P.completeText,
        '___ est de reconnaître qu’une expérience pratique éclaire souvent le projet professionnel ; ___ faut-il que l’université renforce ses bureaux des stages pour ___ les inégalités initiales.',
        [['Force'], ['encore'], ['pallier']],
        {
          choices: [
            ['Force', 'Aussi', 'Faute'],
            ['encore', 'déjà', 'jamais'],
            ['pallier', 'remédier', 'aboutir'],
          ],
          explain: b('« Force est de reconnaître », « encore faut-il que » (+ subj. « renforce »), and direct transitive « pallier les inégalités ».', '« Force est de reconnaître », « encore faut-il que » et transitif direct « pallier les inégalités ».'),
        },
      ),
      ord(
        P.order,
        'Il conviendrait de proposer ce semestre en entreprise à titre optionnel.',
        {
          tr: b('It would be advisable to offer this corporate semester on an optional basis.', 'Il conviendrait de proposer ce semestre en entreprise à titre optionnel.'),
          extra: ['faut'],
          explain: b('Polite C1 recommendation opener « Il conviendrait de » + infinitive + « à titre optionnel ».', 'Proposition nuancée au conditionnel : « Il conviendrait de… à titre optionnel ».'),
        },
      ),
      conj(
        'acquérir',
        b('Present tense (acquiring academic or practical skills: watch stem changes!)', 'Présent (acquérir des compétences : attention au radical !)'),
        [
          ['j’', 'acquiers'],
          ['tu', 'acquiers'],
          ['il / elle', 'acquiert'],
          ['nous', 'acquérons'],
          ['vous', 'acquérez'],
          ['ils / elles', 'acquièrent'],
        ],
        {
          given: [0, 3],
          explain: b('Stem acquier- in singular & 3rd plural (il acquiert, ils acquièrent); acquér- in nous acquérons / vous acquérez.', 'Alternance acquier- / acquér- : il acquiert, nous acquérons, ils acquièrent.'),
        },
      ),
      pairs(
        P.match,
        [
          ['appliquer pour un poste', 'postuler à une offre de stage'],
          ['supporter une réforme', 'soutenir une orientation pédagogique'],
          ['ça fait du sens', 'cette démarche paraît pertinente'],
          ['résoudre un gros problème', 'pallier une difficulté structurelle'],
        ],
        true,
      ),
      write(
        b('TEF Études Academic Letter: Mandatory Internships (205-260 words)', 'Lettre académique TEF Études : le stage obligatoire (205-260 mots)'),
        b('Write a structured 205-260 word letter to the university newspaper reacting to this debate (« Les universités devraient rendre obligatoire un stage en entreprise d’un semestre pour valider toute licence »). Include one collocation (pallier / dresser), one formal inversion (Encore faut-il / Force est), zero Anglophone calques, and a concrete balanced proposal.', 'Rédigez une lettre universitaire de 205 à 260 mots en réaction au débat sur le stage obligatoire en licence. Intégrez au moins une collocation précise, une tournure formelle (Encore faut-il / Force est), zéro calque de l’anglais et une proposition finale équilibrée.'),
        205,
        260,
        [
          b('Concedes employability value while showing social-network and basic-research risks', 'Reconnaît l’intérêt professionnel tout en montrant les limites sociales et disciplinaires'),
          b('Correct verb government (pallier + COD, postuler à, soutenir) with zero calques', 'Régimes verbaux justes (pallier sans à) et zéro anglicisme'),
          b('At least one formal structure (Force est de, Encore faut-il que, il conviendrait de)', 'Emploi maîtrisé de structures soutenues (Force est de, Encore faut-il que)'),
          b('205-260 word count and formal academic letter closing', 'Longueur vérifiée de 205 à 260 mots et formule finale polie'),
        ],
        'Madame, Monsieur,\n\nLa proposition d’imposer un stage d’un semestre à tous les étudiants de licence suscite de vifs débats sur nos campus. Si l’objectif de faciliter l’insertion professionnelle mérite d’être salué, une obligation uniforme risque toutefois de pénaliser les filières fondamentales et d’aggraver les inégalités d’accès aux postes qualifiés.\n\nForce est de reconnaître qu’une immersion en milieu professionnel aide de nombreux jeunes diplômés à relier leurs savoirs théoriques aux réalités économiques. Encore faut-il que chaque étudiant puisse trouver un accueil formateur correspondant véritablement à son projet universitaire.\n\nOr, à cette exigence pratique s’ajoute un risque réel de saturation dans plusieurs secteurs déjà encombrés. Faute de réseau personnel ou familial, les candidats issus de milieux modestes peinent souvent à décrocher un stage pertinent, ce qui retarderait injustement l’obtention de leur diplôme universitaire.\n\nPar ailleurs, les disciplines de recherche pure, telles que les mathématiques ou l’histoire ancienne, préparent d’abord à l’analyse critique avant toute application commerciale immédiate. Imposer partout le même moule affaiblirait la richesse scientifique des universités publiques.\n\nDès lors, plutôt que d’édicter une règle rigide et uniforme, il conviendrait de proposer ce semestre en entreprise à titre optionnel mais valorisé par des crédits académiques, tout en renforçant l’accompagnement des bureaux universitaires des stages pour pallier efficacement les inégalités d’accès initiales.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nCamille Deschamps',
        {
          phrases: [
            'Force est de reconnaître qu’une',
            'Encore faut-il que chaque étudiant',
            'Or, à cette exigence pratique s’ajoute',
            'pour pallier efficacement les inégalités',
            'Veuillez agréer, Madame, Monsieur,',
          ],
          modelNote: b('Balanced university-press tone: exact collocations, zero calques, « Encore faut-il que + subj. », direct transitive « pallier », and a nuanced credit-bearing optional proposal.', 'Ton universitaire sobre : zéro anglicisme, « Encore faut-il que + subjonctif », transitif direct « pallier » et solution concrète de crédits optionnels.'),
        },
      ),
      dict(
        'Imposer partout le même moule affaiblirait la richesse scientifique des universités publiques.',
        {
          voice: 'f2',
          hint: b('Watch conditional « affaiblirait » and plural « universités publiques ».', 'Attention au conditionnel « affaiblirait » et au pluriel « universités publiques ».'),
        },
      ),
      say(
        'Plutôt que d’imposer une règle uniforme, valorisons le stage par des crédits optionnels tout en accompagnant chaque étudiant.',
        b('Rather than imposing a uniform rule, let us reward internships with optional credits while supporting every student.', 'Plutôt que d’imposer une règle uniforme, valorisons le stage par des crédits optionnels tout en accompagnant chaque étudiant.'),
        { tip: b('Deliver the contrast « Plutôt que d’imposer… valorisons… » with calm academic authority.', 'Détachez nettement l’opposition « Plutôt que d’imposer… valorisons… ». ') },
      ),
    ],
    [
      b('Ban Anglophone calques from university prose: use postuler à (not appliquer pour) and soutenir (not supporter).', 'Éliminez les calques : écrivez postuler à (pas appliquer pour) et soutenir (pas supporter).'),
      b('Carry your Structure rules directly into EE: « pallier les inégalités », « Encore faut-il que + subjonctif ».', 'Réinvestissez les règles de structure en expression écrite (« pallier les inégalités », « Encore faut-il que »).'),
      b('Propose differentiated solutions rather than all-or-nothing bans in campus policy essays.', 'Privilégiez des solutions nuancées (optionnel valorisé, accompagnement ciblé) aux mesures uniformes.'),
    ],
    [
      ['une filière fondamentale', b('a pure / theoretical academic discipline', 'domaine universitaire axé sur la recherche et les concepts')],
      ['édicter une règle', b('to enact / lay down a formal rule', 'établir officiellement une norme contraignante')],
      ['décrocher un stage', b('to land / secure an internship', 'obtenir un poste de stage malgré la concurrence')],
      ['un moule uniforme', b('a one-size-fits-all template', 'cadre rigide identique imposé à tous')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-tr-07-l5-graded-tef-etudes-assignment', 'tef26-tr-07-l5-devoir-note-tef-etudes'],
    b('Graded TEF Assignment: 40-Q Lexique & Structure Sprint', 'Devoir noté type TEF : sprint Lexique, structure et campus'),
    b('Complete a timed TEF Études evaluation blending 45-second Lexique/Structure items, academic reading, registrar audio, and dictation.', 'Réussir l’évaluation finale TEF Études : questions chronométrées à 45 s de Lexique/structure, presse académique, audio de scolarité et dictée.'),
    [
      b('Execute rapid 35-to-50 second decisions on synonyms, paronyms, pronouns, and formal inversions', 'Enchaîner en 35 à 50 secondes synonymes, paronymes, pronoms et inversions formelles'),
      b('Distinguish academic admission from professional licensing in a timed university press excerpt', 'Distinguer admission universitaire et droit d’exercer dans un article de presse académique'),
      b('Achieve spotless conjugation (convaincre) and accented spelling under graded exam conditions', 'Valider conjugaison (convaincre) et dictée universitaire sans faute sous protocole noté'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: TEF Études & Lexique/Structure', 'Devoir noté type TEF : TEF Études et Lexique/structure'),
        b(
          '**Exam Conditions**: Stay under the countdown timer on every Lexique/Structure item (**zero negative penalty** : eliminate two options fast and lock your best choice), catch every condition in the single-play registrar briefing, and verify all agreements in the final exercises.',
          '**Conditions d’examen** : respectez le chrono sur chaque item de Lexique et structure (**zéro point négatif** : écartez deux distracteurs et validez sans bloquer), saisissez les conditions de l’audio de scolarité en une écoute et vérifiez chaque accord final.',
        ),
      ),
      doc(
        DOC_EXAM_MOBILITE_DIPLOMES,
        b('According to this academic press article, what critical gap remains despite bilateral mobility agreements?', 'Selon cet article académique, quelle limite persiste malgré les accords bilatéraux de mobilité ?'),
        [
          b('Academic access to a university does not automatically grant the legal right to practice a regulated profession locally.', 'L’accès académique à un campus ne donne pas automatiquement le droit légal d’exercer une profession réglementée.'),
          b('Universities have refused to renew their joint accreditation framework.', 'Les universités ont refusé de proroger leur dispositif commun d’accréditation.'),
          b('Student mobility has declined sharply over the past ten years.', 'La mobilité étudiante a fortement reculé au cours des dix dernières années.'),
          b('Professional regulatory bodies no longer inspect foreign university degrees.', 'Les ordres professionnels ont supprimé tous les prérequis locaux.'),
        ],
        {
          timer: 50,
          explain: b('Final sentence contrasts « l’accès académique au campus » against « du droit effectif d’exercer une profession réglementée ».', 'La dernière phrase oppose nettement l’admission universitaire et le droit légal d’exercer une profession réglementée.'),
        },
      ),
      hear(
        'Chers étudiants inscrits en maîtrise, veuillez noter que le dépôt électronique du mémoire reste ouvert jusqu’au trente mai à minuit. Toutefois, pour que la soutenance ait lieu dès juin, vous devez impérativement soumettre la version provisoire signée par votre directeur de recherche avant le quinze mai.',
        b('What strict prerequisite applies to students hoping to defend their master’s thesis in June?', 'Quelle condition stricte s’applique pour soutenir son mémoire dès juin ?'),
        [
          b('Submitting a preliminary draft signed by the thesis supervisor before May 15', 'Soumettre la version provisoire signée par le directeur avant le quinze mai'),
          b('Uploading the final electronic thesis anytime before May 30 at midnight', 'Déposer uniquement le fichier électronique définitif avant le trente mai à minuit'),
          b('Attending an oral verification interview on May 15 without any signature', 'Passer un entretien oral le quinze mai sans signature préalable du directeur'),
          b('Waiting until June to choose a research supervisor and thesis topic', 'Attendre le mois de juin pour faire signer son sujet par un directeur'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('May 30 is the general portal deadline, but June defense specifically requires the supervisor-signed draft before May 15 (« Toutefois, pour que… »).', 'Le 30 mai concerne le dépôt général ; la soutenance en juin exige la version signée dès le 15 mai.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('Reporté officiellement la durée de validité de', 'Reporté officiellement la durée de validité de'),
          b('Supprimé immédiatement l’ensemble de', 'Supprimé immédiatement l’ensemble de'),
          b('Sanctionné financièrement les membres de', 'Sanctionné financièrement les membres de'),
          b('Remis en cause secrètement l’utilité de', 'Remis en cause secrètement l’utilité de'),
        ],
        {
          fr: 'Dans l’article précédent, que signifie « À peine les universités ont-elles prorogé le dispositif commun » ?',
          timer: 35,
          explain: b('« Proroger un dispositif » means to extend the official legal term/validity of an arrangement.', '« Proroger » signifie reconduire officiellement la validité d’un dispositif ou délai.'),
        },
      ),
      mc(
        P.form,
        [
          b('La direction s’efforce de pallier les manques signalés et de remédier aux retards d’inscription.', 'La direction s’efforce de pallier les manques signalés et de remédier aux retards d’inscription.'),
          b('La direction s’efforce de pallier aux manques signalés et de remédier les retards d’inscription.', 'La direction s’efforce de pallier aux manques signalés et de remédier les retards d’inscription.'),
          b('La direction se rappelle des retards d’inscription mais refuse de pallier à ce souci.', 'La direction se rappelle des retards d’inscription mais refuse de pallier à ce souci.'),
          b('La direction se souvient les retards d’inscription et cherche à y pallier rapidement.', 'La direction se souvient les retards d’inscription et cherche à y pallier rapidement.'),
        ],
        {
          fr: 'Audit grammatical : quelle phrase maîtrise à la fois le régime de « pallier », « remédier », « se rappeler » et « se souvenir » ?',
          timer: 35,
          explain: b('« Pallier + COD » (les manques) and « remédier à + COI » (aux retards) are the exact standard constructions.', '« Pallier les manques » (sans à) et « remédier aux retards » (avec à) sont irréprochables.'),
        },
      ),
      mc(
        P.form,
        [
          b('L’autonomie académique est précisément ce à quoi tiennent le plus les chercheurs.', 'L’autonomie académique est précisément ce à quoi tiennent le plus les chercheurs.'),
          b('L’autonomie académique est précisément ce dont tiennent le plus les chercheurs.', 'L’autonomie académique est précisément ce dont tiennent le plus les chercheurs.'),
          b('Voici les travaux parmi dont figurent deux thèses primées en linguistique.', 'Voici les travaux parmi dont figurent deux thèses primées en linguistique.'),
          b('Le laboratoire auquel j’ai visité hier vient de recevoir une subvention majeure.', 'Le laboratoire auquel j’ai visité hier vient de recevoir une subvention majeure.'),
        ],
        {
          fr: 'Quel énoncé emploie correctement le pronom relatif exigé par la construction du verbe ?',
          timer: 35,
          explain: b('« Tenir à » (care deeply about / insist on) requires « ce à quoi »; you visit a lab directly (« que j’ai visité »), and « parmi lesquels » follows « parmi ».', 'On tient **à** quelque chose : « ce à quoi tiennent le plus les chercheurs ».'),
        },
      ),
      mc(
        P.form,
        [
          b('Après que le doyen a prononcé son discours, la cérémonie officielle a commencé.', 'Après que le doyen a prononcé son discours, la cérémonie officielle a commencé.'),
          b('Après que le doyen ait prononcé son discours, la cérémonie officielle a commencé.', 'Après que le doyen ait prononcé son discours, la cérémonie officielle a commencé.'),
          b('Encore faut-il que le doyen prononçait son discours avant la remise des prix.', 'Encore faut-il que le doyen prononçait son discours avant la remise des prix.'),
          b('Aussi les lauréats ils recevront leur diplôme dès dix-huit heures.', 'Aussi les lauréats ils recevront leur diplôme dès dix-huit heures.'),
        ],
        {
          fr: 'Dans le cadre normatif du TEF Structure, quelle phrase applique correctement le mode verbal et la syntaxe ?',
          timer: 35,
          explain: b('« Après que » + indicative (« a prononcé ») matches the normative TEF benchmark; « ait prononcé » is the classic trap distractor.', '« Après que » + indicatif (« a prononcé ») répond exactement à la norme évaluée.'),
        },
      ),
      gap(
        P.completeText,
        'En ___ des contraintes budgétaires, l’université a décidé de ___ le programme de tutorat afin que chaque étudiant ___ son année avec succès.',
        [['dépit'], ['proroger'], ['réussisse']],
        {
          choices: [
            ['dépit', 'malgré', 'faute'],
            ['proroger', 'perpétrer', 'abroger'],
            ['réussisse', 'réussit', 'réussira'],
          ],
          explain: b('« En dépit des » (despite), « proroger » (extend officially), and « afin que + subjunctive » (« réussisse »).', '« En dépit des », « proroger un programme » et subjonctif « afin que… réussisse ».'),
        },
      ),
      ord(
        P.order,
        'Aussi convient-il de vérifier chaque source avant que le texte ne paraisse.',
        {
          tr: b('Therefore, it is advisable to verify each source before the text is published.', 'Aussi convient-il de vérifier chaque source avant que le texte ne paraisse.'),
          extra: ['après'],
          explain: b('Logical « Aussi convient-il de » (inversion) + « avant que… ne + subjunctive » (« paraisse »).', 'Inversion « Aussi convient-il de » suivie de « avant que… ne paraisse » (subjonctif).'),
        },
      ),
      conj(
        'convaincre',
        b('Present tense (persuading an admissions committee: watch c -> qu in plural!)', 'Présent (convaincre un jury : c devient qu au pluriel)'),
        [
          ['je', 'convaincs'],
          ['tu', 'convaincs'],
          ['il / elle', 'convainc'],
          ['nous', 'convainquons'],
          ['vous', 'convainquez'],
          ['ils / elles', 'convainquent'],
        ],
        {
          given: [0, 3],
          explain: b('3rd singular has NO -t: « il convainc »; plural changes c to qu: « nous convainquons, ils convainquent ».', 'Attention à « il convainc » sans -t final et au passage à -qu- au pluriel (« nous convainquons »).'),
        },
      ),
      dict(
        'La commission exige un relevé de notes officiel avant que la bourse ne soit attribuée.',
        {
          voice: 'f',
          hint: b('Watch expletive « ne » + passive subjunctive « soit attribuée » agreeing with feminine « la bourse ».', 'Attention au « ne » explétif et à l’accord « soit attribuée » avec « la bourse ».'),
        },
      ),
      say(
        'Dresser un bilan rigoureux demeure indispensable pour pallier les écarts de notation et garantir l’équité académique.',
        b('Drawing up a rigorous review remains essential to bridge grading discrepancies and guarantee academic fairness.', 'Dresser un bilan rigoureux demeure indispensable pour pallier les écarts de notation et garantir l’équité académique.'),
        { tip: b('Speak calmly and link « pallier les écarts » cleanly without adding any preposition.', 'Articulez clairement « Dresser un bilan » puis enchaînez « pallier les écarts » sans ajouter « à ». ') },
      ),
    ],
    [
      b('Maintain a strict 45-second rhythm on Lexique et Structure: never let one tricky paronym steal 2 minutes.', 'Maintenez un rythme de 45 secondes par question sans rester bloqué sur un seul paronyme.'),
      b('Audit every written draft for prepositional precision (pallier + COD, tenir à -> ce à quoi) and normative modes.', 'Vérifiez dans chaque copie : pallier sans à, tenir à -> ce à quoi, avant que + subjonctif, après que + indicatif.'),
      b('Check condition clauses (« pour que la soutenance ait lieu dès juin… ») when listening to university announcements.', 'Détectez les conditions particulières (« toutefois, pour que… ») dans les messages de scolarité.'),
    ],
    [
      ['un ordre professionnel', b('a regulated professional licensing body', 'organisme régissant l’accès légal à un métier')],
      ['une maquette pédagogique', b('a degree curriculum structure', 'architecture officielle des cours et crédits d’un diplôme')],
      ['en dépit de', b('in spite of / notwithstanding', 'malgré (style écrit ou soutenu)')],
      ['attribuer une bourse', b('to award a scholarship / grant', 'accorder officiellement une aide financière d’études')],
    ],
  ),
];

export default lessons;
