import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, exam, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'In C1 French prose, precision with voice and agreement immediately signals mastery. This course trains compound passives (aura été votée, aurait été dissimulée), the delicate par vs de distinction, all three agreement regimes of pronominal verbs, and elegant stylistic alternatives such as se faire and se voir + infinitive.',
    'Dans la prose C1, la maîtrise de la voix et des accords distingue d’emblée un discours accompli. Ce cours entraîne le passif aux temps composés, l’emploi nuancé de par et de, les trois régimes d’accord des verbes pronominaux ainsi que les tournures élégantes comme se faire et se voir + infinitif.',
  ),
  outcomes: [
    b('Build and agree compound passives across passé composé, plus-que-parfait, futur antérieur, past conditional, and past subjunctive', 'Maîtriser le passif aux temps composés (passé composé, plus-que-parfait, futur antérieur, conditionnel passé, subjonctif passé)'),
    b('Distinguish par (specific agent/action) from de (state, feeling, accompaniment) in formal passives', 'Choisir avec justesse entre par et de pour introduire le complément d’agent'),
    b('Apply pronominal agreement rules cleanly to reflexives, reciprocals, and fixed traps like se rendre compte or se succéder', 'Maîtriser l’accord des verbes pronominaux réfléchis, réciproques et des cas invariables (se rendre compte, se succéder)'),
    b('Replace heavy passive chains with pronominal passives, se voir + infinitive, and invariant se faire + infinitive', 'Alléger la phrase C1 grâce au passif pronominal, à se voir + infinitif et à se faire + infinitif invariable'),
  ],
};

const C = 'cj2-passive-pronominal-tenses';
const FA = b('futur antérieur (auxiliaire passif)', 'futur antérieur (auxiliaire passif)');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['compound-passive-and-agent-nuances', 'passif-compose-et-nuances-d-agent'],
    b('Compound passives & par vs de', 'Passif aux temps composés et nuances de par / de'),
    b('Control compound passive auxiliaries and choose par or de with C1 precision.', 'Maîtriser le passif aux temps composés et choisir entre par et de avec rigueur.'),
    [
      b('Conjugate être across compound tenses while keeping participle agreement with the subject', 'Conjuguer être aux temps composés tout en accordant le participe avec le sujet'),
      b('Tell par (active event/agent) apart from de (mental state, habitual accompaniment, surroundings)', 'Distinguer par (action ponctuelle) de de (sentiment, état, environnement)'),
      b('Avoid ungrammatical passives built from indirect-object verbs (remplacer par on ou se voir)', 'Éviter les passifs impossibles avec un COI en utilisant on ou se voir'),
    ],
    13,
    [
      card(
        b('Passive voice in compound tenses', 'La voix passive aux temps composés'),
        b(
          'In any compound passive, **être** takes the compound tense (**a été, avait été, aura été, aurait été, ait été**)—meaning **été** itself stays invariant while the **main verb’s past participle** always agrees in gender and number with the grammatical subject! And note the agent preposition: **par** introduces a concrete action or named doer; **de** introduces a mental state, habit, or spatial frame (*aimé de tous, bordé de chênes*).',
          'À tout temps composé du passif, c’est **être** qui se conjugue (**a été, avait été, aura été, aurait été, ait été**) : **été** reste toujours invariable, tandis que le **participe du verbe principal** s’accorde avec le sujet ! Pour le complément d’agent : **par** marque l’action précise ; **de** marque un sentiment, une habitude ou un décor (*aimé de tous, bordé de chênes*).',
        ),
        {
          table: {
            head: [b('Tense', 'Temps'), b('Passive template', 'Forme passive'), b('Example', 'Exemple')],
            rows: [
              [b('Plus-que-parfait', 'Plus-que-parfait'), 'avait été + PP', 'L’annexe avait déjà été signée avant l’audit.'],
              [b('Futur antérieur', 'Futur antérieur'), 'aura été + PP', 'D’ici vendredi, toutes les demandes auront été traitées.'],
              [b('Conditionnel passé', 'Conditionnel passé'), 'aurait été + PP', 'La fuite aurait été détectée dès janvier.'],
              [b('Subjonctif passé', 'Subjonctif passé'), 'ait été + PP', 'Bien que cette loi ait été votée, son décret tarde.'],
            ],
          },
          ex: [
            ['Respectée de ses pairs et écoutée des étudiants, la doyenne a ouvert le colloque.', 'Respected by her peers and listened to by students, the dean opened the symposium.'],
            ['Le bâtiment a été conçu par une agence lyonnaise puis entouré d’un parc public.', 'The building was designed by a Lyon firm and then surrounded by a public park.'],
          ],
        },
      ),
      tip(
        b('French rejects passives from indirect verbs!', 'Pas de passif avec un COI !'),
        b(
          'English happily says *"She was given an award"* or *"I was told that…"*—French **cannot** turn a **COI** (*donner à, dire à, permettre à, offrir à*) into a passive subject! Never say *Elle a été donnée un prix*. Instead write **On lui a décerné un prix** or **Elle s’est vu décerner un prix**.',
          'Contrairement à l’anglais (*She was given…*), le français **interdit** de transformer un **COI** (*donner à, dire à, permettre à*) en sujet passif ! Ne dites jamais *Elle a été donnée un prix*, mais **On lui a décerné un prix** ou **Elle s’est vu décerner un prix**.',
        ),
      ),
      flash(
        b('C1 passives with de vs par', 'Passifs C1 avec de ou par'),
        [
          ['apprécié de ses collaborateurs', b('valued by one’s colleagues (attitude/feeling)', 'sentiment durable → de')],
          ['bordé d’arbres centenaires', b('lined with century-old trees (spatial frame)', 'décor / environnement → de')],
          ['suivi d’un débat animé', b('followed by a lively debate (sequence)', 'succession habituelle → de')],
          ['rédigée par une juriste', b('drafted by a legal specialist (concrete action)', 'action accomplie par un agent → par')],
          ['aurait été dissimulée', b('was allegedly concealed (press conditional passive)', 'fait rapporté avec réserve')],
        ],
      ),
      conj(
        'être',
        FA,
        [
          ['j’', 'aurai été'],
          ['tu', 'auras été'],
          ['il / elle', 'aura été'],
          ['nous', 'aurons été'],
          ['vous', 'aurez été'],
          ['ils / elles', 'auront été'],
        ],
        {
          given: [0, 3],
          explain: b('This forms the auxiliary block of every futur antérieur passive; été never agrees, only the following past participle does.', 'Ce bloc sert d’auxiliaire au futur antérieur passif ; été reste invariable, seul le participe suivant s’accorde.'),
        },
      ),
      mc(
        P.word,
        ['de / de', 'par / de', 'de / par', 'par / par'],
        {
          fr: 'Entourée ___ hautes falaises et fréquentée ___ de nombreux marcheurs depuis des décennies, la crique demeure préservée.',
          explain: b('Spatial surrounding (entourée de) and habitual attitude/practice (fréquentée de) both take de in formal C1 prose.', 'Le cadre spatial (entourée de) et l’habitude durable (fréquentée de) prennent tous deux de en langue soutenue.'),
        },
      ),
      mc(
        P.best,
        [
          'auraient été transmises',
          'auraient été transmis',
          'auront étées transmises',
          'ont été transmise',
        ],
        {
          fr: 'Selon les enquêteurs, plusieurs notes confidentielles ___ à la presse avant même le conseil d’administration.',
          explain: b('Unverified past claim + passive + feminine plural subject (notes) → auraient été transmises (été invariant, transmises -es).', 'Conditionnel passé passif accordé avec notes confidentielles : auraient été transmises (été reste invariable).'),
        },
      ),
      gap(
        P.complete,
        'Bien que cette charte ___ (voter) à l’unanimité dès mars, elle n’___ pas encore ___ (mettre) en œuvre lorsque le rapport d’audit a paru en juin.',
        [['ait été votée'], ['avait'], ['été mise']],
        {
          choices: [
            ['ait été votée', 'a été votée', 'soit votée'],
            ['avait', 'a', 'aurait'],
            ['été mise', 'étée mise', 'été mis'],
          ],
          explain: b('Bien que + prior event → subjonctif passé passif (ait été votée); prior to juin → plus-que-parfait passif (n’avait pas encore été mise).', 'Bien que + antériorité → subjonctif passé passif (ait été votée) ; avant juin → plus-que-parfait passif (n’avait pas encore été mise).'),
        },
      ),
      ord(
        P.order,
        'Avant que la réforme n’ait été publiée, son contenu avait déjà été divulgué.',
        {
          tr: b('Before the reform had been published, its content had already been leaked.', 'Avant que la réforme n’ait été publiée, son contenu avait déjà été divulgué.'),
          extra: ['est'],
          explain: b('Avant que… ne takes subjonctif passé passive (n’ait été publiée); main clause takes plus-que-parfait passive.', 'Avant que… ne demande le subjonctif passé passif ; la principale est au plus-que-parfait passif.'),
        },
      ),
      dlg(
        b('Reviewing an audit timeline', 'Revoir la chronologie d’un audit'),
        b('Two senior policy officers verify wording before publishing an official briefing.', 'Deux chargés de mission vérifient la formulation d’une note officielle.'),
        [['Claire', 'f'], ['Éric', 'm']],
        [
          [0, 'Éric, est-ce que toutes les recommandations auront été validées d’ici vendredi midi ?', b('Éric, will all the recommendations have been approved by Friday noon?', 'Éric, est-ce que toutes les recommandations auront été validées d’ici vendredi midi ?')],
          [1, {
            options: [
              'Oui, elles auront été examinées par le juriste jeudi soir, même si la première version avait été rédigée à la hâte.',
              'Oui, elles auront étées examinées de le juriste jeudi soir.',
              'Oui, les équipes ont été données le feu vert par le juriste.',
            ],
            explain: b('Été is invariant (auront été examinées par le juriste), and prior drafting uses avait été rédigée.', 'Été est toujours invariable ; l’agent actif prend par ; l’action antérieure prend avait été rédigée.'),
          }],
          [0, 'Très bien. Veillons aussi à écrire « une présidente estimée de ses équipes », pas « par ».', b('Very good. Let’s also make sure we write “a president respected by (de) her teams”, not “par”.', 'Très bien. Veillons aussi à écrire « une présidente estimée de ses équipes », pas « par ».')],
          [1, {
            options: [
              'Tout à fait, car il s’agit d’une marque d’estime durable, et je dirais aussi qu’on lui a confié la coordination.',
              'Tout à fait, mais je préfère écrire qu’elle a été confiée la coordination.',
              'Tout à fait, estimée de tous est moins soutenu que estimée par tous.',
            ],
            explain: b('Avoid passive with indirect verb confier à: use on lui a confié instead of *elle a été confiée.', 'On ne peut pas passiver un COI (confier à) : on écrit on lui a confié.'),
          }],
        ],
      ),
    ],
    [
      b('In compound passives, conjugate être (a été, avait été, aura été, aurait été, ait été); été never agrees.', 'Aux temps composés du passif, seul être se conjugue ; été reste invariable, le participe final s’accorde.'),
      b('Use par for a concrete action/agent, and de for mental states, habits, or surroundings.', 'Employez par pour l’agent actif, et de pour les sentiments, états et décors.'),
      b('Never passivise indirect verbs (donner à, confier à): use on lui a… or se voir + infinitive.', 'Ne passivez jamais un COI (donner à, confier à) : préférez on lui a… ou se voir + infinitif.'),
    ],
    [
      ['à l’unanimité', b('unanimously', 'avec l’accord de tous sans exception')],
      ['divulguer', b('to leak / disclose', 'rendre public ce qui était confidentiel')],
      ['à la hâte', b('hastily / in a rush', 'trop vite, sans soin suffisant')],
      ['décerné à', b('awarded to', 'attribué officiellement en récompense')],
      ['d’ici vendredi', b('by Friday', 'au plus tard vendredi')],
    ],
  ),

  lesson(
    C,
    2,
    ['pronominal-agreement-mastery', 'accord-des-verbes-pronominaux-complexes'],
    b('Pronominal agreements: the C1 diagnostic', 'Accords pronominaux : la méthode C1'),
    b('Solve every reflexive, reciprocal, and idiomatic agreement without guesswork.', 'Résoudre sans hésiter tous les accords des verbes pronominaux réfléchis, réciproques et essentiels.'),
    [
      b('Distinguish essentially pronominal verbs (always agree, except s’arroger) from accidental ones', 'Distinguer verbes essentiellement pronominaux et accidentellement pronominaux'),
      b('Identify whether se functions as COD (agrees) or COI (never agrees!)', 'Repérer si le pronom se est COD (accord) ou COI (invariable)'),
      b('Master classic C1 traps: se rendre compte, se succéder, se nuire, se plaire, s’enfuir, s’apercevoir de', 'Maîtriser les pièges C1 : se rendre compte, se succéder, se nuire, se plaire, s’apercevoir de'),
    ],
    13,
    [
      card(
        b('The three-step pronominal agreement test', 'La méthode en trois étapes'),
        b(
          'Even though every pronominal verb takes **être** in compound tenses, the participle does **NOT** automatically agree with the subject! Run this quick test: **1) Essentially pronominal** (*s’enfuir, s’évanouir, se souvenir de, s’apercevoir de*—the non-pronominal verb doesn’t exist or has a totally different sense): **agrees with the subject** (*Elles se sont aperçues de l’erreur*). **2) Accidental (reflexive/reciprocal)**: swap *être* for *avoir* mentally! If **se** is **COD** (*regarder quelqu’un, féliciter quelqu’un*): **agrees** (*Elles se sont félicitées*). **3)** If **se** is **COI** (*parler à, écrire à, sourire à, succéder à, plaire à, nuire à*) or a **body-part/other COD follows** (*se laver les mains*): **NO agreement** (*Elles se sont parlé*, *Elles se sont écrit des lettres*)!',
          'Même si tous les verbes pronominaux prennent **être**, leur participe ne s’accorde **pas** toujours avec le sujet ! Appliquez ce test : **1) Essentiellement pronominal** (*s’enfuir, se souvenir, s’apercevoir de*) : **accord avec le sujet** (*Elles se sont aperçues de l’erreur*). **2) Réfléchi ou réciproque** : remplacez mentalement *être* par *avoir*. Si **se** est **COD** (*féliciter quelqu’un*) : **accord** (*Elles se sont félicitées*). **3)** Si **se** est **COI** (*parler à, succéder à, plaire à, nuire à*) ou qu’un **autre COD suit** (*se laver les mains*) : **invariable** !',
        ),
        {
          table: {
            head: [b('Category', 'Catégorie'), b('Diagnostic', 'Test'), b('Result', 'Exemple juste')],
            rows: [
              [b('Essentially pronominal', 'Essentiel'), b('Always agrees (except s’arroger)', 'Accord avec le sujet'), 'Elles se sont souvenues de ce détail.'],
              [b('se = COD', 'se = COD'), b('féliciter qui ? → se', 'Accord avec se'), 'Les deux équipes se sont félicitées.'],
              [b('se = COI', 'se = COI'), b('parler / succéder / nuire à qui ?', 'Invariable'), 'Trois directrices se sont succédé.'],
              [b('COD follows verb', 'COD après le verbe'), b('écrire quoi ? → des lettres', 'Invariable (ou accord avec COD antéposé)'), 'Elles se sont écrit de longues lettres.'],
            ],
          },
          ex: [
            ['Elles se sont rendu compte du malentendu dès qu’elles se sont parlé.', 'They realized the misunderstanding as soon as they spoke to each other.'],
            ['Les deux chercheuses se sont serré la main après s’être longtemps opposées.', 'The two researchers shook hands after long opposing each other.'],
          ],
        },
      ),
      trap(
        b('The C1 hall of fame: always invariant!', 'Le tableau d’honneur des invariables C1'),
        b(
          'Memorise these seven C1 stars whose past participle stays **strictly invariant** in compound tenses: **se parler**, **se téléphoner**, **se sourire**, **se succéder**, **se plaire / se déplaire**, **se rire de**, and **se rendre compte de** (*Elles se sont rendu compte*, NEVER *rendues*—because *compte* is the COD placed after the verb!).',
          'Retenez ces sept verbes fréquents au C1 qui restent **toujours invariables** : **se parler, se téléphoner, se sourire, se succéder, se plaire, se rire de** et **se rendre compte de** (*Elles se sont rendu compte*, jamais *rendues*, car *compte* est le COD placé après le verbe !).',
        ),
      ),
      flash(
        b('Agree vs Stay invariant', 'Accord ou invariabilité ?'),
        [
          ['elles se sont aperçues de…', b('they noticed… (essentially pronominal → agrees)', 'verbe essentiellement pronominal → accord')],
          ['elles se sont rendu compte de…', b('they realised… (compte = COD after → invariant)', 'COD « compte » après le verbe → invariable')],
          ['elles se sont succédé', b('they succeeded one another (succéder à = COI → invariant)', 'succéder à → COI → invariable')],
          ['elles se sont souri', b('they smiled at each other (sourire à = COI → invariant)', 'sourire à → COI → invariable')],
          ['elles se sont trompées', b('they were mistaken (se tromper → agrees)', 'verbe pronominal → accord féminin pluriel')],
        ],
      ),
      sort(
        b('Sort each sentence into Agrees with subject or Stays invariable.', 'Classez chaque phrase : accord avec le sujet ou participe invariable.'),
        [b('Agrees with subject', 'Accord avec le sujet'), b('Stays invariable', 'Participe invariable')],
        [
          ['Elles se sont enfuies dès l’ouverture des portes.', 0],
          ['Les deux romancières se sont téléphoné toute la semaine.', 1],
          ['Les deux ministres se sont succédé à ce poste.', 1],
          ['Elles s’étaient méfiées de cette clause ambiguë.', 0],
          ['Elles se sont lavé les mains avant d’entrer.', 1],
          ['Les candidates se sont mutuellement remerciées.', 0],
        ],
      ),
      mc(
        P.spelling,
        ['parlé / écrit', 'parlées / écrites', 'parlées / écrit', 'parlé / écrites'],
        {
          fr: 'Après des mois de brouille, les deux sœurs se sont enfin ___ et se sont ___ de longs courriels.',
          explain: b('Parler à (COI → parlé invariant); écrire quelque chose à quelqu’un (COD « longs courriels » sits AFTER the verb → écrit invariant!).', 'Parler à (COI → parlé invariable) ; écrire des courriels (COD placé après le verbe → écrit invariable).'),
        },
      ),
      mc(
        P.spelling,
        ['aperçues / rendu', 'aperçu / rendues', 'aperçues / rendues', 'aperçu / rendu'],
        {
          fr: 'Les inspectrices se sont vite ___ de l’anomalie, mais les responsables ne s’en étaient pas ___ compte.',
          explain: b('S’apercevoir de is essentially pronominal (agrees → aperçues); se rendre compte has COD compte after (invariant → rendu).', 'S’apercevoir de est essentiellement pronominal (aperçues) ; se rendre compte garde compte comme COD après (rendu invariable).'),
        },
      ),
      gap(
        P.complete,
        'Trois générations de chercheuses se ___ (succéder) dans ce laboratoire ; toutes se ___ (plaire) à travailler ensemble et se ___ (féliciter) de leurs découvertes.',
        [['sont succédé'], ['sont plu'], ['sont félicitées']],
        {
          choices: [
            ['sont succédé', 'sont succédées', 'ont succédé'],
            ['sont plu', 'sont plues', 'ont plu'],
            ['sont félicitées', 'sont félicité', 'ont félicitées'],
          ],
          explain: b('Succéder à & plaire à take COI → invariable (succédé, plu); féliciter quelqu’un takes COD → agrees (félicitées).', 'Succéder à et plaire à ont un COI → invariables (succédé, plu) ; féliciter quelqu’un a un COD → accord (félicitées).'),
        },
      ),
      ord(
        P.order,
        'Les deux déléguées se sont serré la main après s’être longtemps opposées.',
        {
          tr: b('The two delegates shook hands after opposing each other for a long time.', 'Les deux déléguées se sont serré la main après s’être longtemps opposées.'),
          extra: ['serrées'],
          explain: b('Serrer la main (COD follows → serré invariant), while s’opposer agrees with the subject (les deux déléguées → opposées).', 'Serrer la main (COD après le verbe → serré invariable), tandis que s’opposer s’accorde avec le sujet (opposées).'),
        },
      ),
      dlg(
        b('Proofreading an editorial before print', 'Relire un article avant publication'),
        b('Two copy editors hunt down subtle agreement mistakes in a C1 profile.', 'Deux secrétaires de rédaction traquent les fautes d’accord dans un portrait C1.'),
        [['Margaux', 'f'], ['Luc', 'm']],
        [
          [0, 'Regarde cette phrase : « Les deux violonistes se sont succédées sur scène et se sont souries. » Deux fautes d’un coup !', b('Look at this sentence: “The two violinists succeeded each other on stage and smiled at each other.” Two mistakes at once!', 'Regarde cette phrase : « Les deux violonistes se sont succédées sur scène et se sont souries. » Deux fautes d’un coup !')],
          [1, {
            options: [
              'Bien vu ! Succéder à et sourire à sont indirects, donc il faut écrire « se sont succédé » et « se sont souri ».',
              'Bien vu ! Seules les phrases au futur prennent un accord ici.',
              'Ah bon ? Mais avec être, le participe s’accorde toujours avec le sujet, non ?',
            ],
            explain: b('Both succéder à and sourire à take a COI (se = à elles), so both stay strictly invariant.', 'Succéder à et sourire à prennent un COI : les participes restent donc invariables.'),
          }],
          [0, 'Et juste en dessous : « Elles se sont vite aperçues du trac de l’autre, mais ne s’étaient pas encore parlé. »', b('And right below: “They quickly noticed each other’s stage fright, yet hadn’t spoken to each other yet.”', 'Et juste en dessous : « Elles se sont vite aperçues du trac de l’autre, mais ne s’étaient pas encore parlé. »')],
          [1, {
            options: [
              'Là, rien à corriger : s’apercevoir s’accorde avec le sujet (aperçues), et parler à reste invariable (parlé).',
              'Il faudrait corriger parlé en parlées parce qu’elles sont deux femmes.',
              'Il faudrait supprimer le s de aperçues devant du.',
            ],
            explain: b('S’apercevoir de agrees (aperçues); se parler has COI se (parlé invariant).', 'S’apercevoir s’accorde (aperçues) tandis que se parler reste invariable (parlé).'),
          }],
        ],
      ),
    ],
    [
      b('Essentially pronominal verbs agree with the subject (Elles se sont souvenues / aperçues), except s’arroger.', 'Les verbes essentiellement pronominaux s’accordent avec le sujet (sauf s’arroger).'),
      b('Accidental reflexives/reciprocals agree ONLY when se is COD (Elles se sont regardées).', 'Les pronominaux réfléchis/réciproques s’accordent uniquement si se est COD.'),
      b('Never agree when se is COI (se parler, se succéder, se sourire, se nuire, se plaire) or when a COD follows (se serrer la main, se rendre compte).', 'Aucun accord si se est COI (se parler, se succéder, se sourire, se nuire, se plaire) ou si un COD suit le verbe (se rendre compte, se serrer la main).'),
    ],
    [
      ['se succéder', b('to succeed one another', 'venir l’un après l’autre (participe invariable)')],
      ['se rendre compte de', b('to realise / become aware of', 'prendre conscience de (rendu invariable)')],
      ['s’apercevoir de', b('to notice / realise', 'remarquer (s’accorde avec le sujet)')],
      ['se plaire à', b('to take pleasure in', 'trouver du plaisir à (plu invariable)')],
      ['une brouille', b('a falling-out / rift', 'fâcherie entre deux personnes')],
    ],
  ),

  lesson(
    C,
    3,
    ['pronominal-passive-and-style', 'pronominal-passif-et-elegance-c1'],
    b('Pronominal passive & C1 stylistic alternation', 'Passif pronominal et élégance stylistique C1'),
    b('Master the pronominal passive, se voir + infinitif, and invariant se faire + infinitif.', 'Maîtriser le passif pronominal, se voir + infinitif et l’invariabilité de se faire + infinitif.'),
    [
      b('Use the pronominal passive naturally for processes, sales, and general rules (ce livre s’est vendu)', 'Employer le passif pronominal pour les résultats, ventes et vérités générales'),
      b('Control se voir + infinitif and keep se faire + infinitive strictly invariant (elles se sont fait rembourser)', 'Maîtriser se voir + infinitif et garder se faire + infinitif toujours invariable'),
      b('Alternate passive, pronominal, and on cleanly to write fluid C1 institutional or press prose', 'Alterner passif, pronominal et on avec aisance dans un texte soutenu C1'),
    ],
    13,
    [
      card(
        b('Three C1 alternatives to clunky passives', 'Trois tournures C1 pour alléger le passif'),
        b(
          'High-level French avoids stacking awkward passives. Instead, reach for: **1) Le pronominal à sens passif**, where an inanimate subject undergoes an action without naming an agent (*Ces billets se sont arrachés en dix minutes*, *Cette erreur ne se commettra plus*). **2) Se voir + infinitif**, ideal when a person receives an action from an indirect verb (*Elle s’est vu confier la direction*). **3) Se faire + infinitif**, always **invariable** (*Elles se sont fait rembourser*, NEVER *faites*!).',
          'Le français soutenu évite d’accumuler les passifs lourds. Il privilégie trois tournures : **1) Le pronominal passif**, avec un sujet inanimé sans agent exprimé (*Ces billets se sont arrachés en dix minutes*). **2) Se voir + infinitif**, idéal pour contourner l’interdiction du passif avec un COI (*Elle s’est vu confier la direction*). **3) Se faire + infinitif**, dont le participe **fait** est **toujours invariable** (*Elles se sont fait rembourser*).',
        ),
        {
          table: {
            head: [b('Device', 'Procédé'), b('Rule', 'Règle'), b('Example', 'Exemple')],
            rows: [
              [b('Pronominal passive', 'Pronominal passif'), b('Agrees with subject; no agent', 'Accord avec le sujet ; sans agent'), 'Deux mille exemplaires se sont vendus dès mai.'],
              ['se faire + infinitif', b('fait is ALWAYS invariable!', 'fait est TOUJOURS invariable !'), 'Les voyageuses se sont fait indemniser.'],
              ['se voir + infinitif', b('Invariable vu when se = COI', 'vu invariable si se = COI de l’infinitif'), 'La chercheuse s’est vu attribuer une bourse.'],
              ['se voir + participe passé', b('Agrees with subject', 'Accord si suivi d’un participe'), 'Les mesures se sont vues compromises.'],
            ],
          },
          ex: [
            ['Les places pour la première se seraient vendues en moins de deux heures.', 'Tickets for the premiere reportedly sold out in under two hours.'],
            ['Plusieurs collectifs se sont vu refuser l’accès à la tribune.', 'Several groups were refused access to the podium.'],
          ],
        },
      ),
      exam(
        b('Why DALF C1 graders love se voir + infinitif', 'Pourquoi les jurys DALF C1 apprécient se voir + infinitif'),
        b(
          'Whenever you want to put a person in focus with verbs like **accorder, attribuer, confier, imposer, interdire, offrir, refuser** (*to be granted/assigned/refused*), **se voir + infinitif** is both grammatically spotless and stylistically crisp: *Les étudiants se sont vu proposer un nouveau dispositif.*',
          'Dès que vous voulez mettre une personne en sujet avec un verbe à COI (**accorder, attribuer, confier, imposer, interdire, refuser**), **se voir + infinitif** offre une solution impeccable et très élégante : *Les étudiants se sont vu proposer un nouveau dispositif.*',
        ),
      ),
      pairs(
        P.match,
        [
          ['On a vendu cette toile à un musée.', 'Cette toile s’est vendue à un musée.'],
          ['On a confié le projet à Sophie.', 'Sophie s’est vu confier le projet.'],
          ['On a remboursé les clientes.', 'Les clientes se sont fait rembourser.'],
          ['On ne prononce plus ce mot.', 'Ce mot ne se prononce plus guère.'],
          ['On leur a refusé l’entrée.', 'Ils se sont vu refuser l’entrée.'],
        ],
        true,
      ),
      mc(
        P.spelling,
        ['se sont fait', 'se sont faites', 'se sont faire', 'ont fait'],
        {
          fr: 'Après de longues démarches auprès de la compagnie aérienne, les passagères ___ intégralement indemniser.',
          explain: b('Before an infinitive, se faire is ALWAYS invariant: se sont fait indemniser (never *faites).', 'Devant un infinitif, se faire est TOUJOURS invariable : se sont fait indemniser (jamais *faites).'),
        },
      ),
      mc(
        P.spelling,
        ['s’est vu', 's’est vue', 'a été vue', 's’est vu être'],
        {
          fr: 'À l’issue des délibérations, la jeune réalisatrice ___ décerner le grand prix du jury.',
          explain: b('Décerner à quelqu’un → se is COI of décerner (she did not see herself award; she had the prize awarded to her), so vu stays invariant: s’est vu décerner.', 'Décerner à quelqu’un : se est COI de l’infinitif, donc vu reste invariable : s’est vu décerner.'),
        },
      ),
      gap(
        P.complete,
        'En quelques semaines, dix mille billets ___ (se vendre) ; deux associations ___ (se voir) accorder une subvention, tandis que les plaignantes ___ (se faire) entendre par la mairie.',
        [['se sont vendus'], ['se sont vu'], ['se sont fait']],
        {
          choices: [
            ['se sont vendus', 'se sont vendu', 'ont vendus'],
            ['se sont vu', 'se sont vues', 'ont vu'],
            ['se sont fait', 'se sont faites', 'se sont faire'],
          ],
          explain: b('Pronominal passive agrees with billets (se sont vendus); se voir + accorder à (COI → invariant vu); se faire + infinitive (always invariant fait).', 'Passif pronominal accordé à billets (se sont vendus) ; se voir + COI (vu invariable) ; se faire + infinitif (fait toujours invariable).'),
        },
      ),
      ord(
        P.order,
        'Ces réformes se sont révélées efficaces dès qu’elles ont été appliquées.',
        {
          tr: b('These reforms proved effective as soon as they were implemented.', 'Ces réformes se sont révélées efficaces dès qu’elles ont été appliquées.'),
          extra: ['révélé'],
          explain: b('Se révéler + adjective agrees with the subject (réformes → révélées); passive agrees too (appliquées).', 'Se révéler s’accorde avec le sujet (réformes → révélées), comme le passif appliquées.'),
        },
      ),
      dlg(
        b('Debriefing a cultural grant decision', 'Bilan d’une attribution de subvention'),
        b('Two board members review how the press covered their committee’s decision.', 'Deux membres d’un jury commentent la réception de leur décision dans la presse.'),
        [['Hélène', 'f'], ['Vincent', 'm']],
        [
          [0, 'As-tu vu l’article ? Il précise que deux collectifs se sont vu retirer leur agrément l’an dernier.', b('Did you see the article? It mentions two collectives had their accreditation withdrawn last year.', 'As-tu vu l’article ? Il précise que deux collectifs se sont vu retirer leur agrément l’an dernier.')],
          [1, {
            options: [
              'Oui, mais il montre aussi que les nouvelles règles se sont appliquées sans heurts une fois qu’elles avaient été expliquées.',
              'Oui, mais les collectifs ont été retirés leur agrément par le comité.',
              'Oui, et les associations se sont faites entendre hier.',
            ],
            explain: b('Pronominal passive (se sont appliquées) + pluperfect passive (avaient été expliquées) work seamlessly together.', 'Passif pronominal (se sont appliquées) et plus-que-parfait passif (avaient été expliquées) s’enchaînent avec fluidité.'),
          }],
          [0, 'Et la lauréate, elle a pu récupérer ses fonds rapidement ?', b('And the laureate—was she able to get her funding quickly?', 'Et la lauréate, elle a pu récupérer ses fonds rapidement ?')],
          [1, {
            options: [
              'Oui, elle s’est fait verser la première tranche dès que le contrat a été paraphé.',
              'Oui, elle s’est faite verser la première tranche dès hier.',
              'Oui, elle a été versée la somme par le trésorier.',
            ],
            explain: b('Se faire + infinitive stays invariable (elle s’est fait verser), paired cleanly with compound passive (a été paraphé).', 'Se faire + infinitif reste invariable (elle s’est fait verser), suivi du passif composé (a été paraphé).'),
          }],
        ],
      ),
      write(
        b('Write a C1 institutional summary', 'Rédigez une synthèse institutionnelle C1'),
        b('Write 75 to 115 words summarising the outcome of a public policy, cultural project, or corporate audit. Include at least one compound passive (plus-que-parfait, futur antérieur, or conditionnel passé), one tricky pronominal verb with exact agreement or invariance (se rendre compte, se succéder, se parler, s’apercevoir), and one se voir + infinitive or se faire + infinitive construction.', 'Écrivez 75 à 115 mots pour résumer le bilan d’une réforme, d’un projet culturel ou d’un audit. Incluez au moins un passif composé (plus-que-parfait, futur antérieur ou conditionnel passé), un pronominal à accord délicat (se rendre compte, se succéder, s’apercevoir…) et une tournure en se voir ou se faire + infinitif.'),
        75,
        115,
        [
          b('Conjugate and agree a compound passive accurately (été invariant, main participle agreed)', 'Accorder avec exactitude un passif à un temps composé'),
          b('Apply C1 pronominal agreement or invariance cleanly (se succéder, se rendre compte, s’apercevoir…)', 'Maîtriser l’accord ou l’invariabilité d’un verbe pronominal complexe'),
          b('Include se faire + infinitive (invariant) or se voir + infinitive naturally in C1 register', 'Intégrer naturellement se faire ou se voir + infinitif dans un style C1'),
        ],
        'Lors de la refonte du réseau culturel régional, trois directions s’étaient succédé sans parvenir à stabiliser le budget. Lorsque les élus se sont enfin rendu compte de l’impasse, une nouvelle charte avait déjà été rédigée par une mission indépendante. Dès sa publication, deux associations de quartier se sont vu confier la gestion des salles et plusieurs artistes se sont fait rembourser leurs frais engagés. Bien que certaines réserves aient été formulées au départ, ces mesures se sont rapidement révélées efficaces et d’ici décembre tous les équipements auront été rénovés.',
        {
          phrases: ['s’étaient succédé', 'avait déjà été rédigée', 'se sont vu confier'],
        },
      ),
    ],
    [
      b('Pronominal passive replaces agentless passives: Ces billets se sont vendus en une heure.', 'Le passif pronominal remplace un passif sans agent : Ces billets se sont vendus en une heure.'),
      b('Se faire + infinitive NEVER agrees: Elles se sont fait entendre / rembourser.', 'Se faire + infinitif est TOUJOURS invariable : Elles se sont fait entendre / rembourser.'),
      b('Se voir + infinitive replaces forbidden COI passives: Elle s’est vu confier / refuser le poste.', 'Se voir + infinitif remplace le passif interdit d’un COI : Elle s’est vu confier / refuser le poste.'),
    ],
    [
      ['s’arracher (un produit)', b('to sell out fast / snap up', 'se vendre très vite en masse')],
      ['parapher', b('to initial / sign off on', 'apposer ses initiales sur un document officiel')],
      ['un agrément', b('an official accreditation', 'autorisation officielle délivrée par une autorité')],
      ['sans heurts', b('smoothly / without friction', 'sans conflit ni difficulté majeure')],
      ['une refonte', b('an overhaul / redesign', 'réorganisation profonde d’un système')],
    ],
  ),
];

export default lessons;
