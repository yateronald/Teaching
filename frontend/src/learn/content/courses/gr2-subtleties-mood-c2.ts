import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, dlg, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At the C2 level, mood choice isn’t mechanical—it carries meaning. One switch between indicative and subjunctive transforms dire que from reporting a fact into issuing an order, turns supposer into pure hypothesis, flips the sense of de sorte que, and obeys the strict rule of fronted Que… clauses.',
    'Au niveau C2, le choix du mode n’est plus mécanique : il fait sens. Basculer entre indicatif et subjonctif transforme dire que en injonction, supposer en pure hypothèse, change la valeur de de sorte que et obéit aux lois strictes du « Que… » en tête de phrase.',
  ),
  outcomes: [
    b('Distinguish assertion vs injunction/hypothesis after dire que, entendre que, supposer que, and prétendre que', 'Distinguer constat et injonction ou hypothèse après dire que, entendre que, supposer que et prétendre que'),
    b('Control mood in le fait que (real vs virtual) and mandatory subjunctive in fronted subject Que… clauses', 'Maîtriser le fait que (constat vs virtualité) et le subjonctif obligatoire quand Que… ouvre la phrase'),
    b('Contrast il semble que (+ subjunctive) with il me semble que (+ indicative) and il paraît que (+ indicative)', 'Distinguer il semble que (+ subjonctif), il me semble que (+ indicatif) et il paraît que (+ indicatif)'),
    b('Differentiate aim (subjunctive) from actual outcome (indicative) after de sorte que, de façon que, and jusqu’à ce que', 'Séparer l’intention (subjonctif) et le résultat effectif (indicatif) après de sorte que, de façon que et jusqu’à ce que'),
  ],
};

const C = 'gr2-subtleties-mood-c2';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['saying-supposing-mood-shifts', 'dire-supposer-et-bascule-modale'],
    b('Dire, entendre, supposer, prétendre: modal pivots', 'Dire, entendre, supposer, prétendre : bascules modales'),
    b('See how switching from indicative to subjunctive transforms speech, supposition, and comprehension verbs.', 'Observer comment le passage de l’indicatif au subjonctif transforme le sens de dire, entendre, supposer et comprendre.'),
    [
      b('Contrast reporting a fact (indicative) with conveying an order or wish (subjunctive) after dire que and écrire que', 'Opposer information rapportée (indicatif) et ordre transmis (subjonctif) après dire que et écrire que'),
      b('Separate entendre que (hear = indicative) from entendre que (intend/insist = subjunctive)', 'Distinguer entendre que (= apprendre, indicatif) et entendre que (= vouloir/exiger, subjonctif)'),
      b('Use supposer que and admettre que with the subjunctive for pure hypotheses vs indicative for conceded facts', 'Employer supposer que et admettre que au subjonctif (hypothèse) ou à l’indicatif (fait concédé)'),
    ],
    13,
    [
      card(
        b('Same verb, two meanings: how mood makes the difference', 'Même verbe, deux sens : la signature du mode'),
        b(
          'Several high-frequency French verbs change meaning completely depending on the mood of their **que**-clause:\n- **dire que** + *indicative* = report a fact (`Il dit que la séance commence` = he says it’s starting); **dire que** + *subjunctive* = give an instruction (`Dis-lui qu’il vienne` = tell him to come!).\n- **entendre que** + *indicative* = hear/learn (`J’ai entendu dire qu’il partait`); **entendre que** + *subjunctive* = insist/intend (`J’entends qu’on me respecte` = I expect/insist on being respected).\n- **supposer que / admettre que** + *indicative* = presume likely or acknowledge a fact (`Je suppose qu’il a fini`); + *subjunctive* = set up an unverified hypothesis (`Supposons qu’il ait tort` / `Admettons qu’elle refuse`).',
          'Certains verbes changent radicalement de sens selon le mode de la subordonnée :\n- **dire que** + *indicatif* = rapporter un propos (`Elle dit que tout est prêt`) ; + *subjonctif* = transmettre un ordre (`Dis-lui qu’il attende`).\n- **entendre que** + *indicatif* = apprendre par ouï-dire ; + *subjonctif* = exiger, avoir la volonté ferme (`La direction entend que les règles soient appliquées`).\n- **supposer que / admettre que** + *indicatif* = juger probable ou reconnaître un fait ; + *subjonctif* = poser une pure hypothèse de travail (`Supposons un instant qu’il dise vrai`).',
        ),
        {
          table: {
            head: [b('Verb', 'Verbe'), b('With Indicative', 'Avec indicatif'), b('With Subjunctive', 'Avec subjonctif')],
            rows: [
              ['dire que / écrire que', b('state a fact', 'rapporter un fait'), b('convey an order/request', 'transmettre une injonction')],
              ['entendre que', b('hear / learn that', 'apprendre que'), b('insist / expect that', 'exiger fermement que')],
              ['supposer que / admettre que', b('think likely / concede fact', 'présumer / concéder un fait'), b('entertain a pure hypothesis', 'poser une simple hypothèse')],
              ['comprendre que', b('grasp a fact', 'saisir une réalité'), b('find natural / empathize with', 'trouver légitime que')],
            ],
          },
          ex: [
            ['Je comprends parfaitement qu’il hésite encore, mais je constate qu’il n’a pas encore répondu.', 'I completely understand his still hesitating (empathy), though I note he hasn’t replied yet (fact).'],
            ['L’État entend que ce texte soit appliqué sans délai.', 'The State insists that this law be enforced without delay.'],
          ],
        },
      ),
      tip(
        b('Prétendre que & comprendre que: two subtle traps', 'Prétendre que et comprendre que : deux nuances fines'),
        b(
          '**Prétendre que** usually takes the **indicative** even when the speaker doubts the claim (`Il prétend qu’il ignore tout` = he claims to know nothing). It only takes the **subjunctive** when *prétendre* means *to intend / aspire to* (`Elle prétend que son œuvre survive`). With **comprendre que**, use the **indicative** for *intellectual discovery* (`J’ai compris qu’il mentait`) and the **subjunctive** for *empathy / acceptance* (`Je comprends qu’il soit déçu`).',
          '**Prétendre que** (affirmer à tort ou sans preuve) se construit normalement avec l’**indicatif** (`Il prétend qu’il était absent`) ; il ne prend le **subjonctif** que s’il signifie *exiger / viser à*. Quant à **comprendre que**, il prend l’**indicatif** pour une *prise de conscience* (`J’ai compris qu’il fallait agir`) et le **subjonctif** pour l’*indulgence affective* (`Je comprends que cela vous blesse`).',
        ),
      ),
      flash(
        b('Modal pivots in C2 prose', 'Bascules modales en français C2'),
        [
          ['Dis-lui qu’il vienne.', b('Tell him to come. (order → subj.)', 'Injonction transmise → subjonctif')],
          ['J’entends qu’on respecte ce délai.', b('I insist this deadline be respected.', 'Exigence ferme → subjonctif')],
          ['Supposons qu’elle refuse.', b('Suppose (just hypothetically) she refuses.', 'Hypothèse pure → subjonctif')],
          ['Je comprends qu’il soit inquiet.', b('I understand his being worried (empathy).', 'Empathie / légitimité → subjonctif')],
          ['Il prétend qu’il a tout vu.', b('He claims he saw everything.', 'Allégation → indicatif')],
        ],
      ),
      mc(
        P.best,
        [
          'soit',
          'est',
          'sera',
          'fut',
        ],
        {
          fr: 'Dans sa note interne, la présidente entend fermement que la procédure ___ respectée à la lettre.',
          explain: b('Here entendre que means "to insist/require", which triggers the subjunctive (soit).', 'Ici, entendre que signifie « exiger fermement » : le subjonctif (soit) est obligatoire.'),
        },
      ),
      sort(
        b('Classify each sentence by what the chosen mood communicates.', 'Classez chaque phrase selon le sens produit par le mode choisi.'),
        [b('Fact / Allegation (Indicative)', 'Fait / Allégation (Indicatif)'), b('Order / Empathy / Pure Hypothesis (Subjunctive)', 'Ordre / Empathie / Hypothèse (Subjonctif)')],
        [
          ['Il écrit que la réunion aura lieu mardi.', 0],
          ['Écris-lui qu’il vienne mardi sans faute.', 1],
          ['J’ai soudain compris qu’il nous cachait la vérité.', 0],
          ['Je comprends très bien qu’il nous en veuille encore.', 1],
          ['Il prétend qu’il n’avait pas reçu la convocation.', 0],
          ['Admettons un instant que cette hypothèse se vérifie.', 1],
        ],
      ),
      gap(
        P.complete,
        'Paul prétend qu’il ___ (connaître, indicatif) le dossier, mais supposons un instant qu’il ___ (faire, subjonctif) erreur : dites-lui qu’il ___ (vérifier, subjonctif) les chiffres avant la séance, car je comprends qu’il ___ (vouloir, subjonctif) convaincre vite.',
        [['connaît'], ['fasse'], ['vérifie'], ['veuille']],
        {
          choices: [
            ['connaît', 'connaisse'],
            ['fasse', 'fait'],
            ['vérifie', 'vérifiera'],
            ['veuille', 'veut'],
          ],
          explain: b('prétendre (allegation) → connaît; supposons (hypothesis) → fasse; dites-lui que (order) → vérifie; comprendre (empathy) → veuille.', 'prétendre → indicatif ; supposons → subjonctif ; dites-lui que (ordre) → subjonctif ; comprendre (empathie) → subjonctif.'),
        },
      ),
      pairs(
        P.match,
        [
          ['Dis-lui que le train part à huit heures.', b('Tell him the train leaves at eight. (fact)', 'Information transmise (indicatif)')],
          ['Dis-lui qu’il prenne le train de huit heures.', b('Tell him to take the eight o’clock train. (order)', 'Injonction transmise (subjonctif)')],
          ['J’admets qu’il a eu raison sur ce point.', b('I acknowledge he was right on this point. (conceded fact)', 'Fait reconnu réel (indicatif)')],
          ['Admettons qu’il ait eu raison : qu’en déduire ?', b('Suppose for the sake of argument he was right… (hypothesis)', 'Hypothèse posée pour raisonner (subjonctif)')],
        ],
      ),
      ord(
        P.order,
        'Je comprends fort bien que cette décision suscite quelque réticence.',
        {
          tr: 'I understand very well that this decision gives rise to some reluctance.',
          extra: ['suscitera'],
          explain: b('Empathic comprendre que ("I find it understandable that") takes the subjunctive (suscite).', 'Comprendre au sens de « trouver naturel/légitime » appelle le subjonctif.'),
        },
      ),
      dlg(
        b('In a legal chambers discussion', 'Échange en cabinet juridique'),
        b('Two partners examine a witness statement and set instructions for an associate.', 'Deux associés analysent une déclaration et donnent une consigne à leur collaborateur.'),
        [['Maître Delacroix', 'f'], ['Maître Renaud', 'm']],
        [
          [0, 'Le témoin prétend qu’il n’a jamais signé ce protocole. Tu le crois ?', 'The witness claims he never signed this agreement. Do you believe him?'],
          [1, {
            options: [
              'Franchement non, mais admettons un instant qu’il dise la vérité : même dans ce cas, le courriel suivant prouve son accord.',
              'Franchement non, mais admettons un instant qu’il dit la vérité pour faire une hypothèse.',
              'Le témoin prétend qu’il n’ait jamais signé ce protocole.',
            ],
            explain: b('Prétendre (claim) uses indicative (a signé); admettons que (pure working hypothesis) uses subjunctive (dise).', 'Prétendre (alléguer) garde l’indicatif ; admettons que (hypothèse pure) appelle le subjonctif.'),
          }],
          [0, 'Très bien. Que fait-on par rapport à notre collaborateur avant l’audience de jeudi ?', 'Very well. What should we tell our associate before Thursday’s hearing?'],
          [1, {
            options: [
              'Écris-lui qu’il rassemble toutes les pièces originales ce soir : le cabinet entend que le dossier soit irréprochable.',
              'Écris-lui qu’il rassemble… le cabinet entend que le dossier est irréprochable.',
              'Écris-lui qu’il rassemblera toutes les pièces comme un ordre.',
            ],
            explain: b('Both écrire que (conveying an instruction) and entendre que (insisting) require the subjunctive (rassemble, soit).', 'Écrire que (injonction) et entendre que (exigence) demandent tous deux le subjonctif.'),
          }],
        ],
      ),
    ],
    [
      b('Dire que and écrire que take the indicative for reported facts and the subjunctive for transmitted orders.', 'Dire que et écrire que prennent l’indicatif pour un constat rapporté, et le subjonctif pour un ordre transmis.'),
      b('Entendre que + subjunctive means "to insist/intend that"; supposer / admettre que + subjunctive sets up an unverified hypothesis.', 'Entendre que + subjonctif signifie « exiger que » ; supposer / admettre que + subjonctif pose une pure hypothèse.'),
      b('Comprendre que switches from indicative (factual realization) to subjunctive (empathy/finding a reaction natural).', 'Comprendre que passe de l’indicatif (découverte d’un fait) au subjonctif (empathie ou légitimation).'),
    ],
    [
      ['une injonction', b('an order, directive', 'un ordre précis à exécuter')],
      ['une allégation', b('an unverified claim, allegation', 'affirmation avancée sans preuve établie')],
      ['entendre que (+ subj.)', b('to insist / expect that', 'exiger fermement que')],
      ['une réticence', b('reluctance, hesitancy', 'réserve ou hésitation devant une action')],
    ],
  ),

  lesson(
    C,
    2,
    ['le-fait-que-and-fronted-que', 'le-fait-que-et-que-en-tete'],
    b('Le fait que, il semble que & fronted Que…', 'Le fait que, il semble que et Que… en tête de phrase'),
    b('Know when le fait que prefers indicative vs subjunctive—and why a fronted Que… clause always forces the subjunctive.', 'Savoir quand le fait que choisit l’indicatif ou le subjonctif, et pourquoi « Que… » en tête impose toujours le subjonctif.'),
    [
      b('Use indicative vs subjunctive after le fait que to signal established fact vs nuanced framing', 'Distinguer constat brut (indicatif) et mise en perspective (subjonctif) après le fait que'),
      b('Apply the ironclad rule of fronted subject clauses: Que + subjunctive… even for undeniable facts', 'Appliquer la règle absolue de la complétive sujet en tête : Que + subjonctif… même pour un fait avéré'),
      b('Contrast il semble que (+ subjunctive), il me semble que (+ indicative), and il paraît que (+ indicative)', 'Distinguer il semble que (+ subjonctif), il me semble que (+ indicatif) et il paraît que (+ indicatif)'),
    ],
    13,
    [
      card(
        b('Subjective framing, fronted Que…, and seeming verbs', 'Mise en perspective, Que… en tête et verbes d’apparence'),
        b(
          'Three areas test true C2 mastery:\n1. **Fronted `Que…` subject clause → ALWAYS Subjunctive!** Even when stating an undeniable truth, pulling a *que*-clause to the very front of the sentence forces the **subjunctive**: `Qu’il soit compétent ne fait aucun doute` (NEVER « *Qu’il est compétent ne fait…* »).\n2. **`Le fait que…`**: accepts **both moods** with a subtle nuance—**subjunctive** (most frequent in formal C1/C2 when treating the fact as a premise/theme: `Le fait qu’il ait refusé nous étonne`), **indicative** when emphasizing raw verified reality (`Le fait qu’il a signé ce matin clôt le débat`).\n3. **`Il semble que` vs `Il me semble que`**: bare **il semble que** (impersonal uncertainty) calls for the **subjunctive** (`Il semble qu’il y ait erreur`), while **il me semble que** (personal impression/conviction) prefers the **indicative** (`Il me semble qu’il a raison`). **Il paraît que** (*rumour has it / apparently*) always takes the **indicative**.',
          'Trois lieux révèlent une maîtrise authentiquement C2 :\n1. **`Que…` sujet en tête de phrase → TOUJOURS subjonctif !** Même si le fait est incontestable, placer la complétive en tête impose le **subjonctif** : `Qu’il soit innocent ne fait aucun doute` (jamais *Qu’il est innocent*).\n2. **`Le fait que…`** admet les deux modes avec nuance : le **subjonctif** quand on commente l’idée (`Le fait qu’il ait hésité s’explique`), l’**indicatif** pour souligner la matérialité brute du fait (`Le fait qu’il a déjà payé suffit`).\n3. **`Il semble que` vs `Il me semble que`** : sans pronom personnel, **il semble que** appelle le **subjonctif** (`Il semble qu’elle soit partie`) ; avec un pronom (`il me semble que`), l’opinion personnelle privilégie l’**indicatif** (`Il me semble qu’il pleut`). **Il paraît que** prend toujours l’**indicatif**.',
        ),
        {
          table: {
            head: [b('Structure', 'Structure'), b('Mood', 'Mode'), b('Reason / Nuance', 'Nuance')],
            rows: [
              ['Que + clause (at sentence start)…', b('Subjunctive (mandatory)', 'Subjonctif obligatoire'), 'Even for a 100% real fact!'],
              ['Le fait que…', b('Subj. (theme) / Ind. (fact)', 'Subj. (thème) / Ind. (réalité)'), 'Theme vs attested fact'],
              ['Il semble que… (impersonal)', b('Subjunctive (standard)', 'Subjonctif'), 'Uncertain appearance'],
              ['Il me semble que… (personal)', b('Indicative (usual)', 'Indicatif'), 'Personal judgment / impression'],
              ['Il paraît que…', b('Indicative (always)', 'Indicatif toujours'), 'Reported rumour / hearsay'],
            ],
          },
          ex: [
            ['Que cette œuvre ait traversé les siècles témoigne de sa singularité.', 'That this work has endured across the centuries testifies to its uniqueness.'],
            ['Il semble qu’il y ait un malentendu, même s’il me semble que la consigne était claire.', 'There seems to be a misunderstanding, even though it seems to me the instruction was clear.'],
          ],
        },
      ),
      trap(
        b('Le fait que + est vs soit — and never drop the subjunctive at sentence start!', 'Ne laissez jamais l’indicatif après Que… en tête !'),
        b(
          'Even if a clause asserts certainty (`is certain`, `is undeniable`, `proves`), when **Que…** opens the sentence as subject, French grammar strictly requires the **subjunctive**: write **Qu’elle ait réussi ne surprend personne**, NEVER « *Qu’elle a réussi ne surprend personne* ». (In contrast, *C’est un fait qu’elle a réussi* keeps the indicative because *Que…* is no longer fronted.)',
          'Même lorsque le verbe principal affirme une certitude (*est évident, ne fait aucun doute, prouve*), **Que…** en position de sujet initial impose absolument le **subjonctif** : **Qu’elle ait triomphé ne surprend guère** (jamais *Qu’elle a triomphé ne surprend guère*).',
        ),
      ),
      flash(
        b('C2 mood distinctions', 'Distinctions modales C2'),
        [
          ['Qu’il soit sincère ne fait aucun doute.', b('That he is sincere is beyond doubt. (fronted → subj.)', 'Complétive sujet en tête → subjonctif')],
          ['Il semble qu’il y ait un retard.', b('It seems there is a delay. (impersonal → subj.)', 'Apparence impersonnelle → subjonctif')],
          ['Il me semble qu’il a raison.', b('It seems to me he is right. (opinion → ind.)', 'Jugement personnel → indicatif')],
          ['Il paraît que le musée rouvre.', b('Apparently the museum is reopening. (hearsay → ind.)', 'Ouï-dire → indicatif obligatoire')],
          ['Le fait qu’il ait écrit ce texte…', b('The fact that he wrote this text… (theme → subj.)', 'Fait thématisé / commenté → subjonctif')],
        ],
      ),
      mc(
        P.form,
        [
          'soit',
          'est',
          'sera',
          'fut',
        ],
        {
          fr: 'Que la réforme ___ indispensable à long terme ne fait plus guère de doute parmi les experts.',
          explain: b('A fronted Que… subject clause ALWAYS takes the subjunctive (soit), even when the main clause expresses certainty.', 'La complétive sujet placée en tête de phrase (Que…) exige toujours le subjonctif (soit).'),
        },
      ),
      mc(
        P.form,
        [
          'ait oublié',
          'a oublié',
          'avait oublié',
          'oubliera',
        ],
        {
          fr: 'Tiens, il est déjà neuf heures dix : il semble bien que notre invité ___ notre rendez-vous, même s’il me semble qu’il avait noté la date.',
          explain: b('Bare impersonal il semble que calls for the subjunctive (ait oublié), contrasting with personal il me semble que + indicative.', 'Il semble que (impersonnel) demande le subjonctif (ait oublié), contrairement à il me semble que (+ indicatif).'),
        },
      ),
      gap(
        P.complete,
        '___ (Qu’il ait / Qu’il a) commis une erreur est indéniable, mais il paraît qu’il ___ (s’est / se soit) excusé ce matin. Quant à moi, il me semble qu’il ___ (mérite / mérite-t-il) une seconde chance, car le fait qu’il ___ (ait reconnu / reconnaît) ses torts compte.',
        [['Qu’il ait'], ['s’est'], ['mérite'], ['ait reconnu']],
        {
          choices: [
            ['Qu’il ait', 'Qu’il a'],
            ['s’est', 'se soit'],
            ['mérite', 'mérite-t-il'],
            ['ait reconnu', 'reconnaît'],
          ],
          explain: b('Fronted Que → subjunctive (Qu’il ait); il paraît que → indicative (s’est); il me semble que → indicative (mérite); thematic le fait que → subjunctive (ait reconnu).', 'Que en tête → subjonctif ; il paraît que → indicatif ; il me semble que → indicatif ; le fait que thématisé → subjonctif.'),
        },
      ),
      ord(
        P.order,
        'Que vous ayez pris ce risque témoigne d’un réel courage.',
        {
          tr: 'That you took this risk testifies to genuine courage.',
          extra: ['avez'],
          explain: b('Fronted subject clause Que vous ayez pris… must take the subjunctive, never avez.', 'En tête de phrase, la complétive sujet impose ayez pris (et non avez pris).'),
        },
      ),
      sort(
        b('Sort by whether the expression primarily calls for Subjunctive or Indicative.', 'Classez chaque locution selon le mode qu’elle appelle prioritairement.'),
        [b('Subjunctive', 'Subjonctif'), b('Indicative', 'Indicatif')],
        [
          ['Que… (sujet en tête de phrase)', 0],
          ['Il paraît que…', 1],
          ['Il semble que… (impersonnel)', 0],
          ['Il me semble que… (opinion personnelle)', 1],
          ['Il est indubitable que… (affirmatif)', 1],
          ['Le fait que… (commenté comme thème)', 0],
        ],
      ),
      dlg(
        b('Checking a translation manuscript', 'Relecture d’une traduction'),
        b('Two editors review a page of a philosophical essay.', 'Deux éditeurs relisent les épreuves d’un essai philosophique.'),
        [['Sophie', 'f'], ['Luc', 'm2']],
        [
          [0, 'Regarde la première phrase de la page douze : « Qu’Aristote a influencé toute cette tradition reste manifeste. » Ça te choque ?', 'Look at the first sentence on page twelve: "Qu’Aristote a influencé…" Does that strike you as wrong?'],
          [1, {
            options: [
              'Oui, absolument : dès que « Que… » ouvre la phrase comme sujet, il faut écrire « Qu’Aristote ait influencé… », même pour une évidence historique !',
              'Non, comme c’est un fait historique indiscutable, l’indicatif « a influencé » est préférable en tête de phrase.',
              'Il faudrait plutôt écrire « Il paraît qu’Aristote ait influencé… ».',
            ],
            explain: b('Fronted subject Que… overrides factual certainty and demands the subjunctive (ait influencé).', 'La position en tête de phrase prime sur la certitude du fait : le subjonctif (ait influencé) est impératif.'),
          }],
          [0, 'Bien vu ! Et juste en dessous, l’auteur écrit : « Il me semble qu’il y a là un paradoxe, bien qu’il semble que personne ne l’ait relevé. »', 'Good catch! And right below, the author writes: "Il me semble qu’il y a là un paradoxe, bien qu’il semble que personne ne l’ait relevé."'],
          [1, {
            options: [
              'Cette alternance est parfaite : « il me semble que » à l’indicatif pour son opinion personnelle, puis « il semble que » au subjonctif après « bien que ».',
              'Il vaudrait mieux mettre « il me semble qu’il y ait » et « il paraît que personne ne l’a relevé ».',
              'Les deux devraient être au subjonctif par symétrie.',
            ],
            explain: b('Il me semble que + indicative (personal judgment) vs il semble que + subjunctive is textbook C2 finesse.', 'L’opposition entre il me semble que (+ indicatif) et il semble que (+ subjonctif) est d’une grande finesse.'),
          }],
        ],
      ),
    ],
    [
      b('A fronted Que… subject clause ALWAYS takes the subjunctive, even when stating an unquestionable fact.', 'Toute complétive sujet placée en tête (Que…) prend obligatoirement le subjonctif, même pour un fait certain.'),
      b('Le fait que favours the subjunctive when treated as a theme/comment, and the indicative when stressing attested material fact.', 'Le fait que privilégie le subjonctif pour un fait commenté et l’indicatif pour un constat matériel brut.'),
      b('Contrast il semble que (+ subjunctive) with il me semble que (+ indicative) and il paraît que (+ indicative).', 'Distinguez il semble que (+ subjonctif), il me semble que (+ indicatif) et il paraît que (+ indicatif).'),
    ],
    [
      ['indubitable', b('undeniable, beyond doubt', 'qui ne peut être mis en doute')],
      ['manifeste', b('obvious, patent', 'évident, visible aux yeux de tous')],
      ['les épreuves (édition)', b('proofs (galley proofs)', 'tirage d’essai avant impression définitive')],
      ['par ouï-dire', b('by hearsay', 'd’après ce qu’on a entendu raconter')],
    ],
  ),

  lesson(
    C,
    3,
    ['conjunctions-double-mood-c2', 'locutions-conjonctives-a-double-mode'],
    b('De sorte que, jusqu’à ce que & tout… que', 'De sorte que, jusqu’à ce que et tout… que : double mode'),
    b('Separate intended aim from realized consequence after de sorte que, de manière que, and jusqu’à ce que.', 'Distinguer intention visée et conséquence accomplie après de sorte que, de manière que et jusqu’à ce que.'),
    [
      b('Contrast intention (subjunctive) with actual result (indicative) after de sorte que, de façon que, and de manière que', 'Séparer le but visé (subjonctif) et la conséquence réelle (indicatif) après de sorte que, de façon que et de manière que'),
      b('Understand when jusqu’à ce que takes the subjunctive (anticipation/aim) vs rare literary indicative (past fact)', 'Comprendre jusqu’à ce que au subjonctif (courant/attente) face au rare indicatif littéraire (fait accompli)'),
      b('Control mood, agreement, and punctuation in tout + adjective + que (tout brillant qu’il est / soit)', 'Maîtriser mode et accord dans tout + adjectif + que (tout brillant qu’il est / soit)'),
    ],
    13,
    [
      card(
        b('Purpose vs consequence: one conjunction, two worlds', 'But visé ou résultat effectif : deux mondes'),
        b(
          'With **de sorte que**, **de façon (à ce) que**, and **de manière (à ce) que**, mood tells the reader whether an outcome is **intended** or **actually achieved**:\n- **Subjunctive = Aim / Goal** (*so that / in order that*): `Agissons de sorte que chacun puisse s’exprimer` (we are acting with that goal in mind).\n- **Indicative = Observed Consequence** (*with the result that*): `Il a parlé très calmement, de sorte que la salle s’est apaisée` (result actually happened!).\n\nTwo further C2 subtleties:\n- **Tout + adjective + que**: despite *bien que* taking only the subjunctive, **tout… que** (*however + adj.*) traditionally takes the **indicative** (stressing real existence: `Tout lucide qu’il est…`), though modern C2 prose also accepts the **subjunctive** (`Tout lucide qu’il soit…`). Note that *tout* stays invariable before a masculine or vowel-initial feminine adjective, yet agrees before a consonant-initial feminine adjective: **toute brillante qu’elle est**!\n- **Jusqu’à ce que**: takes the **subjunctive** by default (`Attendez jusqu’à ce qu’il revienne`), and only rarely the **indicative** in classical narratives for a past event regarded purely as a temporal milestone (`Il attendit jusqu’à ce que la nuit tomba`).',
          'Après **de sorte que**, **de façon que** et **de manière que**, le mode tranche entre l’**intention** et le **résultat accompli** :\n- **Subjonctif = But visé** : `Rédigez le texte de sorte qu’il soit lisible par tous.`\n- **Indicatif = Conséquence constatée** : `Le texte fut rédigé clairement, de sorte que chacun l’a compris.`\n\nDeux autres subtilités C2 :\n- **Tout + adjectif + que** accepte l’**indicatif** (classique, insistant sur la réalité) comme le **subjonctif** (moderne). Attention à l’accord de *tout* devant un adjectif féminin commençant par une consonne : **toute savante qu’elle est**, mais **tout habile qu’elle soit**.\n- **Jusqu’à ce que** exige le **subjonctif** en français contemporain (`Patientons jusqu’à ce que la décision tombe`), le passé simple à l’indicatif restant un archaïsme littéraire.',
        ),
        {
          table: {
            head: [b('Conjunction', 'Locution'), b('Indicative sense', 'Sens à l’indicatif'), b('Subjunctive sense', 'Sens au subjonctif')],
            rows: [
              ['de sorte que / de façon que', b('with the result that (fact)', 'conséquence réelle constatée'), b('in order that (intended aim)', 'but recherché, souhaité')],
              ['de manière que', b('such that it actually…', 'conséquence de fait'), b('in a way aimed at…', 'finalité poursuivie')],
              ['tout + adj. + que', b('real concessive quality', 'qualité avérée (classique)'), b('concessive nuance', 'concession nuancée (moderne)')],
              ['si ce n’est que / sauf que', b('factual exception (ind.)', 'exception réelle (indicatif)'), b('— (never subjunctive)', '— (jamais subjonctif)')],
            ],
          },
          ex: [
            ['Elle a réorganisé les archives de manière que chacun retrouve ses dossiers en un clic.', 'She reorganized the archives with the goal that everyone finds their files in one click (aim: subjunctive).'],
            ['Elle a si bien classé les archives de manière que tout le service gagne un temps précieux.', 'She sorted the archives so well that the whole department saves valuable time (actual result: indicative).'],
          ],
        },
      ),
      exam(
        b('Le piège des conjonctions qui n’admettent JAMAIS le subjonctif', 'Conjunctions that NEVER take the subjunctive'),
        b(
          'Even at C2, some learners over-use the subjunctive out of caution. Remember: **après que** (*after*, despite *avant que*!), **tandis que / alors que**, **à mesure que**, **au point que**, and **si ce n’est que** take the **indicative** (or conditional) only. Save the subjunctive for genuine aim, uncertainty, or concession.',
          'Par excès de prudence, on glisse parfois des subjonctifs fautifs. Rappel C2 : **après que**, **tandis que**, **à mesure que**, **au point que** et **si ce n’est que** prennent l’**indicatif** (ou le conditionnel), jamais le subjonctif.',
        ),
      ),
      mc(
        P.best,
        [
          'puisse',
          'peut',
          'pourra',
          'a pu',
        ],
        {
          fr: 'Veuillez disposer les dossiers sur l’étagère de sorte que chacun ___ y accéder dès demain matin.',
          explain: b('Veuillez disposer expresses an instruction with a future goal ("so that everyone may access them"), requiring the subjunctive puisse.', 'L’impératif Veuillez disposer exprime un but visé, ce qui impose le subjonctif (puisse).'),
        },
      ),
      pairs(
        P.match,
        [
          ['Il a agi de façon que la paix soit préservée.', b('He acted so as to preserve peace. (aim)', 'But visé (subjonctif)')],
          ['Il a agi de façon que la paix fut préservée.', b('He acted in such a way that peace was preserved. (result)', 'Résultat effectif (indicatif)')],
          ['Toute brillante qu’elle est…', b('Brilliant though she may be… (fem. consonant agreement)', 'Accord de toute devant consonne féminine')],
          ['Tout admirable qu’elle soit…', b('Admirable though she is… (invariable before vowel)', 'Tout invariable devant voyelle féminine')],
        ],
      ),
      gap(
        P.complete,
        'L’oratrice a structuré son exposé de manière qu’on en ___ (saisir, subjonctif) d’emblée la thèse ; ___ (toute / tout) rigoureuse qu’elle ___ (est / soit) avec son auditoire, elle a maintenu l’attention jusqu’à ce que la séance ___ (se clore, subjonctif), si ce n’est que le débat final ___ (a manqué / ait manqué) de temps.',
        [['saisisse'], ['toute'], ['est'], ['se close'], ['a manqué']],
        {
          choices: [
            ['saisisse', 'saisissait'],
            ['toute', 'tout'],
            ['est', 'être'],
            ['se close', 'se clôt'],
            ['a manqué', 'ait manqué'],
          ],
          explain: b('Aim = saisisse (subj.); fem. consonant rigoureuse → toute; jusqu’à ce que = se close (subj.); si ce n’est que = indicative (a manqué).', 'But = saisisse ; toute devant consonne féminine (rigoureuse) ; jusqu’à ce que = se close ; si ce n’est que = indicatif (a manqué).'),
        },
      ),
      ord(
        P.order,
        'Il s’expliqua clairement de sorte que tout malentendu se dissipa.',
        {
          tr: 'He explained himself clearly, with the result that every misunderstanding cleared up.',
          extra: ['dissipât'],
          explain: b('Past completed result (passé simple): de sorte que takes the indicative (se dissipa).', 'Résultat effectif dans le passé : de sorte que prend l’indicatif (se dissipa).'),
        },
      ),
      mc(
        P.spelling,
        [
          'Tout ingénieuse que soit cette solution, elle demeure trop fragile.',
          'Toute ingénieuse que soit cette solution, elle demeure trop fragile.',
          'Tout ingénieuse qu’elle puisse être, malgré qu’elle demeure fragile.',
          'Toute ingénieuses que soient cette solution, elle demeure trop fragile.',
        ],
        {
          fr: 'Choisissez l’orthographe exacte devant un adjectif féminin commençant par une voyelle.',
          explain: b('Before a vowel or mute h (ingénieuse), tout remains invariable (Tout ingénieuse), whereas before a feminine consonant it agrees (Toute brillante).', 'Devant un adjectif féminin commençant par une voyelle (ingénieuse), tout reste invariable : Tout ingénieuse.'),
        },
      ),
      write(
        b('Write a C2 analytical paragraph with double-mood precision (55–85 words)', 'Rédigez un paragraphe d’analyse C2 (55–85 mots)'),
        b('Write 55–85 words analysing a delicate negotiation or artistic project. Include: 1) de sorte que or de manière que (showing either clear aim with subjunctive OR achieved outcome with indicative), 2) tout + adjective + que (properly agreed), and 3) one verb from Lesson 1 or 2 (le fait que, il semble que, ou Que… en tête).', 'Rédigez 55 à 85 mots analysant une négociation délicate ou un projet artistique en incluant : 1) de sorte que ou de manière que (but au subjonctif ou résultat à l’indicatif), 2) tout + adjectif + que correctement accordé, et 3) le fait que, il semble que ou Que… en tête de phrase.'),
        55,
        85,
        [
          b('Use de sorte que / de manière que with matching mood (aim vs outcome)', 'Employer de sorte que / de manière que au mode adéquat (but ou résultat)'),
          b('Agree tout + adjective + que properly (consonant vs vowel rule)', 'Accorder correctement tout + adjectif + que (consonne vs voyelle)'),
          b('Include Que… en tête, le fait que, or il semble que with exact mood', 'Intégrer Que… en tête, le fait que ou il semble que au bon mode'),
        ],
        'Que cette négociation ait abouti en moins d’une semaine surprend encore les observateurs. Toute complexe que paraissait l’équation initiale, les médiateurs ont réparti la parole de sorte que chaque délégation puisse formuler ses priorités sans heurt. Il semble désormais que le calendrier tienne, si ce n’est que deux clauses annexes attendent encore une signature définitive.',
        { phrases: ['Que cette négociation ait', 'Toute complexe que', 'de sorte que', 'Il semble', 'si ce n’est que'] },
      ),
    ],
    [
      b('After de sorte que, de façon que, and de manière que: use the subjunctive for intended aim and the indicative for achieved result.', 'Après de sorte que, de façon que et de manière que, le subjonctif exprime le but visé et l’indicatif le résultat constaté.'),
      b('In tout + adjective + que, tout agrees only before a feminine consonant (toute rigoureuse), staying tout before a vowel or h muet (tout habile).', 'Dans tout + adjectif + que, tout ne s’accorde que devant une consonne féminine (toute rigoureuse), jamais devant voyelle (tout habile).'),
      b('Keep si ce n’est que, tandis que, après que, and à mesure que strictly in the indicative.', 'Gardez si ce n’est que, tandis que, après que et à mesure que à l’indicatif.'),
    ],
    [
      ['de sorte que', b('so that (subj. = aim; ind. = result)', 'afin que (+ subj.) / si bien que (+ ind.)')],
      ['se dissiper', b('to clear up, vanish', 'disparaître progressivement (malentendu, brume)')],
      ['sans heurt', b('smoothly, without friction', 'sans conflit ni secousse')],
      ['si ce n’est que', b('except that, save that (+ ind.)', 'sauf que, à cela près que (+ indicatif)')],
    ],
  ),
];

export default lessons;
