import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Reach C1 mastery in TEF Expression Orale Section B when the examiner acts as a stubborn friend who rejects your first two solutions on budget, schedule, or value. Master the full Acknowledge-Reframe-Resolve cycle using C1 concessive structures (j’entends bien que + subjunctive, quand bien même, en contrepartie, à défaut de) and creative Plan B and Plan C compromises without ever losing warmth or tu fluency.',
    'Atteignez le niveau C1 en section B de l’expression orale du TEF lorsque l’examinateur incarne un ami particulièrement tenace qui refuse vos deux premières solutions. Maîtrisez la boucle complète Reconnaître-Recadrer-Résoudre grâce aux structures concessives C1 (j’entends bien que + subjonctif, quand bien même, en contrepartie, à défaut de) et construisez des compromis intelligents (plan B et plan C) sans perdre la chaleur du tutoiement.',
  ),
  outcomes: [
    b('Apply Acknowledge-Reframe-Resolve dynamically across multiple consecutive rejections', 'Enchaîner Reconnaître-Recadrer-Résoudre avec agilité lors de refus successifs'),
    b('Reframe upfront sticker price into net savings, installment value, or shared pass benefits', 'Recadrer un coût apparent en économie nette, paiement étalé ou formule partagée'),
    b('Wield C1 concessive and hypothetical clauses naturally in spoken tu persuasion', 'Manier naturellement les tournures concessives et hypothétiques C1 à l’oral en tutoiement'),
    b('Co-design reversible Plan B and Plan C compromises that turn stubborn friends into allies', 'Négocier des plans B et C réalistes et réversibles qui rallient un ami sceptique'),
  ],
};

const DOC_AD_ATELIER_CUISINE_PRO: Doc = {
  look: 'ad',
  title: b('Annonce : Atelier Zéro Gaspi & Batch Cooking - Bruxelles', 'Annonce : Atelier Zéro Gaspi & Batch Cooking - Bruxelles'),
  text: 'ATELIER CUISINE ZÉRO GASPI & BATCH COOKING (IXELLES, BRUXELLES)\nQuatre séances du mardi soir (19 h - 21 h 30) : apprenez à préparer cinq repas en deux heures.\n• Tarif : 180 € tout compris (ingrédients bio, fiches recettes et bocaux réutilisables inclus)\n• Paiement possible en trois mensualités sans frais (60 € / mois)\n• Économie moyenne constatée par les anciens participants : 120 € par mois sur les courses et plats livrés.',
};

const DOC_PAGE_ABONNEMENT_CULTURE: Doc = {
  look: 'page',
  title: b('Offre en ligne : Pass Scène & Musées Illimités - Montréal', 'Offre en ligne : Pass Scène & Musées Illimités - Montréal'),
  text: 'PASS SCÈNE & MUSÉES ILLIMITÉS (MONTRÉAL)\nAccès libre à 18 salles de théâtre, cinémas d’auteur et musées toute l’année.\n• 35 $ par mois, résiliable sans frais dès la fin du deuxième mois\n• Avantage duo : chaque titulaire peut inviter un ami à demi-tarif sur toutes les sorties\n• Option pause estivale de deux mois sans aucune pénalité en cas d’absence.',
};

const DOC_ARTICLE_COUT_OPPORTUNITE: Doc = {
  look: 'article',
  title: b('Analyse conso : Coût apparent contre dépense cachée', 'Analyse conso : Coût apparent contre dépense cachée'),
  source: b('Cahiers Consommation & Budget', 'Cahiers Consommation & Budget'),
  text: 'POURQUOI LE PRIX AFFICHÉ FREINE PLUS QUE LES PETITES DÉPENSES INVISIBLES\nEn gestion budgétaire, un montant groupé de cent cinquante euros paraît dissuasif alors qu’on dépense souvent le double par petites touches hebdomadaires non planifiées. Raisonner en coût net après économies ou en essai plafonné réduit nettement la peur de perdre de l’argent.',
};

const DOC_AD_CLUB_LANGUES_INTENSIF: Doc = {
  look: 'ad',
  title: b('Annonce : Cercle Polyglotte - Paris 11e', 'Annonce : Cercle Polyglotte - Paris 11e'),
  text: 'CERCLE POLYGLOTTE - PARIS 11e (ATELIERS SOIRÉE & SAMEDI)\nPratique de l’espagnol, du portugais ou de l’italien autour de jeux de rôle concrets.\n• Formule à la carte (18 € la séance sans engagement) OU forfait trimestriel (140 € pour 10 séances)\n• Garantie satisfaction : forfait trimestriel remboursé au prorata si moins de trois séances vous conviennent\n• Report illimité des crédits en cas d’imprévu professionnel signalé 24 h avant.',
};

const DOC_EXAM_RENOVATION_VELO: Doc = {
  look: 'ad',
  title: b('Annonce type TEF : Coopérative Atelier Vélo Autonome', 'Annonce type TEF : Coopérative Atelier Vélo Autonome'),
  text: 'COOPÉRATIVE ATELIER VÉLO AUTONOME (NANTES / QUÉBEC)\nRéparez votre vélo vous-même avec l’appui de mécaniciens bénévoles et passionnés.\n• Cotisation annuelle : 75 € (ou 40 € tarif solidaire) donnant accès illimité à tout l’outillage pro\n• Pièces reconditionnées vendues à prix coûtant + ateliers guidés le jeudi soir ou le samedi matin\n• Première visite diagnostic gratuite sans obligation d’adhérer le jour même.',
};

const C = 'tef26-eob-06';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eob-06-l1-acknowledge-reframe-resolve-c1', 'tef26-eob-06-l1-reconnaitre-recadrer-resoudre-c1'],
    b('The C1 Acknowledge-Reframe-Resolve loop', 'La boucle Reconnaître-Recadrer-Résoudre au niveau C1'),
    b('Upgrade basic B2 replies into poised C1 persuasion that reframes price objections through net savings and real value.', 'Élever vos réponses B2 au rang C1 en recadrant une objection tarifaire par le coût net et la valeur réelle.'),
    [
      b('Understand how C1 Section B examiners test persistence beyond initial polite acceptance', 'Comprendre comment l’examinateur teste la persévérance au niveau C1 en multipliant les refus'),
      b('Use C1 concessive structures (j’entends bien que + subj., encore faut-il) smoothly in tu', 'Employer naturellement les concessions C1 avec subjonctif dans un échange amical'),
      b('Reframe a 180-euro upfront price into monthly savings and zero-fee installments', 'Recadrer un prix d’entrée de 180 € en économies mensuelles et paiement étalé sans frais'),
    ],
    12,
    [
      exam(
        b('What changes in TEF Section B at C1 level?', 'Ce que l’examinateur attend au niveau C1 en section B'),
        b(
          'At **B2**, resolving one or two objections clearly is enough. At **C1**, the examiner deliberately plays a **stubborn friend** who rejects your first AND second compromises (*"C’est encore trop cher"*, *"Toujours pas le temps"*). You reach C1 by applying **Acknowledge -> Reframe -> Resolve** fluently each time, varying syntax (**subjunctive concessions**, **conditional hypotheses**) and **never recycling the exact same argument**.',
          'Au niveau **B2**, lever une ou deux hésitations suffit. Au niveau **C1**, l’examinateur joue volontairement un **ami tenace** qui refuse votre premier puis votre deuxième compromis. Pour obtenir le palier C1, enchaînez **Reconnaître -> Recadrer -> Résoudre** avec variété syntaxique (**subjonctif de concession**, **conditionnel d’hypothèse**) sans jamais répéter mécaniquement le même argument.',
        ),
      ),
      card(
        b('C1 anatomy of Acknowledge -> Reframe -> Resolve', 'Anatomie C1 de Reconnaître -> Recadrer -> Résoudre'),
        b(
          'Compare a flat B2 reply with a nuanced C1 loop on budget skepticism:',
          'Observez comment chaque temps monte en précision et en diplomatie au niveau C1 :',
        ),
        {
          ex: [
            ['J’entends bien que cent quatre-vingts euros d’un coup, ça fasse réfléchir.', b('Acknowledge (subjunctive): I hear you completely that 180 euros all at once makes you pause.', 'Valide avec le subjonctif naturel « ça fasse réfléchir ».')],
            ['Ceci dit, il ne s’agit pas tant d’une dépense sèche que d’une économie d’environ cent vingt euros dès le premier mois sur tes livraisons.', b('Reframe: That said, it is not so much a pure expense as roughly 120 euros saved in month one on takeout.', 'Recadre avec la structure C1 « il ne s’agit pas tant de X que de Y ».')],
            ['Et si tu veux lisser la sortie, tu peux régler en trois fois sans frais : au final, l’atelier s’autofinance presque tout seul.', b('Resolve: And to smooth the outflow, you can split it into three interest-free installments, so it practically pays for itself.', 'Résout par l’étalement du coût et le bilan net positif.')],
          ],
        },
      ),
      flash(
        b('High-value C1 concessive & budget frames', 'Structures concessives et budgétaires C1'),
        [
          ['j’entends bien que… (+ subj.)', b('I totally understand that…', 'concession élégante et chaleureuse suivie du subjonctif')],
          ['il ne s’agit pas tant de X que de Y', b('it is not so much X as Y', 'recadrage analytique très apprécié au niveau C1')],
          ['à première vue / en y regardant de plus près', b('at first glance / on closer inspection', 'permet d’opposer prix facial et gain réel')],
          ['en contrepartie', b('in return / as a tradeoff', 'souligne le bénéfice obtenu face à l’effort demandé')],
          ['amortir un coût', b('to pay back / offset a cost', 'rentabiliser une dépense grâce aux économies réalisées')],
          ['lisser la dépense', b('to spread out the expense', 'étaler le paiement pour alléger le budget mensuel')],
        ],
      ),
      doc(
        DOC_AD_ATELIER_CUISINE_PRO,
        b('Your friend Romain complains 180 € is way out of reach because he is tightening his belt, yet spends heavily on takeout every week. Which argument best applies C1 Acknowledge-Reframe-Resolve?', 'Votre ami Romain trouve 180 € hors budget car il fait attention à ses dépenses, mais commande souvent des plats livrés. Quel raisonnement C1 est le plus percutant ?'),
        [
          b('Acknowledge the 180 € sticker shock, reframe it against the 120 € monthly grocery/delivery savings, and highlight the 60 € fee-free monthly split.', 'Reconnaître l’effet des 180 € d’un coup, recadrer grâce aux 120 € économisés par mois sur les livraisons, et proposer les trois mensualités de 60 € sans frais.'),
          b('Tell him to stop ordering takeout immediately because fast food is unhealthy and wasteful.', 'Lui reprocher ses commandes de repas en expliquant que c’est mauvais pour sa santé.'),
          b('Read out Ixelles, Brussels, organic ingredients, and reusable jars verbatim from the ad.', 'Réciter Ixelles, ingrédients bio et bocaux réutilisables ligne par ligne.'),
          b('Insist 180 € is actually cheap for everyone in Brussels and he is exaggerating.', 'Insister sur le fait que 180 € reste une somme minime pour tout le monde à Bruxelles.'),
        ],
        {
          timer: 45,
          explain: b('Pairs empathy for the upfront figure with net-savings math (120 €/mo saved vs 60 €/mo split) so the course practically funds itself.', 'Relie la compréhension du montant initial aux 120 € d’économies mensuelles et aux mensualités de 60 € : l’atelier s’amortit vite.'),
        },
      ),
      hear(
        'Écoute, cent quatre-vingts euros pour quatre cours du soir, je veux bien que ce soit bio, mais je n’ai tout simplement pas cette somme à sortir ce mois-ci.',
        b('Which C1 response directly unlocks his monthly cash-flow constraint?', 'Quelle réponse C1 débloque directement sa contrainte de trésorerie ce mois-ci ?'),
        [
          b('J’entends bien que sortir cent quatre-vingts euros d’un seul coup bloque ton mois, mais en étalant sur trois fois soixante euros sans frais et en coupant tes livraisons, tu es gagnant dès la première quinzaine.', 'J’entends bien que sortir cent quatre-vingts euros d’un seul coup bloque ton mois, mais en étalant sur trois fois soixante euros sans frais et en coupant tes livraisons, tu es gagnant dès la première quinzaine.'),
          b('Tu devrais simplement emprunter cent quatre-vingts euros à tes collègues dès demain matin.', 'Tu devrais simplement emprunter cent quatre-vingts euros à tes collègues dès demain matin.'),
          b('C’est dommage, parce que l’atelier a lieu à Ixelles et dure deux heures trente.', 'C’est dommage, parce que l’atelier a lieu à Ixelles et dure deux heures trente.'),
          b('Si tu n’as pas cette somme aujourd’hui, c’est que tu gères mal tes finances personnelles.', 'Si tu n’as pas cette somme aujourd’hui, c’est que tu gères mal tes finances personnelles.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Uses C1 concessive subjunctive « J’entends bien que… » + interest-free 60 € split + net offset from reduced deliveries.', 'Combine concession au subjonctif, étalement en 3 fois 60 € et économie immédiate sur les livraisons.'),
        },
      ),
      mc(
        P.best,
        [
          b('J’entends bien que la somme puisse paraître élevée à première vue, ceci dit tu l’amortis dès le premier mois.', 'J’entends bien que la somme puisse paraître élevée à première vue, ceci dit tu l’amortis dès le premier mois.'),
          b('Je suis sûr que la somme est petite, c’est pourquoi tu dois accepter sans discuter.', 'Je suis sûr que la somme est petite, c’est pourquoi tu dois accepter sans discuter.'),
          b('Quoique le tarif soit trop cher pour vous, vous devriez le payer en une seule fois.', 'Quoique le tarif soit trop cher pour vous, vous devriez le payer en une seule fois.'),
          b('Tu as tort sur toute la ligne parce que cent quatre-vingts euros restent très accessibles.', 'Tu as tort sur toute la ligne parce que cent quatre-vingts euros restent très accessibles.'),
        ],
        {
          fr: 'Quelle réplique maîtrise le registre tutoiement et le subjonctif de concession C1 ?',
          explain: b('« J’entends bien que la somme puisse paraître… » showcases natural C1 subjunctive concession in warm tu.', '« J’entends bien que la somme puisse paraître… » emploie un subjonctif élégant et fluide en tutoiement.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une dépense sèche', b('a pure sunk expense', 'un coût sans retour financier ni économie en face')],
          ['s’autofinancer', b('to pay for itself', 'être couvert par les économies qu’il génère')],
          ['à première vue', b('at first glance', 'en regardant uniquement l’apparence initiale')],
          ['lisser sur trois mois', b('to spread over three months', 'diviser un paiement en trois mensualités')],
          ['faire réfléchir', b('to give one pause', 'amener à hésiter avant de s’engager')],
        ],
      ),
      gap(
        P.completeText,
        'J’entends bien que ce tarif ___ élevé à première vue, mais il ne s’agit pas tant d’une dépense que d’un moyen d’ ___ tes courses dès ce mois-ci.',
        [['soit'], ['amortir']],
        {
          choices: [
            ['soit', 'est', 'serait'],
            ['amortir', 'augmenter', 'refuser'],
          ],
          explain: b('« J’entends bien que » triggers subjunctive « soit », paired with budget verb « amortir » (offset/pay back).', 'Après « j’entends bien que », le subjonctif « soit » s’impose ; « amortir » complète l’idée de rentabilité.'),
        },
      ),
      ord(
        P.order,
        'Il ne s’agit pas tant d’une dépense sèche que d’une économie durable sur tes courses .',
        {
          tr: b('It is not so much a pure expense as a lasting saving on your groceries.', 'Il ne s’agit pas tant d’une dépense sèche que d’une économie durable sur tes courses.'),
          extra: ['jamais'],
          explain: b('Impersonal C1 frame « Il ne s’agit pas tant de… » + contrast « que d’une économie durable sur tes courses . ».', 'Structure comparative C1 « Il ne s’agit pas tant de X que de Y ».'),
        },
      ),
      conj(
        'reconnaître',
        b('Present subjunctive (essential after concession markers like bien que / encore faut-il que)', 'Subjonctif présent (indispensable après bien que ou encore faut-il que)'),
        [
          ['que je', 'reconnaisse'],
          ['que tu', 'reconnaisses'],
          ['qu’il / elle', 'reconnaisse'],
          ['que nous', 'reconnaissions'],
          ['que vous', 'reconnaissiez'],
          ['qu’ils / elles', 'reconnaissent'],
        ],
        {
          given: [0, 3],
          explain: b('Derived from plural stem « reconnaiss- »: « Bien que je reconnaisse tes réserves sur le prix, regarde le gain net. »', 'Radical du pluriel « reconnaiss- » pour toutes les personnes sauf nous/vous en -ions/-iez.'),
        },
      ),
      say(
        'J’entends bien que cent quatre-vingts euros fassent hésiter à première vue, mais avec les trois mensualités sans frais et les économies sur les livraisons, l’atelier s’amortit presque tout seul.',
        b('I completely understand that 180 euros makes you hesitate at first glance, yet with three fee-free installments and savings on delivery, the workshop practically pays for itself.', 'J’entends bien que cent quatre-vingts euros fassent hésiter à première vue, mais avec les trois mensualités sans frais et les économies sur les livraisons, l’atelier s’amortit presque tout seul.'),
        { tip: b('Keep natural downward warmth on "J’entends bien que", then lift purposefully on "l’atelier s’amortit".', 'Marquez une vraie écoute sur « J’entends bien que », puis soulignez la solution nette sur « s’amortit ». ') },
      ),
    ],
    [
      b('Expect a C1 examiner to reject your first fix; keep three distinct levers ready from the document.', 'Préparez-vous à deux ou trois refus de suite : gardez toujours trois leviers différents en réserve.'),
      b('Master « J’entends bien que + subj. » + « Il ne s’agit pas tant de X que de Y » for polished reframing.', 'Maîtrisez « J’entends bien que + subjonctif » et « Il ne s’agit pas tant de X que de Y » pour recadrer finement.'),
      b('Translate upfront cost into net monthly cash flow (installment minus real savings).', 'Traduisez tout tarif global en bilan mensuel réel (mensualité moins économie générée).'),
    ],
    [
      ['une dépense sèche', b('a pure unrecovered expense', 'un coût sans compensation ni économie en retour')],
      ['amortir un tarif', b('to offset / recoup a fee', 'compenser un coût grâce aux bénéfices obtenus')],
      ['lisser un paiement', b('to smooth out a payment', 'étaler le règlement en plusieurs fois sans frais')],
      ['j’entends bien que…', b('I hear / acknowledge that…', 'formule diplomatique de concession avant de recadrer')],
      ['s’autofinancer', b('to pay for itself', 'couvrir son propre coût par les économies réalisées')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eob-06-l2-budget-lockin-deadlocks', 'tef26-eob-06-l2-impasses-budget-et-engagement'],
    b('Breaking budget & lock-in deadlocks', 'Débloquer les impasses de budget et d’engagement'),
    b('Untangle stubborn fears of wasted subscriptions (« What if I travel or stop using it? ») using exit clauses and duo perks.', 'Déjouer la peur de payer un abonnement inutile grâce aux clauses de sortie, pauses et avantages partagés.'),
    [
      b('Spot why simply calling an offer « affordable » triggers pushback from budget-conscious friends', 'Comprendre pourquoi affirmer « ce n’est pas cher » braque un ami prudent sur son budget'),
      b('Combine early cancellation, seasonal pause, and guest discounts to eliminate sunk-cost fear', 'Combiner résiliation souple, pause estivale et tarif invité pour annuler le risque de perte'),
      b('Use C1 conditional hypotheses (à supposer que, quand bien même) smoothly in conversation', 'Employer à supposer que et quand bien même pour neutraliser les pires scénarios'),
    ],
    12,
    [
      trap(
        b('C1 Trap: Calling an expense "cheap" when your friend feels strapped', 'Piège C1 : déclarer « ce n’est pas cher » face à un ami soucieux de son budget'),
        b(
          'Even if a pass costs 35 $ a month, telling a cautious friend *"Mais trente-cinq dollars, ce n’est rien du tout !"* sounds tone-deaf and dismissive. At C1, respect their personal budget threshold and neutralize **risk of waste** (*"payer dans le vide"*), not their right to be careful.',
          'Même si un abonnement coûte 35 $ par mois, répondre *"Mais trente-cinq dollars, c’est donné !"* paraît arrogant et ferme le dialogue. Au niveau C1, respectez la prudence financière de votre ami et attaquez plutôt le **risque de payer à perte**.',
        ),
      ),
      tip(
        b('Neutralizing the worst-case scenario ("Et si j’arrête ?")', 'Neutraliser le scénario du pire (« Et si je n’y vais plus ? »)'),
        b(
          'Use hypothetical C1 frames to preempt buyer’s remorse before your friend even finishes objecting: *Quand bien même tu n’irais que deux fois par mois, avec l’entrée invité à moitié prix et la pause estivale, tu ne perds rien si tu pars en vacances.*',
          'Anticipez le regret d’achat grâce aux hypothétiques C1 : *Quand bien même tu n’irais que deux fois par mois, avec la pause d’été sans pénalité et l’option de résilier au bout de deux mois, tu gardes le contrôle total.*',
        ),
      ),
      flash(
        b('C1 risk-reversal & hypothetical connectors', 'Connecteurs C1 d’hypothèse et de garantie'),
        [
          ['quand bien même (+ cond.)', b('even if / even supposing that', 'concession hypothétique forte pour balayer le pire cas')],
          ['à supposer que (+ subj.)', b('assuming / supposing that', 'pose un scénario pessimiste pour mieux le résoudre')],
          ['résiliable sans préavis lourd', b('cancellable without heavy notice', 'liberté d’arrêter sans frais cachés')],
          ['en cas d’imprévu', b('in case something unexpected comes up', 'couvre les aléas de travail ou de voyage')],
          ['rentabiliser dès la deuxième sortie', b('to break even by the second outing', 'montrer le seuil très bas de rentabilité')],
          ['garder le contrôle sur son budget', b('to keep full control of one’s budget', 'rassure contre les prélèvements subis')],
        ],
      ),
      doc(
        DOC_PAGE_ABONNEMENT_CULTURE,
        b('Your friend Élise worries she will waste 35 $/month during her summer travels or lose interest after a few weeks. Which two terms from the Montréal pass eliminate both fears?', 'Votre amie Élise craint de payer 35 $ pour rien pendant ses vacances d’été ou si elle se lasse vite. Quelles deux clauses du Pass Scène & Musées lèvent ces deux freins ?'),
        [
          b('Penalty-free two-month summer pause plus fee-free cancellation right after the second month, alongside half-price guest tickets.', 'La pause estivale de deux mois sans pénalité et la résiliation sans frais dès la fin du deuxième mois, avec l’invitation ami à demi-tarif.'),
          b('A mandatory twelve-month lock-in with no travel freeze allowed.', 'Un engagement obligatoire de douze mois sans suspension possible en voyage.'),
          b('Access restricted strictly to Mondays and Tuesdays at 18 participating venues.', 'Un accès limité uniquement aux lundis et mardis dans les 18 salles.'),
          b('Charging full double price whenever a friend joins her at a museum.', 'Le paiement du tarif plein doublé dès qu’elle invite un proche au musée.'),
        ],
        {
          timer: 40,
          explain: b('Two-month summer pause solves travel waste; fee-free cancellation after month 2 removes long-term trap; half-price guest perk boosts shared value.', 'La pause estivale résout l’absence d’été, la résiliation dès le 2e mois supprime le piège annuel et le demi-tarif invité multiplie la valeur.'),
        },
      ),
      hear(
        'Oui enfin, trente-cinq dollars par mois ça reste un budget, et si je pars cinq semaines cet été ou que j’ai un gros rush au boulot, je vais encore payer pour rien.',
        b('Select the sharpest C1 response using hypothetical framing.', 'Choisissez la réponse C1 la plus juste avec mise en hypothèse.'),
        [
          b('Justement, à supposer que tu partes cinq semaines cet été, tu actives la pause gratuite jusqu’à deux mois, et même au bout de deux mois tu résilies sans frais si le rythme ne suit plus.', 'Justement, à supposer que tu partes cinq semaines cet été, tu actives la pause gratuite jusqu’à deux mois, et même au bout de deux mois tu résilies sans frais si le rythme ne suit plus.'),
          b('Franchement, trente-cinq dollars ce n’est que le prix de deux cafés par semaine, arrête d’exagérer.', 'Franchement, trente-cinq dollars ce n’est que le prix de deux cafés par semaine, arrête d’exagérer.'),
          b('De toute façon personne ne travaille cinq semaines non-stop sans jamais aller au cinéma.', 'De toute façon personne ne travaille cinq semaines non-stop sans jamais aller au cinéma.'),
          b('Tu n’as qu’à prêter ta carte à tes voisins pendant que tu es en voyage.', 'Tu n’as qu’à prêter ta carte à tes voisins pendant que tu es en voyage.'),
        ],
        {
          voice: 'f2',
          timer: 35,
          explain: b('« À supposer que tu partes… » validates her exact scenario and uses the summer pause + early cancellation safeguard cleanly.', '« À supposer que tu partes… » reprend exactement son objection et y répond par la pause estivale et la sortie libre.'),
        },
      ),
      mc(
        P.best,
        [
          b('Quand bien même tu n’irais qu’à deux spectacles par mois, la carte serait déjà largement rentabilisée grâce au tarif invité.', 'Quand bien même tu n’irais qu’à deux spectacles par mois, la carte serait déjà largement rentabilisée grâce au tarif invité.'),
          b('Quand bien même tu n’aimes pas la culture, tu dois absolument prendre cet abonnement.', 'Quand bien même tu n’aimes pas la culture, tu dois absolument prendre cet abonnement.'),
          b('Trente-cinq dollars c’est vraiment ridicule pour quelqu’un qui a un salaire comme le tien.', 'Trente-cinq dollars c’est vraiment ridicule pour quelqu’un qui a un salaire comme le tien.'),
          b('Si tu n’utilises pas ton pass en juillet, c’est tant pis pour toi mais ça aide les musées.', 'Si tu n’utilises pas ton pass en juillet, c’est tant pis pour toi mais ça aide les musées.'),
        ],
        {
          fr: 'Quelle phrase manie « quand bien même + conditionnel » avec naturel pour convaincre sur le rapport qualité-prix ?',
          explain: b('« Quand bien même tu n’irais qu’à… » uses conditional C1 syntax to prove a super low break-even threshold.', '« Quand bien même + conditionnel » prouve qu’il suffit de deux sorties pour amortir le pass.'),
        },
      ),
      sort(
        b('Sort each reply into Respectful C1 Risk-Reversal vs Tone-Deaf / Dismissal.', 'Classez : Suppression respectueuse du risque (C1) ou Réponse maladroite / condescendante.'),
        [b('Respectful C1 risk-reversal', 'Garantie respectueuse C1'), b('Tone-deaf / dismissive', 'Réponse maladroite à éviter')],
        [
          ['À supposer que tu aies un rush au bureau, tu peux geler l’abonnement deux mois l’été.', 0],
          ['Trente-cinq dollars par mois c’est des broutilles, ne fais pas ton radin !', 1],
          ['Comme on sort souvent ensemble, on divise aussi le coût grâce au billet invité à moitié prix.', 0],
          ['Les gens qui comptent leurs sous ne profitent jamais de la vie culturelle.', 1],
          ['Au pire, tu essaies deux mois et tu coupes sans un centime de pénalité.', 0],
          ['Si tu paies pour rien deux mois, ce n’est pas bien grave après tout.', 1],
        ],
      ),
      gap(
        P.completeText,
        'À supposer que tu ___ absente cet été, tu mets le pass en ___ gratuite, et quand bien même tu ___ envie d’arrêter après deux mois, il n’y a aucuns frais.',
        [['sois'], ['pause'], ['aurais']],
        {
          choices: [
            ['sois', 'es', 'seras'],
            ['pause', 'vente', 'retard'],
            ['aurais', 'as', 'eusses'],
          ],
          explain: b('« À supposer que » takes subjunctive « sois », « mettre en pause », and « quand bien même » pairs with conditional « aurais ».', '« À supposer que tu sois » (subjonctif) + « pause » + « quand bien même tu aurais » (conditionnel).'),
        },
      ),
      ord(
        P.order,
        'Quand bien même tu n’irais qu’une fois par mois , tu pourrais encore inviter un proche à moitié prix .',
        {
          tr: b('Even if you only went once a month, you could still invite someone close at half price.', 'Quand bien même tu n’irais qu’une fois par mois, tu pourrais encore inviter un proche à moitié prix.'),
          extra: ['jamais'],
          explain: b('Hypothetical clause « Quand bien même tu n’irais qu’une fois par mois , » + conditional result « tu pourrais encore inviter… ».', 'Hypothétique C1 en tête suivie de la conséquence au conditionnel.'),
        },
      ),
      conj(
        'amortir',
        b('Present tense (-ir verb with -iss- extension: nous amortissons)', 'Présent (verbe du 2e groupe en -ir / -iss-)'),
        [
          ['j’', 'amortis'],
          ['tu', 'amortis'],
          ['il / elle', 'amortit'],
          ['nous', 'amortissons'],
          ['vous', 'amortissez'],
          ['ils / elles', 'amortissent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular 2nd-group -ir verb: « À deux sorties par mois, tu amortis déjà largement la cotisation. »', 'Deuxième groupe régulier avec -iss- au pluriel : « tu amortis vite l’abonnement ».'),
        },
      ),
      say(
        'À supposer que tu partes cinq semaines cet été, tu suspends simplement le pass sans pénalité, et dès la fin du deuxième mois tu restes libre de résilier sans frais.',
        b('Assuming you leave for five weeks this summer, you simply freeze the pass with no penalty, and right after month two you remain free to cancel with zero fees.', 'À supposer que tu partes cinq semaines cet été, tu suspends simplement le pass sans pénalité, et dès la fin du deuxième mois tu restes libre de résilier sans frais.'),
        { tip: b('Keep a crisp, steady pace on "À supposer que tu partes", stressing "sans pénalité" and "libre de résilier".', 'Posez clairement la condition puis mettez en avant « sans pénalité » et « libre de résilier ». ') },
      ),
    ],
    [
      b('Never minimize a friend’s budget (« ce n’est rien ! »); protect them against paying for unused months instead.', 'Ne jugez jamais un budget ; montrez comment la formule protège contre les mois payés à perte.'),
      b('Distinguish moods cleanly: « à supposer que + subjunctive » vs « quand bien même + conditional ».', 'Maîtrisez la précision modale : « à supposer que + subjonctif » et « quand bien même + conditionnel ».'),
      b('Split shared perks (guest discounts, duo tickets) so the cost feels lower per outing for both of you.', 'Valorisez les avantages partagés (tarif invité à 50 %) pour diviser le coût perçu.'),
    ],
    [
      ['quand bien même (+ cond.)', b('even if / though', 'concession hypothétique soutenue')],
      ['à supposer que (+ subj.)', b('assuming that', 'introduit un scénario d’objection pour le résoudre')],
      ['rentabiliser', b('to make worth the money / break even', 'obtenir plus de valeur que le prix payé')],
      ['geler un abonnement', b('to freeze a subscription', 'suspendre temporairement sans frais ni perte')],
      ['être frileux sur le budget', b('to be cautious with money', 'hésiter devant toute nouvelle dépense')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eob-06-l3-concessive-diplomacy-double-pushback', 'tef26-eob-06-l3-diplomatie-c1-double-objection'],
    b('Concessive diplomacy under double pushback', 'Diplomatie concessive face aux doubles objections'),
    b('Sustain a challenging C1 conversation when a friend rejects both upfront cost and unpredictable schedule constraints.', 'Maintenir la fluidité et la nuance C1 lorsqu’un ami oppose à la fois le prix initial et l’instabilité de son emploi du temps.'),
    [
      b('Distinguish apparent upfront cost from hidden fragmented spending using budget article logic', 'Opposer prix facial groupé et petites dépenses invisibles à partir d’une brève économique'),
      b('Handle a stubborn friend who turns down Plan A and insists schedule chaos ruins any pass', 'Gérer un ami tenace qui rejette le plan A puis invoque ses imprévus professionnels'),
      b('Deploy C1 balancing connectors like encore faut-il que, en contrepartie, and à défaut de', 'Placer naturellement encore faut-il que, en contrepartie et à défaut de dans l’échange'),
    ],
    13,
    [
      card(
        b('Why upfront prices scare more than silent leaks', 'Pourquoi le prix affiché freine plus que les petites fuites'),
        b(
          'At C1, you elevate your argument from product pitch to **behavioral insight**. Explain *why* a single figure feels scary while unstructured habits cost more over a month:',
          'Au niveau C1, passez de la simple fiche technique à une **analyse fine du comportement** : expliquez pourquoi un chiffre groupé impressionne plus que des dépenses dispersées :',
        ),
        {
          ex: [
            ['En fait, c’est souvent l’effet d’un montant affiché d’un coup qui bloque, alors qu’on dépense davantage par petites touches sans s’en rendre compte.', b('Actually, it is often the shock of a single upfront amount that holds us back, even though we spend more in small bits without noticing.', 'Reformule la psychologie budgétaire avec tact.')],
            ['Encore faut-il que la formule reste réversible si jamais ton emploi du temps bascule : justement, ici le plafond de risque est nul.', b('Still, the plan needs to stay reversible if your schedule shifts: here, the downside cap is zero.', 'Utilise « encore faut-il que + subjonctif » pour poser une exigence réaliste.')],
          ],
        },
      ),
      doc(
        DOC_ARTICLE_COUT_OPPORTUNITE,
        b('According to this consumer budget analysis, what helps people overcome the psychological block of a 150 € upfront fee?', 'D’après cette analyse budgétaire, qu’est-ce qui lève le blocage psychologique face à un montant groupé de 150 € ?'),
        [
          b('Calculating the net cost after expected savings or framing a capped, risk-limited trial alongside hidden weekly spending.', 'Raisonner en coût net après économies ou en essai plafonné, en le comparant aux petites dépenses hebdomadaires non planifiées.'),
          b('Ignoring weekly spending completely and paying full annual memberships upfront.', 'Ignorer ses dépenses hebdomadaires et régler uniquement des abonnements annuels sans plafond.'),
          b('Waiting six months before taking any decision even on free trials.', 'Attendre six mois avant de décider quoi que ce soit, même pour un essai gratuit.'),
          b('Avoiding any comparison between bundled offers and ad-hoc purchases.', 'Éviter toute comparaison entre offres groupées et achats ponctuels.'),
        ],
        {
          timer: 40,
          explain: b('The article contrasts daunting bundled amounts against hidden weekly leaks, recommending net-cost math and capped trials.', 'L’article oppose le coût groupé visible aux petites dépenses cachées et prône le calcul en coût net et l’essai plafonné.'),
        },
      ),
      hear(
        'Oui mais tu vois, ce n’est même pas seulement le prix : mes déplacements pros tombent souvent à la dernière minute, donc si je réserve des cours à l’avance je perds ma mise.',
        b('Which C1 response turns his last-minute schedule objection into an advantage?', 'Quelle réponse C1 retourne son objection d’imprévus de dernière minute ?'),
        [
          b('Justement, encore faut-il avoir une clause souple, et c’est exactement ce qu’ils offrent : si tu préviens vingt-quatre heures avant ou si tu prends à la carte au début, tu ne perds pas un centime.', 'Justement, encore faut-il avoir une clause souple, et c’est exactement ce qu’ils offrent : si tu préviens vingt-quatre heures avant ou si tu prends à la carte au début, tu ne perds pas un centime.'),
          b('Si tu voyages pour le travail, alors tu ne pourras jamais apprendre quoi que ce soit en groupe.', 'Si tu voyages pour le travail, alors tu ne pourras jamais apprendre quoi que ce soit en groupe.'),
          b('Dis à ton employeur d’annuler tous tes déplacements professionnels pendant le trimestre.', 'Dis à ton employeur d’annuler tous tes déplacements professionnels pendant le trimestre.'),
          b('Le coût net calculé après économies compense toujours les absences imprévues.', 'Le coût net calculé après économies compense toujours les absences imprévues.'),
        ],
        {
          voice: 'm2',
          timer: 35,
          explain: b('Validates the need for real flexibility (« encore faut-il… ») and bridges smoothly to 24-hour rescheduling or pay-as-you-go starts.', 'Pose l’exigence de souplesse puis propose deux garde-fous concrets (report 24 h ou début à la carte).'),
        },
      ),
      dlg(
        b('C1 Role-play: persuading Olivier despite cost & travel chaos', 'Jeu de rôle C1 : convaincre Olivier malgré budget serré et déplacements'),
        b('Olivier rejects both the bundled price and advance commitments because of unpredictable work travel. Keep calm C1 nuance and pivot twice.', 'Olivier refuse le forfait groupé puis l’engagement à cause de ses déplacements pro. Pivotez deux fois avec nuance C1.'),
        [['Vous', 'f'], ['Olivier', 'm']],
        [
          [0, { options: ['Dis Olivier, toi qui râlais l’autre jour de payer cher des cours particuliers isolés sans oser parler en espagnol, j’ai trouvé un cercle de conversation beaucoup plus malin à Paris 11e.', 'Olivier, lis cet article : Cahiers Consommation et Budget sur le prix affiché et les petites dépenses.', 'Tu dois payer cent quarante euros dès ce soir si tu veux progresser en espagnol.'], explain: b('Hooks directly on Olivier’s existing isolated spending instead of forcing a hard pitch.', 'Accroche C1 ciblée sur ses dépenses actuelles peu efficaces avant de présenter l’alternative.') }],
          [1, 'Mouais, cent quarante euros d’un coup pour un trimestre, ça me freine tout de suite alors que je surveille mes dépenses ce mois-ci.', 'Hmm, 140 euros upfront for a term puts me off right away while I am watching my expenses this month.'],
          [0, { options: ['J’entends bien que cent quarante euros d’un coup fassent hésiter, surtout quand on compare à l’unité. Mais en fait, si tu as un doute, tu peux commencer par une seule séance à dix-huit euros à la carte, sans aucun forfait.', 'Mais cent quarante euros pour dix séances ça fait seulement quatorze euros par séance, c’est évident !', 'C’est juste l’effet psychologique du prix affiché expliqué dans les revues économiques.'], explain: b('Validates with subjunctive, then immediately switches from the 140 € bundle to the 18 € single drop-in option instead of lecturing on math.', 'Reconnaît le blocage et bascule tout de suite vers la séance unique à 18 € à la carte sans ton professoral.') }],
          [1, 'À la carte pourquoi pas, sauf que mon vrai souci c’est mon boulot : dès qu’un déplacement tombe deux jours avant, je rate le créneau et j’ai l’impression de gaspiller mon argent.', 'Pay-as-you-go maybe, except my real worry is work: whenever a trip pops up two days ahead, I miss the slot and feel like I wasted my money.'],
          [0, { options: ['Justement, encore faut-il ne pas être piégé par les imprévus ! Là, non seulement les crédits se reportent sans limite si tu préviens vingt-quatre heures avant, mais même le forfait est remboursé au prorata si moins de trois séances te conviennent. On teste juste une séance samedi ?', 'Tu devrais vraiment refuser les déplacements de dernière minute à ton chef.', 'Si tu manques parfois une séance, ce n’est pas grave dans un budget global.'], explain: b('Meets his exact travel objection using 24-hour unlimited rescheduling + pro-rata refund guarantee, then closes on a single Saturday trial.', 'Répond point par point grâce au report 24 h illimité et au remboursement au prorata, puis propose un seul essai samedi.') }],
          [1, 'Ah, s’il y a un report avec vingt-quatre heures de préavis et une séance unique à dix-huit euros pour juger sur pièce, là je n’ai rien à perdre. Banco pour samedi !', 'Oh, if there is rescheduling with 24 hours’ notice and a single 18-euro session to judge for myself, then I have nothing to lose. Deal for Saturday!'],
        ],
        false,
      ),
      dict(
        'Quand bien même un imprévu tomberait la veille, tes crédits restent intégralement reportés sans pénalité.',
        {
          voice: 'f',
          hint: b('Watch conditional ending « tomberait », plural « tes crédits », and adverb « intégralement ».', 'Attention au conditionnel « tomberait », au pluriel « tes crédits » et à « intégralement ».'),
        },
      ),
      mc(
        P.best,
        [
          b('Encore faut-il que tu puisses reporter ta séance la veille sans perdre ton crédit, ce qui est justement prévu ici.', 'Encore faut-il que tu puisses reporter ta séance la veille sans perdre ton crédit, ce qui est justement prévu ici.'),
          b('Encore faut-il que tu peux reporter ta séance si tu as de la chance avec les professeurs.', 'Encore faut-il que tu peux reporter ta séance si tu as de la chance avec les professeurs.'),
          b('Il vaut mieux payer cent quarante euros tout de suite et ne rien demander sur les reports.', 'Il vaut mieux payer cent quarante euros tout de suite et ne rien demander sur les reports.'),
          b('En contrepartie de vos déplacements, le cercle ferme ses portes tout le mois prochain.', 'En contrepartie de vos déplacements, le cercle ferme ses portes tout le mois prochain.'),
        ],
        {
          fr: 'Quelle phrase emploie « encore faut-il que + subjonctif » avec exactitude grammaticale C1 ?',
          explain: b('« Encore faut-il que » strictly requires the subjunctive (« tu puisses »), showing high C1 accuracy in live speech.', '« Encore faut-il que » exige le subjonctif (« que tu puisses »), marqueur net du niveau C1.'),
        },
      ),
      gap(
        P.completeText,
        'Encore faut-il que la formule ___ s’adapter aux imprévus : en ___ de ton engagement, tu gardes le report illimité et le remboursement au ___ .',
        [['sache'], ['contrepartie'], ['prorata']],
        {
          choices: [
            ['sache', 'sait', 'saura'],
            ['contrepartie', 'retard', 'manque'],
            ['prorata', 'hasard', 'double'],
          ],
          explain: b('« Encore faut-il que » requires subjunctive « sache », paired with « en contrepartie de » and « au prorata ».', 'Subjonctif « sache » après « encore faut-il que », « en contrepartie de » et « au prorata ».'),
        },
      ),
      ord(
        P.order,
        'À défaut de prendre le forfait tout de suite , commence simplement par une séance à la carte .',
        {
          tr: b('Rather than taking the bundle right away, simply start with a pay-as-you-go session.', 'À défaut de prendre le forfait tout de suite, commence simplement par une séance à la carte.'),
          extra: ['obligatoire'],
          explain: b('C1 fallback connector « À défaut de + infinitive » + imperative Plan B « commence simplement par une séance à la carte . ».', 'Connecteur de compromis « À défaut de… » suivi d’une alternative simple à l’impératif amical.'),
        },
      ),
      conj(
        'valoir',
        b('Present conditional (weighing options politely: cela vaudrait le coup de…)', 'Conditionnel présent (évaluer l’intérêt avec nuance : ça vaudrait le coup)'),
        [
          ['je', 'vaudrais'],
          ['tu', 'vaudrais'],
          ['il / elle / ça', 'vaudrait'],
          ['nous', 'vaudrions'],
          ['vous', 'vaudriez'],
          ['ils / elles', 'vaudraient'],
        ],
        {
          given: [0, 2],
          explain: b('Irregular conditional stem vaudr-: « À dix-huit euros sans engagement, ça vaudrait vraiment le coup d’essayer une fois. »', 'Radical irrégulier vaudr- : « À ce tarif-là, ça vaudrait franchement le coup de tester samedi ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['juger sur pièce', b('to judge for oneself / see firsthand', 'se faire un avis direct après un essai concret')],
          ['au prorata', b('pro-rata / proportional refund', 'remboursé à proportion exacte des séances non suivies')],
          ['à défaut de…', b('failing / in the absence of…', 'pour proposer une solution de repli réaliste')],
          ['en contrepartie', b('in exchange / as a safeguard', 'élément positif équilibrant un effort ou prix')],
          ['perdre sa mise', b('to lose one’s stake / money', 'dépenser une somme sans pouvoir en profiter')],
        ],
      ),
      say(
        'À défaut de prendre le forfait trimestriel tout de suite, commence juste par une séance à la carte, d’autant que tu peux reporter gratuitement vingt-quatre heures avant en cas d’imprévu.',
        b('Short of taking the quarterly pass right away, just start with a single pay-as-you-go session, especially since you can reschedule free 24 hours ahead if something comes up.', 'À défaut de prendre le forfait trimestriel tout de suite, commence juste par une séance à la carte, d’autant que tu peux reporter gratuitement vingt-quatre heures avant en cas d’imprévu.'),
        { tip: b('Deliver "À défaut de" cleanly as a thoughtful Plan B pivot, then finish calmly on "en cas d’imprévu".', 'Posez « À défaut de » comme un vrai compromis intelligent, sans ton pressant.') },
      ),
    ],
    [
      b('When upfront bundles trigger resistance, immediately offer a single-session or pay-as-you-go Plan B.', 'Si le forfait bloque votre ami, basculez tout de suite vers un plan B à la carte ou à l’unité.'),
      b('Use C1 subjunctive triggers (« encore faut-il que tu puisses… ») to show genuine respect for real-life constraints.', 'Employez « encore faut-il que + subjonctif » pour montrer que vous intégrez ses contraintes réelles.'),
      b('Combine behavioral cost logic with contractual safeguards (24h rescheduling, pro-rata refund).', 'Alliez analyse budgétaire et garanties contractuelles (report 24 h, remboursement au prorata).'),
    ],
    [
      ['juger sur pièce', b('to see / judge firsthand', 'vérifier concrètement par soi-même avant de s’engager')],
      ['au prorata', b('pro-rated', 'calculé exactement selon la part réellement utilisée')],
      ['à défaut de…', b('short of / failing…', 'introduit un repli ou compromis raisonnable')],
      ['encore faut-il que (+ subj.)', b('provided that / still one must…', 'pose une condition réaliste au subjonctif')],
      ['par petites touches', b('in small increments', 'petites dépenses répétées qui s’accumulent')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eob-06-l4-plan-b-plan-c-compromise-workshop', 'tef26-eob-06-l4-atelier-plan-b-plan-c-compromis'],
    b('Workshop: negotiating Plan B & Plan C compromises', 'Atelier : négocier les plans B et C face au refus'),
    b('Train spontaneous C1 agility when a stubborn friend rejects Plan A (bundle) and Plan B (drop-in), demanding a zero-risk Plan C.', 'Exercer votre agilité C1 quand un ami tenace rejette le plan A puis le plan B avant d’accepter un compromis C sans risque.'),
    [
      b('Structure a clear three-tier escalation ladder (Plan A -> Plan B -> Plan C) from any TEF document', 'Construire une échelle de compromis en trois paliers (Plan A -> Plan B -> Plan C) sur tout document'),
      b('Pivot gracefully after two straight refusals from friend Inès without losing rapport', 'Rebondir avec finesse après deux refus fermes d’Inès tout en gardant la complicité'),
      b('Deliver three distinct C1 negotiation moves aloud with idiomatic precision', 'Prononcer avec assurance trois mouvements clés de négociation C1'),
    ],
    13,
    [
      tip(
        b('The C1 Three-Tier Compromise Ladder', 'L’échelle de compromis C1 en trois paliers'),
        b(
          'Never place all your persuasion chips on Plan A. Before speaking, spot **three nested fallback levels** in any TEF ad: **Plan A**: full recommended formula (e.g. term pass); **Plan B**: lighter pay-as-you-go or partial split; **Plan C**: **zero-cost / zero-lock-in micro-step** (free observation, shared coffee visit, 100% refundable trial).',
          'Ne misez jamais tout sur le plan A. Repérez dès la lecture **trois paliers de repli** dans l’annonce : **Plan A** : formule complète ; **Plan B** : formule allégée à la carte ou partagée ; **Plan C** : **micro-pas à coût nul et risque zéro** (visite gratuite, observation, remboursement garanti).',
        ),
      ),
      doc(
        DOC_AD_CLUB_LANGUES_INTENSIF,
        b('Your friend Inès rejects the 140 € quarterly pass (Plan A) AND says even paying 18 € once (Plan B) feels risky if she hates the group format. What authentic Plan C compromise does the ad allow?', 'Votre amie Inès refuse le forfait à 140 € (Plan A) ET craint même de jeter 18 € si le format en groupe lui déplaît (Plan B). Quel compromis Plan C pouvez-vous proposer honnêtement à partir de l’annonce ?'),
        [
          b('Offer to split the 18 € first drop-in cost by pairing it with a refundable guarantee check, or suggest coming with her as a duo so she tests the atmosphere once without committing to the term.', 'Proposer soit de vérifier ensemble la garantie de remboursement au prorata si elle teste le forfait, soit de l’accompagner sur une unique séance à 18 € sans suite, voire de lui offrir ce premier essai ensemble.'),
          b('Tell her the quarterly pass is legally non-refundable under all circumstances.', 'Lui dire que le forfait trimestriel n’est jamais remboursable quoi qu’il arrive.'),
          b('Force her to take an individual private tutor at 90 € per hour elsewhere.', 'L’obliger à prendre un professeur particulier ailleurs à 90 € de l’heure.'),
          b('Read the exact street address in Paris 11e three times slowly.', 'Lire lentement trois fois l’adresse du 11e arrondissement à Paris.'),
        ],
        {
          timer: 40,
          explain: b('Shows real C1 negotiation agility: pairing the single-session cap or pro-rata satisfaction clause with personal buddy support (« j’y vais avec toi / on partage le café après »).', 'Prouve l’agilité C1 : combiner plafond de 18 €, clause de remboursement au prorata et soutien amical.'),
        },
      ),
      mc(
        P.best,
        [
          b('Écoute, si même dix-huit euros te freinent pour tester à l’aveugle, je te propose un pacte : viens juste samedi avec moi, et si la séance ne t’accroche pas, c’est moi qui t’offre le verre après pour compenser !', 'Écoute, si même dix-huit euros te freinent pour tester à l’aveugle, je te propose un pacte : viens juste samedi avec moi, et si la séance ne t’accroche pas, c’est moi qui t’offre le verre après pour compenser !'),
          b('Franchement, si tu refuses même dix-huit euros, on arrête de discuter parce que tu es trop difficile.', 'Franchement, si tu refuses même dix-huit euros, on arrête de discuter parce que tu es trop difficile.'),
          b('Il est impossible de négocier quoi que ce soit quand on ne veut pas dépenser cent quarante euros.', 'Il est impossible de négocier quoi que ce soit quand on ne veut pas dépenser cent quarante euros.'),
          b('Le forfait trimestriel garantit que tout le monde devient bilingue en trois séances.', 'Le forfait trimestriel garantit que tout le monde devient bilingue en trois séances.'),
        ],
        {
          fr: 'Quel compromis créatif et chaleureux débloque un ami qui bloque même sur le plan B ?',
          explain: b('Creative, human friend-level Plan C pact that keeps warm tu rapport while honoring the ad’s constraints.', 'Pacte amical créatif et réaliste qui préserve la chaleur du tutoiement tout en respectant les faits du document.'),
        },
      ),
      sort(
        b('Sort each sentence into Plan A (Full Offer), Plan B (Lighter Flexibility), or Plan C (Micro-Step / Pact).', 'Classez : Plan A (offre complète), Plan B (formule souple) ou Plan C (micro-pas / pacte).'),
        [b('Plan A / Plan B (Contract terms)', 'Plan A / B (formules du texte)'), b('Plan C (Friend compromise pact)', 'Plan C (pacte et micro-pas final)')],
        [
          ['Le forfait trimestriel revient à 14 € par séance avec report illimité.', 0],
          ['On se cale juste samedi sans suite et je t’offre le café si ça ne te plaît pas.', 1],
          ['Tu peux démarrer à la carte à 18 € la séance sans engagement.', 0],
          ['On passe juste jeter un œil dix minutes avant d’aller dîner dans le quartier.', 1],
          ['Tu bénéficies d’un remboursement au prorata en dessous de trois séances.', 0],
          ['Je t’avance l’entrée test et tu me rembourses seulement si tu veux y retourner.', 1],
        ],
      ),
      dlg(
        b('C1 Stubborn-Friend Workshop: cracking Inès’s double refusal', 'Atelier C1 ami tenace : convaincre Inès après deux refus'),
        b('Inès says NO to the 140 € bundle AND NO to solo drop-in risk. Escalate smoothly from Plan A to Plan B to a winning Plan C.', 'Inès dit NON au forfait 140 € puis NON à une séance payée à l’aveugle. Passez avec brio du plan A au plan B puis au plan C.'),
        [['Vous', 'm'], ['Inès', 'f']],
        [
          [0, { options: ['Dis Inès, comme tu cherches depuis des mois un endroit vivant pour pratiquer ton portugais sans cours scolaires ennuyeux, j’ai repéré un cercle de jeux de rôle génial dans le onzième.', 'Inès, je vais te lire l’affiche : Cercle Polyglotte Paris 11e, formule à la carte ou forfait trimestriel.', 'Tu dois signer le forfait trimestriel de cent quarante euros dès ce soir pour ton portugais.'], explain: b('Hooks directly on her desire for lively Portuguese practice without boring textbook drills.', 'Accroche ciblée sur son envie de pratiquer le portugais autrement, sans réciter le tract.') }],
          [1, 'Sympa sur le papier, mais cent quarante euros pour un trimestre alors que je finis souvent tard au bureau, c’est hors de question.', 'Nice on paper, yet 140 euros for a term when I often finish late at the office is out of the question.'],
          [0, { options: ['J’entends bien que sortir cent quarante euros avec tes horaires soit délicat. Justement, ils ont une formule à la carte à dix-huit euros sans aucun engagement, ni besoin de forfait.', 'Tu devrais quand même prendre le forfait parce que c’est remboursé seulement si tu viens.', 'C’est bizarre que tu n’aies pas cent quarante euros pour une langue si utile.'], explain: b('Validates budget + late work hours with subjunctive (« soit délicat »), then drops cleanly to Plan B (18 € single drop-in).', 'Valide ses contraintes au subjonctif et bascule aussitôt vers le plan B à la carte à 18 €.') }],
          [1, 'Même dix-huit euros, je n’ai pas envie de les jeter par la fenêtre si jamais le groupe est trop timide ou si je bloque complètement le premier soir.', 'Even 18 euros, I do not want to throw them out the window if the group turns out too shy or if I freeze up on night one.'],
          [0, { options: ['Écoute, je comprends que tester à l’aveugle te refroidisse. Faisons simple : j’y vais pour mon espagnol samedi, viens avec moi et si au bout d’une heure tu n’accroches pas, je t’offre ton entrée plus un verre après pour qu’on en rie ensemble !', 'Alors reste chez toi à lire des manuels seule si même dix-huit euros te font peur.', 'Non, tu verras bien, le groupe n’est jamais timide le samedi soir.'], explain: b('Acknowledges fear of blind commitment and offers a joyful, zero-risk Plan C buddy pact that removes every excuse.', 'Valide la crainte de s’engager à l’aveugle et propose un pacte amical Plan C sans risque.') }],
          [1, 'Haha, là tu joues finement ! Bon, si tu viens en même temps et que tu prends le risque du café avec moi, j’accepte de tenter samedi !', 'Haha, now you are playing smart! Okay, if you come at the same time and share the coffee risk with me, I agree to try Saturday!'],
        ],
        false,
      ),
      gap(
        P.completeText,
        'Quitte à tester sans ___ à l’aveugle, autant prendre une seule séance à la ___ et décider ensuite en toute ___ de cause.',
        [['t’engager'], ['carte'], ['connaissance']],
        {
          choices: [
            ['t’engager', 'travailler', 'payer'],
            ['carte', 'fois', 'hausse'],
            ['connaissance', 'perte', 'urgence'],
          ],
          explain: b('« Quitte à… sans t’engager » + « à la carte » + C1 idiom « en toute connaissance de cause » (with full knowledge).', 'Tournures C1 : « quitte à », « à la carte » et l’expression « en toute connaissance de cause ».'),
        },
      ),
      ord(
        P.order,
        'Quitte à hésiter sur le trimestre , commence à la carte pour juger en toute connaissance de cause .',
        {
          tr: b('Rather than hesitating over the whole term, start pay-as-you-go so you can judge with full knowledge.', 'Quitte à hésiter sur le trimestre, commence à la carte pour juger en toute connaissance de cause.'),
          extra: ['toujours'],
          explain: b('C1 opener « Quitte à + infinitive , » + Plan B action « commence à la carte » + C1 idiom « pour juger en toute connaissance de cause . ».', 'Structure C1 « Quitte à… » menant à l’expression idiomatique « en toute connaissance de cause ».'),
        },
      ),
      conj(
        'transiger',
        b('Present tense (formal/analytical negotiation verb: watch -ge- before -ons)', 'Présent (verbe de négociation : attention à -ge- devant -ons)'),
        [
          ['je', 'transige'],
          ['tu', 'transiges'],
          ['il / elle', 'transige'],
          ['nous', 'transigeons'],
          ['vous', 'transigez'],
          ['ils / elles', 'transigent'],
        ],
        {
          given: [0, 3],
          explain: b('Keep e after g in « nous transigeons » (« Même si tu ne transiges pas sur la souplesse, leur clause de report te protège »).', 'Gardez le e après g à « nous transigeons » ; s’emploie souvent avec « sur » (« transiger sur la qualité »).'),
        },
      ),
      say(
        'J’entends bien que le forfait trimestriel te bloque d’emblée, mais justement tu peux commencer à la carte sans aucun engagement ni perte sèche.',
        b('I completely understand the quarterly bundle puts you off right away, yet you can start pay-as-you-go with zero commitment or sunk loss.', 'J’entends bien que le forfait trimestriel te bloque d’emblée, mais justement tu peux commencer à la carte sans aucun engagement ni perte sèche.'),
        { tip: b('Step 1 (Plan B Pivot): Deliver "d’emblée" and "sans perte sèche" smoothly as natural spoken French.', 'Étape 1 (Pivot Plan B) : enchaînez « d’emblée » et « sans perte sèche » avec fluidité orale.') },
      ),
      say(
        'À défaut de payer dix-huit euros à l’aveugle, viens samedi en même temps que moi, et si la séance te déçoit je t’offre le café après pour compenser.',
        b('Short of paying eighteen euros blindly, come on Saturday at the same time as me, and if the session disappoints you I will treat you to coffee afterward to make up for it.', 'À défaut de payer dix-huit euros à l’aveugle, viens samedi en même temps que moi, et si la séance te déçoit je t’offre le café après pour compenser.'),
        { tip: b('Step 2 (Plan C Buddy Pact): Smile slightly as you speak so the compromise sounds spontaneous and generous.', 'Étape 2 (Pacte Plan C) : gardez une voix souriante pour que le compromis sonne spontané.') },
      ),
      say(
        'Comme ça, tu juges sur pièce en toute connaissance de cause sans avoir risqué le moindre centime sur un trimestre entier.',
        b('That way, you judge firsthand with full facts without having risked a single cent on a full term.', 'Comme ça, tu juges sur pièce en toute connaissance de cause sans avoir risqué le moindre centime sur un trimestre entier.'),
        { tip: b('Step 3 (C1 Closer): Articulate "en toute connaissance de cause" cleanly without rushing.', 'Étape 3 (Conclusion C1) : posez bien « en toute connaissance de cause » sans précipitation.') },
      ),
    ],
    [
      b('Always map Plan A (full), Plan B (lighter/flexible), and Plan C (zero-risk shared pact) while scanning the document.', 'Repérez dès le début les paliers Plan A, Plan B et Plan C dans chaque document.'),
      b('Use C1 idioms like « juger sur pièce », « à l’aveugle », and « en toute connaissance de cause » in spoken tu.', 'Intégrez « juger sur pièce », « à l’aveugle » et « en toute connaissance de cause » au tutoiement naturel.'),
      b('Offer a human buddy pact when even small financial risk holds a friend back.', 'Proposez un petit pacte d’amitié quand même une dépense modique freine votre interlocuteur.'),
    ],
    [
      ['tester à l’aveugle', b('to test blindly without trying first', 'payer avant même d’avoir pu voir à quoi cela ressemble')],
      ['en toute connaissance de cause', b('in full possession of the facts', 'décider après avoir constaté concrètement par soi-même')],
      ['quitte à (+ inf.)', b('even if it means / rather than…', 'introduit un choix pragmatique pour éviter un risque')],
      ['une perte sèche', b('a dead / unrecovered loss', 'argent dépensé sans aucun retour ni bénéfice')],
      ['jouer finement', b('to play it smart / skillfully', 'trouver une réplique habile qui désarme l’objection')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eob-06-l5-devoir-note-tef', 'tef26-eob-06-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Stubborn Objections (C1)', 'Devoir noté type TEF : objections tenaces et compromis (C1)'),
    b('Pass your C1 TEF Section B graded assignment on a cooperative bike workshop, defeating repeated budget, skill, and time refusals.', 'Réussir votre devoir noté type TEF Section B (C1) autour d’une coopérative vélo malgré des refus tenaces sur le prix, la technique et le temps.'),
    [
      b('Synthesize a multi-clause cooperative membership offer into a sharp C1 opening without reading lines aloud', 'Synthétiser les atouts d’une coopérative sans réciter l’annonce'),
      b('Apply Acknowledge-Reframe-Resolve with C1 concessive precision through three consecutive pushbacks', 'Enchaîner Reconnaître-Recadrer-Résoudre avec précision concessive face à trois freins distincts'),
      b('Close a realistic C1 stubborn-friend dialogue with a reversible Plan C commitment', 'Conclure un échange C1 difficile sur un accord réversible et réaliste'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: EO Section B (C1 Compromises)', 'Devoir noté type TEF : EO Section B (C1 Objections tenaces)'),
        b(
          '**Exam Protocol**: Read **Coopérative Atelier Vélo Autonome** carefully, complete the 7 timed C1 evaluation items (zero penalty on MCQs), then persuade stubborn friend **Damien** across multiple consecutive refusals before recording your closing line. Keep **tu**, deploy **C1 concessives**, and escalate cleanly from **Plan A -> Plan B -> Plan C**.',
          '**Protocole d’examen** : lisez **Coopérative Atelier Vélo Autonome**, réussissez les 7 exercices chronométrés C1 (écoute, recadrage, syntaxe, dictée), puis convainquez **Damien** malgré ses refus répétés avant de prononcer votre conclusion. Gardez le **tutoiement**, employez les **concessions C1** et passez habilement du **Plan A au Plan B puis au Plan C**.',
        ),
      ),
      doc(
        DOC_EXAM_RENOVATION_VELO,
        b('Your friend Damien needs his bike brakes fixed, thinks DIY means struggling alone, refuses paying 75 € upfront, and says his Saturdays are busy. Which Plan A -> Plan B -> Plan C ladder does the flyer support?', 'Votre ami Damien doit réparer ses freins de vélo, craint de bricoler seul, refuse de sortir 75 € et a des samedis chargés. Quelle échelle Plan A -> B -> C repose fidèlement sur l’annonce ?'),
        [
          b('Plan A: 75 € annual pass with cost-price parts & volunteer mechanics; Plan B: Thursday evening slot + 40 € solidarity rate if eligible; Plan C: free first diagnostic visit with zero obligation to join.', 'Plan A : cotisation annuelle à 75 € avec pièces à prix coûtant et mécanos bénévoles ; Plan B : créneau jeudi soir (ou tarif solidaire 40 €) ; Plan C : première visite diagnostic gratuite sans obligation d’adhérer.'),
          b('Plan A: paying a commercial shop 200 € immediately; Plan B: buying a new bike; Plan C: walking all winter.', 'Plan A : payer 200 € en boutique classique ; Plan B : acheter un vélo neuf ; Plan C : marcher tout l’hiver.'),
          b('Reading out Nantes / Québec, 75 €, 40 €, and Thursday evening verbatim without mentioning the free diagnostic.', 'Lire Nantes / Québec, 75 €, 40 € et jeudi soir mot à mot sans mentionner le diagnostic gratuit.'),
          b('Promising volunteer mechanics will repair the bike at his house on Sundays for free.', 'Promettre que les mécanos bénévoles viendront réparer son vélo chez lui gratuitement le dimanche.'),
        ],
        {
          timer: 45,
          explain: b('Accurate C1 triage extracts all three negotiation tiers directly from the text without inventing unsupported claims.', 'Le bon candidat extrait fidèlement les trois paliers réels du document sans jamais inventer de promesse.'),
        },
      ),
      hear(
        'Franchement, je ne vais pas lâcher soixante-quinze euros d’un coup alors que je ne sais même pas tenir une clé à molette et que j’ai juste un problème de frein.',
        b('Pick the strongest C1 response combining empathy, mechanical support, and cost-reversal.', 'Choisissez la réponse C1 la plus juste sur l’argent et le manque de savoir-faire.'),
        [
          b('J’entends bien que sortir soixante-quinze euros pour un simple frein te semble disproportionné, mais justement tu ne bricoles pas seul : des mécanos bénévoles te guident et tu paies les pièces à prix coûtant au lieu de payer plein tarif en boutique.', 'J’entends bien que sortir soixante-quinze euros pour un simple frein te semble disproportionné, mais justement tu ne bricoles pas seul : des mécanos bénévoles te guident et tu paies les pièces à prix coûtant au lieu de payer plein tarif en boutique.'),
          b('Mais tout le monde sait réparer des freins avec une simple vidéo sur Internet aujourd’hui.', 'Mais tout le monde sait réparer des freins avec une simple vidéo sur Internet aujourd’hui.'),
          b('Si tu trouves soixante-quinze euros trop chers, c’est que tu préfères marcher à pied.', 'Si tu trouves soixante-quinze euros trop chers, c’est que tu préfères marcher à pied.'),
          b('La coopérative se trouve à Nantes et propose aussi des ateliers le samedi matin.', 'La coopérative se trouve à Nantes et propose aussi des ateliers le samedi matin.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Uses C1 subjunctive concession (« te semble disproportionné »), highlights volunteer guidance, and compares parts at cost vs commercial shop markups.', 'Concession élégante au subjonctif, aide des mécaniciens bénévoles et économie nette par rapport à un atelier classique.'),
        },
      ),
      hear(
        'Mouais, même avec des pièces à prix coûtant, mes samedis matins sont déjà pris par le foot des enfants, et payer une adhésion à l’année juste pour tester ça me refroidit.',
        b('Which reply solves BOTH the Saturday schedule conflict AND the annual-fee reluctance?', 'Quelle réponse lève à la fois le conflit du samedi matin et la réticence sur l’adhésion annuelle ?'),
        [
          b('Justement, tu as aussi le créneau guidé du jeudi soir à la place du samedi, et à défaut d’adhérer tout de suite, la première visite diagnostic est gratuite et sans aucune obligation de cotiser le jour même.', 'Justement, tu as aussi le créneau guidé du jeudi soir à la place du samedi, et à défaut d’adhérer tout de suite, la première visite diagnostic est gratuite et sans aucune obligation de cotiser le jour même.'),
          b('Alors annule le foot de tes enfants deux samedis par mois pour réparer ton vélo.', 'Alors annule le foot de tes enfants deux samedis par mois pour réparer ton vélo.'),
          b('Tu es obligé de payer l’année complète dès la porte d’entrée avant même de montrer ton vélo.', 'Tu es obligé de payer l’année complète dès la porte d’entrée avant même de montrer ton vélo.'),
          b('Le tarif solidaire de quarante euros règle automatiquement tous tes problèmes d’emploi du temps.', 'Le tarif solidaire de quarante euros règle automatiquement tous tes problèmes d’emploi du temps.'),
        ],
        {
          voice: 'm',
          timer: 35,
          explain: b('Pivots cleanly to Thursday evening and triggers Plan C: the free no-obligation diagnostic visit.', 'Pivote vers le jeudi soir et déclenche le plan C parfait : la visite diagnostic gratuite sans engagement.'),
        },
      ),
      mc(
        P.best,
        [
          b('Quand bien même tu n’aurais besoin de l’atelier que deux fois dans l’année, entre la main-d’œuvre et les pièces à prix coûtant, l’adhésion serait vite amortie.', 'Quand bien même tu n’aurais besoin de l’atelier que deux fois dans l’année, entre la main-d’œuvre et les pièces à prix coûtant, l’adhésion serait vite amortie.'),
          b('Quand bien même tu as besoin de l’atelier une fois, tu ne dois pas hésiter devant soixante-quinze euros.', 'Quand bien même tu as besoin de l’atelier une fois, tu ne dois pas hésiter devant soixante-quinze euros.'),
          b('À supposer que tu viens jeudi soir, vous réparerez votre vélo entièrement tout seul.', 'À supposer que tu viens jeudi soir, vous réparerez votre vélo entièrement tout seul.'),
          b('En contrepartie de la cotisation, tu perds le droit d’utiliser l’outillage professionnel.', 'En contrepartie de la cotisation, tu perds le droit d’utiliser l’outillage professionnel.'),
        ],
        {
          timer: 30,
          fr: 'Quelle phrase combine correctement la syntaxe C1 « quand bien même + conditionnel » et la rentabilité nette ?',
          explain: b('Accurate conditional pairing (« tu n’aurais… serait vite amortie ») showing true C1 morphosyntactic control.', 'Accord exact du conditionnel après « quand bien même » pour prouver le seuil de rentabilité très bas.'),
        },
      ),
      gap(
        P.completeText,
        'J’entends bien que l’adhésion annuelle te ___ à première vue, mais à ___ de cotiser dès jeudi, la première visite diagnostic reste entièrement ___ .',
        [['refroidisse'], ['défaut'], ['gratuite']],
        {
          choices: [
            ['refroidisse', 'refroidit', 'refroidira'],
            ['défaut', 'cause', 'force'],
            ['gratuite', 'payante', 'annuelle'],
          ],
          explain: b('Subjunctive « refroidisse » after « j’entends bien que », fallback « à défaut de », and free Plan C « gratuite ».', 'Subjonctif « refroidisse », repli « à défaut de » et garantie « gratuite ».'),
        },
      ),
      ord(
        P.order,
        'À défaut d’adhérer dès ce soir , viens simplement faire le diagnostic gratuit jeudi sans t’engager .',
        {
          tr: b('Short of joining tonight, simply come for the free Thursday diagnostic without committing.', 'À défaut d’adhérer dès ce soir, viens simplement faire le diagnostic gratuit jeudi sans t’engager.'),
          extra: ['payer'],
          explain: b('C1 fallback « À défaut d’adhérer dès ce soir , » + gentle Plan C invitation + zero lock-in.', 'Connecteur C1 « À défaut de… » suivi du plan C concret le jeudi soir sans engagement.'),
        },
      ),
      conj(
        'concéder',
        b('Present tense (watch acute-to-grave accent shift: je concède / nous concédons)', 'Présent (alternance é / è devant syllabe muette : je concède / nous concédons)'),
        [
          ['je', 'concède'],
          ['tu', 'concèdes'],
          ['il / elle', 'concède'],
          ['nous', 'concédons'],
          ['vous', 'concédez'],
          ['ils / elles', 'concèdent'],
        ],
        {
          given: [0, 3],
          explain: b('Acute é shifts to grave è when followed by a silent ending (concède, concèdent) and stays é in nous concédons / vous concédez.', 'Accent grave è devant syllabe muette (concède, concèdent), accent aigu é avec nous et vous.'),
        },
      ),
      dict(
        'En contrepartie d’une modeste cotisation, tu évites la main-d’œuvre coûteuse et tu apprends sur place.',
        {
          voice: 'f',
          hint: b('Watch hyphenated compound « la main-d’œuvre » and spelling of « coûteuse ».', 'Attention au nom composé « la main-d’œuvre » et au féminin « coûteuse ».'),
        },
      ),
      dlg(
        b('Capstone TEF EO-B Negotiation: Convincing Stubborn Damien (C1)', 'Jeu de rôle noté TEF EO-B : négociation C1 avec Damien'),
        b('Sustain C1 composure across Damien’s stubborn objections on shop comparisons, DIY fear, annual cost, and Saturday conflicts.', 'Gardez votre sang-froid C1 face aux refus répétés de Damien sur le bricolage, le tarif annuel et le samedi matin.'),
        [['Vous', 'f'], ['Damien', 'm']],
        [
          [0, { options: ['Dis Damien, au lieu de laisser une fortune au magasin pour tes freins, tu devrais voir la coopérative vélo du quartier : accès aux outils pro, pièces à prix coûtant et bénévoles qui guident.', 'Damien, je te lis le tract : Coopérative Atelier Vélo Autonome, cotisation annuelle soixante-quinze euros.', 'Il faut que tu achètes soixante-quinze euros de cotisation annuelle dès ce matin.'], explain: b('Frames the cooperative immediately against commercial shop markups rather than quoting lines blindly.', 'Pose l’avantage comparatif dès l’ouverture en tutoiement sans lecture littérale.') }],
          [1, 'Soixante-quinze euros par an ? Franchement, je suis nul en mécanique et j’ai juste un frein qui frotte, donc payer à l’année pour me débrouiller tout seul, non merci.', '75 euros a year? Honestly, I am terrible at mechanics and just have a rubbing brake, so paying yearly to fend for myself, no thanks.'],
          [0, { options: ['J’entends bien que sortir soixante-quinze euros te semble lourd si tu crains d’être lâché seul. Mais justement, les mécanos bénévoles t’accompagnent étape par étape, et rien qu’en main-d’œuvre économisée sur une réparation l’adhésion s’amortit vite.', 'Tu te trompes, soixante-quinze euros ce n’est vraiment pas grand-chose pour toute une année.', 'De toute façon tout le monde devrait savoir réparer un vélo sans aide.'], explain: b('Uses C1 subjunctive concession, clarifies guided support by volunteer mechanics, and reframes shop labor savings.', 'Concession au subjonctif, présence rassurante des bénévoles et économie de main-d’œuvre.') }],
          [1, 'C’est plus rassurant pour l’aide, sauf que mes samedis sont déjà pris par le foot des petits, et signer pour un an avant même d’avoir vu le local ça me bloque encore.', 'That is more reassuring for help, except my Saturdays are already booked with the kids’ soccer, and signing for a year before seeing the workshop still blocks me.'],
          [0, { options: ['Justement, il ne s’agit pas tant de signer à l’aveugle que de tester tranquille : ils ouvrent aussi le jeudi soir, et à défaut d’adhérer tout de suite, la première visite diagnostic est gratuite sans aucune obligation. On passe jeudi après le bureau ?', 'Dommage, il n’y a vraiment pas d’autre solution si le samedi est complet pour toi.', 'Alors paie les quarante euros du tarif solidaire même si tu n’y es pas admissible.'], explain: b('Reframes with « il ne s’agit pas tant de X que de Y », pivots to Thursday evening, and closes on the zero-risk free diagnostic Plan C.', 'Recadre finement, pivote sur le jeudi soir et conclut avec le diagnostic gratuit sans engagement.') }],
          [1, 'Si on peut venir le jeudi soir et qu’on me fait un premier diagnostic gratuit sans m’obliger à sortir la carte bleue le jour même, là tu as gagné ! Je viens jeudi !', 'If we can come Thursday evening and they give me a free initial diagnostic without forcing me to pull out my wallet that day, then you win! I am coming Thursday!'],
        ],
        false,
      ),
      say(
        'Parfait, à défaut de t’engager pour l’année tout de suite, on passe simplement jeudi soir pour le diagnostic gratuit afin que tu juges sur pièce.',
        b('Perfect, short of committing for the year right away, we will simply drop by Thursday evening for the free diagnostic so you can judge firsthand.', 'Parfait, à défaut de t’engager pour l’année tout de suite, on passe simplement jeudi soir pour le diagnostic gratuit afin que tu juges sur pièce.'),
        { tip: b('Deliver "afin que tu juges sur pièce" cleanly: subjunctive mastery right at your C1 finish line!', 'Soignez « afin que tu juges sur pièce » : une touche C1 impeccable pour clore l’épreuve.') },
      ),
    ],
    [
      b('Maintain a three-tier escalation map: Plan A (full) -> Plan B (flexible/evening) -> Plan C (free diagnostic/trial).', 'Gardez toujours trois paliers prêts : Plan A -> Plan B -> Plan C sans risque.'),
      b('Master C1 modal precision: j’entends bien que + subj., encore faut-il que + subj., quand bien même + cond.', 'Maîtrisez les modes : j’entends bien que + subjonctif, encore faut-il que + subjonctif, quand bien même + conditionnel.'),
      b('Never sound frustrated after two refusals; treat each pushback as a clue to your friend’s real priority.', 'Ne montrez jamais d’agacement après deux refus ; chaque objection révèle le bon levier à activer.'),
    ],
    [
      ['la main-d’œuvre', b('labor cost', 'prix du travail manuel facturé par un professionnel')],
      ['à prix coûtant', b('at cost price', 'vendu sans aucune marge commerciale ajoutée')],
      ['disproportionné(e)', b('disproportionate', 'jugé trop élevé par rapport au besoin réel')],
      ['lâché(e) tout seul', b('left to fend for oneself', 'abandonné sans explication ni encadrement')],
      ['afin que (+ subj.)', b('so that / in order that', 'conjonction de but suivie obligatoirement du subjonctif')],
    ],
  ),
];

export default lessons;
