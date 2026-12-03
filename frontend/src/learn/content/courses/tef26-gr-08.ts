import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Hypotheses and conditional forms lie at the heart of TEF Expression Orale and Expression Écrite. In Section A phone inquiries, the polite conditional keeps requests natural; in Section B persuasion and reader letters, si + imparfait / conditionnel présent turns blunt disagreements into persuasive, realistic compromises while beating the classic *si j’aurais error. You will also master conditionnel passé for regrets and unconfirmed press claims.',
    'L’hypothèse et le conditionnel sont au cœur de l’oral et de l’écrit au TEF. En section A orale, le conditionnel de politesse rend vos demandes naturelles ; en section B, la structure si + imparfait / conditionnel présent transforme un refus sec en compromis convaincant tout en évitant le piège du « *si j’aurais ». Vous maîtriserez aussi le conditionnel passé pour les regrets et les faits de presse non confirmés.',
  ),
  outcomes: [
    b('Form present and past conditionals accurately, including key irregular future stems', 'Conjuguer sans erreur le conditionnel présent et passé, y compris les radicaux irréguliers'),
    b('Eliminate *si + conditionnel errors across all three si-clause patterns', 'Éliminer définitivement l’erreur *si + conditionnel dans les trois types d’hypothèses'),
    b('Propose win-win compromises in TEF Section B speaking and writing using si + imparfait', 'Proposer des compromis réalistes en section B orale et écrite grâce à si + imparfait'),
    b('Recognize journalistic conditional (aurait / serait) as unverified claims in CE and CO', 'Repérer le conditionnel journalistique (aurait / serait) comme information non confirmée en CE et CO'),
  ],
};

const DOC_SALLE_MAIRIE: Doc = {
  look: 'email',
  title: b('Objet : Location de salle - Association culturelle', 'Objet : Location de salle - Association culturelle'),
  text: 'Madame, Monsieur,\n\nNotre association souhaiterait organiser une soirée d’accueil pour cinquante nouveaux arrivants le samedi 14 novembre. Pourriez-vous nous indiquer si la salle communautaire du parc Laurier serait disponible ce soir-là ? Nous aurions également besoin d’un accès au vidéoprojecteur dès 17 h.\n\nJe vous remercie d’avance pour votre réponse.\nNadia Benali',
};

const DOC_AUTOPARTAGE: Doc = {
  look: 'ad',
  title: b('Mobilité Québec - Offre d’essai autopartage', 'Mobilité Québec - Offre d’essai autopartage'),
  text: 'PARTAGEZ UNE VOITURE SANS CONTRAINTE\n- Abonnement Découverte : 0 $ de frais fixes pendant les trois premiers mois.\n- Assurance, essence et entretien inclus dans le tarif horaire.\n- Réservation possible 15 minutes avant le départ via l’application.\n- Annulation sans frais jusqu’à deux heures avant l’heure prévue.',
};

const DOC_LONGUEUIL_INCIDENT: Doc = {
  look: 'article',
  title: b('Brève régionale - Longueuil', 'Brève régionale - Longueuil'),
  text: 'Un début d’incendie s’est déclaré mardi vers 22 h dans un entrepôt désaffecté près du boulevard Taschereau. Les pompiers ont maîtrisé les flammes en moins de quarante minutes et aucun blessé n’est à déplorer. Selon les premières constatations de l’enquête, le sinistre serait dû à un court-circuit électrique dans un vieux tableau resté sous tension.',
};

const DOC_RUE_PIETONNE: Doc = {
  look: 'letter',
  title: b('Courrier des lecteurs - Rues piétonnes en été', 'Courrier des lecteurs - Rues piétonnes en été'),
  text: 'Madame, Monsieur,\n\nFermer définitivement l’avenue principale aux voitures inquiète légitimement les commerçants qui craignent une baisse de fréquentation en hiver. Cependant, si la municipalité testait une zone piétonne uniquement de juin à septembre, chacun pourrait mesurer les retombées réelles sur les ventes. Si l’essai s’avérait concluant, la ville étendrait alors le projet progressivement.\n\nOlivier Tremblay',
};

const DOC_BUDGET: Doc = {
  look: 'article',
  title: b('Vie municipale - Débat sur les transports', 'Vie municipale - Débat sur les transports'),
  text: 'Lors du conseil municipal d’hier, plusieurs élus ont estimé qu’une réduction de vingt pour cent du tarif mensuel encouragerait davantage de résidents à délaisser leur voiture. D’après des chiffres préliminaires cités par l’opposition, cette mesure coûterait près de quatre millions de dollars par an, mais permettrait d’éviter l’élargissement coûteux de deux boulevards.',
};

const C = 'tef26-gr-08';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-gr-08-l1-conditional-forms', 'tef26-gr-08-l1-conditionnel-present'],
    b('Present Conditional Forms & Polite Requests', 'Le conditionnel présent et la politesse'),
    b('Build the conditionnel présent cleanly and use polite conditionals to score higher in TEF inquiries.', 'Former le conditionnel présent avec justesse et adoucir vos demandes dans les appels et lettres du TEF.'),
    [
      b('Combine future stems with imparfait endings without confusing je -rais and je -rai', 'Associer radical du futur et terminaisons de l’imparfait sans confondre -rais et -rai'),
      b('Use irregular conditional stems (ser-, aur-, pourr-, voudr-, devr-, fer-, ir-, viendr-)', 'Maîtriser les radicaux irréguliers clés du conditionnel'),
      b('Sound polite and natural in TEF Section A phone inquiries and formal emails', 'Formuler des demandes polies et naturelles en section A orale et dans les courriels'),
    ],
    12,
    [
      exam(
        b('Why the conditional boosts both EO and EE scores', 'Pourquoi le conditionnel rapporte gros à l’oral et à l’écrit'),
        b(
          'In TEF Oral Section A, asking *"Donnez-moi les horaires !"* or *"Je veux réserver"* sounds too abrupt for B1/B2. Switching to **Pourriez-vous…**, **J’aimerais…**, or **Serait-il possible de…** raises your register score right away. In Section B, **Cela permettrait de…** makes proposals sound realistic instead of dogmatic.',
          'En section A orale du TEF, dire *« Donnez-moi les horaires ! »* paraît trop sec pour un niveau B1/B2. Employer **Pourriez-vous…**, **J’aimerais…** ou **Serait-il possible de…** élève aussitôt votre registre. En section B, **Cela permettrait de…** rend vos arguments mesurés et crédibles.',
        ),
      ),
      card(
        b('How to form the conditionnel présent', 'Formation du conditionnel présent'),
        b(
          'Take the **futur simple stem** (always ending in **-r**) and add the **imparfait endings**: **-ais, -ais, -ait, -ions, -iez, -aient**.\nWatch out for high-frequency irregular stems!',
          'Prenez le **radical du futur simple** (toujours terminé par **-r**) et ajoutez les **terminaisons de l’imparfait** : **-ais, -ais, -ait, -ions, -iez, -aient**.',
        ),
        {
          table: {
            head: [b('Infinitive', 'Infinitif'), b('Stem', 'Radical'), b('Example (nous / vous)', 'Exemple (nous / vous)')],
            rows: [
              ['être / avoir', 'ser- / aur-', 'nous serions / vous auriez'],
              ['pouvoir / vouloir', 'pourr- / voudr-', 'vous pourriez / je voudrais'],
              ['devoir / falloir', 'devr- / faudr-', 'nous devrions / il faudrait'],
              ['faire / aller / venir', 'fer- / ir- / viendr-', 'cela ferait / j’irais / tu viendrais'],
            ],
          },
          ex: [
            ['Pourriez-vous me préciser la date limite d’inscription ?', b('Could you clarify the registration deadline for me?', 'Pourriez-vous me préciser la date limite d’inscription ?')],
            ['À votre place, je demanderais un délai supplémentaire.', b('In your shoes, I would ask for an extension.', 'À votre place, je demanderais un délai supplémentaire.')],
          ],
        },
      ),
      flash(
        b('Essential conditional starters for TEF speaking & writing', 'Formules clés au conditionnel pour l’oral et l’écrit'),
        [
          ['Pourriez-vous me préciser…', b('Could you clarify for me… (polite request)', 'demande polie d’information précise')],
          ['Serait-il possible de…', b('Would it be possible to…', 'formule très appréciée en section A')],
          ['J’aurais besoin de', b('I would need / require', 'exprimer un besoin avec courtoisie')],
          ['Il vaudrait mieux', b('It would be better to (valoir)', 'donner un conseil mesuré en section B')],
          ['Nous devrions envisager', b('We ought to consider', 'proposer une piste raisonnable')],
          ['Cela permettrait de', b('That would make it possible to', 'montrer un bénéfice concret')],
        ],
      ),
      conj(
        'pouvoir',
        b('conditionnel présent', 'conditionnel présent'),
        [
          ['je', 'pourrais'],
          ['tu', 'pourrais'],
          ['il / elle', 'pourrait'],
          ['nous', 'pourrions'],
          ['vous', 'pourriez'],
          ['ils / elles', 'pourraient'],
        ],
        {
          given: [0, 3],
          prompt: b('Conjugate pouvoir in the conditionnel présent (double r: pourr-).', 'Conjuguez pouvoir au conditionnel présent (deux « r » : pourr-).'),
          explain: b('Notice the double -rr- from the future stem pourr- + imparfait endings.', 'Le radical du futur prend deux « r » (pourr-) suivis des terminaisons de l’imparfait.'),
        },
      ),
      doc(
        DOC_SALLE_MAIRIE,
        b('What tone does Nadia Benali use, and what extra equipment does she ask about?', 'Quel registre emploie Nadia Benali et quel équipement mentionne-t-elle ?'),
        [
          b('Polite conditional register; she asks about evening room availability and projector access.', 'Registre poli au conditionnel ; elle demande la disponibilité de la salle et l’accès au vidéoprojecteur.'),
          b('Direct imperative register; she demands a discount for fifty newcomers.', 'Registre impératif direct ; elle réclame une réduction pour cinquante personnes.'),
          b('Casual register; she asks whether catering is allowed after 5:00 p.m.', 'Registre familier ; elle demande si un traiteur est autorisé après 17 h.'),
          b('Certain future tense; she confirms she has already booked the hall.', 'Futur simple catégorique ; elle confirme avoir déjà réservé la salle.'),
        ],
        {
          explain: b('« souhaiterait », « Pourriez-vous », « serait disponible », and « aurions besoin » model polite formal email French.', 'L’ensemble du courriel repose sur le conditionnel de politesse (« souhaiterait », « Pourriez-vous », « aurions besoin »).'),
        },
      ),
      mc(
        P.spelling,
        [
          'Je voudrais réserver deux billets pour la séance de 19 h, s’il vous plaît.',
          'Je voudrai réserver deux billets pour la séance de 19 h, s’il vous plaît.',
          'Je voudrerais réserver deux billets pour la séance de 19 h, s’il vous plaît.',
          'Je veux bien que je voudrais réserver deux billets pour 19 h.',
        ],
        {
          fr: 'Quelle orthographe convient pour une demande polie au guichet ?',
          explain: b('Polite requests take conditional -ais (je voudrais), not future -ai (je voudrai = I will want)!', 'La politesse prend le conditionnel en -ais (je voudrais), jamais le futur (je voudrai).'),
        },
      ),
      sort(
        b('Sort each verb form into Conditionnel présent or Futur simple.', 'Classez chaque forme : conditionnel présent ou futur simple.'),
        [b('Conditionnel présent (hypothèse / politesse)', 'Conditionnel présent'), b('Simple future (certainty)', 'Futur simple (certitude)')],
        [
          ['je ferais', 0],
          ['je ferai', 1],
          ['nous serions', 0],
          ['nous serons', 1],
          ['vous auriez', 0],
          ['vous aurez', 1],
        ],
      ),
      gap(
        P.completeText,
        'Bonjour madame, ___ me donner un renseignement sur les tarifs ? J’___ inscrire mes deux enfants au stage d’été et il me ___ savoir s’il reste des places en juillet.',
        [['pourriez-vous'], ['aimerais'], ['faudrait']],
        {
          choices: [
            ['pourriez-vous', 'pouvez-vous', 'pourrez-vous'],
            ['aimerais', 'aimerai', 'aime'],
            ['faudrait', 'faut', 'faudra'],
          ],
          explain: b('pourriez-vous (polite question), j’aimerais (polite wish), il me faudrait (polite need from falloir).', 'Enchaînement naturel du conditionnel de politesse : pourriez-vous / j’aimerais / il faudrait.'),
        },
      ),
      ord(
        P.order,
        'Serait-il possible de reporter notre rendez-vous à jeudi matin ?',
        {
          tr: b('Would it be possible to postpone our appointment to Thursday morning?', 'Serait-il possible de reporter notre rendez-vous à jeudi matin ?'),
          extra: ['sera-t-il'],
          explain: b('« Serait-il possible de + infinitif ? » is a high-scoring TEF Section A phone opener.', '« Serait-il possible de + infinitif ? » est une tournure idéale en section A orale.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Pourriez-vous…', b('Could you… (polite request)', 'demande polie d’un service ou renseignement')],
          ['Il vaudrait mieux…', b('It would be better… (advice)', 'conseil nuancé')],
          ['J’aurais besoin de…', b('I would need… (polite requirement)', 'besoin exprimé poliment')],
          ['Cela risquerait de…', b('That might risk… (warning)', 'mise en garde prudente')],
          ['Nous pourrions…', b('We could… (suggestion)', 'proposition ouverte de compromis')],
        ],
      ),
      say(
        'Bonjour madame, je voudrais savoir s’il serait possible de visiter l’appartement cette semaine.',
        b('Hello ma’am, I would like to know whether it would be possible to visit the apartment this week.', 'Bonjour madame, je voudrais savoir s’il serait possible de visiter l’appartement cette semaine.'),
        { tip: b('Keep a warm rising-then-polite tone on « cette semaine » without sounding hurried.', 'Gardez un ton poli et posé sur « je voudrais savoir s’il serait possible de… ». ') },
      ),
    ],
    [
      b('Conditionnel présent = futur stem + imparfait endings (-ais, -ais, -ait, -ions, -iez, -aient).', 'Conditionnel présent = radical du futur + terminaisons de l’imparfait (-ais, -ais, -ait, -ions, -iez, -aient).'),
      b('Separate je -ais (conditional) from je -ai (future) when writing emails and essays.', 'À l’écrit, ne confondez pas je ferais / je voudrais (conditionnel) avec je ferai / je voudrai (futur).'),
      b('Open TEF Section A calls and formal letters with Pourriez-vous, J’aimerais, or Serait-il possible de.', 'Ouvrez vos appels de section A et courriels formels par Pourriez-vous, J’aimerais ou Serait-il possible de.'),
    ],
    [
      ['souhaiter', b('to wish / would like to', 'vouloir de façon polie')],
      ['reporter un rendez-vous', b('to reschedule / postpone an appointment', 'déplacer une rencontre à plus tard')],
      ['valoir mieux (il vaudrait mieux)', b('to be better / preferable', 'être préférable')],
      ['le vidéoprojecteur', b('video projector', 'appareil projetant une image sur écran')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-gr-08-l2-si-clauses-trap', 'tef26-gr-08-l2-phrases-avec-si'],
    b('The Three Si-Clause Patterns & the “Si j’aurais” Trap', 'Les trois structures avec si et le piège du « si j’aurais »'),
    b('Stop the #1 conditional mistake (*si + -rais) and choose accurately among real, hypothetical, and past-unreal si-clauses.', 'Éviter la faute n° 1 (*si + -rais) et choisir sans erreur entre hypothèse réalisable, imaginaire et irréelle du passé.'),
    [
      b('Apply the strict ban on conditional -rais immediately after si', 'Appliquer la règle absolue : jamais de conditionnel immédiatement après si'),
      b('Contrast si + présent -> futur with si + imparfait -> conditionnel présent', 'Distinguer si + présent -> futur et si + imparfait -> conditionnel présent'),
      b('Use si + imparfait to offer realistic alternatives in workplace and civic debates', 'Formuler des propositions réalistes avec si + imparfait dans les débats'),
    ],
    12,
    [
      trap(
        b('The deadly trap: NEVER put conditional -rais after “si”!', 'Le piège mortel : JAMAIS de conditionnel après « si » !'),
        b(
          'Even advanced learners sometimes slip into `*Si j’aurais su` or `*Si vous pourriez venir`. In standard TEF French, **si** (meaning *if*) NEVER takes **-rais / -rait / -riez** directly after it! (Note: *si* meaning *whether* in an indirect question CAN take conditional: *Je me demande s’il viendrait*, but **if-clauses never do**!)',
          'Même des candidats avancés écrivent parfois `*Si j’aurais le temps` ou `*Si vous pourriez`. En français standard du TEF, **si** (condition) n’est **jamais** suivi du conditionnel ! (Seul le « si » d’interrogation indirecte peut le prendre : *Je ne sais pas s’il viendrait*.)',
        ),
      ),
      card(
        b('The three si-clause equations', 'Les trois équations avec « si »'),
        b(
          'Match the tense inside the **si-clause** to the exact result clause:',
          'Accordez strictement le temps de la proposition avec **si** à celui de la proposition principale :',
        ),
        {
          table: {
            head: [b('Meaning', 'Sens'), b('After si', 'Après si'), b('Main clause', 'Principale')],
            rows: [
              [b('1. Likely / real plan', '1. Réalisable / probable'), 'si + présent', 'présent / futur / impératif'],
              [b('2. Compromise / imaginary', '2. Hypothèse / compromis'), 'si + imparfait', 'conditionnel présent'],
              [b('3. Unreal past / regret', '3. Irréel du passé / regret'), 'si + plus-que-parfait', 'conditionnel passé'],
            ],
          },
          ex: [
            ['Si nous réservons aujourd’hui, nous paierons moins cher.', b('If we book today, we will pay less.', 'Si nous réservons aujourd’hui, nous paierons moins cher.')],
            ['Si la ville ajoutait des autobus de nuit, chacun rentrerait en sécurité.', b('If the city added night buses, everyone would get home safely.', 'Si la ville ajoutait des autobus de nuit, chacun rentrerait en sécurité.')],
          ],
        },
      ),
      flash(
        b('Hypothesis & compromise starters for TEF', 'Amorceurs d’hypothèse et de compromis (TEF)'),
        [
          ['Si l’on réduisait…', b('If we reduced… (+ conditionnel)', 'hypothèse impersonnelle polie')],
          ['Si vous acceptiez de…', b('If you agreed to…', 'négociation courtoise en section B')],
          ['Si nous partagions les frais', b('If we shared the costs', 'solution pratique face à une objection')],
          ['Même si cela coûtait', b('Even if that cost (+ conditionnel)', 'concession hypothétique forte')],
          ['Au cas où (+ conditionnel)', b('In case (+ conditional!)', 'exception utile : au cas où prend le conditionnel')],
          ['Dans l’hypothèse où (+ cond.)', b('Assuming that / in the event that', 'tournure soutenue B2 pour la presse ou section B')],
        ],
      ),
      conj(
        'faire',
        b('conditionnel présent', 'conditionnel présent'),
        [
          ['je', 'ferais'],
          ['tu', 'ferais'],
          ['il / elle', 'ferait'],
          ['nous', 'ferions'],
          ['vous', 'feriez'],
          ['ils / elles', 'feraient'],
        ],
        {
          given: [0, 4],
          prompt: b('Conjugate faire in the conditionnel présent (stem: fer-).', 'Conjuguez faire au conditionnel présent (radical : fer-).'),
          explain: b('Remember faire uses fer- (never *faisr-): ferais, ferait, ferions, feriez, feraient.', 'Attention : le radical du futur/conditionnel de faire est fer- (jamais *faisr-).'),
        },
      ),
      mc(
        P.form,
        [
          'Si la municipalité construisait davantage de pistes cyclables, plus de salariés laisseraient leur voiture.',
          'Si la municipalité construirait davantage de pistes cyclables, plus de salariés laisseraient leur voiture.',
          'Si la municipalité construit davantage de pistes cyclables, plus de salariés laisseraient leur voiture.',
          'Si la municipalité aurait construit davantage de pistes cyclables, plus de salariés laisseront leur voiture.',
        ],
        {
          fr: 'Choisissez la phrase respectant la concordance des temps hypothétiques.',
          explain: b('Main clause is conditional (laisseraient), so the si-clause MUST be imparfait (construisait), never conditional!', 'La principale est au conditionnel présent (laisseraient) : après « si », il faut donc l’imparfait (construisait).'),
        },
      ),
      mc(
        P.form,
        [
          'Si tu prends le train de 8 h 10, tu arriveras à Montréal avant l’ouverture du salon.',
          'Si tu prendras le train de 8 h 10, tu arriveras à Montréal avant l’ouverture du salon.',
          'Si tu prends le train de 8 h 10, tu arriverais à Montréal avant l’ouverture.',
          'Si tu prenais le train de 8 h 10, tu arriveras à Montréal avant l’ouverture.',
        ],
        {
          fr: 'Quelle phrase exprime un projet concret et réalisable dès demain ?',
          explain: b('Likely real condition: si + présent (prends) -> futur simple (arriveras). Never use future after si!', 'Condition réalisable : si + présent (prends) -> futur simple (arriveras). Jamais de futur juste après « si ».'),
        },
      ),
      hear(
        'Franchement, je pense qu’on gagnerait tous en efficacité au bureau. Si la direction acceptait une semaine de quatre jours pendant l’été, les employés seraient plus reposés et l’absentéisme diminuerait nettement dès le mois de juillet.',
        b('What benefit does the speaker predict if management allows a four-day summer week?', 'Quel avantage prévoit la personne si la direction accepte la semaine de quatre jours en été ?'),
        [
          b('Employees would be better rested and absenteeism would drop.', 'Les employés seraient plus reposés et l’absentéisme baisserait nettement.'),
          b('Staff salaries would rise automatically starting in July.', 'Les salaires du personnel augmenteraient automatiquement en juillet.'),
          b('Client meetings would last half as long during summer.', 'Les réunions clients dureraient deux fois moins longtemps en été.'),
          b('The company would avoid hiring temporary summer workers.', 'L’entreprise éviterait de recruter des stagiaires saisonniers.'),
        ],
        {
          timer: 35,
          voice: 'f',
          explain: b('« les employés seraient plus reposés et l’absentéisme diminuerait » directly states the conditional result.', 'Le conditionnel exprime les effets prévus : personnel plus reposé et baisse de l’absentéisme.'),
        },
      ),
      gap(
        P.completeText,
        'Si les propriétaires ___ les loyers de manière raisonnable, les jeunes familles ___ plus facilement dans le centre-ville et les écoles de quartier ___ leurs classes.',
        [['plafonnaient'], ['resteraient'], ['garderaient']],
        {
          choices: [
            ['plafonnaient', 'plafonneraient', 'plafonnent'],
            ['resteraient', 'resteront', 'restaient'],
            ['garderaient', 'garderont', 'gardaient'],
          ],
          explain: b('Si + imparfait (plafonnaient) -> conditionnel présent in both consequence verbs (resteraient, garderaient).', 'Si + imparfait (plafonnaient) appelle le conditionnel présent dans les deux verbes résultats.'),
        },
      ),
      sort(
        b('Sort each sentence into Real plan (si + présent), Hypothetical compromise (si + imparfait), or Past regret (si + plus-que-parfait).', 'Classez chaque phrase selon le type d’hypothèse.'),
        [
          b('Real plan (si + présent)', 'Projet réalisable'),
          b('Hypothetical (si + imparfait)', 'Hypothèse / compromis'),
          b('Past regret (si + plus-que-parfait)', 'Regret passé'),
        ],
        [
          ['Si vous envoyez le dossier ce soir, il sera examiné lundi.', 0],
          ['Si nous partagions cette voiture, nous diviserions les frais par deux.', 1],
          ['Si j’avais relu mon texte, j’aurais corrigé cette coquille.', 2],
          ['Si tu as un doute, appelle l’accueil avant midi.', 0],
          ['Si les magasins ouvraient le dimanche, les étudiants trouveraient plus de petits emplois.', 1],
          ['Si le train n’avait pas eu de retard, elle serait arrivée à l’heure.', 2],
        ],
      ),
      ord(
        P.order,
        'Si nous partions tôt le matin, nous éviterions les embouteillages.',
        {
          tr: b('If we left early in the morning, we would avoid the traffic jams.', 'Si nous partions tôt le matin, nous éviterions les embouteillages.'),
          extra: ['partirions'],
          explain: b('Si + imparfait (partions) + conditionnel présent (éviterions). Never *si nous partirions!', 'Après « si », employez l’imparfait (partions), jamais le conditionnel (*partirions).'),
        },
      ),
      pairs(
        b('Match each si-clause to its grammatically matching result clause.', 'Associez chaque proposition en si à la suite qui respecte la concordance.'),
        [
          ['Si tu acceptes ce poste,', 'tu commenceras dès septembre.'],
          ['Si la ville finançait ce projet,', 'le quartier deviendrait plus sûr.'],
          ['Si nous avions réservé plus tôt,', 'nous aurions obtenu un meilleur tarif.'],
          ['Si vous avez des questions,', 'n’hésitez pas à m’écrire.'],
        ],
        true,
      ),
    ],
    [
      b('Never use future (-rai) or conditional (-rais) directly after conditional si.', 'N’employez jamais le futur ni le conditionnel immédiatement après le « si » de condition.'),
      b('Keep the three pairs locked: présent -> futur/présent; imparfait -> conditionnel présent; plus-que-parfait -> conditionnel passé.', 'Gardez les trois paires fixes : présent -> futur ; imparfait -> conditionnel présent ; plus-que-parfait -> conditionnel passé.'),
      b('Exception worth knowing: au cas où DOES take the conditional (Au cas où il pleuvrait…).', 'Exception utile : « au cas où » est bien suivi du conditionnel (Au cas où il pleuvrait…).'),
    ],
    [
      ['plafonner', b('to cap / set an upper limit on', 'fixer une limite maximale à un prix')],
      ['les embouteillages (m.)', b('traffic jams', 'bouchons sur la route')],
      ['l’absentéisme (m.)', b('absenteeism', 'absences répétées au travail')],
      ['une coquille', b('a typo / spelling slip', 'petite faute de frappe')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-gr-08-l3-persuasion-simulation', 'tef26-gr-08-l3-simulation-persuasion'],
    b('Timed Simulation: Section B Persuasion & Compromises', 'Simulation chronométrée : convaincre et négocier en section B'),
    b('Practice proposing win-win conditional compromises in timed reading, single-play listening, and a TEF Oral Section B dialogue.', 'Proposer des compromis gagnant-gagnant en lecture chronométrée, écoute unique et jeu de rôle oral de section B.'),
    [
      b('Win over a sceptical friend in TEF Oral Section B with non-pushy si-compromises', 'Convaincre un ami réticent en section B orale grâce à des compromis mesurés'),
      b('Distinguish au cas où (+ conditionnel) from à condition que (+ subjonctif)', 'Distinguer au cas où (+ conditionnel) et à condition que (+ subjonctif)'),
      b('Extract hypothetical pros and cons accurately from timed CE ads and CO bulletins', 'Repérer avantages et conditions hypothétiques dans les annonces CE et extraits CO'),
    ],
    13,
    [
      tip(
        b('How conditional compromises win TEF Oral Section B', 'Convaincre en douceur en section B orale grâce au conditionnel'),
        b(
          'In TEF Oral Section B, the examiner plays a stubborn friend who objects to your plan (*« C’est trop cher ! »*, *« Je n’ai pas le temps ! »*). Pushing bluntly (*« Mais si, tu dois venir ! »*) stalls the dialogue. Instead, pivot with **si + imparfait -> conditionnel**: *« Et si on essayait juste un mois gratuit ? Tu verrais tout de suite si ça te plaît sans risquer ton argent ! »*',
          'En section B orale, l’examinateur joue un ami sceptique qui multiplie les objections. Le forcer (*« Mais si, tu dois le faire ! »*) bloque l’échange. Rebondissez plutôt avec **si + imparfait -> conditionnel** : *« Et si tu testais seulement l’offre d’essai gratuite ? Tu verrais tout de suite si cela te convient ! »*',
        ),
      ),
      doc(
        DOC_AUTOPARTAGE,
        b('Which si-compromise accurately uses the details of DOC_AUTOPARTAGE to convince a hesitant friend?', 'Quel compromis s’appuie fidèlement sur l’annonce pour convaincre un ami hésitant ?'),
        [
          b('If you signed up for the Discovery plan, you wouldn’t pay any fixed fees for three months and gas would already be included.', 'Si tu prenais l’abonnement Découverte, tu ne paierais aucuns frais fixes pendant trois mois et l’essence serait déjà incluse.'),
          b('If you bought the Discovery pass, you could borrow cars free for three months without paying hourly rates.', 'Si tu prenais la formule Découverte, tu roulerais gratuitement trois mois sans tarif horaire.'),
          b('If you changed your mind 30 minutes before leaving, you could cancel without paying any fee.', 'Si tu changeais d’avis trente minutes avant le départ, l’annulation resterait gratuite.'),
          b('If you used the app, you would have to book your car at least two hours before driving.', 'Si tu utilisais l’application, tu devrais réserver la voiture au moins deux heures à l’avance.'),
        ],
        {
          timer: 45,
          explain: b('0 $ fixed fees for 3 months + gas/insurance included in hourly rate; free cancellation ends 2 hours prior (not 30 min) and booking works 15 min prior.', '0 $ de frais fixes pendant trois mois et essence incluse dans le tarif horaire ; les autres options déforment les délais.'),
        },
      ),
      hear(
        'Écoute, je comprends tes craintes pour le budget du festival, mais si nous supprimions la scène principale, nous perdrions la moitié du public. En revanche, si la mairie acceptait de prêter les tentes et si deux commerçants locaux sponsorisaient la sonorisation, nous resterions largement dans les limites prévues.',
        b('What solution does the speaker propose to stay within the festival budget?', 'Quelle solution propose la personne pour respecter le budget du festival ?'),
        [
          b('Keep the main stage, borrow tents from city hall, and seek two local sponsors for sound equipment.', 'Garder la grande scène, emprunter des tentes à la mairie et faire financer le son par deux commerçants.'),
          b('Cancel the main stage and move the festival inside city hall.', 'Supprimer la scène principale et déplacer le festival à la mairie.'),
          b('Ask local shopkeepers to donate tents instead of paying for sound.', 'Demander aux commerçants de prêter des tentes plutôt que financer la sonorisation.'),
          b('Reduce the festival from three days to one weekend afternoon.', 'Réduire la durée du festival à un seul après-midi de fin de semaine.'),
        ],
        {
          timer: 40,
          voice: 'm2',
          explain: b('Two coordinated si-clauses present the compromise: borrowing tents + local sponsorship for sound.', 'Deux conditions en « si + imparfait » définissent exactement le plan d’économies sans supprimer la scène.'),
        },
      ),
      hear(
        'Ici Radio-Montréal, courrier des auditeurs. Madame Gagnon de Verdun nous écrit : interdire toutes les voitures au centre-ville pénaliserait les personnes âgées. Selon elle, si la ville mettait en place des navettes électriques gratuites toutes les dix minutes, beaucoup plus de résidents laisseraient volontiers leur auto au garage.',
        b('What alternative does Mrs. Gagnon propose instead of a total car ban?', 'Quelle solution propose madame Gagnon à la place d’une interdiction totale ?'),
        [
          b('Running free electric shuttles every ten minutes', 'Mettre en place des navettes électriques gratuites toutes les dix minutes'),
          b('Building free underground garages near Verdun', 'Construire des stationnements souterrains gratuits à Verdun'),
          b('Allowing only electric private cars downtown', 'Autoriser uniquement les voitures électriques privées au centre-ville'),
          b('Lowering weekend parking fees for older residents', 'Réduire les tarifs de stationnement pour les personnes âgées'),
        ],
        {
          timer: 40,
          voice: 'f2',
          explain: b('« si la ville mettait en place des navettes électriques gratuites toutes les dix minutes… » states her compromise.', '« Si la ville mettait en place des navettes électriques gratuites… » résume son alternative.'),
        },
      ),
      dlg(
        b('TEF Section B Role-Play: Persuading Élodie to share coworking costs', 'Jeu de rôle section B : convaincre Élodie de partager un espace de travail'),
        b('Your friend Élodie works from home and feels isolated, yet worries coworking is expensive and noisy. Persuade her using smooth conditional compromises.', 'Votre amie Élodie travaille chez elle et se sent isolée, mais craint le prix et le bruit d’un espace partagé. Convainquez-la avec des compromis au conditionnel.'),
        [['Élodie', 'f'], ['Vous', 'm']],
        [
          [0, 'Franchement, l’idée d’un bureau partagé a l’air sympa, mais l’abonnement mensuel me coûterait beaucoup trop cher !', 'Honestly, the shared office idea sounds nice, but the monthly subscription would cost me way too much!'],
          [1, {
            options: [
              'Je comprends tout à fait, mais si tu prenais seulement le forfait deux jours par semaine, tu diviserais la facture par deux tout en gardant ton calme à la maison.',
              'Si tu prendrais le forfait deux jours par semaine, tu économiseras beaucoup d’argent sans problème.',
              'Tu dois absolument payer l’abonnement complet sinon tu vas rester seule toute l’année.',
            ],
            explain: b('Validates objection + offers si + imparfait (tu prenais) -> conditionnel (tu diviserais).', 'Empathie suivie d’un compromis réaliste : « si tu prenais… tu diviserais ».'),
          }],
          [0, 'Peut-être, mais j’ai aussi peur de ne pas réussir à me concentrer s’il y a trop de monde autour de moi.', 'Maybe, but I am also afraid I wouldn’t focus if too many people are around me.'],
          [1, {
            options: [
              'Si cela arrivait, tu pourrais réserver les cabines silencieuses, ou même profiter de la journée d’essai gratuite avant de t’engager.',
              'Si cela arriverait, tu mettrais juste tes écouteurs et tu t’habituerais vite.',
              'Au cas où tu n’aimes pas, c’est tant pis pour toi mais c’est le même prix.',
            ],
            explain: b('« Si cela arrivait, tu pourrais… » addresses her fear smoothly and removes risk.', '« Si cela arrivait, tu pourrais… » répond calmement à l’objection sans forcer.'),
          }],
          [0, 'D’accord, tester une journée gratuite sans engagement, cela vaudrait vraiment la peine !', 'Okay, trying a free day with no commitment would really be worth a shot!'],
        ],
        false,
      ),
      mc(
        P.form,
        [
          'Emporte un manteau imperméable au cas où le vent se lèverait pendant la traversée.',
          'Emporte un manteau imperméable au cas où le vent se lève pendant la traversée.',
          'Emporte un manteau imperméable au cas où le vent se lèvera pendant la traversée.',
          'Emporte un manteau imperméable si le vent se lèverait pendant la traversée.',
        ],
        {
          fr: 'Choisissez la construction exacte après « au cas où ».',
          explain: b('Unlike si, the conjunction au cas où takes the conditional (se lèverait)!', 'Contrairement à « si », la locution « au cas où » exige le conditionnel (se lèverait) !'),
        },
      ),
      gap(
        P.completeText,
        'Si notre entreprise ___ un espace vélo sécurisé et ___ une prime transport modeste, de nombreux collègues ___ leur voiture dès le printemps.',
        [['installait'], ['proposait'], ['abandonneraient']],
        {
          choices: [
            ['installait', 'installerait', 'installe'],
            ['proposait', 'proposerait', 'proposera'],
            ['abandonneraient', 'abandonneront', 'abandonnaient'],
          ],
          explain: b('Both clauses after si take imparfait (installait, proposait), triggering conditionnel présent in the main clause (abandonneraient).', 'Les deux verbes dépendant de « si » restent à l’imparfait ; le résultat prend le conditionnel présent (abandonneraient).'),
        },
      ),
      dict(
        'Si nous réduisions nos trajets en voiture, nous économiserions beaucoup d’argent.',
        {
          voice: 'f',
          hint: b('Watch nous -ions in imparfait (réduisions) vs -rions in conditional (économiserions).', 'Distinguez « réduisions » (imparfait après si) et « économiserions » (conditionnel).'),
        },
      ),
      ord(
        P.order,
        'Tu gagnerais deux heures par semaine si tu travaillais de chez toi le vendredi.',
        {
          tr: b('You would save two hours a week if you worked from home on Fridays.', 'Tu gagnerais deux heures par semaine si tu travaillais de chez toi le vendredi.'),
          extra: ['gagneras'],
          explain: b('Main clause conditional first (Tu gagnerais…) + si-clause imparfait second (si tu travaillais…).', 'L’ordre inversé garde la règle : conditionnel en principale, imparfait après « si ».'),
        },
      ),
      say(
        'Et si tu essayais cette formule pendant un mois, tu verrais vite si elle te convient.',
        b('And if you tried this plan for a month, you would quickly see if it suits you.', 'Et si tu essayais cette formule pendant un mois, tu verrais vite si elle te convient.'),
        { tip: b('Deliver « Et si tu essayais… » warmly, like a helpful friend offering an easy test.', 'Prenez un ton complice et rassurant sur « Et si tu essayais… ». ') },
      ),
      pairs(
        P.match,
        [
          ['au cas où (+ cond.)', b('in case / just in case', 'dans l’éventualité où')],
          ['à ta place (+ cond.)', b('in your shoes / if I were you', 'si j’étais toi')],
          ['sinon (+ cond.)', b('otherwise', 'dans le cas contraire')],
          ['à supposer que (+ subj.)', b('supposing that', 'en admettant l’hypothèse que')],
          ['en cas de (+ nom)', b('in case of (+ noun)', 'si un événement survient')],
        ],
      ),
    ],
    [
      b('In TEF Oral Section B, answer objections with « Et si on… » (imparfait) + benefit (conditionnel) to sound collaborative.', 'En section B orale, répondez aux objections par « Et si on… » (imparfait) + avantage (conditionnel).'),
      b('Even when the si-clause comes second (Tu gagnerais… si tu travaillais…), keep imparfait right after si.', 'Même si « si » arrive en second (Tu gagnerais… si tu travaillais…), l’imparfait reste obligatoire après « si ».'),
      b('Remember the structural contrasts: si + imparfait, au cas où + conditionnel, en cas de + noun.', 'Retenez le trio : si + imparfait, au cas où + conditionnel, en cas de + nom.'),
    ],
    [
      ['un forfait', b('a flat-rate plan / package', 'abonnement à tarif fixe')],
      ['sans engagement', b('with no long-term commitment', 'résiliable à tout moment')],
      ['une navette', b('shuttle bus', 'véhicule faisant la liaison sur un court trajet')],
      ['valoir la peine', b('to be worth the trouble / worth trying', 'mériter d’être tenté')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-gr-08-l4-past-conditional-refutation', 'tef26-gr-08-l4-conditionnel-passe-et-refutation'],
    b('Past Conditional, Unconfirmed Press Facts & Refutation', 'Conditionnel passé, presse prudente et réfutation'),
    b('Use conditionnel passé for past unreal hypotheses and unconfirmed press claims, and craft a Section B refutation.', 'Employer le conditionnel passé pour l’irréel du passé et l’information journalistique prudente, puis rédiger une réfutation.'),
    [
      b('Form the conditionnel passé with avoir/être in the conditional + past participle', 'Former le conditionnel passé (aurait / serait + participe passé)'),
      b('Recognize journalistic conditional (serait dû à, auraient été touchés) as unverified claims in TEF CE/CO', 'Identifier le conditionnel journalistique (serait, auraient) comme fait non encore prouvé'),
      b('Write an 85-125 word Section B refutation and hybrid compromise paragraph', 'Rédiger un paragraphe de réfutation nuancée en section B (85 à 125 mots)'),
    ],
    13,
    [
      card(
        b('Two high-value TEF uses of conditionnel passé', 'Deux emplois essentiels du conditionnel passé au TEF'),
        b(
          'Form: **aurait / serait + participe passé** (*j’aurais accepté*, *elle serait partie*).\n1. **Unreal past & regrets**: *Si la ville avait investi plus tôt, la panne ne se **serait** pas **produite**.*\n2. **Press caution (unconfirmed information!)**: In TEF news clips and articles, **aurait / serait** means *"allegedly / reportedly"* - NOT a confirmed fact! (*Le suspect **aurait agi** seul* = Investigators suspect this, not proven yet.)',
          'Formation : **aurait / serait + participe passé** (*j’aurais refusé*, *ils seraient partis*).\n1. **Irréel du passé / regret** : *Si la ville avait agi plus tôt, cette crise n’**aurait** pas **eu lieu**.*\n2. **Conditionnel journalistique (fait non confirmé !)** : dans la presse et la radio du TEF, **aurait / serait** signale une **hypothèse ou rumeur non encore prouvée** (*L’incident **serait dû** à une panne* = selon les premiers éléments, sans certitude définitive).',
        ),
        {
          ex: [
            ['Selon plusieurs témoins, la voiture aurait roulé à vive allure.', b('According to several witnesses, the car was reportedly speeding (unconfirmed).', 'Selon plusieurs témoins, la voiture aurait roulé à vive allure.')],
            ['Si nous avions vérifié l’adresse, nous n’aurions pas perdu une heure.', b('If we had checked the address, we would not have lost an hour.', 'Si nous avions vérifié l’adresse, nous n’aurions pas perdu une heure.')],
          ],
        },
      ),
      doc(
        DOC_LONGUEUIL_INCIDENT,
        b('According to the Longueuil article, what is definitively confirmed vs still only suspected?', 'D’après la brève de Longueuil, qu’est-ce qui est certain et qu’est-ce qui reste une hypothèse ?'),
        [
          b('It is certain no one was injured; an electrical short circuit is only suspected as the cause.', 'Il est certain qu’il n’y a aucun blessé ; le court-circuit reste une simple hypothèse.'),
          b('It is proven that an electrical short circuit caused the fire; injuries are still unconfirmed.', 'Le court-circuit est prouvé ; le nombre de blessés reste encore incertain.'),
          b('Firefighters reportedly arrived after forty minutes to inspect the warehouse.', 'Les pompiers seraient arrivés quarante minutes après le début du feu.'),
          b('The owner confirmed that power had been shut off before 10:00 p.m.', 'Le propriétaire a confirmé avoir coupé le courant avant 22 h.'),
        ],
        {
          timer: 45,
          explain: b('« aucun blessé n’est à déplorer » uses indicative (confirmed), whereas « serait dû à un court-circuit » uses conditional (preliminary hypothesis).', 'L’indicatif (« aucun blessé n’est à déplorer ») marque la certitude ; « serait dû » indique une piste non encore confirmée.'),
        },
      ),
      hear(
        'Flash info de 13 h : une panne informatique paralyse depuis ce matin les bornes d’enregistrement de l’aéroport de Montréal. Plus de quatre cents passagers auraient manqué leur correspondance, mais la direction n’a pas encore publié de bilan officiel.',
        b('What status does the figure of four hundred passengers have in this broadcast?', 'Quel est le statut du chiffre de quatre cents passagers dans ce bulletin ?'),
        [
          b('It is an unconfirmed estimate not yet officially verified.', 'C’est une estimation non confirmée officiellement pour l’instant.'),
          b('Airport management officially confirmed four hundred missed flights.', 'La direction a officiellement confirmé quatre cents correspondances manquées.'),
          b('Four hundred passengers will receive compensation later today.', 'Quatre cents voyageurs recevront un remboursement dès ce soir.'),
          b('The computer outage affected only four hundred evening departures.', 'La panne informatique n’a touché que quatre cents vols du soir.'),
        ],
        {
          timer: 45,
          voice: 'm',
          explain: b('« auraient manqué » (conditionnel passé) + « n’a pas encore publié de bilan officiel » shows the figure is unconfirmed.', '« Auraient manqué » et l’absence de bilan officiel prouvent que l’information reste à confirmer.'),
        },
      ),
      conj(
        'pouvoir',
        b('conditionnel passé', 'conditionnel passé'),
        [
          ['j’', 'aurais pu'],
          ['tu', 'aurais pu'],
          ['il / elle', 'aurait pu'],
          ['nous', 'aurions pu'],
          ['vous', 'auriez pu'],
          ['ils / elles', 'auraient pu'],
        ],
        {
          given: [0, 3],
          prompt: b('Conjugate pouvoir in the conditionnel passé (avoir in conditional + pu).', 'Conjuguez pouvoir au conditionnel passé (avoir au conditionnel + pu).'),
          explain: b('Avoir in conditionnel présent (aurais, aurait, aurions, auriez, auraient) + invariable participle pu.', 'Auxiliaire avoir au conditionnel présent + participe passé « pu ».'),
        },
      ),
      mc(
        P.form,
        [
          'D’après les premiers éléments recueillis, l’alarme se serait déclenchée par erreur vers minuit.',
          'D’après les premiers éléments recueillis, l’alarme se sera déclenchée par erreur vers minuit.',
          'D’après les premiers éléments recueillis, l’alarme s’était déclencher par erreur vers minuit.',
          'D’après les premiers éléments recueillis, l’alarme déclencherait par erreur vers minuit.',
        ],
        {
          fr: 'Choisissez la forme journalistique prudente exprimant un fait passé non encore certifié.',
          explain: b('Reflexive conditionnel passé (« se serait déclenchée ») conveys an unverified past event.', 'Le conditionnel passé pronominal (« se serait déclenchée ») traduit une hypothèse sur un fait passé.'),
        },
      ),
      gap(
        P.completeText,
        'Si l’ancien gestionnaire ___ les plaintes des locataires l’hiver dernier, il ___ ces réparations urgentes. Selon un rapport interne, la fuite ___ due à une conduite gelée.',
        [['avait écouté'], ['aurait évité'], ['serait']],
        {
          choices: [
            ['avait écouté', 'écouterait', 'écoute'],
            ['aurait évité', 'éviterait', 'a évité'],
            ['serait', 'est', 'sera'],
          ],
          explain: b('Si + plus-que-parfait (avait écouté) -> conditionnel passé (aurait évité); unconfirmed cause -> conditionnel (serait).', 'Si + plus-que-parfait (avait écouté) -> conditionnel passé (aurait évité) ; hypothèse journalistique (serait).'),
        },
      ),
      sort(
        b('Sort each press headline into Confirmed fact (indicative) or Unconfirmed report (conditional).', 'Classez : fait confirmé (indicatif) ou information non confirmée (conditionnel).'),
        [b('Confirmed fact', 'Fait confirmé'), b('Unconfirmed report', 'Hypothèse / à confirmer')],
        [
          ['Le conseil municipal a voté le nouveau budget hier soir.', 0],
          ['Le suspect aurait pris la fuite par une porte de service.', 1],
          ['Trois lignes de bus resteront déviées jusqu’à vendredi.', 0],
          ['La panne serait liée à une surcharge du réseau électrique.', 1],
          ['Plusieurs associations dénoncent le retard des travaux.', 0],
          ['Une réouverture anticipée pourrait être décidée lundi.', 1],
        ],
      ),
      ord(
        P.order,
        'Si les travaux avaient commencé en avril, le pont aurait rouvert avant l’hiver.',
        {
          tr: b('If the roadworks had started in April, the bridge would have reopened before winter.', 'Si les travaux avaient commencé en avril, le pont aurait rouvert avant l’hiver.'),
          extra: ['commenceraient'],
          explain: b('Si + plus-que-parfait (avaient commencé) + conditionnel passé (aurait rouvert).', 'Irréel du passé : si + plus-que-parfait suivi du conditionnel passé.'),
        },
      ),
      dict(
        'Selon la direction, aucun dossier confidentiel n’aurait été perdu.',
        {
          voice: 'm2',
          hint: b('Watch « n’aurait été perdu » (passive conditionnel passé).', 'Attention à la négation et à la forme passive au conditionnel passé : « n’aurait été perdu ».'),
        },
      ),
      write(
        b('Guided Section B Refutation: Defending Hybrid Work (85-125 words)', 'Atelier Section B : réfuter l’interdiction du télétravail (85-125 mots)'),
        b('Write one balanced Section B refutation paragraph (85-125 words) responding to: « Il faudrait interdire totalement le télétravail dans les entreprises. » Concede one small point (certes…), refute using si + imparfait -> conditionnel présent, and propose a realistic hybrid compromise.', 'Rédigez un paragraphe nuancé de réfutation (85 à 125 mots) face à l’idée : « Il faudrait interdire totalement le télétravail dans les entreprises. » Concédez un point (certes…), réfutez grâce à si + imparfait -> conditionnel présent et proposez un compromis hybride réaliste.'),
        85,
        125,
        [
          b('Fair concession (Certes…) followed by clean pivot (Toutefois / Cependant)', 'Concession loyale (Certes…) suivie d’une transition nette'),
          b('At least 2 accurate si + imparfait -> conditionnel présent chains with zero *si + -rais errors', 'Au moins 2 chaînes si + imparfait -> conditionnel présent sans aucune faute après si'),
          b('Realistic hybrid alternative + 85-125 words', 'Compromis hybride crédible et longueur respectée (85-125 mots)'),
        ],
        'Certes, une présence régulière au bureau facilite parfois les échanges spontanés entre collègues. Toutefois, interdire totalement le télétravail serait une erreur contre-productive. Si les entreprises supprimaient toute flexibilité, de nombreux employés qualifiés perdraient un temps précieux dans les transports et chercheraient un poste ailleurs. À l’inverse, si chaque équipe adoptait un modèle hybride de deux jours à distance par semaine, la motivation augmenterait sans nuire à la cohésion du groupe. Cette formule équilibrée permettrait également de réduire les embouteillages aux heures de pointe tout en préservant les réunions en personne indispensables. Chacun y trouverait ainsi un véritable équilibre professionnel et familial.',
        {
          phrases: ['Certes… Toutefois…', 'Si les entreprises supprimaient… perdraient…', 'si chaque équipe adoptait… augmenterait…', 'Cette formule équilibrée permettrait…'],
          modelNote: b('Notice how hypothetical si-clauses compare two scenarios calmly (total ban vs 2-day hybrid) without aggressive slogans.', 'Deux hypothèses parallèles comparent calmement deux scénarios (interdiction totale contre modèle hybride) sans agressivité.'),
        },
      ),
      say(
        'Selon les premiers témoins, l’incident aurait été provoqué par une erreur d’aiguillage.',
        b('According to initial witnesses, the incident was reportedly caused by a track-switching error.', 'Selon les premiers témoins, l’incident aurait été provoqué par une erreur d’aiguillage.'),
        { tip: b('Give « aurait été provoqué » crisp news-anchor clarity.', 'Articulez nettement « aurait été provoqué » sur un ton posé de présentateur.') },
      ),
    ],
    [
      b('When reading or listening to TEF news items, treat aurait / serait as unconfirmed hypotheses rather than proven facts.', 'En lecture et écoute TEF, comprenez aurait / serait comme une information non encore confirmée.'),
      b('Si + plus-que-parfait -> conditionnel passé expresses unreal alternatives or regrets about past events.', 'Si + plus-que-parfait -> conditionnel passé sert à critiquer ou regretter une décision passée.'),
      b('In Section B refutations, pair si + imparfait with conditionnel présent to contrast bad policies with smart alternatives.', 'En réfutation section B, opposez deux hypothèses en si + imparfait -> conditionnel pour prouver l’efficacité de votre compromis.'),
    ],
    [
      ['un sinistre', b('a disaster / major incident (fire, flood)', 'événement grave causant des dégâts')],
      ['une correspondance', b('a connecting flight / train', 'changement d’avion ou de train')],
      ['être dû / due à', b('to be due to / caused by', 'avoir pour origine ou cause')],
      ['nuire à', b('to harm / undermine', 'porter atteinte à quelque chose')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-gr-08-l5-devoir-note', 'tef26-gr-08-l5-devoir-note-hypotheses'],
    b('Graded TEF Assignment: Conditional & Si-Clauses', 'Devoir noté type TEF : conditionnel et hypothèses'),
    b('Pass a timed TEF B1 test across reader letters, unconfirmed news audio, si-clause traps, conjugation, and dictation.', 'Réussir un devoir noté chronométré type TEF B1 : lettres de lecteurs, extraits radio, pièges avec si, conjugaison et dictée.'),
    [
      b('Verify hypothetical conditions and journalistic caution accurately under exam timers', 'Identifier hypothèses et réserves journalistiques sous contrainte de temps'),
      b('Avoid *si + conditional and irregular-stem errors across timed exercises', 'Éviter les fautes après si et sur les radicaux irréguliers en devoir chronométré'),
      b('Combine timed reading, single-play listening, and dictation accurately', 'Valider la synthèse lecture, écoute et dictée de fin de module'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: Conditional & Si-Clauses', 'Devoir noté type TEF : conditionnel et phrases avec si'),
        b(
          'Final assessment checklist:\n- **Reading items**: 50-55 s suggested timers.\n- **Listening clips**: single-play focus (40-45 s timer).\n- **Zero penalty** for wrong answers in the 2026 TEF: watch closely for **si + imparfait vs si + plus-que-parfait** and **journalistic conditional vs confirmed fact**!',
          'Consignes de ce devoir noté :\n- **Lecture (CE)** : repères de 50 à 55 s.\n- **Écoute (CO)** : écoute unique simulée (40 à 45 s).\n- **Zéro pénalité** pour erreur au TEF 2026 : distinguez nettement **si + imparfait / plus-que-parfait** et **conditionnel journalistique / fait établi** !',
        ),
      ),
      doc(
        DOC_RUE_PIETONNE,
        b('What compromise does Olivier Tremblay propose in his letter?', 'Quel compromis Olivier Tremblay propose-t-il dans sa lettre ?'),
        [
          b('Testing the pedestrian zone from June to September only before deciding whether to expand it.', 'Tester la zone piétonne uniquement de juin à septembre avant d’étendre éventuellement le projet.'),
          b('Closing the main avenue to cars year-round while compensating shopkeepers.', 'Fermer définitivement l’avenue toute l’année en indemnisant les commerçants.'),
          b('Allowing cars only during winter evenings to protect sales.', 'Autoriser les voitures uniquement les soirs d’hiver pour soutenir les ventes.'),
          b('Cancelling the pedestrian project because winter revenue dropped.', 'Annuler le projet piéton à cause d’une baisse déjà constatée des ventes.'),
        ],
        {
          timer: 50,
          explain: b('« si la municipalité testait une zone piétonne uniquement de juin à septembre… » expresses a seasonal trial compromise.', '« Si la municipalité testait une zone piétonne uniquement de juin à septembre » définit exactement sa proposition.'),
        },
      ),
      hear(
        'Dernière nouvelle à Québec : le service de traversier entre Québec et Lévis a repris à 14 h après une interruption de deux heures. Selon les premières informations syndicales, un défaut de capteur électronique aurait empêché la fermeture d’une rampe latérale, bien que la société de transport attende encore l’expertise complète.',
        b('What does the radio report say about the cause of the ferry interruption?', 'Que dit le reportage sur la cause de l’interruption du traversier ?'),
        [
          b('An electronic sensor fault is reportedly suspected, pending full technical inspection.', 'Un défaut de capteur serait en cause, en attendant l’expertise technique complète.'),
          b('The transport company confirmed that a broken motor delayed departures for two hours.', 'La société a confirmé qu’une panne de moteur avait bloqué le navire.'),
          b('Union leaders proved that a side ramp had been damaged by waves.', 'Les syndicats ont prouvé qu’une rampe avait été endommagée par les vagues.'),
          b('Ferry service will stay interrupted until inspectors complete their report.', 'Le service restera interrompu jusqu’à la fin de l’expertise technique.'),
        ],
        {
          timer: 40,
          voice: 'f',
          explain: b('« aurait empêché » + « attende encore l’expertise complète » means the sensor issue is reported but not yet officially proven.', '« Aurait empêché » suivi de « attende encore l’expertise » signale une cause encore hypothétique.'),
        },
      ),
      mc(
        P.form,
        [
          'Si votre équipe acceptait ce nouveau calendrier, le client signerait le contrat dès demain.',
          'Si votre équipe accepterait ce nouveau calendrier, le client signerait le contrat dès demain.',
          'Si votre équipe accepte ce nouveau calendrier, le client signerait le contrat dès demain.',
          'Si votre équipe aurait accepté ce nouveau calendrier, le client signerait dès demain.',
        ],
        {
          fr: 'Choisissez la phrase respectant la règle des hypothèses.',
          timer: 30,
          explain: b('Main verb is conditionnel présent (signerait), requiring imparfait right after si (acceptait).', 'Le verbe principal étant au conditionnel présent (signerait), « si » demande l’imparfait (acceptait).'),
        },
      ),
      mc(
        P.form,
        [
          'Si j’avais su que le bureau fermait à 16 h, je serais venu plus tôt avec mes justificatifs.',
          'Si j’aurais su que le bureau fermait à 16 h, je serais venu plus tôt avec mes justificatifs.',
          'Si j’avais su que le bureau fermait à 16 h, je viendrais plus tôt avec mes justificatifs.',
          'Si je savais que le bureau fermait à 16 h, je suis venu plus tôt avec mes justificatifs.',
        ],
        {
          fr: 'Choisissez la phrase exacte exprimant un regret sur un fait passé.',
          timer: 30,
          explain: b('Si + plus-que-parfait (avais su) -> conditionnel passé (serais venu). Never *si j’aurais su!', 'Irréel du passé : si + plus-que-parfait (avais su) -> conditionnel passé (serais venu).'),
        },
      ),
      conj(
        'aller',
        b('conditionnel présent', 'conditionnel présent'),
        [
          ['j’', 'irais'],
          ['tu', 'irais'],
          ['il / elle', 'irait'],
          ['nous', 'irions'],
          ['vous', 'iriez'],
          ['ils / elles', 'iraient'],
        ],
        {
          given: [0, 3],
          prompt: b('Conjugate aller in the conditionnel présent (irregular stem: ir-).', 'Conjuguez aller au conditionnel présent (radical irrégulier : ir-).'),
          explain: b('Aller uses the future stem ir- + imparfait endings: irais, irait, irions, iriez, iraient.', 'Aller emploie le radical ir- suivi des terminaisons de l’imparfait.'),
        },
      ),
      gap(
        P.completeText,
        'Si vous ___ le rapport avant midi, nous ___ l’envoyer au directeur ce soir. En revanche, si nous ___ trois jours supplémentaires, l’analyse financière serait bien plus complète.',
        [['terminez'], ['pourrons'], ['obtenions']],
        {
          choices: [
            ['terminez', 'terminerez', 'termineriez'],
            ['pourrons', 'pourrions', 'pouvons'],
            ['obtenions', 'obtiendrions', 'obtenons'],
          ],
          explain: b('First sentence = real plan (si + présent -> futur simple pourrons); second sentence = hypothetical (si + imparfait obtenions -> conditionnel serait).', 'Première phrase : réel (si + présent -> futur simple pourrons) ; seconde : hypothèse (si + imparfait obtenions -> conditionnel serait).'),
        },
      ),
      ord(
        P.order,
        'Si vous nous accordiez un délai supplémentaire, nous pourrions vérifier chaque chiffre.',
        {
          tr: b('If you granted us extra time, we could verify every figure.', 'Si vous nous accordiez un délai supplémentaire, nous pourrions vérifier chaque chiffre.'),
          extra: ['accorderiez'],
          explain: b('Polite workplace negotiation: si + imparfait (accordiez) -> conditionnel (pourrions).', 'Négociation professionnelle courtoise : si + imparfait (accordiez) -> conditionnel présent (pourrions).'),
        },
      ),
      doc(
        DOC_BUDGET,
        b('What do the opposition’s preliminary figures imply about cutting monthly transit fares by 20%?', 'Qu’indiquent les chiffres préliminaires cités par l’opposition au sujet de la baisse de 20 % des tarifs ?'),
        [
          b('It is estimated to cost nearly four million dollars yearly, though it could save money by avoiding road widening.', 'Elle coûterait près de quatre millions par an, tout en permettant d’éviter l’élargissement coûteux de deux boulevards.'),
          b('City council officially proved the discount would lose four million dollars every month.', 'Le conseil a prouvé que cette remise ferait perdre quatre millions par mois.'),
          b('The measure would force the city to widen two main boulevards next year.', 'La mesure obligerait la ville à élargir deux grands boulevards dès l’an prochain.'),
          b('Preliminary figures show the reduction would have zero net cost for the budget.', 'Les chiffres préliminaires montrent que la baisse n’aurait aucun coût budgétaire.'),
        ],
        {
          timer: 55,
          explain: b('« coûterait près de quatre millions… mais permettrait d’éviter l’élargissement coûteux… » uses conditional for projected estimates.', '« Coûterait… mais permettrait d’éviter… » traduit une projection budgétaire encore estimative.'),
        },
      ),
      hear(
        'Bonjour madame Roy, c’est monsieur Bellemare de l’agence immobilière. Si vous acceptiez de signer le renouvellement pour vingt-quatre mois plutôt que douze, le propriétaire renoncerait à la hausse prévue cette année et remplacerait le réfrigérateur dès le mois prochain. Réfléchissez-y et rappelez-moi demain.',
        b('What two concessions does the landlord offer if Mrs. Roy signs a 24-month renewal?', 'Quelles deux concessions le propriétaire offre-t-il si madame Roy signe pour vingt-quatre mois ?'),
        [
          b('He would waive this year’s rent increase and replace the refrigerator next month.', 'Il renoncerait à la hausse de loyer cette année et remplacerait le réfrigérateur le mois prochain.'),
          b('He would lower the current rent and paint the kitchen next week.', 'Il baisserait le loyer actuel et repeindrait la cuisine la semaine prochaine.'),
          b('He would include electricity in the lease and install a new washer.', 'Il inclurait l’électricité dans le bail et installerait une laveuse neuve.'),
          b('He would freeze the rent for two years without changing any appliances.', 'Il gèlerait le loyer pendant deux ans sans remplacer d’appareil.'),
        ],
        {
          timer: 45,
          voice: 'm2',
          explain: b('« renoncerait à la hausse prévue… et remplacerait le réfrigérateur » states the exact conditional offer.', 'Le propriétaire renoncerait à la hausse prévue et remplacerait le réfrigérateur dès le mois prochain.'),
        },
      ),
      dict(
        'Si la municipalité subventionnait les abonnements, davantage d’habitants choisiraient le train.',
        {
          voice: 'f2',
          hint: b('Capstone dictation: watch double n in subventionnait (imparfait) and choisiraient (conditionnel).', 'Dictée finale : attention aux deux « n » de « subventionnait » (imparfait) et au conditionnel « choisiraient ».'),
        },
      ),
    ],
    [
      b('Watch both parts of every si-sentence: present -> future; imparfait -> conditional; plus-que-parfait -> past conditional.', 'Vérifiez toujours les deux membres d’une phrase avec si : présent/futur, imparfait/conditionnel, plus-que-parfait/conditionnel passé.'),
      b('Never mistake journalistic conditional (coûterait, aurait empêché) for a proven fact in CE/CO questions.', 'Ne confondez jamais le conditionnel journalistique avec une certitude établie en CE ou en CO.'),
      b('Polite negotiation with conditionnel turns rigid disagreements into winning B1/B2 persuasion.', 'La négociation au conditionnel transforme un désaccord rigide en persuasion B1/B2 efficace.'),
    ],
    [
      ['les retombées (f.)', b('economic impact / spinoffs', 'effets positifs ou résultats concrets')],
      ['s’avérer concluant(e)', b('to prove successful / conclusive', 'se révéler efficace après essai')],
      ['subventionner', b('to subsidize', 'aider financièrement par une subvention')],
      ['renoncer à', b('to give up / waive', 'abandonner volontairement un droit ou projet')],
      ['l’expertise (f.)', b('technical inspection / assessment', 'examen approfondi par un spécialiste')],
    ],
  ),
];

export default lessons;
