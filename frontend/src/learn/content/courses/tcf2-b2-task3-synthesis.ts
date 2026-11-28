import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In TCF Expression Écrite Task 3, you must first synthesise two contrasting short documents neutrally in 40–60 words before defending your own stance. Learn how to strip out copying, balance opposing arguments cleanly, and transition smoothly into a persuasive B2 position within the strict 120–180 word limit.',
    'Dans la tâche 3 de l’expression écrite du TCF, vous devez d’abord synthétiser de façon neutre deux courts documents opposés en 40 à 60 mots avant de défendre votre position. Apprenez à bannir le recopiage, à mettre les thèses en regard et à enchaîner sur une argumentation B2 solide dans la limite des 120 à 180 mots.',
  ),
  outcomes: [
    b('Identify the core thesis and key proof in two contrasting Task 3 documents', 'Extraire rapidement la thèse et les arguments clés de deux documents opposés'),
    b('Reformulate both views neutrally in 40–60 words without copying phrases', 'Reformuler les deux points de vue de manière neutre en 40 à 60 mots sans recopier'),
    b('Connect opposing claims using high-precision contrast and nominal structures', 'Articuler des avis contraires avec des connecteurs d’opposition et des groupes nominaux'),
    b('Pivot cleanly into a balanced B2 stance that fits the 120–180 word window', 'Enchaîner sur une prise de position B2 nuancée dans la limite de 120 à 180 mots'),
  ],
};

const DOC_A1: Doc = {
  look: 'article',
  title: b('Document 1 – Four-day workweek', 'Document 1 – Semaine de quatre jours'),
  text: '« Passer à la semaine de quatre jours sans baisse de salaire redonne du souffle aux salariés. Moins épuisés par les trajets quotidiens, les employés se montrent plus concentrés et plus fidèles à leur entreprise, ce qui compense largement la journée libérée. » — Nadia, directrice des ressources humaines',
};

const DOC_A2: Doc = {
  look: 'article',
  title: b('Document 2 – Operational risks', 'Document 2 – Risques d’organisation'),
  text: '« Compresser quarante heures en quatre jours fatigue énormément les équipes sur place. Dans le commerce ou la santé, réduire le temps d’ouverture oblige à embaucher davantage, ce que beaucoup de petites structures ne peuvent tout simplement pas financer. » — Julien, gérant de PME',
};

const C = 'tcf2-b2-task3-synthesis';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tcf2-b2-extracting-theses', 'tcf2-b2-extraire-les-theses'],
    b('Extracting & reformulating two theses', 'Extraire et reformuler deux thèses'),
    b('Pinpoint each document’s thesis and rephrase ideas neutrally without borrowing source wording.', 'Repérer la thèse de chaque document et en reformuler les idées de façon neutre sans recopier.'),
    [
      b('Distinguish thesis, concrete arguments, and personal tone in Task 3 prompts', 'Distinguer thèse centrale, arguments et ton dans les documents de tâche 3'),
      b('Replace copied phrases with neutral reporting verbs and abstract nouns', 'Remplacer les bribes recopiées par des verbes neutres et des noms synthétiques'),
      b('Exclude personal pronouns (je, à mon avis) from the synthesis paragraph', 'Exclure toute marque personnelle (je, à mon avis) de la synthèse'),
    ],
    13,
    [
      exam(
        b('The 40–60 word synthesis rule in TCF Task 3', 'La règle des 40 à 60 mots en tâche 3 du TCF'),
        b(
          'Task 3 (120–180 words total) always starts with **Part 1: a neutral synthesis (about 40–60 words)** of two opposing documents, followed by **Part 2: your argued opinion (about 80–120 words)**. Copying more than two or three consecutive words from either document caps your linguistic score at B1. Extract the **core idea**, change the **grammar** (verb → noun), and report neutrally.',
          'La tâche 3 (120 à 180 mots au total) commence toujours par **une synthèse neutre (40 à 60 mots)** de deux documents opposés, suivie de **votre opinion argumentée (80 à 120 mots)**. Recopier plus de deux ou trois mots d’affilée plafonne la note au niveau B1. Dégagez l’**idée centrale**, changez la **structure** (verbe → nom) et restez neutre.',
        ),
      ),
      doc(
        DOC_A1,
        b('Which note captures Nadia’s point without copying her phrasing?', 'Quelle prise de notes résume l’avis de Nadia sans recopier ses mots ?'),
        [
          b('Greater employee stamina, concentration, and staff retention offset fewer workdays.', 'Meilleure énergie, concentration accrue et fidélisation compensent le jour libéré.'),
          b('Cutting salaries lets companies give workers an extra day off.', 'La baisse des salaires permet d’accorder un jour de congé supplémentaire.'),
          b('Daily commutes are pleasant when workers stay faithful to one firm.', 'Les trajets quotidiens deviennent agréables quand on reste fidèle à son entreprise.'),
          b('Nadia thinks four-day weeks should become mandatory in every factory.', 'Nadia souhaite rendre la semaine de quatre jours obligatoire dans toutes les usines.'),
        ],
        {
          explain: b('Nadia specifies no salary cut (« sans baisse de salaire ») and cites focus + retention offsetting the lost day.', 'Nadia précise « sans baisse de salaire » et relie concentration et fidélité à la compensation du jour non travaillé.'),
        },
      ),
      doc(
        DOC_A2,
        b('What are Julien’s two core objections?', 'Quelles sont les deux objections principales de Julien ?'),
        [
          b('Intense daily fatigue from longer shifts and unaffordable hiring costs for small firms.', 'La fatigue d’horaires condensés et le coût de nouvelles embauches pour les petites entreprises.'),
          b('Workers refuse to work in retail or healthcare on weekends.', 'Les salariés refusent de travailler dans le commerce ou la santé le week-end.'),
          b('Small companies already employ too many managers to supervise four days.', 'Les PME emploient déjà trop de responsables pour organiser quatre journées.'),
          b('Employees ask for higher hourly wages when opening hours expand.', 'Les employés réclament un salaire horaire supérieur si les horaires s’allongent.'),
        ],
        {
          explain: b('Julien points to exhaustion from condensing 40 hours and the financial impossibility of extra hiring in SMEs.', 'Julien souligne l’épuisement lié à la compression des heures et l’impossibilité financière d’embaucher dans les PME.'),
        },
      ),
      flash(
        b('Neutral reporting verbs for Part 1', 'Verbes neutres pour la partie 1'),
        [
          ['estimer que', b('to consider / reckon that (neutral stance)', 'juger, considérer de manière neutre')],
          ['souligner que', b('to stress / highlight that', 'mettre un fait ou un argument en avant')],
          ['déplorer que + subjonctif', b('to lament / regret that', 'regretter un constat négatif')],
          ['mettre en garde contre', b('to warn against', 'alerter sur un danger ou un risque')],
          ['faire valoir que', b('to put forward / argue that', 'avancer un argument précis')],
        ],
      ),
      mc(
        b('Which sentence reformulates DOC_A1 best for a TCF B2 synthesis?', 'Quelle phrase reformule le mieux le document 1 pour une synthèse TCF B2 ?'),
        [
          'Selon une responsable RH, alléger la semaine professionnelle accroît l’efficacité et la loyauté du personnel.',
          'Nadia dit que « passer à la semaine de quatre jours redonne du souffle aux salariés ».',
          'Je suis tout à fait d’accord avec Nadia : travailler quatre jours rend les employés très heureux.',
          'Le premier document parle des trajets quotidiens qui fatiguent beaucoup les gens.',
        ],
        {
          explain: b('It uses a neutral source tag (Selon une responsable RH), avoids quotes, and condenses both benefits.', 'Elle situe la source sans recopier de citation ni employer « je » et condense les deux bénéfices.'),
        },
      ),
      sort(
        b('Sort into Good Part 1 synthesis habit or Rule violation.', 'Classez : bon réflexe en partie 1 ou erreur pénalisante.'),
        [b('Good Part 1 habit', 'Bon réflexe en partie 1'), b('Rule violation', 'Erreur pénalisante')],
        [
          ['Employer « selon l’auteure » ou « d’après le second texte »', 0],
          ['Recopier une proposition entière entre guillemets', 1],
          ['Donner son propre avis dès la troisième ligne', 1],
          ['Condenser un exemple en notion générale', 0],
          ['Utiliser « déplorer » ou « mettre en garde contre »', 0],
        ],
      ),
      gap(
        P.completeText,
        'La directrice ___ que cette réorganisation renforce l’efficacité, tandis que le gérant met en ___ contre le ___ financier pour les PME.',
        [['estime'], ['garde'], ['coût']],
        {
          choices: [
            ['estime', 'pense moi', 'refuse'],
            ['garde', 'place', 'marche'],
            ['coût', 'salaire', 'temps'],
          ],
          explain: b('estimer que = argue neutrally; mettre en garde contre = warn against; le coût financier = financial cost.', 'On dit estimer que, mettre en garde contre et le coût financier.'),
        },
      ),
      ord(
        P.order,
        'Le gérant déplore la fatigue engendrée par des journées trop longues.',
        {
          tr: b('The manager laments the fatigue caused by overly long workdays.', 'Le gérant déplore la fatigue engendrée par des journées trop longues.'),
          extra: ['opinion'],
          explain: b('Le gérant déplore + la fatigue engendrée + par des journées trop longues.', 'Le gérant déplore + la fatigue engendrée + par des journées trop longues.'),
        },
      ),
      pairs(
        P.match,
        [
          ['fidéliser le personnel', b('to retain staff', 'inciter les salariés à rester dans l’entreprise')],
          ['compenser une perte', b('to offset a loss', 'équilibrer un manque par un gain')],
          ['alourdir les charges', b('to increase operating costs', 'augmenter les dépenses obligatoires')],
          ['compresser les horaires', b('to squeeze working hours', 'concentrer le même volume sur moins de jours')],
        ],
      ),
    ],
    [
      b('Keep Part 1 strictly neutral: report what each side claims without judging or using je.', 'Gardez la partie 1 strictement neutre : rapportez les thèses sans juger ni écrire « je ».'),
      b('Transform concrete phrasing into abstract nouns (embaucher davantage → des embauches supplémentaires).', 'Transformez les phrases concrètes en noms synthétiques (embaucher davantage → des embauches coûteuses).'),
      b('Use accurate reporting verbs: estimer, souligner, faire valoir, mettre en garde contre.', 'Variez les verbes introducteurs : estimer, souligner, faire valoir, mettre en garde contre.'),
    ],
    [
      ['faire valoir que', b('to put forward that', 'avancer comme argument')],
      ['mettre en garde contre', b('to warn against', 'prévenir d’un risque')],
      ['fidéliser', b('to retain / build loyalty', 'garder durablement')],
      ['engendrer', b('to cause / give rise to', 'provoquer')],
    ],
  ),

  lesson(
    C,
    2,
    ['tcf2-b2-contrast-and-balance', 'tcf2-b2-contraste-et-equilibre'],
    b('Balancing contrasting views in 40–60 words', 'Mettre les deux avis en regard en 40–60 mots'),
    b('Contrast two opposing stances in one tight, fluid paragraph using B2 opposition links.', 'Opposer deux points de vue dans un paragraphe court et fluide grâce aux liens logiques du B2.'),
    [
      b('Frame the shared debate in one concise opening sentence', 'Poser l’objet du débat en une phrase d’ouverture concise'),
      b('Pair contrasting theses smoothly with alors que, tandis que, and à l’inverse', 'Relier les deux thèses avec alors que, tandis que et à l’inverse'),
      b('Hit the exact 40–60 word sweet spot in a real Part 1 synthesis draft', 'Respecter la jauge exacte de 40 à 60 mots lors d’un entraînement ciblé'),
    ],
    13,
    [
      card(
        b('The 3-sentence Part 1 blueprint (45–55 words)', 'Le gabarit en 3 phrases pour la partie 1 (45–55 mots)'),
        b(
          'A sharp TCF Part 1 fits comfortably in **two or three sentences**:\n1. **Theme frame (10–14 words)**: *La question de [sujet] suscite des avis partagés.*\n2. **View 1 + Contrast link + View 2 (30–40 words)**: *D’un côté, [auteur 1] souligne [bénéfices] ; à l’inverse, [auteur 2] met en garde contre [risques].*\nKeep **alors que** / **tandis que** inside one long sentence, or **En revanche** / **À l’inverse** to start a new sentence.',
          'Une partie 1 efficace tient en **deux ou trois phrases** :\n1. **Cadre du débat (10–14 mots)** : *La question de [sujet] suscite des avis partagés.*\n2. **Thèse 1 + opposition + Thèse 2 (30–40 mots)** : *D’un côté, [auteur 1] souligne [bénéfices] ; à l’inverse, [auteur 2] met en garde contre [risques].*\nPlacez **alors que** / **tandis que** au cœur d’une phrase, ou **En revanche** / **À l’inverse** en début de phrase.',
        ),
      ),
      trap(
        b('Three classic Part 1 pitfalls', 'Trois pièges classiques de la partie 1'),
        b(
          '1. **Word bloat (80+ words)**: leaves too little space for your own arguments within the 180-word ceiling.\n2. **Missing one document**: summarising only Doc 1 cuts your Task Completion mark.\n3. **Broken grammar after malgré**: write *malgré ses atouts*, NEVER *malgré qu’elle a des atouts*.',
          '1. **Synthèse trop longue (80+ mots)** : elle rogne l’espace nécessaire à votre avis dans le plafond de 180 mots.\n2. **Oubli d’un document** : ne résumer qu’un texte pénalise l’accomplissement de la tâche.\n3. **Faute après malgré** : écrivez *malgré ses atouts*, jamais *malgré qu’elle a des atouts*.',
        ),
      ),
      flash(
        b('Contrast & framing connectors', 'Connecteurs de contraste et d’ouverture'),
        [
          ['susciter des avis divergents', b('to spark differing views', 'provoquer des opinions opposées')],
          ['tandis que / alors que', b('whereas (clause connector)', 'marque l’opposition entre deux faits')],
          ['à l’inverse / en revanche', b('conversely / on the other hand', 'introduit l’avis contraire')],
          ['d’une part… d’autre part', b('on the one hand… on the other hand', 'structure deux volets équilibrés')],
          ['si + indicatif…, + proposition', b('while / even though…, (contrast)', 'concède un point avant de l’opposer')],
        ],
      ),
      mc(
        P.best,
        [
          'La réduction à quatre jours de travail divise. Tandis qu’une responsable RH y voit un gain de productivité et de fidélité, un dirigeant de PME craint l’épuisement des équipes et le coût de nouvelles embauches.',
          'La semaine de quatre jours est une question difficile. D’abord, Nadia écrit un texte optimiste sur la fatigue des trajets quotidiens. Ensuite, Julien écrit un texte pessimiste sur les magasins et la santé qui ferment.',
          'Certains aiment la semaine de quatre jours parce que les employés sont reposés, mais je pense que les petites entreprises vont souffrir financièrement.',
          'Il y a deux documents : le premier est pour et le second est contre parce que quarante heures en quatre jours c’est dur.',
        ],
        {
          fr: 'Quelle synthèse de partie 1 respecte le mieux les 40–60 mots, la neutralité et la réécriture ?',
          explain: b('It frames the debate in 7 words, balances both theses in 31 words (38 total—or 45 with an added clause), uses zero quotes and zero « je ».', 'Cadre net, deux thèses mises en regard avec « tandis que », zéro citation ni pronom personnel.'),
        },
      ),
      gap(
        P.completeText,
        'La place du téléphone au lycée ___ les acteurs éducatifs. Si la proviseure ___ son interdiction pour préserver l’attention, un enseignant ___ de former les élèves plutôt que de bannir l’outil.',
        [['divise'], ['défend'], ['préconise']],
        {
          choices: [
            ['divise', 'accorde', 'oublie'],
            ['défend', 'évite', 'craint'],
            ['préconise', 'interdit', 'subit'],
          ],
          explain: b('diviser = split opinion; défendre = advocate; préconiser = recommend.', 'On oppose « défendre une interdiction » et « préconiser une formation ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['préconiser une approche', b('to advocate / recommend an approach', 'recommander une solution')],
          ['nuire à la concentration', b('to harm concentration', 'gêner l’attention')],
          ['un outil pédagogique', b('a teaching tool', 'moyen utilisé pour enseigner')],
          ['démontrer des limites', b('to reveal limitations', 'montrer des points faibles')],
        ],
      ),
      ord(
        P.order,
        'Si la direction prône l’interdiction, un professeur préfère l’éducation numérique.',
        {
          tr: b('While management advocates a ban, a teacher prefers digital education.', 'Si la direction prône l’interdiction, un professeur préfère l’éducation numérique.'),
          extra: ['malgré'],
          explain: b('Si + clause 1, + clause 2 sets up a clean B2 contrast without « mais ».', '« Si…, … » permet d’opposer deux avis avec élégance sans répéter « mais ».'),
        },
      ),
      write(
        b('Write Part 1 synthesis only (40–60 words)', 'Rédiger uniquement la partie 1 (40–60 mots)'),
        b('Synthesise DOC_B1 (Claire, principal: banning phones improves focus, reading and cuts cyberbullying) and DOC_B2 (Thomas, teacher: banning delays responsibility; better to teach digital literacy in class) in 40–60 words with zero copying and no personal opinion.', 'Synthétisez le document 1 (Claire, proviseure : l’interdiction améliore attention, lecture et climat) et le document 2 (Thomas, professeur : mieux vaut éduquer à l’usage numérique en cours) en 40 à 60 mots, sans recopier ni donner votre avis.'),
        40,
        60,
        [
          b('Strict word count between 40 and 60 words', 'Longueur stricte entre 40 et 60 mots'),
          b('Both Claire’s and Thomas’s viewpoints fairly covered', 'Les deux points de vue fidèlement résumés'),
          b('Neutral tone (no je) and reformulated phrasing', 'Ton neutre (zéro « je ») et vocabulaire reformulé'),
        ],
        'L’interdiction du téléphone portable au lycée suscite des avis opposés. Alors qu’une cheffe d’établissement y voit un moyen efficace d’améliorer la concentration, la lecture et le climat scolaire, un enseignant estime au contraire qu’une simple sanction reste inefficace et préconise d’intégrer cet outil aux cours pour responsabiliser les jeunes.',
        {
          phrases: ['suscite des avis opposés', 'Alors qu’une cheffe d’établissement…', 'estime au contraire que…', 'préconise de…'],
        },
      ),
    ],
    [
      b('Use a tight 2–3 sentence structure (frame + contrast) so Part 1 stays around 45–55 words.', 'Limitez la partie 1 à 2 ou 3 phrases (cadre + opposition) pour rester entre 45 et 55 mots.'),
      b('Link views cleanly using alors que, tandis que, si…, or à l’inverse.', 'Reliez les avis avec alors que, tandis que, si… ou à l’inverse.'),
      b('Keep word budget free for Part 2, where two-thirds of your argumentation lives.', 'Préservez votre marge de mots pour la partie 2, qui porte l’essentiel de votre argumentation.'),
    ],
    [
      ['susciter des avis opposés', b('to spark opposing views', 'provoquer des positions contraires')],
      ['préconiser', b('to advocate / recommend', 'recommander vivement')],
      ['prôner', b('to champion / advocate', 'défendre publiquement une idée')],
      ['responsabiliser', b('to foster responsibility', 'rendre plus autonome et réfléchi')],
    ],
  ),

  lesson(
    C,
    3,
    ['tcf2-b2-stance-and-capstone', 'tcf2-b2-prise-de-position-finale'],
    b('Pivoting to your stance & full Task 3', 'Enchaîner sur son avis et tâche 3 complète'),
    b('Transition smoothly into Part 2, develop two sharp B2 arguments with examples, and complete a full Task 3.', 'Passer avec aisance à la partie 2, développer deux arguments B2 illustrés et réussir la tâche 3 complète.'),
    [
      b('Mark the shift from Part 1 to Part 2 with a blank line and clean pivot', 'Marquer le passage à la partie 2 par un saut de ligne et une transition nette'),
      b('Develop two arguments supported by concrete examples and one balanced nuance', 'Développer deux arguments illustrés et une concession nuancée'),
      b('Write a complete 135–175 word Task 3 text respecting the 40–60 + 90–115 split', 'Rédiger une tâche 3 complète de 135 à 175 mots respectant l’équilibre des deux parties'),
    ],
    13,
    [
      exam(
        b('Balancing Part 1 and Part 2 for B2–C1 scores', 'Équilibrer partie 1 et partie 2 pour viser B2–C1'),
        b(
          'Leave **one blank line** between Part 1 and Part 2 so the examiner sees the structure immediately. Aim for:\n• **Part 1 (45–55 words)**: neutral synthesis of both texts.\n• **Part 2 (90–115 words)**: clear position (*Pour ma part, je rejoins…*), **Argument 1 + brief concrete example**, **Argument 2**, **Nuance** (*Certes…, toutefois…*), and a **crisp concluding sentence**.\nTotal: **140–170 words** — right in the sweet spot of 120–180.',
          'Sautez **une ligne blanche** entre la partie 1 et la partie 2 pour rendre le plan lisible. Visez :\n• **Partie 1 (45–55 mots)** : synthèse neutre des deux textes.\n• **Partie 2 (90–115 mots)** : position claire (*Pour ma part, je partage…*), **Argument 1 + exemple concret**, **Argument 2**, **Nuance** (*Certes…, toutefois…*) et **conclusion nette**.\nTotal : **140 à 170 mots**, au cœur de la fourchette 120–180.',
        ),
      ),
      tip(
        b('High-impact Part 2 transitions & nuances', 'Transitions efficaces et nuances pour la partie 2'),
        b(
          'Open Part 2 briskly: **Pour ma part, je partage plutôt le point de vue de…** or **Quant à moi, il me semble préférable de…**.\nAdd nuance in one line: **Certes, [concession], mais il convient de [condition]**, or **à condition que + subjonctif**.',
          'Lancez la partie 2 sans lourdeur : **Pour ma part, je rejoins plutôt l’analyse de…** ou **Quant à moi, il me semble préférable de…**.\nAjoutez une nuance brève : **Certes, [concession], mais il convient de [condition]**, ou **à condition que + subjonctif**.',
        ),
      ),
      flash(
        b('Part 2 stance & argumentation phrases', 'Formules d’opinion et d’argumentation (partie 2)'),
        [
          ['Pour ma part, je rejoins…', b('For my part, I agree with…', 'Quant à moi, je partage l’avis de…')],
          ['En premier lieu / Par ailleurs', b('First of all / Furthermore', 'Marqueurs nets d’enchaînement')],
          ['À titre d’exemple', b('By way of example', 'Introduit une illustration concrète')],
          ['à condition que + subjonctif', b('provided that (+ subjunctive)', 'pose une exigence précise')],
          ['En définitive', b('Ultimately / All things considered', 'introduit la conclusion finale')],
        ],
      ),
      mc(
        P.best,
        [
          'Pour ma part, je rejoins la position de Thomas : la prohibition totale ne fait que reporter le problème hors de l’école.',
          'Maintenant je vais donner mon avis personnel dans la deuxième partie : j’aime les téléphones.',
          'Selon moi, Claire a 100 % tort et son idée est vraiment mauvaise pour les lycéens.',
          'En conclusion, il y a du bon et du mauvais dans ces deux textes intéressants.',
        ],
        {
          fr: 'Quelle phrase d’ouverture lance le mieux la partie 2 après la synthèse ?',
          explain: b('It states a clear stance immediately and gives a concise rationale without meta-commentary.', 'Elle pose clairement l’avis dès le premier mot sans phrase passe-partout.'),
        },
      ),
      sort(
        b('Sort each sentence into Part 1 (Neutral synthesis) or Part 2 (Personal stance).', 'Classez chaque phrase : partie 1 (synthèse neutre) ou partie 2 (avis personnel).'),
        [b('Part 1 (Neutral synthesis)', 'Partie 1 (synthèse neutre)'), b('Part 2 (Personal stance)', 'Partie 2 (avis personnel)')],
        [
          ['Deux visions s’opposent quant à la présence du téléphone au lycée.', 0],
          ['À mon sens, interdire sans éduquer crée un effet de manque contre-productif.', 1],
          ['D’après la proviseure, l’absence d’écrans favorise les échanges en cour de récréation.', 0],
          ['Certes, des dérives existent, mais un cadre pédagogique reste préférable.', 1],
          ['Dans mon ancien lycée, un atelier d’analyse de l’information a porté ses fruits.', 1],
        ],
      ),
      gap(
        P.completeText,
        '___, des règles strictes s’imposent en classe ; ___, exclure totalement l’outil numérique priverait les jeunes d’un apprentissage citoyen, à ___ qu’un encadrement clair soit fixé.',
        [['Certes'], ['néanmoins'], ['condition']],
        {
          choices: [
            ['Certes', 'Alors que', 'Pourtant'],
            ['néanmoins', 'puisque', 'afin'],
            ['condition', 'cause', 'raison'],
          ],
          explain: b('Certes…, néanmoins… builds a balanced B2 concession, followed by à condition que + subjunctive (soit fixé).', 'Certes… néanmoins… forme une concession équilibrée, suivie de « à condition que + subjonctif ».'),
        },
      ),
      ord(
        P.order,
        'En définitive, responsabiliser les élèves vaut mieux qu’une interdiction générale.',
        {
          tr: b('Ultimately, empowering students is better than a blanket ban.', 'En définitive, responsabiliser les élèves vaut mieux qu’une interdiction générale.'),
          extra: ['car'],
          explain: b('En définitive, + responsabiliser les élèves + vaut mieux qu’une interdiction générale.', 'En définitive, + responsabiliser les élèves + vaut mieux qu’une interdiction générale.'),
        },
      ),
      write(
        b('Capstone: Full TCF Task 3 (135–175 words)', 'Défi final : tâche 3 complète du TCF (135–175 mots)'),
        b('Using DOC_B1 (Claire: ban phones at lycée) and DOC_B2 (Thomas: educate in class rather than ban), write a complete Task 3 essay (135–175 words): Paragraph 1 = neutral 40–55 word synthesis; blank line; Paragraph 2 = your clear stance, two arguments, one concrete example, a brief nuance, and a conclusion.', 'À partir des documents 1 et 2 sur le téléphone au lycée, rédigez une tâche 3 complète (135–175 mots) : §1 = synthèse neutre de 40 à 55 mots ; ligne blanche ; §2 = votre avis argumenté (deux arguments, un exemple concret, une nuance et une conclusion).'),
        135,
        175,
        [
          b('Part 1: neutral synthesis of both views (40–55 words, zero copying)', 'Partie 1 : synthèse neutre des deux avis (40–55 mots, sans recopier)'),
          b('Blank line separating Part 1 and Part 2', 'Ligne blanche séparant clairement les deux parties'),
          b('Part 2: clear stance, 2 arguments, 1 example, nuance & conclusion (total 135–175 words)', 'Partie 2 : avis net, 2 arguments, 1 exemple, nuance et conclusion (total 135–175 mots)'),
        ],
        'La présence du téléphone portable au lycée suscite des avis divergents. Tandis qu’une proviseure défend son interdiction pour préserver l’attention, la lecture et le climat scolaire, un enseignant privilégie plutôt l’accompagnement éducatif afin d’apprendre aux jeunes à maîtriser leurs usages numériques.\n\nPour ma part, je rejoins plutôt la position de Thomas. En premier lieu, bannir cet appareil au lycée ne prépare nullement les adolescents à s’auto-réguler dès qu’ils franchissent le portail ou entrent à l’université. Par ailleurs, cet outil facilite la recherche critique et la coopération en classe. Dans mon ancien établissement, par exemple, un projet hebdomadaire permettait aux élèves de vérifier des rumeurs en ligne sur leurs propres téléphones. Certes, un règlement ferme reste indispensable pendant les cours magistraux et les examens. En définitive, mieux vaut éduquer les élèves à un usage réfléchi que d’imposer une interdiction illusoire.',
        {
          phrases: ['suscite des avis divergents', 'Pour ma part, je rejoins…', 'En premier lieu… Par ailleurs…', 'Certes… En définitive…'],
        },
      ),
    ],
    [
      b('Separate Part 1 (40–60 words) and Part 2 (90–120 words) with a blank line.', 'Séparez clairement la partie 1 (40–60 mots) et la partie 2 (90–120 mots) par une ligne blanche.'),
      b('Support your stance with two distinct reasons, one concrete scene, and one nuanced condition.', 'Appuyez votre opinion sur deux raisons distinctes, un exemple concret et une nuance.'),
      b('Count your total words carefully to finish comfortably inside 120–180 words.', 'Comptez vos mots pour rester solidement dans la plage officielle de 120 à 180 mots.'),
    ],
    [
      ['s’auto-réguler', b('to self-regulate', 'contrôler soi-même ses habitudes')],
      ['un usage réfléchi', b('thoughtful / mindful use', 'utilisation maîtrisée et critique')],
      ['illusoire', b('illusory / unrealistic', 'qui donne une fausse impression de solution')],
      ['porter ses fruits', b('to bear fruit / pay off', 'donner de bons résultats')],
    ],
  ),
];

export default lessons;
