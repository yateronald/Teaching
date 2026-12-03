import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Designed for learners targeting C2 mastery on the modernized 40-question TEF Reading exam, this course trains philosophical abstraction, zero-error lexical paraphrase, subtle pragmatic reading (face-saving refusals and presuppositions), and disciplined elimination under strict 40-to-60-second sprint pacing.',
    'Conçu pour viser le niveau C2 au TEF Compréhension écrite modernisé (40 questions en 60 minutes), ce cours entraîne la lecture d’essais philosophiques, la reformulation lexicale sans erreur, la pragmatique fine (refus feutrés et présupposés) et l’élimination rapide des distracteurs.',
  ),
  outcomes: [
    b('Follow dense philosophical prose using nominalizations, concessions without « mais », and conceptual oppositions', 'Suivre une prose philosophique dense grâce aux nominalisations, concessions implicites et oppositions conceptuelles'),
    b('Avoid C2 paronym and degree traps (infirmer vs confirmer, conjoncturel vs conjectural, consternant vs préoccupant)', 'Éviter les pièges lexicaux C2 (infirmer/confirmer, conjoncturel/conjectural, nuances d’intensité)'),
    b('Decode diplomatic face-saving refusals, faint praise, and unstated presuppositions in letters and reviews', 'Décoder refus diplomatiques, éloges tièdes et présupposés implicites dans lettres et critiques'),
    b('Execute the 40-question TEF Reading sprint at C2 accuracy using fast scope, polarity, and degree elimination', 'Tenir le rythme intégral des 40 questions du TEF CE en éliminant aussitôt pièges de portée, polarité et degré'),
  ],
};

const DOC_ESSAI_MEMOIRE: Doc = {
  look: 'page',
  title: b('Essai philosophique : Archive intégrale et mémoire vivante', 'Essai philosophique : Archive intégrale et mémoire vivante'),
  text: 'À l’ère de la conservation numérique illimitée, nos sociétés tendent à confondre l’exhaustivité du stockage avec la vitalité de la mémoire. Or accumuler sans hiérarchie chaque trace du passé revient paradoxalement à en dissoudre la signification : loin d’être une simple défaillance technique, l’oubli sélectif constitue la condition même qui permet à une culture d’ordonner son héritage et d’en dégager le sens.',
};

const DOC_ESSAI_DELIBERATION: Doc = {
  look: 'page',
  title: b('Philosophie politique : L’urgence contre la délibération', 'Philosophie politique : L’urgence contre la délibération'),
  text: 'Célébrée au nom de la réactivité démocratique, la consultation instantanée à un clic obère souvent ce qu’elle prétend accomplir. Privée du temps long nécessaire à l’écoute des arguments adverses, l’expression immédiate cristallise des réflexes impulsifs là où la délibération exigeait précisément la confrontation patiente des points de vue et le mûrissement d’un compromis éclairé.',
};

const DOC_CRITIQUE_EXPO: Doc = {
  look: 'article',
  title: b('Critique architecturale : L’épure sans chaleur', 'Critique architecturale : L’épure sans chaleur'),
  text: 'En privilégiant une géométrie d’une sobriété austère, le nouveau pavillon universitaire bat en brèche la surenchère ornementale de la décennie précédente. Force est toutefois d’admettre que cette perfection formelle, qui ressortit davantage à l’exercice de style sculptural qu’à l’usage quotidien, laisse peu de prise à l’appropriation spontanée par les étudiants.',
};

const DOC_CHRONIQUE_ECO: Doc = {
  look: 'article',
  title: b('Analyse économique : Des chiffres à manier sans hâte', 'Analyse économique : Des chiffres à manier sans hâte'),
  text: 'Contrairement aux commentaires alarmistes qui annonçaient un effondrement durable du commerce de proximité, les relevés trimestriels tendent plutôt à infirmer l’hypothèse d’un déclin irréversible. Le ralentissement observé cet hiver apparaît essentiellement conjoncturel, imputable à un calendrier fiscal exceptionnel, ce qui proscrit toute extrapolation hâtive sur les habitudes d’achat à long terme.',
};

const DOC_ESSAI_LANGAGE: Doc = {
  look: 'page',
  title: b('Linguistique : Vitalité et emprunts lexicaux', 'Linguistique : Vitalité et emprunts lexicaux'),
  text: 'Voir dans l’irruption des néologismes le symptôme mécanique d’une décadence linguistique procède d’une illusion tenace. L’histoire des langues montre à l’envi que le renouvellement du lexique témoigne d’une capacité d’adaptation aux réalités techniques nouvelles, pourvu que l’emprunt ne supplante pas toute créativité morphologique propre.',
};

const DOC_LETTRE_EDITEUR: Doc = {
  look: 'letter',
  title: b('Éditions du Fleuve : Suite à votre envoi de manuscrit', 'Éditions du Fleuve : Suite à votre envoi de manuscrit'),
  text: 'Chère Madame,\nLe comité de lecture a pris connaissance avec une vive attention de votre essai consacré aux correspondances maritimes du XVIIIe siècle, dont il salue unanimement la rigueur documentaire.\n\nToutefois, l’architecture actuelle de notre catalogue privilégie désormais des synthèses brèves destinées à un public élargi, si bien que votre démarche résolument érudite ne nous semble pas pouvoir rencontrer dans notre maison l’écho qu’elle mérite. Nous vous encourageons vivement à le soumettre à des presses universitaires spécialisées.',
};

const DOC_CRITIQUE_ROMAN: Doc = {
  look: 'article',
  title: b('Critique littéraire : Une sagesse sans aspérités', 'Critique littéraire : Une sagesse sans aspérités'),
  text: 'Fruit d’une enquête historique scrupuleusement menée, ce troisième roman séduira les lecteurs attachés aux reconstitutions fidèles et aux intrigues linéaires. On regrettera seulement que l’auteur, soucieux de ne heurter aucune convention narrative, s’abstienne avec constance de toute audace stylistique susceptible d’arracher le récit à une facture académique irréprochable mais convenue.',
};

const DOC_TRIBUNE_MERITE: Doc = {
  look: 'page',
  title: b('Sociologie : L’angle mort du discours méritocratique', 'Sociologie : L’angle mort du discours méritocratique'),
  text: 'Invoquer le mérite individuel comme unique arbitre de la réussite scolaire présuppose silencieusement que chacun aborde l’épreuve muni des mêmes appuis culturels et matériels. En passant sous silence l’inégale distribution initiale des ressources familiales, cet idéal généreux risque de convertir un avantage hérité en supériorité morale prétendument indiscutable.',
};

const DOC_SPRINT_PATRIMOINE: Doc = {
  look: 'article',
  title: b('Urbanisme : Rénover sans figer les centres historiques', 'Urbanisme : Rénover sans figer les centres historiques'),
  text: 'Sanctuariser les quartiers anciens sous cloche muséale au motif d’en préserver l’âme finit souvent par en chasser les habitants ordinaires au profit de vitrines éphémères. Entre la table rase destructrice et le pastiche figé, une troisième voie existe : autoriser l’adaptation énergétique sobre des bâtis anciens tout en maintenant une mixité résidentielle réelle.',
};

const DOC_SPRINT_BIOETHIQUE: Doc = {
  look: 'notice',
  title: b('Comité d’éthique hospitalier : Avis sur les outils prédictifs', 'Comité d’éthique hospitalier : Avis sur les outils prédictifs'),
  text: 'L’usage clinique de modèles prédictifs de réadmission ne saurait être ni proscrit par principe ni délégué sans contrôle. Le comité recommande d’en subordonner le déploiement à une validation locale continue et de rappeler qu’aucun indicateur statistique ne peut se substituer à l’appréciation singulière du clinicien face au patient.',
};

const DOC_EXAM_PHILO_TECH: Doc = {
  look: 'page',
  title: b('Philosophie contemporaine : Prévoir n’est pas connaître', 'Philosophie contemporaine : Prévoir n’est pas connaître'),
  text: 'À rebours d’une vision déterministe qui assimile la prédiction statistique des comportements à une compréhension véritable du sujet humain, la justesse d’une corrélation demeure muette sur les raisons d’agir. Anticiper un choix probable n’équivaut jamais à élucider l’intention qui lui confère son sens pour celui qui le pose.',
};

const DOC_EXAM_LETTRE_ACADEMIE: Doc = {
  look: 'letter',
  title: b('Commission des bourses postdoctorales : Avis motivé', 'Commission des bourses postdoctorales : Avis motivé'),
  text: 'Monsieur,\nLa commission a examiné avec beaucoup d’estime votre dossier relatif aux politiques linguistiques urbaines et souligne l’originalité de votre terrain d’enquête.\n\nNéanmoins, l’enveloppe annuelle demeurant strictement contrainte et votre problématique recoupant partiellement des travaux déjà engagés au sein du laboratoire d’accueil, votre candidature n’a pu être retenue au rang utile pour cette campagne. Nous vous invitons à solliciter d’autres programmes thématiques lors du prochain appel.',
};

const DOC_EXAM_ARTICLE_URBANISME: Doc = {
  look: 'article',
  title: b('Architecture : L’illusion du bâtiment « zéro contrainte »', 'Architecture : L’illusion du bâtiment « zéro contrainte »'),
  text: 'Présentée comme la panacée contre l’obsolescence immobilière, la construction dite intégralement réversible suscite un intérêt mesuré chez les ingénieurs de structure. Si la modularité des cloisons allonge effectivement la durée d’usage des bureaux, la standardisation extrême des portées impose en amont des surépaisseurs de matériaux qui alourdissent nettement le bilan carbone initial.',
};

const DOC_EXAM_REGLEMENT_ETHIQUE: Doc = {
  look: 'notice',
  title: b('Charte d’intégrité scientifique : Rétractation et erreur honnête', 'Charte d’intégrité scientifique : Rétractation et erreur honnête'),
  text: 'Tout manquement avéré à la probité scientifique, tel que la fabrication de données, ressortit à la procédure disciplinaire prévue à l’article 14. En revanche, une erreur méthodologique involontaire qui viendrait infirmer a posteriori une publication antérieure impose simplement la parution rapide d’un rectificatif transparent, sans entraîner de sanction morale ni professionnelle.',
};

const DOC_EXAM_CAPSTONE_C2: Doc = {
  look: 'page',
  title: b('Essai sur la traduction : La fécondité de l’écart', 'Essai sur la traduction : La fécondité de l’écart'),
  text: 'Contrairement à l’idéal naïf d’une transparence absolue où le texte traduit s’effacerait au point de sembler écrit directement dans la langue d’arrivée, la fidélité véritable suppose parfois de préserver une part d’étrangeté. Gommer toute rugosité culturelle sous couvert de fluidité revient souvent à priver le lecteur de la rencontre même qui justifiait le passage d’une langue à l’autre.\n\nTraduire avec rigueur ne consiste donc pas à aplanir les aspérités du texte source pour ménager nos habitudes, mais à inventer dans notre propre idiome un accueil hospitalier capable de faire entendre l’écho d’une pensée venue d’ailleurs.',
};

const C = 'tef26-ce-18';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-18-l1-philosophical-prose-nuance', 'tef26-ce-18-l1-prose-philosophique-et-nuance'],
    b('Philosophical prose & conceptual nuance', 'Prose philosophique et nuance conceptuelle'),
    b('Unpack abstract essays built on nominalizations, paradoxes, and implicit pivots without losing the core thesis.', 'Analyser des essais abstraits bâtis sur nominalisations, paradoxes et charnières implicites sans perdre la thèse centrale.'),
    [
      b('Decode dense nominalized arguments (l’exhaustivité du stockage vs la vitalité de la mémoire)', 'Décoder les arguments nominalisés (exhaustivité du stockage contre vitalité de la mémoire)'),
      b('Spot implicit pivots (« Or », « loin d’être », « là où ») signalling philosophical contrast', 'Repérer pivots implicites (« Or », « loin d’être », « là où ») marquant l’opposition conceptuelle'),
      b('Distinguish paradoxes endorsed by the author from common misconceptions being refuted', 'Distinguer les paradoxes revendiqués par l’auteur des illusions communes qu’il réfute'),
    ],
    12,
    [
      exam(
        b('C2 Reading Mastery: Strategy for the 40-question TEF CE', 'Maîtrise C2 : stratégie sur les 40 questions du TEF CE'),
        b(
          'In the modernized **TEF Compréhension écrite** (40 MCQs, 60 minutes, free navigation, zero penalty), you average 90 seconds per item overall, yet the final 10-12 **C1-C2 essay items** require deep comprehension in under 60 seconds once you have banked speed on earlier items. Focus immediately on **the conceptual opposition** (**A ≠ B**) inside philosophical prose.',
          'Dans le **TEF Compréhension écrite** modernisé (40 QCM, 60 minutes, navigation libre, aucun point négatif), les 10 à 12 derniers items **C1-C2** exigent une précision immédiate sur la **thèse conceptuelle** (**A ≠ B**). Gagnez du temps sur les premiers textes pour lire la prose abstraite avec calme et rigueur.',
        ),
      ),
      card(
        b('Reading C2 nominalized concepts fast', 'Lire vite les concepts nominalisés au niveau C2'),
        b(
          'Philosophical prose condenses entire clauses into abstract nouns paired with strong verbs:',
          'La prose philosophique condense des propositions entières en noms abstraits reliés par des verbes précis :',
        ),
        {
          ex: [
            ['confondre l’exhaustivité du stockage avec la vitalité de la mémoire', b('Mistaking total data storage for living cultural memory.', 'Prendre l’accumulation totale des données pour une mémoire vivante.')],
            ['obérer ce qu’elle prétend accomplir', b('To undermine / weigh down the very goal it claims to serve.', 'Compromettre ou alourdir l’objectif même qu’on prétend servir.')],
            ['loin d’être une défaillance, l’oubli constitue une condition', b('"Far from being X, Y actually enables Z" (reverses common belief).', '« Loin d’être un défaut, l’oubli est une condition » (renverse l’idée reçue).')],
          ],
        },
      ),
      flash(
        b('High-value C2 essay vocabulary', 'Lexique C2 des essais et débats d’idées'),
        [
          ['obérer', b('to burden / undermine / compromise', 'compromettre, grever lourdement')],
          ['dissoudre le sens', b('to dilute / dissolve meaning', 'faire perdre sa cohérence et sa portée')],
          ['cristalliser', b('to solidify / freeze (opinions)', 'figer nettement une attitude ou réaction')],
          ['un compromis éclairé', b('an informed / reasoned compromise', 'accord mûri après confrontation d’arguments')],
          ['à rebours de', b('contrary to / running counter to', 'à l’opposé exact d’une idée dominante')],
          ['hiérarchiser', b('to rank / prioritize by importance', 'ordonner selon la valeur ou l’urgence')],
        ],
      ),
      doc(
        DOC_ESSAI_MEMOIRE,
        b('According to this philosophical extract, what role does selective forgetting play in culture?', 'Selon cet extrait philosophique, quel rôle l’oubli sélectif joue-t-il dans une culture ?'),
        [
          b('It is an essential filter enabling a society to prioritize and make sense of its past.', 'C’est un filtre indispensable permettant de hiérarchiser l’héritage et d’en dégager le sens.'),
          b('It represents a purely technical failure that unlimited digital storage will cure.', 'Il constitue une simple panne technique que le numérique illimité va guérir.'),
          b('It dissolves meaning whenever societies record too few digital traces.', 'Il dissout le sens dès que les sociétés conservent trop peu de données.'),
          b('It prevents future generations from preserving any historical documents.', 'Il empêche toute transmission de documents historiques aux générations futures.'),
        ],
        {
          timer: 45,
          explain: b('"Loin d’être une simple défaillance technique, l’oubli sélectif constitue la condition même qui permet… d’ordonner son héritage".', '« Loin d’être une défaillance technique », l’oubli sélectif permet justement de hiérarchiser et de donner sens.'),
        },
      ),
      doc(
        DOC_ESSAI_DELIBERATION,
        b('Why does the author distrust instant one-click polling in politics?', 'Pourquoi l’auteur se méfie-t-il de la consultation instantanée en un clic ?'),
        [
          b('Because haste locks in impulsive reactions and crowds out the patient confrontation needed for thoughtful compromise.', 'Parce que l’immédiateté fige des réflexes impulsifs au détriment de l’écoute patiente et du compromis éclairé.'),
          b('Because citizens refuse to participate when digital voting takes less than a minute.', 'Parce que les citoyens refusent de voter lorsque la consultation est rapide.'),
          b('Because prolonged deliberation guarantees total unanimity without disagreement.', 'Parce que la délibération longue supprime tout désaccord entre citoyens.'),
          b('Because instant clicks always produce thoughtful, well-argued compromises.', 'Parce que le vote immédiat produit toujours des compromis mûrement réfléchis.'),
        ],
        {
          timer: 45,
          explain: b('"Obère souvent ce qu’elle prétend accomplir" + "cristallise des réflexes impulsifs là où la délibération exigeait… confrontation patiente".', 'La rapidité compromet la démocratie délibérative en remplaçant le débat patient par des réflexes immédiats.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('Far from weakening the rule, this exception actually safeguards its core purpose.', 'Loin d’affaiblir la règle, cette exception en préserve justement l’esprit.'),
          b('The exception severely undermines the rule despite good intentions.', 'Cette exception détruit gravement la règle malgré de bonnes intentions.'),
          b('Only the exception remains valid once the rule disappears.', 'Seule l’exception demeure valable après disparition de la règle.'),
          b('The rule and its exception cannot coexist in any legal framework.', 'La règle et son exception sont incompatibles dans tout système.'),
        ],
        {
          fr: 'Dans un essai, que soutient l’auteur qui écrit : « Loin d’affaiblir la règle, cette dérogation en préserve l’esprit » ?',
          explain: b('"Loin de + infinitive" rejects the superficial objection and affirms the positive core thesis in the second clause.', '« Loin de + infinitif » écarte l’idée reçue pour affirmer l’inverse juste après.'),
        },
      ),
      pairs(
        P.match,
        [
          ['obérer l’avenir', b('to burden / jeopardize the future', 'compromettre ou alourdir l’avenir')],
          ['à rebours d’une idée', b('running counter to an idea', 'à contre-courant d’une opinion')],
          ['hiérarchiser les faits', b('to rank facts by significance', 'classer selon l’importance réelle')],
          ['cristalliser un réflexe', b('to harden / lock in a knee-jerk reaction', 'figer durablement une réaction')],
        ],
      ),
      sort(
        b('Classify each expression by logical role: Signals opposition / contrast or Signals fundamental condition.', 'Classez chaque tournure : Marque une opposition ou Pose une condition fondamentale.'),
        [b('Opposition / Contrast', 'Opposition / Contraste'), b('Essential condition', 'Condition essentielle')],
        [
          ['loin d’être une simple défaillance', 0],
          ['constitue la condition même de', 1],
          ['là où la délibération exigeait…', 0],
          ['suppose nécessairement au préalable', 1],
          ['à rebours de la thèse dominante', 0],
        ],
      ),
      gap(
        P.completeText,
        '___ favoriser l’écoute citoyenne, la réaction immédiate ___ la qualité du débat et ___ des positions déjà figées.',
        [['Loin de'], ['obère'], ['cristallise']],
        {
          choices: [
            ['Loin de', 'À force de', 'En vertu de'],
            ['obère', 'éclaire', 'hiérarchise'],
            ['cristallise', 'dissout', 'démontre'],
          ],
          explain: b('Loin de (far from), obère (undermines), cristallise (hardens/locks in).', '« Loin de favoriser », « obère la qualité », « cristallise des positions ».'),
        },
      ),
      ord(
        P.order,
        'L’oubli sélectif demeure la condition même de toute mémoire vivante.',
        {
          tr: b('Selective forgetting remains the very condition of any living memory.', 'L’oubli sélectif demeure la condition même de toute mémoire vivante.'),
          extra: ['jamais'],
          explain: b('L’oubli sélectif + demeure + la condition même de + toute mémoire vivante.', 'Place de « même » juste après « condition » pour souligner l’essence (« the very condition »).'),
        },
      ),
      conj(
        'concevoir',
        b('Present tense (conceptualizing an argument in C2 essays)', 'Présent (concevoir une hypothèse)'),
        [
          ['je', 'conçois'],
          ['tu', 'conçois'],
          ['il / elle', 'conçoit'],
          ['nous', 'concevons'],
          ['vous', 'concevez'],
          ['ils / elles', 'conçoivent'],
        ],
        {
          given: [0, 3],
          explain: b('Cedilla ç before o and oi (conçois, conçoit, conçoivent); no cedilla before e (concevons, concevez).', 'Cédille devant o/oi (il conçoit, ils conçoivent), mais c simple devant e (nous concevons).'),
        },
      ),
    ],
    [
      b('Trace A ≠ B pairs in philosophical prose (e.g. stockage ≠ mémoire, réaction ≠ délibération).', 'Repérez les couples opposés A ≠ B dans les essais (stockage ≠ mémoire, réaction ≠ délibération).'),
      b('« Loin de + inf. » and « là où » introduce sharp conceptual pivots without using « mais ».', '« Loin de + infinitif » et « là où » créent des oppositions franches sans employer « mais ».'),
      b('Learn precise C2 verbs: obérer (undermine/burden), dissoudre, cristalliser, hiérarchiser.', 'Maîtrisez les verbes clés C2 : obérer, dissoudre, cristalliser, hiérarchiser.'),
    ],
    [
      ['obérer', b('to burden / jeopardize', 'grever lourdement, compromettre')],
      ['cristalliser', b('to crystallize / lock in', 'figer de manière nette et durable')],
      ['l’exhaustivité (f.)', b('completeness / exhaustive coverage', 'caractère complet sans rien omettre')],
      ['à rebours de', b('contrary to', 'à l’opposé de, à contre-courant')],
      ['là où', b('whereas / in contrast to where', 'alors que, par opposition à')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-18-l2-zero-error-synonym-paraphrase', 'tef26-ce-18-l2-reformulation-exacte-pieges-c2'],
    b('Zero-error paraphrase & lexical precision', 'Reformulation exacte et pièges lexicaux C2'),
    b('Defeat C2 paronym swaps, intensity inflation, and subtle register mismatches when matching TEF paraphrases.', 'Déjouer faux amis paronymiques, glissements d’intensité et contresens lexicaux lors des reformulations C2.'),
    [
      b('Separate C2 paronyms accurately (infirmer/confirmer, conjoncturel/conjectural, proscrire/prescrire)', 'Distinguer sans hésiter les paronymes C2 (infirmer/confirmer, conjoncturel/conjectural, proscrire/prescrire)'),
      b('Reject degree-mismatch distractors that exaggerate « mesuré / modéré » into « catastrophique / unanime »', 'Écarter les pièges d’intensité qui exagèrent une nuance mesurée en verdict absolu'),
      b('Master idiomatic C2 expressions: battre en brèche, ressortir à, à l’envi, laisser peu de prise à', 'Maîtriser les tournures C2 : battre en brèche, ressortir à, à l’envi, laisser peu de prise à'),
    ],
    12,
    [
      trap(
        b('Trap: Classic C2 paronym & degree distractors', 'Piège : paronymes et glissements d’intensité C2'),
        b(
          'At C2, distractors look 95 % identical to the text except for **one flipped paronym or degree word**:\n• **infirmer** = to refute / invalidate (OPPOSITE of **confirmer**!).\n• **proscrire** = to ban / forbid (OPPOSITE of **prescrire** = to recommend/mandate!).\n• **conjoncturel** = temporary / tied to current circumstances (NOT **conjectural** = speculative!).\n• **ressortir à** = to fall within the domain of (conjugates regularly: *il ressortit à*, NOT *il ressort de* = it emerges from!).',
          'Au niveau C2, un distracteur reprend tout le vocabulaire du texte en inversant **un seul paronyme ou degré** :\n• **infirmer** = invalider, démentir (INVERSE de **confirmer** !).\n• **proscrire** = interdire fermement (INVERSE de **prescrire** = recommander, imposer !).\n• **conjoncturel** = lié à une situation passagère (à ne pas confondre avec **conjectural** = hypothétique !).\n• **ressortir à** = relever du domaine de (*il ressortit à*, différent de *il ressort de*).',
        ),
      ),
      tip(
        b('Three-filter check for zero-error C2 paraphrase', 'Triple contrôle pour une reformulation sans erreur'),
        b(
          'Before clicking an option in TEF CE, test three filters:\n1. **Polarity**: does the option preserve affirmation vs refutation (*infirmer*, *battre en brèche*)?\n2. **Degree**: does *mesuré / en partie / tend à* stay moderate instead of jumping to *total / toujours / catastrophique*?\n3. **Cause vs Symptom**: does the option confuse the cause (*imputable à*) with the result?',
          'Avant de valider une réponse au TEF CE, passez trois filtres :\n1. **Polarité** : l’option conserve-t-elle sens positif ou réfutation (*infirmer*, *battre en brèche*) ?\n2. **Degré** : *mesuré / tend à* reste-t-il nuancé au lieu de devenir *total / catégorique* ?\n3. **Cause contre symptôme** : la cause (*imputable à*) est-elle bien distincte de l’effet ?',
        ),
      ),
      flash(
        b('C2 high-precision verbs & paronyms', 'Verbes et paronymes de haute précision C2'),
        [
          ['infirmer une thèse', b('to refute / invalidate a thesis', 'prouver la fausseté ou fragilité d’une thèse')],
          ['battre en brèche', b('to challenge / dismantle decisively', 'attaquer et affaiblir fortement une idée ou tendance')],
          ['proscrire', b('to ban / rule out strictly', 'interdire ou rejeter formellement')],
          ['conjoncturel', b('short-term / cyclical (circumstance-driven)', 'lié à une situation passagère, non durable')],
          ['ressortir à (il ressortit à)', b('to belong to / fall under the sphere of', 'relever de tel domaine ou compétence')],
          ['à l’envi', b('abundantly / repeatedly / competing to show', 'à l’infini, à qui mieux mieux')],
        ],
      ),
      doc(
        DOC_CRITIQUE_EXPO,
        b('What reservation does the architectural critic express about the new university pavilion?', 'Quelle réserve le critique formule-t-il au sujet du nouveau pavillon universitaire ?'),
        [
          b('Its austere sculptural perfection breaks with past excess, yet feels too detached from everyday student life.', 'Sa perfection austère rompt avec la surcharge passée mais reste peu propice à l’appropriation quotidienne des étudiants.'),
          b('Its excessive ornament clashes with the sobriety expected on a campus.', 'Sa décoration surabondante choque par rapport à la sobriété attendue.'),
          b('Students immediately transformed the pavilion into a lively everyday social hub.', 'Les étudiants se sont aussitôt approprié le bâtiment au quotidien.'),
          b('Its structural flaws make the pavilion unsafe for sculpture exhibitions.', 'Des défauts techniques rendent le pavillon inutilisable pour les expositions.'),
        ],
        {
          timer: 45,
          explain: b('"Bat en brèche la surenchère" = rejects decorative excess; "ressortit davantage à l’exercice de style sculptural qu’à l’usage quotidien, laisse peu de prise à l’appropriation" = cold, hard for students to make their own.', 'Le bâtiment rompt avec l’excès décoratif mais demeure plus sculptural que pratique au quotidien.'),
        },
      ),
      doc(
        DOC_CHRONIQUE_ECO,
        b('What conclusion does the economic columnist draw from the quarterly retail figures?', 'Quelle conclusion l’analyste tire-t-il des relevés trimestriels ?'),
        [
          b('The data contradicts claims of permanent collapse and points to a temporary dip tied to unusual tax timing, warning against sweeping forecasts.', 'Les chiffres démentent l’idée d’un déclin irréversible et renvoient à un creux passager lié au calendrier fiscal, ce qui interdit toute projection hâtive.'),
          b('Quarterly figures confirm that local retail has entered an irreversible long-term collapse.', 'Les relevés confirment un effondrement irréversible du commerce de proximité.'),
          b('Tax rules played no role whatsoever in the winter slowdown.', 'Le calendrier fiscal n’a joué aucun rôle dans le ralentissement hivernal.'),
          b('Analysts should urgently forecast permanent long-term changes in consumer habits.', 'Il convient d’extrapoler d’urgence de nouvelles habitudes d’achat durables.'),
        ],
        {
          timer: 50,
          explain: b('"Infirmer l’hypothèse d’un déclin irréversible" (refute!), "conjoncturel" (temporary/circumstantial), and "proscrit toute extrapolation hâtive" (forbids hasty projection).', '« Infirmer » dément l’effondrement ; « conjoncturel » souligne un effet ponctuel ; « proscrit » interdit l’extrapolation hâtive.'),
        },
      ),
      doc(
        DOC_ESSAI_LANGAGE,
        b('According to this linguistics excerpt, when is lexical borrowing healthy rather than harmful?', 'Selon cet extrait linguistique, à quelle condition l’emprunt lexical témoigne-t-il de vitalité ?'),
        [
          b('As long as it accompanies adaptation to new realities without wiping out native word-formation creativity.', 'Tant qu’il s’adapte aux réalités nouvelles sans étouffer la capacité créative interne de la langue.'),
          b('Only when a language stops creating or borrowing any new technical words.', 'Uniquement lorsque la langue cesse d’adopter tout mot technique nouveau.'),
          b('Whenever borrowing completely replaces native morphological patterns.', 'Dès que les emprunts supplantent totalement la morphologie propre de la langue.'),
          b('Never, because every neologism proves linguistic decadence automatically.', 'Jamais, car tout néologisme prouve mécaniquement un appauvrissement.'),
        ],
        {
          timer: 45,
          explain: b('"Pourvu que l’emprunt ne supplante pas toute créativité morphologique propre" states the exact boundary condition.', '« Pourvu que l’emprunt ne supplante pas toute créativité morphologique propre » pose la condition exacte.'),
        },
      ),
      sort(
        b('Classify each C2 verb or adjective by exact sense: Refute / Ban / Reject or Confirm / Mandate / Allow.', 'Classez chaque terme C2 : Réfuter / Interdire / Rejeter ou Valider / Imposer / Favoriser.'),
        [b('Refute / Ban / Challenge', 'Réfuter / Interdire / Contester'), b('Confirm / Mandate / Foster', 'Valider / Prescrire / Favoriser')],
        [
          ['infirmer une hypothèse', 0],
          ['proscrire toute extrapolation', 0],
          ['prescrire une démarche rigoureuse', 1],
          ['battre en brèche un préjugé', 0],
          ['corroborer un constat', 1],
        ],
      ),
      gap(
        P.completeText,
        'Les derniers indices tendent à ___ la thèse d’une crise structurelle : ce repli purement ___ ___ toute conclusion définitive.',
        [['infirmer'], ['conjoncturel'], ['proscrit']],
        {
          choices: [
            ['infirmer', 'confirmer', 'prescrire'],
            ['conjoncturel', 'conjectural', 'irréversible'],
            ['proscrit', 'prescrit', 'ressortit'],
          ],
          explain: b('Infirmer (refute), conjoncturel (temporary/cyclical vs conjectural), proscrit (forbids/rules out vs prescrit).', 'Triple paire paronymique C2 : infirmer, conjoncturel, proscrit.'),
        },
      ),
      ord(
        P.order,
        'Ces résultats récents tendent à infirmer toute conclusion alarmiste hâtive.',
        {
          tr: b('These recent results tend to refute any hasty alarmist conclusion.', 'Ces résultats récents tendent à infirmer toute conclusion alarmiste hâtive.'),
          extra: ['confirmer'],
          explain: b('Ces résultats récents + tendent à infirmer + toute conclusion alarmiste hâtive.', '« Tendre à + infinitif » nuance la portée de la réfutation.'),
        },
      ),
      pairs(
        P.match,
        [
          ['infirmer', b('to invalidate / refute', 'démentir, invalider par les faits')],
          ['conjoncturel', b('temporary / cyclical', 'lié à une circonstance passagère')],
          ['conjectural', b('speculative / hypothetical', 'fondé sur des suppositions non prouvées')],
          ['battre en brèche', b('to undermine / dismantle', 'attaquer de front une idée ou mode')],
        ],
      ),
      mc(
        P.meaning,
        [
          b('It falls within the sphere of architectural sculpture rather than everyday use.', 'Cela relève plutôt du domaine de la sculpture architecturale que de l’usage courant.'),
          b('It emerges immediately from everyday student usage.', 'Cela ressort directement de la pratique quotidienne des étudiants.'),
          b('It leaves sculpture outside the university budget.', 'Cela exclut la sculpture du budget universitaire.'),
          b('It reverses the earlier sculptural tradition completely.', 'Cela inverse totalement la tradition sculpturale ancienne.'),
        ],
        {
          fr: 'Dans une critique, que signifie « cette œuvre ressortit davantage à l’exercice de style qu’à l’usage quotidien » ?',
          explain: b('"Ressortir à" (3rd sg. ressortit à) means "to fall within the domain of", completely different from "ressortir de" (to emerge from / stand out from).', '« Ressortir à » (verbe défectif conjugué sur le modèle de finir : il ressortit à) signifie « être du ressort de, relever de ».'),
        },
      ),
    ],
    [
      b('Guard against paronym swaps in TEF C2 choices: infirmer ≠ confirmer, proscrire ≠ prescrire, conjoncturel ≠ conjectural.', 'Déjouez les paronymes dans les choix C2 : infirmer ≠ confirmer, proscrire ≠ prescrire, conjoncturel ≠ conjectural.'),
      b('Distinguish « ressortir à » (il ressortit à = belongs to domain X) from « ressortir de » (il ressort de = emerges from).', 'Distinguez « ressortir à » (il ressortit à = relever du domaine de) de « ressortir de » (il ressort de).'),
      b('Keep degree intact: « tend à », « pourvu que », and « partiellement » are never equivalent to « prouve absolument ».', 'Respectez les degrés : « tend à » ou « pourvu que » n’équivaut jamais à une certitude absolue.'),
    ],
    [
      ['infirmer', b('to refute / disprove', 'prouver l’inexactitude de')],
      ['proscrire', b('to prohibit / ban', 'interdire ou bannir formellement')],
      ['conjoncturel', b('cyclical / circumstantial', 'lié aux circonstances passagères')],
      ['battre en brèche', b('to challenge / dismantle', 'ébranler fortement une thèse ou habitude')],
      ['ressortir à', b('to fall within the scope of', 'relever d’un domaine précis (il ressortit à)')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-18-l3-subtle-pragmatics-presuppositions', 'tef26-ce-18-l3-pragmatique-fine-et-presupposes'],
    b('Subtle pragmatics & presuppositions', 'Pragmatique fine, politesse et présupposés'),
    b('Recognize polite face-saving rejections, damning with faint praise, and concealed presuppositions in C2 prose.', 'Démasquer refus diplomatiques, éloges assassinés par la réserve et présupposés cachés dans la prose C2.'),
    [
      b('Read diplomatic refusal letters accurately despite flattering opening paragraphs', 'Identifier un refus net sous les formules d’estime d’un courrier officiel'),
      b('Catch damning faint praise (« facture académique irréprochable mais convenue ») in literary criticism', 'Repérer l’éloge tiède qui vaut critique (« facture irréprochable mais convenue »)'),
      b('Surface unstated presuppositions exposed by sociological and philosophical essays', 'Mettre au jour les présupposés implicites dévoilés par les essais sociologiques'),
    ],
    13,
    [
      card(
        b('Pragmatics at C2: What is done vs what is said', 'Pragmatique au C2 : l’acte réel derrière la courtoisie'),
        b(
          'In French institutional letters and high-brow reviews, **saving face** is standard etiquette. Look past the polite opening (*votre rigueur documentaire, avec une vive attention*) to find the **communicative act** (rejection, polite dismissal, unstated flaw):\n• **« ne nous semble pas pouvoir rencontrer l’écho qu’elle mérite »** = We are rejecting your manuscript.\n• **« facture irréprochable mais convenue »** = Well-crafted yet boring and unoriginal.\n• **« présuppose silencieusement que… »** = Exposes a false hidden premise in the rival argument.',
          'Dans la correspondance savante et la critique, la **ménageance de la face** enrobe souvent un refus ou un blâme. Dépassez l’hommage initial (*votre rigueur documentaire*) pour saisir l’**acte pragmatique réel** :\n• **« ne nous semble pas pouvoir rencontrer l’écho qu’elle mérite »** = Refus éditorial poli.\n• **« facture irréprochable mais convenue »** = Travail propre mais sans audace ni originalité.\n• **« présuppose silencieusement que… »** = Dénonce la prémisse fausse cachée chez l’adversaire.',
        ),
      ),
      doc(
        DOC_LETTRE_EDITEUR,
        b('What is the real pragmatic purpose of this letter from Éditions du Fleuve?', 'Quel est l’objet pragmatique réel de ce courrier des Éditions du Fleuve ?'),
        [
          b('It declines to publish the manuscript politely while praising its scholarship and redirecting the author elsewhere.', 'Il refuse poliment de publier le manuscrit tout en saluant sa rigueur et en orientant l’autrice ailleurs.'),
          b('It accepts the manuscript conditional on cutting fifty pages.', 'Il accepte le manuscrit à condition d’en raccourcir cinquante pages.'),
          b('It criticizes the author’s historical research as sloppy and poorly sourced.', 'Il reproche à l’autrice un manque de rigueur historique et de sources.'),
          b('It invites the author to join the house’s editorial board next autumn.', 'Il invite l’autrice à rejoindre le comité de lecture dès l’automne.'),
        ],
        {
          timer: 45,
          explain: b('"Ne nous semble pas pouvoir rencontrer dans notre maison l’écho qu’elle mérite" + recommending "des presses universitaires spécialisées" is a classic diplomatic refusal.', 'Malgré les éloges sur la rigueur, « ne pouvoir rencontrer l’écho » suivi d’une réorientation signifie un refus éditorial courtois.'),
        },
      ),
      doc(
        DOC_CRITIQUE_ROMAN,
        b('What balanced verdict does the literary critic deliver on this third novel?', 'Quel verdict nuancé le critique littéraire porte-t-il sur ce troisième roman ?'),
        [
          b('It is carefully researched and technically solid, yet overly safe and lacking stylistic boldness.', 'Il est bien documenté et maîtrisé techniquement, mais trop sage et dépourvu d’audace stylistique.'),
          b('It breaks boldly with narrative conventions through shocking formal experiments.', 'Il bouleverse audacieusement les conventions narratives par son style novateur.'),
          b('It suffers from glaring historical errors that ruin the linear plot.', 'Il souffre d’erreurs historiques graves qui gâchent l’intrigue linéaire.'),
          b('It has received unanimous critical acclaim for its originality.', 'Il suscite une admiration unanime pour son originalité formelle.'),
        ],
        {
          timer: 45,
          explain: b('"S’abstienne avec constance de toute audace stylistique" and "académique irréprochable mais convenue" mark faint praise: competent yet uninspired.', 'Le critique loue le sérieux documentaire mais reproche une écriture trop sage (« convenue », sans audace).'),
        },
      ),
      doc(
        DOC_TRIBUNE_MERITE,
        b('What hidden flaw does the sociologist identify inside strict meritocratic arguments?', 'Quelle faille implicite le sociologue relève-t-il dans le discours strictement méritocratique ?'),
        [
          b('It silently assumes equal starting resources, turning inherited advantage into supposed moral superiority.', 'Il présuppose tacitement une égalité de départ et risque de transformer un privilège hérité en mérite moral.'),
          b('It denies that individual effort plays any role in school examinations.', 'Il nie que le travail individuel puisse avoir le moindre effet à l’école.'),
          b('It proves that wealthy families never value cultural resources.', 'Il prouve que les familles aisées négligent les appuis culturels.'),
          b('It rejects the idea that family background varies across students.', 'Il démontre que tous les élèves disposent exactement des mêmes ressources.'),
        ],
        {
          timer: 50,
          explain: b('"Présuppose silencieusement que chacun aborde l’épreuve muni des mêmes appuis" + "convertir un avantage hérité en supériorité morale" pinpoint the hidden presupposition.', 'Le texte dévoile le présupposé caché d’égalité initiale qui maquille l’avantage hérité en mérite personnel.'),
        },
      ),
      dlg(
        b('Editorial committee: reading between the lines', 'Comité éditorial : lire entre les lignes'),
        b('Two senior editors verify whether a rejection letter strikes the right diplomatic balance.', 'Deux responsables éditoriaux vérifient le ton d’un refus courtois avant l’envoi.'),
        [['Hélène', 'f'], ['Marc', 'm2']],
        [
          [0, 'Marc, si l’autrice lit que son essai est « résolument érudit », va-t-elle croire que nous l’acceptons ?', 'Marc, if the author reads that her essay is "decidedly scholarly", will she think we are accepting it?'],
          [1, 'Pas si la phrase suivante précise que notre catalogue privilégie désormais des synthèses brèves.', 'Not if the next sentence clarifies that our catalogue now favours brief overviews.'],
          [0, {
            options: [
              'Exact : on préserve sa face par l’hommage scientifique tout en rendant le refus sans appel grâce à la réorientation.',
              'Tu as raison, ajoutons simplement que son manuscrit manque totalement de sources historiques.',
              'Dans ce cas, promettons-lui une publication l’an prochain même si notre ligne l’exclut.',
            ],
            explain: b('Diplomatic French correspondence balances explicit respect ("face-saving") with unambiguous redirection ("presses universitaires").', 'La lettre diplomatique ménage l’interlocuteur tout en formulant un refus clair par réorientation.'),
          }],
          [1, 'C’est toute la subtilité pragmatique que vérifie le niveau C2 au TEF : distinguer la courtoisie de la décision.', 'That is the exact pragmatic subtlety C2 tests on the TEF: separating courtesy from the decision.'],
        ],
      ),
      dict(
        'Sous couvert de courtoisie, cette critique regrette l’absence d’audace stylistique.',
        {
          voice: 'f2',
          hint: b('Watch "Sous couvert de" and "l’absence d’audace".', 'Attention à « Sous couvert de » et à « l’absence d’audace ».'),
        },
      ),
      sort(
        b('Classify each pragmatic cue: Face-saving courtesy or Underlying refusal / critique.', 'Classez chaque formule : Courtoisie ménageant la face ou Refus / Critique de fond.'),
        [b('Face-saving courtesy', 'Courtoisie / Hommage initial'), b('Actual refusal or critique', 'Refus ou réserve de fond')],
        [
          ['Le comité salue unanimement la rigueur de votre enquête.', 0],
          ['Votre projet ne saurait trouver dans notre ligne éditoriale l’écho attendu.', 1],
          ['L’ouvrage séduit par sa reconstitution scrupuleuse.', 0],
          ['On regrettera une écriture d’une sagesse un peu convenue.', 1],
          ['Ce discours passe sous silence l’inégalité des ressources initiales.', 1],
        ],
      ),
      gap(
        P.completeText,
        'En dépit d’une ___ documentaire saluée, l’ouvrage adopte une facture ___ qui ___ tacitement l’adhésion du lecteur aux conventions.',
        [['rigueur'], ['convenue'], ['présuppose']],
        {
          choices: [
            ['rigueur', 'audace', 'faille'],
            ['convenue', 'inédite', 'subversive'],
            ['présuppose', 'dément', 'exclut'],
          ],
          explain: b('Rigueur documentaire (scholarly rigor), facture convenue (conventional/predictable style), présuppose tacitement (tacitly presupposes).', '« Rigueur documentaire », « facture convenue », « présuppose tacitement ».'),
        },
      ),
      ord(
        P.order,
        'Ce discours généreux présuppose tacitement une égalité initiale introuvable.',
        {
          tr: b('This generous discourse tacitly presupposes an initial equality nowhere to be found.', 'Ce discours généreux présuppose tacitement une égalité initiale introuvable.'),
          extra: ['démontre'],
          explain: b('Ce discours généreux + présuppose tacitement + une égalité initiale introuvable.', 'Verbe clé de pragmatique : « présupposer tacitement ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['une facture convenue', b('a predictable / conventional execution', 'réalisation soignée mais sans originalité')],
          ['passer sous silence', b('to pass over in silence / omit', 'taire volontairement ou négliger un fait')],
          ['rencontrer un écho', b('to find resonance / fit a readership', 'trouver sa place et son public')],
          ['sous couvert de', b('under the guise / pretext of', 'en prenant l’apparence de')],
        ],
      ),
      mc(
        P.best,
        [
          b('It exposes the unstated premise required for the opponent’s claim to make sense.', 'Elle dévoile la prémisse implicite nécessaire pour que le propos adverse tienne debout.'),
          b('It announces a proven statistical conclusion supported by all surveys.', 'Elle annonce une conclusion chiffrée approuvée par toutes les enquêtes.'),
          b('It quotes the opponent’s exact opening sentence word for word.', 'Elle cite littéralement la première phrase du contradicteur.'),
          b('It signals that the writer accepts the premise without question.', 'Elle montre que l’auteur adhère pleinement à cette prémisse.'),
        ],
        {
          fr: 'Dans une tribune C2, quelle fonction critique remplit la tournure « Ce raisonnement présuppose silencieusement que… » ?',
          explain: b('Exposing a silent presupposition attacks the hidden foundation of an argument before proving it false against real facts.', 'Nommer un présupposé silencieux permet d’attaquer la fondation cachée du raisonnement adverse.'),
        },
      ),
    ],
    [
      b('In diplomatic French letters, the polite paragraph opens; the decisive "Toutefois / Néanmoins" delivers the real verdict.', 'Dans les courriers diplomatiques, le premier paragraphe flatte ; « Toutefois / Néanmoins » livre la décision réelle.'),
      b('« Irréprochable mais convenu » in French criticism signals technical competence without creative originality.', '« Irréprochable mais convenu » reconnaît la maîtrise technique tout en déplorant le manque d’audace.'),
      b('Always hunt for « présuppose que… » and « passe sous silence… » to diagnose pragmatic critique at C2.', 'Repérez « présuppose que… » et « passe sous silence… » pour identifier la critique pragmatique C2.'),
    ],
    [
      ['un présupposé', b('an unstated presupposition / premise', 'idée préalable tenue pour acquise sans être dite')],
      ['convenu (style)', b('conventional / predictable / trite', 'attendu, conforme aux clichés sans originalité')],
      ['passer sous silence', b('to omit / ignore deliberately', 'ne pas mentionner un élément décisif')],
      ['sous couvert de', b('under the pretext / guise of', 'en s’abritant derrière l’apparence de')],
      ['l’érudition (f.)', b('deep scholarly learning', 'vaste savoir savant et documenté')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-18-l4-40q-sprint-tactics', 'tef26-ce-18-l4-sprint-40-questions-arbitrage'],
    b('High-speed 40-Q sprint & distractor surgery', 'Sprint 40 questions et chirurgie des pièges'),
    b('Train disciplined 40-to-50-second elimination across urbanism, bioethics, and balanced "neither-nor" arguments.', 'S’entraîner à trancher en 40 à 50 secondes sur urbanisme, bioéthique et positions en « ni… ni… ».'),
    [
      b('Recognize the "neither extreme A nor extreme B" (entre X et Y, une troisième voie) architecture instantly', 'Repérer d’emblée l’architecture « entre X et Y, une troisième voie » ou « ni… ni… »'),
      b('Eliminate three distractors fast by checking Polarity, Scope, and Unstated Extrapolation', 'Éliminer trois pièges en un coup d’œil par Polarité, Portée et Extrapolation absente'),
      b('Use TEF free navigation strategically across the 40-question, 60-minute reading session', 'Exploiter la navigation libre du TEF CE sur 40 questions en 60 minutes'),
    ],
    13,
    [
      tip(
        b('40-Question TEF CE Sprint Protocol (60 minutes)', 'Protocole de sprint sur les 40 questions du TEF CE (60 min)'),
        b(
          'On the modernized **TEF Reading** exam, you have **free navigation** across all 40 questions and **zero penalty** for guessing:\n• **Pass 1 (Minutes 0-22)**: sweep Q1-Q22 (notices, emails, short ads/articles) cleanly to bank time.\n• **Pass 2 (Minutes 22-48)**: tackle B2/C1 columns and legal/policy docs using **Question -> Pivot Word -> 3-Filter Elimination**.\n• **Pass 3 (Minutes 48-60)**: resolve flagged C2 items calmly and verify **zero blank answers** before final submission!',
          'Au **TEF CE** modernisé, la **navigation est libre** sur les 40 questions avec **zéro point négatif** :\n• **Vague 1 (0-22 min)** : bouclez Q1-Q22 (avis, courriels, brèves) pour constituer une réserve de temps.\n• **Vague 2 (22-48 min)** : traitez chroniques et textes juridiques par **Question -> Charnière -> Élimination**.\n• **Vague 3 (48-60 min)** : reprenez les items C2 marqués et vérifiez qu’aucune question ne reste sans réponse !',
        ),
      ),
      doc(
        DOC_SPRINT_PATRIMOINE,
        b('What urban policy does the author advocate between freezing old districts and tearing them down?', 'Quelle politique urbaine l’auteur défend-il entre muséification et destruction des quartiers anciens ?'),
        [
          b('Measured energy retrofits of historic buildings combined with preserving genuine residential diversity.', 'Une adaptation énergétique sobre des bâtiments anciens associée au maintien d’une vraie mixité résidentielle.'),
          b('Replacing all historic facades with modern glass towers to boost energy efficiency.', 'Remplacer les façades anciennes par des tours modernes pour réduire la consommation.'),
          b('Turning old districts exclusively into heritage museums closed to ordinary residents.', 'Transformer les quartiers anciens en musées préservés sans habitants permanents.'),
          b('Banning all energy renovations in old neighbourhoods so streets remain identical.', 'Interdire toute rénovation énergétique dans le bâti ancien pour le figer à l’identique.'),
        ],
        {
          timer: 40,
          explain: b('"Entre la table rase destructrice et le pastiche figé, une troisième voie existe" rejects both extremes in favour of "adaptation énergétique sobre" + "mixité résidentielle réelle".', 'L’auteur rejette à la fois la destruction (« table rase ») et la muséification (« pastiche figé ») pour proposer une voie médiane.'),
        },
      ),
      doc(
        DOC_SPRINT_BIOETHIQUE,
        b('What stance does the hospital ethics committee take on predictive readmission algorithms?', 'Quelle position le comité d’éthique hospitalier adopte-t-il face aux algorithmes prédictifs ?'),
        [
          b('Neither a blanket ban nor blind delegation: conditional deployment with ongoing local checks and clinician primacy.', 'Ni interdiction de principe ni délégation aveugle : un usage encadré par validation locale et primauté du clinicien.'),
          b('Immediate prohibition of every predictive indicator in hospital wards.', 'Une interdiction immédiate de tout outil statistique à l’hôpital.'),
          b('Allowing predictive software to discharge or readmit patients without human review.', 'Autoriser les modèles à décider seuls des réadmissions sans avis médical.'),
          b('Validating predictive software once at purchase without ongoing local checks.', 'Valider l’outil une seule fois à l’achat sans contrôle local continu.'),
        ],
        {
          timer: 45,
          explain: b('"Ne saurait être ni proscrit par principe ni délégué sans contrôle" + "subordonner à validation locale continue" + "aucun indicateur ne peut se substituer au clinicien".', 'Formule typique « ni… ni… » complétée par deux garde-fous : validation continue et primauté du médecin.'),
        },
      ),
      mc(
        P.best,
        [
          b('It rejects both extremes at once, signalling a balanced third position.', 'Elle écarte simultanément les deux extrêmes pour ouvrir une voie médiane nuancée.'),
          b('It confirms that the first extreme is entirely acceptable.', 'Elle valide pleinement la première des deux options extrêmes.'),
          b('It proves the author holds no opinion on the topic.', 'Elle indique que l’auteur refuse de prendre position.'),
          b('It equates the two extremes as identical solutions.', 'Elle assimile les deux extrêmes à une seule et même mesure.'),
        ],
        {
          fr: 'En sprint C2, qu’annonce immédiatement la structure « ne saurait être ni X par principe, ni Y sans contrôle » ?',
          explain: b('"Ne saurait être ni A ni B" always forecasts a conditional middle path ("subordonner à…") and eliminates any all-or-nothing distractor.', 'La structure « ni A ni B » permet d’éliminer instantanément tous les distracteurs absolus (« interdire totalement / autoriser sans limite »).'),
        },
      ),
      sort(
        b('Diagnose why each distractor fails in a C2 sprint: Polarity reversal, Degree inflation, or False extreme.', 'Diagnostiquez l’erreur de chaque distracteur C2 : Inversion de sens, Excès d’intensité ou Faux extrême (« ni… ni… »).'),
        [b('Polarity reversal', 'Inversion de sens'), b('Degree inflation', 'Exagération d’intensité'), b('False all-or-nothing extreme', 'Faux extrême (ignore le « ni… ni… »)')],
        [
          ['Le texte parle d’« infirmer » ; le choix affirme « confirmer ».', 0],
          ['Le texte note une « adhésion mesurée » ; le choix écrit « rejet unanime ».', 1],
          ['Le texte propose une « troisième voie » ; le choix exige « l’interdiction totale ».', 2],
          ['Le texte dit « légèrement en retrait » ; le choix dit « effondrement historique ».', 1],
          ['Le texte refuse « ni proscrit ni délégué sans contrôle » ; le choix dit « bannir dès demain ».', 2],
        ],
      ),
      dict(
        'Entre la table rase et le pastiche figé, une troisième voie sobre demeure possible.',
        {
          voice: 'm',
          hint: b('Watch "table rase" (no plural) and "pastiche figé".', 'Attention à « table rase » et « pastiche figé ».'),
        },
      ),
      gap(
        P.completeText,
        'Ce dispositif ne saurait être ___ par principe, mais ___ à une validation locale, sans jamais se ___ au jugement du praticien.',
        [['proscrit'], ['subordonné'], ['substituer']],
        {
          choices: [
            ['proscrit', 'prescrit', 'infirmé'],
            ['subordonné', 'sanctuarisé', 'dissous'],
            ['substituer', 'superposer', 'contrarier'],
          ],
          explain: b('Proscrit (banned), subordonné à (conditioned upon), se substituer à (replace/take the place of).', '« Proscrit par principe », « subordonné à », « se substituer au jugement ».'),
        },
      ),
      ord(
        P.order,
        'Aucun indicateur statistique ne peut remplacer l’appréciation singulière du médecin.',
        {
          tr: b('No statistical indicator can replace the physician’s individual judgment.', 'Aucun indicateur statistique ne peut remplacer l’appréciation singulière du médecin.'),
          extra: ['toujours'],
          explain: b('Aucun indicateur statistique + ne peut remplacer + l’appréciation singulière du médecin.', 'Négation absolue « Aucun… ne » sans « pas ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['faire table rase', b('to sweep away completely / start from scratch', 'détruire tout l’existant pour repartir à zéro')],
          ['sanctuariser sous cloche', b('to freeze rigidly like a museum piece', 'figer hors du temps et de la vie réelle')],
          ['se substituer à', b('to replace / take the place of', 'remplacer entièrement')],
          ['une adhésion mesurée', b('cautious / lukewarm endorsement', 'accord modéré et sans emballement')],
        ],
      ),
      conj(
        'résoudre',
        b('Present tense (resolving complex dilemmas at C2)', 'Présent (résoudre un dilemme complexe)'),
        [
          ['je', 'résous'],
          ['tu', 'résous'],
          ['il / elle', 'résout'],
          ['nous', 'résolvons'],
          ['vous', 'résolvez'],
          ['ils / elles', 'résolvent'],
        ],
        {
          given: [0, 3],
          explain: b('Singular drops the d (je résous, il résout); plural brings back l-v (nous résolvons, ils résolvent).', 'Le singulier perd le d (je résous, il résout) ; le pluriel retrouve le radical résolv- (nous résolvons).'),
        },
      ),
      say(
        'Entre l’interdiction de principe et l’usage aveugle, le comité préconise une vigilance continue.',
        b('Between a blanket ban and blind use, the committee recommends ongoing vigilance.', 'Entre l’interdiction de principe et l’usage aveugle, le comité préconise une vigilance continue.'),
        { tip: b('Pause slightly after "aveugle" to highlight the balanced resolution.', 'Marquez une légère pause après « aveugle » pour détacher la conclusion.') },
      ),
    ],
    [
      b('In the 60-minute TEF CE, bank time on Q1-Q22 so you never rush the final C1-C2 essay items.', 'Sur les 60 min du TEF CE, économisez du temps sur Q1-Q22 pour aborder sereinement les derniers textes C1-C2.'),
      b('Whenever you read « ni X ni Y », immediately eliminate options promoting either extreme.', 'Dès que vous lisez « ni X ni Y », rayez d’office les options défendant l’un des deux extrêmes.'),
      b('Leave zero blanks at minute 59: TEF Reading carries zero guessing penalty.', 'Ne laissez aucune question vide à la 59e minute : il n’y a aucun point négatif au TEF.'),
    ],
    [
      ['faire table rase', b('to wipe the slate clean / demolish all', 'supprimer intégralement l’existant')],
      ['se substituer à', b('to take the place of / supplant', 'remplacer complètement')],
      ['proscrit par principe', b('banned as a matter of principle', 'interdit a priori sans exception')],
      ['la mixité résidentielle', b('social/residential mix in housing', 'coexistence de foyers variés dans un quartier')],
      ['l’obsolescence (f.)', b('obsolescence / becoming outdated', 'vieillissement rendant un bien inadapté')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-18-l5-devoir-note-tef', 'tef26-ce-18-l5-devoir-note-tef'],
    b('Graded TEF Assignment: C2 Mastery Sprint', 'Devoir noté type TEF : sprint de synthèse C2'),
    b('Pass a final C2 timed sprint across philosophical prose, polite committee refusal, structural architecture critique, research ethics, and a translation capstone.', 'Réussir le devoir noté C2 final sur prose philosophique, refus académique courtois, architecture, éthique scientifique et synthèse sur la traduction.'),
    [
      b('Achieve zero-error paraphrase precision across 8 timed C2 items (45-65 seconds each)', 'Atteindre la précision C2 sur 8 questions chronométrées (45 à 65 secondes par document)'),
      b('Separate correlation vs intention, honest error vs misconduct, and structural trade-offs rapidly', 'Distinguer corrélation/intention, erreur honnête/fraude et compromis techniques à haute vitesse'),
      b('Synthesize a two-paragraph C2 essay on translation fidelity without falling for fluency traps', 'Synthétiser un essai C2 en deux paragraphes sur la traduction sans céder aux contresens'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: C2 Reading Precision Sprint', 'Devoir noté type TEF : sprint de précision C2'),
        b(
          '**Final C2 TEF Protocol**: Simulate the hardest final stretch of the 40-question TEF CE. Watch the timer, eliminate polarity/degree/paronym traps first, and verify every nuance in the two-paragraph capstone essay.',
          '**Protocole final TEF C2** : simulez le dernier quart d’heure des 40 questions du TEF CE. Surveillez le chrono, écartez d’abord inversions, excès de degré et paronymes, puis vérifiez chaque nuance du texte de synthèse final.',
        ),
      ),
      doc(
        DOC_EXAM_PHILO_TECH,
        b('What fundamental limit of statistical behavior prediction does this philosophical excerpt state?', 'Quelle limite fondamentale de la prédiction statistique cet extrait philosophique expose-t-il ?'),
        [
          b('Predicting what someone will likely choose does not explain the inner meaning or reasons behind that choice.', 'Anticiper statistiquement un choix probable ne révèle ni les raisons d’agir ni le sens que le sujet lui donne.'),
          b('Statistical correlations always prove the exact motives driving human intentions.', 'Une corrélation juste explique toujours avec exactitude les intentions profondes du sujet.'),
          b('Human choices can never be anticipated statistically, even approximately.', 'Les comportements humains résistent absolument à toute prévision statistique.'),
          b('Deterministic philosophy rejects the existence of statistical correlation.', 'La philosophie déterministe nie la justesse des corrélations statistiques.'),
        ],
        {
          timer: 45,
          explain: b('"La justesse d’une corrélation demeure muette sur les raisons d’agir" + "n’équivaut jamais à élucider l’intention".', 'Prévoir avec justesse n’équivaut pas à comprendre le sens ni les raisons intérieures d’un choix.'),
        },
      ),
      doc(
        DOC_EXAM_LETTRE_ACADEMIE,
        b('Why was this postdoctoral candidate’s application turned down despite praise for its fieldwork?', 'Pourquoi la candidature postdoctorale a-t-elle été écartée malgré l’éloge du terrain d’enquête ?'),
        [
          b('Limited annual funding and partial overlap with work already underway at the host lab kept it below the selection cutoff.', 'Un budget contraint et un recoupement partiel avec des recherches déjà en cours au laboratoire d’accueil l’ont empêchée d’atteindre le rang utile.'),
          b('The committee found the research topic unoriginal and poorly documented.', 'La commission a jugé la problématique banale et le terrain insuffisant.'),
          b('The candidate missed the application deadline for the annual fellowship.', 'Le candidat a déposé son dossier après la clôture de la campagne annuelle.'),
          b('The host laboratory bans any research on urban language policies.', 'Le laboratoire d’accueil interdit tout travail sur les politiques linguistiques urbaines.'),
        ],
        {
          timer: 50,
          explain: b('"Enveloppe annuelle demeurant strictement contrainte" + "problématique recoupant partiellement des travaux déjà engagés" explain the polite rejection despite fieldwork praise.', 'Le refus poli (« n’a pu être retenue au rang utile ») tient aux limites budgétaires et au recoupement thématique.'),
        },
      ),
      doc(
        DOC_EXAM_ARTICLE_URBANISME,
        b('Why do structural engineers express cautious reserve toward « fully reversible » buildings?', 'Pourquoi les ingénieurs de structure accueillent-ils avec réserve le bâtiment dit « intégralement réversible » ?'),
        [
          b('Although movable partitions extend lifespan, standardized spans demand thicker materials that raise upfront carbon impact.', 'Si les cloisons modulaires prolongent l’usage, la standardisation des portées impose des surépaisseurs alourdissant le bilan carbone initial.'),
          b('Modular partitions shorten the usable lifespan of modern office buildings.', 'Les cloisons modulaires réduisent la durée d’exploitation des bureaux.'),
          b('Structural engineers refuse to collaborate with architects on low-carbon projects.', 'Les ingénieurs refusent par principe toute innovation écologique dans le bâtiment.'),
          b('Reversible construction eliminates all upfront material surpluses automatically.', 'La construction réversible supprime d’emblée toute surépaisseur de matériaux.'),
        ],
        {
          timer: 50,
          explain: b('"Intérêt mesuré" + "Si la modularité… allonge, la standardisation… impose des surépaisseurs qui alourdissent le bilan carbone initial" captures the exact trade-off.', 'La concession initiale (« Si… ») cède la place au bémol principal sur le coût carbone de départ.'),
        },
      ),
      doc(
        DOC_EXAM_REGLEMENT_ETHIQUE,
        b('Under this scientific integrity charter, how is an honest mistake that invalidates a past article treated?', 'Selon cette charte d’intégrité, comment traite-t-on une erreur involontaire qui invalide un article antérieur ?'),
        [
          b('It requires publishing a prompt, transparent correction without moral or professional penalties.', 'Elle exige la publication rapide d’un rectificatif transparent, sans sanction morale ni professionnelle.'),
          b('It triggers the exact same disciplinary procedure as data fabrication under Article 14.', 'Elle relève automatiquement de la procédure disciplinaire de l’article 14 au même titre que la fraude.'),
          b('It is quietly ignored so as not to undermine the journal’s past prestige.', 'Elle reste passée sous silence afin de protéger le prestige de la revue.'),
          b('It automatically confirms that the original publication remains scientifically valid.', 'Elle confirme automatiquement la validité scientifique de la publication initiale.'),
        ],
        {
          timer: 45,
          explain: b('Contrast: deliberate fabrication -> disciplinary procedure ("ressortit à"); honest error invalidating ("infirmer") a paper -> prompt transparent correction, NO sanction.', 'Opposition nette : la fraude relève de la sanction disciplinaire ; l’erreur honnête infirmant un résultat impose un simple rectificatif sans sanction.'),
        },
      ),
      dict(
        'Traduire avec rigueur exige de préserver parfois l’étrangeté féconde du texte source.',
        {
          voice: 'f',
          hint: b('Watch "d’étrangeté" -> "l’étrangeté féconde du texte source".', 'Attention à « préserver parfois l’étrangeté féconde ».'),
        },
      ),
      gap(
        P.completeText,
        'Ce manquement ___ à l’article 14 ; en revanche, une erreur honnête venant ___ un résultat antérieur ___ toute sanction professionnelle.',
        [['ressortit'], ['infirmer'], ['exclut']],
        {
          choices: [
            ['ressortit', 'confirme', 'élucide'],
            ['infirmer', 'confirmer', 'prescrire'],
            ['exclut', 'obère', 'impose'],
          ],
          explain: b('Ressortit à (falls under Article 14), infirmer (invalidate/disprove), exclut (rules out any sanction).', '« Ressortit à l’article 14 », « infirmer un résultat », « exclut toute sanction ».'),
        },
      ),
      ord(
        P.order,
        'La justesse d’une corrélation demeure muette sur les raisons d’agir.',
        {
          tr: b('The accuracy of a correlation remains silent on the reasons for acting.', 'La justesse d’une corrélation demeure muette sur les raisons d’agir.'),
          extra: ['éloquente'],
          explain: b('La justesse d’une corrélation + demeure muette + sur les raisons d’agir.', 'Accord féminin de « muette » avec « La justesse ».'),
        },
      ),
      conj(
        'convaincre',
        b('Present tense (note c -> qu before vowels in plural!)', 'Présent (c devient qu au pluriel)'),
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
          explain: b('Singular ends in -cs, -cs, -c (il convainc, NO t!); plural switches to -qu- (nous convainquons, ils convainquent).', 'Il convainc s’écrit sans t final ; au pluriel, c devient qu (nous convainquons, ils convainquent).'),
        },
      ),
      mc(
        P.best,
        [
          b('It rejects the naive illusion that erasing every trace of foreignness makes a translation faithful.', 'Il critique l’illusion naïve selon laquelle effacer toute trace d’altérité rendrait la traduction fidèle.'),
          b('It recommends rewriting every foreign work until readers forget it was translated.', 'Il préconise de réécrire chaque œuvre pour masquer son origine étrangère.'),
          b('It claims fluent prose is impossible whenever an author preserves cultural nuance.', 'Il soutient que la fluidité devient impossible dès qu’on garde une nuance culturelle.'),
          b('It argues that translation should eliminate all cultural surprises to protect reader habits.', 'Il affirme que la traduction doit supprimer toute surprise culturelle pour rassurer le lecteur.'),
        ],
        {
          fr: 'Dans le texte final sur la traduction, pourquoi l’auteur qualifie-t-il de « naïf » l’idéal de « transparence absolue » ?',
          explain: b('Smoothing away every cultural difference ("gommer toute rugosité culturelle") robs the reader of encountering another culture’s thought.', 'Effacer les aspérités culturelles pour ménager nos habitudes prive le lecteur de la véritable rencontre avec l’ailleurs.'),
        },
      ),
      doc(
        DOC_EXAM_CAPSTONE_C2,
        b('Capstone synthesis: How does the essayist redefine true fidelity in translation across both paragraphs?', 'Synthèse C2 : comment l’essayiste redéfinit-il la fidélité véritable en traduction sur l’ensemble des deux paragraphes ?'),
        [
          b('True fidelity resists erasing cultural roughness under the guise of smoothness and instead crafts a welcoming home in the target language for unfamiliar thought.', 'Elle refuse d’effacer les aspérités culturelles au nom de la fluidité et façonne dans la langue d’arrivée un accueil hospitalier pour une pensée venue d’ailleurs.'),
          b('True fidelity demands making every translated book sound as if it had originally been written in the reader’s native culture.', 'Elle consiste à effacer le texte traduit pour donner l’illusion qu’il fut pensé directement dans la langue d’arrivée.'),
          b('True fidelity prioritizes effortless reading comfort above preserving any stylistic or cultural friction.', 'Elle privilégie le confort immédiat du lecteur au prix d’un aplanissement complet des aspérités.'),
          b('True fidelity rejects hospitality in the target language and leaves passages untranslated.', 'Elle refuse tout travail d’accueil dans la langue d’arrivée en laissant les phrases non traduites.'),
        ],
        {
          timer: 65,
          explain: b('Paragraph 1 rejects "transparence absolue" and "gommer toute rugosité"; Paragraph 2 defines rigor positively ("non pas à aplanir… mais à inventer dans notre propre idiome un accueil hospitalier").', 'Le premier paragraphe récuse l’effacement lisse ; le second définit positivement l’accueil hospitalier sans aplanir la pensée source.'),
        },
      ),
    ],
    [
      b('Cross-check both paragraphs of a C2 essay: the first often refutes an illusion, while the second states the positive redefinition.', 'Dans un essai C2 en deux paragraphes, le premier écarte souvent une illusion et le second formule la définition positive.'),
      b('Track exact distinctions: correlation ≠ intention, honest error (infirmer) ≠ misconduct (ressortir à sanction).', 'Retenez les frontières nettes : corrélation ≠ intention, erreur honnête (infirmer) ≠ fraude disciplinaire (ressortir à).'),
      b('Never let flattering opening praise blind you to polite refusal cues (« enveloppe contrainte », « rang utile »).', 'Ne laissez jamais les éloges d’ouverture masquer un refus net (« rang utile », « ne pouvoir rencontrer l’écho »).'),
    ],
    [
      ['élucider', b('to elucidate / shed clear light on', 'éclairer pleinement un sens ou motif')],
      ['une aspérité', b('a rough edge / distinctive friction', 'relief singulier résistant à l’uniformisation')],
      ['aplanir', b('to smooth down / flatten out', 'gommer les reliefs et différences')],
      ['sous couvert de', b('under the cloak / guise of', 'sous l’apparence flatteuse de')],
      ['au rang utile', b('within the funded / selected rank', 'dans les places retenues pour financement')],
    ],
  ),
];

export default lessons;
