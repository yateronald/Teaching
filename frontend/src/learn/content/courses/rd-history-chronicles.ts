import type { CourseAbout, Doc, Lesson } from '../../types';
import { P, b, card, culture, doc, flash, gap, lesson, mc, ord, pairs, sort, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'French historical chronicles and archival essays combine primary witness excerpts, long-term social analysis, and historiographical debate in formal C1 prose. Train your reading on microhistory, structural shifts, and memory vs history distinctions.',
    'Chroniques historiques et récits d’archives mêlent témoignages directs, analyse des mutations sociales et débats historiographiques dans une langue soutenue de niveau C1. Entraînez-vous à lire sources d’époque, temps long et nuances critiques.',
  ),
  outcomes: [
    b('Read archival source commentaries and distinguish witness perspective from gaps in the record', 'Analyser les commentaires d’archives et repérer les biais ou lacunes des témoins'),
    b('Trace long-term social shifts (essor, essoufflement, basculement) across C1 historical prose', 'Suivre les évolutions sociales sur le temps long dans une prose historique C1'),
    b('Differentiate collective memory from scholarly historiography without falling into anachronism', 'Distinguer mémoire collective et démarche historiographique sans anachronisme'),
    b('Write a structured C1 historical synthesis comparing archival evidence and modern re-readings', 'Rédiger une synthèse C1 confrontant source d’archive et relecture contemporaine'),
  ],
};

const ARCHIVE_DOC: Doc = {
  look: 'page',
  title: b('Archive commentary – Municipal register, 1848', 'Commentaire d’archive – Registre de 1848'),
  text: 'À travers le prisme des procès-verbaux dressés par la garde municipale de Lyon en mars 1848, l’historien entrevoit moins les grandes déclarations politiques que l’inquiétude quotidienne d’un quartier ouvrier. Les dépositions évoquent la flambée du pain, les attroupements devant les ateliers et la rumeur d’une fermeture imminente.\n\nToutefois, ce fonds d’archives demeure lacunaire : rédigés par des officiers soucieux de maintenir l’ordre, ces actes consignent abondamment les incidents nocturnes mais laissent dans l’ombre la parole des ouvrières, pourtant décisives lors des grèves du printemps.',
};

const SHIFT_DOC: Doc = {
  look: 'article',
  title: b('Historical essay – The rural exodus', 'Essai historique – L’exode rural'),
  text: 'À la charnière des XIXe et XXe siècles, la France rurale connaît un basculement silencieux mais irréversible. L’essor conjoint du chemin de fer et de la mécanisation agricole provoque à la fois le désenclavement des campagnes et l’essoufflement de la petite polyculture vivrière.\n\nPlutôt qu’un départ brutal, les recensements révèlent une sédimentation progressive : les cadets partent d’abord comme saisonniers vers les bassins industriels, avant de s’établir durablement en ville et d’y attirer leurs proches.',
};

const HISTORIO_DOC: Doc = {
  look: 'article',
  title: b('Historiography – Memory vs History', 'Historiographie – Mémoire et histoire'),
  text: 'Longtemps figée dans un récit national héroïque, la période d’après-guerre fait aujourd’hui l’objet d’une relecture critique féconde. Les chercheurs mettent en garde contre deux écueils symétriques : d’une part l’idéalisation mémorielle, sélective par nature ; d’autre part l’anachronisme qui consisterait à juger les choix des contemporains à l’aune de nos certitudes actuelles.\n\nComme le soulignait déjà l’école des Annales, l’historiographie ne vise ni à absoudre ni à condamner, mais à restituer l’épaisseur des contraintes dans lesquelles les sociétés ont agi.',
};

const C = 'rd-history-chronicles';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['archival-witnesses-and-microhistory', 'archives-et-temoins-d-epoque'],
    b('Archival witnesses & microhistory', 'Archives et témoins d’époque'),
    b('Read formal French commentary on primary sources, institutional bias, and archival silences.', 'Lire l’analyse de sources primaires, repérer le point de vue de l’auteur de l’archive et ses silences.'),
    [
      b('Master archival terms: procès-verbal, fonds d’archives, lacunaire, consigner', 'Maîtriser le lexique d’archives : procès-verbal, fonds d’archives, lacunaire, consigner'),
      b('Evaluate what an official source reveals vs what it leaves in the shadows (laisser dans l’ombre)', 'Distinguer ce qu’une archive éclaire de ce qu’elle laisse dans l’ombre'),
      b('Appreciate how microhistory reads everyday tensions inside dry administrative records', 'Comprendre comment la micro-histoire déchiffre les tensions sociales sous les actes officiels'),
    ],
    13,
    [
      card(
        b('Reading archives critically at C1', 'Lire l’archive avec recul au niveau C1'),
        b(
          'French historians treat every archival document as a **prism** (**à travers le prisme de**), never a transparent window. Watch for words signalling source bias or silence: **lacunaire** (incomplete / gappy), **consigner** (officially record), **soucieux de** (anxious/concerned to), and **laisser dans l’ombre** (omit / leave unrecorded).',
          'Les historiens abordent chaque document comme un **prisme** (**à travers le prisme de**), jamais comme un miroir neutre. Repérez les termes signalant biais ou silences : **lacunaire** (incomplet), **consigner** (noter officiellement), **soucieux de** et **laisser dans l’ombre** (omettre).',
        ),
      ),
      doc(
        ARCHIVE_DOC,
        b('What do the 1848 municipal records reveal most vividly to the historian?', 'Que révèlent surtout ces registres de 1848 à l’historien ?'),
        [
          b('Everyday anxiety in a working-class district over bread prices and workshop rumours', 'L’inquiétude quotidienne d’un quartier ouvrier face au prix du pain et aux rumeurs'),
          b('Grand national speeches written by parliamentary leaders in Paris', 'De grands discours parlementaires prononcés à Paris'),
          b('Detailed firsthand memoirs penned by women textile strikers', 'Des mémoires personnels rédigés par les ouvrières en grève'),
          b('Exact profit margins of Lyon’s municipal bakeries in 1848', 'Les bénéfices chiffrés des boulangeries municipales lyonnaises'),
        ],
        {
          explain: b('The text contrasts grand declarations with « l’inquiétude quotidienne d’un quartier ouvrier » (bread prices, gatherings, rumours).', 'Le commentaire oppose les grandes déclarations à l’inquiétude quotidienne du quartier ouvrier.'),
        },
      ),
      doc(
        ARCHIVE_DOC,
        b('Why does the historian describe this archival collection as « lacunaire »?', 'Pourquoi l’historien qualifie-t-il ce fonds d’archives de « lacunaire » ?'),
        [
          b('Security officers recorded night incidents heavily while leaving women workers’ voices unrecorded.', 'Les officiers ont surtout consigné les incidents nocturnes en omettant la parole des ouvrières.'),
          b('Half of the 1848 volumes were destroyed during a spring flood.', 'La moitié des registres de 1848 a été perdue lors d’une crue.'),
          b('The officers’ handwriting in March 1848 is completely illegible.', 'L’écriture manuscrite des officiers est totalement illisible.'),
          b('No bread prices or workshop strikes occurred in Lyon that spring.', 'Aucune grève n’a eu lieu dans les ateliers ce printemps-là.'),
        ],
        {
          explain: b('Written by order-keeping officers, the records detail disturbances yet « laissent dans l’ombre la parole des ouvrières ».', 'Rédigés pour le maintien de l’ordre, les actes omettent la parole pourtant décisive des ouvrières.'),
        },
      ),
      flash(
        b('Archival analysis terms', 'Lexique de l’archive'),
        [
          ['un fonds d’archives', b('an archival collection / holdings', 'ensemble de documents conservés')],
          ['un procès-verbal', b('official police or council report', 'acte écrit constatant des faits')],
          ['lacunaire', b('incomplete / patchy', 'qui présente des manques')],
          ['consigner', b('to record formally in writing', 'inscrire officiellement par écrit')],
          ['laisser dans l’ombre', b('to leave obscured / omit', 'ne pas faire apparaître')],
        ],
      ),
      pairs(
        P.match,
        [
          ['à travers le prisme de', b('through the lens of', 'en observant par le biais de')],
          ['la flambée du pain', b('the sudden spike in bread prices', 'hausse brutale du prix du pain')],
          ['un attroupement', b('a restless street gathering / crowd', 'rassemblement spontané de foule')],
          ['soucieux de maintenir l’ordre', b('concerned with keeping order', 'attaché au maintien de l’ordre')],
        ],
      ),
      gap(
        P.complete,
        'Ce fonds demeure ___ : les officiers ___ les troubles nocturnes mais omettent certains acteurs.',
        [['lacunaire'], ['consignent']],
        {
          choices: [
            ['lacunaire', 'décisif', 'imminent'],
            ['consignent', 'entrevoient', 'atténuent'],
          ],
          explain: b('Lacunaire = full of gaps; consigner = officially log/record.', 'Lacunaire qualifie une source incomplète ; consigner signifie noter officiellement.'),
        },
      ),
      ord(
        P.order,
        'Ces actes laissent malheureusement dans l’ombre la parole des ouvrières.',
        {
          tr: 'These records unfortunately leave women workers’ voices in the shadows.',
          extra: ['officiers'],
          explain: b('Ces actes laissent malheureusement + dans l’ombre + la parole des ouvrières.', 'Ces actes laissent malheureusement + dans l’ombre + la parole des ouvrières.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('glimpses indirectly / perceives partially', 'perçoit de manière partielle ou indirecte'),
          b('proves with mathematical certainty', 'démontre avec une certitude absolue'),
          b('rejects as completely fabricated', 'rejette comme une pure invention'),
          b('copies word for word without commentary', 'recopie littéralement sans analyse'),
        ],
        {
          fr: 'l’historien entrevoit l’inquiétude quotidienne',
          explain: b('Entrevoir literally means to catch a glimpse of—ideal C1 precision when sources are partial.', 'Entrevoir signifie apercevoir partiellement, traduisant la prudence de l’historien.'),
        },
      ),
    ],
    [
      b('à travers le prisme de + entrevoit signals cautious reading of partial evidence.', 'à travers le prisme de et entrevoit marquent la lecture prudente d’une source.'),
      b('lacunaire = gappy/incomplete; consigner = officially register; laisser dans l’ombre = omit.', 'lacunaire = incomplet ; consigner = enregistrer ; laisser dans l’ombre = taire.'),
      b('Always check who produced an archive (ici, des officiers) to understand its silences.', 'Identifier l’auteur d’une archive explique ce qu’elle montre et ce qu’elle tait.'),
    ],
    [
      ['lacunaire', b('incomplete / patchy', 'qui comporte des lacunes')],
      ['consigner', b('to record formally', 'noter officiellement')],
      ['entrevoir', b('to glimpse', 'apercevoir partiellement')],
      ['un attroupement', b('street gathering / crowd', 'rassemblement public tendu')],
    ],
  ),

  lesson(
    C,
    2,
    ['social-shifts-and-longue-duree', 'mutations-sociales-et-temps-long'],
    b('Social shifts & the longue durée', 'Mutations sociales et temps long'),
    b('Follow complex cause-and-effect prose describing structural change across decades.', 'Suivre les liens de cause à effet et la nuance temporelle dans l’analyse de mutations sociales.'),
    [
      b('Recognise C1 nouns of historical change: basculement, essor, essoufflement, sédimentation', 'Maîtriser les noms de mutation : basculement, essor, essoufflement, sédimentation'),
      b('Track dual outcomes introduced by à la fois… et… or plutôt que…', 'Suivre les doubles effets avec à la fois… et… ou plutôt que…'),
      b('Understand French demographic terms such as désenclavement and polyculture vivrière', 'Comprendre le lexique socio-historique : désenclavement, polyculture vivrière'),
    ],
    13,
    [
      card(
        b('French prose for structural history', 'Le vocabulaire français du temps long'),
        b(
          'Influenced by the *Annales* school, French historical essays map slow structural forces rather than sudden battles alone: **à la charnière de** (at the hinge/turn between two eras), **un basculement** (a decisive shift), **l’essor** (rapid rise), **l’essoufflement** (gradual decline), and **une sédimentation** (layer-by-layer build-up).',
          'Héritière de l’école des *Annales*, l’histoire française décrit les forces lentes : **à la charnière de** (au passage entre deux époques), **un basculement** (tournant décisif), **l’essor** (développement vif), **l’essoufflement** (déclin progressif) et **une sédimentation** (accumulation par strates).',
        ),
      ),
      doc(
        SHIFT_DOC,
        b('What twofold effect did railways and agricultural mechanisation trigger in the countryside?', 'Quel double effet le chemin de fer et la mécanisation ont-ils produit dans les campagnes ?'),
        [
          b('Opening up isolated villages while eroding small subsistence farming', 'Le désenclavement des campagnes et le déclin de la petite polyculture vivrière'),
          b('Complete banishment of seasonal farm workers from industrial cities', 'L’interdiction du travail saisonnier dans les bassins industriels'),
          b('Immediate overnight abandonment of every rural village in France', 'L’abandon brutal de tous les villages français du jour au lendemain'),
          b('A sharp revival of tiny family subsistence plots', 'Une forte reprise des toutes petites exploitations vivrières'),
        ],
        {
          explain: b('« Provoque à la fois le désenclavement des campagnes et l’essoufflement de la petite polyculture vivrière. »', 'Les deux facteurs ont à la fois ouvert les campagnes et affaibli la petite polyculture.'),
        },
      ),
      doc(
        SHIFT_DOC,
        b('How did rural migration unfold according to census data?', 'Comment la migration rurale s’est-elle déroulée selon les recensements ?'),
        [
          b('Gradually: younger sons moved first as seasonal workers, then settled and drew relatives.', 'Progressivement : les cadets partaient d’abord en saisonniers avant de s’installer et d’attirer leurs proches.'),
          b('In one abrupt wave ordered by railway companies in 1900.', 'En une vague soudaine imposée par les compagnies ferroviaires.'),
          b('Mostly among elderly landowners moving straight to coastal towns.', 'Surtout chez les propriétaires âgés partant vers le littoral.'),
          b('Only temporarily, as every migrant returned permanently to the village.', 'Uniquement de façon temporaire, tous revenant vivre au village.'),
        ],
        {
          explain: b('The text rejects « un départ brutal » in favour of « une sédimentation progressive » led by seasonal younger brothers.', 'Le texte écarte un départ brutal au profit d’une sédimentation progressive via les saisonniers.'),
        },
      ),
      flash(
        b('Historical dynamics vocabulary', 'Mots des mutations historiques'),
        [
          ['à la charnière de', b('at the turning point / hinge between', 'au moment de passage entre')],
          ['un basculement', b('a major shift / tipping point', 'changement profond d’orientation')],
          ['l’essor (m.)', b('rise / expansion / boom', 'développement rapide et vigoureux')],
          ['le désenclavement', b('opening up of isolated areas', 'fin de l’isolement géographique')],
          ['un recensement', b('a population census', 'dénombrement officiel des habitants')],
        ],
      ),
      pairs(
        P.match,
        [
          ['polyculture vivrière', b('small-scale subsistence mixed farming', 'cultures variées destinées à nourrir la famille')],
          ['sédimentation progressive', b('gradual layer-by-layer build-up', 'accumulation lente par étapes')],
          ['les cadets', b('younger siblings (not first-born)', 'enfants nés après l’aîné')],
          ['un saisonnier', b('a seasonal worker', 'travailleur employé à certaines périodes')],
        ],
      ),
      sort(
        b('Sort each concept into Growth / Expansion or Decline / Departure.', 'Classez chaque phénomène : essor/ouverture ou déclin/départ ?'),
        [b('Expansion / Opening', 'Essor / Ouverture'), b('Decline / Migration', 'Essoufflement / Départ')],
        [
          ['Essor du chemin de fer', 0],
          ['Désenclavement des campagnes', 0],
          ['Mécanisation agricole croissante', 0],
          ['Essoufflement de la petite polyculture', 1],
          ['Exode progressif vers les villes', 1],
        ],
      ),
      gap(
        P.complete,
        'À la ___ des deux siècles, l’___ du rail transforme durablement l’économie rurale.',
        [['charnière'], ['essor']],
        {
          choices: [
            ['charnière', 'sédimentation', 'cadets'],
            ['essor', 'basculement', 'recensement'],
          ],
          explain: b('À la charnière de = at the turn between; l’essor du rail = the rise of railways.', 'À la charnière des deux siècles, l’essor du rail bouleverse le monde rural.'),
        },
      ),
      ord(
        P.order,
        'Les recensements révèlent une évolution progressive plutôt qu’un départ brutal.',
        {
          tr: 'Census records reveal a gradual evolution rather than an abrupt departure.',
          extra: ['hivernal'],
          explain: b('Les recensements révèlent + une évolution progressive + plutôt qu’un départ brutal.', 'Les recensements révèlent + une évolution progressive + plutôt qu’un départ brutal.'),
        },
      ),
    ],
    [
      b('à la charnière de = at the turn between; basculement = decisive shift; essor = expansion.', 'à la charnière de = entre deux époques ; basculement = tournant ; essor = développement.'),
      b('Plutôt que + noun/infinitive refutes an oversimplified narrative before offering nuance.', 'Plutôt que… rejette une vision simpliste avant de présenter la réalité nuancée.'),
      b('désenclavement means ending geographic isolation (via roads, rail, or bridges).', 'désenclavement désigne la sortie de l’isolement géographique d’un territoire.'),
    ],
    [
      ['un basculement', b('a major shift', 'renversement ou tournant durable')],
      ['l’essor', b('rise / boom', 'expansion rapide')],
      ['le désenclavement', b('opening up (of a region)', 'accès facilité vers l’extérieur')],
      ['un recensement', b('census', 'comptage officiel de la population')],
    ],
  ),

  lesson(
    C,
    3,
    ['historiography-memory-and-debate', 'historiographie-memoire-et-debats'],
    b('Historiography, memory & debate', 'Historiographie, mémoire et débats'),
    b('Distinguish scholarly historiography from national memory and recognise C1 cautions against anachronism.', 'Distinguer démarche historiographique et mémoire collective, et repérer les mises en garde contre l’anachronisme.'),
    [
      b('Tell apart mémoire collective, récit national, and relecture critique', 'Distinguer mémoire collective, récit national et relecture critique'),
      b('Understand C1 cautions: écueils symétriques, à l’aune de, anachronisme', 'Maîtriser les formules C1 : écueils symétriques, à l’aune de, anachronisme'),
      b('Write a formal C1 historical paragraph contrasting archival complexity and hindsight', 'Rédiger un paragraphe C1 confrontant complexité des sources et recul historique'),
    ],
    13,
    [
      culture(
        b('L’école des Annales & « à l’aune de »', 'L’école des Annales et la formule « à l’aune de »'),
        b(
          'In French intellectual prose, **historiographie** examines *how* history is written over time. You will constantly see **d’une part… d’autre part…** (on one hand… on the other…) and **à l’aune de** (by the yardstick/standard of—from the old French cloth measure *l’aune*). Evaluating past actors *à l’aune de nos certitudes actuelles* is the classic definition of **anachronisme**.',
          'Dans l’essai français, l’**historiographie** étudie la façon dont l’histoire s’écrit au fil du temps. On y croise sans cesse **d’une part… d’autre part…** et **à l’aune de** (mesuré selon — d’une ancienne unité de longueur). Juger le passé *à l’aune de nos certitudes actuelles* définit l’**anachronisme**.',
        ),
      ),
      doc(
        HISTORIO_DOC,
        b('What are the two symmetric pitfalls historians warn against?', 'Contre quels deux écueils symétriques les chercheurs mettent-ils en garde ?'),
        [
          b('Selective nostalgic idealisation and judging the past by present-day standards', 'L’idéalisation mémorielle sélective et l’anachronisme moral ou intellectuel'),
          b('Publishing too many archival censuses and neglecting school textbooks', 'Publier trop de recensements et négliger les manuels scolaires'),
          b('Reading economic records alongside personal letters', 'Croiser archives économiques et correspondances privées'),
          b('Focusing on post-war years instead of medieval chronicles', 'Étudier l’après-guerre plutôt que les chroniques médiévales'),
        ],
        {
          explain: b('The text lists « d’une part l’idéalisation mémorielle, sélective par nature ; d’autre part l’anachronisme… ».', 'Les deux écueils sont l’idéalisation mémorielle et le jugement anachronique.'),
        },
      ),
      doc(
        HISTORIO_DOC,
        b('According to the Annales tradition cited here, what is the true aim of historiography?', 'Selon la tradition des Annales citée ici, quel est le véritable but de l’historiographie ?'),
        [
          b('Neither to absolve nor to condemn, but to reconstruct the full constraints actors faced', 'Ni absoudre ni condamner, mais restituer l’épaisseur des contraintes d’époque'),
          b('To preserve an uncritical heroic narrative for future citizens', 'Maintenir un récit national héroïque sans critique'),
          b('To rank historical periods from most moral to least moral', 'Classer les époques selon nos valeurs actuelles'),
          b('To replace archival research entirely with oral memory', 'Remplacer les fonds d’archives par la seule mémoire orale'),
        ],
        {
          explain: b('« L’historiographie ne vise ni à absoudre ni à condamner, mais à restituer l’épaisseur des contraintes… ».', 'La formule « ni… ni…, mais… » définit exactement l’ambition historienne.'),
        },
      ),
      flash(
        b('Historiography C1 lexicon', 'Lexique historiographique C1'),
        [
          ['un écueil', b('a pitfall / reef to avoid', 'piège ou difficulté majeure')],
          ['à l’aune de', b('measured against / by the standard of', 'selon le critère de')],
          ['l’anachronisme (m.)', b('anachronism (out-of-era judgment)', 'erreur consistant à mêler les époques')],
          ['absoudre', b('to absolve / acquit morally', 'innocenter pleinement')],
          ['restituer', b('to reconstruct faithfully', 'rendre fidèlement dans son contexte')],
        ],
      ),
      pairs(
        P.match,
        [
          ['figé dans', b('frozen / locked into', 'immobilisé dans une forme fixe')],
          ['une relecture féconde', b('a fruitful re-examination', 'nouvelle analyse riche d’enseignements')],
          ['sélective par nature', b('inherently selective', 'qui choisit et oublie par essence')],
          ['l’épaisseur des contraintes', b('the full weight of constraints', 'complexité concrète des limites subies')],
        ],
      ),
      sort(
        b('Sort each trait: Collective Memory or Scholarly Historiography?', 'Classez chaque trait : mémoire collective ou démarche historiographique ?'),
        [b('Collective memory / Heroic myth', 'Mémoire / Récit figé'), b('Scholarly historiography', 'Démarche historiographique')],
        [
          ['Récit national figé et héroïque', 0],
          ['Idéalisation sélective du passé', 0],
          ['Relecture critique des sources', 1],
          ['Mise en garde contre l’anachronisme', 1],
          ['Restitution des contraintes d’époque', 1],
        ],
      ),
      gap(
        P.complete,
        'Il convient d’éviter deux ___ : juger le passé à l’___ du présent, ou céder à l’idéalisation.',
        [['écueils'], ['aune']],
        {
          choices: [
            ['écueils', 'récits', 'prismes'],
            ['aune', 'ombre', 'charnière'],
          ],
          explain: b('Écueils = pitfalls; à l’aune de = by the standard of.', 'On évite deux écueils, notamment de juger le passé à l’aune du présent.'),
        },
      ),
      write(
        b('Write a formal C1 historical synthesis', 'Rédigez une synthèse historique C1'),
        b('Write 70–100 words reflecting on how historians use incomplete archives to trace long-term shifts without falling into anachronism or selective memory. Use at least three C1 phrases from this course (à travers le prisme de, lacunaire, basculement, à l’aune de, ni… ni…, relecture critique).', 'Écrivez 70 à 100 mots expliquant comment l’historien travaille à partir d’archives incomplètes pour retracer les mutations de longue durée sans tomber dans l’anachronisme ni l’idéalisation mémorielle. Employez au moins trois expressions C1 du cours.'),
        70,
        100,
        [
          b('Address archival gaps or institutional bias', 'Évoquer les biais ou le caractère lacunaire des archives'),
          b('Contrast memory/anachronism with contextual reconstruction', 'Opposer mémoire ou anachronisme à la restitution du contexte'),
          b('Use formal C1 syntax and accurate connectors', 'Employer une syntaxe C1 fluide et des connecteurs soignés'),
        ],
        'À travers le prisme de fonds d’archives souvent lacunaires, l’historien s’efforce de dépasser le récit figé de la mémoire collective pour restituer les basculements sociaux sur le temps long. Une relecture critique exigeante évite deux écueils symétriques : ni idéaliser le passé, ni le juger à l’aune de nos certitudes contemporaines, mais comprendre les contraintes réelles des acteurs d’époque.',
      ),
    ],
    [
      b('d’une part… d’autre part… and ni… ni…, mais… are quintessential C1 rhetorical frames.', 'd’une part… d’autre part… et ni… ni…, mais… structurent l’argumentation C1.'),
      b('à l’aune de = measured by the yardstick of; un écueil = a pitfall.', 'à l’aune de = selon le critère de ; un écueil = un piège à éviter.'),
      b('History aims to restituer l’épaisseur des contraintes, distinct from selective mémoire.', 'L’histoire restitue la complexité des contraintes, à distance d’une mémoire sélective.'),
    ],
    [
      ['un écueil', b('a pitfall / hazard', 'risque ou erreur majeure')],
      ['à l’aune de', b('by the yardstick of', 'mesuré selon')],
      ['l’anachronisme', b('anachronism', 'confusion des époques')],
      ['restituer', b('to reconstruct faithfully', 'rétablir dans sa vérité')],
    ],
  ),
];

export default lessons;
