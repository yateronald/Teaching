import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'TEF Reading B1 "textes lacunaires" (fill-in-the-blank passages) appear across workplace emails, civic notices, and short press briefs. Guessing by vague translation wastes points on lookalike distractors. Train a systematic three-step filter: check part of speech and gender/number agreement, inspect the preposition or collocation immediately around the blank, and confirm logical polarity before choosing.',
    'Les textes lacunaires du TEF Compréhension écrite B1 apparaissent dans les courriels professionnels, avis municipaux et brèves d’actualité. Deviner au hasard fait tomber dans le piège des faux synonymes. Adoptez une méthode rigoureuse en trois temps : catégorie grammaticale et accords, préposition ou collocation voisine, puis cohérence logique du passage.',
  ),
  outcomes: [
    b('Identify required part of speech, gender, and number from surrounding determiners and verbs', 'Déterminer catégorie grammaticale, genre et nombre grâce aux mots qui encadrent le trou'),
    b('Match high-frequency French B1 verb-noun collocations and fixed prepositions', 'Maîtriser collocations verbe-nom et prépositions obligatoires (tenir compte de, recourir à)'),
    b('Eliminate false friends and wrong-register distractors inside authentic TEF gap-fill texts', 'Écarter faux amis et termes de mauvais registre dans des textes lacunaires réalistes'),
    b('Complete multi-blank B1 emails, notices, and short articles quickly under exam timing', 'Compléter courriels, avis et articles lacunaires de niveau B1 en temps limité'),
  ],
};

const DOC_LAC_EMAIL_QC: Doc = {
  look: 'email',
  title: b('Texte lacunaire - Courriel interne (Québec)', 'Texte lacunaire - Courriel interne (Québec)'),
  text: 'De : Coordination des services <coord@reseau-capitale.ca>\nObjet : Mise à jour de la procédure d’accueil\n\nBonjour à tous,\nPour répondre plus rapidement aux demandes des usagers, notre équipe a décidé de [ ___ ] un nouveau formulaire simplifié dès lundi. Merci de bien vouloir consulter le guide joint avant toute saisie.',
};

const DOC_LAC_PRESSE_LYON: Doc = {
  look: 'article',
  title: b('Texte lacunaire - Brève municipale (Lyon)', 'Texte lacunaire - Brève municipale (Lyon)'),
  text: 'MOBILITÉ DOUCE\nLa ville vient d’inaugurer trois kilomètres de voies cyclables protégées le long du Rhône. Cette installation [ ___ ] désormais aux cyclistes quotidiens de circuler en toute sécurité, même aux heures de grande affluence.',
};

const DOC_LAC_COLLOC_OTTAWA: Doc = {
  look: 'notice',
  title: b('Texte lacunaire - Avis aux usagers (Ottawa)', 'Texte lacunaire - Avis aux usagers (Ottawa)'),
  text: 'CENTRE COMMUNAUTAIRE RIDEAU\nEn raison de travaux de peinture dans le hall principal, les visiteurs sont priés de [ ___ ] preuve de patience pendant toute la semaine. Pour toute question urgente, le guichet provisoire reste ouvert à l’arrière du bâtiment.',
};

const DOC_LAC_PREPOS_MONTREAL: Doc = {
  look: 'article',
  title: b('Texte lacunaire - Chronique locale (Montréal)', 'Texte lacunaire - Chronique locale (Montréal)'),
  text: 'TRANSPORTS HIVERNAUX\nLors de sa dernière réunion, la société de transport a dû [ ___ ] compte des plaintes des usagers du secteur nord avant de modifier les horaires d’autobus du matin.',
};

const DOC_LAC_CHRONO_PISTES: Doc = {
  look: 'article',
  title: b('Texte lacunaire - Ville de Montréal (Pistes cyclables)', 'Texte lacunaire - Ville de Montréal (Pistes cyclables)'),
  text: 'ENTRETIEN D’HIVER\nAfin d’assurer le déneigement rapide du réseau blanc dès les premières chutes de neige, la municipalité a [1] des équipes supplémentaires cette saison. [2] cet effort financier important, certains tronçons étroits exigent encore un passage manuel à la pelle.',
};

const DOC_LAC_CHRONO_BORDEAUX: Doc = {
  look: 'notice',
  title: b('Texte lacunaire - Médiathèque de Bordeaux', 'Texte lacunaire - Médiathèque de Bordeaux'),
  text: 'NOUVEL HORAIRE D’ÉTÉ\n[1] de la forte hausse de fréquentation observée chaque samedi après-midi, la médiathèque élargit son accueil jusqu’à 19 h. Les abonnés pourront donc [2] de deux heures supplémentaires pour consulter les archives ou emprunter des ouvrages.',
};

const DOC_LAC_REGISTRE_BANQUE: Doc = {
  look: 'letter',
  title: b('Texte lacunaire - Avis bancaire (Montréal)', 'Texte lacunaire - Avis bancaire (Montréal)'),
  text: 'Madame, Monsieur,\nNous accusons réception de votre demande de révision tarifaire. Notre service s’[ ___ ] à étudier votre dossier sous cinq jours ouvrables et à vous transmettre une réponse écrite détaillée.',
};

const DOC_LAC_POLARITE_TRAIN: Doc = {
  look: 'article',
  title: b('Texte lacunaire - Info trafic ferroviaire', 'Texte lacunaire - Info trafic ferroviaire'),
  text: 'LIAISON QUÉBEC - MONTRÉAL\nUne panne de signalisation a perturbé le trafic ferroviaire pendant près d’une heure ce matin. [ ___ ] l’intervention rapide des techniciens a permis de rétablir la circulation avant l’heure de pointe de midi.',
};

const C = 'tef26-ce-07';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-ce-07-l1-syntax-agreement-clues', 'tef26-ce-07-l1-syntaxe-et-accords'],
    b('Syntax & agreement clues around the blank', 'Syntaxe et accords autour du trou'),
    b('Solve TEF gap-fill items systematically by checking part of speech, auxiliary structure, and gender/number before reading options.', 'Résoudre les textes lacunaires avec méthode en repérant catégorie grammaticale, construction verbale et accords avant de lire les choix.'),
    [
      b('Identify whether a blank requires an infinitive, past participle, conjugated verb, or noun', 'Déterminer si le trou attend un infinitif, un participe passé, un verbe conjugué ou un nom'),
      b('Use prepositions (de, à, par, pour) right before or after the blank to rule out 2-3 distractors fast', 'Utiliser les prépositions avant et après le trou pour éliminer 2 à 3 pièges'),
      b('Verify feminine/plural agreement across determiners, adjectives, and past participles', 'Contrôler accords en genre et en nombre entre déterminants, noms et participes'),
    ],
    12,
    [
      exam(
        b('How TEF B1 "textes lacunaires" really work', 'Comment fonctionnent les textes lacunaires au TEF B1'),
        b(
          'In TEF CE *textes lacunaires*, every blank sits inside a **grammatical slot**. Look at the 3 words immediately **before** and **after** `[ ___ ]` first: `a décidé de [ ___ ]` demands an **infinitive verb** (*mettre en place / déployer*), while `Cette installation [ ___ ] aux cyclistes de…` demands a **3rd-person singular verb taking "à"** (*permet à quelqu’un de*). Grammar kills wrong choices instantly!',
          'Dans un texte lacunaire du TEF CE, chaque trou obéit à une **contrainte syntaxique stricte**. Observez les 3 mots juste **avant** et **après** `[ ___ ]` : `a décidé de [ ___ ]` exige un **infinitif**, tandis que `Cette installation [ ___ ] aux cyclistes de…` exige un **verbe au singulier construit avec « à + quelqu’un de + infinitif »** (*permet*). La syntaxe élimine les intrus en 5 secondes !',
        ),
      ),
      card(
        b('The 3-second syntax scan before choosing', 'Le contrôle syntaxique en 3 secondes'),
        b(
          'Check these three signals around every blank:',
          'Contrôlez ces trois indices autour du trou :',
        ),
        {
          ex: [
            ['a décidé de [ ___ ] un formulaire', b('After "de" + before object: needs transitive infinitive (déployer / adopter).', 'Après « de » + COD : infinitif transitif attendu.')],
            ['Cette installation [ ___ ] aux cyclistes de circuler', b('Singular subject + "à … de": verb taking indirect object (permet).', 'Sujet singulier + « à … de » : verbe « permet ». ')],
            ['des mesures [ ___ ] rapidement', b('Feminine plural noun + adverb: feminine plural adjective/participle (adoptées).', 'Nom féminin pluriel : accord -ées obligatoire.')],
          ],
        },
      ),
      flash(
        b('Core grammatical & cohesion clues', 'Repères de cohésion grammaticale'),
        [
          ['déployer un outil', b('to roll out / deploy a tool', 'mettre un nouveau système en service')],
          ['permettre à quelqu’un de', b('to enable someone to do something', 'rendre possible une action pour quelqu’un')],
          ['avoir lieu', b('to take place', 'se dérouler à une date donnée')],
          ['parvenir à + infinitif', b('to manage / succeed in doing', 'réussir à faire malgré une difficulté')],
          ['une hausse de', b('an increase / rise in', 'augmentation mesurée de')],
          ['en vigueur', b('currently in force / active', 'officiellement applicable aujourd’hui')],
        ],
      ),
      doc(
        DOC_LAC_EMAIL_QC,
        b('Which word best completes the blank in this Quebec service email?', 'Quel mot complète exactement le trou dans ce courriel québécois ?'),
        [
          b('déployer', 'déployer'),
          b('déploiement', 'déploiement'),
          b('déployée', 'déployée'),
          b('déployons', 'déployons'),
        ],
        {
          explain: b('After "a décidé de", French strictly requires an infinitive ("déployer"), ruling out the noun ("déploiement"), participle ("déployée"), and conjugated form ("déployons").', 'Après « a décidé de », seul l’infinitif « déployer » convient grammaticalement.'),
        },
      ),
      doc(
        DOC_LAC_PRESSE_LYON,
        b('Which verb form fits the blank grammatically and logically in DOC_LAC_PRESSE_LYON?', 'Quelle forme verbale convient à la fois pour le sens et la construction dans DOC_LAC_PRESSE_LYON ?'),
        [
          b('permet', 'permet'),
          b('permettent', 'permettent'),
          b('empêche', 'empêche'),
          b('autorisent', 'autorisent'),
        ],
        {
          explain: b('"Cette installation" is singular (eliminating "permettent" and "autorisent"), and the meaning is positive safety (eliminating "empêche").', 'Le sujet « Cette installation » est singulier (élimine les pluriels) et le contexte positif exige « permet ».'),
        },
      ),
      sort(
        b('Sort each pre-blank clue into Expects an infinitive or Expects a plural noun / adjective.', 'Classez : Attend un infinitif ou Attend un nom / adjectif pluriel.'),
        [b('Expects an infinitive', 'Attend un infinitif'), b('Expects a plural noun / adjective', 'Attend un nom / adjectif pluriel')],
        [
          ['Il vient de ___ ce règlement', 0],
          ['Plusieurs mesures ___ ce mois-ci', 1],
          ['Afin de ___ les coûts', 0],
          ['Ces dossiers ___ par la direction', 1],
          ['Avant de ___ le formulaire', 0],
          ['Des usagers très ___ du service', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['décider de + inf.', b('to decide to do', 'choisir de réaliser une action')],
          ['permettre à … de', b('to allow … to', 'rendre possible pour quelqu’un')],
          ['afin de + inf.', b('in order to', 'dans le but de')],
          ['en raison de + nom', b('because of + noun', 'à cause d’un événement précis')],
          ['dès + date / nom', b('starting from / right at', 'à partir de ce moment')],
        ],
      ),
      gap(
        P.completeText,
        'Afin de ___ l’attente au guichet, la mairie a décidé de ___ deux nouveaux agents. Toutes les mesures ___ entreront en vigueur lundi.',
        [['réduire'], ['recruter'], ['annoncées']],
        {
          choices: [
            ['réduire', 'réduction', 'réduite'],
            ['recruter', 'recrutement', 'recrutons'],
            ['annoncées', 'annoncé', 'annoncer'],
          ],
          explain: b('Infinitive after "Afin de" (réduire) and "a décidé de" (recruter), plus feminine plural participle agreeing with "Toutes les mesures" (annoncées).', 'Deux infinitifs après prépositions (« réduire », « recruter ») et participe féminin pluriel « annoncées ».'),
        },
      ),
      ord(
        P.order,
        'Cette nouvelle procédure permet aux usagers de gagner du temps.',
        {
          tr: b('This new procedure allows users to save time.', 'Cette nouvelle procédure permet aux usagers de gagner du temps.'),
          extra: ['jamais'],
          explain: b('Subject (Cette nouvelle procédure) + permet + aux usagers + de gagner du temps.', 'Construction clé : « permettre à quelqu’un de + infinitif ».'),
        },
      ),
      mc(
        P.best,
        [
          b('signées', 'signées'),
          b('signé', 'signé'),
          b('signer', 'signer'),
          b('signes', 'signes'),
        ],
        {
          fr: 'Complétez : « Les attestations dûment [ ___ ] par le responsable doivent être déposées avant vendredi. »',
          explain: b('"Les attestations" is feminine plural, so the passive modifier must agree in -ées ("signées").', '« Les attestations » est féminin pluriel : accord obligatoire en « -ées » (« signées »).'),
        },
      ),
      conj(
        'permettre',
        b('Present tense (enabling actions in formal texts)', 'Présent (permettre une démarche)'),
        [
          ['je', 'permets'],
          ['tu', 'permets'],
          ['il / elle', 'permet'],
          ['nous', 'permettons'],
          ['vous', 'permettez'],
          ['ils / elles', 'permettent'],
        ],
        {
          given: [0, 3],
          explain: b('Conjugates like mettre: cette mesure permet, ces mesures permettent.', 'Comme mettre : un seul t au singulier (permet), deux t au pluriel (permettent).'),
        },
      ),
    ],
    [
      b('Check the word right before the blank first: prepositions like "de", "à", and "afin de" require an infinitive verb.', 'Observez d’abord le mot juste avant le trou : après « de », « à » ou « afin de », il faut un infinitif.'),
      b('Check subject-verb agreement right away to eliminate singular vs plural distractors.', 'Vérifiez l’accord sujet-verbe pour éliminer d’emblée les mauvais nombres.'),
      b('When an option requires "à quelqu’un de + inf." (like permettre), look after the blank for "aux … de".', 'Si la suite contient « aux … de », privilégiez un verbe à cette construction comme « permettre ».'),
      b('Match feminine plural endings (-ées, -ues) whenever a noun like "mesures" or "attestations" precedes the blank.', 'Contrôlez les accords féminins pluriels (-ées) derrière des noms comme « mesures » ou « attestations ».'),
    ],
    [
      ['déployer', b('to roll out / implement', 'mettre en service de façon organisée')],
      ['permettre à … de', b('to enable / allow … to', 'rendre possible une action')],
      ['une affluence', b('a crowd / peak attendance', 'grand nombre de personnes au même moment')],
      ['en vigueur', b('in effect / currently active', 'officiellement applicable')],
      ['dûment', b('duly / properly', 'selon les règles exactes')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-ce-07-l2-collocations-false-friends', 'tef26-ce-07-l2-collocations-et-faux-amis'],
    b('Collocations & false-friend verb traps', 'Collocations et pièges des faux amis'),
    b('Lock in essential B1 French collocations (faire preuve de, tenir compte de, prendre une mesure) and defeat English false-friend decoys.', 'Maîtriser les collocations clés du B1 (faire preuve de, tenir compte de, prendre une mesure) et déjouer les faux amis anglais.'),
    [
      b('Pair fixed verbs with exact nouns ("faire preuve de patience", "tenir compte de", "porter plainte")', 'Associer verbe et nom exacts dans les expressions figées'),
      b('Avoid English calque traps ("assister à" vs "aider", "apporter" vs "emporter", "sensible" vs "raisonnable")', 'Éviter les calques de l’anglais (« assister à » vs « aider », « sensible » vs « raisonnable »)'),
      b('Match verbs with their mandatory prepositions ("recourir à", "bénéficier de", "renoncer à")', 'Associer chaque verbe à sa préposition obligatoire (« recourir à », « bénéficier de »)'),
    ],
    12,
    [
      trap(
        b('The English-lookalike and wrong-verb collocation trap', 'Le piège du faux ami et de la fausse collocation'),
        b(
          'In TEF *textes lacunaires*, four choices often share the right grammar yet only **one** forms a real French collocation:\n• You **faites preuve de** patience (*NOT donnez / montrez preuve*).\n• You **tenez compte des** plaintes (*NOT gardez / prenez compte*).\n• **Assister à** une réunion = *attend* a meeting (**aider** = help); **actuellement** = *currently* (**en réalité** = actually).',
          'Au TEF, quatre choix peuvent être grammaticalement possibles alors qu’**un seul** respecte la collocation française :\n• On **fait preuve de** patience (*et NON donne preuve*).\n• On **tient compte des** plaintes (*et NON garde compte*).\n• **Assister à** = *être présent à* (et NON aider) ; **actuellement** = *en ce moment* (et NON en réalité).',
        ),
      ),
      tip(
        b('Preposition pairs that solve blanks instantly', 'Les duos verbe + préposition qui donnent la réponse'),
        b(
          '• **à**: *recourir à* (resort to), *assister à* (attend), *renoncer à* (give up), *s’attendre à* (expect).\n• **de**: *bénéficier de* (benefit from), *tenir compte de* (take into account), *faire preuve de* (show/demonstrate), *se charger de* (take charge of).',
          '• **à** : *recourir à*, *assister à*, *renoncer à*, *s’attendre à*.\n• **de** : *bénéficier de*, *tenir compte de*, *faire preuve de*, *se charger de*.',
        ),
      ),
      flash(
        b('Must-know B1 TEF collocations', 'Collocations incontournables du niveau B1'),
        [
          ['faire preuve de', b('to show / demonstrate (patience, courage)', 'montrer une qualité dans son comportement')],
          ['tenir compte de', b('to take into account', 'prendre en considération avant de décider')],
          ['bénéficier de', b('to benefit from / enjoy', 'profiter d’un avantage ou d’un droit')],
          ['recourir à', b('to resort to / make use of', 'utiliser une solution face à un besoin')],
          ['prendre une mesure', b('to take a measure / step', 'adopter une règle officielle')],
          ['assister à', b('to attend (a meeting, event)', 'être présent à une réunion ou un spectacle')],
        ],
      ),
      doc(
        DOC_LAC_COLLOC_OTTAWA,
        b('Which verb completes the fixed French expression "[ ___ ] preuve de patience"?', 'Quel verbe complète l’expression figée « [ ___ ] preuve de patience » ?'),
        [
          b('faire', 'faire'),
          b('donner', 'donner'),
          b('porter', 'porter'),
          b('tenir', 'tenir'),
        ],
        {
          explain: b('"Faire preuve de + quality" is an invariable French collocation meaning "to show patience/rigour".', 'La collocation figée est « faire preuve de patience » (et non donner, porter ou tenir).'),
        },
      ),
      doc(
        DOC_LAC_PREPOS_MONTREAL,
        b('Which verb completes the collocation "[ ___ ] compte des plaintes"?', 'Quel verbe complète la locution « [ ___ ] compte des plaintes » ?'),
        [
          b('tenir', 'tenir'),
          b('prendre', 'prendre'),
          b('garder', 'garder'),
          b('mettre', 'mettre'),
        ],
        {
          explain: b('"Tenir compte de" means "to take into account". ("Prendre en compte" requires "en", which is not in the sentence.)', 'On dit « tenir compte de » ; « prendre » exigerait « en » (« prendre en compte »).'),
        },
      ),
      mc(
        P.best,
        [
          b('actuellement', 'actuellement'),
          b('réellement', 'réellement'),
          b('éventuellement', 'éventuellement'),
          b('anciennement', 'anciennement'),
        ],
        {
          fr: 'Complétez : « La ligne de tramway dessert dix arrêts pour l’instant ; elle est [ ___ ] en cours de prolongement vers l’est. »',
          explain: b('"Pour l’instant" (for now) pairs with "actuellement" (currently), NOT "éventuellement" (possibly) or "anciennement" (formerly).', '« Pour l’instant » s’accorde avec « actuellement » (en ce moment) ; attention aux faux amis comme « éventuellement » (= peut-être).'),
        },
      ),
      gap(
        P.completeText,
        'Les abonnés peuvent ___ d’un tarif réduit. En cas de retard, le service devra ___ à des taxis partenaires, tout en faisant ___ de souplesse.',
        [['bénéficier'], ['recourir'], ['preuve']],
        {
          choices: [
            ['bénéficier', 'assister', 'renoncer'],
            ['recourir', 'tenir', 'porter'],
            ['preuve', 'compte', 'mesure'],
          ],
          explain: b('Bénéficier de (benefit from), recourir à (resort to), faire preuve de (show flexibility).', '« Bénéficier d’un tarif », « recourir à des taxis », « faire preuve de souplesse ».'),
        },
      ),
      sort(
        b('Sort each verb by the preposition it pairs with right after.', 'Classez chaque expression selon la préposition attendue : + à ou + de.'),
        [b('Followed by « à »', 'Suivi de « à »'), b('Followed by « de »', 'Suivi de « de »')],
        [
          ['assister ___ une réunion', 0],
          ['tenir compte ___ votre avis', 1],
          ['recourir ___ un médiateur', 0],
          ['bénéficier ___ une aide', 1],
          ['renoncer ___ un projet', 0],
          ['faire preuve ___ prudence', 1],
        ],
      ),
      ord(
        P.order,
        'La mairie tient toujours compte des remarques des habitants.',
        {
          tr: b('The town hall always takes residents’ comments into account.', 'La mairie tient toujours compte des remarques des habitants.'),
          extra: ['prend'],
          explain: b('Subject + tient + toujours + compte + des remarques des habitants.', 'Locution « tenir compte de » avec l’adverbe « toujours » entre le verbe et « compte ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['actuellement', b('currently / right now', 'en ce moment même')],
          ['éventuellement', b('possibly / if need be', 'peut-être, selon le cas')],
          ['assister à', b('to attend', 'être présent à un événement')],
          ['sensible à', b('sensitive / receptive to', 'attentif ou réactif à quelque chose')],
          ['porter plainte', b('to file a formal complaint', 'déposer une plainte officielle')],
        ],
      ),
      dict(
        'Nous tenons compte de vos suggestions pour améliorer le service.',
        {
          voice: 'm',
          hint: b('Watch "tenons" (1st plural) and plural "suggestions".', 'Attention à « tenons » et au pluriel « suggestions ».'),
        },
      ),
    ],
    [
      b('Memorize fixed verb-noun pairs as single blocks: faire preuve de, tenir compte de, porter plainte, prendre une mesure.', 'Mémorisez les collocations en bloc : faire preuve de, tenir compte de, porter plainte, prendre une mesure.'),
      b('Check whether the word after the blank is "à" or "de": it eliminates half the options right away.', 'Vérifiez si le trou précède « à » ou « de » : cette préposition élimine d’emblée la moitié des choix.'),
      b('Beware English false friends: actuellement (= currently), éventuellement (= possibly), assister à (= attend).', 'Déjouez les faux amis : actuellement (= en ce moment), éventuellement (= peut-être), assister à (= être présent).'),
      b('Distinguish "tenir compte de" (no "en") from "prendre en compte" (requires "en").', 'Ne confondez pas « tenir compte de » (sans « en ») et « prendre en compte » (avec « en »).'),
    ],
    [
      ['faire preuve de', b('to show / display', 'démontrer une qualité')],
      ['tenir compte de', b('to take into account', 'intégrer dans sa réflexion')],
      ['recourir à', b('to resort to / use', 'faire appel à un moyen ou tiers')],
      ['bénéficier de', b('to benefit from', 'profiter d’un droit ou avantage')],
      ['éventuellement', b('possibly / if applicable', 'le cas échéant, peut-être')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-ce-07-l3-timed-multi-blank-passages', 'tef26-ce-07-l3-passages-a-trous-chronometres'],
    b('Multi-blank passages under exam timing', 'Passages à plusieurs trous chronométrés'),
    b('Solve connected two-blank TEF gap texts across Montreal winter transit, Bordeaux library hours, and client-service coaching.', 'Résoudre des textes lacunaires à deux trous liés entre Montréal, Bordeaux et mises en situation.'),
    [
      b('Solve blank [1] and blank [2] together by checking cause, contrast, and sequence', 'Résoudre les trous [1] et [2] ensemble grâce aux rapports de cause, opposition et suite'),
      b('Spot concession links ("Malgré / En dépit de + noun") vs cause links ("En raison de / Compte tenu de + noun")', 'Distinguer concession (« Malgré / En dépit de ») et cause (« Compte tenu de »)'),
      b('Justify why a candidate word fits syntax and meaning in a timed coaching dialogue', 'Expliquer pourquoi un mot convient syntaxiquement et logiquement'),
    ],
    13,
    [
      exam(
        b('Solving two-blank passages in 45 seconds', 'Résoudre deux trous liés en 45 secondes'),
        b(
          'When a TEF passage contains `[1]` and `[2]`, read the **whole paragraph once** before locking either blank! In `DOC_LAC_CHRONO_PISTES`, `[1]` needs an action explaining why the city paid more (*mobilisé*), while `[2]` opens a contrast with *"still require manual shovelling"* (*Malgré cet effort*, NOT *Grâce à cet effort*!).',
          'Face à un passage à deux trous (`[1]` et `[2]`), lisez le **paragraphe complet** avant de valider ! Dans `DOC_LAC_CHRONO_PISTES`, `[1]` attend un participe d’action (*mobilisé*), tandis que `[2]` annonce un contraste avant « exigent encore un passage manuel » (*Malgré* et NON *Grâce à* !).',
        ),
      ),
      doc(
        DOC_LAC_CHRONO_PISTES,
        b('Which pair accurately fills blanks [1] and [2] in this Montreal winter bike-path brief?', 'Quelle paire complète exactement [1] et [2] dans cette brève montréalaise ?'),
        [
          b('[1] mobilisé / [2] Malgré', '[1] mobilisé / [2] Malgré'),
          b('[1] supprimé / [2] Grâce à', '[1] supprimé / [2] Grâce à'),
          b('[1] mobilisé / [2] Grâce à', '[1] mobilisé / [2] Grâce à'),
          b('[1] refusé / [2] Faute de', '[1] refusé / [2] Faute de'),
        ],
        {
          timer: 45,
          explain: b('Extra teams were deployed ("mobilisé"), yet DESPITE ("Malgré") that effort, narrow segments still need shovelling.', 'La ville a « mobilisé » des équipes ; « Malgré » cet effort, certains tronçons étroits exigent encore la pelle.'),
        },
      ),
      doc(
        DOC_LAC_CHRONO_BORDEAUX,
        b('Which pair accurately completes blanks [1] and [2] in this Bordeaux library notice?', 'Quelle paire complète exactement [1] et [2] dans cet avis de Bordeaux ?'),
        [
          b('[1] Compte tenu / [2] profiter', '[1] Compte tenu / [2] profiter'),
          b('[1] Malgré / [2] souffrir', '[1] Malgré / [2] souffrir'),
          b('[1] Faute de / [2] manquer', '[1] Faute de / [2] manquer'),
          b('[1] Compte tenu / [2] renoncer', '[1] Compte tenu / [2] renoncer'),
        ],
        {
          timer: 45,
          explain: b('"Compte tenu de" (given / in light of) + strong attendance explains why hours expand; "donc" introduces the positive result: "profiter de deux heures supplémentaires".', '« Compte tenu de » introduit la cause (hausse de fréquentation) et « donc » mène au bénéfice (« profiter de »).'),
        },
      ),
      mc(
        P.best,
        [
          b('Faute de', 'Faute de'),
          b('Grâce à', 'Grâce à'),
          b('En dépit de', 'En dépit de'),
          b('Afin de', 'Afin de'),
        ],
        {
          fr: 'Complétez : « [ ___ ] candidats qualifiés en nombre suffisant, la clinique a dû reporter l’ouverture du poste de soir. »',
          explain: b('Postponing an opening because of too few applicants requires "Faute de" (for lack of + noun without article!).', 'Le report vient d’un manque : seul « Faute de » (+ nom sans article) exprime cette cause négative.'),
        },
      ),
      dlg(
        b('TEF reading strategy debrief', 'Débriefing méthode avec votre tutrice'),
        b('You review a tricky B1 gap-fill item on a regional newsletter before moving to the next question.', 'Vous vérifiez un texte lacunaire B1 avec votre tutrice avant de valider votre réponse.'),
        [['Tutrice', 'f'], ['Candidat', 'm']],
        [
          [0, 'Dans la phrase « [ ___ ] la pluie, le marché des producteurs a attiré plus de mille visiteurs », pourquoi « En raison de » est-il faux ?', 'In "___ the rain, the farmers market drew over a thousand visitors", why is "En raison de" wrong?'],
          [1, 'Parce que la pluie décourage plutôt les sorties : il y a une opposition entre le mauvais temps et le succès du marché.', 'Because rain usually discourages going out: there is a contrast between bad weather and the market’s success.'],
          [0, {
            options: [
              'Exact ! Et comme « la pluie » est un nom, on choisit « Malgré » ou « En dépit de », pas « Bien que ».',
              'Exact ! On choisit donc « Bien que » juste devant « la pluie ».',
              'Exact ! On met « Grâce à la pluie » pour souligner le succès.',
            ],
            explain: b('Malgré / En dépit de + noun phrase ("la pluie"); Bien que requires a conjugated clause (Bien qu’il pleuve).', '« Malgré » et « En dépit de » s’emploient devant un nom (« la pluie »), alors que « Bien que » exige une phrase avec verbe.'),
          }],
          [1, 'Compris : sens logique d’abord, puis vérification du nom ou du verbe qui suit !', 'Got it: check logical direction first, then verify whether a noun or verb follows!'],
        ],
      ),
      dict(
        'Compte tenu de la forte demande, deux créneaux supplémentaires sont ouverts.',
        {
          voice: 'f2',
          hint: b('Notice invariant "Compte tenu de" and plural "créneaux supplémentaires".', '« Compte tenu de » est invariable ; attention au pluriel « créneaux supplémentaires ».'),
        },
      ),
      gap(
        P.completeText,
        '___ le gel tardif, la récolte de pommes reste abondante. ___ cette météo capricieuse, les vergers ont pu ___ d’une excellente qualité.',
        [['Malgré'], ['En dépit de'], ['bénéficier']],
        {
          choices: [
            ['Malgré', 'Faute de', 'Grâce à'],
            ['En dépit de', 'À cause de', 'Afin de'],
            ['bénéficier', 'renoncer', 'souffrir'],
          ],
          explain: b('Two positive surprises after bad weather use concession ("Malgré", "En dépit de") + positive verb "bénéficier de".', 'Deux oppositions positives (« Malgré », « En dépit de ») suivies de « bénéficier d’une excellente qualité ».'),
        },
      ),
      sort(
        b('Sort each preposition by what it expresses before a noun.', 'Classez chaque locution selon son sens devant un nom.'),
        [b('Cause (+ or -)', 'Cause (+ ou -)'), b('Concession (surprising contrast)', 'Opposition / Concession')],
        [
          ['Grâce à votre aide', 0],
          ['Malgré la tempête', 1],
          ['Faute de budget', 0],
          ['En dépit des retards', 1],
          ['Compte tenu de l’urgence', 0],
          ['Contre toute attente', 1],
        ],
      ),
      ord(
        P.order,
        'Malgré cet effort financier, certains tronçons exigent encore un entretien manuel.',
        {
          tr: b('Despite this financial effort, some segments still require manual upkeep.', 'Malgré cet effort financier, certains tronçons exigent encore un entretien manuel.'),
          extra: ['grâce'],
          explain: b('Concession opener (Malgré cet effort financier,) + subject (certains tronçons) + exigent encore + noun.', 'Rappel : « Malgré » n’est jamais suivi de « de » (« Malgré cet effort »).'),
        },
      ),
      pairs(
        P.match,
        [
          ['compte tenu de', b('given / taking into account', 'en considérant ce fait')],
          ['faute de', b('for lack of (no article)', 'par manque de')],
          ['en dépit de', b('in spite of', 'malgré un obstacle')],
          ['grâce à', b('thanks to (positive cause)', 'à cause d’un élément favorable')],
          ['mobiliser', b('to deploy / rally (staff, funds)', 'mettre en action des ressources')],
        ],
      ),
      say(
        'Malgré les retards du matin, le trafic a repris normalement avant midi.',
        b('Despite the morning delays, traffic resumed normally before noon.', 'Malgré les retards du matin, le trafic a repris normalement avant midi.'),
        { tip: b('Keep "Malgré" directly linked to "les retards" without inserting "de".', 'Prononcez « Malgré les retards » sans jamais ajouter « de ».') },
      ),
    ],
    [
      b('Read the entire two-blank paragraph before locking blank [1] or [2] so cause and contrast match smoothly.', 'Lisez tout le paragraphe avant de verrouiller [1] ou [2] pour vérifier la cohérence globale.'),
      b('Distinguish positive cause ("grâce à"), negative lack ("faute de"), and neutral cause ("compte tenu de").', 'Distinguez cause favorable (« grâce à »), manque (« faute de ») et prise en compte neutre (« compte tenu de »).'),
      b('Never write "malgré de" or use "bien que" right before a standalone noun: use Malgré / En dépit de + noun.', 'Utilisez « Malgré / En dépit de » devant un nom, jamais « Bien que » (qui demande un verbe conjugué).'),
      b('Check whether the outcome is better or worse than expected to pick concession vs cause.', 'Comparez le résultat attendu et le résultat réel pour trancher entre cause et concession.'),
    ],
    [
      ['compte tenu de', b('in light of / given', 'en tenant compte de')],
      ['faute de', b('for lack of', 'en l’absence de')],
      ['en dépit de', b('in spite of / despite', 'malgré')],
      ['mobiliser', b('to mobilize / deploy', 'rassembler et mettre en action')],
      ['un tronçon', b('a road / path segment', 'portion précise d’une voie ou ligne')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-ce-07-l4-register-polarity-precision', 'tef26-ce-07-l4-registre-polarite-et-precision'],
    b('Register, polarity & semantic precision', 'Registre, polarité et précision lexicale'),
    b('Pick formal verbs (s’engager à, pallier, résilier) and logical polarity markers (heureusement, néanmoins, à l’issue de) in B1 texts.', 'Choisir le bon registre verbal (s’engager à, pallier, résilier) et les marqueurs temporels ou logiques exacts en contexte B1.'),
    [
      b('Match formal register in customer letters and press summaries ("s’engager à", "pallier", "à l’issue de")', 'Adapter le registre aux courriers officiels et articles de presse'),
      b('Check positive vs negative direction across sentence boundaries ("Heureusement" vs "Malheureusement")', 'Vérifier la polarité positive ou négative d’une phrase à l’autre'),
      b('Spot nuanced B1 verbs that do NOT take "à" (like "pallier un manque" vs "remédier à")', 'Repérer la construction exacte des verbes précis (« pallier un manque » sans « à »)'),
    ],
    13,
    [
      tip(
        b('Tone & register matching in formal emails and press briefs', 'Aligner le mot choisi sur le registre du texte'),
        b(
          'In formal bank letters or news briefs, TEF options mix slang/informal words with standard formal French:\n• A bank commits to reviewing your request: **s’engager à** (*NOT promettre à la légère* or *essayer pour*).\n• Fixing a shortage without "à": **pallier** un manque (*whereas* **remédier à** un problème uses **à**!).\n• After an event finishes: **à l’issue de** la réunion (*at the close of*).',
          'Dans une lettre de banque ou un article, le TEF mélange parfois mot familier et tournure soutenue :\n• Une banque **s’engage à** étudier votre dossier (*et NON essaie pour*).\n• Combler un manque sans « à » : **pallier** un manque (alors que **remédier à** prend **à** !).\n• Tout juste après la fin d’un événement : **à l’issue de** la réunion.',
        ),
      ),
      flash(
        b('B1 precision verbs & time-logic markers', 'Verbes précis et marqueurs de fin / contraste'),
        [
          ['s’engager à + inf.', b('to commit / pledge to', 'promettre officiellement de faire')],
          ['pallier + nom', b('to make up for / remedy (direct object)', 'compenser un manque ou défaut')],
          ['remédier à + nom', b('to fix / remedy (with « à »)', 'apporter une solution à un problème')],
          ['à l’issue de', b('at the close / end of', 'tout de suite après la fin de')],
          ['néanmoins', b('nevertheless / however', 'malgré cela, pourtant')],
          ['davantage', b('more / further (adverb)', 'plus, en plus grande quantité')],
        ],
      ),
      doc(
        DOC_LAC_REGISTRE_BANQUE,
        b('Which verb completes "Notre service s’[ ___ ] à étudier votre dossier" in this formal bank letter?', 'Quel verbe complète exactement « Notre service s’[ ___ ] à étudier votre dossier » ?'),
        [
          b('engage', 'engage'),
          b('attend', 'attend'),
          b('habitue', 'habitue'),
          b('oppose', 'oppose'),
        ],
        {
          timer: 45,
          explain: b('"S’engager à + infinitive" means "to formally commit to doing", matching formal customer service replies.', '« S’engager à » exprime la promesse officielle d’un service envers son client.'),
        },
      ),
      doc(
        DOC_LAC_POLARITE_TRAIN,
        b('Which opening adverb matches the positive reversal in the second sentence of DOC_LAC_POLARITE_TRAIN?', 'Quel adverbe en tête de phrase convient au retournement positif dans DOC_LAC_POLARITE_TRAIN ?'),
        [
          b('Heureusement,', 'Heureusement,'),
          b('Hélas,', 'Hélas,'),
          b('Inversement,', 'Inversement,'),
          b('Auparavant,', 'Auparavant,'),
        ],
        {
          timer: 45,
          explain: b('Sentence 1 states a morning signal breakdown (negative), and sentence 2 states rapid restoration before noon rush hour (positive relief -> "Heureusement,").', 'La première phrase annonce une panne (négatif) et la seconde un rétablissement rapide avant midi (soulagement -> « Heureusement, »).'),
        },
      ),
      mc(
        P.best,
        [
          b('à l’issue de', 'à l’issue de'),
          b('en dépit de', 'en dépit de'),
          b('faute de', 'faute de'),
          b('au détriment de', 'au détriment de'),
        ],
        {
          fr: 'Complétez : « Les deux délégations ont publié un communiqué commun [ ___ ] la conférence de presse. »',
          explain: b('Issuing a joint statement right after a press conference finishes requires the temporal marker "à l’issue de" (at the conclusion of).', '« À l’issue de » situe l’action juste à la fin de la conférence de presse.'),
        },
      ),
      dict(
        'À l’issue de la réunion, la direction s’engage à publier le calendrier.',
        {
          voice: 'f',
          hint: b('Notice circumflex on "issue" has none, while "à l’issue" takes a grave accent on "À".', 'Attention à l’accent grave sur « À » et à « s’engage à ».'),
        },
      ),
      gap(
        P.completeText,
        'Pour ___ l’absence de deux médecins cet été, la clinique a recruté des remplaçants. Elle espère ainsi ___ aux longs délais d’attente sans ___ la qualité des soins.',
        [['pallier'], ['remédier'], ['compromettre']],
        {
          choices: [
            ['pallier', 'remédier', 'engager'],
            ['remédier', 'pallier', 'profiter'],
            ['compromettre', 'améliorer', 'renforcer'],
          ],
          explain: b('"Pallier" takes a direct object ("l’absence"), "remédier" pairs with "à" ("aux longs délais"), and "sans" + negative risk requires "compromettre" (without jeopardizing care quality).', '« Pallier » + COD (l’absence), « remédier à » (aux délais) et « sans compromettre la qualité ».'),
        },
      ),
      ord(
        P.order,
        'La banque s’engage à transmettre une réponse écrite sous cinq jours.',
        {
          tr: b('The bank commits to sending a written reply within five days.', 'La banque s’engage à transmettre une réponse écrite sous cinq jours.'),
          extra: ['jamais'],
          explain: b('Subject (La banque) + s’engage à + infinitive (transmettre) + object + deadline (sous cinq jours).', '« Sous cinq jours » signifie dans un délai maximal de cinq jours ouvrables.'),
        },
      ),
      conj(
        's’engager',
        b('Present tense (making formal commitments; watch -ge- before -ons)', 'Présent (s’engager à ; attention au -ge-)'),
        [
          ['je', 'm’engage'],
          ['tu', 't’engages'],
          ['il / elle', 's’engage'],
          ['nous', 'nous engageons'],
          ['vous', 'vous engagez'],
          ['ils / elles', 's’engagent'],
        ],
        {
          given: [0, 4],
          explain: b('Verbs in -ger keep an e after g before o: nous nous engageons (pronounce soft j).', 'Les verbes en -ger gardent un « e » devant « -ons » : nous nous engageons.'),
        },
      ),
      trap(
        b('Never follow "pallier" with "à" in formal writing or gap checks!', 'N’ajoutez jamais « à » après « pallier » !'),
        b(
          'In TEF grammar and *textes lacunaires*, `remédier à` takes **à**, while `pallier` takes a **direct object** (no *à*!). Spot the missing or present *à* right after the blank to choose instantly between **pallier un manque** and **remédier à un manque**.',
          'Au TEF, `remédier à` se construit avec **à**, alors que `pallier` est **transitif direct** (sans *à* !). Regardez s’il y a un *à* juste après le trou pour choisir sans hésiter entre **pallier un manque** et **remédier à un manque**.',
        ),
      ),
    ],
    [
      b('Use the preposition right after the blank to distinguish "pallier [noun]" from "remédier à [noun]".', 'Vérifiez s’il y a « à » après le trou pour choisir entre « pallier » (direct) et « remédier à ».'),
      b('Match tone: "s’engager à" and "à l’issue de" signal official correspondence or press summaries.', 'Alignez le registre : « s’engager à » et « à l’issue de » appartiennent aux écrits officiels et de presse.'),
      b('Check polarity transitions ("Heureusement," vs "Hélas,") by comparing whether the second sentence improves or worsens the situation.', 'Comparez le sens des deux phrases pour choisir un adverbe d’ouverture positif (« Heureusement ») ou négatif.'),
      b('"Sous cinq jours" in formal French means "within five days", not "under" literally.', 'Dans un courrier professionnel, « sous cinq jours » signifie dans un délai maximal de cinq jours.'),
    ],
    [
      ['s’engager à', b('to commit to / pledge to', 'promettre fermement de faire')],
      ['pallier', b('to make up for / offset', 'compenser un manque (sans « à »)')],
      ['remédier à', b('to remedy / fix', 'corriger un problème (avec « à »)')],
      ['à l’issue de', b('at the end / conclusion of', 'tout juste après la fin de')],
      ['compromettre', b('to jeopardize / put at risk', 'mettre en danger la réussite de')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-ce-07-l5-devoir-note-tef', 'tef26-ce-07-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Textes Lacunaires I', 'Devoir noté type TEF : textes lacunaires B1'),
    b('Complete a timed B1 TEF assessment across single-blank and multi-blank workplace emails, municipal articles, legal letters, and a cohesive capstone passage.', 'Réussir un devoir noté chronométré B1 sur textes lacunaires : courriels, presse locale, courriers et texte de synthèse à quatre trous.'),
    [
      b('Solve 8 timed B1 fill-in-the-blank reading items within 45 to 60 seconds each', 'Résoudre 8 exercices lacunaires B1 en 45 à 60 secondes chacun'),
      b('Combine syntax, collocation, preposition, and polarity filters without guessing', 'Combiner filtres syntaxique, collocationnel, prépositionnel et logique sans hasard'),
      b('Complete a 4-blank cohesive capstone article on Francophone municipal transport', 'Compléter un article de synthèse à 4 trous sur la mobilité urbaine francophone'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Textes Lacunaires I (B1)', 'Devoir noté type TEF : textes lacunaires B1'),
        b(
          '**TEF B1 Assignment Rules**: Never pick an option purely because you recognize the word! Verify: (1) **Grammar & agreement**, (2) **Preposition / collocation**, (3) **Positive vs negative logic**. Zero penalty on TEF CE: verify and answer every item!',
          '**Règles du devoir TEF B1** : ne choisissez jamais un mot au hasard parce qu’il vous semble familier ! Contrôlez : (1) **Grammaire et accords**, (2) **Préposition / collocation**, (3) **Sens logique**. Aucun point négatif au TEF CE : répondez à chaque question.',
        ),
      ),
      doc(
        {
          look: 'email',
          title: b('Texte lacunaire 1 - Ressources humaines (Montréal)', 'Texte lacunaire 1 - Ressources humaines (Montréal)'),
          text: 'Bonjour à toute l’équipe,\nEn raison de la croissance rapide de nos activités en région, la direction souhaite [ ___ ] deux nouveaux postes de conseillers bilingues dès cet automne. Les candidatures internes sont encouragées jusqu’au 15 juillet.',
        },
        b('Which verb completes the blank accurately?', 'Quel verbe complète exactement le trou ?'),
        [
          b('ouvrir', 'ouvrir'),
          b('ouverture', 'ouverture'),
          b('ouvert', 'ouvert'),
          b('ouvrent', 'ouvrent'),
        ],
        {
          timer: 45,
          explain: b('"Souhaite" requires an infinitive ("ouvrir deux nouveaux postes"); the noun, participle, and conjugated plural fail syntax.', 'Après « souhaite », seul l’infinitif « ouvrir » est correct syntaxiquement.'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Texte lacunaire 2 - Brève environnement (Nantes)', 'Texte lacunaire 2 - Brève environnement (Nantes)'),
          text: 'GESTION DES DÉCHETS\nDepuis janvier, quarante immeubles du centre-ville participent à un essai de compostage collectif. Si les premiers résultats sont encourageants, la mairie rappelle que le tri des bio-déchets [ ___ ] encore une vigilance quotidienne de la part des résidents.',
        },
        b('Which verb best matches the collocation "[ ___ ] une vigilance quotidienne"?', 'Quel verbe convient au sens et à l’accord sujet-verbe ?'),
        [
          b('exige', 'exige'),
          b('exigent', 'exigent'),
          b('renonce', 'renonce'),
          b('profite', 'profite'),
        ],
        {
          timer: 45,
          explain: b('Singular subject "le tri des bio-déchets" requires singular verb "exige" (requires daily vigilance); "renonce" and "profite" require "à" or "de".', 'Sujet singulier (« le tri ») -> « exige » ; « renonce » et « profite » exigeraient « à » ou « de ».'),
        },
      ),
      doc(
        {
          look: 'letter',
          title: b('Texte lacunaire 3 - Assurance habitation (Québec)', 'Texte lacunaire 3 - Assurance habitation (Québec)'),
          text: 'Objet : Renouvellement de police d’assurance\n\nMadame,\nNous vous confirmons que votre contrat sera reconduit le 1er août. Toutefois, si vous désirez [ ___ ] à cette garantie optionnelle, veuillez nous en informer par écrit au moins 30 jours avant l’échéance.',
        },
        b('Which verb fits the preposition "à" right after the blank?', 'Quel verbe se construit avec « à » juste après le trou ?'),
        [
          b('renoncer', 'renoncer'),
          b('bénéficier', 'bénéficier'),
          b('annuler', 'annuler'),
          b('résilier', 'résilier'),
        ],
        {
          timer: 45,
          explain: b('"Renoncer à" means to waive/opt out of; "annuler" and "résilier" take a direct object (no "à"), while "bénéficier" takes "de".', '« Renoncer à » exige la préposition « à », alors qu’« annuler » et « résilier » sont directs et « bénéficier » prend « de ».'),
        },
      ),
      doc(
        {
          look: 'notice',
          title: b('Texte lacunaire 4 - Musée des beaux-arts (Ottawa)', 'Texte lacunaire 4 - Musée des beaux-arts (Ottawa)'),
          text: 'EXPOSITION TEMPORAIRE\n[1] de l’engouement exceptionnel du public pour la rétrospective d’hiver, le musée prolonge l’exposition de trois semaines. Les visiteurs pourront ainsi [2] des nocturnes gratuites tous les jeudis jusqu’au 30 avril.',
        },
        b('Which pair cleanly fills [1] and [2]?', 'Quelle paire complète exactement [1] et [2] ?'),
        [
          b('[1] Compte tenu / [2] profiter', '[1] Compte tenu / [2] profiter'),
          b('[1] En dépit / [2] profiter', '[1] En dépit / [2] profiter'),
          b('[1] Faute / [2] souffrir', '[1] Faute / [2] souffrir'),
          b('[1] Compte tenu / [2] renoncer', '[1] Compte tenu / [2] renoncer'),
        ],
        {
          timer: 50,
          explain: b('Strong public enthusiasm explains the extension ("Compte tenu de"), allowing visitors to enjoy ("profiter de") free late evenings.', '« Compte tenu de » explique la prolongation grâce au succès, permettant de « profiter des nocturnes ».'),
        },
      ),
      doc(
        {
          look: 'article',
          title: b('Texte lacunaire 5 - Économie locale (Sherbrooke)', 'Texte lacunaire 5 - Économie locale (Sherbrooke)'),
          text: 'COMMERCE DE PROXIMITÉ\nUne nouvelle coopérative alimentaire ouvrira rue King en septembre. Les fondateurs espèrent [ ___ ] au manque de produits frais dans le secteur tout en soutenant les maraîchers locaux.',
        },
        b('Which verb works with "au manque de" right after the blank?', 'Quel verbe convient devant « au manque de » ?'),
        [
          b('remédier', 'remédier'),
          b('pallier', 'pallier'),
          b('combler', 'combler'),
          b('éviter', 'éviter'),
        ],
        {
          timer: 45,
          explain: b('Because "au" (= à + le) immediately follows the blank, only "remédier à" works! "Pallier", "combler", and "éviter" take direct objects without "à".', 'La présence de « au » (= à le) après le trou impose « remédier » (« pallier », « combler » et « éviter » refusent « à »).'),
        },
      ),
      gap(
        P.completeText,
        '___ le manque de neige en début de saison, la station a su ___ de nouvelles activités. À l’___ de l’hiver, le bilan s’avère ___ positif.',
        [['Malgré'], ['proposer'], ['issue'], ['très']],
        {
          choices: [
            ['Malgré', 'Faute de', 'Grâce à'],
            ['proposer', 'proposition', 'proposé'],
            ['issue', 'affluence', 'preuve'],
            ['très', 'aucun', 'rien'],
          ],
          explain: b('Malgré + noun (concession), a su + infinitive (proposer), à l’issue de (at the end of), très positif (intensifier).', '« Malgré », infinitif « proposer », « à l’issue de » et « très positif ».'),
        },
      ),
      ord(
        P.order,
        'Les usagers peuvent désormais profiter de deux heures supplémentaires chaque jeudi.',
        {
          tr: b('Users can now take advantage of two extra hours every Thursday.', 'Les usagers peuvent désormais profiter de deux heures supplémentaires chaque jeudi.'),
          extra: ['malgré'],
          explain: b('Subject + peuvent désormais + infinitive (profiter de) + quantity + frequency.', 'Adverbe « désormais » placé entre le verbe « peuvent » et l’infinitif « profiter ».'),
        },
      ),
      conj(
        'recourir',
        b('Present tense (resorting to / using; watch -t in 3rd singular)', 'Présent (recourir à ; modèle courir)'),
        [
          ['je', 'recours'],
          ['tu', 'recours'],
          ['il / elle', 'recourt'],
          ['nous', 'recourons'],
          ['vous', 'recourez'],
          ['ils / elles', 'recourent'],
        ],
        {
          given: [0, 3],
          explain: b('Like courir: je recours, il recourt (-t), nous recourons (single r!), ils recourent.', 'Comme courir : il recourt (avec un -t), nous recourons (un seul r au présent).'),
        },
      ),
      doc(
        {
          look: 'page',
          title: b('Synthèse : Passage lacunaire complet - Navettes électriques (Laval)', 'Synthèse : Passage lacunaire complet - Navettes électriques (Laval)'),
          text: 'RAPPORT DE MOBILITÉ URBAINE\nLancées au printemps dernier pour désengorger le centre-ville, les navettes électriques de Laval affichent un taux de satisfaction de 88 %. [1] des embouteillages persistants sur l’autoroute 15, de plus en plus d’automobilistes choisissent de laisser leur véhicule au parc-o-bus. Toutefois, la société de transport devra [2] le manque de départs après 21 h si elle veut convaincre les travailleurs de soirée. À cette condition, le réseau pourra [3] durablement aux attentes d’une clientèle encore [4] à abandonner la voiture individuelle.',
        },
        b('Capstone synthesis: Which set of four words cleanly completes [1], [2], [3], and [4]?', 'Synthèse : quelle série de quatre mots complète exactement [1], [2], [3] et [4] ?'),
        [
          b('[1] En raison / [2] pallier / [3] répondre / [4] réticente', '[1] En raison / [2] pallier / [3] répondre / [4] réticente'),
          b('[1] Malgré / [2] remédier / [3] répondre / [4] réticente', '[1] Malgré / [2] remédier / [3] répondre / [4] réticente'),
          b('[1] En raison / [2] remédier / [3] bénéficier / [4] favorable', '[1] En raison / [2] remédier / [3] bénéficier / [4] favorable'),
          b('[1] Grâce à / [2] pallier / [3] profiter / [4] favorable', '[1] Grâce à / [2] pallier / [3] profiter / [4] favorable'),
        ],
        {
          timer: 65,
          explain: b('[1] "En raison des embouteillages" (cause why drivers park); [2] "pallier le manque" (direct object, NO "à", disqualifying "remédier"); [3] "répondre aux attentes" (collocation + "aux"); [4] "réticente à abandonner" (feminine adjective agreeing with "clientèle" + reluctance to give up cars).', '[1] « En raison des embouteillages » (cause logique) ; [2] « pallier le manque » (sans « à ») ; [3] « répondre aux attentes » (avec « aux ») ; [4] « clientèle réticente à abandonner » (sens logique + féminin singulier).'),
        },
      ),
    ],
    [
      b('Always check whether a preposition ("à" or "de") sits immediately after the blank: "pallier le manque" vs "remédier au manque".', 'Regardez immédiatement après le trou s’il y a « à/au » ou un COD direct : « pallier le manque » contre « remédier au manque ».'),
      b('Match adjectives to the exact gender and number of the governing noun ("une clientèle réticente").', 'Accordez les adjectifs au nom pilote (« une clientèle encore réticente »).'),
      b('Check logical direction across sentences: persistent traffic jams CAUSE commuters to switch ("En raison de"), not prevent it.', 'Vérifiez le lien logique : des embouteillages persistants poussent les conducteurs vers la navette (« En raison de »).'),
      b('Memorize fixed verb-preposition pairs ("répondre aux attentes", "renoncer à", "profiter de").', 'Ancrez les paires verbe-préposition exactes (« répondre aux attentes », « renoncer à », « profiter de »).'),
    ],
    [
      ['un engouement', b('a surge of enthusiasm / craze', 'vif succès auprès du public')],
      ['réticent à', b('reluctant / hesitant to', 'qui hésite encore à faire quelque chose')],
      ['désengorger', b('to relieve congestion in', 'réduire les bouchons d’un secteur')],
      ['répondre aux attentes', b('to meet expectations', 'satisfaire les besoins exprimés')],
      ['une vigilance', b('vigilance / careful attention', 'attention soutenue au quotidien')],
    ],
  ),
];

export default lessons;
