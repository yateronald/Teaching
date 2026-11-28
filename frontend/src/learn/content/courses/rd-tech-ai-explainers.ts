import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French tech coverage blends everyday terms like le numérique and les données personnelles with sharp debates on algorithms, privacy, and generative AI. Read accessible explainers to master French digital vocabulary and follow nuanced arguments at B1 level.',
    'La presse numérique française mêle des termes courants comme le numérique et les données personnelles aux débats sur les algorithmes, la vie privée et l’IA générative. Lisez des articles de vulgarisation pour maîtriser ce lexique au niveau B1.',
  ),
  outcomes: [
    b('Decode French digital terms instead of guessing English loanwords', 'Comprendre les équivalents français du vocabulaire numérique'),
    b('Read explainers on recommendation algorithms, profiling, and attention feeds', 'Lire des articles sur les algorithmes de recommandation et le ciblage'),
    b('Follow privacy and RGPD rights articles about consent, cookies, and encryption', 'Suivre les explications sur le RGPD, le consentement et les traceurs'),
    b('Understand balanced articles on AI automation, reliability, and human oversight', 'Comprendre les enjeux d’automatisation, de fiabilité et de contrôle humain liés à l’IA'),
  ],
};

const ALGO_DOC: Doc = {
  look: 'article',
  title: b('Tech Explainer – How your feed chooses', 'Comprendre le numérique – Comment votre fil choisit'),
  text: 'Pourquoi voyons-nous tous des vidéos différentes ?\n\nDerrière chaque réseau social se cache un algorithme de recommandation. Pour capter notre attention, le programme mesure la durée de visionnage, les clics et les partages afin de prédire ce qui risque de nous retenir le plus longtemps.\n\nCe ciblage fin offre un confort réel : on découvre vite des sujets utiles. Mais les chercheurs rappellent un revers majeur : en favorisant les contenus émotionnels ou polarisants, ces systèmes créent parfois des bulles de filtre qui réduisent la diversité des points de vue.',
};

const RGPD_DOC: Doc = {
  look: 'notice',
  title: b('Privacy guide – Cookies & RGPD', 'Guide pratique – Traceurs et RGPD'),
  text: 'VOS DROITS NUMÉRIQUES EN UN COUP D’ŒIL\n\nEn Europe, le RGPD impose un consentement libre et éclairé avant d’activer des traceurs publicitaires (cookies). Le bouton « Tout refuser » doit être aussi simple d’accès que « Tout accepter ».\n\nPar ailleurs, toute personne peut demander l’effacement de ses données personnelles auprès d’un site marchand, ou vérifier quelles informations sont conservées. Attention toutefois : les cookies strictement nécessaires au panier d’achat ou à la sécurité restent actifs sans votre accord.',
};

const AI_DOC: Doc = {
  look: 'article',
  title: b('Workplace AI – Tool or replacement?', 'L’IA au travail : outil ou remplacement ?'),
  text: 'L’intelligence artificielle générative s’installe rapidement dans les rédactions, les bureaux d’études et les services clients. Selon une enquête publiée ce mois-ci, un salarié sur trois l’utilise déjà pour rédiger des brouillons ou résumer de longs rapports.\n\nPourtant, les spécialistes appellent à garder l’esprit critique : ces modèles produisent parfois des erreurs plausibles — appelées « hallucinations » — lorsqu’ils manquent de sources vérifiées. L’enjeu n’est donc pas seulement d’automatiser des tâches, mais de former les équipes à relire et vérifier chaque résultat.',
};

const C = 'rd-tech-ai-explainers';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['algorithms-and-recommendation-feeds', 'algorithmes-et-fils-d-actualite'],
    b('Algorithms & recommendation feeds', 'Algorithmes et fils d’actualité'),
    b('Follow how French explainers describe feeds, engagement tracking, and filter bubbles.', 'Comprendre comment la presse explique fils d’actualité, ciblage et bulles de filtre.'),
    [
      b('Learn official French tech terms such as le numérique, le ciblage, and la donnée', 'Maîtriser les termes clés : le numérique, le ciblage, la donnée'),
      b('Track cause-and-effect links in an explanatory article', 'Suivre les liens de cause à effet dans un article de vulgarisation'),
      b('Balance stated benefits against noted drawbacks (revers majeur)', 'Opposer avantages reconnus et limites soulignées (revers majeur)'),
    ],
    13,
    [
      card(
        b('French prefers its own digital vocabulary', 'Un vocabulaire numérique bien français'),
        b(
          'While English uses “digital”, “data”, and “social feed”, French press uses **le numérique**, **les données**, and **le fil d’actualité**. Notice how articles balance benefits (**un confort réel**) with downsides using **mais** and **un revers** (a flip side / drawback).',
          'Là où l’anglais parle de *digital*, *data* et *feed*, la presse française emploie **le numérique**, **les données** et **le fil d’actualité**. Repérez aussi comment un article nuance : il accorde **un confort réel**, puis introduit **un revers** (un aspect négatif).',
        ),
        {
          ex: [
            ['Le numérique transforme nos habitudes d’information.', 'Digital technology is reshaping how we get news.'],
            ['L’algorithme mesure la durée de visionnage.', 'The algorithm measures watch duration.'],
            ['Ce système présente toutefois un revers majeur.', 'This system nevertheless has a major downside.'],
          ],
        },
      ),
      flash(
        b('Digital feed vocabulary', 'Lexique du fil numérique'),
        [
          ['le numérique', b('digital tech / digital sphere', 'domaine des technologies informatiques')],
          ['le fil d’actualité', b('news feed', 'flux de publications à l’écran')],
          ['le ciblage', b('targeting (profiling)', 'sélection précise d’un public')],
          ['la durée de visionnage', b('watch time', 'temps passé à regarder une vidéo')],
          ['une bulle de filtre', b('filter bubble', 'enfermement dans des idées similaires')],
        ],
      ),
      doc(
        ALGO_DOC,
        b('What signals does the algorithm track to keep users watching?', 'Quels signaux l’algorithme mesure-t-il pour retenir l’utilisateur ?'),
        [
          b('Watch duration, clicks, and shares', 'La durée de visionnage, les clics et les partages'),
          b('Only the user’s age and home city', 'Uniquement l’âge et la ville de l’utilisateur'),
          b('Whether the video has subtitles in French', 'La présence de sous-titres en français'),
          b('How many researchers work at the company', 'Le nombre de chercheurs dans l’entreprise'),
        ],
        {
          explain: b('The text states it measures « la durée de visionnage, les clics et les partages ».', 'L’article précise : « le programme mesure la durée de visionnage, les clics et les partages ».'),
        },
      ),
      doc(
        ALGO_DOC,
        b('What drawback do researchers point out?', 'Quel revers majeur les chercheurs signalent-ils ?'),
        [
          b('Emotional or polarising posts can narrow the variety of viewpoints.', 'Les contenus émotionnels ou polarisants réduisent la diversité des points de vue.'),
          b('Videos take too long to load on mobile networks.', 'Les vidéos mettent trop de temps à charger sur mobile.'),
          b('Algorithms ignore every click a user makes.', 'Les algorithmes ignorent tous les clics de l’utilisateur.'),
          b('Users never find any useful topics on social media.', 'Les internautes ne trouvent jamais de sujets utiles.'),
        ],
        {
          explain: b('By boosting emotional or polarising content, feeds create « des bulles de filtre qui réduisent la diversité des points de vue ».', 'En favorisant les contenus polarisants, ces systèmes créent des bulles de filtre.'),
        },
      ),
      pairs(
        P.match,
        [
          ['capter l’attention', b('to capture attention', 'retenir l’intérêt du public')],
          ['prédire', b('to predict', 'anticiper d’avance')],
          ['polarisant', b('polarising / divisive', 'qui divise fortement les opinions')],
          ['un revers', b('a flip side / setback', 'le côté négatif d’une chose')],
        ],
      ),
      sort(
        b('Sort each phrase from the explainer: Positive effect or Risk / Limit?', 'Classez chaque idée de l’article : atout ou risque ?'),
        [b('Benefit / Comfort', 'Atout / Confort'), b('Risk / Drawback', 'Risque / Revers')],
        [
          ['Découvrir vite des sujets utiles', 0],
          ['Adapter le fil aux goûts personnels', 0],
          ['Favoriser les contenus polarisants', 1],
          ['Créer des bulles de filtre', 1],
          ['Réduire la diversité des opinions', 1],
        ],
      ),
      gap(
        P.complete,
        'Pour ___ notre attention, l’algorithme privilégie les vidéos qui nous retiennent le plus ___.',
        [['capter'], ['longtemps']],
        {
          choices: [
            ['capter', 'réduire', 'effacer'],
            ['longtemps', 'divers', 'faible'],
          ],
          explain: b('Capter l’attention = capture attention; le plus longtemps = for the longest time.', 'Capter notre attention et nous retenir le plus longtemps résument la logique du fil.'),
        },
      ),
      ord(
        P.order,
        'Les bulles de filtre réduisent la diversité des points de vue.',
        {
          tr: 'Filter bubbles reduce the diversity of viewpoints.',
          extra: ['ciblage'],
          explain: b('Les bulles de filtre + réduisent + la diversité des points de vue.', 'Les bulles de filtre + réduisent + la diversité des points de vue.'),
        },
      ),
    ],
    [
      b('le numérique = digital tech; les données = data; le ciblage = targeting.', 'le numérique = monde digital ; les données = data ; le ciblage = sélection ciblée.'),
      b('Explainers frequently pair a concession (offre un confort réel) with Mais… un revers.', 'Les articles opposent souvent un avantage reconnu à un revers introduit par mais.'),
      b('bulle de filtre = filter bubble narrowing exposure to opposing views.', 'bulle de filtre = enfermement dans des contenus qui confirment nos goûts.'),
    ],
    [
      ['le numérique', b('digital technology', 'monde des outils numériques')],
      ['le ciblage', b('targeting', 'sélection précise d’utilisateurs')],
      ['un revers', b('a downside / setback', 'conséquence négative')],
      ['la bulle de filtre', b('filter bubble', 'isolement informationnel')],
    ],
  ),

  lesson(
    C,
    2,
    ['privacy-cookies-and-digital-rights', 'confidentialite-cookies-et-donnees'],
    b('Privacy, cookies & digital rights', 'Confidentialité, cookies et droits'),
    b('Read French privacy notices, RGPD consent rules, and cookie exceptions cleanly.', 'Lire les encadrés de confidentialité, les règles du RGPD et les exceptions aux cookies.'),
    [
      b('Know key privacy terms: RGPD, consentement éclairé, and traceurs', 'Comprendre les termes RGPD, consentement éclairé et traceurs'),
      b('Distinguish optional ad trackers from strictly necessary cookies', 'Distinguer traceurs publicitaires et cookies strictement nécessaires'),
      b('Read user rights such as droit à l’effacement', 'Repérer le droit de demander l’effacement des données'),
    ],
    13,
    [
      culture(
        b('RGPD & CNIL in French digital life', 'Le RGPD et la CNIL au quotidien'),
        b(
          'In France, privacy debates revolve around **le RGPD** (*Règlement général sur la protection des données* — GDPR) enforced by **la CNIL**. That is why French websites must display **« Tout refuser »** right beside **« Tout accepter »**, and why French prefers **traceurs** alongside *cookies*.',
          'En France, la protection de la vie privée s’appuie sur le **RGPD** (*Règlement général sur la protection des données*), contrôlé par la **CNIL**. C’est pourquoi les sites doivent placer **« Tout refuser »** au même niveau que **« Tout accepter »**, et parlent souvent de **traceurs**.',
        ),
      ),
      doc(
        RGPD_DOC,
        b('According to the notice, how easy must it be to refuse ad cookies?', 'Selon ce guide, à quel point doit-il être facile de refuser les cookies publicitaires ?'),
        [
          b('Just as simple as clicking « Tout accepter »', 'Aussi simple que de cliquer sur « Tout accepter »'),
          b('Only possible after emailing the merchant', 'Possible seulement par courriel au site marchand'),
          b('Available only to paid subscribers', 'Réservé aux clients ayant un compte payant'),
          b('Locked inside the browser’s developer settings', 'Caché dans les réglages avancés du navigateur'),
        ],
        {
          explain: b('The text states: « Le bouton “Tout refuser” doit être aussi simple d’accès que “Tout accepter”. »', 'Le guide rappelle que « Tout refuser » doit être aussi facile d’accès que « Tout accepter ».'),
        },
      ),
      doc(
        RGPD_DOC,
        b('Which cookies remain active even without your explicit consent?', 'Quels cookies restent actifs même sans votre accord explicite ?'),
        [
          b('Those strictly needed for the shopping basket and site security', 'Ceux strictement nécessaires au panier d’achat et à la sécurité'),
          b('Advertising trackers used by partner brands', 'Les traceurs publicitaires de sites partenaires'),
          b('Social-media sharing widgets', 'Les boutons de partage vers les réseaux sociaux'),
          b('All cookies placed by online merchants for 12 months', 'Tous les traceurs déposés pendant douze mois'),
        ],
        {
          explain: b('The final sentence notes cookies « strictement nécessaires au panier d’achat ou à la sécurité restent actifs sans votre accord ».', 'La fin du texte précise cette exception pour le panier d’achat et la sécurité.'),
        },
      ),
      flash(
        b('Privacy & RGPD words', 'Mots clés de la vie privée'),
        [
          ['le consentement', b('consent / agreement', 'accord donné librement')],
          ['éclairé', b('informed (clear and explained)', 'donné en comprenant les conséquences')],
          ['un traceur', b('a tracker / cookie', 'fichier qui suit la navigation')],
          ['l’effacement (m.)', b('deletion / erasure', 'suppression complète des données')],
          ['un site marchand', b('an e-commerce site', 'boutique en ligne')],
        ],
      ),
      pairs(
        P.match,
        [
          ['données personnelles', b('personal data', 'informations qui identifient une personne')],
          ['en un coup d’œil', b('at a glance', 'résumé rapide à lire')],
          ['panier d’achat', b('shopping basket / cart', 'liste d’articles avant paiement')],
          ['sans votre accord', b('without your consent', 'sans autorisation préalable')],
        ],
      ),
      gap(
        P.complete,
        'Le RGPD exige un ___ éclairé avant d’activer les ___ publicitaires.',
        [['consentement'], ['traceurs']],
        {
          choices: [
            ['consentement', 'effacement', 'panier'],
            ['traceurs', 'marchands', 'boutons'],
          ],
          explain: b('Informed consent = consentement éclairé; ad trackers = traceurs publicitaires.', 'Le RGPD impose un consentement éclairé avant d’activer les traceurs.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('moreover / furthermore', 'de plus / par ailleurs'),
          b('nevertheless / however', 'cependant / malgré tout'),
          b('on the contrary', 'au contraire'),
          b('for this single reason', 'uniquement pour cette cause'),
        ],
        {
          fr: 'Par ailleurs, toute personne peut demander l’effacement…',
          explain: b('Par ailleurs introduces an additional right or parallel point.', 'Par ailleurs ajoute une information complémentaire sur un autre plan.'),
        },
      ),
      ord(
        P.order,
        'Toute personne peut demander la suppression de ses données.',
        {
          tr: 'Anyone can request the deletion of their data.',
          extra: ['panier'],
          explain: b('Toute personne + peut demander + la suppression de ses données.', 'Toute personne + peut demander + la suppression de ses données.'),
        },
      ),
    ],
    [
      b('RGPD governs consent (consentement éclairé) and data deletion (effacement).', 'Le RGPD encadre le consentement éclairé et le droit à l’effacement.'),
      b('traceurs = trackers/cookies; site marchand = online retailer.', 'traceurs = cookies ; site marchand = site de vente en ligne.'),
      b('Strictly necessary security/basket cookies remain exempt from opt-in.', 'Les traceurs indispensables à la sécurité ou au panier restent exemptés.'),
    ],
    [
      ['le consentement', b('consent', 'accord libre et explicite')],
      ['un traceur', b('tracker / cookie', 'outil de suivi en ligne')],
      ['l’effacement', b('erasure / deletion', 'suppression définitive')],
      ['par ailleurs', b('moreover / besides', 'de plus')],
    ],
  ),

  lesson(
    C,
    3,
    ['ai-automation-and-the-workplace', 'ia-automatisation-et-metiers'],
    b('AI, automation & critical reading', 'IA, automatisation et esprit critique'),
    b('Read balanced French articles on generative AI adoption, errors, and human verification.', 'Lire des articles nuancés sur l’IA générative au travail, ses erreurs et la relecture humaine.'),
    [
      b('Follow survey figures like un salarié sur trois in tech reporting', 'Repérer des données chiffrées comme un salarié sur trois'),
      b('Understand cautions around plausible errors (erreurs plausibles) and hallucinations', 'Comprendre les alertes sur les erreurs plausibles et hallucinations'),
      b('Write a concise B1 paragraph weighing a digital tool’s benefits and risks', 'Rédiger un paragraphe B1 pesant avantages et limites d’un outil numérique'),
    ],
    13,
    [
      trap(
        b('« Plausible » does not mean reliable!', '« Plausible » ne veut pas dire exact !'),
        b(
          'In French AI coverage, **plausible** means *convincing-looking on the surface*—even when completely invented! Contrast **fiable** (reliable) with **plausible** (sounds believable), and look for **esprit critique** (critical thinking) and **vérifier les sources**.',
          'Dans les articles sur l’IA, **plausible** signifie qui a *l’apparence du vrai*, même quand c’est inventé ! Distinguez **fiable** (digne de confiance) de **plausible**, et repérez **l’esprit critique** et la vérification des sources.',
        ),
      ),
      doc(
        AI_DOC,
        b('How are one in three employees already using generative AI according to the survey?', 'Comment un salarié sur trois utilise-t-il déjà l’IA générative selon l’enquête ?'),
        [
          b('To draft rough texts or summarise long reports', 'Pour rédiger des brouillons ou résumer de longs rapports'),
          b('To replace every human proofreader automatically', 'Pour remplacer automatiquement tous les relecteurs humains'),
          b('To verify official legal sources without reading them', 'Pour valider des sources officielles sans les lire'),
          b('To block spam cookies on news websites', 'Pour bloquer les traceurs publicitaires sur les sites'),
        ],
        {
          explain: b('The article states: « pour rédiger des brouillons ou résumer de longs rapports ».', 'Le texte cite deux usages : rédiger des brouillons et résumer de longs rapports.'),
        },
      ),
      doc(
        AI_DOC,
        b('What solution do specialists highlight at the end of the article?', 'Quelle priorité les spécialistes soulignent-ils à la fin de l’article ?'),
        [
          b('Training staff to proofread and verify every output', 'Former les équipes à relire et vérifier chaque résultat'),
          b('Banning all drafts written with digital tools', 'Interdire tous les brouillons rédigés sur ordinateur'),
          b('Replacing customer support completely by next month', 'Remplacer tout le service client dès le mois prochain'),
          b('Ignoring missing sources if the text sounds confident', 'Ignorer l’absence de sources si le texte paraît sûr'),
        ],
        {
          explain: b('The final sentence stresses « former les équipes à relire et vérifier chaque résultat ».', 'La conclusion insiste sur la formation des équipes pour relire et vérifier chaque résultat.'),
        },
      ),
      sort(
        b('Sort each AI aspect into Useful Gain or Limit / Vigilance.', 'Classez chaque élément : gain pratique ou limite à surveiller ?'),
        [b('Useful gain', 'Gain pratique'), b('Limit / Vigilance', 'Limite / Vigilance')],
        [
          ['Rédiger rapidement un premier brouillon', 0],
          ['Résumer un long rapport en quelques secondes', 0],
          ['Produire des erreurs plausibles', 1],
          ['Manquer de sources vérifiées', 1],
          ['Relire attentivement avant diffusion', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['un brouillon', b('a rough draft', 'première version provisoire d’un texte')],
          ['l’esprit critique', b('critical thinking', 'capacité d’analyser et douter à bon escient')],
          ['automatiser', b('to automate', 'confier une tâche répétitive à une machine')],
          ['un salarié sur trois', b('one in three employees', 'environ 33 % des travailleurs')],
        ],
      ),
      gap(
        P.complete,
        'Même si une réponse semble ___, il faut garder l’___ critique et vérifier les sources.',
        [['plausible'], ['esprit']],
        {
          choices: [
            ['plausible', 'vérifiée', 'automatisée'],
            ['esprit', 'brouillon', 'enjeu'],
          ],
          explain: b('Plausible = believable-looking; esprit critique = critical thinking.', 'Plausible = d’apparence crédible ; esprit critique = vigilance intellectuelle.'),
        },
      ),
      dlg(
        b('Discussing an AI draft at the office', 'Discuter d’un brouillon produit par IA'),
        b('Nadia and Rémi review a report summary generated by an AI tool.', 'Nadia et Rémi relisent le résumé d’un rapport généré par une IA.'),
        [['Rémi', 'm'], ['Nadia', 'f']],
        [
          [0, 'Le résumé généré ce matin est super bien écrit, on peut l’envoyer tout de suite au client ?', 'The summary generated this morning reads really well—can we send it to the client right away?'],
          [1, {
            options: [
              'Attention, le texte paraît plausible mais il faut vérifier les chiffres et les sources avant.',
              'Oui, les modèles génératifs ne font jamais d’hallucinations.',
              'Non, les brouillons ne servent jamais dans un bureau.',
            ],
            explain: b('Plausible-sounding text still requires checking figures and sources against hallucinations.', 'Un texte fluide peut cacher des erreurs plausibles : il faut vérifier les données.'),
          }],
          [0, 'Tu as raison ! Je vais relire les tableaux originaux et corriger les deux chiffres douteux.', 'You’re right! I’ll double-check the original tables and fix the two questionable numbers.'],
          [1, 'Parfait, c’est comme ça que l’outil nous fait gagner du temps sans risque.', 'Great, that’s how the tool saves us time safely.'],
        ],
      ),
      write(
        b('Weigh a tech tool in 40–65 words', 'Pesez les effets d’un outil numérique en 40–65 mots'),
        b('Write 40–65 words on either recommendation algorithms or workplace AI. Mention one real benefit, one clear risk (bulle de filtre, données, or erreurs plausibles), and one practical precaution.', 'Écrivez 40 à 65 mots sur les algorithmes ou l’IA au travail. Citez un avantage concret, un risque précis (bulle de filtre, données ou erreurs plausibles) et une précaution utile.'),
        40,
        65,
        [
          b('State one concrete benefit', 'Présenter un avantage concret'),
          b('Introduce a nuanced drawback with pourtant or mais', 'Nuancer avec pourtant ou mais pour citer un risque'),
          b('Conclude with a practical human safeguard', 'Conclure par une bonne pratique humaine'),
        ],
        'L’IA générative aide beaucoup à rédiger des brouillons ou à résumer de longs textes. Pourtant, ces outils produisent parfois des erreurs plausibles sans sources fiables. Il faut donc garder son esprit critique et toujours relire chaque information avant de la publier.',
      ),
    ],
    [
      b('plausible ≠ exact: generative AI can sound convincing while inventing facts.', 'plausible ≠ exact : une réponse fluide peut contenir des hallucinations.'),
      b('Key verbs: rédiger un brouillon, résumer, automatiser, vérifier.', 'Verbes clés : rédiger un brouillon, résumer, automatiser, vérifier.'),
      b('Pourtant and l’enjeu n’est pas seulement… signal balanced press conclusions.', 'Pourtant et l’enjeu n’est pas seulement… annoncent les conclusions nuancées.'),
    ],
    [
      ['un brouillon', b('rough draft', 'texte préparatoire')],
      ['plausible', b('plausible / believable-sounding', 'qui semble vrai sans preuve')],
      ['l’esprit critique', b('critical thinking', 'jugement indépendant et attentif')],
      ['l’enjeu', b('the key challenge / stake', 'ce qui est en jeu')],
    ],
  ),
];

export default lessons;
