import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Reaching NCLC 9 or 10 on TEF Compréhension orale requires catching what a documentary narrator leaves unsaid. Investigative podcasts and cultural documentaries rarely declare "this project failed." Instead, journalists signal implicit critique through distancing words (prétendument, censé, à en croire), logical presuppositions (enfin, même les partisans), counter-intuitive cause-effect chains (effets pervers), and sharp contrasts between promotional hype and field reality.',
    'Atteindre les niveaux NCLC 9 ou 10 en compréhension orale exige de décoder ce qu’un documentaire radio laisse entendre sans le proclamer. Les podcasts d’enquête et chroniques de société jugent rarement de façon brutale ; ils signalent une critique implicite par la distance éditoriale (prétendument, censé, à en croire), les présupposés (enfin, même les défenseurs), les effets pervers et le contraste entre vitrine officielle et enquête de terrain.',
  ),
  outcomes: [
    b('Decode editorial distance markers (prétendument, censé, à en croire) revealing narrator skepticism in C1 podcasts', 'Décoder les marqueurs de distance éditoriale (prétendument, censé, à en croire) signalant un scepticisme voilé'),
    b('Uncover unstated presuppositions triggered by adverbs and verbs of change (enfin, désormais, même les partisans)', 'Repérer les présupposés implicites déclenchés par des repères comme enfin, désormais ou même les partisans'),
    b('Separate popular myths, true root causes, and unintended perverse effects in investigative audio', 'Distinguer idée reçue, cause profonde et effet pervers dans les documentaires d’enquête'),
    b('Catch subtle tone shifts between upbeat introductory vignettes and cold empirical conclusions (NCLC 9 to 10)', 'Saisir les bascules de ton entre accroche optimiste et bilan factuel sévère (NCLC 9 à 10)'),
  ],
};

const C = 'tef26-co-17';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-17-l1-editorial-distance-framing', 'tef26-co-17-l1-distance-editoriale-et-cadrage'],
    b('Editorial distance & implicit stance in podcasts', 'Distance éditoriale et jugement implicite en podcast'),
    b('Hear skepticism beneath calm documentary narration by tracking scare-quote adverbs and skeptical attributions.', 'Percevoir le doute d’un narrateur derrière une voix calme grâce aux marques de distance et d’attribution sceptique.'),
    [
      b('Understand how NCLC 9 to 10 TEF audio tests implicit journalist attitude rather than blunt insults', 'Comprendre comment le TEF C1 teste l’attitude implicite du journaliste au niveau NCLC 9 à 10'),
      b('Spot distancing words (prétendument, censé, à en croire, un bilan pour le moins contrasté)', 'Repérer les termes de mise à distance (prétendument, censé, à en croire, bilan contrasté)'),
      b('Separate official promotional claims from documented documentary skepticism', 'Séparer discours promotionnel rapporté et critique documentée du réalisateur'),
    ],
    12,
    [
      exam(
        b('What distinguishes C1/NCLC 9-10 documentary listening on TEF', 'Ce qui distingue les documentaires C1 (NCLC 9 à 10) au TEF CO'),
        b(
          'In upper-band **TEF Listening items** (**40 Q / 40 min, single-play tunnel, zero penalty**), a calm documentary narrator almost never says *« C’est un mensonge »*. Instead, the script places **distance markers** right around an official claim (*« un écoquartier **prétendument** neutre »*, *« un dispositif **censé** alléger le stress »*, *« **à en croire** la brochure »*) before contrasting it with concrete field facts. TEF asks: *« Quelle est l’attitude du narrateur ? »*',
          'Dans le haut de l’épreuve du **TEF CO** (**40 Q / 40 min, format tunnel, zéro pénalité**), le documentariste ne dit jamais brutalement *« C’est un mensonge »*. Il entoure la promesse officielle de **marqueurs de distance** (*« un quartier **prétendument** vertueux »*, *« un outil **censé** apaiser »*, *« **à en croire** les promoteurs »*), puis oppose un fait vérifié. Le TEF demande alors : *« Quel point de vue implicite adopte le journaliste ? »*',
        ),
      ),
      card(
        b('Five subtle French distance signals (no raised voice needed)', 'Cinq signaux discrets de distance éditoriale'),
        b(
          'Even in neutral-toned audio, these expressions act like spoken **scare quotes**:\n1. **prétendument / soi-disant**: signals the narrator rejects or doubts the label\n2. **censé + infinitif**: *supposed to do X* (usually implying it fails to do so!)\n3. **à en croire [source]**: attributes a questionable claim solely to interested parties\n4. **un bilan pour le moins contrasté**: polite understatement signaling major flaws\n5. **force est de s’interroger**: gently invites the listener to question motives.',
          'Même sur un ton posé, ces tournures jouent le rôle de **guillemets sceptiques** à l’oral :\n1. **prétendument / soi-disant** : le journaliste refuse de cautionner l’étiquette\n2. **censé + infinitif** : *supposé faire X* (annonçant presque toujours qu’il échoue !)\n3. **à en croire [source]** : attribue une promesse douteuse aux seuls promoteurs\n4. **un bilan pour le moins contrasté** : litote polie désignant de sérieux ratés\n5. **force est de s’interroger** : invite à douter du bien-fondé réel.',
        ),
        {
          ex: [
            ['Le quartier prétendument zéro déchet acheminait son béton recyclé par camion sur quatre cents kilomètres.', b('Exposes greenwashing contrast between the "zero-waste" label and long-haul diesel shipping.', 'Le mot « prétendument » dénonce l’écart entre l’étiquette verte et le transport polluant.')],
            ['Ce logiciel, censé réduire la charge mentale, multipliait en réalité les alertes nocturnes.', b('"Censé réduire" signals the promised relief backfired into night alerts.', '« Censé réduire » annonce l’échec concret de la promesse affichée.')],
          ],
        },
      ),
      flash(
        b('C1 editorial distance & framing markers', 'Marqueurs C1 de distance éditoriale'),
        [
          ['prétendument', b('allegedly / supposedly (skeptical distance)', 'd’après des affirmations douteuses')],
          ['censé', b('supposed to / meant to (often failing in reality)', 'présenté comme devant faire, mais sans garantie')],
          ['à en croire', b('if one is to believe [interested source]', 'selon les déclarations de, avec forte réserve')],
          ['sous couvert de', b('under the cover / guise of', 'en prenant l’apparence officielle de')],
          ['pour le moins contrasté', b('decidedly mixed / deeply flawed results', 'très éloigné des promesses de départ')],
          ['force est de s’interroger', b('one cannot help questioning', 'il est légitime et nécessaire de douter')],
        ],
      ),
      hear(
        'Documentariste : Inauguré en fanfare comme une vitrine prétendument zéro carbone, le nouvel écoquartier devait illustrer la sobriété absolue. Or notre enquête révèle qu’à en croire la plaquette commerciale, les matériaux étaient locaux, alors que les dalles de béton recyclé ont en réalité parcouru quatre cents kilomètres par camion diesel depuis une carrière voisine.',
        b('What implicit stance does the documentary narrator adopt toward the eco-district?', 'Quelle position implicite la documentariste adopte-t-elle envers cet écoquartier ?'),
        [
          b('Documented skepticism exposing a gap between green branding and diesel-shipped materials', 'Un scepticisme documenté pointant le décalage entre vitrine écologique et transport routier polluant'),
          b('Enthusiastic praise for locally sourced zero-carbon concrete slabs', 'Un enthousiasme sincère pour des dalles en béton véritablement locales et zéro carbone'),
          b('Neutral endorsement of the commercial brochure’s transport figures', 'Une validation neutre de tous les chiffres figurant dans la brochure commerciale'),
          b('Criticism of nearby residents for blocking truck deliveries', 'Une critique visant les habitants qui bloquent les livraisons de béton'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('"Prétendument zéro carbone" + "à en croire la plaquette" + "en réalité parcouru quatre cents kilomètres par camion diesel" conveys sharp skepticism about greenwashing.', '« Prétendument », « à en croire » et l’opposition factuelle (« en réalité ») exposent un écart majeur avec l’affichage écologique.'),
        },
      ),
      hear(
        'Narrateur : Sous couvert d’accompagner le bien-être au travail, cette application interne, censée prévenir l’épuisement professionnel, offrait surtout à en croire plusieurs salariés un bilan pour le moins contrasté : elle chronométrait chaque pause d’écran et transmettait un score hebdomadaire d’assiduité aux supérieurs hiérarchiques.',
        b('What does the investigative audio imply about the corporate wellness app?', 'Que laisse entendre l’enquête au sujet de cette application de bien-être au travail ?'),
        [
          b('Beneath wellness rhetoric, it functioned largely as employee surveillance reported to managers', 'Sous couvert de bien-être, elle servait surtout d’outil de surveillance transmis aux supérieurs'),
          b('It effectively reduced employee burnout without tracking any break times', 'Elle a réduit l’épuisement professionnel sans jamais mesurer le temps de pause'),
          b('Managers ignored weekly attendance scores because staff praised the tool', 'Les supérieurs ignoraient les scores devant la satisfaction unanime des salariés'),
          b('Employees requested tighter monitoring of every break on screen', 'Les salariés ont réclamé un chronométrage plus strict de leurs pauses'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('Three framing cues stack together ("Sous couvert de", "censée prévenir", "bilan pour le moins contrasté") before revealing surveillance sent to managers.', 'Trois marqueurs de distance (« sous couvert de », « censée », « bilan contrasté ») dévoilent une surveillance déguisée.'),
        },
      ),
      sort(
        b('Sort each documentary phrase into Neutral Factual Attribution or Skeptical Editorial Distance.', 'Classez chaque segment : Attribution factuelle neutre ou Distance critique implicite.'),
        [b('Neutral Factual Attribution', 'Attribution factuelle neutre'), b('Skeptical Editorial Distance', 'Distance critique implicite')],
        [
          ['Le rapport municipal recense quarante lignes de bus', 0],
          ['Un dispositif prétendument neutre en carbone', 1],
          ['À en croire la plaquette publicitaire', 1],
          ['Une application censée apaiser les équipes', 1],
          ['Les travaux ont débuté au mois de mars dernier', 0],
          ['Un bilan pour le moins contrasté sur le terrain', 1],
        ],
      ),
      pairs(
        b('Match each C1 editorial-distance marker with what it signals about the narrator’s view.', 'Associez chaque marqueur de distance C1 au sous-entendu du narrateur.'),
        [
          ['prétendument', b('questions the accuracy or honesty of a label', 'doute ouvertement d’un qualificatif revendiqué')],
          ['censé + infinitif', b('notes an intended goal contradicted by outcomes', 'souligne une promesse théorique démentie par les faits')],
          ['à en croire X', b('distances the journalist from X’s self-serving claim', 'renvoie la responsabilité d’une affirmation douteuse à X')],
          ['sous couvert de', b('exposes a benign pretext hiding another motive', 'révèle un prétexte vertueux masquant un autre objectif')],
          ['bilan pour le moins contrasté', b('understates serious shortcomings politely', 'formule polie annonçant des échecs manifestes')],
        ],
      ),
      gap(
        P.completeText,
        'En documentaire, l’adverbe « ___ » et la formule « à en ___ les promoteurs » signalent une réserve critique envers un projet ___ conçu pour aider les usagers.',
        [['prétendument'], ['croire'], ['censé']],
        {
          choices: [
            ['prétendument', 'heureusement', 'exactement'],
            ['croire', 'suivre', 'savoir'],
            ['censé', 'validé', 'prouvé'],
          ],
          explain: b('Skeptical distance adverb prétendument, idiom à en croire, and unfulfilled intention censé + verb.', 'Adverbe de doute prétendument, locution à en croire, intention démentie censé.'),
        },
      ),
      ord(
        P.order,
        'Sous couvert de sobriété, ce dispositif censé aider alourdit en fait les contraintes.',
        {
          tr: b('Under the guise of restraint, this system meant to help actually increases burdens.', 'Sous couvert de sobriété, ce dispositif censé aider alourdit en fait les contraintes.'),
          extra: ['jamais'],
          explain: b('Prepositional guise (Sous couvert de…) + subject with censé + reality contrast (alourdit en fait…).', 'Opposition entre apparence (« sous couvert », « censé ») et réalité (« en fait »).'),
        },
      ),
      conj(
        'sous-entendre',
        b('Present tense (implying something without stating it overtly)', 'Présent (laisser entendre implicitement sans nommer)'),
        [
          ['je', 'sous-entends'],
          ['tu', 'sous-entends'],
          ['il / elle', 'sous-entend'],
          ['nous', 'sous-entendons'],
          ['vous', 'sous-entendez'],
          ['ils / elles', 'sous-entendent'],
        ],
        {
          given: [0, 3],
          explain: b('Follows entendre with hyphenated prefix sous-: keep -d in il/elle sous-entend.', 'Comme entendre avec trait d’union : il/elle sous-entend (avec d final).'),
        },
      ),
      dict(
        'À en croire la brochure, cette mesure censée simplifier devait suffire.',
        {
          voice: 'f',
          hint: b('Watch grave accent on À, censée (c then s, agreeing with mesure), and double f in suffire.', 'Attention à À, à censée (avec c puis s, accord féminin) et à suffire.'),
        },
      ),
    ],
    [
      b('In NCLC 9-10 documentaries, editorial critique is embedded in word choice ("prétendument", "censé", "à en croire") rather than angry tone.', 'Au niveau NCLC 9 à 10, la critique documentaire passe par le choix lexical (« prétendument », « censé ») plutôt que par le ton.'),
      b('Whenever you hear "censé + verb", brace for an "en réalité" or "or" showing the exact opposite happened.', 'Dès que vous entendez « censé + infinitif », préparez-vous à entendre aussitôt la réalité contraire.'),
      b('Track "sous couvert de [noble goal]" to spot disguised commercial, surveillance, or PR motives.', '« Sous couvert de » dénonce presque toujours un objectif caché derrière un alibi noble.'),
      b('Remember polite summary formulas like "un bilan pour le moins contrasté" carry strong critical weight.', 'Une formule mesurée comme « bilan pour le moins contrasté » signale en fait un sérieux échec.'),
    ],
    [
      ['prétendument', b('supposedly / allegedly (skeptical)', 'selon des affirmations contestées')],
      ['à en croire', b('to hear [someone] tell it / allegedly', 'selon ce qu’affirme cette source précise')],
      ['sous couvert de', b('under the guise / pretext of', 'sous le prétexte officiel et trompeur de')],
      ['l’assiduité', b('attendance / diligence at work', 'présence et régularité mesurées au poste')],
      ['une carrière', b('stone / gravel quarry', 'site d’extraction de roche ou de gravier')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-17-l2-unstated-assumptions-presupposes', 'tef26-co-17-l2-presupposes-et-sous-entendus'],
    b('Unstated assumptions (présupposés) & loaded framing', 'Présupposés logiques et cadrage orienté'),
    b('Extract what a documentary implies as already true via verbs of change and tiny adverbs like enfin, désormais, and même.', 'Extraire les faits implicites contenus dans des verbes de changement ou de simples adverbes comme enfin, désormais et même.'),
    [
      b('Spot logical presuppositions hidden inside enfin, cesser de, continuer à, and désormais', 'Repérer les présupposés logiques cachés dans enfin, cesser de, continuer à et désormais'),
      b('Decode concession escalators (même les partisans les plus fervents admettent désormais que…)', 'Décoder les marqueurs d’évidence (même les partisans les plus fervents reconnaissent que…)'),
      b('Solve C1 inference questions asking "What can be deduced from this excerpt?"', 'Répondre avec exactitude aux questions C1 « Que peut-on déduire de cet extrait ? »'),
    ],
    12,
    [
      trap(
        b('The "Missing Explicit Word" trap on C1 deduction questions', 'Le piège « Ce n’est pas dit mot pour mot » en déduction C1'),
        b(
          'When TEF C1 asks *« Qu’est-ce que l’extrait permet de déduire ? »*, weak candidates complain *"The speaker never said that word!"*. Yet French grammar packs **unstated prior facts (présupposés)** inside tiny words:\n• *« La mairie commence **enfin** à consulter les habitants »* -> **Previously, residents were NOT consulted!**\n• *« **Même** les promoteurs du projet reconnaissent désormais des retards »* -> **Delays are undeniable if even loyal supporters admit them!**',
          'Quand le TEF C1 demande *« Qu’est-ce que l’extrait permet de déduire ? »*, beaucoup cherchent une phrase répétée mot pour mot. Or le français cache des **présupposés logiques** dans de petits mots :\n• *« La mairie commence **enfin** à associer les riverains »* -> **Auparavant, ils étaient tenus à l’écart !**\n• *« **Même** les partisans du projet admettent désormais les surcoûts »* -> **Les surcoûts sont devenus si évidents qu’on ne peut plus les nier !**',
        ),
      ),
      tip(
        b('Five presupposition triggers in C1 documentary listening', 'Cinq déclencheurs de présupposés en documentaire C1'),
        b(
          '• **enfin + verb** -> the action was missing or overdue before now\n• **cesser de / renoncer à** -> the behavior definitely happened previously\n• **ne… plus que** -> something used to be broader/more numerous, now shrunk to only one remnant\n• **même [supporters] admettent que** -> a problem is undeniable\n• **il est temps que + subjonctif** -> current inaction is criticized.',
          '• **enfin + verbe** -> la chose manquait ou tardait jusque-là\n• **cesser de / renoncer à** -> la pratique existait bel et bien auparavant\n• **ne… plus que** -> ce qui était large s’est fortement restreint\n• **même [les partisans] admettent** -> la limite critiquée est devenue indéniable\n• **il est temps que** -> critique implicite du retard ou de l’inaction actuelle.',
        ),
      ),
      hear(
        'Documentariste : Si la direction du patrimoine commence enfin, après dix ans de chantiers menés à huis clos, à consulter les artisans locaux sur la réhabilitation du vieux port, il reste permis de s’étonner qu’aucun compte rendu public n’accompagne encore ces réunions.',
        b('What two facts can logically be deduced from this documentary excerpt?', 'Quels deux faits peut-on logiquement déduire de cet extrait documentaire ?'),
        [
          b('Local artisans were previously excluded for a decade, and meeting minutes are still not published today', 'Les artisans ont été tenus à l’écart pendant dix ans et les réunions manquent encore de transparence publique'),
          b('Local artisans have led every harbor renovation decision for the past ten years', 'Les artisans locaux pilotent toutes les rénovations du port depuis dix ans'),
          b('Complete public transcripts of all renovation meetings are published online today', 'Des comptes rendus publics complets accompagnent désormais toutes les réunions'),
          b('The heritage office has stopped consulting local artisans completely', 'La direction du patrimoine a cessé de consulter les artisans locaux'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('"Commence enfin, après dix ans… à huis clos" presupposes prior 10-year exclusion; "aucun compte rendu public n’accompagne encore" notes lingering opacity.', '« Commence enfin après dix ans à huis clos » présuppose l’exclusion passée ; « aucun compte rendu encore » critique l’opacité persistante.'),
        },
      ),
      hear(
        'Chroniqueur : Même les partisans les plus fervents de la ligne ferroviaire à grande vitesse reconnaissent désormais à demi-mot que la facture réelle dépasse du double les estimations votées au départ, et que le réseau ne dessert plus que deux agglomérations majeures sur les cinq promises lors du lancement.',
        b('What does the phrase "Even the most fervent supporters now half-admit" imply?', 'Que sous-entend la formule « Même les partisans les plus fervents reconnaissent désormais » ?'),
        [
          b('The cost overruns and dropped town stops have become impossible to deny even for project backers', 'Les dérapages de coût et l’abandon de trois villes sont devenus trop flagrants pour être niés'),
          b('Only two towns were ever promised train service when the project launched', 'Seules deux agglomérations avaient été promises lors du lancement initial'),
          b('Fervent supporters remain convinced the line came in under original budget', 'Les défenseurs du projet estiment que le coût reste inférieur aux prévisions'),
          b('The train line expanded service from two towns up to five cities recently', 'La ligne a récemment élargi sa desserte de deux à cinq villes'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('"Même les partisans… reconnaissent désormais" + "ne dessert plus que deux… sur les cinq promises" proves severe scope cuts and double costs are now undeniable.', '« Même les partisans » rend l’échec incontestable, et « ne dessert plus que deux sur cinq » montre la réduction de l’offre promise.'),
        },
      ),
      sort(
        b('Sort each documentary statement into Explicitly Stated Fact or Logically Presupposed Fact.', 'Classez chaque information : Fait explicitement énoncé ou Fait logiquement présupposé.'),
        [b('Explicitly Stated Fact', 'Fait dit explicitement'), b('Logically Presupposed Fact', 'Fait présupposé implicitement')],
        [
          ['La ville a cessé de financer le festival l’an dernier', 0],
          ['La ville finançait bel et bien ce festival auparavant', 1],
          ['L’agence commence enfin à publier ses données de contrôle', 0],
          ['L’agence gardait auparavant ses contrôles secrets', 1],
          ['Le réseau ne dessert plus que deux gares sur cinq', 0],
          ['Cinq gares figuraient initialement au programme prévu', 1],
        ],
      ),
      gap(
        P.completeText,
        'Dire qu’un organisme « commence ___ à répondre » présuppose qu’il gardait le silence avant ; dire qu’il « ne traite ___ que les urgences » indique une ___ de son activité.',
        [['enfin'], ['plus'], ['réduction']],
        {
          choices: [
            ['enfin', 'jamais', 'encore'],
            ['plus', 'pas', 'point'],
            ['réduction', 'ouverture', 'promesse'],
          ],
          explain: b('enfin presupposes overdue prior omission; ne… plus que signals a shrinkage/reduction (réduction).', '« Enfin » présuppose le retard antérieur ; « ne… plus que » indique une réduction du champ d’action.'),
        },
      ),
      pairs(
        b('Match each documentary wording with the implicit deduction it logically implies.', 'Associez chaque tournure documentaire à la déduction logique qu’elle impose.'),
        [
          ['Il est temps que l’audit paraisse.', b('The audit is overdue and still unpublished.', 'L’audit accuse déjà un retard critiqué.')],
          ['La ligne ne dessert plus que deux villes.', b('It previously served or promised more cities.', 'Elle desservait ou promettait davantage de villes.')],
          ['Même ses défenseurs admettent l’erreur.', b('The flaw is indisputable across all sides.', 'L’erreur est désormais si patente qu’aucun camp ne la nie.')],
          ['Le ministère renonce enfin à cette taxe.', b('The tax was maintained until now despite debate.', 'La taxe était en vigueur jusque-là malgré les critiques.')],
          ['On continue d’ignorer les quartiers sud.', b('South neighborhoods have long been neglected.', 'Cette mise à l’écart des quartiers sud dure déjà.')],
        ],
      ),
      ord(
        P.order,
        'Même les partisans les plus convaincus reconnaissent désormais l’ampleur des retards.',
        {
          tr: b('Even the most convinced supporters now acknowledge the scale of delays.', 'Même les partisans les plus convaincus reconnaissent désormais l’ampleur des retards.'),
          extra: ['jamais'],
          explain: b('Escalating subject (Même les partisans…) + verb (reconnaissent désormais) + noun phrase.', 'Sujet concessif fort puis verbe au présent et complément d’objet.'),
        },
      ),
      say(
        'Dire que la mairie commence enfin à consulter prouve qu’elle ne le faisait pas auparavant.',
        b('Saying city hall is finally starting to consult proves it was not doing so previously.', 'Dire que la mairie commence enfin à consulter prouve qu’elle ne le faisait pas auparavant.'),
      ),
      mc(
        P.choose,
        [
          b('Inspectors previously lacked independent laboratory access and still face limits on unannounced visits', 'Les inspecteurs n’avaient pas d’accès autonome avant, et leurs visites inopinées restent encore entravées'),
          b('Independent inspectors have always conducted unannounced tests freely without restrictions', 'Les inspecteurs ont toujours mené librement des contrôles inopinés sans entrave'),
          b('Factories completely shut down after inspectors gained independent test access', 'Les usines ont fermé dès que les inspecteurs ont obtenu l’accès aux analyses'),
          b('Unannounced factory checks increased rapidly thanks to voluntary owner invites', 'Les visites inopinées se sont multipliées grâce aux invitations des usines'),
        ],
        {
          fr: 'Dans un podcast d’enquête : « Si les inspecteurs sanitaires obtiennent enfin un accès direct aux analyses de laboratoire, ils ne disposent toujours pas du droit d’entrer dans les usines sans préavis de quarante-huit heures. » Que peut-on déduire avec rigueur ?',
          explain: b('"Obtiennent enfin" presupposes prior lack of direct lab access; "ne disposent toujours pas du droit… sans préavis" confirms unannounced checks remain blocked.', '« Obtiennent enfin » révèle le blocage antérieur sur les analyses, et « toujours pas » confirme l’absence de visites inopinées.'),
        },
      ),
    ],
    [
      b('In C1 deduction items ("Que peut-on déduire ?"), look inside tiny trigger words like "enfin", "toujours pas", and "ne… plus que".', 'Sur les questions de déduction C1, examinez « enfin », « toujours pas » et « ne… plus que ».'),
      b('Phrases like "Même les partisans admettent à demi-mot" certify that a flaw is no longer disputed.', '« Même les partisans admettent à demi-mot » confirme qu’une défaillance est devenue indéniable.'),
      b('Trace both halves of "Si [new step]… il reste permis de s’étonner / toujours pas [unresolved gap]" carefully.', 'Dans « Si X avance enfin, il reste que Y demeure bloqué », retenez autant la limite persistante que le progrès.'),
      b('Beware options flipping "ne dessert plus que deux" (shrunk to 2) into "expanded to 5".', 'Méfiez-vous des inversions sur « ne… plus que deux sur cinq » (réduction, jamais extension).'),
    ],
    [
      ['un présupposé', b('unstated logical assumption embedded in phrasing', 'information implicite déjà posée comme acquise par la phrase')],
      ['à huis clos', b('behind closed doors / without public transparency', 'en réunion fermée sans accès public')],
      ['à demi-mot', b('half-openly / reluctantly admitting', 'de manière hésitante, sans l’avouer franchement')],
      ['un dérapage budgétaire', b('budget overrun / spiraling costs', 'dépassement incontrôlé des prévisions financières')],
      ['sans préavis', b('without prior notice (unannounced check)', 'sans avertissement préalable')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-17-l3-causality-counterintuitive-docs', 'tef26-co-17-l3-causalite-complexe-et-paradoxes'],
    b('Multi-factor cause-effect & counter-intuitive narratives', 'Causalité complexe, paradoxes et effets pervers'),
    b('Follow documentaries that overturn conventional wisdom ("Contrairement à une idée tenace…") and trace root causes vs unintended side effects.', 'Suivre les documentaires qui renversent les idées reçues et démêler causes profondes et effets pervers inattendus.'),
    [
      b('Track documentary structure overturning common assumptions (Contrairement à une idée tenace, Paradoxalement)', 'Repérer les documentaires qui réfutent une idée reçue (Contrairement à une idée tenace)'),
      b('Separate popular myth, actual root cause, and unintended perverse effect in investigative clips', 'Distinguer idée reçue, cause réelle et effet pervers dans les récits d’enquête'),
      b('Participate in a podcast editorial dialogue verifying clean multi-factor causality', 'Vérifier la justesse causale d’un script documentaire lors d’un échange éditorial'),
    ],
    13,
    [
      card(
        b('How C1 documentaries overturn easy narratives', 'Comment un documentaire C1 renverse une explication facile'),
        b(
          'Podcasts love busting a neat popular explanation to uncover a messier **root cause** or **perverse side effect (effet pervers)**:\n• **Myth busted**: *Contrairement à une idée tenace…*, *On accuse volontiers le manque de budget, alors que…*\n• **True root cause**: *L’échec résulte en réalité de l’enchevêtrement de [A] et [B]*\n• **Unintended consequence**: *Paradoxalement, la réforme a déplacé le coût vers…* (an **effet pervers**!).',
          'Les documentaires d’enquête déconstruisent souvent une explication trop simple pour révéler une **cause profonde** ou un **effet pervers** :\n• **Idée reçue réfutée** : *Contrairement à une idée tenace…*, *On impute volontiers l’échec au budget, alors que…*\n• **Vraie cause** : *La panne tient à l’enchevêtrement de [A] et [B]*\n• **Effet pervers** : *Paradoxalement, la réforme a transféré la charge sur…*.',
        ),
        {
          ex: [
            ['Contrairement à une idée tenace, le manque d’argent n’explique pas la mort des jeunes arbres urbains.', b('Eliminates funding as culprit before introducing species/soil mismatch.', 'Écarte le manque de budget pour désigner le mauvais choix d’essences et de sol.')],
            ['L’accès ouvert sans abonnement a paradoxalement déplacé les frais vers des droits de publication élevés.', b('Illustrates an unintended side effect ("effet pervers") on researchers.', 'Montre un effet pervers : les frais ont basculé des lecteurs vers les chercheurs.')],
          ],
        },
      ),
      hear(
        'Documentariste : Contrairement à une idée tenace, si près de la moitié des jeunes arbres plantés en centre-ville dépérissent en trois ans, ce n’est pas faute de crédits municipaux. Notre enquête montre que l’échec vient de l’achat systématique d’essences ornementales inadaptées aux canicules, enfouies à la hâte dans des fosses trop étroites et tassées par les chantiers.',
        b('According to the documentary, what actually kills nearly half of newly planted city trees?', 'D’après le documentaire, qu’est-ce qui tue près de la moitié des jeunes arbres en ville ?'),
        [
          b('Planting heat-sensitive ornamental species too hastily in cramped, compacted pits', 'Le choix d’essences inadaptées aux canicules plantées trop vite dans des fosses étroites et tassées'),
          b('Severe municipal budget cuts leaving cities unable to purchase saplings', 'Des coupes budgétaires municipales empêchant d’acheter assez de jeunes arbres'),
          b('Excessive watering and oversized deep soil pits along city avenues', 'Un arrosage excessif dans des fosses beaucoup trop vastes'),
          b('Three consecutive freezing winters killing native heat-tolerant species', 'Trois hivers glacials détruisant des essences locales résistantes'),
        ],
        {
          voice: 'f2',
          timer: 50,
          explain: b('"Contrairement à une idée tenace… ce n’est pas faute de crédits" discards budget shortage and names two real culprits: wrong non-heat-tolerant species + cramped compacted pits.', 'Le manque de crédits est écarté ; l’échec vient des essences inadaptées aux canicules et des fosses étroites tassées.'),
        },
      ),
      hear(
        'Historien économique : Pourquoi cette ville moyenne s’est-elle relevée plus vite de la crise sidérurgique que sa grande voisine ? Contrairement aux discours vantant les baisses d’impôts, les archives révèlent l’enchevêtrement de deux leviers discrets : le maintien d’un réseau solide de lycées techniques et l’octroi de prêts coopératifs patients aux PME locales.',
        b('What actually explains the mid-sized town’s faster industrial recovery according to the archives?', 'Qu’est-ce qui explique le rebond plus rapide de la ville moyenne d’après les archives ?'),
        [
          b('Combining strong technical high schools with patient cooperative loans to local SMEs', 'La combinaison de lycées techniques solides et de prêts coopératifs patients aux PME locales'),
          b('Aggressive local tax cuts that lured large foreign steel mills back', 'Des baisses d’impôts massives ayant attiré de grandes aciéries étrangères'),
          b('Closing vocational schools to redirect funds toward tax reductions', 'La fermeture des lycées techniques au profit d’allègements fiscaux'),
          b('Leaving local small businesses without bank credit during the transition', 'L’arrêt de tout prêt coopératif aux PME pendant la crise'),
        ],
        {
          voice: 'm',
          timer: 50,
          explain: b('"Contrairement aux discours vantant les baisses d’impôts" dismisses tax cuts; "l’enchevêtrement de deux leviers" identifies technical schools + patient cooperative credit.', 'Les baisses d’impôts sont écartées ; le rebond s’appuie sur lycées techniques et prêts coopératifs aux PME.'),
        },
      ),
      dlg(
        b('Podcast editorial review: root cause vs unintended side effect', 'Conférence éditoriale : cause profonde contre effet pervers'),
        b('Documentary producer and urban historian check that their script gets cause and side effect right.', 'Documentariste et historien vérifient que leur scénario ne confond pas cause et effet pervers.'),
        [['Documentariste', 'f'], ['Historien urbain', 'm2']],
        [
          [0, 'Dans notre troisième épisode, l’auditeur doit bien voir que la gratuité complète des revues scientifiques en ligne a aussi engendré un effet pervers inattendu.', 'In our third episode, listeners must see clearly that making online science journals completely free to read also created an unexpected perverse effect.'],
          [1, {
            options: [
              'Oui, en supprimant les abonnements des bibliothèques, certaines revues ont facturé des frais de soumission très lourds aux chercheurs des pays moins financés.',
              'Absolument, cela prouve qu’il fallait maintenir toutes les recherches scientifiques secrètes sur papier.',
              'Oui, les bibliothèques universitaires paient désormais deux fois plus d’abonnements qu’avant.',
            ],
            explain: b('Shifting from reader subscriptions to steep author publication fees creates an unintended equity barrier for underfunded researchers.', 'Supprimer les abonnements a souvent déplacé le coût vers des frais de publication pénalisant les chercheurs moins dotés.'),
          }],
          [0, 'Parfait, donc je précise bien que le problème ne vient pas du partage libre en soi, mais du modèle économique de facturation aux auteurs.', 'Perfect, so I will make clear the issue is not open sharing itself, but the author-pays fee model.'],
          [1, {
            options: [
              'C’est essentiel : ainsi on évite de condamner la science ouverte tout en exposant la dérive commerciale.',
              'Non, il vaut mieux laisser croire que le partage libre a réduit la lecture des articles.',
              'Oui, et attribuons toute la faute aux bibliothécaires universitaires.',
            ],
            explain: b('Separating the open-science ideal from the commercial author-fee distortion preserves analytical precision.', 'Distinguer l’idéal de la science ouverte et la dérive des frais payés par les auteurs assure la nuance C1.'),
          }],
        ],
        false,
      ),
      hear(
        'Journaliste : En imposant des délais très courts pour obtenir un certificat de conformité énergétique sans former d’auditeurs supplémentaires, la réforme a provoqué un double effet pervers : explosion des tarifs facturés aux particuliers et multiplication de diagnostics bâclés réalisés en vingt minutes à distance sans visite sérieuse du logement.',
        b('What unintended side effects did the short energy-certificate deadline create?', 'Quels effets pervers la réforme des diagnostics énergétiques a-t-elle provoqués ?'),
        [
          b('Soaring fees for households and rushed, superficial remote inspections', 'Une flambée des prix pour les particuliers et des diagnostics bâclés sans visite sérieuse'),
          b('Lower inspection fees and thorough multi-hour home visits across the country', 'Une baisse des tarifs et des visites approfondies de plusieurs heures'),
          b('A massive surplus of newly trained energy auditors sitting idle', 'Un excédent massif de nouveaux auditeurs formés sans aucun client'),
          b('Complete cancellation of energy certificates for all residential sales', 'La suppression définitive des certificats énergétiques lors des ventes'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('"Double effet pervers" clearly introduces soaring household prices + rushed 20-minute remote assessments due to an auditor shortage.', 'Le double effet pervers réside dans la hausse des prix et le bâclage des visites par manque d’auditeurs formés.'),
        },
      ),
      dict(
        'Paradoxalement, cette réforme hâtive a provoqué un double effet pervers.',
        {
          voice: 'f2',
          hint: b('Watch double l in Paradoxalement? Single l! And circumflex on hâtive.', 'Un seul l à Paradoxalement et accent circonflexe sur hâtive.'),
        },
      ),
      gap(
        P.completeText,
        'Contrairement à une idée ___ , cet échec vient d’un ___ de facteurs techniques et d’un ___ pervers lié au manque de personnel qualifié.',
        [['tenace'], ['enchevêtrement'], ['effet']],
        {
          choices: [
            ['tenace', 'hâtive', 'bâclée'],
            ['enchevêtrement', 'chauffage', 'verdict'],
            ['effet', 'devis', 'biais'],
          ],
          explain: b('Persistent myth (idée tenace), tangled interaction (enchevêtrement), perverse effect (effet pervers).', 'Idée tenace, enchevêtrement de facteurs et effet pervers.'),
        },
      ),
      sort(
        b('Sort each element from the documentaries into Popular Myth, Actual Root Cause, or Perverse Effect.', 'Classez chaque élément : Idée reçue, Cause réelle ou Effet pervers.'),
        [b('Popular Myth', 'Idée reçue réfutée'), b('Actual Root Cause', 'Cause réelle de fond'), b('Perverse Effect', 'Effet pervers inattendu')],
        [
          ['Le manque de budget tue les jeunes arbres urbains', 0],
          ['Des fosses étroites et des essences fragiles aux canicules', 1],
          ['Flambée des prix et diagnostics énergétiques bâclés', 2],
          ['Les baisses d’impôts seules ont relancé la ville moyenne', 0],
          ['Lycées techniques et prêts patients aux PME locales', 1],
          ['Frais élevés transférés aux auteurs moins financés', 2],
        ],
      ),
      ord(
        P.order,
        'Contrairement à une idée tenace, le manque de crédits n’explique pas cet échec.',
        {
          tr: b('Contrary to a persistent myth, lack of funds does not explain this failure.', 'Contrairement à une idée tenace, le manque de crédits n’explique pas cet échec.'),
          extra: ['toujours'],
          explain: b('Myth-busting opener (Contrairement à une idée tenace,) + negated false cause.', 'Réfutation d’une idée reçue puis négation de la fausse cause budgétaire.'),
        },
      ),
      say(
        'Paradoxalement, la mesure a déplacé le coût vers les usagers les plus fragiles.',
        b('Paradoxically, the measure shifted the cost onto the most vulnerable users.', 'Paradoxalement, la mesure a déplacé le coût vers les usagers les plus fragiles.'),
      ),
      conj(
        'déduire',
        b('Present tense (inferring root causes or unstated conclusions)', 'Présent (tirer une conclusion logique d’indices entendus)'),
        [
          ['je', 'déduis'],
          ['tu', 'déduis'],
          ['il / elle', 'déduit'],
          ['nous', 'déduisons'],
          ['vous', 'déduisez'],
          ['ils / elles', 'déduisent'],
        ],
        {
          given: [0, 3],
          explain: b('Verbs in -uire take -s, -s, -t in singular and add -s- in plural (nous déduisons, ils déduisent).', 'Verbe en -uire : je déduis, il déduit, puis s au pluriel (nous déduisons).'),
        },
      ),
    ],
    [
      b('Listen for "Contrairement à une idée tenace" as the documentary signal overturning the obvious first explanation.', 'Guettez « Contrairement à une idée tenace » : le documentaire va démonter la cause évidente mais fausse.'),
      b('Distinguish a reform’s noble goal from its "effet pervers" (unintended price spike, rushed work, or displaced cost).', 'Séparez l’intention louable d’une réforme de son « effet pervers » sur le terrain.'),
      b('Notice compound explanations ("l’enchevêtrement de deux leviers") so you never pick single-factor options.', 'Quand un chercheur évoque « l’enchevêtrement de deux leviers », écartez les choix à cause unique.'),
      b('Beware answers confusing budget cuts with execution errors (wrong tree species, untrained auditors).', 'Ne confondez jamais manque de financement et mauvaise exécution technique ou organisationnelle.'),
    ],
    [
      ['une idée tenace', b('a stubborn / widespread myth', 'croyance répandue mais fausse qui résiste')],
      ['un effet pervers', b('unintended backfiring consequence', 'conséquence néfaste contraire au but recherché')],
      ['un enchevêtrement', b('tangled interplay of multiple factors', 'mélange complexe de causes entremêlées')],
      ['bâclé', b('rushed / sloppily done', 'fait à la hâte sans soin ni sérieux')],
      ['dépérir', b('to wither / decline steadily', 's’affaiblir progressivement jusqu’à mourir')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-17-l4-tone-shifts-nclc9-clinic', 'tef26-co-17-l4-glissements-de-ton-et-nclc-9'],
    b('Tone shifts, juxtaposition & NCLC 9-10 inference clinic', 'Glissements de ton, contrastes et précision NCLC 9-10'),
    b('Catch quiet structural pivots when an upbeat human vignette gives way to sober field evidence.', 'Repérer le basculement discret entre une ouverture chaleureuse en façade et l’enquête factuelle qui la contredit.'),
    [
      b('Detect documentary juxtaposition: warm promotional opening followed by "À y regarder de plus près…"', 'Repérer la juxtaposition documentaire entre vitrine enthousiaste et « À y regarder de plus près »'),
      b('Decode C1 contrast markers (en apparence, dans les faits, enthousiasme de façade, faute de suivi)', 'Décoder le lexique C1 de l’écart entre promesse et réalité (de façade, en décalage avec)'),
      b('Avoid exaggerating measured journalistic critiques into sensational claims', 'Éviter de transformer une critique documentaire nuancée en accusation caricaturale'),
    ],
    13,
    [
      trap(
        b('The "Upbeat Opening Vignette" trap in NCLC 9-10 documentaries', 'Le piège de l’ouverture enthousiaste en documentaire NCLC 9-10'),
        b(
          'Podcasts love opening with vivid color: *« Sous les applaudissements et les rubans tricolores, le maire inaugurait ce tiers-lieu numérique… »*. Then comes **« Cinq ans plus tard, à y regarder de plus près… »**. Candidates swayed by the festive opening miss the **cold empirical pivot** (*salle désertée, enthousiasme de façade*). Conversely, never exaggerate a measured field report (*insuffisant, en décalage*) into *"total fraud"* if the reporter carefully qualifies!',
          'Un portrait audio débute souvent par une scène joyeuse : *« Sous les applaudissements, le maire inaugurait ce tiers-lieu… »*, suivie de **« Cinq ans plus tard, à y regarder de plus près… »**. Ne vous laissez pas piéger par la scène festive ! À l’inverse, n’exagérez pas une critique mesurée (*en décalage avec les promesses*) en accusation caricaturale.',
        ),
      ),
      flash(
        b('C1 contrast & illusion-vs-reality markers', 'Marqueurs C1 : apparence contre réalité'),
        [
          ['en apparence', b('on the surface / seemingly', 'au premier regard, extérieurement')],
          ['à y regarder de plus près', b('upon closer inspection / examining closely', 'en vérifiant attentivement les faits')],
          ['dans les faits', b('in actual practice / on the ground', 'concrètement, dans la réalité vérifiée')],
          ['un enthousiasme de façade', b('performative / surface enthusiasm', 'adhésion affichée publiquement sans suite réelle')],
          ['en décalage avec', b('out of step with / mismatched against', 'en net écart par rapport à')],
          ['faute de suivi', b('for lack of ongoing follow-up / maintenance', 'par abandon d’accompagnement dans la durée')],
        ],
      ),
      hear(
        'Documentariste : Inauguré pour retenir de jeunes ingénieurs en télétravail, le centre rural affichait en apparence un succès fulgurant. À y regarder de plus près trois ans après, la salle reste vide en semaine et accueille surtout des vacanciers le week-end, faute de bus réguliers ou d’école voisine.',
        b('What reality did the journalist uncover three years after the smart-village launch?', 'Quelle réalité la journaliste a-t-elle constatée trois ans après le lancement du village connecté ?'),
        [
          b('It stays empty on weekdays and mainly serves weekend visitors because local bus and school services are missing', 'La salle est vide en semaine et sert surtout aux vacanciers du week-end faute de bus et d’école à proximité'),
          b('Hundreds of young remote engineers settled permanently and filled the center every weekday', 'De jeunes ingénieurs s’y sont installés durablement et remplissent l’espace toute la semaine'),
          b('High-speed broadband failed technically to function on weekends', 'Le réseau très haut débit tombe systématiquement en panne le week-end'),
          b('City commuters replaced weekend tourists by taking newly launched rural buses', 'De nouvelles lignes de bus régulières ont attiré les télétravailleurs en semaine'),
        ],
        {
          voice: 'f',
          timer: 50,
          explain: b('"En apparence un succès fulgurant" pivots at "À y regarder de plus près": empty weekdays, weekend tourists only, caused by missing regular buses and nearby schools.', '« En apparence » bascule sur « À y regarder de plus près » : lieu déserté en semaine faute de services quotidiens (bus, école).'),
        },
      ),
      hear(
        'Reporter : Les bacs de collecte en boutique promettent de recycler nos vieux manteaux grâce à un bon d’achat incitatif. Or les données douanières montrent un net décalage avec ces affiches : moins d’un pour cent redevient des vêtements neufs, tandis que le bon pousse surtout à racheter du neuf.',
        b('What paradox does the reporter reveal about in-store clothing recycling bins?', 'Quel paradoxe l’enquête met-elle en lumière au sujet des bacs de collecte textile en magasin ?'),
        [
          b('Almost none of the collected clothes become new garments, while the reward voucher boosts fresh buying', 'Moins d’un pour cent redevient des vêtements neufs tandis que le bon d’achat stimule surtout de nouveaux achats'),
          b('Nearly ninety-nine percent of dropped garments are locally woven into new winter coats', 'La quasi-totalité des textiles déposés redevient localement de nouveaux manteaux'),
          b('Vouchers discourage customers from purchasing new clothing inside the stores', 'Les bons d’achat découragent les clients d’acheter de nouveaux articles neufs'),
          b('Customs data confirmed the green posters accurately reflect recycling rates', 'Les données douanières confirment pleinement les taux affichés en vitrine'),
        ],
        {
          voice: 'm2',
          timer: 50,
          explain: b('"En net décalage avec ces affiches vertes" pairs two concrete facts: under 1% fiber-to-garment recycling + discount vouchers fueling fresh consumption.', 'Écart majeur entre affichage vert et réalité : moins de un pour cent recyclé en habits et incitation à racheter du neuf.'),
        },
      ),
      dlg(
        b('Newsroom edit check: precision without exaggeration', 'Relecture en rédaction : précision sans exagération'),
        b('Chief editor and field reporter tune the closing line so it stays accurate at NCLC 9-10.', 'La rédactrice en chef et le reporter ajustent la conclusion pour garder une rigueur journalistique C1.'),
        [['Rédactrice en chef', 'f2'], ['Reporter', 'm']],
        [
          [0, 'Pour la conclusion sur les bacs de collecte, évitons d’écrire que le programme est « une escroquerie délibérée » : nos preuves ne démontrent pas d’intention frauduleuse.', 'For the closing on take-back bins, let us avoid calling the program "deliberate fraud": our evidence does not prove fraudulent intent.'],
          [1, {
            options: [
              'Bien vu : restons rigoureux en soulignant l’écart documenté entre promesse circulaire et taux réel de réemploi textile.',
              'D’accord, supprimons donc aussi le chiffre de moins d’un pour cent pour faire plaisir à la marque.',
              'Alors concluons que les clients recyclent désormais cent pour cent de leurs manteaux.',
            ],
            explain: b('C1 journalistic credibility states verifiable gaps accurately without unsupported legal accusations or hiding hard data.', 'La rigueur C1 dénonce l’écart mesuré entre promesse et faits sans inventer d’accusation non prouvée ni gommer les chiffres.'),
          }],
          [0, 'Parfait ! C’est justement cette retenue factuelle qui rend notre enquête irréfutable.', 'Perfect! That factual restraint is precisely what makes our investigation irrefutable.'],
        ],
        false,
      ),
      sort(
        b('Sort each phrase into Surface Appearance / PR Framing or Verified Field Reality.', 'Classez chaque segment : Apparence / vitrine de façade ou Réalité vérifiée sur le terrain.'),
        [b('Surface Appearance / PR Framing', 'Vitrine ou apparence de façade'), b('Verified Field Reality', 'Réalité vérifiée sur le terrain')],
        [
          ['Un enthousiasme de façade lors de l’inauguration', 0],
          ['Une salle déserte du lundi au vendredi', 1],
          ['Des affiches promettant une boucle textile infinie', 0],
          ['Moins d’un pour cent transformé en nouveaux habits', 1],
          ['Un succès fulgurant en apparence sur les brochures', 0],
          ['Faute de transports réguliers ni d’école ouverte', 1],
        ],
      ),
      gap(
        P.completeText,
        'En ___ , le dispositif affichait un bel élan ; mais à y ___ de plus près, les résultats demeuraient dans les ___ en net ___ avec les promesses initiales.',
        [['apparence'], ['regarder'], ['faits'], ['décalage']],
        {
          choices: [
            ['apparence', 'avance', 'urgence'],
            ['regarder', 'croire', 'compter'],
            ['faits', 'mots', 'bacs'],
            ['décalage', 'accord', 'renfort'],
          ],
          explain: b('En apparence + à y regarder de plus près + dans les faits + en net décalage avec.', 'Quatre marqueurs clés du contraste entre vitrine et réalité vérifiée.'),
        },
      ),
      ord(
        P.order,
        'À y regarder de plus près, ces résultats restent en net décalage.',
        {
          tr: b('Upon closer inspection, these results remain sharply out of step.', 'À y regarder de plus près, ces résultats restent en net décalage.'),
          extra: ['jamais'],
          explain: b('Analytical transition (À y regarder de plus près,) + verdict (restent en net décalage).', 'Transition analytique puis constat sobre de l’écart.'),
        },
      ),
      dict(
        'Dans les faits, cet enthousiasme de façade masque un manque de suivi.',
        {
          voice: 'm',
          hint: b('Watch cedilla ç in façade and spelling of enthousiasme (th).', 'Cédille à façade et orthographe de enthousiasme.'),
        },
      ),
      mc(
        P.choose,
        [
          b('It exposes a measurable mismatch between promotional slogans and verifiable results without caricaturing', 'Elle expose un décalage mesurable entre slogans promotionnels et résultats vérifiables sans caricaturer'),
          b('It uncritically celebrates the promotional launch event as total success', 'Elle célèbre sans recul l’inauguration officielle comme une réussite totale'),
          b('It claims zero field investigation took place after the ribbon cutting', 'Elle affirme qu’aucune vérification de terrain n’a suivi l’inauguration'),
          b('It blames weekend tourists for shutting down the local elementary school', 'Elle accuse les touristes du week-end d’avoir fermé l’école du village'),
        ],
        {
          fr: 'Quelle démarche caractérise le mieux le ton d’un documentaire audio C1 (NCLC 9-10) lorsque l’auteur oppose une scène d’inauguration enthousiaste à des données de terrain sobres ?',
          explain: b('C1 investigative audio gains authority by juxtaposing glossy opening claims against hard verifiable field metrics.', 'La force du documentaire C1 tient à la confrontation mesurée entre vitrine inaugurale et données vérifiées.'),
        },
      ),
    ],
    [
      b('Do not anchor your stance on a podcast’s colorful opening scene; wait for "À y regarder de plus près" or "Dans les faits".', 'Ne jugez pas un podcast sur sa scène inaugurale colorée ; attendez « À y regarder de plus près » ou « Dans les faits ».'),
      b('Catch structural omissions ("faute de bus réguliers", "faute de suivi") explaining why shiny launches stall later.', 'Repérez les manques de suivi et de services publics (« faute de bus ») qui expliquent l’échec après l’annonce.'),
      b('Recognize how corporate vouchers or incentives can trigger consumption while wearing a green label.', 'Repérez les mécanismes commerciaux cachés sous une étiquette verte (bons d’achat incitant à racheter du neuf).'),
      b('At NCLC 9-10, prefer measured exact options ("measurable mismatch") over sensational unsupported extremes.', 'Au niveau NCLC 9 à 10, préférez l’option nuancée et factuelle à une accusation sensationnaliste non prouvée.'),
    ],
    [
      ['à y regarder de plus près', b('upon closer inspection', 'en examinant attentivement les faits réels')],
      ['un enthousiasme de façade', b('surface / performative enthusiasm', 'adhésion purement affichée sans effets durables')],
      ['en décalage avec', b('out of step / mismatched with', 'en contraste marqué par rapport à')],
      ['un tiers-lieu', b('shared community / coworking hub', 'espace hybride de travail partagé et de lien social')],
      ['faute de suivi', b('due to lack of follow-through', 'par absence d’accompagnement dans le temps')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-17-l5-graded-tef-c1-documentary', 'tef26-co-17-l5-devoir-note-tef-documentaires-c1'],
    b('Graded TEF Assignment: C1 Documentary Audio (NCLC 9-10)', 'Devoir noté type TEF : documentaires C1 (NCLC 9-10)'),
    b('Pass a 6-clip single-play C1 documentary assignment testing implicit critique, presuppositions, counterfactual causality, and investigative tone.', 'Réussir un devoir noté C1 à écoute unique sur critique implicite, présupposés, causalité complexe et enquête documentaire.'),
    [
      b('Solve 6 single-play timed C1 documentary items (45s to 50s) across four voices', 'Réussir 6 écoutes chronométrées C1 (45 s à 50 s) de documentaires et podcasts'),
      b('Uncover unstated presuppositions, baseline flaws, perverse effects, and implicit editorial irony', 'Décoder présupposés, biais de calcul, effets pervers et critique implicite'),
      b('Pass the capstone C1 documentary cloze, verb stem-change conjugation (révéler), and final dictation', 'Réussir synthèse, conjugaison à alternance (révéler) et dictée finale C1'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: C1 Documentary & Implicit Critique', 'Devoir noté type TEF C1 : documentaires et sous-entendus'),
        b(
          '**2026 TEF C1 (NCLC 9-10) Rules**: Each documentary excerpt plays **once** under a **45s to 50s timer** with **zero penalty**. Track **editorial distance** (*prétendument, censé*), unpack **presuppositions** (*enfin, ne… plus que*), isolate **unintended effects**, and pick **nuanced factual inferences**!',
          '**Règles du devoir TEF C1 (NCLC 9-10)** : chaque documentaire passe **une seule fois** sous **chrono de 45 s à 50 s** avec **zéro point négatif**. Captez la **distance éditoriale** (*prétendument, censé*), dégagez les **présupposés** (*enfin, ne… plus que*), repérez les **effets pervers** et privilégiez la **précision factuelle** !',
        ),
      ),
      hear(
        'Chroniqueuse culturelle : Sous couvert de démocratiser la peinture classique, cette exposition dite immersive projette pendant quarante minutes des reproductions géantes accompagnées d’une musique tonitruante, tandis que les cartels explicatifs disparaissent presque. Force est de constater qu’à trente euros l’entrée, la mise en scène numérique prime ici nettement sur le travail de médiation scientifique.',
        b('What implicit critique does the cultural columnist level at the immersive exhibition?', 'Quelle critique implicite la chroniqueuse adresse-t-elle à cette exposition immersive ?'),
        [
          b('Loud spectacle and steep ticket prices replace real educational context and curatorial depth', 'Le spectacle sonore et le tarif élevé prennent le pas sur l’explication scientifique et la médiation'),
          b('Digital projections ruined the fragile original oil canvases displayed in the gallery', 'Les projections ont abîmé les toiles originales fragiles accrochées dans la salle'),
          b('Explanatory wall plaques overshadowed the music and prevented families from entering', 'Trop de cartels explicatifs ont nui au plaisir musical des visiteurs'),
          b('Free thirty-euro vouchers made classic painting deeply accessible to everyone', 'La gratuité totale a parfaitement démocratisé la médiation scientifique'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('"Sous couvert de démocratiser", "dite immersive", missing wall labels ("cartels explicatifs disparaissent"), and "à trente euros l’entrée" show spectacle displacing curatorial substance.', '« Sous couvert de », « dite immersive » et disparition des cartels montrent que le divertissement chasse la médiation culturelle.'),
        },
      ),
      hear(
        'Enquêteur : À en croire les bilans annuels de certaines compagnies aériennes, leurs projets forestiers outre-mer compensaient intégralement les émissions d’un vol long-courrier. Or les audits satellites montrent qu’une large part des parcelles prétendument sauvées de la coupe n’était en fait menacée d’aucun déboisement immédiat, gonflant artificiellement le volume réel de carbone épargné.',
        b('Why did satellite audits undermine the airlines’ carbon-offset forest claims?', 'Pourquoi les audits satellites remettent-ils en cause les compensations forestières des compagnies ?'),
        [
          b('Many supposedly rescued forest plots faced no real immediate logging threat, inflating claimed carbon savings', 'Une grande part des parcelles prétendument sauvées n’était menacée d’aucune coupe immédiate, gonflant les chiffres'),
          b('Airlines undercounted how many trees were saved on actively logged plantations', 'Les compagnies ont sous-estimé le volume de carbone réellement économisé'),
          b('Satellite audits confirmed every single offset parcel stopped imminent illegal logging', 'Les satellites ont confirmé l’arrêt imminent de coupes sur toutes les parcelles'),
          b('Long-haul flights produced zero carbon emissions once satellite audits began', 'Les vols long-courriers n’émettaient déjà plus aucun carbone'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('"À en croire les bilans", "prétendument sauvées", and "n’était en fait menacée d’aucun déboisement immédiat" uncover inflated baseline accounting.', '« À en croire », « prétendument sauvées » et l’absence de menace réelle dénoncent un gonflement comptable des gains.'),
        },
      ),
      hear(
        'Documentariste : Si la régie maritime commence enfin cette année à restaurer les horaires cadencés du matin sur la liaison insulaire, la ligne ne transporte plus que le tiers de ses passagers réguliers d’il y a six ans : quatre années d’annulations imprévisibles avaient déjà poussé les actifs à acheter une seconde voiture et à emprunter le pont à péage.',
        b('What can accurately be deduced from this coastal documentary excerpt?', 'Que peut-on déduire avec exactitude de cet extrait sur la liaison maritime ?'),
        [
          b('The ferry suffered years of unreliable cuts that drove commuters to buy cars, leaving ridership at a third of former levels', 'Des années d’annulations ont poussé les actifs vers la voiture, réduisant la fréquentation actuelle au tiers de celle d’il y a six ans'),
          b('Restoring morning schedules immediately brought ridership back above former six-year highs', 'Le retour des horaires cadencés a aussitôt dépassé le record de fréquentation d’il y a six ans'),
          b('Island commuters only started using cars after regular morning ferry schedules resumed', 'Les actifs n’ont acheté une voiture qu’après la reprise des horaires fiables'),
          b('The toll bridge closed four years ago, forcing commuters onto the ferry', 'Le pont à péage a fermé il y a quatre ans, renvoyant tous les usagers sur le bateau'),
        ],
        {
          voice: 'f2',
          timer: 50,
          explain: b('"Commence enfin" presupposes prior service neglect; "ne transporte plus que le tiers… d’il y a six ans" + 4 years of unpredictable cancellations explain permanent modal shift to cars.', '« Commence enfin » et « ne transporte plus que le tiers » retracent une perte durable de confiance après quatre ans d’annulations.'),
        },
      ),
      hear(
        'Spécialiste universitaire : Indexer le financement des facultés sur le nombre brut d’articles publiés chaque année visait à stimuler la productivité scientifique. Paradoxalement, cette règle comptable a engendré le saucissonnage des résultats en de multiples petits papiers redondants, tout en décourageant les recherches de terrain de longue haleine qui ne produisent aucun chiffre avant cinq ans.',
        b('What perverse effects resulted from tying university funding strictly to raw annual article counts?', 'Quels effets pervers l’indexation stricte des budgets sur le nombre annuel d’articles a-t-elle produits ?'),
        [
          b('Splitting studies into redundant short papers while discouraging slow, long-term field research', 'Le découpage d’études en petits articles redondants et le recul des recherches longues de terrain'),
          b('Doubling multi-year field experiments that take five years before publishing', 'Le doublement des enquêtes de terrain longues prenant cinq ans avant publication'),
          b('Cutting the total count of short papers in favor of fewer comprehensive books', 'La baisse du nombre d’articles courts au profit de rares synthèses approfondies'),
          b('Increasing funding automatically for researchers who publish once every five years', 'Une hausse automatique de crédits pour ceux qui ne publient qu’au bout de cinq ans'),
        ],
        {
          voice: 'm2',
          timer: 50,
          explain: b('"Paradoxalement" highlights two perverse side effects: slicing findings into redundant short papers ("saucissonnage") and starving 5-year longitudinal research.', 'Deux effets pervers : fractionnement redondant des publications (« saucissonnage ») et abandon des enquêtes longues.'),
        },
      ),
      hear(
        'Reporter : Sous les banderoles proclamant un festival écoresponsable exemplaire, les coulisses offraient à y regarder de plus près un tableau plus ambigu : certes, les gobelets en consigne fonctionnaient bien côté public, mais l’ensemble des décors éphémères en bois contreplaqué et moquette collée finissait dès le lundi matin en benne d’enfouissement faute de réemploi prévu.',
        b('How does the reporter characterize the festival’s environmental record?', 'Comment la reporter caractérise-t-elle le bilan environnemental du festival ?'),
        [
          b('Mixed and ambiguous: public reusable cups worked, yet temporary staging went straight to landfill Monday morning', 'Ambigu : les gobelets consignés ont fonctionné, mais tous les décors éphémères partaient en benne faute de réemploi'),
          b('A total environmental fraud where even reusable public cups were tossed into landfill', 'Une fraude intégrale où même les gobelets consignés finissaient à la décharge'),
          b('An exemplary success because all plywood sets were reused across future festivals', 'Une réussite exemplaire grâce au réemploi intégral des décors en bois et moquette'),
          b('Ambiguous solely because the festival refused to print eco-friendly banners', 'Ambigu uniquement parce que le festival manquait de banderoles écologiques'),
        ],
        {
          voice: 'f',
          timer: 50,
          explain: b('"Un tableau plus ambigu" balances real cup reuse ("certes, les gobelets… fonctionnaient") against hidden backstage staging waste going straight to landfill.', 'Bilan nuancé : réussite visible sur les gobelets mais angle mort majeur sur la destruction des décors en coulisses.'),
        },
      ),
      hear(
        'Documentariste : Force est de s’interroger quand de lourdes subventions attirent un entrepôt géant censé créer des centaines d’emplois nets. À l’échelle du bassin, nos relevés prouvent que ces postes peu qualifiés se sont surtout substitués à des commerces locaux, tout en laissant à la commune l’entretien routier des poids lourds.',
        b('Capstone check: what critical conclusion does this investigative podcast reach?', 'Synthèse : à quelle conclusion critique parvient ce podcast d’enquête ?'),
        [
          b('Subsidized warehouse jobs largely displaced existing local retail jobs while shifting heavy truck road-maintenance bills onto the town', 'Les emplois subventionnés ont surtout déplacé des emplois commerciaux locaux tout en laissant l’entretien routier à la charge de la commune'),
          b('Public subsidies created hundreds of net high-skilled jobs while cutting municipal road costs', 'Les subventions ont créé des centaines d’emplois nets sans aucun coût routier communal'),
          b('Local small shops expanded rapidly alongside heavy truck traffic after the warehouse opened', 'Le commerce local a fortement prospéré grâce au passage accru des poids lourds'),
          b('The town refused all public subsidies and banned heavy logistics warehouses', 'La commune a refusé toute subvention et interdit l’implantation de l’entrepôt'),
        ],
        {
          voice: 'm2',
          timer: 50,
          explain: b('"Force est de s’interroger" + "censé créer des centaines d’emplois nets" exposes job displacement (not net growth) plus uncompensated road upkeep costs borne by the town.', '« Force est de s’interroger » et « censé créer » dénoncent substitution d’emplois et transfert des coûts routiers vers la commune.'),
        },
      ),
      gap(
        P.completeText,
        'En écoute NCLC neuf à dix, repérez le doute derrière « à en ___ » et « ___ », extrayez le passé caché dans « commence ___ à », puis distinguez vitrine et réalité à « y ___ de plus près ».',
        [['croire'], ['prétendument'], ['enfin'], ['regarder']],
        {
          choices: [
            ['croire', 'perdre', 'taire'],
            ['prétendument', 'heureusement', 'sûrement'],
            ['enfin', 'guère', 'jamais'],
            ['regarder', 'mentir', 'fuir'],
          ],
          explain: b('Skeptical attribution (à en croire), scare-quote adverb (prétendument), presupposition cue (commence enfin), empirical pivot (y regarder de plus près).', 'Quatre réflexes C1/NCLC 9-10 : à en croire, prétendument, commence enfin à, à y regarder de plus près.'),
        },
      ),
      ord(
        P.order,
        'À y regarder de plus près, cette promesse masque un effet pervers.',
        {
          tr: b('Upon closer inspection, this promise hides an unintended perverse effect.', 'À y regarder de plus près, cette promesse masque un effet pervers.'),
          extra: ['toujours'],
          explain: b('Empirical contrast cue (À y regarder de plus près,) + main clause (cette promesse masque…).', 'Charnière empirique puis dévoilement de l’effet pervers.'),
        },
      ),
      conj(
        'révéler',
        b('Present tense (watch accent change é -> è before silent ending!)', 'Présent (attention à l’alternance é -> è devant terminaison muette !)'),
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
          explain: b('Keep acute é when sounding -ons/-ez (nous révélons, vous révélez); switch second é to grave è before silent e/es/ent (il révèle, ils révèlent).', 'Accent grave è devant syllabe muette (il révèle, ils révèlent), accent aigu é à nous révélons et vous révélez.'),
        },
      ),
      dict(
        'Les audits révèlent un décalage flagrant entre les annonces et les faits.',
        {
          voice: 'f2',
          hint: b('Watch stem-change è in révèlent and acute accent on décalage.', 'Attention à révèlent (è puis -ent) et à décalage.'),
        },
      ),
    ],
    [
      b('To score NCLC 9-10 on TEF Listening, read beneath neutral narrator voices using lexical distance ("prétendument", "censé", "à en croire").', 'Pour atteindre NCLC 9-10, décodez la critique discrète portée par le lexique (« prétendument », « censé », « à en croire »).'),
      b('Extract logical history from presupposition cues ("commence enfin", "ne transporte plus que le tiers").', 'Reconstituez l’historique implicite grâce aux marqueurs de changement (« commence enfin », « ne… plus que »).'),
      b('Contrast visible green/public gestures (reusable cups, glossy showcases) against backstage data (landfill sets, job displacement).', 'Confrontez toujours geste vitrine et bilan complet en coulisses ou sur l’ensemble du bassin.'),
      b('Pick accurate, measured inference options rather than caricatures on every 2026 TEF CO tunnel item.', 'Sur tout le tunnel TEF CO 2026, privilégiez la nuance exacte et vérifiable aux résumés outranciers.'),
    ],
    [
      ['une benne d’enfouissement', b('landfill waste skip / dumpster', 'conteneur destiné aux déchets non recyclés')],
      ['le saucissonnage', b('salami-slicing (splitting results into thin papers)', 'découpage artificiel d’une étude en fragments')],
      ['de longue haleine', b('long-term / sustained multi-year effort', 'exigeant patience et continuité sur plusieurs années')],
      ['les horaires cadencés', b('regular-interval clock-face schedules', 'départs à intervalles fixes et prévisibles')],
      ['se substituer à', b('to displace / replace existing ones', 'prendre la place de ce qui existait déjà')],
    ],
  ),
];

export default lessons;
