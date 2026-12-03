import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At B2 and NCLC 7+, elegant sentence compression separates fluid French from repetitive B1 prose. Master the gérondif (en / tout en + -ant), invariable present participles vs agreeing verbal adjectives (convainquant / convaincant, négligeant / négligent), compound participles (ayant constaté, s’étant rendu compte), and past infinitives (après avoir, pour avoir) while eliminating dangling-subject errors.',
    'Au niveau B2 (NCLC 7+), l’économie syntaxique distingue un français fluide d’une prose B1 répétitive. Maîtrisez le gérondif (en / tout en + -ant), le participe présent invariable face à l’adjectif verbal accordé (convainquant / convaincant, négligeant / négligent), le participe composé (ayant constaté, s’étant rendu compte) et l’infinitif passé (après avoir, pour avoir) sans jamais commettre de rupture de sujet.',
  ),
  outcomes: [
    b('Express simultaneity, means, condition, and concession cleanly with en / tout en + -ant while preventing dangling subjects', 'Exprimer simultanéité, moyen, condition et concession avec en / tout en + -ant sans rupture de sujet'),
    b('Spell and distinguish invariable present participles from agreeing verbal adjectives in Lexique & Structure traps', 'Distinguer et orthographier participe présent invariable et adjectif verbal accordé dans les pièges de Lexique et Structure'),
    b('Chain chronological flashbacks concisely using ayant / étant + past participle and après avoir / être + past participle', 'Marquer l’antériorité avec concision grâce à ayant / étant + participe passé et après avoir / être + participe passé'),
    b('Write a sleek 205-255 word TEF Section B reader letter powered by syntactic compression', 'Rédiger une lettre au lecteur fluide de 205 à 255 mots enrichie de participes et d’infinitifs passés'),
  ],
};

const DOC_L1_LETTER: Doc = {
  look: 'letter',
  title: b('Courrier des lecteurs - Rénovation énergétique', 'Courrier des lecteurs - Rénovation énergétique'),
  text: 'Madame, Monsieur,\n\nEn lisant votre dossier sur l’isolation des logements anciens, j’ai constaté combien l’accès aux aides reste complexe pour les petits propriétaires. Tout en saluant la hausse des subventions publiques, la majorité des artisans peinent à traiter les demandes dans des délais raisonnables. En simplifiant le dossier unique dès cet automne, les collectivités encourageraient les travaux avant l’hiver.',
  source: b('Le Courrier de Montréal - Rubrique Lecteurs', 'Le Courrier de Montréal - Rubrique Lecteurs'),
};

const DOC_L3_PRESS: Doc = {
  look: 'article',
  title: b('La Tribune francophone - Incident dans le métro', 'La Tribune francophone - Incident dans le métro'),
  text: 'Alertés dès six heures par une chute de tension sur la ligne 2, les techniciens se sont immédiatement rendus sur place. Après avoir sécurisé le quai et fait évacuer deux rames à l’arrêt, les équipes ont remplacé le câble défectueux. Ayant vérifié l’ensemble du tronçon en un temps record, la régie a rétabli la circulation normale avant l’heure de pointe.',
  source: b('La Tribune francophone - Faits divers & Transports', 'La Tribune francophone - Faits divers & Transports'),
};

const DOC_L5_PRESS: Doc = {
  look: 'article',
  title: b('Revue Éducation & Territoires - Cantines locales', 'Revue Éducation & Territoires - Cantines locales'),
  text: 'Convaincus par les résultats d’une année d’essai, trente établissements scolaires ont opté pour l’approvisionnement auprès des maraîchers locaux. Tout en maintenant le prix du repas inchangé pour les familles modestes, les gestionnaires ont réduit le gaspillage de trente pour cent. Ayant adapté les menus aux récoltes de saison, les chefs cuisiniers relèvent un engagement accru des élèves.',
  source: b('Revue Éducation & Territoires - Édition 2026', 'Revue Éducation & Territoires - Édition 2026'),
};

const C = 'tef26-gr-15';
const PRES_IND = b('présent de l’indicatif', 'présent de l’indicatif');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-gr-15-l1-gerondif-and-dangling-subject-trap', 'tef26-gr-15-l1-gerondif-et-rupture-de-sujet'],
    b('The gérondif & the dangling-subject trap', 'Le gérondif et le piège de la rupture de sujet'),
    b('Chain simultaneous actions, means, and concessions with en / tout en + -ant while eliminating dangling-subject mistakes.', 'Maîtriser simultanéité, moyen et concession avec en / tout en + -ant sans commettre de rupture de sujet.'),
    [
      b('Distinguish the four logical values of en + -ant (time, means, condition, concession with tout en)', 'Distinguer les quatre valeurs du gérondif (temps, moyen, condition, concession avec tout en)'),
      b('Spot and repair dangling-subject ("rupture de sujet") errors in TEF drafts and gap-fills', 'Repérer et corriger les ruptures de sujet en rédaction et en Lexique et Structure'),
      b('Use tout en + -ant as a compact Section B concession tool', 'Utiliser tout en + -ant comme outil concis de concession en section B'),
    ],
    12,
    [
      exam(
        b('2026 TEF Syntactic Economy Rubric: Why compression lifts your band', 'Barème TEF 2026 : pourquoi la concision syntaxique élève votre note'),
        b(
          'In EE Section B (200+ words) and Section A (80+ words), linking every idea with basic *et*, *quand*, or *qui* caps syntax near B1. Concise **gérondif**, **participle**, and **past infinitive** clauses pack cause, concession, and sequence into crisp sentences, while **rupture de sujet** (dangling subjects) is one of the top traps tested in the 40-question Lexique & Structure exam.',
          'En EE (sections A et B), tout relier par *et*, *quand* ou *qui* maintient la syntaxe au niveau B1. Le **gérondif**, les **participes** et l’**infinitif passé** condensent cause, concession et chronologie dans des phrases fluides, tandis que la **rupture de sujet** figure parmi les pièges favoris des 40 QCM de Lexique et Structure.',
        ),
      ),
      card(
        b('Four roles of the gérondif (en / tout en + -ant)', 'Quatre valeurs du gérondif (en / tout en + -ant)'),
        b(
          'Form the gérondif with **en + present participle** (stem of *nous* in the present + **-ant**; irregulars: *en étant, en ayant, en sachant*). It stays **invariable** and expresses four key relations:',
          'Formez le gérondif avec **en + participe présent** (radical de *nous* au présent + **-ant** ; irréguliers : *en étant, en ayant, en sachant*). Toujours **invariable**, il exprime quatre nuances :',
        ),
        {
          table: {
            head: [b('Logical value', 'Valeur logique'), b('Example', 'Exemple'), b('Gloss', 'Équivalent')],
            rows: [
              [b('Simultaneity', 'Simultanéité'), 'Il relit les chiffres en préparant son exposé.', 'while preparing'],
              [b('Means / Method', 'Moyen / Manière'), 'On réduit la facture en isolant les combles.', 'by insulating'],
              [b('Condition', 'Condition'), 'En réservant tôt, vous obtiendrez un meilleur tarif.', 'if you book early'],
              [b('Concession (tout en)', 'Concession (tout en)'), 'Cette loi protège l’emploi tout en soutenant l’innovation.', 'while still / even as'],
            ],
          },
          ex: [
            ['Tout en reconnaissant l’effort fiscal, le rapport réclame plus de clarté.', 'While acknowledging the fiscal effort, the report demands greater clarity.'],
            ['En agissant dès cette année, les communes éviteront des coûts plus lourds.', 'By acting starting this year, municipalities will avoid heavier costs.'],
          ],
        },
      ),
      trap(
        b('The #1 B2 syntactic error: Rupture de sujet (Dangling subject)', 'L’erreur syntaxique n° 1 : la rupture de sujet'),
        b(
          'A **gérondif** or opening **participle** must share the **exact same grammatical subject** as the main clause!\n- **WRONG**: *En arrivant à la gare, **le train** partait déjà.* (Implies *the train* arrived at the station!)\n- **RIGHT**: *En arrivant à la gare, **j’ai vu** que le train partait déjà.* OR *À mon arrivée à la gare, le train partait déjà.*',
          'Le **gérondif** et le **participe** en début de phrase doivent avoir **strictement le même sujet** que le verbe principal !\n- **FAUX** : *En arrivant à la gare, **le train** partait déjà.* (Cela veut dire que le train arrivait à la gare !)\n- **JUSTE** : *En arrivant à la gare, **j’ai vu** que le train partait déjà.* OU *À mon arrivée à la gare, le train partait déjà.*',
        ),
      ),
      flash(
        b('Syntactic economy markers B2', 'Outils d’économie syntaxique B2'),
        [
          ['tout en + -ant', b('while at the same time / even while (concession)', 'marque simultanéité et contraste sans rupture')],
          ['en agissant ainsi', b('by acting in this way', 'grâce à cette manière d’agir')],
          ['en tenant compte de', b('taking into account', 'en considérant ce facteur')],
          ['en étant / en ayant / en sachant', b('being / having / knowing (irregular stems)', 'les trois gérondifs irréguliers')],
          ['la rupture de sujet', b('dangling subject error', 'sujet implicite différent du sujet principal')],
          ['à condition de (+ inf.)', b('provided that (same subject)', 'sous réserve de (+ infinitif)')],
        ],
      ),
      doc(
        DOC_L1_LETTER,
        b('Check the two gérondif phrases in this letter: who performs the actions "En lisant", "Tout en saluant", and "En simplifiant"?', 'Observez les gérondifs de cette lettre : qui réalise « En lisant », « Tout en saluant » et « En simplifiant » ?'),
        [
          b('"je" reads; "la majorité des artisans" welcomes; "les collectivités" simplify: every subject matches its main verb.', '« je » lit ; « la majorité des artisans » salue ; « les collectivités » simplifient : chaque sujet correspond au verbe principal.'),
          b('Each opening phrase has a different subject from its main verb.', 'Chaque tournure possède un sujet différent de sa proposition principale.'),
          b('Only "En simplifiant" matches its subject; the others are dangling errors.', 'Seul « En simplifiant » respecte la règle de sujet.'),
          b('"Tout en saluant" expresses the cause of delays rather than a concession.', '« Tout en saluant » exprime ici la cause des retards plutôt qu’une concession.'),
        ],
        {
          explain: b('Notice how "je", "la majorité des artisans", and "les collectivités" each sit right after the comma as the matching agent of the -ant verb.', '« je », « la majorité des artisans » et « les collectivités » assurent à chaque fois la cohérence du sujet.'),
        },
      ),
      mc(
        P.best,
        [
          'En lisant attentivement votre article, j’ai noté plusieurs pistes très concrètes pour nos quartiers.',
          'En lisant attentivement votre article, plusieurs pistes très concrètes ont retenu mon attention.',
          'En ouvrant le dossier financier, les chiffres ont immédiatement surpris le conseil municipal.',
          'En quittant la salle de réunion, le téléphone de la directrice s’est mis à sonner.',
        ],
        {
          fr: 'Quelle phrase est la seule dépourvue d’erreur de rupture de sujet ?',
          explain: b('In option 1, "je" is doing the reading ("j’ai noté"). In options 2-4, ideas, figures, or a phone cannot read, open a file, or leave a room!', 'Seule la 1re option fait coïncider le sujet (« je » lit et note) : ni les pistes, ni les chiffres, ni un téléphone ne peuvent lire ou sortir !'),
        },
      ),
      mc(
        P.form,
        ['tout en stimulant', 'en ne stimulant', 'ayant stimulé', 'stimulant tout'],
        {
          fr: 'Cette réforme protège les locataires modestes ___ l’investissement privé dans la rénovation.',
          explain: b('Balancing tenant protection with encouraging private investment requires concessive "tout en stimulant".', 'Concilier deux objectifs simultanés demande la tournure concessive « tout en stimulant ».'),
        },
      ),
      sort(
        b('Sort each sentence as Means/Condition, Concession, or Dangling-Subject Error.', 'Classez : Moyen/Condition, Concession ou Rupture de sujet.'),
        [b('Means / Condition (en + -ant)', 'Moyen / Condition'), b('Concession (tout en + -ant)', 'Concession (tout en)'), b('Dangling-subject error', 'Rupture de sujet')],
        [
          ['On économise l’eau en installant des compteurs intelligents.', 0],
          ['En agissant dès mai, la commune évitera les pénuries d’été.', 0],
          ['Ce bus électrique réduit le bruit tout en gardant la même capacité.', 1],
          ['Elle défend le projet tout en signalant deux points faibles.', 1],
          ['En entrant dans la bibliothèque, le silence régnait déjà.', 2],
          ['En relisant la loi, plusieurs incohérences apparaissent.', 2],
        ],
      ),
      gap(
        P.completeText,
        '___ agissant rapidement sur les transports, la ville améliore la qualité de l’air ___ préservant l’activité commerçante, et elle réussit cette transition en ___ les décisions brusques.',
        [['En'], ['tout en'], ['évitant']],
        {
          choices: [
            ['En', 'Tout', 'Ayant'],
            ['tout en', 'malgré', 'en vue de'],
            ['évitant', 'éviter', 'évité'],
          ],
          explain: b('1. Means -> En agissant. 2. Simultaneous contrast -> tout en préservant. 3. After "en" -> invariable -ant form "évitant".', '1. Moyen -> En agissant. 2. Concession simultanée -> tout en. 3. Après « en » -> participe présent « évitant ».'),
        },
      ),
      ord(
        P.order,
        'Tout en reconnaissant les obstacles, le rapport salue les progrès réalisés.',
        {
          tr: b('While acknowledging the obstacles, the report praises the progress achieved.', 'Tout en reconnaissant les obstacles, le rapport salue les progrès réalisés.'),
          extra: ['reconnaître', 'saluer'],
          explain: b('Concessive "Tout en reconnaissant" + matching subject "le rapport".', 'Concession « Tout en reconnaissant » suivie du sujet correspondant « le rapport ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['En arrivant tôt, nous aurons des places.', b('Condition (if we arrive early)', 'Condition (si nous arrivons tôt)')],
          ['On progresse en pratiquant chaque jour.', b('Means (by practising daily)', 'Moyen (grâce à la pratique)')],
          ['Il parle tout en vérifiant ses notes.', b('Simultaneity (while checking notes)', 'Simultanéité (en même temps)')],
          ['Ce plan aide tout en limitant les coûts.', b('Concession (even while capping costs)', 'Concession (malgré la maîtrise des coûts)')],
        ],
      ),
    ],
    [
      b('Always check that the subject right after the comma performs the action of the gérondif or opening participle.', 'Vérifiez toujours que le sujet principal après la virgule accomplit bien l’action du gérondif.'),
      b('Use "tout en + -ant" to combine concession and simultaneity in one concise clause.', 'Utilisez « tout en + -ant » pour exprimer concession et simultanéité en peu de mots.'),
      b('Memorize the three irregular gérondifs: en étant, en ayant, en sachant.', 'Retenez les trois gérondifs irréguliers : en étant, en ayant, en sachant.'),
    ],
    [
      ['les combles', b('attic / roof space', 'espace sous le toit d’un bâtiment')],
      ['un exposé', b('oral presentation / briefing', 'présentation structurée d’un sujet')],
      ['un compteur intelligent', b('smart meter', 'appareil mesurant la consommation en direct')],
      ['brusque', b('abrupt / sudden', 'soudain, sans transition')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-gr-15-l2-present-participle-vs-verbal-adjective', 'tef26-gr-15-l2-participe-present-ou-adjectif-verbal'],
    b('Present participle vs verbal adjective spelling traps', 'Participe présent ou adjectif verbal : pièges orthographiques'),
    b('Separate invariable action participles from agreeing descriptive adjectives, including Lexique & Structure -quant/-cant and -ant/-ent splits.', 'Distinguer le participe présent invariable de l’adjectif verbal accordé, y compris les pièges classiques -quant/-cant et -ant/-ent.'),
    [
      b('Identify whether an -ant word functions as an invariable verb or an agreeing adjective', 'Déterminer si une forme en -ant fonctionne comme verbe invariable ou adjectif accordé'),
      b('Spell high-frequency TEF splits accurately (convainquant/convaincant, négligeant/négligent, fatigant, différent)', 'Orthographier les paires pièges du TEF (convainquant/convaincant, négligeant/négligent, fatigant, différent)'),
      b('Replace heavy "qui + verb" relatives cleanly with crisp participial clauses in B2 prose', 'Remplacer les relatives lourdes en « qui » par des participes présents concis'),
    ],
    12,
    [
      card(
        b('Action (invariable participle) vs Quality (agreeing verbal adjective)', 'Action (participe invariable) contre Qualité (adjectif accordé)'),
        b(
          'A **present participle** acts as a **verb** (replaces *qui + verbe*, stays strictly **invariable**, and often takes a direct object, adverb, or *ne... pas*).\nA **verbal adjective** acts as an **adjective** (describes a lasting quality, can be preceded by *très* or *être*, and **agrees in gender and number**).',
          'Le **participe présent** reste un **verbe** (remplace *qui + verbe*, demeure **invariable** et peut avoir un complément d’objet, un adverbe ou *ne... pas*).\nL’**adjectif verbal** décrit un **état ou une qualité** (accepte *très* ou *être* et **s’accorde en genre et en nombre**).',
        ),
        {
          table: {
            head: [b('Present participle (invariable)', 'Participe présent (invariable)'), b('Verbal adjective (agrees)', 'Adjectif verbal (s’accorde)')],
            rows: [
              ['Des arguments convainquant le jury (with COD)', 'Des arguments très convaincants (quality, plural -s)'],
              ['Des équipes négligeant les règles (with COD)', 'Des équipes souvent négligentes (quality, fem. pl.)'],
              ['Un rythme fatiguant les conducteurs (with COD)', 'Des journées particulièrement fatigantes (no -u-, fem. pl.)'],
              ['Les mois précédant la réforme (with COD)', 'Les années précédentes (quality, fem. pl.)'],
            ],
          },
          ex: [
            ['Ces exemples, illustrant notre propos, éclairent le débat.', 'These examples, illustrating our point, clarify the debate.'],
            ['Elle a présenté des preuves convaincantes devant l’assemblée.', 'She presented convincing evidence before the assembly.'],
          ],
        },
      ),
      trap(
        b('The classic -quant/-cant, -guant/-gant, and -ant/-ent splits', 'Les célèbres pièges -quant/-cant, -guant/-gant et -ant/-ent'),
        b(
          'In TEF Lexique & Structure, eight pairs shift spelling between verb participle and adjective:\n- **-quant (verb) -> -cant (adj.)**: *convainquant / convaincant(e)*, *provoquant / provocant(e)*, *suffoquant / suffocant(e)*.\n- **-guant (verb) -> -gant (adj.)**: *fatiguant / fatigant(e)*, *naviguant / navigant(e)*, *intriguant / intrigant(e)*.\n- **-ant (verb) -> -ent (adj.)**: *négligeant / négligent(e)*, *différant / différent(e)*, *précédant / précédent(e)*, *excellant / excellent(e)*.',
          'En Lexique et Structure, certaines paires changent d’orthographe selon leur rôle :\n- **-quant (verbe) -> -cant (adj.)** : *convainquant / convaincant(e)*, *provoquant / provocant(e)*.\n- **-guant (verbe) -> -gant (adj.)** : *fatiguant / fatigant(e)*, *naviguant / navigant(e)*.\n- **-ant (verbe) -> -ent (adj.)** : *négligeant / négligent(e)*, *différant / différent(e)*, *précédant / précédent(e)*, *excellant / excellent(e)*.',
        ),
      ),
      flash(
        b('Six TEF spelling pairs to lock in', 'Six paires orthographiques clés au TEF'),
        [
          ['convainquant / convaincant(e)', b('convincing (verb + COD) / convincing (adj.)', 'verbe (qui convainc) / adjectif (persuasif)')],
          ['négligeant / négligent(e)', b('neglecting (verb + COD) / careless (adj.)', 'verbe (qui néglige) / adjectif (insouciant)')],
          ['fatiguant / fatigant(e)', b('tiring out (verb + COD) / tiring (adj.)', 'verbe (qui fatigue) / adjectif (pénible)')],
          ['précédant / précédent(e)', b('preceding (verb + COD) / previous (adj.)', 'verbe (qui précède) / adjectif (antérieur)')],
          ['différant / différent(e)', b('differing from (verb) / different (adj.)', 'verbe (qui diffère) / adjectif (distinct)')],
          ['excellant / excellent(e)', b('excelling in (verb) / excellent (adj.)', 'verbe (qui excelle) / adjectif (très bon)')],
        ],
      ),
      mc(
        P.spelling,
        ['convaincants', 'convainquants', 'convaincant', 'convainquant'],
        {
          fr: 'La porte-parole a avancé des arguments particulièrement ___ lors du débat municipal.',
          explain: b('Preceded by "particulièrement" with no direct object, it is a verbal adjective agreeing with masculine plural "des arguments" -> convaincants.', 'Précédé de « particulièrement » et sans complément d’objet, l’adjectif verbal s’accorde avec « arguments » : convaincants.'),
        },
      ),
      mc(
        P.spelling,
        ['Négligeant', 'Négligent', 'Négligents', 'Négligeants'],
        {
          fr: '___ les alertes répétées des riverains, l’entreprise a maintenu les travaux de nuit.',
          explain: b('"les alertes répétées" is a direct object (COD), so "Négligeant" is an invariable present participle (-eant).', 'Suivi du complément d’objet « les alertes répétées », le mot est un participe présent invariable : Négligeant.'),
        },
      ),
      mc(
        P.spelling,
        ['fatigantes', 'fatiguantes', 'fatiguant', 'fatigant'],
        {
          fr: 'Après plusieurs semaines ___, l’équipe hospitalière réclame des renforts durables.',
          explain: b('Adjective describing feminine plural "semaines" drops the -u- and agrees -> fatigantes.', 'Adjectif qualifiant le féminin pluriel « semaines » : il perd le « u » et s’accorde en « fatigantes ».'),
        },
      ),
      sort(
        b('Is each -ant/-ent form an Invariable Participle or an Agreeing Adjective?', 'S’agit-il d’un participe présent invariable ou d’un adjectif verbal accordé ?'),
        [b('Invariable participle (verb)', 'Participe présent invariable'), b('Agreeing verbal adjective', 'Adjectif verbal accordé')],
        [
          ['Des rapports précédant la réunion', 0],
          ['Des candidats différant par leur parcours', 0],
          ['Des élus convainquant les sceptiques', 0],
          ['Des réunions fatigantes', 1],
          ['Des remarques très pertinentes', 1],
          ['Des employés parfois négligents', 1],
        ],
      ),
      gap(
        P.completeText,
        'Contrairement aux bilans ___, cette nouvelle étude, ___ par sa méthode, livre des résultats vraiment ___ pour orienter les politiques locales.',
        [['précédents'], ['différant'], ['convaincants']],
        {
          choices: [
            ['précédents', 'précédants', 'précédent'],
            ['différant', 'différent', 'différents'],
            ['convaincants', 'convainquants', 'convaincant'],
          ],
          explain: b('1. Adjective agreeing with "bilans" -> précédents. 2. Verb action ("qui diffère par sa méthode") -> différant. 3. Adjective after "vraiment" agreeing with "résultats" -> convaincants.', '1. Adjectif sur « bilans » -> précédents. 2. Action verbale (« qui diffère par... ») -> différant. 3. Adjectif sur « résultats » -> convaincants.'),
        },
      ),
      ord(
        P.order,
        'Ces mesures, répondant aux attentes locales, ont obtenu un large soutien.',
        {
          tr: b('These measures, meeting local expectations, gained broad support.', 'Ces mesures, répondant aux attentes locales, ont obtenu un large soutien.'),
          extra: ['répondantes', 'obtenant'],
          explain: b('Invariable present participle "répondant" replaces "qui répondent aux attentes locales".', 'Le participe présent invariable « répondant » condense la relative « qui répondent aux attentes locales ».'),
        },
      ),
      hear(
        'En présentant des données particulièrement convaincantes, l’association a montré que des responsables négligeant l’entretien préventif augmentent ensuite les coûts de réparation.',
        b('What does the association’s data prove?', 'Que démontrent les données de l’association ?'),
        [
          b('Managers who neglect preventive maintenance end up raising later repair costs.', 'Les responsables qui négligent l’entretien préventif augmentent les coûts de réparation ultérieurs.'),
          b('Preventive maintenance makes repairs more expensive right away.', 'L’entretien préventif alourdit immédiatement les factures de réparation.'),
          b('The association presented unconvincing figures.', 'L’association a présenté des données peu convaincantes.'),
          b('Managers only repair equipment when the association orders it.', 'Les responsables réparent seulement sur ordre de l’association.'),
        ],
        {
          voice: 'f',
          explain: b('Notice both forms in one sentence: "convaincantes" (adjective agreeing with données) and "négligeant l’entretien" (invariable participle + COD).', 'On entend les deux valeurs : « convaincantes » (adjectif sur données) et « négligeant l’entretien » (participe + COD).'),
        },
      ),
      pairs(
        P.match,
        [
          ['convainquant (verbe)', 'convaincant / convaincante (adj.)'],
          ['négligeant (verbe)', 'négligent / négligente (adj.)'],
          ['fatiguant (verbe)', 'fatigant / fatigante (adj.)'],
          ['précédant (verbe)', 'précédent / précédente (adj.)'],
        ],
        true,
      ),
    ],
    [
      b('Test with "très" or a direct object: takes a COD or adverb of verb -> invariable participle; takes "très" -> agreeing adjective.', 'Testez avec « très » ou un COD : suivi d’un COD -> participe invariable ; précédé de « très » -> adjectif accordé.'),
      b('Learn the spelling splits: convainquant/convaincant, fatiguant/fatigant, négligeant/négligent, différant/différent.', 'Retenez les couples à orthographe distincte : -quant/-cant, -guant/-gant, -ant/-ent.'),
      b('Use a comma-set present participle ("Ces mesures, répondant à...") to trim repetitive "qui" clauses in Section B.', 'Remplacez les relatives lourdes en « qui » par un participe présent entre virgules.'),
    ],
    [
      ['l’entretien préventif', b('preventive maintenance', 'soins réguliers évitant une panne future')],
      ['les renforts', b('reinforcements / extra staff', 'personnel supplémentaire envoyé en appui')],
      ['ultérieur', b('later / subsequent', 'qui vient après dans le temps')],
      ['la porte-parole', b('spokesperson (fem.)', 'personne chargée d’exprimer la position officielle')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-gr-15-l3-compound-participle-and-past-infinitive', 'tef26-gr-15-l3-participe-compose-et-infinitif-passe'],
    b('Compound participles & past infinitives', 'Participe composé et infinitif passé en contexte'),
    b('Show clear chronological anteriority using ayant / étant + past participle and après avoir / être under timed CE, CO, and workplace calls.', 'Exprimer l’antériorité avec concision grâce à ayant / étant + PP et après avoir / être en lecture, écoute et appel professionnel.'),
    [
      b('Use ayant / étant / s’étant + past participle and apposed past participles with exact agreement', 'Maîtriser ayant / étant / s’étant + participe passé et l’accord du participe apposé'),
      b('Apply après avoir / être + past participle and pour avoir + past participle for prior events', 'Employer après avoir / être + PP et pour avoir + PP pour situer des faits antérieurs'),
      b('Handle rapid chronological summaries in timed CE fait divers, CO clips, and a phone briefing', 'Suivre et produire des résumés chronologiques précis en CE, CO et appel téléphonique'),
    ],
    13,
    [
      card(
        b('Three concise ways to show "this happened earlier"', 'Trois outils concis pour marquer l’antériorité'),
        b(
          'Instead of piling up *après que* or *parce qu’il avait* clauses, compress completed earlier actions with three B2 tools:\n1. **Participe passé composé**: **ayant / étant / s’étant + PP** (*Ayant relu le texte, elle a signé*).\n2. **Participe passé apposé**: **Past participle alone** with passive/pronominal sense, **agreeing with the main subject** (*Convaincue par l’étude, la maire a agi*).\n3. **Infinitif passé**: **après avoir / être + PP** (time sequence) and **pour avoir / être + PP** (reason for past reward/blame).',
          'Plutôt que d’accumuler les *après que* ou *parce qu’elle avait*, condensez l’antériorité avec trois outils B2 :\n1. **Participe composé** : **ayant / étant / s’étant + PP** (*Ayant relu le texte, elle a signé*).\n2. **Participe apposé** : **Participe passé seul** accordé en genre et en nombre avec le sujet (*Convaincue par l’étude, la maire a agi*).\n3. **Infinitif passé** : **après avoir / être + PP** (succession) et **pour avoir / être + PP** (motif passé).',
        ),
        {
          table: {
            head: [b('Form', 'Forme'), b('Agreement / Subject rule', 'Règle d’accord / sujet'), b('Example', 'Exemple')],
            rows: [
              ['ayant + PP', b('same subject; COD rule applies', 'même sujet ; règle du COD'), 'Ayant compris le risque, les élus réagissent.'],
              ['étant / s’étant + PP', b('agrees with subject (usually)', 's’accorde avec le sujet'), 'Étant arrivées tôt, elles ont tout préparé.'],
              ['PP apposé (passif)', b('agrees with main subject', 's’accorde avec le sujet principal'), 'Informés dès l’aube, les agents ont agi.'],
              ['après avoir / être + PP', b('mandatory after "après"', 'obligatoire après « après »'), 'Après avoir voté, le conseil s’est séparé.'],
              ['pour avoir + PP', b('past reason for praise/penalty', 'motif d’une sanction ou louange'), 'Elle a été félicitée pour avoir alerté à temps.'],
            ],
          },
          ex: [
            ['S’étant rendu compte de l’oubli, le secrétaire a envoyé un rectificatif.', 'Having realized the oversight, the secretary sent a correction.'],
            ['Après s’être concertés toute la matinée, les partenaires ont signé l’accord.', 'After conferring all morning, the partners signed the agreement.'],
          ],
        },
      ),
      trap(
        b('Agreement & subject checks on opening participles', 'Contrôle d’accord et de sujet sur les participes en tête de phrase'),
        b(
          'Two frequent mistakes cost easy B2 marks:\n1. **Missing agreement on "étant / PP apposé"**: *Arrivé en avance, les déléguées...* is wrong -> write ***Arrivées** en avance, les déléguées ont relu les dossiers*.\n2. **Dangling compound participle**: *Ayant vérifié le contrat, une erreur a été trouvée* is wrong -> an error didn’t check the contract! Write *Ayant vérifié le contrat, **notre juriste a repéré** une erreur*.',
          'Deux fautes fréquentes font perdre des points faciles :\n1. **Oubli d’accord** : écrivez ***Arrivées** en avance, les déléguées...* et non *Arrivé*.\n2. **Rupture de sujet** : *Ayant vérifié le contrat, une erreur a été repérée* est incorrect : écrivez *Ayant vérifié le contrat, **notre juriste a repéré** une erreur*.',
        ),
      ),
      doc(
        DOC_L3_PRESS,
        b('Put the subway incident events in exact chronological order.', 'Quel est l’ordre chronologique exact des événements dans cet article ?'),
        [
          b('1. Voltage drop alert -> 2. Platform secured & trains evacuated -> 3. Cable replaced & track checked -> 4. Service restored.', '1. Alerte chute de tension -> 2. Quai sécurisé et rames évacuées -> 3. Câble remplacé et tronçon vérifié -> 4. Reprise du trafic.'),
          b('1. Service restored -> 2. Cable replaced -> 3. Voltage drop alert -> 4. Trains evacuated.', '1. Trafic rétabli -> 2. Câble remplacé -> 3. Chute de tension -> 4. Rames évacuées.'),
          b('1. Cable replaced -> 2. Technicians alerted -> 3. Platform secured -> 4. Trains stopped.', '1. Câble remplacé -> 2. Techniciens alertés -> 3. Quai sécurisé -> 4. Rames arrêtées.'),
          b('1. Track checked -> 2. Voltage drop alert -> 3. Service restored -> 4. Platform evacuated.', '1. Tronçon vérifié -> 2. Chute de tension -> 3. Trafic rétabli -> 4. Quai évacué.'),
        ],
        {
          timer: 45,
          explain: b('"Alertés dès six heures... Après avoir sécurisé... ont remplacé... Ayant vérifié... a rétabli" marks each step concisely without repetitive timestamps.', '« Alertés... Après avoir sécurisé... ont remplacé... Ayant vérifié... a rétabli » enchaîne la chronologie avec précision.'),
        },
      ),
      hear(
        'S’étant aperçue que deux bornes de paiement ne fonctionnaient plus depuis l’aube, la responsable du marché a aussitôt ouvert un guichet d’appoint, évitant ainsi une longue attente sous la pluie.',
        b('Why did the market manager open an extra booth?', 'Pourquoi la responsable du marché a-t-elle ouvert un guichet d’appoint ?'),
        [
          b('Because she noticed two payment terminals had been out of order since dawn.', 'Parce qu’elle s’est aperçue que deux bornes ne fonctionnaient plus depuis l’aube.'),
          b('Because too many vendors refused to accept cash payments.', 'Parce que trop de vendeurs refusaient les paiements en espèces.'),
          b('Because customers had waited in the rain for three hours before she arrived.', 'Parce que les clients attendaient sous la pluie depuis trois heures.'),
          b('To close the market early before the rain began.', 'Pour fermer le marché plus tôt avant la pluie.'),
        ],
        {
          timer: 35,
          voice: 'm',
          explain: b('"S’étant aperçue que..." expresses her realization immediately preceding the corrective action.', '« S’étant aperçue que... » exprime la prise de conscience antérieure à l’action.'),
        },
      ),
      mc(
        P.form,
        ['Ayant examiné', 'Examinée', 'Après examiner', 'Étant examiné'],
        {
          fr: '___ l’ensemble des pièces justificatives, la commission a validé le versement de la bourse.',
          explain: b('"la commission" actively examined the documents ("les pièces justificatives" = COD) -> active compound participle "Ayant examiné".', '« la commission » a examiné un COD (« les pièces ») : il faut le participe composé actif « Ayant examiné ».'),
        },
      ),
      mc(
        P.form,
        ['pour avoir enfreint', 'pour enfreindre', 'après enfreindre', 'en enfreignant'],
        {
          fr: 'L’entreprise sous-traitante a été sanctionnée ___ les règles de sécurité sur deux chantiers précédents.',
          explain: b('Past reason explaining a sanction ("on two previous sites") requires past infinitive "pour avoir enfreint".', 'Le motif passé d’une sanction passée exige l’infinitif passé : « pour avoir enfreint ».'),
        },
      ),
      conj(
        'convaincre',
        PRES_IND,
        [['je', 'convaincs'], ['tu', 'convaincs'], ['il / elle', 'convainc'], ['nous', 'convainquons'], ['vous', 'convainquez'], ['ils / elles', 'convainquent']],
        { given: [0], explain: b('Notice silent -c in "il convainc" and -qu- before vowels in plural (convainquons, convainquent).', 'Notez le « c » final sans « t » à « il convainc » et « qu » devant voyelle au pluriel (convainquons, convainquent).') },
      ),
      dlg(
        b('Phone call: summarizing a municipal glitch concisely', 'Appel professionnel : résumer un incident avec concision'),
        b('Sophie calls Étienne from city hall to get the crisp executive timeline before the press briefing.', 'Sophie appelle Étienne depuis la mairie pour obtenir le résumé exact avant le point presse.'),
        [['Sophie', 'f2'], ['Étienne', 'm']],
        [
          [0, 'Étienne, le maire entre en conférence de presse dans cinq minutes. Comment résumes-tu la panne d’eau de ce matin ?', 'Étienne, the mayor goes into the press briefing in five minutes. How do you summarize this morning’s water outage?'],
          [1, {
            options: [
              'Très simple : ayant repéré la fuite dès cinq heures, nos équipes ont rétabli la pression après avoir isolé la conduite touchée.',
              'D’abord ils ont vu la fuite, ensuite ils ont réparé après fermer la conduite.',
              'Ayant repéré la fuite, l’eau est revenue tout de suite dans les maisons.',
            ],
            explain: b('Matches subjects cleanly ("nos équipes" spotted and restored) and uses "après avoir + PP".', 'Respecte l’accord des sujets (« nos équipes ») et emploie « après avoir isolé ».'),
          }],
          [0, 'Parfait. Et qu’avons-nous fait pour les écoles du secteur ?', 'Great. And what did we do for the district’s schools?'],
          [1, {
            options: [
              'Prévenues dès six heures trente, les directions d’école ont maintenu l’accueil tout en distribuant de l’eau en bouteille.',
              'Prévenu dès six heures trente, les directions ont distribué de l’eau.',
              'Après prévenir les écoles, l’eau en bouteille a été distribuée.',
            ],
            explain: b('Feminine plural agreement "Prévenues" matching "les directions d’école" + concise "tout en distribuant".', 'Accord féminin pluriel « Prévenues » avec « les directions d’école » + « tout en distribuant ».'),
          }],
          [0, 'Clair, précis et complet. Merci Étienne !', 'Clear, accurate, and complete. Thanks Étienne!'],
        ],
        true,
      ),
      gap(
        P.completeText,
        '___ plus tôt que prévu, les inspectrices ont relu le cahier des charges ___ rédigé leurs observations. Puis, après ___ entretenues avec le chef de chantier, elles ont validé la reprise.',
        [['Étant arrivées'], ['après avoir'], ['s’être']],
        {
          choices: [
            ['Étant arrivées', 'Étant arrivé', 'Ayant arrivées'],
            ['après avoir', 'après', 'pour'],
            ['s’être', 'avoir', 'être'],
          ],
          explain: b('1. Feminine plural subject "les inspectrices" + être -> Étant arrivées. 2. Completed prior drafting -> après avoir (+ rédigé). 3. Pronominal past infinitive "se entretenir" -> s’être entretenues.', '1. Sujet féminin pluriel avec être -> Étant arrivées. 2. Antériorité -> après avoir. 3. Verbe pronominal -> après s’être entretenues.'),
        },
      ),
      dict('Ayant mesuré l’ampleur des besoins, les élus ont voté une aide d’urgence sans tarder.'),
      say(
        'Après avoir consulté les habitants, la mairie a modifié le tracé tout en respectant le budget.',
        'After consulting residents, city hall modified the route while staying within budget.',
      ),
    ],
    [
      b('Always follow "après" with a past infinitive (après avoir vérifié, après être parti), never a present infinitive.', 'Faites toujours suivre « après » d’un infinitif passé (après avoir vérifié, après être parti).'),
      b('Agree "étant + PP" and apposed past participles (Prévenues, Convaincus) in gender and number with the main subject.', 'Accordez « étant + PP » et le participe apposé (Prévenues, Convaincus) avec le sujet principal.'),
      b('Use "pour avoir + PP" to state the past reason behind praise, gratitude, or sanction.', 'Employez « pour avoir + PP » pour exprimer le motif passé d’un remerciement ou d’une sanction.'),
    ],
    [
      ['un guichet d’appoint', b('temporary / overflow service booth', 'guichet ouvert en renfort ponctuel')],
      ['les pièces justificatives', b('supporting documents', 'documents prouvant une situation')],
      ['enfreindre', b('to breach / violate (a rule)', 'ne pas respecter une règle ou loi')],
      ['un rectificatif', b('official correction / erratum', 'texte corrigeant une information erronée')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-gr-15-l4-compression-and-section-b-clinic', 'tef26-gr-15-l4-atelier-concision-section-b'],
    b('Sentence compression & Section B editing clinic', 'Atelier de compression et édition section B'),
    b('Eliminate clunky "parce que / après que" filler, verify subtle agreements, and draft a crisp 205-255 word TEF Section B reader letter.', 'Supprimer les lourdeurs en « parce que / après que », sécuriser les accords et rédiger une lettre section B de 205 à 255 mots.'),
    [
      b('Compress causal and chronological clauses cleanly into participial and past-infinitive structures', 'Condenser causes et enchaînements temporels en participes et infinitifs passés'),
      b('Spot subtle faults in *après + present infinitive*, pronominal agreement, and dangling subjects', 'Repérer les fautes fines sur *après + infinitif présent*, accords pronominaux et ruptures de sujet'),
      b('Produce a complete 205-255 word Section B reader letter showcasing high-band syntactic economy', 'Rédiger une lettre complète de 205 à 255 mots illustrant l’économie syntaxique B2'),
    ],
    13,
    [
      tip(
        b('Three fast Section B compression upgrades', 'Trois réflexes pour alléger vos phrases en section B'),
        b(
          'When revising your Section B draft, spot and upgrade three verbose patterns:\n1. *Parce qu’ils estiment que ce tarif est injuste* -> **Estimant ce tarif injuste**.\n2. *Lorsqu’on soutient le sport tout en protégeant le budget* -> **Tout en soutenant le sport, ce choix protège le budget**.\n3. *Après qu’elles ont consulté les parents* -> **Après avoir consulté les parents**.',
          'À la relecture de votre lettre section B, allégez trois structures pesantes :\n1. *Parce qu’elles estiment que ce tarif est injuste* -> **Estimant ce tarif injuste**.\n2. *En même temps qu’il aide les familles, il protège le budget* -> **Tout en aidant les familles, ce plan préserve le budget**.\n3. *Après qu’elles ont consulté les parents* -> **Après avoir consulté les parents**.',
        ),
      ),
      trap(
        b('Ban *après + present infinitive* and careless "s’étant" agreements', 'Bannissez *après + infinitif présent* et surveillez l’accord avec « s’étant »'),
        b(
          'Even advanced learners slip under time pressure:\n- **WRONG**: *Après lire votre article...* / *Après finir les cours...*\n- **RIGHT**: ***Après avoir lu** votre article...* / ***Après avoir fini** les cours...*\nAlso note **s’étant rendu compte** (invariable "rendu" because *compte* is the COD, whereas **s’étant aperçue** agrees with feminine subject!).',
          'Même à un niveau avancé, deux pièges reviennent sous la pression du chrono :\n- **FAUX** : *Après lire votre article...* -> **JUSTE** : ***Après avoir lu** votre article...*\n- Attention aux pronominaux : **s’étant rendu compte** reste invariable (*rendu* a le COD *compte*), tandis que **s’étant aperçue** s’accorde avec un sujet féminin !',
        ),
      ),
      mc(
        P.form,
        ['Estimant', 'Ayant estimées', 'Pour estimer', 'Tout en estimé'],
        {
          fr: '« Parce qu’elles estiment que ce tarif nocturne est excessif, plusieurs associations demandent un plafonnement. » -> « ___ ce tarif nocturne excessif, plusieurs associations demandent un plafonnement. »',
          explain: b('Present simultaneous reason ("Parce qu’elles estiment") condenses directly into invariable present participle "Estimant".', 'La cause simultanée au présent (« Parce qu’elles estiment ») se condense en participe présent invariable : « Estimant ».'),
        },
      ),
      mc(
        P.form,
        ['Ébranlés', 'Ayant ébranlé', 'Ébranlant', 'Pour avoir ébranlé'],
        {
          fr: '___ par les témoignages précis des familles, les élus ont amendé l’article principal du projet.',
          explain: b('Passive sense ("who were moved by...") agreeing with masculine plural "les élus" -> apposed past participle "Ébranlés".', 'Sens passif (« qui ont été ébranlés par... ») accordé avec « les élus » : participe passé apposé « Ébranlés ».'),
        },
      ),
      sort(
        b('Sort each sentence into Sound B2 Economy or Faulty Construction.', 'Classez : économie syntaxique correcte ou construction fautive.'),
        [b('Sound B2 economy', 'Économie B2 correcte'), b('Faulty construction', 'Construction fautive')],
        [
          ['Après avoir entendu les riverains, le conseil a déplacé l’arrêt.', 0],
          ['Convaincues de l’utilité du tri, les écoles ont lancé le projet.', 0],
          ['Cette aide soutient l’emploi tout en réduisant les émissions.', 0],
          ['Après écouter les riverains, le conseil a modifié le tracé.', 1],
          ['Convaincu de l’utilité du tri, les écoles ont agi rapidement.', 1],
          ['En ouvrant la lettre, une nouvelle surprenante s’est révélée.', 1],
        ],
      ),
      gap(
        P.completeText,
        '___ le manque d’espace dans les écoles actuelles, la mairie a réagi ___ les avis des enseignants. ___ que la transition demande du temps, les parents souhaitent un calendrier clair.',
        [['Soulignant'], ['après avoir consulté'], ['Convaincus']],
        {
          choices: [
            ['Soulignant', 'Soulignante', 'Après souligner'],
            ['après avoir consulté', 'après consulter', 'en consultant déjà'],
            ['Convaincus', 'Convainquants', 'Ayant convaincus'],
          ],
          explain: b('1. Invariable present participle + COD "le manque" -> Soulignant. 2. Completed prior action after "après" -> après avoir consulté. 3. Apposed participle agreeing with masculine plural "les parents" -> Convaincus.', '1. Participe présent + COD -> Soulignant. 2. Antériorité -> après avoir consulté. 3. Participe apposé sur « les parents » -> Convaincus.'),
        },
      ),
      ord(
        P.order,
        'Estimant la réforme prématurée, plusieurs chercheurs demandent un délai.',
        {
          tr: b('Considering the reform premature, several researchers are requesting a delay.', 'Estimant la réforme prématurée, plusieurs chercheurs demandent un délai.'),
          extra: ['estiment', 'estimer'],
          explain: b('Opening participle "Estimant..." shares subject "plusieurs chercheurs" cleanly.', 'Le participe « Estimant... » partage le sujet « plusieurs chercheurs ».'),
        },
      ),
      dict('Tout en saluant l’ambition du plan, les syndicats regrettent d’avoir été prévenus si tard.'),
      write(
        b('Write a full TEF Section B reader letter (205-255 words)', 'Rédigez une lettre complète de section B (205-255 mots)'),
        b(
          'Newspaper prompt: « Pour alléger la fatigue des élèves, il faudrait généraliser la semaine scolaire de quatre jours dans toutes les écoles primaires. » Write a formal reader letter (205-255 words) with 3 arguments, 1 fair concession, and at least 4 syntactic-economy tools (tout en + -ant, participe présent, infinitif passé, participe apposé) with zero dangling subjects.',
          'Sujet de presse : « Il faudrait généraliser la semaine scolaire de quatre jours dans toutes les écoles primaires. » Rédigez une lettre formelle au journal (205-255 mots, 3 arguments, 1 concession nuancée, au moins 4 outils d’économie syntaxique sans aucune rupture de sujet).',
        ),
        205,
        255,
        [
          b('Formal newspaper salutation and closing formula', 'Appel formel et salutations finales'),
          b('Three distinct arguments + one balanced concession', 'Trois arguments distincts + une concession équilibrée'),
          b('At least 4 error-free economy tools (gérondif, participles, past infinitive, zero dangling subjects)', 'Au moins 4 outils d’économie syntaxique justes sans rupture de sujet'),
        ],
        'Madame, Monsieur,\n\nEn découvrant votre enquête sur le rythme scolaire de quatre jours, j’ai mesuré combien ce débat divise les familles et les enseignants. Tout en comprenant l’attachement de certains parents à une coupure au milieu de la semaine, généraliser quatre journées très chargées me semble nuire aux apprentissages.\n\nTout d’abord, concentrer le même programme sur quatre jours allonge excessivement le temps d’attention quotidien des plus jeunes. Plusieurs études chronobiologiques, analysant les courbes de vigilance, montrent une baisse nette de concentration en fin d’après-midi.\n\nPar ailleurs, supprimer la matinée du mercredi oblige de nombreuses familles à financer des activités privées coûteuses ou à multiplier les modes de garde informels.\n\nEnfin, après avoir observé plusieurs communes revenues aux quatre jours et demi, les directeurs d’école soulignent une meilleure régularité du travail matinal lorsque l’horaire reste étalé sur cinq matinées courtes.\n\nCertes, les trajets quotidiens fatiguent parfois les familles rurales, et certains personnels regrettent le manque de moyens pour les ateliers périscolaires. Convaincu qu’un aménagement local reste possible, j’estime toutefois préférable d’investir dans des activités gratuites le mercredi après-midi plutôt que d’alourdir les quatre autres journées.\n\nEn rééquilibrant ainsi la semaine, nous protégerons à la fois le repos et la réussite des élèves.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nÉtienne Girard',
        {
          phrases: [
            'En découvrant votre enquête...',
            'Tout en comprenant l’attachement...',
            'analysant les courbes de vigilance',
            'après avoir observé plusieurs communes',
            'Convaincu qu’un aménagement local...',
            'En rééquilibrant ainsi la semaine...',
          ],
          modelNote: b('Notice how every opening participle and gérondif links cleanly to the very next subject ("j’ai mesuré", "généraliser", "les directeurs", "j’estime", "nous protégerons").', 'Chaque participe et gérondif respecte strictement l’identité de sujet tout en évitant les répétitions de « quand » ou « parce que ».'),
        },
      ),
      say(
        'En réorganisant le calendrier scolaire tout en renforçant le périscolaire, on préserve la réussite de chaque élève.',
        'By reorganizing the school calendar while strengthening after-school care, we safeguard every pupil’s success.',
      ),
    ],
    [
      b('Always use "après avoir / être + past participle", never "après + present infinitive".', 'Employez toujours « après avoir / être + participe passé », jamais « après + infinitif présent ».'),
      b('Keep "s’étant rendu compte" invariable ("rendu"), while matching "Convaincus / Prévenues" to the main subject.', 'Laissez « s’étant rendu compte » invariable et accordez les participes apposés (Convaincus, Prévenues).'),
      b('Check every comma after an -ant or past-participle opener to confirm the subject matches.', 'Relisez juste après la virgule pour vérifier qu’aucune rupture de sujet ne s’est glissée.'),
    ],
    [
      ['la chronobiologie', b('chronobiology / study of biological rhythms', 'étude des rythmes biologiques et de l’attention')],
      ['le périscolaire', b('before/after-school care & activities', 'accueil et activités encadrées hors temps de classe')],
      ['un cahier des charges', b('project specifications / brief', 'document fixant exigences et objectifs d’un projet')],
      ['amender', b('to amend (a bill / text)', 'modifier un texte ou projet de loi')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-gr-15-l5-graded-tef-assignment', 'tef26-gr-15-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Syntactic Economy', 'Devoir noté type TEF : économie syntaxique'),
    b('Pass a complete timed TEF test covering CE press comprehension, single-play CO, Lexique & Structure traps, and concise writing.', 'Réussir l’évaluation chronométrée TEF : lecture CE, écoute unique CO, pièges de Lexique et Structure et paragraphe condensé.'),
    [
      b('Track multi-event timelines accurately across compressed CE and CO press clips', 'Suivre avec exactitude la chronologie de textes CE et CO très condensés'),
      b('Solve 30-second Lexique & Structure items on dangling subjects, -quant/-cant, and past infinitives', 'Résoudre en 30 s les pièges de rupture de sujet, -quant/-cant et infinitif passé'),
      b('Condense a wordy argument into a crisp 95-135 word B2 paragraph free of syntactic slips', 'Condenser un argument verbeux en un paragraphe B2 de 95 à 135 mots sans faute de syntaxe'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Economy & Precision Benchmark', 'Devoir noté type TEF : épreuve de concision et précision'),
        b(
          'Complete every graded item under exam pacing: **45 s** on the CE extract, **35 s** on the single-play CO report, **30 s** per Lexique & Structure question, and **95-135 words** on the final compression capstone. Zero negative marking applies in TEF 2026: inspect subject identity and -ant/-ent spelling before confirming.',
          'Enchaînez l’épreuve au rythme réel : **45 s** en CE, **35 s** en écoute unique CO, **30 s** par QCM de Lexique et Structure, puis **95 à 135 mots** pour le paragraphe final. Aucune pénalité pour erreur : vérifiez l’identité des sujets et l’orthographe en -ant/-ent avant de valider.',
        ),
      ),
      doc(
        DOC_L5_PRESS,
        b('What happened alongside keeping school meal prices unchanged for low-income families?', 'Que s’est-il passé parallèlement au maintien du prix du repas pour les familles modestes ?'),
        [
          b('Managers cut food waste by thirty percent while sourcing from local market gardeners.', 'Les gestionnaires ont réduit le gaspillage de trente pour cent en s’approvisionnant localement.'),
          b('Thirty schools left the local vegetable trial after one year.', 'Trente établissements ont quitté l’essai après un an.'),
          b('School chefs refused to adapt menus to seasonal harvests.', 'Les chefs cuisiniers ont refusé d’adapter les menus aux récoltes de saison.'),
          b('Meal prices doubled for families despite lower food waste.', 'Le prix des repas a doublé malgré la baisse du gaspillage.'),
        ],
        {
          timer: 45,
          explain: b('"Tout en maintenant le prix du repas inchangé... les gestionnaires ont réduit le gaspillage de trente pour cent" pairs the two concurrent outcomes.', '« Tout en maintenant le prix du repas inchangé... ont réduit le gaspillage de trente pour cent » montre les deux effets simultanés.'),
        },
      ),
      hear(
        'Après avoir testé le dispositif pendant six mois dans quatre quartiers pilotes, la métropole généralise le stationnement gratuit pour les vélos cargo tout en maintenant une tarification modérée pour les camionnettes électriques.',
        b('What policy is the metropolitan area rolling out citywide after its six-month trial?', 'Quelle mesure la métropole généralise-t-elle après son essai de six mois ?'),
        [
          b('Free parking for cargo bikes while keeping moderate rates for electric vans.', 'Le stationnement gratuit pour les vélos cargo tout en gardant un tarif modéré pour les camionnettes électriques.'),
          b('Free parking for electric vans while banning cargo bikes in four districts.', 'La gratuité pour les camionnettes électriques tout en interdisant les vélos cargo.'),
          b('Cancelling the six-month pilot due to high parking fees.', 'L’arrêt du dispositif pilote après six mois.'),
          b('Raising cargo-bike parking tariffs across four districts.', 'La hausse des tarifs de stationnement pour les vélos cargo.'),
        ],
        {
          timer: 35,
          voice: 'f2',
          explain: b('"Après avoir testé... généralise le stationnement gratuit pour les vélos cargo tout en maintenant une tarification modérée..." captures both parts.', '« Après avoir testé... généralise le stationnement gratuit pour les vélos cargo tout en maintenant un tarif modéré... » résume la décision.'),
        },
      ),
      mc(
        P.best,
        [
          'En consultant les archives municipales, j’ai découvert une ancienne carte détaillée du quartier.',
          'En consultant les archives municipales, une ancienne carte détaillée du quartier a été découverte.',
          'En consultant les archives municipales, la mairie semblait totalement méconnaissable.',
          'En consultant les archives municipales, les chiffres fiscaux manquaient clairement de précision.',
        ],
        {
          fr: 'Complétez la phrase sans créer de rupture de sujet : « En consultant les archives municipales, ___ »',
          timer: 30,
          explain: b('Only "j’ai découvert..." assigns the action of consulting archives to a human subject ("je") matching "En consultant".', 'Seul « j’ai découvert... » attribue la consultation des archives à un sujet humain cohérent (« je »).'),
        },
      ),
      mc(
        P.spelling,
        ['négligents', 'négligeants', 'négligent', 'négligeant'],
        {
          fr: 'Le jury a écarté ces projets industriels, les jugeant trop ___ sur le plan de la gestion de l’eau.',
          timer: 30,
          explain: b('Modifying plural "les" (= ces projets) after "jugeant trop..." requires the agreeing verbal adjective "négligents" (-ents, plural).', 'L’attribut du pronom pluriel « les » (= ces projets) après « jugeant trop » exige l’adjectif verbal accordé « négligents ».'),
        },
      ),
      mc(
        P.form,
        ['après avoir émis', 'après émettre', 'après ayant émis', 'pour émettre'],
        {
          fr: 'L’experte indépendante a quitté le conseil d’administration ___ de sérieuses réserves sur le budget.',
          timer: 30,
          explain: b('Action completed prior to leaving the board after "après" must use the past infinitive "après avoir émis".', 'L’action achevée avant le départ exige obligatoirement l’infinitif passé après « après » : « après avoir émis ».'),
        },
      ),
      conj(
        'entreprendre',
        PRES_IND,
        [['j’', 'entreprends'], ['tu', 'entreprends'], ['il / elle', 'entreprend'], ['nous', 'entreprenons'], ['vous', 'entreprenez'], ['ils / elles', 'entreprennent']],
        { given: [0], explain: b('Follows prendre: silent -d in "il entreprend", single -n- with nous/vous, double -nn- in "ils entreprennent".', 'Modèle de prendre : « d » final muet à « il entreprend », un seul « n » à nous/vous, « nn » à « ils entreprennent ».') },
      ),
      gap(
        P.completeText,
        'Ce quartier évolue ___ conservant son marché couvert. ___ les comptes annuels sans retard, le comité présente des résultats vraiment ___ pour obtenir la subvention régionale.',
        [['tout en'], ['Ayant vérifié'], ['convaincants']],
        {
          choices: [
            ['tout en', 'après', 'pour'],
            ['Ayant vérifié', 'Vérifiés', 'Après vérifier'],
            ['convaincants', 'convainquants', 'convainquant'],
          ],
          explain: b('1. Concessive simultaneity -> tout en. 2. Active prior verification with COD "les comptes" -> Ayant vérifié. 3. Adjective agreeing with "résultats" -> convaincants.', '1. Simultanéité -> tout en. 2. Antériorité active sur COD -> Ayant vérifié. 3. Adjectif sur « résultats » -> convaincants.'),
        },
      ),
      ord(
        P.order,
        'Ayant obtenu l’accord unanime, le comité lance l’appel à projets.',
        {
          tr: b('Having obtained unanimous approval, the committee is launching the call for projects.', 'Ayant obtenu l’accord unanime, le comité lance l’appel à projets.'),
          extra: ['obtenant', 'obtenir'],
          explain: b('Compound past participle "Ayant obtenu..." precedes the main action with matching subject "le comité".', 'Le participe composé « Ayant obtenu... » exprime l’antériorité avec le même sujet « le comité ».'),
        },
      ),
      dict('En multipliant les ateliers pratiques tout en réduisant la théorie, la formation devient plus motivante.'),
      write(
        b('Capstone: Compress into concise B2 syntax (95-135 words)', 'Tâche finale : condenser avec économie syntaxique (95-135 mots)'),
        b(
          'Condense the argument for expanding urban bike-sharing networks into one crisp 95-135 word Section B paragraph using en + -ant, tout en + -ant, one compound participle (ayant / étant + PP), and one past infinitive (après avoir + PP), with zero dangling subjects.',
          'Rédigez un paragraphe B2 très condensé (95 à 135 mots) en faveur des vélos en libre-service urbains en utilisant exactement en + -ant, tout en + -ant, un participe composé (ayant / étant + PP) et un infinitif passé (après avoir + PP), sans aucune rupture de sujet.',
        ),
        95,
        135,
        [
          b('Integrates en + -ant, tout en + -ant, ayant/étant + PP, and après avoir + PP cleanly', 'Intègre en + -ant, tout en + -ant, ayant/étant + PP et après avoir + PP avec justesse'),
          b('Zero dangling subjects and accurate -ant / -ent / participle agreement', 'Zéro rupture de sujet et accords rigoureux des participes'),
          b('Stays between 95 and 135 words with strong Section B persuasion', 'Longueur comprise entre 95 et 135 mots et argumentation solide'),
        ],
        'Déployer des vélos en libre-service dans les quartiers périphériques répond aux besoins quotidiens des actifs et des jeunes. En reliant directement les gares ferroviaires aux grandes zones d’emploi, ce réseau propre réduit l’usage de la voiture individuelle tout en restant abordable pour les étudiants. Ayant observé le succès durable des flottes à assistance électrique dans plusieurs métropoles européennes, les élus locaux constatent un report rapide des automobilistes sur les trajets courts. De plus, après avoir sécurisé les axes principaux par des pistes continues et bien éclairées, les communes voient chuter les incidents graves. Miser sur cette mobilité souple améliore donc la santé publique et fluidifie durablement la circulation urbaine.',
        {
          phrases: [
            'En reliant directement les gares...',
            'tout en restant abordable...',
            'Ayant observé le succès...',
            'après avoir sécurisé les axes principaux...',
          ],
          modelNote: b('Notice how every compressed opening matches its main subject directly: ce réseau (relie / reste), les élus (ont observé / constatent), les communes (ont sécurisé / voient chuter).', 'Chaque ouverture condensée renvoie exactement au sujet qui suit : ce réseau, les élus, les communes.'),
        },
      ),
    ],
    [
      b('Check every opening gérondif or participle against the main subject to eliminate dangling-subject errors.', 'Vérifiez toujours que le sujet de la proposition principale accomplit bien l’action du gérondif ou participe.'),
      b('Distinguish invariable action participles (-quant, -guant, -eant) from agreeing verbal adjectives (-cant, -gant, -ent).', 'Distinguez participes présents invariables et adjectifs verbaux accordés dans les paires pièges.'),
      b('Use ayant / étant + PP and après avoir / être + PP to compress prior causes and events cleanly.', 'Condensez l’antériorité grâce à ayant / étant + PP et après avoir / être + PP.'),
    ],
    [
      ['un maraîcher', b('market gardener / local vegetable grower', 'producteur local de légumes et fruits')],
      ['un vélo cargo', b('cargo bike', 'vélo équipé pour transporter charges ou enfants')],
      ['l’appel à projets', b('call for proposals / projects', 'invitation officielle à déposer des dossiers financés')],
      ['le report modal', b('shift to another mode of transport', 'passage de la voiture vers le train, le bus ou le vélo')],
    ],
  ),
];

export default lessons;
