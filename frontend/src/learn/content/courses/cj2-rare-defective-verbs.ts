import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, exam, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'At C2 mastery, French rewards precision with rare full paradigms (vaincre, acquérir, mouvoir), defective verbs whose missing tenses leave only brilliant surviving idioms (choir, échoir, faillir, gésir, clore), and subtle literary variants (asseoir, surseoir, eût-il su). Explore these linguistic gems without ever sounding stiff.',
    'Au niveau C2, la maîtrise du français passe par le maniement exact de verbes rares complets (vaincre, acquérir, mouvoir), de verbes défectifs dont ne subsistent que des formes précieuses (choir, échoir, faillir, gésir, clore) et de nuances littéraires subtiles (asseoir, surseoir, eût-il su). Dominez ces raffinements avec discernement.',
  ),
  outcomes: [
    b('Conjugate vaincre, acquérir, and mouvoir/émouvoir without orthographical slips (-c, -rr-, mû vs ému)', 'Conjuguer vaincre, acquérir et mouvoir/émouvoir sans faute d’orthographe (-c, -rr-, mû vs ému)'),
    b('Deploy surviving forms of defective verbs accurately: faillir, gésir, choir, échoir, and clore', 'Employer à juste titre les formes attestées de faillir, gésir, choir, échoir et clore'),
    b('Navigate double stems (asseoir, payer) and rare legal/formal verbs such as surseoir', 'Maîtriser les doubles radicaux (asseoir) et des verbes rares comme surseoir à'),
    b('Interpret and selectively deploy literary imperfect/pluperfect subjunctive inversions (eût-il su, fût-ce)', 'Interpréter et employer avec justesse les inversions littéraires comme eût-il su et fût-ce'),
  ],
};

const C = 'cj2-rare-defective-verbs';
const PRES = b('présent', 'présent');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['rare-full-paradigms-vaincre-acquerir-mouvoir', 'verbes-rares-vaincre-acquerir-mouvoir'],
    b('Rare complete verbs: vaincre, acquérir, mouvoir', 'Verbes rares complets : vaincre, acquérir, mouvoir'),
    b('Master the subtle consonant, double-r, and circumflex rules of three high-level C2 paradigms.', 'Maîtriser consonnes, double r et accents circonflexes de trois grands verbes C2.'),
    [
      b('Conjugate vaincre / convaincre cleanly: il vainc (no -t!) vs nous vainquons', 'Conjuguer vaincre / convaincre sans erreur : il vainc (sans -t) et nous vainquons'),
      b('Master acquérir / conquérir across boot shifts (j’acquiers / nous acquérons) and future -rr- (j’acquerrai)', 'Maîtriser acquérir / conquérir : alternance acquiers/acquérons et futur en -rr- (j’acquerrai)'),
      b('Distinguish mû (circumflex only in masculine singular) from ému and promu (no circumflex)', 'Distinguer mû (circonflexe au masculin singulier) d’ému et promu (sans accent)'),
    ],
    13,
    [
      card(
        b('Three C2 powerhouses full of orthographical traps', 'Trois verbes C2 riches en subtilités'),
        b(
          'Even seasoned native writers hesitate over these three full paradigms. **Vaincre** (and *convaincre*) ends in **-c** at the 3rd person singular (**il vainc, il convainc**—NEVER add a *-t*!), then shifts **c → qu** before every vowel (**nous vainquons, il vainquit**). **Acquérir** (and *conquérir*) shifts **é → ie** inside the boot (**j’acquiers / ils acquièrent**) and drops the *i* in the future with **-rr-** (**j’acquerrai**). **Mouvoir** (*je meus, nous mouvons*) takes **mû** (masculine singular only!), whereas **émouvoir** and **promouvoir** take **ému** and **promu** without any circumflex.',
          'Même des rédacteurs chevronnés hésitent devant ces trois verbes. **Vaincre** (*convaincre*) se termine par **-c** à la 3e personne (**il vainc, il convainc**, jamais de *-t* !), puis change **c → qu** devant voyelle (**nous vainquons, il vainquit**). **Acquérir** (*conquérir*) alterne **é → ie** (**j’acquiers / ils acquièrent**) et perd le *i* au futur avec deux **r** (**j’acquerrai**). **Mouvoir** donne **mû** (au masculin singulier seulement), tandis qu’**émouvoir** et **promouvoir** s’écrivent **ému** et **promu** sans circonflexe.',
        ),
        {
          table: {
            head: [b('Verb', 'Verbe'), b('Présent (il / nous / ils)', 'Présent (il / nous / ils)'), b('Futur / Passé simple / PP', 'Futur / Passé simple / PP')],
            rows: [
              ['vaincre / convaincre', 'il vainc / vainquons / vainquent', 'vaincra / vainquit / vaincu'],
              ['acquérir / conquérir', 'il acquiert / acquérons / acquièrent', 'acquerra / acquit / acquis'],
              ['mouvoir', 'il meut / mouvons / meuvent', 'mouvra / mut / mû (mue, mus)'],
              ['émouvoir / promouvoir', 'il émeut / émouvons / émeuvent', 'émouvra / émut / ému (émue)'],
            ],
          },
          ex: [
            ['Sa rigueur démonstrative convainc peu à peu même les esprits les plus sceptiques.', 'His demonstrative rigour gradually convinces even the most sceptical minds.'],
            ['L’oratrice a profondément ému l’auditoire par un récit d’une rare sobriété.', 'The speaker deeply moved the audience with a remarkably restrained account.'],
          ],
        },
      ),
      trap(
        b('Three classic C2 exam traps in one glance', 'Trois pièges classiques au niveau C2'),
        b(
          '1) **Il convainc**—never *convainct* or *convaint*. 2) **J’acquerrai / nous acquerrons**—watch the **e + rr** without an *i* (unlike *je courrai*, no vowel disappears silently!). 3) **Mû par l’ambition** carries `^` ONLY in masculine singular (feminine **mue**, plural **mus / mues**), while **ému** and **promu** NEVER take a circumflex.',
          '1) **Il convainc** : jamais *convainct* ! 2) **J’acquerrai / nous acquerrons** : deux **r** précédés d’un **e**, sans **i**. 3) **Mû par l’ambition** porte un accent circonflexe au seul masculin singulier (**mue, mus**), alors qu’**ému** et **promu** n’en prennent jamais !',
        ),
      ),
      flash(
        b('Idiomatic C2 phrases with these verbs', 'Tournures soutenues C2'),
        [
          ['mû par la curiosité', b('driven / motivated by curiosity', 'animé par un mobile intérieur')],
          ['acquérir droit de cité', b('to gain full acceptance / legitimacy', 'être pleinement reconnu et admis')],
          ['vaincre ses réticences', b('to overcome one’s reluctance', 'surmonter ses doutes')],
          ['se laisser émouvoir par', b('to be moved by', 'ressentir une vive émotion devant')],
          ['il acquiert de l’autorité', b('he/she gains authority', 'singulier de acquérir (-ie-)')],
        ],
      ),
      conj(
        'vaincre',
        PRES,
        [
          ['je', 'vaincs'],
          ['tu', 'vaincs'],
          ['il / elle', 'vainc'],
          ['nous', 'vainquons'],
          ['vous', 'vainquez'],
          ['ils / elles', 'vainquent'],
        ],
        {
          given: [0, 3],
          explain: b('Ends in -cs, -cs, -c (no -t!) in singular; shifts to -qu- before vowels in plural.', 'Singulier en -cs, -cs, -c (sans -t) ; passage à -qu- devant voyelle au pluriel.'),
        },
      ),
      conj(
        'acquérir',
        PRES,
        [
          ['j’', 'acquiers'],
          ['tu', 'acquiers'],
          ['il / elle', 'acquiert'],
          ['nous', 'acquérons'],
          ['vous', 'acquérez'],
          ['ils / elles', 'acquièrent'],
        ],
        {
          given: [0, 3],
          explain: b('Notice the boot shift: -ie- in je/tu/il/ils (with grave accent -iè- in ils acquièrent), -é- in nous/vous.', 'Alternance vocalique : -ie- à je/tu/il/ils (avec è dans acquièrent), et -é- à nous/vous.'),
        },
      ),
      mc(
        P.spelling,
        ['convainc', 'convainct', 'convaint', 'convainque'],
        {
          fr: 'Malgré la complexité des données, cette présentation ___ d’emblée la majorité des experts.',
          explain: b('Present indicative 3rd singular of convaincre ends simply in -c: il/elle convainc (no -t!).', 'La 3e personne du singulier au présent de l’indicatif prend -c sans -t : elle convainc.'),
        },
      ),
      gap(
        P.complete,
        'Si ces jeunes chercheuses ___ (acquérir) davantage de moyens l’an prochain, leur laboratoire ___ (acquérir) une visibilité internationale, ___ (mouvoir) par une ambition collective.',
        [['acquièrent'], ['acquerra'], ['mû']],
        {
          choices: [
            ['acquièrent', 'acquérent', 'acquèrent'],
            ['acquerra', 'acquérira', 'acquièra'],
            ['mû', 'mu', 'émû'],
          ],
          explain: b('Present plural ils/elles acquièrent (-iè-), future acquerra (e + rr), masculine singular participle mû agreeing with leur laboratoire.', 'Présent pluriel acquièrent (-iè-), futur acquerra (-err-) et participe mû accordé à laboratoire.'),
        },
      ),
      ord(
        P.order,
        'Bien qu’il ne vainque pas tous les obstacles d’emblée, il acquerra une autorité durable.',
        {
          tr: b('Although he does not overcome every obstacle right away, he will gain lasting authority.', 'Bien qu’il ne vainque pas tous les obstacles d’emblée, il acquerra une autorité durable.'),
          extra: ['vainc'],
          explain: b('Subjunctive uses -qu- (qu’il vainque), while future of acquérir uses acquerra.', 'Le subjonctif prend -qu- (vainque), et le futur d’acquérir prend acquerra.'),
        },
      ),
      dlg(
        b('After a doctoral defence', 'Après une soutenance de thèse'),
        b('Two jury members discuss a candidate’s command of argument and style.', 'Deux membres d’un jury commentent la prestation d’une doctorante.'),
        [['Professeure Lemaire', 'f'], ['Directeur Garnier', 'm']],
        [
          [0, 'Franchement, la justesse de sa démonstration convainc dès la première partie, même si le début m’a paru un peu dense.', b('Honestly, the soundness of her argument convinces from the very first part, even if the opening felt a bit dense.', 'Franchement, la justesse de sa démonstration convainc dès la première partie, même si le début m’a paru un peu dense.')],
          [1, {
            options: [
              'Oui, et la manière dont elle a ému le public lors de sa conclusion prouve qu’elle acquerra très vite une belle autorité.',
              'Oui, et elle a émû le public avant qu’elle acquérira une belle autorité.',
              'Oui, convainct dès le début et mûe par la passion.',
            ],
            explain: b('Ému has NO circumflex (unlike masculine singular mû), and future of acquérir is acquerra.', 'Ému ne prend jamais d’accent circonflexe, et le futur d’acquérir s’écrit acquerra.'),
          }],
          [0, 'Sans compter qu’elle a su vaincre une question particulièrement piégeuse sur les archives !', b('Not to mention she managed to overcome a particularly tricky question about the archives!', 'Sans compter qu’elle a su vaincre une question particulièrement piégeuse sur les archives !')],
          [1, {
            options: [
              'C’est indéniable : les thèses qui acquièrent une telle maîtrise formelle deviennent vite des références.',
              'C’est indéniable : les thèses qui acquérent une telle maîtrise restent rares.',
              'C’est indéniable : ce jury ne s’est pas laissé mouvoir.',
            ],
            explain: b('3rd plural present of acquérir takes the grave accent and -ie-: acquièrent.', 'La 3e personne du pluriel au présent s’écrit acquièrent (avec accent grave).'),
          }],
        ],
      ),
    ],
    [
      b('Vaincre / convaincre: 3rd sg il vainc / il convainc (no -t!), shifting c → qu before vowels.', 'Vaincre / convaincre : il vainc / il convainc (sans -t), puis -qu- devant voyelle.'),
      b('Acquérir: j’acquiers / nous acquérons / ils acquièrent; future j’acquerrai (-err-).', 'Acquérir : j’acquiers / nous acquérons / ils acquièrent ; futur j’acquerrai (-err-).'),
      b('Mouvoir → mû (m.sg. only), mue, mus; émouvoir → ému and promouvoir → promu (no ^).', 'Mouvoir → mû (masculin singulier seulement) ; émouvoir → ému et promouvoir → promu (sans ^).'),
    ],
    [
      ['d’emblée', b('right away / from the outset', 'immédiatement, dès le départ')],
      ['mû par', b('driven / motivated by', 'animé intérieurement par')],
      ['acquérir droit de cité', b('to win acceptance / legitimacy', 'être admis et reconnu durablement')],
      ['une soutenance', b('a thesis defence', 'présentation orale d’une thèse devant un jury')],
      ['indéniable', b('undeniable', 'qu’on ne peut contester')],
    ],
  ),

  lesson(
    C,
    2,
    ['defective-verbs-choir-echoir-faillir-gesir', 'verbes-defectifs-choir-echoir-faillir-gesir'],
    b('Defective verbs: choir, échoir, faillir, gésir, clore', 'Verbes défectifs : choir, échoir, faillir, gésir, clore'),
    b('Know exactly which forms survive in modern French—from ci-gît and le cas échéant to il a failli.', 'Savoir quelles formes survivent en français moderne : ci-gît, le cas échéant, il a failli, à huis clos.'),
    [
      b('Use surviving forms of gésir (ci-gît, il gisait, gisant) and avoid its non-existent tenses', 'Employer les formes vivantes de gésir (ci-gît, il gisait, gisant) sans inventer de temps disparus'),
      b('Master échoir (il échoit, le cas échéant, délai échu) and choir / déchoir (chu, déchu)', 'Maîtriser échoir (il échoit, le cas échéant, délai échu) ainsi que choir / déchoir'),
      b('Distinguish faillir + infinitif (“nearly did”) from the formal/archaic il s’en faut de peu and clore', 'Distinguer faillir + infinitif et ses vestiges figés, et manier clore (il clôt, clos, à huis clos)'),
    ],
    13,
    [
      card(
        b('Defective verbs: broken paradigms, vivid survivors', 'Verbes défectifs : paradigmes incomplets, expressions vivantes'),
        b(
          'A **defective verb** has lost parts of its conjugation over centuries, yet its surviving forms flourish in C2 prose, law, and everyday idioms! **Faillir** thrives in the passé composé/simple + infinitive (*j’ai failli tomber*, *il faillit périr*). **Gésir** (*to lie motionless*) survives in **present** (*ci-gît*, *ils gisent*), **imparfait** (*il gisait*), and **gisant**—with NO future and NO past participle! **Choir** leaves mainly the infinitive (*laisser choir*) and participle **chu** (*ange déchu*). **Échoir** (*to fall due / befall*) appears in 3rd-person legal/formal style (*il échoit*, *le cas échéant*, *un bail échu*). **Clore** (*je clos, il clôt, je clorai, clos*) lacks any imparfait.',
          'Un **verbe défectif** a perdu certains temps au fil de l’histoire, mais ses formes survivantes restent incontournables à l’écrit soigné et en droit ! **Faillir** vit surtout au passé composé/simple (*j’ai failli tomber*). **Gésir** ne s’emploie qu’au **présent** (*ci-gît, ils gisent*), à l’**imparfait** (*il gisait*) et en **gisant** (pas de futur ni de participe passé !). **Choir** survit à l’infinitif et au participe **chu** (*déchu*). **Échoir** s’emploie à la 3e personne (*il échoit, le cas échéant, échu*). **Clore** (*il clôt, je clorai, clos*) n’a ni imparfait ni passé simple.',
        ),
        {
          table: {
            head: [b('Verb', 'Verbe'), b('Surviving forms', 'Formes vivantes'), b('Missing / avoided', 'Temps absents ou inusités')],
            rows: [
              ['faillir (to nearly do)', 'j’ai failli / il faillit + inf.', b('Present/imparfait except archaisms', 'Présent/imparfait courants')],
              ['gésir (to lie prostrate)', 'il gît, ils gisent, il gisait, gisant', b('No passé composé, no future!', 'Pas de temps composés ni futur')],
              ['échoir (to fall due / befall)', 'il échoit (échet), ils échoient, échéant, échu', b('1st/2nd persons never used', '1re et 2e personnes')],
              ['choir / déchoir', 'laisser choir, il choit / chut, chu / déchu', b('Imparfait nonexistent', 'Pas d’imparfait')],
              ['clore (to close / conclude)', 'je clos, il clôt, je clorai, clos / close', b('No imparfait, no passé simple, no nous/vous pres.', 'Pas d’imparfait ni passé simple')],
            ],
          },
          ex: [
            ['Le cas échéant, l’indemnité qui vous échoit sera versée avant que le délai ne soit échu.', 'If applicable, the compensation falling due to you will be paid before the deadline expires.'],
            ['L’ancien chêne gisait en travers du chemin, tandis que le silence faillit nous effrayer.', 'The old oak lay across the path, while the silence nearly frightened us.'],
          ],
        },
      ),
      culture(
        b('From tombstones to boardrooms: why defective verbs endure', 'Des épitaphes aux contrats : la survie des défectifs'),
        b(
          'Walk through Père-Lachaise and you will read **« Ci-gît… »** ("Here lies…"). Open a legal deed or parliamentary rulebook and you immediately meet **« le cas échéant »** (from *échoir*: "should the occasion arise"), **« à huis clos »** (from *clore*: "behind closed doors"), and **« sans coup férir »** (from lost *férir*, "without striking a blow").',
          'Promenez-vous au Père-Lachaise : vous lirez **« Ci-gît… »**. Ouvrez un contrat ou un règlement : vous croiserez **« le cas échéant »** (participe d’*échoir*), **« à huis clos »** (de *clore*) et **« sans coup férir »** (vestige de l’ancien verbe *férir*, « sans livrer combat »).',
        ),
      ),
      flash(
        b('Defective verb gems to know cold', 'Joyaux des verbes défectifs'),
        [
          ['le cas échéant', b('if need be / should the occasion arise', 'si le cas se présente (participe présent d’échoir)')],
          ['à huis clos', b('behind closed doors / in camera', 'sans public, portes closes (clore)')],
          ['sans coup férir', b('without striking a blow / without opposition', 'sans rencontrer aucune résistance')],
          ['un mandat échu', b('an expired / matured term', 'arrivé à son terme (échoir)')],
          ['ci-gît', b('here lies (on a tombstone or metaphorically)', 'formule figée de gésir')],
        ],
      ),
      conj(
        'gésir',
        PRES,
        [
          ['je', 'gis'],
          ['tu', 'gis'],
          ['il / elle', 'gît'],
          ['nous', 'gisons'],
          ['vous', 'gisez'],
          ['ils / elles', 'gisent'],
        ],
        {
          given: [0, 2, 3],
          explain: b('Gésir only survives in the present, imparfait (gisais…), and participle gisant; note the circumflex on il gît!', 'Gésir n’existe qu’au présent, à l’imparfait (gisais…) et en gisant ; notez l’accent circonflexe sur il gît !'),
        },
      ),
      sort(
        b('Sort each defective expression by primary domain: Legal / administrative, Literary / poetic, or Everyday speech.', 'Classez chaque expression selon son domaine dominant : juridique/administratif, littéraire ou courant.'),
        [b('Legal / administrative', 'Juridique / administratif'), b('Literary / poetic', 'Littéraire / poétique'), b('Everyday speech', 'Langue courante')],
        [
          ['le cas échéant', 0],
          ['les débris gisaient sur la grève', 1],
          ['j’ai failli rater mon train', 2],
          ['à huis clos', 0],
          ['un ange déchu', 1],
          ['un délai échu', 0],
        ],
      ),
      mc(
        P.form,
        ['échoit', 'échoyait', 'échoira hier', 'échut demain'],
        {
          fr: 'Si le terme ___ avant la signature de l’avenant, le créancier pourra exiger un règlement immédiat.',
          explain: b('Present conditional si + present indicative of échoir: s’il échoit (note: literary variant il échet also exists).', 'Après si conditionnel, présent d’échoir : si le terme échoit (la variante littéraire échet existe aussi).'),
        },
      ),
      gap(
        P.complete,
        'Sous la nef effondrée ___ (gésir, imparfait) des poutres calcinées ; l’architecte ___ (faillir, passé simple) renoncer au chantier avant de ___ (clore, infinitif) enfin l’expertise.',
        [['gisaient'], ['faillit'], ['clore']],
        {
          choices: [
            ['gisaient', 'gésissaient', 'girent'],
            ['faillit', 'failla', 'faut'],
            ['clore', 'clôre', 'clôturer'],
          ],
          explain: b('Gésir imparfait plural: gisaient; faillir passé simple: faillit; infinitive clore has NO circumflex (only il clôt takes ^!).', 'Imparfait pluriel de gésir : gisaient ; passé simple de faillir : faillit ; infinitif clore sans accent circonflexe (seul il clôt porte ^).'),
        },
      ),
      pairs(
        P.match,
        [
          ['le cas échéant', b('should the need arise / if applicable', 'si la situation se présente')],
          ['sans coup férir', b('without a fight / effortlessly', 'sans rencontrer d’opposition')],
          ['à huis clos', b('behind closed doors', 'sans admission du public')],
          ['déchu de ses droits', b('stripped of one’s rights', 'privé légalement d’un statut')],
          ['il a failli tomber', b('he nearly fell', 'il s’en est fallu de peu qu’il tombe')],
        ],
      ),
      dlg(
        b('Legal precision vs literary flair', 'Précision juridique contre souffle littéraire'),
        b('A barrister and a novelist tease each other about defective verbs over dinner.', 'Une avocate et un romancier plaisantent sur les verbes défectifs au dîner.'),
        [['Maître Delacroix', 'f'], ['Étienne', 'm']],
        [
          [0, 'Dans nos contrats, « le cas échéant » et « à l’issue du délai échu » reviennent tous les jours !', b('In our contracts, “le cas échéant” and “at the end of the expired term” come up every day!', 'Dans nos contrats, « le cas échéant » et « à l’issue du délai échu » reviennent tous les jours !')],
          [1, {
            options: [
              'C’est vrai, mais nous les romanciers préférons un navire qui gît au fond d’une baie ou un empire déchu.',
              'C’est vrai, mais j’ai gésu toute l’après-midi devant mon manuscrit.',
              'C’est vrai, et demain les délais échoiront à huis clô.',
            ],
            explain: b('Gésir has NO past participle (*gésu does not exist!), whereas il gît and déchu are authentic.', 'Gésir n’a aucun participe passé (*gésu n’existe pas), tandis que il gît et déchu sont exacts.'),
          }],
          [0, 'Et si l’audience se tient à huis clos, le président clôt les débats sans commentaire.', b('And if the hearing is held behind closed doors, the presiding judge closes proceedings without comment.', 'Et si l’audience se tient à huis clos, le président clôt les débats sans commentaire.')],
          [1, {
            options: [
              'Parfait—j’ai même failli te demander si l’on dit « sans coup férir » au tribunal, mais j’ai retenu ma langue !',
              'Parfait—je faillis souvent te demander ça chaque semaine au présent.',
              'Parfait—tu cloyais les débats hier sans coup férir.',
            ],
            explain: b('Faillir ("nearly") uses passé composé/simple (j’ai failli), whereas clore has no imparfait (*cloyais does not exist!).', 'Faillir au sens de « manquer de » s’emploie au passé (j’ai failli) ; clore n’a pas d’imparfait.'),
          }],
        ],
      ),
    ],
    [
      b('Defective verbs only survive in specific forms: faillir (j’ai failli / il faillit), gésir (il gît, il gisait, gisant).', 'Verbes défectifs : faillir (j’ai failli / il faillit), gésir (il gît, il gisait, gisant — sans futur ni participe passé).'),
      b('Échoir powers legal French (il échoit, le cas échéant, délai échu); clore powers il clôt, je clorai, clos / à huis clos (no imparfait).', 'Échoir (il échoit, le cas échéant, échu) et clore (il clôt, je clorai, à huis clos — sans imparfait).'),
      b('Notice infinitive clore has NO ^, while 3rd sg present il clôt takes ^.', 'Retenez : infinitif clore sans ^, mais présent il clôt avec ^.'),
    ],
    [
      ['gésir', b('to lie motionless / prostrate', 'être étendu immobile (survivance littéraire)')],
      ['échoir', b('to fall due / befall', 'arriver à terme ou revenir par sort/droit')],
      ['choir / déchoir', b('to fall / fall from grace', 'tomber ; perdre un rang ou un droit')],
      ['clore', b('to close / bring to a close', 'fermer ou achever officiellement')],
      ['un avenant', b('an addendum / rider (to a contract)', 'acte qui modifie un contrat existant')],
    ],
  ),

  lesson(
    C,
    3,
    ['literary-nuances-asseoir-resoudre-imperfect-subj', 'nuances-litteraires-et-maitrise-c2'],
    b('Literary nuances, dual stems & C2 control', 'Nuances littéraires, doubles radicaux et maîtrise C2'),
    b('Navigate asseoir, surseoir, imperfect/pluperfect subjunctives, and concessive inversions with poise.', 'Manier asseoir, surseoir, les subjonctifs littéraires et les inversions concessives avec justesse.'),
    [
      b('Choose cleanly between asseoir’s two stems (j’assieds vs j’assois) and conjugate rare surseoir à', 'Choisir avec cohérence entre les deux radicaux d’asseoir et conjuguer surseoir à'),
      b('Decode literary imperfect and pluperfect subjunctive inversions (fût-ce, eût-il su, dût-il)', 'Décoder les tournures concessives littéraires : fût-ce, eût-il su, dût-il'),
      b('Balance elevated C2 verbs naturally so prose reads incisive rather than affected', 'Doser les verbes rares et tours littéraires C2 sans tomber dans le pastiche'),
    ],
    13,
    [
      card(
        b('Dual stems, legal surseoir & concessive subjunctives', 'Doubles radicaux, surseoir et inversions concessives'),
        b(
          'At C2, two stylistic skills elevate reading and writing: **1) Dual-stem awareness**: **asseoir** accepts *j’assieds / nous asseyons / j’assiérai* (more classic) OR *j’assois / nous assoyons / j’assoirai*—just never mix stems in one text! Similarly, rare **surseoir à** (*to defer / stay an execution*) keeps **sursois, sursoyons, surseoirai, sursis**. **2) Inverted literary subjunctives**: even modern C2 essays weave compact concessions like **fût-ce** (*even if it were only*), **dût-il échouer** (*even if he had to fail*), and **eût-il prévu** (*had he foreseen*).',
          'Au niveau C2, deux repères affinent le style : **1) Les doubles radicaux** : **asseoir** admet *j’assieds / nous asseyons / j’assiérai* (plus classique) OU *j’assois / nous assoyons / j’assoirai* — veillez à ne pas croiser les deux séries ! Quant à **surseoir à** (*différer une décision*), il donne **sursois, sursoyons, surseoirai, sursis**. **2) Les inversions concessives** : l’essai C2 conserve **fût-ce**, **dût-il…** (*même s’il devait…*) et **eût-il su** (*s’il avait su*).',
        ),
        {
          table: {
            head: [b('Literary expression', 'Tour littéraire'), b('Grammar behind it', 'Analyse grammaticale'), b('Meaning', 'Sens exact')],
            rows: [
              ['fût-ce un instant', b('Imperfect subj. of être', 'Subj. imparfait d’être'), b('even if only for a moment', 'ne serait-ce qu’un instant')],
              ['dût-il en coûter cher', b('Imperfect subj. of devoir', 'Subj. imparfait de devoir'), b('even if it were to cost dearly', 'même s’il devait en coûter cher')],
              ['eût-il agi autrement', b('Pluperfect subj. of agir', 'Subj. plus-que-parfait'), b('had he acted otherwise / even if he had…', 's’il avait agi autrement')],
              ['surseoir à une mesure', b('Rare -seoir verb (+ à)', 'Verbe surseoir à'), b('to defer / suspend a measure', 'suspendre ou reporter l’application')],
            ],
          },
          ex: [
            ['Le conseil a décidé de surseoir à l’expulsion, fût-ce à titre purement provisoire.', 'The council decided to defer the eviction, even if only on a purely provisional basis.'],
            ['Eût-il pressenti la crise, le directeur eût sans doute différé cette fusion.', 'Had he sensed the crisis coming, the director would doubtless have postponed this merger.'],
          ],
        },
      ),
      exam(
        b('Elegance vs pastiche in C2 writing', 'Justesse C2 : élégance ou pastiche ?'),
        b(
          'In DALF C2 synthesis or essays, **fût-ce** (*even if only*), **ne fût-ce que**, and **dût-on** remain crisp, living markers of precision. By contrast, dusting off *que nous chantassions* or *que vous finissiez* in conversation sounds comic. Keep archaic imperfect subjunctives strictly to **3rd-person singular** idioms (**fût, eût, dût**) and concise concessive inversions.',
          'Dans une synthèse ou un essai DALF C2, **fût-ce**, **ne fût-ce que** et **dût-on** restent des outils vivants d’une grande précision. En revanche, ressusciter *que nous chantassions* ferait sourire : cantonnez ces formes aux tournures figées à la **3e personne du singulier** (**fût, eût, dût**).',
        ),
      ),
      mc(
        P.meaning,
        [
          b('Even though he was courageous, he did not dare defer the ruling.', 'Bien qu’il fût courageux, il n’osa pas suspendre/différer la décision.'),
          b('Because he had been courageous, he immediately enforced the ruling.', 'Parce qu’il avait été courageux, il exécuta aussitôt la décision.'),
          b('Should he prove courageous, he would overturn the ruling later.', 'S’il se montrait courageux, il annulerait l’arrêt plus tard.'),
          b('He pretended to be courageous while ignoring the ruling completely.', 'Il feignit d’être courageux tout en ignorant l’arrêt.'),
        ],
        {
          fr: '« Quelque courageux qu’il fût, il n’osa surseoir à l’arrêt. » Que signifient exactement « fût » et « surseoir à » ?',
          explain: b('Quelque + adj. + que + imperfect subjunctive (fût) expresses concession ("however courageous he was"); surseoir à = defer/stay.', 'Quelque… que + subjonctif imparfait (fût) marque la concession ; surseoir à signifie différer/suspendre.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('S’il avait prévu cette riposte…', 'S’il avait prévu cette riposte…'),
          b('Dès qu’il eut prévu cette riposte…', 'Dès qu’il eut prévu cette riposte…'),
          b('Pourvu qu’il prévoie cette riposte…', 'Pourvu qu’il prévoie cette riposte…'),
          b('Bien qu’il prévoie cette riposte…', 'Bien qu’il prévoie cette riposte…'),
        ],
        {
          fr: '« Eût-il prévu cette riposte, le ministre n’en aurait pas moins maintenu son texte. » Quelle tournure courante correspond à « Eût-il prévu… » ?',
          explain: b('Inverted pluperfect subjunctive Eût-il prévu… equals hypothetical counterfactual S’il avait prévu… (or Même s’il avait prévu…).', 'L’inversion Eût-il prévu… équivaut à une hypothèse irréelle passée : S’il avait prévu…'),
        },
      ),
      gap(
        P.complete,
        'Je m’___ (asseoir, forme classique) face à l’assemblée ; même si la commission décide de ___ (surseoir) au vote, il faudrait que chacun défende son analyse, ___ (être, subj. imparfait) à titre minoritaire.',
        [['assieds'], ['surseoir'], ['fût-ce']],
        {
          choices: [
            ['assieds', 'assois', 'assiés'],
            ['surseoir', 'sursoir', 'surseoirer'],
            ['fût-ce', 'fut-ce', 'soit-ce'],
          ],
          explain: b('Classic stem of asseoir is j’assieds; legal infinitive keeps -eo- in surseoir; concessive idiom is fût-ce (with ^).', 'Radical classique d’asseoir : j’assieds ; orthographe juridique surseoir ; locution concessive fût-ce (avec ^).'),
        },
      ),
      pairs(
        P.match,
        [
          ['ne fût-ce qu’un jour', 'ne serait-ce qu’un seul jour'],
          ['eût-elle hésité', 'si elle avait hésité'],
          ['dût-on tout reprendre', 'même s’il fallait tout reprendre'],
          ['surseoir à l’exécution', 'différer l’application'],
          ['j’assieds mon autorité', 'je fonde solidement mon autorité'],
          ['à l’insu de tous', 'sans que personne ne le sache'],
        ],
        true,
      ),
      ord(
        P.order,
        'Le cas échéant, le conseil pourra surseoir à l’exécution de l’arrêté.',
        {
          tr: b('Should the occasion arise, the council may stay the enforcement of the order.', 'Le cas échéant, le conseil pourra surseoir à l’exécution de l’arrêté.'),
          extra: ['sursoir'],
          explain: b('Two C2 staples together: le cas échéant (from échoir) and surseoir à (keep the e in -seoir!).', 'Deux tournures C2 réunies : le cas échéant (d’échoir) et surseoir à (avec le e de -seoir).'),
        },
      ),
      dlg(
        b('Balancing register in a C2 essay', 'Dosage stylistique d’un essai C2'),
        b('Two senior editors debate trimming an overly ornate draft.', 'Deux éditeurs ajustent le style d’une tribune destinée à une revue exigeante.'),
        [['Delphine', 'f'], ['Arnaud', 'm']],
        [
          [0, 'Arnaud, ton texte est remarquable, mais cette phrase — « il fallait que nous convainquissions nos pairs » — fait un peu pastiche.', b('Arnaud, your piece is remarkable, though “il fallait que nous convainquissions nos pairs” sounds a bit like pastiche.', 'Arnaud, ton texte est remarquable, mais cette phrase — « il fallait que nous convainquissions nos pairs » — fait un peu pastiche.')],
          [1, {
            options: [
              'Tu as raison ! Remplaçons-la par « il nous fallut convaincre nos pairs », tout en gardant « fût-ce au prix d’un long débat » juste après.',
              'Au contraire, le subjonctif imparfait à nous est obligatoire en français contemporain !',
              'Et si j’écrivais « il faut que nous sursoyerons à ce choix » ?',
            ],
            explain: b('Keep living 3rd-person idioms like fût-ce while replacing heavy 1st-person plural imperfect subjunctives with clean infinitives.', 'On garde les locutions vivantes (fût-ce) tout en remplaçant les subjonctifs imparfaits lourds à nous/vous par un infinitif.'),
          }],
          [0, 'Parfait ! Et pour « le décret sur lequel le ministre a sursis », tu confirmes que c’est bien « sursis » ?', b('Perfect! And for “the decree that the minister deferred”, can you confirm it is “sursis”?', 'Parfait ! Et pour « le décret sur lequel le ministre a sursis », tu confirmes que c’est bien « sursis » ?')],
          [1, {
            options: [
              'Oui, le participe passé est bien « sursis », mais attention : on dit « surseoir à quelque chose », donc « auquel le ministre a sursis » !',
              'Non, le participe passé est « sursoyé » et on dit « surseoir quelque chose ».',
              'Oui, et au présent il faut écrire « il sursied » comme asseoir.',
            ],
            explain: b('Surseoir takes indirect preposition à (surseoir à un décret → auquel il a sursis), and present is il sursoit.', 'Surseoir se construit avec à (auquel le ministre a sursis) ; son présent est il sursoit.'),
          }],
        ],
      ),
      write(
        b('Craft a C2 reflective miniature', 'Rédigez une réflexion littéraire ou juridique C2'),
        b('Write 80 to 120 words on an institutional dilemma, artistic risk, or historical turning point. Weave in at least three C2 verb features from this course without sacrificing clarity—for example acquérir, convaincre, mouvoir/émouvoir, faillir, gésir, le cas échéant, surseoir à, or a concise inversion such as fût-ce / dût-il / eût-il.', 'Écrivez 80 à 120 mots sur un dilemme institutionnel, un risque artistique ou un tournant historique. Intégrez avec naturel au moins trois ressources C2 de ce cours (acquérir, convaincre, mû/ému, faillir, gésir, le cas échéant, surseoir à, fût-ce, dût-il ou eût-il…).'),
        80,
        120,
        [
          b('Deploy at least three rare, defective, or literary C2 verb constructions accurately', 'Employer avec justesse au moins trois verbes rares, défectifs ou tours littéraires C2'),
          b('Maintain spotless orthography on tricky forms (-c, -rr-, circumflexes, or COI prepositions)', 'Respecter l’orthographe exacte des formes délicates (-c, -rr-, accents, prépositions)'),
          b('Keep the C2 register lucid, rhythmic, and natural rather than forced', 'Préserver une prose C2 limpide, rythmée et exempte d’emphase artificielle'),
        ],
        'Eût-elle cédé à la prudence ordinaire, l’assemblée aurait sans doute choisi de surseoir à une réforme pourtant urgente. Mû par le souci de l’intérêt général plutôt que par la crainte du conflit, le rapporteur convainc d’abord les plus sceptiques en rappelant que les demi-mesures faillirent jadis compromettre tout l’édifice. Le cas échéant, chaque collectivité acquerra une autonomie financière réelle, fût-ce au prix d’un apprentissage exigeant. Là où gisaient naguère des querelles stériles, une responsabilité partagée s’est enfin fait jour, preuve qu’une parole ferme sait encore mouvoir les volontés.',
        {
          phrases: ['surseoir à', 'convainc', 'fût-ce'],
        },
      ),
    ],
    [
      b('Asseoir offers two coherent stems (j’assieds/asseyons/assiérai OR j’assois/assoyons/assoirai); never mix them.', 'Asseoir propose deux séries cohérentes (j’assieds/asseyons OU j’assois/assoyons) à ne pas croiser.'),
      b('Surseoir à (+ COI) gives il sursoit, je surseoirai, j’ai sursis.', 'Surseoir à (+ COI) donne il sursoit, je surseoirai, j’ai sursis.'),
      b('Concise C2 inversions (fût-ce, dût-il, eût-il su) express nuanced concession or counterfactual condition.', 'Les inversions concises (fût-ce, dût-il, eût-il su) expriment avec force la concession ou l’hypothèse.'),
    ],
    [
      ['surseoir à', b('to stay / defer / postpone', 'différer, suspendre l’exécution de')],
      ['fût-ce', b('even if only / were it only', 'ne serait-ce que')],
      ['dût-il…', b('even if he had to…', 'même s’il devait…')],
      ['eût-il su…', b('had he known…', 's’il avait su…')],
      ['naguère', b('not long ago / formerly', 'il n’y a pas très longtemps (littéraire)')],
    ],
  ),
];

export default lessons;
