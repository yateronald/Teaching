import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Dense TEF reading passages and 40-question Lexique & Structure gap-fills demand surgical precision between positive, negative, and missing-resource causes (grâce à, à cause de, en raison de, faute de, d’autant plus que), real vs intended outcomes (si bien que, dès lors, de sorte que + ind. vs subj.), and formal purpose or preventive fear (afin de/que, en vue de, de crainte que).',
    'Les textes denses de compréhension écrite et les 40 QCM de Lexique et Structure exigent une précision chirurgicale entre cause positive, négative ou par manque (grâce à, à cause de, en raison de, faute de, d’autant plus que), conséquence réelle ou voulue (si bien que, dès lors, de sorte que + ind. ou subj.) et but ou crainte (afin de/que, en vue de, de crainte que).',
  ),
  outcomes: [
    b('Select the exact causal marker by semantic polarity and syntax (grâce à, à cause de, faute de, d’autant plus que)', 'Choisir le marqueur causal exact selon son sens et sa syntaxe (grâce à, à cause de, faute de, d’autant plus que)'),
    b('Control the indicative vs subjunctive mood shift after de sorte que and separate si bien que from dès lors', 'Maîtriser le basculement indicatif/subjonctif après de sorte que et distinguer si bien que de dès lors'),
    b('Pair purpose and fear markers cleanly with nouns, infinitives, or subjunctive clauses (en vue de, afin de/que, de crainte que)', 'Construire correctement le but et la crainte (en vue de + nom, afin de + inf., afin que / de crainte que + subjonctif)'),
    b('Chain cause, consequence, and purpose smoothly inside a 205-255 word TEF Section B reader letter', 'Enchaîner cause, conséquence et but avec fluidité dans une lettre au lecteur de 205 à 255 mots'),
  ],
};

const DOC_L1_NOTICE: Doc = {
  look: 'notice',
  title: b('Avis aux usagers - Réseau de transport métropolitain', 'Avis aux usagers - Réseau de transport métropolitain'),
  text: 'En raison des travaux de modernisation sur le pont central, la ligne de tramway T3 est interrompue ce week-end entre Gare Nord et Parc Sud. Faute de chauffeurs supplémentaires disponibles pour la soirée, la fréquence des navettes de remplacement passera à quinze minutes après 21 h. Les abonnés bénéficient toutefois d’un report gratuit sur le métro grâce à l’accord conclu avec la régie urbaine.',
  source: b('Régie des transports - Communiqué officiel', 'Régie des transports - Communiqué officiel'),
};

const DOC_L3_PRESS: Doc = {
  look: 'article',
  title: b('Le Progrès régional - Reconversion professionnelle', 'Le Progrès régional - Reconversion professionnelle'),
  text: 'En vue d’attirer de nouveaux candidats vers les métiers techniques, la région ouvre trois centres de formation dès la rentrée. Jusqu’ici, faute de bourses adaptées aux adultes en reconversion, de nombreux travailleurs renonçaient à quitter leur emploi, si bien que les ateliers locaux peinaient à recruter. Ce dispositif garantit désormais une rémunération mensuelle, de crainte que les charges familiales ne freinent les inscriptions.',
  source: b('Le Progrès régional - Économie locale 2026', 'Le Progrès régional - Économie locale 2026'),
};

const DOC_L5_PRESS: Doc = {
  look: 'article',
  title: b('Observatoire de l’emploi - Pénurie de techniciens', 'Observatoire de l’emploi - Pénurie de techniciens'),
  text: 'Faute d’orienter suffisamment d’élèves vers les filières industrielles, plusieurs PME reportent leurs commandes à l’automne, d’autant plus que les départs à la retraite s’accélèrent cette année. La chambre de métiers réorganise donc ses journées portes ouvertes dès avril, de sorte que les collégiens et leurs parents découvrent concrètement ces débouchés avant le choix des vœux.',
  source: b('Observatoire de l’emploi - Note de conjoncture', 'Observatoire de l’emploi - Note de conjoncture'),
};

const C = 'tef26-gr-13';
const SUBJ_PRES = b('subjonctif présent', 'subjonctif présent');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-gr-13-l1-causal-shades-faute-de-dautant', 'tef26-gr-13-l1-nuances-de-la-cause'],
    b('Causal shades: grâce à, faute de, d’autant plus que', 'Nuances de la cause : grâce à, faute de, d’autant plus que'),
    b('Stop overusing parce que and master semantic polarity, lack-of-resource markers, and reinforcing cause in TEF passages.', 'Dépasser le simple parce que en maîtrisant la valeur positive/négative, le manque (faute de) et la cause renforcée (d’autant plus que).'),
    [
      b('Separate grâce à (+), à cause de (-), en raison de (neutral), and faute de (absence)', 'Distinguer grâce à (+), à cause de (-), en raison de (neutre) et faute de (manque)'),
      b('Use d’autant plus que to add decisive weight to an existing argument', 'Employer d’autant plus que pour renforcer une cause déjà solide'),
      b('Extract exact causal chains quickly from administrative notices and CE clips', 'Repérer avec précision les causes dans un avis officiel ou un article TEF'),
    ],
    12,
    [
      exam(
        b('2026 TEF Logic Rubric: Semantic polarity & missing-noun traps', 'Barème TEF 2026 : polarité sémantique et pièges logiques'),
        b(
          'In TEF CE and Lexique & Structure (40 MCQs), distractors rarely test *parce que* alone; they pit **grâce à** (positive cause) against **à cause de** (negative cause), **en raison de** (formal neutral cause), **faute de** (cause by lack/absence), and **d’autant plus que** ("especially since"). Choosing the wrong polarity loses an easy NCLC 7+ point.',
          'Dans les textes lacunaires de CE et en Lexique et Structure (40 QCM), les distracteurs opposent systématiquement **grâce à** (cause heureuse), **à cause de** (cause défavorable), **en raison de** (cause neutre officielle), **faute de** (manque empêchant l’action) et **d’autant plus que** (« surtout parce que »). Une erreur de polarité coûte un point précieux vers le NCLC 7+.',
        ),
      ),
      card(
        b('Six B2 causal tools by meaning & structure', 'Six outils B2 de la cause selon sens et construction'),
        b(
          'Match both the **attitude** (positive, negative, neutral, absence, pretext, added weight) and the **grammar** (noun phrase vs conjugated clause).',
          'Vérifiez toujours le **sens exact** (favorable, défavorable, neutre, manque, prétexte, renforcement) et la **structure** (groupe nominal ou proposition verbale).',
        ),
        {
          table: {
            head: [b('Marker', 'Marqueur'), b('Structure & Tone', 'Construction et valeur'), b('Example', 'Exemple')],
            rows: [
              ['grâce à', b('+ noun (positive result)', '+ nom (cause favorable)'), 'Le projet réussit grâce à l’appui des riverains.'],
              ['à cause de', b('+ noun (negative result)', '+ nom (cause négative)'), 'Le vol a été annulé à cause du verglas.'],
              ['en raison de', b('+ noun (neutral / official)', '+ nom (cause neutre soutenue)'), 'Le guichet ferme en raison d’un inventaire.'],
              ['faute de', b('+ noun without article / inf. (lack)', '+ nom sans article / inf. (manque)'), 'Faute de budget, le festival est reporté.'],
              ['d’autant plus que', b('+ ind. clause (especially since)', '+ indicatif (argument renforcé)'), 'Agissons vite, d’autant plus que l’été approche.'],
              ['sous prétexte que', b('+ ind. clause (dubious excuse)', '+ indicatif (fausse raison critiquée)'), 'Il refuse d’aider sous prétexte qu’il est pressé.'],
            ],
          },
          ex: [
            ['Faute de bénévoles disponibles, la collecte de samedi est reportée.', 'For lack of available volunteers, Saturday’s collection is postponed.'],
            ['Cette réforme presse, d’autant plus que les écarts régionaux se creusent.', 'This reform is urgent, especially since regional gaps are widening.'],
          ],
        },
      ),
      trap(
        b('Do not start a paragraph with "Car" or misuse "Grâce à"', 'Ne commencez jamais une phrase par « Car » et surveillez « Grâce à »'),
        b(
          '1. Never write *grâce à une tempête* or *grâce à la crise*: **grâce à** implies a **positive outcome**.\n2. Never begin a sentence with **car** (use **En effet,** or **Puisque** / **Étant donné que** at the start of a sentence!).\n3. With **faute de**, singular abstract or plural countable nouns typically drop the indefinite article: *faute de temps*, *faute de moyens* (not *faute des moyens*).',
          '1. N’écrivez jamais *grâce à une panne* : **grâce à** exige un **effet positif**.\n2. **Car** ne s’emploie pas en tête de phrase (utilisez **En effet,** ou **Puisque** / **Étant donné que**).\n3. Après **faute de**, on omet généralement l’article : *faute de temps*, *faute de moyens* (et non *faute des moyens*).',
        ),
      ),
      flash(
        b('Precision cause markers B2', 'Marqueurs précis de la cause B2'),
        [
          ['faute de (+ nom / inf.)', b('for lack of / due to a shortage of', 'par manque de')],
          ['en raison de (+ nom)', b('owing to / due to (neutral, formal)', 'à cause de (ton administratif neutre)')],
          ['d’autant plus que', b('especially since / all the more because', 'surtout parce que (ajoute du poids)')],
          ['étant donné que', b('given that (established cause)', 'puisque, compte tenu du fait que')],
          ['du fait que (+ ind.)', b('because of the fact that', 'en raison du fait que')],
          ['sous prétexte que', b('on the pretext that (sceptical tone)', 'en invoquant une excuse contestable')],
        ],
      ),
      doc(
        DOC_L1_NOTICE,
        b('According to this transit notice, why will evening shuttle buses run every 15 minutes?', 'Selon cet avis, pourquoi les navettes du soir passeront-elles toutes les quinze minutes ?'),
        [
          b('Because there are not enough extra drivers available for the evening.', 'Parce qu’il manque de chauffeurs supplémentaires disponibles pour la soirée.'),
          b('Because the central bridge is closed permanently all year.', 'Parce que le pont central ferme définitivement toute l’année.'),
          b('Thanks to the free transfer agreement with the urban metro.', 'Grâce à l’accord de report gratuit sur le métro.'),
          b('Because passengers preferred waiting fifteen minutes after 9 p.m.', 'Parce que les voyageurs ont demandé un intervalle de quinze minutes.'),
        ],
        {
          explain: b('"Faute de chauffeurs supplémentaires disponibles pour la soirée" pinpoints the exact cause of the 15-minute shuttle interval.', '« Faute de chauffeurs supplémentaires disponibles pour la soirée » donne la cause exacte de la cadence réduite.'),
        },
      ),
      mc(
        P.word,
        ['faute de', 'grâce à', 'à cause du', 'pour'],
        {
          fr: 'La séance extraordinaire du conseil a dû être reportée ___ financement suffisant.',
          explain: b('"financement suffisant" lacks an article and expresses an absent resource -> "faute de".', 'Le manque d’article devant « financement suffisant » et l’idée d’absence imposent « faute de ».'),
        },
      ),
      mc(
        P.word,
        ['d’autant plus que', 'faute de', 'en raison de', 'afin que'],
        {
          fr: 'L’isolation des bâtiments publics s’impose, ___ les prix de l’énergie ont fortement progressé.',
          explain: b('Adding an extra reinforcing reason after a comma takes "d’autant plus que" (+ indicative clause).', 'Pour renforcer un argument déjà posé par un fait réel supplémentaire, on utilise « d’autant plus que ».'),
        },
      ),
      sort(
        b('Sort each causal marker by its exact semantic category.', 'Classez chaque marqueur causal selon sa nuance exacte.'),
        [b('Positive / neutral cause', 'Cause favorable / neutre'), b('Negative / lack cause', 'Cause négative / manque'), b('Reinforcing / pretext clause', 'Cause renforcée / prétexte')],
        [
          ['grâce à', 0],
          ['en raison de', 0],
          ['à cause de', 1],
          ['faute de', 1],
          ['d’autant plus que', 2],
          ['sous prétexte que', 2],
        ],
      ),
      gap(
        P.completeText,
        '___ intempéries exceptionnelles, le salon agricole est reporté. De nombreux exposants déplorent cette annonce, ___ réservations déjà engagées sont coûteuses ; ils comprennent toutefois la décision ___ sécurité.',
        [['En raison d’'], ['d’autant plus que les'], ['par souci de']],
        {
          choices: [
            ['En raison d’', 'Grâce à des', 'Faute d’'],
            ['d’autant plus que les', 'faute des', 'à cause des'],
            ['par souci de', 'grâce à', 'sous prétexte de'],
          ],
          explain: b('1. Neutral official weather cause -> En raison d’. 2. Reinforcing added loss -> d’autant plus que les. 3. Out of concern for safety -> par souci de.', '1. Cause météo neutre officielle -> En raison d’. 2. Cause renforcée -> d’autant plus que les. 3. Motif prudentiel -> par souci de.'),
        },
      ),
      ord(
        P.order,
        'Faute de moyens suffisants, le centre culturel fermera ses portes.',
        {
          tr: b('For lack of sufficient funds, the cultural centre will close its doors.', 'Faute de moyens suffisants, le centre culturel fermera ses portes.'),
          extra: ['grâce', 'afin'],
          explain: b('"Faute de + noun without article" opens the sentence cleanly before the consequence.', '« Faute de + nom sans article » ouvre nettement la phrase avant l’effet annoncé.'),
        },
      ),
      pairs(
        P.match,
        [
          ['grâce à (+ nom)', b('thanks to (positive cause)', 'cause heureuse permettant un succès')],
          ['faute de (+ nom)', b('for lack of (missing resource)', 'manque empêchant une action')],
          ['en raison de (+ nom)', b('due to (neutral / formal)', 'cause neutre de registre administratif')],
          ['d’autant plus que', b('especially since (added weight)', 'renforce une raison déjà valable')],
        ],
      ),
    ],
    [
      b('Match polarity carefully: grâce à (+), à cause de (-), en raison de (neutral), faute de (missing).', 'Respectez la polarité : grâce à (+), à cause de (-), en raison de (neutre), faute de (manque).'),
      b('Omit articles after "faute de" with abstract or plural nouns (faute de temps, faute de places).', 'Supprimez l’article après « faute de » devant un nom abstrait ou pluriel (faute de temps, faute de places).'),
      b('Use "d’autant plus que" to sharpen Section B arguments by adding a second decisive fact.', 'Utilisez « d’autant plus que » en section B pour ajouter un fait décisif à votre argument.'),
    ],
    [
      ['un report gratuit', b('free fare transfer', 'utilisation gratuite d’une autre ligne')],
      ['les intempéries', b('severe weather', 'conditions météorologiques violentes')],
      ['s’imposer', b('to be essential / stand out as needed', 'devenir évident et nécessaire')],
      ['par souci de', b('out of concern for', 'avec la volonté de préserver')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-gr-13-l2-consequence-and-de-sorte-que-trap', 'tef26-gr-13-l2-consequence-et-de-sorte-que'],
    b('Consequence precision & the de sorte que trap', 'Précision de la conséquence et piège de sorte que'),
    b('Distinguish si bien que, dès lors, au point que, and the critical indicative vs subjunctive split after de sorte que.', 'Distinguer si bien que, dès lors, au point que et le choix décisif indicatif/subjonctif après de sorte que.'),
    [
      b('Express observed outcomes crisply with si bien que, au point que, and par conséquent', 'Exprimer un résultat avéré avec si bien que, au point que et par conséquent'),
      b('Use dès lors to mark a decisive logical consequence ("from that moment / consequently")', 'Employer dès lors pour marquer une suite logique décisive'),
      b('Master the mood test after de sorte que (real outcome = indicative; intended goal = subjunctive)', 'Maîtriser la différence modale après de sorte que (résultat réel = indicatif ; but visé = subjonctif)'),
    ],
    12,
    [
      card(
        b('Consequence markers & logical flow', 'Marqueurs de conséquence et progression logique'),
        b(
          'At B2, move beyond *donc* and choose the exact nuance:\n- **si bien que + indicative**: direct factual result ("with the result that").\n- **au point que + indicative**: extreme degree ("to the point that").\n- **dès lors**: formal adverb/conjunction ("from then on / consequently").\n- **par conséquent / c’est pourquoi**: formal logical conclusion.',
          'Au niveau B2, dépassez *donc* en choisissant la nuance exacte :\n- **si bien que + indicatif** : conséquence factuelle directe.\n- **au point que + indicatif** : conséquence extrême d’intensité.\n- **dès lors** : suite logique et chronologique forte (« à partir de là, par suite »).\n- **par conséquent / c’est pourquoi** : conclusion logique formelle.',
        ),
        {
          table: {
            head: [b('Marker', 'Marqueur'), b('Mood / Placement', 'Mode / Position'), b('Example', 'Exemple')],
            rows: [
              ['si bien que', '+ indicatif (mid-sentence)', 'Les loyers ont bondi, si bien que les familles partent.'],
              ['au point que', '+ indicatif (extreme degree)', 'Le bruit a crû au point que les cours s’arrêtent.'],
              ['dès lors', b('clause-initial or post-verb', 'tête de phrase ou après verbe'), 'Le tarif baisse ; dès lors, la demande repart.'],
              ['c’est pourquoi', b('clause-initial (no comma after)', 'tête de phrase (sans virgule après)'), 'Le risque persiste, c’est pourquoi nous agissons.'],
            ],
          },
          ex: [
            ['La demande a doublé, si bien que les délais de livraison atteignent trois semaines.', 'Demand doubled, with the result that delivery times reach three weeks.'],
            ['L’accord a été signé hier ; dès lors, les travaux peuvent démarrer.', 'The agreement was signed yesterday; consequently, work can begin.'],
          ],
        },
      ),
      tip(
        b('The B2 exam classic: de sorte que + Indicative vs Subjunctive', 'Le classique B2 : de sorte que + indicatif ou subjonctif'),
        b(
          '**De sorte que** changes mood according to reality vs intention:\n- **Indicative = Observed Consequence** (it already happened or happens naturally as a result): *La salle a été insonorisée, de sorte que les voisins **n’entendent** plus rien.*\n- **Subjunctive = Intended Purpose** (instructions or goal aimed at making something happen): *Insonorisez la salle de sorte que les voisins **n’entendent** rien* : clearest with unmistakable verbs like **être, avoir, pouvoir, savoir**: *...de sorte que chacun **puisse** suivre* (subjunctive) vs *...de sorte que chacun **peut** suivre* (indicative result).',
          '**De sorte que** change de mode selon le réel ou l’intention :\n- **Indicatif = Conséquence constatée** (résultat réel) : *Le site a été traduit, de sorte que tous les habitants **peuvent** s’inscrire.*\n- **Subjonctif = But recherché** (objectif d’une action ou consigne) : *Traduisez le site de sorte que tous les habitants **puissent** s’inscrire.*',
        ),
      ),
      flash(
        b('Consequence & transition toolkit', 'Outils de conséquence et transition'),
        [
          ['si bien que (+ ind.)', b('so that / with the result that', 'à tel point que, avec pour résultat que')],
          ['dès lors', b('consequently / from that point on', 'à partir de ce fait, par conséquent')],
          ['au point que (+ ind.)', b('to such an extent that', 'tellement fort que')],
          ['de sorte que (+ ind.)', b('with the result that (real effect)', 'conséquence effectivement produite')],
          ['de sorte que (+ subj.)', b('so that / in order that (goal)', 'manière d’agir en visant un but')],
        ],
      ),
      mc(
        P.word,
        ['si bien que', 'afin que', 'faute de', 'bien que'],
        {
          fr: 'L’hiver a été particulièrement doux dans toute la région, ___ la facture municipale de chauffage a chuté de vingt pour cent.',
          explain: b('Observed factual outcome -> "si bien que" (+ indicative "a chuté").', 'Conséquence factuelle constatée à l’indicatif (« a chuté ») -> « si bien que ».'),
        },
      ),
      mc(
        P.form,
        ['se sente', 'se sentira', 's’est senti', 'se sentait'],
        {
          fr: 'Réorganisez le hall d’accueil de sorte que chaque usager ___ orienté dès son arrivée.',
          explain: b('Imperative instruction ("Réorganisez...") expresses an intended purpose -> de sorte que + subjunctive (se sente).', 'L’impératif (« Réorganisez ») exprime un but visé : « de sorte que » commande le subjonctif (« se sente »).'),
        },
      ),
      mc(
        P.word,
        ['dès lors', 'faute de', 'grâce à', 'sous prétexte que'],
        {
          fr: 'Les données personnelles circulent sans véritable contrôle ; ___, une régulation ferme devient urgente.',
          explain: b('"dès lors" links the premise smoothly to its logical consequence ("consequently / from this point on").', '« dès lors » tire la conclusion logique qui découle directement du constat précédent.'),
        },
      ),
      sort(
        b('Sort each sentence by logical function.', 'Classez chaque phrase selon sa valeur logique exacte.'),
        [b('Observed consequence (+ ind.)', 'Conséquence constatée (+ ind.)'), b('Intended goal (+ subj.)', 'But visé (+ subjonctif)'), b('Sentence-level logical pivot', 'Pivot logique de phrase')],
        [
          ['Le pont a rouvert, si bien que le trafic s’est fluidifié.', 0],
          ['Le bruit a baissé au point que l’on entend les oiseaux.', 0],
          ['Balisez le sentier de sorte que personne ne se perde.', 1],
          ['Simplifiez le guide de sorte qu’il soit lisible par tous.', 1],
          ['Les prix s’envolent ; dès lors, l’aide doit être revalorisée.', 2],
          ['L’accord manque ; par conséquent, la séance est ajournée.', 2],
        ],
      ),
      gap(
        P.completeText,
        'Les effectifs d’élèves ont augmenté de quinze pour cent, ___ les classes actuelles deviennent trop étroites. ___, la mairie lance une extension immédiate, aménagée de sorte que les ateliers ___ accessibles aux fauteuils roulants.',
        [['si bien que'], ['Dès lors'], ['soient']],
        {
          choices: [
            ['si bien que', 'afin que', 'faute de'],
            ['Dès lors', 'Grâce à', 'Bien que'],
            ['soient', 'sont', 'seront'],
          ],
          explain: b('1. Factual outcome -> si bien que. 2. Logical action following from that -> Dès lors. 3. Planned design goal ("aménagée de sorte que") -> subjunctive soient.', '1. Effet réel -> si bien que. 2. Suite logique -> Dès lors. 3. Objectif visé -> subjonctif soient.'),
        },
      ),
      ord(
        P.order,
        'La demande a explosé, si bien que les délais se sont allongés.',
        {
          tr: b('Demand surged, with the result that lead times grew longer.', 'La demande a explosé, si bien que les délais se sont allongés.'),
          extra: ['faute', 'afin'],
          explain: b('Cause clause + "si bien que" + observed result in passé composé.', 'Fait initial + « si bien que » + résultat constaté au passé composé.'),
        },
      ),
      hear(
        'Les inscriptions aux crèches publiques ont progressé de trente pour cent cette année, d’autant plus que le quartier accueille de jeunes ménages ; dès lors, l’ouverture d’une annexe devient prioritaire.',
        b('What logical conclusion does the speaker draw?', 'Quelle conclusion logique l’intervenant tire-t-il ?'),
        [
          b('Opening a new annex is now a priority because demand jumped as young families moved in.', 'L’ouverture d’une annexe devient prioritaire face à la hausse des inscriptions et l’arrivée de jeunes ménages.'),
          b('Nursery registrations fell by thirty percent this year.', 'Les inscriptions en crèche ont baissé de trente pour cent.'),
          b('Young families are leaving the district due to the annex.', 'Les jeunes ménages quittent le quartier à cause de l’annexe.'),
          b('The municipality plans to close an existing nursery.', 'La mairie prévoit de fermer une crèche existante.'),
        ],
        {
          voice: 'm',
          explain: b('"d’autant plus que" reinforces the rise in demand, and "dès lors" introduces the urgent consequence: opening an annex.', '« d’autant plus que » renforce la cause et « dès lors » introduit la priorité d’ouvrir une annexe.'),
        },
      ),
      pairs(
        P.match,
        [
          ['si bien que (+ ind.)', b('with the result that (real effect)', 'conséquence réelle constatée')],
          ['de sorte que (+ subj.)', b('in such a way that (intended goal)', 'résultat voulu ou visé')],
          ['au point que', b('to the point that (extreme intensity)', 'degré extrême entraînant un effet')],
          ['dès lors', b('consequently / from then on', 'conséquence logique tirée de ce qui précède')],
        ],
      ),
    ],
    [
      b('Use "si bien que" and "au point que" with the indicative for real, observed outcomes.', 'Employez « si bien que » et « au point que » à l’indicatif pour un résultat constaté.'),
      b('Distinguish "de sorte que + indicative" (actual effect) from "de sorte que + subjunctive" (planned goal).', 'Distinguez « de sorte que + indicatif » (résultat réel) de « de sorte que + subjonctif » (but recherché).'),
      b('Use "dès lors" instead of repeating "donc" across B2 paragraphs.', 'Remplacez les « donc » répétitifs par « dès lors » ou « par conséquent » en B2.'),
    ],
    [
      ['insonoriser', b('to soundproof', 'isoler contre le bruit')],
      ['les effectifs', b('headcount / enrolment numbers', 'nombre de personnes inscrites ou employées')],
      ['ajourner', b('to adjourn / postpone', 'reporter une séance à plus tard')],
      ['se fluidifier', b('to flow more smoothly', 'devenir plus fluide, moins congestionné')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-gr-13-l3-purpose-fear-and-timed-exam', 'tef26-gr-13-l3-but-crainte-et-simulation'],
    b('Purpose, fear & timed exam role-play', 'But, crainte et simulation chronométrée'),
    b('Control purpose and preventive-fear constructions (afin de/que, en vue de, de crainte que) under timed CE, CO, and live oral persuasion.', 'Maîtriser le but et la crainte (afin de/que, en vue de, de crainte que) en lecture, écoute et jeu de rôle chronométrés.'),
    [
      b('Separate en vue de + noun, afin de + infinitive, and afin que + subjunctive accurately', 'Distinguer en vue de + nom, afin de + infinitif et afin que + subjonctif'),
      b('Express preventive fear cleanly using de peur de / de crainte que (+ ne) + subjunctive', 'Exprimer la crainte préventive avec de peur de / de crainte que (+ ne) + subjonctif'),
      b('Combine cause, consequence, and purpose smoothly in a timed EO Section B dialogue', 'Articuler cause, conséquence et but avec aisance en dialogue oral section B'),
    ],
    13,
    [
      card(
        b('Purpose & preventive fear: noun, infinitive, or clause', 'But et crainte : nom, infinitif ou subjonctif'),
        b(
          'In TEF reading and writing, purpose takes three distinct forms depending on grammar:\n1. **Noun phrase**: **en vue de + noun**, **dans le but d’ + noun/inf.**, **pour + noun**.\n2. **Same-subject infinitive**: **afin de + infinitive**, **dans l’optique de + infinitive**, **de peur de / de crainte de + infinitive**.\n3. **Different-subject subjunctive**: **afin que / pour que + subjunctive**, **de peur que (+ ne) / de crainte que (+ ne) + subjunctive**.',
          'Au TEF, le but et la crainte préventive suivent trois schémas stricts :\n1. **Groupe nominal** : **en vue de + nom**, **dans le but d’ + nom/inf.**\n2. **Même sujet -> infinitif** : **afin de + infinitif**, **dans l’optique de + infinitif**, **de peur de / de crainte de + infinitif**.\n3. **Sujets différents -> subjonctif** : **afin que / pour que + subjonctif**, **de peur que (+ ne) / de crainte que (+ ne) + subjonctif**.',
        ),
        {
          table: {
            head: [b('Function', 'Fonction'), b('Same subject / Noun', 'Même sujet / Nom'), b('Different subjects (+ subj.)', 'Sujets différents (+ subj.)')],
            rows: [
              [b('Goal / Purpose', 'Objectif / But'), 'afin de + inf. / en vue de + nom/inf.', 'afin que / pour que + subjonctif'],
              [b('Intention / Aim', 'Perspective'), 'dans le but de / dans l’optique de', 'de sorte que + subjonctif'],
              [b('Preventive fear', 'Crainte à éviter'), 'de peur de / de crainte de + inf.', 'de peur que (+ ne) / de crainte que (+ ne) + subj.'],
            ],
          },
          ex: [
            ['La ville publie un bilan trimestriel en vue d’une transparence accrue.', 'The city publishes a quarterly report with a view to greater transparency.'],
            ['Nous conservons deux guichets ouverts de crainte que les seniors ne soient exclus.', 'We keep two counters open for fear that seniors might be excluded.'],
          ],
        },
      ),
      trap(
        b('Avoid *en vue que* and *dans le but que* in TEF essays!', 'Évitez *en vue que* et *dans le but que* dans vos copies !'),
        b(
          'Never invent *en vue que* or *dans le but que* + subjunctive! Both **en vue de** and **dans le but de** require a **noun or an infinitive** (*en vue de préparer l’audit*, *dans le but d’alléger la procédure*). Whenever you introduce a **new subject**, switch to **afin que** or **pour que** + subjunctive!',
          'N’écrivez jamais *en vue que* ni *dans le but que* ! **En vue de** et **dans le but de** se construisent uniquement avec un **nom ou un infinitif** (*en vue de préparer l’audit*, *dans le but d’alléger la procédure*). Dès que le sujet change, passez à **afin que** ou **pour que** + subjonctif.',
        ),
      ),
      doc(
        DOC_L3_PRESS,
        b('Why does the regional training scheme guarantee a monthly stipend?', 'Pourquoi le dispositif régional garantit-il une rémunération mensuelle ?'),
        [
          b('To prevent family financial responsibilities from discouraging applicants.', 'De crainte que les charges familiales ne freinent les inscriptions.'),
          b('Because local workshops refused to welcome adult trainees.', 'Parce que les ateliers locaux refusaient d’accueillir des adultes.'),
          b('Because every adult trainee had already received a full scholarship.', 'Parce que chaque adulte disposait déjà d’une bourse complète.'),
          b('In order to replace all technical high schools in the region.', 'Afin de remplacer tous les lycées techniques de la région.'),
        ],
        {
          timer: 45,
          explain: b('"de crainte que les charges familiales ne freinent les inscriptions" expresses preventive fear explaining the monthly stipend.', '« de crainte que les charges familiales ne freinent les inscriptions » donne le motif préventif exact de cette rémunération.'),
        },
      ),
      hear(
        'Afin de désengorger les urgences dès cet hiver, l’hôpital étend les consultations de garde jusqu’à vingt-deux heures, de peur que les cas bénins ne saturent l’accueil de nuit.',
        b('What measure has the hospital taken and why?', 'Quelle mesure l’hôpital a-t-il prise et dans quel but ?'),
        [
          b('It extends urgent-care consultations until 10 p.m. so minor cases do not overwhelm night emergency services.', 'Il prolonge les consultations de garde jusqu’à 22 h afin d’éviter que les cas bénins saturent l’accueil de nuit.'),
          b('It closes night emergency admissions at 10 p.m. for minor cases.', 'Il ferme les urgences de nuit à 22 h pour tous les cas bénins.'),
          b('It reduces winter consultation hours due to staff shortages.', 'Il réduit les heures de consultation cet hiver faute de personnel.'),
          b('It asks minor cases to wait until morning without care.', 'Il demande aux cas bénins d’attendre le lendemain matin sans consultation.'),
        ],
        {
          timer: 35,
          voice: 'f2',
          explain: b('"Afin de désengorger... étend les consultations... de peur que les cas bénins ne saturent" pairs purpose + preventive fear.', '« Afin de désengorger... de peur que les cas bénins ne saturent » relie clairement objectif et crainte à éviter.'),
        },
      ),
      mc(
        P.word,
        ['en vue de', 'en raison de', 'à cause de', 'faute de'],
        {
          fr: 'La région lance un fonds d’accompagnement ___ soutenir la transition énergétique des artisans locaux.',
          explain: b('"soutenir la transition" is the goal of launching the fund -> purpose marker "en vue de" (+ infinitive).', '« soutenir la transition » est l’objectif poursuivi : la locution de but « en vue de » convient.'),
        },
      ),
      mc(
        P.word,
        ['afin que', 'afin de', 'en vue de', 'par conséquent'],
        {
          fr: 'Nous publions ce guide multilingue ___ les nouveaux arrivants maîtrisent rapidement leurs droits locatifs.',
          explain: b('Two different subjects ("Nous" vs "les nouveaux arrivants") + subjunctive ("maîtrisent") -> "afin que".', 'Sujets différents (« Nous » / « les nouveaux arrivants ») + subjonctif -> « afin que ».'),
        },
      ),
      conj(
        'obtenir',
        SUBJ_PRES,
        [['que j’', 'obtienne'], ['que tu', 'obtiennes'], ['qu’il / elle', 'obtienne'], ['que nous', 'obtenions'], ['que vous', 'obteniez'], ['qu’ils / elles', 'obtiennent']],
        { given: [0], explain: b('Follows tenir/venir: double-n stem obtienn- except with nous/vous (obten-).', 'Modèle de tenir/venir : radical obtienn- avec je/tu/il/ils, obten- avec nous/vous.') },
      ),
      dlg(
        b('EO Section B: Persuading a neighbour to join a street car-sharing co-op', 'EO section B : convaincre une voisine d’adhérer à l’autopartage de quartier'),
        b('Sophie hesitates to sell her second car and share an electric neighbourhood vehicle. Persuade her logically.', 'Sophie hésite à vendre sa deuxième voiture pour passer à l’autopartage. Convainquez-la avec logique.'),
        [['Marc', 'm'], ['Sophie', 'f']],
        [
          [1, 'Partager une voiture dans la rue, c’est risqué ! Et si j’ai besoin d’un véhicule en urgence le dimanche ?', 'Sharing a car on the street sounds risky! What if I need one urgently on a Sunday?'],
          [0, {
            options: [
              'Justement, la coopérative garde deux voitures de réserve afin que chaque foyer trouve un véhicule disponible, d’autant plus que trois bornes sont déjà installées.',
              'De toute façon, personne n’a besoin de sortir en voiture le dimanche.',
              'Peut-être, mais tu paieras moins d’assurance, donc c’est forcément mieux.',
            ],
            explain: b('Chains purpose ("afin que... trouve") + added weight ("d’autant plus que") to reassure practically.', 'Enchaîne but (« afin que... trouve ») et argument supplémentaire (« d’autant plus que ») avec calme.'),
          }],
          [1, 'C’est vrai que le stationnement devient impossible ici, et l’entretien me coûte une fortune.', 'True, parking is getting impossible here, and maintenance costs me a fortune.'],
          [0, {
            options: [
              'Faute de places le soir, tu gagnes un temps précieux ; en vue d’éviter toute mauvaise surprise, le contrat couvre aussi l’assurance tous risques.',
              'Grâce à ce problème de parking, tu devrais donner ta voiture dès demain.',
              'En raison que les garages sont chers, il faut vendre tout de suite.',
            ],
            explain: b('Uses "Faute de + noun" and "en vue d’éviter + inf." naturally, avoiding "grâce à un problème" and "*en raison que*".', 'Emploie « Faute de + nom » et « en vue d’éviter + inf. » avec justesse sans calque ni erreur de polarité.'),
          }],
          [1, 'Dans ces conditions, je veux bien tester la formule trois mois avec mon mari.', 'Under those terms, I am willing to try the plan for three months with my husband.'],
        ],
      ),
      gap(
        P.completeText,
        'La commune rénove la passerelle piétonne ___ une circulation fluide, ___ la pente glissante ___ des chutes cet hiver.',
        [['en vue d’'], ['de crainte que'], ['ne provoque']],
        {
          choices: [
            ['en vue d’', 'à cause d’', 'faute d’'],
            ['de crainte que', 'de peur d’', 'en raison de'],
            ['ne provoque', 'provoquera', 'a provoqué'],
          ],
          explain: b('1. Purpose + noun phrase -> en vue d’. 2. Different subject ("la pente") -> de crainte que. 3. Subjunctive with optional ne explétif -> ne provoque.', '1. But + groupe nominal -> en vue d’. 2. Sujet distinct -> de crainte que. 3. Subjonctif avec ne explétif -> ne provoque.'),
        },
      ),
      dict('Nous avons simplifié les formulaires afin que chaque candidat obtienne une réponse rapide.'),
      say(
        'Faute de places en crèche, de nombreux parents réduisent leur temps de travail, d’autant plus que les tarifs privés augmentent.',
        'For lack of daycare spots, many parents cut their working hours, especially since private rates are rising.',
      ),
    ],
    [
      b('Never write *en vue que* or *dans le but que*: use afin que / pour que whenever introducing a new subject.', 'N’écrivez jamais *en vue que* ou *dans le but que* : passez à afin que / pour que dès que le sujet change.'),
      b('Use de peur de / de crainte de + infinitive (same subject) vs de crainte que (+ ne) + subjunctive (new subject).', 'Distinguish de peur de + inf. (même sujet) de de crainte que (+ ne) + subjonctif (sujet différent).'),
      b('In EO Section B, combine a cause (faute de) with a reassuring purpose (afin que) to unlock practical persuasion.', 'À l’oral section B, associez cause (faute de) et solution finale (afin que) pour rassurer.'),
    ],
    [
      ['désengorger', b('to relieve congestion in', 'réduire l’encombrement d’un service')],
      ['les consultations de garde', b('after-hours / on-call medical care', 'soins médicaux assurés le soir ou week-end')],
      ['l’autopartage', b('car sharing', 'utilisation partagée de véhicules en libre-service')],
      ['un cas bénin', b('minor / non-serious case', 'problème médical léger sans gravité')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-gr-13-l4-logical-editing-and-drafting', 'tef26-gr-13-l4-edition-et-redaction-logique'],
    b('Logical editing & Section B drafting workshop', 'Atelier d’édition logique et rédaction section B'),
    b('Spot cause-vs-consequence inversions in dense sentences and write a complete 205-255 word Section B reader letter with crisp logical chains.', 'Corriger les inversions cause-conséquence et rédiger une lettre de section B de 205 à 255 mots aux enchaînements logiques irréprochables.'),
    [
      b('Detect and repair cause-consequence inversions inside complex French sentences', 'Repérer et corriger les inversions cause-conséquence dans les phrases complexes'),
      b('Build tight Cause -> Consequence -> Purpose paragraphs without connector repetition', 'Construire des paragraphes Cause -> Conséquence -> But sans répétition mécanique'),
      b('Write a complete 205-255 word TEF Section B reader letter combining six logical markers', 'Rédiger une lettre complète de 205 à 255 mots mobilisant six marqueurs logiques variés'),
    ],
    13,
    [
      tip(
        b('The Cause -> Consequence -> Purpose paragraph engine', 'Le moteur Cause -> Conséquence -> But en section B'),
        b(
          'High-band TEF paragraphs rarely state isolated opinions; they link **diagnosis, impact, and action**:\n1. **Cause**: *En raison de / Faute de...* + **d’autant plus que...**\n2. **Consequence**: *si bien que / dès lors...*\n3. **Purpose**: *afin de / en vue d’...*.\nThis three-beat chain keeps every 50-word paragraph logical, persuasive, and rich in B2 syntax.',
          'Les meilleurs paragraphes B2 relient **constat causal, conséquence et objectif** :\n1. **Cause** : *En raison de / Faute de...* + **d’autant plus que...**\n2. **Conséquence** : *si bien que / dès lors...*\n3. **But** : *afin de / en vue d’...*.\nCe rythme ternaire donne à chaque paragraphe une rigueur argumentative immédiate.',
        ),
      ),
      trap(
        b('Beware the Cause-vs-Consequence inversion!', 'Attention aux inversions cause-conséquence !'),
        b(
          'Under exam pressure, candidates sometimes swap *puisque / car* with *c’est pourquoi / par conséquent*. Always test the timeline:\n- **Cause comes BEFORE result**: *Les loyers ont bondi (cause) ; **par conséquent**, les ménages partent (result).*\n- Never write *Les ménages partent ; par conséquent, les loyers ont bondi* unless departure literally caused the rent hike!',
          'Sous la pression du chronomètre, on inverse parfois *puisque* et *c’est pourquoi*. Vérifiez l’ordre chronologique réel :\n- **La cause précède l’effet** : *Les loyers ont bondi (cause) ; **par conséquent**, les ménages partent (effet).* \nN’inversez jamais l’ordre logique sous peine de contresens en CE comme en EE.',
        ),
      ),
      mc(
        P.word,
        ['par conséquent', 'puisque', 'grâce à', 'en effet'],
        {
          fr: 'Les loyers du centre-ville ont augmenté de vingt-cinq pour cent en cinq ans ; ___, de nombreux jeunes ménages s’installent en périphérie.',
          explain: b('Rent hike (cause) -> relocation to suburbs (result) requires consequence marker "par conséquent".', 'La hausse des loyers (cause) entraîne le départ en périphérie (effet) : seul « par conséquent » marque ce sens logique.'),
        },
      ),
      mc(
        P.word,
        ['dans le but de', 'en raison de', 'à cause de', 'de sorte que'],
        {
          fr: 'La fondation finance des bourses d’été ___ soutenir les jeunes chercheurs issus de régions éloignées.',
          explain: b('Supporting young researchers is the intended goal -> "dans le but de" (+ infinitive). ("de sorte que" cannot precede an infinitive.)', 'Soutenir les chercheurs est l’objectif poursuivi devant un infinitif : « dans le but de » convient (« de sorte que » demande un verbe conjugué).'),
        },
      ),
      sort(
        b('Sort each expression by its exact logical role.', 'Classez chaque locution selon sa fonction logique exacte.'),
        [b('Cause', 'Cause'), b('Consequence', 'Conséquence'), b('Purpose', 'But')],
        [
          ['d’autant plus que', 0],
          ['faute de', 0],
          ['si bien que', 1],
          ['dès lors', 1],
          ['en vue de', 2],
          ['de crainte que', 2],
        ],
      ),
      gap(
        P.completeText,
        '___ la fermeture de plusieurs lignes nocturnes, les travailleurs en horaires décalés peinent à rentrer chez eux, ___ plusieurs infirmiers envisagent de quitter l’établissement. Un comité se réunit donc ___ rétablir au moins deux dessertes directes.',
        [['À cause de'], ['si bien que'], ['afin de']],
        {
          choices: [
            ['À cause de', 'Grâce à', 'En vue de'],
            ['si bien que', 'd’autant plus que', 'faute de'],
            ['afin de', 'par conséquent', 'faute de'],
          ],
          explain: b('1. Negative cause + noun phrase -> À cause de. 2. Observed consequence -> si bien que. 3. Purpose + infinitive -> afin de.', '1. Cause défavorable + nom -> À cause de. 2. Conséquence réelle -> si bien que. 3. Objectif + infinitif -> afin de.'),
        },
      ),
      ord(
        P.order,
        'En vue d’accélérer les dossiers, la mairie recrute trois agents.',
        {
          tr: b('In order to speed up applications, the city hall is hiring three officers.', 'En vue d’accélérer les dossiers, la mairie recrute trois agents.'),
          extra: ['faute', 'puisque'],
          explain: b('Purpose phrase "En vue d’accélérer les dossiers" + main action.', 'Complément de but « En vue d’accélérer les dossiers » + proposition principale.'),
        },
      ),
      dict('Dès lors que la règle reste floue, chacun l’interprète à sa guise, ce qui nuit au service.'),
      write(
        b('Write a full TEF Section B reader letter (205-255 words)', 'Rédigez une lettre complète de section B (205-255 mots)'),
        b(
          'Newspaper prompt: « Afin de réduire les émissions liées aux transports, l’État devrait subventionner massivement les billets de train de nuit plutôt que les liaisons aériennes intérieures. » Write a formal reader letter (205-255 words) with 3 distinct arguments, 1 fair concession, and clear cause-consequence-purpose chains (en raison de / faute de, d’autant plus que, si bien que / dès lors, afin de / en vue de).',
          'Sujet de presse : « L’État devrait subventionner massivement les trains de nuit plutôt que les vols intérieurs. » Rédigez une lettre formelle au journal (205-255 mots, 3 arguments, 1 concession nuancée, enchaînements précis de cause, conséquence et but).',
        ),
        205,
        255,
        [
          b('Formal reader-letter opening and closing', 'Appel formel et salutations finales de lettre'),
          b('Three distinct arguments + one balanced concession', 'Trois arguments distincts + une concession équilibrée'),
          b('At least six varied cause/consequence/purpose connectors used accurately', 'Au moins six connecteurs variés de cause, conséquence et but employés sans contresens'),
        ],
        'Madame, Monsieur,\n\nVotre récent article consacré au financement des trains de nuit pose une question décisive pour l’avenir de nos déplacements. Face à l’urgence climatique, réorienter les aides publiques du transport aérien vers le rail nocturne me semble une priorité réaliste et juste.\n\nTout d’abord, le rail offre un bilan carbone nettement plus faible que l’avion sur les distances moyennes. En raison des subventions indirectes dont bénéficie encore le kérosène, le billet aérien reste parfois moins coûteux que le train, si bien que de nombreux voyageurs optent pour l’avion à regret.\n\nPar ailleurs, le train de nuit désenclave les territoires intermédiaires dépourvus d’aéroport. Faute de liaisons ferroviaires nocturnes fiables, des habitants doivent dormir à l’hôtel ou prendre leur voiture la veille d’un rendez-vous professionnel.\n\nEnfin, moderniser les voitures-lits permettrait de voyager tout en dormant, d’autant plus que les gares donnent directement accès aux centres-villes.\n\nCertes, les liaisons aériennes demeurent irremplaçables pour certaines régions insulaires ou très enclavées. Dès lors, il ne s’agit pas de supprimer tout vol intérieur, mais de réserver le soutien public aux lignes ferroviaires afin de proposer des tarifs abordables et d’accélérer la transition écologique.\n\nEn somme, investir massivement dans le train de nuit en vue de remplacer les vols courts sert à la fois le climat et la cohésion nationale.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nSophie Tremblay',
        {
          phrases: [
            'En raison des subventions...',
            'si bien que de nombreux voyageurs...',
            'Faute de liaisons ferroviaires...',
            'd’autant plus que les gares...',
            'Dès lors, il ne s’agit pas...',
            'afin de proposer / en vue de remplacer',
          ],
          modelNote: b('Count the logical links: En raison de -> si bien que -> Faute de -> d’autant plus que -> Dès lors -> afin de -> en vue de. Every transition drives the argument forward cleanly.', 'Observez la progression logique continue : En raison de -> si bien que -> Faute de -> d’autant plus que -> Dès lors -> afin de -> en vue de.'),
        },
      ),
      say(
        'C’est pourquoi investir dans le rail répond à la fois à l’urgence climatique et à la mobilité régionale.',
        'That is why investing in rail addresses both the climate emergency and regional mobility.',
      ),
    ],
    [
      b('Check timeline order before choosing a connector: cause precedes effect.', 'Vérifiez l’ordre chronologique réel avant de choisir : la cause précède toujours l’effet.'),
      b('Chain Cause -> Consequence -> Purpose across every Section B body paragraph.', 'Structurez vos paragraphes selon le schéma Cause -> Conséquence -> But.'),
      b('Keep "de sorte que" strictly conjugated; reserve "dans le but de / afin de" for infinitives.', 'Laissez « de sorte que » devant un verbe conjugué et « dans le but de / afin de » devant l’infinitif.'),
    ],
    [
      ['désenclaver', b('to connect / end the isolation of a region', 'relier un territoire isolé aux grands axes')],
      ['à regret', b('reluctantly / with regret', 'contre son gré, par contrainte')],
      ['une voiture-lit', b('sleeper railcar', 'wagon équipé de couchettes')],
      ['interpréter à sa guise', b('to interpret as one pleases', 'comprendre librement faute de règle claire')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-gr-13-l5-graded-tef-assignment', 'tef26-gr-13-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Logical Precision', 'Devoir noté type TEF : précision logique'),
    b('Evaluate full B2 mastery of cause, consequence, and purpose across timed CE, CO, Lexique & Structure, and Section B writing.', 'Valider la maîtrise B2 de la cause, de la conséquence et du but en CE, CO, Lexique et Structure et rédaction chronométrées.'),
    [
      b('Identify nuanced causal and preventive-purpose chains in timed CE and CO passages', 'Repérer les chaînes causales et préventives en CE et CO chronométrées'),
      b('Resolve tricky Lexique & Structure polarity and mood items in under 30 seconds', 'Résoudre en 30 s les pièges de polarité et de mode en Lexique et Structure'),
      b('Draft a 95-135 word B2 logical paragraph chaining faute de, d’autant plus que, dès lors, and afin que', 'Rédiger un paragraphe logique B2 de 95 à 135 mots enchaînant faute de, d’autant plus que, dès lors et afin que'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Timed Logical Precision', 'Devoir noté type TEF : précision logique chronométrée'),
        b(
          'Work through every section at TEF 2026 speed: **45 s** for CE text, **35 s** for single-play CO clip, **30 s** per Lexique & Structure gap, followed by your **95-135 word** Section B logical paragraph. Remember: **zero negative marking** applies, so eliminate polarity/syntax mismatches systematically before submitting.',
          'Enchaînez chaque épreuve au rythme TEF 2026 : **45 s** en CE, **35 s** en écoute unique CO, **30 s** par QCM de Lexique et Structure, puis votre paragraphe final de **95 à 135 mots**. Aucune pénalité pour erreur : éliminez méthodiquement les fautes de polarité et de construction.',
        ),
      ),
      doc(
        DOC_L5_PRESS,
        b('Why is the chamber of trades reorganizing its open days as early as April?', 'Pourquoi la chambre de métiers réorganise-t-elle ses portes ouvertes dès avril ?'),
        [
          b('So middle-school students and parents discover industrial careers before making academic choices.', 'De sorte que collégiens et parents découvrent ces débouchés avant le choix des vœux.'),
          b('Because too many students applied to industrial programs this spring.', 'Parce que trop d’élèves ont demandé les filières industrielles ce printemps.'),
          b('To postpone all apprenticeships until the autumn term.', 'Afin de reporter tous les apprentissages à la rentrée d’automne.'),
          b('Because local companies no longer need technical staff.', 'Parce que les PME locales n’ont plus besoin de techniciens.'),
        ],
        {
          timer: 45,
          explain: b('"de sorte que les collégiens et leurs parents découvrent concrètement ces débouchés avant le choix des vœux" expresses the exact purpose.', '« de sorte que les collégiens et leurs parents découvrent concrètement ces débouchés avant le choix des vœux » précise l’objectif exact.'),
        },
      ),
      hear(
        'En raison d’une baisse prolongée des inscriptions en filière musicale, le conservatoire ouvre ses ateliers d’initiation aux adultes actifs, de crainte que le département de cordes ne doive fermer l’an prochain.',
        b('What fear motivated the conservatory to open classes to working adults?', 'Quelle crainte a conduit le conservatoire à ouvrir des ateliers aux adultes actifs ?'),
        [
          b('The risk that the strings department might have to close next year.', 'La crainte que le département de cordes ne ferme l’an prochain.'),
          b('Excessive adult crowding during children’s evening rehearsals.', 'Un afflux excessif d’adultes pendant les répétitions des enfants.'),
          b('A municipal order banning adult workshops in the conservatory.', 'Une décision municipale interdisant les ateliers pour adultes.'),
          b('A sudden surge in youth registrations for string instruments.', 'Une hausse soudaine des inscriptions de jeunes aux instruments à cordes.'),
        ],
        {
          timer: 35,
          voice: 'm',
          explain: b('"de crainte que le département de cordes ne doive fermer" signals the preventive fear.', '« de crainte que le département de cordes ne doive fermer » explique la motivation préventive.'),
        },
      ),
      mc(
        P.word,
        ['grâce à', 'à cause de', 'faute de', 'afin de'],
        {
          fr: 'L’atelier participatif a maintenu toutes ses séances gratuites ___ l’engagement remarquable des bénévoles du quartier.',
          timer: 30,
          explain: b('Positive outcome ("maintenu toutes ses séances gratuites") + noun phrase -> "grâce à".', 'Résultat positif (« maintenu ses séances gratuites ») + groupe nominal -> « grâce à ».'),
        },
      ),
      mc(
        P.word,
        ['afin que', 'afin de', 'en raison de', 'en vue de'],
        {
          fr: 'La ville rénove la passerelle éclairée ___ les piétons et cyclistes traversent la voie ferrée en toute sécurité.',
          timer: 30,
          explain: b('Different subjects ("La ville" vs "les piétons et cyclistes") + purpose -> "afin que".', 'Sujets distincts (« La ville » / « les piétons et cyclistes ») + but -> « afin que ».'),
        },
      ),
      mc(
        P.word,
        ['de sorte que', 'faute de', 'sous prétexte que', 'de crainte que'],
        {
          fr: 'Cet outil de tri automatisé économise deux heures par jour, ___ les équipes gagnent en sérénité.',
          timer: 30,
          explain: b('Observed positive result in indicative ("gagnent") -> "de sorte que".', 'Conséquence réelle constatée à l’indicatif (« gagnent ») -> « de sorte que ».'),
        },
      ),
      conj(
        'parvenir',
        SUBJ_PRES,
        [['que je', 'parvienne'], ['que tu', 'parviennes'], ['qu’il / elle', 'parvienne'], ['que nous', 'parvenions'], ['que vous', 'parveniez'], ['qu’ils / elles', 'parviennent']],
        { given: [0], explain: b('Follows venir: parvienn- (je, tu, il, ils) and parven- (nous, vous). Key after afin que / de sorte que.', 'Modèle de venir : parvienn- (je, tu, il, ils) et parven- (nous, vous). Fréquent après afin que.'), },
      ),
      gap(
        P.completeText,
        '___ locaux adaptés près du campus, les étudiants révisent souvent dans des cafés bruyants. ___, la municipalité prolonge l’ouverture des bibliothèques jusqu’à minuit ___ offrir un espace calme et gratuit à chacun.',
        [['Faute de'], ['Dès lors'], ['en vue d’']],
        {
          choices: [
            ['Faute de', 'Grâce à', 'En vue de'],
            ['Dès lors', 'Puisque', 'Car'],
            ['en vue d’', 'à cause d’', 'si bien qu’'],
          ],
          explain: b('1. Missing space without article -> Faute de. 2. Logical action following from that -> Dès lors. 3. Purpose + infinitive -> en vue d’.', '1. Manque sans article -> Faute de. 2. Suite logique -> Dès lors. 3. But devant infinitif -> en vue d’.'),
        },
      ),
      ord(
        P.order,
        'Les subventions baissent, si bien que plusieurs associations réduisent leurs horaires.',
        {
          tr: b('Subsidies are falling, with the result that several charities are cutting their hours.', 'Les subventions baissent, si bien que plusieurs associations réduisent leurs horaires.'),
          extra: ['afin', 'grâce'],
          explain: b('Cause first + "si bien que" + observed result in indicative.', 'Cause initiale + « si bien que » + résultat constaté à l’indicatif.'),
        },
      ),
      dict('Nous agissons dès aujourd’hui de crainte que la situation ne s’aggrave durablement.'),
      write(
        b('Capstone: Logical Section B body paragraph (95-135 words)', 'Tâche finale : paragraphe logique section B (95-135 mots)'),
        b(
          'Defend why cities should keep public libraries open late in the evening as free study spaces. Write one dense 95-135 word B2 paragraph chaining faute de, d’autant plus que, dès lors, and afin que accurately.',
          'Défendez l’ouverture tardive des bibliothèques municipales comme lieux d’étude gratuits. Rédigez un paragraphe B2 dense de 95 à 135 mots enchaînant exactement faute de, d’autant plus que, dès lors et afin que.',
        ),
        95,
        135,
        [
          b('Uses faute de, d’autant plus que, dès lors, and afin que cleanly', 'Emploie avec exactitude faute de, d’autant plus que, dès lors et afin que'),
          b('Clear Cause -> Consequence -> Purpose flow (zero logical inversions)', 'Progression nette Cause -> Conséquence -> But sans inversion'),
          b('Word count strictly between 95 and 135 words', 'Longueur comprise entre 95 et 135 mots'),
        ],
        'Prolonger l’ouverture des bibliothèques municipales le soir répond à un besoin social très concret dans nos villes. En effet, faute de calme ou d’espace de travail suffisant dans de petits logements partagés, de nombreux étudiants et candidats aux concours peinent à réviser efficacement chez eux après dix-huit heures, d’autant plus que les cafés exigent des consommations coûteuses. Dès lors, laisser les grandes salles de lecture accessibles jusqu’à vingt-deux heures constitue un investissement équitable qui rentabilise des équipements publics déjà chauffés, éclairés et équipés. Quelques créneaux encadrés par des vacataires étudiants suffiraient afin que chacun bénéficie d’un lieu serein, sûr et gratuit pour préparer son avenir professionnel.',
        {
          phrases: [
            'faute de calme ou d’espace suffisant',
            'd’autant plus que les cafés...',
            'Dès lors, laisser les salles...',
            'afin que chacun bénéficie...',
          ],
          modelNote: b('Notice the crisp chain: lack of quiet space (faute de) + added cost barrier (d’autant plus que) -> logical policy move (Dès lors) -> equitable goal (afin que + subjunctive).', 'Remarquez la chaîne rigoureuse : manque de calme (faute de) + coût des cafés (d’autant plus que) -> décision logique (Dès lors) -> objectif équitable (afin que + subjonctif).'),
        },
      ),
    ],
    [
      b('Verify polarity and syntax before selecting a cause marker: grâce à (+) vs faute de (lack) vs d’autant plus que (extra weight).', 'Vérifiez polarité et syntaxe : grâce à (+) contre faute de (manque) et d’autant plus que (poids supplémentaire).'),
      b('Control mood on "de sorte que" (indicative = observed result; subjunctive = intended goal).', 'Maîtrisez le mode après « de sorte que » (indicatif = fait réel ; subjonctif = objectif visé).'),
      b('Chain Cause -> Consequence -> Purpose to make every Section B argument tighter and more persuasive.', 'Enchaînez Cause -> Conséquence -> But pour muscler chaque paragraphe de section B.'),
    ],
    [
      ['une note de conjoncture', b('economic outlook brief', 'rapport bref sur la situation économique')],
      ['les débouchés', b('career prospects / job openings', 'perspectives d’emploi d’une formation')],
      ['un vacataire', b('part-time / temporary contract worker', 'salarié engagé pour des missions ponctuelles')],
      ['rentabiliser', b('to make cost-effective / get better return from', 'tirer un meilleur usage d’un investissement')],
    ],
  ),
];

export default lessons;
