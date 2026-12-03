import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Reach C2 / NCLC 11-12 mastery on TEF Expression Écrite Section B. You will deconstruct hidden premises in abstract civic prompts, deploy natural C2 syntax without falling into hypercorrections, execute a systematic 4-minute keyboard proofreading audit, and craft authoritative 220-248 word reader letters.',
    'Atteignez l’excellence C2 / NCLC 11-12 en section B de l’expression écrite du TEF. Vous apprendrez à déconstruire les postulats implicites des dilemmes abstraits, à manier la syntaxe C2 sans hypercorrection, à mener une relecture clavier méthodique en 4 minutes et à rédiger des tribunes de 220 à 248 mots.',
  ),
  outcomes: [
    b('Deconstruct hidden assumptions and false dichotomies in abstract C2 editorial prompts', 'Déconstruire postulats implicites et fausses dichotomies dans les sujets abstraits C2'),
    b('Use literary negation, adverbial inversion, and exact transitive verbs without hypercorrections', 'Manier négation soutenue, inversion adverbiale et transitivité exacte sans faute ni hypercorrection'),
    b('Execute a 4-minute keyboard audit catching agreements, accents, homophones, and mood slips', 'Appliquer une relecture en 4 passes ciblant accords, accents, homophones et modes verbaux'),
    b('Write polished 210-270 word C2 reader letters marked by intellectual authority and zero errors', 'Rédiger des lettres C2 de 210 à 270 mots alliant autorité intellectuelle et zéro faute'),
  ],
};

const DOC_DILEMME_PRECAUTION: Doc = {
  look: 'article',
  title: b('Tribune C2 : Principe de précaution et progrès', 'Tribune C2 : Principe de précaution et progrès'),
  text: '« Le principe de précaution, poussé à l’extrême, finit par paralyser la recherche scientifique et l’initiative collective. »\n- Cahier idées et sciences',
};

const DOC_HYPERCORRECTION: Doc = {
  look: 'letter',
  title: b('Brouillon à corriger : Trois fautes C2 subtiles', 'Brouillon à corriger : Trois fautes C2 subtiles'),
  text: '« Pour pallier à ce manque, la soi-disant réforme a été votée après qu’elle ait provoqué de vives réserves. »\nRepérez la seule reformulation entièrement irréprochable selon l’usage normatif C2.',
};

const DOC_AUDIT_CLAVIER: Doc = {
  look: 'letter',
  title: b('Extrait relu au clavier : Audit des 4 passes', 'Extrait relu au clavier : Audit des 4 passes'),
  text: '« Les garanties juridiques qu’elle a proposé ont du rassurer un public plutôt sceptique, mais les autorités se sont succédées sans trancher. »',
};

const DOC_SUJET_IA_OEUVRES: Doc = {
  look: 'article',
  title: b('Sujet d’atelier C2 : Création humaine et IA', 'Sujet d’atelier C2 : Création humaine et IA'),
  text: '« Les œuvres et articles générés par intelligence artificielle devraient être exclus de toute protection juridique et de tout concours public. »\nRédigez une tribune de lecteur de niveau C2 (210 à 270 mots).',
};

const DOC_EXAM_PRECAUTION_C2: Doc = {
  look: 'article',
  title: b('Sujet type TEF C2 : Précaution et initiative', 'Sujet type TEF C2 : Précaution et initiative'),
  text: '« Le principe de précaution, poussé à l’extrême, finit par paralyser la recherche scientifique et l’initiative collective. »\nRédigez une lettre argumentée au journal (210 à 270 mots) au niveau C2.',
};

const C = 'tef26-eeb-09';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eeb-09-l1-deconstructing-c2-premises', 'tef26-eeb-09-l1-deconstruire-les-postulats-c2'],
    b('Deconstructing hidden premises in C2 civic dilemmas', 'Déconstruire les postulats cachés des dilemmes C2'),
    b('Interrogate the prompt’s implicit assumption instead of accepting a forced binary debate.', 'Interroger le postulat caché de l’énoncé au lieu de rester prisonnier d’un débat binaire.'),
    [
      b('Understand what elevates a C1 reader letter into C2 intellectual authority', 'Comprendre ce qui hisse une lettre C1 au rang d’une tribune C2'),
      b('Spot false dichotomies, loaded qualifiers, and unstated definitions inside TEF prompts', 'Repérer fausses dichotomies, qualificatifs biaisés et définitions implicites dans le sujet'),
      b('Reframe abstract dilemmas around institutional criteria rather than slogans', 'Recadrer les dilemmes abstraits autour de critères institutionnels précis'),
    ],
    12,
    [
      exam(
        b('From C1 fluency to C2 / NCLC 11-12 authority', 'Passer de l’aisance C1 à l’autorité intellectuelle C2'),
        b(
          'A C1 candidate argues clearly for or against the prompt using strong transitions. A **C2 candidate goes one level deeper**: before taking sides, they examine **the prompt’s hidden premise** (e.g., exposing a false equivalence or redefining a vague term like *précaution* or *généré*), while maintaining **zero morphosyntactic flaws** across 210-270 words.',
          'Un candidat C1 défend clairement son camp avec de bonnes transitions. Le **candidat C2 va plus loin** : il interroge d’abord le **postulat implicite du sujet** (dénoncer une fausse symétrie, distinguer deux sens d’un mot comme *précaution* ou *généré*), tout en maintenant **zéro faute de langue** sur 210 à 270 mots.',
        ),
      ),
      card(
        b('Three C2 premise-deconstruction moves', 'Trois gestes intellectuels C2 face à un sujet abstrait'),
        b(
          'Use these three analytical moves to rise immediately above routine opinion writing:',
          'Appuyez-vous sur ces trois opérations conceptuelles pour dépasser le simple avis personnel :',
        ),
        {
          ex: [
            ['1. Dénouer la fausse dichotomie', b('Show why two supposedly opposing poles (e.g., precaution and innovation) actually enable each other.', 'Montrer comment deux termes opposés en apparence (précaution et progrès) se renforcent mutuellement.')],
            ['2. Requalifier l’objet du débat', b('Distinguish « assistance numérique » from « génération autonome sans apport humain ».', 'Distinguer « assistance technique » et « production autonome sans auteur humain ».')],
            ['3. Déplacer le critère vers la gouvernance', b('Ask *who bears accountability* and *under what verifiable threshold* rather than yes/no.', 'Déplacer la question vers *qui assume la responsabilité* et *selon quel seuil vérifiable*.')],
          ],
        },
      ),
      flash(
        b('C2 conceptual & analytical vocabulary', 'Lexique conceptuel et analytique C2'),
        [
          ['un postulat implicite', b('an unstated premise / assumption', 'affirmation non démontrée sur laquelle repose un raisonnement')],
          ['une fausse dichotomie', b('a false dichotomy', 'opposition artificielle réduisant un enjeu complexe à deux extrêmes')],
          ['dénaturer le débat', b('to distort / misframe the debate', 'fausser le sens véritable d’une question publique')],
          ['subordonner X à Y', b('to make X conditional upon Y', 'soumettre l’usage d’un moyen au respect d’une condition supérieure')],
          ['à l’aune de', b('measured against / in light of', 'selon le critère d’évaluation de')],
          ['tenir pour acquis', b('to take for granted', 'considérer comme évident sans examen critique')],
        ],
      ),
      doc(
        DOC_DILEMME_PRECAUTION,
        b('Which opening move best demonstrates C2 premise deconstruction on the precautionary principle?', 'Quelle entrée en matière illustre le mieux la déconstruction C2 du principe de précaution ?'),
        [
          b('It exposes the confusion between rational precaution (managing plausible scientific uncertainty) and sterile "zero-risk" paralysis.', 'Elle dénonce l’amalgame entre la précaution rationnelle, qui encadre l’incertitude scientifique, et la quête stérile du risque zéro.'),
          b('It agrees immediately that scientists never evaluate safety risks on their own.', 'Elle affirme aussitôt que les chercheurs ignorent volontairement tous les risques sanitaires.'),
          b('It lists three inventions from the nineteenth century without defining precaution.', 'Elle cite trois inventions du XIXe siècle sans définir le principe de précaution.'),
          b('It refuses to discuss science because the topic feels too abstract for a newspaper.', 'Elle refuse d’aborder la science jugée trop abstraite pour un courrier des lecteurs.'),
        ],
        {
          timer: 45,
          explain: b('By separating genuine precaution ("encadre l’incertitude") from its caricature ("quête stérile du risque zéro"), the writer reframes the whole debate cleanly.', 'Séparer précaution méthodique et caricature du risque zéro permet de dépasser l’alternative figée du sujet.'),
        },
      ),
      sort(
        b('Sort these analytical moves by level: C2 Conceptual Reframing vs Surface Binary Stance.', 'Classez ces gestes rédactionnels : Recadrage conceptuel C2 ou Réponse binaire ordinaire.'),
        [b('C2 conceptual reframing', 'Recadrage conceptuel C2'), b('Surface binary stance', 'Réponse binaire ordinaire')],
        [
          ['Confondre prudence scientifique et paralysie administrative revient à dénaturer le principe même.', 0],
          ['Je suis pour le progrès scientifique car la technologie rend la vie plus facile.', 1],
          ['Le terme « généré par IA » recouvre des réalités contraires selon le degré de direction humaine.', 0],
          ['L’intelligence artificielle est dangereuse parce que les ordinateurs vont remplacer tout le monde.', 1],
          ['L’enjeu consiste moins à interdire l’outil qu’à définir le seuil d’apport créatif protégé.', 0],
          ['Il faut donc choisir soit la liberté totale, soit l’arrêt complet des expériences.', 1],
        ],
      ),
      mc(
        P.best,
        [
          b('Plutôt que d’opposer en bloc création humaine et intelligence artificielle, encore faut-il distinguer l’outil d’assistance de l’automatisation intégrale sans intention d’auteur.', 'Plutôt que d’opposer en bloc création humaine et intelligence artificielle, encore faut-il distinguer l’outil d’assistance de l’automatisation intégrale sans intention d’auteur.'),
          b('L’intelligence artificielle écrit des poèmes très rapides et gagne beaucoup de concours aujourd’hui.', 'L’intelligence artificielle écrit des poèmes très rapides et gagne beaucoup de concours aujourd’hui.'),
          b('Il faut interdire aux artistes d’utiliser des ordinateurs s’ils veulent rester de vrais créateurs.', 'Il faut interdire aux artistes d’utiliser des ordinateurs s’ils veulent rester de vrais créateurs.'),
          b('Personnellement, j’aime mieux lire un article écrit par un journaliste humain qu’un robot.', 'Personnellement, j’aime mieux lire un article écrit par un journaliste humain qu’un robot.'),
        ],
        {
          fr: 'Quelle phrase pose le cadre conceptuel le plus juste au niveau C2 sur la création assistée ?',
          explain: b('Redefines the key boundary ("outil d’assistance" vs "automatisation intégrale sans intention d’auteur") via inverted C2 opener « encore faut-il ».', 'Pose la distinction juridique centrale entre assistance et automatisation intégrale grâce à « encore faut-il ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['ce texte oublie une distinction importante', 'ce postulat passe sous silence une distinction cardinale'],
          ['on ne peut pas juger sans regarder le résultat', 'il convient d’évaluer ce choix à l’aune de ses effets réels'],
          ['les deux idées peuvent marcher ensemble', 'loin de s’exclure, ces deux exigences se conditionnent mutuellement'],
          ['il faut d’abord savoir qui est responsable', 'encore convient-il de clarifier l’imputabilité juridique'],
          ['on mélange deux choses différentes', 'cet amalgame brouille deux ordres de réalité distincts'],
        ],
        true,
      ),
      gap(
        P.completeText,
        'Un tel ___ initial ___ le débat en présentant la vigilance scientifique comme l’ennemie du progrès, alors qu’elle ___ toute innovation durable à une évaluation rigoureuse.',
        [['postulat'], ['dénature'], ['subordonne']],
        {
          choices: [
            ['postulat', 'souhait', 'résultat'],
            ['dénature', 'confirme', 'invente'],
            ['subordonne', 'oppose', 'ferme'],
          ],
          explain: b('« Postulat » (premise), « dénature » (distorts), and « subordonne X à Y » (conditions X upon Y).', '« Postulat initial », « dénature le débat » et « subordonne à ».'),
        },
      ),
      ord(
        P.order,
        'Interroger le postulat du débat permet d’éviter une fausse symétrie .',
        {
          tr: b('Questioning the premise of the debate helps avoid a false symmetry.', 'Interroger le postulat du débat permet d’éviter une fausse symétrie.'),
          extra: ['toujours'],
          explain: b('Infinitive subject (« Interroger le postulat du débat ») + « permet de + infinitive ».', 'Sujet infinitif C2 ouvrant sur une clarification conceptuelle.'),
        },
      ),
      conj(
        'prévaloir',
        b('Present tense (prevailing over / carrying greater weight)', 'Présent (prévaloir : l’emporter sur, attention aux formes)'),
        [
          ['je', 'prévaux'],
          ['tu', 'prévaux'],
          ['il / elle', 'prévaut'],
          ['nous', 'prévalons'],
          ['vous', 'prévalez'],
          ['ils / elles', 'prévalent'],
        ],
        {
          given: [0, 3],
          explain: b('Like valoir in present indicative (il prévaut, ils prévalent). Note: in subjunctive, prévaloir is regular (qu’il prévale), unlike valoir (qu’il vaille)!', 'Au présent de l’indicatif, suit valoir (il prévaut, ils prévalent).'),
        },
      ),
      say(
        'Confondre vigilance méthodique et paralysie bureaucratique revient à dénaturer l’esprit même du principe de précaution.',
        b('Confusing methodical vigilance with bureaucratic paralysis amounts to distorting the very spirit of the precautionary principle.', 'Confondre vigilance méthodique et paralysie bureaucratique revient à dénaturer l’esprit même du principe de précaution.'),
        { tip: b('Deliver "revient à dénaturer" evenly with clear rhythm on "l’esprit même".', 'Articulez nettement « revient à dénaturer » avant de détacher « l’esprit même ». ') },
      ),
    ],
    [
      b('Challenge the prompt’s unstated assumption in paragraph 1 before presenting your three arguments.', 'Interrogez le postulat implicite du sujet dès le premier paragraphe avant d’exposer vos arguments.'),
      b('Replace binary yes/no framing by redefining key terms and setting verifiable institutional thresholds.', 'Dépassez le oui/non en requalifiant les notions clés et en fixant des critères concrets.'),
      b('Use crisp analytical connectors: à l’aune de, sous silence, loin de s’exclure.', 'Employez des outils conceptuels exacts : à l’aune de, passer sous silence, loin de s’exclure.'),
    ],
    [
      ['un postulat', b('a premise / assumed axiom', 'principe posé comme point de départ sans démonstration')],
      ['à l’aune de', b('measured against / by the yardstick of', 'en prenant comme critère de comparaison')],
      ['un amalgame', b('a conflation / false equating', 'confusion abusive de deux réalités distinctes')],
      ['l’imputabilité (f.)', b('legal accountability / attribution', 'possibilité d’attribuer clairement la responsabilité d’un acte')],
      ['dénaturer', b('to distort / misrepresent', 'altérer le sens ou l’esprit premier d’une notion')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eeb-09-l2-c2-syntax-and-hypercorrections', 'tef26-eeb-09-l2-syntaxe-c2-et-hypercorrections'],
    b('C2 syntactic mastery & zero hypercorrections', 'Syntaxe C2 : inversions, négations et fausses élégances'),
    b('Wield inverted adverbs and literary negation accurately while eliminating classic C2 hypercorrections.', 'Maîtriser inversions et négations soutenues tout en éliminant les pièges de fausse élégance.'),
    [
      b('Eliminate classic prestige traps: pallier à, soi-disant + object, après que + subjunctive, au jour d’aujourd’hui', 'Bannir les faux raffinements : pallier à, soi-disant inanimé, après que + subjonctif, au jour d’aujourd’hui'),
      b('Deploy C2 adverbial inversion (Aussi convient-il, Encore faudrait-il, Sans doute + -t-il)', 'Employer avec aisance l’inversion après adverbe initial (Aussi, Encore, Sans doute)'),
      b('Apply literary negative ne without « pas » (ne saurait, il n’est pas jusqu’à)', 'Maîtriser le « ne » littéraire sans « pas » (ne saurait, il n’est pas jusqu’à)'),
    ],
    12,
    [
      trap(
        b('Four prestige errors that betray false elegance at C2', 'Quatre pièges de « fausse élégance » au niveau C2'),
        b(
          'Even fluent writers lose C2 polish on four classic traps: **1. « pallier à »** -> **pallier + COD** (*pallier un manque*, never *pallier à*); **2. « soi-disant »** applies only to people who speak -> use **prétendu / prétendument** for concepts (*une prétendue neutralité*); **3. « après que + subjonctif »** -> normative C2 uses **après que + indicatif** (*après qu’elle a voté*); **4. « au jour d’aujourd’hui »** -> redundant pleonasm -> write **aujourd’hui / à ce jour**.',
          'Même d’excellents candidats perdent leur éclat C2 sur quatre pièges : **1. « pallier à »** -> toujours **pallier + COD** (*pallier une lacune*, jamais *pallier à*) ; **2. « soi-disant »** ne qualifie pas un objet ou une idée -> dites **prétendu / prétendument** ; **3. « après que + indicatif »** (et non subjonctif : *après qu’elle a été adoptée*) ; **4. « au jour d’aujourd’hui »** -> pléonasme lourd à remplacer par **à ce jour / aujourd’hui**.',
        ),
      ),
      tip(
        b('Three genuine C2 syntactic signatures', 'Trois vraies signatures syntaxiques du niveau C2'),
        b(
          'Use these sparingly (1-2 per essay) for unmistakable editorial poise: **1. Inverted consequence**: *Aussi convient-il de… / Encore faudrait-il que…*; **2. Literary modal negation**: *Cette précaution ne saurait tenir lieu de politique*; **3. Emphatic inclusion**: *Il n’est pas jusqu’aux chercheurs eux-mêmes qui ne réclament des repères.*',
          'Placez-en une ou deux par lettre avec naturel : **1. Inversion initiale** (*Aussi convient-il de… / Encore faudrait-il…*) ; **2. Négation soutenue sans « pas »** (*Cette garantie ne saurait suffire*) ; **3. Graduation C2** (*Il n’est pas jusqu’aux chercheurs qui ne reconnaissent…*).',
        ),
      ),
      flash(
        b('Normative C2 syntax & usage pairs', 'Couples syntaxiques et usages normatifs C2'),
        [
          ['pallier une lacune', b('to remedy / compensate for a gap (direct object, NO à)', 'compenser un manque (sans préposition « à »)')],
          ['prétendument neutre', b('supposedly / ostensibly neutral (not soi-disant)', 'présenté à tort comme neutre (remplace soi-disant pour un concept)')],
          ['après qu’il a établi', b('after he established (indicative, NOT subjunctive)', 'après que + indicatif (fait accompli réel)')],
          ['aussi convient-il de', b('therefore it is fitting to (inversion after aussi)', 'c’est pourquoi il convient de (+ inversion)')],
          ['ne saurait + inf.', b('cannot possibly / could hardly', 'ne peut en aucun cas (+ infinitif, sans « pas »)')],
          ['à fortiori', b('all the more so / even more clearly', 'à plus forte raison')],
        ],
      ),
      doc(
        DOC_HYPERCORRECTION,
        b('Which rewrite eliminates all three normative C2 usage flaws?', 'Quelle réécriture corrige intégralement les trois fautes normatives du brouillon ?'),
        [
          b('Pour pallier ce manque, la prétendue réforme a été votée après qu’elle a provoqué de vives réserves.', 'Pour pallier ce manque, la prétendue réforme a été votée après qu’elle a provoqué de vives réserves.'),
          b('Pour pallier à ce manque, la prétendue réforme a été votée après qu’elle ait provoqué de vives réserves.', 'Pour pallier à ce manque, la prétendue réforme a été votée après qu’elle ait provoqué de vives réserves.'),
          b('Pour pallier ce manque, la soi-disant réforme a été votée après qu’elle ait provoqué de vives réserves.', 'Pour pallier ce manque, la soi-disant réforme a été votée après qu’elle ait provoqué de vives réserves.'),
          b('Pour pallier à ce manque, la soi-disant réforme a été votée après qu’elle a provoqué de vives réserves.', 'Pour pallier à ce manque, la soi-disant réforme a été votée après qu’elle a provoqué de vives réserves.'),
        ],
        {
          timer: 45,
          explain: b('Fixes all three: direct transitive « pallier ce manque », « la prétendue réforme » (inanimate), and « après qu’elle a provoqué » (indicative).', 'Trois corrections exactes : pallier + COD direct, prétendue (inanimé) et après que + indicatif.'),
        },
      ),
      mc(
        P.form,
        [
          b('Des protocoles ouverts permettraient de pallier les biais d’évaluation sans retarder la recherche.', 'Des protocoles ouverts permettraient de pallier les biais d’évaluation sans retarder la recherche.'),
          b('Des protocoles ouverts permettraient de pallier aux biais d’évaluation sans retarder la recherche.', 'Des protocoles ouverts permettraient de pallier aux biais d’évaluation sans retarder la recherche.'),
          b('Des protocoles ouverts permettraient de remédier les biais d’évaluation sans retarder la recherche.', 'Des protocoles ouverts permettraient de remédier les biais d’évaluation sans retarder la recherche.'),
          b('Des protocoles ouverts permettraient d’obvier les biais d’évaluation sans retarder la recherche.', 'Des protocoles ouverts permettraient d’obvier les biais d’évaluation sans retarder la recherche.'),
        ],
        {
          explain: b('« Pallier » takes a direct object (pallier les biais), whereas « remédier à » and « obvier à » require « à »!', 'On écrit « pallier quelque chose » (COD direct), mais « remédier à » et « obvier à » !'),
        },
      ),
      sort(
        b('Sort these sentences into Flawless C2 Usage vs Subtle Trap / Hypercorrection.', 'Classez ces phrases : Usage C2 irréprochable ou Piège / hypercorrection.'),
        [b('Flawless C2 usage', 'Usage C2 irréprochable'), b('Subtle trap / hypercorrection', 'Piège / hypercorrection')],
        [
          ['Aussi convient-il de clarifier ces critères avant tout vote.', 0],
          ['Cette prétendue objectivité masque des choix politiques explicites.', 0],
          ['Au jour d’aujourd’hui, il faut pallier à ces graves retards.', 1],
          ['Cette loi a pris effet après que le comité a rendu son avis.', 0],
          ['Une soi-disant impartialité algorithmique trompe souvent le public.', 1],
          ['Les experts proposent de remédier ces failles par un contrôle annuel.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Afin de ___ cette faille, le législateur a revu une ___ neutralité algorithmique, ___ fait apparaître de sérieuses distorsions.',
        [['pallier'], ['prétendue'], ['après qu’elle a']],
        {
          choices: [
            ['pallier', 'pallier à', 'remédier'],
            ['prétendue', 'soi-disant', 'disant'],
            ['après qu’elle a', 'après qu’elle ait', 'malgré qu’elle a'],
          ],
          explain: b('Direct transitive « pallier cette faille », inanimate adjective « prétendue neutralité », and indicative « après qu’elle a fait apparaître ».', 'Pallier + COD, adjectif « prétendue » (neutre pour une notion) et indicatif après « après que ».'),
        },
      ),
      ord(
        P.order,
        'Encore faudrait-il ne pas confondre prudence méthodique et immobilisme craintif .',
        {
          tr: b('Still, one should not confuse methodical prudence with fearful paralysis.', 'Encore faudrait-il ne pas confondre prudence méthodique et immobilisme craintif.'),
          extra: ['jamais'],
          explain: b('Inverted initial adverb (« Encore faudrait-il ») + infinitive negative (« ne pas confondre X et Y »).', 'Inversion « Encore faudrait-il » suivie de la négation groupée devant l’infinitif (« ne pas confondre »).'),
        },
      ),
      pairs(
        P.match,
        [
          ['pallier à une erreur', 'pallier une erreur (transitif direct)'],
          ['une soi-disant réforme', 'une prétendue réforme (inanimé)'],
          ['au jour d’aujourd’hui', 'à ce jour / aujourd’hui'],
          ['après qu’il soit parti', 'après qu’il est parti (indicatif)'],
          ['malgré que cela coûte cher', 'bien que cela coûte cher'],
        ],
        true,
      ),
      conj(
        'exclure',
        b('Present tense (excluding from protection - watch -s, -s, -t endings!)', 'Présent (exclure : attention aux terminaisons -s, -s, -t)'),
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
          explain: b('Singular endings -s, -s, -t (il exclut). Also note the past participle: exclu, exclue (no t, unlike inclus/incluse!).', 'Singulier en -s, -s, -t (il exclut) ; participe passé sans t : exclu, exclue (à la différence d’inclus).'),
        },
      ),
      mc(
        P.best,
        [
          b('Sans doute l’innovation comporte-t-elle une part d’aléa ; encore convient-il de l’encadrer sans la stériliser.', 'Sans doute l’innovation comporte-t-elle une part d’aléa ; encore convient-il de l’encadrer sans la stériliser.'),
          b('Sans doute que l’innovation comporte une part d’aléa, alors il faut la contrôler.', 'Sans doute que l’innovation comporte une part d’aléa, alors il faut la contrôler.'),
          b('Aussi il convient de ne pas arrêter la science malgré que ça fasse peur.', 'Aussi il convient de ne pas arrêter la science malgré que ça fasse peur.'),
          b('Peut-être l’innovation elle est risquée, mais on doit quand même continuer.', 'Peut-être l’innovation elle est risquée, mais on doit quand même continuer.'),
        ],
        {
          fr: 'Quelle phrase manie avec naturel la double inversion adverbiale de niveau C2 ?',
          explain: b('Clean pronoun reprise inversion after « Sans doute » (« comporte-t-elle ») + consequence inversion « encore convient-il »; avoids spoken « Sans doute que ».', 'Double inversion fluide (« Sans doute… comporte-t-elle » et « encore convient-il »), évitant le familier « sans doute que ».'),
        },
      ),
    ],
    [
      b('Check transitive pairs rigorously: pallier quelque chose (NO à), remédier à, obvier à.', 'Vérifiez la construction exacte : pallier quelque chose (sans à), mais remédier à / obvier à.'),
      b('Reserve « soi-disant » for speaking humans; use « prétendu / prétendument » for laws or data.', 'Réservez « soi-disant » aux personnes ; employez « prétendu(e) » pour lois, études ou concepts.'),
      b('Use indicative after « après que » and clean inversion after initial « Aussi / Encore / Sans doute ».', 'Employez l’indicatif après « après que » et l’inversion après « Aussi / Encore / Sans doute » en tête de phrase.'),
    ],
    [
      ['pallier (une lacune)', b('to overcome / make up for (direct transitive)', 'remédier partiellement à (sans préposition « à »)')],
      ['prétendument', b('allegedly / ostensibly', 'de manière présentée à tort comme vraie')],
      ['l’immobilisme (m.)', b('stagnation / resistance to change', 'refus figé de toute évolution par crainte du risque')],
      ['un aléa', b('an unforeseen hazard / uncertainty', 'événement imprévisible comportant une part de risque')],
      ['à fortiori', b('all the more reason / even more so', 'à plus forte raison')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eeb-09-l3-four-minute-proofing-audit', 'tef26-eeb-09-l3-relecture-clavier-en-4-minutes'],
    b('The 4-minute TEF keyboard proofreading audit', 'Audit de relecture clavier en 4 minutes'),
    b('Run a disciplined 4-pass final check to eliminate agreement, homophone, accent, and tense slips before submitting.', 'Mener une relecture en 4 passes ciblées pour supprimer accords fautifs, homophones, accents et erreurs de temps.'),
    [
      b('Execute a 4-pass keyboard sweep in the final 4 minutes of TEF Writing', 'Appliquer le protocole en 4 passes durant les 4 dernières minutes de l’épreuve'),
      b('Catch silent traps: preceding COD agreement, invariable se sont succédé, dû vs du, -rai vs -rais', 'Repérer les fautes silencieuses : COD antéposé, se sont succédé invariable, dû/du, futur/conditionnel'),
      b('Practice live copy-editing in a senior-editor review dialogue', 'Pratiquer l’audit final en dialogue avec un rédacteur en chef'),
    ],
    13,
    [
      card(
        b('The 4-Pass Proofreading Audit (4 minutes)', 'La méthode des 4 passes en 4 minutes'),
        b(
          'Never reread passively from top to bottom looking for "anything wrong". Run **four rapid targeted sweeps** at minute 56-60: **Pass 1 (1 min): Verbs & Participles** (subject far from verb, *avoir* + preceding COD, *se sont succédé* invariable!). **Pass 2 (1 min): Homophones & Accents** (*à/a, où/ou, du/dû, plutôt/plus tôt*). **Pass 3 (1 min): Mood & Tense** (*-rai* future vs *-rais* conditional, *bien que* + subjunctive). **Pass 4 (1 min): Punctuation & Word Count** (spaces before `; : ? !`, 210-270 words).',
          'Ne relisez jamais passivement au hasard. Exécutez **quatre balayages ciblés** dans les 4 dernières minutes : **Passe 1 (1 min) : Verbes et participes** (sujet éloigné, COD placé avant *avoir*, *se sont succédé* invariable). **Passe 2 (1 min) : Homophones et accents** (*à/a, où/ou, du/dû, plutôt/plus tôt*). **Passe 3 (1 min) : Modes et temps** (*-rai* ou *-rais*, subjonctifs). **Passe 4 (1 min) : Ponctuation et volume**.',
        ),
      ),
      doc(
        DOC_AUDIT_CLAVIER,
        b('Which diagnosis accurately identifies all three hidden errors in this draft excerpt?', 'Quel diagnostic relève exactement les trois fautes cachées dans cet extrait ?'),
        [
          b('1. « proposé » should be feminine plural « proposées » (preceding COD « les garanties »); 2. « du » should carry circumflex « dû »; 3. « succédées » stays invariable « succédé ».', '1. « proposé » s’accorde avec « les garanties » -> « proposées » ; 2. « du » prend l’accent -> « dû » ; 3. « se sont succédé » reste invariable.'),
          b('1. « garanties » is masculine singular; 2. « plutôt » should be « plus tôt »; 3. « ont » should be « sont ».', '1. « garanties » est masculin singulier ; 2. « plutôt » doit devenir « plus tôt » ; 3. « ont » doit devenir « sont ».'),
          b('1. « sceptique » takes an s; 2. « trancher » needs -é; 3. « mais » must be replaced with « car ».', '1. « sceptique » prend un s ; 2. « trancher » prend un é ; 3. « mais » doit devenir « car ».'),
          b('The excerpt contains zero grammatical errors and passes C2 proofreading as written.', 'L’extrait ne contient aucune faute et passe tel quel au niveau C2.'),
        ],
        {
          timer: 50,
          explain: b('Three classic C2 traps caught: preceding COD « qu’ » = « les garanties juridiques » -> proposées; past participle of devoir -> dû; se succéder = succéder À quelqu’un -> invariable « succédé »!', 'Trois pièges classiques : COD féminin pluriel avant avoir (proposées), participe passé « dû » et verbe pronominal à COI sans accord (se sont succédé).'),
        },
      ),
      dlg(
        b('Final proofing desk: catching last-minute slips with Henri Moreau', 'Relecture finale : traquer les dernières fautes avec Henri Moreau'),
        b('Chief editor Henri Moreau reviews your final paragraph with 4 minutes left on the exam clock.', 'Le rédacteur en chef Henri Moreau relit votre dernier paragraphe à 4 minutes de la fin.'),
        [['Vous', 'f'], ['Henri Moreau', 'm']],
        [
          [0, 'Henri, j’ai relu le fond, mais il me reste quatre minutes pour sécuriser le zéro faute.', 'Henri, I reviewed the ideas, and I have four minutes left to guarantee zero typos.'],
          [1, 'Parfait : lancez d’abord la passe sur les participes passés. Vérifiez : « Les pistes qu’elle a exploré se sont multiplié. »', 'Perfect: start with the past-participle pass. Check: "Les pistes qu’elle a exploré se sont multiplié."'],
          [0, { options: ['Je corrige aussitôt : « les pistes qu’elle a explorées » (COD féminin pluriel avant avoir) et « se sont multipliées ».', 'Seul « explorées » change ; « se sont multiplié » reste toujours invariable.', 'Aucun des deux participes ne change car ils suivent des auxiliaires différents.'], explain: b('« Qu’ » refers to « les pistes » (f. pl. COD) -> explorées; « se multiplier » has direct reflexive pronoun -> multipliées.', '« Qu’ » = les pistes (COD antéposé -> explorées) ; « se multiplier » prend l’accord direct -> multipliées.') }],
          [1, 'Bien vu ! Deuxième passe, les temps et homophones : « Je préférerai plutôt des seuils clairs au cas ou la loi changerait. »', 'Sharp! Second pass, tenses and homophones: "Je préférerai plutôt des seuils clairs au cas ou la loi changerait."'],
          [0, { options: ['Il faut le conditionnel « Je préférerais » et l’accent grave « au cas où ».', 'Seul « plutôt » est faux et doit devenir « plus tôt ».', 'La phrase est parfaite : le futur simple « préférerai » convient avec « changerait ».'], explain: b('Hypothetical recommendation calls for conditional « Je préférerais » (-rais), and « au cas où » always carries a grave accent on ù.', 'Le vœu hypothétique demande le conditionnel « préférerais » (et non le futur) et « au cas où » prend toujours l’accent grave.'), }],
        ],
        false,
      ),
      dict(
        'Les réformes qu’elle a entreprises ont dû surmonter bien des résistances.',
        {
          voice: 'f',
          hint: b('Check preceding COD agreement on « entreprises » (f. pl.) and circumflex on « dû ».', 'Vérifiez l’accord « qu’elle a entreprises » (fém. pl.) et l’accent circonflexe sur « dû ».'),
        },
      ),
      mc(
        P.spelling,
        [
          b('Les commissions qui se sont succédé ont toutes confirmé la nécessité de critères vérifiables.', 'Les commissions qui se sont succédé ont toutes confirmé la nécessité de critères vérifiables.'),
          b('Les commissions qui se sont succédées ont toutes confirmé la nécessité de critères vérifiables.', 'Les commissions qui se sont succédées ont toutes confirmé la nécessité de critères vérifiables.'),
          b('Les commissions qui se sont succédés ont toutes confirmé la nécessité de critères vérifiables.', 'Les commissions qui se sont succédés ont toutes confirmé la nécessité de critères vérifiables.'),
          b('Les commissions qui s’ont succédé ont toutes confirmé la nécessité de critères vérifiables.', 'Les commissions qui s’ont succédé ont toutes confirmé la nécessité de critères vérifiables.'),
        ],
        {
          explain: b('One succède À quelqu’un (indirect object), never someone directly; therefore « se sont succédé » NEVER agrees!', 'On succède À quelqu’un (COI) : « se sont succédé » reste toujours invariable, même avec un sujet féminin pluriel.'),
        },
      ),
      gap(
        P.completeText,
        'Les experts ont ___ renoncer à une clause trop floue ; il importe ___ de fixer le seuil ___ commence la responsabilité éditoriale.',
        [['dû'], ['plutôt'], ['où']],
        {
          choices: [
            ['dû', 'du', 'dus'],
            ['plutôt', 'plus tôt', 'plus tard'],
            ['où', 'ou', 'dont'],
          ],
          explain: b('Past participle of devoir (masculine singular « dû »), preference adverb « plutôt » (rather, not time « plus tôt »), and place/point relative « où ».', 'Participe « dû » (accent circonflexe au masc. sing.), adverbe de préférence « plutôt » et relatif « où » (avec accent).'),
        },
      ),
      sort(
        b('Classify each sentence by the proofreading pass that detects its flaw (or mark Clean).', 'Classez chaque phrase selon la passe qui repère l’erreur (ou Zéro faute).'),
        [b('Participle / verb agreement', 'Accord verbe ou participe'), b('Accent / homophone / -rais', 'Accent, homophone ou -rais'), b('Clean - zero error', 'Zéro faute')],
        [
          ['Les mesures que ce texte a prévu restent inappliquées.', 0],
          ['Je souhaiterai plutôt élargir ce comité avant l’été.', 1],
          ['Ces garanties se sont révélées indispensables dès la première année.', 2],
          ['Cette réforme aurait du inclure un volet éducatif clair.', 1],
          ['Plusieurs rapports se sont succédés sans provoquer de réforme.', 0],
          ['Tout porte à croire que cette distinction prévaudra à long terme.', 2],
        ],
      ),
      ord(
        P.order,
        'Les garanties que le comité a exigées demeurent encore trop timides .',
        {
          tr: b('The guarantees that the committee demanded still remain too timid.', 'Les garanties que le comité a exigées demeurent encore trop timides.'),
          extra: ['toujours'],
          explain: b('Feminine plural COD (« Les garanties que ») governs agreement on « exigées », and plural subject governs « demeurent ».', 'Accord féminin pluriel sur « exigées » (COD antéposé) et verbe au pluriel « demeurent ».'),
        },
      ),
      conj(
        'satisfaire',
        b('Present tense (conjugated like faire - watch vous satisfaites!)', 'Présent (comme faire : attention à vous satisfaites !)'),
        [
          ['je', 'satisfais'],
          ['tu', 'satisfais'],
          ['il / elle', 'satisfait'],
          ['nous', 'satisfaisons'],
          ['vous', 'satisfaites'],
          ['ils / elles', 'satisfont'],
        ],
        {
          given: [0, 3],
          explain: b('Watch 2nd plural « vous satisfaites » (NOT satisfaisez) and 3rd plural « ils satisfont »!', 'Attention : « vous satisfaites » (et jamais satisfaisez) et « ils satisfont ».'),
        },
      ),
      say(
        'Je privilégierais plutôt un contrôle indépendant au cas où des dérives apparaîtraient.',
        b('I would rather favor an independent check in case abuses were to appear.', 'Je privilégierais plutôt un contrôle indépendant au cas où des dérives apparaîtraient.'),
        { tip: b('Note the conditional -rais + imperfect subjunctive/conditional sequence with « au cas où ».', 'Soignez le conditionnel « privilégierais » et la liaison fluide sur « un contrôle indépendant ». ') },
      ),
    ],
    [
      b('Run 4 separate 1-minute scans instead of 1 vague read: agreements, accents/homophones, moods/tenses, punctuation.', 'Exécutez 4 balayages ciblés d’une minute : accords, accents/homophones, temps/modes, ponctuation.'),
      b('Remember key C2 agreement anchors: « les mesures qu’on a prises », « se sont succédé » (invariable), « dû » (m. sg. only).', 'Retenez les classiques : « qu’on a prises », « se sont succédé » invariable, « dû » au masculin singulier.'),
      b('Verify -rai (future certainty) vs -rais (conditional proposal) on every recommendation verb.', 'Vérifiez chaque terminaison en -rai (futur) ou -rais (conditionnel) dans vos propositions.'),
    ],
    [
      ['se succéder', b('to follow one another (invariable past participle)', 'venir l’un après l’autre (participe passé invariable)')],
      ['plutôt vs plus tôt', b('rather (preference) vs earlier (time)', 'de préférence (plutôt) contre avant l’heure (plus tôt)')],
      ['dû / due / dus', b('owed / had to (circumflex only on m. sg. dû)', 'participe de devoir (accent uniquement sur dû au masc. sing.)')],
      ['un COD antéposé', b('a direct object placed before avoir', 'complément d’objet direct placé avant le verbe avec avoir')],
      ['sceptique', b('skeptical (note sc- spelling)', 'qui doute avec esprit critique (orthographe sc-)')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eeb-09-l4-guided-c2-tribune-ai-authorship', 'tef26-eeb-09-l4-atelier-tribune-ia-et-creation'],
    b('Guided workshop: C2 editorial on AI & authorship', 'Atelier C2 : tribune sur l’IA, les œuvres et la presse'),
    b('Apply premise deconstruction, C2 syntax, and 4-pass proofing to a 220-248 word letter on AI authorship.', 'Appliquer déconstruction du postulat, syntaxe C2 et relecture en 4 passes sur le sujet de l’IA et des œuvres.'),
    [
      b('Deconstruct the vague label « généré par IA » into assisted creativity vs autonomous output', 'Déconstruire le terme flou « généré par IA » entre assistance humaine et production autonome'),
      b('Polish draft sentences by stripping hypercorrections and agreement errors', 'Corriger hypercorrections et accords délicats sur un brouillon C2'),
      b('Write and self-audit a 210-270 word C2 reader letter on AI copyright and public contests', 'Rédiger et auditer une tribune C2 de 210 à 270 mots sur l’IA, le droit d’auteur et les concours'),
    ],
    13,
    [
      tip(
        b('Time budget for a zero-error C2 Section B essay', 'Répartition du temps pour une tribune C2 zéro faute'),
        b(
          'On exam day, devote **3 minutes** to deconstructing the prompt’s hidden premise and listing 3 distinct angles, **26 minutes** to drafting cleanly within **220-248 words**, and **4 full minutes** to your **4-pass keyboard proofing audit**.',
          'Le jour J, consacrez **3 minutes** à déconstruire le postulat et poser 3 angles distincts, **26 minutes** à rédiger entre **220 et 248 mots**, puis **4 minutes pleines** à votre **audit de relecture en 4 passes**.',
        ),
      ),
      doc(
        DOC_SUJET_IA_OEUVRES,
        b('Which conceptual reframing lifts an essay on AI works and journalism directly to C2?', 'Quel recadrage conceptuel place immédiatement le devoir sur l’IA au niveau C2 ?'),
        [
          b('Separating mere machine automation (unworthy of authorship protection) from human-directed works using AI as a subordinate tool, while mandating clear public disclosure.', 'Distinguer l’automatisation sans apport humain, exclue du droit d’auteur, de l’œuvre dirigée par un créateur humain, tout en imposant une traçabilité transparente au public.'),
          b('Saying that computers think just like poets and deserve full legal salaries.', 'Affirmer que les ordinateurs pensent comme des poètes et méritent un salaire légal.'),
          b('Banning artists from touching any digital camera or word processor in contests.', 'Interdire aux artistes tout appareil numérique ou traitement de texte dans les concours.'),
          b('Stating simply that AI helps students finish homework faster than ten years ago.', 'Rappeler simplement que l’IA aide les étudiants à travailler plus vite qu’il y a dix ans.'),
        ],
        {
          timer: 45,
          explain: b('Splits the false monolith ("œuvres générées par IA") cleanly along human editorial control + transparent public accountability.', 'Brise le bloc uniforme de l’énoncé pour fixer deux critères juridiques nets : direction créative humaine et transparence.'),
        },
      ),
      pairs(
        P.match,
        [
          ['on ne sait plus qui a vraiment écrit le texte', 'la dilution de l’imputabilité éditoriale menace la confiance du lecteur'],
          ['il faut dire quand une machine a aidé', 'une obligation stricte de traçabilité doit signaler toute contribution synthétique'],
          ['l’artiste garde quand même le contrôle de son idée', 'l’apport créatif humain demeure déterminant lorsque l’outil reste subordonné'],
          ['les jeunes artistes risquent de ne plus pouvoir vivre', 'la valeur du travail original risque d’être érodée par une concurrence automatisée'],
        ],
        true,
      ),
      gap(
        P.completeText,
        'Sans ___ l’esprit même du droit d’auteur, la protection juridique doit rester ___ à une maîtrise humaine attestée et s’accompagner d’une ___ explicite auprès du public.',
        [['dénaturer'], ['subordonnée'], ['traçabilité']],
        {
          choices: [
            ['dénaturer', 'confirmer', 'pallier à'],
            ['subordonnée', 'hostile', 'indifférente'],
            ['traçabilité', 'censure', 'impunité'],
          ],
          explain: b('« Sans dénaturer » (without distorting), feminine singular « subordonnée à » (referring to la protection), and « traçabilité explicite ».', '« Sans dénaturer l’esprit », accord féminin « subordonnée à » et « traçabilité explicite ».'),
        },
      ),
      ord(
        P.order,
        'L’assistance technique ne saurait effacer l’exigence de transparence envers le lecteur .',
        {
          tr: b('Technical assistance cannot erase the requirement of transparency toward the reader.', 'L’assistance technique ne saurait effacer l’exigence de transparence envers le lecteur.'),
          extra: ['jamais'],
          explain: b('Subject (« L’assistance technique ») + formal negative modal (« ne saurait effacer ») + object phrase.', 'Négation soutenue « ne saurait » sans « pas » affirmant une limite éthique nette.'),
        },
      ),
      mc(
        P.spelling,
        [
          b('Les décisions que le jury a prises visent à pallier l’opacité des sources, après que la presse a publié sa charte.', 'Les décisions que le jury a prises visent à pallier l’opacité des sources, après que la presse a publié sa charte.'),
          b('Les décisions que le jury a pris visent à pallier à l’opacité des sources, après que la presse ait publié sa charte.', 'Les décisions que le jury a pris visent à pallier à l’opacité des sources, après que la presse ait publié sa charte.'),
          b('Les décisions que le jury a prises visent à pallier à l’opacité des sources, après que la presse a publié sa charte.', 'Les décisions que le jury a prises visent à pallier à l’opacité des sources, après que la presse a publié sa charte.'),
          b('Les décisions que le jury a prises visent à pallier l’opacité des sources, après que la presse ait publié sa charte.', 'Les décisions que le jury a prises visent à pallier l’opacité des sources, après que la presse ait publié sa charte.'),
        ],
        {
          fr: 'Passe de relecture C2 : quelle phrase est la seule entièrement irréprochable ?',
          explain: b('Checks three C2 rules simultaneously: preceding COD agreement (« prises »), transitive « pallier l’opacité » (no à), and indicative « après que… a publié ».', 'Réunit les trois justesses : accord COD antéposé (prises), pallier + COD direct et indicatif après « après que ».'),
        },
      ),
      sort(
        b('Audit these snippets for a C2 AI-authorship editorial.', 'Auditez ces extraits pour une tribune C2 sur l’IA et la création.'),
        [b('Deconstructs prompt premise', 'Déconstruit le postulat'), b('Clear legal/ethical standard', 'Critère juridique ou éthique net'), b('Trap / cliché to cut', 'Piège ou cliché à retirer')],
        [
          ['Le qualificatif « généré par IA » confond l’automatisme intégral et l’assistance ciblée.', 0],
          ['La protection juridique exige une intention créative humaine identifiable et responsable.', 1],
          ['Au jour d’aujourd’hui, cette soi-disant intelligence va pallier à tous les métiers.', 2],
          ['Dans la presse, la mention de synthèse conditionne la confiance démocratique.', 1],
          ['Exclure aveuglément tout outil numérique pénaliserait aussi le montage ou la correction.', 0],
          ['En conclusion, les robots ne ressentent aucune émotion dans leur cœur.', 2],
        ],
      ),
      write(
        b('C2 Editorial Letter: AI Authorship & Contests (210-270 words)', 'Tribune C2 : IA, protection et concours (210-270 mots)'),
        b('Write a C2 formal reader letter (210-270 words) reacting to: « Les œuvres et articles générés par intelligence artificielle devraient être exclus de toute protection juridique et de tout concours public. » Deconstruct the prompt’s umbrella term, deploy natural C2 syntax without hypercorrections, provide concrete examples, and run your 4-pass check.', 'Rédigez une lettre C2 irréprochable (210-270 mots) en réaction à l’exclusion des œuvres et articles générés par IA de toute protection juridique et de tout concours public. Déconstruisez le postulat, soignez la syntaxe C2, illustrez concrètement et appliquez la relecture en 4 passes.'),
        210,
        270,
        [
          b('Deconstructs « généré par IA » (full automation vs human-directed assistance)', 'Déconstruit le flou de « généré par IA » (automatisme vs outil maîtrisé)'),
          b('At least one clean C2 syntactic signature (inversion or literary ne saurait)', 'Syntaxe C2 maîtrisée (inversion ou « ne saurait ») sans aucune hypercorrection'),
          b('Concrete examples across press accountability and creative contests', 'Exemples concrets dans la presse et les concours artistiques'),
          b('4-pass proofreading verified; strictly 210-270 words', 'Relecture 4 passes effectuée et volume strict entre 210 et 270 mots'),
        ],
        'Madame, Monsieur,\n\nProposer d’exclure les productions issues d’intelligence artificielle de toute protection juridique et des concours publics répond à un souci légitime : défendre la valeur de la création humaine. Ce principe suppose toutefois de déconstruire une expression devenue trop floue.\n\nSous le vocable « généré par IA » se mêlent deux réalités contraires. Confier la rédaction entière d’un article ou d’un visuel à un simple mot-clé automatisé relève d’une synthèse statistique dépourvue d’auteur véritable. En revanche, un photographe ou un chercheur mobilisant un logiciel comme outil de retouche ou de tri conserve pleinement la maîtrise conceptuelle de son œuvre.\n\nC’est à l’aune de cette direction humaine que le droit devrait trancher. Réserver le droit d’auteur et les prix publics aux créations attestant un apport intellectuel déterminant éviterait qu’une production industrielle massive n’évince le travail patient des journalistes ou des illustrateurs indépendants.\n\nEncore faudrait-il pallier l’opacité actuelle par une obligation stricte de transparence éditoriale. Dans la presse écrite comme visuelle, mentionner explicitement toute séquence synthétique protège la confiance durable du lecteur et clarifie la responsabilité en cas d’erreur factuelle. De même, les jurys gagneraient à exiger les étapes successives de conception.\n\nAussi convient-il moins de bannir aveuglément l’outil numérique que de subordonner protection et récompenses à une empreinte humaine vérifiable et honnête.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nHélène Vasseur',
        {
          phrases: [
            'suppose toutefois de déconstruire',
            'Sous le vocable',
            'C’est à l’aune de',
            'Encore faudrait-il pallier',
            'Aussi convient-il moins de',
            'Veuillez agréer, Madame, Monsieur,',
          ],
          modelNote: b('C2 model highlights: deconstructs "généré par IA" into two opposite realities, uses "à l’aune de", "Encore faudrait-il pallier" (transitive direct), "Aussi convient-il moins de… que de…", concrete journalism & jury examples, zero mechanical templates.', 'Atouts C2 : déconstruction du terme parapluie, critère juridique d’apport humain, transitivité exacte de « pallier », double inversion élégante et exemples concrets.'),
        },
      ),
      conj(
        'reconnaître',
        b('Present tense (recognizing human authorship - watch circumflex on î!)', 'Présent (reconnaître : attention à l’accent circonflexe sur î)'),
        [
          ['je', 'reconnais'],
          ['tu', 'reconnais'],
          ['il / elle', 'reconnaît'],
          ['nous', 'reconnaissons'],
          ['vous', 'reconnaissez'],
          ['ils / elles', 'reconnaissent'],
        ],
        {
          given: [0, 3],
          explain: b('Traditional spelling retains the circumflex î before t: il/elle reconnaît.', 'L’orthographe traditionnelle conserve le î devant le t : il/elle reconnaît.'),
        },
      ),
      say(
        'Aussi convient-il moins d’interdire l’outil que de subordonner toute reconnaissance juridique à l’empreinte humaine.',
        b('Therefore it is less a matter of banning the tool than of conditioning any legal recognition upon human imprint.', 'Aussi convient-il moins d’interdire l’outil que de subordonner toute reconnaissance juridique à l’empreinte humaine.'),
        { tip: b('Keep a crisp editorial pause before "que de subordonner".', 'Marquez une légère respiration avant « que de subordonner » pour poser la hiérarchie.') },
      ),
    ],
    [
      b('Split umbrella terms inside C2 prompts (« généré par IA », « progrès ») into distinct categories immediately.', 'Scindez dès l’introduction les notions trop larges du sujet en catégories juridiques ou éthiques précises.'),
      b('Check « pallier + COD », « aussi convient-il », and « il reconnaît » during your 4-pass audit.', 'Contrôlez « pallier + COD », « aussi convient-il » et « il reconnaît » lors des 4 passes.'),
      b('Ground abstract principles (authorship, editorial trust) in concrete institutional checks (design drafts, labeling).', 'Ancrez les principes abstraits dans des preuves concrètes (étapes de conception, mention au lecteur).'),
    ],
    [
      ['sous le vocable', b('under the term / label', 'sous l’appellation générale de')],
      ['évincer', b('to crowd out / supplant', 'écarter ou remplacer progressivement d’un espace')],
      ['l’empreinte humaine', b('human creative imprint', 'marque personnelle attestant d’un choix conscient d’auteur')],
      ['une synthèse statistique', b('a statistical synthesis', 'assemblage probabiliste sans intention propre')],
      ['subordonner à', b('to make contingent upon', 'faire dépendre obligatoirement d’une condition')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eeb-09-l5-devoir-note-tef', 'tef26-eeb-09-l5-devoir-note-tef'],
    b('Graded TEF Assignment: C2 Editorial Mastery & Audit', 'Devoir noté type TEF : maîtrise C2 et audit final'),
    b('Pass your final C2 TEF Section B benchmark on the precautionary principle with zero-error proofing.', 'Réussir l’épreuve finale C2 de section B sur le principe de précaution avec relecture zéro faute.'),
    [
      b('Pass timed C2 syntax, hypercorrection, and agreement audits under exam pressure', 'Valider syntaxe C2, absence d’hypercorrection et accords sous pression chronométrée'),
      b('Write a 210-270 word C2 reader letter on precaution, scientific uncertainty, and collective initiative', 'Rédiger une tribune C2 de 210 à 270 mots sur précaution, science et initiative collective'),
      b('Execute all 4 proofing passes so the final submission is spotless', 'Exécuter les 4 passes finales pour rendre un texte sans faute'),
    ],
    15,
    [
      exam(
        b('Graded TEF C2 Assignment: Editorial Mastery & Proofing', 'Devoir noté type TEF C2 : Tribune et audit final'),
        b(
          '**Final TEF C2 Protocol**: Clear all timed diagnostic checkpoints (zero penalty on MCQs), then produce your **210-270 word C2 reader letter** on the precautionary principle. Leave **4 full minutes** at the end for your **4-pass keyboard audit** (agreements, homophones/accents, moods/tenses, punctuation/count).',
          '**Protocole final TEF C2** : validez les contrôles chronométrés, puis rédigez votre **tribune C2 de 210 à 270 mots** sur le principe de précaution. Conservez **4 minutes complètes** pour exécuter les **4 passes de relecture** (accords, homophones/accents, modes/temps, ponctuation/volume).',
        ),
      ),
      doc(
        DOC_EXAM_PRECAUTION_C2,
        b('Which thesis best reframes the precautionary-principle dilemma at C2 level?', 'Quelle thèse recadre avec le plus de finesse C2 le débat sur le principe de précaution ?'),
        [
          b('Rather than opposing precaution and research, the essay must distinguish proportionate risk governance (which guides safe innovation) from bureaucratic zero-risk paralysis.', 'Plutôt que d’opposer précaution et recherche, il convient de distinguer la gouvernance proportionnée de l’incertitude, qui sécurise l’innovation, de l’illusion paralysante du risque zéro.'),
          b('All scientific research should pause until every conceivable consequence is known with 100% certainty.', 'Toute recherche scientifique doit s’arrêter tant que chaque conséquence future n’est pas certaine à 100 %.'),
          b('Governments should abolish every safety review so inventors can launch untested products freely.', 'Les États doivent supprimer tout contrôle de sécurité afin que chacun lance librement tout produit.'),
          b('The precautionary principle is a modern phrase invented solely to stop progress everywhere.', 'Le principe de précaution est une formule récente inventée uniquement pour bloquer tout progrès.'),
        ],
        {
          timer: 45,
          explain: b('Refuses the false clash by distinguishing proportionate scientific governance ("gouvernance proportionnée") from zero-risk absolutism.', 'Écarte le faux conflit en séparant gestion proportionnée du doute scientifique et paralysie du risque zéro.'),
        },
      ),
      mc(
        P.best,
        [
          b('Pour pallier l’incertitude initiale, le protocole a été revu après que la commission a publié ses premiers essais.', 'Pour pallier l’incertitude initiale, le protocole a été revu après que la commission a publié ses premiers essais.'),
          b('Pour pallier à l’incertitude initiale, le protocole a été revu après que la commission ait publié ses premiers essais.', 'Pour pallier à l’incertitude initiale, le protocole a été revu après que la commission ait publié ses premiers essais.'),
          b('Pour pallier cette soi-disant incertitude, le protocole a été revu après que la commission ait publié ses essais.', 'Pour pallier cette soi-disant incertitude, le protocole a été revu après que la commission ait publié ses essais.'),
          b('Au jour d’aujourd’hui, ce protocole pallie à toutes les incertitudes scientifiques connues.', 'Au jour d’aujourd’hui, ce protocole pallie à toutes les incertitudes scientifiques connues.'),
        ],
        {
          fr: 'Audit syntaxique C2 : quelle phrase évite absolument toutes les fausses élégances ?',
          timer: 40,
          explain: b('Only Option 1 uses direct transitive « pallier l’incertitude », avoids « soi-disant » / « au jour d’aujourd’hui », and puts « après que » in the indicative.', 'Seule la première phrase respecte pallier + COD, rejette les pléonasmes et garde l’indicatif après « après que ».'),
        },
      ),
      mc(
        P.spelling,
        [
          b('Les alertes que ces laboratoires ont émises ont dû être croisées avec des études de terrain.', 'Les alertes que ces laboratoires ont émises ont dû être croisées avec des études de terrain.'),
          b('Les alertes que ces laboratoires ont émis ont du être croisées avec des études de terrain.', 'Les alertes que ces laboratoires ont émis ont du être croisées avec des études de terrain.'),
          b('Les alertes que ces laboratoires ont émises ont du être croisées avec des études de terrain.', 'Les alertes que ces laboratoires ont émises ont du être croisées avec des études de terrain.'),
          b('Les alertes que ces laboratoires se sont émis ont dû être croisées avec des études de terrain.', 'Les alertes que ces laboratoires se sont émis ont dû être croisées avec des études de terrain.'),
        ],
        {
          fr: 'Passe d’audit n° 1 & 2 : choisissez la phrase à l’accord et aux accents irréprochables.',
          timer: 40,
          explain: b('« Les alertes que… ont émises » (f. pl. preceding COD) + « ont dû » (circumflex on m. sg. participle of devoir) + passive « croisées » (f. pl.).', 'Accord fém. pl. sur « émises » (COD antéposé « les alertes »), accent sur « dû » et accord passif « croisées ».'),
        },
      ),
      gap(
        P.completeText,
        'Jugé ___ critères scientifiques sérieux, ce principe ne ___ légitimer l’inaction dès lors qu’une révision régulière garantit une décision ___ .',
        [['à l’aune de'], ['saurait'], ['éclairée']],
        {
          choices: [
            ['à l’aune de', 'malgré que', 'à cause'],
            ['saurait', 'sait', 'devra'],
            ['éclairée', 'paralysée', 'craintive'],
          ],
          explain: b('« À l’aune de » (measured against), formal negation « ne saurait légitimer », and feminine singular agreement « décision éclairée ».', '« À l’aune de », négation soutenue « ne saurait » et accord « une décision éclairée ».'),
        },
      ),
      ord(
        P.order,
        'Aussi convient-il de distinguer vigilance rationnelle et frilosité systématique .',
        {
          tr: b('Therefore it is fitting to distinguish rational vigilance from systematic timidity.', 'Aussi convient-il de distinguer vigilance rationnelle et frilosité systématique.'),
          extra: ['jamais'],
          explain: b('Initial adverb « Aussi » triggers inversion « convient-il », balancing two crisp abstract noun phrases.', 'Inversion « Aussi convient-il de… » opposant deux notions abstraites avec sobriété.'),
        },
      ),
      conj(
        'craindre',
        b('Present subjunctive (after Bien que l’on… / Quoique nous…)', 'Subjonctif présent (après Bien que / Quoique)'),
        [
          ['que je', 'craigne'],
          ['que tu', 'craignes'],
          ['qu’il / elle', 'craigne'],
          ['que nous', 'craignions'],
          ['que vous', 'craigniez'],
          ['qu’ils / elles', 'craignent'],
        ],
        {
          given: [0, 3],
          explain: b('Base craign- throughout subjunctive; watch the -i- in nous craignions and vous craigniez!', 'Radical craign- sur toutes les personnes ; attention au i dans « que nous craignions / vous craigniez ».'),
        },
      ),
      dict(
        'La prudence scientifique exige d’évaluer l’incertitude sans céder à l’immobilisme.',
        {
          voice: 'm',
          hint: b('Check « évaluer » (single l), « l’incertitude », and « l’immobilisme » (double m).', 'Attention à l’orthographe d’« évaluer » (un seul l), « incertitude » et « immobilisme » (deux m).'),
        },
      ),
      mc(
        P.best,
        [
          b('Dès lors, loin de freiner le progrès, une précaution proportionnée et révisable en éclaire la route : protéger le futur exige autant d’audace mesurée que de discernement.', 'Dès lors, loin de freiner le progrès, une précaution proportionnée et révisable en éclaire la route : protéger le futur exige autant d’audace mesurée que de discernement.'),
          b('En conclusion finale, la science reste très utile et les chercheurs ne doivent jamais avoir peur.', 'En conclusion finale, la science reste très utile et les chercheurs ne doivent jamais avoir peur.'),
          b('Ainsi, il faudrait supprimer toutes les lois de précaution pour aller plus vite au progrès.', 'Ainsi, il faudrait supprimer toutes les lois de précaution pour aller plus vite au progrès.'),
          b('Pour finir mon texte, au jour d’aujourd’hui, personne ne sait exactement ce qui va arriver demain.', 'Pour finir mon texte, au jour d’aujourd’hui, personne ne sait exactement ce qui va arriver demain.'),
        ],
        {
          fr: 'Audit final : quelle conclusion clôture le devoir avec la plus haute tenue intellectuelle C2 ?',
          timer: 45,
          explain: b('Synthesizes proportionate, revisable precaution as an enabler of bold yet discerning progress, with zero filler or clichés.', 'Synthétise le thème en formule mémorable et sobre : précaution proportionnée et révisable au service d’une audace éclairée.'),
        },
      ),
      write(
        b('Capstone C2 Section B Tribune (210-270 words)', 'Devoir noté : Tribune C2 complète (210-270 mots)'),
        b('Write a complete C2 formal reader letter (210-270 words) reacting to: « Le principe de précaution, poussé à l’extrême, finit par paralyser la recherche scientifique et l’initiative collective. » Deconstruct the implicit confusion around precaution, present three layered arguments with concrete examples, include inverted/concessive C2 syntax, and finish with your 4-pass audit.', 'Rédigez une tribune C2 complète (210-270 mots) en réaction au sujet sur le principe de précaution face à la recherche scientifique et à l’initiative collective. Déconstruisez la confusion implicite, déployez trois arguments illustrés, soignez la syntaxe C2 et vérifiez par les 4 passes.'),
        210,
        270,
        [
          b('Implicit premise deconstructed (proportionate governance vs zero-risk paralysis)', 'Postulat déconstruit dès l’ouverture (gouvernance du doute vs risque zéro)'),
          b('Three layered arguments with concrete scientific/civic examples', 'Trois arguments distincts appuyés d’exemples scientifiques et civiques précis'),
          b('Natural C2 syntax (inversion, literary negation, exact transitivity)', 'Syntaxe C2 naturelle (inversion, négation soutenue, zéro hypercorrection)'),
          b('Verified 210-270 word count & spotless 4-pass proofing', 'Longueur vérifiée (210-270 mots) et zéro faute après audit en 4 passes'),
        ],
        'Madame, Monsieur,\n\nAffirmer que le principe de précaution paralyse nécessairement la recherche scientifique repose sur un malentendu persistant. Loin de proscrire toute innovation face au doute, sa formulation originelle invite précisément les chercheurs et décideurs à évaluer les risques plausibles plutôt qu’à céder à l’illusion stérile du risque zéro.\n\nCertes, une application craintive aboutit parfois à des blocages bureaucratiques regrettables. Lorsqu’une collectivité suspend pendant des années l’essai clinique d’une thérapie ciblée ou d’un réseau géothermique local faute de garantie absolue, cet excès procédural finit effectivement par nuire au bien commun.\n\nToutefois, imputer ces dérives au principe même revient à confondre vigilance méthodique et frilosité administrative. Dans notre histoire sanitaire récente, ignorer les signaux précoces concernant certains solvants industriels ou médicaments a coûté infiniment plus cher, humainement et financièrement, que des essais cliniques rigoureusement encadrés.\n\nEncore convient-il de doter la précaution publique de garde-fous dynamiques et transparents : fixer des protocoles expérimentaux limités dans le temps, soumettre chaque dossier à des comités scientifiques indépendants et réviser régulièrement les moratoires temporaires à l’aune des preuves accumulées.\n\nAussi l’enjeu majeur consiste-t-il moins à écarter la prudence collective qu’à la rendre proportionnée et révisable. C’est à cette condition exigeante que la science conserve à la fois son audace créatrice et la confiance durable des citoyens.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nThomas Beauchamp',
        {
          phrases: [
            'repose sur un malentendu persistant',
            'Loin de proscrire toute innovation',
            'Certes, … Toutefois, imputer',
            'Encore convient-il de doter',
            'à l’aune des preuves accumulées',
            'Aussi l’enjeu consiste-t-il moins à',
            'Veuillez agréer, Madame, Monsieur,',
          ],
          modelNote: b('C2 benchmark: unmasks confusion between original risk-assessment principle and zero-risk fear, balances medical/environmental alert examples against procedural paralysis, anchors revisable moratoria, and uses clean double inversion ("Encore convient-il…", "Aussi l’enjeu consiste-t-il…").', 'Modèle C2 : distingue le principe originel de la peur du risque zéro, équilibre exemples médicaux/industriels et dérives procédurales, propose des moratoires révisables et manie l’inversion C2 sans faute.'),
        },
      ),
    ],
    [
      b('Defend proportionate, time-limited precaution rather than falling into pro-science vs anti-science clichés.', 'Défendez une précaution proportionnée et révisable au lieu d’un débat caricatural pour ou contre la science.'),
      b('Reserve 4 minutes at the end of TEF EE strictly for your 4-pass mechanical proofing sweep.', 'Gardez impérativement 4 minutes finales pour la relecture mécanique en 4 passes.'),
      b('Watch subtle C2 traps one last time: pallier + COD, après que + indicatif, se sont succédé, dû.', 'Ultime contrôle C2 : pallier sans à, après que + indicatif, se sont succédé invariable, dû.'),
    ],
    [
      ['la frilosité', b('excessive timidity / risk aversion', 'attitude excessivement prudente qui freine toute initiative')],
      ['un moratoire révisable', b('a time-limited / revisable moratorium', 'suspension temporaire réexaminée selon de nouvelles preuves')],
      ['imputer X à Y', b('to attribute / blame X on Y', 'attribuer la responsabilité d’un fait à une cause')],
      ['proportionné', b('proportionate / calibrated', 'adapté exactement à l’ampleur réelle d’un enjeu')],
      ['un malentendu', b('a misunderstanding / misconception', 'erreur d’interprétation sur le sens d’un mot ou d’une règle')],
    ],
  ),
];

export default lessons;
