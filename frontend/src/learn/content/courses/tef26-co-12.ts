import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Two-speaker studio debates at B2 level rarely sound like simple "yes vs no" arguments. Guests regularly concede a valid point mid-turn (certes, j’en conviens, là-dessus je vous rejoins), pivot sharply on funding or fairness (il n’en demeure pas moins que, cela dit), interrupt to reject caricatures, or shift into conditional agreement. This course trains you to track every turn accurately across single-play TEF debates.',
    'Les débats radio à deux voix de niveau B2 ressemblent rarement à un simple duel « pour ou contre ». Les invités concèdent un point en cours de phrase (certes, j’en conviens, là-dessus je vous rejoins), pivotent aussitôt sur les moyens (il n’en demeure pas moins que, cela dit), recadrent les caricatures ou posent une condition d’accord. Ce cours vous entraîne à suivre chaque évolution de position en écoute unique.',
  ),
  outcomes: [
    b('Catch mid-turn pivots (j’en conviens… cela dit / il n’en demeure pas moins que) before choosing an opinion', 'Repérer les revirements en milieu de réplique (j’en conviens… cela dit) avant de trancher'),
    b('Separate shared agreement on goals from real disagreement on methods or funding', 'Distinguer l’accord sur le constat ou l’objectif du désaccord réel sur la méthode ou le coût'),
    b('Track conditional alignment when a skeptical speaker agrees once a safeguard is added', 'Suivre le glissement d’un invité sceptique vers un accord sous condition'),
    b('Avoid reframing and interruption traps when one speaker corrects how the other quoted them', 'Éviter les pièges de recadrage lorsqu’un invité corrige les propos qu’on lui prête'),
  ],
};

const C = 'tef26-co-12';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-12-l1-concession-midturn-pivot', 'tef26-co-12-l1-concessions-et-revirements'],
    b('Concession markers & the mid-turn pivot', 'Concessions et revirements en milieu de phrase'),
    b('Track when a studio guest grants part of an opponent’s point before pivoting to their main objection.', 'Repérer quand un invité concède un point à son interlocuteur avant d’opposer son objection centrale.'),
    [
      b('Understand how 2026 TEF B2 tests two-speaker studio exchanges', 'Comprendre comment le TEF CO B2 évalue les échanges de studio à deux voix'),
      b('Separate the initial concession (j’en conviens, certes) from the core thesis after cela dit or il n’en demeure pas moins', 'Séparer la concession initiale du véritable argument placé après cela dit ou il n’en demeure pas moins'),
      b('Predict the direction of a guest’s reply from concession-pivot clues', 'Anticiper l’orientation d’une réponse grâce aux charnières de concession'),
    ],
    12,
    [
      exam(
        b('TEF B2 Studio Debates: never answer from the first five seconds', 'TEF CO B2 : n’arrêtez jamais votre choix aux cinq premières secondes'),
        b(
          'In modern **TEF Listening (40 MCQs / 40 min, single play, zero penalty)**, B2 debate clips often open with a polite concession: *« Vous avez tout à fait raison sur ce point… »* or *« J’en conviens volontiers… »*. Candidates who rush after hearing agreement fall straight into the trap! The speaker’s **real stance** arrives right after the **pivot word**.',
          'Dans le **TEF CO** (40 QCM en 40 min, écoute unique, zéro point négatif), les extraits de débat B2 débutent souvent par une concession polie : *« Vous avez raison sur ce point… »* ou *« J’en conviens volontiers… »*. Si vous répondez trop tôt, vous tombez dans le piège ! La **vraie position** suit la **charnière de pivot**.',
        ),
      ),
      card(
        b('Anatomy of a mid-turn studio pivot', 'Anatomie d’un revirement en milieu de phrase'),
        b(
          'Speakers build persuasive answers in three beats:\n1. **Concession**: **J’en conviens volontiers**, **Je ne nie pas que…**, **Là-dessus je vous rejoins**\n2. **Mid-turn pivot**: **Cela dit**, **Il n’en demeure pas moins que**, **Encore faut-il que**\n3. **Core position**: what the speaker actually wants changed, funded, or rejected.',
          'Les intervenants construisent leur prise de parole en trois temps :\n1. **Concession** : **J’en conviens volontiers**, **Je ne nie pas que…**, **Là-dessus je vous rejoins**\n2. **Pivot** : **Cela dit**, **Il n’en demeure pas moins que**, **Encore faut-il que**\n3. **Thèse réelle** : ce que l’invité exige, refuse ou nuance.',
        ),
        {
          ex: [
            ['J’en conviens, le tram est rapide ; cela dit, la banlieue est oubliée.', b('I grant the tram is fast; that said, the suburbs are overlooked.', 'Concession sur le tram, thèse sur la banlieue.')],
            ['Je ne nie pas l’utilité de l’outil, il n’en demeure pas moins coûteux.', b('I do not deny the tool’s usefulness; it remains costly nonetheless.', 'Concession d’usage, objection budgétaire.')],
          ],
        },
      ),
      flash(
        b('Studio debate concession & pivot cues', 'Connecteurs de concession et de pivot'),
        [
          ['j’en conviens', b('I grant / admit that', 'je reconnais volontiers que c’est vrai')],
          ['je vous rejoins là-dessus', b('I agree with you on that point', 'nous partageons ce constat précis')],
          ['il n’en demeure pas moins que', b('the fact remains nonetheless that', 'cela n’empêche pas que')],
          ['cela dit', b('that being said / however', 'pourtant, malgré ce premier point')],
          ['encore faut-il', b('one must still make sure that', 'à condition essentielle de')],
          ['loin de là', b('far from it', 'pas du tout')],
        ],
      ),
      hear(
        'J’en conviens volontiers : le péage urbain a nettement fluidifié la circulation dans le centre-ville depuis janvier. Cela dit, sans renfort rapide des trains de banlieue, cette taxe pénalise d’abord les travailleurs modestes qui n’ont aucune autre solution pour venir travailler.',
        b('What is the speaker’s main concern about the urban congestion charge?', 'Quelle critique principale le locuteur adresse-t-il au péage urbain ?'),
        [
          b('Without better commuter trains, it unfairly burdens lower-income workers with no alternative', 'Sans renfort des trains de banlieue, il pénalise les travailleurs modestes sans alternative'),
          b('It completely failed to reduce traffic congestion in the city centre', 'Il n’a absolument pas fluidifié la circulation dans le centre'),
          b('Suburban trains are already too crowded with wealthy drivers', 'Les trains de banlieue sont déjà réservés aux conducteurs aisés'),
          b('The charge has not taken effect yet and starts only next January', 'Le péage n’a pas encore commencé et débute en janvier prochain'),
        ],
        {
          voice: 'm',
          explain: b('He concedes traffic improved ("J’en conviens volontiers"), then pivots via "Cela dit" to the unfair impact on modest commuters lacking rail alternatives.', 'Il concède l’effet sur le trafic, puis pointe après « Cela dit » la pénalisation des travailleurs modestes sans train.'),
        },
      ),
      hear(
        'Je ne nie pas que le téléphone portable distrait certains élèves en classe, loin de là. Il n’en demeure pas moins qu’une interdiction pure et simple sans éducation critique aux médias ne fait que déplacer le problème juste à la sortie du lycée.',
        b('What does the speaker argue regarding smartphone bans in high schools?', 'Que soutient la locutrice au sujet de l’interdiction du téléphone au lycée ?'),
        [
          b('A bare ban without media education merely shifts the problem outside school gates', 'Une simple interdiction sans éducation aux médias ne fait que déplacer le problème dehors'),
          b('Smartphones never distract students during lessons', 'Les téléphones ne distraient jamais les élèves en cours'),
          b('Schools should drop media education and enforce stricter bans', 'Il faut supprimer l’éducation aux médias et durcir l’interdiction'),
          b('Students only use smartphones inside classrooms, never outside', 'Les élèves utilisent leur téléphone uniquement en salle de classe'),
        ],
        {
          voice: 'f',
          explain: b('"Je ne nie pas que" admits distraction; "Il n’en demeure pas moins que" introduces her thesis that banning without media literacy solves nothing outside.', 'Elle admet la distraction en classe, mais « Il n’en demeure pas moins que » critique l’interdiction sans éducation aux médias.'),
        },
      ),
      sort(
        b('Sort each spoken clause into Concedes a point or Pivots to core objection.', 'Classez chaque réplique : Concède un point ou Pivote vers l’objection.'),
        [b('Concedes / Grants a point', 'Concède un point'), b('Pivots to objection / condition', 'Pivote vers la réserve')],
        [
          ['J’en conviens tout à fait sur ce point', 0],
          ['Il n’en demeure pas moins que le coût explose', 1],
          ['Vous avez raison sur le constat initial', 0],
          ['Encore faut-il vérifier les moyens disponibles', 1],
          ['Je vous rejoins volontiers là-dessus', 0],
          ['Cela dit, le calendrier reste irréaliste', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['j’en conviens', b('I admit / acknowledge that', 'je reconnais volontiers cet aspect')],
          ['loin de là', b('far from it', 'certainement pas')],
          ['encore faut-il', b('one still needs to / provided', 'à la condition indispensable de')],
          ['il n’en demeure pas moins', b('nevertheless it remains true', 'malgré tout, le fait reste là')],
          ['fluidifier', b('to ease / smooth traffic flow', 'rendre plus fluide et rapide')],
        ],
      ),
      gap(
        P.completeText,
        'J’en ___ : le projet réduit les délais ; ___ , encore ___ prévoir un budget réaliste pour accompagner les petites communes.',
        [['conviens'], ['cela dit'], ['faut-il']],
        {
          choices: [
            ['conviens', 'refuse', 'diverge'],
            ['cela dit', 'ensuite', 'aussitôt'],
            ['faut-il', 'peut-il', 'reste-t-il'],
          ],
          explain: b('Admit initial merit (J’en conviens), pivot (cela dit), add required condition (encore faut-il).', 'Concession (J’en conviens), charnière (cela dit), exigence (encore faut-il).'),
        },
      ),
      ord(
        P.order,
        'Je vous rejoins sur ce constat, mais la solution proposée reste insuffisante.',
        {
          tr: b('I agree with you on this observation, but the proposed solution remains insufficient.', 'Je vous rejoins sur ce constat, mais la solution proposée reste insuffisante.'),
          extra: ['jamais'],
          explain: b('Agreement on diagnosis (Je vous rejoins sur ce constat) + contrast (mais) + critique of solution.', 'Accord sur le constat puis critique de la solution proposée.'),
        },
      ),
      conj(
        'convenir',
        b('Present tense (conceding a point in a debate)', 'Présent (reconnaître un point en débat)'),
        [
          ['je', 'conviens'],
          ['tu', 'conviens'],
          ['il / elle', 'convient'],
          ['nous', 'convenons'],
          ['vous', 'convenez'],
          ['ils / elles', 'conviennent'],
        ],
        {
          given: [0, 3],
          explain: b('Convenir uses venir endings: single n in nous convenons / vous convenez, double nn in ils/elles conviennent.', 'Comme venir : nous convenons, vous convenez, puis deux n à ils/elles conviennent.'),
        },
      ),
      say(
        'J’en conviens sur le principe, cela dit la mise en œuvre pose problème.',
        b('I agree on the principle; that said, implementation raises problems.', 'Je suis d’accord sur le principe, mais l’application pose problème.'),
      ),
    ],
    [
      b('In B2 debates, wait for the pivot after "j’en conviens", "certes", or "je ne nie pas": the real stance follows.', 'Attendez toujours le pivot après « j’en conviens », « certes » ou « je ne nie pas » : l’opinion réelle suit.'),
      b('Distinguish conceding a factual benefit ("le péage fluidifie") from endorsing the whole policy.', 'Ne confondez pas la reconnaissance d’un effet positif partiel et l’approbation complète.'),
      b('"Il n’en demeure pas moins que" and "encore faut-il" are prime markers of the speaker’s main argument.', '« Il n’en demeure pas moins que » et « encore faut-il » introduisent le cœur du raisonnement.'),
      b('No negative marking in 2026 TEF CO: always wait until the turn finishes, then lock your answer.', 'Aucune pénalité au TEF CO 2026 : attendez la fin de la réplique avant de valider.'),
    ],
    [
      ['j’en conviens', b('I admit / grant that', 'j’admets que ce point est exact')],
      ['il n’en demeure pas moins', b('it remains true nonetheless', 'cela n’enlève rien au fait que')],
      ['un péage urbain', b('urban congestion toll', 'droit payant pour rouler en centre-ville')],
      ['la mise en œuvre', b('implementation / rollout', 'application concrète d’une mesure')],
      ['modeste (revenu)', b('low / modest income', 'aux ressources financières limitées')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-12-l2-shared-ground-vs-split', 'tef26-co-12-l2-terrain-dentente-et-divergences'],
    b('Shared ground vs core disagreement across two voices', 'Terrain d’entente et désaccord réel à deux voix'),
    b('Identify exactly where two studio guests agree and where they split on methods, timing, or cost.', 'Repérer avec précision où deux invités tombent d’accord et sur quel point ils divergent vraiment.'),
    [
      b('Map two-speaker exchanges into Shared Diagnosis vs Disputed Solution', 'Décomposer tout échange à deux voix : Constat partagé contre Solution contestée'),
      b('Avoid "total opposition" and "complete agreement" traps in two-voice questions', 'Éviter les pièges « désaccord total » ou « accord parfait »'),
      b('Track alternating turns in an urban housing & rental regulation studio debate', 'Suivre l’alternance des arguments dans un débat sur le logement urbain'),
    ],
    12,
    [
      trap(
        b('The "All agree vs All disagree" trap in two-speaker items', 'Le piège « tout d’accord ou tout opposés »'),
        b(
          'TEF B2 questions on dialogues often ask: **« Sur quel point les deux intervenants s’accordent-ils ? »** or **« Où se situe leur désaccord ? »**. Wrong options claim *« Ils ne sont d’accord sur rien »* or *« Ils partagent exactement la même solution »*. In reality, both usually agree on the **problem** (*le manque de logements*, *la fatigue des élèves*), and clash on **how to fix it**!',
          'Sur un débat à deux voix, la question demande souvent : **« Sur quel point s’accordent-ils ? »** ou **« Quel est leur désaccord ? »**. Les pièges affirment *« Aucun point commun »* ou *« Même solution »*. En réalité, les deux invités reconnaissent souvent le **problème**, puis s’opposent sur la **méthode** !',
        ),
      ),
      tip(
        b('Three-column listening filter for two-speaker clips', 'Filtre d’écoute en trois colonnes pour les débats'),
        b(
          'While Speaker 1 and Speaker 2 exchange views, track:\n1. **Shared ground**: *Là-dessus je vous rejoins*, *Nous faisons le même constat*\n2. **Exact split**: *En revanche*, *Nous divergeons sur l’essentiel*, *Ce n’est pas ma lecture*\n3. **Proposed alternative**: what Speaker 2 recommends instead.',
          'Quand deux intervenants dialoguent, repérez :\n1. **Accord réel** : *Là-dessus je vous rejoins*, *Même constat*\n2. **Point de rupture** : *En revanche*, *Nous divergeons sur l’essentiel*\n3. **Alternative** : ce que propose le second locuteur à la place.',
        ),
      ),
      hear(
        'Femme : Les écoliers arrivent épuisés dès le jeudi après-midi avec ce rythme scolaire. Homme : Là-dessus, je vous rejoins pleinement : la fatigue des enfants est indéniable. En revanche, revenir à la semaine de quatre jours rallonge chaque journée et creuse les inégalités pendant le mercredi libre.',
        b('On what point do both speakers explicitly agree?', 'Sur quel point les deux intervenants sont-ils explicitement d’accord ?'),
        [
          b('Schoolchildren experience real fatigue under the current schedule', 'Les écoliers ressentent une réelle fatigue avec le rythme actuel'),
          b('Returning to a four-day school week will shorten daily hours', 'Revenir à quatre jours allège la durée de chaque journée'),
          b('A free Wednesday reduces educational inequalities among families', 'Le mercredi libéré réduit les inégalités entre familles'),
          b('Children are most alert on Thursday afternoons', 'Les enfants sont très reposés le jeudi après-midi'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('"Là-dessus, je vous rejoins pleinement : la fatigue des enfants est indéniable" marks clear shared ground; they clash afterward on returning to four days.', 'L’homme rejoint la femme sur la fatigue réelle des enfants (« Là-dessus, je vous rejoins »), puis diverge sur la semaine de quatre jours.'),
        },
      ),
      hear(
        'Homme : Les traducteurs automatiques accélèrent nettement nos échanges internationaux. Femme : Certes, sur le plan technique la rapidité impressionne. Mais nous divergeons sur l’essentiel : confier un contrat juridique sans relecture humaine expose l’entreprise à de graves litiges coûteux.',
        b('Where does the disagreement between these two speakers lie?', 'Où se situe précisément le désaccord entre ces deux interlocuteurs ?'),
        [
          b('Whether automated translations can replace human review on legal contracts', 'Sur le fait de se passer d’une relecture humaine pour les contrats juridiques'),
          b('Whether automatic tools translate fast on a technical level', 'Sur la rapidité technique des outils de traduction'),
          b('Whether international trade requires translating documents quickly', 'Sur le besoin d’échanger rapidement à l’international'),
          b('Whether the company should ban all foreign contracts completely', 'Sur l’arrêt total des contrats à l’étranger'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('She concedes speed ("Certes… la rapidité impressionne"), then pinpoints the split: skipping human proofreading on legal contracts creates major legal risks.', 'Elle admet le gain de vitesse technique, mais diverge sur la suppression de la relecture humaine pour les contrats.'),
        },
      ),
      dlg(
        b('Studio debate: short-term tourist rentals & urban housing', 'Débat studio : meublés touristiques et logement'),
        b('Two guests debate city housing caps. Track shared ground vs core disagreement.', 'Deux invités débattent de la crise du logement. Suivez accords et désaccords.'),
        [['Lucas (Urbaniste)', 'm'], ['Samira (Hôtelière)', 'f']],
        [
          [0, 'Samira, nos deux études montrent que les jeunes actifs peinent à louer en centre-ville faute de logements durables.', 'Samira, both our studies show young workers struggle to rent downtown due to scarce long-term housing.'],
          [1, 'Je vous l’accorde volontiers : la pénurie de logements abordables est réelle et inquiétante pour toute la ville.', 'I grant you that readily: the shortage of affordable housing is real and worrying for the whole city.'],
          [0, {
            options: [
              'Puisque nous partageons ce constat, acceptez-vous de plafonner les meublés touristiques à trente nuitées par an ?',
              'Donc vous pensez qu’il n’existe aucune pénurie de logement dans le centre ?',
              'Parfait, vous proposez donc de supprimer tous les hôtels dès demain ?',
            ],
            explain: b('Both agreed on the housing shortage ("pénurie"), so asking whether she accepts the 30-night rental cap moves to the disputed solution.', 'Les deux reconnaissent la pénurie ; la question porte logiquement sur le plafonnement proposé comme solution.'),
          }],
          [1, 'C’est précisément là que nos avis divergent : bloquer à trente jours punit les propriétaires modestes sans construire un seul appartement neuf.', 'That is precisely where our views diverge: capping at thirty days punishes modest owners without building a single new apartment.'],
          [0, {
            options: [
              'Vous privilégiez donc des aides à la rénovation de logements vacants plutôt qu’un plafond strict.',
              'Vous êtes donc d’accord pour imposer trente nuitées maximum dès janvier.',
              'Vous niez finalement qu’il manque des logements pour les jeunes actifs.',
            ],
            explain: b('Samira rejects the strict 30-day cap as failing to add new housing supply, pointing toward boosting vacant-home renovation instead.', 'Samira rejette le plafond strict et préfère augmenter l’offre de logements habitables.'),
          }],
        ],
        false,
      ),
      sort(
        b('Sort each statement from the three debates into Shared agreement or Core disagreement.', 'Classez chaque point selon les débats : Accord partagé ou Point de désaccord.'),
        [b('Shared agreement', 'Accord partagé'), b('Core disagreement', 'Point de désaccord')],
        [
          ['La fatigue des écoliers est indéniable', 0],
          ['Revenir à quatre jours creuse les inégalités', 1],
          ['La traduction automatique va très vite', 0],
          ['Supprimer la relecture juridique est sans danger', 1],
          ['Le manque de logements abordables est grave', 0],
          ['Un plafond de trente nuitées suffit à résoudre la crise', 1],
        ],
      ),
      gap(
        P.completeText,
        'Sur le constat initial, les deux intervenants se ___ totalement ; en revanche, ils ___ sur la méthode et surtout sur l’___ : qui paiera le dispositif ?',
        [['rejoignent'], ['divergent'], ['essentiel']],
        {
          choices: [
            ['rejoignent', 'opposent', 'coupent'],
            ['divergent', 'conviennent', 'accordent'],
            ['essentiel', 'horaire', 'litige'],
          ],
          explain: b('Agree on diagnosis (se rejoignent), diverge on method (divergent), disagree on the core issue (l’essentiel).', 'Accord sur le constat (se rejoignent), désaccord sur la méthode (divergent) et l’essentiel.'),
        },
      ),
      ord(
        P.order,
        'Les deux invités reconnaissent l’urgence du problème, mais divergent sur la méthode.',
        {
          tr: b('Both guests recognize the urgency of the issue, but diverge on the method.', 'Les deux invités reconnaissent l’urgence du problème, mais divergent sur la méthode.'),
          extra: ['aucun'],
          explain: b('Balanced summary: shared recognition + mais + verb of disagreement (divergent sur).', 'Synthèse classique : accord sur l’urgence + mais + divergence sur la méthode.'),
        },
      ),
      pairs(
        P.match,
        [
          ['s’accorder sur', b('to agree on', 'être du même avis concernant')],
          ['diverger sur', b('to disagree / differ on', 'avoir des avis opposés sur')],
          ['un terrain d’entente', b('common ground', 'zone d’accord permettant de discuter')],
          ['creuser les inégalités', b('to widen inequalities', 'augmenter les écarts entre personnes')],
          ['un litige', b('a legal dispute', 'conflit pouvant aller devant la justice')],
        ],
      ),
      dict(
        'Nous partageons le même constat, mais nous divergeons sur le financement.',
        {
          voice: 'f',
          hint: b('Keep -e- after g in partageons and divergeons to preserve soft j sound.', 'Gardez le e après g dans partageons et divergeons.'),
        },
      ),
      mc(
        P.choose,
        [
          b('They both want lower transit pollution, yet disagree on banning older diesel cars immediately.', 'Tous deux veulent réduire la pollution, mais divergent sur l’interdiction immédiate des anciens diesel.'),
          b('They agree completely on banning every car starting next Monday.', 'Ils s’accordent pour interdire toutes les voitures dès lundi prochain.'),
          b('Neither speaker sees urban air pollution as a serious issue.', 'Aucun des deux ne juge la pollution urbaine préoccupante.'),
          b('One defends pollution while the other promotes diesel vehicles.', 'L’un défend la pollution tandis que l’autre soutient les vieux diesel.'),
        ],
        {
          fr: 'Extrait d’un face-à-face : « A : Il est urgent d’assainir l’air du centre-ville. B : Je vous l’accorde entièrement. Toutefois, interdire du jour au lendemain les anciens véhicules diesel pénaliserait les artisans qui n’ont pas encore les moyens de changer de camionnette. » Que montre cet échange ?',
          explain: b('B grants the air-quality goal ("Je vous l’accorde entièrement"), then disputes an immediate ban impacting small tradespeople.', 'Accord sur l’urgence écologique, désaccord sur l’interdiction brutale pénalisant les artisans.'),
        },
      ),
    ],
    [
      b('Two-speaker debates rarely disagree on everything: usually both accept the problem and split on the solution.', 'Deux débatteurs s’entendent souvent sur le constat et s’opposent sur la solution ou le financement.'),
      b('Watch agreement markers ("là-dessus je vous rejoins", "je vous l’accorde") vs split markers ("nous divergeons", "en revanche").', 'Repérez les marqueurs d’entente et ceux de rupture pour répondre aux questions d’accord.'),
      b('In legal/technical debates, distinguish efficiency gains ("ça va vite") from risk arguments ("sans relecture humaine").', 'Séparez gain d’efficacité technique et objection sur les risques humains ou sociaux.'),
      b('Check exact nouns linked to each verb in multi-turn options so you never swap Speaker A’s idea onto Speaker B.', 'Vérifiez toujours qui soutient l’alternative pour ne pas inverser les rôles.'),
    ],
    [
      ['diverger sur', b('to disagree / split on', 'avoir une opinion différente sur un point')],
      ['je vous l’accorde', b('I grant you that', 'j’admets que vous avez raison sur ce point')],
      ['un litige', b('a legal dispute', 'désaccord juridique')],
      ['assainir', b('to clean up / make healthier', 'rendre plus sain')],
      ['une relecture humaine', b('human proofreading / review', 'vérification faite par une personne')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-12-l3-live-debate-simulation', 'tef26-co-12-l3-debat-en-direct-et-conditions'],
    b('Live studio role-play & conditional shifts', 'Débats en direct et ralliements sous condition'),
    b('Track when a skeptical guest pivots into conditional approval once clear safeguards are proposed.', 'Repérer quand un invité réticent bascule vers un accord sous condition dès qu’une garantie est ajoutée.'),
    [
      b('Spot conditional alignment phrases (à condition que, à la rigueur, là je peux l’envisager)', 'Repérer les marques d’accord conditionnel (à condition que, à la rigueur, là je peux l’envisager)'),
      b('Follow multi-turn studio and board debates where positions evolve live', 'Suivre l’évolution des positions au fil de dialogues de studio et de conseil'),
      b('Distinguish outright rejection from acceptance tied to a strict privacy or social safeguard', 'Distinguer refus ferme et acceptation liée à une garantie précise'),
    ],
    13,
    [
      card(
        b('How speakers shift position mid-debate under conditions', 'Comment une position évolue en direct sous condition'),
        b(
          'In live TEF debates, a guest often says **no** to a broad proposal, then **shifts halfway** when a condition appears:\n• **Initial rejection**: *Pas du tout pour identifier les passants !*, *Tel quel, c’est inacceptable.*\n• **Conditional pivot**: **En revanche, si…**, **À condition que + subjonctif**, **À la rigueur**, **Là, je peux l’envisager**.\nDo not stop at the initial "No" and assume permanent opposition!',
          'En direct, un invité rejette souvent une mesure large, puis **assouplit sa position** lorsqu’une garantie précise est posée :\n• **Refus initial** : *Pas du tout pour identifier les passants !*, *Tel quel, c’est non.*\n• **Bascule conditionnelle** : **En revanche, si…**, **À condition que + subjonctif**, **À la rigueur**, **Là, je peux l’envisager**.\nNe concluez pas trop vite à un refus définitif !',
        ),
        {
          ex: [
            ['Tel quel, je vote contre ; avec un contrôle indépendant, je peux le soutenir.', b('As is, I vote no; with independent oversight, I can back it.', 'Passage du refus à l’accord conditionnel.')],
            ['À la rigueur, j’accepte l’essai à condition qu’aucune donnée ne soit gardée.', b('At a stretch, I accept the trial provided no data is kept.', 'Condition stricte via à condition que.')],
          ],
        },
      ),
      hear(
        'Journaliste : Vous êtes donc finalement favorable aux caméras intelligentes dans le métro ? Invitée : Pas du tout pour identifier ou suivre les voyageurs ! En revanche, si le logiciel sert uniquement à détecter un colis abandonné sans conserver aucune image, là je peux l’envisager.',
        b('Under what exact condition would the guest accept smart metro cameras?', 'À quelle condition précise l’invitée accepterait-elle les caméras intelligentes dans le métro ?'),
        [
          b('If they only detect abandoned bags without storing any images or identifying riders', 'Uniquement pour repérer un colis abandonné, sans identification ni conservation d’images'),
          b('If they automatically identify every commuter entering the station', 'Si elles identifient automatiquement chaque voyageur à l’entrée'),
          b('She refuses all smart cameras unconditionally in every situation', 'Elle refuse toutes les caméras intelligentes sans aucune exception'),
          b('Only if metro staff save video recordings for thirty days', 'Seulement si la régie conserve les images pendant trente jours'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('She rejects passenger identification outright ("Pas du tout"), then shifts ("En revanche, si…") to conditional approval solely for abandoned-package detection with zero image retention.', 'Refus d’identifier les passants, puis ouverture conditionnelle (« là je peux l’envisager ») pour la détection de colis sans stockage d’image.'),
        },
      ),
      hear(
        'Homme : Facturer l’électricité plus cher aux heures de pointe punit injustement les familles ! Femme : Seulement s’il n’existe aucun bouclier social. Mais avec un tarif protégé pour les foyers modestes et des heures creuses divisées par deux, la mesure devient juste et efficace.',
        b('How does the second speaker defend dynamic electricity pricing?', 'Comment la seconde intervenante défend-elle la tarification variable de l’électricité ?'),
        [
          b('By pairing higher peak rates with a protected rate for low-income homes and cheaper off-peak hours', 'En associant un tarif protégé pour les foyers modestes et une forte baisse aux heures creuses'),
          b('By admitting the policy unfairly punishes all families without exception', 'En reconnaissant que la mesure punit injustement toutes les familles'),
          b('By doubling prices during off-peak night hours as well', 'En doublant aussi les prix pendant les heures creuses de nuit'),
          b('By eliminating electricity meters in modest households', 'En supprimant les compteurs dans les foyers modestes'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('She qualifies his criticism ("Seulement s’il n’existe aucun bouclier social") and cites two safeguards: protected low-income tariff + halved off-peak rates.', 'Elle corrige sa critique grâce à deux garde-fous : tarif social protégé et heures creuses divisées par deux.'),
        },
      ),
      dlg(
        b('Live radio debate: night trains vs domestic flights', 'Débat radio en direct : trains de nuit contre vols courts'),
        b('Host interviews an MP whose stance shifts when service guarantees are raised.', 'L’animatrice interroge un député dont la position évolue selon les garanties.'),
        [['Animatrice', 'f2'], ['Député', 'm2']],
        [
          [0, 'Monsieur le député, vous avez longtemps voté contre la restriction des vols intérieurs courts. Maintenez-vous ce refus ?', 'MP, you long voted against curbing short domestic flights. Do you stand by that refusal?'],
          [1, 'Je maintiens qu’interdire un vol sans train rapide fiable isole nos régions rurales. C’est ma ligne depuis cinq ans.', 'I maintain that banning a flight without a reliable fast train isolates rural regions. That has been my stance for five years.'],
          [0, {
            options: [
              'Mais si la compagnie ferroviaire garantit deux trains de nuit ponctuels et abordables, pourriez-vous évoluer ?',
              'Donc même avec dix trains gratuits par jour, vous préféreriez encore bloquer la ligne ?',
              'Vous venez donc de confirmer que vous votez pour supprimer tous les trains ?',
            ],
            explain: b('Testing a conditional compromise (reliable, affordable night trains) naturally probes whether his stance can shift.', 'Proposer une garantie concrète de trains ponctuels et abordables permet de tester s’il assouplit sa position.'),
          }],
          [1, 'Là-dessus, je change d’avis sans hésiter : à condition d’assurer la régularité et des billets abordables, je soutiens la transition.', 'On that basis, I change my mind without hesitation: provided reliability and affordable fares are guaranteed, I support the shift.'],
          [0, {
            options: [
              'Un soutien conditionnel clair : la régularité ferroviaire d’abord, la restriction aérienne ensuite.',
              'Un refus absolu des trains de nuit quelles que soient les conditions.',
              'Une demande de rendre tous les vols intérieurs gratuits dès demain.',
            ],
            explain: b('His position explicitly evolved into conditional support ("je change d’avis… à condition d’assurer…").', 'Sa position a clairement évolué vers un soutien conditionnel.'),
          }],
        ],
        false,
      ),
      dlg(
        b('Company board talk: open-space layout vs focus zones', 'Conseil interne : open space ou zones calmes'),
        b('Director and staff representative negotiate a compromise on office noise.', 'Directrice et délégué du personnel négocient sur le bruit au bureau.'),
        [['Directrice', 'f'], ['Délégué', 'm']],
        [
          [0, 'Le conseil refuse de cloisonner tout le plateau : cela coûterait deux fois notre budget d’aménagement.', 'The board refuses to wall off the whole floor: it would cost twice our renovation budget.'],
          [1, 'J’entends l’argument financier ; néanmoins, nos développeurs n’arrivent plus à se concentrer avec les appels commerciaux à côté.', 'I hear the financial argument; nevertheless, our developers can no longer focus beside sales calls.'],
          [0, {
            options: [
              'Et si nous gardions le plateau ouvert tout en isolant l’équipe commerciale dans deux salles dédiées ?',
              'Parfait, donc nous démolissons tous les murs dès la semaine prochaine.',
              'Impossible, les commerciaux et les développeurs doivent crier plus fort.',
            ],
            explain: b('Moving only the noisy sales team into two enclosed rooms solves the noise without walling off the whole floor.', 'Isoler uniquement les appels commerciaux respecte le budget tout en rendant le calme aux développeurs.'),
          }],
        ],
        false,
      ),
      dict(
        'Je pourrais soutenir ce projet à condition que les données restent anonymes.',
        {
          voice: 'm2',
          hint: b('Watch conditional pourrais and plural subjunctive restent anonymes.', 'Attention au conditionnel pourrais et au pluriel restent anonymes.'),
        },
      ),
      gap(
        P.completeText,
        'Tel quel, le texte inquiète ; toutefois, je peux ___ cette mesure ___ un contrôle indépendant soit prévu et qu’un tarif ___ aide les ménages modestes.',
        [['envisager'], ['à condition qu’'], ['protégé']],
        {
          choices: [
            ['envisager', 'refuser', 'ignorer'],
            ['à condition qu’', 'loin de là', 'jamais'],
            ['protégé', 'doublé', 'exclu'],
          ],
          explain: b('Consider (envisager), provided that + subjunctive (à condition qu’), protected tariff (tarif protégé).', 'Envisager sous réserve : à condition qu’ + subjonctif, tarif protégé.'),
        },
      ),
      ord(
        P.order,
        'À la rigueur, j’accepterais cette règle si un contrôle existait.',
        {
          tr: b('At a stretch, I would accept this rule if oversight existed.', 'À la rigueur, j’accepterais cette règle si un contrôle existait.'),
          extra: ['jamais'],
          explain: b('Conditional alignment: À la rigueur + conditional (j’accepterais) + si + imperfect (existait).', 'Hypothèse conditionnelle : À la rigueur, conditionnel + si + imparfait.'),
        },
      ),
      say(
        'Sur ce point précis je vous rejoins, à condition de protéger les foyers modestes.',
        b('On this specific point I agree with you, provided low-income households are protected.', 'Sur ce point précis je vous suis, à condition de protéger les ménages modestes.'),
      ),
      conj(
        'soutenir',
        b('Present tense (backing a compromise or proposal)', 'Présent (soutenir un compromis ou un projet)'),
        [
          ['je', 'soutiens'],
          ['tu', 'soutiens'],
          ['il / elle', 'soutient'],
          ['nous', 'soutenons'],
          ['vous', 'soutenez'],
          ['ils / elles', 'soutiennent'],
        ],
        {
          given: [0, 3],
          explain: b('Conjugates like tenir: je soutiens, nous soutenons, double nn in ils/elles soutiennent.', 'Comme tenir : je soutiens, nous soutenons, et deux n à ils/elles soutiennent.'),
        },
      ),
      hear(
        'Au départ, l’association de quartier craignait que les bacs à compost publics attirent des nuisibles. Finalement, après avoir vu le système fermé et nettoyé chaque semaine dans la commune voisine, sa présidente se dit prête à voter pour l’installation dès septembre.',
        b('How did the neighborhood association president’s position evolve?', 'Comment la position de la présidente de l’association a-t-elle évolué ?'),
        [
          b('From initial fear of pests to supporting installation after seeing weekly-cleaned closed bins', 'D’une crainte initiale vers un soutien au projet après avoir vu des bacs fermés nettoyés chaque semaine'),
          b('From early enthusiasm to demanding cancellation by September', 'D’un enthousiasme initial vers une demande d’annulation en septembre'),
          b('She still refuses public composting unconditionally despite neighboring results', 'Elle maintient un refus ferme malgré l’exemple de la commune voisine'),
          b('She wants open-top bins placed only in neighboring towns', 'Elle réclame des bacs ouverts uniquement dans les villes voisines'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('"Au départ… craignait" vs "Finalement… prête à voter pour" traces a clear shift from skepticism to approval based on proof of weekly maintenance.', 'Crainte initiale suivie d’un revirement positif (« prête à voter pour ») après vérification du modèle fermé et entretenu.'),
        },
      ),
    ],
    [
      b('When a speaker opens with a strong refusal ("Pas du tout pour…"), keep listening for conditional shifts ("En revanche, si…", "À condition que…").', 'Ne bloquez pas sur un refus initial : écoutez les conditions qui suivent (« En revanche, si… », « À condition que… »).'),
      b('Track position evolution cues over time: au départ / longtemps contre -> finalement / là je change d’avis.', 'Repérez l’évolution chronologique d’une opinion (au départ… finalement…).'),
      b('In social or privacy debates, look closely at the exact safeguard (anonymity, low-income cap, independent audit).', 'Identifiez le garde-fou exact qui permet le compromis (anonymat, tarif social, contrôle).'),
      b('Remember "à condition que" triggers the subjunctive (soit, reste, assure) in conditional agreements.', '« À condition que » introduit le subjonctif et fixe la clause obligatoire d’accord.'),
    ],
    [
      ['un bouclier social', b('social tariff protection for low-income homes', 'mécanisme protégeant les ménages modestes')],
      ['les heures creuses', b('off-peak utility hours (cheaper rate)', 'plages horaires à tarif réduit')],
      ['à la rigueur', b('at a stretch / if really necessary', 'éventuellement, faute de mieux')],
      ['cloisonner', b('to partition / put up interior walls', 'séparer un espace par des cloisons')],
      ['des nuisibles', b('pests (rats, insects)', 'animaux ou insectes indésirables')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-12-l4-interruptions-reframing-clinic', 'tef26-co-12-l4-interruptions-et-recadrages'],
    b('Interruptions & reframing traps clinic', 'Interruptions et pièges de recadrage'),
    b('Catch mid-debate interruptions and spot when a guest refuses a host’s distorted summary.', 'Repérer les interruptions en direct et quand un invité rejette une caricature de ses propos.'),
    [
      b('Decode reframing formulas (Ne me faites pas dire ce que je n’ai pas dit, Ce n’est pas mon propos)', 'Décoder les formules de recadrage (Ne me faites pas dire…, Ce n’est pas mon propos)'),
      b('Avoid attributing an interviewer’s caricature to the interviewed guest', 'Éviter d’attribuer au témoin la caricature formulée dans la question du journaliste'),
      b('Recognize moments of mutual convergence (Vous marquez un point, Là-dessus nous avançons)', 'Reconnaître les signes de rapprochement réel en fin d’échange'),
    ],
    13,
    [
      trap(
        b('The "Leading Question & Caricature" trap', 'Le piège de la question orientée et de la caricature'),
        b(
          'When Speaker A asks *« Donc vous voulez fermer tous les hôpitaux ruraux ? »*, a careless listener grabs the phrase **fermer les hôpitaux**! Watch Speaker B’s immediate pushback: **« Ne me faites pas dire ce que je n’ai pas dit ! »**, **« Pardon de vous couper, mais c’est tout l’inverse… »**. Always pick what Speaker B actually proposes after correcting the record!',
          'Quand l’animateur lance *« Donc vous voulez fermer les gares rurales ? »*, un piège reprend exactement ces mots ! Guettez le recadrage immédiat de l’invité : **« Ne me faites pas dire ce que je n’ai pas dit ! »** ou **« Pardon de vous couper, c’est tout l’inverse ! »**. Choisissez uniquement ce que défend l’invité après sa mise au point.',
        ),
      ),
      hear(
        'Animateur : Vous proposez donc finalement de fermer les petites gares rurales jugées déficitaires ? Invité : Ne me faites pas dire ce que je n’ai pas dit ! Je demande au contraire de garder ces gares ouvertes grâce à des guichets polyvalents ouverts aux heures de pointe.',
        b('How does the guest respond to the host’s question?', 'Comment l’invité réagit-il à la question de l’animateur ?'),
        [
          b('He rejects the caricature and wants rural stations kept open with flexible rush-hour staff', 'Il rejette cette caricature et veut maintenir les gares avec des agents aux heures d’affluence'),
          b('He confirms wanting to shut down rural train stations permanently', 'Il confirme vouloir fermer définitivement les petites gares rurales'),
          b('He asks to open stations only when trains are completely empty', 'Il demande d’ouvrir les guichets uniquement en dehors des heures d’affluence'),
          b('He blames rural passengers for the deficit', 'Il accuse les voyageurs ruraux d’être responsables du déficit'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('"Ne me faites pas dire ce que je n’ai pas dit ! Je demande au contraire…" directly reverses the host’s leading question.', '« Ne me faites pas dire… au contraire » renverse la question piégée : il défend le maintien des gares rurales.'),
        },
      ),
      hear(
        'Homme : Votre propre enquête montre que le télétravail détruit l’esprit d’équipe ! Femme : Pardon de vous couper, mais c’est précisément l’inverse : notre rapport prouve que les équipes mixtes avec deux jours sur place obtiennent la meilleure cohésion de tout le sondage.',
        b('What does the female guest clarify about her survey’s actual finding?', 'Que précise l’invitée sur le résultat réel de son enquête ?'),
        [
          b('Hybrid teams spending two days on site achieve the strongest team cohesion', 'Les équipes mixtes avec deux jours sur place affichent la meilleure cohésion'),
          b('Remote work destroys team spirit in every hybrid organization', 'Le télétravail détruit l’esprit d’équipe dans toutes les entreprises'),
          b('Full-time office staff never cooperate with remote workers', 'Les équipes sur place ne coopèrent jamais avec les télétravailleurs'),
          b('Her survey studied only employees working five days from home', 'Son enquête portait uniquement sur le télétravail intégral'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('She interrupts politely ("Pardon de vous couper, mais c’est précisément l’inverse") to show 2-day-in-office hybrid teams scored highest on cohesion.', '« Pardon de vous couper, c’est précisément l’inverse » corrige la mauvaise lecture des chiffres de cohésion.'),
        },
      ),
      hear(
        'Femme : Fixer un âge minimum seul est facilement contournable par les jeunes. Homme : Là-dessus vous marquez un point, c’est pourquoi j’ai amendé mon texte pour obliger les plateformes à vérifier l’âge et bannir le défilement infini. Femme : Là, votre proposition avance enfin dans le bon sens.',
        b('Where do these two speakers end up by the close of this debate clip?', 'À quoi aboutissent les deux intervenants à la fin de cet extrait ?'),
        [
          b('He accepts her criticism, amends the bill, and she welcomes the stronger version', 'Il intègre sa critique en amendant le texte et elle salue cette avancée'),
          b('They remain completely deadlocked over age limits and infinite scroll', 'Ils restent totalement bloqués sans aucune modification du texte'),
          b('She insists platforms should stop checking ages altogether', 'Elle demande d’abandonner toute vérification de l’âge sur les plateformes'),
          b('He refuses to modify his original bill despite her remark', 'Il refuse de modifier la moindre ligne de son projet de loi'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('He concedes ("vous marquez un point"), explains his amendment banning infinite scroll + adding age verification, and she responds positively ("avance enfin dans le bon sens").', 'Il reconnaît la faille (« vous marquez un point »), amende le texte, et elle approuve l’évolution.'),
        },
      ),
      dict(
        'Ne me faites pas dire ce que je n’ai pas dit sur les services publics.',
        {
          voice: 'f',
          hint: b('Watch vous form faites (not faîtes!) and plural services publics.', 'Attention à la forme faites (sans accent) et au pluriel services publics.'),
        },
      ),
      sort(
        b('Sort each debate interruption by speaker intent.', 'Classez chaque réplique selon sa fonction dans le débat.'),
        [b('Rejects distorted framing', 'Rejette une déformation'), b('Concedes / adapts proposal', 'Concède / ajuste sa position'), b('Signals new convergence', 'Marque un rapprochement')],
        [
          ['Ne me faites pas dire ce que je n’ai pas dit', 0],
          ['Pardon de vous couper, c’est tout l’inverse', 0],
          ['Là-dessus, vous marquez un point', 1],
          ['J’ai amendé mon texte pour intégrer ce risque', 1],
          ['Là, votre proposition avance dans le bon sens', 2],
          ['Sur cette version corrigée, nous parlons le même langage', 2],
        ],
      ),
      gap(
        P.completeText,
        'Pardon de vous ___ , mais ce que vous résumez est tout l’___ : les équipes hybrides affichent la meilleure ___ de toute notre étude.',
        [['couper'], ['inverse'], ['cohésion']],
        {
          choices: [
            ['couper', 'rejoindre', 'valider'],
            ['inverse', 'accord', 'budget'],
            ['cohésion', 'caricature', 'fermeture'],
          ],
          explain: b('Excuse me for interrupting (couper), the exact opposite (l’inverse), team cohesion (cohésion).', 'Pardon de vous couper, tout l’inverse, meilleure cohésion.'),
        },
      ),
      ord(
        P.order,
        'Pardon de vous interrompre, mais ce chiffre concerne uniquement les grandes villes.',
        {
          tr: b('Excuse me for interrupting you, but this figure concerns only big cities.', 'Pardon de vous interrompre, mais ce chiffre concerne uniquement les grandes villes.'),
          extra: ['aucun'],
          explain: b('Polite interruption formula + mais + exact scope correction (concerne uniquement…).', 'Formule polie d’interruption + mais + précision du périmètre réel du chiffre.'),
        },
      ),
      pairs(
        P.match,
        [
          ['ne me faites pas dire', b('do not put words in my mouth', 'ne déformez pas mes propos')],
          ['pardon de vous couper', b('excuse me for cutting in', 'permettez-moi de vous interrompre')],
          ['vous marquez un point', b('you make a valid point', 'votre argument est juste')],
          ['amender un texte', b('to amend a bill / draft', 'modifier un projet de loi pour le corriger')],
          ['contournable', b('easily bypassed / skirted', 'qu’on peut éviter facilement')],
        ],
      ),
      say(
        'Ne me faites pas dire le contraire : je défends le maintien d’un accueil humain.',
        b('Do not make me say the opposite: I defend keeping a staffed human reception.', 'Ne me faites pas dire le contraire : je défends le maintien d’un accueil humain.'),
      ),
      mc(
        P.choose,
        [
          b('She wants clearer labels for ingredients, not a total ban on imported snacks.', 'Elle demande des étiquettes plus claires, pas l’interdiction des produits importés.'),
          b('She proposes banning every imported food item immediately.', 'Elle propose d’interdire aussitôt tous les aliments importés.'),
          b('She agrees with the host that labels are already clear enough.', 'Elle estime comme l’animateur que les étiquettes sont déjà claires.'),
          b('She refuses to speak about consumer labels during the show.', 'Elle refuse d’aborder le sujet des étiquettes.'),
        ],
        {
          fr: 'Dans une émission : « Animateur : En somme, vous réclamez l’interdiction des produits sucrés importés ? Invitée : Ce n’est pas mon propos ! Je plaide uniquement pour un étiquetage lisible à l’avant des paquets afin d’informer les parents. » Que défend l’invitée ?',
          explain: b('"Ce n’est pas mon propos !" rejects the ban claim; she asks solely for readable front-of-pack nutrition labels.', '« Ce n’est pas mon propos ! » écarte l’interdiction ; elle demande un étiquetage lisible.'),
        },
      ),
    ],
    [
      b('Never confuse the host’s leading summary ("Vous voulez fermer… ?") with the guest’s actual position.', 'Ne confondez jamais la question caricaturale de l’animateur avec la position réelle de l’invité.'),
      b('Listen for pushback cues: "Ne me faites pas dire…", "Ce n’est pas mon propos", "C’est précisément l’inverse".', 'Repérez les recadrages immédiats : « Ne me faites pas dire… », « Ce n’est pas mon propos », « C’est l’inverse ».'),
      b('Watch when an opponent says "vous marquez un point": a concrete amendment often wins partial approval afterward.', 'Quand un intervenant dit « vous marquez un point », écoutez l’ajustement qui rapproche les deux camps.'),
      b('Check exact numbers and group scope during interruptions ("deux jours sur place", "uniquement les grandes villes").', 'Vérifiez le périmètre exact rétabli lors de l’interruption.'),
    ],
    [
      ['un guichet polyvalent', b('a multi-service station desk', 'accueil assurant plusieurs services en gare')],
      ['la cohésion', b('team cohesion / unity', 'solidité des liens dans une équipe')],
      ['le défilement infini', b('infinite scroll (on apps)', 'affichage continu sans fin sur écran')],
      ['amender', b('to amend / modify a draft bill', 'apporter une modification officielle à un texte')],
      ['mon propos', b('my point / what I am actually saying', 'ce que je soutiens réellement')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-12-l5-devoir-note-tef', 'tef26-co-12-l5-devoir-note-tef'],
    b('Graded TEF Assignment: Studio Debates', 'Devoir noté type TEF : débats à deux voix'),
    b('Pass a timed B2 TEF listening assignment covering tourist taxes, continuous assessment, urban speed limits, right to disconnect, local labels, and a civic-service capstone.', 'Réussir un devoir noté chronométré type TEF B2 sur taxe de séjour, contrôle continu, vitesse en ville, déconnexion, labels locaux et synthèse finale.'),
    [
      b('Solve 6 single-play timed B2 two-speaker debates in 45 to 55 seconds each', 'Réussir 6 écoutes chronométrées B2 de débats à deux voix en 45 à 55 s'),
      b('Pinpoint exact concessions, amended compromises, and rejected reframings without errors', 'Repérer concessions, compromis amendés et recadrages sans erreur'),
      b('Track shared ground, divergent duration, and pilot agreement in the capstone studio debate', 'Identifier accord de fond, divergence de durée et phase pilote dans le débat final'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: B2 Studio Debates & Tracking Agreement', 'Devoir noté type TEF : débats radio et accords B2'),
        b(
          '**TEF B2 Assignment Rules**: Each two-speaker clip plays **once** under a **45-second timer** (55s for the capstone). Listen through **both speakers**, catch **mid-turn concessions**, **conditional compromises**, and **clarifications**, and never leave an item blank (zero penalty in 2026 TEF CO).',
          '**Règles du devoir TEF B2** : chaque débat passe **une seule fois** sous **chrono de 45 s** (55 s en synthèse). Écoutez jusqu’au bout des **deux voix**, captez **concessions**, **compromis** et **mises au point**, et répondez partout (zéro point négatif en 2026).',
        ),
      ),
      hear(
        'Femme : Augmenter la taxe de séjour risque de décourager les familles modestes dans nos campings. Homme : J’en conviens pour les petits hébergements familiaux, que notre projet veut justement exonérer. En revanche, relever la taxe sur les résidences secondaires de luxe finance directement nos bus locaux.',
        b('How does the male speaker address his opponent’s concern about modest families?', 'Comment l’homme répond-il à la crainte de la femme pour les familles modestes ?'),
        [
          b('By exempting small family lodgings while raising the tax on luxury second homes', 'En exonérant les petits hébergements familiaux et en ciblant les résidences de luxe'),
          b('By cancelling the local bus investment completely', 'En renonçant totalement à financer les bus locaux'),
          b('By taxing campsites twice as much as luxury second homes', 'En taxant les campings deux fois plus que les résidences secondaires'),
          b('By denying that tourist taxes ever affect family budgets', 'En niant que la taxe puisse toucher le budget des familles'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('He concedes the risk for modest lodgings ("J’en conviens… exonérer"), then shifts the increase strictly onto luxury second homes to fund local buses.', 'Il concède le cas des petits hébergements qu’il exonère, puis réserve la hausse aux résidences secondaires de luxe.'),
        },
      ),
      hear(
        'Homme : Multiplier les devoirs notés du contrôle continu stresse les étudiants chaque semaine. Femme : Là-dessus, je ne le nie pas. Il n’en demeure pas moins qu’un examen final unique sanctionne injustement une seule mauvaise journée, alors que la moyenne annuelle récompense l’effort régulier.',
        b('Why does the female speaker still favour continuous assessment despite student stress?', 'Pourquoi la femme défend-elle malgré tout le contrôle continu ?'),
        [
          b('A single final exam unfairly punishes one bad day, whereas yearly grading rewards steady effort', 'Un examen unique sanctionne une mauvaise journée, tandis que la moyenne annuelle valorise la régularité'),
          b('Continuous assessment completely eliminates all stress among students', 'Le contrôle continu supprime totalement tout stress chez les étudiants'),
          b('Final exams always reward regular attendance all year long', 'L’examen final valorise toujours le travail régulier de toute l’année'),
          b('She wants weekly tests abolished in favour of oral interviews only', 'Elle veut supprimer les notes hebdomadaires pour ne garder qu’un oral'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('She grants weekly stress ("je ne le nie pas"), then pivots via "Il n’en demeure pas moins" to the fairness of rewarding steady work over one make-or-break test.', 'Elle reconnaît le stress (« je ne le nie pas »), puis défend l’équité du travail régulier contre l’aléa d’un examen unique.'),
        },
      ),
      hear(
        'Femme : Limiter la vitesse à trente kilomètres-heure partout ralentit inutilement les bus sur les grands axes. Homme : Vous marquez un point pour les grands boulevards, où un couloir réservé reste pertinent à cinquante. Mais dans les rues résidentielles, la chute des accidents graves est indéniable.',
        b('What exact split position does the male speaker advocate?', 'Quelle position nuancée l’homme défend-il finalement ?'),
        [
          b('Keep 50 km/h dedicated bus lanes on major boulevards, while enforcing 30 km/h on residential streets', 'Maintenir 50 km/h sur les couloirs de bus des grands axes, mais garder 30 km/h dans les rues résidentielles'),
          b('Apply a strict 30 km/h cap across every single boulevard and bus lane', 'Imposer 30 km/h partout, y compris sur les grands boulevards'),
          b('Raise residential speed limits back to 50 km/h to speed up buses', 'Relever la vitesse à 50 km/h dans les rues résidentielles'),
          b('Remove all dedicated bus lanes across the city centre', 'Supprimer tous les couloirs réservés aux bus en ville'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('"Vous marquez un point" concedes major boulevards need 50 km/h bus lanes, while preserving 30 km/h in residential streets to cut serious accidents.', 'Il lui concède les couloirs de bus à 50 km/h sur grands boulevards, mais défend les 30 km/h en zone résidentielle.'),
        },
      ),
      hear(
        'Homme : Interdire d’envoyer des courriels le soir paralyse nos équipes qui travaillent avec Montréal et Tokyo ! Femme : Ne me faites pas dire ce que je n’ai pas dit ! Personne ne bloque les fuseaux horaires en urgence ; nous interdisons simplement d’exiger une réponse immédiate hors astreinte.',
        b('How does the female speaker clarify the right-to-disconnect proposal?', 'Comment la femme précise-t-elle la portée réelle du droit à la déconnexion ?'),
        [
          b('It does not block international messages, only the requirement to reply immediately off duty', 'Elle ne bloque pas les envois internationaux, mais l’obligation de répondre aussitôt hors astreinte'),
          b('It shuts down company email servers automatically after 6 p.m. worldwide', 'Elle coupe automatiquement les serveurs de messagerie après 18 h partout'),
          b('It forces employees in Montreal and Tokyo to work identical local hours', 'Elle oblige Montréal et Tokyo à travailler exactement aux mêmes heures'),
          b('It eliminates all on-call emergency duties across the firm', 'Elle supprime toutes les astreintes d’urgence dans l’entreprise'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('"Ne me faites pas dire ce que je n’ai pas dit" rejects blocking emails across time zones; the rule only bans demanding instant off-shift replies.', 'Elle récuse le blocage technique des fuseaux horaires : le texte interdit seulement d’exiger une réponse immédiate hors astreinte.'),
        },
      ),
      hear(
        'Femme : Ces labels locaux de qualité coûtent beaucoup trop cher aux petits producteurs laitiers. Homme : C’est exact si chaque ferme paie seule l’audit annuel. C’est pourquoi la région finance désormais quatre-vingts pour cent des frais la première année. Femme : Dans ce cas, le frein financier disparaît.',
        b('Why does the woman withdraw her objection at the end of this exchange?', 'Pourquoi la femme lève-t-elle son objection à la fin de l’échange ?'),
        [
          b('Because regional funding covers 80 % of first-year certification costs', 'Parce que la région prend en charge 80 % des frais de certification la première année'),
          b('Because small dairy farms no longer need any annual audit at all', 'Parce que les petites fermes sont dispensées d’audit à vie'),
          b('Because the regional label was cancelled for dairy products', 'Parce que le label régional a été supprimé pour les produits laitiers'),
          b('Because consumers agreed to pay 80 % more for milk', 'Parce que les clients acceptent de payer le lait 80 % plus cher'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('Once the man explains the 80 % regional subsidy in year one, she explicitly shifts ("Dans ce cas, le frein financier disparaît").', 'Quand l’homme précise la prise en charge à 80 % par la région, la femme reconnaît que l’obstacle financier tombe.'),
        },
      ),
      gap(
        P.completeText,
        'Notre texte propose d’___ les petits hôtels ; il n’en ___ pas moins que ce dispositif protège les salariés hors ___ contre les messages nocturnes.',
        [['exonérer'], ['demeure'], ['astreinte']],
        {
          choices: [
            ['exonérer', 'paralyser', 'doubler'],
            ['demeure', 'convient', 'diverge'],
            ['astreinte', 'moyenne', 'boulevard'],
          ],
          explain: b('Exempt small hotels (exonérer), fixed expression il n’en demeure pas moins, outside on-call duty (hors astreinte).', 'Exonérer les petits hôtels, il n’en demeure pas moins, hors astreinte.'),
        },
      ),
      ord(
        P.order,
        'Là-dessus je vous rejoins, mais le financement reste encore flou.',
        {
          tr: b('On that point I agree with you, but the funding still remains vague.', 'Là-dessus je vous rejoins, mais le financement reste encore flou.'),
          extra: ['jamais'],
          explain: b('Partial agreement (Là-dessus je vous rejoins) + contrast (mais) + unresolved point (financement flou).', 'Accord partiel puis réserve sur le flou financier.'),
        },
      ),
      conj(
        'reconnaître',
        b('Present tense (acknowledging a point in debate)', 'Présent (reconnaître une limite ou une avancée)'),
        [
          ['je', 'reconnais'],
          ['tu', 'reconnais'],
          ['il / elle', 'reconnaît'],
          ['nous', 'reconnaissons'],
          ['vous', 'reconnaissez'],
          ['ils / elles', 'reconnaissent'],
        ],
        {
          given: [0, 3],
          explain: b('Keep circumflex î before t in il/elle reconnaît; add -ss- in plural nous reconnaissons / ils reconnaissent.', 'Accent circonflexe sur î à il/elle reconnaît ; double s au pluriel (nous reconnaissons).'),
        },
      ),
      dict(
        'Dans ce cas précis, je reconnais que votre amendement lève notre objection.',
        {
          voice: 'm2',
          hint: b('Watch grave accent on lève and single s on reconnais.', 'Attention à l’accent grave de lève et à reconnais.'),
        },
      ),
      hear(
        'En fin de débat sur le service civique rémunéré, les deux analystes tombent d’accord sur l’essentiel : garantir une indemnité décente et mêler des jeunes de tous milieux. En revanche, ils divergent sur la durée, entre trois mois et un an, avant de converger finalement vers une phase pilote de six mois dans trois régions.',
        b('Capstone check: How did the two policy analysts resolve their disagreement on civic service?', 'Synthèse : comment les deux analystes ont-ils résolu leur désaccord sur le service civique ?'),
        [
          b('While keeping their goals on stipends and social mixing, they agreed on a 6-month pilot in three regions', 'Tout en gardant l’accord sur l’indemnité et la mixité, ils ont convergé vers un essai de six mois dans trois régions'),
          b('They abandoned paid stipends in order to impose a mandatory one-year program everywhere', 'Ils ont supprimé l’indemnité pour imposer un an obligatoire partout'),
          b('They failed to agree on any point and rejected social mixing', 'Ils n’ont trouvé aucun accord et ont rejeté la mixité sociale'),
          b('They agreed on a three-month national launch with zero pilot phase', 'Ils ont choisi un lancement national de trois mois sans phase pilote'),
        ],
        {
          voice: 'f2',
          timer: 55,
          explain: b('Both agreed on decent pay and social diversity, clashed on 3 months vs 1 year, and finally converged ("converger finalement") on a 6-month pilot across three regions.', 'Accord sur indemnité et mixité, divergence sur 3 mois contre 1 an, puis compromis final sur un pilote de 6 mois dans trois régions.'),
        },
      ),
    ],
    [
      b('In every B2 debate, track three layers: what is conceded, what stays disputed, and what compromise resolves it.', 'Suivez trois niveaux dans tout débat B2 : point concédé, désaccord persistant et compromis final.'),
      b('Listen for policy details like exemptions ("exonérer"), safeguards ("hors astreinte"), and pilot phases ("phase pilote").', 'Notez exemptions, garde-fous et phases pilotes : ce sont eux qui débloquent l’accord.'),
      b('Never attribute a host’s distorted caricature ("Vous voulez bloquer… ?") to the guest who immediately says "Ne me faites pas dire…".', 'N’attribuez jamais une question caricaturale à l’invité qui la recadre aussitôt.'),
      b('Remember zero penalty on 2026 TEF CO: listen through the very last sentence before choosing.', 'Zéro pénalité au TEF CO 2026 : attendez la dernière phrase de l’échange avant de valider.'),
    ],
    [
      ['exonérer', b('to exempt (from a tax or fee)', 'dispenser d’un paiement ou d’une obligation')],
      ['hors astreinte', b('outside on-call duty hours', 'en dehors des périodes d’urgence rémunérées')],
      ['le contrôle continu', b('continuous assessment throughout the term', 'notation régulière pendant l’année')],
      ['une indemnité', b('a stipend / allowance', 'somme versée pour compenser un engagement')],
      ['converger vers', b('to converge toward a compromise', 'se rapprocher d’une solution commune')],
    ],
  ),
];

export default lessons;
