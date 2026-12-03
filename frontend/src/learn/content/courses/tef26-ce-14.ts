import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In the upper B2 zone of the modernized TEF Compréhension écrite (40 questions in 60 minutes, free navigation, zero penalty), writers rarely reject an idea bluntly or promise absolute certainty. Instead, they rely on cautious hedging (tend à, ne suffit guère), distancing quotation marks, journalistic conditionals, and polite understatement. Learn to spot always/never scope traps and read between the lines accurately.',
    'Dans la zone B2 supérieure du TEF Compréhension écrite modernisé (40 questions en 60 minutes, navigation libre, zéro point négatif), les auteurs évitent les jugements brutaux. Ils utilisent atténuations (tend à, ne suffit guère), guillemets de mise à distance, conditionnel journalistique et litotes polies. Apprenez à déjouer les pièges d’exagération et à saisir l’attitude implicite exacte.',
  ),
  outcomes: [
    b('Reject absolute scope distractors (toujours, jamais, garantit, uniquement) when a text uses cautious hedging', 'Éliminer les distracteurs extrêmes (toujours, jamais, garantit, uniquement) face à un texte modulé'),
    b('Decode distancing quotation marks, "soi-disant / prétendu", and journalistic conditionals signaling unverified claims', 'Décoder guillemets critiques, « prétendu » et conditionnel d’incertitude marquant la réserve de l’auteur'),
    b('Recognize polite French criticism and understatement in audit emails, reviews, and funding letters', 'Identifier critiques feutrées et refus polis dans courriels d’audit, chroniques et lettres de réponse'),
    b('Parse double negatives and litotes (n’est pas sans, loin d’être négligeable, ne saurait dispenser de) without reversing polarity', 'Comprendre litotes et doubles négations (n’est pas sans, loin d’être négligeable, ne saurait dispenser de) sans contresens'),
  ],
};

const DOC_ESSAI_ECOLE_NUMERIQUE: Doc = {
  look: 'article',
  title: b('Tablettes en classe : outil d’appui ou solution miracle ?', 'Tablettes en classe : outil d’appui ou solution miracle ?'),
  source: b('Cahiers Pédagogiques 2026', 'Cahiers Pédagogiques 2026'),
  text: 'Dans plusieurs académies, l’équipement individuel des collégiens en tablettes numériques peut soutenir l’engagement des élèves lorsque les enseignants disposent d’un accompagnement technique continu.\n\nEn revanche, les évaluations longitudinales rappellent que le matériel seul ne suffit guère à relever les résultats en lecture et risque tout au plus d’alourdir la distraction si les usages ne sont pas strictement encadrés.',
};

const DOC_RAPPORT_TELEMEDECINE: Doc = {
  look: 'page',
  title: b('Observatoire des soins - Bilan de la téléconsultation', 'Observatoire des soins - Bilan de la téléconsultation'),
  source: b('Synthèse régionale 2026', 'Synthèse régionale 2026'),
  text: 'Selon les données recueillies sur trois ans, le recours aux consultations vidéo tend à désengorger les cabinets médicaux pour les renouvellements d’ordonnances courantes et le suivi dermatologique simple.\n\nDans une certaine mesure, il améliore l’accès des habitants éloignés, sans pour autant se substituer à l’examen clinique en présentiel dès que des symptômes complexes apparaissent.',
};

const DOC_CHRONIQUE_PROMESSE_VERTE: Doc = {
  look: 'article',
  title: b('Le mirage commercial du « vol neutre en carbone »', 'Le mirage commercial du « vol neutre en carbone »'),
  source: b('Chronique Consommation', 'Chronique Consommation'),
  text: 'À en croire la nouvelle campagne publicitaire de la compagnie aérienne, cocher une option à deux euros garantirait un « vol entièrement neutre en carbone » grâce à la plantation de jeunes arbres à l’étranger.\n\nEn réalité, ce prétendu équilibre écologique reposerait sur des parcelles déjà menacées d’incendies et ne compenserait qu’une fraction différée sur trente ans des émissions immédiates du kérosène.',
};

const DOC_COURRIEL_AUDIT_INTERNE: Doc = {
  look: 'email',
  title: b('Re : Bilan préliminaire du nouveau portail usagers', 'Re : Bilan préliminaire du nouveau portail usagers'),
  source: b('Direction Qualité et Systèmes', 'Direction Qualité et Systèmes'),
  text: 'Bonjour Claire,\nVotre équipe a déployé le nouveau formulaire dans des délais serrés et l’ergonomie générale constitue un progrès appréciable par rapport à l’ancienne version.\n\nCela étant dit, le taux d’abandon à l’étape des pièces jointes laisse encore quelque peu à désirer sur téléphone mobile. Il serait sans doute prématuré de généraliser l’outil à l’ensemble des démarches avant un réexamen attentif du parcours d’authentification.',
};

const DOC_CRITIQUE_PLAZA: Doc = {
  look: 'article',
  title: b('Inauguration de l’esplanade des Arts : grandeur minérale et ombre absente', 'Inauguration de l’esplanade des Arts : grandeur minérale et ombre absente'),
  source: b('Revue Architecture et Cité', 'Revue Architecture et Cité'),
  text: 'On saluera volontiers l’ambition architecturale de la nouvelle esplanade, dont la pierre claire met admirablement en valeur la façade restaurée du théâtre municipal et libère la vue jusqu’au fleuve.\n\nOn regrettera toutefois, non sans paradoxe pour un chantier achevé en 2026, que l’absence quasi totale d’arbres à grand feuillage transforme dès quatorze heures cet espace monumental en fournaise minérale désertée par les familles jusqu’au soir.',
};

const DOC_LETTRE_QUARTIER: Doc = {
  look: 'letter',
  title: b('Comité cycliste Saint-Laurent - Aménagement des pistes d’hiver', 'Comité cycliste Saint-Laurent - Aménagement des pistes d’hiver'),
  source: b('Lettre ouverte aux élus municipaux', 'Lettre ouverte aux élus municipaux'),
  text: 'Madame la Maire,\nNous tenons à remercier vos services pour le resurfaçage soigné de l’avenue Laurier, attendu depuis plusieurs années par les usagers quotidiens.\n\nIl convient néanmoins de souligner que deux intersections dépourvues de signalisation lumineuse dédiée et un déneigement parfois tardif des bordures exposent encore les cyclistes à des manœuvres périlleuses dès la tombée de la nuit en janvier.',
};

const DOC_ARTICLE_REPARABILITE: Doc = {
  look: 'article',
  title: b('Indice de réparabilité : un repère utile mais encore timide', 'Indice de réparabilité : un repère utile mais encore timide'),
  source: b('Magazine Économie Circulaire', 'Magazine Économie Circulaire'),
  text: 'Affiché désormais sur les téléphones et appareils électroménagers, l’indice officiel aide indéniablement les acheteurs à comparer la disponibilité des pièces détachées et la clarté des notices techniques.\n\nPour autant, cette avancée réelle reste timide tant que certains fabricants conservent des batteries collées et facturent l’écran de remplacement presque au prix d’un appareil neuf, limitant de fait l’allongement effectif de la durée d’usage.',
};

const DOC_NOTE_INNOVATION_AGRICOLE: Doc = {
  look: 'page',
  title: b('Capteurs d’irrigation connectés : promesses et réserves agronomiques', 'Capteurs d’irrigation connectés : promesses et réserves agronomiques'),
  source: b('Institut technique des cultures', 'Institut technique des cultures'),
  text: 'Si l’économie d’eau permise par les sondes d’humidité du sol est loin d’être négligeable dans les exploitations maraîchères, leur déploiement à grande échelle n’est pas sans poser problème aux petites fermes endettées.\n\nDe plus, l’automatisation du pilotage ne saurait dispenser d’une surveillance humaine régulière des canalisations : une fuite ignorée sous paillage ne fait que reporter la perte hydrique sans alléger la facture annuelle.',
};

const DOC_ARTICLE_REFORME_HORAIRES: Doc = {
  look: 'article',
  title: b('Horaires de bureau décalés : un remède qui n’a guère convaincu', 'Horaires de bureau décalés : un remède qui n’a guère convaincu'),
  source: b('Tribune Mobilité et Travail', 'Tribune Mobilité et Travail'),
  text: 'Présentée comme un levier simple pour désengorger les rames de métro à 8 h 30, l’incitation aux horaires de bureau décalés n’a guère convaincu les salariés interrogés six mois après l’essai.\n\nSans coordination avec l’ouverture des garderies ni maintien des correspondances de bus après 19 h, décaler l’entrée au travail ne fait souvent que déplacer l’encombrement d’une demi-heure tout en pénalisant les parents isolés.',
};

const C = 'tef26-ce-14';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-14-l1-hedging-vs-extreme-scope', 'tef26-ce-14-l1-attenuation-et-pieges-portee'],
    b('Hedging expressions vs extreme-scope distractors', 'Expressions d’atténuation et pièges d’exagération'),
    b('Spot when a cautious French writer narrows a claim (tend à, ne suffit guère, tout au plus) so you reject extreme all-or-nothing distractors.', 'Repérer quand un auteur nuance son propos (tend à, ne suffit guère, tout au plus) pour éliminer les distracteurs excessifs.'),
    [
      b('Calibrate hedging verbs and adverbs (peuvent soutenir, tend à, dans une certaine mesure)', 'Calibrer exactement les verbes et adverbes d’atténuation en B2'),
      b('Catch absolute scope traps (toujours, garantit, uniquement, remplace) in wrong options', 'Repérer les mots pièges absolus (toujours, garantit, uniquement, remplace) dans les options'),
      b('Distinguish partial relief ("désengorger pour les renouvellements") from total substitution', 'Distinguer un soulagement partiel d’un remplacement intégral'),
    ],
    12,
    [
      exam(
        b('Scope calibration in TEF Reading B2 (40 Q / 60 min)', 'Calibrage de portée au TEF B2 (40 Q / 60 min)'),
        b(
          'In the modernized **TEF CE** (40 items, 60 min, free navigation, zero penalty), a classic B2 distractor takes a **carefully hedged sentence** (`tend à désengorger`, `peut soutenir lorsque…`, `ne suffit guère`) and quietly swaps the modal verb for an **extreme guarantee** (`garantit systématiquement`, `remplace entièrement`, `échoue toujours`). Always match the **strength** of the statement, not only its topic!',
          'Au **TEF CE** modernisé (40 questions, 60 min, navigation libre, sans point négatif), un piège B2 classique transforme une **phrase prudemment nuancée** (`tend à désengorger`, `peut soutenir lorsque…`, `ne suffit guère`) en **certitude absolue** (`garantit systématiquement`, `remplace entièrement`, `échoue toujours`). Comparez la **force** de l’affirmation autant que son thème !',
        ),
      ),
      card(
        b('French Scope Calibration Ladder', 'L’échelle d’intensité et de portée en français'),
        b(
          'Match the exact degree of certainty between text and answer choice:',
          'Vérifiez toujours que l’option choisie respecte exactement le degré d’affirmation du texte :',
        ),
        {
          table: {
            head: [b('Text hedging phrase', 'Modulation dans le texte'), b('Real meaning', 'Portée réelle'), b('Scope trap to reject', 'Piège d’exagération')],
            rows: [
              ['tend à + infinitif', b('shows a tendency toward', 'a tendance à produire tel effet'), b('produit systématiquement', 'always produces')],
              ['ne suffit guère à', b('is barely / hardly enough to', 'ne suffit presque pas à'), b('empêche totalement de', 'completely prevents')],
              ['dans une certaine mesure', b('to a limited extent / partly', 'partiellement, sous conditions'), b('dans tous les cas sans exception', 'in all cases without exception')],
              ['sans pour autant + inf.', b('without thereby doing X', 'sans aller jusqu’à remplacer/prouver X'), b('en supprimant totalement X', 'by completely eliminating X')],
            ],
          },
        },
      ),
      flash(
        b('Core B2 hedging & scope expressions', 'Expressions d’atténuation et de portée B2'),
        [
          ['tendre à', b('to tend to / lean toward', 'montrer une orientation fréquente mais non absolue')],
          ['ne guère suffire à', b('to fall short / be scarcely enough to', 'être insuffisant pour atteindre le résultat')],
          ['dans une certaine mesure', b('to some degree / up to a point', 'partiellement, avec des limites')],
          ['sans pour autant', b('without thereby / without going so far as to', 'sans entraîner pour autant cette conséquence')],
          ['tout au plus', b('at most / at the very outside', 'au maximum, sans espérer davantage')],
          ['être loin de', b('to be far from (achieving/being)', 'rester très éloigné d’un seuil ou résultat')],
        ],
      ),
      doc(
        DOC_ESSAI_ECOLE_NUMERIQUE,
        b('Which statement accurately reflects the article’s nuanced conclusion on classroom tablets?', 'Quelle affirmation restitue fidèlement la conclusion nuancée de l’article sur les tablettes en classe ?'),
        [
          b('Tablets can support engagement if teachers receive ongoing technical backing, yet hardware alone barely raises reading scores.', 'Les tablettes peuvent soutenir l’engagement avec un appui technique continu, mais le matériel seul ne suffit guère à améliorer la lecture.'),
          b('Equipping middle-schoolers with tablets guarantees immediate reading gains across every school.', 'Doter les collégiens de tablettes garantit une hausse immédiate du niveau de lecture dans toutes les écoles.'),
          b('Tablets should be banned completely because they always prevent teachers from teaching.', 'Les tablettes doivent être interdites partout car elles empêchent toujours d’enseigner.'),
          b('Technical support is unnecessary once students know how to use digital screens.', 'L’accompagnement technique devient inutile dès que les élèves savent utiliser un écran.'),
        ],
        {
          explain: b('Notice the double scope check: "peut soutenir... lorsque" (conditional possibility) + "ne suffit guère à relever" (hardly enough alone). Options 2-4 turn hedging into absolutes ("garantit", "toujours", "inutile").', 'Double modulation : « peut soutenir… lorsque » (conditionnel positif) et « ne suffit guère » (insuffisant seul), contre des options absolues.'),
        },
      ),
      doc(
        DOC_RAPPORT_TELEMEDECINE,
        b('What limitation on telemedicine does the 2026 regional brief emphasize?', 'Quelle limite de la téléconsultation cette synthèse régionale met-elle en avant ?'),
        [
          b('It eases clinic load for routine renewals and simple checks, yet cannot replace in-person exams for complex symptoms.', 'Elle tend à désengorger les cabinets pour les renouvellements et cas simples, sans remplacer l’examen en présentiel pour les symptômes complexes.'),
          b('It completely eliminates the need for in-person medical appointments in rural zones.', 'Elle supprime entièrement le besoin de consultations médicales sur place en zone rurale.'),
          b('It worsens clinic congestion whenever patients request simple prescription renewals.', 'Elle aggrave l’engorgement des cabinets lors des simples renouvellements d’ordonnance.'),
          b('Dermatology follow-ups cannot be handled remotely under any circumstances.', 'Le suivi dermatologique ne peut jamais se faire par consultation vidéo.'),
        ],
        {
          explain: b('"Tend à désengorger... pour les renouvellements... sans pour autant se substituer à l’examen clinique" blocks both total-replacement (Option 2) and total-failure (Options 3-4) traps.', '« Tend à désengorger » + « sans pour autant se substituer » exclut à la fois le remplacement total et l’inefficacité totale.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('At the very most, it risks increasing distraction rather than bringing clear gains.', 'Dans le pire cas, cela risque surtout d’accentuer la distraction sans réel gain.'),
          b('It will definitely double student concentration in every subject.', 'Cela va à coup sûr doubler la concentration des élèves dans chaque matière.'),
          b('Every school has already solved screen distraction permanently.', 'Chaque établissement a déjà réglé définitivement le problème des écrans.'),
          b('The budget is more than sufficient to cover all technical needs.', 'Le budget dépasse largement l’ensemble des besoins techniques.'),
        ],
        {
          fr: 'Dans DOC_ESSAI_ECOLE_NUMERIQUE, quelle nuance apporte « tout au plus » dans « risque tout au plus d’alourdir la distraction » ?',
          explain: b('"Tout au plus" caps the maximum expected effect ("at most"), signaling skepticism toward big claims.', '« Tout au plus » borne l’effet maximal envisageable, souvent avec une nuance sceptique.'),
        },
      ),
      sort(
        b('Sort each statement into Hedged / Calibrated B2 claim or Extreme / Overstated scope trap.', 'Classez : Affirmation nuancée et calibrée (B2) ou Piège d’exagération absolue.'),
        [b('Hedged / Calibrated B2 claim', 'Affirmation nuancée (B2)'), b('Extreme / Overstated scope trap', 'Piège d’exagération absolue')],
        [
          ['Tend à réduire la file pour les cas simples', 0],
          ['Garantit systématiquement la réussite scolaire', 1],
          ['Peut soutenir l’effort sous réserve d’encadrement', 0],
          ['Remplace intégralement toute visite en cabinet', 1],
          ['Ne suffit guère à transformer les résultats à lui seul', 0],
          ['Échoue toujours quelles que soient les conditions', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['tendre à', b('to show a general tendency toward', 'avoir tendance à produire tel effet')],
          ['ne guère suffire', b('to fall short / barely be enough', 'être insuffisant pour atteindre un but')],
          ['sans pour autant', b('without thereby / yet not going so far as', 'sans entraîner nécessairement l’effet inverse')],
          ['tout au plus', b('at most / at the outer limit', 'au maximum, sans dépasser cette limite')],
          ['dans une certaine mesure', b('to a certain extent / partially', 'partiellement, avec des bornes')],
        ],
      ),
      gap(
        P.completeText,
        'Si cet outil ___ à accélérer les démarches simples, il ne ___ guère à remplacer le diagnostic humain et améliore l’accès dans une ___ mesure seulement.',
        [['tend'], ['suffit'], ['certaine']],
        {
          choices: [
            ['tend', 'garantit', 'risque'],
            ['suffit', 'substitue', 'remplace'],
            ['certaine', 'totale', 'unique'],
          ],
          explain: b('Tend à (tends to), ne suffit guère (hardly suffices), dans une certaine mesure (to a certain extent).', 'Tend à accélérer, ne suffit guère à remplacer, dans une certaine mesure.'),
        },
      ),
      ord(
        P.order,
        'Un équipement seul ne suffit guère à améliorer les résultats scolaires.',
        {
          tr: b('Equipment alone barely suffices to raise school performance.', 'Un équipement seul ne suffit guère à améliorer les résultats scolaires.'),
          extra: ['toujours'],
          explain: b('Subject (Un équipement seul) + hedged negation (ne suffit guère à) + infinitive (améliorer les résultats scolaires).', 'Attention à l’ordre de la négation atténuée : « ne + verbe + guère + à ».'),
        },
      ),
      conj(
        'paraître',
        b('Present tense (hedged appearance or assessment)', 'Présent (exprimer une impression nuancée)'),
        [
          ['je', 'parais'],
          ['tu', 'parais'],
          ['il / elle', 'paraît'],
          ['nous', 'paraissons'],
          ['vous', 'paraissez'],
          ['ils / elles', 'paraissent'],
        ],
        {
          given: [0, 3],
          explain: b('Keep circumflex î in 3rd-person singular (il paraît) and -ss- in plural (nous paraissons, ils paraissent).', 'Accent circonflexe à la 3e personne du singulier (il paraît) et -ss- au pluriel.'),
        },
      ),
    ],
    [
      b('Whenever a choice uses "toujours, jamais, garantit, uniquement, totalement", check if the passage actually hedged with "tend à" or "peut".', 'Dès qu’une option contient « toujours, jamais, garantit, totalement », vérifiez si le texte nuance par « tend à » ou « peut ».'),
      b('"Ne… guère" softens "never/not" to "barely / scarcely / not much" - a favorite B2 nuance.', '« Ne… guère » signifie « très peu / presque pas », jamais un progrès garanti.'),
      b('"Sans pour autant + infinitive" blocks jumping from a positive feature to an extreme secondary conclusion.', '« Sans pour autant » empêche d’extrapoler d’un premier progrès vers une conséquence excessive.'),
      b('Conditional phrases like "lorsque les enseignants disposent de…" make success dependent on support, not automatic.', 'Une subordonnée comme « lorsque… » rend le bénéfice conditionnel, et non automatique.'),
    ],
    [
      ['tendre à', b('to tend to', 'présenter une tendance sans caractère systématique')],
      ['ne… guère', b('hardly / scarcely', 'très peu, presque pas')],
      ['sans pour autant', b('without thereby', 'sans pour cela produire telle conséquence')],
      ['tout au plus', b('at the very most', 'au maximum')],
      ['dans une certaine mesure', b('to a certain extent', 'de façon partielle et nuancée')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-14-l2-distancing-quotes-journalistic-conditional', 'tef26-ce-14-l2-guillemets-et-conditionnel-journalistique'],
    b('Scare quotes, hearsay conditional & veiled doubt', 'Guillemets de distance, conditionnel et doute implicite'),
    b('Recognize when a writer distances themselves from marketing jargon or optimistic claims via quotation marks, conditionals, and polite understatement.', 'Repérer quand un auteur prend ses distances face à une promesse via guillemets, conditionnel et litote polie.'),
    [
      b('Tell neutral citation quotes apart from skeptical scare quotes ("soi-disant", "prétendu")', 'Distinguer citation neutre et guillemets ironiques ou critiques (« prétendu », « à en croire »)'),
      b('Interpret the journalistic conditional ("reposerait", "compenserait") as unverified or doubted claim', 'Reconnaître le conditionnel de distanciation (« reposerait », « compenserait ») comme réserve de l’auteur'),
      b('Decode polite French criticism in workplace audit emails ("laisse à désirer", "il serait prématuré")', 'Décoder les critiques feutrées dans un courriel professionnel (« laisse à désirer », « prématuré »)'),
    ],
    12,
    [
      trap(
        b('Mistaking Quoted Marketing Claims for Author Facts', 'Prendre une promesse citée entre guillemets pour un fait validé'),
        b(
          'When a columnist writes *"À en croire le groupe, l’option garantirait un « vol neutre en carbone »"*, **three distance flags fire at once**:\n1. **À en croire…** (*if we are to believe…*)\n2. **Conditional verbs** (`garantirait`, `reposerait`, `compenserait`) = reported claim, NOT verified fact!\n3. **Quotation marks** around `"vol neutre en carbone"` + adjectives like **prétendu** (*so-called*) = active author skepticism!',
          'Quand un chroniqueur écrit *« À en croire le groupe, l’option garantirait un “vol neutre en carbone” »*, **trois signaux de distance s’allument** :\n1. **À en croire…** (*selon les dires intéressés de…*)\n2. **Conditionnel journalistique** (`garantirait`, `reposerait`) = affirmation non vérifiée !\n3. **Guillemets critiques** + **prétendu** = scepticisme net de l’auteur !',
        ),
      ),
      tip(
        b('Polite French Understatement Decoder (B2)', 'Décodeur des critiques polies en milieu professionnel (B2)'),
        b(
          'In French audit memos and rejection letters, criticism wears a polite suit:\n• **Laisse quelque peu à désirer** = has serious functional flaws!\n• **Il serait prématuré de généraliser** = do NOT roll this out yet!\n• **Mériterait un réexamen attentif** = needs real redesign before approval.\n• **Un bilan pour le moins mitigé** = disappointing / mixed-at-best results.',
          'Dans les audits et courriers formels, la critique s’exprime avec retenue :\n• **Laisse quelque peu à désirer** = présente de réels défauts pratiques !\n• **Il serait prématuré de généraliser** = refus de déploiement immédiat !\n• **Mériterait un réexamen attentif** = exige des corrections sérieuses avant validation.\n• **Un bilan pour le moins mitigé** = résultat décevant ou très inégal.',
        ),
      ),
      flash(
        b('Distance, doubt & understatement vocabulary', 'Vocabulaire de la mise à distance et de la réserve'),
        [
          ['à en croire', b('to hear X tell it / according to X (skeptical)', 'selon les affirmations de tel acteur, avec doute')],
          ['prétendu / soi-disant', b('alleged / self-styled / so-called', 'qualificatif marquant la méfiance envers une étiquette')],
          ['un bilan mitigé', b('a mixed / lukewarm outcome', 'résultat contrasté loin des promesses annoncées')],
          ['laisser à désirer', b('to leave much to be desired / be subpar', 'être insuffisant ou défaillant sur un point précis')],
          ['il serait prématuré de', b('it would be premature / too early to', 'refus poli d’agir ou de conclure dès maintenant')],
          ['peu probant', b('unconvincing / inconclusive', 'qui ne fournit pas de preuve solide')],
        ],
      ),
      doc(
        DOC_CHRONIQUE_PROMESSE_VERTE,
        b('What is the columnist’s stance toward the airline’s "carbon-neutral flight" add-on?', 'Quelle est l’attitude du chroniqueur envers l’option « vol neutre en carbone » proposée par la compagnie ?'),
        [
          b('Markedly skeptical: the alleged offset relies on fire-prone plots and delayed absorption over decades.', 'Nettement sceptique : le prétendu équilibre dépend de parcelles exposées aux incendies et d’une compensation étalée sur trente ans.'),
          b('Enthusiastic: paying two euros immediately cancels out all jet-fuel emissions.', 'Enthousiaste : payer deux euros annule immédiatement toutes les émissions du kérosène.'),
          b('Neutral: the columnist endorses tree planting as fully verified.', 'Neutre : le chroniqueur valide la plantation d’arbres comme une garantie certaine.'),
          b('Unconcerned: he thinks airlines should raise option prices to twenty euros.', 'Indifférent : il recommande simplement de porter le supplément à vingt euros.'),
        ],
        {
          explain: b('"Le mirage commercial", scare quotes, "À en croire", "prétendu équilibre", and conditional verbs ("reposerait", "ne compenserait qu’une fraction différée") all convey strong skepticism.', 'Le titre (« mirage »), les guillemets, « à en croire », « prétendu » et les conditionnels marquent un scepticisme net.'),
        },
      ),
      doc(
        DOC_COURRIEL_AUDIT_INTERNE,
        b('Despite the polite opening praise, what decision does the quality director’s email communicate?', 'Malgré les compliments du début, quelle décision le courriel de la direction Qualité exprime-t-il ?'),
        [
          b('It puts a hold on rolling out the portal broadly until mobile attachment drop-offs and login steps are fixed.', 'Il suspend l’élargissement du portail à d’autres démarches tant que les abandons sur mobile et l’authentification ne sont pas revus.'),
          b('It orders immediate nationwide deployment of the new portal tomorrow.', 'Il ordonne le déploiement immédiat du nouveau portail pour toutes les démarches.'),
          b('It declares the mobile interface superior to all prior usability standards.', 'Il déclare l’interface mobile parfaitement irréprochable.'),
          b('It blames Claire’s team for taking far too long to build the initial form.', 'Il reproche à l’équipe de Claire d’avoir mis trop de temps au départ.'),
        ],
        {
          explain: b('"Laisse encore quelque peu à désirer" + "Il serait prématuré de généraliser… avant un réexamen attentif" = clear polite veto against immediate rollout until mobile authentication/attachments improve.', 'Après l’éloge initial, « laisse à désirer » et « il serait prématuré de généraliser… avant un réexamen » signifient un blocage net avant correction.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The writer distances himself from a dubious or unverified claim made by the speaker.', 'L’auteur prend ses distances vis-à-vis d’une affirmation douteuse ou non vérifiée.'),
          b('The writer confirms that independent scientists proved the claim 100 %.', 'L’auteur certifie que des scientifiques indépendants ont prouvé ce fait à 100 %.'),
          b('The writer simply expresses a polite wish for future holidays.', 'L’auteur formule un simple souhait de courtoisie pour l’avenir.'),
          b('The conditional refers strictly to a hypothetical past regret.', 'Ce conditionnel exprime uniquement un regret personnel sur le passé.'),
        ],
        {
          fr: 'Dans la presse francophone, que signale le conditionnel (« ce prétendu équilibre reposerait sur… ») associé à « à en croire » ?',
          explain: b('Paired with "à en croire", journalistic conditional signals unverified hearsay or skepticism rather than proven fact.', 'Associé à « à en croire », le conditionnel journalistique signale une information non confirmée ou mise en doute.'),
        },
      ),
      gap(
        P.completeText,
        'À en ___ les promoteurs, cette formule ___ les coûts de moitié ; un examen attentif révèle pourtant un bilan peu ___ et invite à un ___ préalable.',
        [['croire'], ['réduirait'], ['probant'], ['réexamen']],
        {
          choices: [
            ['croire', 'suivre', 'généraliser'],
            ['réduirait', 'mériterait', 'laisserait'],
            ['probant', 'prématuré', 'appréciable'],
            ['réexamen', 'mirage', 'équilibre'],
          ],
          explain: b('À en croire (to hear them say), réduirait (hearsay conditional), peu probant (unconvincing), réexamen préalable (prior review).', 'À en croire…, réduirait (conditionnel de réserve), bilan peu probant, réexamen préalable.'),
        },
      ),
      sort(
        b('Sort each marker into Endorsed / Verified fact or Distanced / Questioned claim.', 'Classez : Fait établi / validé ou Affirmation mise à distance / critiquée.'),
        [b('Endorsed / Verified fact', 'Fait établi / validé'), b('Distanced / Questioned claim', 'Affirmation mise à distance')],
        [
          ['Les mesures confirment un recul net', 0],
          ['À en croire la campagne, l’effet serait total', 1],
          ['Ce prétendu bilan positif reste peu probant', 1],
          ['L’ergonomie constitue un progrès appréciable', 0],
          ['Une prétendue « solution miracle »', 1],
          ['Le taux d’abandon est établi par l’audit', 0],
        ],
      ),
      ord(
        P.order,
        'Il serait prématuré de généraliser cet outil avant un réexamen complet.',
        {
          tr: b('It would be premature to roll this tool out broadly before a thorough review.', 'Il serait prématuré de généraliser cet outil avant un réexamen complet.'),
          extra: ['jamais'],
          explain: b('Impersonal polite veto (Il serait prématuré de) + infinitive (généraliser cet outil) + condition (avant un réexamen complet).', 'Formule courante d’avis négatif nuancé en gestion de projet.'),
        },
      ),
      pairs(
        P.match,
        [
          ['à en croire', b('if one believes X’s account (skeptical)', 'selon ce que prétend telle source')],
          ['laisser à désirer', b('to fall short / have clear defects', 'être nettement insuffisant sur un point')],
          ['un bilan mitigé', b('underwhelming / mixed results', 'résultat contrasté loin des attentes')],
          ['prématuré', b('premature / too early to approve', 'qui vient trop tôt sans preuves suffisantes')],
          ['peu probant', b('unconvincing / weak as evidence', 'qui manque de solidité ou de preuve')],
        ],
      ),
      dict(
        'À en croire le communiqué, ce prétendu procédé compenserait toutes les émissions.',
        {
          voice: 'm2',
          hint: b('Watch conditional ending "-ait" on "compenserait" and plural "toutes les émissions".', 'Attention à la terminaison du conditionnel « compenserait » et à l’accord « toutes les émissions ».'),
        },
      ),
    ],
    [
      b('Whenever you spot scare quotes, "prétendu", or "à en croire", never treat the quoted phrase as the author’s opinion.', 'Dès qu’apparaissent guillemets, « prétendu » ou « à en croire », ne prenez jamais la formule pour l’avis de l’auteur.'),
      b('Read journalistic conditionals ("reposerait", "garantirait") as "allegedly would", signaling distance or doubt.', 'Traduisez le conditionnel journalistique (« reposerait ») par une réserve ou un doute de l’auteur.'),
      b('Recognize polite praise ("progrès appréciable") followed by "Cela étant dit" as the classic warm-up to a soft rejection.', 'Un compliment initial suivi de « Cela étant dit » prépare presque toujours une critique concrète.'),
      b('Decode administrative litotes: "laisse à désirer" = flawed; "il serait prématuré de" = do not proceed yet.', 'Décodez les euphémismes : « laisse à désirer » = défaillant ; « il serait prématuré » = blocage provisoire.'),
    ],
    [
      ['à en croire', b('according to (with skepticism)', 'selon les déclarations de, avec doute')],
      ['prétendu', b('alleged / so-called', 'qualifié ainsi de manière contestable')],
      ['laisser à désirer', b('to leave room for improvement / be subpar', 'être défectueux ou insuffisant')],
      ['prématuré', b('premature', 'trop hâtif pour être validé')],
      ['peu probant', b('inconclusive / unconvincing', 'insuffisamment convaincant sur le plan des preuves')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-14-l3-implicit-attitude-press-reviews', 'tef26-ce-14-l3-attitude-implicite-chroniques'],
    b('Reading implicit author attitude in B2 chronicles', 'Saisir l’attitude implicite dans les chroniques B2'),
    b('Identify nuanced author stances (regretful irony, constructive warning, mixed praise) across architecture, cycling, and circular-economy articles.', 'Identifier postures implicites (regret ironique, alerte constructive, satisfaction réservée) dans des chroniques B2.'),
    [
      b('Distinguish "mixed praise with regret" from full condemnation in cultural and urban reviews', 'Distinguer l’éloge assorti de regret d’une condamnation sans appel dans les critiques culturelles'),
      b('Spot warning tone inside polite civic letters ("Nous tenons à remercier… Il convient néanmoins")', 'Repérer une alerte de sécurité sérieuse derrière des remerciements civiques'),
      b('Interpret subtle editorial irony ("non sans paradoxe") in a live team discussion', 'Interpréter l’ironie discrète (« non sans paradoxe ») dans un échange professionnel'),
    ],
    13,
    [
      exam(
        b('4 Implicit Attitude Categories on TEF B2', 'Les 4 attitudes implicites clés au TEF B2'),
        b(
          'Questions like *"Quel est le ton / le sentiment dominant de l’auteur ?"* reject extreme words (`colère violente`, `enthousiasme aveugle`). Look instead for calibrated B2 pairs:\n• **Admiration tempérée par un regret pratique** (*"On saluera… On regrettera toutefois"*)\n• **Satisfaction assortie d’une alerte** (*"remercier… Il convient néanmoins de souligner"*)\n• **Approbation lucide des limites** (*"avancée réelle mais timide"*)\n• **Scepticisme ironique** (*"non sans paradoxe"*)',
          'Les questions sur le ton dominant rejettent les extrêmes (`colère aveugle`, `admiration sans borne`). Cherchez les formules calibrées :\n• **Approbation tempérée par un regret pratique** (*« On saluera… On regrettera toutefois »*)\n• **Reconnaissance accompagnée d’une mise en garde** (*« remercier… Il convient néanmoins »*)\n• **Satisfecit lucide et exigeant** (*« avancée réelle mais timide »*)\n• **Ironie critique discrète** (*« non sans paradoxe »*)',
        ),
      ),
      doc(
        DOC_CRITIQUE_PLAZA,
        b('What best summarizes the architectural critic’s attitude toward the newly opened Esplanade des Arts?', 'Quelle formule résume le mieux l’attitude du critique d’architecture envers la nouvelle esplanade des Arts ?'),
        [
          b('He appreciates its aesthetic framing of the theater and river yet wryly regrets the lack of shade trees making it unbearable on hot afternoons.', 'Il apprécie la mise en valeur esthétique du théâtre et du fleuve mais regrette avec ironie l’absence d’arbres qui la rend invivable en plein après-midi.'),
          b('He condemns both the restored theater facade and the river view as complete aesthetic failures.', 'Il condamne autant la façade restaurée du théâtre que la vue sur le fleuve.'),
          b('He claims families crowd onto the sunny stone plaza every August afternoon.', 'Il affirme que les familles affluent sur la pierre en plein soleil à 14 h.'),
          b('He praises the city’s 2026 climate foresight in designing the plaza.', 'Il félicite la ville pour sa prévoyance climatique exemplaire en 2026.'),
        ],
        {
          timer: 50,
          explain: b('Look at the twin verbs: "On saluera volontiers l’ambition architecturale..." vs "On regrettera toutefois, non sans paradoxe pour un chantier achevé en 2026..." (sly irony at building a treeless concrete oven in 2026!).', 'Double mouvement : hommage esthétique (« On saluera volontiers… ») puis regret ironique (« non sans paradoxe pour un chantier achevé en 2026 » : fournaise sans ombre).'),
        },
      ),
      doc(
        DOC_LETTRE_QUARTIER,
        b('What is the main purpose of the cycling committee’s open letter to the mayor?', 'Quel est l’objectif principal de la lettre ouverte adressée à la maire par le comité cycliste ?'),
        [
          b('To thank the city for resurfacing Laurier Avenue while urging fixes at two unlit junctions and slow winter snow clearing.', 'Remercier la mairie pour le nouvel enrobé tout en alertant sur deux carrefours sans feu et un déneigement tardif l’hiver.'),
          b('To demand that resurfacing work on Laurier Avenue be redone from scratch.', 'Exiger de refaire entièrement le revêtement de l’avenue Laurier.'),
          b('To accuse municipal crews of deliberately ignoring cyclist requests for ten years.', 'Accuser les services municipaux d’ignorer délibérément les cyclistes depuis dix ans.'),
          b('To ask the city to ban night cycling during January.', 'Demander à la mairie d’interdire la circulation à vélo le soir en janvier.'),
        ],
        {
          timer: 50,
          explain: b('Polite civic register: expresses genuine thanks for Laurier Avenue resurfacing, then pivots ("Il convient néanmoins de souligner") to specific winter safety hazards.', 'Ton civique constructif : remerciements sincères pour la chaussée puis alerte précise sur sécurité nocturne et déneigement.'),
        },
      ),
      doc(
        DOC_ARTICLE_REPARABILITE,
        b('How does the circular-economy writer judge the official repairability index?', 'Quel jugement l’auteur de cet article porte-t-il sur l’indice officiel de réparabilité ?'),
        [
          b('A genuine step forward for comparing spare-part access, though limited while glued batteries and high screen prices persist.', 'Une avancée réelle pour comparer la disponibilité des pièces, mais encore limitée tant que perdurent batteries collées et écrans coûteux.'),
          b('A useless gadget that confuses consumers trying to read repair manuals.', 'Un gadget inutile qui embrouille les consommateurs face aux notices.'),
          b('A decisive victory that forced manufacturers to double smartphone lifespans.', 'Une victoire décisive qui a déjà doublé la durée de vie de tous les téléphones.'),
          b('A measure aimed solely at raising replacement screen prices.', 'Une mesure destinée uniquement à renchérir le coût des écrans de rechange.'),
        ],
        {
          timer: 50,
          explain: b('"Aide indéniablement" + "avancée réelle reste timide tant que..." = balanced endorsement noting structural manufacturer obstacles.', '« Avancée réelle mais timide » résume exactement un jugement nuancé : utile pour comparer, limité en pratique par le collage et le prix.'),
        },
      ),
      dlg(
        b('Reading between the lines of a formal partner email', 'Décrypter l’implicite d’un courriel de partenaire'),
        b('Colleagues Julie and Karim evaluate how an arts-council reviewer reacted to their public-space proposal.', 'Deux collègues, Julie et Karim, analysent la réponse feutrée d’un jury culturel à leur projet.'),
        [['Julie', 'f2'], ['Karim', 'm']],
        [
          [0, 'Regarde ce passage de la réponse : « L’ambition visuelle du dossier est indéniable ; on regrettera toutefois l’absence de dispositif d’ombrage adapté aux étés de 2026. » C’est validé ?', 'Look at this line: "The visual ambition is undeniable; one regrets however the lack of shading adapted to 2026 summers." Is it approved?'],
          [1, {
            options: [
              'Pas encore : sous la formule polie « on regrettera toutefois », le jury pointe un défaut climatique majeur à corriger avant validation.',
              'Oui, le mot « indéniable » garantit que le financement est déjà accordé sans retouche.',
              'Non, cela veut dire que le jury déteste totalement l’esthétique du projet.',
            ],
            explain: b('French institutional praise + "on regrettera toutefois" signals genuine appreciation of visual merit paired with a required flaw fix.', 'En français soutenu, l’éloge suivi de « on regrettera toutefois » valide l’intention tout en exigeant de corriger la faille pointée.'),
          }],
          [0, 'Et quand ils ajoutent « avancée timide sur l’accessibilité hivernale » ?', 'And when they add "a timid step forward on winter accessibility"?'],
          [1, {
            options: [
              'Ils reconnaissent un premier effort réel, mais estiment que les mesures restent insuffisantes en l’état.',
              'Ils affirment que l’accessibilité hivernale ne pose aucun problème.',
              'Ils félicitent l’équipe pour une innovation majeure sans aucune faille.',
            ],
            explain: b('"Avancée timide" means real progress that still falls short of full expectations.', '« Avancée timide » reconnaît un progrès réel mais jugé encore insuffisant.'),
          }],
        ],
      ),
      dict(
        'On regrettera toutefois l’absence d’ombre dans cet espace pourtant achevé récemment.',
        {
          voice: 'f',
          hint: b('Watch "regrettera" (future of polite regret), "d’ombre", and "pourtant".', 'Attention au futur atténué « regrettera », à « d’ombre » et à « pourtant ».'),
        },
      ),
      gap(
        P.completeText,
        'Si l’auteur salue ___ la réussite esthétique, il pointe ___ paradoxe une faiblesse pratique qui ___ l’usage familial en été.',
        [['volontiers'], ['non sans'], ['freine']],
        {
          choices: [
            ['volontiers', 'timidement', 'guère'],
            ['non sans', 'tout comme', 'à défaut'],
            ['freine', 'garantit', 'remplace'],
          ],
          explain: b('Salue volontiers (gladly praises), non sans paradoxe (not without paradox), freine (hinders/curbs).', 'Salue volontiers, non sans paradoxe, freine l’usage familial.'),
        },
      ),
      sort(
        b('Sort each expression into Genuine praise / acknowledgment or Implicit critique / warning.', 'Classez : Éloge / reconnaissance sincère ou Critique / alerte implicite.'),
        [b('Genuine praise / acknowledgment', 'Éloge / reconnaissance'), b('Implicit critique / warning', 'Critique / alerte implicite')],
        [
          ['On saluera volontiers l’ambition architecturale', 0],
          ['On regrettera toutefois, non sans paradoxe', 1],
          ['Nous remercions vos services pour ce resurfaçage', 0],
          ['Cette avancée réelle demeure encore timide', 1],
          ['L’indice aide indéniablement à comparer les notices', 0],
          ['Il convient de souligner des manœuvres périlleuses', 1],
        ],
      ),
      ord(
        P.order,
        'Cette avancée réelle demeure limitée tant que certaines pratiques persistent.',
        {
          tr: b('This real progress remains limited as long as certain practices persist.', 'Cette avancée réelle demeure limitée tant que certaines pratiques persistent.'),
          extra: ['toujours'],
          explain: b('Subject (Cette avancée réelle) + verb + adjective (demeure limitée) + temporal/conditional link (tant que certaines pratiques persistent).', 'Notez l’accord féminin « avancée réelle demeure limitée ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['non sans paradoxe', b('not without irony / contradiction', 'avec une contradiction frappante')],
          ['une avancée timide', b('a real yet overly modest step forward', 'un progrès réel mais insuffisant')],
          ['il convient de souligner', b('it should be pointed out (polite warning)', 'formule polie pour signaler un problème')],
          ['périlleux', b('hazardous / dangerous', 'qui comporte un risque sérieux d’accident')],
          ['de fait', b('in practice / effectively', 'dans les faits, concrètement')],
        ],
      ),
      say(
        'On saluera cette avancée réelle tout en regrettant son impact encore trop timide.',
        b('One welcomes this genuine step forward while regretting its still overly modest impact.', 'On saluera cette avancée réelle tout en regrettant son impact encore trop timide.'),
        { tip: b('Keep balanced tone: warm stress on "réelle", polite downturn on "encore trop timide".', 'Distinguez l’ouverture positive (« avancée réelle ») de la réserve (« encore trop timide »).'), },
      ),
    ],
    [
      b('In French reviews, future tense verbs like "on saluera" and "on regrettera" express current measured judgment, not the future!', 'Dans une critique, « on saluera » et « on regrettera » sont des futurs d’atténuation exprimant un jugement présent nuancé.'),
      b('Spot "non sans paradoxe" as an ironic signal pointing out an avoidable modern design flaw.', '« Non sans paradoxe » signale une critique ironique devant une contradiction évitable.'),
      b('Read polite thanks ("Nous tenons à remercier") patiently: the real call to action follows "Il convient néanmoins de souligner".', 'Derrière des remerciements civiques, la vraie demande suit toujours « Il convient néanmoins de souligner ».'),
      b('Avoid picking all-negative distractors when the passage clearly validates partial gains ("avancée réelle mais timide").', 'Écartez les choix 100 % négatifs quand le texte reconnaît un progrès réel mais limité.'),
    ],
    [
      ['on saluera / on regrettera', b('one welcomes / one regrets (measured review style)', 'futur de modestie exprimant un jugement nuancé')],
      ['non sans paradoxe', b('ironically / not without contradiction', 'de manière paradoxale et critiquable')],
      ['une avancée timide', b('modest / cautious progress', 'progrès réel mais encore insuffisant')],
      ['il convient de souligner', b('it is worth pointing out', 'tournure formelle pour alerter poliment')],
      ['de fait', b('in practice / as a result', 'concrètement dans la réalité')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-14-l4-subtle-negation-concessive-traps', 'tef26-ce-14-l4-negation-subtile-et-reserves'],
    b('Subtle negations, litotes & conditional limits', 'Négations subtiles, litotes et limites conditionnelles'),
    b('Untangle double negatives (n’est pas sans, loin d’être négligeable) and restrictive idioms (ne fait que, ne saurait dispenser de) without flipping positive and negative meaning.', 'Déchiffrer doubles négations et tournures restrictives (n’est pas sans, ne fait que, ne saurait dispenser de) sans inverser le sens.'),
    [
      b('Convert French litotes (loin d’être négligeable = significant; n’est pas sans poser problème = creates real issues) accurately', 'Convertir sans erreur les litotes françaises (loin d’être négligeable, n’est pas sans…)'),
      b('Interpret "ne fait que + infinitive" (merely shifts rather than solves) and "ne saurait dispenser de" (cannot replace)', 'Maîtriser les restrictions « ne fait que… » et « ne saurait dispenser de… »'),
      b('Check hidden prerequisites introduced by "encore faudrait-il que" or "sans coordination avec"', 'Repérer les conditions préalables manquantes (« sans coordination avec… », « encore faut-il… »)'),
    ],
    13,
    [
      tip(
        b('Double Negatives & Litotes Polarity Chart', 'Tableau des polarités : litotes et doubles négations'),
        b(
          'Two negatives in French formal prose often equal a **strong positive assertion**, whereas "ne… que" equals **only / merely**:\n• **Loin d’être négligeable** = *considerable / quite significant* (+)\n• **N’est pas sans poser problème** = *definitely creates real problems* (-)\n• **Ne saurait dispenser de X** = *cannot eliminate the need for X* (X remains mandatory!)\n• **Ne fait que déplacer** = *merely shifts (does NOT solve)* (-)',
          'En français soutenu, deux négations créent souvent une **affirmation nette**, alors que « ne… que » signifie **seulement** :\n• **Loin d’être négligeable** = *important, significatif* (+)\n• **N’est pas sans poser problème** = *pose réellement des difficultés* (-)\n• **Ne saurait dispenser de X** = *n’évite pas d’avoir besoin de X* (X reste indispensable !)\n• **Ne fait que déplacer** = *déplace seulement sans résoudre* (-)',
        ),
      ),
      doc(
        DOC_NOTE_INNOVATION_AGRICOLE,
        b('What does the technical institute report say about automated soil-moisture sensors?', 'Que conclut l’institut technique au sujet des capteurs d’humidité du sol ?'),
        [
          b('They save considerable water, yet burden indebted small farms financially and still require manual pipe checks for leaks.', 'Ils économisent beaucoup d’eau, mais pèsent financièrement sur les petites fermes endettées et ne dispensent pas de vérifier les fuites manuellement.'),
          b('Their water savings are negligible and automated piloting stops all hidden pipe leaks.', 'Les économies d’eau sont négligeables et le pilotage automatique répare toute fuite cachée.'),
          b('They save small indebted farms money immediately without any human supervision.', 'Ils enrichissent aussitôt les petites fermes sans aucune surveillance humaine.'),
          b('Water loss stops completely once mulch covers irrigation pipes.', 'La perte d’eau disparaît complètement dès qu’un paillage couvre les tuyaux.'),
        ],
        {
          timer: 55,
          explain: b('Check all 3 litotes/restrictions: "loin d’être négligeable" (significant savings!), "n’est pas sans poser problème" (real debt burden), "ne saurait dispenser d’une surveillance" (human check still mandatory, else hidden leak merely shifts waste!).', 'Trois nuances clés : « loin d’être négligeable » = économie notable ; « n’est pas sans poser problème » = difficulté réelle ; « ne saurait dispenser » = contrôle humain indispensable.'),
        },
      ),
      doc(
        DOC_ARTICLE_REFORME_HORAIRES,
        b('Why did staggered office hours fail to persuade employees after the six-month trial?', 'Pourquoi l’incitation aux horaires décalés n’a-t-elle guère convaincu les salariés après six mois d’essai ?'),
        [
          b('Without coordinated daycare hours and evening bus connections, shifting start times merely moves rush-hour crowding slightly and hurts single parents.', 'Sans horaires adaptés des garderies ni bus après 19 h, décaler l’embauche ne fait que déplacer l’affluence et pénalise les parents isolés.'),
          b('Metro trains ran completely empty at 8:30 a.m. across the city.', 'Les rames de métro étaient entièrement vides à 8 h 30 partout en ville.'),
          b('Single parents preferred arriving later even when daycare centers stayed closed.', 'Les parents isolés ont apprécié de commencer plus tard malgré la fermeture des garderies.'),
          b('Bus connections after 7 p.m. doubled across suburban stations.', 'Les correspondances de bus après 19 h ont doublé dans les gares de banlieue.'),
        ],
        {
          timer: 55,
          explain: b('"N’a guère convaincu" (hardly persuaded) + "ne fait souvent que déplacer l’encombrement" (merely shifts crowding 30 min) because daycare and post-7 p.m. buses lacked coordination.', '« N’a guère convaincu » + « ne fait que déplacer l’encombrement » faute de coordination avec les garderies et les bus après 19 h.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('Automation does NOT remove the obligation to inspect irrigation pipes manually.', 'L’automatisation ne supprime pas la nécessité de surveiller les canalisations à la main.'),
          b('Automation grants farmers a legal exemption from any pipe maintenance.', 'L’automatisation dispense légalement les agriculteurs de tout contrôle.'),
          b('Human inspection becomes harmful once soil sensors are turned on.', 'La surveillance humaine devient inutile dès l’activation des capteurs.'),
          b('Only large farms are allowed to dispense with water sensors.', 'Seules les grandes exploitations peuvent se passer de capteurs.'),
        ],
        {
          fr: 'Dans DOC_NOTE_INNOVATION_AGRICOLE, que signifie exactement : « l’automatisation ne saurait dispenser d’une surveillance humaine régulière » ?',
          explain: b('"Ne saurait" = formal "cannot / could never", and "dispenser de" = excuse/exempt from requiring. Thus human monitoring remains strictly required!', '« Ne saurait + infinitif » signifie « ne peut en aucun cas » : le contrôle humain reste donc obligatoire.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('It generates genuinely significant water savings (not trivial at all).', 'Elle permet une économie d’eau vraiment importante et significative.'),
          b('It wastes nearly all water and yields virtually zero savings.', 'Elle n’économise pratiquement aucune goutte d’eau.'),
          b('It applies solely to remote farms far away from cities.', 'Elle concerne uniquement les exploitations très éloignées des villes.'),
          b('It ignores irrigation costs completely.', 'Elle néglige totalement les dépenses d’irrigation.'),
        ],
        {
          fr: 'Dans la phrase « l’économie d’eau est loin d’être négligeable », quel est le sens réel ?',
          explain: b('"Loin d’être négligeable" is a classic positive litotes meaning substantial / considerable.', '« Loin d’être négligeable » est une litote positive signifiant « importante, notable ».'),
        },
      ),
      gap(
        P.completeText,
        'Cet appui technique est ___ d’être accessoire : la technique ___ n’est pas ___ poser des difficultés aux petits producteurs et ne ___ dispenser d’un suivi humain.',
        [['loin'], ['seule'], ['sans'], ['saurait']],
        {
          choices: [
            ['loin', 'guère', 'peu'],
            ['seule', 'hydrique', 'endettée'],
            ['sans', 'que', 'plus'],
            ['saurait', 'convient', 'pénalise'],
          ],
          explain: b('Loin d’être accessoire (far from minor), n’est pas sans poser (definitely creates), ne saurait dispenser (cannot exempt from).', 'Tournures soutenues : loin d’être…, n’est pas sans…, ne saurait dispenser de…'),
        },
      ),
      sort(
        b('Sort each formal French phrase into Positive / Significant (+) or Negative / Insufficient (-).', 'Classez : Sens positif / important (+) ou Sens négatif / insuffisant (-).'),
        [b('Positive / Significant (+)', 'Positif / Important (+)'), b('Negative / Insufficient (-)', 'Négatif / Insuffisant (-)')],
        [
          ['Loin d’être négligeable', 0],
          ['N’a guère convaincu les usagers', 1],
          ['Aide indéniablement à comparer', 0],
          ['Ne fait que reporter le problème', 1],
          ['Constitue un progrès appréciable', 0],
          ['N’est pas sans susciter des réserves', 1],
        ],
      ),
      ord(
        P.order,
        'Le numérique ne saurait dispenser d’une surveillance humaine régulière.',
        {
          tr: b('Digital tools cannot do away with regular human oversight.', 'Le numérique ne saurait dispenser d’une surveillance humaine régulière.'),
          extra: ['toujours'],
          explain: b('Subject (Le numérique) + formal modal negation (ne saurait dispenser de) + noun phrase (une surveillance humaine régulière).', 'Formule B2/C1 très fréquente : « ne saurait dispenser de + nom ».'),
        },
      ),
      conj(
        'suffire',
        b('Present tense (expressing sufficiency or shortfall)', 'Présent (suffire à résoudre un problème)'),
        [
          ['je', 'suffis'],
          ['tu', 'suffis'],
          ['il / elle', 'suffit'],
          ['nous', 'suffisons'],
          ['vous', 'suffisez'],
          ['ils / elles', 'suffisent'],
        ],
        {
          given: [0, 3],
          explain: b('Notice single -s- in plural (-isons / -isez / -isent), unlike finir (-issons). Past participle is invariable "suffi".', 'Attention : un seul s au pluriel (nous suffisons, ils suffisent) à la différence de finir.'),
        },
      ),
      dict(
        'Cette économie loin d’être négligeable ne fait pourtant que limiter la hausse annuelle.',
        {
          voice: 'm',
          hint: b('Watch "loin d’être" and "ne fait pourtant que" (only / merely).', 'Attention à « loin d’être » et à la restriction « ne fait pourtant que ».'),
        },
      ),
      say(
        'L’automatisation ne saurait dispenser d’une surveillance attentive des installations.',
        b('Automation cannot eliminate the need for careful monitoring of equipment.', 'L’automatisation ne saurait dispenser d’une surveillance attentive des installations.'),
        { tip: b('Deliver "ne saurait dispenser" smoothly and stress "surveillance attentive".', 'Enchaînez « ne saurait dispenser » avec fluidité avant « surveillance attentive ».'), },
      ),
    ],
    [
      b('Flip double negatives carefully: "loin d’être négligeable" = important; "n’est pas sans poser problème" = poses real problems.', 'Inversez mentalement les doubles négations : « loin d’être négligeable » = notable ; « n’est pas sans… » = provoque bel et bien.'),
      b('Treat "ne saurait + infinitive" as formal French for "cannot possibly / must never".', 'Lisez « ne saurait + infinitif » comme un équivalent soutenu de « ne peut en aucun cas ».'),
      b('"Ne fait que + infinitive" minimizes an effect ("merely moves/delays without curing").', '« Ne fait que + infinitif » réduit la portée de l’action à un simple déplacement ou report.'),
      b('Watch unstated prerequisites ("sans coordination avec…"): policies fail when supporting services stay unchanged.', 'Repérez les prérequis absents (« sans coordination avec… ») qui expliquent l’échec d’un essai.'),
    ],
    [
      ['loin d’être négligeable', b('far from negligible / quite significant', 'important et significatif (litote)')],
      ['n’est pas sans + inf.', b('certainly causes / does involve', 'entraîne bel et bien tel inconvénient')],
      ['ne saurait dispenser de', b('cannot replace / exempt from', 'n’autorise pas à supprimer l’obligation de')],
      ['ne faire que + inf.', b('to do nothing more than / merely', 'se limiter à déplacer ou retarder sans résoudre')],
      ['un parent isolé', b('a single parent', 'parent élevant seul son ou ses enfants')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-14-l5-tef-assignment', 'tef26-ce-14-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Implicit Tone & Scope Traps', 'Devoir noté type TEF : implicite et pièges de portée'),
    b('Pass a timed B2 TEF Reading assignment testing hedging, polite refusals, scare quotes, litotes, and attitude calibration across 7 passages.', 'Réussir un devoir noté type TEF B2 chronométré évaluant modulations, refus polis, guillemets critiques, litotes et portée exacte sur 7 textes.'),
    [
      b('Solve 7 timed B2 implicit-tone and scope-calibration passages in 50-65 seconds each', 'Résoudre 7 questions chronométrées B2 sur l’implicite et les pièges de portée'),
      b('Reject absolute scope distortions and misread litotes under exam countdowns', 'Écarter toute option extrême ou erreur sur litote sous compte à rebours'),
      b('Identify complex dual-layered irony and qualified credit in a final smart-city capstone', 'Analyser critique ironique et nuance positive ciblée dans une synthèse finale sur la ville connectée'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Implicit Tone, Hedging & Scope Traps (B2)', 'Devoir noté type TEF : implicite, modulations et portée (B2)'),
        b(
          '**TEF B2 Exam Rules**: In the last third of the 2026 TEF CE (40 items, 60 min, zero penalty), options differ solely by **tone** or **degree** (`suffit guère` vs `empêche toujours`, `bilan en demi-teinte` vs `échec total`). Match **scare quotes, conditionals, litotes, and hedging words** precisely!',
          '**Règles du devoir TEF B2** : dans le dernier tiers du TEF CE 2026 (40 questions, 60 min, zéro point négatif), deux options ne diffèrent parfois que par le **degré** ou le **ton**. Comparez exactement **guillemets, conditionnels, litotes et atténuations** !',
        ),
      ),
      doc(
        {
          look: 'article',
          title: b('Piétonnisation du centre : un bilan en demi-teinte', 'Piétonnisation du centre : un bilan en demi-teinte'),
          text: 'Six mois après la fermeture aux voitures de trois rues commerçantes, les résultats dessinent un tableau contrasté. La fréquentation piétonne a progressé le samedi après-midi et les terrasses de cafés affichent complet.\n\nEn revanche, les librairies et quincailleries situées aux extrémités peu desservies signalent une baisse de chiffre d’affaires en semaine, rappelant qu’une piétonnisation sans navette fréquente tend à concentrer les bénéfices sur la seule restauration.',
        },
        b('Why does the article call the pedestrianization outcome "en demi-teinte" (mixed)?', 'Pourquoi l’article parle-t-il d’un bilan « en demi-teinte » pour la piétonnisation ?'),
        [
          b('Saturday foot traffic and café terraces grew, yet poorly served edge shops like bookstores and hardware stores lost weekday sales.', 'La fréquentation samedi et les cafés ont progressé, mais librairies et quincailleries aux extrémités perdent des ventes en semaine faute de navette.'),
          b('Every business in the three streets went bankrupt within six months.', 'Tous les commerces des trois rues ont fait faillite en six mois.'),
          b('Weekend café terraces remained empty after cars were removed.', 'Les terrasses sont restées vides le week-end après la fermeture aux voitures.'),
          b('Bookstores saw massive weekday sales gains thanks to frequent shuttle buses.', 'Les librairies ont vu leurs ventes bondir en semaine grâce aux navettes.'),
        ],
        {
          timer: 50,
          explain: b('"En demi-teinte" = mixed (positive for weekend cafés, negative in weekdays for outer bookstores/hardware shops lacking transit links).', '« En demi-teinte » décrit un résultat contrasté : cafés gagnants le samedi, commerces de périphérie pénalisés en semaine sans navette.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Une application « disruptive » pour trier vos factures ?', 'Une application « disruptive » pour trier vos factures ?'),
          text: 'À en croire le dossier de presse de la jeune pousse, son assistant automatisé « révolutionnerait » la comptabilité des artisans en moins de cinq minutes par semaine.\n\nLors de tests indépendants menés auprès de vingt plombiers, le logiciel reconnaissait correctement les montants simples, mais peinait dès que figuraient des remises manuscrites, obligeant finalement chacun à relire ses justificatifs ligne par ligne.',
        },
        b('What implicit critique does this tech review make of the startup’s marketing claim?', 'Quelle critique implicite cet article adresse-t-il aux promesses de la jeune pousse ?'),
        [
          b('Despite bold claims of revolutionizing bookkeeping, independent tests show artisans still must double-check receipts manually whenever handwritten edits appear.', 'Malgré l’annonce d’une révolution comptable, les tests indépendants montrent que les artisans doivent tout relire dès qu’il y a des mentions manuscrites.'),
          b('The assistant correctly decoded handwritten discounts in 100 % of plumbing invoices.', 'L’assistant a déchiffré sans erreur 100 % des remises manuscrites.'),
          b('Twenty independent plumbers confirmed saving five hours per week immediately.', 'Vingt plombiers indépendants ont confirmé gagner cinq heures par semaine.'),
          b('The software refused to display any simple invoice amounts.', 'Le logiciel n’a reconnu aucun montant simple sur les factures.'),
        ],
        {
          timer: 50,
          explain: b('"À en croire", scare quotes ("disruptive", "révolutionnerait") + conditional warn of marketing hype; real tests show partial competence undermined by handwritten edits.', '« À en croire », guillemets critiques et conditionnel dénoncent un slogan excessif contredit par les tests réels.'),
        },
      ),
      doc(
        {
          look: 'letter',
          title: b('Fondation Patrimoine et Culture - Réponse à votre demande de subvention', 'Fondation Patrimoine et Culture - Réponse à votre demande de subvention'),
          text: 'Madame la Présidente,\nLe comité de sélection a examiné avec beaucoup d’intérêt votre dossier consacré à la numérisation des archives sonores régionales, dont la valeur documentaire est tout à fait estimable.\n\nToutefois, en l’état actuel des pièces fournies, le plan de financement et le calendrier de diffusion publique paraissent insuffisamment étayés pour permettre une attribution cette année. Nous vous invitons volontiers à soumettre une proposition consolidée lors de la session d’automne.',
        },
        b('What is the real administrative outcome communicated by this polite foundation letter?', 'Quelle décision réelle ce courrier très poli de la fondation communique-t-il ?'),
        [
          b('The grant is declined for this year due to weak budget and rollout plans, though a stronger revised dossier may reapply in autumn.', 'La subvention est refusée cette année faute de plan financier et de calendrier assez solides, mais un dossier renforcé peut être représenté à l’automne.'),
          b('The foundation has immediately awarded partial funding for spring digitization.', 'La fondation accorde immédiatement une première tranche financière ce printemps.'),
          b('The committee thinks regional sound archives have zero documentary value.', 'Le comité juge que les archives sonores régionales n’ont aucune valeur documentaire.'),
          b('The association is permanently barred from applying to the foundation again.', 'L’association est définitivement interdite de déposer un nouveau dossier.'),
        ],
        {
          timer: 55,
          explain: b('"Tout à fait estimable" praises merit politely before "Toutefois… insuffisamment étayés pour permettre une attribution cette année" rejects this cycle while inviting autumn resubmission.', 'Éloge poli du fond (« estimable ») suivi d’un refus cette année (« insuffisamment étayés ») avec invitation à réessayer à l’automne.'),
        },
      ),
      doc(
        {
          look: 'page',
          title: b('Comité d’accessibilité - Bilan annuel des gares rénovées', 'Comité d’accessibilité - Bilan annuel des gares rénovées'),
          text: 'L’installation d’ascenseurs vitrés dans neuf gares de banlieue constitue une amélioration loin d’être négligeable pour les voyageurs en fauteuil roulant ou munis de poussettes.\n\nCe chantier n’est cependant pas sans lacunes : des pannes fréquentes le week-end sans équipe d’astreinte et l’absence de bandes podotactiles continues sur trois quais rappellent que l’équipement matériel seul ne saurait dispenser d’une maintenance rigoureuse.',
        },
        b('Which statement reflects BOTH halves of the accessibility committee’s assessment accurately?', 'Quelle phrase restitue exactement les DEUX volets du bilan du comité d’accessibilité ?'),
        [
          b('The new elevators bring meaningful gains, yet weekend breakdowns without repair staff and missing tactile strips prove physical equipment still demands strict upkeep.', 'Les ascenseurs apportent un progrès notable, mais les pannes sans astreinte le week-end et l’absence de bandes podotactiles montrent que l’équipement exige une maintenance rigoureuse.'),
          b('The elevators bring negligible benefit because wheelchair users refuse to ride in glass lifts.', 'Les ascenseurs apportent un progrès négligeable car les usagers refusent de les emprunter.'),
          b('Installing glass elevators removes any need for weekend maintenance crews.', 'La pose d’ascenseurs vitrés dispense totalement d’équipe de maintenance le week-end.'),
          b('All nine suburban stations now provide flawless accessibility seven days a week.', 'Les neuf gares offrent désormais une accessibilité irréprochable sept jours sur sept.'),
        ],
        {
          timer: 55,
          explain: b('"Loin d’être négligeable" = meaningful progress; "n’est pas sans lacunes" + "ne saurait dispenser d’une maintenance rigoureuse" = real maintenance gaps remain.', '« Loin d’être négligeable » = progrès réel ; « n’est pas sans lacunes » et « ne saurait dispenser de » = défauts d’entretien réels.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Bons d’achat locaux pour les librairies indépendantes : un geste utile ?', 'Bons d’achat locaux pour les librairies indépendantes : un geste utile ?'),
          text: 'Distribué aux jeunes de dix-huit ans par trois régions, le chèque-livre utilisable exclusivement en librairie indépendante représente une mesure culturelle salutaire face aux plateformes géantes.\n\nLes économistes observent néanmoins que ce dispositif demeure de portée limitée : s’il stimule les ventes à la rentrée, il ne compense qu’à la marge la flambée des loyers commerciaux en centre-ville.',
        },
        b('How do economists evaluate the regional independent-bookstore voucher?', 'Comment les économistes évaluent-ils le chèque-livre régional pour librairies indépendantes ?'),
        [
          b('Beneficial and helpful around school-year starts, yet modest in scope against soaring downtown retail rents.', 'Utile et positif notamment à la rentrée, mais d’effet limité face à la flambée des loyers commerciaux du centre.'),
          b('Harmful to young readers and wholly ineffective against online platforms.', 'Nuisible aux jeunes lecteurs et totalement inopérant en librairie.'),
          b('Capable on its own of solving the downtown commercial rent crisis.', 'Capable à lui seul de régler la crise des loyers commerciaux.'),
          b('Used predominantly on giant international e-commerce platforms.', 'Dépensé majoritairement sur les grandes plateformes internationales en ligne.'),
        ],
        {
          timer: 55,
          explain: b('"Mesure culturelle salutaire" (genuine positive) + "de portée limitée... ne compense qu’à la marge" (modest scope against high downtown rents).', '« Mesure salutaire » puis « de portée limitée… ne compense qu’à la marge » : appui positif mais insuffisant face aux loyers.'),
        },
      ),
      doc(
        {
          look: 'page',
          title: b('Enquête productivité - Télétravail hybride et créativité d’équipe', 'Enquête productivité - Télétravail hybride et créativité d’équipe'),
          text: 'Suivant soixante équipes d’ingénierie durant un an, l’étude relève une corrélation modeste entre deux jours de travail à distance par semaine et la satisfaction personnelle des salariés.\n\nEn matière d’innovation collective, les chercheurs concluent tout au plus à un maintien du niveau antérieur lorsque des réunions d’étape en présentiel restent maintenues chaque quinzaine, excluant tout miracle automatique lié au seul travail à domicile.',
        },
        b('What can strictly be concluded about hybrid work and collective innovation from this engineering study?', 'Que permet strictement de conclure cette étude sur le travail hybride et l’innovation collective ?'),
        [
          b('Hybrid schedules correlate modestly with staff satisfaction and at most sustain prior innovation levels when biweekly in-person check-ins continue.', 'Deux jours à distance coïncident modestement avec la satisfaction et maintiennent tout au plus l’innovation précédente si des réunions sur place subsistent tous les quinze jours.'),
          b('Working from home guarantees a dramatic surge in collective engineering creativity.', 'Le travail à domicile garantit une explosion de la créativité collective.'),
          b('Teams working remotely never need in-person meetings to sustain innovation.', 'Les équipes hybrides n’ont jamais besoin de réunions en présentiel.'),
          b('Hybrid arrangements caused engineering satisfaction to collapse over one year.', 'Le rythme hybride a provoqué l’effondrement de la satisfaction des ingénieurs.'),
        ],
        {
          timer: 55,
          explain: b('Stack of hedging words: "corrélation modeste", "tout au plus à un maintien", "lorsque... restent maintenues", "excluant tout miracle automatique".', 'Cumul de modulations : corrélation modeste, tout au plus maintien, condition de réunions en présentiel, rejet de tout miracle.'),
        },
      ),
      gap(
        P.completeText,
        'Ce bilan en ___ reconnaît une avancée ___ de l’équipement, mais juge le dossier trop peu ___ pour ___ d’un entretien régulier.',
        [['demi-teinte'], ['salutaire'], ['étayé'], ['dispenser']],
        {
          choices: [
            ['demi-teinte', 'marge', 'quincaillerie'],
            ['salutaire', 'disruptive', 'manuscrite'],
            ['étayé', 'vitre', 'indépendant'],
            ['dispenser', 'compenser', 'révolutionner'],
          ],
          explain: b('Bilan en demi-teinte (mixed results), avancée salutaire (beneficial step), peu étayé (weakly backed), dispenser de (exempt from).', 'Bilan en demi-teinte, avancée salutaire, peu étayé, dispenser d’un entretien.'),
        },
      ),
      ord(
        P.order,
        'Cette mesure utile reste de portée limitée sans réforme du financement.',
        {
          tr: b('This useful measure remains limited in scope without funding reform.', 'Cette mesure utile reste de portée limitée sans réforme du financement.'),
          extra: ['toujours'],
          explain: b('Subject (Cette mesure utile) + verb + qualifier (reste de portée limitée) + condition (sans réforme du financement).', 'Formulation nuancée type B2 : « reste de portée limitée sans… ».'),
        },
      ),
      conj(
        'craindre',
        b('Present tense (expressing caution, concern, or skepticism)', 'Présent (craindre un excès ou un effet pervers)'),
        [
          ['je', 'crains'],
          ['tu', 'crains'],
          ['il / elle', 'craint'],
          ['nous', 'craignons'],
          ['vous', 'craignez'],
          ['ils / elles', 'craignent'],
        ],
        {
          given: [0, 3],
          explain: b('Verbs in -aindre shift -nd- to -gn- in plural: je crains, il craint, nous craignons, ils craignent.', 'Modèle des verbes en -aindre : -ns / -nt au singulier, puis -gn- au pluriel (nous craignons, ils craignent).'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Synthèse finale : La « ville intelligente », entre slogans brillants et tuyaux qui fuient', 'Synthèse finale : La « ville intelligente », entre slogans brillants et tuyaux qui fuient'),
          text: 'À écouter certains salons professionnels, le déploiement massif de capteurs urbains « optimiserait instantanément » chaque service municipal tout en promettant des économies spectaculaires dès la première année.\n\nL’audit indépendant mené dans six métropoles invite à tempérer cet optimisme de vitrine. Si les capteurs acoustiques posés sur les canalisations d’eau ont bel et bien permis de repérer précocement d’importantes fuites souterraines, la majorité des tableaux de bord destinés à la circulation n’ont guère dépassé le stade de vitrines coûteuses, faute d’interopérabilité entre logiciels et de techniciens municipaux formés pour en exploiter les données.',
        },
        b('Capstone synthesis (65s): Which statement accurately captures the columnist’s exact attitude and distinction?', 'Synthèse finale (65 s) : quelle phrase restitue exactement l’attitude et la distinction opérée par l’auteur ?'),
        [
          b('He ironizes glossy smart-city hype while crediting water-pipe sensors for real leak detection, contrasting them with costly traffic dashboards stalled by incompatibility and staff gaps.', 'Il ironise sur les slogans commerciaux tout en saluant l’efficacité réelle des capteurs d’eau contre les fuites, contrairement aux tableaux de circulation coûteux bloqués par le manque d’interopérabilité et de formation.'),
          b('He rejects every kind of municipal sensor as useless marketing theater.', 'Il rejette sans exception tous les capteurs municipaux comme un pur coup de publicité.'),
          b('He confirms that traffic dashboards generated spectacular first-year budget savings in all six cities.', 'Il confirme que les tableaux de circulation ont produit dès la première année des économies spectaculaires.'),
          b('He recommends replacing trained municipal technicians with automated promotional dashboards.', 'Il conseille de remplacer les techniciens municipaux formés par des logiciels automatisés.'),
        ],
        {
          timer: 65,
          explain: b('Watch the sharp contrast: "À écouter… « optimiserait »" + "optimisme de vitrine" mocks marketing hype; YET "ont bel et bien permis" genuinely credits acoustic water-leak sensors, while "n’ont guère dépassé" critiques traffic dashboards lacking interoperability and trained municipal technicians.', 'Nuance double maîtrisée : scepticisme ironique envers l’« optimisme de vitrine », reconnaissance réelle (« ont bel et bien permis ») des capteurs acoustiques sur l’eau, et critique des tableaux routiers (« n’ont guère dépassé »).'),
        },
      ),
    ],
    [
      b('Contrast genuine confirmation markers ("ont bel et bien permis") against skeptical distance ("à écouter", "optimiserait").', 'Distinguez les marques de validation (« ont bel et bien permis ») des marques de doute (« à écouter », « optimiserait »).'),
      b('When a text calls results "en demi-teinte", verify BOTH who benefited and who lost out.', 'Devant un « bilan en demi-teinte », relevez séparément les gagnants et les perdants de la mesure.'),
      b('In polite formal refusals, catch phrases like "estimable… toutefois insuffisamment étayé" before misreading praise as approval.', 'Dans un refus poli, repérez « estimable… toutefois insuffisamment étayé » sans prendre l’éloge initial pour un accord.'),
      b('Always verify conditional limits ("tout au plus… lorsque") so you never choose an unconditional success distractor.', 'Vérifiez toujours les limites (« tout au plus… lorsque ») pour écarter tout succès garanti ou absolu.'),
    ],
    [
      ['un bilan en demi-teinte', b('mixed / bittersweet results', 'résultat partagé entre progrès et déceptions')],
      ['insuffisamment étayé', b('insufficiently substantiated / backed up', 'pas assez prouvé ou chiffré pour convaincre')],
      ['salutaire', b('beneficial / welcome / healthy', 'positif et utile face à une difficulté')],
      ['à la marge', b('only marginally / barely', 'de façon très faible par rapport à l’enjeu')],
      ['bel et bien', b('indeed / genuinely (emphatic confirmation)', 'véritablement, de manière incontestable')],
    ],
  ),
];

export default lessons;
