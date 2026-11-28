import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, culture, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Open any French novel, biography, history book, or Le Monde portrait, and the passé simple jumps off the page: il fut, elle eut, ils vinrent, elle résolut. At C1, you rarely need to speak it, yet recognising every stem and ending instantaneously unlocks effortless literary reading.',
    'Ouvrez un roman, une biographie, un livre d’histoire ou un grand portrait de presse, et le passé simple surgit à chaque ligne : il fut, elle eut, ils vinrent, elle résolut. Au niveau C1, le reconnaître et le décoder instantanément rend la lecture littéraire fluide et naturelle.',
  ),
  outcomes: [
    b('Spot all four passé simple ending families (-a, -it, -ut, -int) at a single glance', 'Identifier instantanément les quatre familles de terminaisons (-a, -it, -ut, -int)'),
    b('Decode deceptive stems and homographs: vit (voir) vs vécut (vivre), crut vs crût, naquit, s’assit', 'Décoder les sosies et radicaux trompeurs : vit vs vécut, crut vs crût, naquit, s’assit'),
    b('Recognise the passé antérieur and inversion structures (à peine eut-il…) in classic and modern prose', 'Comprendre le passé antérieur et l’inversion littéraire (à peine eut-il…) en contexte'),
    b('Spot echoes of the literary imparfait du subjonctif (fût, eût, vînt) in C1 essays and journalism', 'Reconnaître l’imparfait du subjonctif (fût, eût, vînt) dans la presse et la littérature'),
  ],
};

const C = 'cj2-passe-simple-reading';
const PS = b('passé simple', 'passé simple');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['spotting-passe-simple-endings-fast', 'reperer-les-quatre-terminaisons-du-passe-simple'],
    b('Instant pattern recognition: -a, -it, -ut, -int', 'Repérer d’un coup d’œil -a, -it, -ut et -int'),
    b('Decode the four passé simple families without translating word by word.', 'Décoder les quatre familles du passé simple sans hésiter pendant la lecture.'),
    [
      b('Group every passé simple verb by its core vowel signature: a, i, u, or in', 'Classer immédiatement tout passé simple selon sa voyelle clé : a, i, u ou in'),
      b('Spot the visual clues of plural and formal forms: -èrent, -rent, and circumflex ^ on nous/vous', 'Repérer les repères visuels : -èrent, -rent final et accent circonflexe sur nous/vous'),
      b('Read avoir (eut), être (fut), and common irregulars fluently as spoken passé composé equivalents', 'Lire eut, fut et les grands irréguliers avec la fluidité de l’équivalent oral'),
    ],
    13,
    [
      card(
        b('Four vowel signatures cover every verb in French', 'Quatre signatures visuelles couvrent toute la langue'),
        b(
          'In literary reading, over 90% of passé simple verbs appear in the **3rd person** (*il/elle/on* and *ils/elles*). Instead of memorising hundreds of forms separately, train your eye to read the **four vowel families**: **-a / -èrent** (all *-er* verbs + *aller*), **-it / -irent** (*-ir* + most *-re*), **-ut / -urent** (many key irregulars: *fut, eut, put, sut, lut, vécut*), and **-int / -inrent** (*venir, tenir* and compounds).',
          'En lecture, plus de 90 % des passés simples apparaissent à la **3e personne** (*il/elle* et *ils/elles*). Entraînez votre œil à reconnaître immédiatement les **quatre familles vocaliques** : **-a / -èrent** (tous les verbes en *-er* + *aller*), **-it / -irent** (*-ir* + majorité des *-re*), **-ut / -urent** (*fut, eut, put, sut, lut, vécut*) et **-int / -inrent** (*venir, tenir* et composés).',
        ),
        {
          table: {
            head: [b('Family', 'Famille'), b('3rd sg / pl endings', 'Terminaisons il / ils'), b('Anchor verbs', 'Verbes repères')],
            rows: [
              ['-a / -èrent', '-a / -èrent', 'parla, alla, commença, mangèrent'],
              ['-it / -irent', '-it / -irent', 'finit, fit, prit, vit, mit, dit, écrivit'],
              ['-ut / -urent', '-ut / -urent', 'fut, eut, put, voulut, sut, dut, lut, vécut'],
              ['-int / -inrent', '-int / -inrent', 'vint, revint, tint, obtint, devinrent'],
            ],
          },
          ex: [
            ['Elle ouvrit le volet, regarda la place déserte, puis sut que personne ne viendrait.', 'She opened the shutter, looked at the empty square, then knew nobody would come.'],
            ['Ils eurent beau protester, la décision fut maintenue et ils durent s’incliner.', 'Try as they might to protest, the decision was upheld and they had to give in.'],
          ],
        },
      ),
      tip(
        b('Two lightning-fast reading anchors', 'Deux repères visuels infaillibles'),
        b(
          '1) Every single **ils / elles** passé simple ends in **-rent** (*parlèrent, prirent, surent, vinrent*). 2) Every **nous / vous** passé simple carries a **circumflex accent** right before **-mes / -tes** (*nous parlâmes, vous fîtes, nous eûmes, vous vîntes*). Whenever you see **eut**, pronounce it **/y/** (just like *il a eu*)!',
          '1) Toute 3e personne du pluriel se termine en **-rent** (*parlèrent, prirent, surent, vinrent*). 2) Toute personne de **nous / vous** porte un **accent circonflexe** devant **-mes / -tes** (*nous parlâmes, vous fîtes, nous eûmes, vous vîntes*). Et retenez la prononciation d’**eut** : **/y/** !',
        ),
      ),
      flash(
        b('Core literary forms at a glance', 'Formes littéraires essentielles'),
        [
          ['il eut (= il a eu)', b('he had / received', 'passé simple d’avoir, prononcé /y/')],
          ['elle fut (= elle a été)', b('she was', 'passé simple d’être')],
          ['ils firent (= ils ont fait)', b('they made / did', 'passé simple de faire')],
          ['elle sut (= elle a su)', b('she found out / managed', 'passé simple de savoir')],
          ['ils tinrent (= ils ont tenu)', b('they held / kept', 'passé simple de tenir')],
        ],
      ),
      conj(
        'avoir',
        PS,
        [
          ['j’', 'eus'],
          ['tu', 'eus'],
          ['il / elle', 'eut'],
          ['nous', 'eûmes'],
          ['vous', 'eûtes'],
          ['ils / elles', 'eurent'],
        ],
        {
          given: [0, 3],
          explain: b('Every form is pronounced with the /y/ vowel sound (j’eus, il eut, ils eurent); circumflex on nous eûmes / vous eûtes.', 'Toutes les formes se prononcent avec le son /y/ ; accent circonflexe sur nous eûmes et vous eûtes.'),
        },
      ),
      sort(
        b('Sort each literary verb into its ending family (-a, -it, -ut, or -int).', 'Classez chaque forme littéraire dans sa famille de terminaisons.'),
        ['-a / -èrent', '-it / -irent', '-ut / -urent', '-int / -inrent'],
        [
          ['il s’élança', 0],
          ['ils entreprirent', 1],
          ['elle connut', 2],
          ['ils retinrent', 3],
          ['elles regagnèrent', 0],
          ['il comprit', 1],
          ['ils crurent', 2],
          ['elle devint', 3],
        ],
      ),
      pairs(
        P.match,
        [
          ['il vécut', 'vivre'],
          ['ils crurent', 'croire'],
          ['elle plut', 'plaire'],
          ['il tint', 'tenir'],
          ['ils prirent', 'prendre'],
          ['il valut', 'valoir'],
        ],
        true,
      ),
      mc(
        P.meaning,
        [
          b('She had to step down and lived in Geneva from then on.', 'Elle a dû renoncer à son poste et a vécu dès lors à Genève.'),
          b('She wanted to stay and saw Geneva for the first time.', 'Elle a voulu rester et a vu Genève pour la première fois.'),
          b('She knew how to negotiate and returned to Geneva.', 'Elle a su négocier et est revenue à Genève.'),
          b('She used to owe money while living in Geneva.', 'Elle devait de l’argent et vivait déjà à Genève.'),
        ],
        {
          fr: 'Dans une biographie : « Elle dut renoncer à son poste et vécut dès lors à Genève. »',
          explain: b('Dut = passé simple of devoir (had to); vécut = passé simple of vivre (lived).', 'Dut vient de devoir (elle a dû) ; vécut vient de vivre (elle a vécu).'),
        },
      ),
      gap(
        P.complete,
        'Ce soir-là, le calme ___ (être) total : trois messagers ___ (venir) frapper à la grille et le gouverneur ___ (avoir) peine à croire leur récit.',
        [['fut'], ['vinrent'], ['eut']],
        {
          choices: [
            ['fut', 'fit', 'fût'],
            ['vinrent', 'venirent', 'virent'],
            ['eut', 'ut', 'a'],
          ],
          explain: b('être → fut; venir (plural) → vinrent; avoir → eut (in avoir peine à = to struggle to).', 'être → fut ; venir au pluriel → vinrent ; avoir → eut.'),
        },
      ),
      ord(
        P.order,
        'Dès qu’elle lut la lettre, elle comprit qu’il ne reviendrait jamais.',
        {
          tr: b('As soon as she read the letter, she understood that he would never come back.', 'Dès qu’elle lut la lettre, elle comprit qu’il ne reviendrait jamais.'),
          extra: ['lira'],
          explain: b('Literary sequence in the past: lut (lire) + comprit (comprendre) + conditional-in-the-past reviendrait.', 'Enchaînement au passé littéraire : lut (lire) + comprit (comprendre) + futur dans le passé reviendrait.'),
        },
      ),
    ],
    [
      b('Four passé simple families: -a/-èrent, -it/-irent, -ut/-urent, -int/-inrent.', 'Quatre familles : -a/-èrent, -it/-irent, -ut/-urent, -int/-inrent.'),
      b('All ils/elles forms end in -rent; all nous/vous forms take a circumflex (^).', 'Toutes les 3es personnes du pluriel finissent en -rent ; nous et vous portent l’accent circonflexe.'),
      b('Pronounce eut / eurent as /y/ (like eu), not /ø/.', 'Prononcez eut / eurent avec le son /y/ (comme j’ai eu).'),
    ],
    [
      ['avoir beau + inf.', b('try as one might to…', 'faire quelque chose inutilement')],
      ['s’incliner', b('to bow / yield / give in', 'accepter une défaite ou une décision')],
      ['dès lors', b('from that moment on', 'à partir de ce moment précis')],
      ['avoir peine à', b('to find it hard to', 'avoir du mal à')],
      ['un volet', b('a window shutter', 'panneau extérieur qui ferme une fenêtre')],
    ],
  ),

  lesson(
    C,
    2,
    ['tricky-identities-and-homographs', 'sosies-et-verbes-trompeurs-au-passe-simple'],
    b('Look-alikes & deceptive literary stems', 'Sosies et radicaux trompeurs du passé simple'),
    b('Tell vit from vécut, crut from crût, fut from fit, and unlock naquit, mourut, and s’assit.', 'Distinguer vit de vécut, crut de crût, fut de fit, et reconnaître naquit, mourut et s’assit.'),
    [
      b('Distinguish present vs passé simple look-alikes (il dit, il finit, il rit) from surrounding clues', 'Identifier les formes identiques au présent et au passé simple (il dit, il finit) grâce au contexte'),
      b('Never confuse vit (voir) with vécut (vivre), or crut (croire) with crût (croître)', 'Ne jamais confondre vit (voir) avec vécut (vivre), ni crut (croire) avec crût (croître)'),
      b('Decode high-frequency irregular stems: naquit, mourut, résolut, s’assit, acquit, se tut', 'Décoder sans hésiter naquit, mourut, résolut, s’assit, acquit et se tut'),
    ],
    13,
    [
      card(
        b('Deceptive twins & rare irregular stems', 'Jumeaux trompeurs et radicaux inattendus'),
        b(
          'Even strong B2/C1 readers trip over three illusions in French prose: **1) Identical singular forms**—*il dit, il lit, il finit, il choisit, il rit* look identical in present and passé simple! Check the neighbouring verbs (*ils dirent*, *il ouvrit*) to tell them apart. **2) False friends inside conjugation**—**il vit** means *he saw* (**voir**), whereas *he lived* (**vivre**) is **il vécut**! Similarly, **il fut** (*être*) ≠ **il fit** (*faire*), and **il crut** (*believed*) ≠ **il crût** (*grew*, with `^`!). **3) Surprise stems**—*naître → naquit*, *mourir → mourut*, *s’asseoir → s’assit*, *se taire → se tut*, *résoudre → résolut*, *acquérir → acquit*.',
          'Même à un niveau avancé, trois illusions piègent à la lecture : **1) Les sosies du présent** (*il dit, il lit, il finit, il rit*) sont identiques au présent et au passé simple ; seul le contexte tranche. **2) Les faux amis** : **il vit** vient de **voir**, jamais de *vivre* (**il vécut**) ! De même, **il fut** (*être*) ≠ **il fit** (*faire*), et **il crut** (*croire*) ≠ **il crût** (*croître*, avec `^` !). **3) Les radicaux inattendus** : *naquit, mourut, s’assit, se tut, résolut, acquit*.',
        ),
        {
          table: {
            head: [b('Form', 'Forme'), b('Infinitive', 'Infinitif'), b('Watch out for…', 'À ne pas confondre avec…')],
            rows: [
              ['il vit / ils virent', 'voir (to see)', 'il vécut (vivre = to live)'],
              ['il crut / ils crurent', 'croire (to believe)', 'il crût (croître = to grow, with ^)'],
              ['il fut / il fit', 'être / faire', 'fût (subjonctif imparfait de être)'],
              ['il naquit / il mourut', 'naître / mourir', 'rare irregular -qu- and -our- stems'],
              ['il s’assit / il se tut', 's’asseoir / se taire', 'tuer (il tua) vs taire (il se tut)'],
            ],
          },
          ex: [
            ['Née à Varsovie, elle vécut ensuite à Paris où elle vit l’avènement d’une ère nouvelle.', 'Born in Warsaw, she later lived in Paris where she witnessed the dawn of a new era.'],
            ['L’orateur se tut un instant, s’assit et résolut de réécrire son discours.', 'The speaker fell silent for a moment, sat down, and resolved to rewrite his speech.'],
          ],
        },
      ),
      trap(
        b('Il vit (saw) vs Il vit (lives) vs Il vécut (lived)', 'Il vit (voir ou vivre ?) contre Il vécut'),
        b(
          'In the **present tense**, **il vit** IS *he lives* (*vivre*)! But in a **past-tense story** (surrounded by *-a, -èrent, -it, imparfait*), **il vit** can ONLY mean *he saw* (**voir**) — because the passé simple of *vivre* is **il vécut / ils vécurent**!',
          'Au **présent**, **il vit** signifie bien *vivre* ! Mais dans un **récit au passé** (entouré de *-a, -it, imparfait*), **il vit** est toujours le passé simple de **voir** (*il a vu*) — car celui de *vivre* est **il vécut / ils vécurent** !',
        ),
      ),
      flash(
        b('Six deceptive literary stems', 'Six radicaux littéraires pièges'),
        [
          ['il naquit (naître)', b('he was born', 'passé simple irrégulier de naître')],
          ['elle mourut (mourir)', b('she died', 'un seul r à mourut (vs deux r au futur mourra)')],
          ['il s’assit (s’asseoir)', b('he sat down', 'passé simple courant de s’asseoir')],
          ['elle se tut (se taire)', b('she fell silent', 'passé simple de se taire (≠ tua de tuer)')],
          ['il convainquit (convaincre)', b('he convinced', 'le c devient qu devant i')],
        ],
      ),
      conj(
        'venir',
        PS,
        [
          ['je', 'vins'],
          ['tu', 'vins'],
          ['il / elle', 'vint'],
          ['nous', 'vînmes'],
          ['vous', 'vîntes'],
          ['ils / elles', 'vinrent'],
        ],
        {
          given: [0, 3],
          explain: b('Same pattern for tenir, devenir, revenir, parvenir, survenir, obtenir.', 'Même modèle pour tenir, devenir, revenir, parvenir, survenir et obtenir.'),
        },
      ),
      pairs(
        P.match,
        [
          ['elle vécut longtemps', 'vivre'],
          ['elle vit un phare', 'voir'],
          ['il se tut aussitôt', 'se taire'],
          ['il s’assit au premier rang', 's’asseoir'],
          ['ils résolurent la crise', 'résoudre'],
          ['elle acquit une solide renommée', 'acquérir'],
        ],
        true,
      ),
      mc(
        P.meaning,
        [
          b('s’asseoir (sat down) · convaincre (convinced)', 's’asseoir · convaincre'),
          b('assister (attended) · vaincre (defeated)', 'assister · vaincre'),
          b('s’assurer (made sure) · convenir (agreed)', 's’assurer · convenir'),
          b('s’assoupir (dozed off) · vivre (lived)', 's’assoupir · vivre'),
        ],
        {
          fr: '« En 1924, elle s’assit à la tribune, prit la parole et convainquit l’assemblée. » Quels sont les infinitifs de « s’assit » et « convainquit » ?',
          explain: b('S’assit comes from s’asseoir; convainquit uses -qu- before -i from convaincre.', 'S’assit est le passé simple de s’asseoir ; convainquit vient de convaincre (-qu- devant i).'),
        },
      ),
      mc(
        P.meaning,
        [
          b('vivre (lived) · voir (saw)', 'vivre · voir'),
          b('voir (saw) · vivre (lived)', 'voir · vivre'),
          b('venir (came) · vivre (lived)', 'venir · vivre'),
          b('vaincre (conquered) · voir (saw)', 'vaincre · voir'),
        ],
        {
          fr: '« Il vécut vingt ans à Rome et y vit naître trois réformes majeures. » Quels sont les deux infinitifs dans l’ordre ?',
          explain: b('Vécut = vivre (lived twenty years); vit in a past-tense narrative = voir (saw / witnessed).', 'Vécut = vivre (il a vécu) ; vit dans un récit au passé = voir (il a vu).'),
        },
      ),
      gap(
        P.complete,
        'Née en Bretagne en 1882, Hélène ___ (vivre) trente ans à Nantes, ___ (acquérir) une imprimerie en 1910 et ___ (se taire) rarement face à l’injustice.',
        [['vécut'], ['acquit'], ['se tut']],
        {
          choices: [
            ['vécut', 'vit', 'viva'],
            ['acquit', 'acquiert', 'acquéra'],
            ['se tut', 'se taisa', 'se tua'],
          ],
          explain: b('Vivre → vécut; acquérir → acquit; se taire → se tut.', 'Vivre → vécut ; acquérir → acquit ; se taire → se tut.'),
        },
      ),
      dlg(
        b('Unpacking a 19th-century novel', 'Décrypter un passage de roman'),
        b('Two literature students check tricky forms while reading aloud.', 'Deux étudiants en lettres commentent un passage littéraire.'),
        [['Camille', 'f'], ['Nolan', 'm']],
        [
          [0, 'Écoute cette phrase : « Le juge crut d’abord à une ruse, puis il vit que le témoin se tut de peur. »', b('Listen to this sentence: “The judge first believed it was a trick, then he saw that the witness fell silent out of fear.”', 'Écoute cette phrase : « Le juge crut d’abord à une ruse, puis il vit que le témoin se tut de peur. »')],
          [1, {
            options: [
              'Attention à ne pas confondre « vit » (voir) avec vivre, ni « se tut » (se taire) avec tuer !',
              'Oui, « vit » veut dire qu’il habitait là et « se tut » vient de tuer.',
              'Et « crut » avec un u simple vient de croître, n’est-ce pas ?',
            ],
            explain: b('Crut (no circumflex) = croire; vit = voir; se tut = se taire.', 'Crut sans accent = croire ; vit = voir ; se tut = se taire.'),
          }],
          [0, 'Exactement ! Et à la page suivante : « Sa fortune crût tandis que son rival mourut oublié. »', b('Exactly! And on the next page: “His fortune grew while his rival died forgotten.”', 'Exactement ! Et à la page suivante : « Sa fortune crût tandis que son rival mourut oublié. »')],
          [1, {
            options: [
              'Là, le circonflexe sur « crût » distingue bien « croître » (grandir) de « croire » !',
              'Là, « crût » veut dire qu’il a cru son rival.',
              'Et « mourut » devrait prendre deux r comme au futur.',
            ],
            explain: b('The circumflex on crût marks croître ("grew"), and mourut always takes a single r.', 'L’accent circonflexe sur crût indique croître (grandir), et mourut ne prend qu’un r.'),
          }],
        ],
      ),
    ],
    [
      b('In past narratives, il vit = voir (he saw), whereas vivre = il vécut (he lived).', 'Dans un récit au passé, il vit = voir, alors que vivre donne il vécut.'),
      b('Il crut (croire = believed) ≠ il crût (croître = grew, with circumflex ^).', 'Il crut (croire) ≠ il crût (croître, avec accent circonflexe).'),
      b('High-frequency irregular stems: naquit (naître), mourut (mourir), s’assit (s’asseoir), se tut (se taire), résolut (résoudre), acquit (acquérir).', 'Radicaux irréguliers fréquents : naquit, mourut, s’assit, se tut, résolut, acquit.'),
    ],
    [
      ['il naquit', b('he was born', 'passé simple de naître')],
      ['il mourut', b('he died', 'passé simple de mourir (un seul r)')],
      ['il s’assit', b('he sat down', 'passé simple de s’asseoir')],
      ['il se tut', b('he fell silent', 'passé simple de se taire')],
      ['il crût', b('he/it grew', 'passé simple de croître (avec ^)')],
    ],
  ),

  lesson(
    C,
    3,
    ['passe-anterieur-and-press-literary-prose', 'passe-anterieur-et-prose-litteraire-c1'],
    b('Passé antérieur, inversion & C1 press prose', 'Passé antérieur, inversion et prose de presse'),
    b('Read the passé antérieur, subject-verb inversion, and imperfect subjunctive echoes with ease.', 'Lire sans effort le passé antérieur, l’inversion (à peine eut-il…) et le subjonctif imparfait littéraire.'),
    [
      b('Identify the passé antérieur (eut/fut + past participle) as the immediate trigger before a passé simple', 'Reconnaître le passé antérieur (eut/fut + participe) juste avant un passé simple'),
      b('Decode inverted literary openers such as À peine eut-il fermé… que…', 'Décoder les inversions littéraires comme À peine eut-il fermé… que…'),
      b('Recognise literary imperfect subjunctives (fût, eût, vînt) in C1 essays and journalism', 'Reconnaître l’imparfait du subjonctif (fût, eût, vînt) dans la presse et les essais C1'),
    ],
    13,
    [
      card(
        b('Time precision & stylistic rhythm in C1 reading', 'Antériorité immédiate et rythme littéraire'),
        b(
          'In literary French and polished journalism, two companions pair naturally with the passé simple. First, the **passé antérieur** (**eut / fut** + past participle) marks an event completed **immediately before** a passé simple action after **dès que, aussitôt que, quand, lorsque**—or with dramatic **inversion** after **à peine… que** (*À peine eut-il prononcé ces mots que la salle applaudit*). Second, formal prose still occasionally drops an **imparfait du subjonctif** (**qu’il fût, qu’il eût, qu’il vînt**) after a past main verb.',
          'Dans les textes littéraires et la grande presse, deux temps accompagnent le passé simple. D’abord, le **passé antérieur** (**eut / fut** + participe) marque une action achevée **juste avant** un passé simple après **dès que, aussitôt que, quand** ou avec **inversion** après **à peine… que** (*À peine eut-il prononcé ces mots que la salle applaudit*). Ensuite, la prose soutenue glisse encore parfois un **imparfait du subjonctif** (**qu’il fût, qu’il eût, qu’il vînt**).',
        ),
        {
          table: {
            head: [b('Literary form', 'Tournure littéraire'), b('Role', 'Rôle'), b('Modern equivalent', 'Équivalent courant')],
            rows: [
              ['dès qu’il eut fini, il sortit', b('Passé antérieur', 'Passé antérieur'), 'dès qu’il a eu fini / après avoir fini'],
              ['à peine fut-elle partie que…', b('Inverted passé antérieur', 'Inversion rapide'), 'à peine était-elle partie que…'],
              ['il fallut qu’il vînt / fût prêt', b('Imparfait du subjonctif', 'Subjonctif imparfait'), 'il a fallu qu’il vienne / soit prêt'],
              ['il advint / il s’ensuivit que', b('Formal impersonal passé simple', 'Impersonnel soutenu'), 'il est arrivé / il en a résulté que'],
            ],
          },
          ex: [
            ['Lorsque la nouvelle fut parvenue au ministère, le porte-parole convoqua la presse.', 'Once the news had reached the ministry, the spokesperson summoned the press.'],
            ['À peine eut-elle refermé le dossier que son supérieur la rappela.', 'Scarcely had she closed the file when her superior called her back.'],
          ],
        },
      ),
      culture(
        b('Why Le Monde & French biographies still love it', 'Pourquoi la presse et les biographies l’aiment encore'),
        b(
          'Open *Le Monde* for a portrait, an obituary, or a historical feature: journalists switch from present/passé composé into **passé simple** for rapid life milestones (*« En 1998, il fonda… Trois ans plus tard, il fut élu… »*) because **il fut** is shorter, sharper, and creates dignified historical distance compared with *il a été*.',
          'Ouvrez *Le Monde* pour un portrait, une nécrologie ou un récit historique : le journaliste glisse souvent vers le **passé simple** (*« En 1998, il fonda… Trois ans plus tard, il fut élu… »*) parce qu’**il fut** est plus bref, plus incisif et donne un recul historique élégant face à *il a été*.',
        ),
      ),
      mc(
        P.meaning,
        [
          b('An action completed immediately before “reprit”.', 'Une action achevée juste avant l’action « reprit ».'),
          b('A habitual action repeated throughout the debate.', 'Une habitude répétée pendant le débat.'),
          b('A future hypothesis about the delegation’s return.', 'Une hypothèse future sur le retour de la délégation.'),
          b('An ongoing background scene happening during the debate.', 'Un décor en cours au moment même du débat.'),
        ],
        {
          fr: '« À peine la délégation fut-elle repartie que le débat reprit de plus belle. » Que marque « fut-elle repartie » ?',
          explain: b('Fut repartie is the passé antérieur (with inversion after à peine): it completed right before reprit.', 'Fut repartie est un passé antérieur (inversé après à peine) : il s’achève juste avant reprit.'),
        },
      ),
      mc(
        P.meaning,
        [
          b('A passé simple (fallut) followed by a literary imperfect subjunctive (fût).', 'Un passé simple (fallut) suivi d’un subjonctif imparfait littéraire (fût).'),
          b('Two present-tense verbs showing ongoing bridge construction.', 'Deux verbes au présent décrivant un chantier actuel.'),
          b('A conditionnel passé paired with a future tense.', 'Un conditionnel passé associé à un futur.'),
          b('An error in accentuation on the word fut.', 'Une simple coquille d’accent sur le mot fut.'),
        ],
        {
          fr: 'Dans un essai historique : « Il fallut trois années de travaux acharnés pour que le pont fût achevé. »',
          explain: b('Notice the circumflex on fût (imparfait du subjonctif after pour que + past main verb fallut), contrasting with fut (no circumflex = passé simple).', 'Notez l’accent circonflexe sur fût (subjonctif imparfait après pour que au passé), opposé à fut sans accent (passé simple).'),
        },
      ),
      sort(
        b('Sort each literary clause by narrative role: Background (imparfait), Main event (passé simple), or Immediate prior trigger (passé antérieur).', 'Classez chaque proposition : décor (imparfait), événement principal (passé simple) ou antériorité immédiate (passé antérieur).'),
        [b('Background (imparfait)', 'Décor (imparfait)'), b('Main event (passé simple)', 'Événement (passé simple)'), b('Prior trigger (passé antérieur)', 'Déclencheur antérieur (passé antérieur)')],
        [
          ['La foule attendait dans un silence tendu.', 0],
          ['Le rideau se leva sous les applaudissements.', 1],
          ['Dès qu’il eut salué le public, il commença.', 2],
          ['Le vent soufflait déjà depuis l’aube.', 0],
          ['Aussitôt que les portes furent closes, le vote débuta.', 2],
          ['Les délégués signèrent le protocole avant minuit.', 1],
        ],
      ),
      gap(
        P.complete,
        'Dès que l’ambassadrice ___ (signer) la charte, les deux ministres ___ (recevoir) la presse et l’accord ___ (faire) la une dès le lendemain.',
        [['eut signé'], ['reçurent'], ['fit']],
        {
          choices: [
            ['eut signé', 'signa', 'avait signée'],
            ['reçurent', 'recevèrent', 'reçoivent'],
            ['fit', 'fut', 'fît'],
          ],
          explain: b('Immediate prior trigger after dès que (eut signé) → two sequential passé simple events (reçurent, fit).', 'Antériorité immédiate après dès que (eut signé) → deux actions principales au passé simple (reçurent, fit).'),
        },
      ),
      ord(
        P.order,
        'À peine eut-il refermé le carnet qu’une sonnerie retentit dans le couloir.',
        {
          tr: b('Scarcely had he closed the notebook when a bell rang out in the corridor.', 'À peine eut-il refermé le carnet qu’une sonnerie retentit dans le couloir.'),
          extra: ['avait'],
          explain: b('Literary inversion after à peine places eut-il right after à peine, followed by que + passé simple.', 'L’inversion soutenue place eut-il juste après à peine, avant que + passé simple.'),
        },
      ),
      dlg(
        b('Editing a historical portrait', 'Relire un portrait historique'),
        b('Two magazine editors adjust tense register for a biographical feature.', 'Deux journalistes ajustent le niveau de langue d’un portrait historique.'),
        [['Sébastien', 'm'], ['Claire', 'f']],
        [
          [0, 'Claire, pour ce portrait de Simone Veil, on garde le passé simple dans la partie sur 1974 ou on passe au présent de narration ?', b('Claire, for this portrait of Simone Veil, should we keep the passé simple in the 1974 section or switch to historical present?', 'Claire, pour ce portrait de Simone Veil, on garde le passé simple dans la partie sur 1974 ou on passe au présent de narration ?')],
          [1, {
            options: [
              'Gardons le passé simple ! « Dès qu’elle eut prononcé son discours, l’hémicycle mesura l’ampleur du moment » a une force incomparable.',
              'Gardons le passé simple ! « Dès qu’elle a eu prononcé, l’hémicycle mesura » sonne beaucoup mieux.',
              'Mettons plutôt un subjonctif : « Dès qu’elle fût prononcée, l’hémicycle mesurait ».',
            ],
            explain: b('Passé antérieur (eut prononcé) pairs crisply with passé simple (mesura) in formal biographical prose.', 'Le passé antérieur (eut prononcé) s’accorde parfaitement avec le passé simple (mesura) dans un portrait soutenu.'),
          }],
          [0, 'C’est vrai. Et à la ligne suivante, tu laisses « il fallut qu’elle convainquît » ou tu allèges ?', b('True. And on the next line, are you keeping “il fallut qu’elle convainquît” or lightening it?', 'C’est vrai. Et à la ligne suivante, tu laisses « il fallut qu’elle convainquît » ou tu allèges ?')],
          [1, {
            options: [
              'Allégeons un peu pour nos lecteurs : « il lui fallut convaincre » garde l’élégance du passé simple sans lourdeur.',
              'Allégeons : « il faudrait qu’elle convaincra » est plus littéraire.',
              'Laissons convainquît parce que sinon fallut devient présent.',
            ],
            explain: b('Modern C1 prose loves keeping passé simple (il fallut) while replacing heavy imperfect subjunctives with clean infinitives.', 'La prose C1 moderne conserve volontiers il fallut tout en allégeant le subjonctif imparfait par un infinitif.'),
          }],
        ],
      ),
      write(
        b('Compose a brief C1 historical miniature', 'Rédigez une miniature historique C1'),
        b('Write 75 to 115 words narrating a real or imagined historical milestone or artist’s breakthrough. Set an initial atmosphere in the imparfait, use at least four distinct passé simple verbs covering at least three families (-a, -it, -ut, -int), and include one passé antérieur trigger after dès que or à peine.', 'Écrivez 75 à 115 mots pour raconter un épisode historique ou artistique marquant (réel ou fictif). Posez le cadre à l’imparfait, employez au moins quatre passés simples issus d’au moins trois familles différentes (-a, -it, -ut, -int), et intégrez un passé antérieur après dès que ou à peine.'),
        75,
        115,
        [
          b('Set the background scene smoothly in the imparfait', 'Poser l’atmosphère initiale à l’imparfait'),
          b('Use at least four accurate passé simple verbs from three or more families (-a, -it, -ut, -int)', 'Employer au moins quatre passés simples justes de trois familles différentes'),
          b('Include one passé antérieur (eut / fut + participle) after dès que, aussitôt que, or à peine', 'Intégrer un passé antérieur après dès que, aussitôt que ou à peine'),
        ],
        'À l’automne 1922, Paris bruissait d’effervescence intellectuelle tandis que les éditeurs hésitaient encore devant les manuscrits trop audacieux. Une jeune romancière vivait alors dans un modeste atelier de Montparnasse et peinait à faire imprimer son premier livre. À peine eut-elle envoyé les dernières épreuves à un petit imprimeur qu’un critique influent lut le texte d’une traite. Il comprit aussitôt la portée de l’œuvre, vint la rencontrer dès le lendemain et convainquit deux libraires de la soutenir. Le livre connut un succès fulgurant et changea le destin de son autrice.',
        {
          phrases: ['À peine eut-elle', 'lut', 'comprit'],
        },
      ),
    ],
    [
      b('Passé antérieur = eut / fut + past participle, marking an action completed right before a passé simple.', 'Passé antérieur = eut / fut + participe passé, marquant l’antériorité immédiate avant un passé simple.'),
      b('Watch literary inversion after à peine: À peine eut-il fermé… que…', 'Repérez l’inversion après à peine : À peine eut-il fermé… que…'),
      b('Distinguish il fut (passé simple) from qu’il fût (imparfait du subjonctif, with ^).', 'Distinguez il fut (passé simple) de qu’il fût (subjonctif imparfait, avec ^).'),
    ],
    [
      ['d’une traite', b('in one go / at a single sitting', 'sans s’interrompre, d’un seul coup')],
      ['la portée', b('the scope / significance / impact', 'importance et conséquences d’un acte ou texte')],
      ['il advint que', b('it came to pass / happened that', 'tournure littéraire pour « il arriva que »')],
      ['de plus belle', b('even more intensely / anew', 'avec encore plus d’ardeur qu’avant')],
      ['bruire de', b('to hum / buzz with', 'résonner d’un murmure animé')],
    ],
  ),
];

export default lessons;
