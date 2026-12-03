import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At B2 level, the modernized TEF Listening test moves from practical logistics to radio chronicles and cultural, literary, and economic reviews. Critics rarely utter pure praise or total rejection: instead, they balance admiration with gentle reservations using markers like en demi-teinte, toutefois, and on regrettera. This course trains you to catch balanced verdicts, decode subtle idioms, and pick exact paraphrases under single-play timing.',
    'Au niveau B2, l’épreuve modernisée de compréhension orale du TEF passe des annonces pratiques aux chroniques radio culturelles, littéraires et économiques. Les chroniqueurs mélangent presque toujours compliments et réserves nuancées grâce à des charnières comme en demi-teinte, toutefois ou on regrettera. Ce cours vous entraîne à saisir ces jugements équilibrés et à choisir les bonnes paraphrases en écoute unique.',
  ),
  outcomes: [
    b('Identify balanced verdicts combining praise and reservation (en demi-teinte, toutefois, on regrettera)', 'Repérer les jugements équilibrés mêlant éloge et réserve (en demi-teinte, toutefois, on regrettera)'),
    b('Match journalistic idioms like faire mouche or laisser sur sa faim to accurate paraphrases', 'Associer des expressions journalistiques comme faire mouche ou laisser sur sa faim à leur paraphrase exacte'),
    b('Track dual-sided economic, urban, and publishing chronicles at natural radio speed', 'Suivre chroniques économiques, urbaines et éditoriales à débit radiophonique naturel'),
    b('Decode polite French euphemisms (convenu, réservé aux initiés, trop sage) hiding real critique', 'Décoder les euphémismes polis (convenu, réservé aux initiés, trop sage) qui voilent une critique'),
  ],
};

const C = 'tef26-co-10';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-10-l1-mixed-praise-structure', 'tef26-co-10-l1-eloges-nuances-demi-teinte'],
    b('Mixed praise & the "en demi-teinte" review arc', 'Éloges nuancés et chronique « en demi-teinte »'),
    b('Spot how radio critics balance sincere admiration with pointed flaws in films and exhibitions.', 'Repérer comment les chroniqueurs radio équilibrent admiration sincère et réserves précises sur un film ou une exposition.'),
    [
      b('Understand the 2026 TEF B2 cultural chronicle question style', 'Comprendre les questions de niveau B2 sur les chroniques culturelles du TEF 2026'),
      b('Track the three-step review arc: praise -> pivot (toutefois, on regrettera) -> mixed verdict', 'Suivre le schéma en trois temps : éloge -> charnière (toutefois, on regrettera) -> bilan en demi-teinte'),
      b('Avoid choosing extreme "100% positive" or "100% negative" MCQ distractors', 'Éviter les distracteurs extrêmes (« chef-d’œuvre total » ou « échec complet »)'),
    ],
    12,
    [
      exam(
        b('TEF B2 Listening: why balanced options win on radio chronicles', 'TEF CO B2 : pourquoi les jugements nuancés l’emportent'),
        b(
          'In TEF B2 Listening (single play, 40 MCQs / 40 min, zero penalty), radio reviews of films, books, and museum shows almost always contain **both merit and reservation**. Wrong distractors exaggerate into **"completely brilliant"** or **"a total failure"**. Listen for the pivot (**toutefois**, **cependant**, **on regrettera**, **en demi-teinte**) that defines the exact nuance.',
          'Au TEF CO B2 (écoute unique, 40 QCM en 40 min, zéro point négatif), les critiques de films, livres ou expositions comportent presque toujours **qualités et limites**. Les mauvais choix exagèrent (« réussite absolue » ou « fiasco total »). Guettez le pivot (**toutefois**, **cependant**, **on regrettera**, **en demi-teinte**).',
        ),
      ),
      card(
        b('The three-part French chronicle formula', 'L’architecture en trois temps de la chronique'),
        b(
          '1. **Opening praise**: *La mise en scène est remarquable…*, *L’exposition séduit d’emblée par…*\n2. **Nuance pivot**: **toutefois**, **cependant**, **force est de constater que**, **on regrettera**\n3. **Balanced verdict**: *un résultat **en demi-teinte***, *un bilan **mitigé*** (mixed / uneven, never wholly bad).',
          '1. **Ouverture élogieuse** : *La mise en scène est remarquable…*, *L’exposition séduit d’emblée par…*\n2. **Charnière de réserve** : **toutefois**, **cependant**, **force est de constater que**, **on regrettera**\n3. **Verdict mesuré** : *un résultat **en demi-teinte***, *un bilan **mitigé*** (partagé, ni blanc ni noir).',
        ),
        {
          ex: [
            ['Le jeu des comédiens impressionne ; toutefois, le scénario manque de rythme.', b('The acting impresses; however, the script lacks pace.', 'Éloge du jeu, réserve sur le scénario.')],
            ['Malgré une scénographie inventive, on regrettera des explications trop brèves.', b('Despite inventive staging, one regrets overly brief explanations.', 'Compliment visuel, critique mesurée des textes.')],
          ],
        },
      ),
      flash(
        b('Essential B2 radio chronicle vocabulary', 'Vocabulaire clé des chroniques B2'),
        [
          ['en demi-teinte', b('mixed / lukewarm (both good and weak)', 'résultat partagé, ni excellent ni mauvais')],
          ['toutefois', b('however / nevertheless', 'cependant, introduit une nuance')],
          ['on regrettera', b('one regrets / it is a pity that', 'formule polie de critique mesurée')],
          ['mitigé', b('mixed / divided', 'partagé entre positif et négatif')],
          ['force est de constater', b('one must acknowledge / clearly', 'il faut bien reconnaître que')],
          ['à saluer', b('worthy of praise / commendable', 'élément positif à remarquer')],
        ],
      ),
      hear(
        'Dans son dernier long-métrage, la réalisatrice signe une photographie somptueuse et une interprétation bouleversante. Toutefois, on regrettera un scénario parfois prévisible dans la dernière demi-heure, ce qui laisse une impression légèrement en demi-teinte.',
        b('What is the radio critic’s overall verdict on this film?', 'Quel est l’avis global du chroniqueur sur ce film ?'),
        [
          b('Visually striking and well acted, though weakened by a predictable ending', 'Visuellement superbe et bien joué, mais affaibli par une fin prévisible'),
          b('A flawless masterpiece with zero weaknesses from start to finish', 'Un chef-d’œuvre sans aucun défaut du début à la fin'),
          b('Poorly filmed and badly acted despite an original closing scene', 'Mal filmé et mal joué malgré une dernière demi-heure originale'),
          b('Too short to evaluate either the acting or the photography', 'Trop court pour juger les acteurs ou l’image'),
        ],
        {
          voice: 'f',
          explain: b('Praise goes to cinematography and acting; "Toutefois, on regrettera" points to a predictable final half-hour ("en demi-teinte").', 'Photographie et jeu sont salués ; « Toutefois, on regrettera » critique le scénario prévisible sur la fin.'),
        },
      ),
      hear(
        'L’exposition du Musée d’art contemporain séduit d’emblée par l’ampleur de ses installations lumineuses. Force est de constater, cependant, que les panneaux explicatifs manquent de clarté pour un public non spécialiste, rendant la visite un peu frustrante.',
        b('Which reservation does the critic express about the museum exhibition?', 'Quelle réserve le chroniqueur formule-t-il sur cette exposition ?'),
        [
          b('The explanatory panels are too unclear for non-specialist visitors', 'Les panneaux explicatifs manquent de clarté pour le grand public'),
          b('The lighting installations are too small and lack visual impact', 'Les installations lumineuses sont trop modestes'),
          b('Only art experts are physically permitted inside the museum', 'Seuls les spécialistes ont le droit d’entrer dans le musée'),
          b('The museum forgot to print any wall signs at all', 'Aucun panneau explicatif n’a été installé dans les salles'),
        ],
        {
          voice: 'm',
          explain: b('"Force est de constater, cependant" marks the flaw: wall texts lack clarity for non-specialists, while installations remain impressive.', 'Les installations séduisent, mais « force est de constater, cependant » pointe les panneaux peu accessibles aux non-spécialistes.'),
        },
      ),
      sort(
        b('Sort each radio phrase into Praise or Reservation / Mixed verdict.', 'Classez chaque expression : Éloge ou Réserve / Bilan nuancé.'),
        [b('Praise / Positive merit', 'Éloge / Point fort'), b('Reservation / Mixed verdict', 'Réserve / Bilan nuancé')],
        [
          ['une mise en scène magistrale', 0],
          ['on regrettera toutefois', 1],
          ['un jeu d’acteur bouleversant', 0],
          ['un résultat en demi-teinte', 1],
          ['une réussite à saluer', 0],
          ['un rythme parfois inégal', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['en demi-teinte', b('mixed, neither wholly great nor bad', 'nuancé, partagé entre qualités et défauts')],
          ['un bilan mitigé', b('a mixed assessment', 'résultat comportant du positif et des limites')],
          ['pêcher par', b('to fall short in / suffer from', 'avoir un défaut précis sur un point')],
          ['force est de constater', b('one has to admit that', 'il est évident de reconnaître que')],
          ['à saluer', b('worth praising', 'à mettre en valeur positivement')],
        ],
      ),
      gap(
        P.completeText,
        '___ , la bande sonore est remarquable ; ___ , l’intrigue manque de rythme, laissant une critique ___ .',
        [['Certes'], ['toutefois'], ['en demi-teinte']],
        {
          choices: [
            ['Certes', 'Jamais', 'Pendant'],
            ['toutefois', 'aussitôt', 'donc'],
            ['en demi-teinte', 'unanime', 'absolue'],
          ],
          explain: b('Admit merit first (Certes), pivot (toutefois), conclude with a balanced mixed tone (en demi-teinte).', 'Concession initiale (Certes), pivot (toutefois), bilan nuancé (en demi-teinte).'),
        },
      ),
      ord(
        P.order,
        'Toutefois, on regrettera un dernier acte légèrement trop prévisible.',
        {
          tr: b('However, one regrets a slightly too predictable final act.', 'Toutefois, on regrettera un dernier acte légèrement trop prévisible.'),
          extra: ['jamais'],
          explain: b('Formal radio critique formula: Toutefois, + on regrettera + noun phrase.', 'Formule classique de critique : Toutefois, + on regrettera + groupe nominal.'),
        },
      ),
      conj(
        'décevoir',
        b('Present tense (expressing disappointment in a review)', 'Présent (décevoir le public ou la critique)'),
        [
          ['je', 'déçois'],
          ['tu', 'déçois'],
          ['il / elle', 'déçoit'],
          ['nous', 'décevons'],
          ['vous', 'décevez'],
          ['ils / elles', 'déçoivent'],
        ],
        {
          given: [0, 3],
          explain: b('Cedilla ç before o (déçois, déçoit, déçoivent), regular v stem in nous décevons / vous décevez.', 'Cédille devant o (déçois, déçoit, déçoivent), radical avec v pour nous/vous.'),
        },
      ),
      say(
        'La mise en scène est brillante, toutefois on regrettera quelques longueurs au milieu du film.',
        b('The staging is brilliant; however, one regrets a few slow stretches mid-film.', 'La mise en scène brille, toutefois quelques longueurs freinent le milieu.'),
      ),
    ],
    [
      b('Radio chronicles typically pair initial praise with "toutefois", "cependant", or "on regrettera".', 'Les chroniques radio associent presque toujours éloge initial et nuance avec toutefois ou on regrettera.'),
      b('"En demi-teinte" and "mitigé" indicate mixed quality, never total failure.', '« En demi-teinte » et « mitigé » signalent un bilan partagé, jamais un rejet total.'),
      b('Eliminate extreme MCQ choices that ignore either the positive merit or the stated flaw.', 'Éliminez les options extrêmes qui oublient soit la qualité, soit la limite exprimée.'),
      b('Separate technical praise (image, décors, son) from structural reservations (scénario, clarté, rythme).', 'Distinguez l’éloge formel (image, décors) de la réserve de fond (scénario, clarté).'),
    ],
    [
      ['en demi-teinte', b('mixed / lukewarm', 'partagé entre réussite et réserve')],
      ['un long-métrage', b('a feature film', 'film de cinéma de durée normale')],
      ['la scénographie', b('exhibition or stage design', 'organisation visuelle d’une exposition ou pièce')],
      ['prévisible', b('predictable', 'dont on devine la suite facilement')],
      ['à saluer', b('deserving praise', 'qui mérite d’être félicité')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-10-l2-paraphrase-buzzword-trap', 'tef26-co-10-l2-paraphrase-et-pieges'],
    b('Paraphrase mastery & the buzzword trap', 'Maîtrise de la paraphrase et pièges lexicaux'),
    b('Decode vivid critical idioms and reject options that repeat isolated buzzwords out of context.', 'Décoder les expressions critiques et écarter les options répétant des mots isolés hors contexte.'),
    [
      b('Recognize critical idioms (faire mouche, s’essouffler, laisser sur sa faim)', 'Reconnaître des expressions idiomatiques de critique (faire mouche, s’essouffler, laisser sur sa faim)'),
      b('Match spoken evaluations to accurate conceptual paraphrases rather than exact word matches', 'Relier l’évaluation orale à sa paraphrase exacte plutôt qu’aux mêmes mots répétés'),
      b('Spot cost, pacing, and depth reservations in book and gastronomy chronicles', 'Repérer critiques de prix, rythme ou profondeur dans des chroniques littéraires et culinaires'),
    ],
    12,
    [
      trap(
        b('The "Echoed Buzzword" trap on TEF B2 chronicles', 'Le piège de l’écho lexical au TEF B2'),
        b(
          'If a reviewer says *« Le roman démarre fort, puis s’essouffle au troisième chapitre »*, a decoy option echoes the word **fort** (*« Un rythme fort du début à la fin »*)! Another twists **s’essouffler** into *« Illisible dès la première page »*. The right TEF answer always **paraphrases accurately**: *« L’intérêt faiblit après un bon début »*.',
          'Si un critique dit *« Le roman démarre fort, puis s’essouffle au troisième chapitre »*, un piège reprend le mot **fort** (*« Un rythme fort jusqu’à la fin »*), et un autre exagère *s’essouffler* (*« Illisible dès le début »*). La bonne réponse **paraphrase fidèlement** : *« L’élan retombe après un bon départ »*.',
        ),
      ),
      tip(
        b('Quick paraphrase guide for French reviews', 'Petit guide de paraphrase des critiques'),
        b(
          '• **faire mouche** = *toucher juste, convaincre pleinement*\n• **laisser sur sa faim** = *décevoir légèrement, manquer de conclusion*\n• **s’essouffler / tirer en longueur** = *perdre de l’énergie, paraître trop long*\n• **rester en surface** = *manquer d’analyse approfondie*\n• **sortir du lot** = *se démarquer positivement des œuvres habituelles*.',
          '• **faire mouche** = *frapper juste, convaincre*\n• **laisser sur sa faim** = *frustrer un peu, manquer d’aboutissement*\n• **s’essouffler / tirer en longueur** = *perdre du rythme, devenir trop long*\n• **rester en surface** = *ne pas approfondir le sujet*\n• **sortir du lot** = *être plus original que la moyenne*.',
        ),
      ),
      flash(
        b('Idiomatic review expressions', 'Expressions idiomatiques des critiques'),
        [
          ['faire mouche', b('to hit the mark / succeed', 'réussir avec précision et justesse')],
          ['laisser sur sa faim', b('to leave wanting more / slightly disappoint', 'ne pas satisfaire pleinement à la fin')],
          ['s’essouffler', b('to lose steam / run out of momentum', 'perdre de son énergie en route')],
          ['tirer en longueur', b('to drag on too long', 'sembler excessivement long')],
          ['rester en surface', b('to stay superficial', 'ne pas creuser le sujet en profondeur')],
          ['sortir du lot', b('to stand out from the crowd', 'se distinguer nettement des autres')],
        ],
      ),
      hear(
        'L’essai de Clara Delmas s’attaque à un sujet brûlant : la fatigue numérique au travail. Son constat initial fait mouche grâce à des témoignages vifs, mais le dernier chapitre reste malheureusement en surface et n’offre que des solutions attendues.',
        b('How does the critic evaluate Clara Delmas’s book?', 'Comment le chroniqueur juge-t-il l’essai de Clara Delmas ?'),
        [
          b('Effective diagnosis at first, though superficial and predictable in its conclusions', 'Constat pertinent au début, mais superficiel et attendu dans ses conclusions'),
          b('Completely unconvincing from the opening page to the last', 'Totalement peu convaincant de la première à la dernière page'),
          b('Full of groundbreaking solutions throughout the final chapter', 'Riche en solutions inédites tout au long du dernier chapitre'),
          b('Too technical to understand the worker testimonies', 'Trop technique pour comprendre les témoignages'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('"Fait mouche" praises the opening diagnosis; "reste en surface" + "solutions attendues" paraphrases superficial and predictable conclusions.', '« Fait mouche » salue le constat initial ; « reste en surface » et « attendues » critiquent les conclusions finales.'),
        },
      ),
      hear(
        'La nouvelle halle gourmande de Nantes sort vraiment du lot grâce à ses producteurs locaux passionnés et son accueil chaleureux. On aurait toutefois apprécié des portions plus généreuses ou des prix doux, car la note grimpe très vite pour une famille.',
        b('What reservation does the journalist have about the Nantes food hall?', 'Quelle réserve la journaliste émet-elle sur la halle gourmande de Nantes ?'),
        [
          b('Prices are high relative to portions, especially for families', 'Les tarifs sont élevés par rapport aux portions, surtout pour les familles'),
          b('Local food producers appear unfriendly to visitors', 'Les producteurs locaux manquent de chaleur à l’accueil'),
          b('The venue lacks variety compared with ordinary markets', 'Le lieu ressemble trop aux marchés ordinaires'),
          b('Families are not permitted inside the food hall', 'Les familles ne sont pas admises dans la halle'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('"Sort du lot" praises quality and warmth, while "note grimpe très vite" paraphrases high cost relative to portion size.', '« Sort du lot » salue qualité et accueil ; la réserve porte sur le coût rapide pour une famille (« la note grimpe très vite »).'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The show dazzles visually, yet feels emotionally incomplete at the end.', 'Le spectacle éblouit les yeux, mais déçoit un peu sur le plan émotionnel.'),
          b('Tickets were so expensive that the audience went home hungry.', 'Les billets coûtaient si cher que le public n’a rien mangé.'),
          b('The performers forgot their final scene on opening night.', 'Les comédiens ont oublié leur dernière scène le soir de la première.'),
          b('The visuals were dull, though the ending moved everyone to tears.', 'Les images étaient fades, mais la fin a ému tout le monde.'),
        ],
        {
          fr: 'Dans une chronique radio : « Ce spectacle visuel éblouit la rétine, mais laisse malgré tout le spectateur un peu sur sa faim côté émotion. » Quelle paraphrase correspond exactement ?',
          explain: b('"Laisser sur sa faim" figuratively means leaving the audience slightly unsatisfied or disappointed on that point.', '« Laisser sur sa faim » signifie ne pas combler entièrement l’attente sur le plan émotionnel.'),
        },
      ),
      sort(
        b('Sort each expression into Strong hit / Success or Falls short / Flaw.', 'Classez chaque tournure : Réussite marquée ou Limite / Défaut.'),
        [b('Strong hit / Success', 'Réussite marquée'), b('Falls short / Flaw', 'Limite / Défaut')],
        [
          ['faire mouche dès les premières lignes', 0],
          ['tirer en longueur au second acte', 1],
          ['sortir nettement du lot', 0],
          ['laisser le lecteur sur sa faim', 1],
          ['briller par sa finesse d’analyse', 0],
          ['rester malheureusement en surface', 1],
        ],
      ),
      gap(
        P.completeText,
        'La comédie ___ dès le premier acte, puis ___ vers la fin : les dialogues ___ , laissant pourtant le spectateur un peu sur sa ___ .',
        [['sort du lot'], ['s’essouffle'], ['tirent en longueur'], ['faim']],
        {
          choices: [
            ['sort du lot', 'reste en surface', 'déçoit'],
            ['s’essouffle', 'réussit', 'démarre'],
            ['tirent en longueur', 'font mouche', 'séduisent'],
            ['faim', 'suite', 'scène'],
          ],
          explain: b('Stands out (sort du lot), loses steam (s’essouffle), drag on (tirent en longueur), leaves wanting (sur sa faim).', 'Sort du lot au début, s’essouffle ensuite, tirent en longueur, laisse sur sa faim.'),
        },
      ),
      ord(
        P.order,
        'Malgré de belles images, ce documentaire reste malheureusement en surface.',
        {
          tr: b('Despite beautiful images, this documentary unfortunately stays superficial.', 'Malgré de belles images, ce documentaire reste malheureusement en surface.'),
          extra: ['aucun'],
          explain: b('Concessive opener (Malgré de belles images) + subject + verb + adverb + idiom (en surface).', 'Ouverture concessive (Malgré…) suivie du constat principal.'),
        },
      ),
      pairs(
        P.match,
        [
          ['rester en surface', b('to lack depth', 'manquer d’approfondissement')],
          ['tirer en longueur', b('to drag on unnecessarily', 'durer trop longtemps sans rythme')],
          ['sortir du lot', b('to stand out above peers', 'se distinguer nettement de l’ensemble')],
          ['laisser sur sa faim', b('to fall slightly short of expectations', 'laisser une légère déception finale')],
          ['à ceci près que', b('except that / with one caveat', 'avec cette seule réserve que')],
        ],
      ),
      dict(
        'L’exposition fascine par sa lumière, toutefois la fin laisse sur sa faim.',
        {
          voice: 'f',
          hint: b('Watch silent -e on fascine and final n on faim.', 'Attention à la graphie de fascine et de faim.'),
        },
      ),
    ],
    [
      b('Ignore single repeated words in wrong options: check whether the full evaluation is positive, negative, or mixed.', 'Ne vous fiez pas à un mot isolé repris dans une option : vérifiez la nuance complète.'),
      b('Learn high-frequency B2 review idioms: faire mouche, sortir du lot, s’essouffler, rester en surface, laisser sur sa faim.', 'Maîtrisez les expressions clés : faire mouche, sortir du lot, s’essouffler, rester en surface, laisser sur sa faim.'),
      b('Match metaphorical phrases ("la note grimpe vite", "sur sa faim") to plain conceptual paraphrases ("prix élevés", "légère déception").', 'Traduisez mentalement chaque image en paraphrase simple et neutre.'),
      b('Notice where the flaw sits: often the beginning shines while the closing act or chapter weakens.', 'Repérez où se situe la limite : souvent le début brille et la conclusion faiblit.'),
    ],
    [
      ['faire mouche', b('to hit the target / succeed cleanly', 'toucher juste du premier coup')],
      ['s’essouffler', b('to lose momentum / fizzle out', 'perdre son énergie en cours de route')],
      ['tirer en longueur', b('to drag on too long', 's’étirer de façon excessive')],
      ['laisser sur sa faim', b('to leave slightly unsatisfied', 'ne pas répondre pleinement à l’attente')],
      ['un essai', b('a non-fiction / analytical book', 'ouvrage d’analyse ou de réflexion')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-10-l3-economic-tech-chronicles', 'tef26-co-10-l3-chroniques-economie-et-societe'],
    b('Economic, tech & urban chronicles (timed)', 'Chroniques économiques, tech et société'),
    b('Follow fast B2 journalistic reports balancing encouraging indicators against real structural limits.', 'Suivre chroniques économiques, technologiques et urbaines opposant progrès chiffrés et limites concrètes.'),
    [
      b('Track cause-effect and caveats (à ceci près que, bien que) in economic & urban reports', 'Suivre réserves (à ceci près que, bien que) dans les bilans économiques et urbains'),
      b('Follow a live radio host-critic discussion without mixing up praise and concerns', 'Suivre un échange animateur-chroniqueur sans confondre atouts et limites'),
      b('Pinpoint exact numeric gains vs remaining obstacles on a single 45-second play', 'Repérer gains chiffrés contre freins persistants en écoute unique de 45 secondes'),
    ],
    13,
    [
      card(
        b('How economic & society chronicles echo cultural reviews', 'Économie et société : la même logique de nuance'),
        b(
          'Economic and lifestyle chronicles on France Inter, Radio-Canada, or RTS use the exact same structure as film reviews:\n• **Encouraging indicator**: *L’absentéisme recule…*, *Les ventes résistent bien…*\n• **Caveat bridge**: *à ceci près que*, *bien que + subjonctif*, *cependant*\n• **Hidden tension**: *la charge de travail*, *le manque de voies dédiées*, *la dépendance aux réseaux*.',
          'Les chroniques économiques et de société utilisent la même structure que les critiques culturelles :\n• **Indicateur positif** : *L’absentéisme recule…*, *Les ventes résistent bien…*\n• **Charnière de limite** : *à ceci près que*, *bien que + subjonctif*, *cependant*\n• **Tension réelle** : *charge de travail*, *manque de pistes séparées*, *dépendance aux réseaux*.',
        ),
        {
          ex: [
            ['La fréquentation progresse, à ceci près que les recettes stagnent.', b('Attendance is rising, except that revenue is flat.', 'Chiffre positif puis bémol financier.')],
            ['Bien que le projet séduise, son coût freine les mairies.', b('Although the project appeals, its cost holds city halls back.', 'Subjonctif après bien que pour nuancer.')],
          ],
        },
      ),
      hear(
        'Le bilan de la semaine de quatre jours testée dans trente PME lyonnaises paraît encourageant : l’absentéisme recule de douze pour cent en six mois. Toutefois, plusieurs responsables soulignent que l’intensification du rythme sur quatre jours reste difficile à tenir dans la durée.',
        b('What concern do managers raise after the four-day workweek trial?', 'Quelle inquiétude plusieurs responsables expriment-ils après l’essai de la semaine de quatre jours ?'),
        [
          b('The heavier daily pace over four days is hard to sustain long term', 'Le rythme intensifié sur quatre jours reste difficile à tenir durablement'),
          b('Employee absenteeism increased by twelve percent during the trial', 'L’absentéisme des salariés a augmenté de douze pour cent'),
          b('All thirty businesses decided to abandon the trial after six days', 'Les trente PME ont arrêté le test au bout de six jours'),
          b('Staff salaries were cut by twelve percent to fund the change', 'Les salaires ont été réduits de douze pour cent'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('Absenteeism fell by 12 %, which is positive, while "Toutefois" introduces managers’ concern about sustaining the denser four-day pace.', 'L’absentéisme baisse bien de 12 %, mais « Toutefois » pointe la difficulté de tenir la charge concentrée sur quatre jours.'),
        },
      ),
      hear(
        'L’essor du vélo-cargo transforme les livraisons en centre-ville à Strasbourg, en réduisant bruit et émissions polluantes. Cependant, les associations de piétons rappellent que l’absence de voies dédiées provoque encore de vives tensions sur les trottoirs partagés.',
        b('According to pedestrian groups, what problem still remains with cargo bikes in Strasbourg?', 'Selon les associations de piétons, quel problème persiste avec les vélos-cargos à Strasbourg ?'),
        [
          b('Shared sidewalks cause friction because dedicated lanes are lacking', 'Les trottoirs partagés créent des tensions faute de voies séparées'),
          b('Cargo bikes produce more noise and exhaust than delivery vans', 'Les vélos-cargos font plus de bruit et de pollution que les camionnettes'),
          b('Local shops refuse deliveries made by cargo bikes', 'Les commerces refusent désormais les livraisons à vélo'),
          b('Strasbourg completely banned cargo bikes from the city centre', 'Strasbourg a interdit les vélos-cargos en centre-ville'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('"Cependant" shifts from environmental benefits to pedestrian tension over missing separate bike lanes on shared sidewalks.', '« Cependant » oppose les bénéfices écologiques aux tensions sur trottoirs partagés faute de voies dédiées.'),
        },
      ),
      dlg(
        b('Radio culture & tech desk: AI museum guides', 'Chronique radio : guides audio IA au musée'),
        b('Live exchange between host and cultural columnist assessing a new museum app.', 'Échange en direct sur une nouvelle application muséale.'),
        [['Animatrice', 'f'], ['Chroniqueur', 'm']],
        [
          [0, 'Alors Lucas, ce nouveau guide audio interactif par intelligence artificielle a-t-il transformé votre visite du musée ?', 'So Lucas, did this new interactive AI audio guide transform your museum visit?'],
          [1, 'Mon avis est assez en demi-teinte : les réponses instantanées aux questions des enfants sont bluffantes de clarté.', 'My opinion is fairly mixed: the instant answers to children’s questions are amazingly clear.'],
          [0, {
            options: [
              'Qu’est-ce qui vous fait hésiter, toutefois, si l’outil répond aussi bien aux familles ?',
              'Donc vous recommandez de supprimer immédiatement tous les guides humains ?',
              'Parfait, c’est donc une réussite totale sans la moindre ombre au tableau ?',
            ],
            explain: b('Hearing "en demi-teinte" tells the host a reservation ("toutefois") is coming next.', '« En demi-teinte » annonce une réserve attendue après l’éloge initial.'),
          }],
          [1, 'Toutefois, on regrettera des commentaires parfois trop uniformes et une batterie qui oblige tout le monde à regarder son écran.', 'However, one regrets rather uniform commentary and screen dependency.'],
          [0, {
            options: [
              'En somme, utile pour éveiller la curiosité des jeunes, mais encore perfectible pour contempler les œuvres.',
              'Donc complètement inutile pour les enfants comme pour les adultes.',
              'En somme, l’écran permet justement de mieux regarder les tableaux sans bruit.',
            ],
            explain: b('The host accurately summarizes both strengths (engaging kids) and limits (distracting screen / uniform tone).', 'Le résumé reprend fidèlement l’atout pour les jeunes et la limite pour la contemplation.'),
          }],
        ],
        false,
      ),
      hear(
        'Contrairement aux prédictions alarmistes, le livre papier résiste bien cette année en librairie indépendante. On observe même un retour des jeunes lecteurs, bien que la croissance des ventes reste tirée par quelques titres viraux issus des réseaux sociaux.',
        b('What nuance qualifies the strong sales of print books this year?', 'Quelle nuance tempère les bonnes ventes du livre papier cette année ?'),
        [
          b('Growth is largely concentrated in a few viral social-media titles', 'La hausse repose surtout sur quelques titres viraux venus des réseaux sociaux'),
          b('Independent bookstores are shutting down across the country', 'Les librairies indépendantes ferment partout dans le pays'),
          b('Young readers have completely abandoned printed books', 'Les jeunes lecteurs ont totalement abandonné le papier'),
          b('Print sales dropped below alarmist predictions', 'Les ventes ont chuté sous les prévisions alarmistes'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('"Bien que" qualifies the good news: young readers are back, yet sales growth relies heavily on a handful of viral social-media books.', '« Bien que » nuance le rebond : les ventes profitent surtout de quelques phénomènes viraux des réseaux.'),
        },
      ),
      dict(
        'Les résultats semblent encourageants, à ceci près que les coûts ont doublé.',
        {
          voice: 'm',
          hint: b('Watch plural ending on semblent and past participle doublé.', 'Attention au pluriel semblent et à l’invariabilité de doublé avec avoir.'),
        },
      ),
      gap(
        P.completeText,
        'Ce bilan paraît ___ à court terme ; ___ , il faut ___ l’enthousiasme tant que les coûts énergétiques augmentent.',
        [['encourageant'], ['toutefois'], ['nuancer']],
        {
          choices: [
            ['encourageant', 'impossible', 'muet'],
            ['toutefois', 'aussitôt', 'pourtant'],
            ['nuancer', 'doubler', 'supprimer'],
          ],
          explain: b('Encouraging (encourageant) short term, however (toutefois) one must temper/qualify (nuancer) enthusiasm.', 'Bilan encourageant, charnière toutefois, verbe nuancer.'),
        },
      ),
      ord(
        P.order,
        'Si la fréquentation augmente, la rentabilité demeure toutefois fragile.',
        {
          tr: b('Although attendance is rising, profitability nevertheless remains fragile.', 'Si la fréquentation augmente, la rentabilité demeure toutefois fragile.'),
          extra: ['jamais'],
          explain: b('"Si + clause" expresses contrast ("even though"), paired with "toutefois" in the main clause.', '« Si » concessif en tête de phrase, renforcé par « toutefois » dans la principale.'),
        },
      ),
      say(
        'C’est un essai stimulant, à ceci près que les exemples manquent parfois de diversité.',
        b('It is a stimulating book, except that the examples sometimes lack variety.', 'Cet essai est stimulant, à ceci près que ses exemples manquent de variété.'),
      ),
      conj(
        'convaincre',
        b('Present tense (persuading an audience or jury)', 'Présent (convaincre le public ou la critique)'),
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
          explain: b('Keep -cs/-cs/-c (no t!) in singular (il convainc), then qu before vowel endings (nous convainquons, ils convainquent).', 'Pas de t à il convainc ! Radical -qu- au pluriel : nous convainquons, ils convainquent.'),
        },
      ),
      mc(
        P.read,
        [
          b('Strong attendance among students, limited by a shortage of affordable evening transport.', 'Forte présence étudiante, freinée par le manque de transports abordables le soir.'),
          b('Total failure due to empty halls and expensive tickets.', 'Échec total lié aux salles vides et aux billets coûteux.'),
          b('Overwhelming success with flawless late-night transit coverage.', 'Succès parfait grâce à des transports nocturnes irréprochables.'),
          b('Only retired residents attended the regional concerts.', 'Seuls les retraités ont assisté aux concerts régionaux.'),
        ],
        {
          fr: 'Introduction d’une chronique culturelle : « Les salles de concert régionales affichent un rajeunissement remarquable du public cette saison, à ceci près que l’arrêt des bus après vingt-deux heures prive encore de nombreux étudiants du dernier rappel. » Quel est le bilan exact ?',
          explain: b('Younger crowds ("rajeunissement remarquable") are offset by the caveated bus cutoff at 10 p.m. ("à ceci près que").', 'Rajeunissement salué, tempéré par la fin des bus à 22 h.'),
        },
      ),
    ],
    [
      b('Listen for "à ceci près que" and "bien que" to catch the sole reservation inside an otherwise positive economic clip.', 'Repérez « à ceci près que » et « bien que » pour saisir l’unique bémol d’un bilan positif.'),
      b('In French, "Si [clause A], [clause B]" at the start of a chronicle often means "Although A, B" rather than "If A".', 'En début de phrase critique, « Si… » a souvent un sens concessif (= Bien que…).'),
      b('Separate macro benefits (lower absenteeism, greener deliveries) from micro friction (work pace, sidewalk tension).', 'Séparez le gain global de la friction pratique signalée sur le terrain.'),
      b('Note numeric gains precisely (12 % drop, 10 p.m. cutoff) without attaching them to the wrong noun.', 'Associez chaque chiffre à son sujet exact sans le transférer au distracteur.'),
    ],
    [
      ['à ceci près que', b('except that / save that', 'avec cette seule réserve que')],
      ['la rentabilité', b('profitability', 'capacité d’un projet à couvrir ses coûts')],
      ['la fréquentation', b('visitor attendance / footfall', 'nombre de visiteurs ou clients')],
      ['une voie dédiée', b('a dedicated lane', 'piste réservée à un seul type de véhicule')],
      ['viral', b('viral (spreading rapidly online)', 'diffusé massivement sur les réseaux')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-10-l4-implicit-critique-clinic', 'tef26-co-10-l4-critiques-voilees-et-implicite'],
    b('Subtle irony & veiled critique clinic', 'Ironie discrète et critiques voilées'),
    b('Decode polite French euphemisms and indirect reservations that sound mild on the surface.', 'Décoder les euphémismes polis et réserves implicites qui paraissent doux au premier abord.'),
    [
      b('Recognize veiled criticism behind polite phrases (un peu convenu, trop sage, pour les initiés)', 'Reconnaître la critique voilée derrière des formules polies (convenu, trop sage, initiés)'),
      b('Distinguish respectful praise of craft from disappointment over originality or accessibility', 'Distinguer éloge du savoir-faire et déception sur l’originalité ou l’accessibilité'),
      b('Evaluate albums, urban architecture, and documentaries without missing indirect clues', 'Évaluer albums, architecture et documentaires sans manquer les sous-entendus'),
    ],
    13,
    [
      trap(
        b('Polite French euphemisms: when "sage" means "uninspired"', 'Euphémismes français : quand « sage » veut dire « sans audace »'),
        b(
          'On French public radio, critics rarely call a work bad outright. Watch polite code words:\n• **un peu convenu** = *predictable / cliché*\n• **une formule trop sage** = *plays it too safe, lacks boldness*\n• **réservé aux seuls initiés** = *inaccessible to ordinary listeners/readers*\n• **on aurait tort d’en attendre une révolution** = *nothing groundbreaking here*.',
          'À la radio publique, un chroniqueur dit rarement « c’est mauvais ». Décodez ses mots feutrés :\n• **un peu convenu** = *attendu, sans originalité*\n• **une formule trop sage** = *qui manque de prise de risque*\n• **réservé aux seuls initiés** = *difficile pour le grand public*\n• **on aurait tort d’en attendre une révolution** = *rien de vraiment neuf*.',
        ),
      ),
      hear(
        'Avec ce cinquième album, le chanteur retrouve avec justesse les mélodies acoustiques de ses débuts. Les admirateurs de la première heure seront comblés. Quant à ceux qui espéraient une véritable prise de risque artistique, ils risquent de trouver l’ensemble un peu trop sage.',
        b('What does the reviewer imply about the singer’s fifth album?', 'Que laisse entendre le critique à propos du cinquième album du chanteur ?'),
        [
          b('Loyal fans will enjoy it, though it lacks artistic novelty or risk-taking', 'Il plaira aux fans fidèles, mais manque de nouveauté et de prise de risque'),
          b('It marks a radical experimental shift that shocks longtime listeners', 'Il opère un virage expérimental radical qui choque les premiers fans'),
          b('Longtime admirers are disappointed by the acoustic melodies', 'Les admirateurs de la première heure rejettent les mélodies acoustiques'),
          b('Nobody remembers the singer’s earlier acoustic style', 'Personne ne se souvient de ses débuts acoustiques'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('Longtime fans ("admirateurs de la première heure") are happy, while "un peu trop sage" gently criticizes the lack of artistic risk.', 'Les fans des débuts sont comblés ; « un peu trop sage » signale un manque d’audace artistique.'),
        },
      ),
      hear(
        'La nouvelle place centrale de Bordeaux gagne indéniablement en fraîcheur grâce à ses miroirs d’eau. Cela dit, l’absence presque totale d’arbres et de bancs ombragés interroge sérieusement pour les après-midis de canicule.',
        b('What reservation is hidden behind "interroge sérieusement" about the renovated square?', 'Quelle critique se cache derrière « interroge sérieusement » au sujet de la place rénovée ?'),
        [
          b('Without trees or shaded benches, the square will be uncomfortable in extreme heat', 'Sans arbres ni bancs ombragés, la place sera difficile à vivre par forte chaleur'),
          b('The fountains waste too much water and look unattractive', 'Les fontaines gaspillent trop d’eau et manquent d’esthétique'),
          b('Residents have already asked to demolish the water mirrors', 'Les habitants exigent déjà de démolir les miroirs d’eau'),
          b('There are too many trees blocking sunlight on the square', 'Trop d’arbres empêchent le soleil d’éclairer la place'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('"Gagne en fraîcheur" praises the water mirrors, while "Cela dit" + "interroge sérieusement" warns against missing shade during summer heatwaves ("canicule").', 'Les fontaines apportent un plus, mais « Cela dit… interroge » critique le manque d’ombre en période de canicule.'),
        },
      ),
      hear(
        'Ce documentaire sportif retrace avec rigueur trente ans d’archives inédites. On regrettera néanmoins une voix off omniprésente qui dicte sans cesse au spectateur ce qu’il doit ressentir au lieu de laisser respirer les images.',
        b('What flaw does the critic point out in this sports documentary?', 'Quel défaut la critique relève-t-elle dans ce documentaire sportif ?'),
        [
          b('An intrusive narration tells viewers how to feel instead of letting scenes speak', 'Une voix off envahissante dicte l’émotion au lieu de laisser place aux images'),
          b('The archival footage is outdated and lacks historical accuracy', 'Les images d’archives manquent de rigueur historique'),
          b('There is almost no commentary explaining the thirty years of sport', 'Il n’y a presque aucun commentaire pour expliquer les trente ans d’histoire'),
          b('The documentary runs far too briefly to include any interviews', 'Le documentaire est trop bref pour montrer la moindre archive'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('Thorough research and rare archives are praised; "On regrettera néanmoins" faults the constant voice-over forcing emotions.', 'La rigueur des archives est saluée ; « On regrettera néanmoins » vise la voix off trop directive.'),
        },
      ),
      dict(
        'On regrettera une réalisation sage qui manque parfois d’audace.',
        {
          voice: 'f2',
          hint: b('Notice silent -e on sage and audace, plus singular manque.', 'Attention à l’orthographe d’audace et à l’accord singulier manque.'),
        },
      ),
      sort(
        b('Decode each critical phrase into Genuine praise or Veiled / polite criticism.', 'Classez chaque formule : Éloge franc ou Critique polie / voilée.'),
        [b('Genuine praise', 'Éloge franc'), b('Veiled / polite criticism', 'Critique polie / voilée')],
        [
          ['d’une grande justesse', 0],
          ['réservé aux seuls initiés', 1],
          ['salué pour son audace', 0],
          ['un scénario un peu convenu', 1],
          ['un montage nerveux et précis', 0],
          ['une formule trop sage', 1],
        ],
      ),
      gap(
        P.completeText,
        'Les fidèles seront ___ par cette fidélité aux débuts ; ___ , le public curieux risque de juger le disque trop ___ et un peu ___ .',
        [['comblés'], ['néanmoins'], ['sage'], ['convenu']],
        {
          choices: [
            ['comblés', 'déçus', 'exclus'],
            ['néanmoins', 'auparavant', 'enfin'],
            ['sage', 'inédit', 'brillant'],
            ['convenu', 'audacieux', 'complexe'],
          ],
          explain: b('Delighted (comblés), nevertheless (néanmoins), too safe (sage), predictable (convenu).', 'Public fidèle comblé, réserve néanmoins, style trop sage et un peu convenu.'),
        },
      ),
      ord(
        P.order,
        'Les passionnés seront ravis, mais le grand public risque de décrocher.',
        {
          tr: b('Enthusiasts will be delighted, but the general public risks tuning out.', 'Les passionnés seront ravis, mais le grand public risque de décrocher.'),
          extra: ['toujours'],
          explain: b('Two-part split verdict: specialized fans pleased vs general audience losing interest (décrocher).', 'Verdict partagé entre spécialistes ravis et grand public qui décroche.'),
        },
      ),
      pairs(
        P.match,
        [
          ['convenu', b('predictable / formulaic', 'attendu, qui manque d’originalité')],
          ['réservé aux initiés', b('hard for non-experts to access', 'peu accessible au grand public')],
          ['manquer de mordant', b('to lack bite / sharpness', 'manquer de force ou de caractère')],
          ['une prise de risque', b('creative boldness / risk-taking', 'choix audacieux qui sort des habitudes')],
          ['décrocher', b('to lose focus / tune out', 'cesser de suivre avec intérêt')],
        ],
      ),
      say(
        'On apprécie la rigueur de l’enquête, même si le montage paraît un peu sage.',
        b('One appreciates the rigour of the investigation, even if the editing seems a bit safe.', 'On apprécie la rigueur de l’enquête, même si le montage reste sage.'),
      ),
      mc(
        P.read,
        [
          b('Technically polished, yet overly repetitive and short on fresh ideas.', 'Techniquement soigné, mais trop répétitif et pauvre en idées neuves.'),
          b('Completely amateurish in sound and design.', 'Totalement amateur sur le plan technique et visuel.'),
          b('A bold reinvention that breaks every rule of the genre.', 'Une réinvention audacieuse qui bouleverse tout le genre.'),
          b('Designed primarily for young beginners discovering museums.', 'Conçu d’abord pour les jeunes débutants.'),
        ],
        {
          fr: 'Fin d’une critique de jeu vidéo ou d’exposition : « Techniquement irréprochable dans ses graphismes, cette suite applique à la lettre les recettes du premier volet : on aurait donc tort d’y chercher le moindre souffle d’invention. » Que signifie cette phrase ?',
          explain: b('"Applique à la lettre les recettes" + "on aurait tort d’y chercher… invention" criticizes lack of novelty despite technical polish.', 'Techniquement propre, mais répétitif et sans réelle nouveauté.'),
        },
      ),
    ],
    [
      b('Learn polite French code for "too safe / cliché": convenu, trop sage, sans prise de risque, applique les mêmes recettes.', 'Décodez les formules polies : convenu, trop sage, sans prise de risque.'),
      b('When a critic says "réservé aux initiés" or "les fans seront comblés", check what happens to the general public.', 'Repérez l’opposition entre public spécialisé (« initiés », « fidèles ») et grand public.'),
      b('Expressions like "interroge sérieusement" or "on aurait tort d’attendre" politely signal real criticism.', '« Interroge sérieusement » et « on aurait tort d’attendre » cachent de vraies critiques.'),
      b('Never mistake praise of craft ("rigueur des archives", "irréprochable techniquement") for wholehearted endorsement.', 'Ne confondez pas éloge de la technique et adhésion totale sur le fond.'),
    ],
    [
      ['convenu', b('predictable / overly conventional', 'manquant d’originalité')],
      ['une voix off', b('voice-over narration', 'commentaire parlé hors champ')],
      ['la canicule', b('heatwave', 'période de chaleur extrême')],
      ['décrocher', b('to lose interest / tune out', 'perdre le fil ou l’attention')],
      ['un initié', b('an insider / specialist', 'personne déjà familière d’un domaine')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-10-l5-devoir-note-tef', 'tef26-co-10-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Radio Chronicles', 'Devoir noté type TEF : chroniques et critiques'),
    b('Complete a timed B2 TEF listening assignment spanning film festivals, science podcasts, museum tourism, theatre, cookbooks, and a cultural-policy synthesis.', 'Réussir un devoir noté chronométré type TEF B2 sur festivals, podcasts, tourisme culturel, théâtre, gastronomie et synthèse culturelle.'),
    [
      b('Complete 6 single-play timed B2 chronicle items in 45 to 55 seconds each', 'Réussir 6 écoutes chronométrées B2 en 45 à 55 secondes chacune'),
      b('Identify nuanced mixed verdicts and reject exaggerated buzzword distractors', 'Identifier bilans en demi-teinte et écarter distracteurs excessifs'),
      b('Synthesize regional access, youth turnout, and administrative delays in the capstone report', 'Croiser fréquentation jeune, accès inégal et délais dans la synthèse finale'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: B2 Radio Chronicles & Reviews', 'Devoir noté type TEF : chroniques culturelles B2'),
        b(
          '**TEF B2 Assignment Rules**: Each chronicle plays **once** under a **45-second timer** (55s for the capstone). Zero negative marking: always match **both** the merit and the specific reservation using **paraphrase**, not isolated words.',
          '**Règles du devoir TEF B2** : chaque chronique passe **une seule fois** avec un **chrono de 45 s** (55 s pour la synthèse). Zéro point négatif : vérifiez que la réponse choisie reflète fidèlement éloge ET réserve par **paraphrase**.',
        ),
      ),
      hear(
        'Le palmarès du festival récompense cette année des premiers films audacieux sur le monde du travail. Si le prix du jury a conquis toute la salle, le grand prix laisse en revanche la presse très divisée à cause d’un dénouement jugé trop artificiel.',
        b('Why did the Grand Prize fail to win unanimous praise from the press?', 'Pourquoi le Grand Prix n’a-t-il pas convaincu toute la presse ?'),
        [
          b('Many critics felt the film’s ending seemed artificial', 'Plusieurs journalistes ont jugé la fin du film trop artificielle'),
          b('All audiences walked out during the Jury Prize screening', 'Le public a quitté la salle pendant le prix du jury'),
          b('The festival banned first-time directors from competing', 'Le festival a exclu les premiers films cette année'),
          b('Critics disagreed with choosing topics about working life', 'La presse a rejeté le thème du monde du travail'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('The Jury Prize delighted everyone ("conquis toute la salle"), while the Grand Prize divided the press ("la presse très divisée") over an artificial ending ("dénouement artificiel").', 'Le prix du jury a conquis la salle, mais le grand prix divise la presse à cause d’une fin jugée artificielle.'),
        },
      ),
      hear(
        'La nouvelle série audio consacrée aux femmes scientifiques mérite clairement l’écoute pour la richesse de ses archives sonores. Toutefois, le format court de douze minutes oblige parfois les autrices à survoler des découvertes majeures trop rapidement.',
        b('What criticism does the reviewer make about this science podcast series?', 'Quelle limite le chroniqueur reproche-t-il à cette série audio scientifique ?'),
        [
          b('Its twelve-minute episodes rush past major discoveries without enough depth', 'Son format de douze minutes survole parfois trop vite de grandes découvertes'),
          b('The sound archives used in the episodes lack historical quality', 'Les archives sonores manquent de qualité historique'),
          b('Each episode lasts over an hour and drags on endlessly', 'Chaque épisode dure plus d’une heure et tire en longueur'),
          b('The series ignores women scientists in favour of fiction', 'La série oublie les femmes scientifiques'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('"Mérite clairement l’écoute" praises archival richness, while "Toutefois" warns that 12-minute episodes skim ("survoler") major discoveries.', 'Les archives sont saluées ; « Toutefois » regrette que le format court oblige à survoler les découvertes.'),
        },
      ),
      hear(
        'Les musées régionaux enregistrent une fréquentation record cet été grâce aux visiteurs étrangers. Force est de constater, en revanche, que la flambée des tarifs d’hébergement pénalise les familles du pays, qui réduisent la durée de leurs séjours.',
        b('What contrast is highlighted in this economic tourism report?', 'Quel contraste ce bilan touristique met-il en évidence ?'),
        [
          b('Record museum visitor numbers coexist with shorter stays for local families due to hotel costs', 'Des records d’entrées coexistent avec des séjours raccourcis pour les familles locales face aux prix des logements'),
          b('Foreign tourists stopped visiting regional museums because hotels raised rates', 'Les visiteurs étrangers ont déserté les musées à cause des tarifs d’hôtel'),
          b('Local families are staying longer than ever because museums cut ticket prices', 'Les familles locales prolongent leurs vacances grâce aux musées gratuits'),
          b('Both foreign and domestic hotel stays fell dramatically this summer', 'Toutes les réservations d’été ont fortement baissé'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('Record museum visits driven by foreign tourists vs "Force est de constater, en revanche" showing local families shortening trips due to high lodging prices.', 'Fréquentation record grâce aux étrangers contre séjours écourtés des familles locales à cause des hébergements chers.'),
        },
      ),
      hear(
        'Adapter un roman de huit cents pages pour la scène relevait du défi. La troupe réussit brillamment le premier acte grâce à un décor modulable ingénieux, mais la seconde partie s’enlise malheureusement dans des monologues beaucoup trop longs.',
        b('How does the theatre critic assess the two halves of the stage adaptation?', 'Comment la critique théâtrale évalue-t-elle les deux parties de cette adaptation ?'),
        [
          b('The first act succeeds brilliantly, whereas the second drags with long monologues', 'Le premier acte convainc brillamment, tandis que la suite s’enlise dans de longs monologues'),
          b('Both acts fail due to an overly simple and static stage set', 'Les deux actes échouent à cause d’un décor immobile'),
          b('The second half rescues a weak and confused opening act', 'La deuxième partie sauve un premier acte très faible'),
          b('The play leaves out monologues completely to speed up the ending', 'La pièce supprime tout monologue pour accélérer le final'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('Ingenious adaptable staging makes Act 1 shine, whereas Act 2 gets bogged down ("s’enlise") in overly long monologues.', 'Premier acte brillant grâce au décor modulable ; second acte alourdi par des monologues trop longs.'),
        },
      ),
      hear(
        'Cet ouvrage consacré à la cuisine zéro déchet séduit par ses photos soignées et ses astuces économiques. On regrettera tout de même l’absence d’indications précises sur le temps de préparation, souvent sous-estimé pour des soirs de semaine pressés.',
        b('Who might struggle with the recipes in this zero-waste cookbook?', 'Quel inconvénient ce livre de cuisine présente-t-il pour les lecteurs pressés ?'),
        [
          b('Preparation times are poorly indicated and often take longer than expected on weeknights', 'Les temps de préparation manquent de clarté et sont souvent sous-estimés en semaine'),
          b('The book has zero photographs and expensive gourmet ingredients', 'Le livre manque de photos et exige des ingrédients coûteux'),
          b('Its recipes waste too much food despite the title', 'Ses recettes produisent beaucoup de déchets malgré le titre'),
          b('It can only be read by professional restaurant chefs', 'Il s’adresse uniquement aux chefs de restaurant'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('"On regrettera tout de même" flags missing or underestimated prep times, making weeknight cooking trickier despite great photos and budget tips.', 'Les photos et astuces plaisent, mais « on regrettera » pointe des temps de préparation sous-estimés pour les soirs de semaine.'),
        },
      ),
      gap(
        P.completeText,
        'Cette série audio ___ l’écoute pour ses archives ; ___ , son format bref oblige à ___ les découvertes, si bien qu’on ___ ce manque d’approfondissement.',
        [['mérite'], ['toutefois'], ['survoler'], ['regrettera']],
        {
          choices: [
            ['mérite', 'déçoit', 'annule'],
            ['toutefois', 'aussitôt', 'jamais'],
            ['survoler', 'prolonger', 'doubler'],
            ['regrettera', 'saluera', 'convaincra'],
          ],
          explain: b('Mérite l’écoute (worth listening), toutefois (however), survoler (skim over), on regrettera (one regrets).', 'Mérite l’écoute, charnière toutefois, survoler, on regrettera.'),
        },
      ),
      ord(
        P.order,
        'Force est de constater que cette exposition reste en demi-teinte.',
        {
          tr: b('One must acknowledge that this exhibition remains mixed.', 'Force est de constater que cette exposition reste en demi-teinte.'),
          extra: ['jamais'],
          explain: b('Fixed B2 analytical opener: Force est de constater que + subject + reste en demi-teinte.', 'Formule soutenue d’analyse : Force est de constater que + proposition.'),
        },
      ),
      conj(
        'surprendre',
        b('Present tense (surprising audiences in a review)', 'Présent (surprendre le public ou la critique)'),
        [
          ['je', 'surprends'],
          ['tu', 'surprends'],
          ['il / elle', 'surprend'],
          ['nous', 'surprenons'],
          ['vous', 'surprenez'],
          ['ils / elles', 'surprennent'],
        ],
        {
          given: [0, 3],
          explain: b('Like prendre: -ds/-ds/-d in singular, double n in ils/elles surprennent.', 'Comme prendre : surprends, surprend, surprenons, et deux n à surprennent.'),
        },
      ),
      dict(
        'Malgré une mise en scène soignée, la pièce laisse le public sur sa faim.',
        {
          voice: 'f',
          hint: b('Watch silent -e on soignée (feminine) and spelling of faim.', 'Attention à l’accord féminin soignée et au mot faim.'),
        },
      ),
      hear(
        'Bilan annuel du passe culturel régional : les inscriptions des moins de vingt-cinq ans ont bondi de trente pour cent grâce aux concerts et cinémas partenaires. Toutefois, les communes rurales regrettent des délais de remboursement trop lents et un choix de spectacles encore très concentré dans les grandes métropoles.',
        b('Capstone check: What dual assessment does the regional cultural pass receive?', 'Synthèse : quel double constat ressort du bilan du passe culturel régional ?'),
        [
          b('Strong youth uptake (+30 %), tempered by slow reimbursements and big-city concentration', 'Forte hausse chez les jeunes (+30 %), tempérée par des délais lents et une offre centrée sur les grandes villes'),
          b('Youth participation dropped 30 % because rural towns organized too many concerts', 'Baisse de 30 % des jeunes malgré l’abondance de spectacles en zone rurale'),
          b('Big cities want to shut down the pass due to rapid local reimbursements', 'Les métropoles demandent la fin du passe à cause de paiements trop rapides'),
          b('Rural cinemas received 30 % more funding than metropolitan venues', 'Les cinémas ruraux ont reçu 30 % de subventions en plus que les métropoles'),
        ],
        {
          voice: 'f2',
          timer: 55,
          explain: b('Strong youth growth (+30 %) for concerts/cinemas vs two reservations after "Toutefois": slow reimbursements and metro-heavy supply leaving rural areas short.', 'Succès chez les moins de 25 ans (+30 %), mais deux bémols après « Toutefois » : remboursements lents et offre trop concentrée en métropole.'),
        },
      ),
    ],
    [
      b('B2 chronicles almost always combine positive proof with a specific flaw after "toutefois / en revanche / on regrettera".', 'Les chroniques B2 unissent presque toujours un constat positif et une limite après toutefois / en revanche / on regrettera.'),
      b('Watch how numbers in the opener (12 minutes, 800 pages, +30 %) connect to the real explanation rather than wrong options.', 'Reliez chaque chiffre entendu (12 min, 800 pages, +30 %) à son fait réel.'),
      b('Remember key critical paraphrases: survoler = manque d’approfondissement ; s’enliser = devenir trop long ; en demi-teinte = bilan partagé.', 'Appuyez-vous sur les paraphrases clés : survoler, s’enliser, en demi-teinte.'),
      b('Validate every answer before the 45-second timer runs out: zero penalty in 2026 TEF CO.', 'Répondez toujours avant la fin du chrono : zéro point négatif au TEF CO 2026.'),
    ],
    [
      ['un palmarès', b('award winners list (festival)', 'liste des œuvres primées à un festival')],
      ['un dénouement', b('ending / resolution (of a story)', 'conclusion d’une intrigue')],
      ['survoler', b('to skim over superficially', 'traiter rapidement sans approfondir')],
      ['s’enliser', b('to get bogged down / lose pace', 'perdre son rythme, avancer péniblement')],
      ['une flambée des tarifs', b('a surge / spike in prices', 'hausse rapide et forte des prix')],
    ],
  ),
];

export default lessons;
