import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, doc, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In a French-speaking executive committee (Comex / Codir), time is scarce and precision is power. Board members do not want a chronological narrative; they expect a top-down synthesis, quantified risk scenarios and clear strategic trade-offs. This C1 course trains you to draft crisp executive memos, stress-test forecasts under pressure and frame difficult arbitrages.',
    'En comité de direction (Comex / Codir), le temps est compté et la précision emporte la décision. La direction générale n’attend ni récit chronologique ni jargon flou, mais une synthèse descendante, des scénarios de risque chiffrés et des arbitrages clairement posés. Ce cours C1 entraîne notes de direction, soutenance d’hypothèses et cadrage stratégique.',
  ),
  outcomes: [
    b('Structure top-down executive memos (note de synthèse) with nominal precision', 'Structurer une note de direction descendante grâce à une syntaxe dense et claire'),
    b('Stress-test financial/operational forecasts and present downside contingencies', 'Éprouver des prévisions et défendre des scénarios dégradés en Comex'),
    b('Frame strategic trade-offs (arbitrages) across cost, speed, scope and risk', 'Poser des arbitrages stratégiques équilibrés (coût, délai, périmètre, risque)'),
    b('Write a C1 executive decision memo ready for a French boardroom', 'Rédiger une note de cadrage stratégique prête pour un comité de direction'),
  ],
};

const C = 'bs-boardroom-strategy';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['executive-memos-and-synthesis', 'notes-de-direction-et-synthese'],
    b('Crisp executive memos & Comex synthesis', 'Notes de direction et esprit de synthèse'),
    b('Lead with the decision sought, compress prose via nominalisation and cut fluff.', 'Annoncer d’emblée la décision attendue, densifier le style et supprimer le superflu.'),
    [
      b('Apply top-down executive memo architecture (objet, recommandation, enjeux, décision)', 'Appliquer la structure descendante (objet, recommandation, enjeux, décision)'),
      b('Use concise French nominalisation without sacrificing clarity', 'Manier la nominalisation stratégique avec clarté et mesure'),
      b('Distil dense analytical inputs into an actionable Comex brief', 'Condenser des données complexes en une note décisionnelle'),
    ],
    13,
    [
      card(
        b('Top-down Comex structure (note de synthèse)', 'La note de direction descendante'),
        b(
          'Board memos invert academic essays: put the **recommandation** and **décision sollicitée** in the first five lines, before the **constat**, **options comparées** and **plan de sécurisation**. Use crisp nominal groups (**le redéploiement des marges**, **la sécurisation des approvisionnements**) rather than sprawling clauses, and verify every verb carries exact weight (**arbitrer**, **entériner**, **différer**, **réallouer**).',
          'La note de direction inverse la dissertation : placez la **recommandation** et la **décision sollicitée** dès l’ouverture, avant le **constat**, l’**analyse comparative** et la **maîtrise des risques**. Privilégiez des groupes nominaux nets (**la sécurisation de la trésorerie**, **le lissage des investissements**) et des verbes précis (**entériner**, **réallouer**, **différer**).',
        ),
        {
          table: {
            head: [b('Section', 'Bloc'), b('Executive purpose', 'Fonction en Comex')],
            rows: [
              [b('Objet & décision sollicitée', 'Objet et décision'), b('State the exact vote/approval needed today', 'Préciser l’arbitrage attendu en séance')],
              [b('Synthèse (3 lignes)', 'Synthèse clé'), b('Core finding + preferred option + financial impact', 'Constat majeur + scénario recommandé + impact chiffré')],
              [b('Enjeux & risques', 'Enjeux et risques'), b('Key dependencies, margins, compliance or talent risks', 'Points de vigilance, marges et conformité')],
              [b('Feuille de route', 'Prochaines étapes'), b('Milestones, budget envelope and owner', 'Jalons, enveloppe budgétaire et pilote')],
            ],
          },
          ex: [
            ['Le Comex est invité à entériner le phasage du projet sur deux exercices afin de préserver la trésorerie.', 'The Executive Committee is invited to endorse phasing the project over two fiscal years to preserve cash.'],
          ],
        },
      ),
      tip(
        b('Replacing wordy clauses with crisp nominalisation', 'Densifier sans alourdir par la nominalisation'),
        b(
          'Turn *« Parce que les délais logistiques augmentent, il faut revoir notre stock »* into **« La tension sur les délais logistiques impose un relèvement ciblé des stocks tampons »**. Keep each sentence under 25 words so board members scan every line effortlessly.',
          'Transformez *« Comme les délais logistiques montent, on doit modifier le stock »* en **« L’allongement des délais logistiques impose un relèvement ciblé des stocks tampons »**. Limitez chaque phrase à 20–25 mots pour une lecture immédiate.',
        ),
      ),
      flash(
        b('Boardroom memo vocabulary', 'Vocabulaire du Comex'),
        [
          ['entériner une orientation', b('to formally endorse a strategic direction', 'valider officiellement un choix')],
          ['réallouer une enveloppe', b('to reallocate a budget envelope', 'transférer des crédits d’un poste à un autre')],
          ['le phasage pluriannuel', b('multi-year phasing of a rollout', 'échelonnement sur plusieurs exercices')],
          ['le levier de marge', b('margin driver / lever', 'facteur améliorant la rentabilité')],
          ['la décision sollicitée', b('the approval formally requested', 'validation demandée au comité')],
        ],
      ),
      doc(
        {
          look: 'email',
          title: b('Comex decision brief', 'Note à l’attention du Comex'),
          text: 'Objet : Sécurisation de l’approvisionnement cuivre — Arbitrage T3\n\nDécision sollicitée : validation d’un contrat-cadre de couverture sur 18 mois plafonné à 4,2 M€.\n\nSynthèse : la volatilité des cours (+28 % sur un an) expose notre marge brute industrielle à un aléa de 1,4 M€ au second semestre. Le gel partiel à 70 % de nos volumes couvre l’essentiel du risque tout en conservant 30 % de souplesse en cas de détente des prix.',
        },
        b('Why does the 70/30 split recommend itself in this Comex brief?', 'Pourquoi la répartition 70 / 30 présentée dans cette note convainc-elle le Comex ?'),
        [
          b('It caps major downside exposure (€1.4M) while keeping 30% flexibility if market prices ease', 'Elle couvre l’essentiel du risque de marge (1,4 M€) tout en gardant 30 % d’agilité si les cours baissent'),
          b('It locks in 100% of volumes at peak spot prices indefinitely', 'Elle bloque 100 % des achats au plus haut pour cinq ans'),
          b('It postpones any decision until prices double', 'Elle reporte toute décision en attendant une nouvelle hausse'),
          b('It omits any budget ceiling or timeframe', 'Elle ne comporte ni plafond financier ni durée'),
        ],
      ),
      mc(
        P.best,
        [
          'Le comité est sollicité pour entériner le report de l’ouverture belge au T1 afin de concentrer la trésorerie sur la rentabilité du réseau français.',
          'Comme tout le monde a travaillé très dur toute l’année sur beaucoup de dossiers compliqués, nous aimerions bien réfléchir ensemble à la Belgique.',
          'Je vais vous raconter dans l’ordre chronologique les douze réunions que nous avons tenues depuis janvier.',
          'Il faudrait éventuellement peut-être voir si la Belgique pourrait attendre un peu ou pas.',
        ],
        {
          fr: 'Quelle phrase d’ouverture convient le mieux à une note de Comex ?',
          explain: b('Executive openings name the requested vote, timing and strategic rationale immediately.', 'L’ouverture exécutive énonce sans détour la décision sollicitée et sa justification financière.'),
        },
      ),
      sort(
        b('Sort into Crisp executive style or Chronological / padded narrative.', 'Classez : style exécutif incisif ou récit dilué / chronologique.'),
        [b('Crisp executive style', 'Style exécutif incisif'), b('Padded / chronological', 'Récit dilué à couper')],
        [
          ['L’allongement des cycles de vente pèse à hauteur de 6 points sur le BFR.', 0],
          ['En janvier, nous avons d’abord réuni l’équipe pour discuter longuement du marché.', 1],
          ['Trois leviers immédiats permettent de restaurer 2,1 M€ de trésorerie disponible.', 0],
          ['Il convient de souligner que de nombreux facteurs complexes entrent en jeu.', 1],
          ['Option retenue : internalisation ciblée du support critique dès le T4.', 0],
        ],
      ),
      gap(
        P.complete,
        'Afin d’éclairer la décision ___ dès l’ouverture, la note expose d’abord l’impact sur la ___ brute puis propose le ___ du déploiement sur dix-huit mois.',
        [['sollicitée'], ['marge'], ['phasage']],
        {
          choices: [
            ['sollicitée', 'oubliée', 'secrète'],
            ['marge', 'rumeur', 'piste'],
            ['phasage', 'hasard', 'silence'],
          ],
          explain: b('Décision sollicitée = requested approval; marge brute = gross margin; phasage = phased rollout.', 'Décision sollicitée, marge brute et phasage structurent une note financière de Comex.'),
        },
      ),
      pairs(
        P.match,
        [
          ['le BFR (besoin en fonds de roulement)', b('working capital requirement', 'trésorerie immobilisée par le cycle d’activité')],
          ['le point mort', b('break-even point', 'seuil de rentabilité')],
          ['différer un investissement', b('to defer a capital outlay', 'reporter une dépense')],
          ['l’enveloppe budgétaire', b('allocated budget envelope', 'plafond financier dédié')],
          ['l’effet ciseau', b('margin squeeze (rising costs, flat prices)', 'hausse des coûts face à des prix figés')],
        ],
      ),
    ],
    [
      b('Put the recommendation and requested decision in the top five lines of every board memo.', 'Placez recommandation et décision sollicitée dans les cinq premières lignes.'),
      b('Use crisp nominalisation and exact verbs (entériner, différer, réallouer) to cut wordiness.', 'Privilégiez nominalisations précises et verbes décisionnels sans remplissage.'),
      b('Quantify financial stakes (marge, BFR, plafond) rather than using vague qualifiers.', 'Chiffrez toujours l’impact (marge, trésorerie, plafond) plutôt que d’empiler les adjectifs.'),
    ],
    [
      ['entériner', b('to ratify / endorse', 'valider officiellement')],
      ['le phasage', b('phased rollout', 'échelonnement dans le temps')],
      ['la décision sollicitée', b('requested approval', 'décision demandée')],
      ['l’effet ciseau', b('margin squeeze', 'écart défavorable coûts/prix')],
    ],
  ),

  lesson(
    C,
    2,
    ['stress-testing-forecasts-and-risks', 'eprouver-previsions-et-risques'],
    b('Stress-testing forecasts & defending risk matrices', 'Éprouver les prévisions et maîtriser les risques'),
    b('Interrogate fragile assumptions, present downside scenarios and defend forecasts in board Q&A.', 'Tester les hypothèses fragiles, chiffrer les scénarios dégradés et répondre au Comex.'),
    [
      b('Identify hidden assumptions behind optimistic growth forecasts', 'Débusquer les hypothèses implicites d’un prévisionnel optimiste'),
      b('Articulate base, stressed and contingency scenarios clearly', 'Présenter scénario central, scénario dégradé et plan de contingence'),
      b('Handle sharp CFO and board challenges without getting defensive', 'Répondre avec calme et chiffres aux objections du directeur financier'),
    ],
    13,
    [
      card(
        b('Stress-testing numbers under scrutiny', 'Passer les hypothèses au crible'),
        b(
          'In a boardroom, optimistic base cases (**scénario central**) are immediately tested against **hypothèses sous-jacentes** (churn, customer acquisition cost, supply bottlenecks, FX shifts). Anticipate scrutiny by presenting a **test de sensibilité** and a **scénario dégradé** paired with **seuils de déclenchement** (triggers that halt spend automatically if revenue lags).',
          'En Comex, un **scénario central** optimiste est aussitôt passé au crible des **hypothèses sous-jacentes** (attrition, coût d’acquisition, goulets d’étranglement). Devancez les objections grâce à un **test de sensibilité** et un **scénario dégradé** assortis de **seuils de déclenchement** automatiques en cas de dérive.',
        ),
        {
          ex: [
            ['Que devient notre trésorerie si le taux de conversion recule de deux points au T2 ?', 'What happens to our cash flow if conversion slips by two points in Q2?'],
            ['Sous un seuil de 80 % de l’objectif à fin mai, la seconde tranche d’embauches est automatiquement gelée.', 'Below an 80% target threshold at end-May, the second hiring tranche freezes automatically.'],
          ],
        },
      ),
      trap(
        b('Do not confuse ambition with forecast', 'Ne confondez pas objectif souhaité et prévision robuste'),
        b(
          'Saying *« Notre objectif de +35 % repose sur une forte dynamique commerciale »* invites instant scepticism. Board members distinguish **cible commerciale** (target) from **atterrissage réaliste** (realistic landing). Anchor your forecast in **carnet de commandes sécurisé** (signed backlog) and **taux de transformation historique** (historical conversion rate).',
          'Affirmer *« +35 % grâce à une belle dynamique »* suscite aussitôt la méfiance. Distinguez **cible ambitieuse** et **atterrissage réaliste**, en vous appuyant sur le **carnet de commandes sécurisé** et les **taux de transformation historiques**.',
        ),
      ),
      mc(
        b('Your CFO challenges a revenue forecast: « Vos 12 M€ supposent une signature moyenne en 45 jours alors que notre historique est à 90 jours. » What is the strongest C1 response?', 'Le directeur financier objecte : « Vos 12 M€ supposent une signature en 45 jours contre 90 jours historiquement. » Quelle réplique C1 est la plus solide ?'),
        [
          'Remarque juste : ces 45 jours ne portent que sur le segment PME déjà outillé ; en intégrant 90 jours sur les grands comptes, l’atterrissage reste à 10,8 M€, couvert par un gel variable des coûts.',
          'Cette année les clients vont forcément signer deux fois plus vite parce que notre produit est meilleur.',
          'Les chiffres historiques ne veulent rien dire, il faut savoir prendre des risques.',
          'C’est le service commercial qui m’a donné ce chiffre, je n’y peux rien.',
        ],
        {
          explain: b('Separating segments, adjusting the landing to €10.8M and tying variable costs shows rigorous mastery.', 'Segmenter l’hypothèse, recalibrer l’atterrissage et adosser un frein budgétaire rassure le DAF.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Quarterly risk briefing excerpt', 'Extrait de cartographie des risques'),
          text: 'Risque n° 2 — Retard d’homologation réglementaire (Probabilité : moyenne / Impact : élevé)\n\nHypothèse critique : obtention du visa technique au plus tard le 15 septembre.\nScénario dégradé : décalage de quatre mois entraînant un report de facturation de 1,9 M€ sur l’exercice suivant.\nPlan de contingence : pré-activation d’un laboratoire accrédité alternatif dès juin (surcoût plafonné à 90 k€) et décalage de la campagne de recrutement de huit semaines.',
        },
        b('What does the contingency plan achieve for a €90k capped cost?', 'Quel filet de sécurité le plan de contingence apporte-t-il pour un surcoût plafonné à 90 k€ ?'),
        [
          b('It secures a backup accredited lab from June and delays hiring to protect against a €1.9M billing slip', 'Il pré-active un laboratoire alternatif dès juin et décale les embauches pour éviter 1,9 M€ de décalage'),
          b('It guarantees regulatory approval will never be delayed', 'Il garantit juridiquement l’absence totale de retard'),
          b('It eliminates all €1.9M of revenue permanently', 'Il annule définitivement 1,9 M€ de chiffre d’affaires'),
          b('It doubles recruitment spending immediately in June', 'Il double immédiatement les embauches en juin'),
        ],
      ),
      sort(
        b('Sort into Fragile assumption or Robust risk control.', 'Classez : hypothèse fragile ou mécanisme robuste de maîtrise du risque.'),
        [b('Fragile assumption', 'Hypothèse fragile'), b('Robust risk control', 'Maîtrise robuste du risque')],
        [
          ['Nos coûts fournisseurs resteront stables malgré l’inflation de l’énergie.', 0],
          ['Clause d’indexation plafonnée à 3 % dans les contrats-cadres signés.', 1],
          ['Le taux d’attrition tombera à zéro dès la sortie de la nouvelle offre.', 0],
          ['Déblocage des investissements conditionné à deux jalons commerciaux vérifiés.', 1],
          ['Tous les prospects en discussion signeront avant la clôture du trimestre.', 0],
        ],
      ),
      gap(
        P.complete,
        'Sous l’effet d’un test de ___, notre scénario ___ anticipe un report de facturation mais active un ___ de déclenchement sur les dépenses fixes.',
        [['sensibilité'], ['dégradé'], ['seuil']],
        {
          choices: [
            ['sensibilité', 'hasard', 'prestige'],
            ['dégradé', 'euphorique', 'caché'],
            ['seuil', 'bruit', 'slogan'],
          ],
          explain: b('Test de sensibilité = sensitivity test; scénario dégradé = downside case; seuil de déclenchement = trigger threshold.', 'Test de sensibilité, scénario dégradé et seuil de déclenchement encadrent la prévision.'),
        },
      ),
      ord(
        P.order,
        'La seconde tranche budgétaire ne sera débloquée qu’au franchissement de deux jalons vérifiés.',
        {
          tr: b('The second budget tranche will only be released upon passing two verified milestones.', 'La seconde tranche budgétaire ne sera débloquée qu’au franchissement de deux jalons vérifiés.'),
          extra: ['toujours'],
          explain: b('Restrictive « ne … qu’au » expresses strict stage-gate discipline.', 'La restriction « ne … qu’au » marque une gouvernance budgétaire rigoureuse.'),
        },
      ),
      dlg(
        b('Defending a forecast before the CFO', 'Soutenir une prévision face au DAF'),
        b('You present next year’s expansion budget to a sceptical Chief Financial Officer.', 'Vous présentez le budget d’expansion devant un directeur financier exigeant.'),
        [['DAF', 'm'], ['Vous (Directrice BU)', 'f']],
        [
          [0, 'Votre plan table sur 15 % de croissance en Allemagne dès l’an prochain. N’est-ce pas trop optimiste au vu de la conjoncture ?', 'Your plan banks on 15% growth in Germany next year. Is that not too optimistic given market conditions?'],
          [1, {
            options: [
              'Sur les 15 %, 9 points proviennent déjà de contrats pluriannuels signés ; les 6 points restants sont couverts par un plan d’action trimestriel à coûts variables.',
              'Pas du tout, nos commerciaux allemands sont très motivés cette année.',
              'Si on n’essaie pas d’être optimiste, on ne fait jamais rien.',
            ],
            explain: b('Splitting locked backlog (9 pts) from variable-cost upside (6 pts) directly answers CFO risk concerns.', 'Distinguer acquis contractuel (9 points) et part variable pilotable (6 points) répond avec rigueur.'),
          }],
          [0, 'Et si le marché industriel allemand reculait encore de 5 % au premier semestre ?', 'And what if the German industrial market drops another 5% in H1?'],
          [1, {
            options: [
              'Dans ce scénario dégradé, notre seuil d’alerte à fin mars gèle deux ouvertures de postes et maintient la marge opérationnelle au-dessus de 11 %.',
              'Dans ce cas, nous improviserons en septembre.',
              'Un recul de 5 % est statistiquement impossible.',
            ],
            explain: b('Having a pre-costed trigger protecting an 11% operating margin proves genuine board readiness.', 'Un seuil d’alerte chiffré protégeant la marge à 11 % démontre la maîtrise du risque.'),
          }],
        ],
      ),
    ],
    [
      b('Anchor growth projections in signed backlog and historical conversion, not wishful targets.', 'Fondez vos prévisions sur le carnet signé et les taux historiques, non sur des souhaits.'),
      b('Always pair a base case with a pre-costed downside scenario and clear spend triggers.', 'Associez toujours scénario central, scénario dégradé chiffré et seuils de déclenchement.'),
      b('Respond to CFO challenges by segmenting risk and protecting margin.', 'Répondez aux objections financières en segmentant les risques et en protégeant la marge.'),
    ],
    [
      ['le scénario dégradé', b('downside scenario', 'hypothèse défavorable chiffrée')],
      ['le seuil de déclenchement', b('trigger threshold', 'niveau activant une mesure')],
      ['l’atterrissage annuel', b('full-year forecast landing', 'résultat réaliste estimé')],
      ['le carnet de commandes', b('signed order backlog', 'commandes déjà sécurisées')],
    ],
  ),

  lesson(
    C,
    3,
    ['framing-strategic-tradeoffs', 'eclairer-les-arbitrages-strategiques'],
    b('Framing strategic trade-offs & board memos', 'Éclairer les arbitrages et rédiger une note Comex'),
    b('Present competing strategic options fairly, argue a decisive recommendation and write a C1 board brief.', 'Comparer des options stratégiques avec justesse, défendre un choix et rédiger une note C1.'),
    [
      b('Frame genuine trade-offs (coût d’opportunité, périmètre, calendrier) transparently', 'Exposer clairement coûts d’opportunité, délais et contreparties'),
      b('Recommend a decisive path while acknowledging residual risks openly', 'Recommander une option tranchée tout en assumant les risques résiduels'),
      b('Draft a C1 boardroom strategy & risk memo under executive word limits', 'Rédiger une note stratégique C1 concise, chiffrée et convaincante'),
    ],
    13,
    [
      card(
        b('How to frame an « arbitrage » for the Board', 'L’art de poser un arbitrage en direction'),
        b(
          'An **arbitrage** is not a false choice between one absurd option and one obvious hero. Present two or three plausible paths (**statu quo / option progressive / accélération ciblée**), clarify **ce à quoi l’on renonce** (the real opportunity cost), weigh **impact financier, délai de retour et risque opérationnel**, then state your **option privilégiée** firmly without hiding its **risque résiduel**.',
          'Un **arbitrage** crédible n’oppose pas une caricature à une évidence. Comparez deux ou trois voies réalistes (**statu quo / déploiement progressif / accélération ciblée**), explicitez **ce à quoi l’on renonce** (le coût d’opportunité), croisez **coût, délai et risque d’exécution**, puis tranchez nettement en assumant le **risque résiduel**.',
        ),
        {
          ex: [
            ['Privilégier la marge à court terme suppose de renoncer temporairement à deux marchés secondaires.', 'Prioritising short-term margin means temporarily forgoing two secondary markets.'],
            ['En contrepartie d’un investissement initial plus élevé, l’option B divise par deux le risque de dépendance fournisseur.', 'In return for higher upfront capex, Option B halves supplier-dependency risk.'],
          ],
        },
      ),
      culture(
        b('French executive precision vs Anglo-Saxon optimism', 'Sobriété analytique et clarté décisionnelle'),
        b(
          'French boards expect explicit discussion of **risques résiduels** and **contreparties** (**« Le revers de cette option réside dans… »**). Over-selling an idea without naming its flaw lowers credibility; acknowledging the trade-off upfront shows strategic maturity.',
          'Un comité francophone attend l’exposé lucide des **contreparties** et **risques résiduels** (**« Le revers de cette option tient à… »**). Survendre une piste sans en nommer la limite fragilise votre crédit ; nommer la contrainte d’emblée prouve votre maîtrise.',
        ),
      ),
      flash(
        b('Strategic trade-off lexicon', 'Lexique de l’arbitrage'),
        [
          ['le coût d’opportunité', b('opportunity cost of the path not taken', 'ce que l’on perd en choisissant une autre voie')],
          ['le risque résiduel', b('remaining risk after mitigation', 'risque persistant malgré les garde-fous')],
          ['le déploiement progressif', b('phased, incremental rollout', 'mise en œuvre par paliers maîtrisés')],
          ['en contrepartie de', b('in exchange for / as a trade-off for', 'en compensation de')],
          ['l’option privilégiée', b('the recommended preferred option', 'scénario soutenu par le rapporteur')],
        ],
      ),
      mc(
        P.best,
        [
          'Tout bien pesé, je recommande le déploiement progressif : il réduit l’immobilisation de trésorerie de 40 % la première année, au prix d’une entrée plus graduelle sur la zone Est.',
          'L’option B est parfaite sur tous les plans et ne présente strictement aucun défaut ni coût caché.',
          'Je laisse au comité le soin de deviner quelle option serait la moins mauvaise parmi cinq pistes floues.',
          'Faisons tout en même temps pour ne renoncer à rien ni froisser aucun service.',
        ],
        {
          fr: 'Comment conclure la présentation d’un arbitrage devant le comité de direction ?',
          explain: b('Recommending one option while stating both its 40% cash saving and its slower eastern rollout is authentic C1 executive leadership.', 'Trancher clairement en exposant avantage chiffré et contrepartie assumée incarne la maturité de direction.'),
        },
      ),
      pairs(
        P.match,
        [
          ['trancher en faveur de', b('to decide decisively in favour of', 'arbitrer clairement pour')],
          ['tout bien pesé', b('all things considered, on balance', 'après examen complet des éléments')],
          ['le garde-fou opérationnel', b('operational safeguard / guardrail', 'mécanisme de contrôle préventif')],
          ['l’effet de levier', b('leverage effect', 'impact multiplicateur d’un investissement')],
          ['la souveraineté d’approvisionnement', b('supply independence / resilience', 'maîtrise de sa chaîne critique')],
        ],
      ),
      gap(
        P.complete,
        'Tout bien ___, l’option progressive reste la plus sûre : en ___ d’un rythme modéré, elle contient le risque ___ sans grever la trésorerie.',
        [['pesé'], ['contrepartie'], ['résiduel']],
        {
          choices: [
            ['pesé', 'oublié', 'nié'],
            ['contrepartie', 'absence', 'panne'],
            ['résiduel', 'imaginaire', 'infini'],
          ],
          explain: b('Tout bien pesé = all things considered; en contrepartie de = as a trade-off for; risque résiduel = residual risk.', '« Tout bien pesé », « en contrepartie » et « risque résiduel » structurent une recommandation équilibrée.'),
        },
      ),
      ord(
        P.order,
        'L’option privilégiée sécurise la marge brute au prix d’un calendrier plus graduel.',
        {
          tr: b('The preferred option secures gross margin at the cost of a more gradual timeline.', 'L’option privilégiée sécurise la marge brute au prix d’un calendrier plus graduel.'),
          extra: ['jamais'],
          explain: b('« Au prix de » concisely states the exact strategic trade-off.', '« Au prix de » formule avec justesse la contrepartie acceptée.'),
        },
      ),
      write(
        b('Draft a C1 executive strategy & risk memo', 'Rédiger une note de direction stratégique C1'),
        b('Write a crisp C1 board memo (90–135 words) recommending whether your company should build its own logistics hub (€3.5M capex) or sign a 3-year flexible partner contract (€1.1M/year): state the requested decision up front, compare the two options on cost and supplier risk, identify one downside scenario with a safeguard trigger, and close with a firm recommendation.', 'Rédigez une note de direction C1 (90–135 mots) pour arbitrer entre la construction d’un entrepôt interne (3,5 M€ d’investissement) et un partenariat logistique souple sur trois ans (1,1 M€/an) : annoncez la décision sollicitée, comparez coût et dépendance, précisez un scénario dégradé avec garde-fou et formulez votre recommandation.'),
        90,
        135,
        [
          b('Upfront requested decision and clear option comparison', 'Décision sollicitée d’emblée et comparaison coût / dépendance'),
          b('Downside risk + concrete contractual/operational safeguard', 'Scénario dégradé et garde-fou opérationnel précis'),
          b('Firm executive recommendation naming the accepted trade-off', 'Recommandation tranchée assumant la contrepartie'),
        ],
        'Objet : Arbitrage schéma logistique 2026–2028\n\nDécision sollicitée : validation du partenariat logistique flexible sur trois ans (1,1 M€/an).\n\nSynthèse : face à l’option d’un entrepôt propre exigeant 3,5 M€ d’investissement initial, le contrat partenaire préserve 2,4 M€ de trésorerie dès l’exercice en cours. Certes, cette voie crée une dépendance externe, mais l’insertion d’une clause de réversibilité à dix-huit mois et d’un plafond d’indexation à 3 % en maîtrise le risque.\n\nEn scénario dégradé (-15 % de volumes), le mécanisme variable réduit automatiquement notre facture de 180 k€ par an. Tout bien pesé, je recommande ce partenariat agile au prix d’une marge unitaire légèrement moindre.',
      ),
    ],
    [
      b('Present realistic strategic options and never conceal the opportunity cost of your recommendation.', 'Comparez des pistes crédibles sans masquer le coût d’opportunité de votre choix.'),
      b('Pair every recommendation with its residual risk and a concrete safeguard.', 'Assortissez chaque recommandation de son risque résiduel et d’un garde-fou.'),
      b('Close board memos with unambiguous phrasing (« Tout bien pesé, je recommande… »).', 'Concluez sans ambiguïté (« Tout bien pesé, je recommande… »).'),
    ],
    [
      ['le coût d’opportunité', b('opportunity cost', 'renoncement impliqué par un choix')],
      ['le risque résiduel', b('residual risk', 'risque restant après garde-fous')],
      ['trancher', b('to rule / decide decisively', 'opérer un arbitrage net')],
      ['la clause de réversibilité', b('exit / reversibility clause', 'faculté de reprendre en interne')],
    ],
  ),
];

export default lessons;
