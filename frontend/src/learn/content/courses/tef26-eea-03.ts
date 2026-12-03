import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, doc, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Unusual animal rescues and quirky local encounters are classic B1 prompts in TEF Expression Ecrite Section A. Stand out by combining vivid rescue verbs (intervenir, dégager, recueillir, relâcher), emergency/vet coordination, plus-que-parfait backstory (s’était réfugié), and one brief quote full of gentle humor.',
    'Les sauvetages d’animaux et scènes insolites sont des grands classiques B1 en Section A d’Expression Écrite du TEF. Démarquez-vous par des verbes d’action précis (intervenir, dégager, recueillir, relâcher), le recours aux pompiers ou vétérinaires, un plus-que-parfait explicatif et une brève citation souriante.',
  ),
  outcomes: [
    b('Combine imparfait scene-setting, passe compose rescue action, and plus-que-parfait backstory cleanly', 'Maîtriser le trio imparfait, passé composé d’action et plus-que-parfait explicatif'),
    b('Coordinate firefighters, veterinarians, and witnesses using natural B1 rescue vocabulary', 'Faire intervenir pompiers, vétérinaires et témoins avec un lexique animalier B1 précis'),
    b('Weave one short, properly punctuated French quote (« ... », a souri...) into a press brief', 'Intégrer une brève citation bien ponctuée (« ... », a souri...) dans un fait divers'),
    b('Write vivid 95-120 word B1 Section A continuations with a warm, realistic closing', 'Rédiger des suites vivantes de 95 à 120 mots avec une chute chaleureuse et crédible'),
  ],
};

const LEAD_KITTEN: Doc = {
  look: 'article',
  title: b('Insolite - Rue des Ecoles (Rouen)', 'Insolite - Rue des Écoles (Rouen)'),
  text: 'Hier matin, vers 8 h 10, rue des Écoles à Rouen, des riverains ont entendu de faibles miaulements provenant du capot d’une camionnette garée devant une boulangerie…',
};

const LEAD_DEER: Doc = {
  look: 'article',
  title: b('Faits divers - Parc de la Confederation (Ottawa)', 'Faits divers - Parc de la Confédération (Ottawa)'),
  text: 'Mercredi matin, alors que des joggeurs couraient le long du sentier gelé au parc de la Confédération, un jeune cerf effrayé s’est retrouvé coincé entre deux barreaux d’une haute clôture métallique…',
};

const LEAD_PARROT: Doc = {
  look: 'article',
  title: b('Scene insolite - Quincaillerie du Port (Marseille)', 'Scène insolite - Quincaillerie du Port (Marseille)'),
  text: 'Mardi à l’ouverture, à la quincaillerie du Port à Marseille, la gérante a découvert un perroquet vert et rouge perché calmement sur une étagère de pots de peinture…',
};

const LEAD_FOX: Doc = {
  look: 'article',
  title: b('Cour d’ecole - Ecole Saint-Michel (Sherbrooke)', 'Cour d’école - École Saint-Michel (Sherbrooke)'),
  text: 'Jeudi matin, vers 10 h 40, pendant la récréation à l’école primaire Saint-Michel de Sherbrooke, les élèves ont aperçu un petit renard roux blotti sous le toboggan de la cour…',
};

const LEAD_SWAN: Doc = {
  look: 'article',
  title: b('Breve matinale - Place Darcy (Dijon)', 'Brève matinale - Place Darcy (Dijon)'),
  text: 'Tôt ce matin, vers 6 h 15, place Darcy à Dijon, un livreur qui déchargeait des caisses de pain a vu un grand cygne blanc marcher lentement sur le trottoir désert…',
};

const C = 'tef26-eea-03';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-eea-03-l1-animal-rescue-actions', 'tef26-eea-03-l1-sauvetages-et-plus-que-parfait'],
    b('Rescue verbs & plus-que-parfait backstory', 'Verbes d’action et plus-que-parfait d’explication'),
    b('Upgrade A2 storytelling to B1 by pairing vivid animal-rescue verbs with plus-que-parfait clues explaining how the animal got there.', 'Passer au niveau B1 grâce aux verbes précis de sauvetage animalier et au plus-que-parfait qui explique la scène.'),
    [
      b('Contrast sudden rescue actions (passe compose) with prior causes (plus-que-parfait)', 'Opposer l’intervention soudaine (passé composé) à la cause antérieure (plus-que-parfait)'),
      b('Describe cautious animal handling without panic using exact B1 verbs', 'Décrire une capture prudente et calme grâce aux verbes B1 adaptés'),
      b('Use natural rescue actors (sapeurs-pompiers, vétérinaire, riverains) coherently', 'Mobiliser pompiers, vétérinaire et riverains de façon cohérente'),
    ],
    12,
    [
      exam(
        b('What pushes a TEF Section A script from A2 into solid B1 (NCLC 6-7+)?', 'Ce qui hisse une copie TEF Section A du niveau A2 au niveau B1 (NCLC 6-7+)'),
        b(
          'At **A2**, simple *passé composé* chronology is enough. At **B1**, TEF graders look for three upgrades inside your **95-120 words**:\n1. **Three-tense precision**: *imparfait* mood + *passé composé* action + at least one **plus-que-parfait** (*il s’était réfugié*, *il avait pris peur*).\n2. **Specific verbs** instead of *faire / aller*: *intervenir, dégager, recueillir, rassurer, relâcher*.\n3. **Human touch**: a witness reaction or short quote showing warmth and realism.',
          'Au niveau **A2**, une suite simple au *passé composé* suffit. Au niveau **B1**, le jury attend trois marqueurs clés dans vos **95-120 mots** :\n1. **Maîtrise des trois temps** : *imparfait* de décor + *passé composé* d’action + au moins un **plus-que-parfait** (*il s’était réfugié*, *il avait échappé*).\n2. **Verbes précis** : *intervenir, dégager, recueillir, rassurer, relâcher*.\n3. **Touche humaine** : réaction de témoin ou brève citation souriante.',
        ),
      ),
      card(
        b('Why plus-que-parfait shines in animal-rescue briefs', 'Pourquoi le plus-que-parfait brille dans un fait divers animalier'),
        b(
          'Whenever an unusual animal turns up under a car hood, inside a schoolyard, or in a shop, readers immediately ask **HOW did it get there?** Answer in one crisp clause using **plus-que-parfait** (`avait / était + participe passé`):\n• *Il **s’était glissé** sous le capot pour chercher la chaleur du moteur.*\n• *L’oiseau **s’était échappé** d’une cage restée entrouverte.*\n• *Le jeune cerf **avait perdu** sa trace pendant la nuit.*',
          'Lorsqu’un animal surgit sous un capot, dans une cour ou un magasin, le lecteur se demande aussitôt : **comment est-il arrivé là ?** Répondez en une proposition au **plus-que-parfait** :\n• *Le chaton **s’était glissé** sous le moteur pour se réchauffer.*\n• *L’oiseau **s’était envolé** par une fenêtre entrouverte.*\n• *Le petit renard **avait fui** le vent glacial de la nuit.*',
        ),
        {
          ex: [
            ['Le chaton s’était caché près du radiateur encore tiède.', b('The kitten had hidden near the still-warm radiator.', 'Antériorité expliquant le sauvetage.')],
            ['Les sapeurs-pompiers sont intervenus en moins de dix minutes.', b('Firefighters arrived on scene in under ten minutes.', 'Action rapide avec auxiliaire être.')],
          ],
        },
      ),
      flash(
        b('B1 animal rescue & emergency verbs', 'Verbes B1 de sauvetage animalier et secours'),
        [
          ['intervenir (est intervenu)', b('to step in / respond (emergency crew)', 'arriver sur place pour agir (auxiliaire être)')],
          ['dégager', b('to free / pull clear from a tight spot', 'libérer d’un endroit coincé')],
          ['recueillir', b('to take in / rescue gently', 'accueillir et mettre en sécurité')],
          ['blotti(e)', b('huddled / curled up tight', 'replié sur soi pour se protéger')],
          ['effrayé(e)', b('frightened / startled', 'pris de peur')],
          ['relâcher', b('to release back into the wild', 'remettre en liberté dans la nature')],
        ],
      ),
      doc(
        LEAD_KITTEN,
        b('Which detail gives LEAD_KITTEN the best B1 rescue sequence?', 'Quelle suite offre au chaton de Rouen le meilleur enchaînement de niveau B1 ?'),
        [
          b('The driver opened the hood gently, called the fire brigade to extract the scared kitten safely, and learned it had climbed in for warmth overnight.', 'Le chauffeur a soulevé le capot avec prudence, alerté les pompiers pour dégager le chaton qui s’était glissé au chaud pendant la nuit.'),
          b('The driver turned on the loud radio until the kitten ran onto the busy highway alone.', 'Le chauffeur a mis la radio très fort pour faire fuir le chaton vers la grande route.'),
          b('Everyone stood around listening to meows for five hours without opening the hood.', 'Tout le monde a écouté les miaulements pendant cinq heures sans jamais ouvrir le capot.'),
          b('A giant eagle flew down inside the bakery and ate all the croissants instead.', 'Un aigle géant est entré dans la boulangerie et a mangé tous les croissants.'),
        ],
        {
          explain: b('Careful hood opening + fire crew extraction + plus-que-parfait cause ("s’était glissé au chaud") hits every B1 narrative expectation.', 'Prudence, appel aux secours et cause au plus-que-parfait (« s’était glissé au chaud ») répondent exactement aux critères B1.'),
        },
      ),
      mc(
        P.best,
        [
          'Tout grelottant de froid, le petit animal s’était probablement faufilé sous le véhicule durant la nuit.',
          'Le petit animal se faufile sous le véhicule hier et maintenant il a très froid.',
          'Il faisait très froid parce que le petit animal a acheté une voiture chaude.',
          'Le chaton était caché déjà quand il entre sous la camionnette le matin.',
        ],
        {
          fr: 'Quelle phrase explique l’origine de l’incident au plus-que-parfait de manière vivante et correcte ?',
          explain: b('"S’était probablement faufilé" uses pronominal plus-que-parfait cleanly while "tout grelottant" adds vivid B1 detail.', '« S’était probablement faufilé » utilise juste le plus-que-parfait pronominal avec un détail expressif.'),
        },
      ),
      sort(
        b('Sort each clause into Prior cause (Plus-que-parfait) or Present-scene action (Passé composé).', 'Classez : Cause antérieure (Plus-que-parfait) ou Action du sauvetage (Passé composé).'),
        [b('Prior cause (Plus-que-parfait)', 'Cause antérieure (Plus-que-parfait)'), b('Rescue action (Passé composé)', 'Action du sauvetage (Passé composé)')],
        [
          ['L’animal avait profité d’un portail mal fermé.', 0],
          ['Les pompiers ont soulevé prudemment la grille.', 1],
          ['L’oiseau s’était échappé de sa volière la veille.', 0],
          ['Un vétérinaire a examiné la patte blessée.', 1],
          ['Personne n’avait remarqué son absence avant l’aube.', 0],
          ['Les riverains ont applaudi la libération du cerf.', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['les sapeurs-pompiers', b('firefighters / fire brigade', 'secouristes qui interviennent aussi pour les animaux')],
          ['les riverains', b('local residents / neighbors on the street', 'habitants d’une rue ou d’un quartier')],
          ['se faufiler', b('to slip / squeeze into a narrow gap', 'se glisser dans un endroit étroit')],
          ['boiter', b('to limp', 'marcher difficilement à cause d’une patte blessée')],
          ['un centre de soins', b('a wildlife / veterinary care center', 'lieu spécialisé qui soigne la faune blessée')],
        ],
      ),
      gap(
        P.completeText,
        'Les passants ___ autour du capot. Pendant la nuit, un chaton ___ près du moteur encore tiède ; les secours ___ rapidement pour le libérer.',
        [['se sont rassemblés'], ['s’était réfugié'], ['sont intervenus']],
        {
          choices: [
            ['se sont rassemblés', 'rassemblaient', 's’étaient rassemblé'],
            ['s’était réfugié', 'se réfugie', 'réfugiera'],
            ['sont intervenus', 'ont intervenu', 'intervenaient'],
          ],
          explain: b('Event (se sont rassemblés), earlier shelter (s’était réfugié), emergency arrival with etre (sont intervenus).', 'Rassemblement (passé composé), refuge antérieur (plus-que-parfait), puis intervention avec être (sont intervenus).'),
        },
      ),
      ord(
        P.order,
        'Les sapeurs-pompiers sont intervenus rapidement pour dégager le jeune animal.',
        {
          tr: b('The firefighters stepped in quickly to free the young animal.', 'Les sapeurs-pompiers sont intervenus rapidement pour dégager le jeune animal.'),
          extra: ['toujours'],
          explain: b('Subject + etre auxiliary + past participle + adverb (sont intervenus rapidement) + purpose (pour dégager le jeune animal).', 'Sujet pluriel + sont intervenus (accord -s) + adverbe + but.'),
        },
      ),
      conj(
        'intervenir',
        b('Passe compose (etre verb + plural agreement!)', 'Passé composé (auxiliaire être et accord !)'),
        [
          ['je', 'suis intervenu'],
          ['il', 'est intervenu'],
          ['elle', 'est intervenue'],
          ['nous', 'sommes intervenus'],
          ['vous', 'êtes intervenus'],
          ['ils', 'sont intervenus'],
        ],
        {
          given: [0, 3],
          explain: b('Intervenir conjugates just like venir: etre + intervenu(e)(s). Essential verb for rescues!', 'Intervenir suit venir : auxiliaire être et accord avec le sujet (est intervenue, sont intervenus).'),
        },
      ),
    ],
    [
      b('Use plus-que-parfait ("s’était glissé", "avait fui") once in every B1 story to explain how the incident began.', 'Glissez un plus-que-parfait (« s’était glissé », « avait fui ») pour éclairer l’origine du fait divers.'),
      b('Pick exact rescue verbs (intervenir, dégager, recueillir, relâcher) instead of vague A2 verbs.', 'Remplacez « faire » ou « prendre » par des verbes exacts : intervenir, dégager, recueillir, relâcher.'),
      b('Remember that intervenir always takes être ("les secours sont intervenus").', 'Attention : intervenir prend toujours l’auxiliaire être (« les secours sont intervenus »).'),
    ],
    [
      ['les riverains', b('local street residents', 'personnes habitant juste à côté')],
      ['intervenir', b('to intervene / respond (takes etre)', 'venir agir rapidement sur place')],
      ['dégager', b('to extract / clear safely', 'sortir quelqu’un ou un animal d’un endroit coincé')],
      ['recueillir', b('to take in / rescue', 'mettre à l’abri pour soigner ou protéger')],
      ['relâcher', b('to release back to nature', 'rendre sa liberté à un animal sauvage')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-eea-03-l2-quotes-tension-humor', 'tef26-eea-03-l2-citations-tension-et-humour'],
    b('French quotes, calm tension & warm humor', 'Guillemets français, tension maîtrisée et humour'),
    b('Punctuate direct witness quotes accurately, show calm rescue tension, and end unusual animal encounters with memorable charm.', 'Ponctuer une brève citation en français, doser la tension du sauvetage et conclure avec humour et chaleur.'),
    [
      b('Insert and punctuate a brief French quote (« ... », a confié...) without awkward reporting errors', 'Ponctuer avec exactitude une brève citation (« ... », a confié...)'),
      b('Contrast animal fear and careful human calm using B1 adjectives and participial openers', 'Rendre la frayeur de l’animal et le calme des sauveteurs avec justesse'),
      b('Avoid choppy A2 dialogue tags and melodramatic exaggeration', 'Éviter les incises lourdes et les réactions invraisemblables'),
    ],
    12,
    [
      trap(
        b('Quote-Punctuation & "Il a dit que..." Traps', 'Les pièges de ponctuation et de discours direct au TEF'),
        b(
          'When candidates add a witness quote in Section A, two errors appear constantly:\n1. Mixing English quotes with missing reporting inversion: write **« ... », s’est exclamée une riveraine**, with the **comma right AFTER `»`** and the **verb BEFORE the subject** (*a souri le gérant*, *a confié le vétérinaire*).\n2. Writing a long five-line conversation like a play script. In a 100-word press brief, keep **ONE vivid 8-12 word quote** maximum!',
          'Lorsque les candidats citent un témoin en Section A, deux erreurs reviennent souvent :\n1. Oublier la ponctuation française ou l’inversion : écrivez **« ... », s’est exclamée une passante**, avec la **virgule après `»`** et le **verbe AVANT le sujet** (*a souri le gérant*).\n2. Rédiger un long dialogue de théâtre. Dans un texte de 100 mots, une **seule phrase vive de 8 à 12 mots** suffit largement !',
        ),
      ),
      tip(
        b('Adding gentle press humor to unusual animal stories', 'Apporter une touche souriante à un fait divers insolite'),
        b(
          'Local French newspapers love gentle irony in animal encounters (a parrot at a paint shop, a fox at school, a swan outside a bakery). One playful phrase from a shopkeeper or witness elevates your tone to genuine B1+:\n• *« Il voulait sans doute choisir la couleur du salon », a plaisanté la gérante.*\n• *« C’était notre élève le plus silencieux de la matinée », a souri la maîtresse.*\n• *« Ce visiteur matinal cherchait sûrement un croissant chaud », a confié le livreur.*',
          'La presse locale adore l’humour doux dans les récits insolites d’animaux. Une seule réplique souriante donne un relief B1+ immédiat :\n• *« Il voulait sans doute choisir une couleur de peinture », a plaisanté la gérante.*\n• *« C’était l’élève le plus sage de la récréation », a souri l’enseignante.*\n• *« Ce client matinal venait sûrement chercher un croissant chaud », a confié le livreur.*',
        ),
      ),
      flash(
        b('Reporting verbs & sensory rescue expressions', 'Verbes de parole et sensations de sauvetage'),
        [
          ['plaisanter (a plaisanté)', b('to joke lightly', 'dire une remarque drôle avec sourire')],
          ['rassurer (a rassuré)', b('to reassure / calm fears', 'redonner confiance en calmant l’inquiétude')],
          ['confier (a confié)', b('to share / tell reporters', 'raconter avec sincérité à un journaliste')],
          ['à l’aide d’une couverture', b('using a blanket (to calm an animal)', 'en couvrant doucement pour calmer l’animal')],
          ['sain et sauf / saine et sauve', b('safe and sound', 'sorti du danger sans aucune blessure')],
          ['sous les applaudissements', b('amid applause', 'accompagné par les bravos des témoins')],
        ],
      ),
      doc(
        LEAD_DEER,
        b('In LEAD_DEER, how can rescuers free the trapped deer realistically on a freezing morning?', 'Dans l’amorce du parc d’Ottawa, comment dégager le jeune cerf de façon réaliste par matin glacial ?'),
        [
          b('Joggers stayed back to avoid panicking it while wildlife officers spread the fence bars carefully with hydraulic tools and guided it back to the woods.', 'Les joggeurs ont gardé leurs distances pour ne pas l’effrayer, tandis que les agents ont écarté les barreaux avec une pince avant de le guider vers les bois.'),
          b('The joggers fed the deer hot coffee until it shrank small enough to walk away.', 'Les joggeurs ont donné du café chaud au cerf pour qu’il rétrécisse tout seul.'),
          b('Everyone shouted loudly together so the deer would jump ten metres over the metal fence.', 'Tous les passants ont crié très fort pour faire sauter le cerf à dix mètres de haut.'),
          b('The fence disappeared under the snow and nobody ever saw the deer again.', 'La clôture a disparu dans la neige et personne n’a jamais revu le cerf.'),
        ],
        {
          explain: b('Keeping distance to lower stress + spreading the bars cleanly + guiding back to woodland shows B1 rescue realism.', 'Garder ses distances, écarter les barreaux avec des outils et guider vers les bois est précis et crédible.'),
        },
      ),
      mc(
        P.best,
        [
          '« Il faut couvrir ses yeux pour le calmer tout de suite », a expliqué l’agent en tendant une couverture épaisse.',
          '« Il faut couvrir ses yeux pour le calmer tout de suite » l’agent il a dit avec une couverture.',
          'L’agent a crié que : nous devons couvrir les yeux de l’animal pour qu’il est calme.',
          '« Il faut couvrir ses yeux », l’agent a expliqué et puis tout le monde a parlé.',
        ],
        {
          fr: 'Quelle phrase insère correctement une citation directe avec incise inversée ?',
          explain: b('Exact French typography: « ... », + inverted verb + subject (a expliqué l’agent) + simultaneous gerund (en tendant...).', 'Ponctuation parfaite (« ... », + verbe inversé « a expliqué l’agent ») suivie d’un gérondif descriptif.'),
        },
      ),
      sort(
        b('Sort each sentence into Natural B1 press humor / warmth or Clumsy / melodramatic.', 'Classez : Touche chaleureuse / humour B1 ou Maladroit / exagéré.'),
        [b('Natural B1 warmth / humor', 'Humour / chaleur B1'), b('Clumsy / melodramatic', 'Maladroit ou exagéré')],
        [
          ['« C’était notre plus beau visiteur du mois », a plaisanté la vendeuse.', 0],
          ['Tous les joggeurs ont pleuré pendant deux heures sur la neige.', 1],
          ['Le jeune cerf a bondi sain et sauf vers les arbres sous les sourires.', 0],
          ['Ce sauvetage incroyable a sauvé la planète entière mardi.', 1],
          ['« Il avait surtout besoin de calme », a confié le vétérinaire.', 0],
          ['Et puis tout le monde a fait une fête géante jusqu’à minuit.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Les agents ont ___ les barreaux sans bruit. Libéré, le cerf s’est éloigné ___ vers la forêt, ___ par les joggeurs soulagés.',
        [['écarté'], ['sain et sauf'], ['salué']],
        {
          choices: [
            ['écarté', 'effrayé', 'fermé'],
            ['sain et sauf', 'blessé grave', 'tout froid'],
            ['salué', 'oublié', 'grondé'],
          ],
          explain: b('Spread the bars apart (écarté), safe and sound (sain et sauf), cheered/greeted warmly (salué par).', '« Écarté » les barreaux, « sain et sauf » et « salué » par les témoins.'),
        },
      ),
      ord(
        P.order,
        '« Il cherchait juste un endroit chaud », a souri la commerçante.',
        {
          tr: b('"He was just looking for a warm spot," smiled the shopkeeper.', '« Il cherchait juste un endroit chaud », a souri la commerçante.'),
          extra: ['jamais'],
          explain: b('Quote (« Il cherchait juste un endroit chaud », ) + inverted verb (a souri) + subject (la commerçante.).', 'Citation entre guillemets suivie de la virgule et du verbe inversé (« a souri la commerçante »).'),
        },
      ),
      pairs(
        P.match,
        [
          ['garder ses distances', b('to keep one’s distance (avoid scaring)', 'rester assez loin pour ne pas stresser l’animal')],
          ['écarter les barreaux', b('to spread the bars apart', 'ouvrir l’espace entre deux barres métalliques')],
          ['apaiser / calmer', b('to soothe / calm down', 'faire diminuer la peur')],
          ['une pince hydraulique', b('hydraulic rescue cutters/spreaders', 'outil puissant utilisé par les pompiers')],
          ['rejoindre les bois', b('to head back into the woods', 'retourner dans la forêt proche')],
        ],
      ),
      conj(
        'accueillir',
        b('Passe compose (Watch irregular -ir family like recueillir!)', 'Passé composé (même modèle que recueillir !)'),
        [
          ['j’', 'ai accueilli'],
          ['tu', 'as accueilli'],
          ['il / elle', 'a accueilli'],
          ['nous', 'avons accueilli'],
          ['vous', 'avez accueilli'],
          ['ils / elles', 'ont accueilli'],
        ],
        {
          given: [0, 4],
          explain: b('Accueillir and recueillir form past participles in -i (accueilli, recueilli) with double -ll-! Note present tense ends like -er: il recueille.', 'Accueillir et recueillir gardent deux -l- et prennent -i au passé composé (accueilli, recueilli).'),
        },
      ),
    ],
    [
      b('Keep quotes brief (one lively 8-12 word sentence) and invert the reporting verb after the comma ("... », a souri le gérant.").', 'Limitez le discours direct à une phrase vive suivie de la virgule et du verbe inversé.'),
      b('Cover an animal’s eyes or wrap it gently in a blanket ("à l’aide d’une couverture") to explain calm rescues realistically.', 'Utilisez des gestes réalistes (garder ses distances, couvrir doucement) pour rendre le sauvetage crédible.'),
      b('Close unusual encounters with a warm wink or relief phrase ("sain et sauf", "a plaisanté le témoin").', 'Terminez par une note humaine ou un clin d’œil léger (« sain et sauf », « a plaisanté... »).'),
    ],
    [
      ['sain et sauf', b('safe and sound (unharmed)', 'indemne, hors de danger')],
      ['garder ses distances', b('to keep back safely', 'ne pas s’approcher trop près')],
      ['écarter', b('to widen / spread apart', 'élargir l’espace entre deux éléments')],
      ['plaisanter', b('to joke warmly', 'dire un mot léger pour faire sourire')],
      ['confier à', b('to tell / share with reporters', 'raconter volontiers à un journaliste')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-eea-03-l3-unusual-encounter-shop', 'tef26-eea-03-l3-rencontre-insolite-et-dialogue'],
    b('Unusual encounters & reporter phone-in', 'Rencontre insolite en boutique et entretien témoin'),
    b('Turn a quirky parrot encounter in Marseille into a crisp press story with timed reading, reporter call-in, and sensory details.', 'Transformer l’apparition d’un perroquet dans une quincaillerie marseillaise en fait divers vif avec entretien témoin.'),
    [
      b('Spot the most plausible B1 twist for an unusual shop encounter under a timer', 'Repérer sous chrono le rebondissement B1 le plus crédible pour une scène insolite en boutique'),
      b('Blend reported details and a short witty quote during a simulated reporter interview', 'Associer faits précis et brève touche d’humour lors d’un appel journaliste'),
      b('Avoid repetitive starters by using B1 temporal and participatory openers', 'Varier les attaques de phrase avec des ouvertures temporelles et participiales B1'),
    ],
    13,
    [
      card(
        b('Turning "weird" encounters into real newspaper stories', 'Transformer une scène insolite en vrai article de presse'),
        b(
          'In `LEAD_PARROT`, a green-and-red parrot sits calmly on a paint shelf in Marseille. To keep the story **journalistic** (not cartoonish):\n• Explain **how it entered** (*par l’entrepôt laissé entrouvert pendant la livraison*).\n• Show **practical action** (*un vétérinaire ou la Ligue de protection des oiseaux vérifie sa bague à la patte*).\n• Add **a fun local twist** (*l’oiseau imitait le bip de la caisse enregistreuse pendant que son propriétaire le cherchait deux rues plus loin*).',
          'Dans l’amorce `Quincaillerie du Port`, un perroquet trône sur un rayon de peinture. Gardez un ton **journalistique crédible** :\n• Expliquez **son entrée** (*par la porte arrière ouverte lors de la livraison*).\n• Montrez un **contrôle utile** (*lecture de la bague à la patte ou avis de quartier*).\n• Ajoutez un **clin d’œil amusant** (*l’oiseau imitait le bip de la caisse en attendant son maître voisin*).',
        ),
      ),
      doc(
        LEAD_PARROT,
        b('Timed check: Which middle development makes LEAD_PARROT both hilarious and believable for TEF B1?', 'Sous chrono : quelle suite rend l’épisode du perroquet à la fois drôle et crédible pour le TEF B1 ?'),
        [
          b('While waiting for the wildlife officer, the parrot amused customers by copying the checkout beep until an ID ring on its leg traced it to a nearby café owner.', 'En attendant le vétérinaire, le perroquet amusait les clients en imitant le bip de la caisse, puis sa bague a permis de retrouver son maître, patron du café voisin.'),
          b('The parrot immediately started painting the store walls blue with a small brush in its beak.', 'Le perroquet a aussitôt pris un pinceau pour repeindre tout le magasin en bleu.'),
          b('The manager sold the parrot alongside five litres of white paint to the first customer.', 'La gérante a vendu le perroquet avec cinq litres de peinture au premier client venu.'),
          b('The parrot bought a ladder and flew across the Mediterranean Sea in five minutes.', 'Le perroquet a acheté une échelle et a traversé la Méditerranée en cinq minutes.'),
        ],
        {
          timer: 40,
          explain: b('Imitating a checkout beep + tracing an ankle ID ring ("sa bague à la patte") to a neighboring café makes a classic, charming French regional brief.', 'Imiter le bip de caisse et retrouver le café voisin grâce à la bague à la patte est à la fois drôle et 100 % réaliste.'),
        },
      ),
      dlg(
        b('Marseille phone interview: the paint-aisle parrot', 'Appel de presse : le perroquet du rayon peinture'),
        b('A local journalist calls the hardware store manager in Marseille to gather crisp details and one quote.', 'Un journaliste appelle la gérante de la quincaillerie marseillaise pour recueillir faits précis et citation.'),
        [['Journaliste', 'm2'], ['Gérante', 'f2']],
        [
          [0, 'Bonjour madame, comment cet oiseau exotique a-t-il pu entrer dans votre quincaillerie ?', 'Hello madam, how did this exotic bird manage to get into your hardware store?'],
          [1, {
            options: [
              'Il avait sûrement profité de la porte arrière restée entrouverte pendant le déchargement matinal des cartons.',
              'Il a sonné à la porte principale et a demandé deux litres de vernis vert.',
              'Je n’ai aucune idée et nous avons fermé le magasin tout le mois.',
            ],
            explain: b('Uses plus-que-parfait ("avait sûrement profité") + concrete shop detail ("porte arrière entrouverte pendant le déchargement").', 'Plus-que-parfait logique + détail matériel crédible (porte arrière ouverte lors du déchargement).'),
          }],
          [0, 'Comment avez-vous réussi à retrouver son propriétaire aussi rapidement ?', 'How did you manage to track down its owner so quickly?'],
          [1, {
            options: [
              'Un vétérinaire du quartier a relevé le numéro de sa bague, et il s’est avéré qu’il appartenait au serveur du bistrot d’en face.',
              'Le perroquet a écrit son adresse complète sur un pot de peinture blanche.',
              'Nous avons appelé toutes les maisons de France par ordre alphabétique.',
            ],
            explain: b('"Il s’est avéré que" + ankle ring check + neighboring bistro owner gives an authentic B1 press resolution.', '« Il s’est avéré que » + lecture de la bague + bistrot d’en face offre une résolution parfaite.'),
          }],
        ],
        true,
      ),
      dict(
        'Il s’est avéré que l’oiseau s’était échappé d’une fenêtre entrouverte.',
        {
          voice: 'f2',
          hint: b('Notice impersonal "Il s’est avéré que" and feminine agreement "entrouverte".', 'Attention à « Il s’est avéré que » et à l’accord « entrouverte ».'),
        },
      ),
      mc(
        P.best,
        [
          'Amusés par ce client à plumes, les habitués ont pris plusieurs photos avant que le cafetier ne vienne le récupérer.',
          'Alors les clients sont très contents, ils rient et le cafetier vient et prend l’oiseau.',
          'Parce que le perroquet était vert, personne n’a vu l’oiseau sur l’étagère.',
          'Finalement, le perroquet a ouvert une quincaillerie juste à côté du port.',
        ],
        {
          fr: 'Quelle phrase B1 varie la construction grâce à un participe d’ouverture et au subjonctif après « avant que » ?',
          explain: b('Participial opener ("Amusés par ce client à plumes") + crisp B1 conjunction "avant que... ne vienne" scores strong grammar marks.', 'Ouverture participiale expressive + subjonctif maîtrisé après « avant que... ne vienne » : style B1 remarqué !'),
        },
      ),
      sort(
        b('Sort each detail into Sensory / playful B1 detail or Flat A2 phrasing.', 'Classez : Détail sensoriel / vivant B1 ou Formulation plate A2.'),
        [b('Vivid B1 detail', 'Détail vif B1'), b('Flat A2 phrasing', 'Formulation plate A2')],
        [
          ['perché tranquillement au-dessus des pinceaux', 0],
          ['l’oiseau était sur une table et il était joli', 1],
          ['imitant avec brio le bip sonore de la caisse', 0],
          ['tout le monde était content à la fin de l’histoire', 1],
          ['muni d’une minuscule bague d’identification', 0],
          ['la dame a dit merci et est partie vite', 1],
        ],
      ),
      gap(
        P.completeText,
        'Attirés par les coups de bec sur le métal, les clients ___ autour du rayon. Par chance, l’animal portait une ___ qui ___ de joindre son maître en vingt minutes.',
        [['se sont attroupés'], ['bague'], ['a permis']],
        {
          choices: [
            ['se sont attroupés', 'attroupaient', 's’étaient attroupé'],
            ['bague', 'valise', 'clôture'],
            ['a permis', 'permettait', 'permet'],
          ],
          explain: b('Crowd gathering (se sont attroupés), identification band (bague), action enabling contact (a permis).', '« Se sont attroupés », « bague » d’identification et « a permis » de joindre le maître.'),
        },
      ),
      ord(
        P.order,
        'Amusés par la scène, les clients ont aussitôt appelé le vétérinaire voisin.',
        {
          tr: b('Amused by the scene, the customers immediately called the nearby vet.', 'Amusés par la scène, les clients ont aussitôt appelé le vétérinaire voisin.'),
          extra: ['hier'],
          explain: b('Participial opener (Amusés par la scène,) + subject + verb with adverb (ont aussitôt appelé) + object.', 'Participe d’ouverture (« Amusés par la scène, ») + passé composé.'),
        },
      ),
      pairs(
        P.match,
        [
          ['une bague d’identification', b('an ID leg ring (on a bird)', 'petit anneau numéroté à la patte d’un oiseau')],
          ['s’avérer (il s’est avéré)', b('to turn out to be', 'se révéler exact après vérification')],
          ['entrouvert(e)', b('slightly open / ajar', 'ouvert à peine')],
          ['s’attrouper', b('to gather around in a small crowd', 'se réunir nombreux par curiosité')],
          ['client à plumes', b('feathered visitor / customer (humorous)', 'expression souriante désignant un oiseau')],
        ],
      ),
      conj(
        'permettre',
        b('Passe compose (irregular participle permis)', 'Passé composé (participe irrégulier permis)'),
        [
          ['j’', 'ai permis'],
          ['tu', 'as permis'],
          ['il / elle', 'a permis'],
          ['nous', 'avons permis'],
          ['vous', 'avez permis'],
          ['ils / elles', 'ont permis'],
        ],
        {
          given: [0, 3],
          explain: b('Permettre uses avoir + permis (never *permettu!). Very handy at B1: "La bague a permis de retrouver le maître."', 'Permettre suit mettre : avoir + permis. Utile pour expliquer comment un indice a résolu le mystère.'),
        },
      ),
    ],
    [
      b('Ground quirky encounters in plausible logistics: an open back door, an ankle ring, or a microchip.', 'Ancrez toute scène insolite dans une explication concrète : porte entrouverte, bague ou puce d’identification.'),
      b('Use participial openers ("Amusés par la scène", "Intrigué par le bruit") to replace flat "Alors".', 'Remplacez les « Alors » répétitifs par des ouvertures participiales (« Amusés par la scène, »).'),
      b('Use "il s’est avéré que" once in B1 press writing for instant journalistic polish.', 'Glissez « il s’est avéré que » pour donner aussitôt le ton d’un vrai quotidien.'),
    ],
    [
      ['il s’est avéré que', b('it turned out that', 'on a découvert après coup que')],
      ['entrouvert(e)', b('ajar / cracked open', 'à peine ouvert')],
      ['s’attrouper', b('to crowd around out of curiosity', 'se regrouper autour d’une scène')],
      ['une bague', b('a bird ID leg band', 'anneau d’identification pour oiseau')],
      ['perché(e)', b('perched high up', 'posé en hauteur sur une branche ou une étagère')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-eea-03-l4-schoolyard-fox-workshop', 'tef26-eea-03-l4-atelier-renard-sherbrooke'],
    b('Workshop: schoolyard fox rescue (85-130 words)', 'Atelier : renard dans la cour d’école (85-130 mots)'),
    b('Practise safe crowd control, plus-que-parfait backstory, and vet quotes on the Sherbrooke schoolyard fox before writing 85-130 words.', 'Préparer la gestion calme des élèves, le plus-que-parfait et la citation du vétérinaire avant de rédiger 85 à 130 mots.'),
    [
      b('Describe cautious animal protection ("afin d’éviter d’effrayer", "couverte d’une couverture") smoothly', 'Formuler des gestes de protection calmes (« afin d’éviter d’effrayer »)'),
      b('Combine imparfait emotion, plus-que-parfait cause, and passive release ("a été relâché")', 'Allier imparfait, plus-que-parfait explicatif et passif final (« a été relâché »)'),
      b('Write a complete 85-130 word B1 continuation on the Sherbrooke schoolyard fox', 'Rédiger une suite B1 complète de 85 à 130 mots sur le renard de Sherbrooke'),
    ],
    13,
    [
      tip(
        b('B1 formula for wildlife rescues near schools or parks', 'La formule B1 des sauvetages près d’écoles ou de parcs'),
        b(
          'When wildlife wanders near children or busy streets, follow this clean 3-paragraph arc:\n• **Beat 1 (Safety + Backstory)**: Adult calmly clears bystanders (*afin d’éviter d’effrayer l’animal*) + **imparfait/plus-que-parfait** (*tremblait légèrement, car il s’était réfugié...*).\n• **Beat 2 (Specialized Rescue)**: Wildlife agents (*agents de la faune / pompiers*) arrive with quiet gear (*cage couverte d’une couverture*) and safely secure it.\n• **Beat 3 (Vet Quote + Wild Release)**: One reassuring quote (*« ... », a rassuré le vétérinaire*) + **passive release** (*a été relâché en pleine forêt*).',
          'Quand un animal sauvage s’égare près d’une école, suivez ce plan B1 en trois temps :\n• **Temps 1 (Sécurité + Origine)** : On éloigne les témoins (*afin d’éviter d’effrayer*) + **imparfait / plus-que-parfait** (*tremblait, car il s’était réfugié...*).\n• **Temps 2 (Équipe spécialisée)** : Agents de la faune ou pompiers interviennent doucement (*cage couverte*) sans blesser l’animal.\n• **Temps 3 (Citation + Retour libre)** : Mot rassurant du vétérinaire + **passif** (*a été relâché en pleine forêt*).',
        ),
      ),
      doc(
        LEAD_FOX,
        b('Before drafting: Which detail best handles the children during the Sherbrooke recess emergency?', 'Avant de rédiger : quelle réaction protège le mieux les élèves et l’animal pendant la récréation ?'),
        [
          b('The teacher briskly brought the pupils back indoors so the frightened fox would not panic while wildlife officers arrived.', 'L’enseignante a fait rentrer les élèves en classe sans bruit afin de ne pas paniquer le renard avant l’arrivée des agents.'),
          b('The teacher invited all forty pupils to pet the wild fox under the slide.', 'L’enseignante a invité les quarante élèves à caresser le renard sauvage sous le toboggan.'),
          b('The school closed for the rest of the year because foxes live in playgrounds.', 'L’école a fermé jusqu’à la fin de l’année à cause du renard.'),
          b('The fox joined the sports class and scored three goals before noon.', 'Le renard a participé au cours de sport et a marqué trois buts avant midi.'),
        ],
        {
          explain: b('Bringing children calmly indoors keeps everyone safe and prepares the wildlife officer arrival naturally.', 'Faire rentrer les enfants calme la cour et prépare l’intervention professionnelle des agents de la faune.'),
        },
      ),
      mc(
        P.best,
        [
          'Le petit visiteur tremblait légèrement, car il s’était probablement réfugié dans la cour pendant la nuit pour échapper au vent glacial.',
          'Le petit visiteur tremble un peu parce qu’il a dormi ici hier soir et il a froid maintenant.',
          'Puis le renard avait été très peur quand les enfants ont rentré vite en classe.',
          'Le renard s’était réfugier dans l’école pour fuir les neiges d’hiver.',
        ],
        {
          fr: 'Quelle phrase articule imparfait, plus-que-parfait et vocabulaire précis sans faute de participe ?',
          explain: b('Tremblait (imparfait state) + s’était probablement réfugié (correct -é ending, not infinitive!) + "pour échapper au vent glacial".', 'Imparfait d’état (tremblait), plus-que-parfait juste (« s’était réfugié ») et formule expressive (« échapper au vent glacial »).'),
        },
      ),
      sort(
        b('Sort each B1 tool into Cause / purpose connector or Gentle rescue phrase.', 'Classez : Connecteur de cause / but ou Geste de sauvetage doux.'),
        [b('Cause / purpose connector', 'Connecteur de cause / but'), b('Gentle rescue phrase', 'Geste de sauvetage doux')],
        [
          ['afin d’éviter d’effrayer l’animal', 0],
          ['une grande cage couverte d’une couverture', 1],
          ['car il s’était abrité durant la nuit', 0],
          ['l’approcher doucement sans le blesser', 1],
          ['pour échapper au vent glacial', 0],
          ['le relâcher sain et sauf en forêt', 1],
        ],
      ),
      gap(
        P.completeText,
        'Les agents ont utilisé une cage ___ d’un tissu sombre pour calmer le renard. Dès le lendemain, il ___ en pleine forêt, ___ de l’agitation urbaine.',
        [['couverte'], ['a été relâché'], ['loin']],
        {
          choices: [
            ['couverte', 'remplie', 'blessée'],
            ['a été relâché', 'est relâché', 'relâchait'],
            ['loin', 'devant', 'sous'],
          ],
          explain: b('Feminine adjective couverte (with une cage), passive passe compose (a été relâché), spatial phrase loin de.', 'Accord féminin « couverte », passif passé composé « a été relâché », puis « loin de l’agitation urbaine ».'),
        },
      ),
      ord(
        P.order,
        'L’enseignante a fait rentrer les élèves afin d’éviter d’effrayer l’animal.',
        {
          tr: b('The teacher brought the pupils back inside so as to avoid frightening the animal.', 'L’enseignante a fait rentrer les élèves afin d’éviter d’effrayer l’animal.'),
          extra: ['jamais'],
          explain: b('Causative faire (a fait rentrer) + object (les élèves) + formal B1 purpose phrase (afin d’éviter d’effrayer l’animal).', 'Tournure causative « a fait rentrer » suivie du but B1 « afin d’éviter d’effrayer ».'),
        },
      ),
      conj(
        'échapper',
        b('Plus-que-parfait (background cause: avoir + échappé à)', 'Plus-que-parfait (cause antérieure : avoir + échappé à)'),
        [
          ['j’', 'avais échappé'],
          ['tu', 'avais échappé'],
          ['il / elle', 'avait échappé'],
          ['nous', 'avions échappé'],
          ['vous', 'aviez échappé'],
          ['ils / elles', 'avaient échappé'],
        ],
        {
          given: [0, 3],
          explain: b('Échapper à (= escape from danger/cold) takes avoir: "il avait échappé au froid" (note s’échapper de takes être: "il s’était échappé").', 'Échapper à prend avoir (« avait échappé au vent »), tandis que s’échapper de prend être (« s’était échappé »).'),
        },
      ),
      pairs(
        P.match,
        [
          ['afin de + infinitif', b('in order to (formal B1 purpose)', 'dans le but précis de')],
          ['blotti(e)', b('curled up / huddled tightly', 'recroquevillé contre le froid ou la peur')],
          ['les agents de la faune', b('wildlife conservation officers', 'spécialistes chargés de la faune sauvage')],
          ['le vétérinaire de garde', b('the on-call / duty veterinarian', 'vétérinaire assurant les urgences')],
          ['en pleine forêt', b('deep in the forest / out in open woodland', 'au cœur des bois, loin des routes')],
        ],
      ),
      mc(
        P.best,
        [
          'Dès le lendemain matin, le jeune renard a été relâché en pleine forêt, loin de l’agitation urbaine.',
          'Alors le renard reste dans l’école toute la semaine et dort sous le toboggan.',
          'Enfin, les agents ont gardé le renard dans une petite cage pour toujours.',
          'Le renard a été relâcher dans la cour de récréation devant les voitures.',
        ],
        {
          fr: 'Quelle phrase conclut efficacement l’histoire du renard de Sherbrooke avec un verbe au passif correct ?',
          explain: b('Passive past ("a été relâché", -é ending, not -er!) + crisp closing phrase ("loin de l’agitation urbaine").', 'Passif juste (« a été relâché », participe en -é) et clôture journalistique soignée.'),
        },
      ),
      write(
        b('Workshop Task: Continue the Sherbrooke Schoolyard Fox lead (85-130 words)', 'Atelier : poursuivre la brève du renard à Sherbrooke (85-130 mots)'),
        b(
          'Read the lead again:\n*"Jeudi matin, vers 10 h 40, pendant la récréation à l’école primaire Saint-Michel de Sherbrooke, les élèves ont aperçu un petit renard roux blotti sous le toboggan de la cour…"* \n\nWrite an 85-130 word B1 continuation including crowd safety, a plus-que-parfait cause, wildlife officer rescue, one brief quote, and wild release.',
          'Relisez l’amorce :\n*« Jeudi matin, vers 10 h 40, pendant la récréation à l’école primaire Saint-Michel de Sherbrooke, les élèves ont aperçu un petit renard roux blotti sous le toboggan de la cour… »* \n\nRédigez une suite B1 de 85 à 130 mots incluant sécurité, plus-que-parfait explicatif, intervention calme, brève citation et remise en liberté.',
        ),
        85,
        130,
        [
          b('Continues smoothly after "...sous le toboggan de la cour" without repeating the lead', 'Enchaîne juste après « ...sous le toboggan de la cour » sans recopier l’amorce'),
          b('Includes imparfait, passe compose, plus-que-parfait, and passive release (a été relâché)', 'Allie imparfait, passé composé, un plus-que-parfait et une chute au passif'),
          b('Features one short French quote (« ... », a rassuré...) inside 85-130 words', 'Intègre une brève citation bien ponctuée (« ... », a rassuré...) entre 85 et 130 mots'),
        ],
        'Sans perdre une seconde, l’enseignante a fait rentrer les enfants en classe afin d’éviter d’effrayer l’animal. Le petit visiteur tremblait légèrement, car il s’était probablement réfugié dans la cour pendant la nuit pour échapper au vent glacial.\n\nDix minutes plus tard, deux agents de la faune sont intervenus avec une grande cage couverte d’une couverture. Ils l’ont approché doucement et ont réussi à le recueillir sans le blesser.\n\n« Il va très bien, il cherchait juste un coin tranquille », a rassuré le vétérinaire de garde. Dès le lendemain matin, le jeune renard a été relâché en pleine forêt, loin de l’agitation urbaine.',
        {
          phrases: ['Sans perdre une seconde,', 'afin d’éviter d’effrayer', 's’était probablement réfugié', 'sont intervenus', '« Il va très bien… », a rassuré', 'a été relâché'],
          modelNote: b('This 101-word model demonstrates textbook B1 structure: calm safety response (37 words) -> wildlife team extraction (31 words) -> reassuring vet quote + forest release (33 words).', 'Ce modèle de 101 mots illustre l’équilibre B1 parfait : mise à l’abri des élèves et cause antérieure, intervention douce des agents, citation du vétérinaire et remise en forêt.'),
        },
      ),
    ],
    [
      b('Protect witnesses first in school/park wildlife leads ("afin d’éviter d’effrayer l’animal").', 'Protégez d’abord les témoins ou élèves avant d’aborder un animal sauvage (« afin d’éviter d’effrayer »).'),
      b('Check passive endings carefully: "il a été relâché" ends in -é, never -er.', 'Vérifiez l’orthographe du passif : « il a été relâché » (en -é, jamais -er).'),
      b('Use causative "faire + infinitif" ("a fait rentrer les enfants") for natural, concise B1 phrasing.', 'La tournure « faire + infinitif » (« a fait rentrer les enfants ») rend le récit net et rapide.'),
    ],
    [
      ['afin d’éviter de', b('in order to avoid (doing something)', 'pour empêcher que quelque chose n’arrive')],
      ['faire rentrer', b('to bring / send back inside', 'demander à quelqu’un de retourner à l’intérieur')],
      ['s’était réfugié', b('had taken shelter (plus-que-parfait)', 'avait trouvé un abri avant l’événement')],
      ['couverte (couvrir)', b('covered with', 'protégée par un tissu ou une couverture')],
      ['l’agitation urbaine', b('city bustle / commotion', 'bruit et mouvement de la ville')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-eea-03-l5-graded-tef-assignment', 'tef26-eea-03-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Animal Rescues (B1)', 'Devoir noté type TEF : sauvetage animalier (B1)'),
    b('Complete a graded B1 TEF Section A assignment testing plus-que-parfait causes, quote typography, rescue verbs, dictation, and a 85-130 word continuation on the Dijon swan.', 'Réussir un devoir noté type TEF B1 : plus-que-parfait, ponctuation des citations, verbes de secours, dictée et rédaction de 85 à 130 mots sur le cygne de Dijon.'),
    [
      b('Solve 8 timed B1 grammar, punctuation, and narrative coherence exercises', 'Réussir 8 exercices notés de niveau B1 sur temps, ponctuation et cohérence'),
      b('Plan the injured Dijon swan continuation with realistic emergency help and warm humor', 'Structurer le sauvetage du cygne de Dijon avec secours réalistes et touche souriante'),
      b('Write a complete, polished 85-130 word B1 Section A press continuation', 'Rédiger et relire une suite B1 de 85 à 130 mots prête pour le jury TEF'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: B1 Animal Rescues & Unusual Encounters', 'Devoir noté type TEF : sauvetage animalier et touche B1'),
        b(
          '**2026 TEF B1 Assignment Rules**: First clear **8 graded drills** targeting the exact grammar and style points separating B1 from A2 (plus-que-parfait cause, direct quote inversion, passive release, irregular participles). Then type your **85-130 word continuation** of the Place Darcy swan brief in Dijon.',
          '**Règles du devoir TEF B1** : validez d’abord **8 exercices notés** sur les marqueurs clés du niveau B1 (plus-que-parfait explicatif, guillemets avec inversion, passif, participes). Rédigez ensuite votre **suite de 85 à 130 mots** pour la brève du cygne à Dijon.',
        ),
      ),
      doc(
        LEAD_SWAN,
        b('Timed check: Which middle scene best fits the injured swan discovered at 6:15 a.m. in Dijon?', 'Sous chrono : quelle suite intermédiaire convient le mieux au cygne repéré à 6 h 15 place Darcy à Dijon ?'),
        [
          b('Noticing the bird was limping, the delivery driver gently placed a light blanket around it to keep it calm and called firefighters to take it to a wildlife clinic.', 'Voyant que l’oiseau boitait, le livreur a posé doucement une couverture légère sur lui pour l’apaiser, puis a appelé les pompiers pour le conduire vers un centre de soins.'),
          b('The driver loaded the large wild swan inside his bread crates and delivered it to three restaurants.', 'Le livreur a mis le grand cygne parmi les caisses de pain et l’a livré à trois restaurants.'),
          b('Everyone ignored the injured swan until it walked 200 kilometres back to the ocean alone.', 'Tout le monde a ignoré le cygne blessé jusqu’à ce qu’il marche seul vers la mer.'),
          b('The baker baked a special loaf of bread so the swan could fly over the rooftops immediately.', 'Le boulanger a cuit un pain spécial pour que le cygne s’envole par-dessus les toits.'),
        ],
        {
          timer: 40,
          explain: b('Spotting a limp -> wrapping gently in a light blanket -> calling firefighters/wildlife center shows empathetic, realistic B1 action.', 'Remarquer la patte blessée, poser une couverture douce puis alerter les pompiers est réaliste et bien rythmé.'),
        },
      ),
      doc(
        LEAD_SWAN,
        b('Which plus-que-parfait clue naturally explains why a swan was walking on a Dijon street at dawn?', 'Quel indice au plus-que-parfait explique naturellement la présence d’un cygne en pleine rue à l’aube ?'),
        [
          b('Il s’était probablement égaré loin du lac voisin pendant l’orage de la nuit.', 'Il s’était probablement égaré loin du lac voisin pendant l’orage de la nuit.'),
          b('Il est entré à pied dans la boulangerie parce qu’il voulait acheter des croissants.', 'Il est entré à pied dans la boulangerie parce qu’il voulait acheter des croissants.'),
          b('Tôt ce matin vers 6 h 15 à Dijon, un livreur déchargeait des caisses sur le trottoir.', 'Tôt ce matin vers 6 h 15 à Dijon, un livreur déchargeait des caisses sur le trottoir.'),
          b('Le cygne travaille chaque matin à Dijon avec les livreurs du quartier.', 'Le cygne travaille chaque matin à Dijon avec les livreurs du quartier.'),
        ],
        {
          timer: 35,
          explain: b('Dijon’s Lac Kir is a short distance away: getting disoriented during an overnight storm ("s’était égaré... pendant l’orage de la nuit") is completely plausible.', 'Perdu loin du lac voisin durant l’orage nocturne (« s’était égaré ») fournit une cause logique au plus-que-parfait.'),
        },
      ),
      mc(
        P.best,
        [
          '« Ce curieux visiteur matinal avait juste besoin d’un peu de repos et de calme », a plaisanté le boulanger du coin.',
          '« Ce curieux visiteur matinal avait juste besoin de repos » le boulanger a dit en riant.',
          'Le boulanger a plaisanté que : ce visiteur avait besoin d’un repos demain.',
          '« Ce curieux visiteur », a souri le boulanger, « cherchait seulement boire un café noir. »',
        ],
        {
          fr: 'Quelle phrase insère une touche d’humour journalistique avec une ponctuation exacte ?',
          explain: b('Single crisp sentence inside « ... », followed by inverted reporting verb ("a plaisanté le boulanger du coin").', 'Une seule réplique souriante entre guillemets suivie de la virgule et de l’inversion exacte (« a plaisanté le boulanger »).'),
        },
      ),
      gap(
        P.completeText,
        'Étonné, le chauffeur ___ doucement et a vu que l’oiseau ___ d’une patte. Quelques minutes plus tard, une équipe spécialisée ___ vers un centre de soins.',
        [['s’est approché'], ['boitait'], ['l’a transporté']],
        {
          choices: [
            ['s’est approché', 'a approché', 's’approchait'],
            ['boitait', 'a boité', 'boite'],
            ['l’a transporté', 'lui a transporté', 'y a transporté'],
          ],
          explain: b('Reflexive action (s’est approché), ongoing limp (boitait), direct object pronoun l’ for l’oiseau (l’a transporté).', 'Verbe pronominal (s’est approché), imparfait descriptif (boitait), et COD « l’ » pour l’oiseau (« l’a transporté »).'),
        },
      ),
      ord(
        P.order,
        'Il s’était probablement égaré loin du lac pendant l’orage nocturne.',
        {
          tr: b('He had probably wandered far from the lake during the night storm.', 'Il s’était probablement égaré loin du lac pendant l’orage nocturne.'),
          extra: ['toujours'],
          explain: b('Plus-que-parfait pronominal with adverb inside (s’était probablement égaré) + spatial phrase + storm cause.', 'Plus-que-parfait pronominal avec l’adverbe entre l’auxiliaire et le participe (« s’était probablement égaré »).'),
        },
      ),
      conj(
        's’égarer',
        b('Plus-que-parfait (pronominal verb -> être)', 'Plus-que-parfait (verbe pronominal -> être)'),
        [
          ['je', 'm’étais égaré'],
          ['tu', 't’étais égaré'],
          ['il', 's’était égaré'],
          ['elle', 's’était égarée'],
          ['nous', 'nous étions égarés'],
          ['ils', 's’étaient égarés'],
        ],
        {
          given: [0, 3],
          explain: b('All pronominal verbs use etre in compound tenses: s’était égaré(e)(s). Watch feminine -e and plural -s.', 'Tous les verbes pronominaux prennent être : attention aux accords (« s’était égarée », « s’étaient égarés »).'),
        },
      ),
      dict(
        'Quelques minutes plus tard, une équipe spécialisée a pris en charge l’oiseau blessé.',
        {
          voice: 'f',
          hint: b('Watch feminine spécialisée (-ée) and masculine blessé.', 'Attention à l’accord féminin « spécialisée » et masculin « blessé ».'),
        },
      ),
      sort(
        b('Final pre-write check: Sort each B1 line into Press-ready style or Weak / error to fix.', 'Dernier contrôle : Style prêt pour le jury B1 ou Maladroit / faute.'),
        [b('Press-ready B1 style', 'Style prêt B1'), b('Weak / error to fix', 'Maladroit ou faute')],
        [
          ['Sans hésiter, le livreur a posé une couverture légère sur l’oiseau.', 0],
          ['Le cygne a boité beaucoup et le chauffeur a donné du pain à lui.', 1],
          ['« Ce visiteur avait besoin de calme », a plaisanté le boulanger.', 0],
          ['Il s’était égarer loin du lac pendant l’orage de la nuit.', 1],
        ],
      ),
      write(
        b('Graded Capstone: Continue the Dijon Swan lead (85-130 words)', 'Devoir final : poursuivre la brève du cygne à Dijon (85-130 mots)'),
        b(
          'Read the exam lead carefully:\n*"Tôt ce matin, vers 6 h 15, place Darcy à Dijon, un livreur qui déchargeait des caisses de pain a vu un grand cygne blanc marcher lentement sur le trottoir désert…"* \n\nWrite a complete 85-130 word B1 continuation featuring a plus-que-parfait backstory, calm blanket/firefighter help, one short playful quote, and a bright ending.',
          'Lisez attentivement le sujet d’examen :\n*« Tôt ce matin, vers 6 h 15, place Darcy à Dijon, un livreur qui déchargeait des caisses de pain a vu un grand cygne blanc marcher lentement sur le trottoir désert… »* \n\nRédigez une suite B1 complète de 85 à 130 mots avec un plus-que-parfait explicatif, l’aide des pompiers, une brève citation souriante et un dénouement positif.',
        ),
        85,
        130,
        [
          b('Continues seamlessly from "...sur le trottoir désert" in vivid B1 past tenses', 'Reprend sans coupure après « ...sur le trottoir désert » au passé B1'),
          b('Includes one plus-que-parfait cause + firefighter/vet rescue coordination', 'Comprend un plus-que-parfait explicatif et le passage de relais aux secours'),
          b('Includes one short French quote (« ... », a plaisanté...) inside 85-130 words', 'Comprend une brève citation bien ponctuée (« ... », a plaisanté...) entre 85 et 130 mots'),
        ],
        'Étonné, le jeune chauffeur s’est approché doucement et a remarqué que l’oiseau boitait d’une patte. Il s’était probablement égaré loin du lac voisin pendant l’orage de la nuit.\n\nSans hésiter, le livreur a posé une couverture légère autour de l’animal pour le calmer, puis il a alerté les sapeurs-pompiers. Quelques minutes plus tard, une équipe spécialisée est intervenue et l’a transporté vers un centre de soins.\n\n« Ce curieux visiteur matinal avait juste besoin d’un peu de repos et de calme », a plaisanté le boulanger du coin. Selon les vétérinaires locaux, l’oiseau retrouvera bientôt son étang naturel dès la fin de semaine en pleine forme.',
        {
          phrases: ['Étonné,', 's’était probablement égaré', 'Sans hésiter,', 'est intervenue', '« Ce curieux visiteur… », a plaisanté', 'Selon les vétérinaires'],
          modelNote: b('Notice how this 105-word model weaves participle opener (Étonné,), imparfait (boitait), plus-que-parfait (s’était égaré), rescue action (est intervenue), a crisp quote, and a hopeful vet outlook.', 'Ce modèle de 105 mots unit ouverture participiale, imparfait, plus-que-parfait, intervention des pompiers, brève citation souriante et perspective vétérinaire positive.'),
        },
      ),
    ],
    [
      b('Explain unusual wildlife arrivals calmly using plus-que-parfait + realistic nocturnal causes (storm, open gate).', 'Expliquez l’arrivée d’un animal grâce au plus-que-parfait et à une cause nocturne réaliste (orage, portail).'),
      b('Show step-by-step rescue coordination: witness calms the animal -> firefighters/wildlife officers transport -> clinic cares.', 'Montrez une chaîne logique de secours : geste calme du témoin -> équipe spécialisée -> centre de soins.'),
      b('Insert one 8-12 word direct quote with French guillemets and inverted verb for warm B1 flavor.', 'Ajoutez une courte réplique entre guillemets suivie de l’inversion pour donner du relief B1.'),
      b('Check pronominal agreements (s’est approché, s’était égaré) and keep your text cleanly between 95 and 120 words.', 'Vérifiez les accords pronominaux et visez entre 95 et 120 mots bien rythmés.'),
    ],
    [
      ['boiter', b('to limp', 'marcher de façon irrégulière à cause d’une blessure')],
      ['s’égarer', b('to lose one’s way / wander off', 'se perdre loin de son endroit habituel')],
      ['une équipe spécialisée', b('a trained specialist team', 'secouristes formés pour la faune ou l’urgence')],
      ['un étang', b('a pond / small lake', 'plan d’eau où vivent cygnes et canards')],
      ['en pleine forme', b('in top shape / fully recovered', 'complètement guéri et vigoureux')],
    ],
  ),
];

export default lessons;
