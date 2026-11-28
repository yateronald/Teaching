import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Academic essays, legal briefs and cultured journalism in French rely on exact Latin formulas—a fortiori, ipso facto, mutatis mutandis, sine qua non, statu quo and mea culpa. Master their exact meanings, typography, gender and traps at C2 level.',
    'Essais philosophiques, textes juridiques et grande presse manient des locutions latines précises : a fortiori, ipso facto, mutatis mutandis, sine qua non, statu quo ou mea culpa. Maîtrisez-en le sens exact, l’orthographe et les pièges au niveau C2.',
  ),
  outcomes: [
    b('Argue logically using a fortiori, ipso facto, a priori, a posteriori and stricto sensu without inversion errors', 'Raisonner avec rigueur grâce à a fortiori, ipso facto, a priori, a posteriori et stricto sensu'),
    b('Avoid classic C2 traps such as writing "status quo" instead of French le statu quo or misplacing sine qua non', 'Éviter les pièges classiques : le statu quo sans -s final, sine qua non ou l’accord d’ad hoc'),
    b('Deploy de facto, in fine, sui generis, grosso modo and faire son mea culpa across registers accurately', 'Employer de facto, in fine, sui generis, grosso modo et faire son mea culpa à bon escient'),
    b('Compose a dense C2 analytical paragraph integrating Latin locutions with editorial precision', 'Rédiger un paragraphe argumentatif C2 intégrant ces locutions avec justesse'),
  ],
};

const C = 'ex2-latin-learned-phrases';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['ex2-latin-logic-and-proof', 'ex2-latin-logique-et-preuve'],
    b('Logic & proof: a fortiori, ipso facto, stricto sensu', 'Logique et preuve : a fortiori, ipso facto, stricto sensu'),
    b('Strengthen deductive reasoning with exact Latin markers and master French typography rules.', 'Affiner l’argumentation déductive avec des locutions latines précises et respecter la typographie française.'),
    [
      b('Use a fortiori ("all the more so") and ipso facto ("by that very fact") without logical slippage', 'Employer a fortiori (« à plus forte raison ») et ipso facto (« par le fait même ») sans glissement de sens'),
      b('Contrast a priori / a posteriori and clarify definitions with stricto sensu (vs lato sensu)', 'Opposer a priori / a posteriori et délimiter un concept avec stricto sensu'),
      b('Observe French punctuation, spelling (unaccented Latin a) and noun usage (un a priori)', 'Maîtriser l’orthographe (sans accent dans a priori / a fortiori) et la substantivation'),
    ],
    13,
    [
      card(
        b('Five Latin pillars of reasoning & definition', 'Cinq locutions latines de raisonnement'),
        b(
          'High-register French retains Latin connectors for crisp logic: **a fortiori** (*à plus forte raison* — "all the more so / even more so"), **ipso facto** (*par le fait même* — "automatically by that very fact"), **a priori** (*avant toute expérience*, also a masculine noun *un a priori* = preconception), **a posteriori** (*après coup / d’après les faits*, with hindsight or empirical proof), and **stricto sensu** (*au sens strict*, often contrasted with *lato sensu* = in the broad sense).',
          'La prose savante et juridique garde des marqueurs latins d’une grande précision : **a fortiori** (à plus forte raison), **ipso facto** (par le fait même, automatiquement en conséquence), **a priori** (avant l’expérience ; aussi nom masculin invariable : *avoir des a priori*), **a posteriori** (après coup, à la lumière de l’expérience) et **stricto sensu** (au sens strict du terme, par opposition à *lato sensu*).',
        ),
        {
          table: {
            head: [b('Locution', 'Locution'), b('French gloss', 'Équivalent français'), b('Exact C2 nuance', 'Nuance C2 exacte')],
            rows: [
              ['a fortiori', b('all the more so', 'à plus forte raison'), b('validates a stronger case after a weaker one', 'renforce une conclusion déjà acquise')],
              ['ipso facto', b('by that very fact', 'par le fait même'), b('direct automatic consequence without extra proof', 'effet automatique sans démarche supplémentaire')],
              ['a priori', b('before experience / at first sight', 'de prime abord / avant examen'), b('invariable noun: des a priori (no -s!)', 'nom invariable : sans a priori')],
              ['a posteriori', b('in hindsight / empirically', 'après coup / d’après les faits'), b('verified after observation', 'constat fondé sur l’expérience')],
              ['stricto sensu', b('in the strict sense', 'au sens strict'), b('narrows a legal or philosophical definition', 'restreint une notion à son acception exacte')],
            ],
          },
          ex: [
            ['Si la loi interdit le bruit à 22 h, elle proscrit a fortiori les travaux à minuit.', 'If the law forbids noise at 10 p.m., all the more does it ban construction at midnight.'],
            ['La perte de nationalité entraîne ipso facto l’annulation du passeport.', 'Loss of citizenship ipso facto entails cancellation of the passport.'],
            ['Stricto sensu, un traité non ratifié ne crée pas encore d’obligation juridique.', 'Strictly speaking, an unratified treaty does not yet create a legal obligation.'],
          ],
        },
      ),
      tip(
        b('Editorial rule: unaccented « a » & invariable « des a priori »', 'Typographie : pas d’accent sur « a » et invariabilité'),
        b(
          '1) Traditional French publishing writes **a priori, a posteriori, a fortiori** with **no grave accent on a** (since it is the Latin preposition *a*, though 1990 reform accepts *à*). 2) When **a priori** becomes a noun meaning preconceptions, it stays **invariable**: *dépasser ses a priori* (never *a prioris*). 3) Never write *ipso facto que*—it functions as an adverb inside the clause (*Ce refus vaut ipso facto démission*).',
          '1) L’usage éditorial classique écrit **a priori, a posteriori, a fortiori** sans accent sur *a* (la préposition latine *ab/a*). 2) Substantivé, *a priori* demeure **invariable** au pluriel : *avoir des **a priori*** (sans *-s*). 3) **Ipso facto** est un adverbe : on ne dit jamais *ipso facto que…*, mais *cela entraîne ipso facto…*.',
        ),
      ),
      flash(
        b('Logic & proof', 'Logique et preuve'),
        [
          ['a fortiori', b('all the more so (à plus forte raison)', 'à plus forte raison')],
          ['ipso facto', b('by that very fact (par le fait même)', 'automatiquement par le fait même')],
          ['a priori', b('at first sight / preconception', 'avant examen / idée préconçue')],
          ['a posteriori', b('with hindsight / after the facts', 'après coup, d’après l’expérience')],
          ['stricto sensu', b('strictly speaking (au sens strict)', 'au sens strict du terme')],
        ],
      ),
      mc(
        P.best,
        [
          'ipso facto',
          'a posteriori',
          'stricto sensu',
          'a priori',
        ],
        {
          fr: 'Selon le règlement, tout candidat absent à l’épreuve écrite est ___ exclu de l’admission orale.',
          explain: b('Automatic disqualification resulting directly from absence is ipso facto.', 'Une conséquence automatique résultant du fait même se dit ipso facto.'),
        },
      ),
      pairs(
        P.match,
        [
          ['a fortiori', b('all the more reason (even stronger case)', 'à plus forte raison')],
          ['ipso facto', b('automatically by that very fact', 'par le seul fait même')],
          ['a priori', b('at first blush / preconceived notion', 'avant vérification / préjugé')],
          ['a posteriori', b('retrospectively, based on results', 'après constatation des faits')],
          ['stricto sensu', b('in the narrow, technical definition', 'dans l’acception exacte et stricte')],
        ],
      ),
      gap(
        P.complete,
        'Si l’on ne peut tolérer cette négligence chez un stagiaire, on la sanctionnera a ___ chez un cadre ; mais n’agissons pas sur de simples a ___ et analysons plutôt les responsabilités a ___.',
        [['fortiori'], ['priori'], ['posteriori']],
        {
          choices: [
            ['fortiori', 'priori', 'posteriori'],
            ['priori', 'fortiori', 'facto'],
            ['posteriori', 'sensu', 'fortiori'],
          ],
          explain: b('A fortiori (even more so for a manager), des a priori (prejudices, invariable), and a posteriori (after reviewing facts).', 'A fortiori, des a priori (invariable) et a posteriori.'),
        },
      ),
      ord(
        P.order,
        'Stricto sensu, cette décision n’a pas encore valeur de précédent juridique.',
        {
          tr: b('Strictly speaking, this ruling does not yet carry the weight of legal precedent.', 'Stricto sensu, cette décision n’a pas encore valeur de précédent juridique.'),
          extra: ['facto'],
          explain: b('Place Stricto sensu at the front to frame the precise legal scope.', 'Stricto sensu ouvre la phrase pour délimiter le cadre juridique exact.'),
        },
      ),
      dlg(
        b('Seminar debate on ethics and regulation', 'Débat en séminaire de droit et philosophie'),
        b('Prof. Delacroix and Clara examine a constitutional committee ruling.', 'Le professeur Delacroix et Clara discutent d’une décision constitutionnelle.'),
        [['Delacroix', 'm'], ['Clara', 'f']],
        [
          [0, 'Si l’accès aux archives est garanti aux chercheurs indépendants, il doit l’être a fortiori aux commissions parlementaires, non ?', 'If access to archives is guaranteed to independent researchers, all the more must it be guaranteed to parliamentary committees, no?'],
          [1, {
            options: [
              'Exactement, même si stricto sensu la loi de 2008 ne mentionne pas explicitement les sous-commissions.',
              'Exactement, bien que stricto sensu veut dire « sans aucune limite ». ',
              'Non, car ipso facto signifie que la loi refuse tous les chercheurs.',
            ],
            explain: b('Stricto sensu narrows the literal text of the 2008 statute accurately.', '« Stricto sensu » précise exactement la portée littérale du texte de 2008.'),
          }],
          [0, 'Et la dissolution de l’autorité précédente a-t-elle annulé ses avis antérieurs ?', 'And did dissolving the previous authority cancel its earlier opinions?'],
          [1, {
            options: [
              'Non, elle n’entraîne pas ipso facto leur caducité : ce n’est qu’a posteriori que le Conseil d’État tranchera.',
              'Oui, elle entraîne ipso facto que les avis sont des a prioris.',
              'Non, a fortiori elle annule a priori tout le Conseil d’État.',
            ],
            explain: b('N’entraîne pas ipso facto + a posteriori demonstrates crisp C2 legal reasoning.', '« N’entraîne pas ipso facto » et « a posteriori » offrent une réponse C2 rigoureuse.'),
          }],
        ],
      ),
    ],
    [
      b('A fortiori = all the more so; ipso facto = automatically by that very fact.', 'A fortiori = à plus forte raison ; ipso facto = par le fait même.'),
      b('A priori (before/preconception) contrasts with a posteriori (after the facts); des a priori stays invariable.', 'A priori s’oppose à a posteriori ; le nom « des a priori » reste invariable.'),
      b('Stricto sensu narrows a definition to its strict technical sense (vs lato sensu).', 'Stricto sensu restreint une notion à son acception stricte (opposé à lato sensu).'),
    ],
    [
      ['a fortiori', b('all the more so', 'à plus forte raison')],
      ['ipso facto', b('by that very fact', 'par le fait même')],
      ['a priori', b('at first sight / preconception', 'avant examen / préjugé')],
      ['a posteriori', b('with hindsight / empirically', 'après coup, d’après l’expérience')],
      ['stricto sensu', b('in the strict sense', 'au sens strict')],
    ],
  ),

  lesson(
    C,
    2,
    ['ex2-latin-conditions-analogies', 'ex2-latin-conditions-et-analogies'],
    b('Prerequisites, analogies & the « statu quo » trap', 'Conditions, analogies et piège du « statu quo »'),
    b('Use sine qua non, mutatis mutandis, ex nihilo and ad hoc accurately—and avoid English interference on statu quo.', 'Manier sine qua non, mutatis mutandis, ex nihilo et ad hoc — et ne plus confondre statu quo avec l’anglais.'),
    [
      b('Avoid the #1 anglicism: French writes le statu quo (never "status quo")', 'Éviter l’anglicisme fréquent : écrire le statu quo sans -s final'),
      b('Contrast mutatis mutandis ("with necessary adjustments") and ex nihilo ("from scratch")', 'Maîtriser mutatis mutandis (« toutes choses égales ou adaptées ») et ex nihilo (« à partir de rien »)'),
      b('Place invariable ad hoc and condition sine qua non accurately in C2 syntax', 'Construire avec exactitude ad hoc et condition sine qua non'),
    ],
    13,
    [
      card(
        b('Five Latin essentials for conditions & structures', 'Cinq locutions latines de condition et d’analyse'),
        b(
          'Institutional and essay prose draws on five classic expressions: **une condition sine qua non** (an indispensable prerequisite — without which not), **mutatis mutandis** (changing what needs to be changed when transposing a comparison to another case), **le statu quo** (the existing state of affairs — note: **no -s** on *statu* in French!), **ex nihilo** (created from nothing / completely from scratch), and **ad hoc** (specially created for this specific purpose — invariable adjective: *un comité ad hoc, des mesures ad hoc*).',
          'Les essais et textes politiques mobilisent cinq locutions majeures : **une condition sine qua non** (condition absolument indispensable), **mutatis mutandis** (en opérant les adaptations nécessaires d’un cas à l’autre), **le statu quo** (le maintien de l’état actuel — sans *-s* en français !), **ex nihilo** (créé à partir de rien, sans modèle antérieur) et **ad hoc** (conçu tout exprès pour un cas particulier, adjectif invariable).',
        ),
        {
          table: {
            head: [b('Locution', 'Locution'), b('Grammar & spelling', 'Orthographe et syntaxe'), b('Meaning', 'Sens')],
            rows: [
              ['sine qua non', b('follows « condition » (invariable)', 'suit « condition » (invariable)'), b('essential prerequisite', 'indispensable')],
              ['mutatis mutandis', b('parenthetical adverbial', 'incise adverbiale'), b('once due adjustments are made', 'en adaptant ce qui doit l’être')],
              ['le statu quo', b('NO -s on statu! (masculine noun)', 'SANS -s final ! (nom masculin)'), b('maintenance of current state', 'maintien de l’état existant')],
              ['ex nihilo', b('follows créer / bâtir / surgir', 'suit créer / bâtir / surgir'), b('out of nothing / from scratch', 'à partir de rien')],
              ['ad hoc', b('invariable adjective after noun', 'adjectif invariable postposé'), b('set up for one specific task', 'créé spécialement pour ce cas')],
            ],
          },
          ex: [
            ['La transparence financière est la condition sine qua non de notre soutien.', 'Financial transparency is the sine qua non condition of our support.'],
            ['Ce modèle scandinave pourrait, mutatis mutandis, inspirer notre réforme hospitalière.', 'This Scandinavian model could, mutatis mutandis, inspire our hospital reform.'],
            ['L’immobilisme et le maintien du statu quo ne constituent plus une option viable.', 'Inertia and preserving the status quo are no longer a viable option.'],
          ],
        },
      ),
      trap(
        b('French writes « statu quo », NOT « status quo »!', 'Attention : « statu quo » sans -s, jamais « status quo » !'),
        b(
          'English kept the nominative *status quo*, whereas French adopted the Latin ablative **statu quo** (*in statu quo* = in the state in which [things were]). Writing *status quo* in a French C2 essay or article immediately flags English interference! Pronounce it /statykwo/ (or /statyko/). Also remember **une condition sine qua non** (/sine kwanɔn/) always attaches to a noun like *condition*, *clause* or *préalable*—never write *c’est sine qua non* on its own.',
          'Alors que l’anglais écrit *status quo*, le français écrit **le statu quo** (sans *-s*, issu de l’ablatif latin *in statu quo*). L’orthographe anglaise constitue une faute relevée dès le niveau C1/C2 ! De même, **sine qua non** qualifie un nom (*une condition sine qua non*), jamais un adjectif attribut seul (*ce critère est sine qua non* est à éviter).',
        ),
      ),
      flash(
        b('Conditions & structures', 'Conditions et analogies'),
        [
          ['sine qua non', b('indispensable prerequisite (after condition)', 'indispensable (après condition)')],
          ['mutatis mutandis', b('changing what needs changing', 'moyennant les adaptations nécessaires')],
          ['le statu quo', b('the status quo (NO -s in French!)', 'l’état actuel (SANS -s !)')],
          ['ex nihilo', b('from scratch / out of nothing', 'à partir de rien')],
          ['ad hoc', b('tailor-made for one specific case', 'spécialement conçu pour un cas précis')],
        ],
      ),
      mc(
        P.spelling,
        [
          'Le maintien du statu quo devient intenable à moyen terme.',
          'Le maintien du status quo devient intenable à moyen terme.',
          'Le maintien de la statu quo devient intenable à moyen terme.',
          'Le maintien du statu quos devient intenable à moyen terme.',
        ],
        {
          explain: b('French uses masculine singular le statu quo without an -s.', 'En français, on écrit toujours le nom masculin invariable le statu quo (sans -s).'),
        },
      ),
      sort(
        b('Sort into Analogy / status vs Creation / specific condition.', 'Classez : Analogie / situation actuelle ou Création / condition ciblée.'),
        [b('Comparison or existing state', 'Comparaison ou situation existante'), b('Origin or specific mechanism', 'Création ou condition dédiée')],
        [
          ['mutatis mutandis', 0],
          ['ex nihilo', 1],
          ['le statu quo', 0],
          ['une condition sine qua non', 1],
          ['une commission ad hoc', 1],
        ],
      ),
      gap(
        P.complete,
        'On ne bâtit pas une démocratie locale ___ nihilo : il faut créer des instances ___ hoc pour sortir du ___ quo, l’écoute citoyenne étant la condition ___ qua non de la confiance.',
        [['ex'], ['ad'], ['statu'], ['sine']],
        {
          choices: [
            ['ex', 'in', 'a'],
            ['ad', 'ipso', 'ex'],
            ['statu', 'status', 'mutatis'],
            ['sine', 'stricto', 'ad'],
          ],
          explain: b('Ex nihilo, instances ad hoc, sortir du statu quo (no -s), and condition sine qua non.', 'Ex nihilo, instances ad hoc, statu quo sans -s et condition sine qua non.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('The same reasoning can be transposed to energy policy once adapted to sector specifics.', 'Le même raisonnement s’applique à l’énergie, moyennant les adaptations propres au secteur.'),
          b('The same reasoning cannot apply outside telecoms.', 'Ce raisonnement reste strictement limité aux télécoms.'),
          b('The policy must remain frozen without any change.', 'La politique doit rester figée sans aucune retouche.'),
          b('The reform must be rebuilt from total zero.', 'La réforme doit être rebâtie à partir de rien.'),
        ],
        {
          fr: 'Ce qui vaut pour la régulation des télécoms vaut, mutatis mutandis, pour la transition énergétique.',
          explain: b('Mutatis mutandis means transferring a principle to another field with appropriate adjustments.', 'Mutatis mutandis invite à transposer une analyse en opérant les adaptations requises.'),
        },
      ),
      ord(
        P.order,
        'Une instance ad hoc examinera ce dossier mutatis mutandis.',
        {
          tr: b('An ad hoc body will examine this case mutatis mutandis.', 'Une instance ad hoc examinera ce dossier mutatis mutandis.'),
          extra: ['status'],
          explain: b('Invariable ad hoc directly follows Une instance; mutatis mutandis modifies the verb at the end.', 'Ad hoc suit directement le nom féminin sans s’accorder.'),
        },
      ),
      dlg(
        b('Preparing a European policy brief', 'Préparer une note de synthèse européenne'),
        b('Solène and Antoine review an institutional draft before submission.', 'Solène et Antoine relisent un projet de note institutionnelle.'),
        [['Antoine', 'm'], ['Solène', 'f']],
        [
          [0, 'Le rapport compare notre réseau ferroviaire au réseau japonais : puis-je écrire que le succès est transposable tel quel ?', 'The report compares our rail network to Japan’s: can I write that the success is directly transferable as is?'],
          [1, {
            options: [
              'Non, précise plutôt « mutatis mutandis », car nos densités de population diffèrent ; et corrige « status quo » en « statu quo » page quatre !',
              'Oui, écris qu’ils ont bâti le réseau mutatis mutandis ex nihilo hier.',
              'Garde « status quo », c’est la forme exigée par l’Académie française.',
            ],
            explain: b('Mutatis mutandis signals due adaptation, and statu quo catches the classic spelling slip.', '« Mutatis mutandis » nuance la comparaison et « statu quo » corrige l’anglicisme.'),
          }],
          [0, 'Bien vu ! Faut-il aussi mentionner la création d’un comité spécial pour suivre le chantier ?', 'Good catch! Should we also mention setting up a special committee to oversee the project?'],
          [1, {
            options: [
              'Oui : « La mise en place d’un comité ad hoc constitue la condition sine qua non d’un suivi rigoureux. »',
              'Oui : « Un comité ex nihilo est sine qua non pour rester dans le statu quo. »',
              'Non, écrivons plutôt « Un comité ad hoc est très sine qua non ».',
            ],
            explain: b('Comité ad hoc + condition sine qua non uses both invariable phrases with flawless C2 grammar.', '« Comité ad hoc » et « condition sine qua non » respectent parfaitement la syntaxe C2.'),
          }],
        ],
      ),
    ],
    [
      b('French writes le statu quo (NO -s!), never status quo.', 'Le français écrit le statu quo (sans -s final !), jamais status quo.'),
      b('Sine qua non modifies a noun (condition sine qua non); ad hoc is invariable after a noun (mesures ad hoc).', 'Sine qua non complète un nom (condition sine qua non) ; ad hoc est un adjectif invariable.'),
      b('Mutatis mutandis = with due adjustments; ex nihilo = from scratch / out of nothing.', 'Mutatis mutandis = en adaptant ce qui doit l’être ; ex nihilo = à partir de rien.'),
    ],
    [
      ['sine qua non', b('indispensable (prerequisite)', 'absolument indispensable')],
      ['mutatis mutandis', b('with the necessary changes made', 'en adaptant ce qui doit l’être')],
      ['le statu quo', b('the status quo (no -s)', 'le maintien de la situation actuelle')],
      ['ex nihilo', b('out of nothing / from scratch', 'à partir de rien')],
      ['ad hoc', b('specially created for this case', 'institué tout exprès pour ce cas')],
    ],
  ),

  lesson(
    C,
    3,
    ['ex2-latin-rhetoric-and-fault', 'ex2-latin-rhetorique-et-aveu'],
    b('Accountability, nuance & rhetoric: mea culpa to sui generis', 'Aveu, réel et singularité : mea culpa, de facto, sui generis'),
    b('Acknowledge blame with mea culpa, distinguish de facto from formal law, conclude with in fine, and master register.', 'Reconnaître ses torts, distinguer le fait du droit, conclure avec in fine et maîtriser le registre de grosso modo.'),
    [
      b('Use faire son mea culpa, de facto (vs de jure) and in fine accurately in essays and op-eds', 'Employer faire son mea culpa, de facto et in fine avec exactitude'),
      b('Describe unique legal or cultural phenomena with sui generis and avoid informal misuse of grosso modo', 'Qualifier un cas unique avec sui generis et situer le registre de grosso modo'),
      b('Compose a cohesive C2 analytical paragraph deploying at least four Latin locutions effortlessly', 'Rédiger un paragraphe C2 dense mobilisant au moins quatre locutions latines'),
    ],
    13,
    [
      card(
        b('Five Latin formulas for rhetoric & judgement', 'Cinq locutions pour l’analyse et la rhétorique'),
        b(
          'Finish your C2 toolkit with five expressive formulas: **faire son mea culpa** (to acknowledge one’s fault openly — *un mea culpa* is an invariable masculine noun), **de facto** (in fact / in practice regardless of law, contrasted with **de jure** = legally), **in fine** (ultimately / in the final analysis / at the end of a passage), **sui generis** (unique of its own kind, unclassifiable — invariable adjective: *un statut sui generis*), and **grosso modo** (roughly / broadly speaking — useful orally, yet avoid it in very formal written prose in favour of *dans les grandes lignes*).',
          'Complétez votre palette C2 avec cinq tournures majeures : **faire son mea culpa** (reconnaître publiquement sa faute — *un mea culpa*, nom masculin invariable), **de facto** (dans les faits, indépendamment du droit ; opposé à **de jure**), **in fine** (au bout du compte, en dernière instance), **sui generis** (d’un genre unique, inclassable — invariable) et **grosso modo** (en gros, approximativement — courant à l’oral cultivé, mais remplacé à l’écrit soutenu par *dans les grandes lignes* ou *schématiquement*).',
        ),
        {
          ex: [
            ['Après l’échec de la campagne, le dirigeant a fait son mea culpa devant les sociétaires.', 'After the campaign failed, the executive made his mea culpa before members.'],
            ['Bien que la région reste autonome de jure, elle dépend de facto du budget central.', 'Although the region remains autonomous de jure, it depends de facto on the central budget.'],
            ['L’Union européenne constitue une entité politique sui generis, ni simple État ni simple traité.', 'The European Union forms a sui generis political entity, neither mere state nor mere treaty.'],
          ],
        },
      ),
      culture(
        b('How French pronounces Latin—and why « grosso modo » sits lower on the scale', 'Prononciation et registre des locutions latines'),
        b(
          'In modern French, Latin *u* is usually pronounced /y/ inside **statu quo** or **mutatis mutandis** (/mytatis mytãdis/), yet /u/ in **mea culpa** (/meakylpa/ or /meakulpa/) and **quiproquo** (/kipʁɔko/), while *-um* sounds like /ɔm/ (*referendum*, *quorum*). Stylistically, reserve **grosso modo** for spoken briefings: in a C2 essay or thesis, prefer **schématiquement** or **pour l’essentiel**, while **in fine, sui generis** and **de facto** shine at the highest register!',
          'En français contemporain, le *u* latin se prononce souvent /y/ dans *mutatis mutandis* (/mytatis mytãdis/) ou *statu quo*, mais hésite dans *mea culpa* (/meakylpa/) et s’entend /ɔm/ dans *-um* (*quorum*). Côté style, réservez **grosso modo** aux synthèses orales : à l’écrit C2 très soutenu, préférez *schématiquement* ou *dans les grandes lignes*, tandis que **in fine, de facto** et **sui generis** relèvent pleinement du style académique.',
        ),
      ),
      flash(
        b('Rhetoric & judgement', 'Rhétorique et jugement'),
        [
          ['faire son mea culpa', b('to confess one’s fault openly', 'reconnaître publiquement ses torts')],
          ['de facto', b('in practice / in actual fact (vs de jure)', 'dans les faits (opposé à de jure)')],
          ['in fine', b('ultimately / in the final analysis', 'à la fin, en dernière analyse')],
          ['sui generis', b('of its own unique kind', 'd’une nature unique, inclassable')],
          ['grosso modo', b('broadly / roughly speaking (oral/mid-register)', 'en gros, approximativement')],
        ],
      ),
      mc(
        P.best,
        [
          'sui generis',
          'grosso modo',
          'mea culpa',
          'in fine',
        ],
        {
          fr: 'Ce statut hybride entre fondation publique et coopérative échappe aux catégories classiques du droit : c’est un modèle ___.',
          explain: b('Something unclassifiable that forms a category of its own is sui generis.', 'Un objet juridique unique échappant aux catégories habituelles est dit sui generis.'),
        },
      ),
      pairs(
        P.match,
        [
          ['faire son mea culpa', b('to admit fault publicly', 'avouer publiquement son erreur')],
          ['de facto', b('in actual practice (contrasted with de jure)', 'dans la réalité des faits')],
          ['in fine', b('ultimately / when all is said and done', 'au final, en dernier ressort')],
          ['sui generis', b('one-of-a-kind / unclassifiable', 'propre à lui seul, singulier')],
          ['grosso modo', b('roughly / broadly (avoid in high prose)', 'dans les grandes lignes (plutôt oral)')],
        ],
      ),
      gap(
        P.complete,
        'Même si cette instance n’est que consultative de jure, elle oriente de ___ les choix budgétaires ; ___, son président a dû faire son ___ culpa après les dérives constatées.',
        [['facto'], ['in fine'], ['mea']],
        {
          choices: [
            ['facto', 'jure', 'nihilo'],
            ['in fine', 'grosso modo', 'a priori'],
            ['mea', 'statu', 'sine'],
          ],
          explain: b('De jure vs de facto, in fine (ultimately), and faire son mea culpa connect smoothly.', 'De facto (opposé à de jure), in fine et faire son mea culpa.'),
        },
      ),
      dlg(
        b('Editing a C2 philosophical commentary', 'Relecture d’un essai philosophique C2'),
        b('Camille advises Marc on polishing the style of his university article.', 'Camille aide Marc à affiner le style d’un article de revue universitaire.'),
        [['Marc', 'm'], ['Camille', 'f']],
        [
          [0, 'Dans ma conclusion, j’ai écrit : « Grosso modo, cette réforme montre un modèle sui generis qui a échoué de facto. » Ça passe ?', 'In my conclusion I wrote: “Roughly speaking, this reform shows a sui generis model that failed de facto.” Does that work?'],
          [1, {
            options: [
              '« Sui generis » et « de facto » sont parfaits, mais remplace « grosso modo » par « in fine » ou « schématiquement » dans une revue savante !',
              'Enlève « sui generis », c’est bien trop familier pour un article écrit.',
              'Remplace « de facto » par « de mea culpa », ce sera plus précis.',
            ],
            explain: b('Swapping grosso modo for in fine or schématiquement raises the paragraph to pure academic C2 style.', 'Remplacer « grosso modo » par « in fine » ou « schématiquement » unifie le registre académique.'),
          }],
          [0, 'Merci ! Et pour évoquer les excuses publiques des auteurs de la réforme ?', 'Thanks! And to refer to the public apologies of the reform’s authors?'],
          [1, {
            options: [
              'Écris simplement qu’ils ont fait leur mea culpa — au singulier et sans trait d’union ni -s final !',
              'Écris qu’ils ont fait leurs meas culpas devant la presse.',
              'Écris qu’ils ont agi ex nihilo devant la presse.',
            ],
            explain: b('Mea culpa stays invariable even with a plural subject (ils ont fait leur mea culpa).', '« Faire son / leur mea culpa » demeure invariable (ni trait d’union, ni marque du pluriel).'),
          }],
        ],
      ),
      write(
        b('Write a C2 analytical paragraph using Latin locutions', 'Rédiger un paragraphe d’analyse C2'),
        b('Write a cohesive C2 critical or philosophical paragraph (120–170 words) evaluating a public policy, legal reform or cultural debate. Integrate accurately at least four Latin locutions from this course (for example: a priori, a fortiori, ipso facto, stricto sensu, mutatis mutandis, le statu quo, condition sine qua non, ad hoc, de facto, in fine, sui generis, faire son mea culpa).', 'Rédigez un paragraphe argumentatif de niveau C2 (120–170 mots) portant sur une réforme publique, une question juridique ou un débat intellectuel. Intégrez avec exactitude au moins quatre locutions latines du cours (a priori, a fortiori, ipso facto, stricto sensu, mutatis mutandis, statu quo, condition sine qua non, ad hoc, de facto, in fine, sui generis, mea culpa).'),
        120,
        170,
        [
          b('Use at least four Latin phrases with exact meaning, French spelling (e.g. statu quo) and syntax', 'Intégrer au moins quatre locutions latines sans erreur de sens, d’accord ni d’orthographe'),
          b('Maintain uniform C2 academic/editorial register (avoiding colloquial grosso modo in formal prose)', 'Maintenir un registre C2 homogène et rigoureux'),
          b('Build a clear logical progression from premise or condition to final conclusion', 'Assurer une progression logique ferme de l’hypothèse jusqu’à la conclusion'),
        ],
        'À première vue, le maintien du statu quo institutionnel semble garantir une stabilité rassurante ; a posteriori, toutefois, cette inertie fragilise durablement les collectivités locales. Certes, la création d’une agence ad hoc ne constitue pas, stricto sensu, une panacée ni une réforme bâtie ex nihilo. Il n’en reste pas moins que la clarté des responsabilités représente la condition sine qua non d’une action publique crédible : sans gouvernance lisible, le citoyen se détourne ipso facto du débat collectif et, a fortiori, des scrutins de proximité. Avant que les autorités centrales ne soient contraintes de faire leur mea culpa, il importe donc de dépasser nos a priori. In fine, loin des recettes uniformes, chaque territoire devra inventer un équilibre sui generis, transposable mutatis mutandis d’une région à l’autre.',
      ),
    ],
    [
      b('Faire son mea culpa (invariable) = publicly admit fault; sui generis = unique of its kind.', 'Faire son mea culpa (invariable) = reconnaître ses torts ; sui generis = d’un genre unique.'),
      b('De facto (in actual fact) contrasts with de jure (under law); in fine = ultimately.', 'De facto (dans les faits) s’oppose à de jure (en droit) ; in fine = en dernière analyse.'),
      b('Keep grosso modo for speech; choose in fine, schématiquement or pour l’essentiel in formal C2 writing.', 'Réservez grosso modo à l’oral ; privilégiez in fine ou schématiquement dans la prose soutenue.'),
    ],
    [
      ['faire son mea culpa', b('to acknowledge one’s fault openly', 'avouer publiquement sa faute')],
      ['de facto', b('in practice / in fact', 'dans les faits (vs de jure)')],
      ['in fine', b('ultimately / at the end', 'en fin de compte, au terme de l’analyse')],
      ['sui generis', b('unique of its own kind', 'd’un genre propre, inclassable')],
      ['grosso modo', b('roughly / broadly speaking', 'dans les grandes lignes (plutôt oral)')],
    ],
  ),
];

export default lessons;
