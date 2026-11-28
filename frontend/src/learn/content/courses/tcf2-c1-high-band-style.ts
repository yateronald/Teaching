import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Crossing from B2 (NCLC 7–8) to C1 (NCLC 9–10) on the TCF depends on precision rather than longer sentences. Replace everyday fillers with exact collocations, dense nominal phrases, formal inversions, and calm C1 hedging across both written Task 3 and oral Task 3.',
    'Passer du niveau B2 (NCLC 7–8) au niveau C1 (NCLC 9–10) au TCF tient moins à la longueur des phrases qu’à leur justesse. Remplacez les tournures passe-partout par des collocations exactes, un style nominal dense, des inversions maîtrisées et une modalisation fine à l’écrit comme à l’oral.',
  ),
  outcomes: [
    b('Replace generic verbs (faire, avoir, donner) with exact C1 collocations', 'Remplacer les verbes passe-partout (faire, avoir, donner) par des collocations C1'),
    b('Condense wordy clauses into crisp nominalised subjects and complements', 'Condenser les propositions lourdes grâce au style nominal'),
    b('Deploy C1 modalisers, formal inversions, and subjunctive concessions cleanly', 'Manier modalisation, inversions élégantes et concessions au subjonctif'),
    b('Deliver an NCLC 9–10 oral defence and written synthesis under exam constraints', 'Produire une synthèse écrite et une défense orale de niveau NCLC 9–10'),
  ],
};

const C = 'tcf2-c1-high-band-style';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tcf2-c1-nominal-density', 'tcf2-c1-densite-nominale'],
    b('Nominalisation & exact collocations', 'Densité nominale et collocations justes'),
    b('Transform B2 verbal clauses into compact C1 nouns paired with natural French collocations.', 'Transformer des phrases verbales B2 en groupes nominaux denses associés aux justes collocations.'),
    [
      b('Upgrade vague verbs (faire, avoir, mettre) to precise C1 verb-noun pairs', 'Substituer des collocations précises aux verbes généraux'),
      b('Condense relative and causal clauses via nominalisation', 'Alléger les relatives et subordonnées par la nominalisation'),
      b('Distinguish near-synonyms that signal NCLC 9–10 control', 'Choisir le terme juste entre quasi-synonymes au C1'),
    ],
    13,
    [
      exam(
        b('What examiners score at NCLC 9–10 (C1)', 'Ce que le jury valorise au NCLC 9–10 (C1)'),
        b(
          'At B2, *« Quand les logements deviennent trop chers, beaucoup de jeunes partent »* is clear and error-free. To reach **C1 (NCLC 9–10)**, pack the same idea into **nominal architecture and idiomatic verb-noun pairs**: *« La flambée des loyers accélère l’exode des jeunes actifs. »* Two shifts do the heavy lifting: **verb → noun** and **generic verb → exact collocation**.',
          'Au B2, *« Quand les logements deviennent trop chers, beaucoup de jeunes partent »* est juste et clair. Pour atteindre le **C1 (NCLC 9–10)**, condensez l’idée par le **style nominal et la collocation exacte** : *« La flambée des loyers accélère l’exode des jeunes actifs. »* Deux leviers suffisent : **verbe → nom** et **verbe passe-partout → collocation juste**.',
        ),
      ),
      card(
        b('High-frequency C1 collocation upgrades', 'Collocations C1 à fort impact'),
        b(
          'Trade B2 approximations for pairs native editors reach for automatically:\n• *résoudre un manque* → **pallier une lacune / une pénurie** (no *à* after *pallier*!)\n• *donner envie d’accepter* → **susciter l’adhésion**\n• *freiner un changement* → **entraver la transition**\n• *abîmer une réputation / un droit* → **porter préjudice à / porter atteinte à**',
          'Remplacez les approximations B2 par les associations naturelles du C1 :\n• *résoudre un manque* → **pallier une lacune / une pénurie** (attention : pas de *à* après *pallier* !)\n• *donner envie d’accepter* → **susciter l’adhésion**\n• *freiner un changement* → **entraver la transition**\n• *faire du tort à* → **porter préjudice à / porter atteinte à**',
        ),
      ),
      flash(
        b('Core C1 nominal & collocation pairs', 'Noms denses et collocations C1'),
        [
          ['pallier une pénurie', b('to make up for / offset a shortage (direct object!)', 'compenser un manque (sans préposition « à »)')],
          ['susciter l’adhésion', b('to win support / buy-in', 'provoquer l’accord et l’engagement')],
          ['entraver la transition', b('to hinder the transition', 'freiner un passage vers un nouveau modèle')],
          ['porter préjudice à', b('to harm / be detrimental to', 'nuire concrètement aux intérêts de')],
          ['le déclin démographique', b('demographic decline', 'baisse durable de la population')],
        ],
      ),
      mc(
        P.best,
        [
          'Le vieillissement de la main-d’œuvre et la pénurie de logements abordables entravent la vitalité des bourgs ruraux.',
          'Comme les travailleurs deviennent vieux et que les maisons coûtent cher, les petits villages ont moins d’énergie.',
          'Le fait qu’il n’y ait pas assez de maisons pas chères fait beaucoup de mal aux villages.',
          'Aujourd’hui, beaucoup de villages rencontrent de gros problèmes à cause des gens âgés et des prix.',
        ],
        {
          fr: 'Quelle phrase reformule le mieux cette idée au niveau NCLC 9–10 ?',
          explain: b('Two nominal subjects (le vieillissement, la pénurie) + exact collocation (entravent la vitalité) replace all generic B2 clauses.', 'Deux sujets nominaux précis et le verbe « entraver » suppriment toutes les périphrases B2.'),
        },
      ),
      pairs(
        P.match,
        [
          ['combler un manque', 'pallier une lacune'],
          ['faire hésiter les gens', 'susciter des réticences'],
          ['rendre une loi inutile', 'vider une mesure de sa substance'],
          ['donner plus de force à', 'conforter la légitimité de'],
        ],
        true,
      ),
      sort(
        b('Sort into B2 phrasing or C1 precision.', 'Classez : formulation B2 courante ou précision C1.'),
        [b('B2 conversational', 'Formule B2 courante'), b('C1 precision', 'Précision C1')],
        [
          ['Il faut vite faire quelque chose pour ce problème.', 0],
          ['Il importe d’apporter une réponse structurelle à cette dérive.', 1],
          ['Ça empêche les entreprises de grandir.', 0],
          ['Cela entrave le développement des jeunes pousses.', 1],
          ['Beaucoup de gens ne sont pas contents de ce projet.', 0],
          ['Ce projet suscite de vives réserves au sein du secteur.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Afin de ___ la pénurie de soignants en zone rurale, les autorités doivent proposer des mesures incitatives capables de ___ l’adhésion des jeunes praticiens sans ___ préjudice aux hôpitaux urbains.',
        [['pallier'], ['susciter'], ['porter']],
        {
          choices: [
            ['pallier', 'pallier à', 'donner'],
            ['susciter', 'faire', 'mettre'],
            ['porter', 'donner', 'prendre'],
          ],
          explain: b('pallier takes a direct object (never pallier à); susciter l’adhésion; porter préjudice à.', 'Pallier est transitif direct (jamais « pallier à ») ; on dit susciter l’adhésion et porter préjudice à.'),
        },
      ),
      ord(
        P.order,
        'La désertification des centres-villes appelle une refonte globale des transports.',
        {
          tr: b('The hollowing-out of city centres calls for an overhaul of public transit.', 'La désertification des centres-villes appelle une refonte globale des transports.'),
          extra: ['beaucoup'],
          explain: b('La désertification des centres-villes + appelle + une refonte globale des transports.', 'Sujet nominal + verbe « appeler » (= exiger) + complément nominal.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('It weakens a rule in practice while leaving it formally intact.', 'Elle ôte à une règle sa portée réelle tout en gardant l’apparence.'),
          b('It improves the wording of a draft law before voting.', 'Elle précise la rédaction d’un projet de loi avant le vote.'),
          b('It speeds up public consultation on local budgets.', 'Elle accélère la consultation citoyenne sur les budgets locaux.'),
          b('It doubles the penalties applied to repeat offenders.', 'Elle double les sanctions prévues en cas de récidive.'),
        ],
        {
          fr: 'Dans un éditorial C1, que signifie « vider une réforme de sa substance » ?',
          explain: b('« Vider de sa substance » means stripping a measure of real force or meaning.', 'Vider une réforme de sa substance signifie lui retirer son efficacité réelle.'),
        },
      ),
    ],
    [
      b('Remember: pallier takes NO preposition (pallier une carence, never *pallier à).', 'Retenez bien : pallier est transitif direct (pallier une carence, jamais *pallier à).'),
      b('Nominal subjects (la désertification, l’essor, le fléchissement) create instant C1 concision.', 'Les sujets nominaux (la désertification, l’essor, le fléchissement) densifient immédiatement le style.'),
      b('Pair nouns with idiomatic verbs: susciter des réserves, entraver une mutation, porter préjudice à.', 'Associez chaque nom au verbe juste : susciter des réserves, entraver, porter préjudice à.'),
    ],
    [
      ['pallier', b('to remedy / make up for (direct obj.)', 'compenser (transitif direct)')],
      ['une refonte', b('an overhaul / restructuring', 'réorganisation complète')],
      ['susciter des réserves', b('to raise reservations / doubts', 'provoquer des hésitations')],
      ['vider de sa substance', b('to hollow out / strip of effect', 'retirer toute portée réelle')],
    ],
  ),

  lesson(
    C,
    2,
    ['tcf2-c1-nuance-and-inversion', 'tcf2-c1-nuance-et-inversion'],
    b('C1 modalisation, inversion & concession', 'Modalisation, inversion et concession C1'),
    b('Qualify bold claims accurately and master formal inversions and subjunctive triggers expected at C1.', 'Nuancer ses assertions avec justesse et maîtriser inversions et subjonctifs attendus au C1.'),
    [
      b('Use formal inversion cleanly after aussi, encore, and sans doute', 'Employer l’inversion soutenue après aussi, encore et sans doute'),
      b('Modulate claims with il y a lieu de, force est d’admettre, and quand bien même', 'Nuancer avec il y a lieu de, force est d’admettre et quand bien même'),
      b('Conjugate key irregular C1 subjunctives (valoir, convenir, savoir, falloir) accurately', 'Conjuguer sans faute les subjonctifs clés du style argumentatif C1'),
    ],
    13,
    [
      card(
        b('Three markers of effortless C1 syntax', 'Trois marqueurs d’une syntaxe C1 maîtrisée'),
        b(
          '1. **Inversion after sentence-initial adverbs**: **Aussi convient-il de** (*Therefore it is wise to…*), **Encore faut-il que + subjonctif** (*Still, it is necessary that…*), **Peut-être faudrait-il** (*Perhaps one ought to…*).\n2. **Subjunctive vs Conditional concession**: **Quoique + subjonctif** (*although*), vs **Quand bien même + conditionnel** (*even if / even though*).\n3. **Measured hedging**: **Tout porte à croire que**, **il y a tout lieu de redouter que + ne explétif / subjonctif**, **loin de + infinitif**.',
          '1. **Inversion après adverbe initial** : **Aussi convient-il de**, **Encore faut-il que + subjonctif**, **Peut-être faudrait-il**.\n2. **Concession nuancée** : **Quoique + subjonctif** (*bien que*), face à **Quand bien même + conditionnel** (*même dans l’hypothèse où*).\n3. **Modalisation précise** : **Tout porte à croire que**, **il y a lieu d’espérer que**, **loin de + infinitif**.',
        ),
      ),
      trap(
        b('Don’t confuse aussi (also) with aussi (therefore)!', 'Ne confondez pas « aussi » (également) et « aussi » (c’est pourquoi) !'),
        b(
          'At the start of a formal clause with **verb-subject inversion**, **aussi** means **therefore / consequently**: *« Les délais s’allongent ; aussi importe-t-il d’agir vite. »* Without inversion (*« Aussi, j’aime… »*), it sounds informal or awkward in C1 writing.',
          'En tête de phrase suivi de l’**inversion sujet-verbe**, **aussi** signifie **c’est pourquoi / par conséquent** : *« Les délais s’allongent ; aussi importe-t-il d’agir vite. »* Sans inversion (*« Aussi, je pense… »*), la tournure paraît maladroite à l’écrit C1.',
        ),
      ),
      flash(
        b('C1 nuance & syntax toolkit', 'Outils de nuance et syntaxe C1'),
        [
          ['Aussi convient-il de…', b('Therefore it is advisable to…', 'C’est pourquoi il est bon de…')],
          ['Encore faut-il que + subj.', b('Even so, it is still required that…', 'À condition toutefois que…')],
          ['Quand bien même + cond.', b('Even if / Granted that (hypothetical)…', 'Même à supposer que (+ conditionnel)…')],
          ['Loin de + infinitif', b('Far from (-ing)…', 'Bien loin de produire tel effet…')],
          ['Tout porte à croire que', b('Everything suggests that', 'Les indices concordent pour penser que')],
        ],
      ),
      conj(
        'valoir',
        b('present subjunctive', 'subjonctif présent'),
        [
          ['que je', 'vaille'],
          ['que tu', 'vailles'],
          ['qu’il / elle', 'vaille'],
          ['que nous', 'valions'],
          ['que vous', 'valiez'],
          ['qu’ils / elles', 'vaillent'],
        ],
        {
          given: [0, 3],
          prompt: b('Conjugate valoir (e.g. « Encore faut-il que cette réforme vaille la peine »).', 'Conjuguez valoir au subjonctif présent (ex. : « Encore faut-il que cela vaille l’effort »).'),
          explain: b('valoir shifts stem in the singular and 3rd plural (vaille, vaillent) but keeps val- in nous valions / vous valiez.', 'Valoir prend le radical vaill- au singulier et à la 3e du pluriel, mais val- avec nous et vous.'),
        },
      ),
      mc(
        P.best,
        [
          'Les recettes fiscales stagnent ; aussi convient-il de hiérarchiser les dépenses publiques plutôt que de multiplier les promesses.',
          'Les recettes fiscales stagnent ; aussi je veux couper tous les budgets publics immédiatement.',
          'Quand bien même cette loi sera votée demain, personne ne sait ce qu’elle fait.',
          'Quoique les experts ont dit que c’était risqué, la mairie a signé le contrat.',
        ],
        {
          fr: 'Quelle phrase emploie correctement la syntaxe C1 (inversion et concordance des modes) ?',
          explain: b('Aussi + inversion (convient-il) correctly expresses consequence; quoique takes the subjunctive (aient dit) and quand bien même takes the conditional.', 'Aussi + inversion est exact ; « quoique » exige le subjonctif et « quand bien même » le conditionnel.'),
        },
      ),
      gap(
        P.completeText,
        '___ bien même le télétravail réduirait les déplacements, encore ___ que les employeurs prennent en charge l’équipement domestique, faute ___ quoi les inégalités s’aggraveront.',
        [['Quand'], ['faut-il'], ['de']],
        {
          choices: [
            ['Quand', 'Quoique', 'Malgré'],
            ['faut-il', 'il faut', 'fallait'],
            ['de', 'à', 'pour'],
          ],
          explain: b('Quand bien même + conditional; encore faut-il que (with inversion); faute de quoi (failing which).', 'On enchaîne « Quand bien même + conditionnel », « encore faut-il que » (inversé) et « faute de quoi ».'),
        },
      ),
      ord(
        P.order,
        'Loin de stimuler l’emploi, cette taxe risque d’alourdir les coûts fixes.',
        {
          tr: b('Far from boosting employment, this tax risks increasing fixed costs.', 'Loin de stimuler l’emploi, cette taxe risque d’alourdir les coûts fixes.'),
          extra: ['quoique'],
          explain: b('Loin de stimuler l’emploi, + cette taxe risque d’alourdir les coûts fixes.', 'Groupe infinitif antéposé « Loin de… » suivi de la proposition principale.'),
        },
      ),
      pairs(
        P.match,
        [
          ['faute de quoi', b('failing which / otherwise', 'sinon, à défaut de cela')],
          ['à supposer que + subj.', b('assuming that', 'dans l’hypothèse où')],
          ['il n’en demeure pas moins que', b('the fact remains nevertheless that', 'malgré tout, il reste vrai que')],
          ['à plus forte raison', b('all the more so', 'd’autant plus légitimement')],
        ],
      ),
    ],
    [
      b('Pair sentence-initial aussi with subject-verb inversion (aussi convient-il) to mean « therefore ».', 'En tête de phrase, employez aussi + inversion (aussi convient-il) au sens de « c’est pourquoi ».'),
      b('Match moods precisely: quoique / à supposer que + subjunctive; quand bien même + conditional.', 'Respectez les modes : quoique / à supposer que + subjonctif ; quand bien même + conditionnel.'),
      b('Use valoir cleanly (il faut que cela vaille la peine) and faute de quoi to sharpen consequences.', 'Maîtrisez le subjonctif de valoir et « faute de quoi » pour structurer les conséquences.'),
    ],
    [
      ['aussi convient-il de', b('therefore it is wise to', 'c’est pourquoi il convient de')],
      ['faute de quoi', b('failing which', 'à défaut de quoi')],
      ['quand bien même', b('even if / though (+ cond.)', 'même dans l’hypothèse où')],
      ['loin de + inf.', b('far from (-ing)', 'au lieu de, bien au contraire')],
    ],
  ),

  lesson(
    C,
    3,
    ['tcf2-c1-nclc10-capstone', 'tcf2-c1-production-nclc-10'],
    b('NCLC 9–10 oral & written capstone', 'Défi final NCLC 9–10 : écrit et oral'),
    b('Handle TCF Task 3 oral cross-examination with poise and write a full NCLC 10 synthesis essay.', 'Répondre avec finesse aux relances de l’oral C1 et rédiger une tâche 3 digne du NCLC 10.'),
    [
      b('Synthesise opposing documents conceptually rather than sequentially in Part 1', 'Synthétiser deux textes par leur tension centrale plutôt que l’un après l’autre'),
      b('Refine your argument when challenged in TCF EO Task 3 without retreating', 'Affiner votre thèse face aux objections de l’examinateur en tâche 3 orale'),
      b('Deliver a tight 145–180 word NCLC 10 written synthesis and proposal', 'Rédiger une tâche 3 complète (145–180 mots) au standard NCLC 10'),
    ],
    13,
    [
      exam(
        b('The C1 jump in both EO Task 3 and EE Task 3', 'Le saut au C1 à l’oral comme à l’écrit (tâche 3)'),
        b(
          'In **TCF Oral Task 3** (4 min 30, no prep), you present an abstract opinion and answer rapid examiner pushback. Never say *« Oui, vous avez raison, finalement ce n’est pas une bonne idée »*—**absorb the objection and refine your condition** (*« C’est précisément pour éviter cet écueil que… »*). In **Written Task 3**, name the **core tension** in the very first sentence of Part 1.',
          'À l’**oral tâche 3** (4 min 30 sans préparation), vous défendez un avis abstrait puis répondez aux objections du jury. Ne cédez jamais brutalement : **intégrez la critique pour affiner votre condition** (*« C’est précisément pour éviter cet écueil que… »*). À l’**écrit tâche 3**, nommez la **tension conceptuelle** dès la première phrase.',
        ),
      ),
      tip(
        b('Conceptual synthesis vs list-style summary', 'Synthèse conceptuelle ou résumé en liste'),
        b(
          'Compare:\n• **B2**: *« Le texte 1 soutient que l’IA aide à recruter vite. Le texte 2 dit que l’IA discrimine les candidats. »*\n• **C1**: *« L’automatisation du recrutement cristallise une tension entre gain de productivité et équité de traitement : louée pour son tri rapide des candidatures, elle est critiquée pour le risque de biais opaques. »*',
          'Comparez :\n• **B2** : *« Le texte 1 dit que l’IA trie vite les CV. Le texte 2 dit qu’elle discrimine. »*\n• **C1** : *« L’automatisation du recrutement cristallise une tension entre célérité et équité : louée pour l’efficacité du tri initial, elle suscite des craintes quant à la reproduction de biais opaques. »*',
        ),
      ),
      flash(
        b('C1 oral & written power expressions', 'Tournures clés d’écrit et d’oral C1'),
        [
          ['cristalliser une tension entre', b('to crystallise a tension between', 'concentrer une opposition nette entre')],
          ['un écueil', b('a pitfall / hidden risk', 'risque ou obstacle à éviter')],
          ['c’est précisément pour éviter cet écueil que…', b('it is precisely to avoid that pitfall that…', 'formule de rebond face à une objection')],
          ['une transparence accrue', b('heightened transparency', 'clarté renforcée des critères')],
          ['à défaut d’un garde-fou', b('lacking a safeguard', 'en l’absence d’un contrôle strict')],
        ],
      ),
      mc(
        P.best,
        [
          'L’essor des algorithmes d’embauche met en tension efficacité organisationnelle et impartialité : s’il accélère la présélection, il expose aussi les candidats à des critères opaques.',
          'Dans le premier texte, une entreprise adore les logiciels de recrutement, mais dans le second, un syndicat déteste les machines.',
          'Aujourd’hui beaucoup d’entreprises utilisent l’intelligence artificielle pour lire nos CV et cela pose de nombreux problèmes éthiques.',
          'Je pense que les ordinateurs peuvent aider au tri, mais un humain doit toujours faire l’entretien final.',
        ],
        {
          fr: 'Sujet : IA dans le recrutement (gains de temps vs biais algorithmiques). Quelle ouverture atteint le niveau C1 ?',
          explain: b('It frames the abstract tension immediately (« efficacité organisationnelle et impartialité ») and pairs both sides concisely.', 'Elle pose d’emblée la tension conceptuelle et articule les deux pôles sans citer mot à mot.'),
        },
      ),
      sort(
        b('Sort into NCLC 7–8 (B2) habit or NCLC 9–10 (C1) reflex.', 'Classez : réflexe NCLC 7–8 (B2) ou maîtrise NCLC 9–10 (C1).'),
        [b('NCLC 7–8 (B2) habit', 'Réflexe B2'), b('NCLC 9–10 (C1) reflex', 'Maîtrise C1')],
        [
          ['Résumer le texte 1 puis le texte 2 séparément', 0],
          ['Nommer d’abord l’arbitrage conceptuel entre deux valeurs', 1],
          ['Concéder totalement en abandonnant sa thèse à l’oral', 0],
          ['Intégrer l’objection du jury comme condition d’efficacité', 1],
          ['Employer « faire attention » et « beaucoup de problèmes »', 0],
        ],
      ),
      gap(
        P.completeText,
        '___ d’un contrôle humain indépendant, le tri automatisé risque d’entériner des inégalités ; c’est ___ pour éviter cet ___ que la transparence des critères doit être garantie par la loi.',
        [['Faute'], ['précisément'], ['écueil']],
        {
          choices: [
            ['Faute', 'Malgré', 'Avec'],
            ['précisément', 'vraiment', 'donc'],
            ['écueil', 'outil', 'avis'],
          ],
          explain: b('Faute de (lacking); précisément (precisely); cet écueil (this pitfall).', '« Faute d’un contrôle » + « précisément pour éviter cet écueil ».'),
        },
      ),
      dlg(
        b('TCF Oral Task 3 – Defending an NCLC 10 stance', 'TCF Oral tâche 3 – Défendre une position NCLC 10'),
        b('You just argued in favour of regulated algorithmic pre-screening in public hiring. The examiner pushes back briskly.', 'Vous venez de défendre une présélection algorithmique encadrée. L’examinatrice vous relance vivement.'),
        [['Examinatrice', 'f2'], ['Vous', 'm']],
        [
          [0, 'Vous vantez la neutralité d’un logiciel, mais comment faire confiance à un outil entraîné sur des données passées parfois biaisées ?', 'You praise software neutrality, yet how can we trust a tool trained on sometimes biased past data?'],
          [1, {
            options: [
              'Votre remarque touche au cœur de l’enjeu : un algorithme non audité ne ferait que reproduire nos biais. C’est précisément pourquoi son emploi doit rester cantonné à une présélection vérifiable, soumise à un audit régulier.',
              'Oui, vous avez raison, finalement il faudrait peut-être interdire tous les logiciels.',
              'De toute façon, les humains aussi font parfois des erreurs quand ils lisent trop vite.',
            ],
            explain: b('Acknowledge the valid risk (biais d’entraînement) and narrow your safeguard (audit régulier, présélection vérifiable) without conceding your whole thesis.', 'On reconnaît la pertinence du risque pour mieux justifier le garde-fou proposé.'),
          }],
          [0, 'N’est-ce pas malgré tout déshumanisant pour un candidat d’être écarté sans avoir été lu par un être humain ?', 'Isn’t it still dehumanising for an applicant to be rejected without being read by a human?'],
          [1, {
            options: [
              'Cela le serait si la machine décidait seule. Or, utilisée uniquement pour vérifier des prérequis objectifs comme les diplômes requis, elle libère justement du temps pour des entretiens humains approfondis.',
              'Non, les candidats préfèrent recevoir une réponse automatique très rapide.',
              'C’est vrai que c’est un peu triste, mais les entreprises n’ont pas le budget.',
            ],
            explain: b('Clever reframing: distinguish objective threshold filtering from human judgment, showing how automation protects human interview time.', 'Recadrage fin : distinguer tri sur critères objectifs et évaluation humaine approfondie.'),
          }],
        ],
      ),
      write(
        b('Capstone: NCLC 10 Task 3 Essay (145–180 words)', 'Défi final : tâche 3 complète niveau NCLC 10 (145–180 mots)'),
        b('Topic: Algorithmic pre-screening in recruitment (Doc 1 highlights speed and handling massive applicant volume; Doc 2 warns of opaque biases and dehumanisation). Write a C1 Task 3 essay (145–180 words) using conceptual synthesis, nominal style, one formal inversion, and a conditional safeguard.', 'Sujet : la présélection algorithmique à l’embauche (doc. 1 : rapidité et traitement de masse ; doc. 2 : biais opaques et déshumanisation). Rédigez une tâche 3 C1 (145–180 mots) : synthèse conceptuelle, style nominal, une inversion soutenue et un encadrement nuancé.'),
        145,
        180,
        [
          b('Conceptual Part 1 naming the central tension (~50 words)', 'Partie 1 conceptuelle nommant la tension centrale (~50 mots)'),
          b('At least one formal inversion (Aussi convient-il / Encore faut-il) and C1 collocations', 'Au moins une inversion soutenue et des collocations C1 exactes'),
          b('Nuanced conditional proposal within 145–180 words', 'Proposition nuancée et garde-fous entre 145 et 180 mots'),
        ],
        'L’automatisation du recrutement cristallise une tension entre célérité opérationnelle et impartialité. Tandis que ses partisans y décèlent un levier précieux pour absorber l’afflux de candidatures, ses détracteurs mettent en garde contre la reproduction de biais opaques, l’uniformisation des critères et une déshumanisation du processus d’embauche.\n\nÀ mon sens, le véritable écueil réside moins dans l’outil technique que dans la délégation aveugle de la décision finale. Force est de constater que la masse des dossiers reçus impose parfois un premier tri structuré ; toutefois, confier à un programme l’évaluation de parcours atypiques ou de compétences transversales porterait préjudice à la diversité des profils. Aussi convient-il de cantonner ces systèmes à la vérification de prérequis objectifs, tout en soumettant régulièrement leur code à un audit indépendant et transparent. C’est à cette condition que le gain de temps administratif servira à enrichir les entretiens humains plutôt qu’à s’y substituer.',
        {
          phrases: ['cristallise une tension entre', 'Force est de constater que', 'porterait préjudice à', 'Aussi convient-il de'],
        },
      ),
    ],
    [
      b('In Part 1, open by naming the conceptual tension rather than summarising each author sequentially.', 'En partie 1, nommez la tension conceptuelle avant d’opposer les deux approches.'),
      b('Under C1 oral pushback, absorb the risk and sharpen your safeguard rather than retreating.', 'À l’oral C1, intégrez l’objection pour préciser vos garde-fous sans abandonner votre thèse.'),
      b('Combine nominal style, exact collocations, and one formal inversion for unmistakable NCLC 10 polish.', 'Alliez style nominal, collocations justes et inversion formelle pour signer une copie NCLC 10.'),
    ],
    [
      ['la célérité', b('swiftness / speed (formal)', 'rapidité d’exécution')],
      ['cantonner à', b('to confine / restrict to', 'limiter strictement à un rôle')],
      ['entériner', b('to ratify / lock in', 'valider officiellement ou figer')],
      ['se substituer à', b('to take the place of', 'remplacer complètement')],
    ],
  ),
];

export default lessons;
