import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dict, dlg, exam, flash, gap, hear, lesson, mc, ord, pairs, say, sort, tip, trap } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'The final third of TEF Listening (Comprehension Orale) tests C2 mastery: rapid cultural commentary, understated irony (litotes), elliptical studio banter, dense academic podcasts, and sustained focus across 40 single-play items. This course trains you to decode subtle implicit stances at full broadcast speed and maintain peak accuracy through question 40.',
    'Le dernier tiers de la Compréhension Orale du TEF évalue le niveau C2 : chroniques culturelles rapides, litotes et ironie feutrée, échanges elliptiques de studio, podcasts denses et endurance sur 40 questions à écoute unique. Ce cours entraîne votre oreille à saisir chaque sous-entendu à plein débit jusqu’à la dernière question.',
  ),
  outcomes: [
    b('Decode French understatement (litote), restrained irony, and rapid cultural wit in fast media chronicles', 'Décoder litotes, ironie feutrée et traits d’esprit dans les chroniques culturelles rapides'),
    b('Track elliptical studio crossfire and implicit cause-effect links without explicit connectors', 'Suivre les répliques elliptiques de débat et les liens logiques implicites sans connecteur appuyé'),
    b('Maintain concentration and rapid distractor elimination across high-density 40-item single-play sessions', 'Maintenir concentration et tri rapide des pièges jusqu’aux dernières questions en écoute unique'),
    b('Synthesize complex multi-speaker policy and academic broadcasts under 40-50 second exam timing', 'Synthétiser des débats abstraits à plusieurs voix sous contrainte de 40 à 50 secondes'),
  ],
};

const C = 'tef26-co-18';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['tef26-co-18-l1-rapid-wit-litotes', 'tef26-co-18-l1-esprit-rapide-et-litotes'],
    b('Rapid cultural wit, litotes & restrained irony', 'Esprit rapide, litotes et ironie feutrée'),
    b('Spot when a fast-speaking cultural critic praises with faint words or masks sharp skepticism behind polite understatement.', 'Repérer quand un chroniqueur masque une critique vive derrière une formule mesurée ou une litote élégante.'),
    [
      b('Understand how C2 listening items appear inside the 2026 40-question TEF CO format', 'Comprendre comment les items C2 s’insèrent dans le format TEF CO 2026 à 40 questions'),
      b('Distinguish genuine praise from polished understatement (on a connu plus..., laisse songeur)', 'Distinguer l’éloge sincère de la réserve ironique (on a connu plus..., laisse songeur)'),
      b('Infer a reviewer’s real verdict from intonation, qualifiers, and concessions', 'Déduire le verdict réel d’un critique grâce aux modélisateurs et aux concessions'),
    ],
    12,
    [
      exam(
        b('TEF CO C2 (NCLC 11-12): the final gear of the 40-question tunnel', 'TEF CO C2 (NCLC 11-12) : le dernier palier du parcours à 40 questions'),
        b(
          'In the **modernized 2026 TEF Listening test (40 MCQs / 40 min, single play, zero penalty)**, questions 30 to 40 push **C1-C2 speed and nuance** (targeting **600-699** on the 0-699 scale). Speakers no longer signal disagreement with blunt words like *nul* or *faux*: they rely on **litotes** (*on a connu plus audacieux*), polite hedges (*un tant soit peu*), and rapid wit. Answer every item calmly, even if a phrase flies past in half a second.',
          'Dans le **TEF CO modernisé (40 QCM en 40 min, écoute unique, zéro point négatif)**, les questions 30 à 40 testent le **débit et la finesse C1-C2** (plage **600-699**). Les locuteurs n’attaquent plus frontalement : ils manient la **litote** (*on a connu plus audacieux*), l’atténuation (*un tant soit peu*) et l’esprit mordant. Ne laissez jamais une case vide.',
        ),
      ),
      card(
        b('How French broadcast irony works at C2 speed', 'Comment fonctionne l’ironie médiatique au niveau C2'),
        b(
          'A Francophone columnist rarely says *"Ce film est mauvais"*. Instead, listen for three **restrained downgrade signals**:\n1. **Litotes & negated positives**: *ce n’est pas franchement renversant*, *on ne peut pas dire qu’il brille par...*\n2. **Damning comparisons**: *on a connu plus inventif*, *disons que cela laisse songeur*\n3. **Concession before deflation**: *Certes, le geste est louable, à ceci près que le propos s’essouffle dès la dixième minute.*',
          'Un chroniqueur francophone dit rarement *« Ce film est mauvais »*. Repérez trois **signaux de réserve feutrée** :\n1. **Litote et négation atténuée** : *ce n’est pas franchement renversant*, *on ne peut pas dire qu’il brille par...*\n2. **Comparaison réductrice** : *on a connu plus inventif*, *disons que cela laisse songeur*\n3. **Concession puis chute** : *Certes, l’intention est louable, à ceci près que le récit s’essouffle vite.*',
        ),
        {
          ex: [
            ['Disons que cette exposition laisse un tant soit peu songeur.', b('Let us say this exhibition leaves one somewhat skeptical.', 'Formule polie pour juger une exposition décevante.')],
            ['On a connu plus sobre comme campagne de lancement.', b('We have seen more understated launch campaigns (meaning: it is loud/excessive).', 'Critique ironique d’un lancement tapageur.')],
          ],
        },
      ),
      flash(
        b('C2 understatement & media wit expressions', 'Expressions C2 de litote et d’esprit critique'),
        [
          ['laisser songeur', b('to leave one skeptical / doubtful', 'faire douter discrètement de la qualité ou du sérieux')],
          ['on a connu plus...', b('we have seen better / more... (understated criticism)', 'critique polie signifiant que cela manque de qualité')],
          ['force est de constater', b('one cannot help noting / it must be admitted', 'on est bien obligé de reconnaître un fait')],
          ['à tout prendre', b('all things considered', 'tout bien pesé, en prenant du recul')],
          ['ne pas manquer de sel', b('to be quite amusing / ironic / piquant', 'avoir quelque chose de savoureux ou d’ironique')],
          ['un tant soit peu', b('slightly / even remotely (often ironic)', 'un peu, ne serait-ce que légèrement')],
        ],
      ),
      hear(
        'On ne peut certes pas reprocher à cette nouvelle fresque historique de souffrir d’un excès de sobriété : entre fanfares incessantes et ralentis grandiloquents, le spectateur en prend plein les yeux. Quant au scénario, disons qu’il laisse un tant soit peu songeur tant les ficelles paraissent épaisses.',
        b('What is the film critic’s overall verdict on this historical epic?', 'Quel est le verdict global de la critique sur cette fresque historique ?'),
        [
          b('Visually excessive and weakened by an overly predictable, unconvincing script', 'Visuellement tapageuse et affaiblie par un scénario trop prévisible et peu convaincant'),
          b('Remarkably restrained in style with an unusually subtle screenplay', 'D’une grande sobriété visuelle et dotée d’un scénario très subtil'),
          b('Too quiet and visually minimal to hold the viewer’s attention', 'Trop discrète et minimaliste sur le plan visuel pour retenir l’attention'),
          b('Praised equally for its understated music and original plot twists', 'Saluée à la fois pour sa musique discrète et ses rebondissements inédits'),
        ],
        {
          voice: 'f',
          explain: b('"On ne peut pas reprocher... un excès de sobriété" ironically flags visual excess; "laisse un tant soit peu songeur" + "ficelles épaisses" critiques a heavy, predictable plot.', 'Dire qu’on ne lui reprochera pas « un excès de sobriété » dénonce le tapage, tandis que « laisse songeur » et « ficelles épaisses » pointent un scénario grossier.'),
        },
      ),
      hear(
        'Certes, ce manifeste sur la ville de demain se lit d’une traite grâce à une plume alerte, et l’on saluera le sens de la formule. Encore qu’on ait connu des thèses un brin plus étayées sur le plan chiffré : la démonstration s’évapore dès qu’on réclame un budget crédible.',
        b('How does the columnist assess the urban-planning manifesto?', 'Comment le chroniqueur évalue-t-il ce manifeste sur la ville ?'),
        [
          b('Stylistically lively and readable, yet lacking solid data and realistic budgeting', 'Écrit avec brio et agréable à lire, mais trop léger sur les chiffres et le financement'),
          b('Dry and unreadable despite an exhaustive financial breakdown', 'Aride et illisible malgré un chiffrage budgétaire extrêmement rigoureux'),
          b('Completely devoid of any writing flair or memorable phrasing', 'Totalement dépourvu de style et de formules marquantes'),
          b('Ready for immediate municipal adoption thanks to its detailed cost plan', 'Prêt à être appliqué tel quel grâce à la précision de son budget'),
        ],
        {
          voice: 'm',
          explain: b('He praises the lively prose ("plume alerte"), then undercuts the substance ("un brin plus étayées", "s’évapore dès qu’on réclame un budget").', 'Il salue la « plume alerte », puis ruine le fond (« un brin plus étayées », « la démonstration s’évapore » face au budget).'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The decision is ironically revealing or amusing given who announced it', 'Cette décision prend un tour assez piquant vu celui qui l’annonce'),
          b('The remark is tasteless and completely lacks humor', 'Cette remarque est fade et dépourvue du moindre intérêt'),
          b('The policy directly concerns salt-tax regulation', 'La mesure porte directement sur la fiscalité alimentaire'),
          b('The speaker intends to praise the minister’s flawless consistency', 'Le locuteur vante la cohérence parfaite du ministre'),
        ],
        {
          fr: 'Dans une chronique radio, que signifie « Le calendrier de cette annonce ne manque décidément pas de sel » ?',
          explain: b('"Ne pas manquer de sel" signals spicy irony or amusing contradiction.', '« Ne pas manquer de sel » souligne une ironie savoureuse dans la situation.'),
        },
      ),
      sort(
        b('Sort each broadcast comment into Genuine approval or Restrained irony / critique.', 'Classez chaque extrait : Approbation sincère ou Ironie / réserve feutrée.'),
        [b('Genuine approval', 'Approbation sincère'), b('Restrained irony / critique', 'Ironie / réserve feutrée')],
        [
          ['On a connu plus rigoureux comme enquête de terrain.', 1],
          ['Ce documentaire parvient sans emphase à renouveler le regard.', 0],
          ['Disons que la promesse initiale laisse quelque peu songeur.', 1],
          ['Force est de saluer une retenue rare sur ce sujet brûlant.', 0],
          ['On ne peut pas dire que la proposition brille par son originalité.', 1],
          ['À tout prendre, cette synthèse reste la plus solide de l’année.', 0],
        ],
      ),
      pairs(
        P.match,
        [
          ['une plume alerte', b('a brisk, engaging writing style', 'un style vif et agréable à lire')],
          ['les ficelles épaisses', b('clumsy, obvious plot tricks', 'des procédés narratifs grossiers et prévisibles')],
          ['s’essouffler', b('to run out of steam / lose momentum', 'perdre son élan en cours de route')],
          ['étayé(e)', b('well-supported with evidence', 'appuyé sur des preuves solides')],
          ['se garder bien de', b('to be careful not to (do something)', 'éviter soigneusement de faire quelque chose')],
        ],
      ),
      gap(
        P.completeText,
        'Son dernier essai laisse un peu ___ : si le style reste vif, la thèse manque d’arguments ___ ; ___ , on a connu plus convaincant.',
        [['songeur'], ['étayés'], ['à tout prendre']],
        {
          choices: [
            ['songeur', 'alerte', 'constater'],
            ['étayés', 'songeurs', 'épais'],
            ['à tout prendre', 'manquer de sel', 'se garder'],
          ],
          explain: b('Laisse un peu songeur (makes one skeptical), arguments étayés (well-supported), à tout prendre (all things considered).', '« Laisser songeur », « arguments étayés » et « à tout prendre » forment une critique C2 idiomatique.'),
        },
      ),
      ord(
        P.order,
        'On a connu des propositions plus audacieuses sur ce dossier.',
        {
          tr: b('We have seen bolder proposals on this issue.', 'On a connu des propositions plus audacieuses sur ce dossier.'),
          extra: ['nullement'],
          explain: b('Litote pattern: On a connu + des propositions plus audacieuses + sur ce dossier.', 'Structure de litote critique : On a connu + nom + plus + adjectif.'),
        },
      ),
      conj(
        'valoir',
        b('Present tense (evaluating merit in C2 commentary)', 'Présent (juger la valeur ou la pertinence en critique)'),
        [
          ['je', 'vaux'],
          ['tu', 'vaux'],
          ['il / elle', 'vaut'],
          ['nous', 'valons'],
          ['vous', 'valez'],
          ['ils / elles', 'valent'],
        ],
        {
          given: [0, 3],
          explain: b('Singular forms take -x, -x, -t (je vaux, il vaut); plural switches back to -l- (nous valons, ils valent).', 'Singulier en -x, -x, -t (vaux, vaut) ; pluriel régulier sur le radical val- (valons, valent).'),
        },
      ),
    ],
    [
      b('When a French critic starts with praise ("plume alerte", "geste louable"), stay alert for the pivot that deflates the substance.', 'Quand un critique débute par un compliment de forme, guettez le pivot qui démonte le fond.'),
      b('Learn high-frequency litotes ("on a connu plus...", "laisse songeur", "ne brille pas par") as immediate negative verdict flags.', 'Reconnaissez d’emblée les litotes critiques (« on a connu plus... », « laisse songeur »).'),
      b('In 2026 TEF CO, zero penalty applies: never let a fast joke rattle you out of selecting the best-supported answer.', 'Zéro pénalité en TEF CO 2026 : gardez votre calme même si un trait d’esprit passe vite.'),
    ],
    [
      ['laisser songeur', b('to leave one doubtful / skeptical', 'susciter un doute poli mais réel')],
      ['étayer', b('to back up / substantiate a claim', 'appuyer un raisonnement sur des faits')],
      ['à tout prendre', b('all things considered', 'tout bien considéré')],
      ['ne pas manquer de sel', b('to have an amusing ironic twist', 'comporter une ironie savoureuse')],
      ['les ficelles', b('obvious narrative tricks / tropes', 'procédés faciles trop visibles')],
    ],
  ),

  lesson(
    C,
    2,
    ['tef26-co-18-l2-ellipses-implicit-crossfire', 'tef26-co-18-l2-ellipses-et-sous-entendus'],
    b('Elliptical studio banter & implicit logic', 'Ellipses de studio et logique implicite'),
    b('Catch unstated conditions, rapid elliptical retorts (encore eût-il fallu...), and scope reversals without relying on heavy connectors.', 'Saisir conditions tacites, répliques elliptiques (encore eût-il fallu...) et renversements rapides sans connecteurs lourds.'),
    [
      b('Unpack formal elliptical structures heard in editorial debates (encore eût-il fallu, dût-il)', 'Décoder les tournures elliptiques soutenues des débats éditoriaux'),
      b('Avoid keyword-echo traps when a fast guest flips an assumption mid-clause', 'Éviter le piège de l’écho lexical lorsqu’un invité renverse une prémisse en cours de phrase'),
      b('Track subtle scope limits (à cela près que, quitte à, faute de quoi)', 'Repérer les restrictions de portée (à cela près que, quitte à, faute de quoi)'),
    ],
    12,
    [
      trap(
        b('The C2 Keyword-Echo & Inverted-Scope Trap', 'Le piège C2 de l’écho lexical et du périmètre inversé'),
        b(
          'At C2 speed, wrong MCQ options repeat exact nouns from the recording (*riverains*, *productivité*, *subvention*) while quietly reversing **who did what** or **which condition failed**. A phrase like *"Encore eût-il fallu consulter les riverains"* does NOT mean residents were consulted: the past conditional/subjunctive inversion means **they were NOT consulted**!',
          'À vitesse C2, les distracteurs reprennent les mots exacts de l’audio (*riverains*, *productivité*, *subvention*) tout en inversant la réalité. Quand un chroniqueur lance *« Encore eût-il fallu consulter les riverains »*, cela signifie précisément qu’on **ne les a PAS consultés** !',
        ),
      ),
      tip(
        b('Hear the hidden "if / otherwise" inside C2 compressed clauses', 'Entendre le « si / sinon » caché dans les formules concises'),
        b(
          'Radio analysts compress whole sentences into compact links:\n• **Faute de quoi** = *sinon / if that fails*\n• **À cela près que** = *except for the key fact that*\n• **Dût-il en coûter...** = *even if it means sacrificing / costing...*\n• **Tant s’en faut / loin s’en faut** = *far from it (strong NO)*\nLock onto the **polarity** (positive vs negative) of these five expressions the instant they hit your ear.',
          'Les éditorialistes condensent des phrases entières en formules brèves :\n• **Faute de quoi** = *sinon, à défaut*\n• **À cela près que** = *sauf que (réserve décisive)*\n• **Dût-il en coûter...** = *même au prix de...*\n• **Tant s’en faut / loin s’en faut** = *vraiment pas, bien au contraire*\nVerrouillez immédiatement la **polarité** (oui vs non) de ces formules.',
        ),
      ),
      flash(
        b('C2 high-speed logical & elliptical connectors', 'Charnières elliptiques et logiques de niveau C2'),
        [
          ['encore eût-il fallu', b('they would still have had to (they did not!)', 'il aurait pourtant fallu le faire (ce qui a manqué)')],
          ['faute de quoi', b('failing which / otherwise', 'sans quoi la conséquence négative tombera')],
          ['à cela près que', b('save for the fact that / except that', 'mise à part cette nuance capitale')],
          ['tant s’en faut', b('far from it (not at all)', 'il s’en manque de beaucoup, pas du tout')],
          ['dût-il en coûter', b('even if it should cost / require', 'même au prix d’un sacrifice')],
          ['quitte à', b('even at the risk of / even if it means', 'quand bien même cela impliquerait')],
        ],
      ),
      hear(
        'Le télétravail généralisé a-t-il dopé la productivité globale de l’entreprise ? Tant s’en faut, répondent nos économistes, à cela près que les équipes autonomes gagnent du temps sur les trajets tout en souffrant d’un isolement croissant au bout de six mois.',
        b('What do the economists conclude about company-wide remote work?', 'Que concluent les économistes au sujet du télétravail généralisé ?'),
        [
          b('It has certainly not boosted overall productivity, despite shorter commutes for autonomous teams who still grow isolated', 'Il n’a pas dopé la productivité globale, même si les équipes autonomes économisent du trajet avant de souffrir d’isolement'),
          b('It sharply increased productivity across every single department without drawbacks', 'Il a fortement augmenté la productivité dans tous les services sans aucun revers'),
          b('Autonomous teams lost commuting time and refused to work from home after six months', 'Les équipes autonomes ont perdu du temps de trajet et refusé le télétravail dès le début'),
          b('Isolation disappears completely once remote work reaches six months', 'L’isolement disparaît complètement au bout de six mois de pratique'),
        ],
        {
          voice: 'm2',
          explain: b('"Tant s’en faut" answers "did it boost overall productivity?" with a firm NO; "à cela près que" adds the specific exception of saved commute time alongside growing isolation.', '« Tant s’en faut » nie la hausse globale de productivité ; « à cela près que » nuance avec le gain de trajet contrebalancé par l’isolement.'),
        },
      ),
      hear(
        'L’adjoint au maire assure que le réaménagement de la place a reçu l’aval du quartier. Encore eût-il fallu convoquer les commerçants avant l’abattage des platanes et non la veille de l’inauguration, quitte à retarder le chantier de deux semaines.',
        b('What criticism does the speaker direct at city hall’s plaza project?', 'Quelle critique le locuteur adresse-t-il au projet municipal de réaménagement ?'),
        [
          b('City hall failed to consult local shopkeepers before cutting down the trees, even though delaying work by two weeks would have been worthwhile', 'La mairie n’a pas consulté les commerçants avant d’abattre les arbres, alors qu’il aurait fallu le faire quitte à décaler le chantier'),
          b('Local merchants delayed the opening by two weeks after saving the plane trees', 'Les commerçants ont retardé l’inauguration de deux semaines pour sauver les platanes'),
          b('City hall properly held consultations with every merchant before felling any trees', 'La mairie a dûment réuni tous les commerçants avant même de couper les arbres'),
          b('The deputy mayor opposed cutting down the plane trees two weeks ago', 'L’adjoint au maire s’est opposé à l’abattage des platanes il y a deux semaines'),
        ],
        {
          voice: 'f2',
          explain: b('"Encore eût-il fallu convoquer..." means they did NOT consult merchants before felling the trees; "quitte à retarder..." means delaying 2 weeks was acceptable to do it properly.', '« Encore eût-il fallu » dénonce l’absence de consultation préalable ; « quitte à retarder » indique qu’un délai de deux semaines était préférable.'),
        },
      ),
      mc(
        P.best,
        [
          b('Public trust could collapse if independent audits are not published quickly', 'La confiance risque de s’effondrer si des audits indépendants ne paraissent pas vite'),
          b('Independent audits already ruined public trust last month', 'Les audits indépendants ont déjà ruiné la confiance le mois dernier'),
          b('Publishing audits is optional because public trust remains unshakeable', 'Publier les audits reste facultatif vu la solidité de la confiance'),
          b('No audit can succeed unless public trust disappears first', 'Aucun audit n’est possible tant que la confiance du public demeure'),
        ],
        {
          fr: 'Vous entendez : « Les résultats devront être vérifiés par un audit indépendant, faute de quoi la confiance publique s’effritera durablement. » Qu’est-ce que cela implique ?',
          explain: b('"Faute de quoi" introduces the negative consequence that occurs if the preceding requirement (independent audit) is omitted.', '« Faute de quoi » annonce la conséquence négative si l’audit indépendant fait défaut.'),
        },
      ),
      gap(
        P.completeText,
        'La réforme règle-t-elle la pénurie de logements ? ___ : les loyers restent tendus, ___ quelques communes rurales attirent de nouveaux ménages, ___ revoir la fiscalité.',
        [['Tant s’en faut'], ['à cela près que'], ['quitte à']],
        {
          choices: [
            ['Tant s’en faut', 'Encore eût-il fallu', 'Force est'],
            ['à cela près que', 'faute de quoi', 'dût-il'],
            ['quitte à', 'tant s’en faut', 'à tout prendre'],
          ],
          explain: b('Strong denial ("Tant s’en faut"), specific exception ("à cela près que"), bold readiness ("quitte à revoir").', 'Négation catégorique (« Tant s’en faut »), réserve précise (« à cela près que ») et prix accepté (« quitte à »).'),
        },
      ),
      sort(
        b('Sort each C2 clause into Expresses unfulfilled necessity / denial or Introduces an exception / risk.', 'Classez : Exprime un manque / démenti ou Introduit une exception / un prix à payer.'),
        [b('Unfulfilled necessity / denial', 'Manque ou démenti'), b('Exception / accepted risk', 'Exception ou risque assumé')],
        [
          ['Encore eût-il fallu prévoir un plan de secours.', 0],
          ['À cela près que le décret exclut les apprentis.', 1],
          ['Le consensus est-il acquis ? Tant s’en faut.', 0],
          ['Quitte à bousculer les habitudes établies.', 1],
          ['Loin s’en faut que le bilan soit équilibré.', 0],
          ['Dût-il en coûter une hausse de cotisation.', 1],
        ],
      ),
      ord(
        P.order,
        'Le bilan est flatteur, à cela près que le coût dérape.',
        {
          tr: b('The assessment looks flattering, except for the fact that costs are spiralling.', 'Le bilan est flatteur, à cela près que le coût dérape.'),
          extra: ['jamais'],
          explain: b('Positive clause (Le bilan est flatteur,) + exception link (à cela près que) + flaw (le coût dérape).', 'Constat positif suivi de la restriction précise introduite par « à cela près que ».'),
        },
      ),
      pairs(
        P.match,
        [
          ['recevoir l’aval de', b('to receive formal approval from', 'obtenir l’accord officiel de')],
          ['s’effriter', b('to erode / crumble gradually', 'diminuer ou se dégrader peu à peu')],
          ['un abattage', b('felling (of trees)', 'coupe d’arbres sur un site')],
          ['le chantier', b('the construction site / works', 'travaux d’aménagement en cours')],
          ['déraper', b('to spiral / go off track (budget)', 'dépasser les limites prévues')],
        ],
      ),
      dict(
        'Ce diagnostic n’est nullement infondé, encore eût-il fallu l’étayer.',
        {
          voice: 'f',
          hint: b('Notice circumflex on eût and past participle étayer.', 'Attention à l’accent circonflexe de eût et à l’infinitif étayer.'),
        },
      ),
    ],
    [
      b('Invert "Encore eût-il fallu + infinitif" mentally into "They SHOULD have done it, and they did NOT".', 'Traduisez mentalement « Encore eût-il fallu... » par un regret critique : cela n’a pas été fait.'),
      b('Lock onto "Tant s’en faut / Loin s’en faut" as an emphatic NO even before the rest of the clause finishes.', 'Identifiez « Tant s’en faut » et « Loin s’en faut » comme des démentis nets.'),
      b('Watch out for "à cela près que" and "faute de quoi": they contain the exact detail tested by TEF distractors.', 'Repérez « à cela près que » et « faute de quoi », souvent au cœur du choix correct.'),
    ],
    [
      ['encore eût-il fallu', b('one would still have needed to', 'pourtant il aurait fallu (mais cela n’a pas eu lieu)')],
      ['faute de quoi', b('failing which / otherwise', 'à défaut de cela')],
      ['à cela près que', b('save for the fact that', 'à cette différence près que')],
      ['tant s’en faut', b('far from it', 'pas du tout')],
      ['quitte à', b('even if it means', 'quand bien même cela entraînerait')],
    ],
  ),

  lesson(
    C,
    3,
    ['tef26-co-18-l3-timed-broadcast-clinic', 'tef26-co-18-l3-chrono-radio-et-joute'],
    b('Timed C2 broadcast clinic & roundtable', 'Chrono radio C2 et joute de chroniqueurs'),
    b('Train under single-play 40-45 second countdowns on rapid Francophone media chronicles and live roundtable exchanges.', 'S’entraîner en écoute unique sous chrono de 40 à 45 secondes sur des chroniques rapides et une table ronde animée.'),
    [
      b('Answer fast single-play media excerpts within 40-45 second exam timers', 'Répondre à des chroniques rapides en écoute unique sous chrono de 40 à 45 s'),
      b('Track nuanced turns in a high-speed cultural roundtable without falling for caricatures', 'Suivre les nuances d’une table ronde culturelle sans céder aux raccourcis'),
      b('Transcribe and voice crisp C2 journalistic phrasing with accurate accentuation', 'Transcrire et prononcer des tournures journalistiques C2 avec justesse'),
    ],
    13,
    [
      card(
        b('Micro-routine for high-speed media clips', 'Micro-routine pour les extraits média à plein débit'),
        b(
          'In timed C2 questions, treat the **40-45 second clock** as two distinct phases:\n• **First 15-20s (listening)**: hold the global stance (*for / against / ambivalent*) and note **one sharp pivot** (*mais, en réalité, force est de*).\n• **Remaining 20-25s (deciding)**: immediately cross out two options that **overstate** (*toujours, jamais, totalement*) or **invert** the pivot. Never re-read all four options linearly three times.',
          'Sur un item minuté à **40-45 secondes**, divisez votre attention :\n• **Pendant l’écoute** : verrouillez la posture globale (*favorable / réservé / critique*) et repérez **un pivot clé** (*en réalité, force est de*).\n• **Pour trancher** : éliminez d’abord les deux choix qui **exagèrent** (*toujours, jamais, totalement*) ou **inversent** le pivot.',
        ),
      ),
      hear(
        'Si les algorithmes de recommandation prétendent nous épargner toute recherche fastidieuse, ils finissent surtout par nous enfermer dans un miroir confortable. Or la sérendipité culturelle exige précisément le hasard d’un rayon de bibliothèque où l’on tombe sur ce qu’on ne cherchait pas.',
        b('What drawback of recommendation algorithms does the commentator highlight?', 'Quel travers des algorithmes de recommandation la chroniqueuse souligne-t-elle ?'),
        [
          b('By sparing users effort, they trap them in predictable comfort and block accidental cultural discovery', 'Sous couvert de confort, ils enferment l’usager et suppriment le hasard fécond des découvertes imprévues'),
          b('They force library visitors to spend hours searching unindexed shelves', 'Ils obligent les lecteurs à errer des heures dans les rayons de bibliothèque'),
          b('They deliberately recommend unfamiliar topics that make users uncomfortable', 'Ils recommandent volontairement des sujets étrangers qui dérangent le public'),
          b('They have replaced physical libraries completely because searching is useless', 'Ils ont rendu les bibliothèques obsolètes puisque le hasard ne sert plus à rien'),
        ],
        {
          voice: 'f',
          timer: 40,
          explain: b('She contrasts algorithmic comfort ("miroir confortable") with cultural serendipity ("le hasard d’un rayon" finding what one was not looking for).', 'Elle oppose le « miroir confortable » de l’algorithme à la sérendipité (« tomber sur ce qu’on ne cherchait pas »).'),
        },
      ),
      hear(
        'Faut-il sanctuariser nos centres historiques comme des décors de carte postale au nom du patrimoine, ou accepter quelques audaces contemporaines ? À Lyon comme à Montréal, l’enjeu n’est pas d’opposer pierre ancienne et verre moderne, mais d’éviter que la ville ne se fige en musée hors de prix.',
        b('How does the speaker reframe the debate over historic urban centres?', 'Comment l’intervenant recadre-t-il le débat sur les centres historiques ?'),
        [
          b('The real challenge is not old stone versus modern glass, but preventing cities from turning into unaffordable museums', 'L’enjeu n’est pas d’opposer pierre et verre, mais d’empêcher la ville de devenir un musée inabordable'),
          b('Historic centres should be preserved strictly as pricey postcard backdrops', 'Il faut figer les centres anciens comme de purs décors de carte postale'),
          b('Every historic building in Lyon and Montreal should be replaced with modern glass', 'Il convient de remplacer tout le bâti ancien de Lyon et de Montréal par du verre'),
          b('Modern architecture automatically lowers housing prices across heritage districts', 'L’architecture moderne fait automatiquement chuter les loyers dans les quartiers anciens'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('"L’enjeu n’est pas d’opposer... mais d’éviter que la ville ne se fige en musée hors de prix" shifts the debate from aesthetics to livability and affordability.', 'Il dépasse la querelle pierre contre verre pour pointer le risque de muséification coûteuse.'),
        },
      ),
      hear(
        'Ces expositions dites immersives qui projettent des chefs-d’œuvre sur des murs géants attirent certes un public jeune, et l’on aurait tort d’en sourire. Encore faudrait-il rappeler qu’agrandir une toile à l’échelle d’un hangar escamote précisément l’épaisseur du geste et l’intimité du format voulu par le peintre.',
        b('What nuanced reservation does the museum curator voice about immersive projection shows?', 'Quelle réserve nuancée la conservatrice formule-t-elle sur les expositions immersives ?'),
        [
          b('While welcoming their appeal to young audiences, she notes that giant projections erase brushstroke texture and the painter’s intended scale', 'Tout en saluant l’attrait pour le jeune public, elle rappelle que l’agrandissement efface la touche et l’échelle voulue par l’artiste'),
          b('She mocks young visitors who attend digital projections instead of galleries', 'Elle se moque ouvertement des jeunes qui fréquentent ces projections'),
          b('She believes giant wall projections reveal brushstrokes better than original canvases', 'Elle estime que le format hangar révèle mieux l’épaisseur de la peinture que l’original'),
          b('She wants immersive shows banned because nobody visits traditional museums anymore', 'Elle réclame leur interdiction parce que les musées traditionnels sont vides'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('"L’on aurait tort d’en sourire" validates their appeal; "Encore faudrait-il rappeler que..." warns that giant scaling erases texture ("l’épaisseur du geste") and intended intimacy.', 'Elle refuse de mépriser le succès jeune (« tort d’en sourire »), mais regrette l’oubli du geste et du format original.'),
        },
      ),
      dlg(
        b('Late-evening cultural roundtable: fast turns & precise restatement', 'Table ronde culturelle : répliques vives et mise au point'),
        b('Two cultural columnists debate public subsidies for independent bookshops in a rapid studio exchange.', 'Deux chroniqueurs débattent des aides aux librairies indépendantes dans un échange rapide.'),
        [['Animatrice', 'f2'], ['Chroniqueur', 'm2']],
        [
          [0, 'Vous jugez ces aides publiques inefficaces : faut-il donc laisser fermer les librairies de quartier ?', 'You judge these public grants ineffective: should we then let neighborhood bookshops close?'],
          [1, {
            options: [
              'Loin de là ! Je conteste simplement le saupoudrage administratif, qui ne compense en rien l’explosion des loyers commerciaux.',
              'Oui, le marché numérique suffit largement à remplacer tous les commerces physiques.',
              'Bien sûr, aucune librairie de quartier ne mérite le moindre soutien public.',
            ],
            explain: b('He rejects the caricature ("Loin de là !") and targets the real flaw: scattered small grants ("saupoudrage") fail to offset commercial rent spikes.', 'Il rejette la caricature (« Loin de là ! ») et cible le saupoudrage face aux loyers.'),
          }],
          [0, 'Autrement dit, vous préconisez plutôt un plafonnement ciblé des baux commerciaux en centre-ville ?', 'In other words, you advocate a targeted cap on downtown commercial leases instead?'],
          [1, {
            options: [
              'Exactement, à condition d’y associer un engagement clair sur la diversité du fonds éditorial proposé aux lecteurs.',
              'Non, je souhaite au contraire augmenter les loyers pour sélectionner les meilleurs libraires.',
              'Peu importe le contenu des rayons tant que le loyer reste élevé.',
            ],
            explain: b('He confirms the rent cap ("Exactement") while adding a clear condition on catalog diversity ("diversité du fonds éditorial").', 'Il valide l’idée du bail encadré sous condition d’exigence sur la diversité des titres.'),
          }],
        ],
      ),
      dict(
        'Loin de trancher le débat, cette réforme n’en ravive que mieux les clivages.',
        {
          voice: 'm',
          hint: b('Watch ne... que mieux and plural clivages.', 'Attention à la locution « n’en ravive que mieux » et au pluriel clivages.'),
        },
      ),
      say(
        'À tout prendre, mieux vaut une nuance assumée qu’une certitude bâclée.',
        b('All things considered, an acknowledged nuance is better than a hasty certainty.', 'À tout prendre, mieux vaut une nuance assumée qu’une certitude bâclée.'),
        {
          tip: b('Link "à tout prendre" cleanly, pause slightly after the comma, and stress "assumée" vs "bâclée".', 'Liez « à tout prendre », marquez une courte pause après la virgule et opposez « assumée » à « bâclée ».'),
        },
      ),
      sort(
        b('Sort each radio phrase by communicative role: Refutes a caricature or Concedes a partial truth.', 'Classez chaque phrase : Réfute une caricature ou Concède une part de vérité.'),
        [b('Refutes a caricature', 'Réfute une caricature'), b('Concedes a partial truth', 'Concède une part de vérité')],
        [
          ['Loin de là ! Vous simplifiez mon propos.', 0],
          ['L’on aurait tort d’en sourire devant un tel succès.', 1],
          ['Ne me faites pas dire que je condamne le numérique.', 0],
          ['Certes, l’accès rapide épargne des recherches fastidieuses.', 1],
          ['C’est précisément l’inverse que je soutiens.', 0],
          ['Vous marquez un point sur le poids des loyers.', 1],
        ],
      ),
      gap(
        P.completeText,
        'Un tel dispositif ne règle en rien la hausse des baux ; ___ , cette mesure ___ inutilement les ___ entre commerçants et élus.',
        [['loin de là'], ['ravive'], ['clivages']],
        {
          choices: [
            ['loin de là', 'tant s’en faut que', 'à tout prendre'],
            ['ravive', 'escamote', 'fige'],
            ['clivages', 'algorithmes', 'fresques'],
          ],
          explain: b('Loin de là reinforces the failure; raviver les clivages = to rekindle divisions/rifts.', '« Loin de là » confirme l’échec ; « raviver les clivages » signifie réveiller les divisions.'),
        },
      ),
      ord(
        P.order,
        'Force est de constater que l’engouement retombe vite.',
        {
          tr: b('One has to admit that the craze quickly dies down.', 'Force est de constater que l’engouement retombe vite.'),
          extra: ['guère'],
          explain: b('Fixed opening (Force est de constater que) + subject (l’engouement) + verb/adverb (retombe vite).', 'Tournure soutenue « Force est de constater que » suivie de la proposition.'),
        },
      ),
      conj(
        'contredire',
        b('Present tense (watch the famous -disez trap!)', 'Présent (attention au piège célèbre à vous !)'),
        [
          ['je', 'contredis'],
          ['tu', 'contredis'],
          ['il / elle', 'contredit'],
          ['nous', 'contredisons'],
          ['vous', 'contredisez'],
          ['ils / elles', 'contredisent'],
        ],
        {
          given: [0, 3],
          explain: b('Unlike dire (vous dites), contredire takes regular -disez at vous (vous contredisez)!', 'Contrairement à dire (vous dites), contredire fait régulièrement « vous contredisez ».'),
        },
      ),
    ],
    [
      b('Split timed 40-45s clips into stance detection first, then extreme-word elimination.', 'Sur 40 à 45 s, captez d’abord l’orientation globale puis éliminez les options extrêmes.'),
      b('Watch cultural paradoxes: acknowledging popular appeal ("tort d’en sourire") often precedes a sharper artistic critique.', 'Attention aux paradoxes culturels : reconnaître un succès précède souvent une critique esthétique fine.'),
      b('Distinguish "saupoudrage" (scattered ineffective grants) from total opposition to public support.', 'Ne confondez pas la critique du « saupoudrage » avec un rejet total des aides publiques.'),
    ],
    [
      ['la sérendipité', b('chance discovery of something valuable', 'découverte heureuse faite par hasard')],
      ['escamoter', b('to gloss over / erase / skip past', 'faire disparaître ou passer sous silence')],
      ['le saupoudrage', b('thinly scattered funding with weak impact', 'dispersion de petites aides peu efficaces')],
      ['figé(e)', b('frozen / ossified in time', 'immobilisé sans évolution possible')],
      ['un clivage', b('a sharp ideological divide or rift', 'division nette entre deux courants')],
    ],
  ),

  lesson(
    C,
    4,
    ['tef26-co-18-l4-40q-endurance-sprint', 'tef26-co-18-l4-endurance-40-questions'],
    b('40-question endurance & dense academic audio', 'Endurance sur 40 questions et podcasts denses'),
    b('Beat cognitive fatigue in questions 28-40 across dense sociology, economics, and science podcasts plus rapid live call-in exchanges.', 'Vaincre la fatigue entre les questions 28 et 40 sur des podcasts d’économie, de sciences et des appels en direct.'),
    [
      b('Reset working memory cleanly between back-to-back single-play academic extracts', 'Réinitialiser sa mémoire de travail entre deux extraits académiques consécutifs'),
      b('Track cause-reversal mechanisms like "l’effet rebond" and "sous couvert de"', 'Suivre les mécanismes contre-intuitifs comme « l’effet rebond » ou « sous couvert de »'),
      b('Verify speaker assumptions during a rapid phone-in studio segment', 'Vérifier les conditions et nuances lors d’un appel en direct en studio'),
    ],
    13,
    [
      tip(
        b('Fatigue-proofing questions 28 to 40 of the TEF CO tunnel', 'Résister à la fatigue entre les questions 28 et 40'),
        b(
          'In the TEF CO tunnel, most errors after question 28 come from **mental carryover**, not unknown words. Your brain stays stuck worrying about item 29 while item 30 has already started! Build a strict **2-second reset**: the instant you click or the chime sounds, **exhale, drop the previous topic completely, and read the next question stem** before the recording begins.',
          'Dans le tunnel du TEF CO, la plupart des fautes après la question 28 viennent d’une **persistance mentale** : vous ruminez la question précédente pendant que l’audio suivant démarre ! Adoptez un **sas de 2 secondes** : dès le bip, **effacez le sujet d’avant et lisez l’amorce suivante** avant le son.',
        ),
      ),
      hear(
        'Nous célébrons la sobriété numérique, mais force est d’observer un paradoxe tenace : plus nos plateformes promettent de libérer du temps grâce à l’automatisation, plus elles remplissent aussitôt chaque minute gagnée par de nouvelles sollicitations. L’attention humaine devient ainsi une ressource raréfiée par les outils censés la préserver.',
        b('What paradox does the technology podcast host identify?', 'Quel paradoxe l’animateur du podcast technologique met-il en évidence ?'),
        [
          b('Tools designed to save time and spare attention end up filling freed minutes with fresh interruptions', 'Les outils censés libérer du temps et protéger l’attention comblent aussitôt ces minutes par de nouvelles sollicitations'),
          b('Automation fails to save any minutes because platforms never speed up tasks', 'L’automatisation ne gagne aucune minute car les plateformes ralentissent les tâches'),
          b('Digital sobriety has completely eliminated interruptions on work platforms', 'La sobriété numérique a déjà supprimé toute sollicitation sur les plateformes'),
          b('Users deliberately seek extra interruptions whenever platforms slow down', 'Les usagers réclament eux-mêmes davantage d’alertes dès que les outils ralentissent'),
        ],
        {
          voice: 'm2',
          timer: 45,
          explain: b('"Plus elles promettent de libérer du temps... plus elles remplissent chaque minute gagnée par de nouvelles sollicitations" exposes the self-defeating attention paradox.', 'Plus les outils libèrent du temps, plus ils le saturent de sollicitations nouvelles : l’attention est raréfiée par ce qui devait la préserver.'),
        },
      ),
      hear(
        'Le passage massif aux véhicules électriques illustre ce que les économistes nomment l’effet rebond : rassurés par le sentiment de rouler plus proprement, certains ménages parcourent davantage de kilomètres ou optent pour des modèles nettement plus lourds, annulant ainsi une large part du gain énergétique attendu.',
        b('How does the "rebound effect" occur in electric transport according to the speaker?', 'Comment l’effet rebond se manifeste-t-il dans la mobilité électrique selon la locutrice ?'),
        [
          b('Feeling greener leads some households to drive farther or buy heavier vehicles, wiping out much of the expected energy savings', 'Se sentant plus vertueux, des ménages roulent plus ou choisissent des véhicules plus lourds, réduisant le gain énergétique'),
          b('Electric cars consume twice as much fuel as older diesel models on short trips', 'Les voitures électriques brûlent deux fois plus de carburant que les anciens diesels'),
          b('Households drive significantly fewer kilometres once they switch to heavier cars', 'Les ménages parcourent nettement moins de kilomètres dès qu’ils achètent un gros modèle'),
          b('Economists found zero change in household driving habits after electrification', 'Les économistes n’observent aucun changement d’usage après l’électrification'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('"Rassurés par le sentiment de rouler plus proprement", drivers increase mileage or vehicle weight, cancelling much of the anticipated energy gain.', 'Rassurés par l’image propre, certains conducteurs augmentent distances ou poids du véhicule, annulant une partie du gain.'),
        },
      ),
      hear(
        'À entendre certains commentateurs, la multiplication des anglicismes sonnerait le glas du français contemporain. Or les enquêtes menées entre Montréal, Bruxelles et Dakar montrent surtout une langue vivante qui emprunte, traduit ou détourne selon les usages, tout en restant pleinement créative là où elle s’enseigne et s’écrit.',
        b('How does the sociolinguist respond to fears that English loanwords are killing French?', 'Comment le sociolinguiste répond-il à la crainte que les anglicismes ne tuent le français ?'),
        [
          b('Research across Francophone cities shows French remains lively and creative wherever it is actively taught and written, adapting loanwords to local usage', 'Les enquêtes montrent une langue vivante et créative là où elle s’enseigne et s’écrit, qui adapte ou détourne les emprunts'),
          b('Loanwords have already forced Montreal and Dakar to abandon written French', 'Les emprunts ont déjà contraint Montréal et Dakar à abandonner le français écrit'),
          b('French stops borrowing words completely as soon as schools teach grammar', 'Le français cesse d’emprunter le moindre mot dès que l’école enseigne la grammaire'),
          b('Commentators correctly predict the imminent disappearance of French across Brussels', 'Les commentateurs annoncent à juste titre la disparition imminente du français à Bruxelles'),
        ],
        {
          voice: 'm',
          timer: 40,
          explain: b('"Or les enquêtes... montrent surtout une langue vivante" refutes the alarmist opening ("sonnerait le glas") using cross-Francophone evidence.', '« Or » renverse le pessimisme alarmiste (« sonnerait le glas ») en montrant vitalité et créativité entre Montréal, Bruxelles et Dakar.'),
        },
      ),
      hear(
        'Journaliste : Ces logiciels d’aide au diagnostic accélèrent-ils vraiment les urgences hospitalières ? Médecin : Sur les cas simples, indéniablement. Mais en cas de pathologie rare, la machine produit parfois une fausse assurance ; or en médecine, qui assume la responsabilité juridique si le praticien suit aveuglément l’algorithme ?',
        b('What core concern does the physician raise about AI diagnostic tools in emergency wards?', 'Quelle inquiétude centrale le médecin soulève-t-il sur les outils de diagnostic par IA ?'),
        [
          b('For rare conditions they can breed false confidence and blur legal responsibility if a doctor follows them uncritically', 'Sur les cas rares, ils créent une fausse assurance et posent la question de la responsabilité juridique'),
          b('They slow down even routine straightforward cases at hospital reception', 'Ils ralentissent même les dossiers simples dès l’accueil des urgences'),
          b('Legal liability has already shifted entirely from doctors onto software vendors', 'La responsabilité juridique repose déjà entièrement sur les éditeurs de logiciels'),
          b('Physicians refuse to use diagnostic software for simple triage cases', 'Les médecins refusent catégoriquement tout outil numérique sur les cas simples'),
        ],
        {
          voice: 'f2',
          timer: 50,
          explain: b('She concedes speed on simple cases ("indéniablement"), then warns of false certainty on rare cases ("fausse assurance") and unresolved legal liability.', 'Elle admet le gain sur les cas simples, puis pointe la « fausse assurance » sur les cas rares et le flou juridique.'),
        },
      ),
      dlg(
        b('Live phone-in call: AI triage & public policy', 'Appel en direct : triage numérique et responsabilité'),
        b('A researcher phones into a nightly public-radio panel to clarify how human oversight works in hospital algorithms.', 'Un chercheur intervient par téléphone dans un débat nocturne sur le contrôle humain des algorithmes hospitaliers.'),
        [['Animatrice', 'f'], ['Chercheur', 'm']],
        [
          [0, 'Bonsoir professeur, êtes-vous donc favorable au retrait pur et simple de ces outils d’aide à la décision ?', 'Good evening professor, are you therefore in favour of pulling these decision-support tools out altogether?'],
          [1, {
            options: [
              'Aucunement : je réclame un protocole traçable où l’outil justifie ses pistes au lieu de livrer un score opaque.',
              'Oui, les médecins doivent revenir exclusivement aux dossiers papier sans exception.',
              'Non, il faudrait au contraire laisser le logiciel signer seul les ordonnances de nuit.',
            ],
            explain: b('"Aucunement" rejects banning the tools and specifies transparent, explainable protocols rather than opaque scores.', '« Aucunement » rejette le retrait total et exige des protocoles traçables plutôt qu’un score opaque.'),
          }],
          [0, 'Et la formation des internes suit-elle déjà cette exigence de regard critique ?', 'And is medical resident training already keeping pace with that critical-oversight requirement?'],
          [1, {
            options: [
              'Pas encore assez : sous couvert de gain de temps, on oublie parfois d’entraîner les jeunes praticiens à contester la machine.',
              'Tout à fait, aucun hôpital n’a plus besoin de former les internes au diagnostic clinique.',
              'Oui, la machine forme elle-même les internes sans l’aide de chefs de service.',
            ],
            explain: b('"Sous couvert de gain de temps" identifies the blind spot: neglecting to train residents to challenge algorithmic outputs.', '« Sous couvert de gain de temps », on néglige parfois l’apprentissage du recul critique face à la machine.'),
          }],
        ],
        true,
      ),
      dict(
        'Sous couvert de sobriété, ce dispositif transfère la charge sur l’usager.',
        {
          voice: 'f2',
          hint: b('Watch grave accent on transfère and acute accent on sobriété.', 'Attention à l’accent grave de transfère et à sobriété.'),
        },
      ),
      say(
        'Encore faut-il distinguer l’effet d’annonce de la transformation réelle.',
        b('One still has to distinguish a flashy publicity announcement from genuine transformation.', 'Encore faut-il distinguer l’effet d’annonce de la transformation réelle.'),
        {
          tip: b('Keep a crisp rise on "Encore faut-il" and pause slightly after "l’effet d’annonce".', 'Montez légèrement la voix sur « Encore faut-il » et détachez bien « l’effet d’annonce ».'),
        },
      ),
      gap(
        P.completeText,
        'Ce bilan illustre un ___ typique : ___ gain de temps, la plateforme ___ finalement le stress sur ses usagers.',
        [['effet rebond'], ['sous couvert de'], ['transfère']],
        {
          choices: [
            ['effet rebond', 'glas', 'triage'],
            ['sous couvert de', 'à tout prendre', 'tant s’en faut'],
            ['transfère', 'raréfie', 'étaye'],
          ],
          explain: b('Effet rebond (rebound effect), sous couvert de (under the guise of), transfère (shifts/transfers).', '« Effet rebond », « sous couvert de » et « transfère » résument exactement ce mécanisme.'),
        },
      ),
      ord(
        P.order,
        'Plus l’offre s’accélère, moins l’attention se fixe durablement.',
        {
          tr: b('The faster content comes at us, the less sustainably attention holds.', 'Plus l’offre s’accélère, moins l’attention se fixe durablement.'),
          extra: ['jamais'],
          explain: b('Correlative structure: Plus + clause 1, moins + clause 2.', 'Structure corrélative : Plus..., moins...'),
        },
      ),
      pairs(
        P.match,
        [
          ['sonner le glas de', b('to sound the death knell for', 'annoncer la fin prochaine de')],
          ['raréfier', b('to make scarcer / deplete', 'rendre plus rare et difficile à préserver')],
          ['sous couvert de', b('under the guise / pretext of', 'en prenant comme alibi apparent')],
          ['un effet d’annonce', b('a headline-grabbing PR promise', 'déclaration spectaculaire sans garantie durable')],
          ['un score opaque', b('an unexplainable black-box rating', 'résultat chiffré dont la méthode reste cachée')],
        ],
      ),
    ],
    [
      b('Use a strict 2-second mental wipe between consecutive late-test questions so item 29 never blurs item 30.', 'Effacez mentalement l’extrait précédent en 2 secondes pour aborder le suivant à neuf.'),
      b('Listen for structural reversals ("or", "mais", "sous couvert de") that expose rebound effects or false efficiency.', 'Repérez « or » et « sous couvert de » : ils dévoilent les effets rebond et fausses promesses.'),
      b('Watch conditional/alarmist openings ("sonnerait le glas") paired with empirical data ("or les enquêtes montrent") that refute them.', 'Distinguez l’hypothèse alarmiste au conditionnel (« sonnerait le glas ») des faits réels introduits par « or ».'),
    ],
    [
      ['l’effet rebond', b('the rebound effect (efficiency gains offset by heavier use)', 'annulation d’un gain par une hausse d’usage')],
      ['sous couvert de', b('under the pretext / guise of', 'sous prétexte apparent de')],
      ['sonner le glas', b('to spell the end of / sound the death knell', 'marquer la disparition annoncée de')],
      ['la fausse assurance', b('overconfidence / false sense of security', 'certitude trompeuse devant un risque')],
      ['traçable', b('traceable / auditable', 'dont chaque étape peut être vérifiée')],
    ],
  ),

  lesson(
    C,
    5,
    ['tef26-co-18-l5-graded-tef-assignment', 'tef26-co-18-l5-devoir-note-tef'],
    b('Graded TEF Assignment: C2 High-Speed Media & Synthesis', 'Devoir noté type TEF : médias rapides et synthèse C2'),
    b('Complete a timed C2 TEF listening assignment spanning satirical radio commentary, urban equity debates, cognitive science, heritage ethics, and a deliberative democracy capstone.', 'Réussir un devoir noté chronométré type TEF C2 mêlant satire radio, équité urbaine, sciences cognitives, patrimoine et démocratie délibérative.'),
    [
      b('Solve 6 rapid single-play C2 items under strict 40-50 second timers', 'Résoudre 6 items C2 en écoute unique sous chrono de 40 à 50 secondes'),
      b('Avoid understatement, scope, and reframing traps across cultural, scientific, and policy extracts', 'Déjouer litotes, restrictions de portée et recadrages sur des extraits variés'),
      b('Synthesize multi-layered consensus and limits in the capstone C2 panel recording', 'Synthétiser accords, limites et compromis dans l’extrait final de niveau C2'),
    ],
    15,
    [
      exam(
        b('Graded TEF Assignment: C2 Endurance & High-Speed Media Check', 'Devoir noté type TEF : endurance C2 et décodage rapide'),
        b(
          '**2026 TEF CO C2 Rules**: Each clip plays **once** under a **40-50 second timer**. Reset your mind between items, track **litotes**, **ellipses**, and **conditional concessions**, and remember there is **zero negative marking** on TEF 2026: select the tightest match every single time.',
          '**Règles du devoir TEF CO C2** : chaque extrait passe **une seule fois** sous **chrono de 40 à 50 s**. Réinitialisez votre attention entre chaque item, traquez **litotes**, **ellipses** et **réserves**, et répondez partout (zéro point négatif en 2026).',
        ),
      ),
      hear(
        'Dans ce nouveau marché dit authentique, on paie désormais le triple pour une pomme emballée dans du papier kraft comme si elle sortait d’un verger du XIXe siècle. Certes, la mise en scène flatte l’œil du passant pressé, mais on a connu plus modeste comme célébration de la simplicité paysanne.',
        b('What tone and point does the satirical radio columnist convey about the "authentic" market?', 'Quel ton et quel constat le chroniqueur satirique exprime-t-il sur ce marché « authentique » ?'),
        [
          b('Wry irony toward pricey, heavily staged packaging masquerading as rustic simplicity', 'Une ironie mordante face à un emballage coûteux et mis en scène qui se prétend rustique'),
          b('Heartfelt praise for farmers selling apples at a third of supermarket prices', 'Un éloge sincère des producteurs vendant leurs pommes trois fois moins cher'),
          b('Historical admiration for nineteenth-century supermarket packaging techniques', 'Une admiration historique pour les emballages industriels du XIXe siècle'),
          b('Disappointment that the market looks too plain and lacks visual staging', 'Le regret que ce marché paraisse trop modeste et manque de mise en scène'),
        ],
        {
          voice: 'm2',
          timer: 40,
          explain: b('Paying triple for kraft-wrapped apples paired with the litote "on a connu plus modeste" mocks commercial staging disguised as peasant simplicity.', 'Payer le triple pour du papier kraft et la litote « on a connu plus modeste » épinglent une mise en scène marchande.'),
        },
      ),
      hear(
        'Le péage urbain a indéniablement allégé le trafic automobile au cœur de la métropole, nul ne le conteste. À cela près qu’en l’absence de cadence accrue sur les lignes de banlieue, la facture pèse précisément sur ceux qui n’ont d’autre choix que la route à l’aube.',
        b('What reservation qualifies the success of the urban congestion toll?', 'Quelle réserve nuance le succès du péage urbain ?'),
        [
          b('Without more frequent suburban transit, it penalizes early-shift commuters who have no alternative to driving', 'Sans renfort des transports de banlieue, il pénalise les travailleurs matinaux contraints de rouler'),
          b('Traffic inside the city centre actually grew heavier after the toll started', 'La circulation automobile s’est en réalité alourdie dans le cœur de la métropole'),
          b('Early-morning commuters received free suburban train passes before the toll opened', 'Les travailleurs matinaux ont tous reçu des trains de banlieue gratuits avant l’ouverture'),
          b('Everyone contests the drop in downtown car traffic since the launch', 'Tout le monde conteste la baisse du trafic automobile dans le centre'),
        ],
        {
          voice: 'f',
          timer: 45,
          explain: b('"Nul ne le conteste" grants the central traffic drop; "À cela près que..." pinpoints the inequity facing dawn commuters lacking frequent suburban transit.', 'Il valide la baisse du trafic (« nul ne le conteste »), puis pointe après « À cela près que » l’injustice faute de desserte de banlieue.'),
        },
      ),
      hear(
        'On vante volontiers l’agilité prétendue des travailleurs multitâches. Or les neurosciences rappellent que le cerveau ne traite pas deux tâches complexes simultanément : il bascule de l’une à l’autre au prix d’un coût de réamorçage qui grignote près d’un tiers de l’efficacité réelle.',
        b('What do neuroscience findings reveal about "multitasking agility"?', 'Que montrent les neurosciences au sujet de la prétendue agilité multitâche ?'),
        [
          b('Rather than running complex tasks in parallel, the brain switches back and forth with a restart cost that erodes efficiency', 'Au lieu de mener deux tâches complexes de front, le cerveau bascule avec un coût de réamorçage qui réduit l’efficacité'),
          b('Practised workers easily perform two demanding intellectual tasks at the exact same instant', 'Les travailleurs entraînés accomplissent aisément deux tâches complexes simultanément'),
          b('Switching rapidly between tasks boosts net productivity by nearly one third', 'Alterner vite entre deux dossiers augmente l’efficacité réelle de près d’un tiers'),
          b('Neuroscience found zero measurable time cost when changing focus', 'Les neurosciences n’observent aucune perte mesurable lors des changements d’attention'),
        ],
        {
          voice: 'f2',
          timer: 45,
          explain: b('"Or" contrasts popular praise of multitasking with brain-switching realities: a "coût de réamorçage" steals nearly a third of real efficiency.', '« Or » oppose le mythe du multitâche au coût de bascule du cerveau qui grignote près d’un tiers d’efficacité.'),
        },
      ),
      hear(
        'Fallait-il reconstruire à l’identique la flèche incendiée ou oser un geste architectural contemporain ? L’arbitrage en faveur du bois de chêne traditionnel rassure par sa fidélité, encore qu’on puisse se demander si chaque siècle n’avait pas, jadis, ajouté sa propre signature aux édifices anciens.',
        b('How does the cultural commentator view the decision to rebuild the spire identically?', 'Quel regard nuancé la commentatrice porte-t-elle sur la reconstruction à l’identique ?'),
        [
          b('While reassuring for its fidelity, it departs from the historic habit of each era adding its own architectural signature', 'Bien que rassurante par sa fidélité, elle s’écarte de la tradition historique où chaque époque laissait sa propre marque'),
          b('She firmly opposes using traditional oak and demands an immediate glass spire', 'Elle s’oppose fermement au chêne traditionnel et exige une flèche en verre'),
          b('Past centuries always rebuilt monuments strictly identically without adding new features', 'Les siècles passés ont toujours reconstruit à l’identique sans jamais innover'),
          b('Traditional oak fails to reassure heritage supporters in any way', 'Le choix du chêne traditionnel ne rassure aucun défenseur du patrimoine'),
        ],
        {
          voice: 'm',
          timer: 45,
          explain: b('She notes oak reassurance ("rassure par sa fidélité"), then introduces a subtle historical question ("encore qu’on puisse se demander si...") noting past eras did add new signatures.', 'Elle reconnaît l’aspect rassurant de la fidélité, mais rappelle après « encore qu’on puisse se demander » que chaque siècle innovait jadis.'),
        },
      ),
      hear(
        'Animateur : En liant les bourses universitaires aux seuls débouchés industriels immédiats, vous asphyxiez la recherche fondamentale ! Ministre : Ne me faites pas dire ce que je n’ai pas dit : les crédits fondamentaux restent sanctuarisés, mais nous fléchons les rallonges nouvelles vers les filières en pénurie d’ingénieurs.',
        b('How does the minister clarify the university funding policy?', 'Comment le ministre clarifie-t-il la politique de financement universitaire ?'),
        [
          b('Core basic-research budgets remain protected, while only newly added funds target fields short on engineers', 'Les crédits de recherche fondamentale restent sanctuarisés ; seuls les moyens nouveaux ciblent les pénuries d’ingénieurs'),
          b('All basic-research funding is being cut immediately in favour of industrial contracts', 'Tous les budgets de recherche fondamentale sont supprimés au profit de l’industrie'),
          b('Universities must close every non-engineering department by next semester', 'Les universités doivent fermer tous les départements non techniques dès la rentrée'),
          b('New additional funds will go exclusively to fundamental theory with zero industry link', 'Les rallonges nouvelles iront exclusivement à la recherche fondamentale sans lien industriel'),
        ],
        {
          voice: 'f',
          timer: 50,
          explain: b('"Ne me faites pas dire..." rejects cutting basic research ("sanctuarisés") and restricts industry targeting solely to newly added allocations ("rallonges nouvelles").', 'Il récuse l’asphyxie du fondamental (« sanctuarisés ») et réserve le ciblage industriel aux seules « rallonges nouvelles ».'),
        },
      ),
      gap(
        P.completeText,
        'Sous un vernis ___, ce discours élude la question des moyens ; ___ , on ne ___ confondre effet d’affichage et progrès durable.',
        [['flatteur'], ['à tout prendre'], ['saurait']],
        {
          choices: [
            ['flatteur', 'bâclé', 'faute'],
            ['à tout prendre', 'tant s’en faut', 'encore eût-il'],
            ['saurait', 'vaudrait', 'dirait'],
          ],
          explain: b('Vernis flatteur (flattering veneer), à tout prendre (all things considered), on ne saurait + infinitive (one could never / cannot).', '« Vernis flatteur », « à tout prendre » et la tournure soutenue « on ne saurait confondre » sont typiques du niveau C2.'),
        },
      ),
      ord(
        P.order,
        'On ne saurait réduire ce phénomène à un simple effet de mode.',
        {
          tr: b('One could hardly reduce this phenomenon to a mere passing fad.', 'On ne saurait réduire ce phénomène à un simple effet de mode.'),
          extra: ['guère'],
          explain: b('Formal modal negation: On ne saurait + réduire ce phénomène + à un simple effet de mode.', 'Tournure littéraire et journalistique C2 : On ne saurait + infinitif (sans « pas »).'),
        },
      ),
      conj(
        'savoir',
        b('Conditional present (formal C2 nuance: on ne saurait)', 'Conditionnel présent (nuance C2 : on ne saurait trop...)'),
        [
          ['je', 'saurais'],
          ['tu', 'saurais'],
          ['il / elle', 'saurait'],
          ['nous', 'saurions'],
          ['vous', 'sauriez'],
          ['ils / elles', 'sauraient'],
        ],
        {
          given: [0, 3],
          explain: b('Stem saur- + conditional endings (-ais, -ait, -ions, -iez, -aient). Used with ne alone in formal French: "Je ne saurais vous répondre."', 'Radical saur- + terminaisons du conditionnel ; s’emploie avec « ne » seul dans le registre soutenu.'),
        },
      ),
      dict(
        'On ne saurait confondre vitesse d’exécution et rigueur analytique.',
        {
          voice: 'm2',
          hint: b('Watch ne... saurait (no pas) and acute accent on exécution.', 'Attention à « On ne saurait » (sans « pas ») et à exécution.'),
        },
      ),
      hear(
        'Au terme de ce colloque sur les conventions citoyennes, juristes et politologues convergent sur un constat nuancé : tirés au sort et éclairés par des auditions contradictoires, les citoyens formulent des avis étonnamment pondérés. En revanche, l’exercice tourne vite à la frustration démocratique dès lors que les élus s’arrogent le droit d’enterrer ces recommandations sans débat public.',
        b('Capstone synthesis: What consensus emerges from the conference on citizen assemblies?', 'Synthèse finale : quel constat commun se dégage du colloque sur les conventions citoyennes ?'),
        [
          b('Randomly selected citizens produce thoughtful proposals when properly briefed, yet frustration erupts if lawmakers shelve them without public debate', 'Bien éclairés par des auditions, les citoyens rendent des avis mesurés, mais la frustration naît si les élus les enterrent sans débat public'),
          b('Random citizen panels consistently propose extreme ideas unless politicians rewrite them in secret', 'Les citoyens tirés au sort formulent toujours des propositions extrêmes inutilisables'),
          b('Elected officials are legally forced to pass every citizen recommendation automatically without discussion', 'Les élus sont contraints d’appliquer chaque avis citoyen automatiquement sans débat'),
          b('Jurists and political scientists disagreed entirely on whether hearings help citizen panels', 'Juristes et politologues divergent totalement sur l’utilité des auditions contradictoires'),
        ],
        {
          voice: 'm2',
          timer: 50,
          explain: b('Consensus: well-briefed citizens write balanced proposals ("avis étonnamment pondérés"); warning ("En revanche"): frustration arises when politicians bury them ("enterrer") without public debate.', 'Accord sur la qualité mesurée des avis citoyens éclairés ; mise en garde après « En revanche » contre l’enterrement des travaux sans débat public.'),
        },
      ),
    ],
    [
      b('Distinguish validated accomplishments ("nul ne le conteste", "sanctuarisés") from targeted reservations ("à cela près que", "rallonges nouvelles").', 'Distinguez les acquis confirmés (« nul ne le conteste ») des réserves ciblées (« à cela près que »).'),
      b('Notice C2 formal modal negations ("on ne saurait + infinitif" without "pas") in high-register radio and policy clips.', 'Repérez « on ne saurait » (sans « pas ») dans les synthèses politiques et culturelles.'),
      b('Even in question 40, wait for the final "En revanche / Toutefois" clause before committing to a summary option.', 'Même à la 40e question, écoutez le dernier « En revanche » avant de valider votre synthèse.'),
      b('Maintain steady pacing: 40-50s clips test focus and rapid distractor trimming more than dictionary obscurity.', 'Gardez un rythme constant : la précision sous fatigue compte plus que le vocabulaire rare.'),
    ],
    [
      ['un coût de réamorçage', b('a cognitive task-switching restart cost', 'perte d’énergie et de temps lors d’un changement de tâche')],
      ['sanctuariser', b('to ring-fence / protect from budget cuts', 'protéger durablement un budget contre toute baisse')],
      ['une rallonge', b('a supplementary budget top-up', 'crédit supplémentaire accordé en plus')],
      ['pondéré(e)', b('balanced / level-headed / measured', 'mesuré, réfléchi et équilibré')],
      ['enterrer (un avis)', b('to shelve / bury quietly without action', 'classer sans suite pour ne rien appliquer')],
    ],
  ),
];

export default lessons;
