import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At B2 and NCLC 7+, the subjunctive stops being a rote grammar exercise and becomes a persuasive weapon. Command necessity, evaluative judgment, doubt, concessive conjunctions, indefinite relatives, and same-subject infinitive reductions to shine in TEF Section B reader letters, live oral persuasion, and dense Lexique & Structure items.',
    'Au niveau B2 (NCLC 7+), le subjonctif devient un véritable outil de persuasion. Maîtrisez les déclencheurs de nécessité, de jugement, de doute, les conjonctions concessives, les relatives incertaines et le passage à l’infinitif pour briller en section B écrite et orale ainsi qu’en Lexique et Structure.',
  ),
  outcomes: [
    b('Deploy formal necessity and judgment triggers (il convient que, il est regrettable que) accurately in Section B letters', 'Employer avec justesse les déclencheurs de nécessité et de jugement (il convient que, il est regrettable que) en section B'),
    b('Avoid same-subject subjunctive traps by shifting cleanly to infinitive prepositions (avant de, afin de, sans)', 'Éviter le piège du même sujet en passant à l’infinitif (avant de, afin de, sans + infinitif)'),
    b('Distinguish subjunctive triggers from indicative certainty markers (il est indéniable que, espérer que) in CE/Lexique items', 'Distinguer déclencheurs du subjonctif et marqueurs de certitude à l’indicatif (il est indéniable que, espérer que)'),
    b('Combine present and past subjunctive across a complete 205-255 word TEF Section B reader letter', 'Mobiliser subjonctif présent et passé dans une lettre au lecteur complète de 205 à 255 mots'),
  ],
};

const DOC_L1_LETTER: Doc = {
  look: 'article',
  title: b('Courrier des lecteurs - Mobilité urbaine', 'Courrier des lecteurs - Mobilité urbaine'),
  text: 'Extrait publié dans Le Quotidien métropolitain :\n\n« Il est indéniable que la congestion routière pénalise l’économie locale. Toutefois, il convient que la mairie consulte les usagers avant qu’un péage urbain soit instauré. Il est en effet regrettable que les habitants de la périphérie ne disposent encore d’aucune ligne directe fiable. »',
  source: b('Le Quotidien métropolitain - Rubrique Débats', 'Le Quotidien métropolitain - Rubrique Débats'),
};

const DOC_L3_PRESS: Doc = {
  look: 'article',
  title: b('La Presse économique - Encadrement du télétravail', 'La Presse économique - Encadrement du télétravail'),
  text: 'Quelles que soient les craintes exprimées par certains dirigeants, le travail hybride s’installe durablement. Encore faut-il que les entreprises adoptent une charte qui garantisse un véritable droit à la déconnexion. Sans un tel cadre, il est à craindre que l’épuisement professionnel ne progresse, quand bien même les salariés gagneraient du temps dans les transports.',
  source: b('La Presse économique - Édition Canada / Europe', 'La Presse économique - Édition Canada / Europe'),
};

const DOC_L5_PRESS: Doc = {
  look: 'article',
  title: b('Le Courrier citoyen - Réforme du stationnement', 'Le Courrier citoyen - Réforme du stationnement'),
  text: 'Face à l’asphyxie du centre-ville, le conseil municipal propose d’augmenter les tarifs horaires dès septembre. Bien que cette mesure ait suscité de vives protestations chez les commerçants, les élus jugent indispensable qu’une rotation plus rapide des véhicules soit encouragée, pourvu que les livreurs et les personnes à mobilité réduite conservent des zones réservées.',
  source: b('Le Courrier citoyen - Dossier Mobilité 2026', 'Le Courrier citoyen - Dossier Mobilité 2026'),
};

const C = 'tef26-gr-11';
const SUBJ_PRES = b('subjonctif présent', 'subjonctif présent');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-gr-11-l1-necessity-judgment-triggers', 'tef26-gr-11-l1-necessite-et-jugement'],
    b('Necessity & judgment triggers in Section B', 'Déclencheurs de nécessité et de jugement en section B'),
    b('Upgrade basic "il faut que" into crisp B2 evaluative triggers while keeping indicative facts strictly separate.', 'Dépasser le simple "il faut que" grâce aux tournures de jugement B2 tout en séparant faits certains et subjonctif.'),
    [
      b('Contrast B2 necessity/judgment triggers with indicative certainty markers', 'Opposer déclencheurs B2 de nécessité/jugement et marqueurs de certitude à l’indicatif'),
      b('Conjugate key irregular subjunctives cleanly inside formal reader letters', 'Conjuguer les subjonctifs irréguliers clés dans une lettre formelle'),
      b('Interpret writer stance in a TEF Section B newspaper extract', 'Identifier la prise de position d’un auteur dans un extrait de presse TEF'),
    ],
    12,
    [
      exam(
        b('2026 TEF Rubric: Why B2 subjunctive triggers matter', 'Barème TEF 2026 : pourquoi les déclencheurs B2 font la différence'),
        b(
          'In the modernized TEF Canada (CE 40 MCQs / 60 min, CO 40 MCQs / 40 min with zero negative marking; EE Section B 200+ words; EO Section B 10-min persuasion) and under the 2026 TEF IRN B2 threshold, reaching **NCLC 7+** (IRCC equivalence: CE 207-232, CO 249-279, EE/EO 310-348) requires moving beyond *il faut que*. Evaluative frames like **il convient que**, **il importe que**, and **il est regrettable que** signal genuine B2 argumentative maturity.',
          'Dans le TEF Canada modernisé (CE 40 QCM / 60 min, CO 40 QCM / 40 min sans pénalité ; EE section B 200+ mots ; EO section B 10 min) et pour le seuil B2 du TEF IRN 2026, atteindre le **NCLC 7+** exige de dépasser le seul *il faut que*. Les cadres évaluatifs comme **il convient que**, **il importe que** et **il est regrettable que** attestent d’une vraie maîtrise B2.',
        ),
      ),
      card(
        b('Necessity & value judgment vs objective certainty', 'Nécessité et jugement contre certitude objective'),
        b(
          'Expressions of **urgency, obligation, or personal judgment** trigger the **subjunctive**. In contrast, expressions stating an **undeniable or obvious fact** take the **indicative**! Watch this classic TEF Lexique & Structure split closely.',
          'Les tournures d’**urgence, d’obligation ou de jugement de valeur** appellent le **subjonctif**. À l’inverse, les formules qui posent un **fait certain ou évident** demandent l’**indicatif** ! Ce contraste est l’un des grands classiques de Lexique et Structure.',
        ),
        {
          table: {
            head: [b('Subjunctive (necessity / judgment)', 'Subjonctif (nécessité / jugement)'), b('Indicative (certainty / observation)', 'Indicatif (certitude / constat)')],
            rows: [
              ['Il convient que + subjonctif', 'Il est indéniable que + indicatif'],
              ['Il est primordial que + subjonctif', 'Il est manifeste / évident que + indicatif'],
              ['Il est regrettable que + subjonctif', 'Force est de constater que + indicatif'],
              ['Il importe que + subjonctif', 'Il est certain / clair que + indicatif'],
            ],
          },
          ex: [
            ['Il convient que la commune élargisse le réseau avant l’hiver.', 'It is fitting that the municipality expand the network before winter.'],
            ['Il est indéniable que les usagers ont besoin d’horaires fiables.', 'It is undeniable that commuters need reliable schedules.'],
            ['Il est regrettable que ce dossier soit resté bloqué si longtemps.', 'It is regrettable that this file remained stalled for so long.'],
          ],
        },
      ),
      flash(
        b('Six high-value Section B triggers', 'Six déclencheurs précieux en section B'),
        [
          ['il convient que (+ subj.)', b('it is appropriate / advisable that', 'il est pertinent et souhaitable que')],
          ['il est primordial que (+ subj.)', b('it is essential / paramount that', 'il est tout à fait capital que')],
          ['il est regrettable que (+ subj.)', b('it is regrettable that', 'il est dommage que (registre soutenu)')],
          ['il importe que (+ subj.)', b('it matters / is important that', 'il est très important que')],
          ['il est absurde que (+ subj.)', b('it is absurd that', 'il est illogique et choquant que')],
          ['il est grand temps que (+ subj.)', b('it is high time that', 'le moment est largement venu que')],
        ],
      ),
      doc(
        DOC_L1_LETTER,
        P.read,
        [
          b('The writer acknowledges congestion as a fact, then urges consultation before any toll is introduced.', 'L’auteur reconnaît la congestion comme un fait, puis réclame une consultation avant tout péage.'),
          b('The writer supports launching the urban toll immediately without consulting residents.', 'L’auteur soutient la mise en place immédiate du péage sans consultation.'),
          b('The writer denies that traffic congestion harms local businesses.', 'L’auteur nie que les embouteillages nuisent à l’économie locale.'),
          b('The writer claims outer-district transit lines are already reliable.', 'L’auteur affirme que les lignes directes de banlieue sont déjà fiables.'),
        ],
        {
          explain: b('Notice the contrast: "Il est indéniable que... pénalise" (indicative fact) vs "il convient que... consulte" and "il est regrettable que... ne disposent" (subjunctive urgency/judgment).', 'Observez le contraste : "Il est indéniable que... pénalise" (fait à l’indicatif) contre "il convient que... consulte" et "il est regrettable que... ne disposent" (jugement au subjonctif).'),
        },
      ),
      conj(
        'pouvoir',
        SUBJ_PRES,
        [['que je', 'puisse'], ['que tu', 'puisses'], ['qu’il / elle', 'puisse'], ['que nous', 'puissions'], ['que vous', 'puissiez'], ['qu’ils / elles', 'puissent']],
        { given: [0], explain: b('One irregular stem puiss- across all six persons.', 'Un seul radical irrégulier puiss- à toutes les personnes.') },
      ),
      mc(
        P.form,
        ['prenne', 'prend', 'prendra', 'prenait'],
        {
          fr: 'Il est primordial que la municipalité ___ des mesures concrètes dès cet automne.',
          explain: b('"Il est primordial que" expresses urgent necessity and requires the subjunctive (prenne).', '« Il est primordial que » exprime une nécessité majeure et exige le subjonctif (prenne).'),
        },
      ),
      mc(
        P.form,
        ['ont', 'aient', 'eussent', 'avoir'],
        {
          fr: 'Il est manifeste que les commerçants du centre ___ besoin d’un accès pour les livraisons.',
          explain: b('"Il est manifeste que" states an obvious fact, so the indicative (ont) is required.', '« Il est manifeste que » pose un fait évident et demande l’indicatif (ont).'),
        },
      ),
      sort(
        b('Sort each opening frame by the mood it requires.', 'Classez chaque amorce selon le mode qu’elle exige.'),
        [b('Triggers subjunctive', 'Exige le subjonctif'), b('Takes indicative', 'Prend l’indicatif')],
        [
          ['Il est indispensable que', 0],
          ['Il est scandaleux que', 0],
          ['Il importe que', 0],
          ['Il est indéniable que', 1],
          ['Il est manifeste que', 1],
          ['Force est de constater que', 1],
        ],
      ),
      gap(
        P.completeText,
        'Il est clair que cette décision ___ des oppositions. Toutefois, il convient que le conseil ___ à l’écoute et que les riverains ___ informés à chaque étape.',
        [['suscite'], ['reste'], ['soient']],
        {
          choices: [
            ['suscite', 'susciter', 'suscita'],
            ['reste', 'restera', 'restait'],
            ['soient', 'sont', 'seront'],
          ],
          explain: b('Notice "il est clair que" takes indicative (suscite), whereas "il convient que" takes subjunctive (reste, soient).', '« Il est clair que » prend l’indicatif (suscite), tandis que « il convient que » entraîne le subjonctif (reste, soient).'),
        },
      ),
      ord(
        P.order,
        'Il est regrettable que les pouvoirs publics tardent à agir.',
        {
          tr: b('It is regrettable that public authorities are slow to act.', 'Il est regrettable que les pouvoirs publics tardent à agir.'),
          extra: ['tarderont', 'pour'],
          explain: b('Impersonal judgment frame "Il est regrettable que" + subject + subjunctive verb.', 'Structure impersonnelle « Il est regrettable que » + sujet + verbe au subjonctif.'),
        },
      ),
      pairs(
        P.match,
        [
          ['il convient que', b('it is fitting / advisable that (+ subj.)', 'il est souhaitable et juste que (+ subj.)')],
          ['il importe que', b('it is important that (+ subj.)', 'il est essentiel que (+ subj.)')],
          ['il est indéniable que', b('it is undeniable that (+ ind.)', 'fait certain indiscutable (+ ind.)')],
          ['il est grand temps que', b('it is high time that (+ subj.)', 'il est urgent que cela arrive (+ subj.)')],
        ],
      ),
    ],
    [
      b('Upgrade basic "il faut que" with "il convient que", "il importe que", and "il est primordial que".', 'Variez "il faut que" avec "il convient que", "il importe que" et "il est primordial que".'),
      b('Keep certainty frames (il est indéniable / manifeste / clair que) in the indicative.', 'Laissez les constats de certitude (il est indéniable / manifeste / clair que) à l’indicatif.'),
      b('Always check whether a verb like "être" or "avoir" reveals the mood clearly in B2 gap-fills.', 'Vérifiez l’accord modal sur les verbes irréguliers clés (soit, ait, puisse, prenne).'),
    ],
    [
      ['il convient que', b('it is appropriate that', 'il est souhaitable que')],
      ['il est manifeste que', b('it is obvious / clear that', 'il est évident que')],
      ['un péage urbain', b('urban congestion charge', 'droit d’accès payant en ville')],
      ['disposer de', b('to have available', 'avoir à sa disposition')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-gr-11-l2-doubt-emotion-infinitive-trap', 'tef26-gr-11-l2-doute-et-piege-infinitif'],
    b('Doubt, negative opinion & the infinitive trap', 'Doute, opinion négative et piège de l’infinitif'),
    b('Master negative/doubt triggers and avoid the same-subject error by switching cleanly between conjunction + subjunctive and preposition + infinitive.', 'Maîtriser le doute et la négation tout en évitant la faute de même sujet grâce au passage à l’infinitif.'),
    [
      b('Switch to the subjunctive after negative or questioning opinion verbs (je ne pense pas que)', 'Basculer au subjonctif après les verbes d’opinion à la forme négative ou interrogative'),
      b('Replace same-subject "que + subjunctive" clauses with crisp infinitive prepositions', 'Remplacer les subordonnées au même sujet par une préposition + infinitif'),
      b('Spot subtle "ne explétif" forms after craindre que and avant que in B2 reading', 'Reconnaître le « ne » explétif après craindre que et avant que en lecture B2'),
    ],
    12,
    [
      trap(
        b('The #1 Section B trap: same subject + que + subjunctive', 'Le piège n° 1 en section B : même sujet + que + subjonctif'),
        b(
          'Never use *que + subjunctive* when both clauses share the **same subject**! Write **Avant de partir, je vérifie** (NOT *Avant que je parte*). The same rule governs **pour / afin de**, **sans**, **à moins de**, and **de peur de**:\n- Same subject -> **preposition + infinitive** (*Nous agissons **afin de réduire** les coûts*).\n- Two different subjects -> **conjunction + que + subjunctive** (*Nous agissons **afin que les familles paient** moins*).',
          'N’utilisez jamais *que + subjonctif* lorsque les deux verbes ont le **même sujet** ! Écrivez **Avant de partir, je vérifie** (et NON *Avant que je parte*). Même règle pour **pour / afin de**, **sans**, **à moins de** et **de peur de** :\n- Même sujet -> **préposition + infinitif** (*Nous agissons **afin de réduire** les coûts*).\n- Sujets différents -> **conjonction + subjonctif** (*Nous agissons **afin que les familles paient** moins*).',
        ),
      ),
      tip(
        b('Opinion flip & the literary "ne explétif"', 'Bascule d’opinion et « ne » explétif'),
        b(
          'Affirmative **je pense que / je crois que / il me semble que** take the **indicative**. Turn them negative (**je ne pense pas que**) or doubting (**je doute que / il est peu probable que**) and the verb shifts to the **subjunctive**.\nIn formal press extracts, verbs of fear (**craindre que, redouter que**) and **avant que / à moins que** often carry a decorative **ne** without negative meaning: *Je crains que la facture **ne** grimpe* = I fear the bill will rise.',
          'À l’affirmatif, **je pense que / je crois que / il me semble que** prennent l’**indicatif**. À la forme négative (**je ne pense pas que**) ou dubitative (**je doute que / il est peu probable que**), ils passent au **subjonctif**.\nDans la presse soutenue, **craindre que**, **redouter que**, **avant que** et **à moins que** accueillent souvent un **ne** explétif sans valeur négative : *Je crains que la facture **ne** grimpe* signifie bien qu’elle risque de monter.',
        ),
      ),
      card(
        b('Conjunction + subjunctive vs Preposition + infinitive', 'Conjonction + subjonctif contre préposition + infinitif'),
        b(
          'Keep these five pairs handy when compressing or linking ideas in TEF Writing and Lexique & Structure.',
          'Gardez ces cinq paires en tête pour enchaîner vos idées sans lourdeur ni faute de construction.',
        ),
        {
          table: {
            head: [b('Different subjects (+ subjunctive)', 'Sujets différents (+ subjonctif)'), b('Same subject (+ infinitive)', 'Même sujet (+ infinitif)')],
            rows: [
              ['afin que / pour que', 'afin de / pour + infinitif'],
              ['avant que (+ ne)', 'avant de + infinitif'],
              ['sans que', 'sans + infinitif'],
              ['de peur que (+ ne)', 'de peur de + infinitif'],
              ['à moins que (+ ne)', 'à moins de + infinitif'],
            ],
          },
          ex: [
            ['La ville investit afin que les quartiers restent vivants.', 'The city invests so that neighbourhoods stay lively.'],
            ['La ville investit afin de préserver l’attractivité locale.', 'The city invests in order to preserve local appeal.'],
          ],
        },
      ),
      mc(
        P.form,
        ['avant que', 'avant de', 'pendant que', 'depuis que'],
        {
          fr: 'La réforme entrera en vigueur ___ les syndicats aient déposé leur avis officiel.',
          explain: b('Two different subjects (la réforme vs les syndicats) + subjunctive (aient déposé) -> avant que.', 'Deux sujets distincts (la réforme / les syndicats) + subjonctif -> avant que.'),
        },
      ),
      mc(
        P.form,
        ['soit', 'est', 'sera', 'serait'],
        {
          fr: 'Je doute sérieusement que cette prime ponctuelle ___ suffisante pour compenser l’inflation.',
          explain: b('"Je doute que" expresses uncertainty and takes the subjunctive (soit).', '« Je doute que » exprime l’incertitude et exige le subjonctif (soit).'),
        },
      ),
      conj(
        'savoir',
        SUBJ_PRES,
        [['que je', 'sache'], ['que tu', 'saches'], ['qu’il / elle', 'sache'], ['que nous', 'sachions'], ['que vous', 'sachiez'], ['qu’ils / elles', 'sachent']],
        { given: [0], explain: b('Irregular stem sach- at every person: que je sache, que nous sachions, qu’ils sachent.', 'Radical irrégulier sach- à toutes les personnes : que je sache, que nous sachions, qu’ils sachent.') },
      ),
      sort(
        b('Does each sentence need an infinitive or a subjunctive clause?', 'Chaque phrase appelle-t-elle l’infinitif ou le subjonctif ?'),
        [b('Same subject -> infinitive', 'Même sujet -> infinitif'), b('Different subjects -> subjunctive', 'Sujets différents -> subjonctif')],
        [
          ['Nous relisons le règlement avant ___ (répondre).', 0],
          ['Ils agissent sans ___ (prévenir) la presse.', 0],
          ['Vous agissez afin ___ (éviter) tout malentendu.', 0],
          ['Je réponds avant que le comité ___ (clore) le vote.', 1],
          ['La mairie agit sans que les riverains ___ (être) consultés.', 1],
          ['Nous simplifions le guide afin que chacun ___ (pouvoir) le suivre.', 1],
        ],
      ),
      gap(
        P.completeText,
        'La direction réorganise l’horaire ___ réduire les attentes, ___ les usagers aient à payer davantage, ___ que le personnel ___ face à la hausse des demandes.',
        [['afin de'], ['sans que'], ['pour'], ['fasse']],
        {
          choices: [
            ['afin de', 'afin que', 'sans que'],
            ['sans que', 'sans', 'avant de'],
            ['pour', 'afin de', 'avant'],
            ['fasse', 'fait', 'fera'],
          ],
          explain: b('1. Same subject (direction réorganise / réduire) -> afin de. 2. Different subject (direction / usagers) -> sans que. 3-4. Different subject (direction / personnel) -> pour que + fasse.', '1. Même sujet -> afin de. 2. Sujets distincts -> sans que. 3-4. Sujets distincts -> pour que + subjonctif fasse.'),
        },
      ),
      ord(
        P.order,
        'Je ne pense pas que cette loi puisse résoudre la crise seule.',
        {
          tr: b('I do not think that this law can solve the crisis on its own.', 'Je ne pense pas que cette loi puisse résoudre la crise seule.'),
          extra: ['peut', 'pourra'],
          explain: b('Negative opinion "Je ne pense pas que" triggers subjunctive "puisse".', 'L’opinion négative « Je ne pense pas que » entraîne le subjonctif « puisse ».'),
        },
      ),
      hear(
        'Je ne crois pas que la gratuité totale des autobus suffise ; il faut d’abord que nous améliorions la fréquence des trajets.',
        b('What does the city councillor argue?', 'Que soutient la conseillère municipale ?'),
        [
          b('Free fares alone are not enough; service frequency must be improved first.', 'La gratuité seule ne suffit pas ; il faut d’abord améliorer la fréquence des trajets.'),
          b('Making buses free will immediately solve every transit delay.', 'La gratuité des bus réglera immédiatement tous les retards.'),
          b('Frequency is already adequate, so fares should double.', 'La fréquence est déjà suffisante et les tarifs doivent doubler.'),
          b('She refuses both free transit and higher frequency.', 'Elle refuse à la fois la gratuité et l’augmentation de la fréquence.'),
        ],
        {
          voice: 'f',
          explain: b('"Je ne crois pas que... suffise" rejects total free fares as a complete solution and prioritizes improving frequency ("que nous améliorions").', '« Je ne crois pas que... suffise » nuance la gratuité seule et met l’amélioration de la fréquence en priorité.'),
        },
      ),
      pairs(
        P.match,
        [
          ['afin que vous sachiez', 'afin de savoir'],
          ['avant qu’elle parte', 'avant de partir'],
          ['sans qu’on le voie', 'sans le voir'],
          ['de peur qu’il échoue', 'de peur d’échouer'],
        ],
        true,
      ),
    ],
    [
      b('Use preposition + infinitive (afin de, avant de, sans) whenever both verbs share the same subject.', 'Employez préposition + infinitif (afin de, avant de, sans) quand le sujet est identique.'),
      b('Switch to the subjunctive after negative or doubtful opinion verbs (je ne crois pas que, je doute que).', 'Passez au subjonctif après un verbe d’opinion négatif ou dubitatif (je ne crois pas que, je doute que).'),
      b('Recognize the non-negative "ne explétif" after craindre que, avant que, and à moins que in formal press texts.', 'Ne confondez pas le « ne » explétif (craindre que... ne) avec une vraie négation.'),
    ],
    [
      ['redouter que', b('to fear / dread that (+ subj.)', 'craindre vivement que (+ subj.)')],
      ['à moins que (+ ne)', b('unless (+ subj.)', 'sauf dans le cas où (+ subj.)')],
      ['de peur de', b('for fear of (+ infinitive)', 'par crainte de (+ infinitif)')],
      ['ponctuel(le)', b('one-off / occasional (here)', 'isolé, non durable (en contexte budgétaire)')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-gr-11-l3-concessive-relative-subjunctive', 'tef26-gr-11-l3-concession-et-relatives'],
    b('Concession, relatives & Section B role-play', 'Concession, relatives et jeu de rôle section B'),
    b('Master high-value concessive, conditional, and indefinite relative triggers under realistic TEF timing and oral persuasion.', 'Maîtriser les déclencheurs de concession, condition et relative incertaine en lecture chronométrée et à l’oral.'),
    [
      b('Use quel(le)(s) que soit/soient, quoi qu’on en dise, and pourvu que cleanly', 'Employer quel(le)(s) que soit/soient, quoi qu’on en dise et pourvu que sans erreur'),
      b('Apply the subjunctive in hypothetical and superlative relative clauses', 'Appliquer le subjonctif dans les relatives hypothétiques et superlatives'),
      b('Defend a position calmly in a TEF Oral Section B persuasion dialogue', 'Défendre une position avec nuance dans un dialogue de section B orale'),
    ],
    13,
    [
      card(
        b('High-band B2 triggers in press & oral persuasion', 'Déclencheurs B2 de haut niveau à l’écrit et à l’oral'),
        b(
          'To score well past B1 in TEF Section B and decode C1/B2 editorials, combine three families:\n1. **Concessives & exclusives**: **quel(le)(s) que + être**, **quoi que** ("whatever"), **pourvu que** ("provided that").\n2. **Hypothetical / negative relatives**: when seeking an ideal not yet guaranteed (*une charte qui **garantisse** l’équilibre*) or denying existence (*aucun outil qui **puisse***).\n3. **Superlatives**: *la seule réforme qui **vaille***, *le meilleur compromis que nous **ayons** trouvé*.',
          'Pour dépasser solidement le niveau B1 au TEF et décoder la presse B2, combinez trois familles :\n1. **Concessives et restrictives** : **quel(le)(s) que + être**, **quoi que** (« quelle que soit la chose que »), **pourvu que** (« à condition que »).\n2. **Relatives hypothétiques ou négatives** : quand l’élément reste recherché (*une charte qui **garantisse***) ou inexistant (*aucun outil qui **puisse***).\n3. **Superlatifs** : *la seule réforme qui **vaille***, *le meilleur compromis que nous **ayons** trouvé*.',
        ),
        {
          table: {
            head: [b('Trigger pattern', 'Structure déclencheuse'), b('B2 Example', 'Exemple B2')],
            rows: [
              ['Quel(le)(s) que + être', 'Quels que soient les coûts, l’école reste prioritaire.'],
              ['Quoi que + sujet + verbe', 'Quoi que disent les critiques, les chiffres progressent.'],
              ['Pourvu que / À moins que', 'Ce plan réussira pourvu qu’on le finance durablement.'],
              ['Relative incertaine / superlative', 'Il faut un modèle qui tienne compte des réalités rurales.'],
            ],
          },
          ex: [
            ['Nous cherchons un dispositif qui permette à chacun de se former.', 'We are looking for a scheme that enables everyone to train.'],
            ['Quelles que soient vos réserves, le dialogue reste ouvert.', 'Whatever your reservations may be, dialogue remains open.'],
          ],
        },
      ),
      flash(
        b('Five persuasive B2 formulas', 'Cinq formules persuasives B2'),
        [
          ['quel que soit (+ masc. sg.)', b('whatever ... may be', 'peu importe le/la ...')],
          ['quoi qu’on en dise', b('whatever people may say about it', 'malgré ce que certains affirment')],
          ['pourvu que (+ subj.)', b('provided that', 'à la condition que')],
          ['il n’existe aucun X qui (+ subj.)', b('there is no X that ...', 'négation d’existence entraînant le subjonctif')],
          ['la seule mesure qui vaille', b('the only worthwhile measure', 'l’unique décision vraiment efficace')],
        ],
      ),
      doc(
        DOC_L3_PRESS,
        b('What condition does the author attach to hybrid work in this press extract?', 'Quelle condition l’auteur pose-t-il au sujet du travail hybride dans cet extrait ?'),
        [
          b('Companies must adopt a charter guaranteeing a real right to disconnect.', 'Les entreprises doivent adopter une charte garantissant un vrai droit à la déconnexion.'),
          b('Commuting time increases when employees adopt hybrid schedules.', 'Les temps de trajet augmentent avec l’adoption du travail hybride.'),
          b('Managers unanimously welcome hybrid work without any reservations.', 'Les dirigeants accueillent unanimement le travail hybride sans réserve.'),
          b('Burnout disappears automatically as soon as commuting ends.', 'L’épuisement professionnel disparaît automatiquement dès la fin des trajets.'),
        ],
        {
          timer: 45,
          explain: b('"Encore faut-il que... adoptent une charte qui garantisse un véritable droit à la déconnexion" introduces the mandatory condition.', '« Encore faut-il que... adoptent une charte qui garantisse un véritable droit à la déconnexion » énonce l’exigence clé.'),
        },
      ),
      hear(
        'Bien que le programme d’aide au logement ait soutenu mille ménages à Québec, il n’existe encore aucune solution qui réponde pleinement à l’urgence des étudiants.',
        b('According to this radio clip, what is missing despite the housing program?', 'D’après cet extrait radio, que manque-t-il malgré le programme d’aide ?'),
        [
          b('A solution that adequately meets students’ urgent housing needs.', 'Une solution qui réponde pleinement aux besoins urgents des étudiants.'),
          b('Funding for the one thousand households already assisted.', 'Le financement des mille ménages déjà accompagnés.'),
          b('Any housing support program in Quebec City.', 'Tout programme d’aide au logement à Québec.'),
          b('Student interest in renting apartments near campus.', 'L’intérêt des étudiants pour les logements près du campus.'),
        ],
        {
          timer: 35,
          voice: 'm',
          explain: b('"Il n’existe encore aucune solution qui réponde..." uses a negative antecedent + subjunctive to highlight the unmet student gap.', '« Il n’existe encore aucune solution qui réponde... » souligne le manque spécifique pour les étudiants.'),
        },
      ),
      mc(
        P.form,
        ['Quels que soient', 'Quelque soit', 'Quel que soit', 'Quelles que soient'],
        {
          fr: '___ les obstacles budgétaires évoqués par la presse, le musée maintiendra sa gratuité pour les jeunes.',
          explain: b('"Les obstacles" is masculine plural, so "quel" agrees as "Quels" and "être" takes plural "soient".', '« Les obstacles » est masculin pluriel : « Quels » s’accorde et « être » se conjugue au pluriel « soient ».'),
        },
      ),
      gap(
        P.completeText,
        'Quelles que ___ vos hésitations initiales, il me faut un partenaire qui ___ prendre des décisions rapides et qui ___ une réelle expérience de terrain.',
        [['soient'], ['puisse'], ['ait']],
        {
          choices: [
            ['soient', 'soit', 'sont'],
            ['puisse', 'peut', 'pourra'],
            ['ait', 'a', 'aura'],
          ],
          explain: b('Plural subject "vos hésitations" -> soient; indefinite wanted partner -> relative subjunctives puisse and ait.', 'Sujet pluriel « vos hésitations » -> soient ; partenaire idéal recherché -> subjonctifs puisse et ait.'),
        },
      ),
      dlg(
        b('EO Section B: Persuading a friend to back a car-free Sunday', 'EO section B : convaincre un ami du dimanche sans voiture'),
        b('Convince Karim to support a monthly car-free Sunday downtown using calm B2 subjunctive arguments.', 'Convainquez Karim d’adhérer au dimanche mensuel sans voiture grâce au subjonctif B2.'),
        [['Camille', 'f'], ['Karim', 'm']],
        [
          [1, 'Franchement, bloquer le centre-ville un dimanche par mois va décourager tout le monde de sortir !', 'Honestly, closing downtown one Sunday a month is going to put everyone off going out!'],
          [0, {
            options: [
              'Bien que cela modifie nos habitudes, je doute que les habitants restent chez eux si des navettes gratuites fonctionnent.',
              'Tu te trompes totalement, les voitures sont interdites et c’est comme ça.',
              'Peut-être bien, mais moi je préfère marcher et les autres aussi sûrement.',
            ],
            explain: b('Concedes politely ("Bien que cela modifie") and adds a calm rebuttal with "je doute que... restent".', 'Concession polie (« Bien que cela modifie ») suivie d’une réfutation posée (« je doute que... restent »).'),
          }],
          [1, 'Et les commerçants ? Beaucoup craignent que leurs clients habituels ne trouvent pas à se garer.', 'What about shopkeepers? Many fear their regular customers will not find parking.'],
          [0, {
            options: [
              'C’est légitime ; encore faut-il que la mairie installe des parkings relais qui permettent d’accéder au quartier sans stress.',
              'Les commerçants exagèrent toujours dès qu’on change la moindre règle.',
              'Il suffit de supprimer toutes les places de stationnement toute la semaine.',
            ],
            explain: b('Validates the objection and offers a constructive solution using "encore faut-il que... installe" + "qui permettent".', 'Reconnaît l’inquiétude et propose une solution concrète avec « encore faut-il que... installe » et « qui permettent ».'),
          }],
          [1, 'Vu comme ça, avec des navettes fréquentes, ça pourrait même attirer les familles en terrasse.', 'Put that way, with frequent shuttles, it could even attract families onto patios.'],
        ],
      ),
      dict('Quoi qu’on en dise, il est indispensable que chaque commune dispose d’un réseau cyclable sûr.'),
      say(
        'Il est essentiel que nous trouvions un compromis qui convienne à tous les habitants.',
        'It is essential that we find a compromise that suits all residents.',
      ),
      ord(
        P.order,
        'Quels que soient les coûts initiaux, ce projet demeure rentable.',
        {
          tr: b('Whatever the initial costs may be, this project remains profitable.', 'Quels que soient les coûts initiaux, ce projet demeure rentable.'),
          extra: ['soit', 'sont'],
          explain: b('Agreement with masculine plural "les coûts initiaux" -> Quels que soient.', 'Accord avec le masculin pluriel « les coûts initiaux » -> Quels que soient.'),
        },
      ),
      pairs(
        P.match,
        [
          ['quoi qu’il en soit', b('be that as it may / in any event', 'de toute manière, malgré ce qui précède')],
          ['encore faut-il que (+ subj.)', b('even then, it is still necessary that', 'condition indispensable à remplir')],
          ['un outil qui vaille', b('a tool that is genuinely worthwhile', 'un dispositif vraiment efficace')],
          ['pourvu que (+ subj.)', b('provided that / as long as', 'à condition que')],
        ],
      ),
    ],
    [
      b('Agree "quel(le)(s) que + être" with the noun: quelles que soient vos raisons.', 'Accordez « quel(le)(s) que + être » avec le nom : quelles que soient vos raisons.'),
      b('Use the subjunctive inside negative, questioning, or ideal-search relative clauses.', 'Employez le subjonctif dans les relatives négatives, interrogatives ou de quête idéale.'),
      b('In EO Section B, pair "Bien que..." with "encore faut-il que..." to turn objections into solutions.', 'À l’oral section B, associez « Bien que... » et « encore faut-il que... » pour transformer l’objection en proposition.'),
    ],
    [
      ['un droit à la déconnexion', b('right to disconnect (after work)', 'droit de ne pas répondre hors horaires')],
      ['un parking relais', b('park-and-ride lot', 'parc de stationnement relié aux transports')],
      ['la saturation', b('overcrowding / saturation', 'engorgement complet')],
      ['l’épuisement professionnel', b('burnout', 'fatigue morale et physique liée au travail')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-gr-11-l4-section-b-drafting-clinic', 'tef26-gr-11-l4-atelier-redaction-section-b'],
    b('Section B drafting & past subjunctive clinic', 'Atelier rédaction section B et subjonctif passé'),
    b('Use the past subjunctive for completed actions, avoid espérer/malgré que traps, and draft a full 205-255 word TEF Section B letter.', 'Maîtriser le subjonctif passé, éviter les faux déclencheurs et rédiger une lettre complète de 205 à 255 mots.'),
    [
      b('Express completed prior actions with the past subjunctive (ait consulté, soit partie)', 'Exprimer l’antériorité avec le subjonctif passé (ait consulté, soit partie)'),
      b('Avoid false triggers (espérer que + indicative/future, malgré que, bien que + mais)', 'Éviter les faux déclencheurs (espérer que + indicatif/futur, malgré que, bien que + mais)'),
      b('Write a complete 205-255 word TEF Section B reader letter combining varied subjunctives', 'Rédiger une lettre complète de 205 à 255 mots riche en subjonctifs variés'),
    ],
    13,
    [
      tip(
        b('Past subjunctive: judging a finished action', 'Subjonctif passé : juger un fait déjà accompli'),
        b(
          'When the trigger is in the present (**Il est dommage que**, **Bien que**, **Je doute que**) and the second action is **already finished**, form **avoir / être in the present subjunctive + past participle**:\n- *Il est regrettable que la mairie **n’ait pas consulté** les habitants avant le vote.*\n- *Bien que la loi **soit entrée** en vigueur en janvier, peu d’aides ont été versées.*',
          'Quand le déclencheur est au présent (**Il est dommage que**, **Bien que**, **Je doute que**) mais que l’action est **déjà achevée**, formez **avoir / être au subjonctif présent + participe passé** :\n- *Il est regrettable que la mairie **n’ait pas consulté** les habitants avant le vote.*\n- *Bien que la loi **soit entrée** en vigueur en janvier, peu d’aides ont été versées.*',
        ),
      ),
      trap(
        b('Two false triggers that trap B2 candidates', 'Deux faux déclencheurs qui piègent les candidats B2'),
        b(
          '1. **Espérer que** (affirmative) takes the **indicative** (often future), NOT the subjunctive: *J’espère que cette initiative **aboutira*** (whereas *Je souhaite que cette initiative **aboutisse*** takes the subjunctive!).\n2. Never combine **Bien que** with **mais** in the same sentence, and never write *malgré que* in careful prose.',
          '1. **Espérer que** à la forme affirmative prend l’**indicatif** (souvent le futur), et NON le subjonctif : *J’espère que cette initiative **aboutira*** (alors que *Je souhaite que cette initiative **aboutisse*** prend le subjonctif !).\n2. N’associez jamais **Bien que** et **mais** dans la même phrase, et proscrivez *malgré que*.',
        ),
      ),
      mc(
        P.form,
        ['ait investi', 'a investi', 'investisse', 'investit'],
        {
          fr: 'Bien que la région ___ deux millions l’an dernier, les retards sur la ligne persistent.',
          explain: b('Concessive "Bien que" + action completed last year ("l’an dernier") -> past subjunctive "ait investi".', '« Bien que » + fait achevé « l’an dernier » -> subjonctif passé « ait investi ».'),
        },
      ),
      mc(
        P.form,
        ['aboutira', 'aboutisse', 'aboutît', 'aboutirait'],
        {
          fr: 'J’espère sincèrement que cette concertation citoyenne ___ à des engagements mesurables dès l’an prochain.',
          explain: b('Affirmative "espérer que" takes the indicative (here future "aboutira"), unlike "souhaiter que".', 'À l’affirmatif, « espérer que » appelle l’indicatif (ici le futur « aboutira »), contrairement à « souhaiter que ».'),
        },
      ),
      conj(
        'faire',
        SUBJ_PRES,
        [['que je', 'fasse'], ['que tu', 'fasses'], ['qu’il / elle', 'fasse'], ['que nous', 'fassions'], ['que vous', 'fassiez'], ['qu’ils / elles', 'fassent']],
        { given: [0], explain: b('Irregular stem fass- across all six forms.', 'Radical irrégulier fass- aux six personnes.') },
      ),
      sort(
        b('Sort each sentence as Correct B2 usage or Mood / Grammar Trap.', 'Classez : emploi B2 correct ou piège modal / grammatical.'),
        [b('Correct B2 sentence', 'Phrase B2 correcte'), b('Mood or grammar trap', 'Piège modal ou faute')],
        [
          ['Je souhaite que la commission examine chaque dossier.', 0],
          ['J’espère que le projet obtiendra l’accord final.', 0],
          ['Bien qu’elle soit arrivée tard, elle a pris la parole.', 0],
          ['J’espère que le projet obtienne l’accord final.', 1],
          ['Bien qu’il pleuve, mais nous maintenons la marche.', 1],
          ['Avant que nous partions, nous fermons nos ordinateurs.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Je souhaite vivement que ce débat ___ (aboutir) à une règle claire. Il est dommage que les associations n’___ (être) informées qu’hier, alors même qu’elles espéraient que le calendrier ___ (laisser) un vrai temps de dialogue.',
        [['aboutisse'], ['aient été'], ['laisserait']],
        {
          choices: [
            ['aboutisse', 'aboutit', 'aboutira'],
            ['aient été', 'ont été', 'soient'],
            ['laisserait', 'laissât', 'laisse'],
          ],
          explain: b('1. souhaiter que -> subjunctive (aboutisse). 2. il est dommage que + passive past ("hier") -> aient été. 3. past hope ("espéraient que") -> conditional/indicative future in the past (laisserait).', '1. souhaiter que -> subjonctif (aboutisse). 2. il est dommage que + passif passé -> aient été. 3. espéraient que -> conditionnel valeur futur du passé (laisserait).'),
        },
      ),
      dict('Il est regrettable que les usagers n’aient pas été avertis avant que les travaux commencent.'),
      write(
        b('Write a full TEF Section B reader letter (205-255 words)', 'Rédigez une lettre complète de section B (205-255 mots)'),
        b(
          'Newspaper prompt: « Pour renforcer la solidarité, un service civique bénévole de six mois devrait être obligatoire pour tous les jeunes adultes. » Write a formal letter to the editor with 3 distinct arguments, 1 fair concession, and at least 4 varied subjunctive triggers (necessity, emotion/doubt, conjunction, relative).',
          'Sujet de presse : « Pour renforcer la solidarité, un service civique bénévole de six mois devrait être obligatoire pour tous les jeunes adultes. » Rédigez une lettre formelle au journal (3 arguments, 1 concession nuancée, au moins 4 déclencheurs variés du subjonctif).',
        ),
        205,
        255,
        [
          b('Formal newspaper salutation and closing formula', 'Appel formel (Madame, Monsieur) et salutations finales'),
          b('Three distinct arguments + one balanced concession', 'Trois arguments distincts + une concession équilibrée'),
          b('At least four varied subjunctive triggers + infinitive check on same subject', 'Au moins quatre déclencheurs du subjonctif variés sans faute de même sujet'),
        ],
        'Madame, Monsieur,\n\nVotre récent dossier consacré à l’instauration d’un service civique obligatoire soulève une question essentielle pour la cohésion nationale, mais appelle selon moi une réponse plus nuancée : mieux vaut encourager l’engagement des jeunes que de l’imposer par la loi.\n\nTout d’abord, la solidarité perd son sens dès lors qu’elle devient une contrainte administrative. Pour qu’une mission associative porte véritablement ses fruits, il importe que les volontaires choisissent librement leur terrain d’action, qu’il s’agisse d’aide scolaire, de culture ou de protection de l’environnement.\n\nPar ailleurs, une obligation uniforme pénaliserait les jeunes adultes qui doivent déjà travailler le soir afin de financer leurs études ou de soutenir leur famille. Il serait regrettable qu’une mesure généreuse sur le papier retarde leur entrée dans la vie active.\n\nEnfin, les associations locales elles-mêmes peineraient à encadrer des centaines de milliers de jeunes peu motivés, alors qu’elles manquent déjà de tuteurs disponibles et de moyens logistiques.\n\nCertes, bien que l’engagement volontaire reste inégal selon les milieux sociaux, il n’est pas nécessaire de recourir à la contrainte pour le démocratiser. Il suffirait que l’État revalorise les indemnités mensuelles et reconnaisse officiellement ces compétences dans les parcours universitaires.\n\nEn somme, je doute qu’un service obligatoire renforce durablement le lien social. C’est par l’incitation concrète que nous susciterons des vocations sincères.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nNadia Benali',
        {
          phrases: [
            'il importe que + subjonctif',
            'pour qu’une mission + subjonctif',
            'il serait regrettable que + subjonctif',
            'bien que + subjonctif',
            'je doute que + subjonctif',
            'afin de + infinitif (same subject)',
          ],
          modelNote: b('Notice how every subjunctive serves a clear argumentative function: purpose (pour qu’une mission porte), necessity (il importe que), judgment (il serait regrettable que), concession (bien que), and doubt (je doute que).', 'Chaque subjonctif remplit une fonction précise : but (pour que), nécessité (il importe que), jugement (il serait regrettable que), concession (bien que) et doute (je doute que).'),
        },
      ),
      say(
        'Pourvu que la mission soit bien encadrée, elle profitera autant aux jeunes qu’aux associations locales.',
        'Provided that the placement is well supervised, it will benefit young people as much as local charities.',
      ),
    ],
    [
      b('Use the past subjunctive (ait consulté, soit arrivée) for completed actions behind a present trigger.', 'Employez le subjonctif passé (ait consulté, soit arrivée) pour un fait déjà achevé sous déclencheur présent.'),
      b('Keep affirmative "espérer que" in the indicative/future; reserve the subjunctive for "souhaiter que".', 'Gardez « espérer que » affirmatif à l’indicatif/futur ; réservez le subjonctif à « souhaiter que ».'),
      b('Never pair "bien que" with "mais" in the same sentence, and use infinitive prepositions for same-subject clauses.', 'Ne combinez jamais « bien que » et « mais », et passez à l’infinitif quand le sujet reste identique.'),
    ],
    [
      ['une concertation', b('public consultation', 'échange organisé avant une décision')],
      ['aboutir à', b('to lead to / result in', 'déboucher concrètement sur')],
      ['une indemnité', b('allowance / stipend', 'compensation financière')],
      ['le lien social', b('social cohesion / community bond', 'solidarité entre citoyens')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-gr-11-l5-graded-tef-assignment', 'tef26-gr-11-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Subjunctive Mastery', 'Devoir noté type TEF : maîtrise du subjonctif'),
    b('Test every B2 subjunctive trigger under timed CE, CO, Lexique & Structure, and Section B writing conditions.', 'Valider tous les déclencheurs du subjonctif B2 en lecture, écoute, Lexique et Structure et rédaction chronométrées.'),
    [
      b('Decode nuanced subjunctive conditions in timed CE and single-play CO extracts', 'Décoder nuances et conditions au subjonctif en CE et CO chronométrées'),
      b('Solve B2 Lexique & Structure mood and agreement traps with zero guessing errors', 'Réussir les pièges de mode et d’accord en Lexique et Structure B2'),
      b('Produce a sharp 95-135 word Section B rebuttal paragraph integrating varied subjunctives', 'Rédiger un paragraphe de réfutation section B (95-135 mots) riche en subjonctifs variés'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Rules & NCLC 7+ Targets', 'Devoir noté type TEF : consignes et seuils NCLC 7+'),
        b(
          'Complete all items under realistic exam pacing: **45 s** on reading documents, **35 s** on single-play listening clips, **30 s** on Lexique & Structure items, and a final **95-135 word** Section B rebuttal capstone. Remember: TEF 2026 carries **zero negative marking**, so confirm every choice carefully before validating.',
          'Enchaînez les épreuves au rythme réel : **45 s** en lecture, **35 s** en écoute unique, **30 s** par question de Lexique et Structure, puis un paragraphe final de **95 à 135 mots**. Au TEF 2026, il n’y a **aucune pénalité pour mauvaise réponse** : relisez l’indice modal avant de valider.',
        ),
      ),
      doc(
        DOC_L5_PRESS,
        b('Under what condition do city councillors support the parking fee increase?', 'À quelle condition les élus soutiennent-ils la hausse du tarif de stationnement ?'),
        [
          b('Delivery drivers and people with reduced mobility must keep dedicated spaces.', 'Les livreurs et les personnes à mobilité réduite doivent conserver des places réservées.'),
          b('Local shopkeepers have already approved the plan without protest.', 'Les commerçants locaux ont déjà approuvé le projet sans protester.'),
          b('Cars will be banned entirely from the downtown area starting in September.', 'Les voitures seront totalement interdites au centre-ville dès septembre.'),
          b('Parking turnover will slow down once hourly rates rise.', 'La rotation des véhicules ralentira après la hausse tarifaire.'),
        ],
        {
          timer: 45,
          explain: b('"Pourvu que les livreurs et les personnes à mobilité réduite conservent des zones réservées" states the required condition.', '« Pourvu que les livreurs et les personnes à mobilité réduite conservent des zones réservées » pose la condition précise.'),
        },
      ),
      hear(
        'Il faut absolument que les entreprises forment leurs équipes dès maintenant, à moins qu’elles ne veuillent perdre leurs meilleurs talents d’ici deux ans.',
        b('What warning does the speaker deliver in this clip?', 'Quel avertissement la personne formule-t-elle dans cet extrait ?'),
        [
          b('Companies must train staff now or risk losing top talent within two years.', 'Les entreprises doivent former leurs équipes dès maintenant sous peine de perdre leurs meilleurs talents.'),
          b('Employees have already asked to stop all training for two years.', 'Les salariés ont demandé l’arrêt de toute formation pendant deux ans.'),
          b('Staff training will no longer be needed after two years.', 'La formation des équipes deviendra inutile d’ici deux ans.'),
          b('Companies prefer losing staff rather than offering any training.', 'Les entreprises préfèrent perdre leurs salariés plutôt que de les former.'),
        ],
        {
          timer: 35,
          voice: 'f2',
          explain: b('"À moins qu’elles ne veuillent perdre..." uses the subjunctive of vouloir + non-negative ne explétif to express "unless they want to lose...".', '« À moins qu’elles ne veuillent perdre... » exprime la menace (« sauf si elles veulent perdre... »).'),
        },
      ),
      mc(
        P.form,
        ['soient', 'sont', 'soit', 'seront'],
        {
          fr: 'Quelles que ___ vos réserves initiales, ce dispositif mérite d’être testé pendant un trimestre.',
          timer: 30,
          explain: b('Feminine plural "vos réserves" requires plural subjunctive "soient".', 'Le féminin pluriel « vos réserves » exige le subjonctif pluriel « soient ».'),
        },
      ),
      mc(
        P.form,
        ['crée', 'créera', 'créait', 'créer'],
        {
          fr: 'Nous souhaitons vivement que ce partenariat public-privé ___ des emplois durables dans la région.',
          timer: 30,
          explain: b('"Souhaiter que" requires the present subjunctive (crée); only "espérer que" takes the indicative future.', '« Souhaiter que » exige le subjonctif (crée), contrairement à « espérer que ».'),
        },
      ),
      mc(
        P.form,
        ['permette', 'permet', 'permettra', 'permettait'],
        {
          fr: 'Il n’existe aucune étude indépendante qui ___ d’affirmer que ce produit est sans risque.',
          timer: 30,
          explain: b('Negative existence ("Il n’existe aucune étude qui...") triggers the subjunctive (permette).', 'La négation d’existence (« Il n’existe aucune étude qui... ») déclenche le subjonctif (permette).'),
        },
      ),
      conj(
        'aller',
        SUBJ_PRES,
        [['que j’', 'aille'], ['que tu', 'ailles'], ['qu’il / elle', 'aille'], ['que nous', 'allions'], ['que vous', 'alliez'], ['qu’ils / elles', 'aillent']],
        { given: [0], explain: b('Two stems: aill- (je, tu, il, ils) and all- (nous, vous).', 'Deux radicaux : aill- (je, tu, il, ils) et all- (nous, vous).') },
      ),
      gap(
        P.completeText,
        '___ le vote ait lieu, il importe que vous ___ consulter le rapport final afin que personne n’___ de doute sur les chiffres.',
        [['Avant que'], ['puissiez'], ['ait']],
        {
          choices: [
            ['Avant que', 'Avant de', 'Après que'],
            ['puissiez', 'pouvez', 'pourrez'],
            ['ait', 'a', 'aura'],
          ],
          explain: b('Different subjects -> Avant que + subjunctive; il importe que -> puissiez; afin que -> ait.', 'Sujets distincts -> Avant que ; il importe que -> puissiez ; afin que -> ait.'),
        },
      ),
      ord(
        P.order,
        'Il importe que chaque citoyen exprime son avis avant que le vote ait lieu.',
        {
          tr: b('It is important that every citizen expresses their view before the vote takes place.', 'Il importe que chaque citoyen exprime son avis avant que le vote ait lieu.'),
          extra: ['aura', 'pour'],
          explain: b('Main trigger "Il importe que" + subjunctive, followed by "avant que" + subjunctive.', 'Déclencheur « Il importe que » + subjonctif, puis « avant que » + subjonctif.'),
        },
      ),
      dict('Bien que ce bilan soit encourageant, il conviendrait que les autorités maintiennent leur vigilance.'),
      write(
        b('Capstone: Section B rebuttal paragraph (95-135 words)', 'Tâche finale : paragraphe de réfutation section B (95-135 mots)'),
        b(
          'React to the claim: « Les outils d’intelligence artificielle devraient être totalement bannis des universités. » Write one dense B2 concession-rebuttal paragraph (95-135 words) using at least three distinct subjunctive triggers (e.g. bien que, il convient que, un encadrement qui garantisse) and one same-subject infinitive (afin de).',
          'Réagissez à l’affirmation : « Les outils d’intelligence artificielle devraient être totalement bannis des universités. » Rédigez un paragraphe B2 dense de concession-réfutation (95-135 mots) combinant au moins trois déclencheurs du subjonctif et un infinitif de même sujet (afin de).',
        ),
        95,
        135,
        [
          b('Concedes a real concern without contradicting your own thesis', 'Concède une crainte légitime sans contredire sa thèse'),
          b('Uses at least three distinct subjunctive triggers accurately', 'Emploie avec exactitude au moins trois déclencheurs du subjonctif'),
          b('Uses afin de / pour + infinitive cleanly when subjects match (95-135 words)', 'Respecte l’infinitif au même sujet (95-135 mots)'),
        ],
        'Bien que les craintes liées au plagiat numérique soient tout à fait légitimes, je ne crois pas qu’une interdiction totale à l’université constitue une réponse réaliste. En effet, ces outils font déjà partie des pratiques professionnelles courantes ; il serait donc regrettable que les étudiants obtiennent leur diplôme sans savoir les évaluer de manière critique et rigoureuse. Plutôt que de bannir cette technologie des campus, il convient que chaque faculté fixe une charte claire qui garantisse la transparence des travaux, tout en repensant les examens oraux et écrits en classe afin de vérifier la maîtrise réelle des savoirs. En somme, l’encadrement formateur reste toujours préférable à la prohibition aveugle.',
        {
          phrases: [
            'Bien que les craintes... soient légitimes',
            'je ne crois pas qu’une interdiction... constitue',
            'il serait regrettable que les étudiants obtiennent',
            'il convient que chaque faculté fixe... qui garantisse',
            'afin de vérifier',
          ],
          modelNote: b('Notice the tight logical chain: concession -> negative-opinion subjunctive -> judgment subjunctive -> necessity + relative subjunctive -> same-subject infinitive.', 'Observez l’enchaînement : concession -> opinion négative -> jugement -> nécessité + relative -> infinitif de même sujet.'),
        },
      ),
    ],
    [
      b('Mastery of necessity, judgment, negative-opinion, concessive, and relative subjunctives separates B2 from B1.', 'La maîtrise des déclencheurs de nécessité, jugement, doute, concession et relative distingue nettement B2 et B1.'),
      b('Always verify subject identity before writing "que + subjunctive" vs "preposition + infinitive".', 'Vérifiez toujours si les deux verbes partagent le même sujet avant de choisir mode ou infinitif.'),
      b('Keep indicative certainty frames (il est indéniable que, espérer que) strictly out of the subjunctive.', 'Laissez les formules de certitude (il est indéniable que, espérer que) à l’indicatif.'),
    ],
    [
      ['une charte', b('charter / set of guidelines', 'texte fixant des règles communes')],
      ['la rotation des véhicules', b('parking turnover', 'renouvellement régulier des voitures garées')],
      ['la prohibition', b('blanket ban / prohibition', 'interdiction totale')],
      ['un examen oral', b('oral examination', 'épreuve présentée à voix haute')],
    ],
  ),
];

export default lessons;
