import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dlg, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French science podcasts and documentary films weave together calm voice-over analysis, spontaneous field testimonies, and careful methodological caveats. This C1 course trains you to separate established consensus from preliminary findings, catch subtle epistemic hedges, and synthesise multi-angle reporting accurately.',
    'Les documentaires et émissions scientifiques en français entremêlent voix off analytique, témoignages de terrain spontanés et réserves méthodologiques subtiles. Ce cours C1 vous entraîne à distinguer consensus établi et piste préliminaire, à repérer les atténuations critiques et à synthétiser un reportage complexe sans déformer les faits.',
  ),
  outcomes: [
    b('Separate voice-over framing from emotional or anecdotal field testimonies', 'Distinguer le cadrage de la voix off des témoignages émotionnels de terrain'),
    b('Identify scientific hedges, conditional claims, and causality warnings (il semblerait que, corrélation n’est pas causalité)', 'Repérer atténuations, réserves statistiques et mises en garde sur la causalité'),
    b('Track counter-evidence and turning points in multi-part environmental or medical reports', 'Suivre contre-arguments et bascules temporelles dans une enquête scientifique'),
    b('Write a crisp C1 synthesis balancing evidence, limitations, and policy implications', 'Rédiger une synthèse C1 fidèle aux faits, aux limites de l’étude et aux enjeux'),
  ],
};

const C = 'ls-documentary-narration';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['voice-over-vs-field-testimony', 'voix-off-et-temoignages-de-terrain'],
    b('Voice-over analysis vs. field testimony', 'Voix off analytique et paroles de terrain'),
    b('Distinguish documentary narration from witness emotion and expert interpretation.', 'Séparer le cadrage de la voix off du vécu des témoins et de l’analyse des chercheurs.'),
    [
      b('Recognise prosodic and lexical shifts between narrator, witness, and scientist', 'Repérer les glissements de registre entre narrateur, témoin et chercheur'),
      b('Track attribution cues: selon l’équipe, à en croire, sur place, le constat diffère', 'Identifier les marques d’attribution : selon l’équipe, à en croire, sur place…'),
      b('Avoid treating an isolated personal anecdote as a general documentary conclusion', 'Éviter de généraliser une anecdote de terrain comme conclusion globale'),
    ],
    13,
    [
      card(
        b('Three voices, three functions in every documentary', 'Trois voix, trois rôles dans un documentaire'),
        b(
          'A C1 science documentary alternates three distinct layers. 1) The **voix off** (voice-over) maintains calm pacing, present/imperfect synthesis, and impersonal structures (*on observe que, force est de constater*). 2) **Field witnesses** use vivid sensory verbs, interruptions, and local markers (*ici, depuis trois étés, on voit bien que…*). 3) **Researchers** qualify scope and timeline (*à cette échelle, nos relevés indiquent…*). Never mistake a dramatic field quote for the narrator’s verdict.',
          'Tout documentaire scientifique C1 croise trois strates. 1) La **voix off** pose un cadre posé, souvent impersonnel (*on observe que, force est de constater*). 2) Les **témoins de terrain** livrent un vécu concret, parfois haché (*ici, depuis trois étés, on voit bien que…*). 3) Les **chercheurs** précisent le périmètre (*à cette échelle, nos relevés montrent…*). Ne confondez jamais une anecdote forte avec la thèse générale du film.',
        ),
        {
          table: {
            head: [b('Layer', 'Strate'), b('Typical phrasing', 'Formules typiques'), b('Role', 'Fonction')],
            rows: [
              [b('Voice-over', 'Voix off'), 'Force est de constater / À première vue…', b('Frames tension & connects scenes', 'Relie les séquences et problématise')],
              [b('Field witness', 'Témoin'), 'Nous, sur le terrain / Ça fait dix ans que…', b('Illustrates lived human/local impact', 'Incarne un ressenti concret et local')],
              [b('Scientist', 'Chercheur'), 'Nos capteurs mesurent / À ce stade…', b('Anchors data, scale & limits', 'Ancre chiffres, échelle et limites')],
            ],
          },
        },
      ),
      tip(
        b('Listen for the pivot between scene and analysis', 'Guettez la charnière entre scène et analyse'),
        b(
          'Right after an emotional testimony, the voice-over often pivots with **« Pourtant, à quelques kilomètres de là… »**, **« Derrière ce ressenti… »**, or **« Les mesures confirment-elles cette impression ? »**. That question—not the witness’s opening claim—tells you what the next two minutes will test.',
          'Juste après un témoignage émouvant, la voix off recadre souvent par **« Pourtant, à quelques kilomètres… »**, **« Derrière ce ressenti… »** ou **« Les mesures confirment-elles cette impression ? »**. C’est cette bascule qui annonce le vrai nœud analytique.',
        ),
      ),
      flash(
        b('Documentary framing vocabulary', 'Vocabulaire de cadrage documentaire'),
        [
          ['la voix off', b('off-screen voice-over narrator', 'narrateur hors champ qui analyse et relie')],
          ['force est de constater', b('one cannot help but note / it is clear that', 'on est bien obligé de remarquer que')],
          ['à en croire…', b('according to… (often introduces slight distance)', 'si l’on suit l’avis de… (légère distance)')],
          ['sur le terrain', b('in the field / on the ground', 'au contact direct de la réalité locale')],
          ['un constat nuancé', b('a nuanced assessment / balanced finding', 'un bilan contrasté sans simplification')],
        ],
      ),
      mc(
        b('Read this coastal-erosion report excerpt. What does the voice-over actually conclude?', 'Lisez cet extrait sur l’érosion côtière. Quelle est la conclusion réelle de la voix off ?'),
        [
          b('Local sand loss varies sharply from beach to beach depending on seabed currents', 'Le recul du sable varie fortement d’une plage à l’autre selon les courants profonds'),
          b('Every beach in the region is vanishing at the exact same speed', 'Toutes les plages de la région disparaissent exactement au même rythme'),
          b('The oyster farmer overestimated how fast the dune changed', 'L’ostréiculteur a inventé le recul de la dune'),
          b('Seawalls alone stopped erosion along the entire coast', 'Les digues ont stoppé l’érosion sur tout le littoral'),
        ],
        {
          fr: 'Témoin (ostréiculteur) : « En cinq hivers, la dune a mangé vingt mètres, c’est impressionnant, bientôt il n’y aura plus de route ! »\nVoix off : « Si le recul spectaculaire de cette anse frappe les esprits, les relevés par drone menés sur quatre-vingts kilomètres nuancent le tableau : ailleurs, les courants profonds réengraissent au contraire certaines plages. »',
          explain: b('The witness describes one dramatic cove; the voice-over uses « Si… frappent les esprits… nuancent le tableau » to show coastal change varies locally.', 'Le témoin décrit une anse précise ; la voix off nuance à l’échelle de 80 km avec « nuancent le tableau ».'),
        },
      ),
      sort(
        b('Sort each line into Voice-Over Synthesis, Field Testimony, or Researcher Precision.', 'Classez chaque réplique : voix off, témoignage de terrain ou précision scientifique.'),
        [b('Voice-over', 'Voix off'), b('Field testimony', 'Témoin'), b('Researcher', 'Chercheur')],
        [
          ['Force est de constater que la réalité est plus contrastée.', 0],
          ['Depuis deux ans, l’eau n’arrive plus dans notre puits en août.', 1],
          ['Nos séries chronologiques couvrent exactement trente-quatre ans.', 2],
          ['À première vue, le phénomène semble uniforme ; pourtant…', 0],
          ['Moi, mes figuiers fleurissent trois semaines plus tôt qu’avant.', 1],
          ['Nous avons recalibré les sondes pour éliminer le biais thermique.', 2],
        ],
      ),
      pairs(
        b('Match each documentary cue with its rhetorical function.', 'Associez chaque indice discursif à sa fonction dans le récit.'),
        [
          ['À en croire les riverains…', b('attributes a perception with gentle journalistic distance', 'attribue un ressenti avec prise de distance')],
          ['Les mesures confirment-elles ce ressenti ?', b('transitions from witness emotion to empirical check', 'passe du vécu individuel à la vérification')],
          ['À l’échelle du bassin versant…', b('sets the exact spatial scope of the data', 'délimite le périmètre géographique de l’analyse')],
          ['Derrière ces chiffres spectaculaires…', b('prepares a closer look at hidden mechanisms or nuances', 'annonce l’examen d’un mécanisme moins visible')],
        ],
      ),
      gap(
        P.complete,
        '___ ce témoignage marquant, les chercheurs rappellent que l’observation reste limitée à une seule vallée et ne vaut pas ___ pour l’ensemble du massif.',
        [['Malgré'], ['constat général']],
        {
          choices: [
            ['Malgré', 'Grâce', 'Selon'],
            ['constat général', 'bruit de fond', 'voix off'],
          ],
          tr: b('Despite this striking testimony, researchers remind us that the observation is limited to a single valley and does not constitute a general finding for the whole range.', 'Malgré ce témoignage marquant, les chercheurs rappellent que l’observation reste limitée à une vallée et ne vaut pas constat général.'),
          explain: b('« Malgré » introduces the contrast with the witness’s story, and « constat général » contrasts with « une seule vallée ».', '« Malgré » marque la limite de portée entre un cas local et un constat général.'),
        },
      ),
      dlg(
        b('Podcast debrief: urban tree canopy', 'Débriefing radio : la canopée urbaine'),
        b('A science producer and an ecologist review how to interpret citizen testimonies alongside thermal sensors.', 'Une réalisatrice et une écologue croisent témoignages d’habitants et relevés thermiques.'),
        [['Réalisatrice', 'f'], ['Écologue', 'f2']],
        [
          [0, 'Plusieurs habitants nous ont dit qu’il faisait déjà beaucoup plus frais dès qu’on plantait trois jeunes érables dans leur rue.', 'Several residents told us it already felt much cooler as soon as three young maples were planted on their street.'],
          [1, {
            options: [
              'Leur ressenti traduit surtout un apaisement psychologique ; côté capteurs, il faut dix ans de croissance pour gagner deux degrés.',
              'Donc trois jeunes arbres refroidissent instantanément tout un arrondissement.',
              'Les habitants mentent volontairement pour passer à la radio.',
            ],
            explain: b('The ecologist separates genuine psychological comfort from measurable microclimate cooling over time.', 'L’écologue distingue confort perçu immédiat et baisse thermique réelle après dix ans de croissance.'),
          }],
          [0, 'C’est précisément ce décalage temporel que notre voix off va souligner après leur témoignage.', 'That exact time lag is what our voice-over will highlight right after their testimony.'],
          [1, 'Parfait : on montre ainsi l’adhésion du quartier sans surévaluer l’effet immédiat.', 'Perfect: that way we show neighbourhood buy-in without overstating the immediate effect.'],
        ],
      ),
    ],
    [
      b('Separate the three layers: voice-over framing, vivid field witness, and data-scoped researcher.', 'Distinguez les trois strates : voix off cadrante, témoin vécu et chercheur mesurant.'),
      b('Watch transitional pivots right after quotes (Pourtant, À l’échelle de, Nuancent le tableau).', 'Repérez les pivots juste après une citation (Pourtant, À l’échelle de, Nuancent le tableau).'),
      b('A dramatic local anecdote illustrates an issue—it rarely defines the whole scientific conclusion.', 'Une anecdote locale illustre un enjeu sans valoir conclusion générale.'),
    ],
    [
      ['la voix off', b('documentary voice-over', 'narration hors champ')],
      ['force est de constater', b('one must acknowledge that', 'il faut bien reconnaître que')],
      ['à en croire', b('according to (with slight distance)', 'selon les dires de')],
      ['nuancer le tableau', b('add nuance to the picture', 'équilibrer le bilan')],
    ],
  ),

  lesson(
    C,
    2,
    ['scientific-hedging-and-caveats', 'nuances-scientifiques-et-reserves'],
    b('Scientific hedging & methodological caveats', 'Nuances scientifiques et réserves'),
    b('Catch conditional modals, statistical caveats, and the difference between correlation and cause.', 'Repérer le conditionnel journalistique, les réserves statistiques et le piège de la causalité.'),
    [
      b('Decode epistemic hedges: il semblerait que, tout porte à croire, faute de recul', 'Décoder les atténuations : il semblerait que, tout porte à croire, faute de recul'),
      b('Distinguish correlation from causation and sample size limits in audio reports', 'Distinguer corrélation, causalité et taille d’échantillon dans une chronique'),
      b('Spot concessive qualifiers like à ceci près que and sous réserve de', 'Repérer les restrictions fines : à ceci près que, sous réserve de'),
    ],
    13,
    [
      card(
        b('Why French science audio hedges every strong claim', 'Pourquoi la vulgarisation rigoureuse multiplie les réserves'),
        b(
          'In high-level French documentaries and France Culture / Radio-Canada science broadcasts, speakers signal uncertainty grammatically before giving the main verb. The **conditionnel** (*serait lié, aurait permis*) marks unverified or preliminary results. Phrases like **à ceci près que** (except for the crucial detail that), **sous réserve de confirmation** (pending confirmation), **faute d’un groupe témoin** (lacking a control group), and **corrélation ne vaut pas causalité** often flip a headline’s apparent certainty in the final ten seconds of a segment!',
          'Dans les documentaires et chroniques scientifiques exigeantes, le doute s’affiche souvent avant même l’idée principale. Le **conditionnel** (*serait lié, aurait ralenti*) signale un résultat préliminaire. Des tournures comme **à ceci près que**, **sous réserve de confirmation**, **faute de recul suffisant** ou **corrélation ne vaut pas causalité** renversent parfois l’impression de certitude dans les dernières secondes de la phrase !',
        ),
        {
          table: {
            head: [b('Cue', 'Marqueur'), b('Epistemic weight', 'Degré de certitude'), b('Meaning', 'Sens précis')],
            rows: [
              ['Il est avéré que / Il est établi que', b('High (proven consensus)', 'Élevé (consensus)'), b('Demonstrated across studies', 'Démontré par des preuves solides')],
              ['Tout porte à croire que', b('Moderate (strong clue)', 'Moyen (faisceau d’indices)'), b('Evidence strongly suggests', 'Les indices convergent sans preuve finale')],
              ['Il semblerait que (+ subj.)', b('Cautious / tentative', 'Prudent / hypothétique'), b('Early signal, unconfirmed', 'Piste encore fragile')],
              ['À ceci près que…', b('Major caveat / exception', 'Réserve décisive'), b('Valid, except for one limiting flaw', 'Vrai, sauf sur un point critique')],
            ],
          },
        },
      ),
      trap(
        b('Don’t miss the silent flip in « à ceci près que »', 'Ne ratez pas la bascule de « à ceci près que »'),
        b(
          'Learners often hear the triumphant first half (*« Le prototype filtre 99 % des microplastiques… »*) and stop listening before **« …à ceci près qu’en conditions réelles, le filtre s’encrasse en vingt minutes »**. In C1 listening, the caveat at the end carries the real operational verdict.',
          'On retient souvent le début prometteur (*« Le prototype capte 99 % des microplastiques… »*) en oubliant la chute : **« …à ceci près qu’en milieu réel, la membrane s’encrasse en vingt minutes »**. Au niveau C1, la réserve finale contient l’essentiel.',
        ),
      ),
      flash(
        b('Scientific caveat phrases', 'Expressions de réserve scientifique'),
        [
          ['à ceci près que', b('except for the fact that (crucial caveat)', 'sauf que (restriction majeure)')],
          ['corrélation ≠ causalité', b('two trends move together without one causing the other', 'deux phénomènes coïncident sans lien de cause')],
          ['faute de recul suffisant', b('for lack of sufficient hindsight / long-term data', 'par manque de durée d’observation')],
          ['un biais d’échantillonnage', b('sampling bias (group studied isn’t representative)', 'échantillon non représentatif du public réel')],
          ['sous réserve que (+ subj.)', b('provided that / subject to', 'à condition que / sous condition de')],
        ],
      ),
      mc(
        b('Read this medical-journal review from a science podcast. Why does the host refuse to call the supplement effective?', 'Lisez cette chronique santé. Pourquoi la journaliste refuse-t-elle de conclure à l’efficacité du complément ?'),
        [
          b('Because the cohort was tiny, lacked a placebo group, and observed only self-reported sleep', 'Parce que la cohorte était réduite, sans groupe placebo et fondée sur du déclaratif'),
          b('Because all participants refused to finish the three-week trial', 'Parce que tous les volontaires ont abandonné avant trois semaines'),
          b('Because the study proved the molecule causes insomnia', 'Parce que l’étude a prouvé que la molécule provoque des insomnies'),
          b('Because the lab published data in another language', 'Parce que le laboratoire a publié ses résultats à l’étranger'),
        ],
        {
          fr: '« À en croire le communiqué, cet extrait végétal réduirait la fatigue de trente pour cent. On pourrait s’en réjouir, à ceci près que l’essai n’a suivi que dix-huit volontaires pendant trois semaines, sans groupe placebo ni mesure objective du sommeil. Faute de recul, impossible d’établir un lien causal. »',
          explain: b('Notice three red flags stacked after « à ceci près que »: only 18 volunteers, no placebo group, and no objective measurement.', 'Trois limites méthodologiques suivent « à ceci près que » : 18 volontaires, aucun placebo et aucune mesure objective.'),
        },
      ),
      mc(
        b('Which sentence expresses the STRONGEST scientific certainty?', 'Quelle phrase exprime la certitude scientifique la PLUS forte ?'),
        [
          b('Il est désormais établi que la fonte du pergélisol libère du méthane.', 'Il est désormais établi que la fonte du pergélisol libère du méthane.'),
          b('Il semblerait que cette hausse soit partiellement liée au trafic maritime.', 'Il semblerait que cette hausse soit partiellement liée au trafic maritime.'),
          b('Ce modèle réduirait la consommation, sous réserve d’un entretien annuel.', 'Ce modèle réduirait la consommation, sous réserve d’un entretien annuel.'),
          b('Une piste encore préliminaire suggère un possible rôle des bactéries marines.', 'Une piste encore préliminaire suggère un possible rôle des bactéries marines.'),
        ],
        {
          explain: b('« Il est désormais établi que » states a verified consensus; the others use « il semblerait », conditional « réduirait », or « préliminaire ».', '« Il est désormais établi que » exprime un consensus démontré ; les autres emploient conditionnel ou atténuation.'),
        },
      ),
      sort(
        b('Sort each phrasing by how much certainty the speaker commits to.', 'Classez chaque tournure selon le degré de certitude exprimé.'),
        [b('Established / High certainty', 'Fait établi / forte certitude'), b('Hedged / Preliminary caveat', 'Réserve / résultat préliminaire')],
        [
          ['Les relevés confirment sans ambiguïté…', 0],
          ['Ces résultats demanderaient à être répliqués.', 1],
          ['Il est aujourd’hui avéré que…', 0],
          ['Sous réserve d’un biais de sélection…', 1],
          ['Faute de groupe témoin, la prudence s’impose.', 1],
          ['Le mécanisme est largement documenté.', 0],
        ],
      ),
      pairs(
        b('Match each hedged phrase with its sharper plain-French summary.', 'Associez chaque formulation prudente à son sens explicite.'),
        [
          ['à ceci près que…', 'sauf sur un point précis qui change tout'],
          ['faute de recul', 'par manque d’observations dans la durée'],
          ['corrélation n’est pas causalité', 'deux courbes évoluent ensemble sans se causer'],
          ['sous réserve de confirmation', 'si d’autres études valident ce résultat'],
        ],
        true,
      ),
      gap(
        P.complete,
        'Cette molécule ___ freiner l’inflammation, à ceci ___ que les tests n’ont encore porté que sur des cultures cellulaires, ___ de recul clinique.',
        [['pourrait'], ['près'], ['faute']],
        {
          choices: [
            ['pourrait', 'prouve', 'établit'],
            ['près', 'loin', 'égal'],
            ['faute', 'grâce', 'malgré'],
          ],
          tr: b('This molecule could slow inflammation, except that tests have so far only used cell cultures, for lack of clinical follow-up.', 'Cette molécule pourrait freiner l’inflammation, à ceci près que les tests n’ont porté que sur des cultures cellulaires, faute de recul clinique.'),
          explain: b('Conditional « pourrait » + « à ceci près que » + « faute de recul » form the classic trio of C1 scientific caution.', 'Conditionnel « pourrait » + « à ceci près que » + « faute de recul » résument la prudence C1.'),
        },
      ),
      ord(
        P.order,
        'Tout porte à croire que cette corrélation mérite prudence.',
        {
          tr: b('Everything suggests that this correlation warrants caution.', 'Tout porte à croire que cette corrélation mérite prudence.'),
          extra: ['avérée'],
          explain: b('Build « Tout porte à croire que » + subject clause « cette corrélation mérite prudence. »', 'Assemblez « Tout porte à croire que » suivi de « cette corrélation mérite prudence. »'),
        },
      ),
    ],
    [
      b('The conditional (serait, permettrait) signals unconfirmed or early scientific claims.', 'Le conditionnel (serait, permettrait) signale une hypothèse ou un résultat préliminaire.'),
      b('Listen past the headline to « à ceci près que », « sous réserve de », and « faute de recul ».', 'Écoutez au-delà de l’annonce pour capter « à ceci près que », « sous réserve de » et « faute de recul ».'),
      b('Separate « il est avéré que » (established) from « tout porte à croire » and « il semblerait ».', 'Distinguez « il est avéré que » (établi) de « tout porte à croire » et « il semblerait ».'),
    ],
    [
      ['à ceci près que', b('except for the crucial detail that', 'sauf sur ce point précis')],
      ['il est avéré que', b('it is established / proven that', 'il est démontré que')],
      ['faute de recul', b('for lack of long-term data', 'faute d’observation durable')],
      ['un biais d’échantillonnage', b('sampling bias', 'biais lié au groupe étudié')],
    ],
  ),

  lesson(
    C,
    3,
    ['synthesising-multi-angle-reports', 'synthetiser-enquetes-et-recits-complexes'],
    b('Synthesising multi-angle investigations', 'Synthétiser enquêtes et récits complexes'),
    b('Track shifting timelines, counter-evidence, and trade-offs across investigative science audio.', 'Suivre bascules temporelles, contre-arguments et compromis dans une enquête scientifique.'),
    [
      b('Track « jusqu’alors / désormais » paradigm shifts in science journalism', 'Suivre les bascules « jusqu’alors / désormais » dans un récit d’enquête'),
      b('Identify economic, ecological, and social trade-offs without oversimplifying', 'Repérer arbitrages écologiques, techniques et sociaux sans simplifier'),
      b('Produce a structured C1 summary integrating evidence, caveats, and outlook', 'Rédiger une synthèse C1 articulant preuves, réserves et perspectives'),
    ],
    13,
    [
      exam(
        b('C1 listening strategy: tracking the four-beat documentary arc', 'Stratégie C1 : repérer les quatre temps d’une enquête'),
        b(
          'Long French investigative audio pieces rarely stay linear. Follow four anchor beats as you listen: 1) **Le postulat initial** (*Longtemps, on a tenu pour acquis que…*). 2) **L’anomalie** (*Or, depuis cinq ans, un détail intrigue…*). 3) **La controverse / les arbitrages** (*Si la solution A réduit X, elle accroît Y…*). 4) **La perspective réaliste** (*À court terme, il faudra composer avec…*). Taking notes by **beat** rather than word-for-word lets you synthesise 20 minutes cleanly.',
          'Une grande enquête audio suit rarement une ligne plate. Notez quatre balises : 1) **Le postulat initial** (*Longtemps, on a cru que…*). 2) **L’anomalie** (*Or, un indice brouille ce modèle…*). 3) **L’arbitrage** (*Si la piste A réduit X, elle aggrave Y…*). 4) **La perspective** (*À moyen terme, il faudra composer avec…*). Prendre des notes par **bascule** évite de se noyer dans les détails.',
        ),
      ),
      card(
        b('Connectors of revision, trade-off, and synthesis', 'Connecteurs de révision, d’arbitrage et de synthèse'),
        b(
          'Master the compact expressions speakers use to revise an old belief or balance competing priorities: **jusqu’alors** (until then), **il n’en demeure pas moins que** (the fact remains that), **remettre en cause** (to call into question), **faire office de** (to act as), **à double tranchant** (double-edged), and **composer avec** (to deal/work with constraints).',
          'Maîtrisez ces charnières d’enquête : **jusqu’alors** (jusque-là), **il n’en demeure pas moins que** (il reste vrai que), **remettre en cause** (contester un acquis), **faire office de** (servir de), **à double tranchant** (aux effets ambivalents) et **composer avec** (s’adapter à une contrainte).',
        ),
        {
          ex: [
            ['Longtemps jugés négligeables, ces herbiers marins font en réalité office de puits de carbone majeurs.', 'Long deemed negligible, these seagrass meadows actually act as major carbon sinks.'],
            ['Si le dragage protège le port, il n’en demeure pas moins à double tranchant pour la faune benthique.', 'While dredging protects the harbour, it remains double-edged for bottom-dwelling wildlife.'],
          ],
        },
      ),
      mc(
        b('Read this investigative transcript on geothermal lithium extraction. What is the central trade-off?', 'Lisez cet extrait sur le lithium géothermal. Quel est l’arbitrage central exposé ?'),
        [
          b('It avoids open-pit mining, yet faces water-table risks and uncertain industrial profitability', 'Il évite les mines à ciel ouvert, mais soulève des risques hydrogéologiques et une rentabilité incertaine'),
          b('It produces zero minerals and is already banned across Europe', 'Il ne produit aucun minéral et est déjà interdit en Europe'),
          b('It is completely risk-free and cheaper than every existing mine', 'Il est sans aucun risque et déjà moins cher que toutes les mines'),
          b('Geologists agree local residents shouldn’t be consulted', 'Les géologues refusent toute consultation des riverains'),
        ],
        {
          fr: 'Voix off : « Jusqu’alors, extraire le lithium impliquait d’immenses mines à ciel ouvert ou des bassins d’évaporation gourmands en eau. En Alsace, l’extraction directe dans les saumures profondes promet une empreinte réduite. Or, l’ingénieure hydrogéologue tempère l’enthousiasme : si la technique évite le terrassement de surface, il n’en demeure pas moins que la réinjection des fluides comporte un risque sismique local et que le coût à grande échelle reste à démontrer. »',
          explain: b('Notice the pivot « Or… tempère l’enthousiasme » followed by the balanced « si… il n’en demeure pas moins que… ».', 'Le pivot « Or… tempère l’enthousiasme » introduit les deux limites : risque sismique et coût à grande échelle.'),
        },
      ),
      pairs(
        b('Match each investigative connector with its analytical meaning.', 'Associez chaque connecteur d’enquête à sa valeur logique.'),
        [
          ['jusqu’alors', b('up until that point (before the new discovery)', 'jusque-là, avant la remise en question')],
          ['il n’en demeure pas moins que', b('nevertheless, the core issue still stands', 'cela n’empêche pas qu’un fait majeur reste vrai')],
          ['remettre en cause', b('to challenge / overturn an established model', 'questionner un consensus ou une méthode')],
          ['à double tranchant', b('bringing both clear benefits and serious downsides', 'qui produit autant d’effets positifs que risqués')],
          ['composer avec', b('to adapt and work around stubborn constraints', 'faire avec des limites impossibles à supprimer')],
        ],
      ),
      gap(
        P.complete,
        '___ tenue pour acquise par les manuels, cette hypothèse est aujourd’hui ___ par les relevés acoustiques sous-marins.',
        [['Longtemps'], ['remise en cause']],
        {
          choices: [
            ['Longtemps', 'Désormais', 'Pourtant'],
            ['remise en cause', 'mise en demeure', 'faite office'],
          ],
          tr: b('Long taken for granted in textbooks, this hypothesis is now being challenged by underwater acoustic surveys.', 'Longtemps tenue pour acquise par les manuels, cette hypothèse est aujourd’hui remise en cause par les relevés acoustiques.'),
          explain: b('« Longtemps » marks the old consensus; « remise en cause » signals that new acoustic data challenge it.', '« Longtemps » pose l’ancien postulat et « remise en cause » indique sa contestation actuelle.'),
        },
      ),
      ord(
        P.order,
        'Il n’en demeure pas moins que les données restent fragmentaires.',
        {
          tr: b('The fact remains that the data are still fragmentary.', 'Il n’en demeure pas moins que les données restent fragmentaires.'),
          extra: ['toutefois'],
          explain: b('Use the fixed concession « Il n’en demeure pas moins que » followed by « les données restent fragmentaires. »', 'Enchaînez le bloc figé « Il n’en demeure pas moins que » avec « les données restent fragmentaires. »'),
        },
      ),
      dlg(
        b('Editorial conference: glacier-lake monitoring', 'Conférence de rédaction : surveillance d’un lac glaciaire'),
        b('A documentary editor and a glaciologist agree on the closing synthesis of a 52-minute film.', 'Un rédacteur en chef et un glaciologue valident la synthèse finale d’un film de 52 minutes.'),
        [['Rédacteur', 'm'], ['Glaciologue', 'm2']],
        [
          [0, 'Pour la séquence finale, les maires de la vallée aimeraient qu’on dise que le tunnel de drainage règle définitivement le risque.', 'For the closing sequence, the valley mayors would like us to say the drainage tunnel permanently solves the risk.'],
          [1, {
            options: [
              'Attention à ne pas surpromettre : l’ouvrage réduit nettement la pression aujourd’hui, mais il faudra tout de même composer avec des crues imprévisibles d’ici dix ans.',
              'Oui, disons que la science a conquis la montagne sans la moindre réserve.',
              'Longtemps, nous n’avons pas eu de tunnel, donc le glacier va cesser de fondre.',
            ],
            explain: b('C1 scientific synthesis balances present mitigation (« réduit nettement ») against long-term residual risk (« composer avec »).', 'Une synthèse C1 rigoureuse équilibre baisse immédiate du risque et adaptation durable.'),
          }],
          [0, 'Entendu. On ouvrira donc sur ce bilan contrasté plutôt que sur une fausse certitude.', 'Understood. So we’ll close on that balanced assessment rather than false certainty.'],
          [1, 'Exactement : souligner à la fois l’efficacité du génie civil et la nécessité de rester vigilants.', 'Exactly: highlighting both the engineering effectiveness and the need to stay vigilant.'],
        ],
      ),
      write(
        b('Write a C1 documentary synthesis note', 'Rédigez une note de synthèse documentaire (C1)'),
        b(
          'In 60–100 words, summarise the geothermal lithium or urban canopy case from this course as a radio briefing note. Contrast the initial promise with at least two caveats using C1 connectors (à ceci près que, il n’en demeure pas moins que, faute de recul).',
          'En 60 à 100 mots, rédigez la note de synthèse d’un reportage sur le lithium géothermal ou la canopée urbaine. Opposez la promesse initiale à au moins deux réserves grâce aux charnières C1 (à ceci près que, il n’en demeure pas moins que, faute de recul).',
        ),
        60,
        100,
        [
          b('Contrast the initial framing or promise against empirical reality', 'Opposer la promesse ou le postulat initial au bilan réel'),
          b('State two explicit caveats (scale, time lag, cost, or side effects)', 'Formuler deux réserves précises (échelle, délai, coût ou effet secondaire)'),
          b('Use at least two C1 connectors accurately', 'Employer avec justesse au moins deux charnières C1'),
        ],
        'Longtemps présentée comme une alternative propre aux mines à ciel ouvert, l’extraction directe du lithium dans les saumures profondes suscite de réels espoirs industriels, à ceci près que sa rentabilité à grande échelle reste encore incertaine. Par ailleurs, si la technique limite les dégâts de surface, il n’en demeure pas moins que la réinjection des fluides expose le sous-sol à de légers séismes. Faute de recul suffisant sur dix ans, les chercheurs prônent un déploiement progressif et encadré.',
        {
          phrases: ['Longtemps présentée comme', 'à ceci près que', 'il n’en demeure pas moins que', 'Faute de recul'],
        },
      ),
    ],
    [
      b('Follow the 4-beat documentary arc: old assumption → anomaly → trade-off → realistic outlook.', 'Suivez les 4 temps de l’enquête : postulat → anomalie → arbitrage → perspective.'),
      b('Spot revisions with jusqu’alors, remettre en cause, à double tranchant, composer avec.', 'Repérez les révisions : jusqu’alors, remettre en cause, à double tranchant, composer avec.'),
      b('A strong C1 synthesis integrates promises alongside scale, time, and risk constraints.', 'Une synthèse C1 relie bénéfices observés et limites d’échelle, de temps ou de risque.'),
    ],
    [
      ['jusqu’alors', b('up until then', 'jusque-là')],
      ['il n’en demeure pas moins que', b('the fact remains that', 'il reste néanmoins vrai que')],
      ['remettre en cause', b('to call into question', 'contester un acquis')],
      ['à double tranchant', b('double-edged', 'à double effet')],
      ['composer avec', b('to adapt to / work around constraints', 's’adapter à une contrainte')],
    ],
  ),
];

export default lessons;
