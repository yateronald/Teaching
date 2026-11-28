import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Why learn thirty verbs one by one when three patterns unlock whole families? Master prendre (apprendre, comprendre, surprendre), mettre (promettre, permettre, remettre), and venir (devenir, revenir, se souvenir, tenir) so every compound verb comes automatically.',
    'Pourquoi apprendre trente verbes un par un quand trois modèles suffisent ? Maîtrisez prendre (apprendre, comprendre, surprendre), mettre (promettre, permettre, remettre) et venir (devenir, revenir, se souvenir, tenir) pour conjuguer toute leur famille d’un seul coup.',
  ),
  outcomes: [
    b('Conjugate the prendre family across every person (prends, prenons, prennent) and past participle (pris)', 'Conjuguer la famille de prendre à toutes les personnes (prends, prenons, prennent) et au passé composé (pris)'),
    b('Control single -t vs double -tt- in the mettre family (il met vs nous mettons / ils mettent; mis)', 'Distinguer -t simple et -tt- double dans la famille de mettre (il met / nous mettons / ils mettent ; mis)'),
    b('Master the venir and tenir stem shift (viens, venons, viennent; tiens, tenons, tiennent)', 'Maîtriser le radical de venir et tenir (viens, venons, viennent ; tiens, tenons, tiennent)'),
    b('Spot which verbs take être (venir, devenir, revenir) vs avoir (prendre, mettre, tenir) in the past', 'Identifier les verbes qui prennent être (venir, devenir, revenir) ou avoir (prendre, mettre, tenir) au passé'),
  ],
};

const C = 'cj2-prendre-mettre-family';
const PRESENT = b('présent', 'présent');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['prendre-family-present-participle', 'famille-de-prendre-et-derives'],
    b('The prendre family: prendre, apprendre, comprendre', 'La famille de prendre : prendre, apprendre, comprendre'),
    b('Learn one stem rhythm—keep d in the singular, drop d with nous/vous, double n with ils/elles.', 'Retenir un seul réflexe : garder le d au singulier, l’enlever avec nous/vous et doubler le n avec ils/elles.'),
    [
      b('Conjugate prendre accurately (je prends, il prend, nous prenons, ils prennent)', 'Conjuguer prendre sans faute (je prends, il prend, nous prenons, ils prennent)'),
      b('Apply the identical endings immediately to apprendre, comprendre, and surprendre', 'Appliquer aussitôt le modèle à apprendre, comprendre et surprendre'),
      b('Use their -is past participles with avoir (j’ai pris, j’ai appris, j’ai compris)', 'Employer leurs participes passés en -is avec avoir (j’ai pris, j’ai appris, j’ai compris)'),
    ],
    13,
    [
      card(
        b('One model unlocks four essential verbs', 'Un seul modèle débloque quatre verbes clés'),
        b(
          '**Prendre** (*to take*), **apprendre** (*to learn*), **comprendre** (*to understand*), and **surprendre** (*to surprise*) all follow **three crystal-clear rules** in the present:\n1. **Singular (`je, tu, il/elle`)**: keep the **d** → `je prends, tu prends, il prend` (NO extra `t` after `d`!).\n2. **Nous & vous**: **drop the d** → `nous prenons, vous prenez` (never « nous prendons »!).\n3. **Ils / elles**: **drop the d AND double the n** → `ils prennent, ils comprennent`.\n\nIn the passé composé, they all take **avoir** and end in **-is**: `j’ai pris, j’ai appris, j’ai compris, j’ai surpris`.',
          '**Prendre**, **apprendre**, **comprendre** et **surprendre** obéissent à **trois règles simples** au présent :\n1. **Singulier (`je, tu, il/elle`)** : on garde le **d** → `je prends, tu prends, il prend` (sans ajouter de *t* après *d* !).\n2. **Nous et vous** : le **d disparaît** → `nous prenons, vous prenez` (jamais « prendons » !).\n3. **Ils / elles** : pas de *d*, on **double le n** → `ils prennent, ils comprennent`.\n\nAu passé composé, tous prennent **avoir** et se terminent en **-is** : `j’ai pris, j’ai appris, j’ai compris, j’ai surpris`.',
        ),
        {
          table: {
            head: ['', 'prendre', 'apprendre', 'comprendre'],
            rows: [
              ['je / j’', 'prends', 'apprends', 'comprends'],
              ['tu', 'prends', 'apprends', 'comprends'],
              ['il / elle / on', 'prend', 'apprend', 'comprend'],
              ['nous', 'prenons', 'apprenons', 'comprenons'],
              ['vous', 'prenez', 'apprenez', 'comprenez'],
              ['ils / elles', 'prennent', 'apprennent', 'comprennent'],
            ],
          },
          ex: [
            ['Nous apprenons le français ensemble et ils comprennent déjà beaucoup !', 'We are learning French together and they already understand a lot!'],
            ['J’ai pris le bus parce que j’ai appris la grève du métro.', 'I took the bus because I learned about the metro strike.'],
          ],
        },
      ),
      tip(
        b('How to hear the difference between il prend and ils prennent', 'Entendre la différence entre il prend et ils prennent'),
        b(
          'In **il prend / il comprend**, the vowel is nasal (`[pʁɑ̃]`) and ends cleanly. In **ils prennent / ils comprennent**, you pronounce the crisp **n** (`[pʁɛn]`). In spelling, remember: **1 n** for *nous/vous* (`nous prenons`), **2 n’s** for *ils/elles* (`ils prennent`)!',
          'Dans **il prend / il comprend**, on entend la voyelle nasale (`[pʁɑ̃]`). Dans **ils prennent / ils comprennent**, on prononce clairement le **n** (`[pʁɛn]`). À l’écrit : **un seul n** avec *nous/vous* (`prenons`), **deux n** avec *ils/elles* (`prennent`) !',
        ),
      ),
      flash(
        b('The prendre family', 'La famille de prendre'),
        [
          ['prendre → j’ai pris', b('to take (to take a train, a coffee)', 'prendre le train, un café')],
          ['apprendre → j’ai appris', b('to learn / hear news', 'étudier ou découvrir une nouvelle')],
          ['comprendre → j’ai compris', b('to understand', 'saisir le sens')],
          ['surprendre → j’ai surpris', b('to surprise', 'étonner quelqu’un')],
          ['reprendre → j’ai repris', b('to take back, resume', 'recommencer ou prendre encore')],
        ],
      ),
      conj('prendre', PRESENT, [
        ['je', 'prends'],
        ['tu', 'prends'],
        ['il / elle', 'prend'],
        ['nous', 'prenons'],
        ['vous', 'prenez'],
        ['ils / elles', 'prennent'],
      ], { given: [0] }),
      conj('comprendre', PRESENT, [
        ['je', 'comprends'],
        ['tu', 'comprends'],
        ['il / elle', 'comprend'],
        ['nous', 'comprenons'],
        ['vous', 'comprenez'],
        ['ils / elles', 'comprennent'],
      ], { given: [0] }),
      mc(
        P.spelling,
        ['apprennent', 'apprendent', 'apprenent', 'apprends'],
        {
          fr: 'Les étudiants ___ vite quand ils pratiquent chaque jour.',
          explain: b('In ils/elles, drop the d and double the n: ils apprennent.', 'Avec ils/elles, on enlève le d et on double le n : ils apprennent.'),
        },
      ),
      gap(
        P.complete,
        'En classe, nous ___ (apprendre) des verbes utiles et vous ___ (comprendre) déjà les règles ! À midi, il ___ (prendre) un sandwich et ses collègues ___ (prendre) une salade.',
        [['apprenons'], ['comprenez'], ['prend'], ['prennent']],
        {
          strict: true,
          choices: [
            ['apprenons', 'apprendons'],
            ['comprenez', 'comprendez'],
            ['prend', 'prends'],
            ['prennent', 'prenent'],
          ],
          explain: b('nous apprenons (no d), vous comprenez (no d), il prend (ends in d), ils prennent (nn).', 'nous apprenons, vous comprenez (sans d), il prend, ils prennent (nn).'),
        },
      ),
      ord(
        P.order,
        'J’ai pris des notes et j’ai tout compris très vite.',
        {
          tr: 'I took notes and understood everything very quickly.',
          extra: ['prendu'],
          explain: b('Past participles in -is: pris and compris.', 'Participes passés en -is : pris et compris.'),
        },
      ),
      pairs(
        P.match,
        [
          ['nous prenons', b('we take (no d, single n)', 'sans d, un seul n')],
          ['ils prennent', b('they take (no d, double nn)', 'sans d, deux n')],
          ['il apprend', b('he learns (keeps d, no t)', 'garde d, sans t')],
          ['j’ai compris', b('I understood (-is participle)', 'participe en -is')],
        ],
      ),
    ],
    [
      b('Singular keeps d (prends, prends, prend); nous/vous drop d (prenons, prenez); ils/elles double n (prennent).', 'Singulier avec d (prends, prends, prend) ; nous/vous sans d (prenons, prenez) ; ils/elles avec deux n (prennent).'),
      b('apprendre, comprendre, reprendre, and surprendre follow prendre 100%.', 'apprendre, comprendre, reprendre et surprendre suivent prendre à l’identique.'),
      b('In the passé composé, all take avoir + -is: j’ai pris, appris, compris, surpris.', 'Au passé composé, tous prennent avoir + participe en -is : pris, appris, compris, surpris.'),
    ],
    [
      ['apprendre', b('to learn / find out', 'acquérir un savoir ou une nouvelle')],
      ['comprendre', b('to understand', 'saisir le sens de quelque chose')],
      ['reprendre', b('to resume, take again', 'recommencer ou prendre de nouveau')],
      ['surprendre', b('to surprise', 'étonner')],
    ],
  ),

  lesson(
    C,
    2,
    ['mettre-family-present-participle', 'famille-de-mettre-et-derives'],
    b('The mettre family: mettre, promettre, permettre', 'La famille de mettre : mettre, promettre, permettre'),
    b('Separate single -t in the singular (je mets, il met) from double -tt- in the plural (nous mettons, ils mettent).', 'Distinguer le t simple du singulier (je mets, il met) et le double tt du pluriel (nous mettons, ils mettent).'),
    [
      b('Conjugate mettre cleanly (mets, mets, met, mettons, mettez, mettent)', 'Conjuguer mettre sans faute (mets, mets, met, mettons, mettez, mettent)'),
      b('Transfer the pattern to promettre, permettre, remettre, and admettre', 'Appliquer aussitôt le modèle à promettre, permettre, remettre et admettre'),
      b('Use their -is past participles accurately (j’ai mis, il a promis, elle a permis)', 'Employer leurs participes passés en -is : j’ai mis, il a promis, elle a permis'),
    ],
    13,
    [
      card(
        b('One t in the singular, two t’s in the plural!', 'Un seul t au singulier, deux t au pluriel !'),
        b(
          '**Mettre** (*to put / put on / set*) and its family (**promettre** = *promise*, **permettre** = *allow*, **remettre** = *put back / postpone*, **admettre** = *admit*) share a clean split:\n- **Singular (`je, tu, il/elle`)**: **ONE t** only → `je mets, tu mets, il met` (NEVER « il mett »!).\n- **Plural (`nous, vous, ils/elles`)**: **TWO t’s** → `nous mettons, vous mettez, ils mettent`.\n\nIn the passé composé, all take **avoir** and end in **-is**: `j’ai mis, tu as promis, elle a permis, nous avons remis`.',
          '**Mettre** et toute sa famille (**promettre**, **permettre**, **remettre**, **admettre**) suivent une coupe nette entre singulier et pluriel :\n- **Singulier (`je, tu, il/elle`)** : **UN seul t** → `je mets, tu mets, il met` (jamais deux *t* au singulier !).\n- **Pluriel (`nous, vous, ils/elles`)** : **DEUX t** → `nous mettons, vous mettez, ils mettent`.\n\nAu passé composé, tous utilisent **avoir** et un participe en **-is** : `j’ai mis, tu as promis, elle a permis, nous avons remis`.',
        ),
        {
          table: {
            head: ['', 'mettre', 'promettre', 'permettre'],
            rows: [
              ['je', 'mets', 'promets', 'permets'],
              ['tu', 'mets', 'promets', 'permets'],
              ['il / elle / on', 'met', 'promet', 'permet'],
              ['nous', 'mettons', 'promettons', 'permettons'],
              ['vous', 'mettez', 'promettez', 'permettez'],
              ['ils / elles', 'mettent', 'promettent', 'permettent'],
            ],
          },
          ex: [
            ['Il met son manteau et ses enfants mettent leurs chaussures.', 'He puts on his coat and his children put on their shoes.'],
            ['Tu me promets de répondre ce soir ? — Oui, promis !', 'Do you promise to reply tonight? — Yes, promised!'],
          ],
        },
      ),
      trap(
        b('il met vs il prend — watch the silent ending!', 'il met ou il prend — attention à la lettre finale !'),
        b(
          'In **il met**, the verb ends in **-t** (with ONE t, and no -s). Compare: **je mets, tu mets, il met** (only `je` and `tu` get `-s`). And in the past, say **j’ai mis** (NEVER « j’ai mettu » or « j’ai mitté »)!',
          'À la 3e personne du singulier, **il met** s’écrit avec un seul **t** et sans **s** : **je mets, tu mets, il met**. Et au passé composé, dites toujours **j’ai mis** (jamais « mettu » !).',
        ),
      ),
      conj('mettre', PRESENT, [
        ['je', 'mets'],
        ['tu', 'mets'],
        ['il / elle', 'met'],
        ['nous', 'mettons'],
        ['vous', 'mettez'],
        ['ils / elles', 'mettent'],
      ], { given: [0] }),
      conj('promettre', PRESENT, [
        ['je', 'promets'],
        ['tu', 'promets'],
        ['il / elle', 'promet'],
        ['nous', 'promettons'],
        ['vous', 'promettez'],
        ['ils / elles', 'promettent'],
      ], { given: [0] }),
      mc(
        P.spelling,
        ['permet', 'permets', 'permett', 'permette'],
        {
          fr: 'Cette carte de transport ___ de voyager dans toute la ville.',
          explain: b('3rd person singular il/elle/cette carte takes one t and no s: permet.', 'À la 3e personne du singulier, permettre s’écrit avec un seul t et sans s : permet.'),
        },
      ),
      sort(
        b('One t (singular) or double tt (plural)?', 'Un seul t (singulier) ou double tt (pluriel) ?'),
        [b('Single t (je, tu, il/elle)', 'Un t (je, tu, il/elle)'), b('Double tt (nous, vous, ils/elles)', 'Deux t (nous, vous, ils/elles)')],
        [
          ['je promets', 0],
          ['nous mettons', 1],
          ['il remet', 0],
          ['ils permettent', 1],
          ['tu mets', 0],
          ['vous admettez', 1],
        ],
      ),
      gap(
        P.complete,
        'Quand il pleut, je ___ (mettre) mes bottes et mes enfants ___ (mettre) leur imperméable. Le professeur nous ___ (permettre) d’entrer et nous ___ (promettre) de garder le silence.',
        [['mets'], ['mettent'], ['permet'], ['promettons']],
        {
          strict: true,
          choices: [
            ['mets', 'met'],
            ['mettent', 'metent'],
            ['permet', 'permets'],
            ['promettons', 'prometons'],
          ],
          explain: b('je mets (1 t + s), ils mettent (tt), il permet (1 t), nous promettons (tt).', 'je mets, ils mettent (tt), il permet (1 t), nous promettons (tt).'),
        },
      ),
      ord(
        P.order,
        'Tu as mis tes clés sur la table et tu as promis de revenir tôt.',
        {
          tr: 'You put your keys on the table and you promised to come back early.',
          extra: ['mettu'],
          explain: b('Past participles in -is: mis and promis.', 'Participes passés en -is : mis et promis.'),
        },
      ),
      dlg(
        b('Getting ready to go out', 'Se préparer avant de sortir'),
        b('Two flatmates get dressed in a hurry and check the weather.', 'Deux colocataires se préparent vite avant de sortir sous la pluie.'),
        [['Léa', 'f'], ['Nolan', 'm']],
        [
          [0, 'Dépêche-toi, il pleut ! Tu mets ton parapluie dans ton sac ?', 'Hurry up, it’s raining! Are you putting your umbrella in your bag?'],
          [1, {
            options: [
              'Oui, je mets aussi une veste chaude. Et toi, où est-ce que tu as mis les clés ?',
              'Oui, je met aussi une veste chaude. Où tu as mettu les clés ?',
              'Oui, je metts aussi une veste chaude.',
            ],
            explain: b('je mets (1 t + s) and past participle mis.', 'je mets (un t + s) et participe passé mis.'),
          }],
          [0, 'Je les ai mises près de la porte… Ah non, les garçons les mettent toujours dans le bol bleu !', 'I put them near the door… Oh no, the guys always put them in the blue bowl!'],
          [1, {
            options: [
              'Exact ! Tiens, ils nous promettent même de préparer le dîner quand on rentre.',
              'Exact ! Ils nous prometent de préparer le dîner.',
              'Exact ! Il promettent de préparer le dîner.',
            ],
            explain: b('ils promettent doubles the t before -ent.', 'ils promettent double le t devant -ent.'),
          }],
        ],
      ),
    ],
    [
      b('Singular has one t (je mets, tu mets, il met); plural has double tt (nous mettons, vous mettez, ils mettent).', 'Singulier avec un t (je mets, tu mets, il met) ; pluriel avec deux t (nous mettons, vous mettez, ils mettent).'),
      b('promettre, permettre, remettre, and admettre copy mettre 100%.', 'promettre, permettre, remettre et admettre suivent mettre à l’identique.'),
      b('All take avoir + -is in the past: j’ai mis, promis, permis, remis, admis.', 'Au passé composé, tous prennent avoir + participe en -is : mis, promis, permis, remis, admis.'),
    ],
    [
      ['promettre', b('to promise', 's’engager à faire quelque chose')],
      ['permettre', b('to allow, permit', 'autoriser, rendre possible')],
      ['remettre', b('to put back, hand in, postpone', 'reposer, donner ou reporter')],
      ['admettre', b('to admit, accept', 'reconnaître comme vrai')],
    ],
  ),

  lesson(
    C,
    3,
    ['venir-and-tenir-family', 'famille-de-venir-et-tenir'],
    b('The venir & tenir family: revenir, devenir, obtenir', 'La famille de venir et tenir : revenir, devenir, obtenir'),
    b('Master the nasal shift viens / venons / viennent (and tiens / tenons / tiennent) plus être vs avoir in the past.', 'Maîtriser l’alternance viens / venons / viennent (et tiens / tenons / tiennent), ainsi qu’être ou avoir au passé.'),
    [
      b('Conjugate venir cleanly (viens, viens, vient, venons, venez, viennent) along with revenir, devenir, and se souvenir', 'Conjuguer venir (viens, venons, viennent), revenir, devenir et se souvenir'),
      b('Apply the twin pattern to tenir, obtenir, and retenir (tiens, tenons, tiennent)', 'Appliquer le modèle jumeau à tenir, obtenir et retenir (tiens, tenons, tiennent)'),
      b('Contrast être (venir, devenir, revenir) vs avoir (tenir, obtenir) in the passé composé', 'Distinguer être (venir, devenir, revenir) et avoir (tenir, obtenir) au passé composé'),
    ],
    13,
    [
      card(
        b('Venir and tenir: identical endings, one big past difference!', 'Venir et tenir : mêmes terminaisons, mais attention au passé !'),
        b(
          '**Venir** (*to come*) and **tenir** (*to hold*) rhyme completely and follow a **1-2-3 stem rhythm**:\n1. **Singular (`je, tu, il/elle`)**: **-ien-** → `je viens, il vient` / `je tiens, il tient`.\n2. **Nous & vous**: simple **-en-** → `nous venons, vous venez` / `nous tenons, vous tenez`.\n3. **Ils / elles**: **-ienn-** (double **n**!) → `ils viennent, elles reviennent` / `ils tiennent, ils obtiennent`.\n\nWatch the passé composé! Their participle is **venu / tenu**, yet **venir, devenir, revenir** take **être** (`elle est venue, ils sont revenus`), while **tenir, obtenir, retenir** take **avoir** (`j’ai tenu, nous avons obtenu`).',
          '**Venir** et **tenir** riment et suivent un rythme à **trois temps** :\n1. **Singulier (`je, tu, il/elle`)** : **-ien-** → `je viens, il vient` / `je tiens, il tient`.\n2. **Nous et vous** : **-en-** simple → `nous venons, vous venez` / `nous tenons, vous tenez`.\n3. **Ils / elles** : **-ienn-** (avec **deux n** !) → `ils viennent, elles reviennent` / `ils tiennent, ils obtiennent`.\n\nAu passé composé, le participe finit en **-u** (`venu / tenu`), mais **venir, devenir, revenir** prennent **être** (`elle est revenue`), tandis que **tenir, obtenir, retenir** prennent **avoir** (`j’ai obtenu`).',
        ),
        {
          table: {
            head: ['', 'venir', 'revenir', 'tenir', 'obtenir'],
            rows: [
              ['je / j’', 'viens', 'reviens', 'tiens', 'obtiens'],
              ['tu', 'viens', 'reviens', 'tiens', 'obtiens'],
              ['il / elle', 'vient', 'revient', 'tient', 'obtient'],
              ['nous', 'venons', 'revenons', 'tenons', 'obtenons'],
              ['vous', 'venez', 'revenez', 'tenez', 'obtenez'],
              ['ils / elles', 'viennent', 'reviennent', 'tiennent', 'obtiennent'],
            ],
          },
          ex: [
            ['Nous venons de Lyon, mais mes cousins viennent de Toulouse.', 'We come from Lyon, whereas my cousins come from Toulouse.'],
            ['Elle est revenue hier et elle a obtenu son diplôme !', 'She came back yesterday and she got her degree!'],
          ],
        },
      ),
      tip(
        b('Se souvenir de = « to remember » (with être in the past!)', 'Se souvenir de = se rappeler (avec être au passé !)'),
        b(
          '**Se souvenir de** is built directly on **venir**: `je me souviens de toi, nous nous souvenons de ce voyage, ils se souviennent de tout`. Because it is pronominal, it also takes **être** in the past (`elle s’est souvenue de mon prénom`).',
          '**Se souvenir de** se conjugue exactement sur **venir** : `je me souviens, nous nous souvenons, ils se souviennent`. Comme tout verbe pronominal, il prend **être** au passé composé (`elle s’est souvenue`).',
        ),
      ),
      conj('venir', PRESENT, [
        ['je', 'viens'],
        ['tu', 'viens'],
        ['il / elle', 'vient'],
        ['nous', 'venons'],
        ['vous', 'venez'],
        ['ils / elles', 'viennent'],
      ], { given: [0] }),
      conj('tenir', PRESENT, [
        ['je', 'tiens'],
        ['tu', 'tiens'],
        ['il / elle', 'tient'],
        ['nous', 'tenons'],
        ['vous', 'tenez'],
        ['ils / elles', 'tiennent'],
      ], { given: [0] }),
      mc(
        P.spelling,
        ['viennent', 'vienent', 'vennent', 'venent'],
        {
          fr: 'Mes grands-parents ___ dîner chez nous dimanche.',
          explain: b('In ils/elles, venir uses -ienn- + -ent: ils viennent.', 'Avec ils/elles, venir prend -ienn- devant -ent : viennent.'),
        },
      ),
      pairs(
        P.match,
        [
          ['elle est devenue', b('she became (être + agreement)', 'être + accord')],
          ['nous sommes revenus', b('we came back (être + agreement)', 'être + accord')],
          ['j’ai obtenu', b('I obtained / got (avoir)', 'prendre avoir')],
          ['ils ont tenu', b('they held / kept (avoir)', 'prendre avoir')],
        ],
      ),
      gap(
        P.complete,
        'D’où ___ (venir, vous) ? — Nous ___ (venir) de Nantes, mais nos amis ___ (revenir) tout juste de Montréal et ils ___ (se souvenir) encore de la neige !',
        [['venez'], ['venons'], ['reviennent'], ['se souviennent']],
        {
          strict: true,
          choices: [
            ['venez', 'vienez'],
            ['venons', 'vienons'],
            ['reviennent', 'revennent'],
            ['se souviennent', 'se souvenent'],
          ],
          explain: b('vous venez, nous venons (-en-); ils reviennent, ils se souviennent (-ienn-).', 'vous venez, nous venons (-en-) ; ils reviennent, ils se souviennent (-ienn-).'),
        },
      ),
      dlg(
        b('Reunion at the train station', 'Retrouvailles à la gare'),
        b('Marc greets Clara, who has just arrived back with big news.', 'Marc accueille Clara à la gare alors qu’elle revient avec une bonne nouvelle.'),
        [['Marc', 'm'], ['Clara', 'f']],
        [
          [0, 'Salut Clara ! Enfin tu reviens ! Comment s’est passé ton stage ?', 'Hi Clara! You’re finally back! How did your internship go?'],
          [1, {
            options: [
              'Super bien ! Regarde, je tiens une excellente nouvelle : j’ai obtenu un contrat pour septembre !',
              'Super bien ! Je tienne une nouvelle : je suis obtenu un contrat !',
              'Super bien ! Mes collègues venons aussi en septembre.',
            ],
            explain: b('je tiens (-ien-), j’ai obtenu (avoir + obtenu).', 'je tiens (-ien-) et j’ai obtenu (avoir + obtenu).'),
          }],
          [0, 'Bravo ! Tu te souviens du petit café près de la gare ? On y va ?', 'Congrats! Do you remember the little café near the station? Shall we go?'],
          [1, {
            options: [
              'Oui, je m’en souviens très bien ! Mes parents viennent aussi nous rejoindre vers midi.',
              'Oui, je m’en souvenons ! Mes parents vienent aussi.',
              'Oui, je m’en souvient très bien !',
            ],
            explain: b('je me souviens (s), mes parents viennent (-ienn-).', 'je me souviens (s), mes parents viennent (-ienn-).'),
          }],
        ],
      ),
      write(
        b('Write a short news note using all three families (25–50 words)', 'Écrivez un petit mot avec les trois familles (25–50 mots)'),
        b('Write 3–4 simple sentences (25–50 words) using at least one verb from the prendre family, one from the mettre family, and one from the venir/tenir family (in the present or passé composé).', 'Écrivez 3 à 4 phrases simples (25–50 mots) en utilisant au moins un verbe de la famille de prendre, un de la famille de mettre et un de la famille de venir/tenir (au présent ou au passé composé).'),
        25,
        50,
        [
          b('Include a prendre-family verb (prendre, apprendre, comprendre…)', 'Employer un verbe de la famille de prendre'),
          b('Include a mettre-family verb (mettre, promettre, permettre…)', 'Employer un verbe de la famille de mettre'),
          b('Include a venir or tenir-family verb (venir, revenir, tenir, obtenir…)', 'Employer un verbe de la famille de venir ou tenir'),
        ],
        'Salut Léa ! Mes cousins viennent chez nous samedi. Nous prenons le train à neuf heures et je mets déjà mon manteau chaud. J’ai appris que tu as obtenu ton diplôme : bravo ! Tu nous promets de fêter ça bientôt ?',
        { phrases: ['viennent', 'prenons', 'je mets', 'j’ai appris', 'tu as obtenu', 'promets'] },
      ),
    ],
    [
      b('venir and tenir share the 1-2-3 stem shift: viens/tiens, venons/tenons, viennent/tiennent.', 'venir et tenir suivent le même rythme : viens/tiens, venons/tenons, viennent/tiennent.'),
      b('In the past: venir, devenir, revenir, and se souvenir take être; tenir, obtenir, and retenir take avoir.', 'Au passé composé : venir, devenir, revenir et se souvenir prennent être ; tenir, obtenir et retenir prennent avoir.'),
      b('se souvenir de follows venir completely.', 'se souvenir de se conjugue exactement sur venir.'),
    ],
    [
      ['devenir', b('to become (takes être)', 'changer d’état ou de métier (avec être)')],
      ['revenir', b('to come back (takes être)', 'être de retour (avec être)')],
      ['obtenir', b('to get, obtain (takes avoir)', 'recevoir après une démarche (avec avoir)')],
      ['se souvenir de', b('to remember (takes être)', 'garder en mémoire (avec être)')],
    ],
  ),
];

export default lessons;
