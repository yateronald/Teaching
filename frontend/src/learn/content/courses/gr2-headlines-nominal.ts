import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dlg, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French newspapers, executive memos, and DALF C1 syntheses prize density and elegance: one crisp noun phrase replaces an entire subordinate clause. Learn how to turn verbose verbs into razor-sharp headlines, compress causes and goals with prepositional locutions, and strip out heavy padding.',
    'Presse francophone, notes de synthèse et épreuves du DALF C1 privilégient la densité : un groupe nominal précis remplace toute une proposition. Apprenez à rédiger des titres percutants, condenser causes et objectifs sans lourdeur et alléger vos phrases.',
  ),
  outcomes: [
    b('Convert finite verb clauses into punchy French press headlines using nominalization suffixes', 'Transformer des propositions verbales en titres de presse denses grâce à la nominalisation'),
    b('Replace wordy conjunctions (parce que, pour que, quand) with prepositional phrases (faute de, en vue de, à l’issue de)', 'Remplacer les subordonnées lourdes par des locutions prépositionnelles précises (faute de, en vue de, à l’issue de)'),
    b('Eliminate C1 fillers such as le fait que and il y a in favour of direct nominal or appositive structures', 'Supprimer les chevilles lourdes (le fait que, il y a) au profit de tournures nominales directes'),
    b('Draft concise executive summaries and DALF C1 syntheses without losing nuance or precision', 'Rédiger comptes rendus et synthèses DALF C1 concis sans sacrifier la nuance'),
  ],
};

const C = 'gr2-headlines-nominal';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['headline-nominalization-suffixes', 'nominalisation-des-titres-de-presse'],
    b('Press headlines & nominalization mechanics', 'Titres de presse et mécanique de la nominalisation'),
    b('Turn full sentences into crisp Le Monde or Les Échos style headlines by choosing the exact noun suffix.', 'Transformer des phrases complètes en manchettes de presse efficaces en choisissant le bon suffixe nominal.'),
    [
      b('Select accurate deverbal nouns across -tion, -ment, -age, -ure, and -ité', 'Choisir le bon nom dérivé en -tion, -ment, -age, -ure ou -ité'),
      b('Drop unnecessary articles and auxiliary verbs in French headline syntax', 'Supprimer articles superflus et auxiliaires dans la syntaxe des titres'),
      b('Pair nominal subjects with colons and past participles cleanly (Budget : adoption reportée)', 'Articuler nom, deux-points et participe sans verbe conjugué (Budget : adoption reportée)'),
    ],
    13,
    [
      card(
        b('Why French headlines drop conjugated verbs', 'Pourquoi les titres français préfèrent le nom au verbe'),
        b(
          'English headlines rely heavily on present-tense verbs (*Council Rejects Plan*). Quality French journalism often compresses the whole event into a **verbless nominal phrase** or a **colon + past participle**: `Rejet du plan par le conseil`, `Forte hausse des taux : inquiétude chez les emprunteurs`. Dropping conjugated verbs saves space and creates an objective, analytical tone.',
          'Là où la presse anglophone garde un verbe conjugué, la presse francophone condense souvent l’information dans une **phrase nominale sans verbe** ou un **deux-points suivi d’un participe** : `Rejet du plan par le conseil`, `Hausse des taux : inquiétude des ménages`. On gagne en densité et en neutralité analytique.',
        ),
        {
          table: {
            head: [b('Verb / Adjective', 'Verbe / Adjectif'), b('Nominal form', 'Nom dérivé'), b('Headline example', 'Exemple de titre')],
            rows: [
              ['fermer / ouvrir', 'la fermeture / l’ouverture', 'Fermeture annoncée de trois lignes régionales'],
              ['ralentir / baisser', 'le ralentissement / la baisse', 'Ralentissement net de l’inflation en avril'],
              ['recourir à / geler', 'le recours à / le gel', 'Gel des recrutements dans la fonction publique'],
              ['fragile / transparent', 'la fragilité / la transparence', 'Transparence accrue sur les algorithmes publics'],
            ],
          },
          ex: [
            ['Mise en service imminente de la nouvelle ligne à grande vitesse.', 'Imminent launch of the new high-speed line.'],
            ['Accord salarial : reprise progressive du trafic ferroviaire.', 'Wage agreement: gradual resumption of rail traffic.'],
          ],
        },
      ),
      tip(
        b('Pièges de suffixes : « fermeture » ≠ « fermeté », « reprise » ≠ « reprisal »', 'Suffix traps: fermeture vs fermeté, reprise vs arrestation'),
        b(
          'French never lets you invent a *-tion* freely: **fermer** gives **fermeture** (closure), while **ferme** (firm) gives **fermeté** (firmness). Similarly, **reprendre** gives **reprise** (resumption/recovery), **croître** gives **croissance** (growth), **déployer** gives **déploiement**, and **maintenir** gives **maintien**.',
          'On n’invente pas un suffixe au hasard : **fermer** donne **fermeture** (et non *fermation*), tandis que **ferme** donne **fermeté**. De même : **croître → croissance**, **déployer → déploiement**, **maintenir → maintien**, **accroître → accroissement**.',
        ),
      ),
      flash(
        b('High-value press nominalizations', 'Nominalisations clés de la presse'),
        [
          ['le maintien', b('maintenance, keeping in place (from maintenir)', 'fait de garder en vigueur (maintenir)')],
          ['le déploiement', b('rollout, deployment (from déployer)', 'mise en œuvre à grande échelle (déployer)')],
          ['l’assouplissement', b('easing, relaxation of rules (from assouplir)', 'réduction des contraintes (assouplir)')],
          ['la flambée', b('surge, sudden spike in prices', 'hausse brusque et forte des prix')],
          ['le recul', b('decline, drop, retreat (from reculer)', 'baisse ou mouvement en arrière (reculer)')],
        ],
      ),
      mc(
        P.best,
        [
          'Durcissement des critères d’attribution des bourses',
          'Durcisation des critères d’attribution des bourses',
          'Dureté des critères d’attribution des bourses',
          'Durcir des critères d’attribution des bourses',
        ],
        {
          fr: 'Comment condenser « Le ministère a durci les critères d’attribution des bourses » en titre de presse ?',
          explain: b('Durcir (to tighten/harden) nominalizes to le durcissement (not dureté = hardness, nor durcisation).', 'Le verbe durcir donne le nom durcissement ; dureté vient de l’adjectif dur et désigne une qualité morale ou physique.'),
        },
      ),
      pairs(
        P.match,
        [
          ['accroître les investissements', b('l’accroissement des investissements', 'nominalisation de accroître')],
          ['résoudre un litige', b('le règlement / la résolution d’un litige', 'nominalisation de résoudre')],
          ['suspendre une mesure', b('la suspension d’une mesure', 'nominalisation de suspendre')],
          ['poursuivre les négociations', b('la poursuite des négociations', 'nominalisation de poursuivre')],
        ],
        true,
      ),
      sort(
        b('Match each verb to its genuine French noun family.', 'Classez chaque verbe selon la terminaison de son nom dérivé.'),
        ['-ment', '-tion / -sion', 'nom court / -e'],
        [
          ['ralentir', 0],
          ['suspendre', 1],
          ['geler', 2],
          ['assouplir', 0],
          ['adopter', 1],
          ['maintenir', 2],
        ],
      ),
      gap(
        P.complete,
        'Pour condenser « Les tarifs ont flambé, si bien que les usagers protestent », on titre : ___ des tarifs : ___ des usagers ; et pour « On a maintenu le dispositif », on écrit : ___ du dispositif.',
        [['Flambée'], ['protestation'], ['Maintien']],
        {
          choices: [
            ['Flambée', 'Flambement'],
            ['protestation', 'protestage'],
            ['Maintien', 'Maintenance'],
          ],
          explain: b('Flambée (surge), protestation (protest), and maintien (keeping in place — maintenance means technical upkeep).', 'Flambée, protestation et maintien (maintenance signifie entretien technique).'),
        },
      ),
      ord(
        P.order,
        'Réforme des retraites : report du vote à l’automne.',
        {
          tr: 'Pension reform: vote postponed until autumn.',
          extra: ['est'],
          explain: b('Nominal headline with colon and zero conjugated verb: Réforme des retraites : report du vote à l’automne.', 'Titre nominal avec deux-points et sans verbe conjugué.'),
        },
      ),
      mc(
        P.best,
        [
          'Nette amélioration de la qualité de l’air en centre-ville',
          'Que la qualité de l’air s’améliore nettement en centre-ville',
          'Il y a une amélioration qui est nette pour l’air en centre-ville',
          'Améliorer nettement de l’air en centre-ville',
        ],
        {
          fr: 'Quel titre suit parfaitement les codes de la presse écrite francophone ?',
          explain: b('Placing the adjective before the deverbal noun (Nette amélioration de…) creates immediate journalistic punch.', 'L’adjectif antéposé (Nette amélioration de…) donne une cadence journalistique authentique.'),
        },
      ),
    ],
    [
      b('French headlines compress finite clauses into noun phrases with a colon or past participle.', 'Les titres francophones condensent la phrase verbale en groupe nominal souvent structuré par deux-points.'),
      b('Learn exact deverbal nouns (maintien, déploiement, accroissement, fermeture, poursuite) rather than guessing suffixes.', 'Maîtrisez les noms dérivés authentiques (maintien, déploiement, accroissement, fermeture) sans inventer de suffixes.'),
      b('Pre-posed evaluative adjectives (nette baisse, vif débat, timide reprise) add nuance without adding a single verb.', 'L’adjectif antéposé (nette baisse, timide reprise) nuance le titre sans alourdir la syntaxe.'),
    ],
    [
      ['le maintien', b('retention, keeping in force', 'action de conserver en l’état')],
      ['le gel', b('freeze (on wages, hiring, prices)', 'blocage temporaire d’une évolution')],
      ['un report', b('postponement, deferral', 'décalage à une date ultérieure')],
      ['une flambée', b('sharp spike, surge', 'augmentation soudaine et forte')],
    ],
  ),

  lesson(
    C,
    2,
    ['executive-prepositional-compression', 'compression-prepositionnelle-synthese'],
    b('Prepositional compression in reports & summaries', 'Compression prépositionnelle en note de synthèse'),
    b('Replace sprawling parce que, pour que, and après que clauses with sleek C1 prepositional locutions.', 'Remplacer les subordonnées en parce que, pour que ou après que par des locutions prépositionnelles élégantes.'),
    [
      b('Condense cause and lack using faute de, sous l’effet de, and en raison de', 'Condenser la cause et le manque avec faute de, sous l’effet de et en raison de'),
      b('Express timing and purpose concisely with à l’issue de, dès l’annonce de, and en vue de', 'Situer temps et objectif avec à l’issue de, dès l’annonce de et en vue de'),
      b('Handle agreement and articles cleanly inside bare prepositional phrases (faute de preuves, faute de temps)', 'Gérer l’absence d’article dans les locutions figées (faute de preuves, en manque de)'),
    ],
    13,
    [
      card(
        b('One preposition + noun replaces an entire subordinate clause', 'Une préposition + nom vaut toute une subordonnée'),
        b(
          'Verbose prose piles up `parce qu’il n’y avait pas…`, `après que la réunion a pris fin…`, `afin que l’accord soit signé…`. At C1 level, replace the whole subordinate clause with a **prepositional locution + nominalization**:\n- **faute de + nom sans article** (*for lack of*): `Faute d’accord, le sommet a été ajourné` (= *Parce qu’il n’y a pas eu d’accord…*).\n- **à l’issue de** (*at the close of*): `À l’issue de trois heures d’échanges…`\n- **en vue de** (*with a view to*): `Des mesures prises en vue d’une reprise durable.`',
          'Une prose lourde accumule `parce qu’il manquait…`, `après que la réunion s’est terminée…`. Au niveau C1, une **locution prépositionnelle + groupe nominal** condense toute la subordonnée :\n- **faute de + nom sans article** : `Faute d’accord, la séance est levée.`\n- **à l’issue de** : `À l’issue de l’entretien, un communiqué a paru.`\n- **en vue de** : `Des travaux engagés en vue d’une modernisation.`',
        ),
        {
          table: {
            head: [b('Clumsy clause', 'Subordonnée lourde'), b('C1 nominal phrase', 'Tournure nominale C1'), b('Relation', 'Rapport logique')],
            rows: [
              ['parce qu’il manque des fonds', 'faute de financements', b('Negative cause / lack', 'Cause par défaut')],
              ['parce que la demande a bondi', 'sous l’effet d’une hausse de la demande', b('Triggering cause', 'Cause agissante')],
              ['quand le sommet s’est achevé', 'à l’issue du sommet', b('Immediate sequence', 'Postériorité directe')],
              ['pour que les coûts baissent', 'en vue d’une réduction des coûts', b('Goal / Purpose', 'Finalité')],
            ],
          },
          ex: [
            ['Faute de consensus sur le volet fiscal, le texte retourne en commission.', 'For lack of consensus on the tax section, the bill goes back to committee.'],
            ['Sous l’effet conjugué de la sécheresse et des coûts logistiques, la récolte recule.', 'Under the combined effect of drought and logistics costs, the harvest declines.'],
          ],
        },
      ),
      trap(
        b('Watch out for articles after faute de and à défaut de!', 'Attention à l’article après faute de et à défaut de !'),
        b(
          'After **faute de** (for lack of), **drop the partitive/indefinite article**: say **faute de moyens**, **faute de preuves**, **faute d’accord** (NEVER « faute des moyens » or « faute d’un accord » unless strongly qualified like *faute d’un accord écrit*). Similarly, say **en l’absence de** (in the absence of), not *en absence de*.',
          'Après **faute de**, on omet l’article indéfini ou partitif : **faute de moyens**, **faute de temps**, **faute d’accord** (et non « faute des moyens »). Inversement, gardez l’article défini dans **en l’absence de** ou **à l’issue de**.',
        ),
      ),
      flash(
        b('C1 prepositional compressors', 'Locutions prépositionnelles de compression'),
        [
          ['faute de (+ nom)', b('for lack of (+ noun)', 'par manque de (+ nom)')],
          ['à l’issue de', b('at the end / outcome of', 'au terme de, juste après')],
          ['en vue de', b('with a view to, for the purpose of', 'dans la perspective de')],
          ['sous l’effet de', b('under the impact of, driven by', 'sous l’influence directe de')],
          ['au détriment de', b('at the expense of', 'en nuisant à')],
        ],
      ),
      mc(
        P.best,
        [
          'Faute de consensus',
          'Faute d’un consensus qui existe',
          'En faute de consensus',
          'Par faute du consensus',
        ],
        {
          fr: '___ entre les partenaires sociaux, la négociation a été suspendue.',
          explain: b('Faute de + bare noun expresses "for lack of" concisely without any extra verb or article.', 'Faute de + nom sans article exprime l’absence de manière concise et idiomatique.'),
        },
      ),
      gap(
        P.complete,
        '___ (À l’issue / En vue) de la conférence de presse, le groupe a annoncé un plan d’économies ___ (en vue / faute) d’un retour à l’équilibre, mais ___ (au détriment / sous l’effet) de certains investissements locaux.',
        [['À l’issue'], ['en vue'], ['au détriment']],
        {
          choices: [
            ['À l’issue', 'En vue'],
            ['en vue', 'faute'],
            ['au détriment', 'sous l’effet'],
          ],
          explain: b('À l’issue de = at the end of; en vue de = aiming for; au détriment de = to the detriment of.', 'À l’issue de (après), en vue de (dans le but de), au détriment de (en pénalisant).'),
        },
      ),
      pairs(
        P.match,
        [
          ['Parce qu’on manquait de données fiables', b('Faute de données fiables', 'compression nominale de la cause négative')],
          ['Dans le but d’alléger la facture', b('En vue d’un allègement de la facture', 'compression du but')],
          ['Aussitôt que la décision a été publiée', b('Dès la publication de la décision', 'compression de la simultanéité')],
          ['Bien que les crédits aient baissé', b('En dépit d’une baisse des crédits', 'compression de la concession')],
        ],
        true,
      ),
      ord(
        P.order,
        'En dépit des réserves exprimées, le projet avance vers sa phase finale.',
        {
          tr: 'Despite the reservations voiced, the project is moving toward its final phase.',
          extra: ['malgré que'],
          explain: b('En dépit de + noun phrase compresses a concessive clause ("malgré que" is non-standard here).', 'En dépit de + groupe nominal condense la concession sans recourir à une subordonnée.'),
        },
      ),
      mc(
        P.best,
        [
          'En l’absence de garanties précises, le conseil réserve sa réponse.',
          'Dans absence de garanties précises, le conseil réserve sa réponse.',
          'En l’absence des garanties qui sont précises, le conseil réserve sa réponse.',
          'Parce qu’il y a absence de garanties précises, le conseil réserve sa réponse.',
        ],
        {
          fr: 'Comment reformuler « Comme aucune garantie précise n’est fournie, le conseil réserve sa réponse » en style de note de synthèse ?',
          explain: b('En l’absence de + bare plural noun is exact C1 administrative style.', 'En l’absence de + nom sans article indéfini est la tournure juste et sobre.'),
        },
      ),
      dlg(
        b('Polishing an executive briefing', 'Peaufiner une note de synthèse'),
        b('Two policy analysts review a draft brief before sending it to the director.', 'Deux chargés d’études relisent un projet de note avant de l’envoyer à la direction.'),
        [['Yanis', 'm'], ['Claire', 'f']],
        [
          [0, 'Le premier paragraphe fait cinq lignes rien que pour expliquer pourquoi l’appel d’offres a pris du retard.', 'The first paragraph takes five lines just to explain why the tender was delayed.'],
          [1, {
            options: [
              'Comprimons tout ça en ouverture : « Faute d’offres conformes, la procédure a été relancée à l’issue de l’audit. »',
              'Écrivons plutôt : « Parce qu’il n’y avait pas eu des offres qui soient conformes… »',
              'Mettons : « En absence d’offres conformes, la procédure est relancée par faute d’audit. »',
            ],
            explain: b('Faute d’offres conformes… à l’issue de l’audit reduces two long clauses into one sleek sentence.', 'Faute d’offres conformes… à l’issue de l’audit condense deux longues propositions en une phrase nette.'),
          }],
          [0, 'C’est beaucoup plus net ! Et pour le dernier point sur les économies d’énergie ?', 'Much cleaner! And for the final point about energy savings?'],
          [1, {
            options: [
              'Même principe : « Des rénovations engagées en vue d’une baisse durable de la consommation. »',
              'Même principe : « Des rénovations engagées afin qu’il y ait que ça baisse la consommation. »',
              'Même principe : « Des rénovations au détriment d’une baisse de la consommation. »',
            ],
            explain: b('en vue d’une baisse durable clearly marks the goal without heavy subordination.', 'en vue d’une baisse durable exprime clairement la finalité sans lourde subordonnée.'),
          }],
        ],
      ),
    ],
    [
      b('Replace verbose causal and temporal clauses with faute de, sous l’effet de, en l’absence de, à l’issue de, and en vue de.', 'Remplacez les subordonnées pesantes par faute de, sous l’effet de, en l’absence de, à l’issue de et en vue de.'),
      b('Drop articles after faute de (faute de moyens), but keep the definite article in en l’absence de and à l’issue de.', 'Supprimez l’article après faute de (faute de moyens), mais conservez-le dans en l’absence de et à l’issue de.'),
      b('Concessive noun phrases use malgré or en dépit de (+ noun) to eliminate clumsy malgré que clauses.', 'La concession nominale recourt à malgré ou en dépit de (+ nom) plutôt qu’à une lourde subordonnée.'),
    ],
    [
      ['faute de', b('for lack of, failing', 'par manque de')],
      ['à l’issue de', b('at the close / conclusion of', 'au terme de, à la fin de')],
      ['au détriment de', b('at the expense of', 'au préjudice de')],
      ['en dépit de', b('in spite of, despite', 'malgré (registre soutenu)')],
    ],
  ),

  lesson(
    C,
    3,
    ['dalf-c1-synthesis-concision', 'synthese-dalf-c1-et-concision'],
    b('DALF C1 synthesis & anti-wordiness clinic', 'Synthèse DALF C1 : chasser les longueurs'),
    b('Eliminate heavy padding like le fait que and il y a, and balance nominal compression with crisp active verbs.', 'Éliminer les chevilles pesantes (le fait que, il y a) et doser style nominal et verbes précis dans une synthèse C1.'),
    [
      b('Strip out empty fillers (il y a un besoin de, le fait que, au niveau de, concernant le fait que)', 'Supprimer les chevilles vides (il y a un besoin de, le fait que, au niveau de) au profit de noms ou verbes directs'),
      b('Use appositions and past-participle modifiers cleanly (mesure saluée par…, hausse jugée préoccupante)', 'Manier l’apposition et le participe épithète (mesure saluée par…, hausse jugée excessive)'),
      b('Avoid “nominal indigestion” by keeping at least one vigorous verb per analytical sentence', 'Éviter l’excès de nominalisations en chaîne grâce à un verbe analytique précis'),
    ],
    13,
    [
      card(
        b('Cut the padding, keep the precision', 'Supprimer les chevilles, préserver la nuance'),
        b(
          'In DALF C1 essays and syntheses, word limits are tight (220–240 words). Learners often waste words on **empty scaffolds** (`Il convient de noter le fait qu’il existe un décalage…` = 12 words) when one direct noun or apposition says it better (`Un décalage persiste…` = 3 words). Yet beware the opposite trap: **nominal indigestion**—stacking four abstract nouns in a row (`La mise en œuvre de la réorganisation de l’évaluation…`). Aim for **one crisp nominal group + one strong analytical verb** (*illustrer, révéler, atténuer, accentuer, susciter*).',
          'Dans une synthèse DALF C1 (220–240 mots), les chevilles vides coûtent cher (`Il convient de noter le fait qu’il y a une hausse…`) alors qu’un groupe nominal net suffit (`Une hausse se dessine…`). À l’inverse, évitez l’**indigestion nominale** (empiler quatre noms en *-tion* de suite) : mariez un **groupe nominal condensé** avec un **verbe analytique précis** (*illustrer, révéler, accentuer, susciter, tempérer*).',
        ),
        {
          table: {
            head: [b('Wordy draft', 'Brouillon verbeux'), b('Concise C1 rewrite', 'Réécriture C1'), b('Technique', 'Procédé')],
            rows: [
              ['Le fait que les coûts augmentent inquiète.', 'La hausse des coûts inquiète.', b('Nominal subject', 'Sujet nominal')],
              ['Une réforme qui a été adoptée en juin et qui divise…', 'Une réforme, adoptée en juin, suscite…', b('Participial apposition', 'Apposition participiale')],
              ['Il y a une baisse des ventes au niveau régional.', 'Les ventes reculent à l’échelle régionale.', b('Strong verb + precision', 'Verbe précis + préposition')],
            ],
          },
          ex: [
            ['Cette mesure, saluée par les élus locaux, laisse toutefois les syndicats sceptiques.', 'This measure, welcomed by local officials, nonetheless leaves unions sceptical.'],
            ['L’essor du télétravail redessine l’équilibre entre métropoles et villes moyennes.', 'The rise of remote work is reshaping the balance between major cities and mid-sized towns.'],
          ],
        },
      ),
      exam(
        b('Règle d’or du DALF C1 : reformuler sans copier les textes', 'DALF C1 rule: synthesize by recasting syntax'),
        b(
          'When synthesizing three source articles, examiners check that you **do not lift whole sentences**. Converting a verbal source sentence (*« Les communes manquent de personnel qualifié pour instruire les dossiers »*) into a nominal compression (*« Le déficit de personnel qualifié freine l’instruction des dossiers »*) proves lexical control and saves 30% of your word count.',
          'En synthèse C1, recopier les phrases sources est pénalisé. Transformer une phrase verbale du dossier (*« Les communes manquent d’agents formés pour traiter les demandes »*) en tournure nominale synthétique (*« La pénurie d’agents qualifiés ralentit le traitement des demandes »*) montre votre maîtrise et économise vos mots.',
        ),
      ),
      mc(
        P.best,
        [
          'Ce constat révèle un écart croissant entre offre et demande.',
          'Le fait qu’on constate cela montre qu’il y a un écart qui croît au niveau de l’offre et de la demande.',
          'La constatation de la révélation de l’accroissement de l’écart entre l’offre et la demande est présente.',
          'Il y a le fait que l’écart grandit entre ce qu’on offre et ce qu’on demande.',
        ],
        {
          fr: 'Quelle phrase atteint le meilleur équilibre C1 entre concision nominale et clarté verbale ?',
          explain: b('Option 1 pairs a crisp nominal subject (Ce constat) with a precise verb (révèle) and avoids both fillers and nominal pile-up.', 'La première option associe un sujet nominal sobre (Ce constat) et un verbe précis (révèle), sans cheville ni empilement de noms.'),
        },
      ),
      sort(
        b('Classify each sentence: Crisp C1 style vs Wordy / over-nominalized.', 'Classez chaque phrase : style C1 fluide ou formulation lourde / redondante.'),
        [b('Crisp C1 style', 'Style C1 fluide et concis'), b('Wordy or over-nominalized', 'Lourd ou sur-nominalisé')],
        [
          ['Ce rapport souligne la fragilité des chaînes d’approvisionnement.', 0],
          ['Il est à noter le fait qu’il y a une fragilisation au niveau des chaînes.', 1],
          ['Adoptée à l’unanimité, la charte entre en vigueur dès janvier.', 0],
          ['La mise en place de la concrétisation de la validation du plan s’effectue.', 1],
          ['L’essor du numérique accentue la fracture territoriale.', 0],
          ['Concernant le fait que le numérique se développe, cela a pour effet d’accentuer.', 1],
        ],
      ),
      gap(
        P.complete,
        'Pour alléger « Le fait que la population vieillit pose un défi », on écrit : « Le ___ démographique ___ un défi majeur. » Et pour « Une loi qui a été votée hier et qui fait débat », on privilégie l’apposition : « ___ hier, la loi ___ de vifs débats. »',
        [['vieillissement'], ['soulève'], ['Votée'], ['suscite']],
        {
          choices: [
            ['vieillissement', 'vieillir'],
            ['soulève', 'fait'],
            ['Votée', 'Qui a voté'],
            ['suscite', 'donne'],
          ],
          explain: b('Le vieillissement démographique soulève un défi; Votée hier (participial apposition), la loi suscite de vifs débats.', 'Le vieillissement démographique soulève un défi ; Votée hier, la loi suscite de vifs débats.'),
        },
      ),
      ord(
        P.order,
        'Pris dans l’urgence, cet arbitrage suscite de vives réserves.',
        {
          tr: 'Made in haste, this decision prompts strong reservations.',
          extra: ['le fait que'],
          explain: b('Fronted past-participle apposition (Pris dans l’urgence) compresses a full clause before the concise main clause.', 'L’apposition participiale initiale (Pris dans l’urgence) condense une proposition entière avant l’énoncé principal.'),
        },
      ),
      mc(
        P.best,
        [
          'Cette divergence illustre la difficulté d’harmoniser les normes.',
          'Cette divergence est une illustration du fait que l’harmonisation des normes est difficile à faire.',
          'Il existe une divergence qui montre au niveau des normes qu’il est dur d’harmoniser.',
          'La divergence de l’illustration de l’harmonisation des normes pose difficulté.',
        ],
        {
          fr: 'Choisissez la formulation la plus fidèle aux exigences d’une synthèse DALF C1.',
          explain: b('Direct subject + analytical verb (illustre) + concise complement (la difficulté d’harmoniser…) eliminates all padding.', 'Sujet direct + verbe analytique (illustre) + complément resserré sans cheville inutile.'),
        },
      ),
      write(
        b('Compress a paragraph into a C1 synthesis (45–75 words)', 'Condensez un paragraphe en synthèse C1 (45–75 mots)'),
        b('Rewrite the ideas below into a sleek 45–75 word C1 executive paragraph using nominalizations, at least one prepositional compressor (faute de / en vue de / sous l’effet de), and one participial apposition—with zero "il y a" or "le fait que": "Because energy prices rose sharply, the town hall decided to renovate schools so that bills fall, even though funding is tight."', 'Reformulez les idées suivantes en un paragraphe C1 de 45 à 75 mots en combinant nominalisation, au moins une locution prépositionnelle (faute de / sous l’effet de / en vue de) et une apposition, sans aucun « il y a » ni « le fait que » : hausse de l’énergie, rénovation des écoles pour réduire les factures, contraintes budgétaires.'),
        45,
        75,
        [
          b('Include at least two accurate nominalizations (flambée, rénovation, baisse, contrainte…)', 'Intégrer au moins deux nominalisations justes (flambée, rénovation, réduction, contrainte…)'),
          b('Use a prepositional compressor (sous l’effet de, en vue de, en dépit de…)', 'Employer une locution prépositionnelle de compression (sous l’effet de, en vue de, en dépit de…)'),
          b('Use an apposition or crisp analytical verb with no filler phrases', 'Utiliser une apposition ou un verbe analytique précis sans cheville lourde'),
        ],
        'Sous l’effet d’une flambée durable des coûts énergétiques, la municipalité engage la rénovation thermique des écoles en vue d’une baisse significative des factures. Adopté malgré de strictes contraintes budgétaires, ce plan pluriannuel illustre la priorité donnée à la sobriété et ouvre la voie à un rééquilibrage durable des dépenses locales.',
        { phrases: ['Sous l’effet de', 'en vue d’une baisse', 'Adopté malgré', 'illustre'] },
      ),
    ],
    [
      b('Drop C1 padding (le fait que, il y a, au niveau de) and pair concise noun phrases with strong analytical verbs.', 'Supprimez les chevilles (le fait que, il y a, au niveau de) et mariez groupes nominaux denses et verbes analytiques précis.'),
      b('Use fronted past participles (Adoptée en juin, la loi…) to compress relative or causal clauses effortlessly.', 'Employez le participe passé détaché en tête de phrase (Adoptée en juin, la loi…) pour condenser une relative ou une cause.'),
      b('Never chain more than two or three abstract nouns in a row: alternate nominal focus with crisp verbs.', 'N’empilez jamais trois ou quatre noms abstraits de suite : alternez densité nominale et verbes d’action ou d’analyse.'),
    ],
    [
      ['une cheville', b('wordy filler, padding', 'tournure superflue qui allonge la phrase')],
      ['susciter', b('to prompt, spark, give rise to', 'provoquer une réaction, un débat')],
      ['une pénurie', b('a shortage, scarcity', 'manque grave d’une ressource ou de personnel')],
      ['un arbitrage', b('a trade-off, policy decision', 'choix tranché entre plusieurs priorités')],
    ],
  ),
];

export default lessons;
