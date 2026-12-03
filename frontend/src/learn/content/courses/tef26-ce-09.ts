import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Local news briefs ("brèves d’actualité") and regional press features form the core of TEF Reading B1. Learn how Francophone newspapers in Montréal, Ottawa, Québec, and French regions pack who, where, cause, and next steps into tight paragraphs, and how to separate confirmed facts from allegations ("aurait entraîné") or stakeholder opinions.',
    'Les brèves d’actualité et dossiers de presse locale constituent le cœur du TEF Compréhension écrite B1. Apprenez à repérer en quelques secondes qui, où, pourquoi et quelle suite dans la presse régionale francophone (Montréal, Ottawa, Québec, régions françaises), tout en distinguant faits vérifiés, rumeurs au conditionnel (« aurait provoqué ») et réactions des acteurs.',
  ),
  outcomes: [
    b('Extract the 5 journalist anchors (who, what, where, why, next step) from a 90-word news brief', 'Repérer en 20 secondes qui, quoi, où, pourquoi et la suite prévue dans une brève locale'),
    b('Spot journalistic hedging and the conditional of unconfirmed allegations ("aurait causé")', 'Distinguer un fait établi d’une hypothèse ou allégation au conditionnel journalistique (« aurait causé »)'),
    b('Separate causes, mixed outcomes ("bilan contrasté"), and local residents’ reactions in press features', 'Démêler causes, bilans nuancés (« bilan contrasté ») et réactions des riverains dans les dossiers locaux'),
    b('Choose accurate headlines and reject sensationalist or exaggerated MCQ options under exam timing', 'Choisir le titre exact d’un article et écarter les options exagérées en temps limité'),
  ],
};

const DOC_BREVE_SHERBROOKE: Doc = {
  look: 'article',
  title: b('La Tribune de l’Estrie - Jardin solaire partagé à Sherbrooke', 'La Tribune de l’Estrie - Jardin solaire partagé à Sherbrooke'),
  text: 'INNOVATION LOCALE\nUne coopérative citoyenne de Sherbrooke a inauguré mardi une serre communautaire alimentée par des panneaux solaires sur le toit d’un ancien entrepôt municipal.\nFinancé à moitié par la Ville et pour le reste par des dons locaux, le projet permettra de cultiver des légumes frais neuf mois par an pour trois banques alimentaires du quartier.\nUne seconde serre du même type est déjà à l’étude pour l’automne prochain si les rendements hivernaux s’avèrent concluants.',
};

const DOC_BREVE_OUTAOUAIS: Doc = {
  look: 'article',
  title: b('Le Droit (Ottawa-Gatineau) - Retour de la navette fluviale électrique', 'Le Droit (Ottawa-Gatineau) - Retour de la navette fluviale électrique'),
  text: 'TRANSPORTS RÉGIONAUX\nAprès une pause technique de trois semaines due au niveau élevé de la rivière des Outaouais, la navette fluviale reliant Gatineau au centre-ville d’Ottawa reprendra du service samedi matin à 7 h.\nLes traversées resteront gratuites pour les détenteurs d’un abonnement mensuel STO ou OC Transpo.\nLa direction rappelle toutefois que les vélos électriques de plus de 25 kg ne peuvent plus embarquer pour des raisons de sécurité.',
};

const DOC_BREVE_TOULOUSE: Doc = {
  look: 'article',
  title: b('La Dépêche du Midi - Incident électrique au marché couvert', 'La Dépêche du Midi - Incident électrique au marché couvert'),
  text: 'FAIT DIVERS - TOULOUSE\nUn début d’incendie s’est déclaré jeudi vers 5 h 30 dans la réserve du marché Saint-Cyprien, entraînant l’évacuation préventive de douze commerçants.\nGrâce à l’intervention rapide des pompiers, aucun blessé n’est à déplorer et les étals alimentaires n’ont subi aucun dégât.\nSelon les premiers éléments de l’enquête, un court-circuit sur un vieux réfrigérateur aurait provoqué le sinistre, obligeant la halle à rester fermée jusqu’à vendredi matin pour vérification.',
};

const DOC_BREVE_MONTREAL_METRO: Doc = {
  look: 'article',
  title: b('Métro Montréal - Prolongement retardé sur la ligne bleue', 'Métro Montréal - Prolongement retardé sur la ligne bleue'),
  text: 'INFRASTRUCTURES\nPrévu initialement pour le printemps, le percement du second tunnel dans l’est de Montréal commencera finalement en septembre.\nSelon le maître d’œuvre, la découverte de conduites souterraines non répertoriées et la pénurie de soudeurs spécialisés expliquent ce décalage de quatre mois.\nMalgré ce report, les commerçants de la rue Jean-Talon saluent la création d’un fonds d’aide mensuel destiné à compenser la baisse de fréquentation.',
};

const DOC_DOSSIER_GASPESIE: Doc = {
  look: 'article',
  title: b('Le Soleil régional - La Gaspésie mise sur le tourisme quatre saisons', 'Le Soleil régional - La Gaspésie mise sur le tourisme quatre saisons'),
  text: 'ÉCONOMIE LOCALE\nLongtemps concentrée entre juin et septembre, l’activité hôtelière gaspésienne cherche désormais à attirer des visiteurs dès novembre grâce aux sentiers de raquette et aux auberges côtières.\nSi le taux d’occupation hivernal a progressé de 18 % en deux ans, plusieurs restaurateurs hésitent encore à rester ouverts hors saison, faute de personnel disponible sur place pendant l’hiver.',
};

const DOC_TRAM_STRASBOURG: Doc = {
  look: 'article',
  title: b('Dernières Nouvelles d’Alsace - Nouvelle ligne de tram vers le nord', 'Dernières Nouvelles d’Alsace - Nouvelle ligne de tram vers le nord'),
  text: 'URBANISME\nAprès quatorze mois de chantier, la nouvelle branche du tramway reliant la gare centrale aux quartiers nord accueillera ses premiers voyageurs lundi matin.\nSi les associations d’usagers se félicitent d’un temps de trajet réduit de moitié vers le pôle universitaire, certains riverains de l’avenue des Vosges regrettent la suppression de quarante places de stationnement en surface.',
};

const DOC_FIBRE_QUEBEC: Doc = {
  look: 'article',
  title: b('Le Quotidien - Internet haute vitesse dans les rangs ruraux', 'Le Quotidien - Internet haute vitesse dans les rangs ruraux'),
  text: 'NUMÉRIQUE EN RÉGION\nPrès de 1 800 foyers isolés de la région du Saguenay viennent enfin d’être raccordés à la fibre optique après deux ans d’attente.\nPour les agriculteurs et les familles en télétravail, cette arrivée met fin aux coupures fréquentes lors des tempêtes hivernales.\nToutefois, l’organisme de défense des consommateurs souligne que les tarifs mensuels restent supérieurs de 15 % à ceux pratiqués dans les grands centres urbains.',
};

const DOC_ILOTS_LYON: Doc = {
  look: 'article',
  title: b('Le Progrès - Des cours d’école transformées en îlots de fraîcheur', 'Le Progrès - Des cours d’école transformées en îlots de fraîcheur'),
  text: 'CLIMAT URBAIN\nDepuis deux étés, la métropole de Lyon remplace l’asphalte de vingt-cinq cours d’école par des copeaux de bois, des pergolas et des arbres fruitiers.\nLes relevés thermiques montrent un écart allant jusqu’à quatre degrés en moins lors des pics de chaleur de juillet.\nEn revanche, les agents d’entretien signalent un besoin accru d’arrosage et de balayage hebdomadaire pour garder les sols propres.',
};

const C = 'tef26-ce-09';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-09-l1-news-brief-anatomy', 'tef26-ce-09-l1-anatomie-de-la-breve'],
    b('Anatomy of a local news brief', 'Anatomie d’une brève d’actualité locale'),
    b('Extract who, what, where, funding/cause, and what comes next in compact Francophone newspaper briefs.', 'Repérer qui, quoi, où, financement/cause et suite annoncée dans les brèves de presse francophone.'),
    [
      b('Locate the 5 essential press answers inside a 3-sentence regional brief', 'Trouver les 5 informations essentielles d’un fait ou projet local en 3 phrases'),
      b('Track conditional expansions ("si les rendements s’avèrent concluants") vs decided facts', 'Distinguer les faits accomplis des projets conditionnels (« si… s’avère concluant »)'),
      b('Identify targeted exceptions in municipal transit news (free passes vs e-bike limits)', 'Repérer les exceptions dans les actualités de transport local'),
    ],
    12,
    [
      exam(
        b('Local press & news briefs in TEF Reading B1', 'Les brèves de presse au TEF Compréhension écrite B1'),
        b(
          'Regional newspapers (*Le Droit*, *La Tribune*, *La Dépêche*, *Le Progrès*) test whether you can separate **what just happened** (`a inauguré`, `reprendra samedi`), **who pays or qualifies** (`financé à moitié par…`, `gratuites pour les détenteurs de…`), and **what remains tentative or restricted** (`à l’étude si…`, `ne peuvent plus embarquer`).',
          'Les brèves régionales (*Le Droit*, *La Tribune*, *La Dépêche*, *Le Progrès*) vérifient si vous distinguez **le fait principal**, **le mode de financement ou d’accès** (`financé à moitié par…`, `gratuites pour les détenteurs de…`) et **les limites ou suites conditionnelles** (`à l’étude si…`, `ne peuvent plus embarquer`).',
        ),
      ),
      card(
        b('The journalist’s 3-paragraph blueprint', 'Le plan classique d’une brève en 3 phrases'),
        b(
          'Most TEF B1 news briefs compress an entire local story into three predictable moves:',
          'Presque chaque brève de niveau B1 suit ces trois étapes nettes :',
        ),
        {
          ex: [
            ['Une coopérative de Sherbrooke a inauguré mardi une serre solaire.', b('Sentence 1: WHO + WHAT + WHERE + WHEN.', 'Phrase 1 : QUI + QUOI + OÙ + QUAND.')],
            ['Financé à moitié par la Ville, le projet nourrit trois banques alimentaires.', b('Sentence 2: HOW / PURPOSE / WHO BENEFITS.', 'Phrase 2 : FINANCEMENT + OBJECTIF CONCRET.')],
            ['Une seconde serre est à l’étude si les rendements s’avèrent concluants.', b('Sentence 3: NEXT STEP OR CONDITION / LIMIT.', 'Phrase 3 : SUITE CONDITIONNELLE OU RESTRICTION.')],
          ],
        },
      ),
      flash(
        b('Local press & regional brief vocabulary', 'Vocabulaire des brèves d’actualité locale'),
        [
          ['inaugurer', b('to inaugurate / officially open', 'ouvrir officiellement un lieu ou projet neuf')],
          ['être à l’étude', b('to be under consideration / studied', 'être envisagé, pas encore définitif')],
          ['s’avérer concluant', b('to prove successful / conclusive', 'donner des résultats satisfaisants à l’essai')],
          ['reprendre du service', b('to resume operation / reopen', 'recommencer à fonctionner après un arrêt')],
          ['un détenteur de', b('a pass / card holder', 'personne possédant un abonnement ou titre')],
          ['un entrepôt', b('a warehouse', 'grand bâtiment utilisé pour stocker')],
        ],
      ),
      doc(
        DOC_BREVE_SHERBROOKE,
        b('What is true about the second solar greenhouse mentioned in Sherbrooke?', 'Quelle affirmation est exacte au sujet de la deuxième serre solaire à Sherbrooke ?'),
        [
          b('It is still under review for next autumn and depends on how well the first one performs this winter.', 'Elle est seulement à l’étude pour l’automne prochain et dépend des résultats d’hiver.'),
          b('Construction has already started and it is funded 100 % by the federal government.', 'Sa construction a déjà commencé grâce à un financement fédéral à 100 %.'),
          b('It will sell vegetables exclusively to luxury restaurants.', 'Elle vendra des légumes uniquement aux grands restaurants.'),
          b('The first greenhouse failed to produce vegetables during winter.', 'La première serre a déjà échoué à produire pendant l’hiver.'),
        ],
        {
          explain: b('"À l’étude pour l’automne prochain si les rendements hivernaux s’avèrent concluants" shows it is not yet decided and depends on winter results; the first was funded half by the city and half by local donations.', 'La deuxième serre est seulement « à l’étude » et dépend des rendements hivernaux ; la première est financée à parts égales par la Ville et des dons.'),
        },
      ),
      doc(
        DOC_BREVE_OUTAOUAIS,
        b('Who can board the Ottawa-Gatineau river shuttle Saturday at 7 a.m. for free, and what restriction applies?', 'Qui embarque gratuitement samedi à 7 h sur la navette fluviale Ottawa-Gatineau, et quelle limite s’applique ?'),
        [
          b('STO or OC Transpo monthly pass holders ride free, provided they do not bring e-bikes heavier than 25 kg.', 'Les abonnés mensuels STO ou OC Transpo voyagent gratuitement, mais sans vélo électrique de plus de 25 kg.'),
          b('Every resident of Gatineau rides free, including with cargo e-bikes.', 'Tous les habitants voyagent gratuitement, même avec un vélo électrique de 30 kg.'),
          b('The shuttle stays closed for three more weeks due to high river levels.', 'La navette reste fermée encore trois semaines à cause du niveau de l’eau.'),
          b('Only pedestrians without monthly passes ride free.', 'Seuls les piétons sans abonnement voyagent gratuitement.'),
        ],
        {
          explain: b('After a 3-week pause, service resumes Saturday 7 a.m.; STO/OC Transpo monthly holders ride free, yet e-bikes over 25 kg are banned.', 'Reprise samedi à 7 h, gratuité réservée aux abonnés mensuels STO/OC Transpo, mais interdiction des vélos électriques > 25 kg.'),
        },
      ),
      sort(
        b('Sort each press statement into Confirmed / Decided fact or Conditional / Restricted.', 'Classez : Fait établi / décidé ou Conditionnel / restreint.'),
        [b('Confirmed / Decided fact', 'Fait établi / décidé'), b('Conditional / Restricted', 'Conditionnel / restreint')],
        [
          ['La première serre a été inaugurée mardi à Sherbrooke', 0],
          ['Une seconde serre dépend des rendements d’hiver', 1],
          ['La navette reprend du service samedi à 7 h', 0],
          ['Vélos électriques de plus de 25 kg refusés à bord', 1],
          ['Trois banques alimentaires reçoivent des légumes frais', 0],
          ['Traversée gratuite réservée aux détenteurs d’un abonnement mensuel', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['financé à moitié', b('half-funded', 'payé à 50 % par cette source')],
          ['être à l’étude', b('to be under review / planned', 'être en phase d’examen avant décision')],
          ['reprendre du service', b('to resume operations', 'redémarrer après une interruption')],
          ['s’avérer concluant', b('to prove successful', 'donner un bon résultat concret')],
          ['un détenteur d’abonnement', b('a pass holder', 'personne titulaire d’un titre de transport')],
        ],
      ),
      gap(
        P.completeText,
        'Après une pause technique, la navette ___ du service samedi. Un deuxième projet est encore à l’___ et verra le jour si les tests s’avèrent ___ .',
        [['reprendra'], ['étude'], ['concluants']],
        {
          choices: [
            ['reprendra', 'inaugurera', 'cultivera'],
            ['étude', 'affluence', 'rivière'],
            ['concluants', 'gratuits', 'annuels'],
          ],
          explain: b('Reprendra du service (will resume service), à l’étude (under study), concluants (conclusive/successful).', '« Reprendra du service », « à l’étude », « s’avèrent concluants ».'),
        },
      ),
      ord(
        P.order,
        'Une seconde serre est déjà à l’étude pour l’automne prochain.',
        {
          tr: b('A second greenhouse is already under study for next autumn.', 'Une seconde serre est déjà à l’étude pour l’automne prochain.'),
          extra: ['jamais'],
          explain: b('Subject (Une seconde serre) + est déjà + à l’étude + time (pour l’automne prochain).', 'Locution journalistique fréquente : « être déjà à l’étude pour… ».'),
        },
      ),
      mc(
        P.read,
        [
          b('High water levels on the Ottawa River.', 'Le niveau élevé de la rivière des Outaouais.'),
          b('A shortage of boat drivers during winter.', 'Une pénurie de pilotes pendant l’hiver.'),
          b('An electrical fire on board one of the shuttles.', 'Un incendie électrique à bord d’une navette.'),
          b('Complaints from cyclists about bike racks.', 'Des plaintes de cyclistes sur les porte-vélos.'),
        ],
        {
          fr: 'Dans DOC_BREVE_OUTAOUAIS, qu’est-ce qui avait causé l’arrêt de la navette pendant trois semaines ?',
          explain: b('"Due au niveau élevé de la rivière des Outaouais" identifies the cause directly.', '« Due au niveau élevé de la rivière des Outaouais » explique l’interruption technique.'),
        },
      ),
      conj(
        'reprendre',
        b('Present tense (resuming service, negotiations, or work)', 'Présent (reprendre le service / le travail)'),
        [
          ['je', 'reprends'],
          ['tu', 'reprends'],
          ['il / elle', 'reprend'],
          ['nous', 'reprenons'],
          ['vous', 'reprenez'],
          ['ils / elles', 'reprennent'],
        ],
        {
          given: [0, 3],
          explain: b('Like prendre: single n in nous reprenons, double nn in ils reprennent (no d in plural!).', 'Comme prendre : le d disparaît au pluriel et on double le n à « ils reprennent ».'),
        },
      ),
    ],
    [
      b('In local briefs, separate what has already opened ("a inauguré") from future ideas ("à l’étude si…").', 'Distinguez ce qui vient d’ouvrir (« a inauguré ») de ce qui reste hypothétique (« à l’étude si… »).'),
      b('Check who qualifies for freebies ("gratuites pour les détenteurs de…"): distractors generalize free access to everyone.', 'Vérifiez à qui profite la gratuité (« détenteurs d’un abonnement »), car les pièges l’étendent à tout le monde.'),
      b('Notice why a service paused ("due au niveau élevé") separately from a new permanent rule ("ne peuvent plus embarquer").', 'Séparez la cause d’une pause passée de la nouvelle règle permanente qui s’applique à la reprise.'),
      b('Look at funding splits ("à moitié par la Ville et pour le reste par des dons") when checking budget questions.', 'Relevez la répartition du financement (« à moitié par…, pour le reste par… »).'),
    ],
    [
      ['une brève (de presse)', b('a short news brief', 'court article résumant une information locale')],
      ['être à l’étude', b('to be under consideration', 'être analysé avant décision finale')],
      ['s’avérer concluant', b('to prove successful', 'donner des résultats positifs')],
      ['reprendre du service', b('to resume service', 'recommencer à circuler ou fonctionner')],
      ['un détenteur', b('a holder (of a pass/card)', 'personne qui possède officiellement un titre')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-09-l2-causes-hedging-journalistic-conditional', 'tef26-ce-09-l2-causes-et-conditionnel-presse'],
    b('Causes, outcomes & journalistic conditional', 'Causes, bilans et conditionnel journalistique'),
    b('Catch unconfirmed causes written in the conditional ("aurait provoqué"), separate human injury vs property loss, and trace multi-factor delays.', 'Repérer le conditionnel d’hypothèse (« aurait provoqué »), distinguer dégâts humains et matériels, et suivre les retards multi-causes.'),
    [
      b('Recognize that "aurait provoqué" or "selon les premiers éléments" signals an unverified cause, not proof', 'Comprendre que « aurait provoqué » signale une hypothèse non encore confirmée'),
      b('Separate zero casualties ("aucun blessé") from temporary business closures in fait-divers briefs', 'Distinguer absence de blessés, préservation des marchandises et fermeture temporaire'),
      b('Track multiple causes and compensating measures ("Malgré ce report… saluent un fonds d’aide")', 'Identifier causes multiples et mesures compensatoires dans les articles d’infrastructure'),
    ],
    12,
    [
      trap(
        b('The "Journalistic Conditional" trap ("aurait provoqué")', 'Le piège du conditionnel journalistique (« aurait provoqué »)'),
        b(
          'In French news writing, the **past conditional** (`aurait provoqué`, `serait dû à`, `aurait détourné`) ALWAYS means **alleged / suspected / not yet legally proven**! When a TEF question asks *"Is it proven that the fridge caused the fire?"*, choosing *"Yes, investigators confirmed it"* is a classic trap: the true answer is *"Investigators suspect it based on initial findings"*!',
          'En français de presse, le **conditionnel passé** (`aurait provoqué`, `serait dû à`) signifie toujours **hypothèse probable / non encore confirmée** ! Si une question demande *"Quelle est la certitude sur l’origine du feu ?"*, répondre *"C’est officiellement prouvé"* est un piège classique : il s’agit seulement d’une **piste probable selon les premiers éléments** !',
        ),
      ),
      tip(
        b('Cause, consequence & balance phrases in local journalism', 'Tournures de cause, bilan et compensation dans la presse'),
        b(
          '• **Aucun blessé n’est à déplorer** = zero injuries (even if smoke/closure occurred!).\n• **Selon les premiers éléments** = preliminary findings (not final verdict).\n• **Saluer une initiative / une aide** = to welcome / praise a measure.\n• **Pénurie de + nom** = shortage of skilled workers or supplies.',
          '• **Aucun blessé n’est à déplorer** = zéro blessé malgré l’incident.\n• **Selon les premiers éléments** = constat provisoire, pas conclusion définitive.\n• **Saluer une mesure** = accueillir favorablement une décision.\n• **Pénurie de** = manque important (de personnel qualifié, de matériel).',
        ),
      ),
      flash(
        b('Press incident & urban-project vocabulary', 'Vocabulaire des faits divers et chantiers'),
        [
          ['un sinistre', b('an accident / fire / damage incident', 'événement grave causant des dégâts (incendie, fuite)')],
          ['aucun blessé à déplorer', b('no injuries reported', 'personne n’a été blessé')],
          ['un court-circuit', b('an electrical short circuit', 'incident électrique pouvant causer un incendie')],
          ['une pénurie de', b('a shortage of', 'manque grave de main-d’œuvre ou de ressources')],
          ['un décalage / un report', b('a scheduling delay / postponement', 'retard par rapport au calendrier prévu')],
          ['saluer une initiative', b('to welcome / praise a move', 'approuver publiquement une bonne mesure')],
        ],
      ),
      doc(
        DOC_BREVE_TOULOUSE,
        b('What can readers conclude with certainty from the Toulouse covered-market brief?', 'Que peut-on affirmer avec certitude après la lecture de cette brève toulousaine ?'),
        [
          b('Nobody was hurt, food stalls were unharmed, and the hall stays closed until Friday morning while an electrical short is suspected.', 'Il n’y a aucun blessé ni dégât sur les étals, la halle ferme jusqu’à vendredi matin et un court-circuit est soupçonné.'),
          b('It is 100 % proven that an arsonist started the fire inside the food stalls.', 'Il est prouvé à 100 % qu’un acte volontaire a détruit les étals alimentaires.'),
          b('Twelve merchants were injured during the 5:30 a.m. evacuation.', 'Douze commerçants ont été blessés lors de l’évacuation de 5 h 30.'),
          b('The market will remain closed permanently because the building burned down.', 'Le marché ferme définitivement car toute la halle a brûlé.'),
        ],
        {
          explain: b('"Aucun blessé" + "aucun dégât" on food stalls + closure until Friday morning for inspection, while "aurait provoqué" marks the short circuit as probable/suspected rather than finally proven.', 'Zéro blessé, zéro dégât sur les étals et fermeture limitée à vendredi matin ; le conditionnel « aurait provoqué » montre que le court-circuit reste une hypothèse initiale.'),
        },
      ),
      doc(
        DOC_BREVE_MONTREAL_METRO,
        b('In Montreal, why did the Blue Line tunnel start shift to September, and how do local merchants react?', 'À Montréal, pourquoi le percement de la ligne bleue est-il décalé à septembre, et comment réagissent les commerçants ?'),
        [
          b('Unmapped underground pipes and a welder shortage caused the 4-month delay, yet merchants welcome the monthly compensation fund.', 'Des conduites non répertoriées et un manque de soudeurs expliquent les 4 mois de retard, mais les commerçants saluent le fonds d’aide mensuel.'),
          b('Budget cuts cancelled the eastern Montreal extension permanently.', 'Des coupes budgétaires ont annulé définitivement le prolongement.'),
          b('Shopkeepers along Rue Jean-Talon protested angrily against the financial aid.', 'Les commerçants de la rue Jean-Talon rejettent le fonds d’aide mensuel.'),
          b('Tunnel drilling began in spring on schedule thanks to extra welders.', 'Le percement a démarré comme prévu au printemps grâce à de nouveaux soudeurs.'),
        ],
        {
          explain: b('Two causes: unmapped pipes ("non répertoriées") + welder shortage ("pénurie de soudeurs"); despite the 4-month shift, merchants welcome ("saluent") the monthly relief fund.', 'Deux causes (conduites non répertoriées + pénurie de soudeurs) entraînent 4 mois de décalage, mais les commerçants « saluent » le fonds d’aide mensuel.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('Journalists state a likely suspicion not yet officially confirmed as fact.', 'Le journal rapporte une cause probable non encore confirmée officiellement.'),
          b('The old refrigerator definitely exploded in front of eyewitnesses.', 'L’ancien réfrigérateur a explosé de manière certaine devant des témoins.'),
          b('The firefighters refused to inspect the building after 5:30 a.m.', 'Les pompiers ont refusé d’inspecter la halle après 5 h 30.'),
          b('The market traders repaired the fridge themselves last Thursday.', 'Les commerçants ont réparé l’appareil eux-mêmes jeudi.'),
        ],
        {
          fr: 'Dans DOC_BREVE_TOULOUSE, que montre le temps verbal dans « un court-circuit […] aurait provoqué le sinistre » ?',
          explain: b('French press uses the past conditional ("aurait + participle") specifically to avoid stating unconfirmed claims as established facts.', 'Le conditionnel passé journalistique (« aurait provoqué ») signale une information encore non vérifiée ou provisoire.'),
        },
      ),
      gap(
        P.completeText,
        'Grâce aux pompiers, aucun blessé n’est à ___ . En revanche, une ___ de techniciens explique ce ___ de quatre mois sur le chantier.',
        [['déplorer'], ['pénurie'], ['décalage']],
        {
          choices: [
            ['déplorer', 'saluer', 'répertorier'],
            ['pénurie', 'évacuation', 'vérification'],
            ['décalage', 'court-circuit', 'fonds'],
          ],
          explain: b('Aucun blessé n’est à déplorer (no injuries to mourn), pénurie de techniciens (shortage), décalage de quatre mois (4-month delay).', '« Aucun blessé n’est à déplorer », « pénurie de techniciens », « décalage de quatre mois ».'),
        },
      ),
      sort(
        b('Sort each headline or line into Proven / Confirmed fact or Allegation / Unconfirmed hypothesis.', 'Classez : Fait établi / certain ou Hypothèse / information non confirmée.'),
        [b('Proven / Confirmed fact', 'Fait établi / certain'), b('Allegation / Unconfirmed', 'Hypothèse / non confirmée')],
        [
          ['Aucun dégât n’a touché les étals du marché', 0],
          ['Une fuite de gaz aurait déclenché l’alarme', 1],
          ['Le chantier débutera finalement en septembre', 0],
          ['Le conducteur roulerait sans permis selon des témoins', 1],
          ['La halle rouvre vendredi matin après contrôle', 0],
          ['Selon les premiers éléments, un appareil serait en cause', 1],
        ],
      ),
      ord(
        P.order,
        'Un incident électrique aurait provoqué l’évacuation préventive du bâtiment.',
        {
          tr: b('An electrical incident reportedly caused the preventive evacuation of the building.', 'Un incident électrique aurait provoqué l’évacuation préventive du bâtiment.'),
          extra: ['jamais'],
          explain: b('Subject (Un incident électrique) + past conditional (aurait provoqué) + object (l’évacuation préventive du bâtiment).', 'Le conditionnel passé « aurait provoqué » traduit l’anglais « reportedly caused ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['aurait provoqué', b('reportedly / allegedly caused', 'pourrait être la cause (non confirmé)')],
          ['non répertorié', b('unlisted / unmapped', 'absent des plans ou registres officiels')],
          ['préventive', b('precautionary / preventive', 'faite par prudence avant tout danger grave')],
          ['compenser', b('to offset / make up for', 'équilibrer une perte par une aide')],
          ['le maître d’œuvre', b('lead project contractor', 'responsable technique qui dirige un chantier')],
        ],
      ),
      dict(
        'Aucun blessé n’est à déplorer malgré l’évacuation matinale du marché.',
        {
          voice: 'f2',
          hint: b('Watch "blessé" (masculine agreement with Aucun) and circumflex-free "déplorer".', '« Aucun blessé » reste au masculin singulier ; attention à « malgré ».'),
        },
      ),
    ],
    [
      b('Whenever a news article uses past conditional ("aurait provoqué", "serait dû à"), treat the cause as probable/unconfirmed, NEVER proven.', 'Dès qu’un article emploie le conditionnel passé (« aurait provoqué »), considérez la cause comme probable mais non confirmée.'),
      b('Watch "Aucun blessé n’est à déplorer" and "aucun dégât": TEF distractors often invent casualties or destroyed goods.', 'Repérez « aucun blessé n’est à déplorer » : les distracteurs inventent souvent des victimes ou destructions.'),
      b('Look for "Malgré" + "saluent" to spot when stakeholders support compensation despite a frustrating delay.', 'Suivez « Malgré » + « saluent » pour repérer l’approbation d’une compensation malgré un retard.'),
      b('Understand "pénurie de" (shortage) and "non répertorié" (unlisted/unmapped) as frequent infrastructure delay causes.', 'Retenez « pénurie de » et « non répertorié » comme causes fréquentes de retard de chantier.'),
    ],
    [
      ['aurait provoqué', b('allegedly / reportedly caused', 'cause probable non confirmée officiellement')],
      ['à déplorer', b('to report / lament (losses, injuries)', 'à regretter (blessés ou dégâts)')],
      ['une pénurie', b('a shortage', 'manque important de personnel ou de biens')],
      ['non répertorié', b('unmapped / unlisted', 'qui ne figurait pas sur les plans')],
      ['saluer', b('to welcome / commend', 'approuver publiquement une mesure')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-09-l3-regional-economy-civic-features', 'tef26-ce-09-l3-economie-locale-et-debats'],
    b('Regional economy & balanced press features', 'Économie locale et dossiers équilibrés'),
    b('Decode balanced regional features ("Si…, certains regrettent…") across Gaspésie tourism and Strasbourg transit under timed exam clocks.', 'Décoder les dossiers nuancés (« Si…, certains regrettent… ») sur la Gaspésie et Strasbourg en temps limité.'),
    [
      b('Spot the "Si [positive stat], [limitation or complaint]" structure in B1 regional reporting', 'Maîtriser la structure « Si [succès], [frein ou critique] » dans les articles B1'),
      b('Separate enthusiastic user reactions from parking or staffing concerns on the same project', 'Distinguer satisfaction des usagers et réserves des commerçants ou riverains'),
      b('Discuss contrasting points of view clearly in a follow-up reading-club dialogue', 'Résumer arguments pour et réserves dans un dialogue de lecture de presse'),
    ],
    13,
    [
      exam(
        b('Reading balanced "Si…, …" press features in 45 seconds', 'Décoder la structure « Si…, … » en 45 secondes'),
        b(
          'When **Si** opens a press sentence (`Si le taux d’occupation a progressé de 18 %, plusieurs restaurateurs hésitent…` or `Si les usagers se félicitent…, certains riverains regrettent…`), **Si does NOT mean "if"**! It means **"While / Even though"**, introducing **good news in clause 1** and **a remaining obstacle or complaint in clause 2**!',
          'En tête d’article, **Si** (`Si le taux a progressé de 18 %, plusieurs hésitent…` ou `Si les usagers se félicitent…, certains regrettent…`) ne veut **PAS dire « à condition que »** ! Ce **Si d’opposition** signifie **« Bien que / Même si »** : il oppose un point positif puis une réserve clé !',
        ),
      ),
      doc(
        DOC_DOSSIER_GASPESIE,
        b('Despite an 18 % rise in winter hotel occupancy in Gaspésie, why do some restaurants stay closed off-season?', 'Malgré la hausse de 18 % des nuitées d’hiver en Gaspésie, pourquoi certains restaurants restent-ils fermés hors saison ?'),
        [
          b('They lack local staff available to work during the winter months.', 'Par manque de personnel disponible sur place pendant l’hiver.'),
          b('Tourists refuse to visit coastal inns between November and March.', 'Les touristes refusent de fréquenter les auberges entre novembre et mars.'),
          b('Municipal snowplows block access to all snowshoeing trails.', 'Le déneigement ferme l’accès aux sentiers de raquette.'),
          b('Winter occupancy actually dropped by 18 % over two years.', 'Le taux d’occupation hivernal a baissé de 18 % en deux ans.'),
        ],
        {
          timer: 45,
          explain: b('Occupancy rose 18 %, YET restaurateurs hesitate to stay open "faute de personnel disponible sur place pendant l’hiver" (for lack of local winter staff).', 'Malgré la hausse de 18 %, la pénurie de personnel local l’hiver freine l’ouverture des restaurants (« faute de personnel disponible »).'),
        },
      ),
      doc(
        DOC_TRAM_STRASBOURG,
        b('How do riders and Avenue des Vosges residents view Strasbourg’s new northern tram line?', 'Comment usagers et riverains de l’avenue des Vosges perçoivent-ils la nouvelle ligne de tramway ?'),
        [
          b('Riders celebrate cutting university travel time in half, whereas some residents regret losing 40 street parking spaces.', 'Les usagers se félicitent d’un trajet réduit de moitié vers l’université, tandis que des riverains regrettent 40 places de parking supprimées.'),
          b('Everyone in Strasbourg opposes the tramway because it took 14 months to build.', 'Tous les habitants rejettent le tramway à cause des 14 mois de travaux.'),
          b('Travel time to the university campus actually doubled after Monday.', 'Le temps de trajet vers le pôle universitaire a doublé lundi.'),
          b('Forty new street parking spots were added on Avenue des Vosges.', 'Quarante places de stationnement en surface ont été ajoutées avenue des Vosges.'),
        ],
        {
          timer: 45,
          explain: b('Transit riders applaud halved commute times ("se félicitent d’un temps de trajet réduit de moitié"), while some residents regret losing 40 parking spots.', 'Les usagers apprécient le trajet divisé par deux, mais des riverains regrettent la suppression de 40 places en surface.'),
        },
      ),
      mc(
        P.choose,
        [
          b('Encouraging winter hotel growth tempered by a seasonal staffing shortage.', 'Une progression encourageante du tourisme d’hiver freinée par un manque de main-d’œuvre.'),
          b('Total collapse of summer hotels across eastern Québec.', 'Un effondrement total de l’hôtellerie estivale en Gaspésie.'),
          b('A municipal ban on winter sports along the coast.', 'Une interdiction municipale des sports d’hiver sur la côte.'),
          b('An official plan to close hotels between June and September.', 'Un projet visant à fermer les hôtels entre juin et septembre.'),
        ],
        {
          fr: 'Quel résumé décrit le mieux le ton général de DOC_DOSSIER_GASPESIE ?',
          explain: b('The article balances positive winter growth (+18 % occupancy) with a concrete constraint (seasonal staffing shortage).', 'L’article présente un bilan nuancé : succès croissant de l’hiver (+18 %), mais manque de personnel en restauration.'),
        },
      ),
      dlg(
        b('Discussing the regional newspaper at lunch', 'Échange autour du journal régional'),
        b('Two colleagues in Ottawa-Gatineau compare notes on local transit and seasonal tourism articles.', 'Deux collègues commentent les articles d’actualité régionale pendant la pause déjeuner.'),
        [['Clara', 'f'], ['Nabil', 'm']],
        [
          [0, 'Tu as lu l’article sur le tramway à Strasbourg ? Les étudiants gagnent deux fois plus de temps vers le campus !', 'Did you read the Strasbourg tram article? Students cut their commute to campus in half!'],
          [1, 'Oui, les usagers ont l’air ravis, mais l’article montre aussi un bémol pour certains habitants du quartier.', 'Yes, riders look delighted, yet the article also shows a downside for some local residents.'],
          [0, {
            options: [
              'Exactement : des riverains de l’avenue des Vosges déplorent la perte de quarante places de stationnement.',
              'Oui, le chantier est arrêté parce que le tramway va deux fois moins vite.',
              'Non, personne n’a exprimé la moindre critique dans le journal.',
            ],
            explain: b('DOC_TRAM_STRASBOURG pairs user praise ("se félicitent") with resident criticism over 40 removed street parking spots.', 'L’article associe la satisfaction des usagers à la critique des riverains concernant les 40 places de parking supprimées.'),
          }],
          [1, 'C’est toujours pareil dans la presse locale : un progrès collectif et un ajustement sur le terrain.', 'That is always the case in local press: collective progress paired with a local trade-off.'],
        ],
      ),
      dict(
        'Les associations d’usagers se félicitent d’un temps de trajet réduit de moitié.',
        {
          voice: 'f',
          hint: b('Watch plural "associations d’usagers" and past participle "réduit".', 'Accordez « associations » au pluriel ; « réduit » s’accorde avec « temps ».'),
        },
      ),
      gap(
        P.completeText,
        '___ le taux d’occupation a progressé, certains hôtels manquent de personnel ___ saison. En ville, des ___ regrettent la perte de places en ___ .',
        [['Si'], ['hors'], ['riverains'], ['surface']],
        {
          choices: [
            ['Si', 'Car', 'Donc'],
            ['hors', 'depuis', 'sans'],
            ['riverains', 'taux', 'sentiers'],
            ['surface', 'chantier', 'raquette'],
          ],
          explain: b('Oppositional "Si" (= even though), hors saison (off-season), riverains (local residents), stationnement en surface (street-level parking).', '« Si » d’opposition, « hors saison », « riverains », « en surface ».'),
        },
      ),
      sort(
        b('Sort each phrase from the two articles into Positive outcome / Support or Obstacle / Criticism.', 'Classez : Aspect positif / Soutien ou Obstacle / Critique.'),
        [b('Positive outcome / Support', 'Aspect positif / Soutien'), b('Obstacle / Criticism', 'Obstacle / Critique')],
        [
          ['Taux d’occupation hivernal en hausse de 18 %', 0],
          ['Faute de personnel disponible en hiver', 1],
          ['Temps de trajet vers l’université réduit de moitié', 0],
          ['Suppression de 40 places de stationnement', 1],
          ['Associations d’usagers satisfaites de la ligne', 0],
          ['Restaurateurs hésitant à rester ouverts', 1],
        ],
      ),
      ord(
        P.order,
        'Certains riverains regrettent la suppression de quarante places de stationnement.',
        {
          tr: b('Some local residents regret the removal of forty parking spaces.', 'Certains riverains regrettent la suppression de quarante places de stationnement.'),
          extra: ['félicitent'],
          explain: b('Subject (Certains riverains) + regrettent + noun phrase (la suppression de quarante places de stationnement).', 'Note : « quarante » est invariable, sans -s final.'),
        },
      ),
      pairs(
        P.match,
        [
          ['les riverains', b('local street residents / neighbours', 'habitants vivant le long de la rue concernée')],
          ['se féliciter de', b('to welcome / be pleased with', 'se réjouir vivement d’un résultat')],
          ['hors saison', b('off-season (outside peak months)', 'en dehors des mois touristiques habituels')],
          ['le taux d’occupation', b('occupancy rate (hotels)', 'pourcentage de chambres occupées')],
          ['un bémol', b('a drawback / caveat', 'petite réserve atténuant un bilan positif')],
        ],
      ),
      say(
        'Si le bilan touristique progresse, le manque de personnel freine encore l’ouverture en hiver.',
        b('Although tourism figures are rising, staff shortages still slow winter openings.', 'Si le bilan touristique progresse, le manque de personnel freine encore l’ouverture en hiver.'),
        { tip: b('Pause briefly at the comma to highlight the contrast introduced by opening "Si".', 'Marquez une pause à la virgule pour souligner l’opposition du « Si » initial.') },
      ),
    ],
    [
      b('Sentence-initial "Si [clause], [contrasting clause]" in press writing means "While / Even though", NOT a conditional "if".', 'En tête de phrase journalistique, « Si…, … » signifie « Bien que / Alors que », et non une condition.'),
      b('Contrast stakeholder groups carefully: "associations d’usagers" (happy riders) vs "riverains" (parking concerns).', 'Distinguez bien les acteurs cités : associations d’usagers (pour) contre riverains (réserves).'),
      b('Spot "hors saison" (off-season) and "en surface" (street-level) as precise contextual qualifiers.', 'Repérez les précisions temporelles ou spatiales comme « hors saison » et « en surface ».'),
      b('Reject options that exaggerate one side of a balanced article ("everyone hates the project").', 'Éliminez les options extrêmes qui oublient un côté du bilan (« tout le monde rejette le projet »).'),
    ],
    [
      ['les riverains (m.)', b('local street residents', 'habitants bordant une rue ou un chantier')],
      ['se féliciter de', b('to welcome / applaud', 'exprimer sa satisfaction devant un résultat')],
      ['le taux d’occupation', b('occupancy rate', 'part des lits ou places occupés')],
      ['hors saison', b('off-season', 'en dehors de la haute période touristique')],
      ['en surface', b('at street / ground level', 'en voirie extérieure (hors parking souterrain)')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-09-l4-headlines-nuanced-features', 'tef26-ce-09-l4-titres-et-nuances-locales'],
    b('Headlines, verified data & subtle criticisms', 'Titres exacts, chiffres et réserves'),
    b('Match articles to accurate non-exaggerated headlines, track comparative costs, and weigh environmental benefits against upkeep demands.', 'Associer le juste titre sans exagération, vérifier les écarts de prix et peser gains écologiques contre entretien.'),
    [
      b('Reject clickbait or sweeping headlines in favour of accurate balanced summaries', 'Écarter les titres sensationnalistes au profit de titres fidèles et nuancés'),
      b('Catch cost comparisons ("supérieurs de 15 % à ceux des grands centres") and maintenance trade-offs', 'Repérer comparaisons tarifaires (« supérieurs de 15 % ») et contraintes d’entretien'),
      b('Use accurate verbs of regional reporting (raccorder, signaler, atténuer)', 'Maîtriser le vocabulaire précis des dossiers techniques et écologiques'),
    ],
    13,
    [
      tip(
        b('How TEF tests "Which headline fits this article best?"', 'Comment choisir le bon titre d’article au TEF B1'),
        b(
          'A valid TEF headline captures **BOTH halves** of a short feature without inventing extremes:\n• **Too extreme**: *"Rural Québec finally gets free internet"* (false: prices are 15 % higher!).\n• **Too narrow**: *"Farmers dislike winter storms"* (misses the core 1 800-home fibre hookup!).\n• **Just right**: *"Fibre arrives in rural Saguenay, though monthly rates stay higher"* (fact + caveat!).',
          'Un bon titre au TEF couvre **les deux versants** de l’article sans exagérer :\n• **Trop extrême** : *« Internet devient gratuit dans le Saguenay »* (faux : tarifs 15 % plus élevés !).\n• **Trop étroit** : *« Les tempêtes dérangent les agriculteurs »* (manque le raccordement des 1 800 foyers !).\n• **Juste** : *« La fibre arrive au Saguenay rural, malgré des tarifs plus élevés »* (fait + nuance !).',
        ),
      ),
      flash(
        b('Regional technology & urban-climate vocabulary', 'Vocabulaire numérique rural et climat urbain'),
        [
          ['raccorder à', b('to hook up / connect to (a network)', 'relier un foyer à un réseau d’eau, fibre ou électricité')],
          ['mettre fin à', b('to put an end to', 'arrêter durablement un problème')],
          ['un écart', b('a gap / difference', 'différence mesurée entre deux chiffres')],
          ['un pic de chaleur', b('a heat peak / heatwave spike', 'moment où la température atteint un maximum')],
          ['un besoin accru de', b('an increased need for', 'demande plus importante de travail ou ressource')],
          ['en revanche', b('on the other hand / however', 'à l’opposé, pour nuancer')],
        ],
      ),
      doc(
        DOC_FIBRE_QUEBEC,
        b('Which headline accurately captures BOTH the progress and the concern in the Saguenay fibre article?', 'Quel titre reflète fidèlement à la fois l’avancée et la réserve exprimée dans cet article ?'),
        [
          b('1 800 rural Saguenay homes gain reliable fibre access, though prices remain above city rates.', '1 800 foyers ruraux du Saguenay raccordés à la fibre, malgré des tarifs supérieurs aux villes.'),
          b('High-speed fibre reaches Saguenay farms at half the price paid in large cities.', 'La fibre haute vitesse arrive dans le Saguenay à moitié prix par rapport aux villes.'),
          b('Rural families reject optical fibre after two years of winter outages.', 'Les familles rurales refusent la fibre après deux ans de pannes hivernales.'),
          b('Internet connections fail every time a winter storm hits Saguenay homes.', 'Les connexions coupent désormais à chaque tempête hivernale au Saguenay.'),
        ],
        {
          timer: 45,
          explain: b('1 800 homes connected ("raccordés") ending storm outages, balanced by "Toutefois" pointing to rates 15 % higher than major urban centres.', '1 800 foyers raccordés mettant fin aux coupures, mais tarifs supérieurs de 15 % aux grands centres urbains.'),
        },
      ),
      doc(
        DOC_ILOTS_LYON,
        b('In Lyon’s shaded schoolyards, what concrete cooling result was measured, and what new task did staff report?', 'À Lyon, quel effet mesuré apportent les cours végétalisées, et quelle contrainte signalent les agents ?'),
        [
          b('Temperatures dropped by up to 4 degrees during July heat spikes, yet staff face more frequent watering and sweeping.', 'Jusqu’à quatre degrés en moins lors des pics de juillet, mais davantage d’arrosage et de balayage hebdomadaire.'),
          b('Temperatures dropped by 25 degrees, eliminating all school cleaning work.', 'La température baisse de 25 degrés et supprime tout nettoyage.'),
          b('Wood chips warmed the schoolyards by 4 degrees compared with asphalt.', 'Les copeaux chauffent la cour de 4 degrés de plus que l’asphalte.'),
          b('Maintenance workers refused to plant fruit trees in 25 schools.', 'Les agents ont refusé de planter des arbres fruitiers dans 25 écoles.'),
        ],
        {
          timer: 45,
          explain: b('25 schoolyards converted; thermal readings show up to 4 degrees cooler in July peaks, while "En revanche" notes increased watering and weekly sweeping.', 'Écart allant jusqu’à 4 degrés en moins en juillet, mais besoin accru d’arrosage et de balayage chaque semaine.'),
        },
      ),
      mc(
        P.choose,
        [
          b('More watering and weekly sweeping by school maintenance workers.', 'Davantage d’arrosage et de balayage chaque semaine pour les agents.'),
          b('Replacing all wood chips back with dark asphalt next summer.', 'Remettre de l’asphalte noir partout dès l’été prochain.'),
          b('Cutting down the new fruit trees during July heat spikes.', 'Couper les arbres fruitiers pendant les pics de chaleur.'),
          b('Closing the 25 schoolyards during summer months.', 'Fermer les 25 cours d’école tout l’été.'),
        ],
        {
          fr: 'Dans DOC_ILOTS_LYON, à quoi renvoie « un besoin accru d’arrosage et de balayage hebdomadaire » ?',
          explain: b('"Accru" means increased; wood chips and plants cool the yard yet require extra weekly upkeep ("hebdomadaire").', '« Besoin accru » signifie un besoin augmenté d’entretien chaque semaine (« hebdomadaire »).'),
        },
      ),
      dict(
        'Les relevés thermiques montrent un écart important lors des pics de chaleur.',
        {
          voice: 'm2',
          hint: b('Watch plural "relevés thermiques" and "chaleur" (no final -e).', 'Accord pluriel sur « relevés thermiques » ; « chaleur » est féminin sans -e final.'),
        },
      ),
      gap(
        P.completeText,
        'Près de 1 800 foyers viennent d’être ___ au réseau, mettant ___ aux coupures fréquentes. En ___ , les coûts d’entretien ont ___ cette année.',
        [['raccordés'], ['fin'], ['revanche'], ['augmenté']],
        {
          choices: [
            ['raccordés', 'signalés', 'balayés'],
            ['fin', 'écart', 'pic'],
            ['revanche', 'saison', 'surface'],
            ['augmenté', 'raccordé', 'isolé'],
          ],
          explain: b('Raccordés au réseau (connected), mettant fin à (ending), En revanche (however), ont augmenté (increased).', '« Raccordés », « mettant fin aux coupures », « En revanche », « ont augmenté ».'),
        },
      ),
      ord(
        P.order,
        'Ces nouveaux tarifs restent supérieurs à ceux des grands centres urbains.',
        {
          tr: b('These new rates remain higher than those in major urban centres.', 'Ces nouveaux tarifs restent supérieurs à ceux des grands centres urbains.'),
          extra: ['inférieurs'],
          explain: b('Subject (Ces nouveaux tarifs) + restent + supérieurs à + pronoun (ceux) + des grands centres urbains.', 'Note : « supérieurs » s’accorde au masculin pluriel avec « tarifs » ; « ceux » reprend « tarifs ».'),
        },
      ),
      conj(
        'maintenir',
        b('Present tense (maintaining local services or temperatures)', 'Présent (maintenir un service / un écart)'),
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
          explain: b('Like tenir: je maintiens, nous maintenons, ils maintiennent (double n only in 3rd plural).', 'Comme tenir : un seul n à « nous maintenons », deux n à « ils maintiennent ».'),
        },
      ),
      trap(
        b('Watch "supérieurs de 15 % à" vs "moins chers de 15 %"', 'Vérifiez toujours le sens de l’écart (« supérieurs de 15 % à »)'),
        b(
          'In TEF reading, comparatives like **supérieurs de 15 % à** (15 % higher than) or **un écart de quatre degrés en moins** (up to 4 degrees cooler) are prime targets for reversal traps! Always confirm **which direction** the number goes (*higher vs lower*) before choosing.',
          'Au TEF, les écarts chiffrés (`supérieurs de 15 % à`, `quatre degrés en moins`) sont souvent inversés dans les pièges ! Vérifiez toujours **dans quel sens** va le chiffre (*plus cher ou moins cher*, *plus frais ou plus chaud*) avant de cocher.',
        ),
      ),
    ],
    [
      b('Best-headline questions require matching the main event AND any major caveat introduced by "Toutefois" or "En revanche".', 'Pour choisir un titre fidèle, vérifiez qu’il couvre le fait principal ET la réserve après « Toutefois » ou « En revanche ».'),
      b('Notice exact comparative direction: "supérieurs de 15 %" (15 % higher) vs "quatre degrés en moins" (4 degrees cooler).', 'Contrôlez le sens des comparaisons chiffrées : « supérieurs de 15 % » contre « quatre degrés en moins ».'),
      b('"Mettre fin à" means to permanently stop a recurring problem such as storm outages.', '« Mettre fin à » exprime la suppression d’un problème récurrent.'),
      b('"Besoin accru" signals higher workload or costs, never elimination of work.', '« Besoin accru » indique une hausse de charge ou de coût, jamais une diminution.'),
    ],
    [
      ['raccorder', b('to connect / hook up', 'relier à un réseau collectif')],
      ['mettre fin à', b('to put an end to', 'faire cesser un problème')],
      ['un écart thermique', b('a temperature difference', 'différence mesurée entre deux relevés')],
      ['accru', b('increased / heightened', 'plus grand qu’auparavant')],
      ['hebdomadaire', b('weekly', 'qui revient chaque semaine')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-09-l5-devoir-note-tef', 'tef26-ce-09-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Regional Press & Briefs', 'Devoir noté type TEF : brèves et presse locale'),
    b('Pass a timed B1 TEF reading assessment across regional news from Rimouski, Marseille, Lille, Québec City, Ottawa, and a 220-word capstone press feature.', 'Réussir un devoir noté chronométré B1 sur l’actualité de Rimouski, Marseille, Lille, Québec, Ottawa et un dossier de presse complet.'),
    [
      b('Answer 8 timed B1 local-press questions within 45 to 60 seconds each', 'Résoudre 8 questions chronométrées B1 de presse locale en 45 à 60 secondes chacune'),
      b('Catch journalistic conditionals, funding sources, attendance statistics, and stakeholder nuances', 'Repérer conditionnel journalistique, sources de financement, bilans chiffrés et nuances'),
      b('Analyze a full 220-word regional press dossier accurately without falling for exaggerations', 'Analyser un dossier régional de 220 mots sans céder aux extrapolations'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Local News Briefs & Regional Features', 'Devoir noté type TEF : brèves d’actualité et dossiers régionaux'),
        b(
          '**TEF B1 Assignment Rules**: Scan the headline first, verify **who did what**, track **why / funding / numbers**, and watch conditional verbs (`aurait`, `serait`) and balance connectors (`Si…`, `Toutefois`, `En revanche`). Zero penalty on TEF CE: verify and answer every question!',
          '**Règles du devoir TEF B1** : repérez titre, **acteurs**, **causes/chiffres** et surveillez conditionnel (`aurait`, `serait`) et connecteurs d’équilibre (`Si…`, `Toutefois`, `En revanche`). Aucun point négatif au TEF CE : répondez à chaque question.',
        ),
      ),
      doc(
        {
          look: 'article',
          title: b('Le Courrier du Bas-Saint-Laurent - Bilan du festival d’hiver (Rimouski)', 'Le Courrier du Bas-Saint-Laurent - Bilan du festival d’hiver (Rimouski)'),
          text: 'CULTURE ET TOURISME\nMalgré un vent glacial samedi après-midi, la 12e édition du Festival des glaces de Rimouski a attiré 14 500 visiteurs sur trois jours, soit 2 000 personnes de plus que l’an dernier.\nLes organisateurs attribuent ce succès à la gratuité des navettes depuis les stationnements périphériques.\nEn vue de l’an prochain, le comité souhaite ajouter un espace couvert chauffé pour les familles avec jeunes enfants.',
        },
        b('What drove the attendance increase at Rimouski’s winter festival, and what improvement is planned next year?', 'Qu’est-ce qui explique la hausse de fréquentation à Rimouski, et quelle amélioration est envisagée ?'),
        [
          b('Free shuttles from outer parking lots drove record attendance (+2 000), and a heated indoor space for young families is planned.', 'La gratuité des navettes depuis les parkings périphériques explique la hausse (+2 000), et un espace couvert chauffé est souhaité.'),
          b('Warm sunny weather attracted 14 500 fewer people than last year.', 'Une météo très douce a attiré 14 500 visiteurs de moins que l’an passé.'),
          b('Organizers decided to charge for shuttles next winter to fund a new outdoor stage.', 'Les organisateurs vont rendre les navettes payantes l’an prochain.'),
          b('The festival was cancelled Saturday afternoon due to freezing winds.', 'Le festival a été annulé samedi après-midi à cause du vent glacial.'),
        ],
        {
          timer: 45,
          explain: b('14 500 visitors (+2 000 over last year) despite Saturday’s cold wind, attributed to free peripheral parking shuttles; committee wants a heated covered area next year.', '14 500 visiteurs (+2 000) grâce aux navettes gratuites ; projet d’espace couvert chauffé pour les familles l’an prochain.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('La Voix du Nord - Extension du prêt de vélos à Lille', 'La Voix du Nord - Extension du prêt de vélos à Lille'),
          text: 'MOBILITÉ ÉTUDIANTE\nLa métropole lilloise mettra 600 vélos à assistance électrique supplémentaires en location longue durée dès le 1er septembre pour les étudiants boursiers.\nL’abonnement annuel reste fixé à 35 €, entretien semestriel compris, à condition de justifier d’une inscription universitaire valide.\nLes demandes ouvriront en ligne le 10 juillet et seront traitées selon la date d’envoi du dossier complet.',
        },
        b('Who qualifies for the 35 € annual e-bike rental in Lille, and what does the fee include?', 'Qui a droit à la location annuelle à 35 € à Lille, et que comprend ce tarif ?'),
        [
          b('Scholarship university students with valid enrollment proof; semi-annual maintenance is included.', 'Les étudiants boursiers justifiant d’une inscription universitaire valide ; l’entretien semestriel est compris.'),
          b('All residents of Lille regardless of student or scholarship status.', 'Tous les habitants de Lille sans condition de bourse ni d’inscription.'),
          b('Students only if they pay an extra fee every six months for maintenance.', 'Les étudiants, mais avec un supplément payant tous les six mois pour les réparations.'),
          b('Applications are accepted only in person starting September 1.', 'Les demandes se font uniquement au guichet le 1er septembre.'),
        ],
        {
          timer: 50,
          explain: b('Reserved for scholarship students ("étudiants boursiers") with valid university registration; 35 €/year includes maintenance twice a year ("entretien semestriel compris").', 'Réservé aux étudiants boursiers avec justificatif d’inscription ; les 35 € incluent l’entretien tous les six mois.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Le Journal de Québec - Incident à l’aqueduc municipal', 'Le Journal de Québec - Incident à l’aqueduc municipal'),
          text: 'AVIS D’ACTUALITÉ\nUne baisse importante de pression d’eau a touché trois rues du quartier Limoilou jeudi matin pendant près de quatre heures.\nSelon la Ville, un bris sur une conduite ancienne datant des années 1970 aurait été aggravé par les récentes variations rapides de gel et dégel.\nLes équipes municipales ont rétabli l’alimentation à midi, mais recommandent par précaution de faire bouillir l’eau du robinet une minute jusqu’à vendredi 14 h.',
        },
        b('What should Limoilou residents do until Friday at 2 p.m. after water pressure returned at noon?', 'Que doivent faire les habitants de Limoilou jusqu’à vendredi 14 h malgré le retour de l’eau à midi ?'),
        [
          b('Boil tap water for one minute as a precaution while the suspected freeze-thaw pipe break is monitored.', 'Faire bouillir l’eau du robinet une minute par précaution après la réparation du bris suspecté.'),
          b('Stop using tap water completely because the pipe will stay broken until Friday.', 'N’utiliser aucune eau du robinet car le réseau reste coupé jusqu’à vendredi.'),
          b('Assume it is already proven 100 % that new pipes installed last year caused the failure.', 'Considérer comme prouvé qu’une conduite neuve posée l’an passé a rompu.'),
          b('Wait until Thursday midnight, after which boiling is no longer advised.', 'Attendre minuit jeudi soir, heure à laquelle l’avis d’ébullition prend fin.'),
        ],
        {
          timer: 50,
          explain: b('Water restored at noon, yet boiling tap water 1 min is advised until Friday 14:00 as a precaution; "aurait été aggravé" marks freeze-thaw as the suspected aggravating factor on a 1970s pipe.', 'L’eau est rétablie à midi mais l’ébullition d’une minute reste recommandée jusqu’à vendredi 14 h ; le gel-dégel sur une conduite des années 1970 est évoqué au conditionnel (« aurait été aggravé »).'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('La Provence - Fermeture estivale de nuit d’un tunnel marseillais', 'La Provence - Fermeture estivale de nuit d’un tunnel marseillais'),
          text: 'CIRCULATION\nAfin de moderniser le système de ventilation et l’éclairage LED, le tunnel du Vieux-Port sera fermé dans les deux sens du lundi au jeudi, uniquement entre 22 h et 5 h 30, du 6 juillet au 13 août.\nLe trafic restera entièrement normal les vendredis, samedis et dimanches, ainsi que toute la journée.\nDes itinéraires de déviation balisés guideront les poids lourds par la rocade extérieure.',
        },
        b('When will a driver find the Vieux-Port tunnel OPEN on Wednesday July 15?', 'À quel moment un automobiliste trouvera-t-il le tunnel du Vieux-Port OUVERT le mercredi 15 juillet ?'),
        [
          b('All daytime hours from 5:30 a.m. until 10:00 p.m.', 'Toute la journée entre 5 h 30 et 22 h.'),
          b('Never: it stays shut 24 hours a day from Monday to Thursday.', 'Jamais : il est fermé 24 h sur 24 du lundi au jeudi.'),
          b('Only between 10:00 p.m. and 5:30 a.m.', 'Uniquement entre 22 h et 5 h 30.'),
          b('It is closed all week except Sundays.', 'Il est fermé toute la semaine sauf le dimanche.'),
        ],
        {
          timer: 45,
          explain: b('Closure runs Mon-Thu ONLY at night ("uniquement entre 22 h et 5 h 30"), meaning daytime circulation stays completely normal!', 'La fermeture concerne uniquement les nuits de lundi à jeudi (22 h - 5 h 30) : le tunnel reste ouvert toute la journée.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Ottawa-Gatineau Express - Bilan des bibliothèques de semence', 'Ottawa-Gatineau Express - Bilan des bibliothèques de semence'),
          text: 'JARDINAGE URBAIN\nLancées dans six bibliothèques municipales de la région il y a trois ans, les grainothèques gratuites permettent à chacun d’emprunter des semences locales au printemps, puis d’en rapporter de nouvelles après la récolte.\nSi plus de 3 400 sachets ont circulé ce printemps, les responsables notent toutefois que moins d’un participant sur trois rapporte effectivement des graines à l’automne, ce qui oblige les bénévoles à compléter le stock chaque hiver.',
        },
        b('What problem faces the region’s free seed libraries despite high spring demand?', 'Quel problème rencontrent les grainothèques malgré le fort succès du printemps ?'),
        [
          b('Fewer than one-third of borrowers return seeds in autumn, forcing volunteers to replenish stocks each winter.', 'Moins d’un participant sur trois rapporte des graines à l’automne, obligeant les bénévoles à compléter le stock l’hiver.'),
          b('Fewer than 300 seed packets circulated this spring because borrowing is expensive.', 'Moins de 300 sachets ont circulé ce printemps à cause du tarif élevé.'),
          b('All six libraries decided to shut down the seed program next winter.', 'Les six bibliothèques ont décidé de fermer ce service l’hiver prochain.'),
          b('Volunteers refuse to accept locally harvested seeds in autumn.', 'Les bénévoles refusent les graines récoltées localement à l’automne.'),
        ],
        {
          timer: 50,
          explain: b('3 400 packets borrowed free, yet under 1 in 3 return seeds in fall ("moins d’un participant sur trois rapporte"), requiring volunteer restocking in winter.', 'Moins d’un participant sur trois rapporte des graines à l’automne, obligeant les bénévoles à recompléter le stock l’hiver.'),
        },
      ),
      gap(
        P.completeText,
        'Un bris sur une conduite ancienne ___ été aggravé par le gel. Les organisateurs attribuent ce succès à la ___ des navettes, ___ la météo difficile.',
        [['aurait'], ['gratuité'], ['malgré']],
        {
          choices: [
            ['aurait', 'aura', 'avait'],
            ['gratuité', 'pénurie', 'fermeture'],
            ['malgré', 'grâce à', 'selon'],
          ],
          explain: b('Journalistic conditional ("aurait été aggravé"), gratuité (free access), malgré (despite cold wind).', 'Conditionnel journalistique « aurait », « gratuité des navettes », « malgré ».'),
        },
      ),
      ord(
        P.order,
        'La circulation restera entièrement normale toute la journée pendant les travaux.',
        {
          tr: b('Traffic will remain completely normal all day during the roadworks.', 'La circulation restera entièrement normale toute la journée pendant les travaux.'),
          extra: ['bloquée'],
          explain: b('Subject (La circulation) + restera entièrement normale + time + pendant les travaux.', 'Adverbe « entièrement » avant l’adjectif « normale » (accord féminin avec circulation).'),
        },
      ),
      conj(
        'attribuer',
        b('Present tense (attributing results or blame in press writing)', 'Présent (attribuer un résultat / une cause)'),
        [
          ['je', 'attribue'],
          ['tu', 'attribues'],
          ['il / elle', 'attribue'],
          ['nous', 'attribuons'],
          ['vous', 'attribuez'],
          ['ils / elles', 'attribuent'],
        ],
        {
          given: [0, 3],
          explain: b('Regular -er verb ending in -uer: les organisateurs attribuent ce succès à…', 'Verbe en -uer : « ils attribuent » se termine en -ent (u prononcé).'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Dossier de synthèse : Réouverture de la gare patrimoniale de Lévis', 'Dossier de synthèse : Réouverture de la gare patrimoniale de Lévis'),
          text: 'PATRIMOINE ET COMMERCE LOCAL\nFermée depuis onze ans à la suite du déplacement des quais ferroviaires, l’ancienne gare en pierre de Lévis rouvrira ses portes en octobre sous la forme d’un marché public et d’une salle d’exposition permanente.\nLe chantier de restauration, d’un coût de 4,2 millions de dollars, a pris huit mois de plus que prévu en raison de la découverte d’infiltrations d’eau dans les fondations d’origine.\nToutefois, la coopérative chargée de la gestion confirme que les seize kiosques d’artisans et de producteurs locaux sont déjà tous loués avant même l’ouverture.\nSi les élus saluent un levier économique majeur pour le bord du fleuve, l’opposition municipale rappelle que le remboursement de l’emprunt pèsera sur le budget culturel pendant dix ans et réclame davantage de stationnements pour les autobus touristiques.',
        },
        b('Capstone synthesis: Which statement accurately reflects ALL four facets of the Lévis heritage-station article?', 'Synthèse : quelle proposition résume fidèlement l’ensemble du dossier sur la gare de Lévis ?'),
        [
          b('Closed for 11 years, the restored station becomes a public market and exhibition hall in October; water seepage delayed work by 8 months, all 16 local stalls are already leased, and the opposition raises loan-cost and tour-bus parking concerns.', 'Fermée depuis 11 ans, la gare devient marché public et salle d’exposition en octobre ; des infiltrations d’eau ont causé 8 mois de retard, les 16 kiosques sont déjà loués, et l’opposition critique le poids de l’emprunt et le manque de stationnement pour autobus.'),
          b('The building will reopen as an active train station in October, on budget and ahead of schedule, with several artisan stalls still empty.', 'La gare rouvrira pour les trains en octobre sans aucun retard, mais plusieurs kiosques d’artisans restent libres.'),
          b('The opposition praised the project without reserve because tour-bus parking was already tripled.', 'L’opposition applaudit le projet sans réserve grâce au triplement des places pour autobus touristiques.'),
          b('Closed for 8 years because of a fire, the station will cost 16 million dollars paid entirely by private donors.', 'Fermée depuis 8 ans après un incendie, la gare coûte 16 millions payés uniquement par des dons privés.'),
        ],
        {
          timer: 60,
          explain: b('Every fact aligns cleanly: 11-year closure -> October reopening as public market + exhibition hall; 8-month delay from foundation water seepage; all 16 stalls already rented; opposition warns about 10-year debt impact on the culture budget and wants tour-bus parking.', 'Seule la première option respecte tous les faits exacts : fermeture de 11 ans, marché + exposition en octobre, 8 mois de retard dus aux infiltrations, 16 kiosques déjà loués, et critiques de l’opposition sur l’emprunt et le stationnement des autocars.'),
        },
      ),
    ],
    [
      b('Cross-check time windows on road and tunnel closures: "uniquement entre 22 h et 5 h 30" means normal daytime traffic.', 'Contrôlez les plages horaires exactes : « uniquement entre 22 h et 5 h 30 » laisse la circulation libre toute la journée.'),
      b('Distinguish attendance growth ("+2 000 personnes") from remaining shortfalls ("moins d’un sur trois rapporte").', 'Notez à la fois les progrès chiffrés et les limites évoquées ensuite par les organisateurs.'),
      b('In regional politics features, separate what the majority/mayor praises ("saluent") from what the opposition questions ("rappelle que… et réclame…").', 'Distinguez les éloges de la majorité (« saluent ») des critiques ou demandes de l’opposition (« réclame… »).'),
      b('Verify numbers against their exact nouns (11 years closed vs 8 months delayed vs 16 stalls vs 10 years of loan repayment).', 'Rattachez chaque chiffre à son nom exact pour éviter toute confusion entre durée de fermeture, retard et nombre de kiosques.'),
    ],
    [
      ['une infiltration d’eau', b('water seepage / leak into foundations', 'pénétration lente d’eau dans un mur ou sol')],
      ['un emprunt', b('a loan / borrowing', 'somme empruntée à rembourser avec intérêts')],
      ['un levier économique', b('an economic driver / catalyst', 'facteur qui stimule l’activité locale')],
      ['un avis d’ébullition', b('a boil-water advisory', 'consigne municipale de faire bouillir l’eau')],
      ['une grainothèque', b('a free community seed library', 'lieu d’échange gratuit de semences')],
    ],
  ),
];

export default lessons;
