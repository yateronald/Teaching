import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Fix one of the most stubborn English-to-French grammar habits! Separate conditional si (never followed by future or conditional) from temporal quand and lorsque (which take future tense for future events), plus au cas où and à condition que.',
    'Corrigez l’un des réflexes anglais les plus tenaces ! Distinguez clairement si conditionnel (jamais suivi du futur ni du conditionnel) de quand et lorsque (qui prennent le futur pour l’avenir), sans oublier au cas où et à condition que.',
  ),
  outcomes: [
    b('Use the present tense after si for future conditions while keeping futur simple after quand/lorsque', 'Employer le présent après si pour l’avenir et le futur après quand / lorsque'),
    b('Build type 2 and type 3 si-clauses accurately (imparfait → cond. présent; PQP → cond. passé)', 'Construire les hypothèses avec si (imparfait → cond. présent ; PQP → cond. passé)'),
    b('Recognize indirect-question si (“whether”), where future and conditional ARE allowed', 'Reconnaître si d’interrogation indirecte, où le futur et le conditionnel sont admis'),
    b('Contrast si, quand, lorsque, au cas où (+ conditionnel), and à condition que (+ subjonctif)', 'Choisir avec nuance entre si, quand, lorsque, au cas où et à condition que'),
  ],
};

const C = 'gr2-si-quand-lorsque';

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['si-vs-quand-future-rule', 'si-contre-quand-regle-du-futur'],
    b('Si vs quand & lorsque: the future tense trap', 'Si contre quand et lorsque : le piège du futur'),
    b('Learn why future plans take the present after si—but require the future after quand and lorsque.', 'Comprendre pourquoi l’avenir exige le présent après si, mais impose le futur après quand et lorsque.'),
    [
      b('Use si + présent (never futur) for real future conditions', 'Employer si + présent (et jamais le futur) pour une condition future'),
      b('Use quand / lorsque + futur in both clauses for future time events', 'Employer quand / lorsque + futur dans les deux propositions pour un fait à venir'),
      b('Elide si to s’ only before il and ils', 'Élider si en s’ uniquement devant il et ils'),
    ],
    13,
    [
      card(
        b('English merges them—French splits them!', 'L’anglais les confond — le français les sépare !'),
        b(
          'In English, both *If he arrives* and *When he arrives* stay in the present tense before *we’ll eat*. French takes the **opposite** approach on *quand / lorsque*:\n\n• **Condition (uncertain)** → **si + présent** → futur / présent / impératif (*S’il **arrive** à midi, nous mangerons.* — NEVER *s’il arrivera*!)\n• **Time (expected)** → **quand / lorsque + futur** → futur (*Quand il **arrivera**, nous mangerons.*)',
          'En anglais, *If he arrives* et *When he arrives* restent tous deux au présent. En français, la logique est nette :\n\n• **Condition (incertaine)** → **si + présent** → futur / présent / impératif (*S’il **arrive** à midi, nous mangerons.* — JAMAIS *s’il arrivera* !)\n• **Temps (attendu dans l’avenir)** → **quand / lorsque + futur** → futur (*Quand il **arrivera**, nous mangerons.*)',
        ),
        {
          table: {
            head: [b('Conjunction', 'Conjonction'), b('Clause 1', 'Subordonnée'), b('Main clause', 'Principale')],
            rows: [
              ['**si** (if)', '**présent**', 'présent / futur / impératif'],
              ['**quand** (when, future)', '**futur**', 'futur / impératif'],
              ['**lorsque** (when, formal)', '**futur**', 'futur / impératif'],
            ],
          },
          ex: [
            ['S’il fait beau dimanche, nous ferons une randonnée.', 'If the weather is nice Sunday, we will go hiking.'],
            ['Quand tu recevras mon mail, appelle-moi !', 'When you receive my email, call me!'],
            ['Lorsqu’elle finira ses études, elle ouvrira son cabinet.', 'When she finishes her studies, she will open her practice.'],
          ],
        },
      ),
      trap(
        b('S’il, s’ils—never *s’elle or *s’on!', 'S’il, s’ils — jamais *s’elle ni *s’on !'),
        b(
          '**si** drops its **-i** ONLY before **il** and **ils**: **s’il vient**, **s’ils veulent**. Keep **si** intact before **elle**, **on**, or any other vowel: **si elle vient**, **si on part**, **si un client appelle**.',
          '**si** ne s’élide qu’avec **il** et **ils** : **s’il vient**, **s’ils veulent**. Gardez toujours **si** en entier devant **elle**, **on** ou toute autre voyelle : **si elle vient**, **si on part**, **si un client appelle**.',
        ),
      ),
      flash(
        b('Si vs quand & lorsque', 'Si contre quand et lorsque'),
        [
          ['s’il fait beau', b('if the weather is nice (present)', 'si + présent devant il')],
          ['si elle vient', b('if she comes (no elision)', 'pas d’élision devant elle')],
          ['quand tu arriveras', b('when you arrive (future!)', 'quand + futur pour l’avenir')],
          ['lorsqu’il aura le temps', b('when he has time (formal future)', 'lorsque + futur (soutenu)')],
          ['si tu peux, appelle-moi', b('if you can, call me (imperative)', 'si + présent → impératif')],
        ],
      ),
      mc(
        P.form,
        ['fait', 'fera', 'faisait', 'ferait'],
        {
          fr: 'S’il ___ beau demain après-midi, nous irons pique-niquer au bord du lac.',
          explain: b('Conditional si NEVER takes the future tense: use present tense fait.', 'Un si de condition ne prend JAMAIS le futur : employez le présent fait.'),
        },
      ),
      mc(
        P.form,
        ['obtiendra', 'obtient', 'obtiendrait', 'obtenait'],
        {
          fr: 'Quand Léa ___ son diplôme en juin, elle cherchera un emploi à Lyon.',
          explain: b('June is in the future and quand asks about a future time point, so French uses futur: obtiendra.', 'En juin est dans l’avenir : quand demande le futur simple obtiendra.'),
        },
      ),
      sort(
        b('Sort by tense after the conjunction.', 'Classez selon le temps qui suit la conjonction.'),
        [b('si + présent (condition)', 'si + présent (condition)'), b('quand / lorsque + futur', 'quand / lorsque + futur')],
        [
          ['Si tu viens demain…', 0],
          ['Quand tu viendras demain…', 1],
          ['S’il répond ce soir…', 0],
          ['Lorsqu’il répondra ce soir…', 1],
          ['Si vous avez besoin d’aide…', 0],
          ['Quand vous aurez besoin d’aide…', 1],
        ],
      ),
      gap(
        P.complete,
        'Si tu ___ tôt ce soir, préviens-moi ; quand tu ___ à la gare, je viendrai te chercher.',
        [['termines'], ['arriveras']],
        {
          choices: [
            ['termines', 'termineras', 'terminais'],
            ['arriveras', 'arrives', 'arriverais'],
          ],
          explain: b('si takes present (termines); future time after quand takes future (arriveras).', 'si prend le présent (termines) ; le futur après quand exige arriveras.'),
        },
      ),
      ord(
        P.order,
        'Lorsqu’il recevra la confirmation, il réservera les billets.',
        {
          tr: 'When he receives the confirmation, he will book the tickets.',
          extra: ['reçoit', 'si'],
          explain: b('Future event after lorsque takes futur simple in both clauses.', 'Un événement futur après lorsque prend le futur dans les deux propositions.'),
        },
      ),
    ],
    [
      b('Never use future tense after conditional si: si + présent → futur / présent / impératif.', 'N’utilisez jamais le futur après un si conditionnel : si + présent → futur / présent / impératif.'),
      b('Use future tense after quand and lorsque when referring to a future moment.', 'Employez le futur après quand et lorsque pour situer un événement à venir.'),
      b('Elide si to s’ only before il and ils—keep si before elle and on.', 'Élidez si en s’ uniquement devant il et ils ; gardez si devant elle et on.'),
    ],
    [
      ['lorsque', b('when (formal synonym of quand)', 'équivalent plus soutenu de quand')],
      ['s’il / s’ils', b('if he / if they', 'élision uniquement devant il / ils')],
      ['si elle / si on', b('if she / if we', 'jamais d’élision devant elle / on')],
    ],
  ),

  lesson(
    C,
    2,
    ['hypothetical-si-and-indirect-si', 'si-hypothese-et-interrogation'],
    b('Hypothetical si & indirect questions (“whether”)', 'Hypothèses avec si et interrogation indirecte'),
    b('Master type 2 and 3 si-clauses without putting conditional after si—and know when si (“whether”) allows the future.', 'Maîtriser les hypothèses sans jamais mettre de conditionnel après si, et reconnaître si (« whether ») qui autorise le futur.'),
    [
      b('Pair si + imparfait with conditionnel présent for imaginary present/future situations', 'Associer si + imparfait au conditionnel présent pour l’hypothèse irréelle'),
      b('Pair si + plus-que-parfait with conditionnel passé for past regrets', 'Associer si + plus-que-parfait au conditionnel passé pour les regrets'),
      b('Spot indirect-question si (“whether”), where future and conditional ARE grammatical', 'Distinguer si d’interrogation indirecte, qui accepte le futur et le conditionnel'),
    ],
    13,
    [
      card(
        b('Hypothetical si—and the “whether” exception', 'Hypothèses avec si — et l’exception « whether »'),
        b(
          'In French schools, teachers repeat: **« Les si n’aiment pas les -rais ! »** Never put the **conditionnel** directly after conditional **si**:\n\n• **Imaginary present/future**: **si + imparfait → conditionnel présent** (*Si j’**avais** le temps, je **partirais**.*)\n• **Unreal past regret**: **si + plus-que-parfait → conditionnel passé** (*Si tu **avais appelé**, je **serais venu**.*)\n\n**One exception**: when **si** means **“whether”** after *savoir, demander, ignorer*, future and conditional ARE allowed: *Je ne sais pas **s’il viendra** demain.*',
          'En français, la règle d’or est connue : **« Les si n’aiment pas les -rais ! »** Ne mettez jamais le **conditionnel** juste après un **si** conditionnel :\n\n• **Hypothèse présente/future** : **si + imparfait → conditionnel présent** (*Si j’**avais** le temps, je **partirais**.*)\n• **Regret passé** : **si + plus-que-parfait → conditionnel passé** (*Si tu **avais appelé**, je **serais venu**.*)\n\n**Exception** : quand **si** introduit une **question indirecte** après *savoir, demander, ignorer*, le futur et le conditionnel sont corrects : *Je ne sais pas **s’il viendra** demain.*',
        ),
        {
          table: {
            head: [b('Type', 'Type'), b('After si', 'Après si'), b('Main clause', 'Principale')],
            rows: [
              [b('Imaginary now', 'Irréel du présent'), '**imparfait**', '**conditionnel présent**'],
              [b('Past regret', 'Irréel du passé'), '**plus-que-parfait**', '**conditionnel passé**'],
              [b('Indirect question', 'Question indirecte'), 'futur / cond. OK', 'Je me demande **si…**'],
            ],
          },
          ex: [
            ['Si nous habitions près de la mer, nous nagerions tous les matins.', 'If we lived near the sea, we would swim every morning.'],
            ['Si elle avait pris le train de 8 h, elle ne serait pas arrivée en retard.', 'If she had taken the 8 a.m. train, she wouldn’t have arrived late.'],
            ['Je me demande si nos collègues accepteront la proposition.', 'I wonder whether our colleagues will accept the proposal.'],
          ],
        },
      ),
      trap(
        b('Watch out for *Si j’aurais…!', 'Attention à la faute *Si j’aurais… !'),
        b(
          'Even some native speakers slip in ultra-casual speech, yet **Si j’aurais su** or **Si tu viendrais** is strictly marked wrong in B1–C2 French. Always step back one tense after **si**: **imparfait** (*avais*, *savais*, *venais*) or **plus-que-parfait** (*avais su*, *étais venu*).',
          'Même à l’oral très familier, *Si j’aurais su* est considéré comme une erreur nette. Après un **si** d’hypothèse, reculez toujours d’un temps : **imparfait** (*avais*, *savais*, *venais*) ou **plus-que-parfait** (*avais su*, *étais venu*).',
        ),
      ),
      flash(
        b('Hypothetical & indirect si', 'Si hypothétique et indirect'),
        [
          ['Si j’avais le temps…', b('If I had time… (imparfait)', 'hypothèse présente à l’imparfait')],
          ['je partirais loin', b('I would leave far away (cond. prés.)', 'conséquence au conditionnel présent')],
          ['Si tu étais venu…', b('If you had come… (PQP)', 'hypothèse passée au plus-que-parfait')],
          ['j’aurais été ravi', b('I would have been delighted (cond. passé)', 'conséquence au conditionnel passé')],
          ['Je ne sais pas s’il viendra.', b('I don’t know whether he’ll come.', 'interrogation indirecte : futur admis')],
        ],
      ),
      mc(
        P.form,
        ['habitions', 'habiterions', 'habitons', 'habiterons'],
        {
          fr: 'Si nous ___ plus près du centre, nous irions au théâtre à pied.',
          explain: b('Conditionnel présent (irions) pairs with imparfait after si: habitions.', 'Le conditionnel présent (irions) appelle l’imparfait après si : habitions.'),
        },
      ),
      mc(
        b('In which sentence is the future tense grammatically right after si?', 'Dans quelle phrase le futur est-il correct après si ?'),
        [
          b('Je ne sais pas s’il viendra demain. (indirect question)', 'Je ne sais pas s’il viendra demain. (interrogation indirecte)'),
          b('S’il viendra demain, nous irons au musée. (condition)', 'S’il viendra demain, nous irons au musée. (condition)'),
          b('Si tu auras le temps, appelle-moi. (condition)', 'Si tu auras le temps, appelle-moi. (condition)'),
          b('Si nous partirons tôt, on évitera la foule. (condition)', 'Si nous partirons tôt, on évitera la foule. (condition)'),
        ],
        {
          explain: b('After savoir / demander, si means “whether” and allows the future tense.', 'Après savoir ou demander, si exprime l’interrogation indirecte et accepte le futur.'),
        },
      ),
      gap(
        P.complete,
        'Si j’___ plus de temps aujourd’hui, j’___ l’italien. L’an dernier, si tu m’___, je serais venu !',
        [['avais'], ['apprendrais'], ['avais prévenu']],
        {
          choices: [
            ['avais', 'aurais', 'ai'],
            ['apprendrais', 'apprenais', 'apprendrai'],
            ['avais prévenu', 'aurais prévenu', 'prévenais'],
          ],
          explain: b('Type 2: imparfait (avais) → cond. présent (apprendrais). Type 3: plus-que-parfait (avais prévenu) → cond. passé.', 'Type 2 : imparfait → cond. présent ; Type 3 : plus-que-parfait → cond. passé.'),
        },
      ),
      ord(
        P.order,
        'Si vous aviez réservé plus tôt, vous auriez payé moins cher.',
        {
          tr: 'If you had booked earlier, you would have paid less.',
          extra: ['réserveriez', 'avez'],
          explain: b('Plus-que-parfait (aviez réservé) after si pairs with conditionnel passé (auriez payé).', 'Le plus-que-parfait après si appelle le conditionnel passé dans la principale.'),
        },
      ),
      pairs(
        P.match,
        [
          ['si + présent → futur', b('real future condition', 'condition réalisable')],
          ['quand + futur → futur', b('expected future time', 'fait futur attendu')],
          ['si + imparfait → cond. présent', b('imaginary present/future', 'hypothèse irréelle')],
          ['si + PQP → cond. passé', b('past regret / counterfactual', 'regret irréel du passé')],
          ['savoir si + futur', b('indirect question (“whether”)', 'interrogation indirecte')],
        ],
      ),
    ],
    [
      b('Type 2: si + imparfait → conditionnel présent; Type 3: si + plus-que-parfait → conditionnel passé.', 'Type 2 : si + imparfait → conditionnel présent ; Type 3 : si + plus-que-parfait → conditionnel passé.'),
      b('Never put conditional (-rais/-rait) directly after conditional si.', 'Ne placez jamais le conditionnel juste après un si conditionnel.'),
      b('Future and conditional ARE normal after si meaning “whether” (Je ne sais pas s’il viendra).', 'Le futur et le conditionnel sont corrects après si interrogatif (Je ne sais pas s’il viendra).'),
    ],
    [
      ['plus-que-parfait', b('past perfect (avais + p.p.)', 'temps composé antérieur au passé')],
      ['conditionnel passé', b('would have (aurais/serais + p.p.)', 'regret ou reproche passé')],
      ['interrogation indirecte', b('indirect question (“whether”)', 'complément de demander / savoir')],
    ],
  ),

  lesson(
    C,
    3,
    ['si-quand-lorsque-au-cas-ou', 'si-quand-lorsque-en-contexte'],
    b('Logic & nuance: si, quand, au cas où, à condition que', 'Nuances : si, quand, au cas où et à condition que'),
    b('Combine time certainty, conditions, precautions (au cas où + cond.), and strict terms (à condition que + subj.) in real planning.', 'Maîtriser certitude temporelle, condition, précaution (au cas où) et exigence (à condition que) dans des situations concrètes.'),
    [
      b('Choose between quand/lorsque (certain) and si (uncertain) to convey tone', 'Choisir entre quand/lorsque (certitude) et si (incertitude) selon l’intention'),
      b('Use au cas où + conditionnel for thoughtful precautions', 'Employer au cas où + conditionnel pour prévoir une éventualité'),
      b('Use à condition que + subjonctif for strict terms', 'Employer à condition que + subjonctif pour poser une exigence'),
    ],
    13,
    [
      card(
        b('Four connectors, four logical attitudes', 'Quatre connecteurs, quatre attitudes logiques'),
        b(
          'Choosing your connector signals **how likely** you think an event is—and each one governs its own mood:\n\n• **quand / lorsque + futur** = expected (“when it happens”)\n• **si + présent** = open possibility (“if it happens”)\n• **au cas où + conditionnel** = remote precaution (“just in case”)\n• **à condition que + subjonctif** = strict rule (“provided that”)',
          'Le choix du connecteur révèle **votre degré de certitude**, et chacun impose son temps ou son mode :\n\n• **quand / lorsque + futur** = événement attendu\n• **si + présent** = hypothèse ouverte\n• **au cas où + conditionnel** = simple précaution\n• **à condition que + subjonctif** = condition indispensable',
        ),
        {
          table: {
            head: [b('Connector', 'Connecteur'), b('Meaning', 'Valeur'), b('Mood / Tense', 'Mode / Temps')],
            rows: [
              ['quand / lorsque', b('when (expected)', 'certitude future'), b('Futur simple', 'Futur simple')],
              ['si', b('if (open)', 'éventualité'), b('Présent (never futur!)', 'Présent (jamais futur)')],
              ['au cas où', b('in case', 'précaution'), b('Conditionnel', 'Conditionnel')],
              ['à condition que', b('provided that', 'exigence stricte'), b('Subjonctif', 'Subjonctif')],
            ],
          },
          ex: [
            ['Prends un pull au cas où il ferait frais ce soir.', 'Take a sweater in case it gets chilly tonight.'],
            ['Je te prête ma voiture à condition que tu fasses le plein.', 'I’ll lend you my car provided you fill the tank.'],
          ],
        },
      ),
      culture(
        b('Subtle politeness in French workplaces', 'Nuance diplomatique au travail'),
        b(
          'Notice how French speakers soften expectations! Saying **Quand vous aurez relu le contrat…** sounds confident and brisk; saying **Si vous avez un moment pour le relire…** sounds flexible and courteous; and adding **au cas où vous auriez des questions…** always takes the **conditionnel** (*auriez*, *seriez*, *pourriez*).',
          'Écoutez la nuance professionnelle : **Quand vous aurez relu le contrat…** marque une attente sûre ; **Si vous avez un moment…** reste souple et courtois ; et la formule polie **au cas où vous auriez des questions…** appelle toujours le **conditionnel**.',
        ),
      ),
      mc(
        P.word,
        ['au cas où', 'si', 'quand', 'lorsque'],
        {
          fr: 'Prends une batterie externe ___ ton téléphone tomberait en panne en route.',
          explain: b('Conditionnel (tomberait) directly after the connector points straight to au cas où.', 'Le conditionnel (tomberait) juste après le connecteur impose au cas où.'),
        },
      ),
      mc(
        P.word,
        ['à condition que', 'au cas où', 'lorsque', 'quand'],
        {
          fr: 'Je te prêterai ma voiture ___ tu me la rendes avant vingt heures.',
          explain: b('Subjunctive (rendes) expresses a strict requirement: à condition que.', 'Le subjonctif (rendes) marque une exigence précise : à condition que.'),
        },
      ),
      sort(
        b('Sort by tense or mood triggered.', 'Classez selon le temps ou le mode imposé.'),
        [b('Présent (si condition)', 'Présent (si condition)'), b('Futur (quand / lorsque)', 'Futur (quand / lorsque)'), b('Conditionnel (au cas où)', 'Conditionnel (au cas où)')],
        [
          ['si le train a du retard', 0],
          ['lorsque l’été arrivera', 1],
          ['au cas où il pleuvrait', 2],
          ['quand tu recevras mon mail', 1],
          ['au cas où vous auriez besoin', 2],
          ['si nous prenons le métro', 0],
        ],
      ),
      gap(
        P.complete,
        'Quand la réunion ___, envoie-moi un message. ___ il y aurait un imprévu, appelle-moi tout de suite !',
        [['finira'], ['Au cas où']],
        {
          choices: [
            ['finira', 'finirait', 'finisse'],
            ['Au cas où', 'Si', 'Quand'],
          ],
          explain: b('Future event after quand takes finira; conditionnel (il y aurait) triggers Au cas où.', 'Fait futur après quand = finira ; conditionnel (il y aurait) = Au cas où.'),
        },
      ),
      dlg(
        b('Planning an outdoor team day', 'Préparer la journée d’équipe'),
        b('Amélie and Sébastien finalize logistics and backup plans.', 'Amélie et Sébastien prévoient la logistique et le plan B.'),
        [['Amélie', 'f'], ['Sébastien', 'm']],
        [
          [0, 'Lorsque le traiteur arrivera vendredi à midi, qui l’accueillera à l’entrée ?', 'When the caterer arrives Friday at noon, who will greet them at the entrance?'],
          [1, {
            options: [
              'Je m’en occupe ! Et s’il pleut pendant le déjeuner, nous installerons les tables sous le préau.',
              'Je m’en occupe ! Et s’il pleuvra pendant le déjeuner, nous installerons les tables.',
              'Je m’en occupe ! Et s’il pleuvrait pendant le déjeuner, nous installerons.',
            ],
            explain: b('Future condition after si always stays in the present tense: s’il pleut.', 'Une condition future après si reste toujours au présent : s’il pleut.'),
          }],
          [0, 'Très bien ! J’ai aussi réservé la grande salle au cas où nous aurions besoin d’un plan B.', 'Great! I also booked the large hall just in case we need a plan B.'],
          [1, {
            options: [
              'Super idée ! Si j’avais pensé à tout comme toi dès lundi, j’aurais été beaucoup moins stressé.',
              'Super idée ! Si j’aurais pensé à tout comme toi dès lundi, j’aurais été moins stressé.',
              'Super idée ! Si je pensais à tout dès lundi, je serais moins stressé hier.',
            ],
            explain: b('Past counterfactual after si takes plus-que-parfait: Si j’avais pensé.', 'Un regret passé après si demande le plus-que-parfait : Si j’avais pensé.'),
          }],
        ],
      ),
      write(
        b('Write a B1 planning message', 'Rédigez un message d’organisation B1'),
        b('Write 3–4 sentences (35–65 words) about an upcoming visit or event. Include quand/lorsque + future, si + present → future, and either au cas où + conditionnel or a hypothetical si clause.', 'Écrivez 3 à 4 phrases (35 à 65 mots) pour organiser un rendez-vous ou un voyage : utilisez quand/lorsque + futur, si + présent → futur, puis au cas où + conditionnel ou une hypothèse avec si.'),
        35,
        65,
        [
          b('Use quand or lorsque + future tense for a planned future step', 'Employer quand ou lorsque + futur simple pour une étape prévue'),
          b('Use si + present tense (never future) for a condition', 'Employer si + présent (jamais futur) pour une condition'),
          b('Include au cas où + conditionnel or a type 2/3 si hypothesis', 'Inclure au cas où + conditionnel ou une hypothèse type 2/3'),
        ],
        'Salut Lucie ! Quand tu arriveras à la gare demain, envoie-moi un SMS et je viendrai te chercher. S’il fait beau, nous déjeunerons sur la terrasse, mais je prends aussi un parapluie au cas où il pleuvrait. Si nous avions plus de jours, nous visiterions aussi la côte !',
        { phrases: ['Quand tu arriveras', 'S’il fait beau', 'au cas où il pleuvrait', 'Si nous avions'] },
      ),
    ],
    [
      b('quand/lorsque + futur (certain time) vs si + présent (open condition).', 'quand/lorsque + futur (moment attendu) contre si + présent (condition).'),
      b('au cas où always governs the conditionnel; à condition que governs the subjonctif.', 'au cas où est suivi du conditionnel ; à condition que est suivi du subjonctif.'),
      b('Never place future or conditional verbs directly after conditional si.', 'Ne placez jamais le futur ni le conditionnel juste après un si conditionnel.'),
    ],
    [
      ['au cas où (+ cond.)', b('just in case', 'pour le cas éventuel où')],
      ['à condition que (+ subj.)', b('provided that', 'sous réserve que')],
    ],
  ),
];

export default lessons;
