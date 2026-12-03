import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At the B2 level of the modernized TEF Compréhension écrite (40 questions in 60 minutes, free navigation, zero penalty), official surveys and public-health briefs test precision reading under time pressure. Drawing on 2026-style releases from Santé publique France, Statistique Canada, INSEE, and INSPQ, you will separate percentage changes from percentage points, distinguish statistical correlation from direct causation, and spot sample limits before choosing an answer.',
    'Au niveau B2 du TEF Compréhension écrite modernisé (40 questions en 60 minutes, navigation libre, aucun point négatif), les rapports publics et sondages exigent une lecture rigoureuse. À partir de synthèses inspirées de Santé publique France, Statistique Canada, l’INSEE et l’INSPQ, vous apprendrez à distinguer pourcentages et points de pourcentage, à séparer corrélation et causalité et à repérer les limites d’échantillon.',
  ),
  outcomes: [
    b('Distinguish percentage-point shifts from relative percentage growth in INSEE and Statistique Canada tables', 'Distinguer hausse en points de pourcentage et variation relative en pourcentage dans les bilans de l’INSEE ou de Statistique Canada'),
    b('Separate statistical correlation from proven causation in public-health and screen-use studies', 'Distinguer simple corrélation statistique et lien de causalité prouvé dans les études de santé publique'),
    b('Check sample bias, declarative data, and margins of error before accepting a broad conclusion', 'Repérer biais déclaratifs, taille d’échantillon et marges d’erreur avant de valider une conclusion'),
    b('Decode 2026 heatwave, immunization, housing, and hospital-wait briefs accurately under exam timers', 'Analyser avec précision bulletins canicule, avis cliniques, rapports logement et délais hospitaliers en temps limité'),
  ],
};

const DOC_INSEE_TELETRAVAIL: Doc = {
  look: 'article',
  title: b('INSEE - Enquête Emploi et télétravail 2026', 'INSEE - Enquête Emploi et télétravail 2026'),
  source: b('Synthèse statistique trimestrielle', 'Synthèse statistique trimestrielle'),
  text: 'Selon l’enquête annuelle publiée ce trimestre, la proportion de salariés pratiquant le télétravail au moins un jour par semaine s’établit désormais à 28 %, soit une hausse de 4 points de pourcentage par rapport à 2023.\n\nCette progression demeure toutefois très concentrée chez les cadres et professions intellectuelles supérieures (54 %, contre 46 % trois ans plus tôt), tandis que le taux reste quasi stable, autour de 7 %, dans les métiers de la logistique, du commerce de détail et des soins à la personne.',
};

const DOC_STATCAN_SOMMEIL: Doc = {
  look: 'page',
  title: b('Statistique Canada - Sommeil des jeunes adultes (2026)', 'Statistique Canada - Sommeil des jeunes adultes (2026)'),
  source: b('Enquête sur la santé dans les collectivités', 'Enquête sur la santé dans les collectivités'),
  text: 'Les dernières données nationales révèlent que près d’un tiers des adultes âgés de 18 à 24 ans déclarent dormir moins de sept heures par nuit en semaine, contre à peine 12 % chez les personnes de 65 ans et plus.\n\nEn revanche, l’écart entre les deux groupes s’atténue nettement la fin de semaine, où 61 % des jeunes adultes allongent leur temps de repos d’au moins quatre-vingt-dix minutes afin de compenser la dette accumulée du lundi au vendredi.',
};

const DOC_SPF_ECRANS: Doc = {
  look: 'article',
  title: b('Santé publique France - Écrans tardifs et attention', 'Santé publique France - Écrans tardifs et attention'),
  source: b('Bulletin épidémiologique hebdomadaire', 'Bulletin épidémiologique hebdomadaire'),
  text: 'Une étude menée auprès de 4 200 collégiens observe qu’une exposition aux écrans après 22 heures est fréquemment corrélée à des troubles de la concentration le lendemain en classe.\n\nLes auteurs rappellent néanmoins que ces observations transversales ne permettent pas d’établir un lien de causalité direct : la durée totale de sommeil, le niveau de bruit dans le logement et le stress scolaire interviennent conjointement dans la fatigue matinale mesurée.',
};

const DOC_INSPQ_ALIMENTATION: Doc = {
  look: 'page',
  title: b('INSPQ - Habitudes alimentaires au Québec', 'INSPQ - Habitudes alimentaires au Québec'),
  source: b('Note méthodologique 2026', 'Note méthodologique 2026'),
  text: 'À première vue, 44 % des répondants affirment consommer au moins cinq portions de fruits et légumes par jour. Les chercheurs invitent pourtant à interpréter ce chiffre avec prudence.\n\nL’enquête reposant exclusivement sur des données auto-déclarées recueillies par téléphone, un biais de désirabilité sociale tend à surestimer les comportements jugés sains. Des mesures cliniques complémentaires menées sur un sous-échantillon situent la consommation réelle plutôt autour de 29 %.',
};

const DOC_ARS_CANICULE: Doc = {
  look: 'notice',
  title: b('Santé publique - Protocole canicule urbaine 2026', 'Santé publique - Protocole canicule urbaine 2026'),
  source: b('Avis aux gestionnaires d’établissements', 'Avis aux gestionnaires d’établissements'),
  text: 'ALERTE VAGUE DE CHALEUR : PRIORITÉS OPÉRATIONNELLES\n• Au-delà de 34 °C en journée, maintenir volets et fenêtres strictement fermés côté soleil ; n’ouvrir pour ventiler qu’entre 23 h et 6 h lorsque la température extérieure passe sous celle des locaux.\n• Hydratation fractionnée toutes les heures pour les résidents de plus de 75 ans, même en l’absence de sensation de soif.\n• Les ventilateurs portatifs seuls deviennent contre-productifs au-dessus de 37 °C dans une pièce sèche, car ils accélèrent la déshydratation cutanée.',
};

const DOC_ASPC_VACCIN: Doc = {
  look: 'email',
  title: b('ASPC - Mise à jour campagne saisonnière d’automne', 'ASPC - Mise à jour campagne saisonnière d’automne'),
  source: b('Note aux cliniques communautaires', 'Note aux cliniques communautaires'),
  text: 'Objet : Précisions sur la protection vaccinale 2026\n\nChères équipes,\nLa nouvelle campagne élargit la gratuité aux personnes souffrant d’asthme chronique dès l’âge de 18 ans.\nRappel essentiel pour l’information des patients : la formule actualisée réduit de 68 % le risque d’hospitalisation, mais n’empêche pas totalement les infections bénignes. Il convient donc d’éviter toute promesse d’immunité complète lors des entretiens de dépistage et de maintenir le port du masque en salle d’attente symptomatique.',
};

const DOC_INSERM_AIR: Doc = {
  look: 'article',
  title: b('Inserm - Qualité de l’air intérieur et logements anciens', 'Inserm - Qualité de l’air intérieur et logements anciens'),
  source: b('Dossier santé environnementale', 'Dossier santé environnementale'),
  text: 'Les capteurs installés durant douze mois dans 600 appartements urbains montrent que la concentration en particules fines intérieures dépasse fréquemment les seuils recommandés lors de la cuisson au gaz sans hotte aspirante.\n\nToutes choses égales par ailleurs, le renouvellement d’air mécanique réduit ces pics de plus de moitié en vingt minutes, alors que l’usage ponctuel de bougies parfumées ou d’encens annule une large part du bénéfice obtenu.',
};

const DOC_STATCAN_LOGEMENT: Doc = {
  look: 'article',
  title: b('Statistique Canada - Taux d’effort des ménages locataires', 'Statistique Canada - Taux d’effort des ménages locataires'),
  source: b('Analyse régionale Montréal - Sherbrooke', 'Analyse régionale Montréal - Sherbrooke'),
  text: 'En 2026, le loyer moyen des nouveaux baux signés à Montréal dépasse nettement le loyer médian de l’ensemble du parc occupé. Cet écart s’explique par le poids des unités neuves haut de gamme récemment mises en location, qui tirent la moyenne vers le haut.\n\nPar ailleurs, bien que la ville de Sherbrooke affiche un loyer médian inférieur de 22 %, la part des locataires consacrant plus de 30 % de leur revenu brut au logement y progresse presque au même rythme en raison de salaires locaux plus modestes.',
};

const DOC_DARES_APPRENTISSAGE: Doc = {
  look: 'page',
  title: b('DARES - Insertion après un contrat d’apprentissage', 'DARES - Insertion après un contrat d’apprentissage'),
  source: b('Bilan annuel de l’emploi des jeunes', 'Bilan annuel de l’emploi des jeunes'),
  text: 'Si le nombre total de contrats d’apprentissage a franchi un nouveau sommet, les taux de maintien en emploi durable six mois après l’obtention du diplôme varient fortement selon la taille de l’entreprise.\n\nDans les PME de moins de cinquante salariés, près de deux apprentis sur trois conservent un poste dans la même branche, contre moins d’un sur deux dans la grande distribution, où le recours aux contrats courts reste structurellement élevé malgré les aides publiques.',
};

const C = 'tef26-ce-11';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-11-l1-survey-proportions-trends', 'tef26-ce-11-l1-proportions-et-tendances-sondages'],
    b('Survey figures, trends & percentage points', 'Chiffres de sondages, tendances et points de pourcentage'),
    b('Decode statistical releases from INSEE and Statistique Canada by tracking exact shares, age gaps, and percentage-point shifts.', 'Décrypter les bilans de l’INSEE et de Statistique Canada en distinguant proportions, écarts par âge et points de pourcentage.'),
    [
      b('Distinguish a percentage-point shift from a relative percentage increase', 'Distinguer une hausse en points de pourcentage d’une augmentation relative en pourcentage'),
      b('Translate French survey quantifiers (près d’un tiers, à peine 12 %, quasi stable) into exact bounds', 'Traduire avec exactitude les marqueurs chiffrés (près d’un tiers, à peine 12 %, quasi stable)'),
      b('Track subgroup contrasts hidden behind a global average', 'Repérer les contrastes entre catégories masqués par une moyenne générale'),
    ],
    12,
    [
      exam(
        b('Institutional surveys in TEF B2 (40 questions, 60 min)', 'Sondages officiels au TEF B2 (40 questions, 60 min)'),
        b(
          'In the modernized **TEF Compréhension écrite** (40 items in 60 minutes, free navigation, zero negative marking), B2 reading items frequently reproduce institutional digests from **INSEE**, **Statistique Canada**, or **Santé publique France**. Traps rarely invent completely false numbers: instead, they twist **which subgroup** a number applies to, or confuse **+4 percentage points** (`24 % -> 28 %`) with **+4 % relative growth**.',
          'Dans le **TEF Compréhension écrite** modernisé (40 questions en 60 minutes, navigation libre, sans point négatif), les textes B2 reprennent souvent des synthèses de l’**INSEE**, de **Statistique Canada** ou de **Santé publique France**. Les pièges modifient rarement le chiffre brut : ils déplacent la **catégorie concernée** ou confondent **+4 points de pourcentage** (`24 % -> 28 %`) et **+4 % d’augmentation relative**.',
        ),
      ),
      card(
        b('Reading French statistical markers accurately', 'Lire avec justesse les indicateurs statistiques'),
        b(
          'Check both the **reference population** and the **comparison unit** before eliminating options:',
          'Vérifiez toujours la **population de référence** et l’**unité de comparaison** :',
        ),
        {
          table: {
            head: [b('French expression', 'Expression'), b('Exact meaning', 'Sens exact'), b('Common TEF trap', 'Piège fréquent')],
            rows: [
              ['+4 points de pourcentage', b('24 % to 28 % (additive difference)', 'De 24 % à 28 % (écart absolu)'), b('Read as "4 % of total workers"', 'Lu comme « 4 % au total »')],
              ['près d’un tiers', b('just under 33 % (e.g. 30-32 %)', 'un peu moins de 33 %'), b('Turned into "la majorité"', 'Transformé en « la majorité »')],
              ['à peine 12 %', b('barely 12 % (low minority)', 'seulement 12 % (faible part)'), b('Paired with the wrong age group', 'Attribué au mauvais groupe d’âge')],
              ['demeurer quasi stable', b('virtually unchanged', 'rester presque immobile'), b('Read as a sharp drop', 'Interprété comme une baisse')],
            ],
          },
        },
      ),
      flash(
        b('Core survey & trend vocabulary', 'Vocabulaire des sondages et tendances'),
        [
          ['un point de pourcentage', b('one percentage point (additive gap between two rates)', 'écart arithmétique entre deux taux exprimés en %')],
          ['près d’un tiers', b('nearly one third (around 30 to 32 %)', 'un peu moins du tiers d’un ensemble')],
          ['à peine un sur cinq', b('barely one in five (under 20 %)', 'tout juste ou légèrement moins de 20 %')],
          ['s’établir à', b('to stand at / settle at a level', 'atteindre un niveau mesuré à une date donnée')],
          ['s’atténuer nettement', b('to narrow / ease markedly', 'diminuer sensiblement entre deux groupes')],
          ['un écart significatif', b('a meaningful statistical gap', 'différence nette qui ne relève pas du hasard')],
        ],
      ),
      doc(
        DOC_INSEE_TELETRAVAIL,
        b('What does the 2026 INSEE digest show about remote work across occupational groups?', 'Que montre la synthèse INSEE 2026 au sujet du télétravail selon les professions ?'),
        [
          b('It rose overall by 4 percentage points since 2023, driven mainly by executives while logistics and retail stayed around 7 %.', 'Il a progressé de 4 points depuis 2023, porté surtout par les cadres tandis que logistique et commerce stagnent autour de 7 %.'),
          b('It increased sharply across every sector, including retail and personal care.', 'Il a fortement progressé dans tous les secteurs, y compris le commerce de détail et les soins.'),
          b('54 % of all workers in France now work remotely every day of the week.', '54 % de l’ensemble des salariés travaillent à distance cinq jours par semaine.'),
          b('Remote work among executives dropped from 54 % to 46 % over three years.', 'La pratique du télétravail chez les cadres a reculé de 54 % à 46 % en trois ans.'),
        ],
        {
          explain: b('Global share is 28 % (+4 percentage points vs 2023), concentrated among executives (54 % vs 46 % three years ago), whereas logistics/retail/care stayed near 7 %. Notice "au moins un jour par semaine" excludes 5 days/week for all.', 'Le taux global atteint 28 % (+4 points), surtout grâce aux cadres (54 % contre 46 %), alors que logistique, commerce et soins restent autour de 7 %.'),
        },
      ),
      doc(
        DOC_STATCAN_SOMMEIL,
        b('How does weekend sleep modify the gap between young adults and seniors in the Statistique Canada survey?', 'Comment la fin de semaine modifie-t-elle l’écart entre jeunes adultes et aînés selon Statistique Canada ?'),
        [
          b('The weekday gap narrows sharply because 61 % of 18-to-24-year-olds sleep at least 90 minutes longer on weekends.', 'L’écart constaté en semaine diminue fortement, car 61 % des 18-24 ans prolongent leur sommeil d’au moins 90 minutes le week-end.'),
          b('Seniors aged 65 and over sleep less on weekends to match young adults.', 'Les personnes de 65 ans et plus dorment moins la fin de semaine pour rattraper les jeunes.'),
          b('More than half of adults aged 65 and over sleep under seven hours on weekdays.', 'Plus de la moitié des 65 ans et plus dorment moins de sept heures en semaine.'),
          b('Young adults cut their sleep on weekends by 90 minutes compared to Monday through Friday.', 'Les jeunes adultes réduisent leur sommeil de 90 minutes le samedi et le dimanche.'),
        ],
        {
          explain: b('"L’écart entre les deux groupes s’atténue nettement la fin de semaine" because 61 % of young adults extend rest by >= 90 min to offset weekday sleep debt.', 'L’écart s’atténue la fin de semaine parce que 61 % des 18-24 ans allongent leur repos d’au moins 90 minutes pour compenser leur dette de semaine.'),
        },
      ),
      mc(
        P.choose,
        [
          b('From 20 % to 25 % of respondents.', 'De 20 % à 25 % des répondants.'),
          b('From 20 % to 21 % of respondents.', 'De 20 % à 21 % des répondants.'),
          b('From 25 % to 30 % of respondents (a 20 % drop).', 'De 25 % à 30 % des répondants (une baisse de 20 %).'),
          b('Exactly 5 % of the entire national population.', 'Exactement 5 % de toute la population nationale.'),
        ],
        {
          fr: 'Dans un rapport statistique, le taux passe de 20 % à 25 % : comment décrit-on exactement cette variation ?',
          explain: b('Moving from 20 % to 25 % is an additive gain of 5 percentage points (though a 25 % relative jump). Only 20 % -> 25 % matches +5 points!', 'Passer de 20 % à 25 % correspond à une hausse de 5 points de pourcentage (tandis que de 20 % à 21 % représenterait une augmentation relative de 5 %).'),
        },
      ),
      sort(
        b('Sort each phrase into Upward / high trend or Stability / limited share.', 'Classez chaque expression : Progression / part élevée ou Stabilité / faible part.'),
        [b('Upward / high trend', 'Progression / part élevée'), b('Stability / limited share', 'Stabilité / faible part')],
        [
          ['Une progression soutenue de 6 points', 0],
          ['Demeurer quasi stable autour de 7 %', 1],
          ['Franchir le seuil des deux tiers', 0],
          ['À peine plus d’un répondant sur dix', 1],
          ['En nette hausse chez les cadres', 0],
          ['Un repli modéré de l’indicateur', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['près d’un tiers', b('just under 33 %', 'un peu moins de 33 %')],
          ['en hausse de 4 points', b('up by 4 percentage points', 'en progression de 4 points de pourcentage')],
          ['quasi stable', b('virtually flat / unchanged', 'presque sans variation')],
          ['à peine 12 %', b('barely 12 %', 'seulement 12 % environ')],
          ['s’atténuer nettement', b('to narrow significantly', 'se réduire de façon marquée')],
        ],
      ),
      gap(
        P.completeText,
        'La part des actifs en formation ___ à 31 %, soit un gain de trois ___ par rapport à 2023. Chez les seniors, l’écart tend toutefois à ___ durant l’été.',
        [['s’établit'], ['points'], ['s’atténuer']],
        {
          choices: [
            ['s’établit', 'compense', 'déclare'],
            ['points', 'tiers', 'écarts'],
            ['s’atténuer', 'progresser', 'franchir'],
          ],
          explain: b('S’établit à 31 % (stands at), trois points (3 percentage points), tend à s’atténuer (tends to narrow).', 'S’établit à un niveau, gain de trois points, l’écart tend à s’atténuer.'),
        },
      ),
      ord(
        P.order,
        'Cet écart statistique demeure stable chez les jeunes actifs.',
        {
          tr: b('This statistical gap remains stable among young workers.', 'Cet écart statistique demeure stable chez les jeunes actifs.'),
          extra: ['jamais'],
          explain: b('Subject (Cet écart statistique) + linking verb (demeure) + adjective (stable) + prepositional phrase (chez les jeunes actifs).', 'Sujet + verbe d’état (demeure) + attribut (stable) + complément.'),
        },
      ),
      conj(
        'révéler',
        b('Present tense (presenting survey findings)', 'Présent (présenter les résultats d’une enquête)'),
        [
          ['je', 'révèle'],
          ['tu', 'révèles'],
          ['il / elle', 'révèle'],
          ['nous', 'révélons'],
          ['vous', 'révélez'],
          ['ils / elles', 'révèlent'],
        ],
        {
          given: [0, 3],
          explain: b('Stem-changing é -> è when ending is mute: l’enquête révèle, les données révèlent, nous révélons.', 'Alternance é -> è devant terminaison muette : il révèle, ils révèlent, mais nous révélons.'),
        },
      ),
    ],
    [
      b('Always check whether a figure is expressed in "% relative change" or in "points de pourcentage".', 'Vérifiez si l’évolution est exprimée en pourcentage relatif ou en points de pourcentage.'),
      b('Never generalize a subgroup statistic (e.g. executives at 54 %) to the entire workforce (28 %).', 'N’étendez jamais le taux d’un sous-groupe (les cadres à 54 %) à l’ensemble de la population (28 %).'),
      b('Track French quantifier bounds: "à peine" = barely / at most; "près de" = just under; "au moins" = floor.', 'Repérez les bornes : « à peine » (tout juste), « près de » (un peu moins), « au moins » (minimum).'),
      b('Watch temporal contrasts ("en semaine" vs "la fin de semaine") that reverse or soften a gap.', 'Surveillez les contrastes temporels (« en semaine » contre « la fin de semaine ») qui réduisent un écart.'),
    ],
    [
      ['un point de pourcentage', b('percentage point', 'écart absolu entre deux pourcentages')],
      ['s’établir à', b('to stand at (a figure)', 'atteindre tel chiffre ou pourcentage')],
      ['près d’un tiers', b('nearly one third', 'légèrement moins de 33 %')],
      ['quasi stable', b('virtually unchanged', 'presque immobile dans le temps')],
      ['s’atténuer', b('to narrow / diminish', 'devenir moins fort ou moins marqué')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-11-l2-correlation-vs-causation', 'tef26-ce-11-l2-correlation-et-causalite'],
    b('Correlation vs causation & methodological caveats', 'Corrélation, causalité et réserves méthodologiques'),
    b('Avoid over-interpreting public-health surveys by spotting observational limits, confounding factors, and self-reporting bias.', 'Éviter les conclusions abusives dans les rapports de santé en repérant facteurs confondants et biais déclaratifs.'),
    [
      b('Separate correlation verbs (être corrélé à, aller de pair avec) from causal verbs (provoquer, entraîner)', 'Séparer les verbes de corrélation (être corrélé à) des verbes de causalité directe (provoquer, entraîner)'),
      b('Identify confounding variables ("interviennent conjointement", "toutes choses égales par ailleurs")', 'Repérer les facteurs confondants dans une analyse épidémiologique'),
      b('Detect self-reporting and social-desirability bias in telephone or questionnaire surveys', 'Identifier les biais déclaratifs et de désirabilité sociale dans un sondage'),
    ],
    12,
    [
      trap(
        b('The Correlation-to-Causation Jump', 'Le piège corrélation = causalité'),
        b(
          'In TEF B2 reading, an article often states that factor X and outcome Y **occur together** (`est fréquemment corrélée à`, `coïncide avec`, `s’accompagne de`). Immediately, one distractor claims **X directly causes Y** (`provoque directement`, `est l’unique cause de`). If the authors explicitly mention confounding variables or transversal design, reject any single-cause option!',
          'Au TEF B2, un texte indique souvent qu’un facteur X et un effet Y **apparaissent ensemble** (`est corrélée à`, `va de pair avec`). Un distracteur affirme aussitôt que **X provoque directement Y** (`est la cause directe`). Dès que les chercheurs citent d’autres facteurs ou une étude transversale, éliminez l’option causale simpliste !',
        ),
      ),
      tip(
        b('How researchers signal survey limits', 'Comment les chercheurs signalent les limites d’une enquête'),
        b(
          '• **Données auto-déclarées** (self-reported): people may exaggerate healthy habits (`biais de désirabilité sociale`).\n• **Sous-échantillon clinique** (clinical subsample): objective checks often correct telephone polls.\n• **Toutes choses égales par ailleurs** (all else being equal): statistical control isolating one variable while holding age/income constant.',
          '• **Données auto-déclarées** : les répondants peuvent enjoliver leurs habitudes (`biais de désirabilité sociale`).\n• **Sous-échantillon clinique** : des mesures objectives corrigent souvent les réponses par téléphone.\n• **Toutes choses égales par ailleurs** : contrôle statistique isolant un facteur à âge ou revenu comparable.',
        ),
      ),
      flash(
        b('Causation & methodology terms', 'Vocabulaire méthodologique et causalité'),
        [
          ['être corrélé à', b('to be statistically associated with (not necessarily cause)', 'évoluer conjointement sans prouver de lien causal')],
          ['un lien de causalité', b('a direct cause-and-effect link', 'relation où A produit directement B')],
          ['des données auto-déclarées', b('self-reported survey answers', 'informations fournies par les répondants eux-mêmes')],
          ['un biais de désirabilité', b('tendency to report socially approved behavior', 'tendance à embellir ses réponses devant un enquêteur')],
          ['toutes choses égales par ailleurs', b('all other factors held constant', 'à caractéristiques comparables (âge, revenu, etc.)')],
          ['une étude transversale', b('a cross-sectional snapshot study', 'observation réalisée à un instant donné sans suivi long')],
        ],
      ),
      doc(
        DOC_SPF_ECRANS,
        b('Why do the Santé publique France authors warn against blaming late screens alone for classroom fatigue?', 'Pourquoi les auteurs de Santé publique France refusent-ils d’attribuer la fatigue en classe aux seuls écrans tardifs ?'),
        [
          b('Because cross-sectional data only show a correlation, while sleep length, home noise, and academic stress also contribute.', 'Parce que l’étude transversale montre une simple corrélation et que durée de sommeil, bruit et stress interviennent aussi.'),
          b('Because the 4 200 students showed zero concentration issues in class.', 'Parce que les 4 200 collégiens n’avaient aucun trouble de l’attention.'),
          b('Because screen use after 10 p.m. actually improves morning concentration.', 'Parce que l’usage des écrans après 22 h améliore la concentration.'),
          b('Because noise and stress are proven to result solely from phone notifications.', 'Parce que bruit et stress découlent uniquement des notifications.'),
        ],
        {
          explain: b('The text states screens are "corrélée à" concentration trouble, NOT causal, since sleep duration, noise, and school stress act jointly ("interviennent conjointement").', 'L’étude observe une corrélation transversale et souligne le rôle conjoint du sommeil, du bruit et du stress scolaire.'),
        },
      ),
      doc(
        DOC_INSPQ_ALIMENTATION,
        b('Why does the INSPQ regard the 44 % fruit-and-vegetable figure as likely inflated?', 'Pourquoi l’INSPQ juge-t-il que le taux de 44 % est probablement surestimé ?'),
        [
          b('Telephone self-reporting encourages socially desirable answers, whereas clinical checks point closer to 29 %.', 'Les réponses auto-déclarées par téléphone favorisent la désirabilité sociale, alors que des mesures cliniques donnent environ 29 %.'),
          b('Because 44 % of Quebec residents refused to answer the phone survey.', 'Parce que 44 % des Québécois ont refusé de répondre au sondage téléphonique.'),
          b('Because clinical exams only tested people who dislike vegetables.', 'Parce que les tests cliniques n’ont porté que sur des personnes n’aimant pas les légumes.'),
          b('Because nutritionists revised the daily recommendation downward to two portions.', 'Parce que les nutritionnistes ont abaissé la norme à deux portions par jour.'),
        ],
        {
          explain: b('Telephone self-reported data ("données auto-déclarées") create social-desirability overreporting; objective clinical measurements put real intake around 29 %.', 'Les données auto-déclarées induisent un biais de désirabilité sociale ; les mesures cliniques situent le taux réel autour de 29 %.'),
        },
      ),
      mc(
        P.best,
        [
          b('Neighborhoods with older housing show higher indoor humidity, though heating habits may also explain the link.', 'Les quartiers anciens présentent une humidité plus élevée, bien que le mode de chauffage puisse aussi expliquer ce lien.'),
          b('Older buildings inevitably make every resident catch winter allergies.', 'Les immeubles anciens provoquent systématiquement des allergies chez tous les habitants.'),
          b('Turning off heating guarantees zero humidity problems in modern apartments.', 'Couper le chauffage garantit l’absence totale d’humidité dans les logements récents.'),
          b('Humidity levels prove that building age is the sole determinant of respiratory health.', 'Le taux d’humidité prouve que l’âge du bâti détermine à lui seul la santé respiratoire.'),
        ],
        {
          fr: 'Un rapport observe une corrélation entre ancienneté du bâti et humidité sans isoler les habitudes de chauffage. Quelle conclusion est rigoureuse ?',
          explain: b('Only Option 1 respects correlation limits and avoids claiming direct or sole causation.', 'Seule la première option respecte la prudence méthodologique sans transformer une corrélation en cause unique.'),
        },
      ),
      gap(
        P.completeText,
        'Cette enquête repose sur des données ___ ; la corrélation observée ne prouve aucun ___ direct et doit être analysée toutes choses ___ par ailleurs.',
        [['auto-déclarées'], ['lien'], ['égales']],
        {
          choices: [
            ['auto-déclarées', 'cliniques', 'directes'],
            ['lien', 'biais', 'échantillon'],
            ['égales', 'simples', 'transversales'],
          ],
          explain: b('Données auto-déclarées (self-reported data), aucun lien direct (no direct causal link), toutes choses égales par ailleurs (ceteris paribus).', 'Données auto-déclarées, lien direct, toutes choses égales par ailleurs.'),
        },
      ),
      sort(
        b('Sort each marker into Correlation / Caution or Direct Causation claim.', 'Classez : Corrélation / Prudence ou Affirmation de causalité directe.'),
        [b('Correlation / Caution', 'Corrélation / Prudence'), b('Direct Causation claim', 'Causalité directe')],
        [
          ['Est fréquemment associé à', 0],
          ['Provoque inévitablement', 1],
          ['Ne permet pas de conclure à un effet unique', 0],
          ['Explique à lui seul la hausse constatée', 1],
          ['Va de pair avec un écart de revenu', 0],
          ['Déclenche mécaniquement cette pathologie', 1],
        ],
      ),
      ord(
        P.order,
        'Une simple corrélation ne démontre pas un lien de causalité.',
        {
          tr: b('A mere correlation does not demonstrate a causal link.', 'Une simple corrélation ne démontre pas un lien de causalité.'),
          extra: ['toujours'],
          explain: b('Subject (Une simple corrélation) + negation (ne démontre pas) + direct object (un lien de causalité).', 'Sujet + négation verbale + groupe nominal objet.'),
        },
      ),
      pairs(
        P.match,
        [
          ['être corrélé à', b('to vary alongside / be associated with', 'être statistiquement associé à')],
          ['intervenir conjointement', b('to act together as combined factors', 'agir ensemble dans un phénomène')],
          ['un biais déclaratif', b('distortion from self-reported answers', 'écart lié aux réponses volontaires des sondés')],
          ['interpréter avec prudence', b('to interpret cautiously', 'analyser en tenant compte des réserves')],
          ['un sous-échantillon', b('a smaller subset checked in detail', 'groupe restreint extrait de l’échantillon total')],
        ],
      ),
      dict(
        'Ces observations ne permettent pas d’établir un lien de causalité direct.',
        {
          voice: 'f',
          hint: b('Watch the apostrophe in "d’établir" and the singular adjective "direct".', 'Attention à l’élision « d’établir » et au masculin « direct ».'),
        },
      ),
    ],
    [
      b('Never turn "est corrélé à" or "va de pair avec" into "provoque" on TEF reading choices.', 'Ne transformez jamais « est corrélé à » ou « va de pair avec » en « provoque » dans vos réponses.'),
      b('Check how data were collected: self-reported phone surveys overstate virtuous habits compared with clinical checks.', 'Vérifiez la méthode de collecte : le déclaratif par téléphone surestime les habitudes saines face aux mesures cliniques.'),
      b('Watch "toutes choses égales par ailleurs": it signals statistical adjustment for age, income, or region.', 'Repérez « toutes choses égales par ailleurs » : l’étude neutralise âge, revenu ou région.'),
      b('Multiple factors ("interviennent conjointement") automatically rule out single-cause distractors.', 'La mention de facteurs conjoints invalide tout distracteur affirmant une cause unique.'),
    ],
    [
      ['un lien de causalité', b('a cause-and-effect relationship', 'rapport direct de cause à conséquence')],
      ['des données auto-déclarées', b('self-reported data', 'informations déclarées par les participants')],
      ['un biais de désirabilité', b('social desirability bias', 'tendance à donner l’image la plus favorable')],
      ['toutes choses égales par ailleurs', b('other things being equal', 'à profils socioéconomiques comparables')],
      ['transversal', b('cross-sectional (one-time snapshot)', 'mené à un moment précis sans suivi longitudinal')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-11-l3-public-health-bulletins-timed', 'tef26-ce-11-l3-bulletins-sante-publique-chrono'],
    b('Public health alerts & preventive reports under time', 'Bulletins de santé publique et prévention en temps limité'),
    b('Navigate clinical notices, heatwave operational alerts, and indoor air quality reports within 45-55 seconds per item.', 'Lire efficacement avis cliniques, protocoles canicule et bilans environnementaux en 45 à 55 secondes par question.'),
    [
      b('Catch operational thresholds (temperatures, age limits, durations) in health alerts', 'Repérer seuils techniques (températures, âges, durées) dans un bulletin sanitaire'),
      b('Distinguish risk reduction (réduit de 68 %) from total elimination (n’empêche pas totalement)', 'Distinguer réduction du risque (réduit de 68 %) et protection absolue'),
      b('Evaluate health advisories through an interactive analyst dialogue and rapid recall', 'Discuter l’interprétation exacte d’un avis clinique dans un dialogue professionnel'),
    ],
    13,
    [
      exam(
        b('Timed public-health reading strategy (45-55s)', 'Stratégie chronométrée sur les bulletins sanitaires (45-55 s)'),
        b(
          'Health bulletins pack **conditional safety rules** into compact bullet points (`au-delà de 34 °C`, `entre 23 h et 6 h`, `même en l’absence de`, `ne pas promettre d’immunité complète`). Scan the **numeric thresholds** and **exceptions** (`mais`, `en l’absence de`, `alors que`) before selecting your answer.',
          'Les avis sanitaires concentrent des **consignes conditionnelles** dans des listes courtes (`au-delà de 34 °C`, `entre 23 h et 6 h`, `même en l’absence de`, `n’empêche pas totalement`). Repérez d’abord **seuils chiffrés** et **exceptions** (`mais`, `alors que`) avant de répondre.',
        ),
      ),
      doc(
        DOC_ARS_CANICULE,
        b('According to the urban heatwave protocol, when is using a portable fan alone discouraged?', 'Selon le protocole canicule, dans quelle situation l’usage seul d’un ventilateur portatif est-il déconseillé ?'),
        [
          b('Above 37 °C in a dry room, because it speeds up skin dehydration.', 'Au-dessus de 37 °C dans une pièce sèche, car il accélère la déshydratation cutanée.'),
          b('Whenever night ventilation runs between 11 p.m. and 6 a.m.', 'Dès que la ventilation nocturne fonctionne entre 23 h et 6 h.'),
          b('As soon as outdoor temperatures drop below 34 °C on the shaded side.', 'Dès que la température extérieure passe sous 34 °C côté ombre.'),
          b('For seniors aged 75 and over only when they feel thirsty.', 'Uniquement pour les plus de 75 ans qui ressentent la soif.'),
        ],
        {
          timer: 45,
          explain: b('Bullet 3 states portable fans alone become counterproductive above 37 °C in a dry room because they accelerate skin dehydration ("déshydratation cutanée").', 'Le troisième point précise que les ventilateurs seuls deviennent contre-productifs au-dessus de 37 °C en pièce sèche.'),
        },
      ),
      doc(
        DOC_ASPC_VACCIN,
        b('What caution must community clinics give patients under the 2026 seasonal update?', 'Quelle mise en garde les cliniques doivent-elles formuler auprès des patients lors de cette campagne ?'),
        [
          b('The vaccine cuts hospitalization risk by 68 % yet does not prevent all mild cases, so clinics must avoid promising full immunity.', 'Le vaccin réduit de 68 % le risque d’hospitalisation mais n’évite pas toutes les formes bénignes ; aucune immunité totale ne doit être promise.'),
          b('Only patients over 65 with asthma are eligible for free vaccination this autumn.', 'Seuls les patients de plus de 65 ans asthmatiques bénéficient de la gratuité.'),
          b('Waiting-room masks are no longer needed once the vaccine is administered.', 'Le masque en salle d’attente est supprimé dès le lancement de la campagne.'),
          b('Mild infections are prevented 100 % of the time, whereas hospitalization risk remains unchanged.', 'Les formes bénignes sont évitées à 100 %, sans effet sur les hospitalisations.'),
        ],
        {
          timer: 50,
          explain: b('"Réduit de 68 % le risque d’hospitalisation, mais n’empêche pas totalement les infections bénignes" -> avoid promising total immunity.', 'La note insiste sur la réduction de 68 % des hospitalisations sans immunité totale contre les formes bénignes.'),
        },
      ),
      doc(
        DOC_INSERM_AIR,
        b('In the Inserm study, what undermines the air-quality benefit of mechanical ventilation?', 'Dans l’étude de l’Inserm, qu’est-ce qui annule une grande part du gain apporté par la ventilation mécanique ?'),
        [
          b('Occasional burning of scented candles or incense inside the apartment.', 'L’usage ponctuel de bougies parfumées ou d’encens dans le logement.'),
          b('Running mechanical ventilation for twenty minutes after gas cooking.', 'Le fonctionnement de la ventilation mécanique pendant vingt minutes après cuisson.'),
          b('Installing indoor particulate sensors for twelve consecutive months.', 'La pose de capteurs de particules pendant douze mois consécutifs.'),
          b('Switching from gas cooking to induction without using a range hood.', 'Le passage à la cuisson sans gaz ni bougies parfumées.'),
        ],
        {
          timer: 55,
          explain: b('Mechanical ventilation cuts peaks by over half in 20 minutes, "alors que l’usage ponctuel de bougies parfumées ou d’encens annule une large part du bénéfice".', 'L’usage ponctuel de bougies parfumées ou d’encens annule une grande partie de l’amélioration obtenue par la ventilation.'),
        },
      ),
      dlg(
        b('Briefing review at the regional health agency', 'Débriefing à l’agence régionale de santé'),
        b('You and your colleague Nadia verify two takeaways before publishing a community health newsletter.', 'Vous vérifiez avec votre collègue Nadia deux conclusions avant de diffuser un bulletin municipal.'),
        [['Nadia', 'f2'], ['Analyste', 'm']],
        [
          [0, 'Pour le volet vaccination, on peut écrire que les personnes asthmatiques adultes sont désormais couvertes gratuitement ?', 'For the vaccine section, can we write that adults with asthma are now covered free of charge?'],
          [1, {
            options: [
              'Oui, dès 18 ans en cas d’asthme chronique, mais précisons bien que cela n’offre pas une immunité totale.',
              'Oui, et ajoutons que la formule protège à 100 % contre toute infection bénigne.',
              'Non, la campagne exclut complètement les moins de 65 ans.',
            ],
            explain: b('Free coverage expands to chronic asthma starting at age 18, while mild infections remain possible.', 'La gratuité s’étend dès 18 ans pour l’asthme chronique, sans garantir une immunité complète.'),
          }],
          [0, 'Parfait. Et pour la canicule au-dessus de 37 degrés, on laisse les fenêtres ouvertes toute l’après-midi ?', 'Great. And during heatwaves above 37 °C, should we keep windows open all afternoon?'],
          [1, {
            options: [
              'Surtout pas : on ferme côté soleil le jour et on ventile seulement la nuit quand l’air dehors devient plus frais.',
              'Oui, avec un ventilateur portatif seul dans une pièce sèche, c’est idéal.',
              'On attend uniquement que les résidents demandent à boire pour les hydrater.',
            ],
            explain: b('Keep shutters/windows closed on the sunny side during the day; ventilate between 11 p.m. and 6 a.m. only when outdoor air is cooler.', 'Fermeture côté soleil le jour, aération nocturne entre 23 h et 6 h sous la température intérieure, hydratation régulière sans attendre la soif.'),
          }],
        ],
      ),
      dict(
        'Le renouvellement d’air mécanique réduit de moitié les pics de particules fines.',
        {
          voice: 'm2',
          hint: b('Watch "d’air" (masculine noun), "réduit", and plural "particules fines".', 'Attention à « d’air », « réduit » et au pluriel « particules fines ».'),
        },
      ),
      gap(
        P.completeText,
        'En cas de forte chaleur, l’hydratation doit rester régulière même en ___ de soif. De même, une baisse des formes graves ___ d’hospitalisation ne ___ pas une protection absolue.',
        [['l’absence'], ['nécessitant'], ['garantit']],
        {
          choices: [
            ['l’absence', 'l’attente', 'l’échéance'],
            ['nécessitant', 'souffrant', 'annulant'],
            ['garantit', 'dépasse', 'fractionne'],
          ],
          explain: b('En l’absence de soif (without feeling thirsty), nécessitant (requiring), ne garantit pas (does not guarantee).', 'Même en l’absence de soif, formes nécessitant une hospitalisation, ne garantit pas.'),
        },
      ),
      sort(
        b('Sort each statement into Supported by the bulletins or Contradicts the bulletins.', 'Classez : Conforme aux bulletins ou Contredit les bulletins.'),
        [b('Supported by the bulletins', 'Conforme aux bulletins'), b('Contradicts the bulletins', 'Contredit les bulletins')],
        [
          ['Ventiler uniquement entre 23 h et 6 h si l’air extérieur est plus frais', 0],
          ['Ouvrir les fenêtres côté soleil dès que la chaleur dépasse 34 °C', 1],
          ['Réduire de 68 % le risque d’hospitalisation sans éviter tout cas bénin', 0],
          ['Utiliser un ventilateur seul en pièce sèche à 38 °C pour mieux refroidir', 1],
          ['Éviter l’encens après aération pour préserver l’air intérieur', 0],
          ['Promettre une immunité totale aux patients asthmatiques dès 18 ans', 1],
        ],
      ),
      ord(
        P.order,
        'Ce dispositif réduit nettement le risque sans toutefois garantir une immunité totale.',
        {
          tr: b('This measure cuts the risk markedly without however guaranteeing full immunity.', 'Ce dispositif réduit nettement le risque sans toutefois garantir une immunité totale.'),
          extra: ['jamais'],
          explain: b('Ce dispositif réduit nettement le risque + sans toutefois garantir + une immunité totale.', 'Structure concessive clé des rapports médicaux : « réduit... sans toutefois garantir... ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['en l’absence de', b('even without / in the absence of', 'même sans apparition de')],
          ['contre-productif', b('producing the opposite / harmful effect', 'qui nuit à l’objectif recherché')],
          ['une infection bénigne', b('a mild, non-severe infection', 'atteinte légère sans gravité clinique')],
          ['fractionné', b('spaced out in small doses', 'réparti en petites prises régulières')],
          ['une hotte aspirante', b('kitchen extractor hood', 'appareil évacuant fumées et particules de cuisson')],
        ],
      ),
      say(
        'Ce vaccin diminue fortement les hospitalisations sans empêcher totalement les infections bénignes.',
        b('This vaccine strongly lowers hospitalizations without completely preventing mild infections.', 'Ce vaccin diminue fortement les hospitalisations sans empêcher totalement les infections bénignes.'),
        { tip: b('Link "sans empêcher" cleanly across the nasal vowel and keep clear contrast stress on "fortement" vs "totalement".', 'Marquez nettement l’opposition entre « fortement » et « totalement ».') },
      ),
    ],
    [
      b('Verify conditional thresholds in safety notices: cooling rules reverse above 37 °C or when outdoor air exceeds indoor air.', 'Contrôlez les seuils conditionnels : certaines consignes s’inversent au-dessus de 37 °C ou selon l’air extérieur.'),
      b('Distinguish risk reduction ("réduit de 68 % les hospitalisations") from total immunity ("n’empêche pas totalement").', 'Distinguez baisse du risque grave et immunité absolue.'),
      b('Spot hidden neutralizing factors ("annule une large part du bénéfice") introduced by "alors que".', 'Repérez les facteurs qui neutralisent un progrès après « alors que ».'),
      b('Watch negative conditions like "même en l’absence de soif" which make an action mandatory proactively.', 'Attention aux conditions « même en l’absence de… » qui rendent un geste systématique.'),
    ],
    [
      ['contre-productif', b('counterproductive / worsening the problem', 'qui produit l’effet inverse de celui souhaité')],
      ['une infection bénigne', b('mild infection', 'forme légère sans complication grave')],
      ['fractionner', b('to space out into small intervals', 'diviser en prises régulières')],
      ['en l’absence de', b('even without', 'même quand le symptôme n’apparaît pas')],
      ['annuler un bénéfice', b('to offset / wipe out a gain', 'neutraliser l’effet positif obtenu')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-11-l4-socioeconomic-indicators-data', 'tef26-ce-11-l4-indicateurs-socioeconomiques'],
    b('Socioeconomic indicators, housing & labor briefs', 'Indicateurs socioéconomiques, logement et emploi'),
    b('Interpret mean vs median gaps, income-burden ratios, and sectoral disparities in Canadian and French economic digests.', 'Analyser écarts moyenne/médiane, taux d’effort et disparités sectorielles dans les rapports canadiens et français.'),
    [
      b('Explain why a mean (moyenne) diverges from a median (médiane) in housing or wage reports', 'Comprendre pourquoi la moyenne s’écarte de la médiane dans les données de loyers ou de salaires'),
      b('Compare absolute prices against income-burden ratios (taux d’effort) across cities', 'Comparer un prix brut à un taux d’effort rapporté aux revenus locaux'),
      b('Spot sectoral retention contrasts hidden behind record hiring totals', 'Repérer les écarts de maintien en emploi masqués par des records d’embauche'),
    ],
    13,
    [
      tip(
        b('Mean vs Median & Absolute Level vs Ratio', 'Moyenne contre médiane et niveau brut contre taux d’effort'),
        b(
          'Economic reports love two distinctions tested directly in TEF B2:\n1. **Moyenne vs Médiane**: A few luxury apartments or executive salaries pull the **moyenne** upward, while **médiane** marks the true 50 % midpoint.\n2. **Loyer brut vs Taux d’effort**: City B can have **lower nominal rent** (`-22 %`) yet nearly the **same financial strain** if local wages are lower!',
          'Les rapports économiques reposent sur deux nuances très testées au TEF B2 :\n1. **Moyenne et médiane** : quelques logements très chers tirent la **moyenne** vers le haut, alors que la **médiane** coupe exactement l’ensemble en deux.\n2. **Loyer brut et taux d’effort** : une ville moins chère peut imposer un **effort budgétaire presque identique** si les salaires locaux y sont plus faibles !',
        ),
      ),
      doc(
        DOC_STATCAN_LOGEMENT,
        b('Why does Sherbrooke show nearly the same growth in rent burden (>30 % of income) despite a 22 % lower median rent than Montreal?', 'Pourquoi la part des locataires dépassant 30 % d’effort progresse-t-elle presque autant à Sherbrooke malgré un loyer médian inférieur de 22 % ?'),
        [
          b('Because local wages in Sherbrooke are more modest, keeping the rent-to-income burden high.', 'Parce que les salaires locaux y sont plus modestes, ce qui maintient un poids élevé du loyer sur le revenu.'),
          b('Because Sherbrooke builds more luxury towers than Montreal.', 'Parce que Sherbrooke construit davantage de tours de luxe que Montréal.'),
          b('Because Montreal landlords lowered all existing rents by 22 % in 2026.', 'Parce que les propriétaires montréalais ont baissé tous les baux en cours de 22 %.'),
          b('Because median rent always exceeds mean rent when luxury units enter the market.', 'Parce que le loyer médian dépasse toujours la moyenne dès qu’on construit du neuf.'),
        ],
        {
          timer: 50,
          explain: b('"En raison de salaires locaux plus modestes" explains why a 22 % lower median rent still leaves over-30 % housing burden climbing at nearly the same pace.', 'Des salaires locaux plus modestes expliquent que le taux d’effort progresse presque au même rythme malgré des loyers plus bas.'),
        },
      ),
      doc(
        DOC_DARES_APPRENTISSAGE,
        b('What nuanced picture emerges from the 2026 DARES apprenticeship report?', 'Quel constat nuancé ressort du bilan annuel de la DARES sur l’apprentissage ?'),
        [
          b('Record total apprenticeship contracts mask lower long-term retention in large retail chains than in SMEs under 50 staff.', 'Le niveau record de contrats masque un maintien en emploi durable plus faible dans la grande distribution que dans les PME de moins de 50 salariés.'),
          b('Public subsidies have eliminated short-term contracts in large retail groups.', 'Les aides publiques ont supprimé les contrats courts dans la grande distribution.'),
          b('Two-thirds of retail apprentices stay permanently with the same employer after six months.', 'Deux apprentis sur trois de la grande distribution gardent un poste durable après six mois.'),
          b('Small businesses hire far fewer apprentices and retain almost none after graduation.', 'Les PME ne retiennent presque aucun apprenti après l’obtention du diplôme.'),
        ],
        {
          timer: 55,
          explain: b('Nearly 2/3 stay in SMEs (<50 staff) vs under 1/2 in large retail ("grande distribution"), where short-term contracts remain structural despite subsidies.', 'Près de deux sur trois en PME contre moins d’un sur deux dans la grande distribution, où les contrats courts restent fréquents malgré les aides.'),
        },
      ),
      mc(
        P.best,
        [
          b('A small number of ultra-high salaries pulled the average up while half of staff earn below the median.', 'Un petit nombre de très hauts salaires tirent la moyenne vers le haut alors que la moitié gagne moins que la médiane.'),
          b('Every employee earns more than the median wage listed in the audit.', 'Chaque salarié perçoit un revenu supérieur au salaire médian indiqué.'),
          b('The statistical office miscalculated because the median must always exceed the mean.', 'L’institut s’est trompé car la médiane doit obligatoirement dépasser la moyenne.'),
          b('Half of the workforce earns the exact arithmetic mean.', 'La moitié des effectifs perçoit exactement le salaire moyen.'),
        ],
        {
          fr: 'Dans une entreprise, le salaire moyen s’élève à 4 300 € brut alors que le salaire médian est de 2 950 €. Comment l’expliquer ?',
          explain: b('Outlier executive salaries raise the arithmetic mean; the median guarantees 50 % of employees earn at or below 2 950 €.', 'Quelques rémunérations très élevées tirent la moyenne vers le haut ; la médiane montre que la moitié des salariés gagne au plus 2 950 €.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('Heavy reliance on short-term contracts persists as a built-in business model despite public aid.', 'Le recours aux contrats courts reste ancré dans l’organisation du secteur en dépit des subventions.'),
          b('Temporary contracts are rapidly disappearing thanks to recent subsidies.', 'Les contrats temporaires disparaissent rapidement grâce aux aides récentes.'),
          b('Only public-sector buildings employ apprentices on temporary contracts.', 'Seuls les chantiers publics emploient des apprentis en contrat court.'),
          b('Subsidies forced retail companies to triple permanent staff numbers.', 'Les aides ont contraint les enseignes à tripler leurs embauches durables.'),
        ],
        {
          fr: 'Dans DOC_DARES_APPRENTISSAGE, que signifie : « le recours aux contrats courts reste structurellement élevé malgré les aides publiques » ?',
          explain: b('"Structurellement élevé malgré..." means short contracts are embedded in the sector’s routine staffing even with subsidies.', '« Structurellement élevé malgré » indique un usage durablement ancré dans le secteur en dépit des aides.'),
        },
      ),
      gap(
        P.completeText,
        'Les nouveaux baux haut de gamme ___ le loyer moyen vers le haut, créant un ___ net avec le loyer médian. En région, des revenus plus ___ maintiennent toutefois un taux d’effort élevé.',
        [['tirent'], ['écart'], ['modestes']],
        {
          choices: [
            ['tirent', 'franchissent', 'réduisent'],
            ['écart', 'sommet', 'bail'],
            ['modestes', 'durables', 'médians'],
          ],
          explain: b('Tirent vers le haut (pull upward), créant un écart net (creating a clear gap), revenus plus modestes (lower incomes).', 'Tirent vers le haut, créent un écart net, des revenus plus modestes.'),
        },
      ),
      sort(
        b('Sort each indicator into Absolute / Skew-prone metric or Relative / Distribution metric.', 'Classez : Grandeur brute / sensible aux extrêmes ou Indicateur relatif / de répartition.'),
        [b('Absolute / Skew-prone metric', 'Grandeur brute / sensible aux extrêmes'), b('Relative / Distribution metric', 'Indicateur relatif / de répartition')],
        [
          ['Le loyer moyen des unités neuves', 0],
          ['Le taux d’effort rapporté au revenu brut', 1],
          ['Le salaire moyen tiré par les dirigeants', 0],
          ['Le loyer médian séparant le parc en deux moitiés', 1],
          ['Le nombre total de contrats signés', 0],
          ['La part des apprentis encore en poste à six mois', 1],
        ],
      ),
      ord(
        P.order,
        'Les unités haut de gamme tirent la moyenne des loyers vers le haut.',
        {
          tr: b('High-end units pull the average rent upward.', 'Les unités haut de gamme tirent la moyenne des loyers vers le haut.'),
          extra: ['jamais'],
          explain: b('Subject (Les unités haut de gamme) + verb (tirent) + object (la moyenne des loyers) + direction (vers le haut).', 'Expression statistique courante : « tirer un indicateur vers le haut ».'),
        },
      ),
      conj(
        'accroître',
        b('Present tense (increasing economic pressure or disparities)', 'Présent (accroître un écart ou une dépense)'),
        [
          ['j’', 'accrois'],
          ['tu', 'accrois'],
          ['il / elle', 'accroît'],
          ['nous', 'accroissons'],
          ['vous', 'accroissez'],
          ['ils / elles', 'accroissent'],
        ],
        {
          given: [0, 3],
          explain: b('Keep the circumflex on î in 3rd-person singular (il accroît); plural inserts -ss- (nous accroissons, ils accroissent).', 'Accent circonflexe à la 3e personne du singulier (il accroît) et -ss- au pluriel (nous accroissons).'),
        },
      ),
      dict(
        'Le taux d’effort progresse presque au même rythme malgré des loyers plus modestes.',
        {
          voice: 'f2',
          hint: b('Watch "d’effort", invariable adverb "presque", and plural "loyers plus modestes".', 'Attention à « d’effort », « presque » et au pluriel « loyers plus modestes ».'),
        },
      ),
      say(
        'Les écarts sectoriels restent masqués par le volume global des nouvelles embauches.',
        b('Sectoral disparities remain masked by the overall volume of new hires.', 'Les écarts sectoriels restent masqués par le volume global des nouvelles embauches.'),
        { tip: b('Keep crisp liaison in "les_écarts" and clear nasal ending on "embauches" without dropping final -ch.', 'Faites la liaison dans « les_écarts » et articulez bien « embauches ».'), },
      ),
    ],
    [
      b('Remember: extreme high values pull the "moyenne" up without changing the "médiane".', 'Retenez : quelques valeurs extrêmes tirent la « moyenne » vers le haut sans déplacer la « médiane ».'),
      b('Compare prices through ratios like "taux d’effort" (share of gross income), not nominal dollars/euros alone.', 'Évaluez le coût de la vie via le « taux d’effort » rapporté au revenu, pas uniquement en montant brut.'),
      b('Record aggregate volume ("nouveau sommet") often conceals sharp retention gaps by firm size or sector.', 'Un record global masque souvent de forts écarts selon la taille d’entreprise ou la branche.'),
      b('"Malgré les aides publiques" signals a structural limitation that subsidies failed to erase.', '« Malgré les aides publiques » introduit une limite persistante que les subventions n’effacent pas.'),
    ],
    [
      ['le taux d’effort', b('share of income spent on housing', 'part du revenu consacrée au logement')],
      ['le loyer médian', b('median rent (50th percentile)', 'loyer partageant le parc en deux parts égales')],
      ['tirer vers le haut', b('to pull / skew upward', 'augmenter artificiellement une moyenne')],
      ['le maintien en emploi', b('job retention over time', 'fait de rester en poste après embauche')],
      ['structurellement', b('structurally / built into the system', 'de façon durable liée au modèle économique')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-11-l5-tef-assignment', 'tef26-ce-11-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Institutional Reports & Health', 'Devoir noté type TEF : rapports officiels et santé'),
    b('Complete a timed B2 TEF Reading assessment spanning hospital-delay digests, mental-health surveys, resistance alerts, housing vacancy reports, and a multi-factor capstone.', 'Réussir un devoir noté type TEF B2 chronométré sur délais hospitaliers, sondages, antibiorésistance, vacance locative et synthèse finale.'),
    [
      b('Solve 7 timed B2 institutional-report items in 50-65 seconds each', 'Résoudre 7 questions chronométrées B2 sur rapports officiels en 50 à 65 secondes'),
      b('Reject correlation-as-causation and subgroup-overgeneralization traps under exam clock', 'Éliminer sans hésiter les pièges de causalité abusive et de généralisation sous chrono'),
      b('Synthesize multi-variable caveats in a capstone public-health and economic digest', 'Synthétiser des réserves multifactorielles dans un dossier final de santé publique'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Reports, Surveys & Health (B2)', 'Devoir noté type TEF : rapports officiels, sondages et santé (B2)'),
        b(
          '**TEF B2 Exam Rules**: On the modernized 2026 TEF CE (40 MCQs / 60 min, free navigation, **zero penalty**), these 7 timed passages replicate the **Q22-35 institutional-report zone**. Verify **who is counted**, **points vs %**, **correlation vs causation**, and **methodological caveats**.',
          '**Règles du devoir TEF B2** : au TEF CE 2026 (40 QCM en 60 min, navigation libre, **zéro point négatif**), ces 7 textes chronométrés reproduisent la zone **Q22-35 des rapports officiels**. Vérifiez **population visée**, **points contre %**, **corrélation contre causalité** et **limites de méthode**.',
        ),
      ),
      doc(
        {
          look: 'article',
          title: b('DREES - Délais de prise en charge en clinique externe (2026)', 'DREES - Délais de prise en charge en clinique externe (2026)'),
          text: 'À l’échelle nationale, le délai médian d’attente avant une première consultation spécialisée a reculé de six jours entre 2024 et 2026 grâce au recrutement d’infirmières de pratique avancée dans les grands centres urbains.\n\nCependant, cet indicateur d’ensemble occulte un creusement marqué dans les bassins ruraux, où les délais ont allongé de neuf jours suite aux départs à la retraite non remplacés.',
        },
        b('What does the DREES report reveal beneath the six-day national improvement?', 'Que révèle le bilan de la DREES derrière l’amélioration nationale de six jours ?'),
        [
          b('Urban hubs improved, yet rural waiting times actually lengthened by nine days.', 'Les grands centres ont progressé, mais les délais ruraux se sont allongés de neuf jours.'),
          b('Waiting times fell by six days in every rural clinic across the country.', 'Les délais ont baissé de six jours dans toutes les cliniques rurales du pays.'),
          b('Advanced-practice nurses replaced all retiring rural specialists.', 'Les infirmières de pratique avancée ont remplacé tous les médecins ruraux partis à la retraite.'),
          b('The national median wait rose by nine days between 2024 and 2026.', 'La médiane nationale d’attente a augmenté de neuf jours entre 2024 et 2026.'),
        ],
        {
          timer: 50,
          explain: b('"Occulte un creusement marqué dans les bassins ruraux, où les délais ont allongé de neuf jours" shows the national median hides worsening rural waits.', 'Le recul médian vient des centres urbains ; dans les bassins ruraux, les délais se sont allongés de neuf jours.'),
        },
      ),
      doc(
        {
          look: 'page',
          title: b('Statistique Canada - Sport collectif et bien-être des 15-29 ans', 'Statistique Canada - Sport collectif et bien-être des 15-29 ans'),
          text: 'Parmi les jeunes de 15 à 29 ans pratiquant un sport d’équipe au moins deux fois par semaine, 74 % déclarent un niveau de stress perçu faible ou modéré, contre 53 % chez les répondants sédentaires.\n\nLes analystes soulignent toutefois qu’il s’agit d’une association statistique bidirectionnelle : si l’activité physique favorise la régulation du stress, les jeunes déjà moins anxieux ou mieux entourés s’inscrivent plus volontiers en club.',
        },
        b('How should one interpret the 21-point difference between team athletes and sedentary youth?', 'Comment interpréter l’écart de 21 points entre jeunes sportifs et jeunes sédentaires ?'),
        [
          b('As a two-way association: sport may ease stress, yet less anxious or better-supported youth also join clubs more readily.', 'Comme une relation bidirectionnelle : le sport aide, mais les jeunes déjà moins anxieux ou mieux entourés s’inscrivent aussi plus souvent.'),
          b('As proof that joining a team sport guarantees low stress for 100 % of young adults.', 'Comme la preuve qu’un sport d’équipe garantit un stress faible à tous les coups.'),
          b('As evidence that sedentary youth are always excluded from community clubs.', 'Comme la preuve que les clubs excluent systématiquement les jeunes sédentaires.'),
          b('As an experimental clinical trial showing zero social-support influence.', 'Comme un essai clinique démontrant l’absence de rôle de l’entourage.'),
        ],
        {
          timer: 50,
          explain: b('"Association statistique bidirectionnelle" explicitly warns against one-way causation: pre-existing anxiety and social support also drive club enrollment.', 'Les analystes rappellent le sens bidirectionnel : le sport aide, mais un meilleur entourage et une anxiété moindre favorisent aussi l’inscription.'),
        },
      ),
      doc(
        {
          look: 'notice',
          title: b('Santé publique France - Surveillance de l’antibiorésistance', 'Santé publique France - Surveillance de l’antibiorésistance'),
          text: 'BULLETIN ANNUEL DE VIGILANCE\nEntre 2022 et 2026, les prescriptions d’antibiotiques en médecine de ville ont reculé de 14 % chez les enfants de moins de 12 ans.\nEn revanche, dans les établissements hébergeant des personnes âgées dépendantes (EHPAD), la proportion de souches bactériennes résistantes a augmenté de 3,5 points de pourcentage sur la même période, justifiant un renforcement des protocoles d’hygiène.',
        },
        b('Which trend requires renewed hygiene enforcement according to this surveillance alert?', 'Quelle évolution justifie le renforcement des protocoles d’hygiène selon ce bulletin ?'),
        [
          b('A 3.5-percentage-point rise in resistant bacterial strains within senior care facilities.', 'Une hausse de 3,5 points de pourcentage des souches résistantes dans les EHPAD.'),
          b('A 14 % surge in antibiotic prescriptions among children under twelve.', 'Une flambée de 14 % des prescriptions chez les enfants de moins de douze ans.'),
          b('The total disappearance of resistant bacteria in community doctors’ offices.', 'La disparition complète des bactéries résistantes en médecine de ville.'),
          b('A 3.5 % drop in pediatric consultations since 2022.', 'Une baisse de 3,5 % des consultations pédiatriques depuis 2022.'),
        ],
        {
          timer: 55,
          explain: b('Pediatric prescriptions fell 14 %, whereas resistant strains in EHPAD senior residences rose +3.5 percentage points, prompting hygiene reinforcement.', 'Les prescriptions pédiatriques reculent (-14 %), mais les souches résistantes progressent de 3,5 points en EHPAD.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Observatoire québécois de l’habitation - Taux d’inoccupation', 'Observatoire québécois de l’habitation - Taux d’inoccupation'),
          text: 'Pour la quatrième année consécutive, le taux d’inoccupation des logements locatifs demeure sous le seuil critique de 1,5 % dans cinq agglomérations moyennes.\n\nLoin de ne toucher que les nouveaux ménages, cette pénurie freine désormais la mobilité résidentielle des occupants de longue date, qui renoncent à déménager près de leur emploi par crainte de voir leur loyer bondir de 35 % à 45 % au renouvellement du marché.',
        },
        b('What secondary effect of the sub-1.5 % vacancy rate does the report highlight?', 'Quel effet indirect du taux d’inoccupation inférieur à 1,5 % le rapport souligne-t-il ?'),
        [
          b('Long-term tenants stay put rather than move closer to work, fearing steep rent jumps on a new lease.', 'Des locataires anciens renoncent à déménager près de leur emploi par crainte d’une forte hausse de loyer.'),
          b('Only brand-new households struggle to find apartments in medium-sized cities.', 'Seuls les nouveaux ménages rencontrent des difficultés à se loger.'),
          b('Rents dropped by 35 % to 45 % across the five medium-sized cities.', 'Les loyers ont chuté de 35 % à 45 % dans les cinq agglomérations.'),
          b('Job mobility rose sharply because tenants changed apartments frequently.', 'La mobilité professionnelle a bondi grâce aux déménagements fréquents.'),
        ],
        {
          timer: 55,
          explain: b('"Loin de ne toucher que les nouveaux ménages..." explains long-standing tenants avoid moving near jobs because new market leases cost 35-45 % more.', 'La pénurie freine la mobilité résidentielle d’occupants anciens qui évitent un nouveau bail plus cher de 35 à 45 %.'),
        },
      ),
      doc(
        {
          look: 'page',
          title: b('Note conjointe OMS / OCDE - Aliments ultra-transformés', 'Note conjointe OMS / OCDE - Aliments ultra-transformés'),
          text: 'Si les campagnes d’étiquetage nutritionnel ont amélioré la lisibilité des emballages dans les zones favorisées, l’achat de produits ultra-transformés reste plus élevé de 18 points dans les ménages du premier quintile de revenu.\n\nLes auteurs rappellent que l’information seule pèse peu face aux écarts de prix à la calorie et au temps disponible pour cuisiner après des horaires décalés.',
        },
        b('Why have nutrition-labeling campaigns shown limited impact among lowest-income households?', 'Pourquoi les campagnes d’étiquetage ont-elles eu un effet limité chez les ménages les plus modestes ?'),
        [
          b('Information alone rarely offsets calorie-price gaps and limited cooking time after irregular work shifts.', 'L’information pèse peu face aux écarts de prix à la calorie et au manque de temps après des horaires décalés.'),
          b('Lowest-income households cannot read packaging labels in supermarkets.', 'Les ménages modestes ne lisent pas les emballages en magasin.'),
          b('Affluent shoppers increased ultra-processed purchases by 18 percentage points.', 'Les ménages aisés ont augmenté de 18 points leurs achats ultra-transformés.'),
          b('Nutrition labels were banned from low-cost supermarket aisles.', 'L’étiquetage nutritionnel a été retiré des rayons à bas prix.'),
        ],
        {
          timer: 55,
          explain: b('Two material constraints limit label effect: calorie price gaps ("écarts de prix à la calorie") and time poverty due to irregular shift work ("horaires décalés").', 'L’étiquetage reste insuffisant face aux écarts de prix par calorie et au peu de temps libre après des horaires décalés.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Inserm - Sédentarité au bureau et pauses actives', 'Inserm - Sédentarité au bureau et pauses actives'),
          text: 'Suivant pendant dix-huit mois 900 employés de bureau, l’essai clinique montre que se lever cinq minutes toutes les heures réduit modestement la raideur lombaire, mais ne suffit pas à compenser une journée entière passée assis sur le plan cardiovasculaire.\n\nSeules les pauses intégrant au moins vingt minutes cumulées de marche rapide quotidienne ont produit une amélioration mesurable de la tension artérielle.',
        },
        b('What distinguishes standing breaks from brisk walking breaks in this 18-month Inserm trial?', 'Qu’est-ce qui distingue les simples pauses debout de la marche rapide dans cet essai de l’Inserm ?'),
        [
          b('Brief standing eases back stiffness slightly, whereas only >= 20 cumulative minutes of brisk walking measurably improved blood pressure.', 'Se lever soulage légèrement le dos, mais seule une marche rapide d’au moins 20 minutes cumulées améliore la tension artérielle.'),
          b('Standing for five minutes per hour fully protects cardiovascular health.', 'Rester debout cinq minutes par heure protège complètement le système cardiovasculaire.'),
          b('Brisk walking worsened lower-back stiffness among the 900 office workers.', 'La marche rapide a aggravé les douleurs lombaires des 900 participants.'),
          b('Both interventions produced identical drops in blood pressure.', 'Les deux pratiques ont réduit exactement de la même manière la tension artérielle.'),
        ],
        {
          timer: 55,
          explain: b('"Ne suffit pas à compenser... sur le plan cardiovasculaire" contrasts with >= 20 min daily brisk walking improving blood pressure measurably.', 'Les cinq minutes debout soulagent un peu les lombaires mais restent insuffisantes pour le cœur ; seule la marche rapide (>= 20 min) améliore la tension.'),
        },
      ),
      gap(
        P.completeText,
        'La moyenne nationale ___ de forts contrastes territoriaux. Surtout, une association statistique ___ n’autorise pas à conclure à une ___ unique, car des biais ___ subsistent.',
        [['occulte'], ['bidirectionnelle'], ['causalité'], ['déclaratifs']],
        {
          choices: [
            ['occulte', 'garantit', 'allonge'],
            ['bidirectionnelle', 'urbaine', 'clinique'],
            ['causalité', 'médiane', 'mobilité'],
            ['déclaratifs', 'ruraux', 'loyers'],
          ],
          explain: b('Occulte (masks), association bidirectionnelle (two-way association), causalité unique (single cause), biais déclaratifs (self-reporting bias).', 'La moyenne occulte des contrastes ; une association bidirectionnelle ne prouve pas une causalité unique et des biais déclaratifs persistent.'),
        },
      ),
      ord(
        P.order,
        'Cet indicateur global masque de profondes disparités entre zones urbaines et rurales.',
        {
          tr: b('This overall indicator masks deep disparities between urban and rural areas.', 'Cet indicateur global masque de profondes disparités entre zones urbaines et rurales.'),
          extra: ['garantit'],
          explain: b('Subject (Cet indicateur global) + verb (masque) + object (de profondes disparités) + prepositional phrase (entre zones urbaines et rurales).', 'Notez « de profondes disparités » (de devant adjectif + nom pluriel).'),
        },
      ),
      conj(
        'maintenir',
        b('Present tense (maintaining safeguards or statistical gaps)', 'Présent (maintenir un protocole ou un niveau)'),
        [
          ['je', 'maintiens'],
          ['tu', 'maintiens'],
          ['il / elle', 'maintient'],
          ['nous', 'maintenons'],
          ['vous', 'maintenez'],
          ['ils / elles', 'maintiennent'],
        ],
        {
          given: [0, 3],
          explain: b('Conjugates like tenir: je maintiens, il maintient, nous maintenons, ils maintiennent.', 'Modèle de tenir : -iens au singulier, -enons / -enez, puis -iennent à la 3e personne du pluriel.'),
        },
      ),
      doc(
        {
          look: 'page',
          title: b('Synthèse finale : Rapport conjoint Santé publique & Statistique 2026', 'Synthèse finale : Rapport conjoint Santé publique & Statistique 2026'),
          text: 'Entre 2021 et 2026, la part des ménages déclarant privilégier les déplacements à vélo pour les trajets courts est passée de 11 % à 17 %, soit une hausse de 6 points de pourcentage.\n\nLes chercheurs observent que cette progression coïncide avec une baisse de 9 % des consultations respiratoires légères dans les quartiers dotés de pistes protégées. Ils précisent néanmoins deux réserves majeures : d’une part, les comptages automatiques confirment une hausse réelle de 4 points seulement, inférieure aux déclarations par questionnaire ; d’autre part, les arrondissements ayant aménagé ces pistes ont simultanément restreint le transit des poids lourds diesel, empêchant d’attribuer l’amélioration respiratoire au seul report modal.',
        },
        b('Capstone synthesis: Which interpretation accurately integrates BOTH the survey bias AND the causality caveat?', 'Synthèse finale : quelle affirmation intègre exactement le biais déclaratif ET la réserve sur la causalité ?'),
        [
          b('Automatic counters show a smaller (+4-point) cycling rise than surveys (+6 points), and diesel truck bans also contributed alongside bike lanes to respiratory gains.', 'Les compteurs automatiques montrent une hausse plus modeste (+4 points) que les déclarations (+6 points), et la restriction des poids lourds diesel a aussi pu jouer dans l’amélioration respiratoire.'),
          b('Surveys and automatic counters both proved an exact 9-point drop in heavy truck traffic.', 'Sondages et compteurs prouvent tous deux une baisse de 9 points du trafic de poids lourds.'),
          b('The 6-percentage-point jump in cycling alone caused a 17 % drop in all clinic visits.', 'La hausse de 6 points du vélo a causé à elle seule une chute de 17 % des consultations médicales.'),
          b('Protected bike lanes failed to increase cycling at all according to automatic sensors.', 'Les pistes protégées n’ont suscité aucune hausse réelle du vélo selon les capteurs.'),
        ],
        {
          timer: 65,
          explain: b('Two precise checks: (1) automatic counts confirm +4 pts vs +6 pts self-reported; (2) restricting diesel trucks happened simultaneously, so cycling alone cannot take full credit for the 9 % clinic dip.', 'Deux points clés : les compteurs confirment +4 points (contre +6 en déclaratif) et la restriction simultanée des camions diesel empêche d’isoler le seul effet du vélo.'),
        },
      ),
    ],
    [
      b('Separate national medians from regional divergences ("cet indicateur occulte un creusement rural").', 'Séparez toujours l’indicateur médian national des creusements régionaux qu’il dissimule.'),
      b('Spot bidirectional links: health habits influence stress, yet baseline anxiety also shapes participation.', 'Repérez les liens bidirectionnels où l’état initial influence autant l’inscription que l’activité elle-même.'),
      b('Cross-check objective counters/clinical tests against self-reported questionnaires to spot inflation.', 'Comparez compteurs automatiques ou examens cliniques aux questionnaires déclaratifs pour mesurer l’écart.'),
      b('Whenever two policy changes occur together (bike lanes + truck restrictions), reject single-cause claims.', 'Quand deux mesures sont simultanées (pistes cyclables + restriction diesel), refusez toute causalité unique.'),
    ],
    [
      ['occulter', b('to conceal / mask a trend', 'cacher ou masquer une réalité sous une moyenne')],
      ['bidirectionnel', b('two-way / mutual influence', 'qui s’influence dans les deux sens')],
      ['un taux d’inoccupation', b('rental vacancy rate', 'part des logements disponibles sur le marché locatif')],
      ['un horaire décalé', b('staggered / irregular work shift', 'plage de travail hors horaires standards de journée')],
      ['le report modal', b('modal shift (e.g. car to bike/transit)', 'changement de mode de transport vers une alternative')],
    ],
  ),
];

export default lessons;
