import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Three third-group verb families—ending in -indre, -soudre, and -uire—appear constantly in B2 reports, essays, and news, yet catch even advanced learners off guard. This focused clinic reveals the hidden pattern behind each family so you can conjugate craindre, joindre, résoudre, dissoudre, conduire, traduire, produire, and nuire across every key tense.',
    'Trois familles du troisième groupe — en -indre, -soudre et -uire — reviennent sans cesse dans l’actualité, les essais et les échanges B2 tout en multipliant les pièges orthographiques. Cet atelier dévoile la logique interne de chaque famille pour maîtriser craindre, joindre, résoudre, dissoudre, conduire, traduire, produire et nuire à tous les temps.',
  ),
  outcomes: [
    b('Master the -indre stem shift (crains / craignons / craindrai / craint) across -aindre, -eindre, and -oindre', 'Maîtriser l’alternance des verbes en -indre (-aindre, -eindre, -oindre) à tous les temps clés'),
    b('Conjugate résoudre, dissoudre, and absoudre accurately, avoiding the dissous vs dissolu trap', 'Conjuguer résoudre, dissoudre et absoudre et distinguer dissous de dissolu'),
    b('Control -uire verbs (conduire, traduire, produire, détruire) and the nuire / luire invariant exception', 'Maîtriser les verbes en -uire ainsi que l’exception invariable de nuire et luire'),
    b('Combine all three irregular families smoothly in analytical B2 prose', 'Employer ces trois familles avec précision dans un texte analytique B2'),
  ],
};

const C = 'cj2-indre-soudre-uire';
const PRES = b('présent', 'présent');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['indre-family-craindre-joindre', 'famille-en-indre-craindre-joindre-peindre'],
    b('The -indre family: craindre, peindre, joindre', 'La famille en -indre : craindre, peindre, joindre'),
    b('Spot the disappearing -d- and the -gn- shift across all -aindre, -eindre, and -oindre verbs.', 'Maîtriser la disparition du -d- et le passage à -gn- dans toute la famille en -indre.'),
    [
      b('Drop the -d- cleanly in the present singular (je crains, il craint, il éteint, il joint)', 'Supprimer le -d- au présent singulier (je crains, il craint, il éteint, il joint)'),
      b('Use the -gn- stem in plural present, imparfait, and subjunctive (nous craignons, que je joigne)', 'Employer le radical en -gn- au pluriel, à l’imparfait et au subjonctif (nous craignons, que je joigne)'),
      b('Form past participles in -nt (craint, peint, éteint, joint, atteint) and future stems in -ndr-', 'Former les participes passés en -nt (craint, peint, éteint, joint, atteint) et le futur en -ndr-'),
    ],
    13,
    [
      card(
        b('One family, three vowel flavours (-aindre, -eindre, -oindre)', 'Une seule logique pour -aindre, -eindre et -oindre'),
        b(
          'Whether a verb ends in **-aindre** (*craindre, plaindre, contraindre*), **-eindre** (*peindre, éteindre, atteindre, feindre*), or **-oindre** (*joindre, rejoindre*), the exact same four rules govern every tense: **1)** No **d** in the present singular (**-s, -s, -t**). **2)** Plural present, imparfait, and subjunctive swap **-nd-** for **-gn-**. **3)** Future keeps **-dr-** (**craindrai**). **4)** Past participle ends in **-nt** (**craint / crainte**).',
          'Qu’il s’agisse de **-aindre** (*craindre, plaindre, contraindre*), **-eindre** (*peindre, éteindre, atteindre*) ou **-oindre** (*joindre, rejoindre*), quatre règles suffisent : **1)** Pas de **d** au présent singulier (**-s, -s, -t**). **2)** Pluriel, imparfait et subjonctif prennent **-gn-**. **3)** Futur en **-ndr-** (**je craindrai**). **4)** Participe passé en **-nt** (**craint / crainte**).',
        ),
        {
          table: {
            head: [b('Infinitive', 'Infinitif'), b('Présent (il / ils)', 'Présent (il / ils)'), b('Futur / Subj. / PP', 'Futur / Subj. / PP')],
            rows: [
              ['craindre (to fear)', 'il craint / ils craignent', 'craindra / qu’il craigne / craint'],
              ['éteindre (to turn off)', 'il éteint / ils éteignent', 'éteindra / qu’il éteigne / éteint'],
              ['atteindre (to reach)', 'il atteint / ils atteignent', 'atteindra / qu’il atteigne / atteint'],
              ['joindre (to join / attach)', 'il joint / ils joignent', 'joindra / qu’il joigne / joint'],
            ],
          },
          ex: [
            ['N’oublie pas que le comité craint un retard si nous n’atteignons pas nos objectifs.', 'Remember that the committee fears a delay if we do not reach our targets.'],
            ['Vous trouverez ci-joint la facture et les pièces que nous avons jointes au dossier.', 'Please find attached the invoice and the documents we attached to the file.'],
          ],
        },
      ),
      trap(
        b('Never write *il craind or *nous craindons!', 'Jamais *il craind ni *nous craindons !'),
        b(
          'Compare **prendre** (*il prend*) with **craindre** (*il craint*): **-indre** verbs lose their **d** completely at the present singular (**-s, -s, -t**: *je plains, tu peins, il joint*) and switch to **-gn-** before vowels (*nous plaignons, je peignais, qu’ils rejoignent*).',
          'Attention à ne pas confondre avec *prendre* (*il prend*) ! Tous les verbes en **-indre** perdent leur **d** au présent singulier (**il craint, il peint, il joint**) et prennent **-gn-** devant voyelle (*nous plaignons, je peignais, qu’ils rejoignent*).',
        ),
      ),
      flash(
        b('Key -indre verbs at B2', 'Verbes clés en -indre au niveau B2'),
        [
          ['craindre', b('to fear / be afraid of', 'avoir peur de, redouter')],
          ['se plaindre de', b('to complain about', 'exprimer son mécontentement')],
          ['contraindre à', b('to force / compel to', 'obliger quelqu’un à faire')],
          ['atteindre un objectif', b('to reach a goal', 'parvenir à un résultat visé')],
          ['joindre une pièce', b('to attach a document', 'ajouter un document à un envoi')],
        ],
      ),
      conj(
        'craindre',
        PRES,
        [
          ['je', 'crains'],
          ['tu', 'crains'],
          ['il / elle', 'craint'],
          ['nous', 'craignons'],
          ['vous', 'craignez'],
          ['ils / elles', 'craignent'],
        ],
        {
          given: [0, 3],
          explain: b('Singular ends in -s, -s, -t (no d!); plural switches to -gn- (craignons, craignez, craignent).', 'Singulier en -s, -s, -t sans d ; pluriel en -gn- (craignons, craignez, craignent).'),
        },
      ),
      conj(
        'joindre',
        PRES,
        [
          ['je', 'joins'],
          ['tu', 'joins'],
          ['il / elle', 'joint'],
          ['nous', 'joignons'],
          ['vous', 'joignez'],
          ['ils / elles', 'joignent'],
        ],
        {
          given: [0, 3],
          explain: b('Same exact rule as craindre: joins / joins / joint, then joignons / joignez / joignent.', 'Même règle : joins / joins / joint, puis joignons / joignez / joignent.'),
        },
      ),
      mc(
        P.spelling,
        ['éteintes', 'éteindues', 'éteindes', 'éteinteses'],
        {
          fr: 'Avant de quitter le laboratoire, assurez-vous que toutes les lampes ont bien été ___.',
          explain: b('Past participle of éteindre is éteint, agreeing in feminine plural with les lampes → éteintes.', 'Le participe passé d’éteindre est éteint, accordé au féminin pluriel avec les lampes : éteintes.'),
        },
      ),
      gap(
        P.complete,
        'Les habitants ___ (se plaindre) souvent du bruit, mais dès que nous ___ (rejoindre) le parc, le calme ___ (atteindre) son sommet.',
        [['se plaignent'], ['rejoignons'], ['atteint']],
        {
          choices: [
            ['se plaignent', 'se plaindent', 'se plaignons'],
            ['rejoignons', 'rejoindons', 'rejoignent'],
            ['atteint', 'atteind', 'atteigne'],
          ],
          explain: b('Plural -gn- (se plaignent, rejoignons) and 3rd-person singular -t without d (atteint).', 'Pluriel en -gn- (se plaignent, rejoignons) et 3e personne du singulier en -t sans d (atteint).'),
        },
      ),
      ord(
        P.order,
        'Bien qu’il craigne l’échec, il a fini par atteindre son objectif.',
        {
          tr: b('Although he fears failure, he ended up reaching his goal.', 'Bien qu’il craigne l’échec, il a fini par atteindre son objectif.'),
          extra: ['craint'],
          explain: b('Bien que calls for the subjunctive formed on the -gn- stem: qu’il craigne.', 'Bien que appelle le subjonctif sur le radical en -gn- : qu’il craigne.'),
        },
      ),
      dlg(
        b('Closing the studio for the night', 'Fermer l’atelier le soir'),
        b('Two architects wrap up a submission before the midnight deadline.', 'Deux architectes bouclent un dossier avant minuit.'),
        [['Hélène', 'f'], ['Romain', 'm']],
        [
          [0, 'Romain, tu as bien vérifié si on a joint tous les plans au courriel pour la mairie ?', b('Romain, did you check whether we attached all the blueprints to the email for City Hall?', 'Romain, tu as bien vérifié si on a joint tous les plans au courriel pour la mairie ?')],
          [1, {
            options: [
              'Oui, je les ai tous joints ! Par contre, je crains que le fichier ne soit trop lourd.',
              'Oui, je les ai tous joindu ! Par contre, je craind que le fichier soit lourd.',
              'Oui, je les ai jointes ! Par contre, je craigne qu’il soit lourd.',
            ],
            explain: b('Past participle of joindre is joint (masculine plural joints agreeing with les = les plans) and 1st-person present is je crains.', 'Participe passé joints (masculin pluriel pour les plans) et présent je crains (sans d).'),
          }],
          [0, 'Pas d’inquiétude, le serveur atteint cinquante mégaoctets sans problème. Tu éteins le grand écran ?', b('No worries, the server handles fifty megabytes easily. Will you switch off the big screen?', 'Pas d’inquiétude, le serveur atteint cinquante mégaoctets sans problème. Tu éteins le grand écran ?')],
          [1, {
            options: [
              'C’est fait, je l’ai déjà éteint, et demain nous rejoindrons la cheffe de projet sur place.',
              'C’est fait, je l’ai déjà éteindu, et demain nous rejoignons hier.',
              'C’est fait, je l’ai éteind, et demain nous rejoignerons la cheffe.',
            ],
            explain: b('Past participle éteint and future stem rejoindr- → nous rejoindrons.', 'Participe passé éteint et futur sur le radical rejoindr- → nous rejoindrons.'),
          }],
        ],
      ),
    ],
    [
      b('-indre verbs drop d in the present singular: je crains, il éteint, il joint.', 'Les verbes en -indre perdent le d au présent singulier : je crains, il éteint, il joint.'),
      b('Plural present, imparfait, and subjunctive take -gn-: nous craignons, il craignait, qu’il craigne.', 'Pluriel, imparfait et subjonctif prennent -gn- : nous craignons, il craignait, qu’il craigne.'),
      b('Future uses -ndr- (je joindrai) and past participle ends in -nt (craint, peint, éteint, joint).', 'Futur en -ndr- (je joindrai) et participe passé en -nt (craint, peint, éteint, joint).'),
    ],
    [
      ['craindre', b('to fear / dread', 'redouter quelque chose')],
      ['se plaindre de', b('to complain about', 'exprimer son mécontentement')],
      ['atteindre', b('to reach / achieve', 'parvenir à un lieu ou un résultat')],
      ['joindre', b('to attach / reach (someone)', 'annexer ou entrer en contact avec')],
      ['ci-joint', b('attached / enclosed', 'annexé à ce courrier ou message')],
    ],
  ),

  lesson(
    C,
    2,
    ['soudre-family-resoudre-dissoudre', 'famille-en-soudre-resoudre-dissoudre'],
    b('The -soudre family: résoudre, dissoudre, absoudre', 'La famille en -soudre : résoudre, dissoudre, absoudre'),
    b('Master the -ou- / -olv- stem shift and distinguish résolu from dissous / dissoute.', 'Maîtriser l’alternance -ou- / -olv- et ne plus confondre résolu et dissous / dissoute.'),
    [
      b('Conjugate résoudre across present (résous / résolvons), imparfait (résolvais), future (résoudrai), and subjunctive (résolve)', 'Conjuguer résoudre au présent, à l’imparfait, au futur et au subjonctif'),
      b('Distinguish the past participle résolu from dissous / dissoute and absous / absoute', 'Distinguer le participe passé résolu de dissous / dissoute et absous / absoute'),
      b('Use se résoudre à naturally to mean “bring oneself to / accept reluctantly”', 'Employer se résoudre à pour exprimer l’acceptation difficile d’une décision'),
    ],
    13,
    [
      card(
        b('One stem shift, two participle paths', 'Un même radical en -olv-, deux participes distincts'),
        b(
          'Only three verbs end in **-soudre**: **résoudre** (*to solve / resolve*), **dissoudre** (*to dissolve*), and **absoudre** (*to absolve*). All three share the exact same stem mechanics: **-sous, -sous, -sout** in the singular (no **d**!), **-solv-** before vowels (**nous résolvons, ils dissolvent, je résolvais, que je résolve**), and **-soudr-** in the future (**je résoudrai**). Where do they split? In the **past participle**!',
          'Trois verbes seulement se terminent en **-soudre** : **résoudre**, **dissoudre** et **absoudre**. Tous partagent la même mécanique : **-sous, -sous, -sout** au singulier (sans **d** !), **-solv-** devant voyelle (**nous résolvons, ils dissolvent, je résolvais, que je résolve**) et **-soudr-** au futur (**je résoudrai**). Seul leur **participe passé** diverge !',
        ),
        {
          table: {
            head: [b('Verb', 'Verbe'), b('Présent (il / ils)', 'Présent (il / ils)'), b('Past participle (m / f)', 'Participe passé (m / f)')],
            rows: [
              ['résoudre (to solve)', 'il résout / ils résolvent', 'résolu / résolue'],
              ['se résoudre à (to resign oneself)', 'il se résout / ils se résolvent', 'résolu / résolue'],
              ['dissoudre (to dissolve)', 'il dissout / ils dissolvent', 'dissous / dissoute'],
              ['absoudre (to absolve)', 'il absout / ils absolvent', 'absous / absoute'],
            ],
          },
          ex: [
            ['Nous résolvons rarement une crise durablement sans écouter toutes les parties.', 'We rarely solve a crisis lastingly without listening to all sides.'],
            ['L’Assemblée nationale a été dissoute par décret présidentiel.', 'The National Assembly was dissolved by presidential decree.'],
          ],
        },
      ),
      trap(
        b('Never say *dissolu for “dissolved”!', 'Ne confondez pas dissous et dissolu !'),
        b(
          'Because *résoudre* gives **résolu**, many speakers accidentally invent *dissolu* for dissolved salt or a dissolved committee. Watch out: **dissolu(e)** means *"morally debauched / decadent"* (*une vie dissolue*)! The real past participle of *dissoudre* is **dissous** (feminine **dissoute**). Likewise, *absoudre* gives **absous / absoute**.',
          'Par analogie avec **résolu**, on est tenté de dire *dissolu* pour un comprimé ou un parlement. Grave piège ! **Dissolu(e)** est un adjectif qui signifie « débauché » (*une vie dissolue*). Le participe passé de *dissoudre* est **dissous / dissoute**, comme **absous / absoute** !',
        ),
      ),
      flash(
        b('-soudre expressions in B2 discourse', 'Expressions en -soudre au niveau B2'),
        [
          ['résoudre un différend', b('to settle a dispute', 'trouver une issue à un conflit')],
          ['se résoudre à partir', b('to resign oneself to leaving', 'accepter une décision difficile')],
          ['dissoudre une association', b('to dissolve an association', 'mettre fin officiellement à un groupement')],
          ['du sel dissous dans l’eau', b('salt dissolved in water', 'participe passé masculin de dissoudre')],
          ['une chambre dissoute', b('a dissolved parliament / chamber', 'participe passé féminin de dissoudre')],
        ],
      ),
      conj(
        'résoudre',
        PRES,
        [
          ['je', 'résous'],
          ['tu', 'résous'],
          ['il / elle', 'résout'],
          ['nous', 'résolvons'],
          ['vous', 'résolvez'],
          ['ils / elles', 'résolvent'],
        ],
        {
          given: [0, 3],
          explain: b('Singular résous, résous, résout (no d!); plural inserts -olv- (résolvons, résolvez, résolvent).', 'Singulier résous, résous, résout (sans d) ; pluriel en -olv- (résolvons, résolvez, résolvent).'),
        },
      ),
      mc(
        P.spelling,
        ['résolu', 'résous', 'résoud', 'résolvu'],
        {
          fr: 'Après trois heures de médiation, les deux syndicats ont enfin ___ ce blocage salarial.',
          explain: b('Résoudre has the past participle résolu (while dissoudre has dissous).', 'Le participe passé de résoudre est résolu (alors que celui de dissoudre est dissous).'),
        },
      ),
      mc(
        P.spelling,
        ['dissoute', 'dissolue', 'dissoudée', 'dissolve'],
        {
          fr: 'Faute de majorité stable, l’assemblée régionale a été officiellement ___ hier soir.',
          explain: b('Feminine singular past participle of dissoudre is dissoute (never *dissolue!).', 'Le participe passé féminin de dissoudre est dissoute (jamais *dissolue !).'),
        },
      ),
      gap(
        P.complete,
        'Autrefois, nous ___ (résoudre) ces pannes en dix minutes ; demain, il faudra bien que l’équipe se ___ (résoudre) à refaire le système si la cellule reste ___ (dissoudre).',
        [['résolvions'], ['résolve'], ['dissoute']],
        {
          choices: [
            ['résolvions', 'résoudions', 'résolussions'],
            ['résolve', 'résout', 'résoudra'],
            ['dissoute', 'dissolue', 'dissous'],
          ],
          explain: b('Imparfait on -olv- stem (résolvions), subjunctive on -olv- stem (se résolve), feminine past participle (dissoute).', 'Imparfait sur le radical -olv- (résolvions), subjonctif sur -olv- (se résolve) et participe féminin dissoute.'),
        },
      ),
      pairs(
        P.match,
        [
          ['il résout l’énigme', 'présent de résoudre'],
          ['elle s’est résolue à céder', 'passé composé féminin de se résoudre'],
          ['le comprimé s’est dissous', 'passé composé masculin de se dissoudre'],
          ['que nous résolvions ce point', 'subjonctif présent de résoudre'],
          ['ils dissoudront le comité', 'futur simple de dissoudre'],
        ],
        true,
      ),
      dlg(
        b('Mediating a neighbourhood dispute', 'Médiation de voisinage'),
        b('Two mediators prepare a meeting between tenants and building management.', 'Deux médiateurs préparent une rencontre entre locataires et syndic.'),
        [['Nadia', 'f'], ['Thierry', 'm']],
        [
          [0, 'On dirait que l’ancienne commission de copropriété a été dissoute l’an dernier, c’est bien ça ?', b('It seems the former co-ownership committee was dissolved last year, right?', 'On dirait que l’ancienne commission de copropriété a été dissoute l’an dernier, c’est bien ça ?')],
          [1, {
            options: [
              'Oui, exactement. Mais si nous résolvons d’abord la question du chauffage, les locataires se résoudront plus facilement à un compromis.',
              'Oui, exactement. Mais si nous résoudons la question, les locataires se résolvent à un compromis hier.',
              'Oui, exactement, et elle avait été dissolue sans préavis.',
            ],
            explain: b('Present plural résolvons (-olv- stem) + future se résoudront (-oudr- stem).', 'Présent pluriel résolvons (-olv-) et futur se résoudront (-oudr-).'),
          }],
          [0, 'Tu penses qu’on résout un tel blocage en une seule séance ?', b('Do you think one session solves a deadlock like that?', 'Tu penses qu’on résout un tel blocage en une seule séance ?')],
          [1, {
            options: [
              'Peut-être pas tout, mais il est essentiel que nous résolvions au moins l’urgence avant l’hiver.',
              'Peut-être pas tout, mais il est essentiel que nous résoudons au moins l’urgence.',
              'Peut-être pas tout, mais nous avons dissous la discussion hier.',
            ],
            explain: b('Il est essentiel que triggers the subjunctive on the -olv- stem: que nous résolvions.', 'Il est essentiel que demande le subjonctif sur le radical -olv- : que nous résolvions.'),
          }],
        ],
      ),
    ],
    [
      b('Singular present of -soudre drops d: je résous, tu résous, il résout / il dissout.', 'Au présent singulier, pas de d : je résous, il résout / il dissout.'),
      b('Plural present, imparfait, and subjunctive insert -olv-: nous résolvons, je résolvais, qu’il résolve.', 'Pluriel, imparfait et subjonctif prennent -olv- : nous résolvons, je résolvais, qu’il résolve.'),
      b('Watch the participle split: résolu(e) vs dissous / dissoute and absous / absoute.', 'Attention au participe passé : résolu(e) contre dissous / dissoute et absous / absoute.'),
    ],
    [
      ['résoudre', b('to solve / resolve', 'trouver la solution à un problème')],
      ['se résoudre à', b('to resign oneself to', 'accepter à contrecœur')],
      ['dissoudre', b('to dissolve', 'faire disparaître ou rompre officiellement')],
      ['absoudre', b('to absolve / pardon', 'pardonner officiellement une faute')],
      ['un différend', b('a disagreement / dispute', 'désaccord sérieux entre deux parties')],
    ],
  ),

  lesson(
    C,
    3,
    ['uire-family-conduire-traduire-produire', 'famille-en-uire-conduire-traduire-produire'],
    b('The -uire family & the nuire trap', 'La famille en -uire et le piège de nuire'),
    b('Master conduire, traduire, produire, détruire, and avoid the -t error on nuire and luire.', 'Maîtriser conduire, traduire, produire, détruire et éviter l’erreur du -t sur nuire et luire.'),
    [
      b('Insert -s- accurately before vowel endings in -uire verbs (conduisons, produisait, que je traduise)', 'Insérer le -s- devant voyelle dans les verbes en -uire (conduisons, produisait, que je traduise)'),
      b('Keep past participles in -uit (conduit, traduit, produit, détruit, réduit, séduit)', 'Employer le participe passé en -uit (conduit, traduit, produit, détruit, réduit, séduit)'),
      b('Remember that nuire and luire end in -i (nui, lui) and stay invariable', 'Retenir que nuire et luire forment nui et lui sans -t et restent invariables'),
    ],
    13,
    [
      card(
        b('Adding -s- before vowels in -uire verbs', 'Le -s- de liaison des verbes en -uire'),
        b(
          'High-frequency verbs like **conduire, traduire, produire, réduire, détruire, construire, instruire, séduire** follow a clean pattern: singular present ends in **-uis, -uis, -uit**; whenever a vowel follows (plural present, imparfait, subjunctive, present participle), insert **-s-** (**nous conduisons, ils produisent, je traduisais, que vous réduisiez**). Almost all take a past participle in **-uit**—with two critical exceptions: **nuire** (*nui*) and **luire** (*lui*)!',
          'Les verbes en **-uire** (**conduire, traduire, produire, réduire, détruire, construire, séduire**) obéissent à un schéma limpide : singulier en **-uis, -uis, -uit** ; devant voyelle (pluriel, imparfait, subjonctif), on ajoute un **-s-** (**nous conduisons, ils produisent, je traduisais, que vous réduisiez**). Presque tous ont un participe passé en **-uit**, sauf **nuire** (*nui*) et **luire** (*lui*) !',
        ),
        {
          table: {
            head: [b('Verb', 'Verbe'), b('Présent (il / ils)', 'Présent (il / ils)'), b('Past participle', 'Participe passé')],
            rows: [
              ['conduire (to drive / lead)', 'il conduit / ils conduisent', 'conduit / conduite'],
              ['traduire (to translate)', 'il traduit / ils traduisent', 'traduit / traduite'],
              ['produire (to produce)', 'il produit / ils produisent', 'produit / produite'],
              ['nuire à (to harm)', 'il nuit / ils nuisent', 'nui (NO -t, invariable!)'],
              ['luire (to shine / gleam)', 'il luit / ils luisent', 'lui (NO -t, invariable!)'],
            ],
          },
          ex: [
            ['Ces malentendus répétés ont gravement nui à la confiance entre les partenaires.', 'These repeated misunderstandings seriously harmed trust between the partners.'],
            ['Le texte que vous avez traduit reflète fidèlement la pensée de l’autrice.', 'The text that you translated faithfully reflects the author’s thought.'],
          ],
        },
      ),
      trap(
        b('Nuire à → nui (no -t, never agrees!)', 'Nuire à → nui (sans -t et toujours invariable !)'),
        b(
          'Two traps converge on **nuire**: first, its past participle is **nui** (never *nuit*, which means "night"!). Second, **nuire** is indirect (**nuire à quelqu’un**), so even with a feminine plural indirect object (**leur**), **nui** NEVER agrees: **Cette rumeur leur a nui**, never *nuie* or *nuit*.',
          'Double piège pour **nuire** : d’abord, son participe passé s’écrit **nui** sans **-t** (pour ne pas confondre avec *la nuit* !). Ensuite, comme on dit *nuire à quelqu’un* (COI), **nui** reste **toujours invariable** : **Cette rumeur leur a nui**, jamais *nuie* ni *nuit*.',
        ),
      ),
      conj(
        'traduire',
        PRES,
        [
          ['je', 'traduis'],
          ['tu', 'traduis'],
          ['il / elle', 'traduit'],
          ['nous', 'traduisons'],
          ['vous', 'traduisez'],
          ['ils / elles', 'traduisent'],
        ],
        {
          given: [0, 3],
          explain: b('Singular ends in -s, -s, -t; plural adds -s- (traduisons, traduisez, traduisent).', 'Singulier en -s, -s, -t ; pluriel avec -s- intercalé (traduisons, traduisez, traduisent).'),
        },
      ),
      sort(
        b('Sort the past participles across all three irregular families.', 'Classez les participes passés selon leur famille d’origine.'),
        [b('-nt (-indre family)', '-nt (famille en -indre)'), b('-lu / -ous (-soudre family)', '-lu / -ous (famille en -soudre)'), b('-uit / -ui (-uire family)', '-uit / -ui (famille en -uire)')],
        [
          ['craint / éteint', 0],
          ['résolu', 1],
          ['traduit / produit', 2],
          ['joint / atteint', 0],
          ['dissous / absous', 1],
          ['nui / lui', 2],
        ],
      ),
      mc(
        P.spelling,
        ['nui', 'nuit', 'nuite', 'nuie'],
        {
          fr: 'Les déclarations hâtives du porte-parole ont fortement ___ à la crédibilité de l’entreprise.',
          explain: b('Past participle of nuire is nui (no -t, always invariant because of nuire à).', 'Le participe passé de nuire est nui (sans -t, et toujours invariable).'),
        },
      ),
      gap(
        P.complete,
        'Aujourd’hui, nous ___ (produire) moins de déchets grâce aux mesures qui ___ (réduire) l’emballage ; j’espère que cette politique ne ___ (nuire) pas aux petits artisans.',
        [['produisons'], ['réduisent'], ['nuira']],
        {
          choices: [
            ['produisons', 'produions', 'produisont'],
            ['réduisent', 'réduient', 'réduissent'],
            ['nuira', 'nuisera', 'nuit'],
          ],
          explain: b('-s- before vowels (produisons, réduisent), and future drops the silent -e from the infinitive (nuira, not *nuisera).', 'Le -s- devant voyelle (produisons, réduisent) et futur régulier sans le -e final (nuira).'),
        },
      ),
      ord(
        P.order,
        'Il faut que nous traduisions ce rapport avant que la crise ne nuise au projet.',
        {
          tr: b('We need to translate this report before the crisis harms the project.', 'Il faut que nous traduisions ce rapport avant que la crise ne nuise au projet.'),
          extra: ['traduisons'],
          explain: b('Subjunctive uses the -s- stem too: que nous traduisions and qu’elle ne nuise.', 'Le subjonctif reprend aussi le radical en -s- : que nous traduisions et ne nuise.'),
        },
      ),
      dlg(
        b('Translating a green transition report', 'Traduire un rapport sur la transition écologique'),
        b('Two project coordinators check progress on a bilingual publication.', 'Deux responsables font le point sur une publication bilingue.'),
        [['Zoé', 'f'], ['Gabriel', 'm']],
        [
          [0, 'Où en est l’équipe avec la synthèse ? Les traducteurs ont déjà traduit l’introduction ?', b('Where is the team with the summary? Have the translators already translated the introduction?', 'Où en est l’équipe avec la synthèse ? Les traducteurs ont déjà traduit l’introduction ?')],
          [1, {
            options: [
              'Oui, ils l’ont traduite ce matin ! D’ailleurs, nos échanges ont déjà produit trois propositions concrètes.',
              'Oui, ils l’ont traduit ce matin ! Nos échanges ont déjà produi trois propositions.',
              'Oui, ils l’ont traduisent ce matin et cela a nuit au planning.',
            ],
            explain: b('Traduit agrees with l’ (= la synthèse → traduite); past participle of produire is produit.', 'Traduit s’accorde avec l’ (= la synthèse → traduite) ; produire donne produit.'),
          }],
          [0, 'Tant mieux ! Je craignais que les délais serrés ne nuisent à la qualité finale.', b('Good! I was worried the tight deadlines would harm the final quality.', 'Tant mieux ! Je craignais que les délais serrés ne nuisent à la qualité finale.')],
          [1, {
            options: [
              'Au contraire, cette exigence nous a conduits à simplifier le style sans rien détruire d’essentiel.',
              'Au contraire, cette exigence nous a conduit à simplifier et cela n’a nuit à personne.',
              'Au contraire, nous conduions ce projet avec calme hier.',
            ],
            explain: b('Conduire agrees with preceding COD nous (conduits); détruire keeps infinitive after sans.', 'Conduire s’accorde avec le COD antéposé nous (conduits).'),
          }],
        ],
      ),
      write(
        b('Write a B2 analytical note using all three families', 'Rédigez une note analytique B2'),
        b('Write 55 to 95 words analysing a workplace challenge or ecological issue. Include at least one -indre verb (craindre, atteindre, joindre, se plaindre), one -soudre verb (résoudre, se résoudre, dissoudre), and two -uire verbs (produire, réduire, traduire, conduire, nuire) across at least two tenses.', 'Écrivez 55 à 95 mots pour analyser un défi professionnel ou écologique. Employez au moins un verbe en -indre, un verbe en -soudre et deux verbes en -uire à au moins deux temps différents.'),
        55,
        95,
        [
          b('Use one -indre verb accurately (dropping d in singular or using -gn- / -nt)', 'Employer correctement un verbe en -indre'),
          b('Use one -soudre verb accurately (résous/résolvons/résolu or dissous/dissoute)', 'Employer correctement un verbe en -soudre'),
          b('Use two -uire verbs accurately, watching agreement and the nuire = nui rule', 'Employer deux verbes en -uire sans faute de participe ni d’accord'),
        ],
        'Beaucoup d’entreprises craignent aujourd’hui que l’automatisation hâtive ne nuise à la cohésion de leurs équipes. Pourtant, nous ne résolvons pas les tensions en ignorant les mutations numériques. Pour atteindre un équilibre durable, il convient que les dirigeants conduisent le changement avec transparence et traduisent ces innovations en formations concrètes. Lorsque l’équipe s’est sentie écoutée l’an dernier, les ajustements ont produit des gains réels et ont considérablement réduit les inquiétudes.',
        {
          phrases: ['craignent', 'ne nuise', 'résolvons'],
        },
      ),
    ],
    [
      b('-uire verbs insert -s- before vowels (nous conduisons, ils traduisent, je produisais, que je réduise).', 'Les verbes en -uire prennent un -s- devant voyelle (nous conduisons, ils traduisent, je produisais, que je réduise).'),
      b('Most take past participles in -uit (conduit, traduit, produit, détruit).', 'La plupart forment leur participe passé en -uit (conduit, traduit, produit, détruit).'),
      b('Exception: nuire → nui and luire → lui (no -t, always invariable).', 'Exception : nuire → nui et luire → lui (sans -t, toujours invariables).'),
    ],
    [
      ['nuire à', b('to harm / damage', 'causer du tort à quelqu’un ou quelque chose')],
      ['luire', b('to gleam / glow', 'jeter une lueur douce')],
      ['réduire', b('to reduce / cut down', 'diminuer en quantité ou en intensité')],
      ['conduire à', b('to lead to / drive', 'mener vers un résultat, diriger')],
      ['une lueur', b('a glimmer / glow', 'faible clarté')],
    ],
  ),
];

export default lessons;
