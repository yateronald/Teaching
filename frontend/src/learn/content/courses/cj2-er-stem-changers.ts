import type { CourseAbout, Lesson } from '../../types';
import { P, b, card, conj, dlg, flash, gap, lesson, mc, ord, pairs, sort, tip, trap, write } from '../dsl';

export const about: CourseAbout = {
  description: b(
    'Most French -er verbs follow one clean pattern, yet high-frequency verbs like manger, commencer, acheter, préférer, appeler, and payer adjust their spelling so the sound stays clear. Learn the exact three tricks that keep your A1 spelling spotless.',
    'La grande majorité des verbes en -er suit un modèle unique, mais des verbes très courants comme manger, commencer, acheter, préférer, appeler ou payer ajustent leur orthographe. Maîtrisez ces trois réflexes simples pour écrire juste dès le niveau A1.',
  ),
  outcomes: [
    b('Keep the soft sound with nous in -ger and -cer verbs (nous mangeons, nous commençons)', 'Garder le son doux avec nous dans les verbes en -ger et -cer (nous mangeons, nous commençons)'),
    b('Add è or double l / t cleanly inside the “boot” (j’achète, je préfère, j’appelle, je jette)', 'Placer l’accent grave ou doubler l / t aux bonnes personnes (j’achète, je préfère, j’appelle, je jette)'),
    b('Handle -yer verbs with confidence (j’envoie vs nous envoyons; je paie / je paye)', 'Conjuguer sans faute les verbes en -yer (j’envoie / nous envoyons ; je paie ou je paye)'),
    b('Write everyday sentences about meals, shopping, schedules, and messages accurately', 'Écrire des phrases du quotidien sur les repas, les achats, les horaires et les messages'),
  ],
};

const C = 'cj2-er-stem-changers';
const PRESENT = b('présent', 'présent');

const lessons: Lesson[] = [
  lesson(
    C,
    1,
    ['ger-and-cer-soft-sounds', 'verbes-en-ger-et-cer'],
    b('-ger and -cer verbs: keeping the soft sound', 'Verbes en -ger et -cer : garder le son doux'),
    b('Learn the single tiny change needed with nous in verbs like manger, voyager, commencer, and avancer.', 'Maîtriser le petit ajustement avec nous pour manger, voyager, commencer et avancer.'),
    [
      b('Add e before -ons in -ger verbs (nous mangeons, nous voyageons)', 'Ajouter un e devant -ons dans les verbes en -ger (nous mangeons, nous voyageons)'),
      b('Change c to ç before -ons in -cer verbs (nous commençons, nous avançons)', 'Mettre une cédille ç devant -ons dans les verbes en -cer (nous commençons, nous avançons)'),
      b('Leave je, tu, il/elle, vous, and ils/elles completely normal', 'Laisser je, tu, il/elle, vous et ils/elles totalement réguliers'),
    ],
    13,
    [
      card(
        b('One small rule, and ONLY with nous!', 'Une petite règle, et UNIQUEMENT avec nous !'),
        b(
          'In French, **g** before **o** sounds hard like *go*, and **c** before **o** sounds hard like *ko*. To keep the soft [ʒ] and [s] sounds in the **nous** form (**-ons**), verbs ending in **-ger** keep an **e** (`nous mangeons`), and verbs ending in **-cer** take a cedilla **ç** (`nous commençons`). Every other person stays 100% regular!',
          'En français, **g** devant **o** donne un son dur [g], et **c** devant **o** donne un son [k]. Pour garder le son doux avec **nous (-ons)**, les verbes en **-ger** gardent un **e** (`nous mangeons`) et les verbes en **-cer** prennent une cédille **ç** (`nous commençons`). Toutes les autres personnes restent régulières !',
        ),
        {
          table: {
            head: ['', 'manger (-ger)', 'voyager (-ger)', 'commencer (-cer)', 'lancer (-cer)'],
            rows: [
              ['je', 'mange', 'voyage', 'commence', 'lance'],
              ['tu', 'manges', 'voyages', 'commences', 'lances'],
              ['il / elle / on', 'mange', 'voyage', 'commence', 'lance'],
              ['nous', 'mangeons', 'voyageons', 'commençons', 'lançons'],
              ['vous', 'mangez', 'voyagez', 'commencez', 'lancez'],
              ['ils / elles', 'mangent', 'voyagent', 'commencent', 'lancent'],
            ],
          },
          ex: [
            ['Le midi, nous mangeons souvent à la cantine.', 'At noon, we often eat at the cafeteria.'],
            ['Nous commençons la réunion à neuf heures précises.', 'We start the meeting at nine sharp.'],
          ],
        },
      ),
      tip(
        b('Never add e or ç with vous or ils!', 'Jamais de e ni de ç avec vous ou ils !'),
        b(
          'Before **-e**, **-es**, **-ez**, and **-ent**, **g** and **c** are already soft! Never write « vous mangeez » or « ils commençent »: write **vous mangez**, **ils commencent**, **tu voyages**, **je lance**.',
          'Devant **-e**, **-es**, **-ez** et **-ent**, **g** et **c** sont déjà doux ! N’écrivez jamais « vous mangeez » ni « ils commençent » : écrivez **vous mangez**, **ils commencent**, **tu voyages**, **je lance**.',
        ),
      ),
      conj('manger', PRESENT, [
        ['je', 'mange'],
        ['tu', 'manges'],
        ['il / elle', 'mange'],
        ['nous', 'mangeons'],
        ['vous', 'mangez'],
        ['ils / elles', 'mangent'],
      ], { given: [0] }),
      conj('commencer', PRESENT, [
        ['je', 'commence'],
        ['tu', 'commences'],
        ['il / elle', 'commence'],
        ['nous', 'commençons'],
        ['vous', 'commencez'],
        ['ils / elles', 'commencent'],
      ], { given: [0] }),
      mc(
        P.spelling,
        ['voyageons', 'voyagons', 'voyageont', 'voyagez'],
        {
          fr: 'En été, nous ___ toujours en train.',
          explain: b('With nous, -ger verbs add an e before -ons: nous voyageons.', 'Avec nous, les verbes en -ger gardent un e devant -ons : nous voyageons.'),
        },
      ),
      gap(
        P.complete,
        'Le samedi matin, nous ___ (nager) à la piscine, puis nous ___ (partager) un croissant. À midi, vous ___ (commencer) le déjeuner et nous ___ (avancer) notre projet.',
        [['nageons'], ['partageons'], ['commencez'], ['avançons']],
        {
          strict: true,
          choices: [
            ['nageons', 'nagons'],
            ['partageons', 'partagons'],
            ['commencez', 'commençez'],
            ['avançons', 'avancons'],
          ],
          explain: b('nager → nous nageons; partager → nous partageons; vous commencez has no cedilla; avancer → nous avançons.', 'nager → nageons ; partager → partageons ; vous commencez (sans cédille) ; avancer → avançons.'),
        },
      ),
      sort(
        b('Which spelling change happens with nous?', 'Quelle modification orthographique avec nous ?'),
        [b('+ e (like mangeons)', '+ e (comme mangeons)'), b('c → ç (like commençons)', 'c → ç (comme commençons)')],
        [
          ['nager', 0],
          ['avancer', 1],
          ['partager', 0],
          ['lancer', 1],
          ['changer', 0],
          ['placer', 1],
        ],
      ),
      ord(
        P.order,
        'Nous commençons le film et nous mangeons du pop-corn.',
        {
          tr: 'We start the film and eat popcorn.',
          extra: ['commençez'],
          explain: b('Both nous verbs take the soft-sound adjustment: commençons and mangeons.', 'Les deux verbes avec nous prennent la marque du son doux : commençons et mangeons.'),
        },
      ),
      dlg(
        b('Planning Saturday together', 'Organiser le samedi ensemble'),
        b('Two friends plan their Saturday swim, lunch, and train trip.', 'Deux amis organisent leur samedi : piscine, déjeuner et trajet.'),
        [['Léo', 'm'], ['Emma', 'f']],
        [
          [0, 'Samedi matin, à quelle heure est-ce qu’on va à la piscine ?', 'Saturday morning, what time are we going to the pool?'],
          [1, {
            options: [
              'Nous commençons à neuf heures et nous nageons quarante minutes.',
              'Nous commencons à neuf heures et nous nagons quarante minutes.',
              'Nous commençons à neuf heures et nous nagez quarante minutes.',
            ],
            explain: b('Both verbs take nous: commençons (ç) and nageons (ge).', 'Avec nous : commençons (avec ç) et nageons (avec e).'),
          }],
          [0, 'Super ! Et après, on déjeune près du parc ?', 'Great! And after that, shall we have lunch near the park?'],
          [1, {
            options: [
              'Oui ! Nous partageons une grande pizza et nous changeons de bus devant la place.',
              'Oui ! Nous partagons une grande pizza et nous changons de bus.',
              'Oui ! Nous partagez une grande pizza.',
            ],
            explain: b('Partager → nous partageons; changer → nous changeons.', 'Partager → nous partageons ; changer → nous changeons.'),
          }],
        ],
      ),
    ],
    [
      b('-ger verbs add an e only before -ons (nous mangeons, nous nageons, nous voyageons).', 'Verbes en -ger : on ajoute un e uniquement devant -ons (nous mangeons, nous voyageons).'),
      b('-cer verbs use ç only before -ons (nous commençons, nous avançons, nous lançons).', 'Verbes en -cer : on met une cédille ç uniquement devant -ons (nous commençons, nous avançons).'),
      b('All other forms (je, tu, il/elle, vous, ils/elles) stay completely regular.', 'Toutes les autres personnes (je, tu, il/elle, vous, ils/elles) sont entièrement régulières.'),
    ],
    [
      ['partager', b('to share', 'diviser avec d’autres personnes')],
      ['avancer', b('to move forward, make progress', 'aller de l’avant, progresser')],
      ['nager', b('to swim', 'se déplacer dans l’eau')],
      ['lancer', b('to throw, launch', 'jeter, démarrer un projet')],
    ],
  ),

  lesson(
    C,
    2,
    ['boot-verbs-accents-and-doubling', 'accents-et-consonnes-doubles'],
    b('The “boot” pattern: è accents & double l / t', 'Le modèle « botte » : accent grave è et double l / t'),
    b('Master why acheter, préférer, appeler, and jeter change inside the boot (je, tu, il, ils) yet stay calm with nous and vous.', 'Comprendre pourquoi acheter, préférer, appeler et jeter changent dans la botte (je, tu, il, ils) mais pas avec nous et vous.'),
    [
      b('Change e or é into è in the boot: j’achète, je me lève, je préfère, je répète', 'Passer à è dans la botte : j’achète, je me lève, je préfère, je répète'),
      b('Keep é in nous préférons and vous préférez (never *nous préfèrons)', 'Garder é dans nous préférons et vous préférez (jamais *préfèrons)'),
      b('Double l or t in appeler and jeter inside the boot (j’appelle, ils jettent)', 'Doubler l ou t dans appeler et jeter aux personnes de la botte (j’appelle, ils jettent)'),
    ],
    13,
    [
      card(
        b('Inside the “boot”, the silent ending wakes up the stem!', 'Dans la « botte », la terminaison muette modifie le radical !'),
        b(
          'In **je, tu, il/elle, ils/elles** (which form a boot shape in a table!), the ending (`-e, -es, -e, -ent`) is **silent**. To support the final sound, the stem vowel opens into **[ɛ]**, written in two ways:\n1. **Grave accent `è`**: **acheter** (`j’achète`), **se lever** (`je me lève`), **préférer** (`je préfère`), **répéter** (`il répète`), **espérer** (`j’espère`).\n2. **Double consonant `ll` or `tt`**: **appeler** (`j’appelle`, `ils appellent`), **épeler** (`tu épelles`), **jeter** (`je jette`, `ils jettent`).\n\nOutside the boot (**nous** and **vous**), the ending (`-ons, -ez`) is pronounced, so the stem relaxes back to normal: **nous achetons, nous préférons, nous appelons, nous jetons**!',
          'Aux personnes **je, tu, il/elle, ils/elles** (qui dessinent une « botte » dans le tableau), la terminaison (`-e, -es, -e, -ent`) est **muette**. Le son de la syllabe précédente s’ouvre alors en **[ɛ]**, noté de deux façons :\n1. **Accent grave `è`** : **acheter** (`j’achète`), **se lever** (`je me lève`), **préférer** (`je préfère`), **répéter** (`il répète`).\n2. **Consonne double `ll` ou `tt`** : **appeler** (`j’appelle`, `ils appellent`), **jeter** (`je jette`, `ils jettent`).\n\nHors de la botte (**nous** et **vous**), le radical redevient simple : **nous achetons, nous préférons, nous appelons, nous jetons** !',
        ),
        {
          table: {
            head: ['', 'acheter (e → è)', 'préférer (é → è)', 'appeler (l → ll)', 'jeter (t → tt)'],
            rows: [
              ['je / j’', 'achète', 'préfère', 'appelle', 'jette'],
              ['tu', 'achètes', 'préfères', 'appelles', 'jettes'],
              ['il / elle', 'achète', 'préfère', 'appelle', 'jette'],
              ['nous', 'achetons', 'préférons', 'appelons', 'jetons'],
              ['vous', 'achetez', 'préférez', 'appelez', 'jetez'],
              ['ils / elles', 'achètent', 'préfèrent', 'appellent', 'jettent'],
            ],
          },
          ex: [
            ['J’achète des fraises au marché, mais nous achetons le pain ici.', 'I buy strawberries at the market, but we buy bread here.'],
            ['Je préfère le thé, mais nous préférons tous le café le matin.', 'I prefer tea, though we all prefer coffee in the morning.'],
          ],
        },
      ),
      trap(
        b('Watch nous préférons and double l/t!', 'Attention à nous préférons et au double l/t !'),
        b(
          'Two frequent mistakes:\n1) Writing « nous préfèrons » — WRONG! Outside the boot, **préférer, répéter, espérer** return to their infinitive acute accent: **nous préférons, vous répétez, nous espérons**.\n2) Doubling `l` or `t` with **nous/vous** — WRONG! Write **nous appelons, vous jetez** (single consonant), and **j’appelle, ils jettent** (double consonant).',
          'Deux erreurs classiques :\n1) Écrire « nous préfèrons » — FAUX ! Hors de la botte, **préférer, répéter, espérer** gardent leur accent aigu **é** : **nous préférons, vous répétez, nous espérons**.\n2) Doubler le *l* ou le *t* avec **nous/vous** — FAUX ! Écrivez **nous appelons, vous jetez** (une seule consonne), mais **j’appelle, ils jettent** (consonne double).',
        ),
      ),
      flash(
        b('Key boot-pattern verbs', 'Verbes clés à modèle « botte »'),
        [
          ['acheter → j’achète', b('to buy (e → è; nous achetons)', 'acheter (e → è dans la botte)')],
          ['se lever → je me lève', b('to get up (e → è; nous nous levons)', 'se lever (e → è dans la botte)')],
          ['préférer → je préfère', b('to prefer (é → è; nous préférons)', 'préférer (é → è ; é hors botte)')],
          ['appeler → j’appelle', b('to call (l → ll; nous appelons)', 'appeler (ll dans la botte)')],
          ['jeter → je jette', b('to throw (t → tt; nous jetons)', 'jeter (tt dans la botte)')],
        ],
      ),
      conj('acheter', PRESENT, [
        ['j’', 'achète'],
        ['tu', 'achètes'],
        ['il / elle', 'achète'],
        ['nous', 'achetons'],
        ['vous', 'achetez'],
        ['ils / elles', 'achètent'],
      ], { given: [3] }),
      conj('préférer', PRESENT, [
        ['je', 'préfère'],
        ['tu', 'préfères'],
        ['il / elle', 'préfère'],
        ['nous', 'préférons'],
        ['vous', 'préférez'],
        ['ils / elles', 'préfèrent'],
      ], { given: [3] }),
      mc(
        P.spelling,
        ['préférons', 'préfèrons', 'prèférons', 'preferons'],
        {
          fr: 'En hiver, nous ___ rester au chaud le dimanche.',
          explain: b('Outside the boot (nous/vous), préférer keeps its acute accent é: nous préférons.', 'Hors de la botte (nous/vous), préférer retrouve son accent aigu é : nous préférons.'),
        },
      ),
      gap(
        P.complete,
        'Le matin, je me ___ (se lever) à sept heures, j’___ (appeler) un taxi et j’___ (acheter) un journal. Mes collègues, eux, ___ (jeter) un œil aux actualités sur leur téléphone et nous ___ (espérer) arriver à l’heure.',
        [['lève'], ['appelle'], ['achète'], ['jettent'], ['espérons']],
        {
          strict: true,
          choices: [
            ['lève', 'léve'],
            ['appelle', 'appele'],
            ['achète', 'achette'],
            ['jettent', 'jetent'],
            ['espérons', 'espèrons'],
          ],
          explain: b('Boot forms: lève, appelle, achète, jettent; outside the boot: nous espérons (acute é!).', 'Formes dans la botte : lève, appelle, achète, jettent ; hors botte : nous espérons (é).'),
        },
      ),
      sort(
        b('Sort each verb by its spelling rule inside the boot.', 'Classez chaque verbe selon son changement dans la botte.'),
        [b('Takes grave accent è', 'Prend un accent grave è'), b('Doubles l or t', 'Double l ou t')],
        [
          ['acheter', 0],
          ['appeler', 1],
          ['préférer', 0],
          ['jeter', 1],
          ['répéter', 0],
          ['épeler', 1],
        ],
      ),
      pairs(
        P.match,
        [
          ['j’appelle / nous appelons', b('double l in boot, single l outside', 'll dans la botte, l avec nous/vous')],
          ['j’achète / nous achetons', b('grave è in boot, bare e outside', 'è dans la botte, e avec nous/vous')],
          ['je préfère / nous préférons', b('grave è in boot, acute é outside', 'è dans la botte, é avec nous/vous')],
          ['je jette / nous jetons', b('double t in boot, single t outside', 'tt dans la botte, t avec nous/vous')],
        ],
      ),
    ],
    [
      b('Inside the boot (je, tu, il/elle, ils/elles), silent endings trigger è (j’achète, je préfère) or double l/t (j’appelle, je jette).', 'Dans la botte (je, tu, il, ils), on écrit è (j’achète, je préfère) ou ll / tt (j’appelle, je jette).'),
      b('With nous and vous, return strictly to the infinitive stem: nous achetons, nous préférons, nous appelons, nous jetons.', 'Avec nous et vous, on revient toujours au radical de l’infinitif : nous achetons, nous préférons, nous appelons, nous jetons.'),
      b('Never write *nous préfèrons: verbs with é in the infinitive keep é in nous and vous.', 'N’écrivez jamais *nous préfèrons : le é de l’infinitif revient avec nous et vous.'),
    ],
    [
      ['épeler', b('to spell out loud', 'nommer les lettres d’un mot')],
      ['espérer', b('to hope', 'souhaiter que quelque chose arrive')],
      ['répéter', b('to repeat, rehearse', 'dire une nouvelle fois')],
      ['jeter un œil', b('to glance at, take a quick look', 'regarder rapidement')],
    ],
  ),

  lesson(
    C,
    3,
    ['yer-verbs-payer-envoyer-essayer', 'verbes-en-yer-payer-envoyer'],
    b('-yer verbs: when y becomes i (payer, envoyer)', 'Verbes en -yer : quand y devient i (payer, envoyer)'),
    b('Change y to i inside the boot for envoyer and nettoyer, and learn both accepted spellings for payer and essayer.', 'Changer y en i dans la botte pour envoyer et nettoyer, et maîtriser la double option pour payer et essayer.'),
    [
      b('Change y to i obligatorily inside the boot for -oyer and -uyer verbs (j’envoie, ils nettoient, j’essuie)', 'Changer obligatoirement y en i dans la botte pour les verbes en -oyer et -uyer (j’envoie, ils nettoient)'),
      b('Know both accepted spellings in the boot for -ayer verbs (je paie / je paye, j’essaie / j’essaye)', 'Connaître les deux graphies correctes pour les verbes en -ayer (je paie / je paye, j’essaie / j’essaye)'),
      b('Keep y strictly with nous and vous across ALL -yer verbs (nous envoyons, vous payez)', 'Garder toujours le y avec nous et vous pour tous les verbes en -yer (nous envoyons, vous payez)'),
    ],
    13,
    [
      card(
        b('Inside the boot, y turns into i!', 'Dans la botte, y se transforme en i !'),
        b(
          'Verbs ending in **-yer** follow the exact same boot shape! Inside the boot (`je, tu, il/elle, ils/elles`), **y becomes i**:\n- **-oyer & -uyer** (**mandatory** `y → i`): **envoyer** → `j’envoie, tu envoies, il envoie, ils envoient`; **nettoyer** → `je nettoie`; **ennuyer** → `ça m’ennuie`; **essuyer** → `elle essuie`.\n- **-ayer** (**both options valid!**): **payer** → `je paie` OR `je paye`; **essayer** → `j’essaie` OR `j’essaye` (in modern French, the **-ie** spelling `je paie, j’essaie` is the most common).\n\nOutside the boot (**nous** and **vous**), **y NEVER changes**: `nous envoyons, vous nettoyez, nous payons, vous essayez`.',
          'Les verbes en **-yer** suivent aussi le dessin de la botte ! Dans la botte (`je, tu, il/elle, ils/elles`), **y devient i** :\n- **-oyer et -uyer** (`y → i` **obligatoire**) : **envoyer** → `j’envoie, tu envoies, il envoie, ils envoient` ; **nettoyer** → `je nettoie` ; **essuyer** → `elle essuie`.\n- **-ayer** (**deux graphies correctes**) : **payer** → `je paie` ou `je paye` ; **essayer** → `j’essaie` ou `j’essaye` (la forme en **-ie** est la plus courante).\n\nHors de la botte (**nous** et **vous**), on garde **toujours y** : `nous envoyons, vous nettoyez, nous payons, vous essayez`.',
        ),
        {
          table: {
            head: ['', 'envoyer (-oyer)', 'nettoyer (-oyer)', 'payer (-ayer)'],
            rows: [
              ['je / j’', 'envoie', 'nettoie', 'paie / paye'],
              ['tu', 'envoies', 'nettoies', 'paies / payes'],
              ['il / elle', 'envoie', 'nettoie', 'paie / paye'],
              ['nous', 'envoyons', 'nettoyons', 'payons'],
              ['vous', 'envoyez', 'nettoyez', 'payez'],
              ['ils / elles', 'envoient', 'nettoient', 'paient / payent'],
            ],
          },
          ex: [
            ['J’envoie un message, mais nous envoyons la lettre demain.', 'I’m sending a message, though we’re sending the letter tomorrow.'],
            ['Tu paies par carte ou en espèces ?', 'Are you paying by card or in cash?'],
          ],
        },
      ),
      tip(
        b('One super-handy pronunciation clue!', 'Un repère sonore infaillible !'),
        b(
          'In **nous envoyons** and **vous nettoyez**, you clearly hear the little [j] glide sound (`oi-yons`, `oi-yez`). Inside the boot (`j’envoie, ils nettoient`), there is NO [j] sound at the end—you just hear `[wa]`. That tells your pen to write **i** (`envoie, nettoient`) instead of `y`!',
          'Dans **nous envoyons** et **vous nettoyez**, on entend nettement le son [j] (`oi-yons`, `oi-yez`). Dans la botte (`j’envoie, ils nettoient`), on n’entend pas ce son à la fin : on écrit donc **i** (`envoie, nettoient`) !',
        ),
      ),
      conj('envoyer', PRESENT, [
        ['j’', 'envoie'],
        ['tu', 'envoies'],
        ['il / elle', 'envoie'],
        ['nous', 'envoyons'],
        ['vous', 'envoyez'],
        ['ils / elles', 'envoient'],
      ], { given: [3] }),
      mc(
        P.spelling,
        ['nettoient', 'nettoyent', 'nettoies', 'nettoie'],
        {
          fr: 'Tous les vendredis soir, mes colocataires ___ la cuisine ensemble.',
          explain: b('With ils/elles (-oyer verb inside the boot), y becomes i and takes -ent: nettoient.', 'Avec ils/elles (verbe en -oyer dans la botte), y devient i devant -ent : nettoient.'),
        },
      ),
      gap(
        P.complete,
        'Ce matin, j’___ (envoyer) les photos à Julie, puis je ___ (payer) les billets en ligne. Le soir, nous ___ (nettoyer) l’appartement et vous ___ (essayer) la nouvelle recette.',
        [['envoie'], ['paie', 'paye'], ['nettoyons'], ['essayez']],
        {
          strict: true,
          choices: [
            ['envoie', 'envoye'],
            ['paie', 'paies'],
            ['nettoyons', 'nettoions'],
            ['essayez', 'essaiez'],
          ],
          explain: b('Inside the boot: j’envoie, je paie (or paye); outside the boot: nous nettoyons, vous essayez (always y!).', 'Dans la botte : j’envoie, je paie ; hors botte : nous nettoyons, vous essayez (toujours avec y !).'),
        },
      ),
      ord(
        P.order,
        'Nous envoyons les invitations aujourd’hui et ils paient les places demain.',
        {
          tr: 'We send the invitations today and they pay for the tickets tomorrow.',
          extra: ['envoions'],
          explain: b('nous envoyons keeps y; ils paient turns y into i.', 'nous envoyons garde le y ; ils paient change y en i.'),
        },
      ),
      pairs(
        P.match,
        [
          ['j’envoie / nous envoyons', b('mandatory y → i in boot', 'y → i obligatoire dans la botte')],
          ['tu nettoies / vous nettoyez', b('mandatory y → i in boot', 'y → i obligatoire dans la botte')],
          ['elle essuie / nous essuyons', b('mandatory y → i in boot (-uyer)', 'y → i obligatoire (-uyer)')],
          ['je paie (ou je paye)', b('both i and y valid (-ayer)', 'i ou y acceptés (-ayer)')],
        ],
      ),
      dlg(
        b('Booking a weekend trip', 'Réserver un week-end'),
        b('Samir and Chloé divide tasks before leaving for a weekend away.', 'Samir et Chloé se répartissent les préparatifs avant de partir en week-end.'),
        [['Chloé', 'f'], ['Samir', 'm']],
        [
          [0, 'Tu as pris les billets de train ?', 'Did you get the train tickets?'],
          [1, {
            options: [
              'Oui, je paie tout maintenant et je t’envoie les billets par message.',
              'Oui, je paye tout maintenant et je t’envoye les billets.',
              'Oui, nous paions tout maintenant et je t’envoie les billets.',
            ],
            explain: b('envoyer MUST change y to i in je: je t’envoie (je paie or je paye are both valid).', 'envoyer change obligatoirement y en i : je t’envoie (je paie et je paye sont tous deux corrects).'),
          }],
          [0, 'Génial ! Est-ce qu’on range le salon avant de partir ?', 'Awesome! Shall we tidy the living room before leaving?'],
          [1, {
            options: [
              'Oui ! Nous nettoyons la table ce soir et nous essayons de partir à huit heures demain.',
              'Oui ! Nous nettoions la table ce soir et nous essaions de partir à huit heures.',
              'Oui ! Nous nettoyez la table ce soir.',
            ],
            explain: b('With nous, ALL -yer verbs keep y: nous nettoyons, nous essayons.', 'Avec nous, tous les verbes en -yer conservent y : nous nettoyons, nous essayons.'),
          }],
        ],
      ),
      write(
        b('Describe your weekend routine (25–50 words)', 'Décrivez votre routine du week-end (25–50 mots)'),
        b('Write 3–4 short sentences (25–50 words) using at least three stem-changing -er verbs from this course: one -ger or -cer verb with nous, one boot verb (acheter, préférer, appeler, or se lever), and one -yer verb (envoyer, nettoyer, or payer).', 'Écrivez 3 à 4 courtes phrases (25–50 mots) avec au moins trois verbes vus dans ce cours : un verbe en -ger ou -cer avec nous, un verbe à accent/consonne double (acheter, préférer, appeler, se lever) et un verbe en -yer (envoyer, nettoyer, payer).'),
        25,
        50,
        [
          b('Include nous + -ger or -cer verb (mangeons, commençons, voyageons…)', 'Employer un verbe en -ger ou -cer avec nous'),
          b('Include a boot verb (j’achète, je préfère, j’appelle, je me lève…)', 'Employer un verbe à modèle « botte » (j’achète, je préfère, j’appelle…)'),
          b('Include a -yer verb accurately (j’envoie, nous nettoyons, je paie…)', 'Employer un verbe en -yer sans faute'),
        ],
        'Le samedi matin, je me lève tard et j’achète des croissants. À midi, nous mangeons ensemble, puis nous nettoyons l’appartement. L’après-midi, j’appelle mes parents et j’envoie quelques photos à mes amis.',
        { phrases: ['je me lève', 'j’achète', 'nous mangeons', 'nous nettoyons', 'j’appelle', 'j’envoie'] },
      ),
    ],
    [
      b('-oyer and -uyer verbs ALWAYS change y to i inside the boot: j’envoie, tu nettoies, ils essuient.', 'Les verbes en -oyer et -uyer changent toujours y en i dans la botte : j’envoie, tu nettoies, ils essuient.'),
      b('-ayer verbs (payer, essayer) accept both i and y inside the boot (je paie / je paye), though -ie is most common.', 'Les verbes en -ayer (payer, essayer) acceptent les deux formes dans la botte (je paie ou je paye).'),
      b('With nous and vous, y NEVER changes: nous envoyons, vous nettoyez, nous payons, vous essayez.', 'Avec nous et vous, le y ne change jamais : nous envoyons, vous nettoyez, nous payons, vous essayez.'),
    ],
    [
      ['envoyer', b('to send', 'faire parvenir une lettre, un message')],
      ['nettoyer', b('to clean', 'rendre propre')],
      ['essuyer', b('to wipe dry', 'sécher avec un torchon, une serviette')],
      ['payer par carte', b('to pay by card', 'régler avec une carte bancaire')],
    ],
  ),
];

export default lessons;
