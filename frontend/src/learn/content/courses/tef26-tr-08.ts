import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Precision C1 benchmark for TEF Canada 2026 candidates aiming to clear every B2 ceiling and lock in NCLC 8-9 across Compréhension écrite, Compréhension orale, Expression écrite, and Expression orale for maximum bilingual Express Entry CRS points. Master IRCC dual-scale reading (0-699 vs ancien score), C1 implicit critique and litote in listening, scope/degree traps in reading, double-task 60-minute writing discipline, and double-rater speaking persistence.',
    'Simulation de précision C1 pour les candidats au TEF Canada 2026 qui veulent dépasser les plafonds B2 et sécuriser le NCLC 8-9 dans les quatre épreuves (CE, CO, EE, EO) afin d’obtenir le maximum de points au classement bilingue Entrée express. Maîtrisez le double barème IRCC, l’implicite et la litote en CO, les pièges de portée en CE, l’équilibre des deux sections en EE et l’exigence du double jury en EO.',
  ),
  outcomes: [
    b('Audit IRCC dual-scale attestations (0-699 vs ancien score) to eliminate the single weak skill capping NCLC 8-9 CRS points', 'Lire le double barème IRCC (0-699 et ancien score) et lever la compétence faible qui bloque vos points NCLC 8-9'),
    b('Decode C1 listening litote, diplomatic hedges, and editorial scope distortions across single-play CO and timed CE', 'Décoder litotes orales, atténuations diplomatiques et pièges de portée en CO unique et CE chronométrée'),
    b('Execute EO Section A layered contingency questions and Section B C1 Acknowledge-Reframe-Resolve under stubborn pushback', 'Mener l’EO Section A par questions conditionnelles et la Section B par boucle C1 Reconnaître-Recadrer-Résoudre'),
    b('Deliver a crisp 85-130 word Section A article and a seamless 205-260 word Section B letter free of mechanical templates', 'Rédiger un fait divers de 85 à 130 mots et une lettre de 205 à 260 mots sans moules scolaires'),
  ],
};

const DOC_RELEVE_IRCC_NCLC8: Doc = {
  look: 'page',
  title: b('Attestation TEF Canada 2026 - Double barème (Exemple)', 'Attestation TEF Canada 2026 - Double barème (Exemple)'),
  text: 'RELEVÉ DE RÉSULTATS (0-699 | ÉQUIVALENCE ANCIEN SCORE IRCC)\n• Compréhension écrite : 535 / 699 | Équiv. ancien score : 252 | C1 (NCLC 9)\n• Compréhension orale : 548 / 699 | Équiv. ancien score : 304 | C1 (NCLC 9)\n• Expression écrite : 495 / 699 | Équiv. ancien score : 341 | B2 (NCLC 7)\n• Expression orale : 522 / 699 | Équiv. ancien score : 362 | C1 (NCLC 8)',
};

const DOC_EDITORIAL_TRANSPORTS: Doc = {
  look: 'article',
  title: b('Chronique économique : La gratuité des transports au banc d’essai', 'Chronique économique : La gratuité des transports au banc d’essai'),
  text: 'Érigée par certains élus en remède universel contre l’usage de la voiture individuelle, la gratuité totale des réseaux urbains produit en réalité des effets plus nuancés que prévu. Les bilans observés montrent qu’elle séduit d’abord d’anciens marcheurs ou cyclistes plutôt que des automobilistes aguerris, tandis que la perte de recettes tarifaires risque de retarder les investissements dans la fréquence des lignes périphériques, pourtant décisive pour convaincre les navetteurs.',
};

const DOC_AD_VELO_CARGO_OTTAWA: Doc = {
  look: 'ad',
  title: b('Programme municipal : Subvention Vélo-Cargo Électrique - Ottawa', 'Programme municipal : Subvention Vélo-Cargo Électrique - Ottawa'),
  text: 'VILLE D’OTTAWA - PROGRAMME PILOTE MOBILITÉ DOUCE\nAide financière municipale destinée aux ménages et travailleurs autonomes souhaitant remplacer un second véhicule par un vélo-cargo à assistance électrique.\n• Remboursement partiel accordé après achat auprès d’un détaillant agréé\n• Enveloppe annuelle limitée traitée par ordre de dépôt complet\n• Communiquez avec le guichet transition écologique pour connaître les conditions détaillées.',
};

const DOC_LEAD_SHERBROOKE_VELO: Doc = {
  look: 'article',
  title: b('Faits divers - Cinéma de quartier à Sherbrooke', 'Faits divers - Cinéma de quartier à Sherbrooke'),
  text: 'Samedi soir à Sherbrooke, une panne électrique générale a plongé le cinéma indépendant du centre-ville dans le noir en plein festival de documentaires. Plutôt que d’annuler la séance, la direction a sollicité les cyclistes du public pour alimenter le projecteur grâce à des vélos-générateurs. Poursuivez ce récit (85 à 130 mots).',
};

const DOC_SUJET_THERMIQUE_2028: Doc = {
  look: 'article',
  title: b('Débat citoyen : Centres-villes sans véhicules thermiques', 'Débat citoyen : Centres-villes sans véhicules thermiques'),
  text: '« Les municipalités devraient interdire la circulation des véhicules thermiques dans tous les centres-villes dès 2028. »\nRédigez une lettre argumentée au journal (205 à 260 mots) visant le palier C1 / NCLC 9.',
};

const DOC_EXAM_SEMAINE_4_JOURS: Doc = {
  look: 'article',
  title: b('Tribune travail : La semaine de quatre jours à l’épreuve du réel', 'Tribune travail : La semaine de quatre jours à l’épreuve du réel'),
  text: 'Si les expériences pilotes de semaine de quatre jours sans baisse de salaire affichent des gains de satisfaction indéniables dans les services numériques, leur transposition mécanique aux secteurs à présence continue demeure délicate. Comprimer trente-cinq heures en quatre journées denses accroît parfois la fatigue cognitive en fin de poste, tandis que les hôpitaux ou commerces de proximité peinent à financer les effectifs relais indispensables.',
};

const C = 'tef26-tr-08';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-tr-08-l1-nclc-8-9-diagnostic-audit', 'tef26-tr-08-l1-audit-precision-nclc-8-9'],
    b('NCLC 8-9 Audit & Breaking B2 Score Ceilings', 'Audit NCLC 8-9 et levée des plafonds B2'),
    b('Diagnose what keeps candidates stuck at NCLC 7 and map the exact C1 upgrades required across all four TEF Canada papers.', 'Diagnostiquer ce qui maintient un candidat au NCLC 7 et cibler les leviers C1 précis dans les quatre épreuves du TEF Canada.'),
    [
      b('Read IRCC dual-scale scores accurately (CE 233+, CO 280+, EE/EO 349+ for NCLC 8; 248/298/371+ for NCLC 9)', 'Lire le double barème IRCC pour viser NCLC 8 et 9 sans confusion d’échelle'),
      b('Pinpoint the exact B2 ceilings that hold back CE, CO, EE, and EO scores on a 4-skill diagnostic', 'Identifier les plafonds B2 qui freinent CE, CO, EE et EO dans un bilan complet'),
      b('Decode C1 hedging and litote in spoken French workplace commentary on a single listen', 'Décoder atténuations diplomatiques et litotes dans un commentaire professionnel dès la première écoute'),
    ],
    12,
    [
      exam(
        b('Why One B2 Skill Caps Your Express Entry Bilingual Points', 'Pourquoi une seule épreuve B2 plafonne vos points Entrée express'),
        b(
          'On the **2026 TEF Canada** score report, IRCC converts the **Équivalence ancien score** into **NCLC 1-12**. While **NCLC 7** requires CE 207, CO 249, EE/EO 310, unlocking the **NCLC 8-9 precision tier** demands **CE 233-262**, **CO 280-315**, and **EE/EO 349-392** (always verify live IRCC conversion tables). A single **NCLC 7** paper pulls down your lowest-skill tier even if your other three tests hit C1!',
          'Sur l’attestation **TEF Canada 2026**, IRCC convertit l’**équivalence ancien score** en **NCLC 1-12**. Le **NCLC 7** exige CE 207, CO 249, EE/EO 310, mais viser **NCLC 8-9** demande **CE 233-262**, **CO 280-315** et **EE/EO 349-392** (vérifiez toujours le tableau IRCC en vigueur). Une seule épreuve restée au **NCLC 7** bloque l’ensemble du palier visé !',
        ),
      ),
      card(
        b('B2 Ceiling vs C1 / NCLC 8-9 Upgrade Across All 4 Skills', 'Plafond B2 contre palier C1 / NCLC 8-9 dans chaque épreuve'),
        b(
          'Compare what locks a strong B2 candidate at NCLC 7 against what persuades raters and beats final-section distractors at NCLC 8-9:',
          'Comparez ce qui fige un candidat solide au NCLC 7 et ce qui déclenche le palier C1 (NCLC 8-9) :',
        ),
        {
          table: {
            head: [b('Paper', 'Épreuve'), b('Typical B2 Ceiling (NCLC 7)', 'Plafond B2 fréquent'), b('C1 Precision Unlock (NCLC 8-9)', 'Levier C1 / NCLC 8-9')],
            rows: [
              ['CE (40 Q)', b('Falls for degree/scope distortion in Q28-40', 'Piégé par les excès de portée en Q28-40'), b('Matches exact restriction & implicit attitude', 'Valide nuance exacte et attitude implicite')],
              ['CO (40 Q)', b('Misses litote, sarcasm, and speaker shifts', 'Manque litote, ironie et revirements'), b('Tracks subtext and hedged critique cleanly', 'Saisit sous-entendus et critiques feutrées')],
              ['EE (60 min)', b('Stacks Tout d’abord / Ensuite / Enfin', 'Empile Tout d’abord / Ensuite / Enfin'), b('Organic thematic reprises + Judo refutation', 'Reprises thématiques + retournement net')],
              ['EO (15 min)', b('Lists B1 questions or repeats same B2 plea', 'Enchaîne liste figée ou répète même argument'), b('Probes contingencies (A) & reframes (B)', 'Explore conditions (A) et recadre avec brio (B)')],
            ],
          },
        },
      ),
      flash(
        b('Essential C1 precision markers (4-skill bridge)', 'Marqueurs C1 transversaux pour viser le NCLC 8-9'),
        [
          ['il n’en demeure pas moins que', b('nevertheless / even so', 'nuance ferme reconnaissant un fait incontournable')],
          ['en demi-teinte', b('mixed / lukewarm (litote for disappointing)', 'résultat mitigé, plutôt décevant sous forme polie')],
          ['battre en brèche', b('to shatter / forcefully refute a claim', 'réfuter solidement une idée reçue')],
          ['sous réserve que (+ subj.)', b('subject to / provided that', 'condition stricte indispensable à une mesure')],
          ['à cet égard', b('in this specific respect', 'sur ce point précis de l’argumentation')],
          ['pas franchement convaincant', b('not exactly convincing (litote = weak)', 'litote polie signifiant franchement insuffisant')],
        ],
      ),
      doc(
        DOC_RELEVE_IRCC_NCLC8,
        b('Inspect this TEF Canada score attestation. Which single paper prevents this candidate from holding NCLC 8+ across ALL four skills?', 'Examinez cette attestation TEF Canada. Quelle épreuve empêche ce candidat d’atteindre au moins le NCLC 8 dans les quatre compétences ?'),
        [
          b('Expression écrite (ancien score 341 = NCLC 7), even though Reading, Listening, and Speaking are C1.', 'L’Expression écrite (ancien score 341 = NCLC 7), alors que CE, CO et EO atteignent déjà le niveau C1.'),
          b('Expression orale (ancien score 362 = NCLC 8), because only NCLC 9 counts for Canada.', 'L’Expression orale (362 = NCLC 8), car seul le NCLC 9 serait reconnu par IRCC.'),
          b('Compréhension écrite (535 / 699), because the old-scale equivalent is 252.', 'La Compréhension écrite (535 / 699), car son équivalence ancien score est 252.'),
          b('Compréhension orale (548 / 699), because 304 is below the NCLC 7 cutoff.', 'La Compréhension orale (548 / 699), car 304 serait sous le seuil du NCLC 7.'),
        ],
        {
          timer: 40,
          explain: b('Reading (NCLC 9), Listening (NCLC 9), and Speaking (NCLC 8) all clear NCLC 8; only Writing at 341 sits in NCLC 7 (310-348)!', 'Seule l’Expression écrite (341, donc dans la fourchette 310-348 du NCLC 7) reste en deçà du seuil NCLC 8 (349).'),
        },
      ),
      hear(
        'Disons que la nouvelle interface de déclaration fiscale se voulait révolutionnaire sur le papier. En pratique, entre les renvois circulaires et l’absence d’assistance humaine avant quinze jours, disons simplement qu’on a vu plus fluide pour les usagers âgés.',
        b('What is the speaker’s real assessment of the new tax portal?', 'Quel jugement réel la locutrice porte-t-elle sur le nouveau portail fiscal ?'),
        [
          b('She finds the system poorly designed and frustratingly cumbersome in practice, despite ambitious promises.', 'Elle juge le système lourd et peu commode en pratique, loin des promesses de départ.'),
          b('She praises its revolutionary smoothness for senior citizens in particular.', 'Elle salue sa fluidité révolutionnaire, surtout pour les personnes âgées.'),
          b('She explains that human support responds automatically in under fifteen minutes.', 'Elle précise qu’un conseiller humain répond automatiquement en moins de quinze minutes.'),
          b('She declares the portal needs zero revision before next year’s rollout.', 'Elle estime que le portail ne nécessite aucun ajustement avant l’an prochain.'),
        ],
        {
          voice: 'f',
          timer: 35,
          explain: b('« On a vu plus fluide » is classic French litote (understatement) signaling strong criticism after pointing out broken links and 15-day support delays.', '« On a vu plus fluide » est une litote critique soulignée par les renvois circulaires et les quinze jours d’attente.'),
        },
      ),
      mc(
        P.best,
        [
          b('Si ce bilan souligne certains progrès techniques, il n’en demeure pas moins que l’accessibilité réelle des guichets recule.', 'Si ce bilan souligne certains progrès techniques, il n’en demeure pas moins que l’accessibilité réelle des guichets recule.'),
          b('Tout d’abord, il y a des progrès techniques, mais ensuite les guichets sont vraiment horribles.', 'Tout d’abord, il y a des progrès techniques, mais ensuite les guichets sont vraiment horribles.'),
          b('Pourtant, ce bilan il montre absolument tous les défauts sans aucune qualité positive.', 'Pourtant, ce bilan il montre absolument tous les défauts sans aucune qualité positive.'),
          b('En conclusion, je pense personnellement que la technologie est mauvaise pour les citoyens.', 'En conclusion, je pense personnellement que la technologie est mauvaise pour les citoyens.'),
        ],
        {
          fr: 'Quelle phrase illustre le passage du registre B2 au niveau NCLC 8-9 en expression écrite ?',
          explain: b('Balanced « Si… il n’en demeure pas moins que… » with exact institutional noun « l’accessibilité réelle des guichets » hits C1 register cleanly.', 'La concession « Si… il n’en demeure pas moins que… » associée à un lexique précis élève immédiatement la phrase au palier C1.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Tout d’abord, les gens ont peur du coût.', 'L’obstacle financier demeure toutefois le premier frein évoqué par les ménages.'],
          ['On a vu mieux comme organisation.', 'L’organisation logistique s’est révélée nettement en deçà des attentes.'],
          ['C’est totalement catastrophique.', 'Les répercussions sur les plus modestes s’annoncent particulièrement préoccupantes.'],
          ['Vous devez respecter toutes les règles d’abord.', 'L’attribution de l’aide reste subordonnée au respect préalable de ces critères.'],
        ],
        true,
      ),
      gap(
        P.completeText,
        '___ ce rapport annonce des économies rapides, il ___ néanmoins le temps consacré à l’accompagnement des usagers ; ___ , une révision s’impose sous réserve que les syndicats soient consultés.',
        [['Bien que'], ['élude'], ['dès lors']],
        {
          choices: [
            ['Bien que', 'Parce que', 'Malgré'],
            ['élude', 'élucide', 'infirme'],
            ['dès lors', 'malgré tout', 'tout d’abord'],
          ],
          explain: b('« Bien que » (+ subj. or formal present slip avoidance -> « annonce » wait: Bien que takes subjunctive; let’s verify: « annoncer » -> subj. « annonce » looks identical to present indicative! Good!). « Élude » (sidesteps) + « dès lors » (consequently).', '« Bien que ce rapport annonce » (subjonctif), « élude » (passe sous silence) et « dès lors » (par conséquent).'),
        },
      ),
      ord(
        P.order,
        'Il n’en demeure pas moins que cette réforme exige des garanties budgétaires solides.',
        {
          tr: b('Nevertheless, this reform still demands solid budgetary guarantees.', 'Il n’en demeure pas moins que cette réforme exige des garanties budgétaires solides.'),
          extra: ['jamais'],
          explain: b('Classic C1 pivot « Il n’en demeure pas moins que » + clear noun phrase.', 'Pivot concessif soutenu « Il n’en demeure pas moins que » parfaitement ordonné.'),
        },
      ),
      say(
        'Le véritable enjeu ne réside pas tant dans la vitesse d’exécution que dans la fiabilité durable des services publics.',
        b('The real issue lies not so much in speed of execution as in the lasting reliability of public services.', 'Le véritable enjeu ne réside pas tant dans la vitesse d’exécution que dans la fiabilité durable des services publics.'),
        { tip: b('Deliver « ne réside pas tant dans… que dans… » smoothly without rushing.', 'Posez bien l’équilibre rythmique entre « pas tant dans… » et « que dans… ». ') },
      ),
    ],
    [
      b('Check your TEF Canada report’s Équivalence ancien score row: every skill must hit 233/280/349+ for NCLC 8+.', 'Vérifiez la ligne « Équivalence ancien score » : une seule épreuve restée en NCLC 7 suffit à freiner l’ensemble.'),
      b('Decode French understatement (en demi-teinte, on a vu plus fluide) accurately in single-play CO.', 'Repérez les litotes orales (« on a vu plus fluide », « en demi-teinte ») pour éviter de sous-estimer une critique.'),
      b('Trade hyperbolic B2 templates for restrained C1 structures (il n’en demeure pas moins que, ne… pas tant… que).', 'Remplacez l’emphase B2 par des pivots sobres de niveau C1.'),
    ],
    [
      ['un effet d’annonce', b('a publicity-driven announcement with weak follow-through', 'mesure spectaculaire peu suivie d’effets concrets')],
      ['en demi-teinte', b('mixed / lukewarm / underwhelming', 'mitigé, ni franchement mauvais ni convaincant')],
      ['éluder une question', b('to sidestep / dodge an issue', 'contourner volontairement un point gênant')],
      ['être subordonné à', b('to be conditional upon', 'dépendre obligatoirement d’une condition préalable')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-tr-08-l2-ce-co-c1-precision-clinic', 'tef26-tr-08-l2-clinique-ce-co-c1'],
    b('CE & CO Clinic: Scope Traps, Litote & Implicit Shifts', 'Clinique CE et CO : portée, litote et glissements implicites'),
    b('Eliminate C1 comprehension traps caused by extreme scope words, disguised concessions, and ironic radio panel turns.', 'Éliminer les erreurs C1 dues aux excès de portée, concessions implicites et ironies de débats radiophoniques.'),
    [
      b('Spot degree and scope distortions (tous, uniquement, définitivement) in dense C1 economic and policy texts', 'Repérer les pièges de portée et de degré (tous, uniquement, définitivement) dans les chroniques C1'),
      b('Track subtle spoken reservations when radio guests appear to praise an initiative before undermining it', 'Suivre les critiques déguisées quand un intervenant semble féliciter une mesure avant de la nuancer'),
      b('Master the irregular C1 verb promouvoir and exact concession syntax in reading synthesis', 'Maîtriser promouvoir au présent et la syntaxe concessive en synthèse de lecture'),
    ],
    12,
    [
      trap(
        b('The Two Silent NCLC 8-9 Comprehension Traps', 'Les deux pièges silencieux entre NCLC 7 et NCLC 9'),
        b(
          'At Q28-40 in both **CE** and **CO**, the right option rarely repeats keywords verbatim; instead, it **paraphrases the exact scope and attitude**:\n1. **Scope exaggeration (CE)**: If an article says *« séduit d’abord d’anciens marcheurs plutôt que des automobilistes »*, distractors will exaggerate to *« aucun automobiliste »* or *« tous les cyclistes »*.\n2. **Disguised critique (CO)**: A French panelist saying *« L’intention est assurément généreuse ; encore faudrait-il que les chiffres suivent »* is **criticizing implementation**, NOT endorsing the project!',
          'En Q28-40 en **CE** comme en **CO**, la bonne réponse ne reprend jamais les mots bruts : elle **reformule la portée exacte et l’attitude** :\n1. **Piège de portée (CE)** : si un texte dit *« séduit d’abord d’anciens marcheurs »*, le piège écrit *« aucun automobiliste »* ou *« uniquement des cyclistes »*.\n2. **Critique feutrée (CO)** : un invité disant *« L’intention est généreuse ; encore faudrait-il que les chiffres suivent »* émet une **réserve nette**, pas une approbation !',
        ),
      ),
      tip(
        b('Track Two Words While Listening: Mais / Encore faut-il', 'Guettez le basculement : encore faudrait-il / toutefois'),
        b(
          'When a speaker opens with flattering words (*louable, ambitieux, séduisant*), stay alert for the **adversative pivot** (*toutefois, force est d’admettre, encore faudrait-il, loin s’en faut*). Everything **after** that pivot carries the true exam answer.',
          'Quand un locuteur ouvre par un éloge (*louable, ambitieux, séduisant*), restez tendu vers le **pivot critique** (*toutefois, force est d’admettre, encore faudrait-il, loin s’en faut*). La vraie réponse d’examen suit presque toujours ce basculement.',
        ),
      ),
      flash(
        b('C1 implicit attitude & nuance markers', 'Marqueurs d’implicite et de nuance C1'),
        [
          ['loin s’en faut', b('far from it (strong polite denial)', 'il s’en faut de beaucoup : négation ferme et élégante')],
          ['sur le papier', b('on paper / in theory (implying practice fails)', 'en théorie, par opposition à la réalité concrète')],
          ['avoir beau (+ inf.)', b('despite trying hard to / no matter how much', 'bien que l’on fasse telle chose sans succès')],
          ['tout au plus', b('at the very most (minimizing claim)', 'au maximum, pour limiter la portée d’un fait')],
          ['nuancer un constat', b('to qualify / add nuance to a finding', 'apporter des réserves précises à un bilan global')],
          ['un résultat en trompe-l’œil', b('a deceptive / illusory result', 'apparence flatteuse masquant une faiblesse réelle')],
        ],
      ),
      doc(
        DOC_EDITORIAL_TRANSPORTS,
        b('What main unintended consequence of totally free public transit does this economic column identify?', 'Quel effet inattendu majeur de la gratuité totale des transports cette chronique économique met-elle en évidence ?'),
        [
          b('It mostly attracts former walkers or cyclists while potentially reducing funds needed to expand suburban service frequency.', 'Elle attire surtout d’anciens piétons ou cyclistes tout en risquant de freiner les investissements dans la fréquence des lignes périphériques.'),
          b('It immediately persuades almost all suburban drivers to abandon their personal cars.', 'Elle convainc immédiatement la quasi-totalité des automobilistes d’abandonner leur voiture.'),
          b('It automatically increases transit revenue enough to double peripheral bus routes.', 'Elle augmente mécaniquement les recettes tarifaires pour doubler les lignes de banlieue.'),
          b('It causes former walkers and cyclists to stop using municipal infrastructure altogether.', 'Elle détourne les piétons et cyclistes de l’ensemble des infrastructures urbaines.'),
        ],
        {
          timer: 45,
          explain: b('Notice exact scope: « d’abord d’anciens marcheurs ou cyclistes » + « perte de recettes… risque de retarder les investissements dans la fréquence des lignes périphériques ».', 'Portée exacte : report venu surtout de marcheurs/cyclistes et risque financier sur la fréquence en périphérie.'),
        },
      ),
      hear(
        'Certes, l’objectif affiché par ce plan de rénovation énergétique mérite d’être salué sur le principe. Force est pourtant d’admettre que les dossiers administratifs se sont alourdis à un point tel que nombre d’artisans préfèrent renoncer à l’agrément, ce qui freine précisément les chantiers attendus.',
        b('What paradox does the radio commentator emphasize regarding the energy-renovation plan?', 'Quel paradoxe le chroniqueur radio souligne-t-il au sujet du plan de rénovation énergétique ?'),
        [
          b('Heavy red tape discourages contractors from certifying, which slows down the very renovations the plan aims to promote.', 'La lourdeur administrative décourage les artisans de se faire agréer, ce qui ralentit les travaux mêmes que le plan voulait stimuler.'),
          b('The plan’s core environmental goal is misguided and should be abandoned immediately.', 'L’objectif écologique du plan est mauvais sur le principe et doit être abandonné.'),
          b('Contractors are rushing eagerly to obtain certification thanks to simplified digital forms.', 'Les artisans se précipitent pour obtenir l’agrément grâce à la simplification des dossiers.'),
          b('Homeowners no longer need certified contractors to receive municipal renovation grants.', 'Les ménages n’ont plus besoin d’artisans agréés pour toucher les subventions publiques.'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('Initial praise (« mérite d’être salué sur le principe ») pivots at « Force est pourtant d’admettre »: heavy paperwork pushes artisans away, slowing down expected work.', 'L’éloge de principe cède vite après « Force est pourtant d’admettre » : la lourdeur des dossiers freine les chantiers visés.'),
        },
      ),
      hear(
        'Allô, ici la coordination des examens. Samedi matin à huit heures, le bâtiment reste le pavillon Desjardins. En revanche, la salle du troisième étage étant fermée, présentez votre pièce au rez-de-chaussée, avec une photo papier uniquement si elle manque sur la convocation.',
        b('Where must candidates present their ID on Saturday morning, and who needs an extra paper photo proof?', 'Où les candidats doivent-ils présenter leur pièce d’identité samedi matin, et qui doit fournir une preuve papier supplémentaire ?'),
        [
          b('At the ground-floor glass desk; paper proof is needed only if the digital photo is missing from the exam notice', 'Au comptoir vitré du rez-de-chaussée ; preuve papier requise uniquement si la photo manque sur la convocation'),
          b('On the third floor waiting room; every single candidate must bring two paper passport photos', 'Au troisième étage en salle d’attente ; chaque candidat doit apporter deux photos papier'),
          b('At the Desjardins pavilion at nine a.m.; paper proof is mandatory even with a clear digital photo', 'Au pavillon Desjardins à neuf heures ; preuve papier exigée même avec photo numérique visible'),
          b('At the third-floor glass counter because yesterday’s announcement remains unchanged', 'Au comptoir vitré du troisième étage car le message d’hier reste inchangé'),
        ],
        {
          voice: 'f2',
          timer: 40,
          explain: b('Catch two restrictions: ground-floor glass desk (« rez-de-chaussée ») replaces 3rd floor, and paper proof ONLY if digital photo is missing (« uniquement si… »).', 'Repérez le changement vers le rez-de-chaussée et la condition restrictive « uniquement si votre photo numérique n’apparaît pas ».'),
        },
      ),
      sort(
        b('Classify these spoken remarks: Genuine Endorsement vs Diplomatic / Ironic Criticism.', 'Classez ces remarques orales : Approbation réelle ou Critique diplomatique / ironique.'),
        [b('Genuine endorsement', 'Approbation réelle'), b('Diplomatic / ironic criticism', 'Critique diplomatique / ironique')],
        [
          ['Ce protocole a permis de réduire de moitié les délais sans alourdir la charge des équipes.', 0],
          ['On ne saurait dire que cette réforme brille par sa clarté opérationnelle, loin s’en faut.', 1],
          ['Disons que l’intention initiale est louable, encore que les moyens restent nettement en deçà.', 1],
          ['Les indicateurs confirment une hausse nette et durable de la satisfaction des usagers.', 0],
          ['Voilà une mesure particulièrement audacieuse, du moins sur les brochures officielles.', 1],
          ['L’équipe a su concilier rapidité d’exécution et rigueur méthodologique exemplaire.', 0],
        ],
      ),
      gap(
        P.completeText,
        'La gratuité séduit ___ d’anciens piétons ; ___ , elle risque de ___ les fonds nécessaires pour accroître la fréquence des autobus en banlieue.',
        [['principalement'], ['à l’inverse'], ['réduire']],
        {
          choices: [
            ['principalement', 'exclusivement', 'nullement'],
            ['à l’inverse', 'tout d’abord', 'enfin'],
            ['réduire', 'doubler', 'garantir'],
          ],
          explain: b('Careful scope: « principalement » (mainly, NOT exclusively!), contrasting pivot « à l’inverse », and revenue drop « réduire ».', 'Portée exacte (« principalement », pas « exclusivement »), pivot « à l’inverse » et verbe « réduire ».'),
        },
      ),
      ord(
        P.order,
        'Loin de convaincre les automobilistes, cette mesure risque d’affaiblir l’offre périphérique.',
        {
          tr: b('Far from convincing motorists, this measure risks weakening suburban service.', 'Loin de convaincre les automobilistes, cette mesure risque d’affaiblir l’offre périphérique.'),
          extra: ['jamais'],
          explain: b('Participial/prepositional opener « Loin de convaincre les automobilistes » + main clause « cette mesure risque d’affaiblir… ».', 'Ouverture synthétique « Loin de + infinitif » suivie de la conséquence principale.'),
        },
      ),
      conj(
        'promouvoir',
        b('Present tense (promoting C1 policy or innovation: watch eu/ou stem alternation!)', 'Présent (promouvoir une mesure : alternance eu / ou)'),
        [
          ['je', 'promeus'],
          ['tu', 'promeus'],
          ['il / elle', 'promeut'],
          ['nous', 'promouvons'],
          ['vous', 'promouvez'],
          ['ils / elles', 'promeuvent'],
        ],
        {
          given: [0, 3],
          explain: b('Like mouvoir: eu in singular and 3rd plural (il promeut, ils promeuvent), ou in nous/vous (nous promouvons, vous promouvez).', 'Alternance eu / ou : il promeut, nous promouvons, ils promeuvent.'),
        },
      ),
    ],
    [
      b('In CE Q28-40, verify every extreme quantifier (tous, aucun, uniquement) against the text before trusting a tempting option.', 'En CE Q28-40, méfiez-vous des généralisations absolues (tous, aucun, uniquement) face aux nuances du texte.'),
      b('In CO debates, wait past opening compliments for « encore faudrait-il », « loin s’en faut », or « sur le papier ».', 'En CO, attendez la suite des compliments initiaux dès qu’apparaissent « loin s’en faut » ou « sur le papier ».'),
      b('Distinguish conditional exceptions (« uniquement si… ») cleanly on single-play logistics clips.', 'Captez chaque restriction conditionnelle (« uniquement si », « sauf si ») dans les annonces rapides.'),
    ],
    [
      ['loin s’en faut', b('far from it', 'pas du tout, bien au contraire (registre soutenu)')],
      ['sur le papier', b('in theory / on paper', 'en théorie, par contraste avec l’application réelle')],
      ['un résultat en trompe-l’œil', b('a misleadingly flattering outcome', 'apparence de réussite qui cache un défaut réel')],
      ['un navetteur', b('a daily commuter', 'personne effectuant des trajets réguliers domicile-travail')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-tr-08-l3-eo-double-rater-c1-sim', 'tef26-tr-08-l3-simulation-eo-double-jury-c1'],
    b('EO Simulation: Double-Rater Sec A & Sec B Persistence', 'Simulation EO C1 : double jury Section A et Section B'),
    b('Pass recorded TEF Canada Expression Orale simulations at NCLC 8-9: probe program exceptions in Section A and handle stubborn double refusals in Section B.', 'Réussir l’Expression orale enregistrée au palier NCLC 8-9 : explorer les clauses d’exception en Section A et surmonter un double refus en Section B.'),
    [
      b('Ask layered C1 contingency questions in Section A covering income caps, reimbursement delays, and maintenance liability', 'Poser des questions conditionnelles C1 en Section A sur plafonds, délais de remboursement et entretien'),
      b('Execute the full C1 Acknowledge-Reframe-Resolve loop across consecutive refusals in Section B using warm tu', 'Enchaîner Reconnaître-Recadrer-Résoudre sur deux refus successifs en Section B dans un tutoiement fluide'),
      b('Avoid repetitive arguments and stiff register slips that cap candidates below 349 / NCLC 8', 'Éviter arguments recyclés et fautes de registre qui maintiennent la note sous 349 / NCLC 8'),
    ],
    13,
    [
      card(
        b('How TEF Recorded Double-Marking Evaluates C1 Speaking', 'Ce que vérifie la double correction enregistrée au palier C1'),
        b(
          'Your 15-minute TEF Canada oral test is recorded and evaluated by **double-raters**. To cross **349-392 (NCLC 8-9)**:\n• **Section A (5 min)**: Don’t just rattle off *C’est quel prix ? C’est quelle heure ?* Probe **exceptions, hidden liabilities, processing delays, and edge cases** (*Dans quelle mesure… ?*, *Sous quelles conditions… ?*, *En cas de vol… ?*).\n• **Section B (10 min)**: When your stubborn friend pushes back twice, **acknowledge warmly with subjunctive concessions**, **reframe net value or low-risk steps**, and **never repeat the same reason twice**.',
          'Votre oral de 15 minutes est enregistré puis évalué en **double correction**. Pour atteindre **349-392 (NCLC 8-9)** :\n• **Section A (5 min)** : dépassez les questions basiques (*C’est quel prix ?*) pour interroger **plafonds, responsabilités, délais réels et exceptions** (*Dans quelle mesure… ?*, *À quelles conditions… ?*).\n• **Section B (10 min)** : face aux refus répétés de l’ami(e), validez avec le **subjonctif concessif**, **recadrez par l’économie nette ou le test sans risque** et **renouvelez chaque argument**.',
        ),
      ),
      doc(
        DOC_AD_VELO_CARGO_OTTAWA,
        b('Before dialing the Ottawa Green Transition desk in EO Section A, which question cluster targets C1 missing contingencies rather than obvious ad facts?', 'Avant d’appeler le guichet d’Ottawa en EO Section A, quelle série vise des conditions C1 manquantes plutôt que des faits déjà écrits ?'),
        [
          b('Exact reimbursement ceiling/percentage, income or vehicle-trade-in conditions, processing wait time, and theft/resale restrictions', 'Plafond exact du remboursement, conditions de revenu ou de mise au rebut, délai de versement et restrictions de revente ou vol'),
          b('Whether the pilot program applies to electric cargo bikes in the City of Ottawa', 'Si le programme pilote de la Ville d’Ottawa porte sur les vélos-cargo électriques'),
          b('Whether buyers must purchase from an approved retailer and submit complete files', 'Si l’achat doit se faire auprès d’un détaillant agréé avec dossier complet'),
          b('Whether households and self-employed workers are the intended target groups', 'Si le programme vise bien les ménages et travailleurs autonomes'),
        ],
        {
          timer: 40,
          explain: b('City of Ottawa, target applicants, approved retailers, and limited annual budget are printed; percentages, eligibility ceilings, payout timelines, and minimum holding periods are missing!', 'Ottawa, publics cibles, détaillants agréés et budget limité sont écrits ; plafonds, critères exacts, délais et clauses de revente manquent.'),
        },
      ),
      dlg(
        b('EO Section A Audio Call: Ottawa Electric Cargo-Bike Subsidy (C1)', 'Appel audio EO Section A : Subvention vélo-cargo à Ottawa (C1)'),
        b('Conduct a sharp, formal C1 inquiry with municipal officer Laurent probing exact ceilings, eligibility strings, payout speed, and resale/theft clauses.', 'Menez l’appel audio C1 auprès du conseiller Laurent en explorant plafonds, conditions cachées, délais et clauses d’usage.'),
        [['Vous', 'f'], ['Laurent (Ville d’Ottawa)', 'm']],
        [
          [0, { options: ['Bonjour Monsieur, je vous appelle au sujet du programme pilote de subvention pour vélos-cargo électriques. Auriez-vous quelques minutes pour me préciser certaines conditions d’admissibilité ?', 'Bonjour ! Est-ce que la Ville d’Ottawa aide bien les ménages à acheter un vélo-cargo électrique chez un détaillant agréé ?', 'Salut Laurent, c’est combien exactement la subvention et est-ce qu’il reste de l’argent dans ton enveloppe ?'], explain: b('Opens formally, states purpose accurately, and avoids asking what is already printed in the notice.', 'Ouverture formelle soignée, objet précis et zéro répétition des données imprimées.') }],
          [1, 'Bonjour Madame ! Oui, avec plaisir. Envisagez-vous cet achat à titre de ménage particulier ou pour une activité de travailleur autonome ?', 'Hello Madam! Yes, gladly. Are you considering this purchase as a private household or for self-employed work?'],
          [0, { options: ['Pour un usage familial au quotidien. À ce propos, quel est le montant maximal remboursé, et l’aide est-elle conditionnée à un plafond de revenu ou à la revente d’une voiture ?', 'Pour un usage familial ! Est-ce que le budget annuel du programme est limité chaque année à Ottawa ?', 'Combien de temps dure votre appel téléphonique pour poser des questions sur les vélos-cargo aujourd’hui ?'], explain: b('Answers directly, then layers reimbursement ceiling + hidden income/car-trade-in conditions cleanly.', 'Répond nettement puis interroge sur plafond exact et conditions cachées (revenu, mise au rebut).') }],
          [1, 'L’aide couvre quarante pour cent du prix hors taxes jusqu’à deux mille dollars, sans condition de revenu, pourvu que vous vous engagiez à conserver le vélo au moins trois ans et à parcourir nos pistes de quartier.', 'The grant covers forty percent of the pre-tax price up to two thousand dollars, with no income cap, provided you commit to keeping the bike at least three years and riding locally.'],
          [0, { options: ['C’est très clair, merci ! En cas de vol ou de déménagement hors de la ville avant ces trois ans, quelles pénalités s’appliquent, et quel est le délai moyen de versement ?', 'Quarante pour cent jusqu’à deux mille dollars sans condition de revenu, c’est parfait, merci beaucoup et au revoir !', 'Est-ce que je dois prouver mon revenu familial pour toucher les quarante pour cent hors taxes ?'], explain: b('Probes genuine edge-case contingencies (theft/moving liability during the 3-year lock-in + actual payout wait time) rather than stopping prematurely!', 'Explore les cas limites réels (vol ou déménagement avant trois ans et délai de versement) au lieu de conclure trop tôt.') }],
          [1, 'En cas de vol déclaré à la police ou de mutation professionnelle justifiée, aucune restitution n’est exigée. Le virement intervient généralement sous six semaines après validation des factures sur notre portail.', 'In case of a police-reported theft or documented job relocation, no repayment is demanded. The bank transfer usually arrives within six weeks after invoice verification on our portal.'],
          [0, { options: ['C’est particulièrement rassurant ! Dernier point : faut-il obtenir un accord préalable avant de passer commande chez le détaillant pour ne pas risquer la clôture de l’enveloppe ?', 'Six semaines, c’est très rapide ! Pouvez-vous me rappeler le montant maximal remboursé en dollars ?', 'Très bien, merci pour le virement sous six semaines, bonne fin de journée et à bientôt Monsieur !'], explain: b('Checks the crucial sequence trap (pre-approval BEFORE buying so the fund does not run out!) : true C1 procedural foresight!', 'Vérifie la clause critique d’ordre chronologique (accord préalable avant l’achat) : réflexe typiquement C1 !') }],
        ],
        true,
      ),
      dlg(
        b('EO Section B C1 Persuasion: Overcoming Double Pushback with Camille', 'Persuasion EO Section B C1 : surmonter deux refus avec Camille'),
        b('Persuade your skeptical friend Camille to join an evening six-month project-coordination & French leadership certificate despite time and cost resistance.', 'Convainquez votre amie Camille de suivre un certificat du soir de six mois malgré ses refus successifs sur la fatigue et le coût.'),
        [['Camille (Amie)', 'f2'], ['Vous', 'm']],
        [
          [0, 'Franchement, six mois de cours deux soirs par semaine après le bureau ? Je suis déjà épuisée à dix-huit heures, je ne vois pas comment tenir le rythme.', 'Honestly, six months of classes two evenings a week after work? I am already exhausted at six p.m., I do not see how I could keep up.'],
          [1, { options: ['J’entends bien que deux soirs par semaine après le travail te fassent peur au premier abord ! Ceci dit, un des deux créneaux est asynchrone à la carte, et tu peux suivre la séance en ligne depuis chez toi sans trajet supplémentaire.', 'Tu exagères vraiment beaucoup, deux soirs par semaine ce n’est rien du tout quand on veut avancer dans sa carrière.', 'Madame, vous devez absolument faire un effort sur votre emploi du temps pour progresser professionnellement.'], explain: b('Uses natural C1 subjunctive concession (« J’entends bien que… te fassent peur ») + removes commute friction via online/asynchronous flexibility.', 'Concession élégante au subjonctif suivie d’une réduction concrète de la contrainte (séance asynchrone sans trajet).') }],
          [0, 'D’accord pour l’organisation, mais deux mille quatre cents dollars reste une somme considérable si rien ne garantit une promotion ensuite.', 'Fine for the schedule, but two thousand four hundred dollars remains a huge sum if nothing guarantees a promotion afterward.'],
          [1, { options: ['Tu as raison d’être prudente, personne ne peut garantir une promotion automatique. En contrepartie, ton employeur rembourse soixante-dix pour cent des frais de formation continue, et cette certification t’ouvre justement les postes de coordination que tu vises depuis deux ans. On regarde ton admissibilité ensemble ce soir ?', 'Si tu ne paies pas deux mille quatre cents dollars maintenant, tu vas sûrement rester bloquée au même salaire toute ta vie.', 'Ce certificat est garanti à cent pour cent pour doubler ton salaire dès la fin du sixième mois.'], explain: b('Honest nuance (« personne ne peut garantir ») + employer 70% tuition reimbursement reframe + clear low-pressure closing question.', 'Nuance honnête (« personne ne peut garantir ») + remboursement employeur de soixante-dix pour cent + proposition concrète ce soir.') }],
        ],
        false,
      ),
      mc(
        P.best,
        [
          b('Dans quelle mesure le délai d’attente s’allonge-t-il en fin d’exercice fiscal, et existe-t-il une liste de priorité ?', 'Dans quelle mesure le délai d’attente s’allonge-t-il en fin d’exercice fiscal, et existe-t-il une liste de priorité ?'),
          b('Est-ce qu’il faut beaucoup de temps pour recevoir la subvention en dollars canadiens ?', 'Est-ce qu’il faut beaucoup de temps pour recevoir la subvention en dollars canadiens ?'),
          b('Est-ce que le programme pilote aide aussi pour acheter des voitures électriques neuves ?', 'Est-ce que le programme pilote aide aussi pour acheter des voitures électriques neuves ?'),
          b('Combien de pistes cyclables y a-t-il exactement dans le centre-ville d’Ottawa ?', 'Combien de pistes cyclables y a-t-il exactement dans le centre-ville d’Ottawa ?'),
        ],
        {
          fr: 'Quelle question de Section A atteint le palier C1 (349-392) par sa précision juridique et lexicale ?',
          explain: b('« Dans quelle mesure… en fin d’exercice fiscal » probes real-world seasonal bottlenecks with C1 precision.', '« Dans quelle mesure… en fin d’exercice fiscal » interroge les risques concrets avec une syntaxe et un lexique C1.'),
        },
      ),
      dict(
        'En cas de déménagement imprévu hors de la municipalité, aucune restitution de subvention n’est exigée.',
        {
          voice: 'm',
          hint: b('Watch « déménagement imprévu », preposition « hors de », and negative « aucune… n’est exigée » agreeing with feminine « restitution ».', 'Attention à « imprévu », « hors de » et à l’accord féminin « exigée ».'),
        },
      ),
      gap(
        P.completeText,
        'J’entends bien que cet engagement ___ lourd à première vue ; ___ , tu peux tester les deux premiers modules gratuitement ___ que ton employeur valide le financement.',
        [['paraisse'], ['en contrepartie'], ['sous réserve']],
        {
          choices: [
            ['paraisse', 'paraît', 'paraîtra'],
            ['en contrepartie', 'tout d’abord', 'faute de quoi'],
            ['sous réserve', 'à défaut', 'au lieu'],
          ],
          explain: b('« J’entends bien que » triggers subjunctive « paraisse »; « en contrepartie » introduces the offset; « sous réserve que » takes subjunctive « valide ».', '« J’entends bien que » + subjonctif « paraisse », « en contrepartie » et « sous réserve que ».'),
        },
      ),
      ord(
        P.order,
        'Je ne te promets rien, mais cette certification débloque précisément les postes visés.',
        {
          tr: b('I cannot promise you anything, yet this certificate unlocks precisely the targeted positions.', 'Je ne te promets rien, mais cette certification débloque précisément les postes visés.'),
          extra: ['toujours'],
          explain: b('Honest C1 restraint (« Je ne te promets rien, mais… ») outperforms exaggerated guarantees in double-rater Section B.', 'La modestie crédible (« Je ne te promets rien, mais… ») obtient de meilleurs scores C1 que les promesses exagérées.'),
        },
      ),
      pairs(
        P.match,
        [
          ['C’est garanti à cent pour cent', 'Je ne te promets rien, mais cette certification ouvre des portes'],
          ['C’est quel prix par mois ?', 'Quel est le plafond remboursé et existe-t-il des conditions de revenu ?'],
          ['Vous devez accepter maintenant', 'On regarde ton admissibilité ensemble ce soir sans aucune pression ?'],
          ['Où se trouve la boutique ?', 'Faut-il obtenir un accord préalable avant de passer commande ?'],
        ],
        true,
      ),
      say(
        'J’entends bien que la charge horaire te fasse hésiter, mais en lissant le travail en ligne, le bénéfice dépasse vite l’effort.',
        b('I completely understand that the workload makes you hesitate, yet by spreading the work online, the benefit quickly outweighs the effort.', 'J’entends bien que la charge horaire te fasse hésiter, mais en lissant le travail en ligne, le bénéfice dépasse vite l’effort.'),
        { tip: b('Deliver « te fasse hésiter » smoothly and pause slightly on the comma before « mais ».', 'Enchaînez naturellement le subjonctif « te fasse hésiter » avec une respiration légère à la virgule.') },
      ),
    ],
    [
      b('In EO Section A at C1, go beyond price/hours to probe pre-approval timing, caps, exceptions, and liability clauses.', 'En EO Section A C1, dépassez prix et horaires pour interroger accord préalable, plafonds, exceptions et clauses de rupture.'),
      b('In EO Section B, double-raters penalize repeated arguments and fake promises (« c’est garanti ») : be honest, adaptive, and creative.', 'En EO Section B, évitez répétitions et promesses excessives : soyez honnête, nuancé et inventif face au double refus.'),
      b('Always transition smoothly from formal vous (Section A) to warm natural tu (Section B).', 'Passez sans hésiter du vouvoiement formel (Section A) au tutoiement chaleureux (Section B).'),
    ],
    [
      ['un accord préalable', b('prior written approval before committing funds', 'autorisation officielle obtenue avant d’engager une dépense')],
      ['une restitution', b('repayment / clawback of funds', 'remboursement forcé d’une somme déjà versée')],
      ['dans quelle mesure', b('to what extent / how far', 'interroge précisément sur l’ampleur ou les limites d’un fait')],
      ['l’exercice fiscal', b('the fiscal / budget year', 'année budgétaire et comptable d’une administration ou entreprise')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-tr-08-l4-ee-dual-task-precision', 'tef26-tr-08-l4-atelier-ecrit-double-precision'],
    b('EE Workshop: Sec A & Sec B Dual-Task C1 Mastery', 'Atelier EE : maîtrise double Section A et Section B (C1)'),
    b('Execute both TEF Canada writing sections inside 60 minutes: a sharp 85-130 word news continuation and a template-free 205-260 word opinion letter.', 'Réussir les deux sections d’Expression écrite en 60 minutes : fait divers vif de 85 à 130 mots et lettre argumentée C1 de 205 à 260 mots sans moules.'),
    [
      b('Deliver Section A in 20 minutes (85-130 words) with exact past backshifts, quote punctuation, and vivid press focus', 'Boucler la Section A en 20 minutes (85-130 mots) avec concordance exacte, citation ponctuée et chute nette'),
      b('Structure Section B in 40 minutes (205-260 words) using organic thematic links and Judo refutation', 'Structurer la Section B en 40 minutes (205-260 mots) par reprises thématiques et retournement argumentatif'),
      b('Audit irregular C1 verbs (acquérir) and eliminate mechanical connectors before time expires', 'Vérifier les verbes irréguliers (acquérir) et bannir les connecteurs mécaniques avant la fin du chrono'),
    ],
    13,
    [
      tip(
        b('The 20 + 35 + 5 Split for NCLC 8-9 Writing', 'Répartition 20 + 35 + 5 pour viser le NCLC 8-9 à l’écrit'),
        b(
          'Too many C1 speakers stay stuck at **NCLC 7** in Writing because they rush Section B in 22 minutes or lean on *Tout d’abord / Ensuite / Enfin*. Spend **20 minutes max on Section A** (targeting **95-115 words**), **35 minutes on Section B** (targeting **215-245 words** with zero mechanical list markers), and **5 minutes** auditing agreements, subjunctives, and the on-screen word counter.',
          'Trop de candidats oraux C1 plafonnent au **NCLC 7** à l’écrit faute de temps sur la Section B ou à cause des moules *Tout d’abord / Ensuite / Enfin*. Consacrez **20 min maximum à la Section A** (**95-115 mots**), **35 min à la Section B** (**215-245 mots** sans connecteurs scolaires) et **5 min** à la relecture des accords et du compteur.',
        ),
      ),
      doc(
        DOC_LEAD_SHERBROOKE_VELO,
        b('Which reporting sentence continues this Sherbrooke cinema story with flawless past backshifts and journalistic compression?', 'Quelle phrase poursuit ce fait divers à Sherbrooke avec une concordance des temps et un rythme journalistique irréprochables ?'),
        [
          b('La gérante avait expliqué au micro que le réseau du quartier ne serait rétabli qu’après minuit et qu’aucun remboursement ne serait nécessaire si le film reprenait.', 'La gérante avait expliqué au micro que le réseau du quartier ne serait rétabli qu’après minuit et qu’aucun remboursement ne serait nécessaire si le film reprenait.'),
          b('La gérante a dit que « le courant revient après minuit donc nous ne remboursons personne si vous pédalez ».', 'La gérante a dit que « le courant revient après minuit donc nous ne remboursons personne si vous pédalez ».'),
          b('Pendant que tout le monde pleurait dans le noir, six cyclistes sont sortis chercher des piles au magasin.', 'Pendant que tout le monde pleurait dans le noir, six cyclistes sont sortis chercher des piles au magasin.'),
          b('Cette belle aventure démontre que le sport collectif reste toujours indispensable dans nos cinémas.', 'Cette belle aventure démontre que le sport collectif reste toujours indispensable dans nos cinémas.'),
        ],
        {
          timer: 35,
          explain: b('Prior explanation (plus-que-parfait « avait expliqué »), future-in-past (« serait rétabli », « serait nécessaire »), and realistic hypothetical (« si le film reprenait »).', 'Concordance irréprochable : antériorité (« avait expliqué »), conditionnel temporel (« serait rétabli ») et hypothèse au passé (« reprenait »).'),
        },
      ),
      write(
        b('EE Section A Timed Task: Sherbrooke Pedal-Powered Cinema (85-130 words)', 'EE Section A : Le cinéma à pédales de Sherbrooke (85-130 mots)'),
        b('Continue the Sherbrooke cinema lead in 85-130 words (20-min pace): after a downtown power outage interrupts a documentary festival, theater management asks audience cyclists to power the projector on generator bikes. Include one indirect backshifted line, one punctuated direct quote, and a crisp closing.', 'Poursuivez ce fait divers en 85 à 130 mots (rythme 20 min) : à Sherbrooke, une panne coupe un festival documentaire ; des spectateurs alimentent le projecteur sur des vélos-générateurs. Intégrez un discours rapporté concordant, une citation directe brève et une chute concrète.'),
        85,
        130,
        [
          b('Preserves Sherbrooke, independent cinema, documentary festival, and generator bikes', 'Fidèle à Sherbrooke, au cinéma indépendant, au festival et aux vélos-générateurs'),
          b('Flawless past indirect speech + 1 punctuated direct quote', 'Discours rapporté au passé concordant + 1 citation directe correctement ponctuée'),
          b('85-130 word range and zero moralizing platitudes at the end', 'Entre 85 et 130 mots sans fin moralisatrice banale'),
        ],
        'En moins de dix minutes, six spectateurs volontaires ont pris place devant les rangées pour pédaler à tour de rôle sous les encouragements de la salle. La gérante avait expliqué au micro que le réseau du quartier ne serait rétabli qu’après minuit et qu’aucun remboursement ne serait nécessaire si le film reprenait. Soutenue par ce relais sportif improvisé, la projection s’est poursuivie sans interruption jusqu’au générique final. « Pédaler ensemble pour sauver notre film favori restera mémorable », a lancé une étudiante essoufflée. Pour remercier ces athlètes d’un soir, l’établissement leur a offert un abonnement illimité valable toute l’année suivante.',
        {
          phrases: ['à tour de rôle', 'avait expliqué au micro que', 'ne serait rétabli qu’après', 'a lancé une étudiante'],
          modelNote: b('98 words: crisp action pacing, accurate past conditional backshift, lively witness quote, and concrete closing reward.', '98 mots : action rapide, concordance exacte, citation vivante et chute concrète sur l’abonnement offert.'),
        },
      ),
      doc(
        DOC_SUJET_THERMIQUE_2028,
        b('Which argument progression best earns NCLC 8-9 on banning fuel vehicles in all city centers by 2028?', 'Quelle progression obtient le plus sûrement le palier NCLC 8-9 sur l’interdiction des véhicules thermiques en centre-ville dès 2028 ?'),
        [
          b('1. Concede air-quality urgency, then show transit gaps in mid-sized towns make an immediate blanket ban unrealistic; 2. Highlight social equity cost for shift workers and tradespeople; 3. Propose park-and-ride shuttles and targeted fleet grants first.', '1. Saluer l’urgence sanitaire, puis montrer l’insuffisance des réseaux en ville moyenne ; 2. Pointer l’injustice envers artisans et horaires décalés ; 3. Proposer parcs relais, navettes et aides ciblées préalables.'),
          b('1. Cars are terrible everywhere; 2. Buses are always fast; 3. Ban every car in every village tomorrow.', '1. Les voitures polluent partout ; 2. Les bus sont toujours rapides ; 3. Interdisons toute voiture dès demain.'),
          b('1. Tout d’abord pollution exists; 2. Ensuite electric cars are expensive; 3. En conclusion mayors should think carefully.', '1. Tout d’abord la pollution existe ; 2. Ensuite l’électrique coûte cher ; 3. En conclusion il faut réfléchir.'),
          b('1. Climate change is exaggerated; 2. Fuel cars should enter pedestrian squares freely; 3. Public transit wastes taxes.', '1. Le climat n’est pas urgent ; 2. Les voitures doivent circuler sur les places piétonnes ; 3. Les transports gaspillent l’impôt.'),
        ],
        {
          timer: 40,
          explain: b('Shows C1 balance: affirms ecological goal while dismantling a uniform 2028 cutoff via transit infrastructure and social equity arguments.', 'Équilibre C1 exemplaire : valide l’urgence écologique tout en montrant les limites d’une échéance uniforme sans infrastructures préalables.'),
        },
      ),
      sort(
        b('Audit these Section B transitions: Organic C1 Cohesion vs Mechanical B2 Signpost.', 'Triez ces transitions pour la Section B : Cohésion organique C1 ou Marqueur mécanique B2.'),
        [b('Organic C1 cohesion', 'Cohésion organique C1'), b('Mechanical B2 signpost', 'Marqueur mécanique B2')],
        [
          ['À cet obstacle géographique s’ajoute une injustice budgétaire souvent sous-estimée.', 0],
          ['Ensuite, pour mon deuxième argument, je vais aborder l’aspect financier.', 1],
          ['C’est précisément parce que cette transition s’impose qu’elle exige des relais crédibles.', 0],
          ['Tout d’abord, chacun sait que la qualité de l’air reste importante en ville.', 1],
          ['Dès lors, plutôt que de décréter un interdit brutal, bâtissons des alternatives fiables.', 0],
          ['En conclusion finale, j’espère que les municipalités liront ma lettre attentivement.', 1],
        ],
      ),
      gap(
        P.completeText,
        'À cet obstacle géographique ___ une injustice budgétaire majeure : faute de moyens pour ___ un véhicule électrique, les artisans installés en périphérie ___ de plein fouet une interdiction rigide.',
        [['s’ajoute'], ['acquérir'], ['subiraient']],
        {
          choices: [
            ['s’ajoute', 's’oppose', 'se résume'],
            ['acquérir', 'prohiber', 'confisquer'],
            ['subiraient', 'subissent', 'ont subi'],
          ],
          explain: b('« À cet obstacle… s’ajoute », formal verb « acquérir un véhicule », and hypothetical conditional « subiraient de plein fouet ».', 'Reprise nominale « s’ajoute », verbe soutenu « acquérir » et conditionnel d’hypothèse « subiraient de plein fouet ».'),
        },
      ),
      ord(
        P.order,
        'Ériger cette échéance rigide en règle uniforme risque d’accentuer des fractures territoriales.',
        {
          tr: b('Setting up this rigid deadline as a uniform rule risks widening territorial divides.', 'Ériger cette échéance rigide en règle uniforme risque d’accentuer des fractures territoriales.'),
          extra: ['toujours'],
          explain: b('Infinitive subject « Ériger X en Y » + « risque d’accentuer des fractures territoriales ».', 'Sujet infinitif dense « Ériger… en règle uniforme » suivi de la conséquence.'),
        },
      ),
      write(
        b('EE Section B Timed Task: City Centers & Thermal Vehicles (205-260 words)', 'EE Section B : Centres-villes et véhicules thermiques (205-260 mots)'),
        b('Write a complete 205-260 word NCLC 8-9 reader letter reacting to the debate prompt above (« Les municipalités devraient interdire la circulation des véhicules thermiques dans tous les centres-villes dès 2028 »). Ban Tout d’abord / Ensuite / Enfin / En conclusion; weave paragraphs via thematic reprises and a constructive infrastructure alternative.', 'Rédigez une lettre C1 complète (205-260 mots) sur l’interdiction des véhicules thermiques dans tous les centres-villes dès 2028. Bannissez Tout d’abord, Ensuite, Enfin et En conclusion ; enchaînez par reprises thématiques et proposition d’infrastructures.'),
        205,
        260,
        [
          b('Zero mechanical templates (no Tout d’abord / Ensuite / Enfin / En conclusion)', 'Zéro connecteur mécanique (ni Tout d’abord, ni Ensuite, ni Enfin, ni En conclusion)'),
          b('Fair concession on urban health + Judo turn on transit/equity preconditions', 'Concession loyale sur la santé + retournement sur les réseaux et l’équité sociale'),
          b('Concrete realistic alternatives (park-and-ride, shuttles, targeted fleet subsidies)', 'Alternatives concrètes (parcs relais, navettes, aides aux professionnels)'),
          b('205-260 words and polished formal letter salutation/closing', 'Entre 205 et 260 mots avec formule d’appel et salutation soignées'),
        ],
        'Madame, Monsieur,\n\nL’ambition d’interdire les véhicules thermiques dans tous les centres-villes dès 2028 répond à une urgence climatique et sanitaire que nul ne conteste. Pourtant, ériger cette échéance rigide en règle uniforme risque d’accentuer des fractures territoriales et sociales que les réseaux collectifs actuels peinent encore à résorber.\n\nLes défenseurs d’un bannissement rapide rappellent à juste titre le poids des émissions routières sur la santé respiratoire des riverains. C’est précisément parce que cette transition s’impose qu’elle exige des solutions de remplacement crédibles avant toute sanction brutale : dans de nombreuses agglomérations moyennes, les liaisons ferroviaires ou d’autobus demeurent encore nettement insuffisantes aux heures décalées.\n\nÀ cet obstacle géographique s’ajoute une injustice budgétaire souvent sous-estimée. Faute de moyens pour acquérir un véhicule électrique coûteux, les travailleurs aux horaires atypiques, les artisans et les foyers modestes installés en périphérie subiraient de plein fouet une interdiction sans alternative fiable.\n\nLoin de renoncer à l’objectif écologique, les élus gagneraient donc à déployer d’abord des parcs relais gratuits, des navettes fréquentes et des aides ciblées au renouvellement des flottes professionnelles. Une approche progressive associant gratuité des transports et incitations réalistes obtiendrait une adhésion durable sans pénaliser les plus vulnérables.\n\nDès lors, plutôt que de décréter un interdit brutal, bâtissons d’abord les infrastructures capables de rendre le choix écologique accessible à chacun.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nLaurent Mercier',
        {
          phrases: [
            'que nul ne conteste',
            'C’est précisément parce que',
            'À cet obstacle géographique s’ajoute',
            'Loin de renoncer à l’objectif',
            'Dès lors, plutôt que de décréter',
            'Veuillez agréer, Madame, Monsieur,',
          ],
          modelNote: b('Zero mechanical signposts; uses clean thematic linking, fair ecological concession, concrete social-equity reasoning, and an actionable infrastructure alternative.', 'Zéro connecteur mécanique ; enchaînements conceptuels fluides, concession écologique loyale, analyse sociale juste et proposition d’infrastructures.'),
        },
      ),
      conj(
        'acquérir',
        b('Present tense (acquiring equipment, electric vehicles, or skills)', 'Présent (acquérir un bien ou une compétence)'),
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
          explain: b('Remember: no c before q, and stem shifts between acquier- (sg & 3pl) and acquér- (nous/vous).', 'Pas de c devant q ; alternance acquier- (singulier et 3e pl.) / acquér- (nous/vous).'),
        },
      ),
      dict(
        'Loin de renoncer à la transition, bâtissons d’abord des réseaux collectifs accessibles à tous.',
        {
          voice: 'f',
          hint: b('Watch circumflex on « bâtissons » and plural agreement « accessibles ».', 'Attention à l’accent circonflexe de « bâtissons » et au pluriel « accessibles ».'),
        },
      ),
    ],
    [
      b('Cap Section A strictly at 20 minutes (95-115 words) so Section B receives a full 35 minutes plus 5-minute edit.', 'Limitez la Section A à 20 minutes (95-115 mots) pour préserver 35 minutes de rédaction en B plus 5 minutes de relecture.'),
      b('Replace list signposts in Section B with « À cet obstacle s’ajoute », « Loin de… », and « Dès lors… ».', 'Remplacez les connecteurs scolaires par « À cet obstacle s’ajoute », « Loin de… » et « Dès lors… ».'),
      b('Use the final 5 minutes to inspect backshifts, subjunctives, and accent spelling across both texts.', 'Consacrez les 5 dernières minutes à vérifier concordance des temps, subjonctifs et accents sur les deux textes.'),
    ],
    [
      ['subir de plein fouet', b('to bear the full brunt of', 'être frappé directement et violemment par une mesure')],
      ['un parc relais', b('a park-and-ride transit lot', 'stationnement en périphérie connecté aux transports collectifs')],
      ['des heures décalées', b('off-peak / irregular shift hours', 'horaires matinaux, nocturnes ou hors pointe')],
      ['ériger en règle', b('to turn into a rigid rule', 'imposer comme principe général absolu')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-tr-08-l5-graded-nclc-8-9-sim', 'tef26-tr-08-l5-devoir-note-nclc-8-9'],
    b('Graded TEF Assignment: Complete NCLC 8-9 4-Skill Sim', 'Devoir noté type TEF : simulation intégrale NCLC 8-9'),
    b('Complete a full graded 4-skill NCLC 8-9 precision test across timed C1 Reading, single-play Listening, Speaking, and a capstone Section B letter.', 'Passer le devoir noté complet NCLC 8-9 dans les quatre compétences : lecture C1, écoute unique, expression orale et lettre finale.'),
    [
      b('Maintain C1 precision under strict countdowns across CE, single-play CO, and double-rater EO choices', 'Tenir la précision C1 sous chrono en CE, CO en écoute unique et choix d’expression orale'),
      b('Distinguish hedged criticism, condition overrides, and scope limits without falling for B2 traps', 'Déjouer critiques feutrées, rectifications et pièges de portée sans retomber dans les réflexes B2'),
      b('Produce a polished 205-260 word NCLC 8-9 reader letter on remote work and young graduates', 'Rédiger une lettre NCLC 8-9 de 205 à 260 mots sur le télétravail et les jeunes diplômés'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: TEF Canada NCLC 8-9 Precision Sim', 'Devoir noté type TEF : Simulation précision NCLC 8-9'),
        b(
          '**Exam Protocol**: Execute every timed CE, CO, EO, and grammar checkpoint with **zero blanks** (**zero negative penalty on TEF 2026**), then compose your **205-260 word NCLC 8-9 letter** on remote work and graduate onboarding before speaking your closing defense.',
          '**Protocole d’examen** : complétez tous les contrôles chronométrés (CE, CO, EO, grammaire) sans laisser aucun vide (**zéro pénalité au TEF 2026**), puis rédigez votre **lettre NCLC 8-9 de 205 à 260 mots** sur le télétravail des jeunes diplômés et formulez votre synthèse orale.',
        ),
      ),
      doc(
        DOC_EXAM_SEMAINE_4_JOURS,
        b('What nuanced limit to the four-day workweek does this labor column highlight?', 'Quelle limite nuancée à la semaine de quatre jours cette tribune met-elle en avant ?'),
        [
          b('While digital-service trials show satisfaction gains, compressing hours can raise mental fatigue and continuous-presence sectors struggle to fund relief staff.', 'Si les essais montrent une satisfaction dans le numérique, comprimer les journées accroît la fatigue cognitive et les secteurs continus peinent à financer les remplacements.'),
          b('The four-day workweek has consistently failed even in digital office trials.', 'La semaine de quatre jours a échoué même dans les services numériques.'),
          b('Hospital and retail managers favor lowering employee wages immediately to fund four-day schedules.', 'Les hôpitaux souhaitent réduire les salaires pour financer la semaine de quatre jours.'),
          b('Compressing thirty-five hours into four days eliminates all mental fatigue for office workers.', 'Comprimer trente-cinq heures en quatre jours supprime toute fatigue cognitive au bureau.'),
        ],
        {
          timer: 50,
          explain: b('Notice exact C1 balance: concedes trial gains (« gains… indéniables ») before raising cognitive strain and staffing costs in continuous-care sectors.', 'Nuance exacte : succès reconnu dans certains essais numériques, mais surcharge cognitive possible et coût des effectifs relais.'),
        },
      ),
      hear(
        'À entendre certains promoteurs du tout-à-distance, supprimer les bureaux suffirait à souder les équipes par magie numérique. Dans les faits, si les salariés expérimentés y gagnent en concentration, disons que l’intégration spontanée des nouveaux recrutés demeure encore passablement perfectible.',
        b('What is the speaker’s position on full-time remote work?', 'Quelle est la position de l’intervenant sur le tout-télétravail ?'),
        [
          b('Although seasoned staff gain focus, integrating newly hired workers smoothly remains notably weak.', 'Si les salariés aguerris y gagnent en concentration, l’intégration des nouvelles recrues reste nettement insuffisante.'),
          b('Full remote work miraculously strengthens team cohesion for both seniors and juniors.', 'Le tout-à-distance renforce miraculeusement la cohésion pour les anciens comme pour les débutants.'),
          b('Experienced employees lose all concentration when working outside an office.', 'Les salariés expérimentés perdent toute capacité de concentration hors du bureau.'),
          b('Companies should demolish all physical offices immediately because digital tools suffice.', 'Les entreprises doivent fermer tous leurs locaux car le numérique suffit amplement.'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('Sarcastic opening (« par magie numérique ») + litote closing (« demeure encore passablement perfectible » = notably flawed for newcomers).', 'Ironie initiale (« par magie numérique ») et litote finale (« passablement perfectible » = nettement insuffisante pour les recrues).'),
        },
      ),
      hear(
        'Bonjour Madame, ici le bureau des bourses de Québec. Votre subvention salariale est présélectionnée pour trente semaines. Attendez, l’annexe deux ramène finalement ce contrat à vingt-six semaines renouvelables, et le justificatif signé par l’employeur doit parvenir avant le dix-huit du mois.',
        b('After checking Annex 2, what are the final confirmed duration and employer-document deadline?', 'Après vérification de l’annexe deux, quels sont la durée confirmée et le délai final pour le justificatif ?'),
        [
          b('26 renewable weeks, with the employer-signed hiring proof due before the 18th of the month', 'Vingt-six semaines renouvelables, avec justificatif signé par l’employeur avant le 18 du mois'),
          b('30 fixed non-renewable weeks, with no document needed until next month', 'Trente semaines fixes non renouvelables, sans document avant le mois prochain'),
          b('26 weeks automatically confirmed even if the employer signs after the 18th', 'Vingt-six semaines confirmées même si l’employeur signe après le dix-huit'),
          b('20 weeks only, because Annex 2 cancels all wage subsidies this month', 'Vingt semaines seulement car l’annexe deux supprime l’aide ce mois-ci'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('« Attendez, je vérifie l’annexe deux » overwrites 30 weeks with « vingt-six semaines renouvelables » + hard cutoff « avant le dix-huit du mois ».', 'La vérification de l’annexe corrige trente semaines en vingt-six renouvelables avec date butoir au dix-huit.'),
        },
      ),
      mc(
        P.best,
        [
          b('Dans quelle mesure l’employeur est-il tenu d’assurer un tutorat présentiel minimal, et quelles conséquences entraîne une rupture anticipée de contrat ?', 'Dans quelle mesure l’employeur est-il tenu d’assurer un tutorat présentiel minimal, et quelles conséquences entraîne une rupture anticipée de contrat ?'),
          b('Est-ce que l’employeur donne des ordinateurs portables et combien de semaines dure le programme ?', 'Est-ce que l’employeur donne des ordinateurs portables et combien de semaines dure le programme ?'),
          b('Est-ce que tu sais si le bureau se trouve proche d’un arrêt de métro à Québec ?', 'Est-ce que tu sais si le bureau se trouve proche d’un arrêt de métro à Québec ?'),
          b('Pourriez-vous me dire combien d’employés travaillent dans l’ensemble de la province ?', 'Pourriez-vous me dire combien d’employés travaillent dans l’ensemble de la province ?'),
        ],
        {
          fr: 'En EO Section A C1, quelle question interroge les obligations légales et risques de rupture plutôt que la logistique de surface ?',
          timer: 40,
          explain: b('Probes employer supervision obligation + early-termination consequences using formal C1 phrasing.', 'Interroge les obligations d’encadrement et les effets d’une rupture anticipée avec précision C1.'),
        },
      ),
      mc(
        P.best,
        [
          b('J’entends bien que la première semaine d’atelier te semble dense ; ceci dit, deux jours suffisent pour bâtir un réseau solide sans sacrifier tes soirées.', 'J’entends bien que la première semaine d’atelier te semble dense ; ceci dit, deux jours suffisent pour bâtir un réseau solide sans sacrifier tes soirées.'),
          b('Si tu refuses de venir à cet atelier, tu vas sûrement rester isolé dans ton métier toute l’année.', 'Si tu refuses de venir à cet atelier, tu vas sûrement rester isolé dans ton métier toute l’année.'),
          b('Je suis sûr à cent pour cent que tu signeras un contrat de direction dès la fin de cette réunion.', 'Je suis sûr à cent pour cent que tu signeras un contrat de direction dès la fin de cette réunion.'),
          b('Madame, vous devriez écouter mes conseils plutôt que de rester chez vous ce mardi.', 'Madame, vous devriez écouter mes conseils plutôt que de rester chez vous ce mardi.'),
        ],
        {
          fr: 'En EO Section B C1, quelle réplique recadre la réticence d’un ami avec tact, nuance et tutoiement naturel ?',
          timer: 40,
          explain: b('Warm subjunctive concession + realistic 2-day scope + balanced tone (no scare tactics, no fake guarantees).', 'Concession au subjonctif suivie d’une solution réaliste sans menace ni promesse exagérée.'),
        },
      ),
      gap(
        P.completeText,
        '___ le travail hybride offre une réelle souplesse, il ___ toutefois d’instaurer un parrainage attentif afin que chaque recrue ___ rapidement les codes du service.',
        [['Bien que'], ['convient'], ['assimile']],
        {
          choices: [
            ['Bien que', 'Parce que', 'Malgré'],
            ['convient', 'subit', 'doute'],
            ['assimile', 'assimilait', 'assimilera'],
          ],
          explain: b('« Bien que » (+ subj. « offre »), impersonal « il convient de » (it is proper to), and « afin que + subjunctive » (« assimile »).', '« Bien que » (subjonctif), « il convient de » et « afin que » + subjonctif (« assimile »).'),
        },
      ),
      ord(
        P.order,
        'Loin de condamner le télétravail, réinventons nos pratiques d’accueil professionnel.',
        {
          tr: b('Far from condemning remote work, let us reinvent our professional onboarding practices.', 'Loin de condamner le télétravail, réinventons nos pratiques d’accueil professionnel.'),
          extra: ['toujours'],
          explain: b('C1 participial opener « Loin de condamner le télétravail » + constructive plural imperative.', 'Ouverture élégante « Loin de… » suivie d’une proposition constructive à l’impératif.'),
        },
      ),
      conj(
        'résoudre',
        b('Present tense (resolving integration or transit challenges: watch d drop in singular!)', 'Présent (résoudre un problème : chute du d au singulier)'),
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
          explain: b('Singular drops d (je résous, il résout); plural restores -lv- (nous résolvons, ils résolvent).', 'Singulier sans d (je résous, il résout) et pluriel avec -lv- (nous résolvons, ils résolvent).'),
        },
      ),
      dict(
        'Le véritable enjeu ne réside pas dans le lieu du bureau mais dans la qualité du tutorat.',
        {
          voice: 'f2',
          hint: b('Watch « véritable enjeu », « réside », and circumflex on « tutorat »? No circumflex on tutorat!', 'Attention à « véritable enjeu », « réside » et à l’orthographe exacte de « tutorat ».'),
        },
      ),
      write(
        b('Capstone NCLC 8-9 Letter: Remote Work & New Graduates (205-260 words)', 'Devoir noté : Lettre NCLC 8-9 sur télétravail et jeunes diplômés (205-260 mots)'),
        b('Write a complete 205-260 word NCLC 8-9 reader letter reacting to: « Le télétravail généralisé nuit gravement à l’intégration professionnelle des jeunes diplômés. » Reframe the issue beyond presence vs absence, avoid Tout d’abord / Ensuite / Enfin / En conclusion, include one Judo reversal on poor on-site mentoring, and conclude with a balanced hybrid model.', 'Rédigez une lettre NCLC 8-9 de 205 à 260 mots en réaction au sujet : « Le télétravail généralisé nuit gravement à l’intégration professionnelle des jeunes diplômés. » Recadrez le débat sans connecteurs mécaniques, montrez les carences managériales même en présentiel et proposez un modèle hybride structuré.'),
        205,
        260,
        [
          b('Reframes debate around management quality rather than simple physical presence', 'Recadre le débat autour de la qualité d’encadrement plutôt que de la seule présence physique'),
          b('Zero mechanical templates across all five paragraphs', 'Zéro moule mécanique sur l’ensemble des cinq paragraphes'),
          b('Nuanced concession + Judo reversal + concrete hybrid-onboarding solution', 'Concession loyale, retournement managérial et solution hybride concrète'),
          b('205-260 word count & formal correspondence etiquette', 'Entre 205 et 260 mots et politesse épistolaire impeccable'),
        ],
        'Madame, Monsieur,\n\nSoutenir que le travail à distance nuit par nature aux jeunes diplômés simplifie à l’excès une transformation profonde de nos organisations. S’il comporte un réel risque d’isolement en début de carrière, le véritable enjeu réside moins dans la présence continue au bureau que dans la qualité de l’encadrement mis en place.\n\nLes critiques soulignent avec raison que l’apprentissage informel des savoir-faire naît souvent d’échanges spontanés au quotidien autour d’un dossier partagé. Privé de ces repères concrets, un nouvel arrivant peine parfois à décoder la culture interne de son service ou à solliciter rapidement un collègue expérimenté.\n\nÀ cette difficulté d’intégration s’ajoute toutefois une observation essentielle : nombre de bureaux dits présentiels laissent déjà les recrues seules face à leur écran lorsque les responsables négligent le tutorat. L’éloignement géographique ne fait souvent que révéler une carence managériale préexistante.\n\nÀ l’inverse, un modèle hybride rigoureusement structuré concilie autonomie et accompagnement humain. Fixer deux jours communs de présence hebdomadaire, instaurer un parrainage attentif dès l’arrivée et organiser des bilans individuels réguliers offrent aux jeunes débutants un cadre stimulant sans imposer de trajets quotidiens épuisants.\n\nDès lors, plutôt que de condamner le travail à distance, exigeons des employeurs qu’ils réinventent leurs pratiques d’accueil afin de former durablement les nouvelles générations.\n\nVeuillez agréer, Madame, Monsieur, l’expression de mes salutations distinguées.\n\nNadia Benali',
        {
          phrases: [
            'le véritable enjeu réside moins dans',
            'À cette difficulté d’intégration s’ajoute',
            'À l’inverse, un modèle hybride',
            'Dès lors, plutôt que de condamner',
            'Veuillez agréer, Madame, Monsieur,',
          ],
          modelNote: b('Clear C1/NCLC 8-9 model: reframes the premise immediately, reverses the on-site myth cleanly, proposes concrete 2-day hybrid anchoring + mentoring, and avoids all canned transitions.', 'Modèle NCLC 8-9 net : recadrage d’emblée, critique lucide du présentiel sans tutorat, modèle hybride concret à deux jours communs et zéro moule scolaire.'),
        },
      ),
      say(
        'Le travail hybride réussit pleinement lorsqu’il associe deux jours communs au bureau à un parrainage attentif des recrues.',
        b('Hybrid work succeeds fully when it combines two shared office days with attentive mentoring for new hires.', 'Le travail hybride réussit pleinement lorsqu’il associe deux jours communs au bureau à un parrainage attentif des recrues.'),
        { tip: b('Deliver the synthesis confidently with clean linking across « lorsqu’il associe… à un parrainage… ».', 'Terminez d’une voix posée et convaincante sur « à un parrainage attentif des recrues ». ') },
      ),
    ],
    [
      b('Push all 4 skills past B2 ceilings simultaneously: scope precision (CE), litote (CO), thematic links (EE), and layered persistence (EO).', 'Dépassez les plafonds B2 dans les quatre compétences en même temps : portée (CE), litote (CO), reprises (EE) et relances (EO).'),
      b('Never surrender Section B writing marks to memorized lists: reframe the premise and propose specific realistic policy.', 'En Section B écrite, recadrez la prémisse dès l’introduction au lieu d’empiler des connecteurs scolaires.'),
      b('Carry zero-blank confidence across every single item until the timer reaches zero.', 'Maintenez le réflexe zéro question vide jusqu’à la dernière seconde de chaque épreuve.'),
    ],
    [
      ['une carence managériale', b('a management / supervision shortcoming', 'manque réel d’encadrement et de suivi humain')],
      ['un parrainage attentif', b('attentive workplace mentoring / buddying', 'accompagnement suivi d’un débutant par un pair expérimenté')],
      ['la fatigue cognitive', b('mental / cognitive fatigue', 'épuisement mental lié à une concentration prolongée')],
      ['des effectifs relais', b('relief / backup staffing', 'personnel supplémentaire assurant la continuité de service')],
    ],
  ),
];

export default lessons;
