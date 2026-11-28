import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Daily French runs on reflexive and reciprocal verbs: se réveiller, se dépêcher, s’habiller, s’entendre. Master their reflexive pronouns in the present, negation, and near future, then manage être and past-participle agreement cleanly in the passé composé.',
    'Le français quotidien regorge de verbes pronominaux : se réveiller, se dépêcher, s’habiller, s’entendre. Maîtrisez leurs pronoms au présent, à la négation et au futur proche, puis gérez l’auxiliaire être et les pièges d’accord au passé composé.',
  ),
  outcomes: [
    b('Use me, te, se, nous, vous, se accurately in the present, negative sentences, and near future', 'Placer me, te, se, nous, vous, se sans hésiter au présent, à la négation et au futur proche'),
    b('Conjugate daily reflexive verbs in the passé composé with être and correct negation word order', 'Conjuguer les verbes pronominaux au passé composé avec être et négation exacte'),
    b('Agree the past participle with the subject by default (elle s’est réveillée, ils se sont dépêchés)', 'Accorder le participe passé avec le sujet dans les cas standards (elle s’est réveillée)'),
    b('Avoid classic A2 traps with body parts (elle s’est lavé les mains) and indirect reciprocals (elles se sont parlé)', 'Éviter les deux pièges d’accord A2 : partie du corps (elle s’est lavé les mains) et verbes indirects (elles se sont parlé)'),
  ],
};

const C = 'cj2-reflexives-past-present';
const PRESENT = b('présent', 'présent');
const PC = b('passé composé', 'passé composé');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['reflexives-present-negation-future', 'pronominaux-present-negation-futur-proche'],
    b('Reflexives in the present, negation & near future', 'Pronominaux au présent, négation et futur proche'),
    b('Master reflexive pronoun matching (me, te, se, nous, vous, se) and keep it attached to the right verb.', 'Associer le bon pronom réfléchi au sujet et bien le placer à la forme négative et au futur proche.'),
    [
      b('Match each subject to me/m’, te/t’, se/s’, nous, vous, se/s’', 'Associer chaque sujet à me/m’, te/t’, se/s’, nous, vous, se/s’'),
      b('Wrap ne… pas around both the reflexive pronoun and the verb (je ne me réveille pas)', 'Encadrer pronom réfléchi et verbe avec ne… pas (je ne me réveille pas)'),
      b('Keep the reflexive pronoun right before the infinitive in near future (je vais me dépêcher)', 'Garder le pronom réfléchi juste devant l’infinitif au futur proche (je vais me dépêcher)'),
    ],
    13,
    [
      card(
        b('Two pronouns that always match the subject!', 'Deux pronoms qui représentent la même personne !'),
        b(
          'A pronominal verb adds a **reflexive pronoun** before the verb: **me / te / se / nous / vous / se** (becoming **m’ / t’ / s’** before a vowel or silent *h* like *s’habiller* or *s’entendre*).\n- **Negation**: `ne` goes **before** the reflexive pronoun, and `pas` goes **after** the verb → `Je ne me dépêche pas`, `Il ne s’habille pas encore`.\n- **Near future / Modal + infinitive**: the reflexive pronoun STILL matches the subject and stays **right before the infinitive** → `Nous allons nous reposer` (NEVER « nous allons se reposer »!).',
          'Un verbe pronominal ajoute un **pronom réfléchi** devant le verbe : **me / te / se / nous / vous / se** (qui s’élident en **m’ / t’ / s’** devant une voyelle ou un *h* muet comme *s’habiller*, *s’entendre*).\n- **Négation** : `ne` se place **avant** le pronom réfléchi, et `pas` **après** le verbe → `Je ne me réveille pas tôt`, `Il ne s’habille pas vite`.\n- **Futur proche ou verbe + infinitif** : le pronom s’accorde toujours au sujet et précède l’**infinitif** → `Nous allons nous reposer` (jamais « nous allons se reposer » !).',
        ),
        {
          table: {
            head: ['', 'se réveiller', 'se dépêcher', 's’habiller'],
            rows: [
              ['je', 'me réveille', 'me dépêche', 'm’habille'],
              ['tu', 'te réveilles', 'te dépêches', 't’habilles'],
              ['il / elle / on', 'se réveille', 'se dépêche', 's’habille'],
              ['nous', 'nous réveillons', 'nous dépêchons', 'nous habillons'],
              ['vous', 'vous réveillez', 'vous dépêchez', 'vous habillez'],
              ['ils / elles', 'se réveillent', 'se dépêchent', 's’habillent'],
            ],
          },
          ex: [
            ['Le dimanche, je ne me réveille pas avant neuf heures.', 'On Sundays, I don’t wake up before nine.'],
            ['Dépêche-toi, nous allons nous installer près de la fenêtre !', 'Hurry up, we’re going to sit by the window!'],
          ],
        },
      ),
      tip(
        b('Never say « nous allons se lever »!', 'Attention au piège « nous allons se lever » !'),
        b(
          'When you use **aller + infinitive**, **pouvoir + infinitive**, or **devoir + infinitive**, learners often leave **se** untouched from the dictionary form (*nous allons se coucher*). Always change **se** to match the subject: **je vais me coucher**, **tu dois te dépêcher**, **nous allons nous entendre**!',
          'Après **aller**, **pouvoir**, **vouloir** ou **devoir**, on oublie souvent d’accorder **se** avec le sujet : dites **je vais me coucher**, **tu dois te dépêcher**, **nous allons nous reposer** (jamais *nous allons se reposer*) !',
        ),
      ),
      flash(
        b('Essential A2 reflexive verbs', 'Verbes pronominaux essentiels A2'),
        [
          ['se réveiller', b('to wake up', 'sortir du sommeil')],
          ['se dépêcher', b('to hurry up', 'aller vite pour ne pas être en retard')],
          ['s’habiller', b('to get dressed', 'mettre ses vêtements')],
          ['s’entendre (avec)', b('to get along (with)', 'avoir de bonnes relations')],
          ['se reposer', b('to rest', 'prendre du repos, se détendre')],
        ],
      ),
      conj('se réveiller', PRESENT, [
        ['je', 'me réveille'],
        ['tu', 'te réveilles'],
        ['il / elle', 'se réveille'],
        ['nous', 'nous réveillons'],
        ['vous', 'vous réveillez'],
        ['ils / elles', 'se réveillent'],
      ], { given: [0] }),
      conj('s’habiller', PRESENT, [
        ['je', 'm’habille'],
        ['tu', 't’habilles'],
        ['il / elle', 's’habille'],
        ['nous', 'nous habillons'],
        ['vous', 'vous habillez'],
        ['ils / elles', 's’habillent'],
      ], { given: [0] }),
      mc(
        P.form,
        ['nous reposer', 'se reposer', 'vous reposer', 'me reposer'],
        {
          fr: 'Après cette longue marche, nous allons ___ un peu au parc.',
          explain: b('After aller, the reflexive pronoun still matches the subject nous: nous allons nous reposer.', 'Après aller, le pronom réfléchi reste accordé au sujet nous : nous allons nous reposer.'),
        },
      ),
      gap(
        P.complete,
        'En semaine, je ___ (se lever) à six heures et demie, mais mon frère ne ___ (se réveiller) pas avant sept heures ! Le samedi, nous ___ (aller, se reposer) et mes parents ___ (s’entendre) avec les voisins pour dîner ensemble.',
        [['me lève'], ['se réveille'], ['allons nous reposer'], ['s’entendent']],
        {
          choices: [
            ['me lève', 'me leve'],
            ['se réveille', 'réveille se'],
            ['allons nous reposer', 'allons se reposer'],
            ['s’entendent', 'entendent se'],
          ],
          explain: b('je me lève (grave è), il ne se réveille pas, nous allons nous reposer (nous before infinitive), ils s’entendent.', 'je me lève, il ne se réveille pas, nous allons nous reposer, ils s’entendent.'),
        },
      ),
      ord(
        P.order,
        'Pourquoi ne te dépêches-tu pas ce matin ?',
        {
          tr: 'Why aren’t you hurrying up this morning?',
          extra: ['se'],
          explain: b('Negative inverted question: ne + reflexive pronoun (te) + verb-subject (dépêches-tu) + pas.', 'Question négative avec inversion : ne + te + dépêches-tu + pas.'),
        },
      ),
      dlg(
        b('A rushed Monday morning', 'Un lundi matin pressé'),
        b('Two siblings coordinate the bathroom and breakfast before catching the bus.', 'Un frère et une sœur s’organisent vite avant le bus du matin.'),
        [['Zoé', 'f'], ['Lucas', 'm']],
        [
          [0, 'Lucas, tu te lèves ? Il est déjà sept heures vingt !', 'Lucas, are you getting up? It’s already seven twenty!'],
          [1, {
            options: [
              'Oui, je me réveille, je m’habille vite et je me dépêche pour le petit déjeuner.',
              'Oui, je réveille me, je s’habille vite et je dépêche.',
              'Oui, je vais se lever tout de suite.',
            ],
            explain: b('je takes me (m’ before vowel/silent h): je me réveille, je m’habille, je me dépêche.', 'Avec je, on emploie me (m’ devant h muet) : je me réveille, je m’habille, je me dépêche.'),
          }],
          [0, 'Parfait ! Moi, je ne me maquille pas aujourd’hui ; nous allons nous retrouver devant l’arrêt ?', 'Perfect! I’m not putting on makeup today; shall we meet at the bus stop?'],
          [1, {
            options: [
              'Ça marche ! Ne t’inquiète pas, je ne vais pas me mettre en retard.',
              'Ça marche ! Ne inquiète-toi pas, je ne vais pas se mettre en retard.',
              'Ça marche ! Je vais te mettre en retard.',
            ],
            explain: b('Negative imperative puts te before the verb (Ne t’inquiète pas); near future keeps me before the infinitive (je ne vais pas me mettre).', 'Impératif négatif : Ne t’inquiète pas ; futur proche : je ne vais pas me mettre.'),
          }],
        ],
      ),
    ],
    [
      b('Match the reflexive pronoun to the subject: me, te, se, nous, vous, se (m’, t’, s’ before a vowel or silent h).', 'Accordez toujours le pronom réfléchi au sujet : me, te, se, nous, vous, se (m’, t’, s’ devant voyelle ou h muet).'),
      b('In negative sentences, ne stands before the reflexive pronoun and pas after the verb (je ne me lève pas).', 'À la négation, ne précède le pronom réfléchi et pas suit le verbe (je ne me lève pas).'),
      b('With aller/pouvoir/devoir + infinitive, adjust the pronoun right in front of the infinitive (nous allons nous reposer).', 'Avec un verbe + infinitif, gardez le pronom accordé au sujet juste devant l’infinitif (nous allons nous reposer).'),
    ],
    [
      ['se dépêcher', b('to hurry up', 'faire vite')],
      ['s’habiller', b('to get dressed', 'mettre ses vêtements')],
      ['s’inquiéter', b('to worry', 'avoir de l’inquiétude')],
      ['s’entendre bien', b('to get along well', 'avoir de bonnes relations')],
    ],
  ),

  lesson(
    C,
    2,
    ['reflexives-passe-compose-etre', 'pronominaux-au-passe-compose'],
    b('Reflexives in the passé composé: always être!', 'Les verbes pronominaux au passé composé : toujours être !'),
    b('Build compound past forms with être, place negation around the pronoun + auxiliary, and agree the participle.', 'Construire le passé composé avec être, placer la négation correctement et accorder le participe.'),
    [
      b('Always use auxiliary être with every pronominal verb (je me suis réveillé, ils se sont dépêchés)', 'Toujours utiliser l’auxiliaire être avec les verbes pronominaux (je me suis réveillé, ils se sont dépêchés)'),
      b('Place ne… pas around reflexive pronoun + être (je ne me suis pas levée)', 'Placer ne… pas autour du groupe pronom + auxiliaire (je ne me suis pas levée)'),
      b('Agree the past participle with feminine and plural subjects in standard reflexives', 'Accorder le participe passé avec le sujet féminin ou pluriel dans les pronominaux courants'),
    ],
    13,
    [
      card(
        b('Pronominal in the past = reflexive pronoun + être + past participle', 'Au passé composé : pronom + être + participe'),
        b(
          'In the **passé composé**, **100% of pronominal verbs take être**—never *avoir*! Put the reflexive pronoun **right before être**:\n- `je me suis réveillé(e)` / `tu t’es dépêché(e)` / `il s’est levé` / `elle s’est habillée` / `nous nous sommes reposés(ées)` / `vous vous êtes couchés(ées)` / `ils se sont entendus` / `elles se sont retrouvées`.\n\n**Negation**: `ne` stands **before the reflexive pronoun**, and `pas` goes **right after être** (before the participle) → `Elle ne s’est pas réveillée à l’heure`, `Nous ne nous sommes pas ennuyés`.',
          'Au **passé composé**, **tous les verbes pronominaux se conjuguent avec être** (jamais avec *avoir*) ! Le pronom réfléchi reste **devant être** :\n- `je me suis réveillé(e)` / `tu t’es dépêché(e)` / `elle s’est habillée` / `nous nous sommes reposés(ées)` / `elles se sont retrouvées`.\n\n**Négation** : `ne` se place **devant le pronom réfléchi**, et `pas` **juste après être** → `Elle ne s’est pas réveillée tôt`, `Nous ne nous sommes pas ennuyés`.',
        ),
        {
          table: {
            head: [b('Subject', 'Sujet'), 'se réveiller', 'se dépêcher (négatif)'],
            rows: [
              ['je (fem.)', 'me suis réveillée', 'ne me suis pas dépêchée'],
              ['tu (masc.)', 't’es réveillé', 'ne t’es pas dépêché'],
              ['elle', 's’est réveillée', 'ne s’est pas dépêchée'],
              ['nous (masc./mixte)', 'nous sommes réveillés', 'ne nous sommes pas dépêchés'],
              ['vous (fem. pl.)', 'vous êtes réveillées', 'ne vous êtes pas dépêchées'],
              ['elles', 'se sont réveillées', 'ne se sont pas dépêchées'],
            ],
          },
          ex: [
            ['Claire s’est couchée tard hier, donc elle ne s’est pas réveillée à sept heures.', 'Claire went to bed late yesterday, so she didn’t wake up at seven.'],
            ['Nous nous sommes bien reposés pendant ce long week-end.', 'We rested well during this long weekend.'],
          ],
        },
      ),
      trap(
        b('Don’t split « nous nous sommes » or put « ne » in the wrong spot!', 'N’oubliez pas le double « nous nous » ni la place de « ne » !'),
        b(
          'Yes, **nous nous sommes** and **vous vous êtes** really repeat the pronoun twice (`nous` subject + `nous` reflexive + `sommes`)! Never shorten it to « nous sommes levés » (that lacks the reflexive meaning!). And in negatives, NEVER say « je me ne suis pas »: `ne` ALWAYS comes before `me/te/se/nous/vous` → **Je ne me suis pas trompé**.',
          'Oui, on écrit et on dit bien **nous nous sommes** et **vous vous êtes** avec les deux pronoms ! Ne raccourcissez pas en « nous sommes levés ». À la négation, placez toujours **ne** avant le pronom réfléchi : **Je ne me suis pas trompé** (jamais « je me ne suis pas »).',
        ),
      ),
      conj('se lever', PC, [
        ['il', 's’est levé'],
        ['elle', 's’est levée'],
        ['nous (Tom et moi)', 'nous sommes levés'],
        ['vous (Ana et Léa)', 'vous êtes levées'],
        ['ils', 'se sont levés'],
        ['elles', 'se sont levées'],
      ], { given: [0] }),
      conj('se dépêcher', PC, [
        ['je (Tom)', 'me suis dépêché'],
        ['tu (Léa)', 't’es dépêchée'],
        ['elle', 's’est dépêchée'],
        ['nous (Paul et moi)', 'nous sommes dépêchés'],
        ['vous (Zoé et Lou)', 'vous êtes dépêchées'],
        ['elles', 'se sont dépêchées'],
      ], { given: [0] }),
      mc(
        P.form,
        ['ne se sont pas réveillées', 'ne s’ont pas réveillées', 'se ne sont pas réveillées', 'ne sont pas réveillées'],
        {
          fr: 'Hier matin, les filles ___ avant neuf heures.',
          explain: b('ne + se + sont (être) + pas + agreed participle réveillées.', 'ne + se + sont (être) + pas + participe accordé réveillées.'),
        },
      ),
      gap(
        P.complete,
        'Ce matin, Léa ___ (se réveiller) tôt et elle ___ (s’habiller) en dix minutes. En revanche, Tom ne ___ (se dépêcher) pas du tout : ils ___ (se retrouver) juste devant le métro.',
        [['s’est réveillée'], ['s’est habillée'], ['s’est pas dépêché'], ['se sont retrouvés']],
        {
          choices: [
            ['s’est réveillée', 's’est réveiller'],
            ['s’est habillée', 's’a habillée'],
            ['s’est pas dépêché', 'est pas se dépêché'],
            ['se sont retrouvés', 'sont se retrouvés'],
          ],
          explain: b('Always use être with agreement for standard reflexives: Léa s’est réveillée, s’est habillée; Tom ne s’est pas dépêché; ils se sont retrouvés.', 'Auxiliaire être + accord : s’est réveillée, s’est habillée, ne s’est pas dépêché, se sont retrouvés.'),
        },
      ),
      sort(
        b('Which sentence is grammatically accurate, and which has an auxiliary or word-order error?', 'Classez chaque forme : correcte ou erronée ?'),
        [b('Correct French', 'Forme correcte'), b('Error (auxiliary / order / agreement)', 'Erreur (auxiliaire, ordre ou accord)')],
        [
          ['Nous nous sommes bien amusés.', 0],
          ['Elle s’a couchée tôt.', 1],
          ['Je ne me suis pas trompé.', 0],
          ['Je me ne suis pas levé.', 1],
          ['Elles se sont habillées vite.', 0],
          ['Vous êtes dépêchées ce matin.', 1],
        ],
      ),
      ord(
        P.order,
        'Nous ne nous sommes pas couchés tard hier soir.',
        {
          tr: 'We didn’t go to bed late last night.',
          extra: ['avons'],
          explain: b('Negative past reflexive: Nous ne nous sommes pas couchés.', 'Négation pronominale au passé : Nous ne nous sommes pas couchés.'),
        },
      ),
      dlg(
        b('Late for a Saturday brunch', 'En retard au brunch du samedi'),
        b('Manon arrives at a café where Claire has been waiting.', 'Manon rejoint Claire au café après s’être réveillée en retard.'),
        [['Claire', 'f'], ['Manon', 'f2']],
        [
          [0, 'Enfin te voilà ! Qu’est-ce qui s’est passé ce matin ?', 'There you are at last! What happened this morning?'],
          [1, {
            options: [
              'Désolée ! Mon réveil n’a pas sonné, donc je ne me suis pas réveillée à huit heures et je me suis préparée en cinq minutes.',
              'Désolée ! Je me ne suis pas réveillé à huit heures et j’ai me préparée vite.',
              'Désolée ! Je ne suis pas réveillé à huit heures.',
            ],
            explain: b('Manon is feminine: je ne me suis pas réveillée and je me suis préparée.', 'Manon est une femme : je ne me suis pas réveillée et je me suis préparée.'),
          }],
          [0, 'Pas grave ! Et tes sœurs, elles ont réussi à venir finalement ?', 'No worries! And your sisters, did they manage to come after all?'],
          [1, {
            options: [
              'Non, elles se sont couchées très tard hier soir et elles ne se sont pas encore levées !',
              'Non, elles se sont couchés tard et elles ne sont pas levées !',
              'Non, elles ont se couchées très tard.',
            ],
            explain: b('Elles takes être + feminine plural -ées: se sont couchées, ne se sont pas encore levées.', 'Avec elles : auxiliaire être et accord -ées (se sont couchées, ne se sont pas encore levées).'),
          }],
        ],
      ),
    ],
    [
      b('Every pronominal verb uses être in the passé composé: je me suis levé(e), nous nous sommes dépêchés(ées).', 'Tous les verbes pronominaux prennent être au passé composé : je me suis levé(e), nous nous sommes dépêchés(ées).'),
      b('Negative order: subject + ne + reflexive pronoun + être + pas + past participle.', 'Ordre négatif : sujet + ne + pronom réfléchi + être + pas + participe passé.'),
      b('Keep both pronouns in nous nous sommes and vous vous êtes!', 'Gardez bien les deux pronoms dans nous nous sommes et vous vous êtes !'),
    ],
    [
      ['se coucher', b('to go to bed', 'aller au lit pour dormir')],
      ['se préparer', b('to get ready', 's’apprêter avant de sortir')],
      ['se tromper', b('to make a mistake, be wrong', 'faire une erreur')],
      ['s’ennuyer', b('to be bored', 'trouver le temps long')],
    ],
  ),

  lesson(
    C,
    3,
    ['reciprocal-and-agreement-traps', 'verbes-reciproques-et-pieges-d-accord'],
    b('Reciprocal verbs & past-participle agreement traps', 'Verbes réciproques et pièges d’accord au passé'),
    b('Distinguish mutual actions (s’entendre, se rencontrer) and spot the two exceptions where the past participle never agrees.', 'Maîtriser les verbes réciproques (s’entendre, se rencontrer) et repérer les deux cas où le participe reste invariable.'),
    [
      b('Use plural reciprocal verbs naturally (nous nous sommes rencontrés, ils se sont entendus, on s’est retrouvés)', 'Employer les verbes réciproques au pluriel (nous nous sommes rencontrés, ils se sont bien entendus)'),
      b('Keep the participle invariable when a body part or direct object follows (elle s’est lavé les mains)', 'Laisser le participe invariable quand un COD suit le verbe (elle s’est lavé les mains)'),
      b('Keep the participle invariable for indirect verbs like se parler and se téléphoner (elles se sont parlé)', 'Laisser le participe invariable pour les verbes indirects (elles se sont parlé, ils se sont téléphoné)'),
    ],
    13,
    [
      card(
        b('When does the participle NOT agree with the subject?', 'Quand le participe pronominal reste-t-il invariable ?'),
        b(
          'In standard reflexives (`elle s’est réveillée`) and direct reciprocals (`elles se sont rencontrées` = *rencontrer quelqu’un*), the participle agrees with the subject. However, **two super-important A2 cases stay INVARIABLE**:\n1. **A direct object (often a body part) follows the verb**: `Elle s’est lavé les mains` (Wait: she washed *what*? *her hands*, not herself! Since the direct object `les mains` comes AFTER the verb, `lavé` stays invariable!).\n2. **The verb takes `à` (indirect reciprocal)**: verbs like **se parler** (*parler à*), **se téléphoner** (*téléphoner à*), **s’écrire** (*écrire à*), **se sourire** (*sourire à*), and **se dire** (*dire à*). Write **Elles se sont parlé** and **Ils se sont téléphoné** (NEVER « parlées » or « téléphonés »!).',
          'Dans les cas directs (`elle s’est réveillée`, `elles se sont rencontrées` = *rencontrer quelqu’un*), le participe s’accorde. Mais **deux cas clés restent INVARIABLES** :\n1. **Un COD (souvent une partie du corps) suit le verbe** : `Elle s’est lavé les mains` (elle a lavé *quoi* ? *les mains* ! Le COD étant après le verbe, `lavé` ne s’accorde pas).\n2. **Le verbe se construit avec `à` (réciproque indirect)** : **se parler** (*parler à*), **se téléphoner** (*téléphoner à*), **s’écrire** (*écrire à*), **se sourire**, **se dire**. Écrivez **Elles se sont parlé** et **Ils se sont téléphoné** (sans *s* ni *e*) !',
        ),
        {
          table: {
            head: [b('Sentence', 'Phrase'), b('Agrees?', 'Accord ?'), b('Why', 'Pourquoi')],
            rows: [
              ['Elles se sont rencontrées à Paris.', b('Yes (-ées)', 'Oui (-ées)'), 'rencontrer qqn → direct'],
              ['Elles se sont bien entendues.', b('Yes (-ues)', 'Oui (-ues)'), 's’entendre (direct / idiom)'],
              ['Elle s’est lavé les mains.', b('No (lavé)', 'Non (lavé)'), 'Direct object les mains follows'],
              ['Elles se sont parlé longtemps.', b('No (parlé)', 'Non (parlé)'), 'parler à qqn → indirect!'],
              ['Ils se sont téléphoné hier.', b('No (téléphoné)', 'Non (téléphoné)'), 'téléphoner à qqn → indirect!'],
            ],
          },
          ex: [
            ['Julie et Léa se sont rencontrées au lycée et elles se sont tout de suite bien entendues.', 'Julie and Léa met at high school and got along right away.'],
            ['Elles se sont écrit tous les étés, puis elles se sont téléphoné hier soir.', 'They wrote to each other every summer, then phoned each other last night.'],
          ],
        },
      ),
      trap(
        b('Body parts: NEVER use mon/ma/mes after se laver / se brosser!', 'Parties du corps : jamais « mes » après se laver ou se brosser !'),
        b(
          'Say **Je me suis brossé les dents** and **Elle s’est cassé le bras**—use **le / la / les**, NEVER « *mes dents* » or « *son bras* »! Because the reflexive pronoun (`me / se`) already shows who the body part belongs to, French keeps the definite article AND leaves the past participle invariable (`brossé`, `cassé`, `lavé`).',
          'Dites toujours **Je me suis brossé les dents** et **Elle s’est cassé le bras** avec **le / la / les** (jamais *mes* ni *son* !), et gardez le participe invariable (`brossé`, `cassé`, `lavé`).',
        ),
      ),
      mc(
        P.spelling,
        ['parlé', 'parlées', 'parlés', 'parler'],
        {
          fr: 'Camille et Sofia se sont ___ au téléphone pendant une heure.',
          explain: b('Parler à quelqu’un is indirect, so se = à elles (COI) and parlé stays invariable!', 'Parler à quelqu’un est indirect : le participe parlé reste donc invariable (pas de -es).'),
        },
      ),
      sort(
        b('Does the past participle agree (-ée/-és/-ées) or stay invariable?', 'Le participe s’accorde-t-il ou reste-t-il invariable ?'),
        [b('Agrees with subject', 'S’accorde avec le sujet'), b('Stays invariable', 'Reste invariable')],
        [
          ['Elles se sont rencontrées au parc.', 0],
          ['Elles se sont téléphoné dimanche.', 1],
          ['Elle s’est lavé le visage.', 1],
          ['Elles se sont tout de suite bien entendues.', 0],
          ['Ils se sont parlé en français.', 1],
          ['Elles se sont retrouvées à la gare.', 0],
        ],
      ),
      gap(
        P.complete,
        'Ce matin, Marie s’est ___ (se laver) le visage et s’est ___ (se brosser) les dents. Ensuite, ses deux amies et elle se sont ___ (se retrouver) au café : elles se sont ___ (se parler) pendant deux heures !',
        [['lavé'], ['brossé'], ['retrouvées'], ['parlé']],
        {
          strict: true,
          choices: [
            ['lavé', 'lavée'],
            ['brossé', 'brossée'],
            ['retrouvées', 'retrouvé'],
            ['parlé', 'parlées'],
          ],
          explain: b('lavé (le visage follows), brossé (les dents follows), retrouvées (direct reciprocal, fem. pl.), parlé (parler à = indirect, invariable).', 'lavé (COD après), brossé (COD après), retrouvées (réciproque direct fém. pl.), parlé (parler à = indirect).'),
        },
      ),
      pairs(
        P.match,
        [
          ['Nous nous sommes bien entendus.', b('We got along well.', 'Nous avons eu une bonne relation.')],
          ['Elles se sont écrit une lettre.', b('They wrote each other a letter.', 'Écrire à qqn (+ COD après) → invariable.')],
          ['Je me suis brossé les dents.', b('I brushed my teeth.', 'Partie du corps après le verbe → invariable.')],
          ['Ils se sont rencontrés au travail.', b('They met at work.', 'Rencontrer qqn (direct) → accord.')],
        ],
      ),
      ord(
        P.order,
        'Mes deux sœurs se sont téléphoné hier et se sont retrouvées ce matin.',
        {
          tr: 'My two sisters phoned each other yesterday and met up this morning.',
          extra: ['téléphonées'],
          explain: b('téléphoner à is indirect (téléphoné invariable), whereas se retrouver is direct (retrouvées agrees).', 'téléphoner à est indirect (téléphoné invariable), alors que se retrouver s’accorde (retrouvées).'),
        },
      ),
      dlg(
        b('How two best friends met', 'La rencontre de deux amies'),
        b('Léa tells you how she and her colleague Nadia became close friends.', 'Léa raconte comment elle est devenue très proche de sa collègue Nadia.'),
        [['Vous', 'm'], ['Léa', 'f']],
        [
          [0, 'Vous vous connaissez depuis longtemps, Nadia et toi ?', 'Have you and Nadia known each other long?'],
          [1, {
            options: [
              'Oui ! Nous nous sommes rencontrées en stage il y a trois ans et nous nous sommes tout de suite bien entendues.',
              'Oui ! Nous nous sommes rencontré il y a trois ans et nous avons bien entendues.',
              'Oui ! Nous sommes rencontrées et nous se sommes bien entendues.',
            ],
            explain: b('Feminine plural direct reciprocals: nous nous sommes rencontrées, nous nous sommes bien entendues.', 'Réciproques directs au féminin pluriel : nous nous sommes rencontrées, nous nous sommes bien entendues.'),
          }],
          [0, 'Et quand elle est partie à Toulouse l’an dernier, vous êtes restées en contact ?', 'And when she moved to Toulouse last year, did you stay in touch?'],
          [1, {
            options: [
              'Bien sûr ! On s’est envoyé des messages tous les jours et nous nous sommes téléphoné chaque dimanche.',
              'Bien sûr ! Nous nous sommes téléphonées chaque dimanche et envoyées des messages.',
              'Bien sûr ! On s’est envoyée des messages.',
            ],
            explain: b('téléphoner à is indirect (téléphoné invariable) and envoyer des messages has COD after the verb (envoyé invariable).', 'téléphoner à est indirect (téléphoné invariable) et des messages suit le verbe (envoyé invariable).'),
          }],
        ],
      ),
      write(
        b('Describe a morning or reunion in the past (30–55 words)', 'Racontez une matinée ou des retrouvailles au passé (30–55 mots)'),
        b('Write 3–4 sentences (30–55 words) in the passé composé using at least three pronominal verbs: 1) a morning routine verb (se réveiller, se lever, or se dépêcher), 2) a body-part routine (se laver / se brosser with invariable participle), and 3) a reciprocal verb (se rencontrer, s’entendre, or se parler).', 'Écrivez 3 à 4 phrases (30–55 mots) au passé composé avec au moins trois verbes pronominaux : 1) une routine du matin, 2) une action sur une partie du corps (participe invariable), et 3) un verbe réciproque (se rencontrer, s’entendre ou se parler).'),
        30,
        55,
        [
          b('Use être + accurate past-participle agreement on a standard reflexive', 'Employer être avec le bon accord sur un pronominal courant'),
          b('Include a body-part routine with le/la/les and invariable participle', 'Inclure une partie du corps avec le/la/les et participe invariable'),
          b('Include a reciprocal verb (se rencontrer, s’entendre, se parler, or se téléphoner)', 'Inclure un verbe réciproque (se rencontrer, s’entendre, se parler ou se téléphoner)'),
        ],
        'Samedi matin, je me suis réveillée tôt, je me suis brossé les dents et je me suis dépêchée pour prendre le train. À Lyon, mon amie et moi, nous nous sommes retrouvées à la gare. Nous nous sommes parlé pendant deux heures et nous nous sommes très bien entendues !',
        { phrases: ['me suis réveillée', 'me suis brossé les dents', 'nous sommes retrouvées', 'nous sommes parlé', 'nous sommes très bien entendues'] },
      ),
    ],
    [
      b('Direct reciprocal verbs agree with the subject (elles se sont rencontrées, nous nous sommes entendus).', 'Les réciproques directs s’accordent avec le sujet (elles se sont rencontrées, nous nous sommes entendus).'),
      b('Keep the participle invariable when a direct object/body part follows (elle s’est lavé les mains, ils se sont envoyé un mail).', 'Pas d’accord quand un COD (comme une partie du corps) suit le verbe : elle s’est lavé les mains.'),
      b('Keep the participle invariable with indirect verbs (parler à, téléphoner à, écrire à, sourire à): elles se sont parlé.', 'Pas d’accord avec les verbes indirects (parler à, téléphoner à, écrire à) : elles se sont parlé.'),
    ],
    [
      ['se brosser les dents', b('to brush one’s teeth', 'nettoyer ses dents avec une brosse')],
      ['se retrouver', b('to meet up again', 'se rejoindre à un endroit convenu')],
      ['se téléphoner', b('to phone each other (invariable past participle)', 's’appeler au téléphone (téléphoné invariable)')],
      ['se parler', b('to talk to each other (invariable past participle)', 'discuter ensemble (parlé invariable)')],
    ],
  ),
];

export default lessons;
